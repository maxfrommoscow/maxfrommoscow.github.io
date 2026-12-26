/* Rendering is shared by the interactive map and printable PDF. */
(function(host){
'use strict';
const t=host.CutWords,l=document.documentElement.lang;
const colors=['#9fbea9','#adc8e3','#e6bb8f','#ccbddd','#c6d28f','#ebada1','#95c9c7','#dbccaa'];
const fmt=(x,n=1,minimumFractionDigits=0)=>x.toLocaleString(l,{maximumFractionDigits:n,minimumFractionDigits});
const dim=v=>fmt(v/10),size=a=>dim(a.w)+' × '+dim(a.h);
const sqm=v=>fmt(v/1e8,v&&v<1e6?5:3)+' m²',pct=f=>fmt(100*f,1)+'%';
const money=(c,j)=>c==null?'—':fmt(c/100,2,2)+' '+j.money;
const code=i=>String(i+1).padStart(2,'0');
function map(c,s,j,sh,x,y,w,h,focus=-1){
  const k=Math.min(w/s.w,h/s.h),W=s.w*k,H=s.h*k;
  x+=(w-W)/2;y+=(h-H)/2;
  c.save();
  c.translate(x,y);
  c.fillStyle='#455059';c.fillRect(0,0,W,H);
  c.fillStyle='#e7e7e1';c.strokeStyle='#c1c4bd';c.lineWidth=1;
  for(const a of sh.free){
    const X=a.x*k,Y=a.y*k,b=a.w*k,d=a.h*k;
    c.save();c.beginPath();c.rect(X,Y,b,d);c.clip();c.fillRect(X,Y,b,d);
    c.beginPath();for(let i=-d;i<b;i+=8){c.moveTo(X+i,Y+d);c.lineTo(X+i+d,Y)}c.stroke();
    if(b>94&&d>36){
      c.textBaseline='middle';c.textAlign='center';c.font='500 12px Inter, sans-serif';
      const txt=size(a),tw=Math.min(b-8,c.measureText(txt).width+14);
      c.fillRect(X+(b-tw)/2,Y+d/2-11,tw,22);c.fillStyle='#4d5852';c.fillText(txt,X+b/2,Y+d/2,tw-7)
    }
    c.restore()
  }
  for(const a of sh.pieces){
    const X=a.x*k,Y=a.y*k,b=a.w*k,d=a.h*k;
    c.save();c.beginPath();c.rect(X,Y,b,d);c.clip();
    if(focus>=0&&a.i!==focus)c.globalAlpha=.35;
    c.fillStyle=colors[a.i%colors.length];c.fillRect(X,Y,b,d);
    c.strokeStyle=focus===a.i?'#972223':'#35413f';c.lineWidth=focus===a.i?4:1.15;c.strokeRect(X,Y,b,d);
    c.translate(X+b/2,Y+d/2);
    if(b<d*.92)c.rotate(-Math.PI/2);
    const long=Math.max(b,d),short=Math.min(b,d);
    c.textAlign='center';c.textBaseline='middle';c.fillStyle='#172521';
    if(long>=21&&short>=11){
      const big=long>=79&&short>40;
      c.font='700 '+Math.min(17,short*.53)+'px Inter,sans-serif';
      c.fillText(code(a.i)+(a.r?' ↻':''),0,big?-8:0,long-5);
      if(big){c.font='400 12px Inter,sans-serif';c.fillText(size(a),0,11,long-10)}
    }
    c.restore()
  }
  c.strokeStyle='#263531';c.lineWidth=1;c.strokeRect(0,0,W,H);
  c.font='700 12px Inter,sans-serif';c.fillStyle='#424946';c.textBaseline='middle';c.textAlign='center';
  c.fillText(dim(s.w)+' mm →',W/2,-15);c.rotate(-Math.PI/2);c.fillText(dim(s.h)+' mm',-H/2,-15);
  c.restore()
}
const mat=j=>({hpl:'HPL',compact:'Compact HPL',ply:t.ply,mdf:'MDF',chip:t.chip,osb:'OSB',other:t.other})[j.mat];
const description=j=>mat(j)+(j.thick?' · '+dim(j.thick)+' mm':'');
const cuts=sh=>sh.cuts.map((a,i)=>[i+1,dim(a.x),dim(a.y),size(a),a.axis,dim(a.offset),dim(a.span)]);
const cutCols=['#','X','Y',t.parent,t.axis,t.offset,t.span];
const positions=sh=>sh.pieces.map(a=>[code(a.i),dim(a.x),dim(a.y),dim(a.w),dim(a.h),a.r?'90°':'0°']);
const posCols=[t.part,'X','Y',t.length,t.width,'°'];
// Assemble a minimal A4 PDF of high-resolution report pages. No network or font service.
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
function groups(s){
  const a=[];
  for(const [i,sh] of s.sheets.entries()){
    const sig=JSON.stringify([sh.pieces,sh.cuts]);
    if(a.length&&a.at(-1).sig===sig)a.at(-1).end=i;
    else a.push({start:i,end:i,sig,sh})
  }
  return a
}
async function report(data,s,withPrice,progress){
  const j=data.job,gs=groups(s),pages=[];
  const cv=document.createElement('canvas');cv.width=1588;cv.height=2246;
  const c=cv.getContext('2d');c.scale(2,2);
  if(document.fonts)await document.fonts.ready;
  const black='#151719',gray='#515961',red='#cb2728';
  function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
  function write(txt,x,y,sz,width,weight=400,col=black){
    c.fillStyle=col;c.font=weight+' '+sz+'px Inter, sans-serif';c.textBaseline='middle';c.textAlign='left';
    c.fillText(String(txt),x,y,width)
  }
  function para(text,y){
    c.font='400 13px Inter,sans-serif';
    let line='';
    for(const word of text.split(' ')){
      const next=line?line+' '+word:word;
      if(line&&c.measureText(next).width>710){write(line,38,y,13,714,400,gray);y+=18;line=word}else line=next
    }
    write(line,38,y,13,714,400,gray);return y+23
  }
  function start(sub){
    rect(0,0,794,1123,'#fff');rect(38,33,12,12,red);
    write('RUSHIL DECOR    /    CUT PLANNER',60,40,13,390,700);
    write(new Date().toLocaleDateString(l)+'     ·     '+(pages.length+1),616,40,12,145,400,gray);
    write(sub,38,86,26,716,700);
    write([j.title,description(j),t.kerf+' '+dim(j.kerf)+' mm',t.trim+' '+dim(j.trim)+' mm',size(s)+' mm'].filter(Boolean).join('     /     '),38,123,14,716,400,gray);
    rect(38,1044,718,1,'#c6cacb');
    write(t.estimate,38,1064,12,718,400,gray);write('www.rushil.eu/tools/cut-planner/'+l+'/',38,1090,12,420,700);
    write(s.check?t.check:'mm    /    m²',520,1090,12,231,700,red)
  }
  async function finish(){
    if(pages.length>=60)throw Object.assign(Error(),{key:'limitPDF'});
    const b=await new Promise(r=>cv.toBlob(r,'image/jpeg',.91));if(!b)throw Error('JPEG');
    pages.push(new Uint8Array(await b.arrayBuffer()));progress?.(pages.length)
  }
  function table(y,cols,rows,weights){
    const unit=718/weights.reduce((a,b)=>a+b,0);
    for(const [i,row] of [cols,...rows].entries()){
      if(i===0||i%2===0)rect(38,y,718,25,i===0?black:'#f0f2f1');
      let x=38;
      row.forEach((v,u)=>{const w=weights[u]*unit;write(v,x+6,y+13,12.5,w-12,i===0?700:400,i===0?'#fff':black);x+=w});
      y+=25
    }
    return y
  }
  start(t.layout+'   /   '+t.details);
  const items=[[t.sheets,s.count],[t.total,sqm(s.gross)],[t.yield,pct(s.ratio)],[withPrice?t.cost:t.free,withPrice?money(s.cents,j):sqm(s.free)]];
  items.forEach(([a,b],i)=>{write(a,38+i*181,170,13,170,400,gray);write(b,38+i*181,196,20,169,700)});
  write(t.compare,38,246,18,710,700);
  let y=table(267,[t.stock,t.sheets,t.total,t.yield,...(withPrice?[t.price,t.cost]:[])],data.rows.map(r=>[
    (s.i===r.i?'> ':'')+size(r)+(r.check?' *':''),...(r.impossible?[t.noFit]:[r.count,sqm(r.gross),pct(r.ratio),...(withPrice?[money(r.cost,j),money(r.cents,j)]:[])])]),[27,14,18,13,...(withPrice?[16,20]:[])]);
  if(data.rows.some(r=>r.check))write('* '+t.check,38,y+16,12,710,700,red);
  y+=60;write(t.parts+'  ·  '+j.qty,38,y,18,708,700);y+=21;
  const partRows=j.parts.map(a=>[code(a.i),a.label||t.part+' '+code(a.i),size(a),a.n,a.dir,...(withPrice?[money(s.cents* a.w*a.h/j.net,j)]:[])]);
  while(partRows.length){
    const cap=Math.floor((946-y)/25)-1;
    const end=table(y,['#',t.part,'mm',t.qty,t.grain,...(withPrice?[t.unit]:[])],partRows.splice(0,cap),[6,34,19,10,12,...(withPrice?[19]:[])]);
    if(!partRows.length&&end<805){
      const values=[[t.net,sqm(j.net)],[t.free,sqm(s.free)],[t.loss,sqm(s.loss)],[t.largest,s.maxRect?size(s.maxRect)+' mm':'—']];
      let left=38;
      for(const [label,value] of values){write(label,left,end+39,12,165,400,gray);write(value,left,end+62,15,168,700);left+=181}
      para(t.grainInfo,end+100)
    }
    if(withPrice)para(t.costHelp,967);
    await finish();if(partRows.length){start(t.parts);y=155}
  }
  for(const g of gs){
    const sh=g.sh,sub=t.sheet+' '+(g.start+1)+(g.start!==g.end?'–'+(g.end+1):'')+' / '+s.count+'    ·    '+size(s)+' mm';
    start(sub);map(c,s,j,sh,70,181,678,345);
    write([t.net+' '+sqm(sh.net),t.free+' '+sqm(sh.rem),t.loss+' '+sqm(s.w*s.h-sh.net-sh.rem)].join('    /    '),38,563,14,718,700);
    let at=598;
    for(const [title,cols,rows,ws] of [[t.position,posCols,positions(sh),[16,16,16,20,20,12]],[t.cuts,cutCols,cuts(sh),[7,12,12,25,11,15,18]]]){
      while(rows.length){
        if(at>880){await finish();start(sub);at=151}
        write(title+'   /   mm',38,at,16,710,700);at+=20;
        if(title===t.cuts)at=para(t.cutHelp,at);
        at=table(at,cols,rows.splice(0,Math.floor((1036-at)/25)-1),ws)+27
      }
    }
    await finish()
  }
  cv.width=cv.height=1;
  return pdf(pages)
}
host.CutReport={colors,dim,fmt,size,sqm,pct,money,code,map,mat,description,cuts,cutCols,positions,posCols,report,groups}
})(globalThis);
