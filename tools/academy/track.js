'use strict';
/* Rushil.eu analytics bridge for the Academy practicum (not part of the delivered module).
 * Sends "opened", "draft copied / saved / printed" and clicks to the site's quote form,
 * with the language only. Never the enquiry text or any values typed into it. */
(()=>{
 const queue=[];let tries=0,timer=0;
 function flush(){timer=0;
  if(!window.umami){if(queue.length&&++tries<20)timer=setTimeout(flush,500);else queue.length=0;return}
  while(queue.length){const [n,d]=queue.shift();try{window.umami.track(n,d)}catch{}}}
 const lang=String(new URL(location.href).searchParams.get('lang')||'').slice(0,2);
 const send=n=>{queue.push([n,{lang}]);if(!timer)flush()};
 send('practicum_open');
 addEventListener('DOMContentLoaded',()=>{
  const on=(id,n)=>document.getElementById(id)?.addEventListener('click',()=>send(n));
  on('copy','practicum_copy');on('save','practicum_save');on('print','practicum_print');
  document.getElementById('links')?.addEventListener('click',e=>{if(e.target.closest('a[href*="request-quote"]'))send('practicum_to_quote')});
 });
})();
