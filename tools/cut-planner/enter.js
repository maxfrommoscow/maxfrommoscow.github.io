'use strict';
(()=>{
 const languages=['en','ru','de','pl','nl','lt','lv','et'], u=new URL(location.href);
 let saved;try{saved=localStorage.getItem('rushil-lang')}catch{}
 const lang=[u.searchParams.get('lang'),saved,...(navigator.languages||[]).map(l=>l.slice(0,2))].find(l=>languages.includes(l))||'en';
 const target=new URL('./'+lang+'/'+(u.protocol==='file:'?'index.html':''),u);
 target.search=u.search;target.searchParams.delete('lang');target.hash=u.hash;location.replace(target.href)
})();
