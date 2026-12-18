'use strict';
/* Rushil.eu analytics bridge for Design Boards (not part of the delivered module).
 * The module dispatches "rushil:boards" with {action, lang, mode, demo}. Only an
 * allow-listed action, the language, a known mode word and the demo flag reach
 * Umami — never the link, its #b1/#r1 fragment, titles, contacts, logos, decor
 * choices or comments. The Umami script itself is told to drop query and hash.
 * Events wait briefly for the Umami script and are dropped if it never loads. */
(()=>{
 const actions=new Set(['open','preview','save','selection','share_open','share_copy','share_native','client_view',
  'reply_open','reply_copy','reply_text','response_view','samples_open','samples_continue','pdf','png']);
 const modes=new Set(['edit','client','review','response','error']);
 const queue=[];let tries=0,timer=0;
 function flush(){
  timer=0;
  if(!window.umami){if(queue.length&&++tries<20)timer=setTimeout(flush,500);else queue.length=0;return}
  while(queue.length){const [name,data]=queue.shift();try{window.umami.track(name,data)}catch{}}
 }
 document.addEventListener('rushil:boards',e=>{
  const d=e.detail||{};if(!actions.has(d.action))return;
  queue.push(['boards_'+d.action,{lang:String(d.lang||'').slice(0,2),mode:modes.has(d.mode)?d.mode:'other',demo:!!d.demo}]);
  if(!timer)flush()
 });
})();
