// Rushil.eu: the logo of a tool leads back to the site home page, in the same tab.
// Language: ?lang= if it is a site language, otherwise the last language used on the site.
(()=>{
 const langs=['en','de','nl','pl','lt','lv','et','ru']
 let l=new URL(location.href).searchParams.get('lang')
 if(!langs.includes(l)){try{l=localStorage.getItem('rushil-lang')}catch{l=''}}
 if(!langs.includes(l))l='en'
 const base=location.protocol==='file:'?'https://www.rushil.eu':''
 document.querySelectorAll('a[data-home]').forEach(a=>{a.href=base+'/'+l+'/'})
})()
