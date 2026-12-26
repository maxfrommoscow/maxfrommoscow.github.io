(()=>{
const {fields,families,docs,reasons,pick,recommend,register,archive,pack}=Model
const $=id=>document.getElementById(id),el=(tag,text,parent)=>{let x=document.createElement(tag);if(text!=null)x.textContent=text;if(parent)parent.append(x);return x},params=new URL(location.href).searchParams
let l=params.get('lang')?+(params.get('lang')!=='ru'):+!navigator.language.startsWith('ru'),/* Rushil.eu: de, lv … open English */ v={use:0,wet:1,load:0,goal:3,fire:0,fsc:false},id='H',files={},collections={},memo={},busy=false
const T=s=>pick(l,s),today=()=>{let d=new Date();return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)}
const names={project:'Название проекта|Project',place:'Рынок и объект|Market and site',code:'Код или название декора|Décor code or name',sku:'Серия, марка и артикул|Series, grade and SKU',finish:'Фактура и цвет ядра|Finish and core colour',format:'Формат и толщина, мм|Format and thickness, mm',qty:'Количество и единица|Quantity and unit',supplier:'Завод и поставщик|Plant and supplier',note:'Условия, класс и чертёж|Conditions, class and drawing'}
if(params.has('code'))memo.code=RushilDecors.find(x=>x[0]===params.get('code'))?.[0]||''
if(/^[0-7]$/.test(params.get('use')||''))v.use=+params.get('use')
if(params.has('use'))v.wet=v.use===5?4:v.use===7?2:v.use===0?1:0
function init(){
 document.documentElement.lang=l?'en':'ru';$('lang').textContent=l?'RU':'EN'
 for(let k of ['top','inputs','fields','details'])$(k).replaceChildren()
 el('small','01   /   MATERIAL SELECTOR',$('top'));el('h1',T('Подбор материала|Choose a material'),$('top'))
 el('p',T('Опишите деталь. Выберите вариант для проверки и соберите техническое досье проекта.|Describe the component, shortlist a material and assemble a technical dossier for review.'),$('top'))
 for(let [k,items] of Object.entries(fields)){
 const label=el('label',T(items[0]),$('inputs')),s=el('select',null,label);s.id=k
 items.slice(1).forEach((a,i)=>s.add(new Option(T(a),String(i))));s.value=String(v[k]);if(k==='wet'&&(v.use===5||v.use===7))s.disabled=true
 s.onchange=()=>{v[k]=+s.value;if(k==='use'){v.wet=v.use===5?4:v.use===7?2:v.use===0?1:0;$('wet').value=v.wet}id='';if(k==='use')init();else render()}
 }
 let x=el('label',null,$('inputs')),ch=el('input',null,x);ch.type='checkbox';ch.checked=v.fsc;ch.onchange=()=>{v.fsc=ch.checked;render()};x.append(T(' Требуется заявление FSC| FSC claim requested'))
 el('small','02   /   TECHNICAL DOCUMENT BUILDER',$('details'));el('h2',T('Досье проекта|Project dossier'),$('details'))
 el('p',T('Выберите декор или введите свой. Доступность сочетания декора, фактуры и серии подтвердите по артикулу.|Choose a décor or type your own. Verify décor, finish and range availability against the exact product code.'),$('details'))
 for(let [key,name] of Object.entries(names)){
 let lab=el('label',T(name),$('fields')),i=el('input',null,lab);i.maxLength=180;i.id=key;i.value=memo[key]||'';i.oninput=()=>{memo[key]=i.value}
 if(key==='code'){let dl=el('datalist',null,lab);dl.id='decors';i.setAttribute('list','decors');RushilDecors.forEach(d=>{let o=el('option',null,dl);o.value=d[0]+' · '+d[1]})}
 }
 $('zip').textContent=T('Собрать ZIP|Build ZIP');$('pdf').textContent=T('Скачать PDF|Download PDF');$('ask').textContent=T('Запрос поставщику|Supplier request')
 $('foot').textContent=T('Файлы обрабатываются локально, до 50 МБ суммарно. При смене условий лишние вложения исключаются из выгрузки. Перед закрытием скачайте досье. Вложения требуют проверки, подбор носит предварительный характер.|Files stay on this device, up to 50 MB total. Changing the brief excludes irrelevant attachments from export. Download before closing. Review every file and confirm the preliminary selection.')
 render()
}
function render(){
 let {list,why}=recommend(v);if(!list.includes(id))id=list[0]
 files=collections[[v.use,id||'review'].join(':')]??={}
 let r=$('results');r.replaceChildren()
 el('small',T('ВАРИАНТЫ ДЛЯ ПРОВЕРКИ|SHORTLIST FOR REVIEW'),r)
 el('h2',id?T(families[id][0]):T('Нужна оценка специалиста|Specialist review required'),r)
 if(id){
 el('p',T(families[id][1]),r)
 for(let key of list){let b=el('button',T(families[key][0]),r);if(key===id)b.className='active';b.setAttribute('aria-pressed',String(key===id));b.onclick=()=>{id=key;render()}}
 }
 el('h3',T('Что уточнить|Review before ordering'),r);let ul=el('ul',null,r);for(let n of why)el('li',T(reasons[n]),ul)
 if(id&&families[id][2]){let a=el('a',T('Справочная страница ↗|Product reference ↗'),el('p',null,r));a.href=families[id][2].replace('https://www.rushil.eu/en/','https://www.rushil.eu/'+(['en','ru','de','nl','pl','lt','lv','et'].includes(params.get('lang'))?params.get('lang'):'en')+'/');/* Rushil.eu: product page in the visitor's language */a.target='_blank';a.rel='noopener'}
 let b=el('button',T('К документам ↓|Prepare dossier ↓'),r);b.id='jump';b.onclick=()=>$('details').scrollIntoView()
 $('list').replaceChildren();$('scope').replaceChildren()
 let keys=register(v,id)
 el('strong',(id?T(families[id][0]):T('На проверку|Review needed'))+'   /   '+keys.length+' '+T('позиций|items'),$('scope'))
 el('small',T('Прикрепите PDF. Пустые позиции войдут в запрос.|Attach PDFs. Missing items go into the request.'),$('scope'))
 for(let k of keys){
 let a=files[k]??={file:null,date:'',ref:''},row=el('div',null,$('list'));row.className='entry'
 let desc=el('div',null,row);el('strong',T(docs[k]),desc);let state=el('small',null,desc)
 let upload=el('div',null,row),i=el('input',null,upload);i.type='file';i.accept='application/pdf,.pdf';i.setAttribute('aria-label',T(docs[k]))
 let rm=el('button',T('Убрать PDF|Remove PDF'),upload);rm.onclick=()=>{a.file=null;a.date='';a.ref='';render()}
 const label=el('label',T('Номер и редакция|Reference, revision'),row),ref=el('input',null,label);ref.value=a.ref;ref.maxLength=100;ref.oninput=()=>a.ref=ref.value
 let date=el('input',null,el('label',T('Действует до|Expires'),row));date.type='date';date.value=a.date;date.onchange=()=>{a.date=date.value;status()}
 function status(){rm.hidden=!a.file;state.textContent=a.file?a.file.name+' · '+(a.date&&a.date<today()?T('Истёк срок|Expired'):T('Проверить|Review')):T('Запросить|Request')}
 i.onchange=async()=>{let f=i.files[0];if(!f)return
 if(f.size>50e6||new TextDecoder().decode(await f.slice(0,5).arrayBuffer())!=='%PDF-'){i.value='';$('msg').textContent=T('Допускается PDF до 50 МБ.|Use a PDF up to 50 MB.');state.textContent=$('msg').textContent;return}
 a.file=f;date.value=a.date='';ref.value=a.ref='';status()}
 status()
 }
 $('msg').textContent=''
}
function save(blob,name){let link=el('a',null,document.body);link.href=URL.createObjectURL(blob);link.download=name;link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),30000)}
async function download(mode){
 if(busy)return;busy=true;let btns=['ask','pdf','zip'].map($);for(let b of btns)b.disabled=true
 try{
 let data=pack(v,id,l,Object.entries(names).map(([k,name])=>[T(name),(memo[k]||'').trim()]),files,today()),atts=data.reg.filter(r=>r[4]).map(r=>[r[4],files[r[0]].file])
 if(mode==='ask')save(new Blob([data.request],{type:'text/plain;charset=utf-8'}),'Rushil-request.txt')
 else{
 if(mode==='zip'&&atts.reduce((s,a)=>s+a[1].size,0)>50e6)throw Error(T('Уменьшите суммарный объём PDF до 50 МБ.|Reduce the PDF total to 50 MB.'))
 let pdf=await projectPDF(data.report)
 if(mode==='pdf')save(new Blob([pdf],{type:'application/pdf'}),'Rushil-project.pdf')
 else{data.outputs['01-project.pdf']=pdf;for(let [n,f] of atts)data.outputs[n]=new Uint8Array(await f.arrayBuffer());save(archive(data.outputs),'Rushil-package.zip')}
 }
 $('msg').textContent=T('Файл подготовлен. Проверьте раздел загрузок браузера.|File generated. Check browser downloads.')
 }catch(err){$('msg').textContent=err.message}finally{busy=false;for(let b of btns)b.disabled=false}
}
$('lang').onclick=()=>{l=1-l;init()};for(let k of ['zip','ask','pdf'])$(k).onclick=()=>{try{document.dispatchEvent(new CustomEvent('rushil:academy',{detail:{action:'materials_'+k,lang:l?'en':'ru'}}))}catch{};download(k)};init()
})()
