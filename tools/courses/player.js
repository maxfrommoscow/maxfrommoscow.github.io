(()=>{
'use strict'
const $=id=>document.getElementById(id),ctx=$('canvas').getContext('2d'),loc=new URL(location.href),lo=loc.searchParams.get('lang')
let L=lo?+(lo!=='ru'):+(!navigator.language.startsWith('ru')),playing=false,onVoice=false,epoch=0,base=0,lastCue=-1,frame=0,last=0,utterance=null,ending=0,slot=-1
let D=Series[+loc.searchParams.get('course')]||Series[1],beat=D.step/2,pos=Math.max(0,Math.min(D.duration,Number(loc.searchParams.get('t'))||0))
// Rushil.eu: the site language (de, lv …) is kept in links to other tools; the course itself shows EN for it.
const siteLangs=['en','ru','de','nl','pl','lt','lv','et'],out=()=>L?(siteLangs.includes(lo)&&lo!=='ru'?lo:'en'):'ru'
// Rushil.eu: course 8 (sales) is not published; the list follows the loaded courses.
const ids=Object.keys(Series).map(Number).sort((a,b)=>a-b),after=id=>ids[(ids.indexOf(id)+1)%ids.length]
const language=()=>L?'en':'ru',pick=(ru,en)=>L?en:ru,words=s=>s.split('|')[L]||s,format=t=>String(t/60|0).padStart(2,'0')+':'+String(t%60|0).padStart(2,'0'),cap=t=>Math.max(0,Math.min(D.duration,t)),scene=()=>Math.min(D.rows.length-1,pos/D.step|0),chapter=()=>Math.floor(scene()/D.stride)
function kill(){if(utterance){utterance.onend=utterance.onerror=null;speechSynthesis.cancel();utterance=null}slot=-1}
function status(){ $('play').textContent=playing?pick('Пауза','Pause'):pos>=D.duration?pick('Сначала','Replay'):pick('Смотреть','Play')
 $('voice').textContent=(onVoice?'✓ ':'')+pick('Голос','Voice');$('voice').setAttribute('aria-pressed',String(onVoice));$('speed').disabled=onVoice}
function speak(q){
 if(!onVoice||!playing||q===slot||q>=2*D.rows.length)return
 kill();slot=q
 if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){voiceFail();return}
 let text=D.rows[q>>1][2+(q%2)][L]
 if(!L)text=text.replace(/HPL/g,'эйч пи эл').replace(/MDF/g,'эм дэ эф').replace(/HDF/g,'эйч ди эф').replace(/ДСП/g,'дэ эс пэ').replace(/ мм(?=\s|[.,?!]|$)/g,' миллиметров')
 let a=new SpeechSynthesisUtterance(text);a.lang=L?'en-GB':'ru-RU'
 const all=speechSynthesis.getVoices(),matches=all.filter(v=>v.lang.toLowerCase().startsWith(language()))
 const chosen=matches.find(v=>v.localService&&v.default)||matches.find(v=>v.localService)||matches[0]
 if(chosen)a.voice=chosen
 a.rate=1.04;utterance=a;a.onend=()=>{if(a===utterance)utterance=null}
 a.onerror=()=>{if(a===utterance)voiceFail()};ending=performance.now()+18500;speechSynthesis.speak(a)
}
function voiceFail(){kill();onVoice=false;status();$('message').textContent=pick('Этот браузер не смог озвучить текст. Проверьте голос для выбранного языка.','Read-aloud unavailable. Check that your browser has a voice for this language.')}
function update(force=false){
 const q=Math.min(2*D.rows.length-1,pos/beat|0),a=D.rows[scene()]
 if(force||q!==lastCue){
 lastCue=q;$('headline').textContent=a[1][L];$('caption').textContent=a[2+q%2][L]
 ;[...$('chapters').children].forEach((el,i)=>{el.classList.toggle('on',i===chapter());if(i===chapter())el.setAttribute('aria-current','step');else el.removeAttribute('aria-current')})
 speak(q)
 }
 $('range').value=pos;$('time').textContent=format(pos)+' / '+format(D.duration)
 let still=pos%D.step
 drawAcademy(ctx,playing||pos>=D.duration ? pos : pos-still+Math.max(.65,Math.min(D.step-.8,still)),L,false,D)
}
function loop(now){
 if(!playing)return
 if(now-last>1000/30){
 last=now;let time=cap(base+(now-epoch)*.001*Number($('speed').value))
 if(onVoice&&utterance&&time>=(slot+1)*beat){
 if(now<ending){time=(slot+1)*beat-.008;base=time;epoch=now}else voiceFail()
 }
 pos=time;update()
 if(pos>=D.duration){pause();return}
 }
 frame=requestAnimationFrame(loop)
}
function pause(){playing=false;cancelAnimationFrame(frame);kill();status();update()}
function play(){if(pos>=D.duration)pos=0;else if(onVoice&&pos%beat>1)pos=Math.floor(pos/beat)*beat
 playing=true;epoch=performance.now();base=pos;status();update(true);cancelAnimationFrame(frame);frame=requestAnimationFrame(loop)}
function seek(target){kill();pos=cap(target);base=pos;epoch=performance.now();if(pos>=D.duration)pause();update(true);status()}
function jump(t){seek(t);$('stage').scrollIntoView({block:'start'});play()}
function populate(){
 document.documentElement.lang=language();$('lang').textContent=pick('EN','RU')
 document.querySelectorAll('[data-i]').forEach(x=>x.textContent=words(x.dataset.i))
 $('course').replaceChildren()
 for(const n of ids)$('course').add(new Option('0'+n+'   /   '+Series[n].titles[L],String(n)))
 $('course').value=String(D.id);$('duration').textContent=format(D.duration);$('range').max=D.duration
 $('title').textContent=D.titles[L];document.title=D.titles[L]+' · Rushil Academy'
 $('subtitle').textContent=D.chapters.map(a=>a[L]).join('   ·   ')
 $('range').setAttribute('aria-label',pick('Время','Time'))
 $('chapters').replaceChildren();D.chapters.forEach((v,i)=>{let b=document.createElement('button'),a=document.createElement('time'),n=document.createElement('span');a.textContent=format(D.step*D.stride*i);n.textContent=v[L];b.append(a,n);b.onclick=()=>jump(i*D.step*D.stride);$('chapters').append(b)})
 $('transbody').replaceChildren();D.rows.forEach((a,i)=>{let el=document.createElement('article'),b=document.createElement('button'),p=document.createElement('p');b.textContent=format(i*D.step)+'   ·   '+a[1][L];b.onclick=()=>jump(i*D.step);p.textContent=a[2][L]+' '+a[3][L];el.append(b,p);$('transbody').append(el)})
 $('message').textContent='';$('link').hidden=location.protocol==='file:';$('address').hidden=true
 let next=after(D.id)
 $('next').href='?course='+next+'&lang='+out()
 $('next').textContent='0'+next+'   /   '+Series[next].titles[L]+'  →'
 $('kit').href='../materials/index.html?lang='+out()+(D.id===3?'&use=3':'')
 $('task').href='../academy/index.html?lang='+out()+'#brief'
 $('back').textContent='−'+beat+' s'
 status();update(true)
}
function change(n){pause();D=Series[n];try{document.dispatchEvent(new CustomEvent('rushil:academy',{detail:{action:'course_open',course:D.id,lang:out()}}))}catch{};beat=D.step/2;pos=base=0;lastCue=-1;populate();window.scrollTo(0,0)}
$('next').onclick=e=>{e.preventDefault();change(after(D.id))}
$('course').onchange=()=>change(+$('course').value)
$('play').onclick=()=>playing?pause():play()
$('back').onclick=()=>seek(pos-beat)
$('range').oninput=()=>{let target=+$('range').value;pause();seek(target)}
$('speed').onchange=()=>{base=pos;epoch=performance.now()}
$('voice').onclick=()=>{kill();onVoice=!onVoice;$('message').textContent='';if(onVoice)$('speed').value='1';status();if(onVoice)play();else{base=pos;epoch=performance.now()}}
$('lang').onclick=()=>{kill();L=1-L;populate()}
$('go').onclick=()=>{pause();$('transcript').open=true}
$('link').onclick=async()=>{let u=new URL(location.href);u.search='';u.hash='';u.searchParams.set('lang',language());u.searchParams.set('course',D.id);u.searchParams.set('t',chapter()*D.step*D.stride)
 try{await navigator.clipboard.writeText(u.href);$('link').textContent=pick('Ссылка скопирована','Link copied');setTimeout(()=>$('link').textContent=words($('link').dataset.i),1800)}catch{$('address').value=u.href;$('address').hidden=false;$('address').select()}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
populate();document.fonts.ready.then(()=>update(true))
})()
