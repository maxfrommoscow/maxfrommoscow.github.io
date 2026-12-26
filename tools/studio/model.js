(function(host){
'use strict';
const fields={
 facade:[['width',6000,'Ширина стены','Wall width'],['height',3000,'Высота','Height'],['cols',5,'Колонок','Columns'],['rows',2,'Рядов','Rows'],['gap',8,'Внутренний шов','Internal gap'],['thick',6,'Толщина','Thickness']],
 wc:[['n',4,'Кабин','Cubicles'],['height',1850,'Высота','Height'],['depth',1500,'Глубина','Depth'],['width',650,'Ширина двери','Door width'],['post',180,'Ширина стойки','Post width'],['ends',1,'Открытых торцов (0–2)','Open ends (0–2)'],['thick',12,'Толщина','Thickness']],
 locker:[['n',5,'Отдельных шкафов','Separate units'],['height',1800,'Высота корпуса','Body height'],['width',380,'Ширина','Width'],['depth',450,'Глубина корпуса','Body depth'],['shelves',2,'Полок на шкаф','Shelves per unit'],['gap',3,'Зазор двери с края','Door reveal per side'],['thick',12,'Толщина','Thickness']],
 top:[['n',4,'Столешниц','Worktops'],['length',2400,'Длина','Length'],['depth',600,'Глубина','Depth'],['up',100,'Бортик, 0 без бортика','Upstand, 0 to omit'],['thick',12,'Толщина','Thickness']],
 weight:[['length',2440,'Длина','Length'],['width',1220,'Ширина','Width'],['thick',12,'Толщина','Thickness'],['density',1470,'Плотность, кг/м³','Density, kg/m³'],['pieces',30,'Листов на палете','Sheets per pallet'],['wrap',40,'Тара, кг','Packaging, kg']],
 delivered:[['length',2440,'Длина','Length'],['width',1220,'Ширина','Width'],['qty',300,'Листов','Sheets'],['unit',0/* Rushil.eu: no product price in the public example (was 18) */,'Цена, €/м²','Price, €/m²'],['ship',1500,'Доставка, €','Freight, €'],['fees',250,'Прочие расходы, €','Other costs, €']]
};
function calculate(k,v,ru=false){
 const fail=()=>{throw Error('dimensions')};
 for(const [key] of fields[k]){
  const n=v[key],dec=['thick','wrap','fees','unit','ship'].includes(key);
  if(!Number.isFinite(n)||(!dec&&!Number.isInteger(n))||(dec&&!Number.isInteger(Math.round(n*1e8)/1e6))||n>1e6||n<(['ends','gap','shelves','up','wrap','fees','ship','unit'].includes(key)?0:0.1))fail()
 }
 if(k==='weight'){
  const d={...host.Freight.defaults(),length:v.length,width:v.width,thickness:v.thick,density:v.density,pieces:v.pieces,qty:v.pieces,wrap:v.wrap};
  return {d,p:host.Freight.calculate(d).p}
 }
 if(k==='delivered'){
  const m2=v.length*v.width*v.qty/1e6,net=v.unit*m2+v.ship+v.fees;
  return {m2,net,unit:net/m2}
 }
 const parts=[],add=(s,en,x,y,n)=>{
  if(Math.min(x,y)<1||!Number.isInteger(n)||n<1)fail();
  parts.push([typeof ru==='function'?ru(s,en):ru?s:en,x,y,n,v.lock?'L':'R'])
 };
 const {height:h,width:w,depth:d,n,gap:g,thick:t}=v;
 if(k==='facade'){
  const a=(w-(v.cols-1)*g)/v.cols,b=(h-(v.rows-1)*g)/v.rows;
  const sizes=(s,count)=>{const lo=Math.floor(s*10+1e-8),more=Math.round(s*10*count-lo*count);return [[lo/10,count-more],[(lo+1)/10,more]]};
  for(const [y,m] of sizes(a,v.cols))for(const [x,r] of sizes(b,v.rows))if(m*r)add('Панель','Panel',x,y,m*r)
 }else if(k==='wc'){
  if(v.ends>2)fail();
  add('Дверь','Door',h,w,n);add('Стойка','Post',h,v.post,n+1);
  if(n-1+v.ends)add('Перегородка','Partition',h,d,n-1+v.ends)
 }else if(k==='locker'){
  if(2*t>=Math.min(h,w)||v.shelves*t>=h-2*t)fail();
  add('Боковина','Side',h,d,2*n);add('Верх и низ','Top & base',+(w-2*t).toFixed(1),d,2*n);
  if(v.shelves)add('Полка','Shelf',+(w-2*t).toFixed(1),d,n*v.shelves);
  add('Дверца','Door',h-2*g,w-2*g,n);add('Задник','Back',h,w,n)
 }else if(k==='top'){
  add('Столешница','Worktop',v.length,d,n);if(v.up)add('Бортик','Upstand',v.length,v.up,n)
 }else fail();
 const raw={v:1,mat:'compact',name:k,thick:t,kerf:4,trim:0,money:'EUR',price:'',parts,stock:[[3050,1300,''],[3660,1830,''],[4330,1830,'']]};
 const result=host.CutPlan.compute(raw);
 return {raw,result,net:result.job.net/1e8}
}
// Broad design directions, not measurements of competitors' samples.
const guides={oak:['wood','#bd986f'],walnut:['wood','#76513b'],pale:['wood','#dcd5c9'],smoked:['wood','#463e37'],rock:['stone','#afaca8'],darkrock:['stone','#414140'],greige:['solid','#bcae9c'],white:['solid','#f9f9f9'],black:['solid','#161616'],silver:['solid','#c6c6c6'],grey:['solid','#888888'],ivory:['solid','#ece4d7'],graphite:['solid','#464749']};
function similar(tag,name='',color=''){
 const [family,tone]=guides[tag];
 const hint=/oak/i.test(name)?/oak|eiche/i:/walnut/i.test(name)?/walnut/i:tag==='black'?/black|graphite|carbon|iron grey/i:tag==='white'?/white|pearl|snow/i:null;
 const score=v=>v.delta-(hint&&hint.test(v.name)?(color?1.5:5):0);
 return host.DecorMatch.find(color||tone,family).sort((a,b)=>score(a)-score(b)).slice(0,4)
}
function pairs(id){
 const m=host.DecorMatch,t=m.index.get(id);
 return [t.family==='wood'?'stone':'wood','solid'].map((f,i)=>m.find(i?(t.lab[0]>63?'#4c5151':'#ded6c9'):(f==='wood'?'#ab8669':'#dad7d1'),f).find(v=>v.code!==id).code)
}
host.StudioModel={fields,calculate,similar,pairs,guides};
})(globalThis);

