/* Dynamic vector illustrations, 1280 × 720 logical pixels. No remote assets. */
(function(G){
const PI=Math.PI,sin=Math.sin,cos=Math.cos,abs=Math.abs
const clamp=x=>Math.min(1,Math.max(0,x)), smooth=x=>(x=clamp(x),x*x*(3-2*x)),mix=(x,y,n)=>x+(y-x)*n
const W='#fcf9f1',ink='#153731',night='#103831',jade='#307665',sage='#8dbda6',mint='#b4ddbb',red='#ed603c',orange='#f4a54d',blue='#429cb9',sand='#e9d8bd',black='#302e2e',tan='#c38f5b',brass='#a86c3b',cream='#f2ebde'
let c,L,t,u,S,txt,dim,accent,dark,scene,shadow,seed=12,inspecting=false;const cache={}
const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),tr=(a,b)=>L?b:a,e=(a,b)=>smooth((t-a)/(b-a)),wave=(rate=1,shift=0)=>.5-.5*cos(rate*t+shift)
function box(x,y,w,h,f,r=0,s,l=1){c.beginPath();if(r)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);paint(f,s,l)}
function paint(f,s,l=1){if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=l;c.stroke()}}
function path(a,f,s,l=1,close=true){c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);if(close)c.closePath();paint(f,s,l)}
const line=(a,s,l=2)=>path(a,null,s,l,false)
function dot(x,y,r,f,s,l=1,ry=r){c.beginPath();c.ellipse(x,y,r,ry,0,0,PI*2);paint(f,s,l)}
function local(x,y,fn,scale=1,ang=0,alpha=1){c.save();c.translate(x,y);c.rotate(ang);c.scale(scale,scale);c.globalAlpha*=clamp(alpha);fn();c.restore()}
function label(s,x,y,size=22,col=txt,align='center',weight=700,width=630){c.fillStyle=col;c.textAlign=align;c.textBaseline='middle';c.font=weight+' '+size+'px Manrope,Arial,sans-serif';let m=c.measureText(s).width;if(m>width)c.font=weight+' '+Math.floor(size*width/m)+'px Manrope,Arial,sans-serif';c.fillText(s,x,y)}
function multiline(str,x,y,w,sz,lh,h,col,weight){
 let rows=[],a=''
 for(let z of str.split(' ')){let b=a?a+' '+z:z;c.font=weight+' '+sz+'px Manrope,Arial,sans-serif';if(c.measureText(b).width>w&&a){rows.push(a);a=z}else a=b}rows.push(a)
 if(rows.length*lh>h&&sz>20)return multiline(str,x,y,w,sz-1,lh-1,h,col,weight)
 rows.forEach((s,i)=>label(s,x,y+(i+.5)*lh,sz,col,'left',weight,w))
 if(inspecting)G.academyMetrics.push([sz,rows.length,str]);return rows.length*lh
}
function arr(x,y,X,Y,col=accent,w=3,ends=false){
 let a=Math.atan2(Y-y,X-x);line([x,y,X,Y],col,w)
 function tip(x,y,d){local(x,y,()=>path([-11,-6,2,0,-11,6],col),1,d)}
 tip(X,Y,a);if(ends)tip(x,y,a+PI)
}
function grad(y,h,a,b){let g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,a);g.addColorStop(1,b);return g}
function finish(k){
 if(!['chips','oak','oak2','mdf','stone','paper','ply','coal','glass'].includes(k))return k
 if(!cache[k]){
 const a=G.makeAcademyCanvas?G.makeAcademyCanvas(640,320):document.createElement('canvas');a.width=640;a.height=320;let orig=c,z=seed;c=a.getContext('2d');seed=42
 box(0,0,640,320,({oak:'#d6a36f',oak2:'#ab784c',chips:'#cc9e69',mdf:'#c79260',stone:'#f7f5eb',paper:'#925534',ply:'#edba81',coal:'#343637',glass:'#8cbcb8'})[k])
 if(k.startsWith('oak'))for(let j=0;j<110;j++){let y=rnd()*320,q=rnd()*6,m=rnd()*3;let pt=[];for(let x=0;x<=640;x+=5)pt.push(x,y+3*sin(x*.016+q)+m*sin(x*.034+y*.02)+sin(x*.07));line(pt,rnd()>.5?'#63311535':'#ffeba44d',rnd()*1.7+.3)}
 else if(k==='chips')for(let j=0;j<6400;j++){let x=rnd()*640,y=rnd()*320,w=1+21*rnd(),h=1+5*rnd();local(x,y,()=>path([-w*.45,0,w*.04,-h/2,w*.55,0,w*.34,h/2,-w*.45,h*.25],['#946134','#b78249','#f6d79d','#dfac70','#895734','#ffe1b3'][j%6]),1,(rnd()-.5)*1.25)}
 else if(k==='ply')for(let j=0;j<41;j++){box(0,j*8,640,2,'#774529');box(0,j*8+2,640,6,j%2?'#bb7f50':'#eed0a0')}
 else for(let j=0;j<(k==='stone'?2600:15500);j++)dot(rnd()*640,rnd()*320,rnd()*(k==='stone'?1.5:1.15),j%2?'#49352930':'#fffde668')
 c=orig;seed=z;cache[k]=a
 }
 return c.createPattern(cache[k],'repeat')
}
function panel(x,y,w,d,h,top,front='mdf',side='#835939',stroke='#102f2d35'){
 // x,y = near left, top; the back runs up and to the right
 let dx=d*.99,dy=-d*.56,b=w*.215
 path([x+w,y+b,x+w+dx,y+b+dy,x+w+dx,y+b+dy+h,x+w,y+b+h],finish(side),stroke,1)
 path([x,y,x+w,y+b,x+w,y+b+h,x,y+h],finish(front),stroke,1)
 path([x,y,x+dx,y+dy,x+w+dx,y+b+dy,x+w,y+b],finish(top),stroke,1.15)
 line([x,y,x+w,y+b,x+w+dx,y+b+dy],'#ffffff52',1.4)
}
function halo(y=390,w=229,x=320){for(let i=0;i<5;i++)dot(x,y,w-12*i,shadow,null,1,25-i*2.7)}
function ring(x,y,r=20,n=0,col=accent){dot(x,y,r,'#ffffff2c',col,3);dot(x,y,5,col);local(x,y,()=>dot(0,0,r*(1+n),null,col,2),1,0,1-n)}
function check(x,y,r=19,col=jade){dot(x,y,r,col);line([x-r*.49,y,x-r*.12,y+r*.37,x+r*.51,y-r*.36],W,3.8)}
function drop(x,y,r){local(x,y,()=>{c.beginPath();c.moveTo(0,-1.7);c.bezierCurveTo(.12,-1,1,-.38,1,.28);c.bezierCurveTo(1,1.62,-1,1.62,-1,.28);c.bezierCurveTo(-1,-.38,-.1,-1,0,-1.7);c.fillStyle=blue;c.fill();dot(-.34,.4,.18,'#d7f6fc')},r)}
function steam(x,y){for(let i=0;i<3;i++){let p=[];for(let j=0;j<15;j++)p.push(x+i*15+4*sin(t*2.3+j*.44+i),y-j*4.2);line(p,dark?'#bcdfdbbd':'#6aa8af',3.3)}}
function stamp(a,b){label(tr(a,b),320,486,22,dim,'center',700,610)}
function kitchen(risk){
 const step=risk?e(7,10):0;halo(411,267)
 local(10,12,()=>{
 // window and background
 box(0,6,602,384,'#e3dbca',5);box(0,6,602,172,'#d1d8c9',5)
 box(185,19,216,139,'#faf6e9',1);box(195,28,196,119,grad(28,119,'#8dc1c0','#f1edcf'))
 for(let i=0;i<8;i++){let x=211+24*i,y=127+12*sin(i*3+.4);dot(x,y,14, i%2?'#739d7c':'#84ab83',null,1,19)}
 box(289,25,9,129,W);box(177,149,232,10,W)
 for(let i=0;i<2;i++){let x=i?423:0;box(x,6,179,128,'#beaa8a');box(x,7,179,109,finish('oak'));box(x+1,116,178,7,'#715038');box(x+88,8,2,108,'#8b6037');box(x,123,179,24,grad(123,24,'#71624245','#71624200'))}
 box(12,284,578,109,ink);box(1,210,599,171,'#14352e')
 let left=0;for(let [n,w] of [115,130,130,125,100].entries()){
 let y=218+(n==1||n==2?step*70:0);if(n==1||n==2){box(left+2,212,w-4,164,'#6b5336');box(left+3,213,w-6,156,'#977451')}
 if(n===2 && step>.05){line([255,220,255,262,229,262,229,274,290,274,290,225],'#d2d3cb',13);if(step)drop(229,286+57*((t*.64)%1),8*step)}
 if(n===3){box(left+2,218,w-4,161,'#829693');box(left+2,220,w-4,34,'#3b5653');box(left+24,231,76,6,'#162f2f');dot(left+110,234,3,mint)}
 else{if(n==1||n==2){c.save();c.beginPath();c.rect(110,213,268,166);c.clip()}
 box(left+1,y,w-3,161,n==4||n==0?'#547c68':'#416f5c');box(left+12,y+11,w-25,5,ink,1)
 if(n==1||n==2)c.restore()}
 left+=w}
 path([-7,192,15,170,585,170,610,192],finish('stone'),'#a7a796')
 box(-7,192,617,23,'#fffdf5',2);box(-7,211,617,4,'#c9bda6')
 path([154,189,169,174,324,174,335,189],'#779795','#516962',2);line([164,187,172,177,319,177,326,187],'#c6dddb',2)
 c.beginPath();c.moveTo(260,173);c.lineTo(260,144);c.bezierCurveTo(260,111,223,111,223,144);c.strokeStyle=ink;c.lineWidth=7;c.stroke()
 box(46,145,54,34,ink,9);box(56,138,33,8,ink,4);line([47,154,31,147,44,168],ink,6);dot(100,160,14,null,ink,5)
 box(524,146,34,32,red,4)
 for(let n=0;n<6;n++)local(541,148,()=>dot(0,-18,8,n%2?jade:'#608c56',null,1,24),1,(n-2.5)*.45)
 if(risk){steam(25,139);steam(407,211);let x=t<4.2?61:t<9?430:235,y=t<4.2?120:t<9?210:303;ring(x,y,32,t%1)}
 else{let x=t<8.6?243:412,y=t<8.6?186:203;ring(x,y,27,(t*.6)%1,red);local(0,0,()=>{line([x+20,y-12,x+68,y-63,x+112,y-63],ink,2.7);box(x+59,y-92,122,43,ink,7);label(t<8.6?tr('Вырез','Cut-out'):tr('18 мм?','18 mm?'),x+120,y-70,20,W)},1,0,e(.5,2))}
 },1)
 label(risk?tr('Пар   /   Стык   /   Протечка','Steam   /   Joint   /   Leak'):tr('Проект 01    /    Кухня','Project 01    /    Kitchen'),320,486,22,dim)
}
function section(kind){
 const a=e(.5,5.5)-e(14,17.8),gap=64*a;halo(420)
 if(kind==='layers'){
 let top=141-gap,low=273+gap
 panel(87,low,332,135,10,jade,ink,ink);panel(87,155,332,135,115,'oak','chips','mdf')
 local(-25*a,15*a,()=>path([85,155,420,227,420,342,85,270],jade,'#163730',1),1,0,.24+.73*e(9,11))
 panel(87,top,332,135,14,'stone','#ddc9ae','#c1ac90')
 let q=t<5?[286,top+5]:t<9?[392,top+75]:t<12?[166,212]:t<14.8?[118,237]:[343,low+59]
 ring(q[0],q[1],19,(t*.8)%1,red)
 stamp(t<5?'Декор':t<9?'Тонкий HPL':t<12?'Основа':t<14.8?'Кромка':'Обратный слой',t<5?'Décor':t<9?'Thin HPL':t<12?'Substrate':t<14.8?'Edging':'Balancing layer')
 }else{
 let n=e(2,7),y=144,h=170
 box(62,y,406,h,finish('chips'));box(62,y,406,20,finish('mdf'));box(62,y+h-20,406,20,finish('mdf'))
 for(let k of [-1,1]){let Y=k<0?y-12-66*(1-n):y+h+66*(1-n);box(62,Y,406,12,ink,1);box(62,k<0?Y:Y+9,406,3,sage)}
 let f=e(8,10);arr(502,y-12*f,502,y+h+12*f,accent,2.8,true);label(t<9?'18':tr('19,6','19.6'),560,y+h/2,36,txt)
 label(tr('мм','mm'),560,y+h/2+35,20,dim);label(tr('0,8','0.8'),270,47,24);label(tr('0,8','0.8'),270,411,24)
 stamp('18 + 0,8 + 0,8  =  19,6 мм','18 + 0.8 + 0.8  =  19.6 mm')
 }}
function plan(seal){
 let X=209,Y=144,x=414,y=296
 box(46,90,551,268,seal?finish('oak'):null,6,txt,2.5)
 for(let i=0;i<4;i++){let x=73+i*157;line([x,91,x,356],seal?'#2d473c33':'#447a6e40',2)}
 box(X,Y,x-X,y-Y,dark?night:cream,21,txt,3);dot(314,118,12,dark?night:W,txt,2)
 if(seal){let a=e(1,6),b=e(7,14);line([46,359,46+551*a,359],jade,9)
 c.save();c.setLineDash([Math.max(.1,701*b),1300]);box(X,Y,x-X,y-Y,null,21,jade,11);c.restore()
 if(t>14)check(310,220,24);else if(t<7)ring(408,292,19,t%1,red)
 stamp('Открытый срез   /   Защита по контуру','Exposed core   /   Full perimeter protection')
 }else{
 for(let [j,[A,B,C,D,s]] of [[46,53,597,53,'L'],[630,90,630,358,'W'],[46,389,X,389,'x'],[175,90,175,Y,'y']].entries())local(0,0,()=>{arr(A,B,C,D,accent,2,true);label(s,(A+C)/2+(A===C?-22:0),(B+D)/2+(A===C?0:-20),23)},1,0,e(j*1.6,j*1.6+1))
 local(0,0,()=>{box(221,156,181,128,'#b7d1d1',18,ink,2);box(230,165,163,110,'#8da9aa',14);dot(312,225,12,cream,ink,2)},.999,0,e(9,12));stamp('Габариты   /   Положение выреза','Overall size   /   Cut-out location')}
}
function curve(bend){
 let f=bend?wave(.7):e(2,7)-e(11,15),lift=f*(bend?106:57),off=bend?6:42,y=206,x=53,w=530
 if(!bend){line([x,y+off+2,x+w,y+off+2],dim,1.6)}
 function band(y,h,col){c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(320,y-2*lift,x+w,y);c.lineTo(x+w,y+h);c.quadraticCurveTo(320,y+h-2*lift,x,y+h);c.closePath();paint(col)}
 if(!bend){band(y,off,finish('mdf'));band(y-8,8,ink);if(t>9)band(y+off+75*(1-e(9,13)),8,jade)
 for(let k of [-1,1])arr(320+k*58,105,320+k*185,143,red,3)
 stamp(t>9?'Согласованная конструкция':'Односторонняя облицовка',t>9?'Balanced construction':'A single facing')}
 else{band(y,9,black);band(y-5,6,mint);arr(x+2,110,x+2,186,accent,3);arr(x+w-2,110,x+w-2,186,accent,3);arr(320,303,320,y+22-lift,accent,3)
 label(tr('Изгиб','Bending'),320,358,29);stamp('Поверхность  /  Весь лист','Surface  /  Whole sheet')}
}
function span(){
 let m=e(1,8)-e(12,17)*.72,r=104+m*140,h=9+42*m,y=168
 for(let k of [-1,1]){box(320+r*k-17,y+27,34,148,ink,2);path([320+r*k-36,349,320+r*k+36,349,320+r*k,315],jade)}
 let p=[48,y,320-r,y];for(let j=0;j<=60;j++){let q=j/60;p.push(320-r+2*r*q,y+sin(q*PI)*h)}
 p.push(592,y);for(let j=p.length-2;j>=0;j-=2)p.push(p[j],p[j+1]+27)
 path(p,finish('mdf'));line(p.slice(0,p.length/2),jade,6)
 box(267,y+h-67,106,65,ink,6);arr(320,51,320,y+h-76,red,4);arr(320-r,386,320+r,386,accent,2.4,true)
 stamp('Пролёт между опорами   /   Схема','Unsupported span   /   Schematic')
}
function pair(){
 for(let k of [0,1])local(19+k*310,8,()=>{
  let h=(k?58:86)*(.1+.9*e(2,6)),a=e(8,12)-e(15,18)
  if(!k){panel(8,194,182,89,h,'oak','chips','mdf');panel(8,184-a*81,182,89,10,'stone',ink,black)}
  else{panel(8,195,182,89,h,'stone','coal',black);for(let i=0;i<6;i++)line([8,195+h*i/6,190,234+h*i/6],'#ffffff30',1)}
  label(k?'B':'A',144,52,29,accent)
  if(t>8||scene==='options')label(k?'Compact HPL':tr('HPL + плита','HPL + board'),135,370,23)
 })
 stamp('Два варианта конструкции','Two ways to build it')
}
function cores(){
 let n=e(1,5),m=e(13,17)
 for(let k=0;k<3;k++){
 let x=16+k*207,y=173+sin(k*2+t*.62)*6
 panel(x,y,129,66,100,['mdf','mdf','oak'][k],['chips','mdf','ply'][k],['mdf','mdf','ply'][k])
 local(x,y,()=>panel(0,-11-87*n,129,66,11,'stone',ink,black),1,0,1-.75*n)
 label([tr('ДСП','Particleboard'),'MDF',tr('Фанера','Plywood')][k],x+95,346,22,txt,'center',700,198)
 }
 ring(77+414*(.5-.5*cos(t*.45)),231,27,(t*.8)%1)
 stamp('Стружка   /   Волокно   /   Шпон','Particles   /   Fibres   /   Veneer')
}
function mat(fib){
 let a=e(1,6),b=e(7,12),h=mix(166,84,b),y=338-h
 for(let j=0;j<620;j++){
 let x=86+rnd()*464,rel=rnd(),v=y+h*rel,w=fib?9+rnd()*18:(rel<.19||rel>.81?4:11)*(1+rnd())
 let d=smooth((a-.59*rnd())*2.6)
 local(x+(1-d)*28*sin(x+t),v-(1-d)*(v+60),()=>box(-w/2,-1,w,fib?1.8:3+rnd()*2,['#bd7745','#a8653b','#dda36b','#805037','#e0b787'][j%5],1),1,(rnd()-.5)*(1.7-b),d)
 }
 local(0,0,()=>{box(84,y,470,h,finish(fib?'mdf':'chips'));if(!fib)for(let k of [y,338-h*.16])box(84,k,470,h*.16,finish('mdf'))},1,0,e(9,12))
 box(57,339,524,24,dark?sage:ink,3);let p=y-25-91*(1-e(5,7))-122*e(13,16)
 local(0,0,()=>{box(57,p,524,24,dark?sage:ink,3);for(let x of [126,287,448]){box(x,p-70,59,70,jade);arr(x+29,p-54,x+29,p-16,mint,3)}},1,0,e(4,6))
 if(t>12)ring(fib?320:469,fib?296:264,29,t%1)
 stamp(fib?'Волокно   /   Ковёр   /   Пресс':'Частицы   /   Связующее   /   Пресс',fib?'Fibres   /   Mat   /   Press':'Particles   /   Binder   /   Press')
}
function routed(){
 let x=146+352*e(.7,8),p=146+352*e(9,16)
 box(55,185,531,145,finish('mdf'),3);box(55,182,531,12,brass)
 box(132,177,x-114,65,cream,12);box(133,157,x-116,56,cream)
 if(t<10)local(x,183-e(8,10)*140,()=>{
 box(-37,-124,74,78,ink,5);box(-23,-46,46,25,jade,3);box(-13,-21,26,79,grad(-21,79,'#697c77','#bfc9be'),8)
 for(let i=0;i<4;i++){let y=-21+(i+(t*5)%1)*17;line([-12,y+7,12,y-3],ink,2)}
 for(let j=0;j<12;j++){let n=(t*1.6+rnd())%1;box(-12-69*n,25-51*sin(n*PI),5,4,tan)}
 },1,0,1-e(8,9.5))
 if(t>9){line([132,181,132,230,141,241,p,241],jade,6);drop(p,207,10);if(t>16)line([498,241,516,234,516,181],jade,6)}
 stamp(t<9?'Наружный слой   /   Сердцевина':'Проба грунта в канавке',t<9?'Face layer   /   Core':'Test the primer in the groove')
}
function layers(){
 const ply=scene==='ply',paper=scene==='paper',comp=scene==='compact',press=scene==='press'
 let a=comp?e(.7,7):press?1-e(2.4,9):ply?1-e(7,13):.75+.22*sin(t*.4),cnt=comp?11:ply?5:6
 halo(420)
 for(let i=0;i<cnt;i++){
 let top=i==cnt-1,front=ply?(i%2?'#845b33':'#d69d60'):comp?'#464238':top?jade:'#71432b'
 let ht=ply?12:comp?10:7,gap=ply?52:comp?15:35,y=332-i*(gap*a+ht)
 let dx=paper?(top?27:-22)*e(4,9):0
 let skin=ply?(i%2?'oak2':'oak'):top?(paper?'oak':jade):comp?'coal':'paper'
 panel(89+dx,y,322,135,ht,skin,front,ply?tan:black)
 if(ply&&(a>.42||top)){let d=1-a;local(0,0,()=>{if(i%2)arr(252,y+20,339,y-28,W,3,true);else arr(187,y-19,399,y+27,ink,3,true)},1,0,top?1:clamp(2*a))}
 if(paper&&t>8&&i%2)drop(240+i*28,y-7*sin(2*t+i)-14,7)
 }
 if(press){
 let Y=332-(cnt-1)*(a*35+7)-24-e(11,15)*83
 panel(79,Y,344,147,24,'#748e87',ink,black)
 for(let x of [203,320,437])arr(x,Y-72,x,Y-19,red,4)
 }else if(comp&&t>8){for(let x of [125,390])box(x,352+(x-125)*.215,32,58*e(8,11),jade)}
 if(comp)stamp('Компактный HPL   /   Разрез','Compact HPL   /   Section')
 else if(ply)stamp('Перекрёстные слои шпона','Cross-laminated veneers')
 else if(paper)stamp('Декоративная бумага  +  крафт','Décor paper  +  kraft paper')
 else stamp('Тепло  +  давление','Heat  +  pressure')
}
function prelam(){
 for(let k=0;k<2;k++){let x=15+k*316,a=k?e(10,16):e(2,7)
 local(x,0,()=>{
 panel(4,241,181,93,67,'mdf','mdf',brass)
 if(k)panel(4,225-105*(1-a),181,93,16,'oak',ink,black)
 else panel(4,237-105*(1-a),181,93,4,'oak',brass,tan)
 if(k&&t>8){for(let i=0;i<7;i++)line([23+i*23,245+i*4.9,23+i*23+90*e(8,10.5),245+i*4.9-50*e(8,10.5)],W,3)}
 if(k&&a>.65)panel(4,225-105*(1-a),181,93,16,'oak',ink,black)
 label(k?'HPL':tr('Меламин','Melamine'),140,370,23)
 arr(142,54,142,88+105*a,accent,3)
 })}stamp('Прямое прессование   /   Склейка','Direct pressing   /   Bonding')
}
function density(){
 let x=58,y=198
 for(let k=0;k<2;k++){let X=x+282*k;panel(X,y,156,81,101,'mdf','mdf',brass)
 for(let j=0;j<(k?280:112);j++){let z=rnd()*145;dot(X+6+z,y+7+z*.215+rnd()*88,1.8,'#51321a9c')}
 label(k?'HDF':'MDF',X+117,380,26)}
 if(t<9)label('ρ = m / V',320,67,39,accent)
 else for(let j=0;j<10;j++){let k=(rnd()+t*.5)%1;drop(129+rnd()*420,33+k*112,10,blue)}
 stamp('Плотность   /   Набухание','Density   /   Thickness swelling')
}
function water(){
 if(scene==='wet'){
 for(let j=0;j<2;j++){let x=26+j*311,h=33*(j?e(7,13):1-e(4,7));box(x,263,267,72,finish('chips'));box(x,252,267,11,ink)
 if(j||t<6)drop(x+136,119+107*((t*.57)%1),12)
 dot(x+129,250,103,blue,null,1,.1+h*.42);if(!j){let X=x+7+205*e(3,8);box(X,228,56,24,orange,3)}
 label(j?tr('Протечка','Slow leak'):tr('Брызги','Splashes'),x+131,386,23)}
 stamp('Время контакта с водой','Time in contact with water');return}
 if(scene==='edge'){
 box(81,133,393,207,finish('chips'));box(81,123,393,15,ink);box(491,123,43,217,jade,1)
 for(let i=0;i<9;i++)if(i<4||i>5)box(474,123+i*24,17,25,orange)
 let n=e(1,6)-e(12,16);local(482-124*n,245,()=>{line([49,48,116,112],ink,18);dot(0,0,74,W,ink,6);c.save();c.clip();box(-74,-74,60,148,finish('chips'));box(15,-74,60,148,jade);box(-14,-74,29,44,orange);box(-14,28,29,54,orange);c.restore()},.48+.92*n,0,n)
 ring(483,247,20,(t*.5)%1,red);stamp('Клей   /   Разрыв шва   /   Кромка','Adhesive   /   Gap   /   Edging');return}
 let h=39*e(10,16),X=337
 let outline=[45,218,191,218,245,218-h*.28,294,218-h*.82,337,218-h,337,351,45,351]
 path(outline,finish('chips'));line(outline.slice(0,10),ink,14);line([55,211,183,211,245,211-h*.28,294,211-h*.82,337,211-h],sage,3)
 path([270,188,444,188,463,326,601,326,601,347,440,347,418,205,270,205],'#859c9a','#4d6763',2)
 let f=e(1,7),g=e(7,12)
 if(t<11)drop(76+272*f,150+38*e(1,2.1)+85*g,13*(1-e(9,11)))
 if(t>5){line([262,199,262,209,262+88*e(5,8),209,262+88*e(5,8),209+95*e(8,12)],blue,5)
 dot(341,287,61*g,'#328faf42',null,1,1+43*g)}
 ring(343,216,34,(t*.65)%1,red);stamp('Стык у мойки   /   Условный разрез','Sink rim   /   Schematic section')
}
function tile(x,y,w,h,top,ang=0){
 local(x,y,()=>{box(5,8,w,h,shadow,4);box(0,0,w,h,finish(top),3,'#19342d36',1.8)},1,ang)
}
function sample(){
 if(scene==='sample'){let n=wave(.39);for(let i=0;i<2;i++){let x=73+i*246;tile(x,110,239,250,i?'#f7f6ef':'#fffdf9',i?.038:-.04);local(x+116,226,()=>box(-115,-113,231,236,i?'#ffbf5940':'#99b6d221'),1,i?.038:-.04,n);label(i?'B':'A',x+116,403,25)}
 let p=120+400*n;path([p,31,p-220,350,p+220,350],'#ffe5a628');dot(p,50,27,orange);stamp('Иллюстрация   /   Цвет условный','Illustration   /   Simulated colour');return}
 if(scene==='grain'){for(let i=0;i<3;i++){let x=134+i*186,a=i===1?PI/2*(e(.6,5)-e(9,14)):0
 local(x,220,()=>{if(i===1)box(-84,-155,168,310,null,2,accent,2);c.save();c.beginPath();c.rect(-81,-151,162,302);c.clip();c.rotate(PI/2+a);box(-200,-200,400,400,finish('oak'));arr(-54,0,54,0,ink,3);c.restore();box(-27,123,54,5,ink,2)})}
 stamp('Направление рисунка на фасадах','Grain direction on cabinet doors');return}
 if(scene==='pilot'){
 let a=e(4,11);local(0,-17,()=>{box(68,90,494,271,finish('oak'),5);box(68,90,494,271,null,5,ink,2);box(285,127,226,186,cream,20,ink,3);box(301,143,194,154,'#91aaa7',16,ink,2);dot(392,226,14,'#5e7674');ring(295,302,24,(t*.6)%1,red)},1,0,a)
 local(269-163*a,165,()=>{tile(0,0,110,114,'stone',-.06);label('A',58,56,29,ink)},1.4-.36*a)
 stamp('Образец декора   /   Пробная деталь','Décor swatch   /   Trial part');return}
}
function costing(){
 if(scene==='math'){for(let k=0;k<2;k++){let y=116+177*k,m=k?230:360,z=k?240:80,n=e(2+k*2,8+k*.3)
 label(k?'B':'A',36,y+25,25);box(70,y,m*.89,55,jade);box(70+m*.89,y,z*.89*n,55,orange)
 label('€'+m,70+m*.445,y+26,26,W);if(n>.81)label('€'+z,70+(m+z/2)*.89,y+26,23,ink)
 if(t>9)label(k?'€47':'€44',553,y+26,35,txt)
 label((m+z)+' / 10',72,y+87,21,dim,'left',700)}
 stamp('Материал  +  обработка     /     10 шт.','Material  +  processing     /     10 parts')
 }else if(scene==='quote'){
 for(let k=0;k<2;k++){let x=65+274*k,w=k?248:190,n=k?5:3
 label((k?'B    €115':'A    €90'),x+w/2,59,29,txt);tile(x,101,w,264,'oak')
 for(let j=0;j<n;j++){let f=e(6+j,8+j);local(x+9+j*(w-18)/n,109,()=>{box(0,0,(w-18)/n-4,246,'#15373095',2,W,2);label(j+1+'',((w-18)/n-4)/2,126,22,W)},1,0,f)}}
 stamp('Условный пример раскроя','Illustrative cutting yield')
 }else{
 for(let k=0;k<2;k++){let y=72+187*k,n=k?5:3,m=k?2:4;label(k?'B':'A',31,y+48,25)
 for(let j=0;j<m;j++){let x=71+j*131,f=e(j*1.7+k*9,j*1.7+1.6+k*9);local(x,y+21*(1-f),()=>{box(0,0,117,95,finish('oak'),3)
 for(let i=0;i<n;i++){let ok=j*n+i<10;box(4+i*(110/n),5,110/n-3,85,ok?jade:'#fffcf096',2);if(ok)label(''+(j*n+i+1),3+(i+.5)*(110/n),47,16,W)}},1,0,f)}
 if(t>(k?12:6.7))label(k?'2 × €115 = €230':'4 × €90 = €360',70,y+130,25,txt,'left')}
 stamp('Заказ   /   10 деталей','Order   /   10 parts')
 }}
function paperwork(){
 let r=scene==='receive',f=scene==='final',d=scene==='docs',s=scene==='scope',i=scene==='inspect'
 if(r||i){
 for(let j=0;j<4;j++)panel(53,296-j*31,349,146,30,i?'oak':'stone','chips','mdf')
 tile(95,235,156,77,W,.19);local(95,235,()=>{label('LOT  024',75,19,17,ink);for(let m=0;m<36;m++)box(9+m*3.85,36,1+3*rnd(),28,ink)},1,.19)
 if(i){dot(299,191,28,'#542d157a',brass,2,14);ring(299,191,39,t%1);local(0,0,()=>{box(217,107,223,31,orange);for(let n=0;n<36;n++)box(222+n*6,107,1.4,n%5?7:15,black)},1,0,e(8,10))}
 else local(411,129+78*e(2,9),()=>{tile(0,0,147,153,'stone',-.12);check(132,112,21)},1,0,e(2,6))
 stamp('Партия   /   Эталон   /   Фотографии','Batch   /   Reference   /   Photos');return
 }
 let rows=d?[['Серия','Range'],['Марка','Grade'],['Толщина','Thickness'],['Метод','Method'],['Образец','Specimen']]:s?[['Шаблон мойки','Sink template'],['Опоры','Support plan'],['Вырез','Cut-out'],['Защита среза','Cut-edge finish'],['Приёмка','Sign-off']]:f?[['Деталь','Part'],['Работы','Scope'],['Цена','Price'],['Срок и доставка','Lead time & delivery'],['Образец','Sample']]:[['Кухня','Kitchen'],['10 шт.','10 units'],['Чертёж','Drawing'],['18 мм','18 mm'],['Допуск','Tolerance']]
 let a=tr(s?'Работы':d?'Документы':f?'Смета':'Заявка',s?'Scope':d?'Evidence':f?'Quote':'Brief')
 local(73,24,()=>{tile(5,1,328,405,'#e4d7ba',-.054);tile(0,0,335,415,W,.016);label(a,37,47,32,ink,'left');box(36,83,268,2,ink)
 rows.forEach(([a,b],k)=>{let n=e(k*2.8+.7,k*2.8+2);label(tr(a,b),39,125+k*56,21,n>.5?ink:'#74847a','left',700,215)
 line([38,151+k*56,305,151+k*56],'#beccbf',1);if(n>0)local(281,125+k*56,()=>check(0,0,16),n)})})
 local(404,65+8*sin(t*.6),()=>{tile(7,26,154,158,'oak',.1);tile(-13,174,162,146,'stone',-.09)
 label(d?'TDS':s?'02':f?'A / B':'01',63,249,31,ink)
 },1,-.04)
 stamp(d?'Проверка применимости':s?'Цех   /   Объект':f?'Одна кухня   /   Две сметы':'Запрос поставщику',d?'Check applicability':s?'Workshop   /   Site':f?'One kitchen   /   Two quotes':'Supplier brief')
}
function mark(x,y){for(let i=2;i>=0;i--)path([x,y+i*7,x+19,y-8+i*7,x+38,y+i*7,x+19,y+8+i*7],i==0?red:i==1?accent:txt,dark?night:cream,1.5)}
function teach(type,extra,D,j){
 let f=e(1,8),q=e(9,16),k=wave(.6), X=extra||'',a=tr
 function text(r,en){return X||a(r,en)}
 const parts=X.split('~'),tag=parts[L]||parts[0],items=tag.split('/')
 if(type==='roll'||type==='sand'){
 let sanding=type==='sand';halo(405)
 if(!sanding){box(123,183,400,136,'#975637',13);box(129,188,388,113,'#bd8060',10);box(130,206,386,87,'#e3ac63');dot(317,248,37,ink)}
 else {box(37,269,550,48,finish('mdf'));box(37,260,550,11,brass);box(36,260,545*f,11,finish('mdf'))}
 let p=sanding?[26,259,611,259]:[12,116,169,116,286,267,354,267,472,116,624,116]
 line(p,sanding?'#82522f':type==='roll'&&D.id===2?'#864728':jade,11)
 for(let [x,y] of sanding?[[145+335*f,213]]:[[92,154],[553,154],[320,227]]){
 local(x,y,()=>{dot(0,0,38,'#a3b2a7',ink,3);dot(0,0,10,ink);for(let z=0;z<4;z++)line([cos(z*PI/2)*15,sin(z*PI/2)*15,cos(z*PI/2)*31,sin(z*PI/2)*31],W,5)},sanding?1.14:1,t*1.6)}
 for(let i=0;i<5;i++){let x=34+(t*44+i*117)%578;if(sanding||x<151||x>480)arr(x-10,sanding?352:82,x+24,sanding?352:82,accent,2)}
 stamp(tag,tag);return
 }
 if(type==='facade'||type==='cubicle'||type==='door'){
 let face=type==='facade',cub=type==='cubicle'
 halo(428)
 if(face){
 for(let i=0;i<4;i++){let x=83+i*(38+62*f),y=74+i*12;let cl=[sand,'#d9b469','#699080',jade][i]
 if(i===2){for(let z=0;z<2;z++)box(x+z*109,y,22,288,'#71867f');for(let z=0;z<3;z++)arr(x+61,y+255-z*77-18*wave(1.7),x+61,y+213-z*77-18*wave(1.7),blue,4)}
 else {box(x-10,y+5,162,291,'#846c4d');box(x,y,162,288,cl,0,ink,1);if(i===3){for(let n of [16,146])for(let m of [18,269])dot(x+n,y+m,5,W);line([x,y+147,x+162,y+147],night,5);if(q)ring(x+146,y+18,24,t%1)}}}
 }else{
 let x=146
 box(96,44,456,326,'#d6dacb');box(104,56,440,301,'#60796b')
 for(let i of [118,503])box(i,345,18,77,'#657970')
 box(93,39,462,14,ink);box(92,56,62,321,sage);box(486,56,66,321,sage)
 let b=320-194*f+95*q,y=b*.11-34
 path([159,58,159+b,58+y,159+b,378-y,159,378],cub?jade:finish('oak'),ink,3)
 for(let Y of [102,309]){box(139,Y,43,20,'#e0e0cd',3);dot(160,Y+10,5,'#40524c')}
 dot(159+b-23,222,11,W);dot(159+b-23,222,6,red)
 if(t>7)ring((j%2)?157:159+b-23,(j%2)?319:222,24,(t*.8)%1,orange)
 }
 stamp(tag,tag);return
 }
 if(type==='cut'||type==='drill'||type==='saw'){
 box(55,87,525,297,finish('oak'),3,brass,2)
 let z=type==='cut'
 if(z){
 for(let y=0;y<2;y++)for(let x=0;x<3;x++){let a=73+x*166,b=100+y*139;local(a,b,()=>{box(0,0,158,132,'#184337bf',3,W,2);arr(78,100,78,32,W,3);label(String(1+y*3+x),22,25,22,W)},1,0,e((x+y*3)*1.8,2+(x+y*3)*1.8))}
 ring(475,298,23,(t*.8)%1,orange)
 }else if(type==='saw'){
 let X=78+486*(.65*f+.35*q);line([54,245,X,245],ink,6)
 local(X,226,()=>{for(let m=0;m<34;m++)local(0,0,()=>path([-6,-63,0,-77,7,-63],'#5b746b'),1,m*2*PI/34);dot(0,0,65,'#d7e1d7',ink,1.3);dot(0,0,20,ink);dot(0,0,8,orange)},1,t*1.85)
 }else{for(let m=0;m<4;m++){let y=136+66*m;dot(117,y,12,'#825133',W,1.5);if(t>3.9*m)dot(117,y,8,ink)}
 let x=117+423*q;ring(x,136+(198*(1-q))*f,24,t%1,red);line([117,91,117,371],'#fff9',1);arr(56,60,117,60,accent,2,true)}
 stamp(tag,tag);return
 }
 if(type==='pallet'){
 for(let x of [70,239,408])box(x,328+(x-70)*.215,59,32,'#966133')
 for(let i=0;i<6;i++)panel(52,308-28*i-(i===5?84*(1-f):0),371,141,25,i%2?'oak':'stone',i%2?'mdf':'chips',brass)
 let xx=105+139*q;tile(xx,185+(xx-105)*.215,135,88,W,.19);local(xx,185+(xx-105)*.215,()=>{label('LOT  08',66,23,19,ink);for(let z=0;z<32;z++)box(9+z*3.5,42,1+rnd()*2,30,ink)},1,.19);ring(xx+58,228+(xx-105)*.215,43,t%1,red)
 stamp(tag,tag);return
 }
 if(type==='calc'||type==='path'||type==='test'||type==='card'||type==='talk'){
 let test=type==='test',calc=type==='calc',pathway=type==='path',talk=type==='talk'
 if(!pathway){
 tile(54,44,515,347,dark?'#e1dfce':'#ded5c0',-.052);tile(69,43,518,358,W)
 box(69,43,518,67,ink);label(test?'A    /    B':talk?'B2B    /    '+String(j+1).padStart(2,'0'):calc?'Σ    /    '+a('Пример','Example'):'REF    /    '+D.id+'.'+String(j+1).padStart(2,'0'),103,78,24,W,'left')
 for(let x=0;x<10;x++)box(492+x*7,63,x%3+2,24,W)
 }else line([86,81,86,367],dim,2)
 for(let [z,v] of items.entries()){
 let delay=z*12/Math.max(1,items.length-1),n=e(delay,delay+1.35),y=(pathway?81:155)+z*(pathway?280:200)/Math.max(1,items.length-1)
 if(pathway){dot(86,y,31,n>.75?jade:dim);label('0'+(z+1),86,y,22,W)}
 else{if(z)line([96,y-34,556,y-34],'#b3baaa',1);if(!calc)dot(117,y,13,'#c7d2c8');if(n>.1&&!calc)check(117,y,16*n,z===items.length-1?red:jade)}
 local(0,0,()=>{label(v,calc?328:pathway?151:151,y+8*(1-n),calc?36:pathway?29:27,pathway?txt:calc&&z===items.length-1?'#ac4226':ink,calc?'center':'left',700,calc?464:pathway?465:390)},1,0,n)
 }
 stamp(test?a('Условия сравнения','Comparison criteria'):talk?a('Разговор с клиентом','Customer conversation'):calc?a('Учебный расчёт','Worked example'):pathway?a('Последовательность','Sequence'):a('Что проверить','Review points'),test?'Comparison criteria':talk?'Customer conversation':calc?'Worked example':pathway?'Sequence':'Review points')
 return
 }
 if(type==='chipcheck'){
 let x=138+375*f
 box(57,130,526,193,finish('chips'));box(57,115,526,20,jade)
 for(let i=0;i<12;i++){let z=0.6+rnd()*1.1;local(383+i*10,115,()=>path([-8,-1,0,7+rnd()*11,9,-1],cream),z)}
 ring(x,125,43,(t*.7)%1,red);arr(51,379,580,379,accent,2,true);for(let i=0;i<46;i++)line([60+i*11,383,60+i*11,383+(i%5?7:17)],dim,1.5)
 stamp(tag,tag);return
 }
 throw Error(type)
}
function draw(ctx,clock,lang=0,metrics=false,D){

 c=ctx;inspecting=metrics;L=lang;let T=Math.min(D.duration-.001,Math.max(0,clock)),j=T/D.step|0,step=j%D.stride,ch=j/D.stride|0,A=D.rows[j];let [fig,...info]=A[0].split(':');scene=fig;t=(T%D.step)/D.step*18;u=t%9;seed=712+j;S=step
 dark=step===0||j===D.rows.length-1
 txt=dark?W:ink;accent=dark?orange:'#c64626';dim=dark?'#bbd2c3':'#41685c';shadow=dark?'#00161124':'#725a4012'
 c.save();c.lineJoin='round';c.lineCap='round'
 box(0,0,1280,720,dark?night:cream)
 for(let i=0;i<22;i++)for(let k=0;k<16;k++)dot(57+i*29,117+k*31,.92,dark?'#fcfff526':'#15373121')
 mark(50,35);label('RUSHIL',102,43,23,txt,'left');label('MATERIALS ACADEMY',208,44,17,dim,'left')
 label('0'+D.id+'   /   '+D.titles[L],1227,43,22,txt,'right',700,765)
 line([50,83,1230,83],dark?'#c9e6d13a':'#143a3030',1.4)
 let alpha=.05+.95*e(0,.58),end=1-e(17.52,18)
 if(j===0)alpha=1;if(j===D.rows.length-1)end=1
 local(35,108+8*(1-alpha),()=>{
 switch(scene){
 case 'kitchen':case 'risk':kitchen(scene==='risk');break
 case 'layers':case 'thick':section(scene);break
 case 'plan':case 'seal':plan(scene==='seal');break
 case 'span':span();break
 case 'warp':case 'bend':curve(scene==='bend');break
 case 'fork':case 'options':pair();break
 case 'cores':cores();break
 case 'chips':case 'fibre':mat(scene==='fibre');break
 case 'route':routed();break
 case 'ply':case 'press':case 'paper':case 'compact':layers();break
 case 'prelam':prelam();break
 case 'density':density();break
 case 'wet':case 'edge':case 'leak':water();break
 case 'sample':case 'grain':case 'pilot':sample();break
 case 'quote':case 'yield':case 'math':costing();break
 case 'final':case 'receive':case 'inspect':case 'docs':case 'scope':case 'brief':paperwork();break
 default:teach(fig,info.join(':'),D,j)
 }},1,0,alpha*end)
 local(714+15*(1-alpha),0,()=>{
 let y=152;box(0,y,36,5,accent);label('0'+(ch+1)+'   /   '+D.chapters[ch][L],51,y+2,19,accent,'left',700,445)
 let h=multiline(A[1][L],0,191,513,50,59,173,txt,700)
 let f=j===0&&t<1?1:(u>8.76&&t<9 ? 1-.82*smooth((u-8.76)/.24) : .18+.82*smooth(u/.42));local(0,190+h+36+6*(1-f),()=>multiline(A[t<9?2:3][L],0,0,513,30,40,Math.min(271,391-h),txt,400),1,0,f)
 },1,0,alpha*end)
 let width=1056/D.chapters.length
 for(let k=0;k<D.chapters.length;k++){let x=52+k*width;box(x,662,width-10,5,dark?'#42695d':'#c3cdbf',2);let p=clamp(T/(D.step*D.stride)-k);if(p>0)box(x,662,p*(width-10),5,dark?orange:jade,2)}
 label(String(T/60|0).padStart(2,'0')+':'+String(T%60|0).padStart(2,'0')+' / '+String(D.duration/60)+':00',1232,663,17,dim,'right')
 c.restore()
}
G.drawAcademy=draw
})(globalThis);
