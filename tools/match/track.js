'use strict';
/* Rushil.eu analytics bridge for Decor Match (not part of the delivered module).
 * The module dispatches "rushil:match" with {action, lang, demo, shared}. Only an
 * allow-listed action, the language and the two yes/no flags reach Umami — never
 * the photo, its file name, the sampled colour or HEX, decor codes or the link.
 * The Umami script itself is told to drop query and hash. Events wait briefly for
 * the Umami script and are dropped if it never loads. */
(()=>{
 const actions=new Set(['photo_ready','select_colour','compare','select_decor','copy_link','share_native',
  'shared_view','palette_png','project','samples_open','samples_continue']);
 // Taps and arrow keys on the photo fire these on every move: count once per page view.
 const oncePerView=new Set(['select_colour','compare']),seen=new Set();
 const queue=[];let tries=0,timer=0;
 function flush(){
  timer=0;
  if(!window.umami){if(queue.length&&++tries<20)timer=setTimeout(flush,500);else queue.length=0;return}
  while(queue.length){const [name,data]=queue.shift();try{window.umami.track(name,data)}catch{}}
 }
 document.addEventListener('rushil:match',e=>{
  const d=e.detail||{};if(!actions.has(d.action))return;
  if(oncePerView.has(d.action)){if(seen.has(d.action))return;seen.add(d.action)}
  queue.push(['match_'+d.action,{lang:String(d.lang||'').slice(0,2),demo:!!d.demo,shared:!!d.shared}]);
  if(!timer)flush()
 });
})();
