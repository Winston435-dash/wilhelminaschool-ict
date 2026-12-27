/* Exact, lossless integer scaling of the existing artwork. No added or inferred detail. */
(function(){
 'use strict';
 const SCALE=4;
 function makeButton(text){const b=document.createElement('button');b.type='button';b.className='button hd-download';b.textContent=text;return b;}
 function pngDownload(canvas,filename){return new Promise((resolve,reject)=>canvas.toBlob(blob=>{
  if(!blob){reject(new Error('PNG export unavailable'));return;}
  const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=filename;a.hidden=true;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);resolve();
 },'image/png'));}
 function load(src){return new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(new Error('Source image unavailable'));img.src=src;});}
 function sourceURL(sheet){if(!/^(?:\.\.\/galerij\/)?[a-zA-Z0-9._-]+$/.test(sheet||''))throw new Error('Invalid portrait path');const url=new URL(sheet,location.href);if(url.origin!==location.origin)throw new Error('Invalid portrait origin');return url.href;}
 async function render(p){
  const img=await load(sourceURL(p.sheet)),cols=Number(p.cols),rows=Number(p.rows),row=Number(p.row),col=Number(p.col);
  if(![cols,rows,row,col].every(Number.isInteger)||cols<1||rows<1||row<0||col<0||row>=rows||col>=cols||img.naturalWidth%cols||img.naturalHeight%rows)throw new Error('Invalid tile geometry');
  const w=img.naturalWidth/cols,h=img.naturalHeight/rows,c=document.createElement('canvas');c.width=w*SCALE;c.height=h*SCALE;c.className='portrait hd-portrait';
  const ctx=c.getContext('2d',{alpha:false});if(!ctx)throw new Error('Canvas unavailable');ctx.imageSmoothingEnabled=false;ctx.drawImage(img,col*w,row*h,w,h,0,0,c.width,c.height);return c;
 }
 function mount(p,photo,frame,buttons,language){
  if(!photo||!frame||!buttons)return;const en=language==='en',name=p.name||'Portrait',label=photo.getAttribute('aria-label')||photo.getAttribute('alt')||name;
  const status=document.createElement('span');status.className='hd-status';status.setAttribute('role','status');
  const btn=makeButton(en?'HD PNG ↓':'HD PNG ↓');btn.disabled=true;btn.hidden=true;buttons.append(btn,status);
  render(p).then(c=>{
   if(!frame.isConnected||!photo.isConnected)return;
   c.setAttribute('role','img');c.setAttribute('aria-label',label);c.title=(en?'Original pixels, 4× resolution: ':'Oorspronkelijke pixels, 4× resolutie: ')+c.width+' × '+c.height+' px';
   photo.replaceWith(c);btn.hidden=false;btn.disabled=false;
   btn.textContent=(en?'Download PNG':'Download PNG')+' · '+c.width+' × '+c.height;
   btn.setAttribute('aria-label',(en?'Download original artwork at four times resolution: ':'Download oorspronkelijk beeld op viermaal de resolutie: ')+name);
   status.textContent=en?'4× resolution · original pixels':'4× resolutie · oorspronkelijke pixels';
   btn.addEventListener('click',async()=>{btn.disabled=true;try{const id=String(p.id||name).replace(/[^a-zA-Z0-9_-]+/g,'-');await pngDownload(c,id+'-4x.png');status.textContent=en?'PNG downloaded':'PNG gedownload';}catch{status.textContent=en?'Download failed. Please try again.':'Download mislukt. Probeer opnieuw.';}finally{btn.disabled=false;}});
  }).catch(()=>{btn.remove();status.textContent=en?'Original image shown. HD export unavailable.':'Oorspronkelijk beeld weergegeven. HD-export niet beschikbaar.';});
 }
 window.CyberlabHD={mount,render};
})();
