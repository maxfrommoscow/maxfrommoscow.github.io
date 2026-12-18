/* Rushil surface renderer 2.0. Geometry is in intrinsic background pixels.
   The same renderer supplies Studio, product cards and pre-rendered hero pairs. */
(function(host){
'use strict';
const baseMode=/*RV*/false;
const rect=(x,y,r,b)=>[x,y,r,y,r,b,x,b];
const face=(q,l,opts={})=>({q,l,...opts});
const stroke=(d,width)=>({d,width});
const circle=(x,y,r)=>({x,y,r});
const cabinetLegs=[
 // Chair backs, seat contours and their undersides. Keep the exposed panel
 // above and below each seat. The thin steel profiles are separate strokes.
 'M1104 644 Q1112 633 1141 642 Q1165 645 1180 654 Q1192 640 1198 610 L1220 557 L1339 557 L1316 598 L1309 633 L1340 638 Q1358 606 1364 578 L1366 549 L1478 549 L1451 612 L1448 625 L1466 627 L1509 554 L1580 554 L1580 632 Q1551 651 1527 653 Q1504 661 1476 650 L1444 642 Q1420 671 1377 672 Q1353 672 1309 653 Q1282 688 1221 689 Q1194 686 1138 662 Q1105 652 1104 644 Z',
 stroke('M1138 658 Q1127 654 1125 662 L1103 815 Q1103 820 1110 818 L1211 799 Q1215 799 1215 793 L1217 685',5.5),
 stroke('M1094 892 L1101 830 Q1101 822 1108 822 L1210 803 Q1216 802 1216 809 L1215 888',5),
 stroke('M1198 681 Q1192 680 1192 690 L1204 883',6.4),
 stroke('M1267 679 L1250 786 Q1248 794 1254 793 L1343 776 Q1348 776 1348 771 L1350 666',5.3),
 stroke('M1235 877 L1248 802 Q1248 796 1253 796 L1343 780 Q1348 778 1348 785 L1346 854',5),
 stroke('M1286 671 Q1289 673 1291 682 L1331 858',5.6),
 stroke('M1351 665 Q1344 665 1344 672 L1361 848',5.6),
 stroke('M1392 668 L1376 765 Q1375 771 1380 770 L1457 755 Q1462 754 1462 750 L1466 647',5),
 stroke('M1362 851 L1375 781 Q1375 773 1381 773 L1457 758 Q1462 757 1462 763 L1460 833',4.8),
 stroke('M1426 658 L1462 818',5.5),
 stroke('M1480 648 Q1472 646 1473 655 L1490 815',5.4),
 stroke('M1505 655 L1490 744 Q1489 751 1496 750 L1548 740 M1481 816 L1490 759 Q1491 752 1497 752 L1547 743',4.8)
];
const scenes={
 kitchen:{size:[1920,1080],ids:['9356','8626'],zones:[
 [face([329,281,1151,331,1151,407,329,390],162,{lines:[stroke('M576 292V397 M788 303V402 M969 316V405',1.45)]}),
  face([329,390,1116,406.5,1116,418,329,405],163,{light:.65})],
 [face([769,645,900,633.5,900,920,769,835],182,{light:1.04}),
  face([900,633.5,1538.5,583.3,1538.5,788.5,900,920],151,{holes:cabinetLegs,stools:true}),
  face([900,920,1538.5,788.5,1538.5,796.5,900,930],95,{holes:cabinetLegs,light:.58})]
 ]},
 island:{size:[800,1137],ids:['9322','9402'],zones:[
 [face([123,675,455,735.5,455,842,123,756.5],92),
  face([455,735.5,800,655,800,727,455,842],88,{light:.87})],
 [face([276.5,795,456,842,456,996,276.5,932],43,{light:.69}),
  face([456,842,591,797,591,1049,456,996],39,{light:.59}),
  face([591,815,800,741,800,920,591,1049],54,{light:.94})]
 ]},
 changing:{size:[800,929],ids:['9402','7057'],zones:[
 [face([380.5,718,537.5,718,586.5,929,321,929],166),
  face([427.5,559.5,498.5,559.5,514.5,616,412,616],176),
  face(rect(424,619,501.5,705),88,{light:.65})],
 [face(rect(360.5,251,444.5,560),90,{passer:true,holes:[
   'M372 459 Q372 466 381 474 Q391 483 403 482 Q425 482 430 459 Z',
   stroke('M401.5 459 L401.5 447',4.8)
 ],lines:[stroke('M368 251V559 M436 251V559 M368 335H436 M368 435H436 M368 524H436',1.1)]}),
 face(rect(454.5,290,484.7,559),76,{holes:[circle(477.5,426.5,4.6),rect(468,289,473,295)]}),
 face(rect(583.8,290,620.5,561.5),78,{holes:[circle(614.5,426.5,4.9),rect(588,289,593,295),rect(609,289,614,295)]})]
 ]},
 lockers:{size:[800,928],ids:['9402','9330'],zones:[
 [face([325,230,426.5,213,426.5,753,325,739],78,{holes:[[344,433,406,430,406,464,344,467]]}),
 face([426.5,213,672.5,390,672.5,607,426.5,753],102,{bank:true})],
 [face([25.5,398,112.5,410,112.5,648,25.5,666],41,{holes:[circle(32,541,4.2)]}),
 face([145.5,414,208.5,423,208.5,630,145.5,642],32,{holes:[circle(151.5,537,3.8)]}),
 face([234,426,275,431,275,617,234,625],39,{holes:[circle(238,534,3.3)]})]
 ]},
 wc:{size:[800,751],ids:['9356','9325'],zones:[
 [[0,62],[140,293],[370.5,522],[599.5,750]].map(([x,r],i)=>face(rect(x,183.5,r,617.6),38,
 {holes:[rect(r-8.5,387,r,400),rect(r-2,221,r,239),rect(r-2,555,r,571),...(i?[circle(x+10.3,412.5,5)]:[])]})),
 [[72.5,129.5],[303,360.5],[533,589.5],[761,800]].map(([x,r])=>face(rect(x,113.5,r,618),211,{holes:[rect(x+24,611,x+33,619)]}))]
 },
 facade:{size:[800,1132],ids:['8626','9322'],zones:[
 [face(rect(331.5,0,800,1132),145,{holes:[rect(506.5,0,800,74.5),rect(509.5,429.5,800,765),rect(410,582,433,607)],exterior:true})],
 [face(rect(0,0,331.5,402),229,{holes:[rect(175,0,326,312),rect(0,289,13,312)],exterior:true}),
 face([0,402,32,402,36,850,0,850],207,{exterior:true})]
 ]}
};

const cache=new Map();
async function image(src){
 if(!src)throw Error('Missing image');
 if(cache.has(src))return cache.get(src);
 const im=new Image();im.src=src;await im.decode();
 if(cache.size>=14)cache.delete(cache.keys().next().value);
 cache.set(src,im);return im
}
function canvas(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
function paint(c,shape){
 if(typeof shape==='string'){c.fill(new Path2D(shape));return}
 if(shape.d){c.lineWidth=shape.width;c.stroke(new Path2D(shape.d));return}
 c.beginPath()
 if(shape.r)c.arc(shape.x,shape.y,shape.r,0,Math.PI*2)
 else {c.moveTo(shape[0],shape[1]);for(let i=2;i<shape.length;i+=2)c.lineTo(shape[i],shape[i+1]);c.closePath()}
 c.fill()
}
const clamp=x=>Math.max(0,Math.min(1,x))
function mask(face,k,m){
 const {q,holes=[],lines=[]}=face
 const xs=[q[0],q[2],q[4],q[6]],ys=[q[1],q[3],q[5],q[7]]
 const x=Math.floor(Math.min(...xs)*k),y=Math.floor(Math.min(...ys)*m)
 const w=Math.ceil(Math.max(...xs)*k)-x,h=Math.ceil(Math.max(...ys)*m)-y
 const cv=canvas(w,h),c=cv.getContext('2d',{willReadFrequently:true})
 c.fillStyle='#000';c.fillRect(0,0,w,h)
 c.setTransform(k,0,0,m,-x,-y);c.lineCap='round';c.lineJoin='round'
 c.fillStyle='#fff';paint(c,q)
 c.fillStyle='#000';c.strokeStyle='#000'
 for(const shape of holes)paint(c,shape)
 c.globalAlpha=.32
 for(const shape of lines)paint(c,shape)
 const data=c.getImageData(0,0,w,h).data
 cv.width=cv.height=1
 return {x,y,w,h,data}
}
function sceneUrl(key,local){
 if(local)return host.RoomPhotos[key]
 return baseMode?host.RVRoom.base+'img/'+key+'.webp':'assets/'+key+'.webp'
}
async function render(key,codes,url,local,original=false){
 const scene=scenes[key]
 if(!scene)throw Error('Unknown room')
 const [back,...tex]=await Promise.all([image(sceneUrl(key,local)),...(original?[]:codes.map(id=>image(url(id))))])
 const factor=Math.min(1,1480/Math.max(back.naturalWidth,back.naturalHeight))
 const w=Math.round(back.naturalWidth*factor),h=Math.round(back.naturalHeight*factor)
 const cv=canvas(w,h),c=cv.getContext('2d',{willReadFrequently:true})
 c.imageSmoothingQuality='high';c.drawImage(back,0,0,w,h)
 if(original)return cv
 const [W,H]=scene.size,k=w/W,m=h/H
 if(Math.abs(k/m-1)>.015)throw Error('Scene crop changed. Check registered mask.')
 const pixels=c.getImageData(0,0,w,h),src=pixels.data
 const out=new Uint8ClampedArray(src)
 const tmp=canvas(768,576),t=tmp.getContext('2d',{willReadFrequently:true})
 for(let z=0;z<scene.zones.length;z++){
  t.drawImage(tex[z],0,0,768,576)
  const a=t.getImageData(0,0,768,576).data
  for(const f of scene.zones[z]){
   const b=mask(f,k,m),q=f.q
   for(let j=0;j<b.h;j++)for(let i=0;i<b.w;i++){
    let alpha=b.data[(j*b.w+i)*4]/255
    if(!alpha&&!f.stools)continue
    const px=i+b.x,py=j+b.y
    if(px>=w||py>=h)continue
    const x=(px+.5)/k,y=(py+.5)/m,di=(py*w+px)*4
    // Sample the original upholstery/wood transition only in the narrow
    // band beneath the counter. This keeps small slivers between seat backs.
    if(f.stools&&y<649&&x>1170){
     const idx=di
     const red=src[idx],blue=src[idx+2]
     const edge=633.5-(x-900)*.0785
     if(y>=edge-.65){
      const blend=clamp((red-blue-22)/20)*clamp((red-38)/36)
      alpha=blend*clamp(y-edge+.65)
     }else alpha=0
    }
    if(!alpha)continue
    let u=.5,v=.5
    for(let n=0;n<4;n++){
     const x0=q[0]*(1-v)+q[6]*v,x1=q[2]*(1-v)+q[4]*v
     u=(x-x0)/Math.max(.001,x1-x0)
     const y0=q[1]*(1-u)+q[3]*u,y1=q[7]*(1-u)+q[5]*u
     v=(y-y0)/Math.max(.001,y1-y0)
    }
    const si=(Math.round(clamp(v)*575)*768+Math.round(clamp(u)*767))*4
    const R=src[di],G=src[di+1],B=src[di+2],lum=.2126*R+.7152*G+.0722*B
    let level=f.l,light=f.light||1
    if(f.passer&&y>515&&x<392)alpha*=clamp((B-R+12)/57)
    if(f.bank){
     // Green and ivory leaves form the same first bank. Keep the hardware,
     // not a rectangular strip around it. Adapt to the source colours.
     // Fine joints follow the perspective of the doors.
     const edge=541-(x-427)*.09
     if(Math.abs(y-edge)<.8 || Math.abs(y-328-(x-427)*.46)<.75 || Math.abs(x-454.5)<.48 || Math.abs(x-545)<.52 || Math.abs(x-601)<.5 || Math.abs(x-639)<.5)light*=.77
     const green=x<499.6||(x>=586.8&&x<616)||(x>=656.8)
     level=green?112:230
     if(x>498&&x<659)level=230-118*clamp((G-R-9)/43)
     if(y>398&&y<651){
      if((green&&Math.abs(G-R)>5)||x<498)alpha*=clamp((G-R-4)/28)
      else if(y>423&&x>502&&x<654)alpha*=clamp((lum-163)/38)
     }
     if(x<500&&y>500&&y<576&&((x>448&&x<460&&y>522&&y<547)||(x>474&&x<485&&y>548&&y<571))){
      alpha*=clamp((G-R-24)/21)
     }
    }
    if(key==='island'&&z===1&&x>591&&Math.abs(x-710)<.95)light*=.35
    if(f.exterior){
     if(x>=331.5)alpha*=clamp((R-B-12)/46)*clamp((R-G-4)/28)
     else if(y>=402)alpha*=clamp((lum-125)/65)
     else if(y<402)alpha*=clamp((lum-133)/72)
    }
    const contrast=(lum-level)/Math.max(78,level)
    const tone=Math.max(.12,Math.min(1.34,light*(.975+.88*contrast)))
    for(let ch=0;ch<3;ch++){
     const target=Math.min(255,a[si+ch]*tone)
     out[di+ch]+=alpha*(target-src[di+ch])
    }
   }
  }
 }
 src.set(out);c.putImageData(pixels,0,0)
 return cv
}
host[baseMode?'RVRoom':'Room']={scenes,image,canvas,render,version:'2.0'}
})(globalThis);

