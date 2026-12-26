(function(host){'use strict';
function pdf(images){
  const parts=[],offsets=[0],enc=new TextEncoder();let total=0;
  const add=chunk=>{if(typeof chunk==='string')chunk=enc.encode(chunk);parts.push(chunk);total+=chunk.byteLength};
  const obj=(n,body)=>{offsets[n]=total;add(n+' 0 obj\n'+body)};
  add('%PDF-1.4\n%Rushil\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  obj(2,'<< /Type /Pages /Count '+images.length+' /Kids ['+images.map((_,i)=>3+3*i+' 0 R').join(' ')+'] >>\nendobj\n');
  images.forEach((im,i)=>{
    const n=3+3*i,op='q 595 0 0 842 0 0 cm /A Do Q\n';
    obj(n,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /A '+(n+2)+' 0 R >> >> /Contents '+(n+1)+' 0 R >>\nendobj\n');
    obj(n+1,'<< /Length '+op.length+' >>\nstream\n'+op+'endstream\nendobj\n');
    obj(n+2,'<< /Type /XObject /Subtype /Image /Width 1588 /Height 2246 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+im.length+' >>\nstream\n');
    add(im);add('\nendstream\nendobj\n')
  });
  const start=total;add('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');
  offsets.slice(1).forEach(n=>add(String(n).padStart(10,'0')+' 00000 n \n'));
  add('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+start+'\n%%EOF\n');
  return new Blob(parts,{type:'application/pdf'})
}
function csv(r){
 const {t}=r;
 const data=[[r.title],[r.example],[r.name],...r.facts,[],[t.compare],...r.chart,[],[t.load],...r.lines,[],[t.limits],...r.options,[],[t.alert],[t.method],['https://www.rushil.eu/tools/freight/']];
 const cell=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
 return new Blob(['\ufeff',data.map(row=>row.map(cell).join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'})
}
async function documentPDF(r){
 const {t}=r,cv=document.createElement('canvas'),pages=[];cv.width=1588;cv.height=2246;
 const c=cv.getContext('2d');c.scale(2,2);
 if(document.fonts)await document.fonts.ready;
 const ink='#192d2e',muted='#515d59',line='#dadeD8',paper='#fbfaf6',white='#fff';
 function box(x,y,w,h,fill){c.fillStyle=fill;c.fillRect(x,y,w,h)}
 function str(s,x,y,size,w,bold=false,color=ink,family='Inter'){
  c.font=(bold?'700 ':'400 ')+size+'px '+family+', sans-serif';c.fillStyle=color;c.textBaseline='top';c.fillText(String(s),x,y,w)
 }
 function para(s,y){
  c.font='400 12.5px Inter, sans-serif';let acc='';
  for(const word of s.split(' ')){
   if(c.measureText(acc+' '+word).width>695){str(acc,47,y,12.5,700,false,muted);y+=18;acc=''}
   acc+=(acc?' ':'')+word
  }
  str(acc,47,y,12.5,700,false,muted);return y+23
 }
 function start(n){
  box(0,0,794,1123,paper);box(46,45,13,13,'#c71d25');
  str('RUSHIL DECOR    /    Freight Planner',69,43,15,450,true);str('0'+n+' / 02',676,43,14,72,true);
  box(46,83,702,1,line);str(r.title,46,103,34,702,true,ink,'Manrope');
  str(r.example||t.plan,46,154,14,703,true,r.example?'#90571b':muted);
  box(46,1050,702,1,line);str('rushil.eu/tools/freight/',46,1068,14,500,true);
  str('RUSHIL DECOR',596,1068,14,152,true,muted)
 }
 async function push(){
  const b=await new Promise(resolve=>cv.toBlob(resolve,'image/jpeg',.92));pages.push(new Uint8Array(await b.arrayBuffer()))
 }
 function table(rows,y,widths){
  rows.forEach((row,i)=>{
   box(46,y,702,38,!i?ink:i%2?white:'#edf0eb');
   let x=46;row.forEach((s,j)=>{str(s,x+9,y+12,12,widths[j]-16,!i||j===0,!i?white:ink);x+=widths[j]});y+=38
  });return y
 }
 start(1);box(46,195,702,67,ink);str(r.name,66,213,25,655,true,white,'Manrope');
 r.facts.forEach(([k,v],i)=>{
  const x=46+i%2*356,y=285+Math.floor(i/2)*45;
  str(k,x,y,12,328,false,muted);str(v,x,y+17,15,332,true);box(x,y+38,339,1,line)
 });
 str(t.compare,46,748,20,700,true);table(r.chart,786,[123,114,105,143,217]);
 para(t.alert,993);await push();
 start(2);str(t.load,46,202,20,700,true);
 let y=table(r.lines,244,[150,120,105,195,132])+26;
 str(t.limits,46,y,20,700,true);y+=40;
 r.options.forEach(([k,v])=>{str(k,46,y,12.5,210,true);str(v,276,y,12.5,471);box(46,y+23,702,1,line);y+=34});
 y=para(t.packHint,y+17);y=para(t.method,y+6);para(t.alert,y+6);
 await push();return pdf(pages)
}
host.FreightReport={csv,pdf:documentPDF}
})(globalThis);
