(()=>{
'use strict';
const $=id=>document.getElementById(id),el=s=>document.querySelector(s),main=el('main'),M=DecorMatch,S=StudioModel,C=StudioConfig,W=Weekly;
const local=location.protocol==='file:',param=new URLSearchParams(location.search).get('lang');
const langs=['en','ru','de','nl','pl','lt','lv','et'],stored=(()=>{try{return localStorage.getItem('rushil-lang')}catch{return null}})(),lang=langs.includes(param)?param:langs.includes(stored)?stored:'en',ru=lang==='ru';
// Rushil.eu: DE/NL/PL/LT/LV/ET come from words.js (English text as the key); anything missing stays English.
const T=(()=>{const w=window.StudioWords,m=new Map();if(w&&w[lang])w.keys.forEach((k,i)=>{if(w[lang][i])m.set(k,w[lang][i])});return m})();
const tr=e=>T.get(e)??e,L=(r,e)=>ru?r:Array.isArray(e)?e.map(tr):tr(e);
const h=x=>String(x??'').replace(/[<>"'&]/g,z=>({'<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','&':'&amp;'})[z]);
const site=tail=>(local||['127.0.0.1','localhost'].includes(location.hostname)?'https://www.rushil.eu':location.origin)+'/'+lang+'/'+tail,link=hash=>C.publicBase+'?lang='+lang+'#'+hash;
const mod=(k,hash='')=>'../'+k+'/'+(k==='cut-planner'?lang+'/':'')+'index.html?lang='+lang+hash;
const swatch=id=>local?MatchPreview[id]:'../../decors/'+id+'.webp',decor=id=>M.index.get(id);
const fmt=(x,n=2)=>x.toLocaleString(lang,{maximumFractionDigits:n}),uniq=a=>[...new Set(a)];
const button=(id,label,cls='')=>`<button type="button" class="${cls}" id="${id}">${h(label)}</button>`;
const a=(href,text,cls='',ext=false)=>`<a href="${h(href)}" class="btn ${cls}"${ext?' target="_blank" rel="noopener noreferrer"':''}>${h(text)}</a>`;
const head=(title,body='',tag='Rushil Professional Tools')=>`<div class="head"><div class="kicker">${h(tag)}</div><h1>${h(title)}</h1>${body?'<p>'+h(body)+'</p>':''}</div>`;
const row=(...items)=>'<div class="row">'+items.join('')+'</div>';
const note=(s,w=false)=>`<div class="note ${w?'warn':''}">${h(s)}</div>`;
const metric=(name,value)=>`<div><small>${h(name)}</small><strong>${h(value)}</strong></div>`;
const table=(heads,rows)=>`<div class="scroll"><table><thead><tr>${heads.map(x=>'<th>'+h(x)+'</th>').join('')}</tr></thead><tbody>${rows.map(r=>'<tr>'+r.map(x=>'<td>'+h(x)+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`;
const st=L('Поделиться','Share'),sampleLabel=L('Запросить образцы','Request samples'),original=L('Исходное фото','Original photo');
const caution=L('Визуализация условная. Цвет, масштаб рисунка, фактуру и доступность в выбранной серии проверьте по физическому образцу и паспорту.','Illustration only. Check colour, scale, texture and availability in your product range against a sample and data sheet.');
const board=ids=>a(mod('boards','&from=match&codes='+uniq(ids).join(',')),L('В презентацию','Create board'));
const scenes={
 kitchen:L(['Кухня','Верхние фасады','Кухонный остров'],['Kitchen','Wall units','Kitchen island']),
 island:L(['Остров','Кромка столешницы','Основание'],['Island','Worktop edge','Base']),
 wc:L(['Кабины','Двери','Стойки'],['Cubicles','Doors','Posts']),
 changing:L(['Гардероб','Скамьи','Стена'],['Changing room','Benches','Wall']),
 facade:L(['Фасад','Облицовка','Левая часть'],['Façade','Cladding','Left panels']),
 lockers:L(['Шкафчики','Первая секция','Вторая секция'],['Lockers','First bank','Second bank'])
};
const calcs={weight:L('Вес листа и палеты','Sheet & pallet weight'),delivered:L('Цена с доставкой','Delivered cost'),facade:L('Фасад','Façade'),wc:L('Кабины','Cubicles'),locker:L('Шкафчики','Lockers'),top:L('Столешницы','Worktops')};
let ticket=0,timer,toastHandle;
function toast(msg){$('toast').hidden=false;$('toast').textContent=msg;clearTimeout(toastHandle);toastHandle=setTimeout(()=>$('toast').hidden=true,4200)}
function emit(action){document.dispatchEvent(new CustomEvent('rushil:studio',{detail:{action,lang}}))}
function modal(html){$('inside').innerHTML=html;if(!$('modal').open)$('modal').showModal()}
function fail(){toast(L('Не удалось выполнить действие. Проверьте подключение и повторите.','Could not complete the action. Check the connection and try again.'))}
function save(blob,name){
 if(!blob)return fail();
 const anchor=document.createElement('a'),url=URL.createObjectURL(blob);anchor.href=url;anchor.download=name;anchor.click();setTimeout(()=>URL.revokeObjectURL(url),40000)
}
function png(canvas,name){canvas.toBlob(b=>save(b,'Rushil-'+name+'.png'))}
function qr(url){
 const matrix=new CutMatrix(0,0);matrix.addData(url);matrix.make();
 const n=matrix.getModuleCount(),side=(n+8)*8,cv=Room.canvas(side,side),ctx=cv.getContext('2d');
 ctx.fillStyle='#fff';ctx.fillRect(0,0,side,side);ctx.fillStyle='#111';
 for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(matrix.isDark(y,x))ctx.fillRect(32+8*x,32+8*y,8,8);
 return cv
}
function share(hash=location.hash.slice(1),title='Rushil Professional Tools',card){
 const url=link(hash),txt=title+'\n'+url;
 modal(`<h2>${st}</h2><p>${h(title)}</p><textarea id="shareurl" aria-label="URL" rows="3" readonly>${h(url)}</textarea>${row(button('copy',L('Скопировать','Copy link'),'primary'),navigator.share?button('native',st):'',card?button('sharepng','PNG'):'')}${row(a('https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(url),'LinkedIn ↗','',true),a('https://wa.me/?text='+encodeURIComponent(txt),'WhatsApp ↗','',true),a('mailto:?subject='+encodeURIComponent(title)+'&body='+encodeURIComponent(txt),'E-mail'))}${local?note(L('Ссылка заработает после публикации на Rushil.eu.','The link works once published on Rushil.eu.'),true):''}<p id="status" role="status"></p>`);
 $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(url);$('status').textContent=L('Ссылка скопирована','Copied')}catch{$('shareurl').select();$('status').textContent=L('Скопируйте выделенную ссылку','Copy the selected link')}};
 if($('native'))$('native').onclick=()=>navigator.share({title,text:title,url}).catch(()=>{});
 if(card)$('sharepng').onclick=card;emit('share_open')
}
function samples(ids){
 ids=M.validate(uniq(ids));
 modal(`<h2>${sampleLabel}</h2><p>${ids.map(i=>h(i+' · '+decor(i).name)).join('<br>')}</p><div id="confirm"></div>`);
 if(local){$('confirm').innerHTML=note(L('Вы открыли локальную копию. Скопируйте коды в форму на сайте.','Local preview. Copy the codes into the site form.'))+a(site('request-samples/'),sampleLabel+' ↗','primary',true);return}
 $('confirm').innerHTML=note(L('Добавить декоры к сохранённым на этом устройстве? Заявка отправляется отдельно, через форму сайта.','Add to the saved list on this device? You submit a request separately on the site.'))+button('merge',L('Добавить','Add'),'primary');
 $('merge').onclick=()=>{
  let msg;
  try{M.merge(localStorage,ids);msg=L('Сохранено. Проверьте весь список в форме.','Saved. Review the full list in the form.');emit('samples_saved')}catch{msg=L('Нет места или хранилище недоступно. Перенесите коды вручную.','Storage full or unavailable. Copy these codes manually.')}
  $('confirm').innerHTML=note(msg)+a(site('request-samples/'),sampleLabel+' ↗','primary',true)
 }
}
function cards(ids,choose=false){
 return '<div class="swatches">'+ids.map(id=>{
  const d=decor(id);return `<${choose?'button data-code="'+id+'"':'a href="#sample/'+id+'"'}><img alt="" loading="lazy" src="${swatch(id)}"><b>${id}</b>${h(d.name)}</${choose?'button':'a'}>`
 }).join('')+'</div>'
}
function picker(onpick){
 modal(`<h2>${L('Выберите декор','Select a decor')}</h2><input id="query" type="search" aria-label="Code" placeholder="${L('Код или название','Code or name')}"><div id="matches" class="swatches"></div>`);
 function update(){
  const q=$('query').value.trim().toLowerCase(),list=M.all.filter(v=>(v.code+' '+v.name).toLowerCase().includes(q));
  $('matches').innerHTML=list.length?cards(list.map(v=>v.code),true).replace(/^<div[^>]*>|<\/div>$/g,''):L('Ничего не найдено','No match')
 }
 $('query').oninput=update;update();
 $('matches').onclick=e=>{const b=e.target.closest('button[data-code]');if(!b)return;$('modal').close();onpick(b.dataset.code)}
}
function nav(){
 document.documentElement.lang=lang;
 el('nav').innerHTML=`<a class="logo" href="${h(site(''))}"><img src="../match/assets/mark.svg" alt="">Rushil Decor</a>${row(a('#home',L('Инструменты','Tools')),a('#textures',L('Декоры','Decors'),'optional'),a(site(''),L('На сайт','Rushil.eu'),'optional'),`<select class="langsel" id="langsel" aria-label="Language">${langs.map(l=>`<option value="${l}"${l===lang?' selected':''}>${l.toUpperCase()}</option>`).join('')}</select>`)}`;
 $('langsel').onchange=e=>{try{localStorage.setItem('rushil-lang',e.target.value)}catch{}location.href='?lang='+e.target.value+location.hash};
 el('footer').innerHTML=`<span>Rushil Decor &nbsp; / &nbsp; Professional Tools</span>${row(a(site('request-quote/'),L('Запросить цену ↗','Request a quote ↗'),'',true),a('#home',L('Все инструменты','All tools')))}`
}
function home(){
 const list=[
 ['#room',L('Визуализатор','Room visualiser'),L('Шесть интерьеров и фасадов. Примерьте декоры в двух зонах.','Explore two finishes together in six spaces.')],
 [mod('match'),L('Поиск по фото','Decor Match'),L('Подберите оттенок по фотографии, палитре или HEX.','Find a shade from a photograph, palette or HEX.')],
 [mod('tryon'),L('Декор на вашем фото','Decor Try-On'),L('Загрузите фото кухни или комнаты и примерьте на нём любой декор.','Upload a photo of a kitchen or room and try any decor on it.')],
 [mod('boards'),L('Презентация клиенту','Design Boards'),L('Соберите декоры в проект с логотипом и комментариями.','Bring samples, notes and your logo into a client board.')],
 ['#textures',L('Библиотека текстур','Texture library'),L('Найдите материал по коду, названию или типу рисунка.','Browse by code, name or pattern.')],
 [mod('cut-planner'),L('Раскрой листов','Cut Planner'),L('Сравните форматы и получите карты раскроя.','Compare sheet formats and download cutting plans.')],
 ['#calc',L('Калькуляторы','Project calculators'),L('Посчитайте детали, расход, массу и цену с доставкой.','Build a parts list, estimate weight and delivered cost.')],
 [mod('freight'),L('Контейнерная загрузка','Freight Planner'),L('Сравните 20GP, 40GP, 40HC и смешанный вариант.','Compare 20GP, 40GP, 40HC and mixed shipments.')],
 ['#lab',L('Лаборатория материалов','Material lab'),L('Шесть испытаний по данным Rushil.','Explore six tests using Rushil data.')],
 ['#quiz',L('Проверьте знания HPL','HPL quiz'),L('Выберите профессию и ответьте на десять вопросов.','Pick your field and tackle ten questions.')],
 ['#vote',L('Выбор недели','Design vote'),L('Два интерьера. Какой вариант выберете вы?','One space, two palettes. Which would you choose?')],
 ['#cup',L('Чемпионат по раскрою','Weekly Cut Cup'),L('Сохраните самый большой остаток за 12 минут.','Keep the largest offcut in a 12-minute challenge.')],
 ['https://www.rushil.eu/arcade/hpl-cut-master/','HPL Cut Master',L('Потренируйтесь в аркаде на сайте Rushil.eu.','Practise in the arcade on Rushil.eu.')]
 ];
 main.innerHTML=`<div class="hero"><article><div class="kicker">Rushil Professional Tools</div><h1>${L('Какой декор подойдёт?','Find your finish.')}</h1><p>${L('Примерьте 445 декоров в интерьере и отправьте клиенту понравившееся сочетание.','Try 445 decors in a space and send your favourite combination to a client.')}</p>${row(a('#room',L('Примерить декор →','Try a decor →'),'red'),a(mod('match'),L('По фото','Match a photo')))}</article><aside><img src="assets/kitchen.webp" alt="${scenes.kitchen[0]}"><span>01 / 06 &nbsp; · &nbsp; ${scenes.kitchen[0]}</span></aside></div>
 <div class="bar"><h2>${L('Все инструменты','All tools')}</h2>${row(a('#calc',L('Рассчитать проект','Estimate a project')),a('#vote',L('Выбор недели','Design vote')))}</div>
 <div class="tiles">${list.map(([url,title,body],i)=>`<a href="${h(url)}" class="tile"><span class="bar"><span class="kicker">${String(i+1).padStart(2,'0')} &nbsp; / &nbsp; ${i<5?'DESIGN':i<8?'PLAN':i<10?'LEARN':'PLAY'}</span><i>↗</i></span><h3>${title}</h3><p>${body}</p></a>`).join('')}</div>`
}


function renderPic(root,k,ids,before=false){
 return Room.render(k,ids,swatch,local,before).then(cv=>{root.replaceChildren(cv);return cv}).catch(()=>{root.textContent=L('Не удалось загрузить фото','Image unavailable')})
}
function poster(cv,ids,url){
 const w=1480,top=90,height=Math.round(cv.height*w/cv.width),out=Room.canvas(w,top+height+238),c=out.getContext('2d');
 c.fillStyle='#153a2f';c.fillRect(0,0,w,out.height);c.drawImage(cv,0,top,w,height);
 c.fillStyle='#fff';c.font='bold 34px sans-serif';c.fillText('Rushil Decor     /     HPL Studio',45,57);
 c.font='32px sans-serif';ids.forEach((id,i)=>c.fillText(id+'   '+decor(id).name,45,top+height+65+52*i,1140));
 c.font='24px sans-serif';c.fillText(L('Визуализация • Сверьте оттенки по образцам','Illustration • Check physical samples for colour'),45,out.height-39);
 c.imageSmoothingEnabled=false;c.drawImage(qr(url),w-220,out.height-219,200,200);
 png(out,ids.join('-'))
}
function room(k='kitchen',one,two){
 if(!Object.hasOwn(scenes,k))return invalid();
 const ids=[one||Room.scenes[k].ids[0],two||Room.scenes[k].ids[1]];
 if(!ids.every(decor))return invalid();
 const hash=['room',k,...ids].join('/'),info=scenes[k];
 main.innerHTML=head(L('Декор в интерьере','Room visualiser'),L('Выберите сцену, затем нажмите на образец, чтобы заменить материал.','Pick a scene, then select a swatch to change the material.'))+
 `<div class="scenes">${Object.keys(scenes).map(s=>`<a href="#room/${s}/${ids.join('/')}" class="${k===s?'active':''}"><img src="assets/${s}.webp" alt="">${scenes[s][0]}</a>`).join('')}</div>
 <div class="split"><div class="stack"><div class="preview" id="pic">…</div>${row(button('before',original),button('download',L('Сохранить PNG','Save PNG')),button('share',st))}</div>
 <div class="box"><div class="bar"><h2>${info[0]}</h2>${button('swap',L('Поменять местами','Swap'))}</div>
 ${ids.map((id,i)=>`<button class="pick" id="pick${i}"><img alt="" src="${swatch(id)}"><span>${info[i+1]}<b>${id} · ${h(decor(id).name)}</b></span><span style="margin-left:auto">↗</span></button>`).join('')}
 ${row(board(ids),button('samples',sampleLabel,'primary'))}<small>${caution}</small>
 <h3>${L('Карточки декоров','Decor details')}</h3>${row(...uniq(ids).map(id=>a('#sample/'+id,id+' ↗')))}</div></div>`;
 let before=false,cv;
 const output=$('pic');
 renderPic(output,k,ids).then(canvas=>cv=canvas);
 const download=()=>cv?poster(cv,ids,link(hash)):fail();
 $('download').onclick=download;$('share').onclick=()=>share(hash,'Rushil · '+ids.map(id=>decor(id).name).join(' + '),download);
 $('samples').onclick=()=>samples(ids);
 $('before').onclick=async e=>{const b=e.currentTarget;b.disabled=true;before=!before;
  await renderPic(output,k,ids,before);b.textContent=before?L('Мой вариант','My design'):original;b.disabled=false};
 const go=next=>location.hash='room/'+k+'/'+next.join('/');
 $('swap').onclick=()=>go([...ids].reverse());
 ids.forEach((id,i)=>$('pick'+i).onclick=()=>picker(x=>go(ids.map((d,j)=>i===j?x:d))))
}
function textures(){
 main.innerHTML=head(L('Библиотека текстур','Texture library'),L('Откройте карточку декора, чтобы увидеть его в интерьере и проверить доступные файлы.','Open a decor to preview it in a scene and see available files.'))+
 `<div class="bar"><div class="row"><input id="filter" type="search" aria-label="Code" placeholder="${L('Код или название','Code or name')}"><select id="family" aria-label="Type" style="width:auto">${['','wood','solid','stone','unclassified'].map((f,i)=>`<option value="${f}">${L(['Все','Древесные','Однотонные','Камень','Прочие'],['All','Wood','Solid','Stone','Other'])[i]}</option>`).join('')}</select></div>${row(button('random',L('Случайный декор','Surprise me')))}</div>
 <details class="box"><summary>SketchUp · 3ds Max · Blender · Archicad · Revit</summary><p>${L('Для базового цвета используйте JPEG в sRGB. В SketchUp импортируйте как текстуру. В Blender подключите Image Texture к Base Color. В 3ds Max назначьте Bitmap базовому цвету, в Archicad — текстуру покрытия, в Revit — изображение во вкладке внешнего вида материала. Масштаб задайте по проверенному размеру раппорта.','Use sRGB JPEG as colour. Import as Texture in SketchUp, connect Image Texture to Base Color in Blender, use a Bitmap as base colour in 3ds Max, a Surface texture in Archicad or an Appearance image in Revit. Set the scale from a verified repeat size.')}</p><p>${L('Превью без гарантии бесшовности, физических размеров и карт рельефа. Проверьте лицензию перед использованием.','Previews have no guaranteed tile repeat, physical scale or bump maps. Check usage rights before use.')}</p></details>
 <div id="found"></div><div id="catalog"></div>${button('more',L('Показать ещё','Load more'))}`;
 let n=36;
 function update(){
  const q=$('filter').value.toLowerCase().trim(),f=$('family').value;
  const list=M.all.filter(v=>(v.code+' '+v.name).toLowerCase().includes(q)&&(!f||v.family===f));
  $('found').textContent=list.length+' / '+M.all.length;$('catalog').innerHTML=cards(list.slice(0,n).map(x=>x.code));$('more').hidden=n>=list.length
 }
 $('filter').oninput=$('family').onchange=()=>{n=36;update()};$('more').onclick=()=>{n+=36;update()};
 $('random').onclick=()=>location.hash='sample/'+M.all[Math.floor(Math.random()*M.all.length)].code;update()
}
async function jpg(id){
 try{
  const img=await Room.image(local?swatch(id):C.textures.largeDir+id+'.webp');
  const cv=Room.canvas(img.naturalWidth,img.naturalHeight);cv.getContext('2d').drawImage(img,0,0);
  cv.toBlob(blob=>save(blob,'Rushil-'+id+'-'+cv.width+'x'+cv.height+'.jpg'),'image/jpeg',.97)
 }catch{fail()}
}
function sample(id){
 const d=decor(id);if(!d)return invalid();
 const pals=S.pairs(id),ids=[id,...pals],pair=[id,pals[0]],url='sample/'+id;
 const ok=local||C.textures.licenseUrl&&(C.textures.codes==='*'||C.textures.codes.includes(id));
 main.innerHTML=head(d.name,id+'  ·  '+(d.series.join(' / ').toUpperCase()||L('Серию уточните','Verify range')),'RUSHIL / HPL')+
 `<div class="split"><div class="stack"><div id="pic" class="preview"></div>${row(a('#room/kitchen/'+pair.join('/'),L('Сменить интерьер','Try another scene'),'primary'),button('share',st))}<p class="fine">${caution}</p></div>
 <div class="box"><img style="width:100%;max-height:215px;object-fit:cover;border-radius:10px" alt="${h(d.name)}" src="${swatch(id)}">
 ${row(button('samples',sampleLabel,'primary'),a(site('decors/'+d.slug+'/'),L('Характеристики ↗','Specifications ↗'),'',true))}
 ${row(a(mod('materials','&code='+id),L('Подобрать материал ↗','Material Selector ↗')),a(mod('materials','&code='+id+'#details'),L('Досье проекта ↗','Document Builder ↗')))}
 <h3>${L('Текстура','Texture')}</h3>
 ${ok?row(`<a class="btn" href="${h(local?'../../decors/'+id+'.webp':C.textures.largeDir+id+'.webp')}" download="Rushil-${id}.webp">WebP ↓</a>`,button('jpeg','JPEG ↓'),local?'':a(C.textures.licenseUrl,L('Лицензия','Licence'),'',true)):note(L('Скачивание пока закрыто. Запросите файл и условия использования у Rushil.','Downloads are pending permission. Ask Rushil about files and usage rights.'))}
 <small>${local?L('Локальные превью. WebP 640 × 480, JPEG из уменьшенной копии.','Local previews. WebP 640 × 480, JPEG from a smaller copy.'):L('Проверьте масштаб и швы перед рендером.','Check scale and seams before rendering.')}</small>
 </div></div><div class="bar"><h2>${L('Сочетаемые декоры','Pairing ideas')}</h2>${board(ids)}</div>${cards(pals)}`;
 renderPic($('pic'),'kitchen',pair);$('share').onclick=()=>share(url,id+' '+d.name);
 $('samples').onclick=()=>samples([id]);
 if(ok)$('jpeg').onclick=()=>jpg(id)
}
// Rushil.eu: 'Decor alternatives' (other brands' reference codes) removed at the owner's request, 13.12.2026.


function calc(k='facade',values=''){
 if(!Object.hasOwn(calcs,k))return invalid();
 if(values&&!/^[0-9._]{1,120}$/.test(values))return invalid();
 const fields=S.fields[k],bom=!['weight','delivered'].includes(k),defaults=values.split('_');
 const descr={
 facade:L('Прямоугольная стена без проёмов. Швы только между панелями. Размеры распределены с точностью 0,1 мм.','Rectangular wall without openings. Internal joints only. Dimensions distributed to 0.1 mm.'),
 wc:L('По одной двери на кабину. Стоек на одну больше, чем кабин. Общие перегородки и открытые торцы. Без фурнитуры и задней стены.','One door per cubicle, one more post than cubicles, shared partitions plus exposed ends. No hardware or back wall.'),
 locker:L('Отдельные корпуса. Верх, низ и полки между боковинами, накладные дверь и задник. Один материал.','Separate units. Inset tops, bases and shelves, overlay doors and backs. One material.'),
 top:L('Прямые заготовки, один продольный бортик на каждую. Без вычетов под мойки.','Straight blanks with an optional full-length upstand. No deduction for sink openings.'),
 weight:L('Плотность и тара в примере условные. Введите фактические данные.','Density and packaging are examples. Enter verified values.'),
 delivered:L('Расходы распределяются на всю площадь купленных листов. Налоги и пошлины включайте сами. Цены для примера.','Costs are spread across the purchased sheet area. Add applicable taxes and duties yourself. Prices are illustrative.')
 };
 main.innerHTML=head(L('Калькуляторы проекта','Project calculators'),L('Размеры в мм. Исходные значения можно заменить.','Dimensions in mm. Edit the example values.'))+
 `<div class="tags">${Object.keys(calcs).map(t=>a('#calc/'+t,calcs[t],t===k?'on':'')).join('')+a(mod('freight'),L('Контейнеры ↗','Containers ↗'))+a(mod('cut-planner'),L('Раскрой ↗','Cutting ↗'))}</div>
 <div class="split reverse"><form id="form" class="box"><h2>${calcs[k]}</h2><div class="fields">
 ${fields.map(([name,value,r,e],i)=>`<label>${L(r,e)}<input required inputmode="decimal" id="i-${name}" maxlength="10" value="${values?h(defaults[i]):value}"></label>`).join('')}</div>
 ${bom?`<label class="row"><input type="checkbox" id="lock" ${defaults[fields.length]==='1'?'checked':''}>${L('Не поворачивать детали','Lock grain direction')}</label>`:''}
 <p class="fine">${descr[k]}</p><button class="primary">${L('Рассчитать','Calculate')} →</button></form>
 <div class="box" id="output" aria-live="polite"></div></div>`;
 function compute(e){
  e?.preventDefault();
  const out=$('output');
  try{
   const v={};for(const [key] of fields){const x=$('i-'+key).value.trim().replace(',','.');if(!/^\d+(\.\d{1,2})?$/.test(x))throw Error();v[key]=+x}
   if(bom)v.lock=$('lock').checked?1:0;
   const data=S.calculate(k,v,L),hash='calc/'+k+'/'+Object.values(v).join('_');
   let metrics,content='';
   if(k==='weight'){
    const {p,d}=data;metrics=metric(L('Площадь листа','Sheet area'),fmt(p.area,4)+' m²')+metric(L('Лист','Sheet'),fmt(p.sheet,3)+' kg')+metric(L('Палета брутто','Packed pallet'),fmt(p.full/1000,3)+' kg');
    content=note(L('Масса листа равна объёму в м³, умноженному на плотность. К массе всех листов добавлена тара.','Sheet volume in m³ times density gives its mass. Packaging is added to the total sheet mass.'))+a(mod('freight','#'+Freight.encode(d)),L('Рассчитать доставку →','Plan freight →'),'primary')
   }else if(k==='delivered'){
    metrics=metric(L('Площадь','Area'),fmt(data.m2,4)+' m²')+metric(L('Всего','Total'),fmt(data.net)+' €')+metric(L('С доставкой','Delivered'),fmt(data.unit,3)+' €/m²');
    content=note(L('Базовая цена + (доставка + прочие расходы) / площадь.','Base price + (freight + other costs) / area.'))+a(mod('freight'),L('Сравнить контейнеры','Compare containers'))
   }else{
    const {raw,result:r,net}=data,b=r.rows[r.best];
    metrics=metric(L('Чистая площадь','Net area'),fmt(net,3)+' m²')+metric(L('Детали','Parts'),r.job.qty)+metric(L('Листов','Sheets'),b?.count||'—');
    content=table([L('Деталь','Part'),'mm',L('Шт.','Qty')],raw.parts.map(v=>[v[0],v[1]+' × '+v[2],v[3]]))+
    (b?note(L('Формат ','Format ')+b.w/10+' × '+b.h/10+' mm · '+fmt(100*b.ratio,1)+'% '+L('выход. Пропил 4 мм, обрезка 0 мм.','yield. 4 mm kerf, 0 mm trim.')):note(L('Деталь не входит в форматы примера. Задайте другой лист в раскрое.','A part exceeds the trial formats. Adjust stock in the planner.'),true))+
    row(a(mod('cut-planner','#'+CutPlan.encode(raw,Math.max(0,r.best))),L('Передать в раскрой →','Open in Cut Planner →'),'primary'),button('csv','CSV ↓'))+
    `<small>${L('Эскизная оценка. Подтвердите формат листа, конструкцию, зазоры, кромки, припуски и крепления до производства.','Planning estimate. Confirm sheet availability, engineering, clearances, edging, trim and fixings before production.')}</small>`
   }
   out.innerHTML=`<h2>${L('Результат','Estimate')}</h2><div class="metrics">${metrics}</div>${content}${row(button('print',L('Печать / PDF','Print / PDF')),k==='delivered'?'':button('share',st))}`;
   $('print').onclick=()=>window.print();if($('share'))$('share').onclick=()=>share(hash,calcs[k]);
   if($('csv'))$('csv').onclick=()=>save(new Blob([CutPlan.csvOut(data.raw.parts)],{type:'text/csv;charset=utf-8'}),'Rushil-'+k+'.csv')
  }catch{out.innerHTML=note(L('Проверьте размеры и количества. Допускается не больше 500 деталей на раскрой.','Check dimensions and quantities. A cutting job can contain up to 500 pieces.'),true)}
 }
 $('form').onsubmit=compute;$('form').oninput=()=>$('output').innerHTML=note(L('Нажмите «Рассчитать», чтобы обновить результат.','Press Calculate to refresh the estimate.'));compute()
}


const {roles,common,refs,tests}=Study(L);
// Rushil.eu: product pages in the visitor's language (the sources list English pages).
const inLang=u=>u.replace('https://www.rushil.eu/en/','https://www.rushil.eu/'+lang+'/');
function sources(){return `<details class="box"><summary>${L('Источники и методы','Sources and methods')}</summary>${refs.map(([s,url])=>`<p><a target="_blank" rel="noopener noreferrer" href="${h(inLang(url))}">${s} ↗</a></p>`).join('')}</details>`}
function movie(k){
 const films={
 wear:['https://www.youtube.com/watch?v=4giMZN_oF4k',L('Тест на линейном абразиметре TABER','TABER linear abrasion demonstration')],
 light:['https://www.atlas-mts.com/Resources/Videos/Video-Xenotest-440',L('Испытательная камера Atlas Xenotest 440','Atlas Xenotest 440 test chamber')]
 };
 const f=films[k];
 return f?'<p>'+h(f[1])+'. '+L('Демонстрация оборудования или метода. Не протокол испытаний Rushil.','Illustration of the equipment or approach. This is not a Rushil test report.')+'</p>'+a(f[0],L('Смотреть видео ↗','Watch video ↗'),'',true):''
}
function lab(k='scratch'){
 if(!Object.hasOwn(tests,k))return invalid();
 const t=tests[k],clip=C.labClips[k];
 main.innerHTML=head(L('Лаборатория материалов','Material lab'),L('Выберите испытание и сравните заявленные данные материалов Rushil.','Choose a test to compare the reported data of Rushil materials.'))+
 `<div class="tags">${Object.keys(tests).map(id=>a('#lab/'+id,tests[id][0],id===k?'on':'')).join('')}</div>
 <div class="split"><div class="box"><div class="bar"><h2>${t[0]}</h2>${button('share',st)}</div>
 ${note(t[2])}
 <div class="scroll"><table><thead><tr><th>${L('Материал','Material')}</th><th>${L('Метод','Method')}</th><th>${L('Заявлено','Reported')}</th></tr></thead><tbody>
 ${refs.slice(0,3).map(([name,url],i)=>`<tr><td><a href="${h(inLang(url))}" target="_blank" rel="noopener noreferrer">${name.split(' • ')[0]} ↗</a></td><td>${t[i+3]?t[1]:'—'}</td><td>${t[i+3]||'—'}</td></tr>`).join('')}
 <tr><td>${L('Натуральный шпон','Natural veneer')}</td><td>—</td><td>${L('Зависит от покрытия','Finish dependent')}</td></tr></tbody></table></div>
 <small>${L('Прочерк означает отсутствие сопоставимых данных в этой подборке. Сравнение не распространяется на все материалы данного класса.','A dash means no comparable data in this selection. Values apply to the cited products only.')}</small></div>
 <div class="stack"><div class="box"><h3>${L('Как проходит испытание','Inside a lab')}</h3>
 ${clip?`<video controls preload="metadata" style="width:100%" src="${h(clip.src)}"></video><p>${h(clip.description)}</p>${a(clip.source,L('Источник','Source'),'',true)}`:movie(k)||`<p>${L('Пример работы лаборатории SGS — испытание HPL на изгиб. Это отдельный метод, без привязки к показателям Rushil в таблице.','SGS demonstrates an HPL flexural test. This separate method does not document the Rushil results in this table.')}</p>${a('https://www.youtube.com/watch?v=VM8TlVSorXE','SGS · YouTube ↗','',true)}`}
 </div>${sources()}${a('#quiz/technology',L('Тест для технолога →','Technologist quiz →'),'primary')}</div></div>`;
 $('share').onclick=()=>share('lab/'+k,t[0]+' · Rushil')
}
function scorecard(title,result,sub,url){
 const cv=Room.canvas(1200,630),c=cv.getContext('2d');c.fillStyle='#153a2f';c.fillRect(0,0,1200,630);
 c.fillStyle='#c9e6bb';c.font='bold 34px sans-serif';c.fillText('RUSHIL DECOR    /    '+title,60,90,1040);
 c.fillStyle='white';c.font='bold 142px sans-serif';c.fillText(result,54,324,800);
 c.font='bold 40px sans-serif';c.fillText(sub,60,432,800);c.font='28px sans-serif';c.fillText('rushil.eu    /    Professional Tools',60,563);
 c.imageSmoothingEnabled=false;c.drawImage(qr(url),888,290,256,256);png(cv,'result')
}
function quiz(k){
 if(!k){main.innerHTML=head(L('Насколько хорошо вы знаете HPL?','How well do you know HPL?'),L('Выберите профиль. Десять вопросов с пояснениями и личная карточка результата.','Choose a field for ten questions, explanations and a personal scorecard.'))+
 `<div class="pair">${Object.entries(roles).map(([key,[title]],i)=>`<a href="#quiz/${key}" class="tile"><div class="kicker">0${i+1} / 04</div><h2>${title} →</h2></a>`).join('')}</div>`+sources();return}
 if(!Object.hasOwn(roles,k))return invalid();
 const [title,list]=roles[k],qs=[...common,...list].map(q=>q.split('|'));
 let i=0,score=0;
 function step(){
  const [q,x,y,z,why]=qs[i],opts=[x,y,z];
  for(let n=2;n>0;n--){const j=Math.floor(Math.random()*(n+1));[opts[n],opts[j]]=[opts[j],opts[n]]}
  main.innerHTML=`<section class="box mid"><div class="bar"><b>${title}</b><span>${i+1} / 10</span></div><progress max="10" value="${i+1}"></progress><h2>${h(q)}</h2>${opts.map((op,j)=>button('q'+j,op,'answer')).join('')}<div id="feedback" aria-live="polite"></div></section>`+row(a('#quiz',L('Выбрать профиль','Change field')),a('#lab',L('Лаборатория','Material lab')));
  opts.forEach((op,j)=>$('q'+j).onclick=()=>{
   const right=op===x;score+=+right;
   opts.forEach((v,n)=>{const b=$('q'+n);b.disabled=true;if(v===x)b.classList.add('good');else if(j===n)b.classList.add('wrong')});
   $('feedback').innerHTML=note((right?L('Верно. ','Correct. '):L('Правильный ответ — ','Correct answer — ')+x+'. ')+why,!right)+button('next',i===9?L('Мой результат','My result'):L('Дальше →','Next →'),'primary');
   $('next').onclick=()=>{i++;if(i===10)end();else step()}
  })
 }
 function end(){
  const level=score>=9?L('Эксперт','Expert'):score>=7?L('Практик','Practitioner'):L('Ученик','Learner'),text=score+' / 10',key='quiz/'+k;
  const dl=()=>scorecard('HPL QUIZ',text,title+' · '+level,link(key));
  main.innerHTML=`<div class="box mid">${head(text,title+' · '+level,'Rushil HPL Quiz')}${row(button('png','PNG ↓','primary'),button('share',st),button('again',L('Ещё раз','Try again')))}<p>${L('Скачайте карточку и прикрепите её к публикации. Ссылка открывает тест этого профиля. Результат игровой.','Attach the scorecard to your post. The link opens this quiz for colleagues. This is a game score.')}</p>${row(a('#lab',L('Разобрать методы','Explore methods')),a('#quiz',L('Другой профиль','Another field')))}</div>`+sources();
  $('png').onclick=dl;$('share').onclick=()=>share(key,'HPL Quiz · '+title+' · '+text,dl);$('again').onclick=()=>quiz(k);emit('quiz_complete')
 }
 step()
}


let userId;
function identity(){
 if(userId)return userId;
 const key='rushil.studio.player.v1';
 try{userId=localStorage.getItem(key)}catch{}
 if(!/^[a-f0-9]{32}$/.test(userId)){
  userId=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
  try{localStorage.setItem(key,userId)}catch{}
 }
 return userId
}
async function request(action,week,values={}){
 if(local||!C.apiBase)throw Error('offline');
 const ctl=new AbortController(),timeout=setTimeout(()=>ctl.abort(),5200);
 try{
  const res=await fetch(C.apiBase+action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:identity(),week,...values}),credentials:'omit',signal:ctl.signal});
  const data=await res.json();if(!res.ok||data.week!==week)throw Error(data.err||'offline');return data
 }finally{clearTimeout(timeout)}
}
function errText(e){return e.message==='week'?L('Началась другая неделя. Проверьте часы устройства и обновите страницу.','Week mismatch. Check your clock and reload.'):e.message==='limit'?L('Слишком много попыток. Подождите минуту.','Too many requests. Wait one minute.'):L('Сервис недоступен. Результат не подтверждён.','Service unavailable. Result unconfirmed.')}
const countries='XX LV LT EE PL DE NL BE FI SE FR IT ES AT CZ DK NO GB RO BG HU SK SI HR PT IE CY GR LU CH TR UA RU IL IN US CA AU BR KZ UZ GE AE'.split(' ');
function country(){
 let names;try{names=new Intl.DisplayNames([lang],{type:'region'})}catch{}
 return `<label>${L('Страна по желанию','Country (optional)')}<select id="country">${countries.map(x=>'<option value="'+x+'">'+(x==='XX'?'—':h(names?.of(x)||x))+'</option>').join('')}</select></label>`
}
const privacy=L('Для общего зачёта используется случайный код этого браузера. Обновление по понедельникам в 00:00 UTC.','Shared results use a random browser ID. A new round starts Mondays at 00:00 UTC.');
async function vote(){
 const my=ticket,w=W.weekKey(),[key,A,B]=W.poll(w);
 let online=false;
 main.innerHTML=head(L('Какой вариант вам ближе?','Which would you choose?'),privacy,'Design vote · '+w)+
 `<div class="bar">${country()}${button('share',st)}</div><div class="pair">${[A,B].map((ids,i)=>{
  const s=i?'B':'A';return `<div class="box"><div class="bar"><h2>${s} · ${scenes[key][0]}</h2></div><div class="preview" id="pic${s}">…</div><p>${ids.map(id=>h(id+' '+decor(id).name)).join(' + ')}</p>${row(button('vote'+s,L('Выбрать ','Choose ')+s,'primary'),a('#room/'+key+'/'+ids.join('/'),L('Изменить','Edit')))}</div>`
 }).join('')}</div><div id="results" class="box" aria-live="polite">…</div>`;
 const lock=x=>{$('voteA').disabled=$('voteB').disabled=x};lock(true);
 $('share').onclick=()=>share('vote','Rushil · A / B · '+w);
 const ready=Promise.all([renderPic($('picA'),key,A),renderPic($('picB'),key,B)]);
 function show(d){
  lock(true);$('country').disabled=true;
  const ids=d.side==='A'?A:B;
  const stats=d.total?`<div class="metrics">${metric(L('Ответов','Votes'),d.total)+metric('A',fmt(100*d.a/d.total,1)+'%')+metric('B',fmt(100*(d.total-d.a)/d.total,1)+'%')}</div><progress max="${d.total}" value="${d.a}"></progress>
  ${d.countries.length?table([L('Страна','Country'),'A','B','n'],d.countries.map(v=>[v.country,fmt(100*v.a/v.n,1)+'%',fmt(100*(1-v.a/v.n),1)+'%',v.n])):''}
  <p class="fine">${L('Разбивка при 20 ответах и от 10 на страну. Добровольный опрос посетителей, один ответ на браузер.','Country view from 20 total votes and 10 per country. Self-selected visitors, one vote per browser.')}</p>`:note(L('Только предварительный просмотр. В общий зачёт выбор не попал.','Preview only. Your choice has not been counted.'),true);
  $('results').innerHTML=`<h2>${L('Ваш выбор','Your choice')} · ${d.side}</h2>${stats}${row(board(ids),button('samples',sampleLabel,'primary'))}`;
  $('samples').onclick=()=>samples(ids)
 }
 let d,problem;
 try{d=await request('poll',w);online=true}catch(e){problem=e}
 const pics=await ready;if(my!==ticket)return;
 if(!pics.every(Boolean)){$('results').textContent=L('Не удалось показать оба варианта. Обновите страницу.','Both previews are required. Reload to try again.');return}
 if(d?.side){show(d);return}
 lock(false);
 $('results').innerHTML=online?note(L('Проголосуйте, чтобы увидеть статистику.','Vote to see the results.')):note(problem?.message==='week'?errText(problem):L('Локальный просмотр. Общий опрос недоступен.','Preview only. Live poll unavailable.'),true);
 for(const side of ['A','B'])$('vote'+side).onclick=async()=>{
  lock(true);
  try{
   const r=online?await request('vote',w,{side,country:$('country').value}):{side};
   if(my!==ticket)return;show(r);if(online)emit('vote_recorded')
  }catch(e){if(my!==ticket)return;$('results').textContent=errText(e);lock(false)}
 }
}
function ranks(d,w){
 const names=[L('Игрок','Player'),L('Страна','Country'),L('Команда','Team')];
 $('ranks').innerHTML=`<h2>${L('Лидеры недели','Weekly leaders')}</h2>${d.rows.length?table(['#',...names,'m²',L('Сек.','Sec')],d.rows.map((v,i)=>[i+1,v.alias,v.country==='XX'?'—':v.country,v.team,fmt(v.score/1e6,5),fmt(v.ms/1000,2)])):note(L('Завершённых партий пока нет.','No completed games yet.'))}
 ${d.teams?.length?'<h3>'+L('Команды недели','Weekly teams')+'</h3>'+table([L('Команда','Team'),L('Результатов','Scores'),'Σ m²'],d.teams.map(v=>[v.team,v.n,fmt(v.total/1e6,5)])):''}
 <h3>${L('Зачёт месяца','Monthly standings')} · ${w.slice(0,7)}</h3><p class="fine">${L('По дате понедельника. Первые 20 мест недели дают от 20 до 1 очка. Для команды складываются площади трёх лучших остатков за неделю.','Grouped by Monday date. The top 20 each week earn 20 down to 1 point. Team totals use up to three best weekly offcuts.')}</p>
 ${d.monthly.length?table(['#',...names,L('Очки','Points')],d.monthly.map((v,i)=>[i+1,v.alias,v.country==='XX'?'—':v.country,v.team,v.points])):''}`
}
async function cup(){
 const my=ticket,w=W.weekKey(),job=W.weekly(w),title=L('Чемпионат по раскрою','Weekly Cut Cup');
 main.innerHTML=head(title,L('Разместите все детали за 12 минут. Выигрывает самый большой прямоугольный остаток. При равной площади решает время.','Fit all parts in 12 minutes. Keep the largest single rectangular offcut. Fastest wins a tie.'),'HPL Cut Master · '+w)+
 `<section id="intro" class="box"><div class="bar"><h2>${job.code} · ${job.decor}</h2>${button('share',st)}</div>
 <div class="grid"><label>${L('Псевдоним','Alias')}<input id="alias" maxlength="22" placeholder="HPL Pro"></label>${country()}<label>${L('Фабрика или студия по желанию','Factory or studio (optional)')}<input id="team" maxlength="32"></label></div>
 <p class="fine">${privacy} ${L('Псевдоним, команда и страна будут видны всем после отправки. Не указывайте контакты.','Alias, team and country are public after submission. Do not enter contact details.')}</p>
 ${row(button('start',L('Начать турнир','Play ranked'),'primary'),button('practice',L('Тренировка','Practise')))}<div id="mode" role="status">…</div></section>
 <div id="play"></div><section id="ranks" class="box">…</section>`;
 $('share').onclick=()=>share('cup',title+' · '+w);$('start').disabled=true;
 const started=()=>!$('intro')||$('intro').hidden||my!==ticket;
 function begin(record,details){
  if(started())return;
  $('intro').hidden=true;
  const online=!!record,deadline=Date.now()+720000,ps=[],colors=['#e5bf8d','#b7d4be','#e2a99a','#d2cac1'];
  let active=0,rot=false,done=false;
  $('play').innerHTML=`<div class="split"><div class="box"><div class="bar"><h2 id="timer">12:00</h2><b>3660 × 1830 · 4 mm</b><span>${online?L('Турнир','Ranked'):L('Тренировка','Practice')}</span></div>
  <canvas id="game" width="1464" height="732" aria-label="Sheet"></canvas><p>${L('Выберите деталь и нажмите на лист. Деталь притянется к ближайшему свободному месту. Стрелки обозначают фиксированное направление.','Select a piece, then tap the sheet to snap into free space. Arrows mark fixed grain.')}</p>
  ${row(button('auto',L('В первое место','First free spot')),button('rotate',L('Повернуть','Rotate')),button('undo',L('Отменить','Undo')),online?'':button('hint',L('Подсказка','Hint')))}</div>
  <div class="box"><h3>${L('Осталось разместить','Remaining pieces')}</h3><div id="pieces"></div><p id="offcut"></p>${button('submit',online?L('Опубликовать результат','Publish score'):L('Завершить','Finish'),'primary')}<div id="state" aria-live="polite"></div>${button('restart',L('Начать заново','Restart'))}</div></div>`;
  const cv=$('game'),ctx=cv.getContext('2d');ctx.scale(.4,.4);
  function paint(){
   const rem=W.remaining(job,ps);if(!rem[active]){active=Math.max(0,rem.findIndex(Boolean));rot=false}
   ctx.fillStyle='#153a2f';ctx.fillRect(0,0,W.W,W.H);
   const max=W.largest(ps);ctx.fillStyle='#396a53';ctx.fillRect(max.x,max.y,max.w,max.h);
   for(const p of ps){
    ctx.fillStyle=colors[p.t];ctx.fillRect(p.x+2,p.y+2,p.w-4,p.h-4);ctx.fillStyle='#1f2c24';ctx.font='bold 60px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText('ABCD'[p.t],p.x+p.w/2,p.y+p.h/2,p.w*.81)
   }
   $('pieces').innerHTML=job.types.map((v,t)=>`<button class="answer ${t===active?'on':''}" id="part${t}" ${rem[t]?'':'disabled'}><b>${'ABCD'[t]}</b> ${v[1]} × ${v[2]} ${v[4]?'→':''} · ${rem[t]} ${L('шт.','left')}</button>`).join('');
   rem.forEach((v,t)=>$('part'+t).onclick=()=>{active=t;rot=false;paint()});
   const complete=!rem.some(Boolean);
   $('auto').disabled=complete||done;$('rotate').disabled=complete||done||job.types[active][4];$('rotate').textContent=(rot?'90° · ':'')+L('Повернуть','Rotate');
   $('undo').disabled=!ps.length||done;$('submit').disabled=!complete||done;
   $('offcut').textContent=L('Остаток ','Offcut ')+max.w+' × '+max.h+' mm · '+fmt(W.area(max)/1e6,5)+' m²'
  }
  function put(point,hint=false){
   if(done||Date.now()>=deadline||!W.remaining(job,ps).some(Boolean))return;
   const move=hint?W.hint(job,ps):W.findSpot(W.part(job,active,rot),ps,point);
   if(!move){$('state').textContent=L('Не помещается. Поверните деталь или отмените ход.','No fit. Try rotating or undo a move.');return}
   ps.push(move);$('state').textContent='';paint()
  }
  cv.onclick=e=>{const box=cv.getBoundingClientRect(),p=W.part(job,active,rot);put({x:(e.clientX-box.left)*W.W/box.width-p.w/2,y:(e.clientY-box.top)*W.H/box.height-p.h/2})};
  $('auto').onclick=()=>put();$('rotate').onclick=()=>{rot=!rot;paint()};
  $('undo').onclick=()=>{if(done)return;const p=ps.pop();active=p.t;rot=p.rot;$('state').textContent='';paint()};
  if(!online)$('hint').onclick=()=>put(null,true);
  $('restart').onclick=()=>route();
  $('submit').onclick=async()=>{
   if(done||Date.now()>=deadline)return;
   const layout=ps.map(p=>[p.t,p.x,p.y,p.rot]);const score=W.verify(w,layout);
   if(score===null)return;
   done=true;paint();
   try{
    if(online){
     const result=await request('submit',w,{...details,layout,token:record.token});
     if(my!==ticket)return;ranks(result,w);emit('cup_submitted')
    }
    clearInterval(timer);const val=fmt(score/1e6,5)+' m²';
    $('state').innerHTML=note((online?L('Результат принят. ','Score submitted. '):L('Тренировка завершена. ','Practice complete. '))+val)+button('sendgame',st);
    $('sendgame').onclick=()=>share('cup',title+' · '+val,()=>scorecard('CUT CUP',val,(online?title:L('Тренировка','Practice'))+' · '+w,link('cup')))
   }catch(e){if(my!==ticket)return;done=false;paint();$('state').textContent=e.message==='expired'?L('Попытка истекла.','Attempt expired.'):errText(e)}
  };
  paint();$('play').scrollIntoView({block:'start'});
  timer=setInterval(()=>{
   if(done)return;
   const left=Math.max(0,Math.ceil((deadline-Date.now())/1000));$('timer').textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');
   if(!left){clearInterval(timer);done=true;paint();$('state').textContent=L('Время истекло.','Time is up.')}
  },250)
 }
 $('practice').onclick=()=>begin(null,{});
 $('start').onclick=async()=>{
  const details={alias:$('alias').value.trim(),team:$('team').value.trim(),country:$('country').value};
  if(!details.alias||![details.alias,details.team].every(x=>/^[\p{L}\d _.-]*$/u.test(x))){$('mode').textContent=L('Введите псевдоним. Допустимы буквы, цифры, пробел, точка, дефис и _.','Enter an alias. Use letters, numbers, spaces, dots, hyphens and _.');return}
  $('start').disabled=true;
  try{begin(await request('start',w),details)}catch(e){if(!started()){$('mode').textContent=errText(e);$('start').disabled=false}}
 };
 try{
  const data=await request('board',w);if(my!==ticket)return;ranks(data,w);$('mode').textContent='';$('start').disabled=false
 }catch(e){if(my!==ticket)return;$('ranks').hidden=true;$('mode').innerHTML=note(L('Общий зачёт недоступен. Можно играть в режиме тренировки.','Live rankings unavailable. You can still practise.'),true)}
}
function invalid(){main.innerHTML=head(L('Проверьте ссылку','Check the link'))+a('#home',L('Все инструменты','All tools'),'primary')}
function route(){
 clearInterval(timer);ticket++;$('modal').close();$('toast').hidden=true;nav();
 const [key,...args]=location.hash.slice(1).split('/'),pages={home,room,textures,sample,labels:home,compare:home,calc,lab,quiz,vote,cup};
 const fn=Object.hasOwn(pages,key||'home')?pages[key||'home']:invalid;
 fn(...args);document.title=(el('main h1')?.textContent||'Professional Tools')+' · Rushil';window.scrollTo(0,0);
 if(fn!==invalid)emit('open_'+(key||'home'))
}
const loadScript=src=>new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=src;s.onload=resolve;s.onerror=reject;document.head.append(s)});
async function boot(){
 if(local)await Promise.all([loadScript('../match/offline.js'),loadScript('local.js')]);
 window.addEventListener('hashchange',route);route()
}
boot().catch(err=>{main.textContent=L('Распакуйте архив целиком и откройте START.html.','Unzip the complete archive and open START.html.')+' '+err.message});
})();

