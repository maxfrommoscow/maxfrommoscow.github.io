/* Paginated client-side export. Raster pages keep the two alphabets portable. */
globalThis.projectPDF=async function(rows,make){
 if(!make)await document.fonts.ready
 let pages=[],c,ctx,y
 function page(){c=make?make(1240,1754):document.createElement('canvas');c.width=1240;c.height=1754;ctx=c.getContext('2d');ctx.fillStyle='#fffcf6';ctx.fillRect(0,0,1240,1754);ctx.fillStyle='#153c34';ctx.fillRect(0,0,1240,112);ctx.fillStyle='#fff';ctx.font='700 28px Manrope,Arial';ctx.fillText('RUSHIL    /    PROJECT FILE',80,70);ctx.fillText(('0'+(pages.length+1)).slice(-2),1110,70);y=145}
 function flush(){let s=atob(c.toDataURL('image/jpeg',.91).split(',')[1]);pages.push(Uint8Array.from(s,z=>z.charCodeAt(0)))}
 page()
 for(let [tag,s] of rows){
 let h=tag==='h',font=h?'700 40px Manrope,Arial':'400 26px Manrope,Arial';ctx.font=font
 if(h){if(y>1460||(y>560&&['Реестр документов','Document register'].includes(s))){flush();page();ctx.font=font}y+=29}
 let part='',lines=[]
 for(let word of s.replace(/\s+/g,' ').split(' ')){
 if(ctx.measureText(part+' '+word).width>1076&&part){lines.push(part);part=''}
 if(ctx.measureText(word).width>1076){for(let ch of word){if(ctx.measureText(part+ch).width>1076){lines.push(part);part=''}part+=ch}}
 else part+=(part?' ':'')+word
 }
 if(part)lines.push(part)
 for(let line of lines){if(y>1605){flush();page();ctx.font=font}y+=h?54:39;ctx.fillStyle=h?'#b74629':'#153c34';ctx.fillText(line,80,y)}y+=h?17:9
 }
 flush()
 let chunks=[],off=0,offsets=[0],add=x=>{let b=typeof x==='string'?new TextEncoder().encode(x):x;off+=b.length;chunks.push(b)}
 const obj=(n,a,data)=>{offsets[n]=off;add(n+' 0 obj\n'+a);if(data){add('\nstream\n');add(data);add('\nendstream')}add('\nendobj\n')}
 add('%PDF-1.4\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>')
 obj(2,'<< /Type /Pages /Count '+pages.length+' /Kids [ '+pages.map((_,i)=>(i*3+3)+' 0 R').join(' ')+' ] >>')
 pages.forEach((b,i)=>{let n=i*3+3,cmd='q 595 0 0 842 0 0 cm /I Do Q'
 obj(n,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /I '+(n+1)+' 0 R >> >> /Contents '+(n+2)+' 0 R >>')
 obj(n+1,'<< /Type /XObject /Subtype /Image /Width 1240 /Height 1754 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+b.length+' >>',b)
 obj(n+2,'<< /Length '+cmd.length+' >>',cmd)})
 let end=off;add('xref\n0 '+offsets.length+'\n0000000000 65535 f \n'+offsets.slice(1).map(x=>String(x).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+end+'\n%%EOF')
 return new Uint8Array(await new Blob(chunks).arrayBuffer())
}
