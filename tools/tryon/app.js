(()=>{
'use strict';
const W=TryOnWords,T=TryOn,langs=Object.keys(W),$=id=>document.getElementById(id),params=new URLSearchParams(location.search);
const site=tail=>(location.protocol==='file:'?'https://www.rushil.eu':'')+'/'+lang+'/'+tail;
const decors=RushilDecors.map(([code,name,slug,family,series,tone])=>({code,name,slug,family,series,tone,find:(name+' '+code).toLowerCase()})),byCode=new Map(decors.map(d=>[d.code,d]));
const MAX=1800,PREVIEW=1100,PAGE=36,phone=matchMedia('(max-width:650px)').matches;
// The example photo: on a phone the wide kitchen would leave the corners on top of each other.
const DEMO=phone?{src:'island',width:130,quad:[[593,812],[799,742],[799,925],[593,1042]].map(([x,y])=>[x/800,y/1137])}
 :{src:'kitchen',width:280,quad:[[329,281],[1151,331],[1151,407],[329,390]].map(([x,y])=>[x/1920,y/1080])};
let lang='en',t=W.en,photo,small,demo=true,light=1;
let quad,width,turned=false,shadows=.7,bright=100,original=false,active=-1;
let decor=byCode.get(params.get('decor'))||byCode.get('9322')||decors[0],picture=null,ticket=0;
let family='all',shown=PAGE,frame=0;
const emit=action=>document.dispatchEvent(new CustomEvent('rushil:tryon',{detail:{action,lang}}));
const say=text=>{$('status').textContent=text||''},warn=text=>{$('alert').hidden=!text;$('alert').textContent=text||''};
const fill=(s,o)=>s.replace(/\{(\w)\}/g,(_,k)=>o[k]),label=d=>d.name+' '+d.code;
const make=(tag,props={},...kids)=>{const e=Object.assign(document.createElement(tag),props);e.append(...kids);return e};

// Plain load events, not decode(): decode() waits forever in a background tab.
const image=src=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=src});
const scaled=(src,w,h,max)=>{const k=Math.min(1,max/Math.max(w,h)),c=T.canvas(w*k,h*k),g=c.getContext('2d');g.imageSmoothingQuality='high';g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(src,0,0,c.width,c.height);return c};

function setPhoto(img,isDemo){
 photo=scaled(img,img.naturalWidth,img.naturalHeight,MAX);small=scaled(photo,photo.width,photo.height,PREVIEW);
 light=T.exposure(small);demo=isDemo;$('badge').hidden=!demo;reset()
}
function reset(){
 quad=demo?DEMO.quad.map(p=>p.slice()):[[.25,.3],[.75,.3],[.75,.7],[.25,.7]];
 width=demo?DEMO.width:240;turned=false;shadows=.7;bright=100;original=false;sync();draw()
}
async function open(file){
 warn('');say('');const url=URL.createObjectURL(file);
 try{
  const img=await image(url);
  if(Math.min(img.naturalWidth,img.naturalHeight)<300){warn(t.small);return}
  setPhoto(img,false);emit('photo_ready')
 }catch{warn(t.badfile)}finally{URL.revokeObjectURL(url)}
}
const scene=c=>picture?{q:quad.map(([x,y])=>[x*c.width,y*c.height]),img:picture,key:decor.code,width:width/100,turned,shadows,light:light*bright/100}:null;
function draw(){if(!frame)frame=requestAnimationFrame(paint)}
function paint(){
 frame=0;if(!small)return;
 const v=$('view'),r=original?small:T.render(small,scene(small));
 if(v.width!==r.width||v.height!==r.height){v.width=r.width;v.height=r.height;$('stage').style.setProperty('--ratio',r.width/r.height);$('outline').setAttribute('viewBox',`0 0 ${r.width} ${r.height}`)}
 v.getContext('2d').drawImage(r,0,0);
 $('outline').firstElementChild.setAttribute('points',quad.map(([x,y])=>x*v.width+','+y*v.height).join(' '));
 [...$('pins').children].forEach((p,i)=>{p.style.left=quad[i][0]*100+'%';p.style.top=quad[i][1]*100+'%'});
 $('stage').classList.toggle('clean',original);lens()
}
// The magnifier shows the untouched photo under the corner, away from the finger.
function lens(){
 const l=$('lens');l.hidden=active<0;if(active<0)return;
 const g=l.getContext('2d'),[x,y]=quad[active],k=photo.width/$('stage').clientWidth*44;
 g.fillStyle='#ddd';g.fillRect(0,0,240,240);g.drawImage(photo,x*photo.width-k,y*photo.height-k,2*k,2*k,0,0,240,240);
 g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();
 for(const j of [1,3]){const [a,b]=quad[(active+j)%4];g.moveTo(120,120);g.lineTo(120+(a-x)*photo.width/k*120,120+(b-y)*photo.height/k*120)}
 g.stroke();g.fillStyle='#cf2028';g.beginPath();g.arc(120,120,5,0,7);g.fill();
 l.classList.toggle('left',x>.5)
}
function move(i,x,y){
 const q=quad.slice();q[i]=[T.clamp(x,0,1),T.clamp(y,0,1)];
 if(!T.valid(q.map(([a,b])=>[a*small.width,b*small.height])))return;
 quad=q;if(original){original=false;sync()}draw()
}
function pins(){
 for(let i=0;i<4;i++){
  const p=make('button',{type:'button',className:'pin'});let dx=0,dy=0;
  const at=e=>{const b=$('stage').getBoundingClientRect();return [(e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height]};
  p.onpointerdown=e=>{if(e.button)return;p.setPointerCapture(e.pointerId);const [x,y]=at(e);dx=quad[i][0]-x;dy=quad[i][1]-y;active=i;draw()};
  p.onpointermove=e=>{if(active!==i)return;const [x,y]=at(e);move(i,x+dx,y+dy)};
  p.onpointerup=p.onpointercancel=p.onlostpointercapture=()=>{if(active===i){active=-1;draw()}};
  p.onkeydown=e=>{
   const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!d)return;e.preventDefault();
   const b=$('stage').getBoundingClientRect(),s=e.shiftKey?10:1;move(i,quad[i][0]+d[0]*s/b.width,quad[i][1]+d[1]*s/b.height)
  };
  $('pins').append(p)
 }
}
function sync(){
 $('width').value=width;$('shadows').value=Math.round(shadows*100);$('light').value=bright;
 $('widthOut').textContent=(width/100).toLocaleString(lang,{minimumFractionDigits:2})+' '+t.metre;
 $('shadowsOut').textContent=Math.round(shadows*100)+'%';$('lightOut').textContent=bright+'%';
 $('before').setAttribute('aria-pressed',original)
}
async function choose(d,byUser){
 decor=d;const n=++ticket;warn('');say('');chosen();mark();
 if(byUser){const u=new URL(location.href);u.searchParams.set('decor',d.code);try{history.replaceState(null,'',u.href)}catch{}emit('select_decor')}
 $('stage').classList.add('busy');
 try{const img=await image('/decors/large/'+d.code+'.webp');if(n!==ticket)return;picture=img;if(original){original=false;sync()}draw()}
 catch{if(n===ticket)warn(t.failed)}
 finally{if(n===ticket)$('stage').classList.remove('busy')}
}
const thumb=d=>{const i=make('img',{src:'/decors/'+d.code+'.webp',alt:'',loading:'lazy',width:160,height:120});i.style.background=d.tone;return i};
function chosen(){
 const series=d=>d.series.map(s=>s==='jumbo'?'Jumbo':s.toUpperCase()).join(' · ');
 const page=make('a',{href:site('decors/'+decor.slug+'/'),target:'_blank',rel:'noopener',textContent:t.page+' ↗'});
 $('chosen').replaceChildren(thumb(decor),make('div',{},make('h2',{textContent:decor.name}),make('small',{textContent:[decor.code,series(decor)].filter(Boolean).join(' · ')}),page));
 $('samples').href=site('request-samples/');$('view').setAttribute('aria-label',fill(t.view,{d:label(decor)}))
}
const mark=()=>[...$('grid').children].forEach(b=>b.setAttribute?.('aria-pressed',b.dataset.code===decor.code));
function list(){
 const q=$('search').value.trim().toLowerCase().split(/\s+/),hits=decors.filter(d=>(family==='all'||d.family===family)&&q.every(w=>d.find.includes(w)));
 $('count').textContent=hits.length?fill(t.found,{n:hits.length}):t.none;
 $('grid').replaceChildren(...hits.slice(0,shown).map(d=>{
  const b=make('button',{type:'button',className:'decor'},thumb(d),make('b',{textContent:d.name}),make('small',{textContent:d.code}));
  b.dataset.code=d.code;b.onclick=()=>choose(d,true);return b}));
 $('more').hidden=hits.length<=shown;mark()
}
function families(){
 $('families').replaceChildren(...['all','wood','solid','stone'].map(f=>{const b=make('button',{type:'button',textContent:t[f]});b.setAttribute('aria-pressed',f===family);b.onclick=()=>{family=f;shown=PAGE;families();list();[...$('families').children].find(x=>x.getAttribute('aria-pressed')==='true').focus()};return b}))
}
function save(){
 if(!picture)return;
 const r=T.render(photo,scene(photo)),fs=Math.max(13,Math.round(r.width/62)),bar=Math.round(fs*3.9),c=T.canvas(r.width,r.height+bar),g=c.getContext('2d');
 g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(r,0,0);g.fillStyle='#191c1e';g.textBaseline='middle';
 g.font=`700 ${fs}px Manrope,Arial,sans-serif`;g.fillText('RUSHIL DECOR  ·  '+label(decor),fs,r.height+bar*.33,c.width-2*fs);
 g.fillStyle='#606660';g.font=`${Math.round(fs*.82)}px Inter,Arial,sans-serif`;g.fillText(t.short+'  rushil.eu',fs,r.height+bar*.7,c.width-2*fs);
 c.toBlob(b=>{if(!b)return;const a=make('a',{href:URL.createObjectURL(b),download:'Rushil-'+decor.code+'.jpg'});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);say(t.saved);emit('save_jpg')},'image/jpeg',.92)
}
// The decor goes on the site's saved list; the request form in the new tab reads it.
function samples(){
 try{DecorMatch.merge(localStorage,[decor.code]);say(fill(t.added,{d:label(decor)}))}
 catch(e){say(e.message==='space'?t.full:fill(t.blocked,{d:decor.code}))}
 emit('samples')
}
function setLanguage(l){
 lang=l;t=W[l];document.documentElement.lang=l;document.title=t.title+' · Rushil Decor';
 document.querySelectorAll('[data-t]').forEach(e=>{e.textContent=fill(t[e.dataset.t],{n:decors.length})});
 $('search').placeholder=t.search;$('search').setAttribute('aria-label',t.search);
 $('brand').href=site('');$('tools').textContent=t.tools;$('tools').href='../studio/index.html?lang='+l;
 [...$('pins').children].forEach((p,i)=>p.setAttribute('aria-label',fill(t.corner,{n:i+1})));
 $('lang').value=l;warn('');say('');families();list();chosen();sync()
}
pins();
$('lang').append(...langs.map(l=>make('option',{value:l,textContent:l.toUpperCase()})));
$('lang').onchange=e=>{setLanguage(e.target.value);const u=new URL(location.href);u.searchParams.set('lang',lang);try{history.replaceState(null,'',u.href)}catch{}};
$('pick').onclick=()=>$('upload').click();$('shoot').onclick=()=>$('camera').click();
for(const id of ['upload','camera'])$(id).onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)open(f)};
for(const type of ['dragover','drop'])document.addEventListener(type,e=>{if(!e.dataTransfer?.types.includes('Files'))return;e.preventDefault();if(type==='drop'&&e.dataTransfer.files[0])open(e.dataTransfer.files[0])});
$('width').oninput=e=>{width=+e.target.value;sync();draw()};
$('shadows').oninput=e=>{shadows=e.target.value/100;sync();draw()};
$('light').oninput=e=>{bright=+e.target.value;sync();draw()};
$('before').onclick=()=>{original=!original;sync();draw()};
$('turn').onclick=()=>{turned=!turned;original=false;sync();draw()};
$('reset').onclick=reset;$('save').onclick=save;$('samples').addEventListener('click',samples);
$('search').oninput=()=>{shown=PAGE;list()};
$('more').onclick=()=>{const n=shown;shown+=PAGE*2;list();$('grid').children[n]?.focus()};
let stored;try{stored=localStorage.getItem('rushil-lang')}catch{}
setLanguage([params.get('lang'),stored,(navigator.language||'').slice(0,2),'en'].find(l=>langs.includes(l)));
image('../studio/assets/'+DEMO.src+'.webp').then(i=>{if(!photo)setPhoto(i,true)}).catch(()=>{});
choose(decor,false)
})();
