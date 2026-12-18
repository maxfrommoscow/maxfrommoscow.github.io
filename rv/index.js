/* Rushil Visuals 1.0 | public static export & Next.js adapter */
(function () {
'use strict'
const consent = {
 "ru": [
  "Я ознакомился с ",
  "политикой конфиденциальности",
  " и согласен на использование моих данных для ответа на этот запрос."
 ],
 "en": [
  "I have read the ",
  "privacy policy",
  " and consent to my details being used to answer this enquiry."
 ],
 "de": [
  "Ich habe die ",
  "Datenschutzerklärung",
  " gelesen und willige ein, dass meine Daten zur Beantwortung dieser Anfrage verwendet werden."
 ],
 "pl": [
  "Zapoznałem się z ",
  "polityką prywatności",
  " i wyrażam zgodę na wykorzystanie moich danych w celu odpowiedzi na to zapytanie."
 ],
 "lv": [
  "Esmu iepazinies ar ",
  "privātuma politiku",
  " un piekrītu, ka mani dati tiek izmantoti atbildei uz šo pieprasījumu."
 ],
 "lt": [
  "Susipažinau su ",
  "privatumo politika",
  " ir sutinku, kad mano duomenys būtų naudojami atsakant į šią užklausą."
 ],
 "et": [
  "Olen tutvunud ",
  "privaatsuspoliitikaga",
  " ja nõustun, et minu andmeid kasutatakse sellele päringule vastamiseks."
 ],
 "nl": [
  "Ik heb het ",
  "privacybeleid",
  " gelezen en ga ermee akkoord dat mijn gegevens worden gebruikt om deze aanvraag te beantwoorden."
 ]
}
const apps = ["kitchens-worktops","facades","washrooms-cubicles","lockers-partitions","healthcare","education","offices","hospitality","retail","laboratories","public-spaces","balconies-exterior"]
const decors = [
 [
  "9402",
  "Baltic Maple",
  "baltic-maple-9402"
 ],
 [
  "9322",
  "Calacatta Elegance",
  "calacatta-elegance-9322"
 ],
 [
  "8626",
  "Columbia Walnut",
  "columbia-walnut-8626"
 ],
 [
  "9356",
  "Espresso Oak",
  "espresso-oak-9356"
 ],
 [
  "9325",
  "Midnight Marquina",
  "midnight-marquina-9325"
 ],
 [
  "9330",
  "Pietra Grey",
  "pietra-grey-9330"
 ]
]
const pairs = [['9402','8626'],['9322','9325'],['9356','9330']]
const copy = {
ru: {"title":"HPL для мебели, интерьеров и фасадов","lead":"Примерьте сочетание декоров на кухне, затем выберите образцы для своего проекта.","select":"Выбрать декор","quote":"Запросить цену","switch":"Сменить сочетание","palette":"Декоры для вашего проекта","all":"Все декоры","studio":"Визуализатор","board":"Создать презентацию","samples":"Заказать образцы","note":"Визуализация. Цвет и рисунок уточняйте по образцу.","kitchen":"Кухня","crop":"Фрагмент","full":"Весь лист","room":"В интерьере","go":"К образцам","ideas":"Идеи применения","compare":"Сравните стыки","wall":"Ширина стены","width":"Ширина панели","joints":"Стыков","rule":"Схема без подрезки, зазоров и запаса. Проверьте формат для выбранной серии.","sections":"Разделы","more":"Подробнее","loading":"Загрузка…","open":"Смотреть в студии","factory":"Производство","team":"Команда","projects":"Проекты","layout":"Пример раскладки","contact":"Контакты","panel":"Структура панели","split":"Раздвинуть слои","rotate":"Поворот","diagram":"Условная схема, масштаб и состав зависят от серии.","detail":"Деталь","save":"Сохранить подборку","finder":"Подбор продукта"},
en: {"title":"HPL for furniture, interiors and façades","lead":"Try a pair of decors in the kitchen and choose samples for your project.","select":"Choose a decor","quote":"Request a quote","switch":"Change pairing","palette":"Decors for your project","all":"All decors","studio":"Room visualiser","board":"Create a presentation","samples":"Request samples","note":"Illustration. Check colour and pattern against a sample.","kitchen":"Kitchen","crop":"Detail","full":"Full sheet","room":"In a room","go":"Go to samples","ideas":"Application ideas","compare":"Compare joints","wall":"Wall width","width":"Panel width","joints":"Joints","rule":"Diagram excludes trimming, gaps and waste. Confirm the format for your range.","sections":"Sections","more":"More","loading":"Loading…","open":"Open in Studio","factory":"Manufacturing","team":"Team","projects":"Projects","layout":"Layout example","contact":"Contact","panel":"Panel structure","split":"Separate layers","rotate":"Rotate","diagram":"Schematic only. Scale and composition vary by range.","detail":"Detail","save":"Save selection","finder":"Product finder"},
de: {"title":"HPL für Möbel, Innenräume und Fassaden","lead":"Testen Sie Dekorpaare in der Küche und wählen Sie Muster für Ihr Projekt.","select":"Dekor wählen","quote":"Angebot anfordern","switch":"Kombination ändern","palette":"Dekore für Ihr Projekt","all":"Alle Dekore","studio":"Raumvisualisierung","board":"Präsentation erstellen","samples":"Muster anfordern","note":"Visualisierung. Farbe und Muster am Original prüfen.","kitchen":"Küche","crop":"Ausschnitt","full":"Ganze Platte","room":"Im Raum","go":"Zu den Mustern","ideas":"Anwendungsideen","compare":"Fugen vergleichen","wall":"Wandbreite","width":"Plattenbreite","joints":"Fugen","rule":"Skizze ohne Beschnitt, Fugenbreite und Verschnitt. Format der Serie prüfen.","sections":"Abschnitte","more":"Mehr","loading":"Lädt…","open":"Im Studio öffnen","factory":"Produktion","team":"Team","projects":"Projekte","layout":"Verlegebeispiel","contact":"Kontakt","panel":"Plattenaufbau","split":"Schichten trennen","rotate":"Drehen","diagram":"Schematisch. Maßstab und Aufbau variieren je nach Serie.","detail":"Detail","save":"Auswahl speichern","finder":"Produktfinder"},
pl: {"title":"HPL do mebli, wnętrz i elewacji","lead":"Sprawdź połączenie dekorów w kuchni i wybierz próbki do projektu.","select":"Wybierz dekor","quote":"Poproś o wycenę","switch":"Zmień zestaw","palette":"Dekory do Twojego projektu","all":"Wszystkie dekory","studio":"Wizualizator","board":"Utwórz prezentację","samples":"Zamów próbki","note":"Wizualizacja. Sprawdź kolor i wzór na próbce.","kitchen":"Kuchnia","crop":"Fragment","full":"Cały arkusz","room":"We wnętrzu","go":"Do próbek","ideas":"Pomysły na zastosowanie","compare":"Porównaj łączenia","wall":"Szerokość ściany","width":"Szerokość płyty","joints":"Łączenia","rule":"Schemat pomija docinanie, szczeliny i zapas. Sprawdź format serii.","sections":"Sekcje","more":"Więcej","loading":"Ładowanie…","open":"Otwórz w Studio","factory":"Produkcja","team":"Zespół","projects":"Projekty","layout":"Przykład układu","contact":"Kontakt","panel":"Budowa płyty","split":"Rozsuń warstwy","rotate":"Obróć","diagram":"Schemat poglądowy. Skala i skład zależą od serii.","detail":"Detal","save":"Zapisz zestaw","finder":"Dobierz produkt"},
lv: {"title":"HPL mēbelēm, interjeram un fasādēm","lead":"Izmēģiniet dekoru kombināciju virtuvē un izvēlieties paraugus savam projektam.","select":"Izvēlēties dekoru","quote":"Pieprasīt cenu","switch":"Mainīt kombināciju","palette":"Dekori jūsu projektam","all":"Visi dekori","studio":"Vizualizators","board":"Veidot prezentāciju","samples":"Pasūtīt paraugus","note":"Vizualizācija. Pārbaudiet krāsu un rakstu pēc parauga.","kitchen":"Virtuve","crop":"Fragments","full":"Visa loksne","room":"Interjerā","go":"Uz paraugiem","ideas":"Lietojuma idejas","compare":"Salīdziniet šuves","wall":"Sienas platums","width":"Paneļa platums","joints":"Šuves","rule":"Shēma neietver apgriešanu, spraugas un rezervi. Pārbaudiet sērijas formātu.","sections":"Sadaļas","more":"Vairāk","loading":"Ielādē…","open":"Atvērt studijā","factory":"Ražošana","team":"Komanda","projects":"Projekti","layout":"Izkārtojuma piemērs","contact":"Kontakti","panel":"Paneļa uzbūve","split":"Atdalīt slāņus","rotate":"Pagriezt","diagram":"Shematisks attēls. Mērogs un sastāvs ir atkarīgi no sērijas.","detail":"Detaļa","save":"Saglabāt izlasi","finder":"Produktu atlase"},
lt: {"title":"HPL baldams, interjerui ir fasadams","lead":"Išbandykite dekorų derinį virtuvėje ir pasirinkite pavyzdžius projektui.","select":"Rinktis dekorą","quote":"Prašyti kainos","switch":"Keisti derinį","palette":"Dekorai jūsų projektui","all":"Visi dekorai","studio":"Vizualizatorius","board":"Kurti pristatymą","samples":"Užsakyti pavyzdžius","note":"Vizualizacija. Spalvą ir raštą patikrinkite pagal pavyzdį.","kitchen":"Virtuvė","crop":"Fragmentas","full":"Visas lakštas","room":"Interjere","go":"Į pavyzdžius","ideas":"Pritaikymo idėjos","compare":"Palyginkite siūles","wall":"Sienos plotis","width":"Plokštės plotis","joints":"Siūlės","rule":"Schemoje nėra apipjovimo, tarpų ir atsargos. Patikrinkite serijos formatą.","sections":"Skyriai","more":"Daugiau","loading":"Įkeliama…","open":"Atidaryti studijoje","factory":"Gamyba","team":"Komanda","projects":"Projektai","layout":"Išdėstymo pavyzdys","contact":"Kontaktai","panel":"Plokštės sandara","split":"Atskirti sluoksnius","rotate":"Sukti","diagram":"Schema. Mastelis ir sudėtis priklauso nuo serijos.","detail":"Detalė","save":"Išsaugoti rinkinį","finder":"Produkto parinkimas"},
et: {"title":"HPL mööblile, interjöörile ja fassaadidele","lead":"Proovige dekooripaari köögis ja valige oma projekti jaoks näidised.","select":"Vali dekoor","quote":"Küsi pakkumist","switch":"Vaheta paari","palette":"Dekoorid sinu projektile","all":"Kõik dekoorid","studio":"Visualiseerija","board":"Loo esitlus","samples":"Telli näidised","note":"Visualiseering. Kontrollige värvi ja mustrit näidiselt.","kitchen":"Köök","crop":"Fragment","full":"Terve plaat","room":"Interjööris","go":"Näidiste juurde","ideas":"Kasutusideed","compare":"Võrdle vuuke","wall":"Seina laius","width":"Paneeli laius","joints":"Vuuke","rule":"Skeem ei arvesta lõikamist, vahesid ega varu. Kontrollige sarja formaati.","sections":"Jaotised","more":"Veel","loading":"Laadimine…","open":"Ava stuudios","factory":"Tootmine","team":"Meeskond","projects":"Projektid","layout":"Paigutuse näide","contact":"Kontakt","panel":"Paneeli ehitus","split":"Eralda kihid","rotate":"Pööra","diagram":"Skeem. Mõõtkava ja koostis sõltuvad sarjast.","detail":"Detail","save":"Salvesta valik","finder":"Tootevalik"},
nl: {"title":"HPL voor meubels, interieurs en gevels","lead":"Probeer twee decors in een keuken en kies stalen voor uw project.","select":"Kies een decor","quote":"Offerte aanvragen","switch":"Andere combinatie","palette":"Decors voor uw project","all":"Alle decors","studio":"Ruimtevisualisatie","board":"Presentatie maken","samples":"Stalen aanvragen","note":"Visualisatie. Controleer kleur en patroon met een staal.","kitchen":"Keuken","crop":"Detail","full":"Hele plaat","room":"In de ruimte","go":"Naar de stalen","ideas":"Toepassingsideeën","compare":"Vergelijk naden","wall":"Wandbreedte","width":"Plaatbreedte","joints":"Naden","rule":"Schema zonder snijverlies, tussenruimte of reserve. Controleer het formaat van de serie.","sections":"Onderdelen","more":"Meer","loading":"Laden…","open":"Open in Studio","factory":"Productie","team":"Team","projects":"Projecten","layout":"Indelingsvoorbeeld","contact":"Contact","panel":"Plaatopbouw","split":"Lagen scheiden","rotate":"Draaien","diagram":"Schematisch. Schaal en samenstelling verschillen per serie.","detail":"Detail","save":"Selectie opslaan","finder":"Productkeuze"},
}

const browser = typeof document !== 'undefined'
const base = browser ? new URL('.',document.currentScript.src).href : '/rv/'
const demo = browser && document.documentElement.hasAttribute('data-rv-preview')
const origin = demo ? 'https://www.rushil.eu' : ''
const V = '?v=mask2' // surface fix 15.12.2026: new pair1–3 renders and room.js
const img = id => base+'img/'+id+'.webp'+(/^pair\d$/.test(id)?V:'')
const get = id=>decors.find(row=>row[0]===id)
const codeList = n=>[...pairs[n],...pairs.filter((_,i)=>i!==n).flat()]
const esc = v=>String(v).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
const studio = (l,p)=>origin+'/tools/studio/?lang='+l+'#room/kitchen/'+p.join('/')
const board = (l,p)=>origin+'/tools/boards/?lang='+l+'&from=match&codes='+p.join(',')
const local = (l,path)=>origin+'/'+l+'/'+path+'/'
const link = (href,s,cls='',event='')=>`<a class="rv-link ${cls}" href="${esc(href)}" ${event?'data-umami-event="rv_'+event+'"':''}>${esc(s)} <span aria-hidden="true">↗</span></a>`
const cards = (l,i)=>codeList(i).map((id,j)=>{
 const [,name,slug]=get(id)
 return `<a href="${local(l,'decors/'+slug)}" data-umami-event="rv_swatch" class="rv-card ${j<2?'rv-picked':''}"><img width="288" height="192" loading="lazy" src="${img(id)}" alt=""><small>${id}</small><strong>${name}</strong></a>`
}).join('')
function hero(l){
 const t=copy[l]
 return `<div class="rv rv-home" data-rv-hero="${l}">
 <section class="rv-stage">
 <div class="rv-photo"><img fetchpriority="high" width="1480" height="833" src="${img('pair1')}" alt="${t.kitchen} · 9402 / 8626"></div>
 <div class="rv-message"><div class="rv-tag">Rushil Decor <b>/</b> VIR</div>
 <h1>${t.title}</h1><p>${t.lead}</p>
 <div class="rv-row">${link('#rv-palette',t.select,'rv-red','palette')+link(local(l,'request-quote'),t.quote,'','quote')}</div></div>
 <div class="rv-switch" role="group" aria-label="${t.switch}">
 <div class="rv-tag">${t.switch}</div>
 <div class="rv-pairs">${pairs.map((p,i)=>`<button type="button" aria-label="${p.map(id=>get(id)[1]+' '+id).join(' + ')}" aria-pressed="${i===0}" data-umami-event="rv_pair" data-umami-event-pair="${p.join('-')}">${p.map(id=>`<img src="${img(id)}" width="32" height="44" alt="">`).join('')}</button>`).join('')}</div>
 <div class="rv-status" aria-live="polite">9402 + 8626</div></div>
 </section>
 <section class="rv-inner" id="rv-palette"><div class="rv-row rv-between"><h2>${t.palette}</h2>${link(local(l,'decors'),t.all)}</div>
 <div class="rv-cards">${cards(l,0)}</div>
 <div class="rv-row rv-choices">${link(studio(l,pairs[0]),t.studio,'rv-dark','studio')+link(board(l,pairs[0]),t.board,'','board')+link(local(l,'request-samples'),t.samples,'rv-red','samples')+(!demo?link('#finder',t.finder):'')}</div><small>${t.note}</small></section></div>`
}
if(!browser){module.exports={hero,copy,consent,apps,pairs};return}
const one=(p,s)=>p.querySelector(s),all=(p,s)=>Array.from(p.querySelectorAll(s))
function block(html,cls=''){
 const e=document.createElement('div')
 e.className='rv '+cls
 e.dataset.rvInjected='1'
 e.innerHTML=html
 return e
}
function swap(box,url,alt,done,fail){
 const next=new Image()
 box._rv=next
 next.alt=alt
 next.onload=()=>{
   if(box._rv!==next)return
   const old=box.querySelectorAll('img')
   next.className='rv-fade'
   box.append(next)
   setTimeout(()=>old.forEach(n=>n.remove()),290)
   done?.()
 }
 next.onerror=()=>{if(box._rv===next)fail?.()}
 next.src=url
}
function setupHero(main,l){
 let root=one(main,'[data-rv-hero]')
 if(!root){
  const first=main.firstElementChild
  if(!demo&&(!first||!one(first,'h1')||!one(first,'a[href="#finder"]')))return
  const tmp=block(hero(l))
  root=tmp.firstElementChild
  if(demo)main.prepend(root)
  else {
   const activate=()=>{
    if(!first.isConnected||one(main,'[data-rv-hero]')||getComputedStyle(document.documentElement).getPropertyValue('--rv-css').trim()!=='1')return
    root.dataset.rvInjected='1'
    first.before(root)
    first.classList.add('rv-off')
    setupHero(main,l)
   }
   const photo=one(root,'.rv-photo img')
   if(photo.complete&&photo.naturalWidth)activate()
   else photo.addEventListener('load',activate,{once:true})
   return
  }
 }
 if(root._bound)return
 root._bound=true
 const t=copy[l],status=one(root,'.rv-status')
 const finder=one(root,'a[href="#finder"]')
 if(finder&&!document.getElementById('finder'))finder.remove()
 const buttons=all(root,'.rv-pairs button')
 let current=0
 buttons.forEach((b,i)=>b.onclick=()=>{
  const pair=pairs[i]
  status.textContent=t.loading
  swap(one(root,'.rv-photo'),img('pair'+(i+1)),t.kitchen+' · '+pair.join(' / '),()=>{
   current=i
   buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
   status.textContent=pair.join(' + ')
   one(root,'.rv-cards').innerHTML=cards(l,i)
   one(root,'.rv-choices a').href=studio(l,pair)
   all(root,'.rv-choices a')[1].href=board(l,pair)
  },()=>{status.innerHTML=link(studio(l,pair),t.open);buttons[current].setAttribute('aria-pressed','true')})
 })
}
function forms(l){
 const [before,label,after]=consent[l]
 for(const input of all(document,'input[name="consent"][type="checkbox"]')){
  const s=input.nextElementSibling
  if(!s||s.tagName!=='SPAN'||one(s,'a')||!s.textContent.startsWith(before.trim())||!s.textContent.includes(after.trim()))continue
  const a=document.createElement('a')
  a.href=local(l,'privacy');a.textContent=label;a.target='_blank';a.rel='noopener noreferrer';a.className='rv-privacy'
  // Preserve the actual React-managed controls, text nodes and validation markers.
  const nodes=Array.from(s.childNodes)
  const left=nodes.find(n=>n.nodeType===3&&n.data.trim()===before.trim())
  if(left)left.after(a)
  else {
   const n=nodes.find(n=>n.nodeType===3&&n.data===before+after)
   if(n)n.splitText(before.length).before(a)
  }
 }
}
const products={
 topaz:['pair1','edge-topaz','kitchens-worktops'],
 vault:['washrooms-cubicles','edge-vault','lockers-partitions'],
 klads:['facades','edge-klads','balconies-exterior'],
 'compact-hpl':['lockers-partitions','edge-topaz','washrooms-cubicles'],
 'decorative-hpl':['offices','edge-wood','retail'],
 jumbo:['public-spaces','offices','hospitality']
}
function gallery(l,ids,label){
 const t=copy[l]
 const g=block(`<div class="rv-picture"><img src="${img(ids[0])}" alt="${esc(label)}" width="762" height="500"></div>
 ${ids.length>1?`<div class="rv-thumbs">${ids.map((k,i)=>`<button type="button" aria-pressed="${i===0}" aria-label="${esc(label)} · ${i+1} / ${ids.length}"><img src="${img(k)}" alt=""><span>0${i+1}</span></button>`).join('')}</div>`:''}
 <small>${t.note}</small>`,'rv-gallery')
 const buttons=all(g,'button')
 buttons.forEach((b,i)=>b.onclick=()=>swap(one(g,'.rv-picture'),img(ids[i]),label+' · '+(i+1),()=>buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)))))
 return g
}
function page(main,l,type,slug){
 const h=one(main,'h1'),t=copy[l]
 if(!h||one(main,'.rv-gallery'))return
 const ids=type==='products'?products[slug]:apps.includes(slug)?[slug]:null
 if(!Array.isArray(ids))return
 const g=gallery(l,ids,h.textContent)
 h.after(g)
 const heads=all(main,'section h2').filter(n=>!n.closest('.rv'))
 const links=heads.map((el,i)=>{
  if(!el.id)el.id='rv-section-'+i
  el.classList.add('rv-anchor')
  return link('#'+el.id,el.textContent)
 })
 const nav=block(`<nav aria-label="${t.sections}">${link(local(l,'decors'),t.all)+link(local(l,'request-quote'),t.quote,'rv-red','quote')+links.join('')}</nav>`,'rv-nav')
 const sec=h.closest('section')
 if(sec)sec.after(nav)
 if(type==='products'&&['compact-hpl','topaz'].includes(slug))nav.after(panel(l))
}
function tiles(main,l,home){
 const anchors=all(main,'li > a[href*="/applications/"]').filter(a=>apps.includes(a.pathname.split('/')[3]))
 if(anchors.length!==12||one(main,'.rv-tile'))return
 const ul=anchors[0].closest('ul')
 if(!ul)return
 const selected=home?anchors.slice(0,3):anchors
 selected.forEach(a=>{
  const pic=new Image()
  pic.className='rv-tile';pic.loading='lazy';pic.alt='';pic.src=img(a.pathname.split('/')[3])
  pic.onerror=()=>pic.remove()
  a.prepend(pic)
 })
 if(home&&one(ul.closest('section')||main,'a[href="/'+l+'/applications/"]')){
  ul.classList.add('rv-three')
  anchors.slice(3).forEach(a=>a.parentElement.classList.add('rv-off'))
 }
 ul.after(block(`<small>${copy[l].note}</small>`,'rv-note'))
}


let roomScript
async function renderRoom(id){
 if(!roomScript)roomScript=new Promise((ok,no)=>{
  const s=document.createElement('script')
  s.src=base+'room.js'+V;s.onload=ok;s.onerror=no;document.head.append(s)
 })
 await roomScript
 window.RVRoom.base=base
 return window.RVRoom.render('kitchen',[id,id==='8626'?'9402':'8626'],k=>get(k)?img(k):'/decors/'+encodeURIComponent(k)+'.webp',false)
}
function decorate(main,l){
 const photo=one(main,'img[src^="/decors/view/"]')
 if(!photo||one(main,'.rv-views'))return
 const box=photo.parentElement,full=one(box.parentElement,'a[href^="/decors/large/"]')
 const id=full?.getAttribute('href').match(/\/large\/([\w.-]+)\.webp$/)?.[1]
 if(!id)return
 const t=copy[l],href=studio(l,[id,id==='8626'?'9402':'8626'])
 const controls=block(`<div class="rv-row"><strong>${esc(id)}</strong>
 <button type="button" aria-pressed="true">${t.crop}</button><button type="button" aria-pressed="false">${t.full}</button><button type="button" data-umami-event="rv_room" aria-pressed="false">${t.room}</button></div>
 <div class="rv-row">${link(href,t.open)}<button type="button" class="rv-red">${t.go} ↓</button></div><small role="status">${t.note}</small>`,'rv-views')
 box.after(controls)
 const tabs=all(controls,'.rv-row:first-child button'),status=one(controls,'small')
 let seq=0
 tabs.forEach((b,i)=>b.onclick=async()=>{
  const token=++seq
  try{
   status.textContent=t.loading
   let node
   if(i===1){node=new Image();node.src=full.href;node.alt=photo.alt;await node.decode()}
   if(i===2){node=await renderRoom(id);node.setAttribute('role','img');node.setAttribute('aria-label',t.kitchen+' · '+id)}
   if(token!==seq)return
   one(box,'.rv-overlay')?.remove()
   if(node){
    node.className='rv-overlay rv-fade'
    box.append(node)
   }
   tabs.forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
   status.textContent=t.note
  }catch{
   if(token===seq)status.innerHTML=link(i===1?full.href:href,i===1?t.full:t.open)
  }
 })
 one(controls,'.rv-red').onclick=()=>{
  const target=one(main,'section dl + div button[aria-pressed]')||one(main,'section button[aria-pressed]:not(.rv button)')
  if(target){target.focus({preventScroll:true});target.scrollIntoView({block:'center'})}
  else location.assign(local(l,'request-samples'))
 }
}
function joints(l){
 const t=copy[l]
 const root=block(`<div><div class="rv-tag">${t.layout}</div><h2>${t.compare}</h2>
 <label>${t.wall} · <output>4800</output> mm<input type="range" min="2000" max="9000" value="4800" step="100"></label>
 <div class="rv-row" role="group" aria-label="${t.width}">${[650,1300,1830].map(w=>`<button type="button" data-w="${w}" aria-pressed="${w===1300}">${w} mm</button>`).join('')}</div>
 <small>${t.rule}</small></div><div><svg viewBox="0 0 920 275" role="img" aria-label="${t.layout}"></svg><strong aria-live="polite"></strong></div>`,'rv-inner rv-sim')
 const slider=one(root,'input'),buttons=all(root,'button')
 let width=1300
 const draw=()=>{
  const w=Number(slider.value),n=Math.ceil(w/width)
  one(root,'output').textContent=w
  one(root,'strong').textContent=t.joints+' · '+(n-1)
  one(root,'svg').innerHTML=Array.from({length:n},(_,i)=>`<rect class="rv-fade" x="${10+i*width/10}" y="12" width="${Math.min(width,w-i*width)/10}" height="250" fill="${i%2?'#b98d6a':'#d8b697'}" stroke="#191919" stroke-width="2"/>`).join('')
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.w===width)))
 }
 slider.oninput=draw
 buttons.forEach(b=>b.onclick=()=>{width=+b.dataset.w;draw()})
 draw();return root
}
function panel(l){
 const t=copy[l]
 const root=block(`<div><h2>${t.panel}</h2><label>${t.rotate}<input type="range" min="-60" max="60" value="-25"></label>
 <div class="rv-row"><button type="button" aria-pressed="false">${t.split}</button>
 <button type="button" aria-pressed="true">9402</button><button type="button" aria-pressed="false">9322</button></div>
 <small>${t.diagram}</small></div><div class="rv-model" aria-hidden="true"><div><i></i><i></i><i></i></div></div>`,'rv-inner rv-sim')
 const [explode,a,b]=all(root,'button'),m=one(root,'.rv-model div'),r=one(root,'input')
 explode.onclick=()=>explode.setAttribute('aria-pressed',String(m.classList.toggle('rv-separated')))
 r.oninput=()=>m.style.setProperty('--tilt',r.value+'deg')
 for(const button of [a,b])button.onclick=()=>{
  m.style.setProperty('--mat','url("'+img(button.textContent)+'")')
  for(const x of [a,b])x.setAttribute('aria-pressed',String(x===button))
 }
 a.onclick()
 return root
}
function inspiration(l){
 const t=copy[l]
 const root=block(`<div class="rv-tag">Rushil / 01—03</div><h2>${t.ideas}</h2><div class="rv-scenes"></div><small>${t.note}</small>`,'rv-inner rv-inspire')
 ;['kitchens-worktops','hospitality','offices'].forEach((slug,i)=>{
  const p=pairs[i],card=block(`<a href="${local(l,'applications/'+slug)}"><img loading="lazy" src="${img(slug)}" alt="${t.ideas} · 0${i+1}"></a><p>${p.map(k=>get(k)[1]).join(' + ')}</p>${link(board(l,p),t.board,'','idea_board')}`,'rv-scene')
  one(root,'.rv-scenes').append(card)
 })
 return root
}
async function media(main,l,about){
 if(demo)return
 try{
  const key=main._rvKey
  const res=await fetch(base+'media.json',{credentials:'omit'})
  if(!res.ok)return
  const entries=await res.json()
  if(!Array.isArray(entries)||!main.isConnected)return
  const safe=(file,extension)=>typeof file==='string'&&/^[a-zA-Z0-9_-]+\.[a-z0-9]+$/.test(file)&&file.endsWith(extension)
  for(const e of entries){
   if(e.approved!==true||!safe(e.photo,'.webp')||!e.text?.[l]||!(about?['factory','team','projects']:['projects']).includes(e.group))continue
   const c=e.text[l],t=copy[l],photo=base+'real/'+e.photo
   const card=block(`<div><div class="rv-tag">${t[e.group]}</div><h2>${esc(c.title)}</h2><p>${esc(c.caption)}</p>${link(local(l,'contact'),t.contact)}</div>`,'rv-inner rv-sim')
   const im=new Image()
   im.alt=c.title;im.src=photo
   await im.decode().catch(()=>{})
   if(!im.naturalWidth)continue
   if(safe(e.video,'.mp4')&&safe(c.captions,'.vtt')){
    const v=document.createElement('video');v.controls=true;v.playsInline=true;v.preload='none';v.poster=photo;v.src=base+'real/'+e.video
    const sub=document.createElement('track');sub.kind='captions';sub.srclang=l;sub.src=base+'real/'+c.captions;sub.default=true;v.append(sub);card.append(v)
   }else card.append(im)
   if(main._rvKey===key)main.append(card)
  }
 }catch{/* No verified material available. */}
}
function mount(){
 const parts=location.pathname.split('/').filter(Boolean)
 const [l,type,slug]=demo?['ru']:parts
 if(!Object.hasOwn(copy,l))return
 forms(l)
 const main=one(document,'main')
 if(!main||(!demo&&!one(main,'h1')))return
 const key=demo?'preview':parts.join('/')
 if(main._rvKey&&main._rvKey!==key){
  all(main,'[data-rv-injected],img.rv-tile').forEach(n=>n.remove())
  all(main,'.rv-off,.rv-three').forEach(n=>n.classList.remove('rv-off','rv-three'))
 }
 const head=one(main,'h1')
 if(main._rvKey===key&&(main._rvHead===head||one(main,'[data-rv-hero]')?._bound))return
 main._rvKey=key;main._rvHead=head
 if(!type){
  setupHero(main,l)
  if(demo){
   const list=block('<h2>TOPAZ</h2>','rv-inner rv-preview')
   list.append(gallery(l,products.topaz,'TOPAZ'))
   main.append(inspiration(l),list,joints(l),panel(l))
  }else{
   tiles(main,l,true)
   const cut=one(main,'a[href^="/tools/cut-planner/"]')?.closest('section')
   if(cut&&!one(main,'.rv-sim'))cut.after(joints(l))
   media(main,l,false)
  }
 }else if(type==='products'||type==='applications'){
  if(slug)page(main,l,type,slug)
  else if(type==='applications'){tiles(main,l,false);if(!one(main,'.rv-inspire'))main.append(inspiration(l))}
 }else if(type==='decors'&&slug)decorate(main,l)
 else if(type==='about')media(main,l,true)
}
function start(){
 if(window.RushilVisuals){window.RushilVisuals.mount();return}
 let pending=false
 function schedule(){
  if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;mount()})}
 }
 const observer=new MutationObserver(changes=>{
  if(changes.some(c=>Array.from(c.addedNodes).some(n=>n.nodeType===1&&(n.matches('main,h1,[name=consent],form')||n.querySelector('main,h1,[name=consent]')))))schedule()
 })
 observer.observe(document.body,{childList:true,subtree:true})
 window.addEventListener('popstate',schedule)
 window.RushilVisuals={mount:schedule,version:'1.0'}
 mount()
}
if(document.readyState!=='complete'&&!demo&&document.currentScript.hasAttribute('data-static'))window.addEventListener('load',start,{once:true})
else if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true})
else start()
})()

