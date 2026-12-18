// Rushil.eu: canonical and hreflang for the one-page tools, whose language is set by ?lang=.
// Every ?decor=, ?code=, ?t= … copy points to the clean address of the language shown.
// data-langs: the languages the tool is really translated into (others show English).
// data-course: number of courses, when ?course= selects different content.
(()=>{
 if(location.protocol==='file:')return
 const s=document.currentScript,langs=s.dataset.langs.split(','),courses=+s.dataset.course||0
 const q=new URLSearchParams(location.search),want=q.get('lang'),lang=langs.includes(want)?want:'en'
 const n=+q.get('course'),course=courses?'&course='+(Number.isInteger(n)&&n>=1&&n<=courses?n:1):''
 const url=l=>'https://www.rushil.eu'+location.pathname.replace(/index\.html$/,'')+'?lang='+l+course
 const add=(rel,href,hreflang)=>{const a=document.createElement('link');a.rel=rel;if(hreflang)a.hreflang=hreflang;a.href=href;document.head.append(a)}
 add('canonical',url(lang))
 langs.forEach(l=>add('alternate',url(l),l))
 add('alternate',url('en'),'x-default')
})()
