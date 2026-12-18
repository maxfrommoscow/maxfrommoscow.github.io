'use strict';
/* Rushil.eu analytics bridge for Cut Planner (not part of the delivered module).
 * The planner dispatches "rushil:planner" with {action, lang, example}. Only an
 * allow-listed action name, the page language and the example flag are passed to
 * Umami — never sizes, names, prices, files or links. Loaded before app.js so the
 * first event (e.g. share_view on a received link) is not lost; events wait in a
 * short queue until the Umami script has arrived, and are dropped if it never does
 * (blocked, offline, or a local/preview host excluded by data-domains). */
(()=>{
 const allowed=new Set(['calculate','view_results','select_format','example','import','save','open','restore',
  'share_open','share_copy','share_native','share_view','pdf','csv','quote_summary','quote_copy','quote_open','samples','resource']);
 const queue=[];let tries=0,timer=0;
 function flush(){
  timer=0;
  if(!window.umami){if(queue.length&&++tries<20)timer=setTimeout(flush,500);else queue.length=0;return}
  while(queue.length){const [name,data]=queue.shift();try{window.umami.track(name,data)}catch{}}
 }
 document.addEventListener('rushil:planner',e=>{
  const d=e.detail||{};if(!allowed.has(d.action))return;
  queue.push(['planner_'+d.action,{lang:String(d.lang||'').slice(0,2),example:!!d.example}]);
  if(!timer)flush()
 });
})();
