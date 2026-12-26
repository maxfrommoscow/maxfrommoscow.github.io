/* Rushil Cut Planner 1.0. All coordinates and distances are integers in tenths of a mm.
   Input arrays: [label, length, width, qty, orientation] and [length, width, optional price/m²].
   A job describes one material and one thickness. No mixed-stock pooling. */
(function(host){
'use strict';
const formats=[[3050,1300],[4200,1300],[2800,1300],[3660,1830],[4330,1830],[3050,650],[4200,650]];
const mats=['hpl','compact','mdf','chip','ply','osb','other'];
const currencies=['EUR','PLN','USD','GBP','CZK','SEK','NOK','DKK','CHF','RON','RUB','UAH','TRY','INR','ILS'];
function fail(key,at=''){throw Object.assign(new Error(key),{key,at})}
const str=x=>String(x??'').trim();
function number(x,dec,min,max,at){
  if(typeof x!=='string'&&typeof x!=='number')fail('invalid',at);
  const s=str(x).replace(',','.');
  if(!/^\d{1,8}(\.\d{1,2})?$/.test(s)||(s.split('.')[1]||'').length>dec||+s<min||+s>max)fail('invalid',at);
  return Math.round(+s*10**dec)
}
const dim=(x,a)=>number(x,1,1,20000,a);
const name=(x,max,at)=>{
  if(typeof x!=='string'||x.length>max||/[\0-\x1f\x7F\u202A-\u202E\u2066-\u2069]/.test(x))fail('invalid',at);
  return x.trim()
};
const price=(x,a)=>str(x)===''?null:number(x,2,0,999999,a);
function normalize(p){
  if(!p||p.v!==1||!mats.includes(p.mat)||!currencies.includes(p.money))fail('badFile');
  if(!Array.isArray(p.parts)||!p.parts.length||p.parts.length>60)fail('limits');
  if(!Array.isArray(p.stock)||p.stock.length<1||p.stock.length>8)fail('stockLimit');
  let qty=0,net=0;
  const title=name(p.name,60,'name'),kerf=number(p.kerf,1,0,30,'kerf'),trim=number(p.trim,1,0,500,'trim');
  const thick=str(p.thick)===''?null:number(p.thick,1,.1,500,'thick');
  const rate=price(p.price,'price');
  const parts=p.parts.map((a,i)=>{
    const at='p'+i;
    if(!Array.isArray(a)||a.length!==5||!['R','L','W'].includes(a[4]))fail('invalid',at);
    const label=name(a[0],42,at+'n'),w=dim(a[1],at+'x'),h=dim(a[2],at+'y'),n=number(a[3],0,1,500,at+'q');
    qty+=n;net+=w*h*n;
    return {i,label,w,h,n,dir:a[4]}
  });
  if(qty>500)fail('limits');
  const ids=new Set();
  const stock=p.stock.map((a,i)=>{
    const at='s'+i;
    if(!Array.isArray(a)||a.length!==3)fail('invalid',at);
    const w=dim(a[0],at+'x'),h=dim(a[1],at+'y'),cost=price(a[2],at+'p')??rate;
    const id=w+'x'+h;
    if(ids.has(id))fail('duplicate',at+'x');ids.add(id);
    return {w,h,i,cost,id,check:[[36600,18300],[43300,18300]].some(([x,y])=>Math.max(w,h)===x&&Math.min(w,h)===y)}
  });
  return {title,mat:p.mat,money:p.money,parts,qty,stock,rate,net,kerf,trim,thick}
}
function orientations(p){
  const a=[];
  if(p.dir!=='W')a.push({i:p.i,w:p.w,h:p.h,r:false});
  if(p.dir==='W'||(p.dir==='R'&&p.w!==p.h))a.push({i:p.i,w:p.h,h:p.w,r:true});
  return a
}
const area=a=>a.w*a.h;
const orders=[a=>area(a),a=>Math.max(a.w,a.h),a=>Math.min(a.w,a.h),a=>a.w,a=>a.h,a=>a.w+a.h];
function pass(items,s,k,t,split,fit,cap){
  const sheets=[];
  let rest=items;
  while(rest.length){
    if(sheets.length>=cap)return null;
    const sheet={free:[{x:t,y:t,w:s.w-2*t,h:s.h-2*t}],pieces:[],cuts:[],loss:0};
    const {free,pieces,cuts}=sheet, left=[];
    for(const options of rest){
      let win=-1,pt,best=Infinity,vertical;
      for(let j=0;j<free.length;j++){
        const f=free[j];
        for(const a of options){
          const dx=f.w-a.w,dy=f.h-a.h;
          if(dx<0||dy<0)continue;
          const vx=Math.max(0,dx-k),vy=Math.max(0,dy-k);
          const bigX=Math.max(vx*f.h,vy*a.w),bigY=Math.max(vy*f.w,vx*a.h);
          const v=split===0?bigX>=bigY:split===1?bigX<bigY:split===2;
          const score=fit===0?(Math.min(dx,dy)*300000+Math.max(dx,dy)):
            fit===1?area(f)-area(a)+Math.min(dx,dy)/300000:
            (f.y+a.h)*300000+f.x+dx/300000;
          if(score<best){win=j;pt=a;best=score;vertical=v}
        }
      }
      if(win<0){left.push(options);continue}
      const f=free.splice(win,1)[0],{x,y}=f;
      pieces.push({...pt,x,y});
      let w=f.w,h=f.h;
      // These guillotine cuts are executable in array order. x, y = parent origin.
      // A boundary that is already an exact fit needs no cut.
      function cut(alongX){
        const d=alongX?w-pt.w:h-pt.h;
        if(!d)return;
        const loss=Math.min(k,d),span=alongX?h:w;
        const offset=alongX?pt.w:pt.h;
        cuts.push({x,y,w,h,axis:alongX?'X':'Y',offset,span,loss});
        sheet.loss+=loss*span;
        if(d>k)free.push(alongX?{x:x+pt.w+k,y,w:d-k,h}:{x,y:y+pt.h+k,w,h:d-k});
        if(alongX)w=pt.w;else h=pt.h
      }
      cut(vertical);cut(!vertical)
    }
    if(!pieces.length)throw Error('no progress');
    sheet.free.sort((a,b)=>area(b)-area(a));
    sheet.net=pieces.reduce((v,p)=>v+area(p),0);
    sheet.rem=free.reduce((v,p)=>v+area(p),0);
    if(sheet.net+sheet.rem+sheet.loss!==(s.w-2*t)*(s.h-2*t))throw Error('area');
    sheets.push(sheet);rest=left
  }
  return sheets
}
function solve(job,s){
  const {parts,kerf:k,trim:t,net}=job, uw=s.w-2*t,uh=s.h-2*t;
  const impossible=parts.filter(p=>!orientations(p).some(o=>o.w<=uw&&o.h<=uh)).map(p=>p.i);
  if(impossible.length)return {...s,impossible};
  const lower=Math.ceil(net/(uw*uh));
  let best=null,plans=0;
  const seen=new Set();
  for(const order of orders){
    const sequence=parts.slice().sort((a,b)=>order(b)-order(a)||area(b)-area(a)||a.i-b.i);
    const signature=sequence.map(p=>p.i).join(',');
    if(seen.has(signature))continue;
    seen.add(signature);
    const items=sequence.flatMap(p=>Array(p.n).fill(orientations(p)));
    for(let split=0;split<4;split++)for(let fit=0;fit<3;fit++){
      const sheets=pass(items,s,k,t,split,fit,best?.count??Infinity);
      plans++;
      if(!sheets)continue;
      let largest=0,maxRect=null,loss=0,count=sheets.length,lines=0;
      for(const sh of sheets){
        lines+=sh.cuts.length;loss+=sh.loss;
        const top=sh.free[0];
        if(top&&area(top)>largest){largest=area(top);maxRect=top}
      }
      if(!best||count<best.count||(count===best.count&&(largest>best.largest||
        (largest===best.largest&&(lines<best.lines||lines===best.lines&&loss<best.loss))))){
        best={count,largest,maxRect,sheets,lines,loss}
      }
    }
  }
  const gross=best.count*area(s),edge=best.count*(area(s)-uw*uh);
  const cents=s.cost==null?null:Number((BigInt(s.cost)*BigInt(gross)+50000000n)/100000000n);
  return {...s,...best,gross,edge,net,free:gross-net-edge-best.loss,unused:gross-net,ratio:net/gross,cents,lower,plans}
}
function compute(raw){
  const job=normalize(raw);
  const rows=job.stock.map(s=>solve(job,s));
  const ok=rows.filter(s=>!s.impossible);
  const priced=!!ok.length&&ok.every(r=>r.cents!==null);
  const ranking=ok.slice().sort((a,b)=>(priced?a.cents-b.cents:0)||a.gross-b.gross||a.count-b.count||b.largest-a.largest||a.i-b.i);
  return {job,rows,priced,best:ranking[0]?.i??-1}
}
// Versioned links contain only material category, dimensions, quantities and settings.
// No project name, row labels, prices or currency. No remote storage.
function encode(p,pick){
  const j=normalize(p),b=n=>n.toString(36);
  return ['c1',j.mat,b(j.kerf),b(j.trim),b(j.thick||0),b(pick||0),j.stock.map(s=>b(s.w)+'-'+b(s.h)).join('_'),
    j.parts.map(a=>[b(a.w),b(a.h),b(a.n),a.dir].join('-')).join('_')].join('.')
}
function decode(code){
  if(typeof code!=='string'||code.length>1700||!/^[a-zA-Z0-9._-]+$/.test(code))fail('badFile');
  const ar=code.split('.');
  if(ar.length!==8||ar[0]!=='c1')fail('badFile');
  function d(s){if(!/^[a-z0-9]{1,5}$/.test(s))fail('badFile');return parseInt(s,36)}
  const m=s=>d(s)/10;
  const pick=d(ar[5]);
  const p={v:1,mat:ar[1],name:'',thick:m(ar[4])||'',kerf:m(ar[2]),trim:m(ar[3]),money:'EUR',price:'',
    stock:ar[6].split('_').map(s=>{const [w,h]=s.split('-');return [m(w),m(h),'']}),
    parts:ar[7].split('_').map(s=>{const [w,h,n,o]=s.split('-');return ['',m(w),m(h),d(n),o]})};
  if(pick>=p.stock.length||encode(p,pick)!==code)fail('badFile');
  return {p,pick}
}
// UTF-8. Delimited text or spreadsheet paste. Optional header, 3/4/5 columns.
function csvIn(text){
  if(typeof text!=='string'||text.length>64000)fail('badCSV');
  const lines=text.replace(/^\uFEFF/,'').split(/\r\n?|\n/).filter(s=>s.trim());
  if(!lines.length||lines.length>61)fail('badCSV');
  const sep=lines[0].includes('\t')?'\t':lines[0].includes(';')?';':',';
  const result=[];
  for(const [idx,line] of lines.entries()){
    let a=[],s='',q=false;
    for(let i=0;i<line.length;i++){
      const c=line[i];
      if(c==='"'){if(q&&line[i+1]==='"'){s+='"';i++}else q=!q}
      else if(c===sep&&!q){a.push(s.trim());s=''}else s+=c
    }
    if(q)fail('badCSV');a.push(s.trim());
    if(idx===0&&/^(part|name|label|length|деталь|название|длина|id|l)$/i.test(a[0])&&a.some(v=>/^(qty|quantity|count|количество|кол-во|n)$/i.test(v)))continue;
    if(a.length===3||(a.length===4&&/^[RLW]$/i.test(a[3])))a.unshift('');
    if(a.length===4)a.push('R');
    if(a.length!==5)fail('badCSV');
    a[4]=a[4].toUpperCase()||'R';
    result.push(a)
  }
  if(!result.length)fail('badCSV');return result
}
function csvOut(a){
  return '\uFEFF'+a.map(row=>row.map(v=>{
    let s=String(v??'').replace(/[\r\n\t]/g,' ');
    if(/^\s*[=+@-]/.test(s))s="'"+s;
    return '"'+s.replace(/"/g,'""')+'"'
  }).join(';')).join('\r\n')
}
const api={compute,normalize,formats,mats,currencies,encode,decode,csvIn,csvOut};
host.CutPlan=api;if(typeof module!=='undefined')module.exports=api
})(globalThis);
