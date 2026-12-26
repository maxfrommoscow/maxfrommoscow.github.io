'use strict';
/* Rushil.eu analytics bridge for Decor Try-On. The page dispatches "rushil:tryon"
 * with {action, lang}. Only an allow-listed action and the language reach Umami —
 * never the photo, its file name, the marked corners or the decor code. */
(()=>{
 const actions=new Set(['photo_ready','select_decor','save_jpg','samples']);
 const oncePerView=new Set(['select_decor']),seen=new Set(),queue=[];let tries=0,timer=0;
 function flush(){
  timer=0;
  if(!window.umami){if(queue.length&&++tries<20)timer=setTimeout(flush,500);else queue.length=0;return}
  while(queue.length){const [name,data]=queue.shift();try{window.umami.track(name,data)}catch{}}
 }
 document.addEventListener('rushil:tryon',e=>{
  const d=e.detail||{};if(!actions.has(d.action))return;
  if(oncePerView.has(d.action)){if(seen.has(d.action))return;seen.add(d.action)}
  queue.push(['tryon_'+d.action,{lang:String(d.lang||'').slice(0,2)}]);if(!timer)flush()
 });
})();
