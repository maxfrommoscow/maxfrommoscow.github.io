/* Rushil Design Boards · portable, versioned snapshots. No external dependencies. */
(function(host){
'use strict';
const max=12, savedKey='rushil.saved-decors.v1';
const records=(host.RushilDecors||[]).map(([code,name,slug,family,products,tone])=>({code,name,slug,family,products,tone}));
const index=new Map(records.map(d=>[d.code,d]));
function check(x){if(!x)throw new Error('invalid')}
function text(x,limit){
 check(typeof x==='string' && Array.from(x).length<=limit && !/[\ud800-\udfff]/u.test(x) && !/[\u0000-\u0008\u000b-\u001f\u007f\u202a-\u202e\u2066-\u2069]/.test(x));
 return x.trim()
}
const zone=x=>x.trim().replace(/\s+/g,' ').toLowerCase();
function mail(x){return !x||/^[a-z0-9._+-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(x)}
function clean(raw){
 check(raw&&Array.isArray(raw.items)&&raw.items.length<=max);
 const title=text(raw.title,64),studio=text(raw.studio,54),note=text(raw.note,240),email=text(raw.email,96);
 check(mail(email));const seen=new Set(),logo=raw.logo||'';
 check(typeof logo==='string'&&(!logo||(logo.length<10000&&/^data:image\/(webp|png|jpeg);base64,[A-Za-z0-9+/]+={0,2}$/.test(logo))));
 if(logo){
   const [meta,data]=logo.split(','),bytes=atob(data);
   check(btoa(bytes)===data);
   const mime=meta.split(';')[0];
   if(mime==='data:image/webp')check(bytes.startsWith('RIFF')&&bytes.slice(8,12)==='WEBP');
   if(mime==='data:image/png')check(bytes.startsWith('\x89PNG\r\n\x1a\n'));
   if(mime==='data:image/jpeg')check(bytes.startsWith('\xff\xd8\xff'));
 }
 const items=raw.items.map(a=>{
   check(a&&index.has(a.code)&&!seen.has(a.code));seen.add(a.code);
   return {code:a.code,zone:text(a.zone,36),text:text(a.text,100)}
 });
 return {title,studio,note,email,logo,items}
}
const fresh=()=>({liked:[],chosen:[],comments:{},note:''});
function feedback(d,f){
 const list=d.items.map(x=>x.code);
 const ids=a=>{check(Array.isArray(a)&&a.length<=max&&a.every(k=>list.includes(k))&&new Set(a).size===a.length);return [...a]};
 const chosen=ids(f.chosen),liked=ids(f.liked);
 const groups=chosen.map(code=>zone(d.items.find(i=>i.code===code).zone));
 check(new Set(groups).size===groups.length);
 check(f.comments&&typeof f.comments==='object'&&!Array.isArray(f.comments));
 const comments={};
 for(const [code,s] of Object.entries(f.comments)){check(list.includes(code));const v=text(s,160);if(v)comments[code]=v}
 return {liked,chosen,comments,note:text(f.note,360)}
}
function choose(d,f,code){
 const it=d.items.find(x=>x.code===code);check(it);
 const on=f.chosen.includes(code);
 f.chosen=f.chosen.filter(k=>zone(d.items.find(x=>x.code===k).zone)!==zone(it.zone));
 if(!on)f.chosen.push(code)
}
function to64(s){return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/g,'')}
function from64(s){
 check(/^[A-Za-z0-9_-]+$/.test(s));const bytes=atob(s.replace(/-/g,'+').replace(/_/g,'/'));
 check(to64(bytes)===s);return bytes
}
function encode(input,reply=null,withLogo=true){
 const d=clean(input);check(d.title&&d.items.length);
 const payload=[d.title,d.studio,d.email,d.note,d.items.map(a=>[a.code,a.zone,a.text])];
 if(reply){const f=feedback(d,reply);payload.push([f.liked,f.chosen,f.comments,f.note])}
 const bytes=new TextEncoder().encode(JSON.stringify(payload));
 const prefix=reply?'r1':'b1';
 let s=prefix+'.'+to64(String.fromCharCode(...bytes));
 if(withLogo&&d.logo){
   const parts=d.logo.split(',');s+='.'+({'data:image/webp;base64':'w','data:image/png;base64':'p','data:image/jpeg;base64':'j'}[parts[0]])+to64(atob(parts[1]))
 }
 check(s.length<=30000);return s
}
function decode(s){
 check(typeof s==='string'&&s.length<=30000);
 const a=s.split('.');check([2,3].includes(a.length)&&['b1','r1'].includes(a[0]));
 const isReply=a[0]==='r1';
 const raw=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(from64(a[1]),c=>c.charCodeAt(0))));
 check(Array.isArray(raw)&&raw.length===(isReply?6:5)&&Array.isArray(raw[4])&&raw[4].length<=max);
 const [title,studio,email,note,rows,f]=raw;
 check(rows.every(row=>Array.isArray(row)&&row.length===3));
 if(isReply)check(Array.isArray(f)&&f.length===4);
 let logo='';
 if(a.length===3){
   const mime={w:'webp',p:'png',j:'jpeg'}[a[2][0]];check(mime);
   logo='data:image/'+mime+';base64,'+btoa(from64(a[2].slice(1)))
 }
 const d=clean({title,studio,email,note,logo,items:rows.map(([code,zone,text])=>({code,zone,text}))});
 check(d.title&&d.items.length);
 const response=isReply?feedback(d,{liked:f[0],chosen:f[1],comments:f[2],note:f[3]}):null;
 return {d,response}
}
function saved(storage){
 const arr=JSON.parse(storage.getItem(savedKey)||'[]');
 check(Array.isArray(arr)&&arr.every(s=>typeof s==='string'));return [...new Set(arr)]
}
function merge(storage,codes){
 check(codes.length&&codes.length<=max&&codes.every(c=>index.has(c)));
 const union=[...new Set([...saved(storage),...codes])];
 if(union.length>60)throw Error('space');
 storage.setItem(savedKey,JSON.stringify(union));return union
}
host.Board={max,index,records,mail,clean,zone,feedback,fresh,choose,encode,decode,saved,merge,savedKey};
if(typeof module!=='undefined')module.exports=host.Board;
})(globalThis);
