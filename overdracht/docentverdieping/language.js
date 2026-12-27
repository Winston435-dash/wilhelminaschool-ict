'use strict';
// Preserve URL collection/person deep links, plus active view and equivalent
// facets across a language switch. All semantic IDs and person-array ordering
// are shared between the two data files, regardless of translated labels.
(()=>{
 const key='cyberlab-atlas-language-switch';
 const targetLang=document.documentElement.lang==='en'?'nl':'en';
 function facetAnchor(field,value){
  if(!value)return null;
  const person=people.find(p=>p[field].includes(value));
  return person?{id:person.id,index:person[field].indexOf(value)}:null;
 }
 function sync(link){
  const u=new URL(link.getAttribute('href'),location.href);u.search=location.search;u.hash=location.hash;u.searchParams.delete('lang');link.href=u.href;
 }
 for(const link of document.querySelectorAll('.language-switch')){
  sync(link);
  link.addEventListener('click',()=>{
   sync(link);
   try{sessionStorage.setItem(key,JSON.stringify({language:targetLang,view,domain:domains.findIndex(d=>d.name===domain),query:q.value,role:facetAnchor('roles',role.value),topic:facetAnchor('topics',topic.value),period:period.value,sort:sort.value}));}catch{}
  });
  window.addEventListener('hashchange',()=>sync(link));
 }
 function restore(){
  let state;
  try{state=JSON.parse(sessionStorage.getItem(key));if(!state||state.language!==document.documentElement.lang)return;sessionStorage.removeItem(key)}catch{return}
  const value=(field,anchor)=>anchor?(people.find(p=>p.id===anchor.id)?.[field]?.[anchor.index]||''):'';
  view=['galerij','tijdlijn','kenniskaart','selectie'].includes(state.view)?state.view:'galerij';
  domain=domains[state.domain]?.name||'';q.value=state.query||'';role.value=value('roles',state.role);topic.value=value('topics',state.topic);period.value=state.period||'';sort.value=state.sort||'featured';
  render();
 }
 if(loaded)restore();else {
  // Rendering the portraits updates #results; observe once, after data loads.
  const observer=new MutationObserver(()=>{if(loaded){observer.disconnect();restore()}});
  observer.observe(results,{childList:true,subtree:true,characterData:true});
 }
})();
