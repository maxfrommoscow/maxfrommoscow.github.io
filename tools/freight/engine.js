/* Rushil Freight Planner 1.0 — homogeneous flat packs. Millimetres and kg.
   Commercial model only. Payload and envelope checks cannot certify a loading plan. */
(function(host){
'use strict';
const formats=[[2440,1220],[2800,1220],[2800,1300],[3050,1220],[3050,1300],[1830,1830],[2165,1830],[3660,1830],[4200,1300],[4330,1830]];
const types=['20GP','40GP','40HC'];
const stock=[[5900,2352,2395,2340,2292,28130],[12032,2352,2395,2340,2292,28750],[12032,2350,2700,2340,2597,28600]];
const currencies=['EUR','USD','GBP','PLN'];
// [min, max, decimal places, optional]
const spec={length:[100,20000,1],width:[100,6000,1],thickness:[.1,100,2],qty:[1,100000,0],density:[100,5000,1],unitMass:[.001,25000,3,true],
 pieces:[1,5000,0],extraL:[0,2000,1],extraW:[0,2000,1],base:[0,2500,1],wrap:[0,5000,2],stack:[1,20,0],
 route:[1,60000,1,true],reserve:[0,10000,1],margin:[0,1000,1],gap:[0,500,1],
 price:[0,100000,2,true],fees:[0,10000000,2,true]};
const shipSpec=[[1000,20000,0],[1000,4000,0],[1000,4000,0],[500,4000,0],[500,4000,0],[100,60000,0]];
function bad(field){const e=new Error(field);e.field=field;throw e}
function number(v,[low,high,places,optional],key){
 if(v===null||typeof v==='string'&&!v.trim()){if(optional)return null;bad(key)}
 if(typeof v!=='number'&&typeof v!=='string')bad(key);
 const s=String(v).trim().replace(',','.');
 if(!/^\d+(?:\.\d+)?$/.test(s)||s.length>18||(s.split('.')[1]||'').length>places)bad(key);
 const n=Number(s);if(!Number.isFinite(n)||n<low||n>high)bad(key);return n
}
function defaults(demo=false){
 return {v:1,kind:'compact',length:2440,width:1220,thickness:12,qty:demo?690:300,density:1470,unitMass:null,
 pieces:30,extraL:40,extraW:40,base:120,wrap:40,stack:demo?5:1,route:demo?26500:null,reserve:200,margin:50,gap:20,
 currency:'EUR',price:null/* Rushil.eu: no product price in the public example (was demo?18) */,fees:demo?250:null,rates:demo?[1500,2100,2350]:[null,null,null],
 ships:stock.map(x=>x.slice()),assumed:true}
}
function normalize(o){
 if(!o||o.v!==1||!['compact','hpl','custom'].includes(o.kind)||!currencies.includes(o.currency)||typeof o.assumed!=='boolean')bad('form');
 const d={v:1,kind:o.kind,currency:o.currency,assumed:o.assumed};
 for(const [k,lim] of Object.entries(spec))d[k]=number(o[k],lim,k);
 if(!Array.isArray(o.rates)||o.rates.length!==3||!Array.isArray(o.ships)||o.ships.length!==3)bad('form');
 d.rates=o.rates.map((x,i)=>number(x,[0,1000000,2,true],'rate'+i));
 d.ships=o.ships.map((a,i)=>{
  if(!Array.isArray(a)||a.length!==6)bad('ship'+i);
  const x=a.map((v,j)=>number(v,shipSpec[j],'ship'+i+'_'+j));
  if(x[3]>x[1])bad('ship'+i+'_3');
  if(x[4]>x[2])bad('ship'+i+'_4');
  return x
 });
 return d
}
const kgToG=kg=>Math.ceil(kg*1000-1e-6);
const floor=(a,b)=>Math.max(0,Math.floor(a/b+1e-10));
const cents=n=>Math.round(n*100);
function packages(d){
 const area=d.length*d.width/1e6,sheet=d.unitMass??(area*d.thickness*d.density/1000);
 const total=Math.ceil(d.qty/d.pieces),rem=d.qty%d.pieces;
 const full=kgToG(sheet*d.pieces+d.wrap),partial=rem?kgToG(sheet*rem+d.wrap):0;
 return {area,sheet,total,rem,full,partial,fullCount:total-(rem?1:0),net:d.qty*sheet,gross:((total-(rem?1:0))*full+partial)/1000,
  areaTotal:area*d.qty,packL:d.length+d.extraL,packW:d.width+d.extraW,packH:d.base+d.pieces*d.thickness}
}
function capacity(d,p,i){
 const [length,width,height,doorW,doorH,payload]=d.ships[i];
 const l=length-d.margin,w=Math.min(width,doorW)-d.margin,h=Math.min(height,doorH)-d.margin;
 const weight=Math.max(0,Math.round((Math.min(payload,d.route??payload)-d.reserve)*1000));
 const lanes=(a,b)=>({cols:floor(l+d.gap,a+d.gap),rows:floor(w+d.gap,b+d.gap),a,b});
 const normal=lanes(p.packL,p.packW),turned=lanes(p.packW,p.packL);
 const rot=turned.cols*turned.rows>normal.cols*normal.rows;
 const grid=rot?turned:normal;
 const footprint=grid.cols*grid.rows,levels=Math.min(d.stack,floor(h,p.packH)),slots=footprint*levels;
 const byMass=floor(weight,p.full),cap=Math.min(slots,byMass);
 // A partial pack occupies one whole position and uses only its own mass + one tare.
 const last=p.rem&&slots&&weight>=p.partial?1+Math.min(slots-1,floor(weight-p.partial,p.full)):0;
 let reason=!footprint?'size':!levels?'height':!cap?'mass':byMass<slots?'massLimit':slots<byMass?'spaceLimit':'both';
 return {i,type:types[i],...grid,rot,footprint,levels,slots,weight,byMass,cap,last,reason,rate:d.rates[i]===null?null:cents(d.rates[i]),l,w,h}
}
function makePlan(d,p,options,nums,lastType){
 const count=nums.reduce((s,n)=>s+n,0);
 if(!count)return null;
 let freight=0,positions=0;
 for(let i=0;i<3;i++)if(nums[i]){
  const a=options[i];if(a.rate===null)freight=null;else if(freight!==null)freight+=nums[i]*a.rate;
  positions+=nums[i]*a.cap
 }
 const goods=d.price===null?null:cents(d.price*p.areaTotal);
 const shipping=freight===null?null:freight+cents(d.fees??0);
 const total=shipping!==null&&goods!==null?shipping+goods:null;
 const lastExtra=lastType>=0?options[lastType].last-options[lastType].cap:0;
 if(positions+lastExtra<p.total)bad('capacity');
 const groups=[];
 let toLoad=p.fullCount;
 function push(i,repeat,full,tail){
  if(!repeat)return;
  const a=options[i],packs=full+(tail?1:0),grams=full*p.full+(tail?p.partial:0);
  if(!packs||grams>a.weight||packs>a.slots)bad('capacity');
  groups.push({i,repeat,packs,full,tail,sheets:full*d.pieces+(tail?p.rem:0),grams,used:a.weight?grams/a.weight:0})
 }
 // Repeated identical containers are collapsed into one manifest line.
 for(let i=0;i<3;i++){
  const n=nums[i]-(lastType===i?1:0);if(!n)continue;
  const a=options[i],all=Math.min(n,floor(toLoad,a.cap));
  push(i,all,a.cap,false);toLoad-=all*a.cap;
  if(n>all){if(n-all!==1||toLoad===0)bad('empty');push(i,1,toLoad,false);toLoad=0}
 }
 if(lastType>=0){push(lastType,1,toLoad,true);toLoad=0}
 if(toLoad)bad('miss');
 return {nums,count,freight,shipping,goods,total,positions,lastType,groups,
  perSheet:shipping===null?null:shipping/d.qty,perArea:shipping===null?null:shipping/p.areaTotal,
  combined:total===null?null:total/p.areaTotal,loaded:p.gross+count*d.reserve}
}
function single(d,p,caps,a){
 let n;
 if(p.rem){
  if(!a.last)return null;
  n=p.total<=a.last?1:a.cap?1+Math.ceil((p.total-a.last)/a.cap):0
 }else n=a.cap?Math.ceil(p.total/a.cap):0;
 if(!n)return null;
 return makePlan(d,p,caps,types.map((_,i)=>i===a.i?n:0),p.rem?a.i:-1)
}
// Unbounded, minimum-cost cover on full-pack counts. Enumerate the single partial pack separately.
function optimize(d,p,caps){
 const priced=caps.filter(x=>x.rate!==null);
 if(!priced.length)return null;
 const n=p.fullCount,dp=new Float64Array(n+1),count=new Uint32Array(n+1),prev=new Int8Array(n+1);
 dp.fill(Infinity);dp[0]=0;prev.fill(-1);
 for(let k=1;k<=n;k++){
  for(const a of priced){
   if(!a.cap)continue;
   const rest=Math.max(0,k-a.cap),cost=dp[rest]+a.rate,c=count[rest]+1;
   if(cost<dp[k]||(cost===dp[k]&&c<count[k])){dp[k]=cost;prev[k]=a.i;count[k]=c}
  }
 }
 let end=-1,need=n;
 if(p.rem){
  let best=Infinity,number=Infinity;
  for(const a of priced){
   if(!a.last)continue;
   const m=Math.max(0,n-a.last+1),cost=dp[m]+a.rate,c=count[m]+1;
   if(Number.isFinite(cost)&&(cost<best||(cost===best&&c<number))){end=a.i;need=m;best=cost;number=c}
  }
  if(end<0)return null
 }
 if(!Number.isFinite(dp[need]))return null;
 const nums=[0,0,0];if(end>=0)nums[end]++;
 while(need>0){const i=prev[need];if(i<0)bad('capacity');nums[i]++;need=Math.max(0,need-caps[i].cap)}
 return makePlan(d,p,caps,nums,end)
}
function calculate(raw){
 const d=normalize(raw),p=packages(d),caps=types.map((_,i)=>capacity(d,p,i));
 const plans=caps.map(a=>single(d,p,caps,a)),best=optimize(d,p,caps);
 return {d,p,caps,plans,best}
}
function encode(raw,withCosts=false){
 const d=normalize(raw);
 if(!withCosts){d.price=null;d.rates=[null,null,null];d.fees=null}
 const vector=[d.kind,d.currency,d.assumed,...Object.keys(spec).map(k=>d[k]),d.rates,d.ships];
 return 'f1.'+btoa(JSON.stringify(vector)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/g,'')
}
function decode(s){
 if(typeof s!=='string'||s.length>1800||!/^f1\.[a-zA-Z0-9_-]+$/.test(s))bad('link');
 const a=JSON.parse(atob(s.slice(3).replace(/-/g,'+').replace(/_/g,'/')));
 const keys=Object.keys(spec);
 if(!Array.isArray(a)||a.length!==keys.length+5)bad('link');
 const d={v:1,kind:a[0],currency:a[1],assumed:a[2],rates:a.at(-2),ships:a.at(-1)};
 keys.forEach((k,i)=>d[k]=a[3+i]);
 const result=normalize(d);if(encode(result,true)!==s)bad('link');return result
}
function fromCut(s){
 const m=/^fromcut1=(hpl|compact)\.(\d{1,6})\.(\d{1,6})\.(\d{1,3})\.(\d{1,4})$/.exec(s);
 if(!m)bad('link');
 const d=defaults(false);d.kind=m[1];d.length=Math.max(+m[2],+m[3])/10;d.width=Math.min(+m[2],+m[3])/10;d.qty=+m[4];
 d.density=d.kind==='compact'?1470:1390;
 if(+m[5])d.thickness=+m[5]/10;else d.thickness=d.kind==='compact'?12:.8;
 if(d.kind==='hpl')d.pieces=250;
 return normalize(d)
}
function quote(raw){
 const d=normalize(raw);
 return '#freight1='+[d.kind,Math.round(d.length*10),Math.round(d.width*10),Math.round(d.thickness*100),d.qty].join('.')
}
host.Freight={formats,types,stock,currencies,spec,shipSpec,defaults,normalize,number,calculate,encode,decode,fromCut,quote};
if(typeof module!=='undefined')module.exports=host.Freight
})(globalThis);
