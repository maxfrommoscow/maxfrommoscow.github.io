(()=>{
'use strict';
const M=DecorMatch,W=MatchWords,langs=Object.keys(W),$=s=>document.getElementById(s);
const h=v=>String(v??'').replace(/[<>"'&]/g,z=>({'<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','&':'&amp;'})[z]);
const local=location.protocol==='file:',params=new URLSearchParams(location.search),boardReady=window.MatchConfig?.boards===true;
const site=tail=>(local?'https://www.rushil.eu':'')+'/'+lang+'/'+tail;
const icons={upload:'M4 16v5h16v-5M12 16V3m-6 6 6-6 6 6',heart:'M12 21 4 13C-3 6 7 0 12 7c5-7 15-1 8 6Z',lens:'M10 3a7 7 0 1 1 0 14 7 7 0 0 1 0-14M15 15l6 6M7 10h6m-3-3v6',camera:'M2 7h5l2-3h6l2 3h5v13H2ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',down:'M5 10l7 7 7-7',download:'M4 16v5h16v-5M12 3v13m-6-6 6 6 6-6',share:'M21 3 3 10l8 3 3 8ZM11 13 21 3',arrow:'M3 12h17m-7-7 7 7-7 7',lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3',check:'M4 12l5 5L20 6',link:'M9 15l6-6m-5-3 1-1a5 5 0 0 1 7 7l-1 1m-3-3-1 1a5 5 0 0 1-7-7l1-1',remove:'M6 6l12 12M6 18 18 6',edit:'M4 16 17 3l4 4L8 20l-5 1ZM15 5l4 4'};
const ic=k=>k?`<svg class="ic" aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[k]}"/></svg>`:'';
const btn=(a,label,icon='',kind='',attr='')=>`<button type="button" class="${kind}" data-a="${a}" ${attr}>${ic(icon)}<span>${h(label)}</span></button>`;
const href=(url,label,cls='')=>`<a class="btn ${cls}" href="${h(url)}" target="_blank" rel="noopener noreferrer">${h(label)} ↗</a>`;
const opt=(v,txt,on=false)=>`<option value="${v}" ${on?'selected':''}>${h(txt)}</option>`;
let lang,t,color='#C99678',origin='point',px=.51,py=.71,wide=false,colors=[],mixed=false,demo=true,ready=false,
 family='',series='',n=6,chosen=[],shared=false,dialogType='',drag=null,pending=0,job=0,seq=0;
const modal=$('modal'),photo=$('photo'),area=$('area'),ctx=photo.getContext('2d',{willReadFrequently:true,colorSpace:'srgb'});
const source=id=>local?window.MatchPreview?.[id]:'/decors/'+id+'.webp';
const pic=(id,large=false)=>`<img loading="${large?'eager':'lazy'}" src="${source(id)||''}" alt="${h(M.index.get(id).name)}" data-swatch="${id}">`;
function emit(action){document.dispatchEvent(new CustomEvent('rushil:match',{detail:{action,lang,demo,shared}}))}
function alertUser(text=''){$('alert').hidden=!text;$('alert').textContent=text}
function message(text=''){$('msg').textContent=text}
function show(title,html,kind=''){
 seq++;dialogType=kind;modal.className=kind;$('modalTitle').textContent=title;$('box').innerHTML=html;message();if(!modal.open)modal.showModal();modal.scrollTop=0
}
function close(){seq++;if(modal.open)modal.close();dialogType=''}
function setLanguage(l){
 lang=l;t=W[l];document.documentElement.lang=l;document.title=t.title+' · Rushil Decor';$('brand').href=site('');$('close').setAttribute('aria-label',t.close);
 $('lang').innerHTML=langs.map(k=>opt(k,k.toUpperCase(),k===lang)).join('')
}
function render(){
 $('head').innerHTML=shared?'':`<div class="heading"><div><h1>${t.title}</h1><p>${t.intro}</p></div>
 <div class="fileControls"><div class="row">${btn('camera',t.camera,'camera','cam')}${btn('upload',t.upload,'upload','red')}</div><small>${ic('lock')}${t.privacy}</small></div></div>`;
 $('work').hidden=shared;$('landing').hidden=!shared;
 $('bottom').innerHTML=`<div class="fine"><b>RUSHIL DECOR</b><p>${t.notice}</p></div>`;
 $('foot').innerHTML=`<a href="../studio/index.html?lang=${lang}">← Rushil Professional Tools</a><a href="${site('decors/')}" target="_blank" rel="noopener noreferrer">${t.catalog} ↗</a>`;
 if(shared){landing();sync();return}
 $('landing').replaceChildren();
 area.setAttribute('aria-label',t.point);
 $('controls').innerHTML=`<div class="row controlTop"><div><h2>${t.results}</h2><small id="count" aria-live="polite"></small></div><select id="series" aria-label="${t.series}">${['','jumbo','topaz','klads','vault'].map(k=>opt(k,k?k.toUpperCase():t.series,k===series)).join('')}</select></div>
 <div class="families">${['','wood','stone','solid'].map(k=>btn('family',t[k||'all'],'','',`data-value="${k}" aria-pressed="${family===k}"`)).join('')}</div>`;
 $('series').onchange=e=>{series=e.target.value;n=6;results()};
 under();results();sync();fit()
}
function under(){
 $('badge').textContent=demo?t.demo:t.myPhoto;
 $('under').innerHTML=`<div class="row pick">
 <label class="chosenColor"><span id="chip"></span><span class="hex"><small>${t.selected}</small><input type="text" aria-label="HEX" autocomplete="off" spellcheck="false" maxlength="7" id="hex" value="${color}"></span></label>
 <div class="palette"><small>${t.palette}</small><div class="tones">${colors.map(v=>`<button class="tone" style="background:${v}" data-a="tone" data-value="${v}" title="${v}" aria-label="${v}" aria-pressed="${origin==='palette'&&color===v}"></button>`).join('')}</div></div></div>
 <div class="row tools"><select id="size" aria-label="${t.zone}">${opt('s',t.fine,!wide)}${opt('l',t.wide,wide)}</select>
 ${!demo?btn('reset',t.reset,'','link'):''}</div><p id="guide" class="muted"></p>`;
 $('size').onchange=e=>{wide=e.target.value==='l';if(ready)pick(px,py)};
 $('hex').onfocus=e=>e.target.select();
 $('hex').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();e.target.blur()}if(e.key==='Escape'){e.target.value=color;e.target.blur()}};
 $('hex').onchange=e=>{try{manual(M.hex(M.parse(e.target.value)),'hex')}catch{e.target.value=color;alertUser('HEX · #AABBCC')}};
 paint()
}
function paint(){
 $('chip').style.backgroundColor=color;$('hex').value=color;
 $('guide').textContent=mixed?t.mixed:t.shot;$('guide').classList.toggle('warn',mixed);
 document.querySelectorAll('.tone').forEach(el=>el.setAttribute('aria-pressed',String(origin==='palette'&&color===el.dataset.value)));
 $('marker').hidden=origin!=='point'||!ready;
 Object.assign($('marker').style,{left:px*100+'%',top:py*100+'%',backgroundColor:color})
}
function manual(value,from){
 alertUser();color=value;origin=from;mixed=false;n=6;paint();results();emit('select_colour')
}
function results(){
 if(shared)return;
 const items=M.find(color,family,series);$('count').textContent=t.catalog+' · '+(items.length===M.all.length?items.length:items.length+' / '+M.all.length);
 const warning=items.length&&items[0].delta>12?t.distant:'';
 $('grid').innerHTML=`${warning?'<p class="warn">'+warning+'</p>':''}<div class="cards">${items.slice(0,n).map(item=>card(item,false)).join('')}</div>
 ${!items.length?'<p class="warn">'+t.none+'</p>':''}${n<items.length?btn('more',t.more,'down','link more'):''}`;
 sync()
}
function heart(id){
 return btn('toggle',t.add,'heart','heart',`data-code="${id}" aria-label="${t.add} ${id}" aria-pressed="false"`)
}
function card(a,readonly){
 return `<article class="card" data-id="${a.code}">
 <button type="button" class="view" data-a="${readonly?'detail':'compare'}" aria-label="${readonly?t.product:t.compare} ${a.code} ${h(a.name)}"><div class="swatch">${pic(a.code)}<i>${ic('lens')}</i></div>
 <div class="info"><b>${h(a.name)}</b><small>${a.code} · ${t[a.family]}</small></div></button>${readonly?'':heart(a.code)}</article>`
}
function sync(){
 $('actions').innerHTML=`<a class="cat" target="_blank" rel="noopener noreferrer" href="${site('decors/')}">${t.catalog} ↗</a>`+(!shared?btn('list',t.list+' · '+chosen.length,'heart','openList'):'');
 document.querySelectorAll('[data-a="toggle"]').forEach(b=>{
  const id=b.dataset.code,on=chosen.includes(id),label=on?t.remove:t.add;
  b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',label+' '+id);b.title=label+' · '+id;b.querySelector('span').textContent=label
 });
 $('tray').hidden=!chosen.length||shared;
 document.body.classList.toggle('hasTray',!$('tray').hidden);
 $('tray').innerHTML=shared?'':`<div class="wrap row"><button data-a="list" class="summary"><span class="strip">${chosen.map(k=>pic(k)).join('')}</span><b>${t.list} · ${chosen.length}</b></button>
 ${btn('share',t.share,'share','shareButton','aria-label="'+t.share+'"')}${btn('samples',t.samples,'arrow','red')}</div>`
}
function add(id){
 if(chosen.includes(id))chosen=chosen.filter(k=>k!==id);
 else if(chosen.length>=M.max){show(t.list,`<p>${t.limit}</p>${btn('list',t.list,'heart','ink')}`);return}
 else {chosen.push(id);emit('select_decor')}
 sync();if(modal.open&&dialogType==='list')list()
}
function compare(id){
 const a=M.index.get(id),sample=origin==='point'&&ready&&!shared;
 if(shared){show(a.name,`<div class="large">${pic(id,true)}</div><p>${a.code} · ${t[a.family]}</p>${href(site('decors/'+a.slug+'/'),t.product,'ink')}`,'detail');return}
 show(a.name,`<div class="compare"><div><small>${sample?t.source:t.selected}</small><div class="square" style="background:${color}">${sample?'<canvas id="crop" width="460" height="460"></canvas>':''}</div>
 <span class="label"><i style="background:${color}"></i>${color}</span></div>
 <div><small>${a.code} · ${t[a.family]}</small><div class="square">${pic(id,true)}</div><span class="label"><i style="background:${a.tone}"></i>${a.tone}</span></div></div>
 <p class="muted">${t.notice}</p><div class="row flex">${btn('toggle',t.add,'heart','ink',`data-code="${id}"`)}${href(site('decors/'+a.slug+'/'),t.product)}${btn('list',t.list,'arrow','link')}</div>`,'detail');
 if(sample){drawRegion($('crop'),px,py,.26)}sync();emit('compare')
}
function drawRegion(cv,x,y,part){
 const c=cv.getContext('2d'),w=photo.width,h=photo.height,side=Math.max(1,Math.round(Math.min(w,h)*part));
 const sx=M.clamp(x*w-side/2,0,w-side),sy=M.clamp(y*h-side/2,0,h-side);
 c.clearRect(0,0,cv.width,cv.height);c.drawImage(photo,sx,sy,side,side,0,0,cv.width,cv.height);
 const tx=(x*w-sx)*cv.width/side,ty=(y*h-sy)*cv.height/side;
 c.beginPath();c.arc(tx,ty,cv.width*.06,0,Math.PI*2);c.strokeStyle='#0009';c.lineWidth=5;c.stroke();c.strokeStyle='#fff';c.lineWidth=3;c.stroke()
}
function fit(){
 if(!ready||shared)return;
 const width=$('stage').clientWidth,ratio=photo.width/photo.height;
 const maxH=width<570?Math.min(380,innerHeight*.44):Math.min(565,Math.max(345,width*.70));
 if(width>0){const w=Math.min(width,maxH*ratio);area.style.width=w+'px';area.style.height=(w/ratio)+'px'}
}
function pick(x,y,live=false){
 if(!ready||shared)return;
 const w=photo.width,h=photo.height,r=Math.max(0,Math.floor(Math.min(w,h)*(wide ? .047 : .012)));
 const u=M.clamp(Math.floor(w*x),0,w-1),v=M.clamp(Math.floor(h*y),0,h-1);
 const ax=Math.max(0,u-r),ay=Math.max(0,v-r);
 const sample=M.sample(ctx.getImageData(ax,ay,Math.min(w,u+r+1)-ax,Math.min(h,v+r+1)-ay));
 if(!sample){alertUser(t.transparent);if(!live)results();return}
 alertUser();px=x;py=y;color=sample.color;origin='point';mixed=sample.uneven;n=6;paint();
 if(!live)results()
}
function point(e,live){
 const r=area.getBoundingClientRect();if(!r.width||!r.height)return;
 const x=M.clamp((e.clientX-r.left)/r.width),y=M.clamp((e.clientY-r.top)/r.height);
 if(live){
  const lens=$('lens');lens.hidden=false;
  lens.style.left=(x>.5?10:Math.max(8,r.width-108))+'px';lens.style.top='12px';
  drawRegion(lens,x,y,.13)
 }
 pick(x,y,live)
}
area.addEventListener('pointerdown',e=>{
 if(!ready||e.button!==0||e.isPrimary===false)return;
 drag=e.pointerId;try{area.setPointerCapture?.(drag)}catch{}point(e,true)
});
area.addEventListener('pointermove',e=>{
 if(drag!==e.pointerId)return;cancelAnimationFrame(pending);pending=requestAnimationFrame(()=>{if(drag===e.pointerId)point(e,true)})
});
function endDrag(e){
 if(drag!==e.pointerId)return;cancelAnimationFrame(pending);drag=null;$('lens').hidden=true;
 if(e.type==='pointerup')point(e,false);else results()
}
for(const type of ['pointerup','pointercancel','lostpointercapture'])area.addEventListener(type,endDrag);
area.onkeydown=e=>{
 const m={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowDown:[0,1],ArrowUp:[0,-1]}[e.key];if(!m)return;
 e.preventDefault();const step=e.shiftKey ? .05 : .005;pick(M.clamp(px+m[0]*step),M.clamp(py+m[1]*step))
};
async function load(file=null){
 const ticket=++job;
 let href='';
 try{
  if(file&&(file.size>25*1024*1024||!/^image\/(jpeg|png|webp|heic|heif)$/i.test(file.type)))throw Error();
  const im=new Image();if(file&&local){
   im.src=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file)})
  }else im.src=file?(href=URL.createObjectURL(file)):(local?window.MatchKitchen:'assets/kitchen.webp');
  await im.decode();if(ticket!==job||shared)return;
  if(!im.naturalWidth||im.naturalWidth*im.naturalHeight>50000000)throw Error();
  const k=Math.min(1,1920/Math.max(im.naturalHeight,im.naturalWidth)),w=Math.max(1,Math.round(im.naturalWidth*k)),hh=Math.max(1,Math.round(im.naturalHeight*k));
  const small=document.createElement('canvas');small.width=100;small.height=62;
  const c=small.getContext('2d');c.drawImage(im,0,0,100,62);
  const a=M.palette(c.getImageData(0,0,100,62));if(!a.length){alertUser(t.transparent);return}
  photo.width=w;photo.height=hh;ctx.drawImage(im,0,0,w,hh);
  ready=true;colors=a;demo=!file;wide=false;origin='palette';color=colors[0];mixed=false;px=py=.5;n=6;
  alertUser();under();fit();
  if(demo)pick(.51,.71);
  else {
   const center=ctx.getImageData(Math.floor(w/2),Math.floor(hh/2),1,1);
   if(center.data[3]>=160)pick(.5,.5);else results();
   emit('photo_ready')
  }
 }catch{if(ticket===job)alertUser(file?t.invalid:t.missing)}
 finally{if(href)URL.revokeObjectURL(href)}
}
function tools(){
 const bridge=boardReady?href((local?'../boards/index.html':'/tools/boards/')+'?lang='+lang+'&from=match&codes='+chosen.join(','),t.boards):'';
 return `<div class="row flex buttons">${btn('samples',t.samples,'arrow','red')+btn('share',t.share,'share','ink')+bridge}
 ${!local?btn('save',t.save,'heart'):''}${btn('png',t.image+' · PNG','download')+btn('project',t.project+' · JSON','download')}</div>`
}
function list(){
 const lines=chosen.map(code=>{
  const a=M.index.get(code);
  return `<div class="line">${pic(code,true)}<div><b>${h(a.name)}</b><small>${code} · ${t[a.family]}</small></div>
  ${btn('toggle',t.remove,'remove','mini',`data-code="${code}"`)}</div>`
 }).join('');
 show(t.list+' · '+chosen.length+' / '+M.max,chosen.length?lines+tools()+`<p class="muted">${t.only}</p>`:`<p>${t.empty}</p>`,'list');sync()
}
function landing(){
 $('landing').innerHTML=`<div class="heading"><h1>${t.shared}</h1>${btn('start',t.create,'camera')}</div>
  <div class="panel sharePage"><div class="cards">${chosen.map(k=>card(M.index.get(k),true)).join('')}</div>
  ${tools()}<p class="status" id="landingStatus" role="status"></p></div>`;
 emit('shared_view')
}
function shareUrl(){
 const u=new URL(local?'https://www.rushil.eu/tools/match/':location.href);u.search='';u.searchParams.set('lang',lang);u.hash=M.token(chosen);return u.href
}
function sharing(){
 const url=shareUrl();
 show(t.share,`<div class="ribbon">${chosen.map(id=>pic(id,true)).join('')}</div><p>${t.only}</p>
 ${local?'<p class="warn">'+t.offline+'</p>':''}
 <input id="url" aria-label="URL" value="${h(url)}" readonly>
 <div class="row flex buttons">${btn('copy',t.link,'link','ink')+(navigator.share?btn('native',t.share,'share'):'')+btn('png',t.image+' · PNG','download')}</div>`,'sharing')
}
function download(blob,name){
 const link=document.createElement('a');const src=URL.createObjectURL(blob);
 link.href=src;link.download=name;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(src),120000)
}
function feedback(s){
 if(modal.open)message(s);else if($('landingStatus'))$('landingStatus').textContent=s;else alertUser(s)
}
function project(){
 const data=M.project(chosen,lang,t.your);
 download(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),'Rushil-Match.json');
 feedback(t.openIn);emit('project')
}
async function png(button){
 const ids=chosen.slice(),ticket=seq,caption=t.shared,foot=t.notice;
 const publicURL='https://www.rushil.eu/tools/match/?lang='+lang+'#'+M.token(ids);
 button.disabled=true;
 try{
  const pictures=await Promise.all(ids.map(async id=>{const im=new Image();im.src=source(id);await im.decode();return im}));
  if(document.fonts)await document.fonts.ready;
  if(ticket!==seq)return;
  const cv=document.createElement('canvas'),s=1440,pad=70;
  cv.width=cv.height=s;const c=cv.getContext('2d');c.fillStyle='#f8f7f2';c.fillRect(0,0,s,s);
  function text(str,x,y,size,weight,width=s-2*pad,fill='#1a2021',family='Inter'){
   c.fillStyle=fill;c.font=weight+' '+size+'px '+family+', sans-serif';c.fillText(str,x,y,width)
  }
  c.fillStyle='#cf252b';c.fillRect(pad,71,22,22);
  text('RUSHIL DECOR     /     Decor Match',pad+40,94,32,700);text(caption,pad,199,70,700,1020,'#1a2021','Manrope');
  const qr=new CutMatrix(0,0);qr.addData(publicURL);qr.make();
  const count=qr.getModuleCount(),side=222,step=Math.floor(side/(count+8)),quiet=Math.floor((side-count*step)/2);
  c.fillStyle='#fff';c.fillRect(1148,18,side,side);
  c.fillStyle='#151c19';
  for(let row=0;row<count;row++)for(let col=0;col<count;col++)if(qr.isDark(row,col)){
   c.fillRect(1148+quiet+col*step,18+quiet+row*step,step,step)
  }
  const cols=ids.length===1?1:ids.length===2||ids.length===4?2:3,rows=Math.ceil(ids.length/cols);
  const cw=(s-2*pad-(cols-1)*23)/cols,ch=1020/rows;
  ids.forEach((id,i)=>{
   const x=pad+i%cols*(cw+23),y=254+Math.floor(i/cols)*ch,v=M.index.get(id),im=pictures[i],ih=ch-121;
   const k=Math.max(cw/im.naturalWidth,ih/im.naturalHeight),w=cw/k,z=ih/k;
   c.drawImage(im,(im.naturalWidth-w)/2,(im.naturalHeight-z)/2,w,z,x,y,cw,ih);
   text(id+'    /    '+t[v.family],x,y+ih+39,25,400,cw,'#474e4c');
   text(v.name,x,y+ih+82,33,700,cw,'#1a2021','Manrope')
  });
  c.fillStyle='#d2d3cd';c.fillRect(pad,1288,1300,2);
  text('rushil.eu/tools/match/',pad,1340,30,700);
  text(foot,pad,1390,22,400,1300,'#464d4b');
  const blob=await new Promise(r=>cv.toBlob(r,'image/png'));if(!blob)throw Error();
  if(ticket===seq){download(blob,'Rushil-Decor-Match.png');emit('palette_png')}
 }catch{feedback(t.missing)}finally{button.disabled=false}
}
function samples(){
 const fields=chosen.map(id=>`<label class="line"><input type="checkbox" checked value="${id}">${pic(id,true)}<b>${id} · ${h(M.index.get(id).name)}</b></label>`).join('');
 show(t.samples,`<p>${t.confirm}</p>${fields}${local?'<p class="warn">'+t.offline+'</p>':''}
 <div class="row flex buttons">${btn('continue',t.continue,'arrow','red',local?'disabled':'')}</div>`,'order');emit('samples_open')
}
function save(order){
 if(local)return;
 const ids=order?[...modal.querySelectorAll('input:checked')].map(el=>el.value):chosen.slice();
 if(!ids.length)return;
 try{
  M.merge(localStorage,ids);
  if(!order){feedback(t.stored);return}
  $('msg').innerHTML=href(site('request-samples/'),t.continue,'ink');
  $('msg').querySelector('a').click();emit('samples_continue')
 }catch(e){
  if(e.message==='space'){feedback(t.space);return}
  feedback(t.blocked+' '+ids.join(', '));
  if(order)$('msg').insertAdjacentHTML('beforeend',href(site('request-samples/'),t.continue))
 }
}
async function copy(){
 const el=$('url');
 try{await navigator.clipboard.writeText(el.value);message(t.copied);emit('copy_link')}
 catch{el.focus();el.select();el.setSelectionRange(0,el.value.length);message(t.manual)}
}
function requestManualParams(){
 try{
  if(params.has('hex'))manual(M.hex(M.parse(params.get('hex'))),'hex');
  else if(M.index.has(params.get('decor')))manual(M.index.get(params.get('decor')).tone,'hex')
 }catch{}
}
async function route(){
 const s=location.hash.slice(1);close();alertUser();job++;
 if(s){
  try{chosen=M.decode(s);shared=true;render();return}
  catch{alertUser(t.bad);chosen=[]}
 }
 const bad=!!s;
 shared=false;render();
 if(!ready){await load();requestManualParams()}
 if(bad)alertUser(t.bad)
}
function startOwn(){
 const u=new URL(location.href);u.hash='';u.search='?lang='+lang;
 try{history.pushState(null,'',u.href);route()}catch{location.hash=''}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-a]');if(!b||b.disabled)return;
 const id=b.dataset.code||b.closest('[data-id]')?.dataset.id;
 switch(b.dataset.a){
  case 'upload':case 'camera':$(b.dataset.a).click();break;
  case 'reset':load();break;
  case 'tone':manual(b.dataset.value,'palette');break;
  case 'list':list();break;
  case 'family':family=b.dataset.value;n=6;document.querySelectorAll('.families button').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));results();break;
  case 'more':{
   const next=n;n+=6;results();
   const el=document.querySelectorAll('.card .view')[next];
   if(el&&e.detail===0)el.focus({preventScroll:true});break
  }
  case 'detail':case 'compare':compare(id);break;
  case 'toggle':add(id);break;
  case 'share':sharing();break;
  case 'copy':copy();break;
  case 'native':navigator.share({title:t.shared,url:shareUrl()}).then(()=>emit('share_native')).catch(er=>{if(er.name!=='AbortError')copy()});break;
  case 'save':save(false);break;
  case 'samples':samples();break;
  case 'continue':save(true);break;
  case 'png':png(b);break;
  case 'project':project();break;
  case 'start':startOwn();break
 }
});
modal.addEventListener('change',()=>{if(dialogType==='order'&&!local)modal.querySelector('[data-a="continue"]').disabled=!modal.querySelector('input:checked')});
$('close').onclick=close;modal.addEventListener('click',e=>{if(e.target===modal)close()});
modal.addEventListener('cancel',()=>{seq++;dialogType=''});
$('lang').onchange=e=>{
 setLanguage(e.target.value);const u=new URL(location.href);u.searchParams.set('lang',lang);
 try{history.replaceState(null,'',u.href)}catch{}
 alertUser();render()
};
for(const id of ['upload','camera'])$(id).onchange=e=>{
 const file=e.target.files[0];e.target.value='';if(file)load(file)
};
for(const type of ['dragover','drop'])document.addEventListener(type,e=>{
 if(!e.dataTransfer?.types.includes('Files'))return;e.preventDefault();
 if(type==='drop'&&!shared&&!modal.open&&e.dataTransfer.files[0])load(e.dataTransfer.files[0])
});
document.addEventListener('paste',e=>{
 if(!shared&&!modal.open&&e.clipboardData?.files?.[0]){e.preventDefault();load(e.clipboardData.files[0])}
});
document.addEventListener('error',e=>{
 const el=e.target;if(el.tagName!=='IMG'||!el.dataset.swatch)return;
 const v=M.index.get(el.dataset.swatch);
 const missing=document.createElement('small');missing.className='missing';missing.style.background=v.tone;missing.textContent=t.missing;el.replaceWith(missing)
},true);
window.addEventListener('resize',fit);window.addEventListener('hashchange',route);
function init(){
 let l;try{l=localStorage.getItem('rushil-lang')}catch{}
 setLanguage([params.get('lang'),l,navigator.language.slice(0,2),'en'].find(k=>langs.includes(k)));
 route()
}
if(local){const js=document.createElement('script');js.src='offline.js';js.onload=init;js.onerror=init;document.head.append(js)}else init()
})();
