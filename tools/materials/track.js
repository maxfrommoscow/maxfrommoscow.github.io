'use strict';
/* Rushil.eu analytics bridge for Material Selector / Technical Document Builder (not part of
 * the delivered module). Only "opened" and which export was built (zip, pdf, supplier request)
 * reach Umami, with the language. Never decor codes, project names, field values or files. */
(()=>{
 const queue=[];let tries=0,timer=0;
 function flush(){timer=0;
  if(!window.umami){if(queue.length&&++tries<20)timer=setTimeout(flush,500);else queue.length=0;return}
  while(queue.length){const [n,d]=queue.shift();try{window.umami.track(n,d)}catch{}}}
 const send=(n,d)=>{queue.push([n,d]);if(!timer)flush()};
 const lang=String(new URL(location.href).searchParams.get('lang')||'').slice(0,2);
 send('materials_open',{lang,view:location.hash==='#details'?'dossier':'selector'});
 const allowed=new Set(['materials_zip','materials_pdf','materials_ask']);
 document.addEventListener('rushil:academy',e=>{const d=e.detail||{};if(allowed.has(d.action))send(d.action,{lang:String(d.lang||'').slice(0,2)})});
})();
