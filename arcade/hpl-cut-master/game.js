'use strict';
const $=id=>document.getElementById(id);
const paths={
 share:'M12 15V2m-5 5 5-5 5 5M6 10H4a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1h-2',
 download:'M4 16v5h16v-5M12 3v13m-5-5 5 5 5-5',
 copy:'M8 8h13v13H8ZM4 16H3V3h13v1',
 link:'M10 13a5 5 0 0 0 7.3.2l3-3a5 5 0 1 0-7.1-7.1l-1.6 1.6M14 11a5 5 0 0 0-7.3-.2l-3 3a5 5 0 0 0 7.1 7.1l1.6-1.6',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM9.1 9a3 3 0 1 1 4.7 2.5c-1.6 1-1.8 1.4-1.8 2.5M12 17.4v.1',
 down:'m6 9 6 6 6-6',x:'M6 6l12 12M6 18 18 6',
 off:'M4 9H2v6h4l5 4V5L6 9H4m12 1 5 5m-5 0 5-5',
 on:'M4 9H2v6h4l5 4V5L6 9H4m11 0a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12',
 rotate:'M4 10V4m0 0h6M4 4l4 4m-4 5a8 8 0 1 0 8-9M9 10h6v6H9Z',
 undo:'M9 5 3 11l6 6M3 11h11a6 6 0 0 1 6 6v2',
 redo:'m15 5 6 6-6 6m6-6H10a6 6 0 0 0-6 6v2',
 reset:'M3 11a9 9 0 1 1 2.4 7M3 4v7h7',
 trash:'M3 6h18M9 6V3h6v3m-10 0 1 15h12l1-15M10 10v7m4-7v7',
 clock:'M12 8v5l3 2M9 2h6m-3 0v3m6 2 2-2m.5 8.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0Z',
 crop:'M3 4h18v16H3Zm0 10h8V4m0 10v6',
 chart:'M4 19V9m8 10V4m8 15v-7',
 grain:'M3 7h18m-18 5h18M3 17h18M6 9l-3 3 3 3m12-6 3 3-3 3',
 cut:'M3 4v16h5V4Zm13 0v16h5V4ZM12 3v3m0 4v4m0 4v3',
 bulb:'M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9Zm1 4h4',
 trophy:'M6 3h12v5c0 5-2 8-6 8S6 13 6 8Zm0 2H2c0 6 2 7 5 7m11-7h4c0 6-2 7-5 7m-5 4v5m-5 0h10',
 check:'m4 12 5 5L20 6',
 lock:'M5 10h14v11H5Zm3 0V7a4 4 0 1 1 8 0v3m-4 5v2',
 plus:'M12 5v14M5 12h14',
 target:'M21 12a9 9 0 1 1-9-9m5 9a5 5 0 1 1-5-5m0 5 9-9m-4 0v4h4',
 place:'M4 5h16v14H4zm5 7h6m-3-3v6'
};
const icon=k=>'<svg aria-hidden="true" class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>';
document.querySelectorAll('i[data-icon]').forEach(x=>x.outerHTML=icon(x.dataset.icon));
const colors=['#73cbaaaf','#f3dea5c9','#a4d5e0bb','#f6a17fc4'];
const sheet=$('sheet'),ghost=$('ghost'),dialog=$('dialog');
let started=false,finished=false;
let job=jobs[0],level=0,placed=[],past=[],future=[],selected=-1,kind=0,turn=false,preview=null,assist=null,drag=null,mode='play',start=0,spent=0,elapsed=0;
let mute=true,ctx=null,noticeTimer,jobBest=null,goalArea=0;
const key=()=> 'hplCut-v2-'+level;
function readBest(){try{const rec=JSON.parse(localStorage.getItem(key()));return rec&&Number.isFinite(rec.area)&&Number.isFinite(rec.time)?rec:null}catch{return null}}
const dec=(x,n=2)=>new Intl.NumberFormat(LANG,{minimumFractionDigits:n,maximumFractionDigits:n}).format(x);
const sqm=a=>dec(a/1e6)+' '+T.m2, pct=a=>dec(100*a/(W*H),1)+T.pct;
const stamp=secs=>String(Math.floor(secs/60)).padStart(2,'0')+':'+String(secs%60).padStart(2,'0');
const now=()=>start?spent+performance.now()-start:spent;
function clock(){elapsed=Math.floor(now()/1000);$('time').textContent=stamp(elapsed)}
setInterval(clock,300);
function pause(){spent=now();start=0;clock()}
function run(){if(!start&&!document.hidden&&!dialog.open&&mode==='play'&&(past.length||placed.length||spent))start=performance.now()}
document.addEventListener('visibilitychange',()=>document.hidden?pause():run());
function sound(hz=560,duration=.11){
  if(mute)return;
  try{
    if(!ctx)ctx=new(window.AudioContext||window.webkitAudioContext)();
    if(ctx.state==='suspended')ctx.resume();
    const osc=ctx.createOscillator(),gain=ctx.createGain(),t=ctx.currentTime;
    osc.frequency.value=hz;osc.type='sine';gain.gain.setValueAtTime(.085,t);gain.gain.exponentialRampToValueAtTime(.001,t+duration);osc.connect(gain);gain.connect(ctx.destination);osc.start();osc.stop(t+duration)
  }catch{}
}
function soundUI(){
  const s=$('sound');s.innerHTML=icon(mute?'off':'on');s.setAttribute('aria-pressed',String(!mute));s.title=mute?T.soundOn:T.soundOff;s.setAttribute('aria-label',s.title)
}
$('sound').onclick=()=>{mute=!mute;soundUI();sound()};
function note(msg,ms=2300){
 clearTimeout(noticeTimer);$('notice').textContent=msg;$('notice').classList.toggle('shown',!!msg);
 if(msg)noticeTimer=setTimeout(()=>note(''),ms)
}
function thumb(i){
  const [,w,h]=job.types[i],d=Math.min(28,Math.max(8,33*h/w)),top=30-d*.5;
  const path='M3 '+top+'l43 -13 31 '+d+' -43 13Z';
  return '<span class="thumb"><svg aria-hidden="true" viewBox="0 0 80 62"><defs><clipPath id="top'+i+'"><path d="'+path+'"/></clipPath></defs>'+
    '<g transform="translate(0,-2)"><path fill="#60422c" d="M3 '+top+'l31 '+d+'v6L3 '+(top+6)+'Z"/><path fill="#342a20" d="M34 '+(top+d)+'l43 -13v6L34 '+(top+d+6)+'Z"/><path d="'+path+'" fill="#d2a778"/><image clip-path="url(#top'+i+')" x="0" y="12" width="80" height="48" href="assets/'+job.wood+'.webp" preserveAspectRatio="xMidYMid slice"/><path d="'+path+'" fill="#ffefdc22" stroke="#99693677" stroke-width=".8"/><path d="M3 '+top+'l31 '+d+' 43-13" stroke="#ffe0a6" fill="none" stroke-width="1"/></g></svg></span>'
}
function buildTray(){
  $('types').replaceChildren();
  job.types.forEach(([name,w,h,n,fixed],i)=>{
    const el=document.createElement('button');el.className='type';
    el.innerHTML=thumb(i)+'<span class="name">'+partName(name)+'<span class="dims">'+w+' × '+h+' '+icon(fixed?'lock':'rotate')+'</span></span><span class="qty"></span>';
    el.title=partName(name)+' · '+w+' × '+h+' '+T.mm+' · '+(fixed?T.byGrain:T.canRotate);
    el.onclick=()=>{if(performance.now()-lastDrag<300)return;choose(i)};
    el.onpointerdown=e=>beginDrag(e,-1,i);$('types').append(el)
  })
}
function updateTray(){
  const counts=remaining(job,placed);
  Array.from($('types').children).forEach((el,i)=>{
    const n=counts[i];el.classList.toggle('all',!n);el.disabled=!n;
    el.setAttribute('aria-pressed',String(kind===i&&selected<0));
    el.setAttribute('aria-label',el.title+' · '+T.left+' '+n);
    el.querySelector('.qty').innerHTML=n||icon('check')
  })
}
function setPoint(el,p){
  Object.assign(el.style,{left:p.x/W*100+'%',top:p.y/H*100+'%',width:p.w/W*100+'%',height:p.h/H*100+'%'})
}
function label(el,p,shadow=false){
  const scale=sheet.clientWidth/W,a=p.w*scale,b=p.h*scale,narrow=b>a,wide=Math.max(a,b),short=Math.min(a,b);
  el.classList.toggle('narrow',narrow);el.classList.toggle('tiny',short<44||wide<95);el.classList.toggle('mini',wide<92);
  const title=partName(job.types[p.t][0]);
  // Room the full word needs: about 8.6 px a letter, the measure the original table used.
  const text=wide>=Math.ceil(title.length*8.6)?title:wide>=39?title.slice(0,title.length>9?4:3)+'.':title[0];
  el.innerHTML=short<11?'':'<span>'+(shadow&&short>72&&wide>=100?icon('plus'):'')+text+'<small>'+p.w+' × '+p.h+'</small></span>'
}
function drawPieces(){
  const fr=document.createDocumentFragment();
  placed.forEach((p,i)=>{
    const el=document.createElement('button');el.className='piece'+(selected===i?' sel':'');el.dataset.index=i;el.style.setProperty('--tint',colors[p.t]);
    setPoint(el,p);label(el,p);
    el.title=partName(job.types[p.t][0])+' · '+p.w+' × '+p.h+' '+T.mm;
    el.setAttribute('aria-label',el.title);el.setAttribute('aria-pressed',selected===i?'true':'false');
    el.addEventListener('click',e=>{if(e.detail===0)select(i)});
    fr.appendChild(el)
  });
  $('pieces').replaceChildren(fr)
}
function showGhost(p,bad=false){
  ghost.hidden=!p;if(!p)return;
  setPoint(ghost,p);label(ghost,p,true);ghost.classList.toggle('help',!!assist);ghost.classList.toggle('invalid',bad)
}
const current=()=>selected>=0?placed[selected]:part(job,kind,turn);
function paint(){
  const off=largest(placed),used=placed.reduce((n,p)=>n+area(p),0),done=mode==='done',all=job.layout.length;
  $('percent').textContent=pct(used);$('rest').textContent=sqm(area(off));$('rest').title=off.w+' × '+off.h+' '+T.mm;
  $('best').textContent=jobBest?T.record+': '+sqm(jobBest.area)+' · '+stamp(jobBest.time):T.noRecord;
  $('count').textContent=placed.length+' / '+all;$('fill').style.width=(placed.length/all*100)+'%';
  $('tray').hidden=done;$('finish').hidden=!done;
  $('undo').disabled=!past.length;$('redo').disabled=!future.length;
  $('reset').disabled=!placed.length&&!past.length&&!future.length;
  $('remove').disabled=selected<0||done;
  $('tip').disabled=done||placed.length===all;
  const p=current(),locked=job.types[p.t][4];
  $('rotate').dataset.locked=locked?'yes':'no';$('rotate').disabled=done;
  $('rotate').innerHTML=icon(locked?'lock':'rotate')+'<span>'+T.rotate+'</span>';
  $('rotate').title=locked?T.rotLocked:T.rot90;
  $('waste').hidden=!done;
  if(done){
    setPoint($('waste'),off);
    const wide=off.w>off.h;
    $('waste').className=wide?'':'narrow';
    $('waste').innerHTML=off.w*off.h>0&&Math.min(off.w,off.h)*sheet.clientWidth/W>14?'<span>'+sqm(area(off))+'</span>':''
  }
  updateTray();drawPieces();
  preview=done||selected>=0?null:(assist||findSpot(p,placed));showGhost(preview);
  $('place').disabled=done;
  let btn=T.place,symbol='place',guide=T.guideStart;
  if(selected>=0){
    btn=T.ready;symbol='check';
    guide=partName(job.types[p.t][0])+' · '+p.w+' × '+p.h+' '+T.mm+'. '+T.guideSel;
  }else if(assist){
    guide=T.guideHint;btn=T.applyHint;symbol='bulb'
  }else if(!preview){
    if(!locked&&findSpot(part(job,kind,!turn),placed)){
      btn=T.rot90;symbol='rotate';guide=T.guideTurn
    }else{
      btn=T.findOther;symbol='bulb';guide=T.guideNoFit
    }
  }else if(turn)guide=T.turned+' · '+p.w+' × '+p.h+' '+T.mm+'. '+T.pickSpot;
  else if(placed.length)guide=locked?T.guideLocked:T.guideFree;
  $('place').innerHTML=icon(symbol)+btn;$('guide').textContent=guide;
  if(done)showResult(off,used)
}
function showResult(off,used){
  const a=area(off),won=a>=goalArea;
  $('medal').innerHTML=icon(won?'trophy':'check');
  $('done').textContent=won?T.great:T.doneT;
  $('outcome').textContent=T.allIn+' '+(won?T.goalHit:T.goalMiss);
  $('finish').querySelector('.result-details').innerHTML=[[T.offcut,off.w+' × '+off.h+' '+T.mm],[T.area,sqm(a)],[T.used,pct(used)],[T.time,stamp(elapsed)]].map(([a,b])=>'<div><span>'+a+'</span><b>'+b+'</b></div>').join('');
  displayDuelResult(off);
  $('next').textContent=level===jobs.length-1?T.pickOrder:T.nextOrder;
  // Links back into the catalogue: the decor this order was cut from, then the sample form.
  const decorLinks={'8694':'brentwood-oak-8694','8530':'angola-walnut-dark-8530','8528':'angola-walnut-light-8528'};
  $('rushil-decor').href=site('decors/'+(decorLinks[job.code]?decorLinks[job.code]+'/':''));
  // The same cut list in Rushil Cut Planner: orders 1–3 are its kitchen, desk and wardrobe examples.
  $('rushil-planner').href='/tools/cut-planner/'+LANG+'/?example='+(['kitchen','desk','wardrobe'][level]||'kitchen');
  // The weekly ranked version of this game in Rushil Professional Tools (studio/weekly.js).
  $('rushil-cup').href='/tools/studio/?lang='+LANG+'#cup'
}
function complete(){
  pause();mode='done';selected=-1;assist=null;
  const a=area(largest(placed));
  if(!finished){finished=true;const r={order:level+1,offcut_m2:Math.round(a/1e4)/100,seconds:elapsed,duel:!!rival};if(rival)r.duel_result=['lost','draw','won'][duelVerdict(rival,largest(placed),elapsed)+1];track('game_complete',r)}
  if(!jobBest||a>jobBest.area||a===jobBest.area&&elapsed<jobBest.time){
    jobBest={area:a,time:elapsed};try{localStorage.setItem(key(),JSON.stringify(jobBest))}catch{}
  }
  sound(600);setTimeout(()=>sound(750),120);setTimeout(()=>sound(900,.28),250)
}
function loadJob(i){
  started=false;finished=false;level=i;job=jobs[i];placed=[];past=[];future=[];kind=0;selected=-1;turn=false;mode='play';assist=null;drag=null;start=0;spent=0;clock();jobBest=readBest();note('');
  document.documentElement.style.setProperty('--sheet','url(assets/'+job.wood+'.webp)');
  $('number').textContent=tr('order',{n:'0'+(i+1)});$('title').textContent=jobName(job.name);
  $('decor').textContent=job.decor;$('code').textContent=job.code;
  const a=area(largest(job.layout.map(([t,x,y,r])=>part(job,t,r,x,y))));
  goalArea=Math.floor(a/10000)*10000;
  $('goal').innerHTML=tr('goal',{x:sqm(goalArea)});
  refreshDuel();buildTray();paint()
}
function choose(i){
  if(!remaining(job,placed)[i])return;
  note('');kind=i;selected=-1;turn=false;assist=null;paint()
}
function select(i){
  if(mode==='done')return;
  if(selected===i){deselect();return}
  note('');selected=i;assist=null;paint()
}
function deselect(){
  if(placed.length===job.layout.length){complete();paint();return}
  selected=-1;assist=null;kind=nextType(kind);turn=false;paint()
}
function nextType(first){
  const left=remaining(job,placed);
  if(left[first])return first;
  return Math.max(0,left.findIndex(n=>n>0))
}
function commit(p,index=-1){
  const others=placed.filter((_,i)=>i!==index);
  if(p&&(!valid(p,others)||!remaining(job,others)[p.t])){note(T.noFitHere);return}
  if(!p&&index<0)return;
  past.push(placed);future=[];note('');assist=null;
  placed=p?(index<0?[...placed,p]:placed.map((q,i)=>index===i?p:q)):others;
  kind=nextType(p?p.t:placed.length?past[past.length-1][index].t:0);turn=!!(p&&kind===p.t&&p.rot);
  selected=-1;mode='play';run();sound(p?510+placed.length*15:340);
  if(p&&!started){started=true;track('game_start',{order:level+1,duel:!!rival})}
  if(placed.length===job.layout.length)complete();
  paint();
  if(p&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    const el=$('pieces').children[index<0?placed.length-1:index];
    if(el?.animate)el.animate([{transform:'scale(.96)',filter:'brightness(1.13)'},{transform:'scale(1)',filter:'brightness(1)'}],{duration:180,easing:'ease-out'})
  }
}
function restore(from,to){
  if(!from.length)return;
  note('');to.push(placed);placed=from.pop();kind=nextType(0);turn=false;assist=null;selected=-1;mode='play';run();
  if(placed.length===job.layout.length)complete();else sound(375);
  paint()
}
function rotate(){
  if(mode==='done')return;
  note('');const old=current();
  if(job.types[old.t][4]){note(T.grainNote);sound(185);return}
  const p=part(job,old.t,!old.rot);
  assist=null;
  if(selected>=0){
    const prefs={x:old.x+(old.w-p.w)*.5,y:old.y+(old.h-p.h)*.5};
    const m=findSpot(p,placed.filter((_,i)=>i!==selected),prefs);
    if(!m){note(T.noRoom);return}
    const id=selected;commit(m,id);
    if(mode!=='done'){selected=id;paint()}
  }else{turn=!turn;sound(430);paint()}
}
function advise(){
  if(mode==='done'||placed.length===job.layout.length)return;
  const next=hint(job,placed);
  if(!next){
    let n=1;
    while(n<placed.length&&!hint(job,placed.slice(0,-n)))n++;
    modal(T.stuckT, '<p>'+T.stuck1+'</p><p>'+T.stuck2+' <b>'+n+'</b></p><button class="primary" id="stepback">'+T.stuckBtn+'</button>');
    $('stepback').onclick=()=>{dialog.close();past.push(placed);future=[];placed=placed.slice(0,-n);selected=-1;advise()};
    return
  }
  note('');assist=next;selected=-1;kind=next.t;turn=next.rot;paint();sound(750)
}
$('place').onclick=()=>{
 if(selected>=0)deselect();
 else if(preview)commit(preview);
 else if(!job.types[kind][4]&&findSpot(part(job,kind,!turn),placed))rotate();
 else advise()
};
$('undo').onclick=()=>restore(past,future);
$('redo').onclick=()=>restore(future,past);
$('remove').onclick=()=>commit(null,selected);
$('rotate').onclick=rotate;
$('tip').onclick=advise;
$('improve').onclick=()=>{mode='play';selected=placed.length-1;run();paint();note(T.improveNote)};
$('next').onclick=()=>{if(level===jobs.length-1)orders();else loadJob(level+1)};
$('rushil-planner').addEventListener('click',()=>track('planner_entry',{source:'game',order:level+1}));
$('rushil-cup').addEventListener('click',()=>track('studio_entry',{source:'game'}));
let lastDrag=-1000;
function coords(e){
  const r=sheet.getBoundingClientRect();
  return {x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}
}
function inside(pt){return pt.x>=0&&pt.y>=0&&pt.x<=W&&pt.y<=H}
function beginDrag(e,index,t){
  if(e.button!==0||!e.isPrimary||mode==='done'||drag)return;
  const fromTray=t!=null,origin=coords(e),base=fromTray?part(job,t,kind===t&&turn):index>=0?placed[index]:current();
  const id=fromTray?-1:index>=0?index:selected;
  const off=index>=0?{x:origin.x-base.x,y:origin.y-base.y}:{x:base.w*.5,y:base.h*.5};
  drag={id,index,fromTray,origin,base,off,px:e.clientX,py:e.clientY,moved:false,pointer:e.pointerId};
  if(e.currentTarget.setPointerCapture)e.currentTarget.setPointerCapture(e.pointerId)
}
function dragTarget(e){
  const {base,off,id}=drag,pt=coords(e),others=placed.filter((_,i)=>id!==i);
  if(!inside(pt))return null;
  if(!drag.fromTray&&id<0&&preview&&pt.x>=preview.x&&pt.x<=preview.x+preview.w&&pt.y>=preview.y&&pt.y<=preview.y+preview.h&&!drag.moved)return preview;
  const wanted={x:pt.x-off.x,y:pt.y-off.y};
  const m=findSpot(base,others,wanted,Math.max(52,Math.min(126,10*W/sheet.clientWidth)));
  if(!m)return null;
  if(pt.x<m.x-100||pt.x>m.x+m.w+100||pt.y<m.y-100||pt.y>m.y+m.h+100)return null;
  return m
}
sheet.addEventListener('pointerdown',e=>{
  if(mode==='done'){note(T.doneNote);return}
  const tile=e.target.closest('.piece');beginDrag(e,tile?Number(tile.dataset.index):-1,null)
});
document.addEventListener('pointermove',e=>{
  if(!drag||drag.pointer!==e.pointerId)return;
  if(!drag.moved&&Math.hypot(e.clientX-drag.px,e.clientY-drag.py)<5)return;
  drag.moved=true;
  document.body.classList.add('dragging');
  if(drag.id>=0)$('pieces').children[drag.id]?.classList.add('moving');
  const m=dragTarget(e),pt=coords(e);
  if(m)showGhost(m);
  else if(inside(pt)){
    const p=drag.base;
    showGhost({...p,x:Math.max(0,Math.min(W-p.w,pt.x-drag.off.x)),y:Math.max(0,Math.min(H-p.h,pt.y-drag.off.y))},true)
  }else showGhost(null)
});
function cancelDrag(){
  drag=null;document.body.classList.remove('dragging');
  document.querySelectorAll('.moving').forEach(el=>el.classList.remove('moving'));
  showGhost(preview)
}
document.addEventListener('pointerup',e=>{
  if(!drag||drag.pointer!==e.pointerId)return;
  const d=drag,m=dragTarget(e),pt=coords(e);cancelDrag();
  if(d.fromTray&&!d.moved)return;
  if(d.moved)lastDrag=performance.now();
  if(d.index>=0&&!d.moved){select(d.index);return}
  if(!inside(pt))return;
  if(m){
    if(d.id>=0&&m.x===placed[d.id].x&&m.y===placed[d.id].y){select(d.id);return}
    commit(m,d.id)
  }else{note(T.notFit);sound(185)}
});
document.addEventListener('pointercancel',cancelDrag);
window.addEventListener('blur',cancelDrag);
sheet.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('keydown',e=>{
  if(dialog.open||drag||e.repeat)return;
  const cmd=e.metaKey||e.ctrlKey;
  if(cmd&&e.code==='KeyZ'){e.preventDefault();$(e.shiftKey?'redo':'undo').click()}
  else if(!cmd&&e.code==='KeyR'){e.preventDefault();$('rotate').click()}
  else if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();$('remove').click()}
  else if(e.key==='Escape'&&mode==='play')deselect();
  else if(e.key==='Enter'&&mode==='play'&&!e.target.closest('button'))$('place').click()
});
function modal(title,body){
  pause();$('modalHeading').textContent=title;$('content').innerHTML=body;
  if(!dialog.open)dialog.showModal()
}
dialog.addEventListener('close',run);
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
$('close').onclick=()=>dialog.close();
$('rules').onclick=()=>{
  modal(T.rulesT,'<p>'+T.r1+'</p><p>'+T.r2+'</p><p>'+T.r3+'</p><p>'+T.r4+'</p><small>'+T.rSmall+'</small><button class="primary" id="ok">'+T.ok+'</button>');
  $('ok').onclick=()=>dialog.close()
};
function orders(){
  modal(T.ordersT,jobs.map((j,i)=>'<button data-idx="'+i+'" class="job '+(level===i?'active':'')+'"><span class="grain" style="--sheet:url(assets/'+j.wood+'.webp)"></span><span><strong>'+jobName(j.name)+'</strong><small>'+tr('parts',{n:j.layout.length})+' · '+j.decor+'</small></span></button>').join('')+'<small>'+T.ordersNote+'</small>');
  document.querySelectorAll('.job').forEach(el=>el.onclick=()=>{
    const i=Number(el.dataset.idx);dialog.close();if(i!==level)loadJob(i)
  })
}
$('orders').onclick=orders;
$('reset').onclick=()=>{
  modal(T.resetT,'<p>'+T.resetP+'</p><button class="primary" id="restart">'+T.resetBtn+'</button>');
  $('restart').onclick=()=>{dialog.close();loadJob(level)}
};
soundUI();loadJob(rival?.level??0);setupSharing();
new ResizeObserver(()=>{if(!drag){drawPieces();showGhost(preview)}}).observe(sheet);
