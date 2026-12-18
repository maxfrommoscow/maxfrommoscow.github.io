(function(host){
'use strict';
const W=3660,H=1830,K=4,area=r=>r.w*r.h;
const jobs=[
  {name:'Кухонный гарнитур',wood:'oak',decor:'Brentwood Oak',code:'8694',
    types:[['Столешница',1200,600,2,true],['Фасад',716,448,4,true],['Боковина',720,560,3,false],['Полка',596,296,6,false]],
    layout:[[0,0,0],[0,0,604],[1,1204,0],[1,1204,452],[1,1204,904],[1,1204,1356],[2,1924,0],[2,1924,564],[2,1924,1128],[3,0,1208],[3,600,1208],[3,0,1508],[3,600,1508],[3,2648,0,true],[3,2648,600,true]]},
  {name:'Домашний офис',wood:'walnut',decor:'Angola Walnut Dark',code:'8530',
    types:[['Столешница',1400,680,2,true],['Экран',1360,412,2,true],['Опора',680,490,6,false],['Полка',680,304,4,false]],
    layout:[[0,0,0],[0,0,684],[1,0,1368],[1,1404,0],[2,1404,416],[2,2088,416],[2,1404,910],[2,2088,910],[2,2772,0],[2,2772,494],[3,1404,1404],[3,2088,1404],[3,2772,988],[3,2772,1296]]},
  {name:'Гардеробная',wood:'ash',decor:'Angola Walnut Light',code:'8528',
    types:[['Боковина',1780,540,3,true],['Дверца',1720,460,2,true],['Полка',850,340,5,false],['Цоколь',1720,88,2,false]],
    layout:[[0,0,0],[0,0,544],[0,0,1088],[1,1784,0],[1,1784,464],[2,1784,928,true],[2,2128,928,true],[2,2472,928,true],[2,2816,928,true],[2,3160,928,true],[3,0,1632],[3,0,1724]]}
];
function part(job,t,rot=false,x=0,y=0){
  const [,a,b,,locked]=job.types[t];rot=!!rot&&!locked;
  return {x,y,t,rot,w:rot?b:a,h:rot?a:b}
}
function valid(p,ps){
  return p.x>=0&&p.y>=0&&p.x+p.w<=W&&p.y+p.h<=H&&ps.every(b=>
    p.x+p.w+K<=b.x||b.x+b.w+K<=p.x||p.y+p.h+K<=b.y||b.y+b.h+K<=p.y)
}
// Maximal empty rectangles, with blade clearance reserved around each placed part.
function subtract(rects,p){
  const ax=p.x-K,bx=p.x+p.w+K,ay=p.y-K,by=p.y+p.h+K,out=[];
  for(const r of rects){
    const {x,y,w,h}=r,rx=x+w,ry=y+h;
    if(rx<=ax||ry<=ay||x>=bx||y>=by){out.push(r);continue}
    if(x<ax)out.push({x,y,w:ax-x,h});
    if(rx>bx)out.push({x:bx,y,w:rx-bx,h});
    if(y<ay)out.push({x,y,w,h:ay-y});
    if(ry>by)out.push({x,y:by,w,h:ry-by});
  }
  return out.filter((a,i)=>!out.some((b,j)=>i!==j&&(area(b)>area(a)||j<i)&&b.x<=a.x&&b.y<=a.y&&b.x+b.w>=a.x+a.w&&b.y+b.h>=a.y+a.h))
}
const spaces=ps=>ps.reduce(subtract,[{x:0,y:0,w:W,h:H}]);
const largest=ps=>spaces(ps).reduce((a,r)=>area(r)>area(a)?r:a,{x:0,y:0,w:0,h:0});
const remaining=(job,ps)=>job.types.map((v,t)=>v[3]-ps.filter(p=>p.t===t).length);
function findSpot(p,ps,point,magnet=65){
  let cost=Infinity,winner=null;
  for(const r of spaces(ps)){
    if(r.w<p.w||r.h<p.h)continue;
    const clamp=(v,l,h)=>Math.min(h,Math.max(l,Math.round(v)));
    const snap=(v,l,h)=>Math.min(v-l,h-v)<=magnet?(v-l<=h-v?l:h):v;
    let x=r.x,y=r.y,xr=x+r.w-p.w,yb=y+r.h-p.h;
    if(point){x=snap(clamp(point.x,x,xr),x,xr);y=snap(clamp(point.y,y,yb),y,yb)}
    const d=point?(point.x-x)**2+(point.y-y)**2:x*H+y;
    if(d<cost){cost=d;winner={...p,x,y}}
  }
  return winner
}
function hint(job,ps){
  const rem=remaining(job,ps),match=(a,b)=>a.t===b.t&&a.x===b.x&&a.y===b.y&&a.rot===b.rot;
  for(let f=0;f<4;f++){
    const plan=job.layout.map(([t,x,y,flip])=>{
      let p=part(job,t,flip,x,y);
      if(f&1)p.x=W-x-p.w;
      if(f&2)p.y=H-y-p.h;
      return p
    });
    if(ps.every(p=>plan.some(a=>match(a,p))))return plan.find(p=>!ps.some(a=>match(a,p)))||null
  }
  // Seek a feasible continuation with bounded backtracking. Prefer the least flexible item.
  let budget=1800;
  function search(holes,left){
    if(left===0)return true;
    if(--budget<0)return null;
    let best=null,options=null,priority=Infinity;
    for(let i=0;i<rem.length;i++){
      if(!rem[i])continue;
      const candidates=[],seen=new Set();
      for(const rot of job.types[i][4]?[false]:[false,true]){
        const p=part(job,i,rot);
        for(const r of holes){
          if(r.w<p.w||r.h<p.h)continue;
          for(const x of [r.x,r.x+r.w-p.w])for(const y of [r.y,r.y+r.h-p.h]){
            const key=[x,y,p.w].join();
            if(seen.has(key))continue;
            seen.add(key);candidates.push({...p,x,y})
          }
        }
      }
      if(!candidates.length)return null;
      const score=candidates.length/Math.sqrt(area(candidates[0]));
      if(score<priority){priority=score;options=candidates;best=i}
    }
    options.sort((a,b)=>a.x-b.x||a.y-b.y);
    for(const move of options){
      rem[best]--;
      const rest=search(subtract(holes,move),left-1);rem[best]++;
      if(rest)return move;
      if(budget<0)break;
    }
    return null
  }
  return search(spaces(ps),rem.reduce((a,b)=>a+b,0))
}

function weekKey(time=Date.now()){
 const now=new Date(time);now.setUTCDate(now.getUTCDate()-(now.getUTCDay()+6)%7);
 return now.toISOString().slice(0,10)
}
const weekNo=w=>Math.floor(Date.parse(w)/604800000);
function weekly(w){
 let seed=weekNo(w),src=jobs[seed%3];
 return {...src,types:src.types.map(([s,x,y,n,l],i)=>[s,x-2*((seed*(2*i+1)+7*i)%19),y-2*((seed*7+3*i)%17),n,l])}
}
function verify(w,layout){
 const j=weekly(w),ps=[];
 if(!Array.isArray(layout)||layout.length!==j.types.reduce((n,a)=>n+a[3],0))return null;
 for(const v of layout){
  if(!Array.isArray(v)||v.length!==4)return null;
  const [t,x,y,r]=v;
  if(![t,x,y].every(Number.isSafeInteger)||!j.types[t]||typeof r!=='boolean'||(r&&j.types[t][4]))return null;
  const piece=part(j,t,r,x,y);
  if(!valid(piece,ps))return null;ps.push(piece)
 }
 if(remaining(j,ps).some(Boolean))return null;
 return area(largest(ps))
}
const pairs=[
 ['kitchen',['9402','8626'],['9322','9356']],['island',['9325','9402'],['9322','8626']],
 ['wc',['8626','9322'],['9402','2068']],['changing',['9356','2068'],['9402','7096']],
 ['facade',['9402','9356'],['8626','9322']],['lockers',['9402','2068'],['8626','7096']]
];
function poll(w){
 const i=weekNo(w),[k,a,b]=pairs[i%pairs.length];
 const options=['9402','9322','8626','9356','7096','2068','7071','1071'];
 const t=options[Math.floor(i/6)%options.length];return [k,[a[0],t===b[1]?a[1]:t],b]
}
host.Weekly={weekKey,weekly,poll,verify,W,H,K,area,largest,part,findSpot,valid,remaining,hint};
if(typeof module!=='undefined')module.exports=host.Weekly;
})(globalThis);

