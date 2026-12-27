'use strict';
const $=s=>document.querySelector(s), grid=$('#people'),q=$('#search'),role=$('#role-filter'),topic=$('#topic-filter'),period=$('#period-filter'),sort=$('#sort'),results=$('#results'),intro=$('#view-intro'),dialog=$('#person-dialog'),detail=$('#detail-body');
const domains=[
 {name:'Computergeschiedenis',color:'#c3a2ff',desc:'Menselijke computers, infrastructuur en kennis door de tijd.'},
 {name:'AI & verantwoording',color:'#68e0ee',desc:'Algoritmen, modellen, audits en verantwoordelijkheid.'},
 {name:'Data & samenleving',color:'#9ae9c8',desc:'Macht, rechtvaardigheid, zorg en gemeenschapskennis.'},
 {name:'Kunst & visualisatie',color:'#ff9ebe',desc:'Kaarten, verhalen, ontwerp en zichtbare data.'}
];
const colors=Object.fromEntries(domains.map(x=>[x.name,x.color]));
const key='cyberlab-docentatlas-selection-v1';let people=[],collectionFilter='all',view='galerij',domain='',lastFocus=null,activeDetail=null,loaded=false;
const norm=v=>String(v??'').normalize('NFD').replace(/\p{M}/gu,'').replace(/[’‘']/g,'').toLocaleLowerCase('nl');
const slug=v=>norm(v).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl=v=>{try{const u=new URL(v,location.href);return ['http:','https:'].includes(u.protocol)?u.href:'#'}catch{return '#'}};
const label=(v)=>esc(v);
let saved=new Set();try{const stored=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(stored))saved=new Set(stored.filter(x=>typeof x==='string'))}catch{}
const saveSet=()=>{try{localStorage.setItem(key,JSON.stringify([...saved]))}catch{}};
const accent=p=>colors[p.domain]||'#c3a2ff';
function portrait(p,eager=false){
 // Prefer small, independent image elements: iOS Safari can fail to paint sprite backgrounds.
 const label=p.name+" — "+((p.status==='Werkillustratie'?'werkillustratie':'pixel-artportret'));
 const tile=p.profile?.portrait||('portretten/'+p.id+'.webp');
 if(/^portretten\/[a-zA-Z0-9._-]+\.webp$/.test(tile||"")){
  return '<img class="portrait portrait-tile" src="../../kennisbank/'+esc(tile)+'" alt="'+esc(label)+'" loading="'+(eager?'eager':'lazy')+'" decoding="async" width="240" height="240">';
 }

 const cols=Math.max(1,Number(p.cols)||1),rows=Math.max(1,Number(p.rows)||1);
 const file=/^(?:\.\.\/galerij\/)?[a-zA-Z0-9._-]+$/.test(p.sheet||'')?p.sheet:'';
 const style='background-image:url('+encodeURI(file)+');background-size:'+cols*100+'% '+rows*100+'%;background-position:'+(cols>1?Number(p.col)*100/(cols-1):0)+'% '+(rows>1?Number(p.row)*100/(rows-1):0)+'%';
 return '<div class="portrait" role="img" aria-label="'+esc(p.name)+' — '+(p.status==='Werkillustratie'?'werkillustratie':'pixel-artportret')+'" style="'+style+'"></div>'
}
const featured=['Ada Lovelace','Grace Hopper','Katherine Johnson','Margaret Hamilton'];
const highlights=['Algoritmen','Programmeertalen','Ruimtevaart','Software'];
const rank=p=>featured.includes(p.name)?featured.indexOf(p.name):featured.length;
const number=p=>String(p.index+1).padStart(3,'0');
const editions={all:'Digitale pioniers',vrouwen:'Vrouwen in computing',mannen:'Mannen in computing',pioniers:'Pioniers',geschiedenis:'Computer­geschiedenis','data-feminism':'Data Feminism',python:'Python',fundamenten:'Theoretische fundamenten'};
const switches=document.querySelectorAll('.tools [aria-controls]');
function panel(id){
 for(const b of switches){
  const open=id===b.getAttribute('aria-controls');
  document.getElementById(b.getAttribute('aria-controls')).hidden=!open;
  b.setAttribute('aria-expanded',String(open));
 }
}
for(const b of switches)b.onclick=()=>panel(b.getAttribute('aria-expanded')==='true'?null:b.getAttribute('aria-controls'));
function heading(count){
 const title=view==='selectie'?'Mijn selectie':editions[collectionFilter];
 const [first,...rest]=title.split(' ');
 $('#edition').innerHTML='<span>'+first+'</span> '+rest.join(' ');
 const n=[domain,role.value,topic.value,period.value].filter(Boolean).length;
 $('#filter-switch').textContent='Filters '+(n?'('+n+')':'+');
 results.textContent=count+(count===1?' portret':' portretten');
}
function connections(p,related){
 const pair=['Ada Lovelace','Charles Babbage'];
 const other=pair.includes(p.name)&&people.find(x=>pair.includes(x.name)&&x!==p);
 const link=(x,label)=>'<button data-open="'+esc(x.id)+'">'+portrait(x,true)+'<span>'+esc(x.name)+'<small>'+esc(label)+'</small></span></button>';
 if(!other&&!related.length)return '';
 return '<div class="threads"><h3>Verbindingen</h3>'+
 (other?'<div class="pair">'+portrait(p,true)+'<b>'+esc(p.name)+'</b><span>Analytical Engine</span>'+link(other,'Bekijk portret')+'<a href="https://www.computerhistory.org/babbage/history/" target="_blank" rel="noopener">Bron ↗</a></div>':'')+
 (related.length?'<p>Gedeelde onderwerpen · geen bewijs van samenwerking</p><div class="links">'+related.map(x=>link(x,x.topics.find(t=>p.topics.includes(t)))).join('')+'</div>':'')+'</div>';
}
function dossier(p,related){
 const head=detail.querySelector('.detail-head'),photo=head.querySelector('.portrait');
 const frame=document.createElement('figure');
 photo.replaceWith(frame);
 frame.append(photo);
 frame.insertAdjacentHTML('beforeend','<figcaption>NR. '+number(p)+(p.status==='Werkillustratie'?' · Werkillustratie':'')+'</figcaption>');
 const summary=head.querySelector('.summary');
 if(p.name==='Ada Lovelace'){
  summary.insertAdjacentHTML('beforebegin','<h3>Kan een machine ook muziek maken?</h3>');
  summary.insertAdjacentHTML('afterend','<p>Volgens Ada kon je ook muzieknoten met getallen voorstellen. Zou een machine dan zelf muziek kunnen maken? <a href="https://www.computerhistory.org/babbage/history/" target="_blank" rel="noopener">Bron ↗</a></p>');
 }
 const milestone=detail.querySelector('.date');
 if(milestone)head.querySelector('.detail-tags').before(milestone);
 head.insertAdjacentHTML('afterend',connections(p,related));
 dialog.scrollTop=0;
}

function personCard(p,showYear=false){
 const selected=saved.has(p.id);
 return '<article class="atlas-card" style="--accent:'+accent(p)+'"><button class="open-card" type="button" data-open="'+esc(p.id)+'" aria-label="Bekijk '+esc(p.name)+'"><span class="number">#'+number(p)+'</span>'+portrait(p)+'<div class="card-caption"><span class="tag">'+esc(highlights[rank(p)]||p.topics[0]||p.domain)+'</span><h3>'+esc(p.name)+'</h3>'+(showYear?'<div class="milestone">'+esc(p.milestone)+'</div>':'<div class="card-role">'+esc(p.status==='Werkillustratie'?'Werkillustratie — geen bevestigd portret':'')+'</div>')+'</div></button><button type="button" class="save-card" data-save="'+esc(p.id)+'" aria-pressed="'+selected+'" aria-label="'+(selected?'Verwijder ':'Bewaar ')+esc(p.name)+'">'+(selected?'♥':'♡')+'</button></article>'
}
function options(control,values){const initial=control.options[0];control.replaceChildren(initial,...[...values].sort((a,b)=>a.localeCompare(b,'nl')).map(v=>{const o=document.createElement('option');o.value=v;o.textContent=v;return o}))}
function selectedPeople(){return people.filter(p=>saved.has(p.id))}
function matchesPeriod(p){const v=period.value,y=p.year;if(!v)return true;if(v==='unknown')return !y;if(!y)return false;return v==='pre1980'?y<1980:v==='1980'?y>=1980&&y<2000:v==='2000'?y>=2000&&y<2010:v==='2010'?y>=2010&&y<2020:y>=2020}
function inCollection(p){return collectionFilter==='all'||(collectionFilter==='vrouwen'&&p.collection!=='mannen-geschiedenis')||(collectionFilter==='mannen'&&p.collection==='mannen-geschiedenis')||(collectionFilter==='pioniers'&&p.collection==='pioniers')||(collectionFilter==='geschiedenis'&&['pioniers','geschiedenis'].includes(p.collection))||(collectionFilter==='data-feminism'&&!p.collection)||(collectionFilter==='fundamenten'&&!!p.foundation)||(collectionFilter==='python'&&p.collection==='python')}
function filtered(){
 const words=norm(q.value).trim().split(/\s+/).filter(Boolean);
 const a=people.filter(p=>(view==='selectie'||inCollection(p))&&(view!=='selectie'||saved.has(p.id))&&(!domain||p.domain===domain)&&(!role.value||p.roles.includes(role.value))&&(!topic.value||p.topics.includes(topic.value))&&matchesPeriod(p)&&words.every(w=>p.search.includes(w)));
 if(sort.value==='az')a.sort((a,b)=>a.name.localeCompare(b.name,'nl'));else if(sort.value==='za')a.sort((a,b)=>b.name.localeCompare(a.name,'nl'));else a.sort((a,b)=>(sort.value==='featured'?rank(a)-rank(b):0)||Number(b.collection==='pioniers')-Number(a.collection==='pioniers')||b.series-a.series||a.index-b.index);return a;
}
function renderChips(){
 const out=[{name:'',color:'#e4ddff',label:'Alle domeinen',count:people.length},...domains.map(x=>({...x,label:x.name,count:people.filter(p=>p.domain===x.name).length}))];
 $('#domain-chips').innerHTML=out.map(x=>'<button type="button" class="chip" data-domain="'+esc(x.name)+'" aria-pressed="'+(x.name===domain)+'" style="--accent:'+x.color+'">'+esc(x.label)+'<small>'+x.count+'</small></button>').join('');
}
function updateTabs(){document.querySelectorAll('.view-tab').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.view===view)));$('#saved-count').textContent=selectedPeople().length;$('#saved-count').classList.toggle('zero',!saved.size)}
function empty(text){grid.innerHTML='<div class="atlas-empty">'+esc(text)+'</div>'}
function render(){
 if(!loaded)return;
 renderChips();updateTabs();for(const [id,v] of [['women-collection','vrouwen'],['men-collection','mannen'],['pioneer-only','pioniers'],['history-collection','geschiedenis'],['feminism-collection','data-feminism'],['theory-collection','fundamenten'],['python-collection','python'],['all-collection','all']])$('#'+id).setAttribute('aria-pressed',String(collectionFilter===v));const a=filtered();intro.innerHTML='';grid.className='people';
 heading(a.length);
 if(view==='kenniskaart'){
  const topicCounts=Object.entries(a.flatMap(p=>p.topics).reduce((o,t)=>(o[t]=(o[t]||0)+1,o),{})).sort((a,b)=>b[1]-a[1]);
  intro.innerHTML='<p>Vier verbonden domeinen, met overlappende onderwerpen. De lijnen tonen thematische samenhang, geen bewezen persoonlijke samenwerkingsrelaties. Klik een domein of onderwerp aan om de bijbehorende portretten te openen.</p><div class="map-canvas"><div class="map-center"><strong>'+a.length+'</strong><span>makers</span></div>'+domains.map((d,i)=>'<button type="button" class="map-node" data-slot="'+i+'" data-map-domain="'+esc(d.name)+'" style="--accent:'+d.color+'"><strong>'+esc(d.name)+'</strong><b>'+a.filter(p=>p.domain===d.name).length+'</b><small>'+esc(d.desc)+'</small></button>').join('')+'</div><div class="topic-cloud">'+topicCounts.map(([t,n])=>'<button type="button" data-map-topic="'+esc(t)+'">'+esc(t)+' · '+n+'</button>').join('')+'</div>';
  if(a.length)grid.innerHTML=a.map(p=>personCard(p)).join('');else empty('Geen personen passen bij deze filters.');return
 }
 if(view==='tijdlijn'){
  const dated=a.filter(p=>Number.isInteger(p.year)).sort((a,b)=>a.year-b.year||a.name.localeCompare(b.name,'nl'));
  intro.innerHTML='<p>Een chronologische leesroute langs gedateerde publicaties, projecten en mijlpalen; '+dated.length+' van '+a.length+' geselecteerde kaarten hebben al een gecontroleerd jaar. Andere personen blijven vindbaar in de galerij. Dit is geen volledige levensloop.</p>';
  grid.className='timeline-list';if(!dated.length){empty('Geen gedateerde bijdragen in deze selectie.');return}
  const map=new Map();dated.forEach(p=>{if(!map.has(p.year))map.set(p.year,[]);map.get(p.year).push(p)});
  grid.innerHTML=[...map].map(([y,ps])=>'<div class="time-group"><div class="year-label">'+y+'</div><div class="time-cards">'+ps.map(p=>personCard(p,true)).join('')+'</div></div>').join('');return
 }
 if(view==='galerij'&&collectionFilter==='mannen'){intro.innerHTML='<p class="notice">Deze aparte collectie belicht 100 mannen die aantoonbaar bijdroegen aan computing, software, hardware, internet en AI. De bestaande vrouwenatlas blijft intact. <a href="mannen-computergeschiedenis-bronnen.md">Lees de bronnen</a>.</p>'}
 if(view==='galerij'&&collectionFilter==='python'){intro.innerHTML='<p class="notice">Python is meer dan een programmeertaal: deze 25 makers onderhouden de taal, bouwen data- en websoftware en maken deelname aan open source toegankelijker. <a href="python-bronnen.md">Lees de achtergrond en bronnen van deze collectie</a>.</p>'}
 if(view==='galerij'&&collectionFilter==='fundamenten'){intro.innerHTML='<p class="notice">Deze denkers bouwden de intellectuele infrastructuur voor feminisme en antiracisme waarop digitale onderzoekers en makers voortbouwen. Hun hier aangehaalde bijdrage is theoretisch of maatschappelijk, niet rechtstreeks digitaal. De afbakening geldt voor het beschreven werk, niet voor iemands volledige oeuvre.</p>'}
 if(view==='selectie'){
  const n=selectedPeople().length;
  intro.innerHTML='<p>Bewaar kaarten met het hartje. Je selectie blijft in deze browser op dit apparaat staan; hiervoor is geen account nodig. Print als PDF, inclusief de bronnen, of download Markdown voor eigen lesmateriaal.</p><div class="selection-tools"><button type="button" class="primary" id="print-btn" '+(!n?'disabled':'')+'>Print / opslaan als PDF ('+n+')</button><button type="button" id="export-md" '+(!n?'disabled':'')+'>Download Markdown</button></div>';
 }
 if(!a.length){empty(view==='selectie'?'Nog geen kaarten zichtbaar. Klik op een hartje in de galerij of wis de filters.':'Geen resultaten. Probeer een andere zoekterm of wis je filters.');return}
 grid.innerHTML=a.map(p=>personCard(p)).join('');
}
function selectView(v,reset=false){if(!['galerij','tijdlijn','kenniskaart','selectie'].includes(v))return;view=v;if(reset){domain='';q.value='';role.value='';topic.value='';period.value=''}render()}
function clearFilters(){sort.value='featured';domain='';q.value='';role.value='';topic.value='';period.value='';render()}
function personById(id){return people.find(p=>p.id===id)}
function toggleSave(id){
 const p=personById(id);if(!p)return;
 if(saved.has(id))saved.delete(id);else saved.add(id);saveSet();
 // Keep keyboard focus on the same button when the gallery is rerendered.
 const focusId=document.activeElement?.dataset?.save;render();
 if(focusId){const el=[...grid.querySelectorAll('[data-save]')].find(x=>x.dataset.save===focusId);el?.focus()}
 if(activeDetail===id){const b=$('#detail-save');if(b){b.textContent=saved.has(id)?'♥ Verwijder uit selectie':'♡ Bewaar in selectie';b.setAttribute('aria-pressed',String(saved.has(id)))}}
}
function detailLink(p){const u=new URL(location.href);u.hash='persoon='+p.id;return u.href}
function renderKnowledgeProfile(k){
 if(!k||!Array.isArray(k.sections)||!Array.isArray(k.references))return '';
 const n=new Map(k.references.map((r,i)=>[r.id,i+1])),seen=new Set();
 const citations=s=>esc(s).replace(/\[\^([a-z0-9-]+)\]/g,(m,id)=>{if(!n.has(id))return m;const first=!seen.has(id);seen.add(id);return '<sup class="kb-cite"><a '+(first?'id="kb-cite-'+esc(id)+'" ':'')+'href="#kb-ref-'+esc(id)+'" data-kb-jump="kb-ref-'+esc(id)+'" aria-label="Bron '+n.get(id)+'">['+n.get(id)+']</a></sup>'});
 const meta='<dl class="kb-meta"><div><dt>Wikidata</dt><dd>'+(k.wikidata?'<a href="https://www.wikidata.org/wiki/'+esc(k.wikidata)+'" target="_blank" rel="noopener">'+esc(k.wikidata)+' ↗</a>':'Nog niet bevestigd')+'</dd></div><div><dt>Levensdata</dt><dd>'+esc(k.birth||'Niet vastgesteld')+(k.death?' — '+esc(k.death):'')+'</dd></div><div><dt>Vakgebieden</dt><dd>'+esc((k.fields||[]).join(' · '))+'</dd></div><div><dt>Bijdrage</dt><dd>'+esc(k.contribution_type)+'</dd></div></dl>';
 const sections=k.sections.map(s=>'<section class="kb-reading"><h4>'+esc(s.heading)+'</h4><p>'+citations(s.text)+'</p></section>').join('');
 const refs=k.references.map(r=>'<li id="kb-ref-'+esc(r.id)+'"><a href="'+esc(safeUrl(r.url))+'" target="_blank" rel="noopener">'+esc(r.label)+' ↗</a>'+(seen.has(r.id)?'<a class="kb-back" href="#kb-cite-'+esc(r.id)+'" data-kb-jump="kb-cite-'+esc(r.id)+'" aria-label="Terug naar de tekst">↩</a>':'')+'</li>').join('');
 return '<article class="kb-profile" aria-label="Uitgebreid persoonsprofiel"><div class="kb-profile-head"><div><span class="kb-kicker">Kennisbank · brongecontroleerd</span><h3>Persoonsprofiel</h3></div><a class="button" href="../../kennisbank/'+esc(k.markdown)+'" download>↓ Markdown</a></div>'+meta+sections+'<section class="kb-refs"><h4>Bronnen en referenties</h4><ol>'+refs+'</ol></section><a class="button" href="../../kennisbank/'+esc(k.profile)+'">Open zelfstandige profielpagina ↗</a></article>';
}
detail.addEventListener('click',e=>{const a=e.target.closest('[data-kb-jump]');if(!a)return;const t=document.getElementById(a.dataset.kbJump);if(!t||!detail.contains(t))return;e.preventDefault();t.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});t.setAttribute('tabindex','-1');t.focus({preventScroll:true});});

function showPerson(id,updateHash=true){
 const p=personById(id);if(!p)return;
 if(!dialog.open)lastFocus=document.activeElement;
 activeDetail=p.id;
 const related=people.filter(x=>x.id!==p.id).map(x=>({x,n:x.topics.filter(t=>p.topics.includes(t)).length})).filter(v=>v.n>0).sort((a,b)=>b.n-a.n||a.x.name.localeCompare(b.x.name,'nl')).slice(0,5).map(v=>v.x);
 const src=safeUrl(p.source),img=safeUrl(p.portrait),miles=p.year?'<p class="date"><strong>'+p.year+' · '+esc(p.milestone)+'</strong>'+(p.milestoneSource?' — <a href="'+esc(safeUrl(p.milestoneSource))+'" target="_blank" rel="noopener">Gedateerde bron ↗</a>':'')+'</p>':'';
 detail.innerHTML='<div class="detail-head" style="--accent:'+accent(p)+'">'+portrait(p,true)+'<div><span class="tag">'+esc(p.foundation?'Theoretisch fundament · '+p.domain:p.domain)+'</span><h2 id="detail-name">'+esc(p.name)+'</h2><p class="summary">'+esc(p.summary)+'</p><div class="detail-tags">'+[...p.roles,...p.topics].map(t=>'<span>'+esc(t)+'</span>').join('')+'</div><div class="buttons"><button type="button" class="button" id="detail-save" data-save="'+esc(p.id)+'" aria-pressed="'+saved.has(id)+'">'+(saved.has(id)?'♥ Verwijder uit selectie':'♡ Bewaar in selectie')+'</button><button type="button" class="button" id="share-detail">Kopieer link</button>'+(p.profile?'<a class="button primary" href="../../kennisbank/'+esc(p.profile.profile)+'">Lees volledig profiel ↗</a>':'')+'</div><p id="share-status" class="share-link" role="status"></p></div></div><div class="detail-section"><h3>Bijdrage en bronnen</h3>'+(p.foundation?'<p class="notice"><strong>Theoretisch fundament:</strong> '+esc(p.foundation)+' Deze kaart is opgenomen als intellectuele bron voor digitaal feminisme en antiracisme; de hier beschreven bijdrage is geen directe technische of digitale innovatie.</p>':'')+miles+'<p><strong>'+ (p.collection?'Herkomst:':'Vindplaats in Data Feminism:') +'</strong> '+esc(p.citation)+'</p><div class="buttons"><a class="button primary" href="'+esc(src)+'" target="_blank" rel="noopener">Open bron of project ↗</a>' +(p.collection?'':'<a class="button" href="Data-Feminism-2020-noten-en-register.pdf" target="_blank" rel="noopener">Open bron-PDF ↗</a>')+'</div><p><a href="'+esc(img)+'" target="_blank" rel="noopener">'+(p.status==='Werkillustratie'?'Bron voor werkillustratie ↗':'Oorspronkelijke beeldreferentie ↗')+'</a> · '+esc(p.credit)+'</p>'+((p.links||[]).length?'<div class="buttons">'+p.links.map(l=>'<a class="button" href="'+esc(safeUrl(l.url))+'" target="_blank" rel="noopener">'+esc(l.label)+' ↗</a>').join('')+'</div>':'')+'</div>';
 dossier(p,related);
 if(window.CyberlabHD){const frame=detail.querySelector('.detail-head figure');window.CyberlabHD.mount(p,frame?.querySelector('.portrait'),frame,detail.querySelector('.detail-head .buttons'),'nl');}
 if(p.profile)detail.querySelector('.detail-head').insertAdjacentHTML('afterend',renderKnowledgeProfile(p.profile));
 if(!dialog.open)dialog.showModal();if(updateHash)history.replaceState(null,'','#persoon='+encodeURIComponent(id));
 $('#close-detail').focus();
}
function closePerson(){if(dialog.open)dialog.close()}
dialog.addEventListener('close',()=>{activeDetail=null;if(location.hash.startsWith('#persoon='))history.replaceState(null,'','#portretten');if(lastFocus?.isConnected)lastFocus.focus()});
dialog.addEventListener('click',e=>{if(e.target===dialog)closePerson()});
$('#close-detail').addEventListener('click',closePerson);
function openHash(){const match=location.hash.match(/^#persoon=(.+)$/);if(match){try{showPerson(decodeURIComponent(match[1]),false)}catch{}}else if(dialog.open)closePerson()}
window.addEventListener('hashchange',openHash);
async function share(){
 const p=personById(activeDetail);if(!p)return;const url=detailLink(p),s=$('#share-status');
 try{await navigator.clipboard.writeText(url);s.textContent='Link gekopieerd.'}catch{s.textContent='Kopieer deze link: '+url}
}
function downloadMd(){
 const a=selectedPeople();if(!a.length)return;
 const md='# Mijn selectie – Pioniers van de digitale wereld\n\n'+a.map(p=>'## '+p.name+'\n\n'+p.summary+'\n\n- Thema: '+p.domain+'\n- Vindplaats: '+p.citation+'\n- Bron: '+p.source+'\n- Beeldreferentie: '+p.portrait+'\n- Beeldcredit: '+p.credit+'\n- [Kaart in atlas]('+detailLink(p)+')\n').join('\n');
 const u=URL.createObjectURL(new Blob([md],{type:'text/markdown;charset=utf-8'}));const ael=document.createElement('a');ael.href=u;ael.download='mijn-portretatlas-selectie.md';document.body.appendChild(ael);ael.click();ael.remove();setTimeout(()=>URL.revokeObjectURL(u),1000)
}
async function printSelection(){
 const a=selectedPeople();if(!a.length)return;
 $('#print-selection').innerHTML='<h1>Mijn selectie · Pioniers van de digitale wereld</h1><p>'+a.length+' kaarten, geselecteerd uit de Cyberlab-docentatlas. AI-pixelartillustraties; bronverwijzingen per persoon.</p>'+a.map(p=>'<article class="print-person">'+portrait(p,true)+'<div><h3>'+esc(p.name)+'</h3><p>'+esc(p.domain)+'</p><p>'+esc(p.summary)+'</p><p class="ref">'+esc(p.citation)+'</p><p>Bron: <a href="'+esc(safeUrl(p.source))+'">'+esc(p.source)+'</a></p><p>Beeldreferentie: '+esc(p.portrait)+' · '+esc(p.credit)+'</p></div></article>').join('');
 document.body.classList.add('print-mode');await Promise.all([...$('#print-selection').querySelectorAll('img')].map(img=>img.decode?img.decode().catch(()=>{}):new Promise(resolve=>{if(img.complete)resolve();else{img.addEventListener('load',resolve,{once:true});img.addEventListener('error',resolve,{once:true})}})));window.print();setTimeout(()=>document.body.classList.remove('print-mode'),1000)
}
window.addEventListener('afterprint',()=>document.body.classList.remove('print-mode'));
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.matches('[data-view]')){panel();selectView(b.dataset.view,true)}
 else if(b.matches('[data-domain]')){domain=domain===b.dataset.domain?'':b.dataset.domain;render()}
 else if(b.matches('[data-map-domain]')){domain=b.dataset.mapDomain;selectView('galerij')}
 else if(b.matches('[data-map-topic]')){topic.value=b.dataset.mapTopic;selectView('galerij')}
 else if(b.matches('[data-open]'))showPerson(b.dataset.open);
 else if(b.matches('[data-save]'))toggleSave(b.dataset.save);
 else if(b.id==='share-detail')share();
 else if(['women-collection','men-collection','pioneer-only','history-collection','feminism-collection','theory-collection','python-collection','all-collection'].includes(b.id)){panel();collectionFilter=({'women-collection':'vrouwen','men-collection':'mannen','pioneer-only':'pioniers','history-collection':'geschiedenis','feminism-collection':'data-feminism','theory-collection':'fundamenten','python-collection':'python','all-collection':'all'})[b.id];selectView('galerij',true);const url=new URL(location.href);url.searchParams.set('collectie',collectionFilter);history.replaceState(null,'',url)}
 else if(b.id==='reset-filter')clearFilters();
 else if(b.id==='print-btn')printSelection();
 else if(b.id==='export-md')downloadMd()
});
[q,role,topic,period,sort].forEach(el=>el.addEventListener(el===q?'input':'change',render));
Promise.all([
 fetch('portretten.json').then(r=>{if(!r.ok)throw Error('load');return r.json()}),
 fetch('atlas-metadata.json').then(r=>r.ok?r.json():{}).catch(()=>({})),
 fetch('../../kennisbank/person-index.json').then(r=>r.ok?r.json():[]).catch(()=>[])
]).then(([raw,meta,profiles])=>{
 const profileIndex=new Map(profiles.map(p=>[p.id,p]));
 people=raw.map((p,index)=>{const m=meta[p.name]||{};const merged={...p,...m,id:p.id||slug(p.name),index,roles:p.roles||m.roles||[],topics:p.topics||m.topics||[],series:Number((p.sheet||'').match(/-(\d+)\.webp$/)?.[1])||0};merged.profile=profileIndex.get(merged.id);merged.search=norm([merged.profile?.wikidata,...(merged.profile?.fields||[]),p.name,p.domain,p.summary,p.citation,p.source,merged.foundation,merged.foundation?'theoretische fundamenten feminisme antiracisme':'',...merged.roles,...merged.topics,merged.milestone,merged.year].join(' '));return merged});
 const roles=new Set(people.flatMap(p=>p.roles)),topics=new Set(people.flatMap(p=>p.topics));options(role,roles);options(topic,topics);
 $('#portrait-count').textContent=people.length;const start=new URLSearchParams(location.search).get('collectie');if(Object.hasOwn(editions,start))collectionFilter=start;loaded=true;render();openHash()
}).catch(()=>{results.textContent='Portretten laden niet. Open de Markdown-portretatlas.'});

