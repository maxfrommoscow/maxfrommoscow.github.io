(()=>{
'use strict';
const B=Board, words=BoardWords,langs=Object.keys(words),$=s=>document.getElementById(s);
const h=v=>String(v??'').replace(/[<>"'&]/g,z=>({'<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','&':'&amp;'})[z]);
const when=(test,s)=>test?s:'', local=location.protocol==='file:',params=new URLSearchParams(location.search);
const icons={add:'M12 4v16M4 12h16',file:'M5 3h10l4 4v14H5zM9 3v6h6V3M9 21v-7h6v7',open:'M3 19V5h7l3 3h8v11ZM3 12h18',send:'M21 3 3 10l8 3 3 8ZM11 13 21 3',link:'M9 15l6-6m-5-3 1-1a5 5 0 0 1 7 7l-1 1m-3 5-1 1a5 5 0 0 1-7-7l1-1',view:'M2 12Q12 -3 22 12Q12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',heart:'M12 21 4 13C-3 6 7 0 12 7c5-7 15-1 8 6Z',check:'M5 12l5 5L20 6',download:'M4 15v6h16v-6M12 3v13m-5-5 5 5 5-5',edit:'M4 16 17 3l4 4L8 20l-5 1ZM15 5l4 4',comment:'M3 4h18v13H9l-6 4ZM7 9h10M7 13h6',up:'M5 14l7-7 7 7',down:'M5 10l7 7 7-7',remove:'M6 6l12 12M6 18 18 6',arrow:'M3 12h18m-6-6 6 6-6 6',enlarge:'M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5'};
const ic=k=>k?`<svg class="ic" aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[k]}"/></svg>`:'';
const btn=(a,label,icon='',kind='',attr='')=>`<button type="button" class="${kind}" data-a="${a}" ${attr}>${ic(icon)}<span>${h(label)}</span></button>`;
const mini=(a,label,k,arg='',disable=false)=>btn(a,label,k,'mini',`title="${h(label)}" aria-label="${h(label)}" data-code="${arg}" ${disable?'disabled':''}`);
const opt=(v,txt,on=false)=>`<option value="${v}" ${on?'selected':''}>${h(txt)}</option>`;
let lang,t,mode='edit',d,f=B.fresh(),demo=false,dirty=false,preview=false,saved=[],replaceDemo=false,working=[],query='',family='',range='',limit=24,modalType='',op=0;
const dialog=$('dialog'),site=tail=>(local?'https://www.rushil.eu':'')+'/'+lang+'/'+tail;
const blank=()=>({title:'',studio:'',email:'',note:'',logo:'',items:[]});
const img=(code,big=false)=>local?(window.RushilLocal?.[code]||''):'/decors/'+(big?'large/':'')+code+'.webp';
const pic=(code,large=false)=>!usable(code)?'<small class="missing">'+t.missing+' · '+code+'</small>':`<img src="${img(code,large)}" alt="${h(B.index.get(code).name)}" data-src="${code}" ${large?'data-large="1"':''} loading="lazy">`;
const dataFor=code=>d.items.find(i=>i.code===code);
function emit(name){document.dispatchEvent(new CustomEvent('rushil:boards',{detail:{action:name,lang,mode,demo}}))}
function notice(s=''){$('status').hidden=!s;$('status').textContent=s}
function tell(s=''){$('msg').textContent=s}
function refreshSaved(){try{saved=B.saved(localStorage).filter(c=>B.index.has(c))}catch{saved=[]}}
function usable(code){return B.index.has(code)&&(!local||window.RushilLocal?.[code])}
function sample(){
 const a=blank();a.title=t.sampleTitle;a.note=t.sampleNote;
 a.items=['9356','8626','9322','9325'].map((code,i)=>({code,zone:i<2?t.front:t.island,text:''}));return a
}
function importItems(codes){
 const a=blank();a.items=codes.filter(usable).slice(0,12).map(code=>({code,zone:'',text:''}));return a
}
function updateLang(l){
 lang=l;t=words[l];$('lang').innerHTML=langs.map(k=>opt(k,k.toUpperCase(),k===lang)).join('');
 $('lang').title=t.language;document.documentElement.lang=l;document.title=t.title+' · Rushil Decor';$('brand').href=site('');$('close').setAttribute('aria-label',t.close)
}
function show(title,html,kind=''){
 op++;modalType=kind;dialog.className=kind;$('modalHeading').textContent=title;$('dialogContent').innerHTML=html;tell();
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0
}
function close(){op++;dialog.close();modalType=''}
function change(){demo=false;dirty=true;$('sampleBadge')?.remove()}
function confirmChange(){return !dirty||confirm(t.replace)}
function reset(next,isDemo=false){d=next;demo=isDemo;dirty=false;mode='edit';f=B.fresh();preview=false;notice();display()}
function valid(){
 try{const a=B.clean(d);if(!a.title||!a.items.length)throw Error();return a}
 catch{notice(t.invalid);if(!d.title.trim())$('title')?.focus();else if(!B.mail(d.email.trim()))$('email')?.focus();else $('pick')?.focus();return null}
}
function display(){
 const editing=mode==='edit',review=mode==='review',reply=mode==='response';
 $('actions').innerHTML=editing?btn('new',t.new,'add')+btn('open',t.open,'open')+btn('save',t.save,'file')+btn('preview',t.preview,'view','ink'):
   (preview?btn('back',t.back,'edit','ink'):'')+btn('export','PDF / PNG','download')+(review?btn('reply',t.reply,'send','red'):'');
 $('content').innerHTML=editing?`<div class="heading"><div><h1>${t.builder}</h1>${local?'<p>'+t.offline+'</p>':''}</div>
 <div class="row">${btn('export','PDF / PNG','download')}${btn('send',t.send,'send','red')}</div></div>
 <div class="layout"><aside>
 <div class="row spaced"><h2>${t.project}</h2>${demo?'<span class="badge" id="sampleBadge">'+t.demo+'</span>':btn('demo',t.demoLabel,'','link')}</div>
 ${field('title',t.name,d.title,64)}${field('studio',t.studio,d.studio,54)}
 <div class="logoPicker" id="logoLine">${logoLine()}</div>
 ${field('email',t.email,d.email,96,'email')}
 ${field('note',t.intro,d.note,240,'area')}
 <div class="rule"></div><div class="row spaced"><h2>${t.palette}</h2><span id="counter">${d.items.length} / 12</span></div>
 <p class="hint">${t.group}</p>
 <div class="row addline">${btn('catalog',t.add,'add','ink','id="pick"')}${btn('favorites',t.saved+' ('+saved.length+')','heart','','id="favorites"')}</div>
 <div id="itemList"></div></aside>
 <section class="canvas" id="page"></section></div>`:
 `<section class="canvas" id="page"></section>${review?`<div class="answerBar"><div class="pickSummary"><b>${t.chosen}</b> <span aria-live="polite" id="countAnswer"></span><button type="button" class="link" data-a="pair" id="pair" hidden></button></div>${btn('samples',t.samples,'','outline')+btn('reply',t.reply,'send','red')}</div>`:''}`;
 document.body.dataset.mode=mode;
 if(editing)drawList();
 drawPage();$('foot').innerHTML=`<a href="../studio/index.html?lang=${lang}">← Rushil Professional Tools</a><a target="_blank" rel="noopener noreferrer" href="${site('decors/')}">${t.catalog} ↗</a>${!editing&&!preview?'<a target="_blank" rel="noopener noreferrer" href="?lang='+lang+'">'+t.make+' ↗</a>':''}`;
}
function field(key,label,val,max,type='text'){
 return `<label class="field"><span>${label}</span>${type==='area'?`<textarea id="${key}" maxlength="${max}" rows="3">${h(val)}</textarea>`:`<input id="${key}" type="${type}" value="${h(val)}" maxlength="${max}" autocomplete="off">`}</label>`
}
function logoLine(){
 return d.logo?`<img src="${d.logo}" alt="">${btn('logo',t.change,'','link')}${mini('removeLogo',t.remove,'remove')}`:btn('logo',t.logo,'add','dashed')+'<small>PNG / JPG / WebP</small>'
}
function drawList(){
 $('counter').textContent=d.items.length+' / 12';
 $('itemList').innerHTML=d.items.map(({code,zone},i)=>`<div class="line" data-id="${code}"><button class="lineInfo" data-a="edit">${pic(code)}<span><b>${h(B.index.get(code).name)}</b><small>${code} · ${h(zone||t.zone)}</small></span></button>
 ${mini('up',t.up,'up',code,!i)}${mini('down',t.down,'down',code,i===d.items.length-1)}${mini('remove',t.remove,'remove',code)}</div>`).join('')
}
function sheetHeader(){
 return `<div class="sheetHead"><div class="row studio">${d.logo?'<img class="logo" src="'+d.logo+'" alt="">':''}<span>${h(d.studio||'Rushil Decor')}</span></div><span class="serial">${t.palette} &nbsp; / &nbsp; ${String(d.items.length).padStart(2,'0')}</span></div>
 <h1 class="projectTitle">${h(d.title||t.name)}</h1>${d.note?'<p class="lead">'+h(d.note)+'</p>':''}`
}
function drawPage(){
 const editing=mode==='edit',review=mode==='review',reply=mode==='response';
 $('page').innerHTML=`<div id="projectHead">${sheetHeader()}</div>
 ${!editing?'<div class="instructions">'+(reply?'<b>'+t.answer+'</b> '+(f.chosen.length?btn('pair',t.pair,'view','link'):''):t.instructions)+'</div>':''}
 <div class="cards">${d.items.map(card).join('')}</div>
 ${!d.items.length?btn('catalog',t.select,'add','empty'):''}
 ${review?'<div class="feed">'+field('general',t.replyNote,f.note,360,'area')+'</div>':''}
 ${reply&&f.note?'<div class="instructions"><b>'+t.replyNote+'</b><p>'+h(f.note)+'</p></div>':''}
 ${!editing?`<div class="cta"><div>${d.email?'<a href="mailto:'+h(d.email)+'">'+h(d.email)+'</a>':''}</div>${btn('samples',t.samples,'arrow','ink')}</div>`:''}
 <div class="fine"><strong>RUSHIL DECOR</strong><p>${t.disclaimer}</p></div>`;
 if(review)paintVotes()
}
function card(a,i){
 const rec=B.index.get(a.code),editing=mode==='edit',review=mode==='review',id=rec.code;
 const comments=f.comments[id]||'';
 return `<article class="card" data-id="${id}">
 <button class="photo" data-a="detail" aria-label="${t.details} ${id}">${pic(id)}<span class="num">${String(i+1).padStart(2,'0')}</span><span class="magnify">${ic('enlarge')}</span></button>
 <div class="lineHead"><div><span class="code">${id} &nbsp; / &nbsp; ${h(a.zone||t.palette)}</span><h3>${h(rec.name)}</h3></div>
 ${editing?mini('edit',t.edit,'edit',id):''}</div>
 ${a.text?'<p class="description">'+h(a.text)+'</p>':''}
 ${editing?btn('edit',a.zone?t.edit:t.zone,'','link editLabel'):review?`<div class="vote">${btn('like',t.like,'heart','','aria-pressed="false"')+btn('choose',t.choose,'check','','aria-pressed="false"')+mini('comment',t.comment,'comment',id)}</div>
 <textarea data-comment="${id}" aria-label="${t.comment} ${id}" placeholder="${t.comment}" maxlength="160" rows="2" ${comments?'':'hidden'}>${h(comments)}</textarea>`:
 `<div class="flags">${when(f.liked.includes(id),'<b>♥ '+t.like+'</b>')}${when(f.chosen.includes(id),'<b>✓ '+t.chosen+'</b>')}</div>${comments?'<p class="description">'+h(comments)+'</p>':''}`}
 </article>`
}
function paintVotes(){
 for(const el of document.querySelectorAll('.card')){
  const id=el.dataset.id,chosen=f.chosen.includes(id),like=f.liked.includes(id),b=el.querySelector('[data-a="choose"]');
  el.querySelector('[data-a="like"]').setAttribute('aria-pressed',String(like));b.setAttribute('aria-pressed',String(chosen));
  b.querySelector('span').textContent=chosen?t.chosen:t.choose;el.classList.toggle('picked',chosen)
 }
 const pair=$('pair'),arr=d.items.filter(a=>f.chosen.includes(a.code));
 pair.hidden=!arr.length;pair.innerHTML='<span class="strip">'+arr.slice(0,4).map(a=>pic(a.code)).join('')+'</span><span>'+t.pair+'</span>';
 $('countAnswer').textContent=f.chosen.length+' / '+new Set(d.items.map(a=>B.zone(a.zone))).size
}
function together(){
 const a=d.items.filter(x=>f.chosen.includes(x.code));
 const group=(a.length<=3?a.length:a.length<=8?2:3);
 show(t.chosen,`<div class="together cols${group}">${a.map((v,i)=>`<figure>${pic(v.code)}<span class="num">${i+1}</span></figure>`).join('')}</div>
 <ol class="chosenList">${a.map(v=>`<li><strong>${h(v.zone||t.palette)}</strong> · ${v.code} ${h(B.index.get(v.code).name)}</li>`).join('')}</ol>
 <p class="hint">${t.disclaimer}</p><div class="row wrapRow">${btn('samples',t.samples,'','outline')}${mode==='review'?btn('reply',t.reply,'send','red'):''}</div>`,'zoom')
}
function edit(id){
 const a=dataFor(id),zones=[...new Set([...d.items.map(a=>a.zone),t.front,t.island,t.counter,t.wall].filter(Boolean))];
 show(B.index.get(id).name,`<div class="editPic">${pic(id)}<b>${id}</b></div>
 <label class="field"><span>${t.zone}</span><input id="zone" autocomplete="off" maxlength="36" list="zones" value="${h(a.zone)}"></label><datalist id="zones">${zones.map(z=>'<option value="'+h(z)+'"></option>').join('')}</datalist>
 <p class="hint">${t.group}</p>${field('description',t.comment,a.text,100,'area')}<div class="end">${btn('apply',t.done,'check','ink')}</div>`);
 dialog.querySelector('[data-a="apply"]').onclick=()=>{
  a.zone=$('zone').value.trim();a.text=$('description').value.trim();change();drawList();drawPage();close()
 }
}
function catalog(savedOnly){
 refreshSaved();replaceDemo=demo&&savedOnly;working=replaceDemo?[]:d.items.map(a=>a.code);query='';family=savedOnly?'saved':'';range='';limit=24;
 show(t.catalog,`<div class="filters"><input type="search" id="search" aria-label="${t.search}" placeholder="${t.search}">
 <select id="family" aria-label="${t.all}">${['','saved','wood','solid','stone','unclassified'].map(k=>opt(k,k==='saved'?t.saved+' ('+saved.length+')':t[k==='unclassified'?'other':k||'all'],family===k)).join('')}</select>
 <select id="range" aria-label="${t.product}">${['','jumbo','topaz','klads','vault'].map(k=>opt(k,k?k.toUpperCase():t.product)).join('')}</select></div>
 <div class="countRow"><span id="matches"></span><span>${t.limit}</span></div><div id="gallery"></div>
 <div class="choiceBar"><span id="count"></span>${btn('applyList',t.done,'check','ink')}</div>`,'library');
 $('search').oninput=e=>{query=e.target.value.toLowerCase().trim();limit=24;tiles()};
 $('family').onchange=e=>{family=e.target.value;limit=24;tiles()};
 $('range').onchange=e=>{range=e.target.value;limit=24;tiles()};
 tiles()
}
function tiles(){
 const filtered=B.records.filter(a=>usable(a.code)&&(!family||(family==='saved'?saved.includes(a.code):a.family===family))&&(!range||a.products.includes(range))&&(a.name+' '+a.code).toLowerCase().includes(query));
 $('matches').textContent=filtered.length+' / '+(local?Object.keys(window.RushilLocal||{}).length:B.records.length);
 $('gallery').innerHTML=`<div class="tiles">${filtered.slice(0,limit).map(a=>`<button class="tile" data-a="toggle" data-id="${a.code}">
 <div>${pic(a.code)}<i>✓</i></div><b>${h(a.name)}</b><small>${a.code}</small></button>`).join('')}</div>${!filtered.length?'<p>'+t.zero+'</p>':''}${limit<filtered.length?btn('more',t.more,'down','more'):''}`;markTiles()
}
function markTiles(){
 for(const b of dialog.querySelectorAll('.tile')){
  const on=working.includes(b.dataset.id);b.setAttribute('aria-pressed',String(on));b.disabled=!on&&working.length>=B.max
 }
 $('count').textContent=working.length+' / '+B.max
}
function detail(id){
 const a=B.index.get(id);
 show(a.name,`<div class="full">${pic(id,true)}</div><div class="row spaced"><b>${id} · ${h(a.products.join(' · ').toUpperCase())}</b><a href="${site('decors/'+a.slug+'/')}" target="_blank" rel="noopener noreferrer">${t.details} ↗</a></div><p class="hint">${t.disclaimer}</p>`,'zoom')
}

function linkFor(reply,logo){
 const u=new URL(local?'https://www.rushil.eu/tools/boards/':location.href);u.search='';u.searchParams.set('lang',lang);
 u.hash=B.encode(d,reply?f:null,logo);return u.href
}
function hasResponse(){return !!(f.chosen.length||f.liked.length||f.note.trim()||Object.values(f.comments).some(v=>v.trim()))}
function responseText(){
 const a=[t.answer+' — '+d.title];
 for(const item of d.items){
  const k=item.code,yes=f.chosen.includes(k),like=f.liked.includes(k),comment=f.comments[k]?.trim();
  if(!yes&&!like&&!comment)continue;
  a.push([item.zone,k+' '+B.index.get(k).name,yes?'✓ '+t.chosen:'',like?'♥ '+t.like:'',comment].filter(Boolean).join(' · '))
 }
 if(f.note.trim())a.push(f.note.trim());
 return a.join('\n')
}
async function copy(el){
 try{await navigator.clipboard.writeText(el.value);tell(t.copied);return true}
 catch{el.focus();el.select();el.setSelectionRange(0,el.value.length);tell(t.manual)}
}
function share(reply){
 if(!valid())return;
 if(reply&&!hasResponse()){show(t.reply,'<p>'+t.noReply+'</p>'+btn('write',t.replyNote,'comment','ink'));return}
 notice();
 show(reply?t.answerLink:t.link,`<p>${reply?t.replyHint:t.private}</p>${local?'<p class="warn">'+t.offlineLink+'</p>':''}
 ${d.logo?'<label class="tick"><input type="checkbox" id="attach" checked> '+t.withLogo+'</label>':''}
 <textarea readonly rows="3" id="url" aria-label="${t.link}"></textarea><p class="warn" id="linkWarn" hidden>${t.long}</p>
 <div class="row wrapRow">${btn('copyLink',t.copy,'link','ink')}${navigator.share?btn('native',t.share,'send'):''}
 <a class="button" id="mail">${t.mail}</a></div>
 ${reply?`<hr><textarea rows="6" readonly id="summary" aria-label="${t.answer}">${h(responseText())}</textarea>${btn('copyReply',t.copyText,'','link')}`:''}`,'sharing');
 const update=()=>{
  let link;
  try{link=linkFor(reply,$('attach')?.checked??false)}
  catch{
   if($('attach')?.checked){$('attach').checked=false;update();tell(t.long);return}
   $('url').value='';$('url').hidden=true;$('linkWarn').hidden=false;
   $('dialogContent').querySelector('.row').hidden=true;return
  }
  $('url').value=link;$('linkWarn').hidden=link.length<=2000;
  const to=reply?d.email.trim():'',body=reply?responseText():d.title;
  const mailto='mailto:'+to+'?subject='+encodeURIComponent((reply?t.answer+' · ':'')+d.title)+'&body='+encodeURIComponent(body+'\n\n'+link);
  $('mail').href=mailto;$('mail').hidden=mailto.length>7000;
  if($('mail').hidden)$('linkWarn').hidden=false
 };
 if($('attach'))$('attach').onchange=update;
 update();emit(reply?'reply_open':'share_open')
}
function samples(){
 const suggested=f.chosen.length?f.chosen:f.liked.length?f.liked:d.items.map(x=>x.code);
 refreshSaved();
 show(t.samples,`<p>${t.sampleInfo}</p>
 <div class="toOrder">${d.items.map(a=>`<label class="tick"><input type="checkbox" value="${a.code}" ${suggested.includes(a.code)?'checked':''}>${pic(a.code)}<span>${a.code} · ${h(B.index.get(a.code).name)}</span></label>`).join('')}</div>
 <p class="hint">${t.saved} · ${saved.length} / 60</p>
 ${local?'<p class="warn">'+t.offline+'</p>':''}<div class="end">${btn('order',t.continue,'arrow','ink',local?'disabled':'')}</div>`);
 emit('samples_open')
}
function order(){
 if(local)return;
 const codes=[...dialog.querySelectorAll('.toOrder input:checked')].map(a=>a.value);
 if(!codes.length){tell(t.empty);return}
 try{
  B.merge(localStorage,codes);
  const a=document.createElement('a');a.target='_blank';a.rel='noopener noreferrer';a.href=site('request-samples/');a.className='button';a.textContent=t.samples+' ↗';
  $('msg').replaceChildren(a);a.click();emit('samples_continue')
 }catch(e){
  if(e.message==='space'){tell(t.space);return}
  tell(t.storage+' · '+codes.join(', ')+' ');
  const a=document.createElement('a');a.href=site('request-samples/');a.target='_blank';a.rel='noopener noreferrer';a.textContent=t.samples+' ↗';$('msg').append(a)
 }
}
function download(blob,name){
 const u=URL.createObjectURL(blob),a=document.createElement('a');a.download='Rushil-'+name;a.href=u;
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),120000)
}
function picker(accept,read){
 const el=$('picker');el.accept=accept;el.value='';el.onchange=async()=>{
  const file=el.files[0];if(!file)return;
  try{await read(file)}catch{notice(accept.includes('json')?t.bad:t.logoError)}
 };el.click()
}
function save(){
 if(!valid())return;
 download(new Blob([JSON.stringify({version:1,lang,board:B.clean(d)},null,2)],{type:'application/json'}),'Board.json');dirty=false;emit('save')
}
async function loadProject(file){
 if(file.size>70000)throw Error();
 const v=JSON.parse(await file.text());
 if(v.version!==1)throw Error();
 const a=B.clean(v.board);
 if(!confirmChange())return;
 if(a.logo){const im=new Image();im.src=a.logo;await im.decode()}
 if(langs.includes(v.lang))updateLang(v.lang);
 reset(a);if(a.items.some(row=>!usable(row.code)))notice(t.offline);emit('open')
}
async function logoFile(file){
 if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>5242880)throw Error();
 const im=new Image(),url=URL.createObjectURL(file);im.src=url;
 try{
  await im.decode();if(im.naturalWidth*im.naturalHeight>25000000)throw Error();
  const c=document.createElement('canvas');
  for(const size of [320,224,152,112,80]){
   const k=Math.min(size/im.naturalWidth,size/2/im.naturalHeight,1);
   c.width=Math.max(1,Math.round(im.naturalWidth*k));c.height=Math.max(1,Math.round(im.naturalHeight*k));
   const ctx=c.getContext('2d');ctx.drawImage(im,0,0,c.width,c.height);
   let src=c.toDataURL('image/webp',.86);
   if(src.startsWith('data:image/')&&src.length<8500){d.logo=src;change();$('logoLine').innerHTML=logoLine();drawPage();return}
  }
  throw Error()
 }finally{URL.revokeObjectURL(url)}
}
async function exportFile(kind){
 const data=valid();if(!data)return;
 const answer=mode==='response'||(mode==='review'&&hasResponse());
 show(t.ready,`<p>${h(data.title)}</p>
 ${answer?`<label class="tick"><input id="inc" checked type="checkbox"> ${t.replyPDF}</label>`:''}
 ${!local&&mode==='edit'?`<label class="tick"><input id="livePDF" checked type="checkbox"> ${t.includeLink}</label><p class="hint">${t.private}</p>`:''}
 <div class="row wrapRow">${btn('pdf','PDF · A4','download','ink','id="pdf"')}${btn('png',t.png+' · PNG','download','','id="png"')}</div><p class="hint">${t.disclaimer}</p>`);
 for(const id of ['pdf','png'])$(id).onclick=async()=>{
  const ticket=op;const btns=[$('pdf'),$('png')];btns.forEach(b=>b.disabled=true);tell('…');
  try{
   const feedback=$('inc')?.checked?B.feedback(data,f):null;
   const detailBase='https://www.rushil.eu/'+lang+'/decors/';
   const live=$('livePDF')?.checked&&id==='pdf'?linkFor(false,true):'';
   const blob=await BoardRender.make(data,feedback,t,img,id,{live,detailBase});
   if(ticket===op&&dialog.open){download(blob,'Board.'+id);tell('✓ '+id.toUpperCase());emit(id)}
  }catch{if(ticket===op)tell(t.missing)}
  finally{btns.forEach(b=>b.disabled=false)}
 }
}
function enterReview(){
 if(!valid())return;preview=true;mode='review';notice();display();window.scrollTo(0,0);emit('preview')
}
function setMode(){
 const s=location.hash.slice(1);
 notice();
 if(!s){
  // Decor Match import v1
  if(params.get('from')==='match'){
   const raw=params.get('codes')||'';
   const incoming=raw.split(',');
   if(raw.length>48||incoming.length>6||new Set(incoming).size!==incoming.length||!incoming.every(usable)){
    reset(blank());notice(t.bad);return
   }
   reset(importItems(incoming));return
  }
  refreshSaved();const id=params.get('decor'),codes=params.get('from')==='saved'?saved:usable(id)?[id]:[];
  if(codes.length)reset(importItems(codes));
  else if(params.has('decor')||params.has('new')||params.get('from')==='saved')reset(blank());
  else reset(sample(),true);
  if(codes.length>B.max)notice(t.first);
  return
 }
 try{
  const a=B.decode(s);d=a.d;f=a.response||B.fresh();mode=a.response?'response':'review';preview=false;demo=false;dirty=false;
  notice();display();emit(mode==='response'?'response_view':'client_view')
 }catch{
  mode='error';$('content').innerHTML='<section class="canvas"><h2>'+t.bad+'</h2><a class="button" href="?lang='+lang+'">'+t.make+'</a></section>';
  $('actions').innerHTML='';$('foot').innerHTML=''
 }
}
function process(action,id,b){
 switch(action){
 case 'new':if(confirmChange())reset(blank());break;
 case 'demo':if(confirmChange())reset(sample(),true);break;
 case 'save':save();break;
 case 'open':picker('.json,application/json',loadProject);break;
 case 'logo':picker('image/png,image/webp,image/jpeg',logoFile);break;
 case 'removeLogo':d.logo='';change();$('logoLine').innerHTML=logoLine();drawPage();break;
 case 'catalog':case 'favorites':catalog(action==='favorites');break;
 case 'toggle':
  if(working.includes(id))working=working.filter(k=>k!==id);
  else if(working.length<B.max)working.push(id);
  markTiles();break;
 case 'more':limit+=24;tiles();break;
 case 'applyList':
  if(replaceDemo){if(!working.length){close();break}reset(importItems(working));change();close();emit('selection');break}
  d.items=working.map(code=>dataFor(code)||{code,zone:'',text:''});change();f=B.fresh();drawList();drawPage();close();emit('selection');break;
 case 'up':case 'down':case 'remove':{
  const i=d.items.findIndex(a=>a.code===id),j=i+(action==='up'?-1:1);
  if(i<0)break;if(action==='remove')d.items.splice(i,1);
  else if(d.items[j])[d.items[i],d.items[j]]=[d.items[j],d.items[i]];
  change();f=B.fresh();drawList();drawPage();break
 }
 case 'edit':edit(id);break;
 case 'detail':detail(id);break;
 case 'preview':enterReview();break;
 case 'back':preview=false;mode='edit';f=B.fresh();display();window.scrollTo(0,0);break;
 case 'like':f.liked=f.liked.includes(id)?f.liked.filter(k=>k!==id):[...f.liked,id];paintVotes();break;
 case 'choose':B.choose(d,f,id);paintVotes();break;
 case 'comment':{
   const el=b.closest('article').querySelector('textarea');el.hidden=!el.hidden;if(!el.hidden)el.focus();break
 }
 case 'pair':together();break;
 case 'samples':samples();break;
 case 'order':order();break;
 case 'send':case 'reply':share(action==='reply');break;
 case 'write':close();$('general').focus();$('general').scrollIntoView({block:'center'});break;
 case 'copyLink':copy($('url')).then(ok=>{if(ok)emit(mode==='review'?'reply_copy':'share_copy')});break;
 case 'copyReply':copy($('summary')).then(ok=>{if(ok)emit('reply_text')});break;
 case 'native':navigator.share({title:d.title,url:$('url').value}).then(()=>emit('share_native')).catch(e=>{if(e.name!=='AbortError')tell(t.manual)});break;
 case 'export':exportFile();break;
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-a]');
 if(b&&!b.disabled)process(b.dataset.a,b.dataset.code||b.closest('[data-id]')?.dataset.id,b)
});
document.addEventListener('input',e=>{
 const a=e.target;
 if(['title','studio','email','note'].includes(a.id)&&mode==='edit'){
  d[a.id]=a.value;notice();change();$('projectHead').innerHTML=sheetHeader()
 }else if(a.dataset.comment)f.comments[a.dataset.comment]=a.value;
 else if(a.id==='general')f.note=a.value
});
document.addEventListener('error',e=>{
 const a=e.target;
 if(a.tagName!=='IMG'||!a.dataset.src)return;
 if(a.dataset.large&&!local){delete a.dataset.large;a.src=img(a.dataset.src);return}
 const p=document.createElement('small');p.className='missing';p.textContent=t.missing+' · '+a.dataset.src;a.replaceWith(p)
},true);
$('close').onclick=close;
dialog.addEventListener('click',e=>{if(e.target===dialog)close()});
$('lang').onchange=e=>{
 updateLang(e.target.value);
 if(demo&&mode==='edit')d=sample();
 const u=new URL(location.href);u.searchParams.set('lang',lang);
 try{history.replaceState(null,'',u.href)}catch{}
 if(mode==='error')setMode();else display()
};
window.addEventListener('storage',e=>{if(e.key===B.savedKey){refreshSaved();if($('favorites'))$('favorites').querySelector('span').textContent=t.saved+' ('+saved.length+')'}});
window.addEventListener('hashchange',()=>{if(confirmChange()){close();setMode()}});
function start(){
 let pref;try{pref=localStorage.getItem('rushil-lang')}catch{}
 updateLang([params.get('lang'),pref,navigator.language.slice(0,2),'en'].find(l=>langs.includes(l)));refreshSaved();setMode()
}
if(local){const a=document.createElement('script');a.src='../match/offline.js';a.onload=()=>{window.RushilLocal=window.MatchPreview;start()};a.onerror=start;document.head.appendChild(a)}
else start()
})();
