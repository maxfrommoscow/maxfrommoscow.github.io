/* Rushil Decor Match v1. All matching happens on this device. */
(function(host){
'use strict';
const max=6, key='rushil.saved-decors.v1';
const clamp=(x,lo=0,hi=1)=>Math.max(lo,Math.min(x,hi));
function parse(s){
 if(typeof s!=='string'||!/^#?[0-9a-f]{6}$/i.test(s.trim()))throw Error('hex');
 return s.trim().replace('#','').match(/../g).map(pair=>parseInt(pair,16))
}
const hex=arr=>'#'+arr.slice(0,3).map(n=>clamp(Math.round(n),0,255).toString(16).padStart(2,'0')).join('').toUpperCase();
function lab(rgb){
 const [r,g,b]=rgb.map(n=>{const x=n/255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4});
 const f=n=>n>216/24389?Math.cbrt(n):n*(24389/27)/116+16/116;
 const x=f((.4124564*r+.3575761*g+.1804375*b)/.95047),y=f(.2126729*r+.7151522*g+.0721750*b),z=f((.0193339*r+.119192*g+.9503041*b)/1.08883);
 return [116*y-16,500*(x-y),200*(y-z)]
}
// CIEDE2000, D65 sRGB. We estimate the difference between digital colours only.
function distance([l1,a1,b1],[l2,a2,b2]){
 const {sqrt,hypot,cos,sin,atan2,abs,PI,exp}=Math, rad=PI/180,meanC=(hypot(a1,b1)+hypot(a2,b2))/2;
 const ratio=c=>sqrt(c**7/(c**7+25**7)),g=(1-ratio(meanC))/2;
 const u1=(1+g)*a1, u2=(1+g)*a2, c1=hypot(u1,b1),c2=hypot(u2,b2);
 const hue=(a,b)=>(atan2(b,a)/rad+360)%360, h1=hue(u1,b1),h2=hue(u2,b2);
 let dh=h2-h1, mh=(h1+h2)/2;
 if(c1*c2===0){dh=0;mh=h1+h2}
 else if(abs(dh)>180){dh+=dh>0?-360:360;mh+=mh<180?180:-180}
 const dl=l2-l1, dc=c2-c1, dH=2*sqrt(c1*c2)*sin(dh*rad/2);
 const ml=(l1+l2)/2,mc=(c1+c2)/2;
 const t=1-.17*cos((mh-30)*rad)+.24*cos(2*mh*rad)+.32*cos((3*mh+6)*rad)-.2*cos((4*mh-63)*rad);
 const sl=1+.015*(ml-50)**2/sqrt(20+(ml-50)**2), sc=1+.045*mc, sh=1+.015*mc*t;
 const rt=-2*ratio(mc)*sin(60*rad*exp(-(((mh-275)/25)**2)));
 return sqrt((dl/sl)**2+(dc/sc)**2+(dH/sh)**2+rt*(dc/sc)*(dH/sh))
}
function sample(image){
 // Ignore transparent pixels. Use the middle 70% of values per channel to dampen isolated highlights.
 const p=image.data,r=[],g=[],b=[];
 for(let i=0;i<p.length;i+=4){if(p[i+3]<160)continue;r.push(p[i]);g.push(p[i+1]);b.push(p[i+2])}
 if(!r.length)return null;
 const n=Math.floor(r.length*.15);
 const mean=v=>{v.sort((a,b)=>a-b);return v.slice(n,v.length-n).reduce((s,c)=>s+c,0)/(v.length-2*n)};
 const color=hex([mean(r),mean(g),mean(b)]);
 const uneven=[r,g,b].some(v=>v[Math.floor(v.length*.85)]-v[n]>55);
 return {color,uneven}
}
const sq=(a,b)=> (a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2;
function palette(image,k=5){
 const points=[], data=image.data;
 for(let i=0;i<data.length;i+=4)if(data[i+3]>=160){
  const rgb=[data[i],data[i+1],data[i+2]];points.push({rgb,lab:lab(rgb),index:i/4})
 }
 if(!points.length)return [];
 const mean=(arr,fn)=>[0,1,2].map(n=>arr.reduce((s,p)=>s+fn(p)[n],0)/arr.length);
 const centers=[mean(points,p=>p.lab)];
 while(centers.length<k+2){
  let far=0,pick=null;
  for(const p of points){const m=Math.min(...centers.map(c=>sq(c,p.lab)));if(m>far){far=m;pick=p.lab}}
  if(far<16)break;centers.push(pick)
 }
 let groups;
 for(let turn=0;turn<9;turn++){
  groups=centers.map(()=>[]);
  for(const p of points){
   let best=0,m=Infinity;
   for(let j=0;j<centers.length;j++){const v=sq(centers[j],p.lab);if(v<m){best=j;m=v}}
   groups[best].push(p)
  }
  groups.forEach((g,i)=>{if(g.length)centers[i]=mean(g,p=>p.lab)})
 }
 const out=[];
 for(const a of groups.sort((a,b)=>b.length-a.length)){
   if(!a.length||a.length<points.length*.012)continue;
   const color=hex(mean(a,p=>p.rgb)),v=lab(parse(color));
   if(out.every(x=>distance(lab(parse(x)),v)>5))out.push(color);
   if(out.length===k)break
 }
 return out
}
const all=host.RushilDecors.map(([code,name,slug,family,series,tone])=>({code,name,slug,family,series,tone,lab:lab(parse(tone))}));
const index=new Map(all.map(x=>[x.code,x]));
function find(color,family='',series=''){
 const query=lab(parse(color));
 return all.filter(x=>(!family||x.family===family)&&(!series||x.series.includes(series)))
 .map(x=>({...x,delta:distance(query,x.lab)})).sort((a,b)=>a.delta-b.delta||a.code.localeCompare(b.code))
}
function validate(codes){
 if(!Array.isArray(codes)||!codes.length||codes.length>max||new Set(codes).size!==codes.length||codes.some(c=>!index.has(c)))throw Error('codes');
 return codes.slice()
}
function token(codes){return 'm1.'+validate(codes).join('.')}
function decode(s){
 if(typeof s!=='string'||s.length>48||!/^m1\.(?:[0-9]+\.)*[0-9]+$/.test(s))throw Error('codes');
 return validate(s.split('.').slice(1))
}
function saved(storage){
 const data=JSON.parse(storage.getItem(key)||'[]');
 if(!Array.isArray(data)||data.some(id=>typeof id!=='string'))throw Error('storage');
 return [...new Set(data)]
}
function merge(storage,codes){
 const next=[...new Set(saved(storage).concat(validate(codes)))];
 if(next.length>60)throw Error('space');
 storage.setItem(key,JSON.stringify(next));return next
}
function project(codes,lang,title){
 return {version:1,lang,board:{title,studio:'',email:'',logo:'',note:'',items:validate(codes).map(code=>({code,zone:'',text:''}))}}
}
host.DecorMatch={max,key,all,index,clamp,parse,hex,lab,distance,palette,sample,find,validate,token,decode,saved,merge,project};
if(typeof module!=='undefined')module.exports=host.DecorMatch;
})(globalThis);
