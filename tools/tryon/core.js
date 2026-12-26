/* Rushil Decor Try-On: geometry and rendering. Everything runs on this device. */
(function(host){
'use strict';
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const SHEET=1.22; // metres: the sheet width the decor pictures are shown at (approximate scale)

// Corners run clockwise from the top left. True only for a convex, not too thin outline.
function valid(q){
 return q.every(([x,y],i)=>{const [a,b]=q[(i+1)%4],[c,d]=q[(i+2)%4];return (a-x)*(d-b)-(b-y)*(c-a)>30})
}
// Unit square → quad, as a 3×3 matrix.
function square(q){
 const [[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=q,dx1=x1-x2,dx2=x3-x2,sx=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,sy=y0-y1+y2-y3;
 const det=dx1*dy2-dx2*dy1,g=(sx*dy2-dx2*sy)/det,h=(dx1*sy-sx*dy1)/det;
 return [x1-x0+g*x1,x3-x0+h*x3,x0,y1-y0+g*y1,y3-y0+h*y3,y0,g,h,1]
}
function invert([a,b,c,d,e,f,g,h,i]){
 const A=e*i-f*h,B=c*h-b*i,C=b*f-c*e,D=f*g-d*i,E=a*i-c*g,F=c*d-a*f,G=d*h-e*g,H=b*g-a*h,I=a*e-b*d;
 return [A,B,C,D,E,F,G,H,I] // scale does not matter for a homography
}
// Real width : height of the marked rectangle, corrected for perspective (the
// "whiteboard" method, principal point in the middle of the photo). If the photo
// gives no plausible focal length, a normal phone lens is assumed.
function ratio(q,W,H){
 const p=q.map(([x,y])=>[x-W/2,y-H/2,1]),[m1,m2,m4,m3]=p;
 const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
 const c=cross(m1,m4),k2=dot(c,m3)/dot(cross(m2,m4),m3),k3=dot(c,m2)/dot(cross(m3,m4),m2);
 const n2=m2.map((v,i)=>k2*v-m1[i]),n3=m3.map((v,i)=>k3*v-m1[i]),size=Math.max(W,H);
 let f2=-(n2[0]*n3[0]+n2[1]*n3[1])/(n2[2]*n3[2]);
 if(!(f2>(.55*size)**2&&f2<(2.6*size)**2))f2=(1.05*size)**2;
 const len=n=>Math.sqrt((n[0]*n[0]+n[1]*n[1])/f2+n[2]*n[2]),r=len(n2)/len(n3);
 return Number.isFinite(r)?clamp(r,.04,25):1
}
const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
const ctx=c=>c.getContext('2d',{willReadFrequently:true});

// The decor at about one texture pixel per photo pixel, so fine grain does not shimmer.
const cache=new Map();
function texture(img,key,wanted){
 let size=32;while(size<wanted&&size<img.naturalWidth)size*=1.5;
 size=Math.round(Math.min(size,img.naturalWidth));
 const id=key+':'+size;if(cache.has(id))return cache.get(id);
 const c=canvas(size,size*img.naturalHeight/img.naturalWidth),g=ctx(c);
 g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(img,0,0,c.width,c.height);
 const out={w:c.width,h:c.height,data:g.getImageData(0,0,c.width,c.height).data};
 if(cache.size>5)cache.delete(cache.keys().next().value);
 cache.set(id,out);return out
}
// Soft light and shadow of the marked surface only: a small grid, blurred, relative
// to its own average, so a black front and a white wall both work.
function shading(photo,box,inv){
 const [X,Y,W,H]=box,k=Math.min(1,150/Math.max(W,H)),c=canvas(W*k,H*k),g=ctx(c);
 g.imageSmoothingQuality='high';g.drawImage(photo,X,Y,W,H,0,0,c.width,c.height);
 const w=c.width,h=c.height,d=g.getImageData(0,0,w,h).data,l=new Float32Array(w*h),m=new Uint8Array(w*h);let sum=0,n=0;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const i=y*w+x,px=X+(x+.5)/w*W,py=Y+(y+.5)/h*H,z=inv[6]*px+inv[7]*py+inv[8],u=(inv[0]*px+inv[1]*py+inv[2])/z,v=(inv[3]*px+inv[4]*py+inv[5])/z;
  if(u>=0&&u<=1&&v>=0&&v<=1){m[i]=1;l[i]=d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11+6;sum+=l[i];n++}
 }
 const mean=n?sum/n:1,out=new Float32Array(w*h);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  let s=0,k=0;
  for(let j=-2;j<3;j++)for(let i=-2;i<3;i++){const a=x+i,b=y+j;if(a<0||b<0||a>=w||b>=h)continue;const q=b*w+a;if(m[q]){s+=l[q];k++}}
  out[y*w+x]=k?clamp(s/k/mean,.4,1.5):1
 }
 return {w,h,data:out}
}
// How bright the photo is overall: a white decor in a dim room must not glow.
function exposure(photo){
 const c=canvas(64,64),g=ctx(c);g.drawImage(photo,0,0,64,64);
 const d=g.getImageData(0,0,64,64).data,l=[];for(let i=0;i<d.length;i+=4)l.push(d[i]*.3+d[i+1]*.59+d[i+2]*.11);
 l.sort((a,b)=>a-b);return clamp(l[Math.floor(l.length*.92)]/235,.55,1)
}
// o: {q: corners in photo pixels, img, key, width (m), turned, shadows 0…1.5, light}
function render(photo,o){
 const W=photo.width,H=photo.height,out=canvas(W,H),g=out.getContext('2d');g.drawImage(photo,0,0);
 if(!o||!valid(o.q))return out;
 const xs=o.q.map(p=>p[0]),ys=o.q.map(p=>p[1]);
 const X=clamp(Math.floor(Math.min(...xs))-1,0,W-1),Y=clamp(Math.floor(Math.min(...ys))-1,0,H-1);
 const w=clamp(Math.ceil(Math.max(...xs))+1,X+1,W)-X,h=clamp(Math.ceil(Math.max(...ys))+1,Y+1,H)-Y;
 const inv=invert(square(o.q)),r=ratio(o.q,W,H),mw=o.width,mh=o.width/r;
 // Photo pixels per metre on the nearest edges.
 const len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),q=o.q;
 const ppm=Math.max(len(q[0],q[1])/mw,len(q[3],q[2])/mw,len(q[0],q[3])/mh,len(q[1],q[2])/mh);
 const T=texture(o.img,o.key,ppm*SHEET*1.15),S=shading(photo,[X,Y,w,h],inv),sheetH=SHEET*T.h/T.w;
 const layer=canvas(w,h),lg=layer.getContext('2d'),im=lg.createImageData(w,h),buf=im.data,td=T.data,tw=T.w,th=T.h;
 const mirror=(t,n)=>{t=Math.abs(t)%(2*n);return t>=n?2*n-1e-4-t:t};
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const px=X+x+.5,py=Y+y+.5,z=inv[6]*px+inv[7]*py+inv[8];
  let u=(inv[0]*px+inv[1]*py+inv[2])/z,v=(inv[3]*px+inv[4]*py+inv[5])/z;
  if(!(u>-.06&&u<1.06&&v>-.06&&v<1.06))continue;
  u=clamp(u,0,1);v=clamp(v,0,1);
  const a=o.turned?v*mh:u*mw,b=o.turned?u*mw:v*mh;
  const tx=clamp(mirror(a/SHEET*tw,tw)-.5,0,tw-1.001),ty=clamp(mirror(b/sheetH*th,th)-.5,0,th-1.001);
  const x0=tx|0,y0=ty|0,fx=tx-x0,fy=ty-y0,i=4*(y0*tw+x0),j=i+4*tw,x1=x0+1<tw?4:0;
  const sx=clamp((x+.5)/w*S.w-.5,0,S.w-1),sy=clamp((y+.5)/h*S.h-.5,0,S.h-1),cx=sx|0,cy=sy|0,ex=sx-cx,ey=sy-cy,cx1=Math.min(cx+1,S.w-1),cy1=Math.min(cy+1,S.h-1);
  const s=(S.data[cy*S.w+cx]*(1-ex)+S.data[cy*S.w+cx1]*ex)*(1-ey)+(S.data[cy1*S.w+cx]*(1-ex)+S.data[cy1*S.w+cx1]*ex)*ey;
  const k=Math.max(.05,1+(s-1)*o.shadows)*o.light,p=4*(y*w+x);
  for(let t=0;t<3;t++)buf[p+t]=((td[i+t]*(1-fx)+td[i+x1+t]*fx)*(1-fy)+(td[(y0+1<th?j:i)+t]*(1-fx)+td[(y0+1<th?j:i)+x1+t]*fx)*fy)*k;
  buf[p+3]=255
 }
 lg.putImageData(im,0,0);
 g.save();g.beginPath();o.q.forEach(([x,y])=>g.lineTo(x,y));g.closePath();g.clip();g.drawImage(layer,X,Y);g.restore();
 return out
}
host.TryOn={SHEET,clamp,valid,square,invert,ratio,exposure,render,canvas};
if(typeof module!=='undefined')module.exports=host.TryOn;
})(globalThis);
