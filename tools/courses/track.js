'use strict';
/* Rushil.eu analytics bridge for Rushil Materials Academy (not part of the delivered module).
 * Sends to Umami only: which course was opened (number 1–7), the first Play per course,
 * read-aloud switched on, and clicks to the practicum or the Material Selector — with the
 * language. Never the time position, transcript text or anything typed. Events wait briefly
 * for the Umami script and are dropped if it never loads. */
(()=>{
 const queue=[];let tries=0,timer=0;const played=new Set();
 const lang=()=>String(new URL(location.href).searchParams.get('lang')||document.documentElement.lang||'').slice(0,2);
 const course=()=>+(document.getElementById('course')?.value||new URL(location.href).searchParams.get('course')||1)||1;
 function flush(){timer=0;
  if(!window.umami){if(queue.length&&++tries<20)timer=setTimeout(flush,500);else queue.length=0;return}
  while(queue.length){const [n,d]=queue.shift();try{window.umami.track(n,d)}catch{}}}
 const send=(n,d)=>{queue.push([n,{lang:lang(),...d}]);if(!timer)flush()};
 document.addEventListener('rushil:academy',e=>{const d=e.detail||{};if(d.action==='course_open')send('academy_course_open',{course:+d.course||0})});
 addEventListener('DOMContentLoaded',()=>{
  send('academy_course_open',{course:course()});
  const $=id=>document.getElementById(id);
  $('play')?.addEventListener('click',()=>{const c=course();if(!played.has(c)){played.add(c);send('academy_course_play',{course:c})}});
  $('voice')?.addEventListener('click',()=>{if($('voice').getAttribute('aria-pressed')!=='true')send('academy_voice',{course:course()})});
  $('kit')?.addEventListener('click',()=>send('academy_to_materials',{course:course()}));
  $('task')?.addEventListener('click',()=>send('academy_to_practicum',{course:course()}));
 });
})();
