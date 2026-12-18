(()=>{
'use strict'
const $=id=>document.getElementById(id), ctx=$('canvas').getContext('2d'), {course,chapters}=AcademyContent
const loc=new URL(location.href),lo=loc.searchParams.get('lang')
let L=lo?+(lo!=='ru'):+(!navigator.language.startsWith('ru')),pos=Math.min(648,Math.max(0,Number(loc.searchParams.get('t'))||0)),playing=false,onVoice=false,epoch=0,base=0,lastCue=-1,frame=0,last=0,utterance=null,ending=0,slot=-1
const language=()=>L?'en':'ru',pick=(ru,en)=>L?en:ru,words=s=>s.split('|')[L]||s,format=t=>String(t/60|0).padStart(2,'0')+':'+String(t%60|0).padStart(2,'0'),cap=t=>Math.max(0,Math.min(648,t)),scene=()=>Math.min(35,pos/18|0),chapter=()=>Math.min(5,pos/108|0)
const fields=[
 ['project','Проект или объект|Project','Кухня в Риге|Kitchen in Riga'],
 ['qty','Количество, шт.|Quantity','10'],
 ['size','Размеры готовой детали, мм|Finished size, mm','2400 × 620 × 18'],
 ['decor','Код декора и фактура|Décor code and finish','Белый, матовый|White, matt'],
 ['options','Что сравниваем|Construction','', ['Оба варианта отдельно|Both options, separately','Тонкий HPL на плите|Thin HPL on board','Компактный HPL|Compact HPL']],
 ['water','Воздействие воды|Water exposure','', ['Уточнить|To be confirmed','Влажная уборка|Damp wiping','Брызги у мойки|Splashes at the sink','Пар и конденсат|Steam and condensation','Возможна длительная протечка|Risk of a prolonged leak']],
 ['delivery','Куда и к какому сроку нужна поставка|Delivery location and target date','Рига, месяц поставки|Riga, delivery month'],
 ['notes','Особые условия, опоры и чертёж|Special requirements, supports and drawing','Номер чертежа, опоры, допуски|Drawing reference, supports, tolerances']]
const costFields=[
 ['amount','Одинаковых деталей, шт.|Identical parts required',10],
 ['price','Цена листа, €|Price per sheet, €',90,115],
 ['yield','Деталей с листа, шт.|Parts per sheet',3,5],
 ['processing','Обработка всей партии, €|Batch processing, €',80,240],
 ['freight','Доставка всей партии, €|Batch delivery, €',0,0]
]
function buildCost(){
 const grid=$('costgrid')
 for(const title of ['','A','B']){let el=document.createElement('b');el.textContent=title;grid.append(el)}
 for(const [name,title,a,b] of costFields){
 let field=document.createElement('span');field.dataset.i=title;grid.append(field)
 for(let i=0;i<=(b==null?0:1);i++){
 let price=!['amount','yield'].includes(name),input=document.createElement('input')
 input.id='cost-'+name+i;input.type='number';input.inputMode=price?'decimal':'numeric'
 input.min=price?(name==='price'?'0.01':'0'):'1';input.step=price?'0.01':'1';input.max=price?'10000000':'1000000'
 input.value=String(i?b:a);input.oninput=calc;if(b==null)input.className='both'
 grid.append(input)
 }
 }
 for(const [key,title] of [['sheets','Листов к покупке|Whole sheets'],['total','Заказ, €|Order total, €'],['unit','За деталь, €|Per part, €']]){
 const s=document.createElement('span');s.dataset.i=title;grid.append(s)
 for(let i=0;i<2;i++){let b=document.createElement('b');b.id='cost-'+key+i;grid.append(b)}
 }
 $('resetcost').onclick=()=>{for(const [name,_,a,b] of costFields){$('cost-'+name+'0').value=a;if(b!=null)$('cost-'+name+'1').value=b}calc()}
}
function calc(){
 const value=(key,i)=>{let el=$('cost-'+key+i);return el.value!==''&&el.checkValidity()?Number(el.value):NaN}
 const money=n=>n.toLocaleString(L?'en-GB':'ru-RU',{minimumFractionDigits:2,maximumFractionDigits:2})
 let r=[]
 for(let i=0;i<2;i++){
 for(const [name,title] of costFields){let el=$('cost-'+name+i);if(el)el.setAttribute('aria-label',words(title)+(name==='amount'?'':' · '+(i?'B':'A')))}
 let a=WorktopCost(value('amount',0),value('price',i),value('yield',i),value('processing',i),value('freight',i))
 for(const key of ['sheets','total','unit'])$('cost-'+key+i).textContent=!a?'—':key==='sheets'?String(a[key]):money(a[key])
 r.push(a)
 }
 let s=pick('Проверьте значения. Количество и выход должны быть целыми и больше нуля.','Check all entries. Quantity and yield must be positive whole numbers.')
 if(r[0]&&r[1]){
 const diff=r[0].cents-r[1].cents,w=diff>0?'B':'A',amt=money(Math.abs(diff)/100)
 s=diff===0?pick('Суммы равны. Сравните срок и состав работ.','Totals match. Check scope and lead time.'):pick('Вариант '+w+' дешевле на '+amt+' € за весь заказ.','Option '+w+' saves €'+amt+' on this order.')
 }
 $('costanswer').textContent=s
}

function buildFields(){
 fields.forEach(([id,title,placeholder,options])=>{
 let lab=document.createElement('label'),name=document.createElement('span'),el=document.createElement(options?'select':'input');name.id=id+'-label'
 el.id=id;if(options)options.forEach((v,i)=>el.add(new Option(words(v),String(i))))
 else{el.maxLength=220;if(id==='qty'){el.type='number';el.min='1';el.max='9999999';el.step='1'}}
 if(['options','water','notes','delivery'].includes(id))lab.className='wide'
 lab.append(name,el);$('fields').append(lab);el.oninput=brief
 })
}
const val=id=>$(id).value.trim()
function brief(){
 const rows=[],opts=+val('options'),sw=$('swatch').checked,sink=$('sink').checked
 const ask=(id,ru,en)=>val(id)&&$(id).checkValidity()?val(id):pick(ru,en)
 rows.push(pick('Запрос цены на кухонную столешницу','Kitchen worktop quotation request')+(val('project')?' · '+val('project'):''),'',pick('Добрый день!','Hello,'),pick('Прошу рассчитать стоимость готовых столешниц по следующим условиям.','Please quote for finished kitchen worktops using the details below.'),'')
 rows.push(pick('Количество, шт. — ','Quantity — ')+ask('qty','уточнить, укажите минимум заказа.','please confirm the minimum order.'))
 rows.push(pick('Готовая деталь, мм — ','Finished dimensions, mm — ')+ask('size','запросите чертёж до расчёта.','please request a drawing before pricing.'))
 rows.push(pick('Декор и фактура — ','Décor and finish — ')+ask('decor','предложите доступные варианты.','please suggest available options.'))
 rows.push(pick('Контакт с водой — ','Water exposure — ')+(+val('water')?$('water').selectedOptions[0].text:pick('какие условия допускает выбранная серия?','what exposure does the proposed range allow?')))
 if(val('notes'))rows.push(pick('Условия проекта — ','Project notes — ')+val('notes'))
 rows.push('',opts===0?pick('Прошу дать отдельную цену на каждый вариант.','Please price each option separately.'):pick('Предпочтительная конструкция','Requested construction'))
 if(opts!==2)rows.push(pick('• Тонкий HPL на плите. Укажите серию HPL, марку и толщину основы, обратный слой, клей и кромку.','• Thin HPL on board. Specify the HPL range, substrate grade and thickness, balancing layer, adhesive and edging.'))
 if(opts!==1)rows.push(pick('• Компактный HPL. Укажите серию, доступные толщины, цвет сердцевины, обработку торца и требования к опорам.','• Compact HPL. Specify range, available thicknesses, core colour, edge finish and support requirements.'))
 if(sink)rows.push(pick('• Нужен вырез под мойку. Уточните требования к шаблону и порядок защиты среза. Кто выполнит вырез и уплотнение на объекте?','• A sink cut-out is required. Specify the template and edge protection requirements. Who will cut the opening and seal it on site?'))
 rows.push('',pick('Пожалуйста, подтвердите итоговую толщину и допуски. Приложите техпаспорт и инструкцию по обработке для предлагаемой марки. Укажите стоимость единицы, состав работ, срок производства и цену доставки отдельно.','Please confirm finished thickness and tolerances. Include the data sheet and fabrication guide for the proposed grade. State the unit price, scope of work, production lead time and separate delivery charge.'))
 if(sw)rows.push(pick('Можно ли получить физический образец выбранного декора и согласовать пробную деталь?','Could you supply a physical décor sample and arrange approval of a trial part?'))
 rows.push(pick('Доставка — ','Delivery — ')+ask('delivery','какие данные нужны для расчёта?','what details do you need to price delivery?'),'',pick('Спасибо!','Thank you.'))
 $('letterlang').textContent=language().toUpperCase();$('result').textContent=rows.join('\n');$('saved').textContent=''
}
function kill(){if(utterance){utterance.onend=utterance.onerror=null;speechSynthesis.cancel();utterance=null}slot=-1}
function status(){ $('play').textContent=playing?pick('Пауза','Pause'):pos>=648?pick('Сначала','Replay'):pick('Смотреть','Play')
 $('voice').textContent=(onVoice?'✓ ':'')+pick('Голос','Voice');$('voice').setAttribute('aria-pressed',String(onVoice));$('speed').disabled=onVoice}
function speak(q){
 if(!onVoice||!playing||q===slot||q>=72)return
 kill();slot=q
 if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){voiceFail();return}
 let text=course[L][q>>1][2+(q%2)]
 if(!L)text=text.replace(/HPL/g,'эйч пи эл').replace(/MDF/g,'эм дэ эф').replace(/HDF/g,'эйч ди эф').replace(/ДСП/g,'дэ эс пэ').replace(/ мм(?=\s|[.,?!]|$)/g,' миллиметров')
 let a=new SpeechSynthesisUtterance(text);a.lang=L?'en-GB':'ru-RU'
 const all=speechSynthesis.getVoices(),matches=all.filter(v=>v.lang.toLowerCase().startsWith(language()))
 const chosen=matches.find(v=>v.localService&&v.default)||matches.find(v=>v.localService)||matches[0]
 if(chosen)a.voice=chosen
 a.rate=1.04;utterance=a;a.onend=()=>{if(a===utterance)utterance=null}
 a.onerror=()=>{if(a===utterance)voiceFail()};ending=performance.now()+18500;speechSynthesis.speak(a)
}
function voiceFail(){kill();onVoice=false;status();$('message').textContent=pick('Этот браузер не смог озвучить текст. Проверьте голос для выбранного языка.','Read-aloud unavailable. Check that your browser has a voice for this language.')}
function update(force=false){
 const q=Math.min(71,pos/9|0),a=course[L][scene()]
 if(force||q!==lastCue){
 lastCue=q;$('headline').textContent=a[1];$('caption').textContent=a[2+q%2]
 ;[...$('chapters').children].forEach((el,i)=>{el.classList.toggle('on',i===chapter());if(i===chapter())el.setAttribute('aria-current','step');else el.removeAttribute('aria-current')})
 speak(q)
 }
 $('range').value=pos;$('time').textContent=format(pos)+' / 10:48'
 let still=pos%18
 drawAcademy(ctx,playing||pos>=648 ? pos : pos-still+Math.max(.65,Math.min(17.4,still)),L)
}
function loop(now){
 if(!playing)return
 if(now-last>1000/30){
 last=now;let time=cap(base+(now-epoch)*.001*Number($('speed').value))
 if(onVoice&&utterance&&time>=(slot+1)*9){
 if(now<ending){time=(slot+1)*9-.008;base=time;epoch=now}else voiceFail()
 }
 pos=time;update()
 if(pos>=648){pause();return}
 }
 frame=requestAnimationFrame(loop)
}
function pause(){playing=false;cancelAnimationFrame(frame);kill();status();update()}
function play(){if(pos>=648)pos=0;else if(onVoice&&pos%9>1)pos=Math.floor(pos/9)*9
 playing=true;epoch=performance.now();base=pos;status();update(true);cancelAnimationFrame(frame);frame=requestAnimationFrame(loop)}
function seek(target){kill();pos=cap(target);base=pos;epoch=performance.now();if(pos>=648)pause();update(true);status()}
function jump(t){seek(t);$('stage').scrollIntoView({block:'start'});play()}
function external(){
 const live=['www.rushil.eu','rushil.eu'].includes(location.hostname),test=loc.searchParams.get('studio')==='1'
 $('related').hidden=!(live||test);$('links').replaceChildren()
 if(!live&&!test)return
 const l=L?(['en','de','nl','pl','lt','lv','et'].includes(lo)?lo:'en'):'ru' // Rushil.eu: site links keep the visitor's language
 const list=[['Примерить декоры|Visualise décors','/tools/studio/?lang='+l+'#room/kitchen/9402/9322'],['Раскрой|Cut planner','/tools/cut-planner/'+l+'/'],['Тест|Take the quiz','/tools/studio/?lang='+l+'#quiz'],['Подбор материала|Material Selector','/tools/materials/?lang='+l+'&use=0'],['Форма запроса цены|Quote form','/'+l+'/request-quote/']]
 list.forEach(([label,path])=>{let a=document.createElement('a');a.textContent=words(label)+' ↗';a.href=path;a.target='_blank';a.rel='noopener';$('links').append(a)})
}
function populate(){
 document.documentElement.lang=language();$('lang').textContent=pick('EN','RU')
 document.querySelectorAll('[data-i]').forEach(el=>el.textContent=words(el.dataset.i))
 document.title=document.querySelector('h1').textContent+' · Rushil Materials Academy'
 $('range').setAttribute('aria-label',pick('Позиция в курсе','Playback position'))
 $('back').setAttribute('aria-label',pick('На 9 секунд назад','Back nine seconds'))
 $('chapters').replaceChildren();chapters[L].forEach((title,i)=>{
 let b=document.createElement('button'),a=document.createElement('time'),n=document.createElement('span');a.textContent=format(108*i);n.textContent=title;b.append(a,n);b.onclick=()=>jump(i*108);$('chapters').append(b)
 })
 $('transbody').replaceChildren();course[L].forEach((a,i)=>{
 let el=document.createElement('article'),b=document.createElement('button'),p=document.createElement('p');b.textContent=format(i*18)+'   ·   '+a[1]
 b.onclick=()=>jump(i*18);p.textContent=a[2]+' '+a[3];el.append(b,p);$('transbody').append(el)
 })
 fields.forEach(([id,label,ph,options])=>{$(id+'-label').textContent=words(label);if(!options)$(id).placeholder=words(ph);else options.forEach((k,i)=>$(id).options[i].text=words(k))})
 $('message').textContent='';$('address').hidden=true
 if(location.protocol==='file:')$('link').hidden=true
 external();status();brief();calc();update(true)
}
$('play').onclick=()=>playing?pause():play()
$('back').onclick=()=>seek(pos-9)
$('range').oninput=()=>{const target=+$('range').value;pause();seek(target)}
$('speed').onchange=()=>{base=pos;epoch=performance.now()}
$('voice').onclick=()=>{kill();onVoice=!onVoice;$('message').textContent='';if(onVoice)$('speed').value='1';status();if(onVoice)play();else{base=pos;epoch=performance.now()}}
$('lang').onclick=()=>{kill();L=1-L;populate()}
$('sink').onchange=$('swatch').onchange=brief
$('go').onclick=()=>pause()
$('brief').addEventListener('focusin',()=>{if(playing)pause()})
$('print').onclick=()=>window.print()
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('result').textContent);$('saved').textContent=pick('Текст скопирован.','Draft copied.')}catch{let r=document.createRange();r.selectNodeContents($('result'));const sel=getSelection();sel.removeAllRanges();sel.addRange(r);$('saved').textContent=pick('Скопируйте выделенный текст.','Copy the selected text.')}}
$('link').onclick=async()=>{let u=new URL(location.href);u.search='';u.hash='';u.searchParams.set('lang',language());u.searchParams.set('t',chapter()*108)
 try{await navigator.clipboard.writeText(u.href);$('link').textContent=pick('Ссылка скопирована','Link copied');setTimeout(()=>$('link').textContent=words($('link').dataset.i),1800)}catch{$('address').value=u.href;$('address').hidden=false;$('address').select()}}
$('save').onclick=()=>{let a=document.createElement('a'),url=URL.createObjectURL(new Blob(['\ufeff'+$('result').textContent],{type:'text/plain;charset=utf-8'}));a.href=url;a.download='Worktop-'+language()+'.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000)}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
$('costgrid').addEventListener('focusin',()=>{if(playing)pause()})
buildCost();buildFields();populate()
document.fonts.ready.then(()=>update(true))
})()
