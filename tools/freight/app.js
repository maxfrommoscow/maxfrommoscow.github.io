(()=>{
'use strict';
const F=Freight,W=FreightWords,langs=Object.keys(W),$=s=>document.getElementById(s);
const h=v=>String(v??'').replace(/[<>"'&]/g,z=>({'<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','&':'&amp;'})[z]);
const local=location.protocol==='file:',params=new URLSearchParams(location.search);
const site=tail=>(local?'https://www.rushil.eu':'')+'/'+lang+'/'+tail;
const ico={share:'M21 3 3 10l8 3 3 8ZM11 13 21 3',arrow:'M3 12h17m-7-7 7 7-7 7',download:'M4 16v5h16v-5M12 3v13m-6-6 6 6 6-6',link:'M9 15l6-6m-5-3 1-1a5 5 0 0 1 7 7l-1 1m-3-3-1 1a5 5 0 0 1-7-7l1-1',up:'M5 15l7-7 7 7',down:'M5 9l7 7 7-7'};
const icon=k=>k?`<svg class="ic" aria-hidden="true" viewBox="0 0 24 24"><path d="${ico[k]}"/></svg>`:'';
const btn=(a,label,k='',cls='',attrs='')=>`<button type="button" class="${cls}" data-a="${a}" ${attrs}>${icon(k)}<span>${h(label)}</span></button>`;
const href=(url,label,cls='')=>`<a class="btn ${cls}" href="${h(url)}" target="_blank" rel="noopener noreferrer">${h(label)} ↗</a>`;
const opt=(v,txt,on=false)=>`<option value="${v}" ${on?'selected':''}>${h(txt)}</option>`;
const modal=$('modal');
let d,lang,t,state=null,selected=-1,fromCut=false,badLink=false,dirty=false,custom=false;
function emit(action){document.dispatchEvent(new CustomEvent('rushil:freight',{detail:{action,lang,example:d.assumed}}))}
function fmt(x,dp=2,min=0){return x.toLocaleString(lang,{maximumFractionDigits:dp,minimumFractionDigits:min})}
const money=x=>x==null?'—':fmt(x/100,2,2)+' '+d.currency;
const kg=x=>fmt(x,2)+' kg',m2=x=>fmt(x,3)+' m²';
const name=p=>p.nums.map((n,i)=>n?n+' × '+F.types[i]:'').filter(Boolean).join(' + ');
function notice(s=''){$('alert').hidden=!s;$('alert').textContent=s}
function show(title,html){$('modalTitle').textContent=title;$('box').innerHTML=html;$('msg').textContent='';if(!modal.open)modal.showModal();modal.scrollTop=0}
function field(key,label,unit='',v=d[key],optional=''){
 const spec=F.spec[key]||(key.startsWith('ship')?F.shipSpec[+key.split('_')[1]]:[0,1e6,2,true]);
 const hint=spec[0]+' – '+spec[1];
 return `<label class="field"><span>${h(label)}</span><div class="input"><input type="text" inputmode="${spec[2]?'decimal':'numeric'}" autocomplete="off" id="${key}" data-value="${key}" value="${h(v)}" placeholder="${h(optional)}" maxlength="17" title="${hint}">${unit?'<em>'+unit+'</em>':''}</div></label>`
}
const group=(...s)=>'<div class="inputs">'+s.join('')+'</div>';
const select=(key,label,html)=>`<label class="field"><span>${label}</span><select id="${key}">${html}</select></label>`;
const section=(label,inside,open,id)=>`<details class="block" id="${id}" ${open?'open':''}><summary>${label}</summary><div class="blockBody">${inside}</div></details>`;
function inputs(){
 const idx=F.formats.findIndex(([l,w])=>l===+d.length&&w===+d.width);
 // Rushil.eu fix: decorative HPL lists formats 0–4 only; a larger sheet (e.g. 3660 × 1830 from Cut Planner) is a custom size.
 if(idx<0||(d.kind==='hpl'&&idx>4))custom=true;
 const fmtOptions=F.formats.map(([l,w],i)=>d.kind==='hpl'&&i>=5?'':opt(i,l+' × '+w,!custom&&idx===i)).join('')+opt('custom',t.custom,custom);
 const row1=group(select('kind',t.kind,['compact','hpl','custom'].map(k=>opt(k,t[k],d.kind===k)).join('')),select('format',t.format+' · mm',fmtOptions));
 const row2=custom?group(field('length',t.length,'mm'),field('width',t.width,'mm')):'';
 const s=section(t.order,row1+row2+
 group(field('thickness',t.thickness,'mm'),field('qty',t.qty))+
 group(field('density',t.density,'kg/m³'),field('unitMass',t.unitMass,'kg',d.unitMass,t.auto))+
 '<div id="sheetMass" class="under"></div>',true,'order');
 const rates=section(t.rates,'<div class="prices">'+F.types.map((v,i)=>field('rate'+i,v,'',d.rates[i],'—')).join('')+'</div>'+
 '<div class="priceRow">'+select('currency',t.currency,F.currencies.map(c=>opt(c,c,c===d.currency)).join(''))+field('price',t.price,'',d.price,'—')+field('fees',t.fees,'',d.fees,'0')+'</div><p class="hint">'+t.rateNote+'</p>',true,'costs');
 const pack=section(t.pack,group(field('pieces',t.pieces),field('stack',t.stack))+
 group(field('wrap',t.wrap,'kg'),field('base',t.base,'mm'))+group(field('extraL',t.extraL,'mm'),field('extraW',t.extraW,'mm'))+
 '<p class="hint">'+t.packHint+'</p><div id="packSize" class="under"></div>',true,'packs');
 const limits=section(t.limits,group(field('route',t.route,'kg',d.route,'—'),field('reserve',t.reserve,'kg'))+
 group(field('margin',t.margin,'mm'),field('gap',t.gap,'mm')),false,'limits');
 const hardware=section(t.specs,d.ships.map((dims,i)=>`<h3>${F.types[i]}</h3><div class="hardware">${dims.map((v,j)=>field('ship'+i+'_'+j,[t.length,t.width,t.height,t.door+' · '+t.width,t.door+' · '+t.height,t.payload][j],j===5?'kg':'mm',v)).join('')}</div>`).join(''),false,'hardware');
 const open=[...$('fields').querySelectorAll('details')].map(el=>[el.id,el.open]);
 $('fields').innerHTML=s+rates+pack+limits+hardware;
 for(const [id,v] of open)$(id).open=v;
}
function header(){
 $('head').innerHTML=`<div><h1>${t.title}</h1><p>${t.intro}</p></div>${btn('quote',t.quote,'arrow','red','data-result')}`;
 $('actions').innerHTML=btn('pdf','PDF','download','','data-result')+btn('csv','CSV','download','','data-result')+btn('share',t.share,'share','ink','data-result');
 $('banner').innerHTML=d.assumed?`<div class="notice"><b>${t.demo}</b>${btn('own',t.own,'','link')}</div>`:
 `<div class="notice plain"><b>${fromCut?t.checkCut:t.packHint}</b>${btn('demo',t.example,'','link')}</div>`;
 const ext='https://www.hapag-lloyd.com/en/services-information/cargo-fleet/container/';
 $('method').innerHTML=`<p>${t.alert}</p><details><summary>${t.sources}</summary><p>${t.method}</p><p>${t.packHint}</p>
 <div class="rows">${href('https://www.rushil.eu/en/products/compact-hpl/','Compact HPL · 1470 kg/m³')}${href('https://www.rushil.eu/en/products/decorative-hpl/','HPL · 1390 kg/m³')}
 ${F.types.map((v,i)=>href(ext+['20-standard','40-standard','40-standard-high-cube'][i]+'.html','Hapag-Lloyd · '+v)).join('')}
 ${href('https://www.imo.org/en/ourwork/safety/pages/ctu-code.aspx','CTU Code')}</div></details>`;
 $('foot').innerHTML=`<a href="../studio/index.html?lang=${lang}">← Rushil Professional Tools</a>${href(site('request-quote/'),t.quote,'link')}`
}
function locale(l){
 lang=l;t=W[l];document.documentElement.lang=l;document.title=t.title+' · Rushil Decor';$('brand').href=site('');$('close').setAttribute('aria-label',t.close);
 $('lang').innerHTML=langs.map(k=>opt(k,k.toUpperCase(),k===lang)).join('')
}
function render(){
 header();inputs();update();
 if(badLink)notice(t.bad);
}
function getReason(c){return c.reason==='mass'?t.massFail:c.reason==='height'?t.highFail:t[c.reason]}
function getSelected(){return selected>=0?state.plans[selected]:state.best}
function update(){
 notice();$('fields').querySelectorAll('input').forEach(el=>el.removeAttribute('aria-invalid'));
 try{
  state=F.calculate(d);
 }catch(e){
  state=null;const el=$(e.field);
  if(el){el.setAttribute('aria-invalid','true');el.closest('details').open=true}
  const msg=t.invalid+(el?' · '+el.closest('label').querySelector('span').textContent+' ('+el.title+')':'');
  $('sheetMass').textContent=$('packSize').textContent='';$('out').innerHTML='<div class="notice">'+h(msg)+'</div>';
  $('mobile').hidden=true;document.querySelectorAll('[data-result]').forEach(x=>x.disabled=true);return
 }
 const {p,d:v,plans,best}=state;
 $('sheetMass').innerHTML=t.mass+' <b>'+kg(p.sheet)+'</b><span>'+m2(p.area)+'</span>';
 $('packSize').innerHTML=`<b>${fmt(p.packL)} × ${fmt(p.packW)} × ${fmt(p.packH)} mm</b><span>${kg(p.full/1000)}</span>`;
 if(selected<0||!plans[selected])selected=best?-1:plans.findIndex(Boolean);
 const pick=getSelected();
 document.querySelectorAll('[data-result]').forEach(x=>x.disabled=!pick&&x.dataset.a!=='share');
 $('out').innerHTML=(pick?hero(pick):'<div class="notice">'+t.noPlan+'</div>')+compareTable(pick)+(pick?manifest(pick):'')+
 '<div class="panel totals">'+facts([[t.qty,fmt(v.qty)],[t.area,m2(p.areaTotal)],[t.net,kg(p.net)],[t.gross,kg(p.gross)],[t.packs,fmt(p.total)],[t.partial,p.rem?fmt(p.rem)+' / '+fmt(v.pieces):'—']])+'</div>'+
 (pick?`<div class="panel cta"><p>${t.check}</p>${btn('quote',t.quote,'arrow','red')}</div>`:'');
 $('mobile').hidden=!pick;
 $('mobile').innerHTML=pick?`<div><small>${pick.perArea!==null?t.perArea:t.units}</small><b>${pick.perArea!==null?money(pick.perArea):fmt(pick.count)}</b></div>${btn('jump',t.compare,'down','ink')}`:''
}
function facts(a){return a.map(([k,v])=>`<div class="fact"><small>${h(k)}</small><b>${h(v)}</b></div>`).join('')}
function saving(){
 const {best,plans}=state;
 if(!best)return 0;
 const known=plans.filter(x=>x&&x.freight!==null);
 return known.length?Math.min(...known.map(a=>a.freight))-best.freight:0
}
function hero(p){
 const {best,d:v}=state,isBest=best&&best.freight===p.freight;
 const title=isBest?t.best:best?t.choice:t.plan;
 const cost=p.freight!==null;
 const measures=cost?[[t.freight,money(p.freight)],[t.perSheet,money(p.perSheet)],[t.perArea,money(p.perArea)]]:[[t.units,fmt(p.count)],[t.packs,fmt(state.p.total)],[t.gross,kg(state.p.gross)]];
 return `<div class="hero"><div class="heroTop"><div><small>${title}</small><h2>${name(p)}</h2></div><img src="assets/boxes.svg" alt="" width="162" height="85"></div>
 <div class="metrics">${facts(measures)}</div>
 ${isBest&&saving()>0?'<p class="saved">'+t.savings+' · <b>'+money(saving())+'</b></p>':''}
 ${!cost?'<p class="saved">'+t.noRates+'</p>':''}</div>
 ${cost?`<div class="panel amounts">${facts([[t.shipping,money(p.shipping)],[t.combined,money(p.combined)],[t.total,money(p.total)]])}</div>`:''}`
}
function compareTable(current){
 const {best,plans,caps}=state;
 const rows=caps.map((a,i)=>[i,a.type+'',a.cap,plans[i],getReason(a)]);
 if(best&&best.nums.filter(Boolean).length>1)rows.push([-1,t.mix,'—',best,name(best)]);
 return `<div class="panel compare"><h2>${t.compare}</h2><div class="tr labels"><span>${t.container}</span><span>${t.capacity}</span><span>${t.units}</span><span>${t.freight}</span></div>
 ${rows.map(([i,title,cap,p,hint])=>{
  const active=!!p&&(i===selected||(i>=0&&selected===-1&&current?.nums[i]===current?.count));
  return `<button type="button" class="tr" data-a="choose" data-idx="${i}" aria-pressed="${active}" ${p?'':'disabled'}><span><b>${title}</b><small>${hint}</small></span><b>${cap}</b><b>${p?fmt(p.count):'—'}</b><b>${p?money(p.freight):'—'}</b></button>`
 }).join('')}</div>`
}
function manifest(p){
 const bar=(label,ratio,value)=>`<div class="metricBar"><div><small>${label}</small><b>${value}</b></div><div class="track"><i style="width:${Math.min(100,ratio*100).toFixed(2)}%"></i></div></div>`;
 return `<div class="panel load"><h2>${t.load}</h2>${p.groups.map(g=>{
   const a=state.caps[g.i];
   return `<div class="loadRow"><div class="tag"><b>${g.repeat} × ${a.type}</b><span>${t.qty} · ${fmt(g.sheets)}</span></div>
    ${bar(t.weight,g.used,fmt(g.grams/1000,1)+' / '+fmt(a.weight/1000,1)+' kg')}
    ${bar(t.volume,g.packs/a.slots,g.packs+' / '+a.slots)}
    <small class="technical">${t.positions} · ${a.footprint} &nbsp; / &nbsp; ${t.layers} · ${a.levels} ${g.tail?' &nbsp; / &nbsp; '+t.partial+' · '+state.p.rem:''}</small></div>`
 }).join('')}</div>`
}
function share(){
 show(t.share,`<p>${t.private}</p>${local?'<p class="warn">'+t.offline+'</p>':''}
 <label class="tick"><input id="include" type="checkbox">${t.prices}</label>
 <textarea readonly id="text" rows="4" aria-label="URL"></textarea>
 <div class="rows">${btn('copy',t.copy,'link','ink')+(!local&&navigator.share?btn('native',t.share,'share'):'')}</div>`);
 const redraw=()=>{const u=new URL(local?'https://www.rushil.eu/tools/freight/':location.href);u.search='';u.searchParams.set('lang',lang);u.hash=F.encode(state.d,$('include').checked);$('text').value=u.href;$('msg').textContent=''};
 $('include').onchange=redraw;redraw()
}
function quote(){
 const {p,d:v}=state;
 const text=[t.ask,t[v.kind],fmt(v.length)+' × '+fmt(v.width)+' × '+fmt(v.thickness)+' mm',t.qty+' · '+fmt(v.qty),t.area+' · '+m2(p.areaTotal)].join('\\n');
 show(t.quote,`<p>${t.check}</p><textarea id="text" rows="6" readonly aria-label="${t.quote}"></textarea><div class="rows">${btn('copy',t.copy,'link')+href(site('request-quote/')+F.quote(v),t.quote,'red')}</div>`);
 $('text').value=text;emit('quote_open')
}
async function copy(){
 const el=$('text');
 try{await navigator.clipboard.writeText(el.value);$('msg').textContent=t.copied;emit($('include')?'share_copy':'quote_copy')}
 catch{el.focus();el.select();el.setSelectionRange(0,el.value.length);$('msg').textContent=t.manual}
}
function reportData(){
 const {d:v,p,caps,plans,best}=state,pick=getSelected();
 const rows=caps.map((a,i)=>[a.type,String(a.cap),plans[i]?fmt(plans[i].count):'—',money(plans[i]?.freight),getReason(a)]);
 if(best&&best.nums.filter(Boolean).length>1)rows.push([t.mix,'—',fmt(best.count),money(best.freight),name(best)]);
 const lines=pick.groups.map(g=>[g.repeat+' × '+F.types[g.i],fmt(g.sheets),String(g.packs),kg(g.grams/1000),fmt(g.used*100,1)+' %']);
 return {title:t.title,name:name(pick),example:v.assumed?t.demo:'',lang,
  facts:[[t.order,t[v.kind]+' · '+[v.length,v.width,v.thickness].map(x=>fmt(x)).join(' × ')+' mm'],[t.qty,fmt(v.qty)],[t.area,m2(p.areaTotal)],[t.mass,kg(p.sheet)],[t.net,kg(p.net)],[t.gross,kg(p.gross)],[t.pack,[p.packL,p.packW,p.packH].map(x=>fmt(x)).join(' × ')+' mm'],[t.pieces,fmt(v.pieces)],[t.stack,fmt(v.stack)],[t.packs,fmt(p.total)],[t.partial,fmt(p.rem)],[t.wrap,kg(v.wrap)],[t.reserve,kg(v.reserve)],[t.route,v.route?kg(v.route):'—'],[t.freight,money(pick.freight)],[t.shipping,money(pick.shipping)],[t.perSheet,money(pick.perSheet)],[t.perArea,money(pick.perArea)],[t.combined,money(pick.combined)],[t.total,money(pick.total)]],
  chart:[[t.container,t.capacity,t.units,t.freight,t.limits],...rows],
  lines:[[t.container,t.qty,t.packs,t.gross,t.weight],...lines],
  options:[[t.density,v.density+' kg/m³'],[t.unitMass,v.unitMass?kg(v.unitMass):'—'],[t.margin,fmt(v.margin)+' mm'],[t.gap,fmt(v.gap)+' mm'],[t.price,money(v.price===null?null:Math.round(v.price*100))],[t.fees,money(Math.round((v.fees??0)*100))],...caps.map((a,i)=>[a.type,[...v.ships[i].slice(0,3)].join(' × ')+' mm · '+v.ships[i].slice(3,5).join(' × ')+' mm · '+v.ships[i][5]+' kg · '+money(a.rate)])],
  t}
}
async function exportFile(kind,b){
 const report=reportData();b.disabled=true;
 try{
  const blob=await FreightReport[kind](report);
  const u=URL.createObjectURL(blob),el=document.createElement('a');el.href=u;el.download='Rushil-Freight.'+kind;document.body.append(el);el.click();el.remove();setTimeout(()=>URL.revokeObjectURL(u),120000);emit(kind)
 }catch{show(t.print,btn('print',t.print,'download','ink'))}
 finally{b.disabled=!state||!getSelected()}
}
function changed(){dirty=true;selected=-1;badLink=false}
$('fields').onsubmit=e=>e.preventDefault();
$('fields').oninput=e=>{
 const x=e.target,key=x.dataset.value;if(!key)return;
 if(key.startsWith('rate'))d.rates[+key[4]]=x.value;
 else if(key.startsWith('ship'))d.ships[+key[4]][+key[6]]=x.value;
 else d[key]=x.value;
 changed();update()
};
$('fields').onchange=e=>{
 const el=e.target;
 if(!['kind','currency','format'].includes(el.id))return;
 changed();
 if(el.id==='kind'){
  d.kind=el.value;
  if(d.kind!=='custom'){
   const compact=d.kind==='compact';d.thickness=compact?12:.8;d.density=compact?1470:1390;d.pieces=compact?30:250;d.unitMass=null;
   if(!compact&&F.formats.findIndex(a=>a[0]==d.length&&a[1]==d.width)>4)custom=true
  }else custom=true;
 }else if(el.id==='format'){
  custom=el.value==='custom';if(!custom)[d.length,d.width]=F.formats[+el.value];d.unitMass=null
 }else d.currency=el.value;
 inputs();update()
};
function cleanURL(){
 try{const u=new URL(location.href);u.search='';u.searchParams.set('lang',lang);u.hash='';history.replaceState(null,'',u.href)}catch{}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-a]');if(!b||b.disabled)return;
 switch(b.dataset.a){
  case 'own':d.assumed=false;d.price=null;d.fees=null;d.rates=[null,null,null];d.stack=1;d.route=null;selected=-1;badLink=false;cleanURL();render();break;
  case 'demo':d=F.defaults(true);selected=-1;custom=false;fromCut=false;badLink=false;cleanURL();render();break;
  case 'choose':selected=+b.dataset.idx;update();emit('select_option');break;
  case 'quote':quote();break;
  case 'share':share();break;
  case 'copy':copy();break;
  case 'native':navigator.share({title:t.title,url:$('text').value}).then(()=>emit('share_native')).catch(er=>{if(er.name!=='AbortError')copy()});break;
  case 'csv':case 'pdf':exportFile(b.dataset.a,b);break;
  case 'jump':$('out').scrollIntoView({block:'start'});break;
  case 'print':modal.close();window.print();break
 }
});
$('close').onclick=()=>modal.close();modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
$('lang').onchange=e=>{
 locale(e.target.value);const u=new URL(location.href);u.searchParams.set('lang',lang);
 try{history.replaceState(null,'',u.href)}catch{}
 render()
};
function start(){
 fromCut=false;badLink=false;selected=-1;custom=false;dirty=false;
 if(modal.open)modal.close();
 const hash=location.hash.slice(1);
 try{
  if(hash.startsWith('fromcut1=')){d=F.fromCut(hash);d.assumed=false;fromCut=true}
  else d=hash?F.decode(hash):F.defaults(true)
 }catch{d=F.defaults(false);d.assumed=false;badLink=true}
 render()
}
let pref;try{pref=localStorage.getItem('rushil-lang')}catch{}
locale([params.get('lang'),pref,navigator.language.slice(0,2),'en'].find(l=>langs.includes(l)));
window.addEventListener('hashchange',start);start()
})();
