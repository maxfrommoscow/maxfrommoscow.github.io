/* Static client. No CDN, remote storage, third-party analytics or file upload. */
(()=>{
'use strict';
const E=CutPlan,R=CutReport,t=CutWords,lang=document.documentElement.lang;
const $=id=>document.getElementById(id),all=s=>[...document.querySelectorAll(s)];
const {dim,size,sqm,pct,code,money}=R;
const esc=v=>String(v??'').replace(/[<>"'&]/g,c=>({'<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','&':'&amp;'})[c]);
const opt=(v,txt,sel=false)=>'<option value="'+esc(v)+'"'+(sel?' selected':'')+'>'+esc(txt)+'</option>';
const local=location.protocol==='file:',site=path=>(local?'https://www.rushil.eu':'')+'/'+lang+'/'+path;
const svg=d=>'<svg class="ic" aria-hidden="true" viewBox="0 0 24 24"><path d="'+d+'"/></svg>';
const arrow=svg('M4 12h16m-6-6 6 6-6 6');
const stored='rushil.cut.v1',hand='rushil.cut.switch';
let state=null,mode='',data=null,chosen=0,page=0,highlight=-1,dirty=false,worker=null,rev=0,timer,chosenByUser=null,changed=false;
function event(action){
  document.dispatchEvent(new CustomEvent('rushil:planner',{detail:{action,lang,example:!!mode&&mode!=='shared'}}))
}
function msg(s=''){ $('banner').textContent=s;$('banner').hidden=!s }
const lists={
 wardrobe:()=>[[t.side,1780,540,3,'L'],[t.door,1720,460,2,'L'],[t.shelf,850,340,5,'R'],[t.base,1720,88,2,'R']],
 kitchen:()=>[[t.top,1200,600,2,'L'],[t.front,716,448,4,'L'],[t.side,720,560,3,'R'],[t.shelf,596,296,6,'R']],
 series:()=>[[t.panel,1300,600,12,'L']],
 desk:()=>[[t.top,1400,680,2,'L'],[t.panel,1360,412,2,'L'],[t.side,680,490,6,'R'],[t.shelf,680,304,4,'R']]
};
function template(key){
  return {v:1,name:t[key]||'',mat:'hpl',thick:'',kerf:4,trim:0,money:'EUR',price:'',
    parts:key?lists[key]():[['','','',1,'R']],stock:E.formats.slice(0,key==='series'?2:5).map(a=>[...a,''])}
}
const fields=['name','mat','thick','kerf','trim','money','price'];
const get=(prefix,i,keys)=>keys.split('').map(k=>$(prefix+i+k).value);
function read(){
  const p={v:1};fields.forEach(f=>p[f]=$(f).value);
  p.parts=all('#lines .line').map((_,i)=>get('p',i,'nxyqo'));
  p.stock=all('#sizes .stockLine').map((_,i)=>get('s',i,'xyp'));return p
}
function color(i){return '<i class="sw c'+(i%8)+'">'+code(i)+'</i>'}
function field(id,value,label,kind='decimal',placeholder=''){
  return '<input id="'+id+'" maxlength="'+(kind==='text'?42:10)+'" autocomplete="off" inputmode="'+kind+'" aria-label="'+esc(label)+'" title="'+esc(label)+'" value="'+esc(value)+'" placeholder="'+esc(placeholder)+'">'
}
const del=(arr,i,key)=>'<button class="del" data-del="'+key+'" data-idx="'+i+'" aria-label="'+t.remove+' '+(i+1)+'"'+(arr.length===1?' disabled':'')+'>×</button>';
function buildParts(rows){
  $('lines').innerHTML=rows.map(([n,x,y,q,o],i)=>{
    const a='p'+i,ix=' '+(i+1);
    return '<div class="line"><div class="pname">'+color(i)+field(a+'n',n,t.part+ix,'text',t.part)+'</div>'+
      field(a+'x',x,t.length+ix+' mm')+field(a+'y',y,t.width+ix+' mm')+field(a+'q',q,t.qty+ix,'numeric')+
      '<select title="'+t.grainInfo+'" aria-label="'+t.grain+ix+'" id="'+a+'o">'+['R','L','W'].map(d=>opt(d,d,d===o)).join('')+'</select>'+del(rows,i,'parts')+'</div>'
  }).join('');
  $('add').disabled=rows.length>=60
}
function buildStock(rows){
  $('sizes').innerHTML=rows.map(([x,y,p],i)=>{
    const a='s'+i,ix=' '+(i+1);
    return '<div class="stockLine">'+field(a+'x',x,t.length+ix+' mm')+field(a+'y',y,t.width+ix+' mm')+field(a+'p',p,t.price+ix,'decimal',$('price').value||'—')+del(rows,i,'stock')+'</div>'
  }).join('');
  $('stockCount').textContent=rows.length;
  $('preset').innerHTML=opt('custom',t.custom)+E.formats.map(([x,y],i)=>rows.some(a=>+a[0]===x&&+a[1]===y)?'':opt(i,x+' × '+y+(i===3||i===4?' *':''))).join('');
  $('addSize').disabled=rows.length>=8
}
function checkRestore(){try{$('restore').hidden=!localStorage.getItem(stored)}catch{$('restore').hidden=true}}
function cache(){
  if(!$('remember').checked||mode==='shared')return;
  try{localStorage.setItem(stored,JSON.stringify(state));checkRestore()}catch{$('remember').checked=false;msg(t.error)}
}
function clearRef(){
  if(!location.hash&&!location.search)return;
  try{history.replaceState(history.state,'',location.pathname)}catch{}
}
function load(p,key='',pick=null){
  state=p;mode=key;chosenByUser=pick;changed=false;highlight=-1;page=0;msg();$('remember').checked=false;
  fields.forEach(f=>$(f).value=p[f]);buildParts(p.parts);buildStock(p.stock);
  $('example').hidden=!lists[key];$('stocks').open=false;
  if(mode==='shared')msg(t.shared);
  run(false)
}
function validateError(key,at){
  const el=at&&$(at);
  if(el)el.setAttribute('aria-invalid','true');
  if(/^s\d/.test(at||''))$('stocks').open=true;
  const extra=at==='kerf'?'0–30 mm':at==='trim'?'0–500 mm':at==='thick'?'0.1–500 mm':/^[ps]\d+[xy]$/.test(at||'')?'1–20 000 mm':/q$/.test(at||'')?'1–500':at==='price'||/p$/.test(at||'')?'0–999 999':'';
  return (t[key]||t.error)+(el?' · '+(el.getAttribute('aria-label')||t[at]||''):'')+(extra?' · '+extra:'')
}
function resetButtons(){
  if($('jump'))$('jump').hidden=dirty||!data||data.best<0;
  if($('jump')&&!$('jump').hidden){const r=data.rows[chosen];$('quick').textContent=t.sheets+' '+r.count+'  ·  '+pct(r.ratio)}
  $('share').disabled=dirty||!data||data.best<0;$('export').disabled=dirty||!data;
}
function stop(){clearTimeout(timer);if(worker){worker.terminate();worker=null}rev++}
function edit(){
  changed=true;mode='';$('example').hidden=true;clearRef();msg();stop();dirty=true;chosenByUser=null;resetButtons();
  $('result').inert=true;$('result').classList.add('pending');
  $('validation').hidden=true;timer=setTimeout(()=>run(false),420)
}
function run(scroll){
  stop();const n=rev;state=read();
  all('[aria-invalid]').forEach(x=>x.removeAttribute('aria-invalid'));
  $('validation').hidden=true;dirty=true;resetButtons();$('num').textContent='';
  const done=()=>{
    dirty=false;resetButtons();$('result').inert=false;$('result').classList.remove('pending');$('result').removeAttribute('aria-busy')
  };
  function error(e){
    data=null;done();const notice=validateError(e.key,e.at);
    $('validation').textContent=notice;$('validation').hidden=false;
    $('result').innerHTML='<div class="panel wait">'+esc(notice)+'</div>';
    if(scroll)($(e.at)||$('validation')).scrollIntoView({block:'center'})
  }
  try{E.normalize(state)}catch(e){error(e);return}
  cache();$('result').inert=true;$('result').setAttribute('aria-busy','true');$('live').textContent=t.calculating;
  function show(d){
    if(n!==rev)return;
    data=d;chosen=chosenByUser!=null&&d.rows[chosenByUser]?.count?chosenByUser:d.best;page=0;highlight=-1;
    done();$('num').textContent=d.job.qty;
    render();
    $('live').textContent=d.best<0?t.noPlan:t.sheets+' '+d.rows[chosen].count;
    if(scroll){event('calculate');$('result').scrollIntoView({block:'start'});$('result').focus({preventScroll:true})}
  }
  function direct(){
    if(n!==rev)return;
    try{show(E.compute(state))}catch(e){error(e)}
  }
  if(local||typeof Worker==='undefined'){direct();return}
  try{
    const w=worker=new Worker('../worker.js');
    w.onmessage=e=>{if(n!==rev)return;w.terminate();worker=null;if(e.data.ok)show(e.data.value);else error(e.data)};
    w.onerror=e=>{e.preventDefault();w.terminate();if(n===rev){worker=null;direct()}};
    w.postMessage(state)
  }catch{direct()}
}
function table(cols,rows){
 return '<div class="scroll"><table><thead><tr>'+cols.map(x=>'<th>'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(a=>'<tr>'+a.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
}
function compare(){
 const {job:j,rows,priced,best}=data;
 const prices=rows.some(r=>r.cost!=null);const head=[t.stock+' · mm',t.sheets,t.yield,t.total,...(prices?[t.cost]:[])];
 const footer=rows.some(x=>x.check)?'<p class="hint">* '+t.check+'</p>':'';
 let saving='';
 const win=rows[best],vs=rows.find(x=>x.count&&x.i!==best);
 if(win&&vs){
   const f=priced?'cents':'gross',diff=vs[f]-win[f];
   if(diff>0)saving='<div class="saving"><b>'+size(win)+'</b> · '+t.vs+' '+size(vs)+' mm <strong>'+(priced?money(diff,j):sqm(diff))+'  ('+pct(diff/vs[f])+')</strong></div>'
 }
 return '<section class="panel compare"><div class="sectionTop"><h2>'+t.compare+'</h2><button class="text" id="editStocks">'+t.edit+' ↗</button></div>'+
   '<div class="scroll"><table><thead><tr>'+head.map(s=>'<th>'+s+'</th>').join('')+'</tr></thead><tbody>'+
   rows.map(r=>'<tr class="'+(chosen===r.i?'selected ':'')+(r.impossible?'muted':'')+'"'+(r.count?' data-pick="'+r.i+'"':'')+'><td>'+
      (r.count?'<button class="pick" aria-pressed="'+(chosen===r.i)+'" aria-label="'+t.apply+' '+size(r)+'">':'')+size(r)+(r.check?' *':'')+(r.count?'</button>':'')+
      (best===r.i?'<small class="tag">'+(priced?t.cheapest:t.smallest)+'</small>':'')+'</td>'+
      (r.count?'<td>'+r.count+'</td><td>'+pct(r.ratio)+'</td><td>'+sqm(r.gross)+'</td>'+(prices?'<td>'+money(r.cents,j)+'</td>':''):
      '<td colspan="'+(prices?4:3)+'" class="wrapText">'+t.noFit+' '+r.impossible.map(code).join(', ')+'</td>')+'</tr>').join('')+'</tbody></table></div>'+footer+saving+'</section>'
}
function mapView(s,sh,large=false){
  const canvas=$(large?'big':'map'),W=Math.max(large?Math.min(720,Math.round(innerWidth*2)):250,canvas.parentElement.clientWidth-4);
  const height=Math.round(Math.max(160,Math.min(large?650:398,(W-46)*s.h/s.w+46)));
  if(large)canvas.style.minWidth=W+'px';canvas.width=W*2;canvas.height=height*2;canvas.style.height=height+'px';
  const c=canvas.getContext('2d');c.scale(2,2);
  R.map(c,s,data.job,sh,34,32,W-43,height-41,highlight)
}
function draw(){
 if(!data||data.best<0||!$('map'))return;
 const s=data.rows[chosen],sh=s.sheets[page];mapView(s,sh);
 if($('dialog').open&&$('big'))mapView(s,sh,true)
}
function mapBlock(s,j){
 const sh=s.sheets[page];
 const nav=s.count===1?'':'<div class="paging"><button id="prev" aria-label="'+t.previous+'" '+(!page?'disabled':'')+'>‹</button><select id="sheetPage" aria-label="'+t.sheet+'">'+s.sheets.map((_,i)=>opt(i,(i+1)+' / '+s.count,i===page)).join('')+'</select><button id="next" aria-label="'+t.next+'" '+(page===s.count-1?'disabled':'')+'>›</button></div>';
 return '<div class="mapTitle"><h2>'+size(s)+' mm</h2>'+nav+'<button id="zoom" class="text" aria-label="'+t.expand+'">'+svg('M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5')+'</button></div>'+
 '<div class="mapWrap"><canvas id="map" role="img" aria-label="'+t.layout+' '+(page+1)+' / '+s.count+'"></canvas></div>'+
 '<div class="legend">'+j.parts.filter(p=>sh.pieces.some(a=>a.i===p.i)).map(p=>'<button data-hl="'+p.i+'" aria-pressed="'+(highlight===p.i)+'">'+color(p.i)+'<span>'+esc(p.label||size(p))+'</span> × '+sh.pieces.filter(a=>a.i===p.i).length+'</button>').join('')+'<span><i class="hatch"></i>'+t.free+'</span></div>'+
 '<details class="detail" id="sheetDetail"><summary>'+t.position+' · '+t.cuts+' ('+sh.cuts.length+')</summary>'+
 '<p class="hint">'+t.cutHelp+'</p>'+table(R.posCols,R.positions(sh))+(sh.cuts.length?table(R.cutCols,R.cuts(sh)):'')+'</details>'
}
function details(s,j){
 const items=[[t.net,sqm(j.net)],[t.waste,sqm(s.unused)],[t.free,sqm(s.free)],[t.loss,sqm(s.loss)],[t.largest,s.maxRect?size(s.maxRect)+' mm':'—']];
 return '<details class="panel breakdown"><summary>'+t.details+' · '+t.unit+'</summary>'+
 '<div class="breaks">'+items.map(([a,b])=>'<span>'+a+'<b>'+b+'</b></span>').join('')+'</div>'+
 table(['#',t.part,'mm',t.qty,t.grain,t.unit],j.parts.map(p=>[code(p.i),p.label,size(p),p.n,p.dir,s.cents===null?'—':money(s.cents*(p.w*p.h/j.net),j)]))+
 '<p class="hint">'+t.costHelp+'</p></details>'
}
function openFreight(j,s){
 if(!['hpl','compact'].includes(j.mat)||Math.min(s.w,s.h)>60000||Math.min(s.w,s.h)<1000||j.thick>1000)return '';
 const label=({ru:'Доставка',en:'Freight',de:'Fracht',pl:'Transport',et:'Vedu',lv:'Piegāde',lt:'Pristatymas',nl:'Vracht'})[lang]||'Freight';
 return '<a class="black" rel="noopener" target="_blank" href="'+(local?'../../freight/index.html':'/tools/freight/')+'?lang='+lang+'#fromcut1='+[j.mat,s.w,s.h,s.count,j.thick||0].join('.')+'">'+label+' ↗</a>'
}
function callToAction(j){
 return ['hpl','compact'].includes(j.mat)?'<button id="quote" class="black">'+t.quote+arrow+'</button>':
 '<a class="black" id="suggest" href="'+site('decors/')+'">'+t.tryHPL+arrow+'</a>'
}
function render(){
 resetButtons();
 const box=$('result'),j=data.job,s=data.rows[chosen];
 if(!s){box.innerHTML='<div class="panel wait">'+t.noPlan+'</div>'+compare();return}
 const metrics=[[t.sheets,s.count],[t.yield,pct(s.ratio)],[t.total,sqm(s.gross)],[t.cost,s.cents==null?'<button class="text" id="setPrice">+ '+t.price+'</button>':money(s.cents,j)]];
 box.innerHTML='<section class="panel plan"><div class="metrics">'+metrics.map(([a,b])=>'<div><span>'+a+'</span><b>'+b+'</b></div>').join('')+'</div>'+
 '<div class="mapBox" id="mapBox">'+mapBlock(s,j)+'</div></section>'+compare()+details(s,j)+
 '<div class="panel cta"><div><b>'+R.description(j)+' · '+s.count+' × '+size(s)+' mm</b><p>'+t.estimate+'</p></div>'+callToAction(j)+openFreight(j,s)+'</div>'+
 '<button class="backEdit text" id="editParts">↑ '+t.parts+'</button>';draw()
}
function pageTo(next){
 const s=data.rows[chosen];if(!s?.sheets[next])return;
 page=next;highlight=-1;$('mapBox').innerHTML=mapBlock(s,data.job);draw()
}
function go(el){el.scrollIntoView({block:'center'});el.focus({preventScroll:true})}
$('result').onclick=e=>{
 if(e.target.closest('#suggest'))event('resource');
 const b=e.target.closest('button'),pick=e.target.closest('tr[data-pick]');
 if(dirty)return;
 if(pick){chosen=chosenByUser=Number(pick.dataset.pick);page=0;highlight=-1;render();event('select_format');$('result').scrollIntoView({block:'start'});$('result').focus({preventScroll:true});return}
 if(!b)return;
 if('hl' in b.dataset){
   const n=+b.dataset.hl;highlight=highlight===n?-1:n;
   all('[data-hl]').forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.hl===highlight)));draw()
 }
 switch(b.id){
   case 'prev':pageTo(page-1);break;
   case 'next':pageTo(page+1);break;
   case 'zoom':modal(t.layout,'<div class="bigWrap"><canvas id="big"></canvas></div>',true);draw();break;
   case 'setPrice':go($('price'));break;
   case 'editStocks':$('stocks').open=true;go($('s0x'));break;
   case 'editParts':go($('p0x'));break;
   case 'quote':quote();break
 }
};
$('result').onchange=e=>{if(e.target.id==='sheetPage')pageTo(+e.target.value)};
if('ResizeObserver' in window)new ResizeObserver(()=>draw()).observe($('result'));
window.addEventListener('resize',draw);
document.fonts?.ready.then(draw);

const dialog=$('dialog');
function modal(title,body,wide=false){
 $('modalTitle').textContent=title;$('body').innerHTML=body;$('message').textContent='';dialog.classList.toggle('wide',wide);
 if(!dialog.open)dialog.showModal()
}
$('close').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
function replaceOK(){return !changed||window.confirm(t.replace)}
function dl(blob,name){
 const a=document.createElement('a'),url=URL.createObjectURL(blob);
 a.href=url;a.download='Rushil-'+name;document.body.appendChild(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),90000)
}
function csv(rows,name){dl(new Blob([E.csvOut(rows)],{type:'text/csv;charset=utf-8'}),name+'.csv')}
function button(id,text,cl=''){return '<button class="'+cl+'" id="'+id+'">'+text+'</button>'}
function shareField(title,text,hint,extra){
 modal(title,'<p>'+hint+'</p><textarea id="copyText" rows="4" readonly aria-label="'+esc(title)+'"></textarea><div class="actions">'+button('copy',t.copy,'black')+extra+'</div>');
 $('copyText').value=text;
 $('copy').onclick=async()=>{
  try{await navigator.clipboard.writeText(text);$('message').textContent=t.copied;event(title===t.share?'share_copy':'quote_copy')}
  catch{const a=$('copyText');a.focus();a.select();a.setSelectionRange(0,text.length);$('message').textContent=t.manual}
 }
}
function quote(){
 const s=data.rows[chosen],j=data.job;
 const text=[R.description(j),t.stock+' — '+size(s)+' mm',t.sheets+' — '+s.count,t.total+' — '+sqm(s.gross),s.check?t.check:''].filter(Boolean).join('\n');
 // Optional integration helper, only stock dimensions and quantity, never part data.
 const quoteHash='#cut1='+[s.w,s.h,s.count,j.thick||0].join('.');
 shareField(t.quote,text,t.quoteIntro,'<a class="primary" id="goQuote" rel="noopener" target="_blank" href="'+site('request-quote/')+quoteHash+'">'+t.quote+arrow+'</a>');
 $('goQuote').onclick=()=>event('quote_open');event('quote_summary')
}
$('share').onclick=()=>{
 if(!data||data.best<0)return;
 const url=new URL(local?'https://www.rushil.eu/tools/cut-planner/'+lang+'/':location.href);url.search='';url.hash=E.encode(state,chosen);
 shareField(t.share,url.href,t.linkInfo+(local?' '+t.localLink:''),navigator.share?button('send',t.share):'');
 if($('send'))$('send').onclick=async()=>{
  try{await navigator.share({title:'Rushil Cut Planner',text:t.layout,url:url.href});event('share_native')}
  catch(e){if(e.name!=='AbortError')$('message').textContent=t.manual}
 };
 event('share_open')
};
$('export').onclick=()=>{
 if(!data)return;
 const d=data,s=d.rows[chosen],j=d.job;
 modal(t.export,'<div class="stack">'+(s?button('pdf',t.layout+' · PDF ↓','black')+
 (s.cents!=null?'<label><input id="include" type="checkbox"> '+t.include+'</label>':'')+
 button('coordinates',t.position+' · CSV')+button('saw',t.cuts+' · CSV'):'')+
 button('inputCsv',t.parts+' · CSV')+button('save',t.save+' · JSON')+'</div><p class="hint">'+t.privacy+'</p>');
 $('save').onclick=()=>{
  dl(new Blob([JSON.stringify({v:1,project:state,selected:chosen},null,2)],{type:'application/json'}),'Cut-Planner.json');event('save')
 };
 $('inputCsv').onclick=()=>{
   csv([['Name','Length','Width','Qty','Grain'],...j.parts.map(p=>[p.label,p.w/10,p.h/10,p.n,p.dir])],'parts');event('csv')
 };
 if(!s)return;
 $('coordinates').onclick=()=>{
  csv([['Sheet','Length_mm','Width_mm','Part_ID','Name','X_mm','Y_mm','Placed_L_mm','Placed_W_mm','Rotation_deg'],
  ...s.sheets.flatMap((sh,i)=>sh.pieces.map(a=>[i+1,s.w/10,s.h/10,code(a.i),j.parts[a.i].label,a.x/10,a.y/10,a.w/10,a.h/10,a.r?90:0]))],'positions');event('csv')
 };
 $('saw').onclick=()=>{
  csv([['Sheet','Step_after_trim','X_mm','Y_mm','Blank_L_mm','Blank_W_mm','Axis','Offset_mm','Span_mm','Kerf_mm','Trim_per_edge_mm'],
    ...s.sheets.flatMap((sh,i)=>sh.cuts.map((a,b)=>[i+1,b+1,a.x/10,a.y/10,a.w/10,a.h/10,a.axis,a.offset/10,a.span/10,j.kerf/10,j.trim/10]))],'cuts');event('csv')
 };
 const pdf=$('pdf'),defaultLabel=pdf.textContent;
 pdf.onclick=async()=>{
   pdf.disabled=true;
   try{
    if(R.groups(s).length>58)throw {key:'limitPDF'};
    const b=await R.report(d,s,!!$('include')?.checked,n=>pdf.textContent='PDF · '+n+' …');
    dl(b,'Cut-Planner.pdf');event('pdf')
   }catch(e){if(pdf.isConnected)$('message').textContent=t[e.key]||t.error}
   finally{pdf.disabled=false;pdf.textContent=defaultLabel}
 }
};
function fileRead(accept,callback){
 const input=$('file');
 input.value='';input.accept=accept;
 input.onchange=async()=>{
   const f=input.files[0];if(!f)return;
   try{if(f.size>100000)throw Error();callback(await f.text())}
   catch{if(dialog.open)$('message').textContent=t.badFile;else msg(t.badFile)}
 };
 input.click()
}
$('open').onclick=()=>fileRead('.json,application/json',text=>{
 const raw=JSON.parse(text);if(raw.v!==1)throw Error();E.normalize(raw.project);
 if(!replaceOK())return;clearRef();load(raw.project,'',Number.isInteger(raw.selected)?raw.selected:null);changed=true;event('open')
});
$('import').onclick=()=>{
 modal(t.paste,'<p>'+t.importHint+'</p><textarea id="clipboard" aria-label="'+t.paste+'" rows="7" placeholder="Name;Length;Width;Qty;Grain&#10;A;1300;600;12;L&#10;B;600;450;4;R"></textarea><p class="hint">'+t.grainInfo+'</p><div class="actions">'+button('fileIn',t.open+' CSV')+button('importNow',t.import,'black')+'</div>');
 $('fileIn').onclick=()=>fileRead('.csv,.tsv,.txt,text/csv,text/plain',s=>$('clipboard').value=s);
 $('importNow').onclick=()=>{
  try{
   const a=E.csvIn($('clipboard').value);
   E.normalize({...template('series'),parts:a});
   if(changed&&!window.confirm(t.importHint))return;
   buildParts(a);dialog.close();edit();event('import')
  }catch(e){$('message').textContent=e.key==='limits'?t.limits:t.badCSV}
 }
};
$('examples').onclick=()=>{
 modal(t.examples,'<div class="stack">'+Object.keys(lists).map(k=>button('demo'+k,t[k]+arrow)).join('')+'</div>');
 for(const key of Object.keys(lists))$('demo'+key).onclick=()=>{
   if(!replaceOK())return;dialog.close();clearRef();load(template(key),key);event('example')
 }
};
$('new').onclick=()=>{
 if(!replaceOK())return;clearRef();load(template(''));$('validation').hidden=true;$('result').innerHTML='';go($('p0x'))
};
$('mat').innerHTML=E.mats.map(v=>opt(v,R.mat({mat:v}))).join('');
$('money').innerHTML=E.currencies.map(c=>opt(c,c)).join('');
$('editor').addEventListener('input',e=>{
 const id=e.target.id;if(!id||['remember','preset'].includes(id))return;
 if(id==='price')all('#sizes input[id$="p"]').forEach(a=>a.placeholder=e.target.value||'—');
 edit()
});
$('editor').addEventListener('click',e=>{
 const b=e.target.closest('button[data-del]');if(!b)return;
 const type=b.dataset.del,a=read()[type];if(a.length===1)return;
 a.splice(+b.dataset.idx,1);(type==='parts'?buildParts:buildStock)(a);edit()
});
$('add').onclick=()=>{
 const a=read().parts;if(a.length>=60)return;
 a.push(['','','',1,'R']);buildParts(a);edit();go($('p'+(a.length-1)+'x'))
};
$('addSize').onclick=()=>{
 const rows=read().stock,i=$('preset').value;if(rows.length>=8)return;
 rows.push([...(E.formats[i]||['','']),'']);buildStock(rows);edit();go($('s'+(rows.length-1)+'x'))
};
$('calc').onclick=()=>run(true);
if($('jump'))$('jump').onclick=()=>{$('result').scrollIntoView({block:'start'});$('result').focus({preventScroll:true});event('view_results')};
$('remember').onchange=()=>{
 if($('remember').checked){if(mode==='shared')mode='';run(false)}
 else {try{localStorage.removeItem(stored)}catch{}checkRestore()}
};
$('restore').onclick=()=>{
 try{
  const p=JSON.parse(localStorage.getItem(stored));E.normalize(p);
  if(!replaceOK())return;clearRef();load(p);changed=true;$('remember').checked=true;event('restore')
 }catch{msg(t.badFile)}
};
$('lang').onchange=e=>{
 const next=e.target.value,url=new URL('../'+next+'/'+(local?'index.html':''),location.href);
 if(lists[mode])url.searchParams.set('example',mode);
 else{
  try{
   const p=read();E.normalize(p);
   if(mode==='shared')url.hash=E.encode(p,Math.max(0,chosen));
   else{sessionStorage.setItem(hand,JSON.stringify({p,next,selected:chosen}));url.searchParams.set('resume','1')}
  }catch{e.target.value=lang;msg(t.save+' · JSON');return}
 }
 try{localStorage.setItem('rushil-lang',next)}catch{}
 location.assign(url.href)
};
function init(){
 checkRestore();const u=new URL(location.href);
 let invalid=false;
 try{
  if(u.hash.startsWith('#c')){
   const {p,pick}=E.decode(u.hash.slice(1));load(p,'shared',pick);event('share_view');return
  }
  if(u.searchParams.get('resume')==='1'){
   const a=JSON.parse(sessionStorage.getItem(hand));sessionStorage.removeItem(hand);clearRef();
   if(a?.next===lang){E.normalize(a.p);load(a.p,'',a.selected);changed=true;return}
  }
 }catch{invalid=true}
 const key=u.searchParams.get('example');
 const k=Object.hasOwn(lists,key)?key:'kitchen';
 load(template(k),k);if(invalid)msg(t.badFile)
}
all('a[data-site]').forEach(a=>{
 const path=a.dataset.site;a.href=site(path);
 if(path)a.addEventListener('click',()=>event(path.split('/')[0]==='request-samples'?'samples':'resource'))
});
window.addEventListener('hashchange',()=>{
 if(location.hash.startsWith('#c')){
   if(!replaceOK()){clearRef();return}
   try{const a=E.decode(location.hash.slice(1));load(a.p,'shared',a.pick);event('share_view')}catch{msg(t.badFile);clearRef()}
 }
});
init();
})();
