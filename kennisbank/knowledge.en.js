'use strict';
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),norm=s=>String(s??'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
const safeUrl=v=>{try{const u=new URL(v,location.href);return ['http:','https:'].includes(u.protocol)?u.href:'#'}catch{return '#'}};
const localPath=v=>/^(?:personen|portretten)\/[a-zA-Z0-9._-]+$/.test(v||'')?v:'#';
const profileLink=id=>'profile.en.html?id='+encodeURIComponent(id);
const tags=items=>(items||[]).map(t=>'<span>'+esc(t)+'</span>').join('');
function showIndex(data){
 const q=$('#search'),k=$('#kind'),grid=$('#grid');
 for(const v of [...new Set(data.map(p=>p.contribution_type))].sort((a,b)=>a.localeCompare(b,'en'))){const o=document.createElement('option');o.value=v;o.textContent=v;k.append(o)}
 const ordered=[...data].sort((a,b)=>a.name.localeCompare(b.name,'en'));
 grid.innerHTML=ordered.map(p=>'<a class="card" data-id="'+esc(p.id)+'" href="'+esc(profileLink(p.id))+'"><img src="'+esc(localPath(p.portrait))+'" alt="" loading="lazy" width="240" height="240"><h2>'+esc(p.name)+'</h2><span class="label">'+esc(p.contribution_type)+'</span></a>').join('');
 const rows=[...grid.querySelectorAll('.card')].map((c,i)=>[c,ordered[i],norm([ordered[i].name,ordered[i].wikidata,ordered[i].contribution_type,...(ordered[i].fields||[]),...(ordered[i].works||[]),...(ordered[i].occupations||[])].join(' '))]);
 function filter(){const words=norm(q.value.trim()).split(/\s+/).filter(Boolean);let n=0;for(const [c,p,s] of rows){const ok=words.every(w=>s.includes(w))&&(!k.value||p.contribution_type===k.value);c.hidden=!ok;if(ok)n++}$('#count').textContent=n+' of '+rows.length+' profiles'}q.addEventListener('input',filter);k.addEventListener('change',filter);filter();
}
function download(p){
 const md='# '+p.name+'\n\n'+p.contribution_type+'\n\n'+['- Wikidata: '+(p.wikidata||'Not yet confirmed'),'- Birth: '+(p.birth||'Not established'),'- Death: '+(p.death||'Not established'),'- Fields: '+(p.fields||[]).join(', '),'- Occupations: '+(p.occupations||[]).join(', '),'- Works: '+(p.works||[]).join('; ')].join('\n')+'\n\n'+p.sections.map(s=>'## '+s.heading+'\n\n'+s.text+'\n').join('\n')+'\n## Sources\n\n'+p.references.map(r=>'[^'+r.id+']: '+r.label+' — '+r.url).join('\n')+'\n';
 const url=URL.createObjectURL(new Blob([md],{type:'text/markdown;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=p.id+'.en.md';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000)
}
function showProfile(p){
 if(!p)throw Error('Profile not found');
 document.title=p.name+' · Cyberlab Knowledge base';
 const n=new Map(p.references.map((r,i)=>[r.id,i+1])),seen=new Set();
 const citations=s=>esc(s).replace(/\[\^([a-z0-9-]+)\]/g,(m,id)=>{if(!n.has(id))return m;const first=!seen.has(id);seen.add(id);return '<sup><a '+(first?'id="cite-'+esc(id)+'" ':'')+'href="#ref-'+esc(id)+'" aria-label="Source '+n.get(id)+'">['+n.get(id)+']</a></sup>'});
 const sections=p.sections.map(s=>'<section><h2>'+esc(s.heading)+'</h2><p>'+citations(s.text)+'</p></section>').join('');
 const refs=p.references.map(r=>'<li id="ref-'+esc(r.id)+'"><a href="'+esc(safeUrl(r.url))+'">'+esc(r.label)+'</a>'+(seen.has(r.id)?' <a href="#cite-'+esc(r.id)+'" aria-label="Back to text">↩</a>':'')+'</li>').join('');
 $('#profile').innerHTML='<nav><a href="index.en.html">← Knowledge base</a><a href="../overdracht/docentverdieping/index.en.html#persoon='+encodeURIComponent(p.id)+'">Portrait Atlas</a><a href="'+esc(localPath(p.profile))+'" hreflang="nl">NL / EN</a><button type="button" id="download-md">Download Markdown</button>'+(p.wikidata?'<a href="https://www.wikidata.org/wiki/'+esc(p.wikidata)+'">Wikidata ↗</a>':'')+'</nav><header class="hero"><img src="'+esc(localPath(p.portrait))+'" alt="Stylized pixel-art illustration of '+esc(p.name)+'"><div><div class="label">'+esc(p.contribution_type)+'</div><h1>'+esc(p.name)+'</h1><p class="meta">'+(p.birth?'Born '+esc(p.birth):'Birth date not established')+(p.death?' · Died '+esc(p.death):'')+'</p><div class="tags">'+tags(p.fields)+'</div></div></header><p class="meta">Machine-assisted translation of the Dutch source profile. References are preserved; the English text has not been independently source-verified.</p>'+sections+'<section><h2>Metadata</h2><p><strong>Wikidata: </strong>'+(p.wikidata?'<a href="https://www.wikidata.org/wiki/'+esc(p.wikidata)+'">'+esc(p.wikidata)+'</a>':'Not yet confirmed')+'</p><p><strong>Occupations: </strong>'+esc((p.occupations||[]).join(' · ')||'Not established')+'</p><p><strong>Works: </strong>'+esc((p.works||[]).join(' · ')||'Not established')+'</p></section><section class="refs"><h2>Sources</h2><ol>'+refs+'</ol></section>';
 $('#download-md').addEventListener('click',()=>download(p));
 if(new URLSearchParams(location.search).get('download')==='md')download(p);
}
fetch('person-index.en.json').then(r=>{if(!r.ok)throw Error('English profiles are not available');return r.json()}).then(data=>{if($('#profile'))showProfile(data.find(p=>p.id===new URLSearchParams(location.search).get('id')));else showIndex(data)}).catch(e=>{const el=$('#profile')||$('#count');el.textContent='Unable to load English profiles. '+e.message;const a=document.createElement('a');a.href='index.html';a.textContent=' Open the Dutch knowledge base.';el.append(a)});
