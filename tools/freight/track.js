'use strict';
/* Rushil.eu analytics bridge for Freight Planner (not part of the delivered module).
 * The module dispatches "rushil:freight" with {action, lang, example}. Only an
 * allow-listed action, the language and whether the worked example is shown reach
 * Umami — never sheet sizes, quantities, rates, prices or the share link. The
 * Umami script itself is told to drop query and hash. Events wait briefly for the
 * Umami script and are dropped if it never loads. */
(()=>{
 const actions=new Set(['quote_open','quote_copy','share_copy','share_native','select_option','pdf','csv']);
 // Choosing a container row can repeat many times: count once per page view.
 const oncePerView=new Set(['select_option']),seen=new Set();
 const queue=[];let tries=0,timer=0;
 function flush(){
  timer=0;
  if(!window.umami){if(queue.length&&++tries<20)timer=setTimeout(flush,500);else queue.length=0;return}
  while(queue.length){const [name,data]=queue.shift();try{window.umami.track(name,data)}catch{}}
 }
 document.addEventListener('rushil:freight',e=>{
  const d=e.detail||{};if(!actions.has(d.action))return;
  if(oncePerView.has(d.action)){if(seen.has(d.action))return;seen.add(d.action)}
  queue.push(['freight_'+d.action,{lang:String(d.lang||'').slice(0,2),example:!!d.example}]);
  if(!timer)flush()
 });
})();
