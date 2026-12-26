(function(g){
const pick=(l,s)=>s.split('|')[l]||s.split('|')[0]
const fields={
use:['Деталь|Component','Столешница|Worktop','Фасад мебели|Cabinet door','Корпус шкафа|Cabinet body','Кабина или шкафчик|Cubicle or locker','Внутренняя стена|Interior wall','Наружный фасад|Building façade','Стол или парта|Table or desk','Экран в душевой|Shower partition'],
wet:['Контакт с водой|Water exposure','Сухое помещение|Dry interior','Брызги и уборка|Splash and wiping','Частое намокание|Frequent wetting','Постоянное погружение|Continuous immersion','Дождь и солнце|Rain and sunlight'],
load:['Эксплуатация|Service','Обычная|Normal','Высокий износ|Heavy wear','Частая дезинфекция|Frequent disinfection','Несущая конструкция здания|Structural building use'],
goal:['Приоритет|Priority','Минимальная стоимость|Low cost','Открытый торец|Exposed edge','Фрезерованный рельеф|Routed profile','Стойкая поверхность|Surface durability','Меньше стыков|Fewer joints'],
fire:['Реакция на огонь|Reaction to fire','Уточнить|To confirm','Задан класс|Class specified','Нет условия в задании|No brief requirement']}
const families={
H:['Тонкий HPL на плите|Thin HPL on board','Выберите основу по жёсткости и крепежу. Запросите облицовку для нужного применения, обратный слой, клей и защиту срезов.|Choose a core for stiffness and fixings. Specify a suitable facing, balancing layer, adhesive and cut-edge protection.','https://www.rushil.eu/en/products/decorative-hpl/'],
C:['Compact HPL для интерьера|Interior compact HPL','Можно рассмотреть открытый обработанный торец. Проверьте вес, пролёты, вырезы и совместимость фурнитуры.|An exposed machined edge is possible. Check weight, spans, cut-outs and hardware compatibility.','https://www.rushil.eu/en/products/compact-hpl/'],
M:['MDF под отделку|MDF for finishing','Для профильной обработки. Согласуйте грунт и покрытие торцов и пазов на контрольном фасаде.|For shaped profiles. Approve primer and finish on edges and grooves using a trial door.','https://vir-mdf.com/Footer/DownloadE-catalogue/VIR_MDF.pdf'],
R:['Влагостойкий MDF под отделку|Moisture-resistant MDF for finishing','Только для подтверждённого режима влажности. Нужна защита пазов, торцов и сверлений.|Check the actual exposure limits. Protect routed areas, edges and drill holes.','https://vir-mdf.com/Footer/DownloadE-catalogue/VIR_MDF.pdf'],
P:['Декоративная плита с меламином|Melamine-faced board','Для плоских деталей. Сравните цену кромки, присадки и обработки на единицу изделия.|For flat parts. Include edging, drilling and machining in each finished unit price.',''],
E:['Наружный HPL в фасадной системе|Exterior HPL façade system','Рассмотрите линейку VIR Klads. Проектировщик должен проверить подсистему, ветер, тепловое движение и требования к сборке.|Consider VIR Klads. Have the designer review the subframe, wind, movement and assembly requirements.','https://www.virlaminate.com/product/klads']}
const docs={
tds:'Техпаспорт конкретной марки и толщины|Data sheet for exact grade and thickness',
plan:'Чертёж, размеры, допуски и крепления|Drawing, sizes, tolerances and fixings',
guide:'Обработка и монтаж|Fabrication and installation guide',
care:'Уход и разрешённые средства|Care instructions and permitted cleaners',
sample:'Одобрение образца и фактуры|Sample and finish approval',
bond:'Основа, склейка и балансировка|Substrate, adhesive and balancing specification',
finish:'Отделка профиля и торцов|Profile and edge finishing system',
core:'Свойства основы и кромки|Core and edging properties',
hardware:'Фурнитура, крепёж и опоры|Hardware, fixings and supports',
water:'Контакт с водой и защита стыков|Water exposure and joint protection',
chemical:'Реагенты, концентрации и время контакта|Reagents, concentrations and contact times',
exterior:'Стойкость к погоде и УФ|Weathering and UV performance',
system:'Расчёт и одобрение фасадной системы|Façade design and system approval',
fire:'Классификация для требуемой сборки|Fire classification for the specified assembly',
wear:'Износ, царапины и удар|Wear, scratch and impact performance',
indoor:'Эмиссия для рынка проекта|Emission evidence for destination market',
format:'Формат, карта раскроя и логистика|Sheet sizes, cutting plan and access',
fsc:'Область сертификата и заявление FSC в поставке|Certificate scope and FSC sales claim',
review:'Письменное заключение по условиям проекта|Written assessment of service conditions'}
const reasons={
sub:'Постоянное погружение требует специального решения. Нужна письменная оценка для заданной среды.|Continuous immersion requires a specialist solution and a written assessment.',
struct:'Нужен расчёт несущей конструкции и подбор конструкционного материала специалистом.|A structural designer must assess the load path and select a structural product.',
outside:'Для улицы этот сценарий не рассчитан. Уточните назначение детали и воздействие погоды.|This component needs a separate exterior review. Confirm its use and exposure.',
profile:'Для рельефа при таких условиях требуется индивидуальная проверка отделки и прототип.|The requested routed finish needs a specific exposure review and prototype.',
wet:'Проверьте стыки, дренаж и допустимость мокрой уборки для всей системы.|Confirm joints, drainage and cleaning exposure for the entire assembly.',
heat:'Уточните опоры, свес, вырезы и тепловые ограничения.|Confirm supports, overhangs, cut-outs and heat limits.',
fire:'Согласуйте требование по огню и область действия документов для сборки.|Confirm the fire requirement and scope of evidence for the assembly.',
clean:'Сверьте конкретное средство, концентрацию и время контакта.|Check the specific cleaner, concentration and contact time.',
big:'Проверьте доступный формат, занос и карту раскроя. Большой лист не всегда экономичнее.|Check format availability, handling access and yield before choosing a larger sheet.',
grade:'Уточните стойкость к износу для реального назначения.|Check wear resistance for the intended service.',
cost:'Сравните затраты на готовую деталь с учётом отходов и работы.|Compare finished cost including waste and labour.',
dry:'Ограничьте применение сухой зоной согласно паспорту марки.|Keep this specification within the dry exposure stated in the data sheet.'}
function recommend(v){
 let {use:u,wet:w,load:l,goal:a,fire:f}=v,out=u===5,wet=w===2||u===7,why=[]
 let stop=l===3?'struct':w===3?'sub':(w===4&&!out)?'outside':a===2&&(out||wet||![1,2,4].includes(u))?'profile':''
 let list=stop?[]:out?['E']:wet||u===3?['C']:a===2?[w===1?'R':'M']:a===1?['C','H']:w===1?['H','C']:u===2||u===1||u===4?['P','H','C']:['H','C']
 if((l===1||l===2||a===3)&&list.includes('H')&&a!==1)list=['H','C']
 if(stop)why.push(stop)
 if(w||u===3||u===7||out)why.push('wet');else why.push('dry')
 if(u===0)why.push('heat');if(l===2)why.push('clean');if(l===1)why.push('grade')
 if(f!==2||out)why.push('fire')
 if(a===4)why.push('big');if(a===0)why.push('cost')
 return {list,why}
}
function register(v,id){
 let {use:u,wet:w,load:l,goal:a,fire:f}=v
 let r=['tds','plan','guide','care','sample']
 if(!id)r.push('review')
 if(id==='H')r.push('bond')
 if(id==='M'||id==='R')r.push('finish')
 if(id==='H'||id==='P')r.push('core')
 if(id==='C'||[0,1,3,5,6,7].includes(u))r.push('hardware')
 if(w||u===7||u===5)r.push('water')
 if(l===1)r.push('wear');if(l===2)r.push('chemical')
 if(u===5||w===4)r.push('exterior','system');else r.push('indoor')
 if(f!==2||u===5)r.push('fire')
 if(a===4)r.push('format')
 if(v.fsc)r.push('fsc')
 return r
}
const enc=s=>new TextEncoder().encode(s)
function archive(files){
 const parts=[],central=[],le=(n,w=4)=>{let b=new Uint8Array(w);for(let i=0;i<w;i++)b[i]=(n>>>(8*i))&255;return b},two=n=>le(n,2),size=a=>a.reduce((s,b)=>s+b.length,0)
 let table=Array.from({length:256},(_,c)=>{for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;return c})
 for(const [name,body] of Object.entries(files)){
  let n=enc(name),d=typeof body==='string'?enc(body):body,c=0xffffffff
  for(let b of d)c=table[(c^b)&255]^(c>>>8)
  let common=[two(20),two(2048),two(0),two(0),two(33),le(c^0xffffffff),le(d.length),le(d.length),two(n.length),two(0)]
  central.push(le(0x02014b50),two(20),...common,two(0),two(0),two(0),le(0),le(size(parts)),n)
  parts.push(le(0x04034b50),...common,n,d)
 }
 let count=Object.keys(files).length
 return new Blob([...parts,...central,le(0x06054b50),two(0),two(0),two(count),two(count),le(size(central)),le(size(parts)),two(0)],{type:'application/zip'})
}
const safe=x=>{let s=String(x??'');return '"'+(/^[\s]*[=+@-]/.test(s)?"'":'')+s.replaceAll('"','""')+'"'}
const csv=rows=>'\ufeff'+rows.map(a=>a.map(safe).join(',')).join('\r\n')
function pack(v,selected,l,values,files,now){
 const T=x=>pick(l,x),{list,why}=recommend(v),id=list.includes(selected)?selected:list[0],fam=families[id],keys=register(v,id)
 const status=k=>!files[k]?.file?'Запросить|Request':files[k].date&&files[k].date<now?'Истёк срок|Expired':'Проверить область действия|Verify scope'
 const reg=keys.map(k=>[k,T(docs[k]),T(status(k)),files[k]?.date||'',files[k]?.file?'attachments/'+k+'.pdf':'',files[k]?.ref||''])
 const profile=Object.keys(fields).map(k=>[T(fields[k][0]),T(fields[k][v[k]+1])])
 const spec=[...values,...profile,[T('Предварительный вариант|Candidate'),fam?T(fam[0]):T('Индивидуальный подбор|Specialist assessment')]]
 const notes=[...(fam?[T(fam[1])]:[]),...why.map(k=>T(reasons[k]))]
 const head=T('Предварительное досье проекта|Preliminary project dossier')
 let report=[['h',head],['p',now],...spec.map(([a,b])=>['p',a+' — '+(b||T('уточнить|to confirm'))]),['h',T('Проверки|Review items')],...notes.map(n=>['p',n]),['h',T('Реестр документов|Document register')],...reg.map(r=>['p',[r[1],r[2],r[3],r[4],r[5]].filter(Boolean).join(' · ')]),['h',T('Справочные материалы|Reference material')],['p',fam?.[2]||'https://www.virlaminate.com/assets/pdf/Rushil-Corporate-Brochure.pdf'],['p',T('Пригодность, наличие и подлинность документов подтверждает поставщик. Досье не заменяет проект и сертификаты.|Confirm suitability, availability and authenticity with the supplier. This dossier does not replace design review or certification.')]]
 const hdr=['ID',T('Документ|Document'),T('Статус|Status'),T('Действует до|Expires'),T('Вложение|Attachment'),T('Номер и редакция|Reference and revision')]
 let request=[T('Здравствуйте! Просим подтвердить применимость материала и прислать документы по проекту.|Please confirm product suitability and supply the following project documents.'),'',...spec.map(([a,b])=>a+' — '+(b||T('уточнить|to confirm'))),'',...notes,'',...reg.map(r=>r[1]+' — '+r[2]),'',T('Укажите актуальную редакцию, производителя, завод и область применения каждого документа. Спасибо!|Please identify the current revision, manufacturer, plant and product scope for each document. Thank you.')].join('\n')
 return {id,report,request,reg,outputs:{'02-register.csv':csv([hdr,...reg]),'03-request.txt':request,'04-specification.csv':csv([[T('Поле|Field'),T('Значение|Value')],...spec]),'05-review.txt':report.map(a=>a[1]).join('\n')}}
}
g.Model={fields,families,docs,reasons,pick,recommend,register,archive,pack}
})(globalThis)
