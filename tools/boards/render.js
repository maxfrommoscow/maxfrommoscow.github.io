(function(host){'use strict';
function pdf(images,annotations){
  const parts=[],offsets=[0],enc=new TextEncoder();let total=0;
  const add=chunk=>{if(typeof chunk==='string')chunk=enc.encode(chunk);parts.push(chunk);total+=chunk.byteLength};
  const obj=(n,body)=>{offsets[n]=total;add(n+' 0 obj\n'+body)};
  add('%PDF-1.4\n%Rushil\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  obj(2,'<< /Type /Pages /Count '+images.length+' /Kids ['+images.map((_,i)=>3+3*i+' 0 R').join(' ')+'] >>\nendobj\n');
  images.forEach((im,i)=>{
    const n=3+3*i,op='q 595 0 0 842 0 0 cm /A Do Q\n';
    const links=annotations[i].map(([x,y,w,h,uri])=>{
      const scale=(n,limit,print)=>Math.round(n*print/limit);
      const rect=[scale(x,794,595),842-scale(y+h,1123,842),scale(x+w,794,595),842-scale(y,1123,842)];
      const url=Array.from(enc.encode(uri),b=>b.toString(16).padStart(2,'0')).join('');
      return '<< /Type /Annot /Subtype /Link /Rect ['+rect.join(' ')+'] /Border [0 0 0] /A << /S /URI /URI <'+url+'> >> >>'
    }).join(' ');
    obj(n,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Annots ['+links+'] /Resources << /XObject << /A '+(n+2)+' 0 R >> >> /Contents '+(n+1)+' 0 R >>\nendobj\n');
    obj(n+1,'<< /Length '+op.length+' >>\nstream\n'+op+'endstream\nendobj\n');
    obj(n+2,'<< /Type /XObject /Subtype /Image /Width 1588 /Height 2246 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+im.length+' >>\nstream\n');
    add(im);add('\nendstream\nendobj\n')
  });
  const start=total;add('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');
  offsets.slice(1).forEach(n=>add(String(n).padStart(10,'0')+' 00000 n \n'));
  add('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+start+'\n%%EOF\n');
  return new Blob(parts,{type:'application/pdf'})
}
async function make(d,f,t,url,kind,links={}){
 const png=kind==='png',width=png?1000:794,height=png?1000:1123;
 const cvs=document.createElement('canvas');cvs.width=width*2;cvs.height=height*2;
 const c=cvs.getContext('2d');c.scale(2,2);
 const paper='#fcfbf7',ink='#191d1b',gray='#5a615d',line='#ccd0c9',green='#24543f',red='#cd2625',pad=43,content=width-2*pad;
 const pages=[], images=new Map(),annotations=[];
 function link(x,y,w,h,uri){
   if(!png&&uri&&/^https?:\/\//.test(uri))annotations.at(-1).push([x,y,w,h,uri])
 }
 function rect(x,y,w,h,fill){c.fillStyle=fill;c.fillRect(x,y,w,h)}
 function txt(s,x,y,size,w,weight=400,color=ink,family='Inter'){
  c.font=weight+' '+size+'px '+family+', sans-serif';c.textBaseline='top';c.fillStyle=color;
  c.fillText(String(s),x,y,w)
 }
 function paragraph(s,x,y,size,w,maxLines,color=gray){
  if(!s)return;
  const lines=[];let current='';
  const chars=Array.from(s.replace(/\s+/g,' '));
  c.font='400 '+size+'px Inter, sans-serif';
  let i=0;
  while(i<chars.length){
   const next=current+chars[i];
   if(c.measureText(next).width>w&&current&&lines.length<maxLines-1){
    const j=current.lastIndexOf(' ');
    if(j>=current.length*.52){lines.push(current.slice(0,j));current=current.slice(j+1)}
    else{lines.push(current);current=''}
   }else{current=next;i++}
  }
  if(current)lines.push(current);
  lines.forEach((v,n)=>txt(v,x,y+n*size*1.35,size,w,400,color))
 }
 function draw(im,x,y,w,h){
  const k=Math.max(w/im.naturalWidth,h/im.naturalHeight),a=w/k,b=h/k;
  c.drawImage(im,(im.naturalWidth-a)/2,(im.naturalHeight-b)/2,a,b,x,y,w,h)
 }
 function start(n,count){
  annotations.push([]);rect(0,0,width,height,paper);let sx=pad;
  if(images.has('logo')){
   const logo=images.get('logo'),k=Math.min(105/logo.naturalWidth,46/logo.naturalHeight);
   c.drawImage(logo,pad,29+(46-k*logo.naturalHeight)/2,k*logo.naturalWidth,k*logo.naturalHeight);
   sx+=k*logo.naturalWidth+13
  }
  txt(d.studio||'Rushil Decor',sx,42,18,width-sx-pad-230,700);
  txt((n?'0'+n+' / 0'+count+'    ':'')+t.palette,width-pad-183,45,13,183,700,gray);
  rect(pad,87,content,1,line);
  txt(d.title,pad,107,png?44:34,content,700,ink,'Manrope');
  if(!png)paragraph(d.note,pad,158,13,content,4);
  rect(pad,height-82,content,1,line);rect(pad,height-60,8,8,red);
  txt('RUSHIL DECOR    /    rushil.eu',pad+17,height-64,13,284,700);
  if(!png)txt(d.email,pad+226,height-64,12,links.live?310:460,400,gray);
  if(!png&&links.live){
   const x=width-pad-149,y=height-76;
   rect(x,y,149,32,green);
   txt(t.online+'  ↗',x+11,y+9,12.5,127,700,'#fff');
   link(x,y,149,32,links.live)
  }
  paragraph(t.disclaimer,pad,height-40,10.5,content,2)
 }
 function status(a){
   return f?[f.chosen.includes(a.code)?t.chosen:'',f.liked.includes(a.code)?'♥ '+t.like:''].filter(Boolean).join('   ·   '):''
 }
 const getBlob=(mime,q)=>new Promise((resolve,reject)=>cvs.toBlob(b=>b?resolve(b):reject(Error()),mime,q));
 async function push(){pages.push(new Uint8Array(await (await getBlob('image/jpeg',.92)).arrayBuffer()))}
 async function fetchPic(src){
   if(!src)throw Error('Missing swatch');
   const im=new Image();im.src=src;await im.decode();return im
 }
 if(document.fonts){
  await Promise.all(['700 32px Manrope','400 12px Inter','700 18px Inter'].map(s=>document.fonts.load(s).catch(()=>{})))
 }
 if(d.logo)images.set('logo',await fetchPic(d.logo));
 // Prefer the existing catalogue preview to avoid keeping twelve full sheets in memory.
 await Promise.all(d.items.map(async a=>images.set(a.code,await fetchPic(url(a.code)))));
 if(png){
  start(0,1);
  const N=d.items.length,cols=N===1?1:N===2||N===4?2:N<=9?3:4,rows=Math.ceil(N/cols);
  const w=(content-17*(cols-1))/cols,h=726/rows;
  d.items.forEach((a,i)=>{
   const x=pad+i%cols*(w+17),y=175+Math.floor(i/cols)*h,rec=Board.index.get(a.code);
   draw(images.get(a.code),x,y,w,h-80);
   txt(a.code+'  /  '+(a.zone||t.palette),x,y+h-69,13,w,400,gray);
   txt(rec.name,x,y+h-49,19,w,700);
   if(status(a))txt(status(a),x,y+h-24,12,w,700,green)
  });
  return getBlob('image/png')
 }
 const mats=Math.ceil(d.items.length/4),total=mats+(f?Math.ceil(d.items.length/5):0);
 for(let i=0;i<mats;i++){
  start(i+1,total);
  const a=d.items.slice(i*4,i*4+4);
  const cols=a.length===1?1:2,rows=a.length<=2?1:2,w=(content-(cols-1)*23)/cols,dh=786/rows;
  a.forEach((item,k)=>{
   const x=pad+k%cols*(w+23),y=241+Math.floor(k/cols)*dh,bh=dh-148,rec=Board.index.get(item.code);
   draw(images.get(item.code),x,y,w,bh);
   if(links.detailBase)link(x,y,w,bh+63,links.detailBase+rec.slug+'/');
   txt(item.code+'    /    '+(item.zone||t.palette),x,y+bh+13,13,w,700,gray);
   txt(rec.name,x,y+bh+36,21,w,700,ink,'Manrope');
   paragraph(item.text,x,y+bh+69,12,w,3);
   if(status(item))txt(status(item),x,y+bh+(item.text?120:72),12,w,700,green)
  });
  await push()
 }
 if(f){
  for(let page=0;page<total-mats;page++){
   start(mats+page+1,total);txt(t.answer,pad,240,23,content,700);
   paragraph(f.note,pad,281,13,content,6);
   d.items.slice(page*5,page*5+5).forEach((a,i)=>{
    const y=402+i*124;
    rect(pad,y-10,content,1,line);draw(images.get(a.code),pad,y,89,92);
    txt(a.code+'   '+Board.index.get(a.code).name,pad+110,y,15,340,700);
    txt(status(a),pad+465,y,13,242,700,green);
    txt(a.zone,pad+110,y+23,12,590,700,gray);
    paragraph(f.comments[a.code],pad+110,y+43,12.5,590,4,ink)
   });await push()
  }
 }
 cvs.width=cvs.height=1;
 return pdf(pages,annotations)
}
host.BoardRender={make}
})(globalThis);
