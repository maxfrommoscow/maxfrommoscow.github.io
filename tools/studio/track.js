'use strict';
/* Rushil.eu analytics bridge for Rushil Professional Tools (not part of the delivered module).
 * The studio dispatches "rushil:studio" with {action, lang}. Only an allow-listed
 * action and the language reach Umami — never the hash (decor codes, layouts,
 * quiz answers), aliases, team names, countries, the browser id or prices.
 * The Umami script itself is told to drop query and hash. "share_open" only means
 * the share window was opened, not that anything was published. Events wait
 * briefly for the Umami script and are dropped if it never loads. */
(()=>{
 const actions=new Set(['open_home','open_room','open_textures','open_sample','open_calc',
  'open_lab','open_quiz','open_vote','open_cup','share_open','samples_saved','quiz_complete',
  'vote_recorded','cup_submitted']);
 const queue=[];let tries=0,timer=0;
 function flush(){
  timer=0;
  if(!window.umami){if(queue.length&&++tries<20)timer=setTimeout(flush,500);else queue.length=0;return}
  while(queue.length){const [name,data]=queue.shift();try{window.umami.track(name,data)}catch{}}
 }
 document.addEventListener('rushil:studio',e=>{
  const d=e.detail||{};if(!actions.has(d.action))return;
  queue.push(['studio_'+d.action,{lang:String(d.lang||'').slice(0,2)}]);
  if(!timer)flush()
 });
})();
