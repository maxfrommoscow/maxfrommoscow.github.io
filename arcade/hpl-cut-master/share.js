'use strict';
// Additional strings use the existing game language and terminology.
const shareWords=({
  "en": {
    "share": "Share result",
    "challenge": "Challenge",
    "exit": "Leave challenge",
    "them": "Opponent",
    "you": "You",
    "rule": "Leave a larger offcut. If the areas match, the faster time wins.",
    "won": "You won!",
    "lost": "Your opponent won",
    "draw": "It’s a tie!",
    "bad": "Invalid challenge link. Starting a regular game.",
    "beat": "Can you do better?",
    "accept": "Accept challenge",
    "skip": "Play without comparing",
    "scan": "Scan to play the same order",
    "wait": "Creating your card…",
    "alt": "Your layout and a QR code to play",
    "link": "Link",
    "post": "Text",
    "notice": "Social buttons share the link. Save the PNG to post the image.",
    "manual": "Copy the selected text.",
    "copied": "Link copied.",
    "both": "Result and link copied.",
    "copy": "Copy challenge link",
    "noMenu": "Copy the text or save the PNG.",
    "card": "Share card",
    "noCard": "No image available. Share the text or link."
  },
  "de": {
    "share": "Ergebnis teilen",
    "challenge": "Herausforderung",
    "exit": "Herausforderung beenden",
    "them": "Gegner",
    "you": "Du",
    "rule": "Lass ein größeres Reststück übrig. Bei gleicher Fläche gewinnt die kürzere Zeit.",
    "won": "Du hast gewonnen!",
    "lost": "Dein Gegner hat gewonnen",
    "draw": "Unentschieden!",
    "bad": "Ungültiger Link. Das normale Spiel startet.",
    "beat": "Schaffst du mehr?",
    "accept": "Herausforderung annehmen",
    "skip": "Ohne Vergleich spielen",
    "scan": "Scannen und denselben Auftrag spielen",
    "wait": "Karte wird erstellt…",
    "alt": "Dein Zuschnitt und der QR-Code zum Spiel",
    "link": "Link",
    "post": "Text",
    "notice": "Die Schaltflächen teilen den Link. Speichere das PNG, um das Bild zu posten.",
    "manual": "Kopiere den markierten Text.",
    "copied": "Link kopiert.",
    "both": "Ergebnis und Link kopiert.",
    "copy": "Link zur Herausforderung kopieren",
    "noMenu": "Kopiere den Text oder speichere das PNG.",
    "card": "Karte teilen",
    "noCard": "Bild nicht verfügbar. Teile den Text oder Link."
  },
  "pl": {
    "share": "Udostępnij wynik",
    "challenge": "Wyzwanie",
    "exit": "Zakończ wyzwanie",
    "them": "Rywal",
    "you": "Ty",
    "rule": "Zostaw większy kawałek płyty. Przy równej powierzchni wygrywa krótszy czas.",
    "won": "Wygrywasz!",
    "lost": "Wygrywa rywal",
    "draw": "Remis!",
    "bad": "Nieprawidłowy link. Rozpoczynasz zwykłą grę.",
    "beat": "Pobijesz ten wynik?",
    "accept": "Podejmij wyzwanie",
    "skip": "Graj bez porównywania wyników",
    "scan": "Zeskanuj kod i zagraj w to samo zamówienie",
    "wait": "Tworzenie karty…",
    "alt": "Twój rozkrój i kod QR do gry",
    "link": "Link",
    "post": "Tekst",
    "notice": "Przyciski udostępniają link. Aby dodać obraz, zapisz plik PNG.",
    "manual": "Skopiuj zaznaczony tekst.",
    "copied": "Link skopiowany.",
    "both": "Wynik i link skopiowane.",
    "copy": "Kopiuj link do wyzwania",
    "noMenu": "Skopiuj tekst lub zapisz PNG.",
    "card": "Udostępnij kartę",
    "noCard": "Obraz niedostępny. Udostępnij tekst lub link."
  },
  "lt": {
    "share": "Dalytis rezultatu",
    "challenge": "Iššūkis",
    "exit": "Baigti iššūkį",
    "them": "Varžovas",
    "you": "Jūs",
    "rule": "Palikite didesnę atraižą. Jei plotai vienodi, laimi greitesnis žaidėjas.",
    "won": "Laimėjote!",
    "lost": "Laimėjo varžovas",
    "draw": "Lygiosios!",
    "bad": "Netinkama nuoroda. Pradedamas įprastas žaidimas.",
    "beat": "Ar pavyks geriau?",
    "accept": "Priimti iššūkį",
    "skip": "Žaisti be palyginimo",
    "scan": "Nuskaitykite kodą ir atlikite tą pačią užduotį",
    "wait": "Ruošiama kortelė…",
    "alt": "Jūsų išdėstymas ir žaidimo QR kodas",
    "link": "Nuoroda",
    "post": "Tekstas",
    "notice": "Mygtukais dalijamasi nuoroda. Norėdami skelbti vaizdą, išsaugokite PNG failą.",
    "manual": "Nukopijuokite pažymėtą tekstą.",
    "copied": "Nuoroda nukopijuota.",
    "both": "Rezultatas ir nuoroda nukopijuoti.",
    "copy": "Kopijuoti iššūkio nuorodą",
    "noMenu": "Nukopijuokite tekstą arba išsaugokite PNG failą.",
    "card": "Dalytis kortele",
    "noCard": "Vaizdas nepasiekiamas. Dalykitės tekstu arba nuoroda."
  },
  "lv": {
    "share": "Dalīties ar rezultātu",
    "challenge": "Izaicinājums",
    "exit": "Beigt izaicinājumu",
    "them": "Pretinieks",
    "you": "Jūs",
    "rule": "Atstājiet lielāku atgriezumu. Ja laukumi ir vienādi, uzvar ātrākais.",
    "won": "Jūs uzvarējāt!",
    "lost": "Uzvarēja pretinieks",
    "draw": "Neizšķirts!",
    "bad": "Nederīga saite. Sākas parasta spēle.",
    "beat": "Vai varat labāk?",
    "accept": "Pieņemt izaicinājumu",
    "skip": "Spēlēt bez salīdzināšanas",
    "scan": "Noskenējiet kodu un izpildiet to pašu pasūtījumu",
    "wait": "Gatavojam kartīti…",
    "alt": "Jūsu izkārtojums un spēles QR kods",
    "link": "Saite",
    "post": "Teksts",
    "notice": "Ar pogām var kopīgot saiti. Lai publicētu attēlu, saglabājiet PNG failu.",
    "manual": "Nokopējiet atlasīto tekstu.",
    "copied": "Saite nokopēta.",
    "both": "Rezultāts un saite nokopēti.",
    "copy": "Kopēt izaicinājuma saiti",
    "noMenu": "Nokopējiet tekstu vai saglabājiet PNG failu.",
    "card": "Dalīties ar kartīti",
    "noCard": "Attēls nav pieejams. Kopīgojiet tekstu vai saiti."
  },
  "et": {
    "share": "Jaga tulemust",
    "challenge": "Väljakutse",
    "exit": "Lõpeta väljakutse",
    "them": "Vastane",
    "you": "Sina",
    "rule": "Jäta suurem jääk. Võrdse pindala korral võidab kiirem mängija.",
    "won": "Võitsid!",
    "lost": "Vastane võitis",
    "draw": "Viik!",
    "bad": "Vigane link. Algab tavaline mäng.",
    "beat": "Kas suudad paremini?",
    "accept": "Võta väljakutse vastu",
    "skip": "Mängi võrdluseta",
    "scan": "Skanni kood ja proovi sama tellimust",
    "wait": "Kaardi loomine…",
    "alt": "Sinu paigutus ja mängu QR-kood",
    "link": "Link",
    "post": "Tekst",
    "notice": "Nupud jagavad linki. Pildi avaldamiseks salvesta PNG-fail.",
    "manual": "Kopeeri valitud tekst.",
    "copied": "Link kopeeritud.",
    "both": "Tulemus ja link kopeeritud.",
    "copy": "Kopeeri väljakutse link",
    "noMenu": "Kopeeri tekst või salvesta PNG-fail.",
    "card": "Jaga kaarti",
    "noCard": "Pilt pole saadaval. Jaga teksti või linki."
  },
  "ru": {
    "share": "Поделиться результатом",
    "challenge": "Вызов",
    "exit": "Выйти из вызова",
    "them": "Соперник",
    "you": "Вы",
    "rule": "Сохраните больший остаток. При равной площади побеждает тот, кто справился быстрее.",
    "won": "Вы победили!",
    "lost": "Победил соперник",
    "draw": "Ничья!",
    "bad": "Ссылка на вызов недействительна. Открыта обычная игра.",
    "beat": "Сможете лучше?",
    "accept": "Принять вызов",
    "skip": "Играть без сравнения",
    "scan": "Сканируйте код и сыграйте тот же заказ",
    "wait": "Готовим карточку…",
    "alt": "Ваш раскрой и QR-код для игры",
    "link": "Ссылка",
    "post": "Текст",
    "notice": "Кнопки соцсетей передают ссылку. Для публикации картинки сохраните PNG.",
    "manual": "Скопируйте выделенный текст.",
    "copied": "Ссылка скопирована.",
    "both": "Результат и ссылка скопированы.",
    "copy": "Скопировать ссылку на вызов",
    "noMenu": "Скопируйте текст или сохраните PNG.",
    "card": "Поделиться карточкой",
    "noCard": "Картинка недоступна. Можно поделиться текстом или ссылкой."
  },
  "nl": {
    "share": "Resultaat delen",
    "challenge": "Uitdaging",
    "exit": "Uitdaging beëindigen",
    "them": "Tegenstander",
    "you": "Jij",
    "rule": "Houd een groter reststuk over. Bij gelijke oppervlakte wint de snelste tijd.",
    "won": "Je hebt gewonnen!",
    "lost": "Je tegenstander heeft gewonnen",
    "draw": "Gelijkspel!",
    "bad": "Ongeldige link. Een gewoon spel begint.",
    "beat": "Kun jij het beter?",
    "accept": "Uitdaging aangaan",
    "skip": "Spelen zonder vergelijking",
    "scan": "Scan de code en speel dezelfde order",
    "wait": "Kaart wordt gemaakt…",
    "alt": "Je indeling en een QR-code voor het spel",
    "link": "Link",
    "post": "Tekst",
    "notice": "De knoppen delen de link. Sla de PNG op om de afbeelding te plaatsen.",
    "manual": "Kopieer de geselecteerde tekst.",
    "copied": "Link gekopieerd.",
    "both": "Resultaat en link gekopieerd.",
    "copy": "Link naar uitdaging kopiëren",
    "noMenu": "Kopieer de tekst of sla de PNG op.",
    "card": "Kaart delen",
    "noCard": "Geen afbeelding beschikbaar. Deel de tekst of de link."
  }
})[LANG];
// Each URL carries only the job, elapsed seconds, and coordinates. No account data.
// Version 1 stores three bytes per piece (12-bit X, 11-bit Y, one rotation bit).
function encodeRun(id,time,ps){
  const seconds=Math.min(0xffffff,Math.max(0,Math.floor(time)));
  const bytes=[0x10+id,seconds>>16,(seconds>>8)&255,seconds&255];
  for(const p of ps.slice().sort((a,b)=>a.t-b.t)){
    const packed=(p.x<<12)|(p.y<<1)|Number(p.rot);
    bytes.push(packed>>16,(packed>>8)&255,packed&255)
  }
  return btoa(String.fromCharCode(...bytes)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
}
function decodeRun(code){
  if(typeof code!=='string'||!/^[A-Za-z0-9_-]{50,80}$/.test(code))return null;
  try{
    const b=Uint8Array.from(atob(code.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0));
    const level=b[0]-0x10,j=jobs[level];
    if(!j||b.length!==4+3*j.layout.length)return null;
    const time=(b[1]<<16)+(b[2]<<8)+b[3],ps=[];
    let i=4;
    for(const [t,type] of j.types.entries())for(let n=0;n<type[3];n++){
      const v=(b[i++]<<16)|(b[i++]<<8)|b[i++],rot=!!(v&1);
      const p=part(j,t,rot,v>>12,(v>>1)&2047);
      if(rot!==p.rot||!valid(p,ps))return null;
      ps.push(p)
    }
    if(encodeRun(level,time,ps)!==code)return null;
    return {level,time,off:largest(ps)}
  }catch{return null}
}
function duelLink(page,id,time,ps){
  const url=new URL(page);
  if(url.hostname==='rushil.eu')url.hostname='www.rushil.eu';
  url.hash='';url.search='';
  url.searchParams.set('lang',LANG);
  url.searchParams.set('duel',encodeRun(id,time,ps));
  return url.href
}
function duelVerdict(their,mine,seconds){
  const d=area(mine)-area(their.off);
  return Math.sign(d||their.time-seconds)
}
const incomingCode=new URLSearchParams(location.search).get('duel');
let rival=decodeRun(incomingCode);
function leaveChallenge(){
  rival=null;$('rival').hidden=true;
  const u=new URL(location.href);u.searchParams.delete('duel');
  try{history.replaceState(history.state,'',u.href)}catch{}
}
function refreshDuel(){
  if(rival&&rival.level!==level)leaveChallenge();
  $('rival').hidden=!rival;
  if(!rival)return;
  $('rivalStats').textContent=shareWords.them+' · '+sqm(area(rival.off))+' · '+stamp(rival.time);
  $('goal').textContent=shareWords.rule
}
function displayDuelResult(off){
  if(!rival)return;
  const rank=duelVerdict(rival,off,elapsed);
  $('medal').innerHTML=icon(rank>0?'trophy':'check');
  $('done').textContent=rank>0?shareWords.won:rank<0?shareWords.lost:shareWords.draw;
  const line=(who,rect,secs)=>who+' · '+rect.w+' × '+rect.h+' '+T.mm+' · '+stamp(secs);
  $('outcome').textContent=line(shareWords.you,off,elapsed)+'\n'+line(shareWords.them,rival.off,rival.time)
}
function setupSharing(){
  $('shareLabel').textContent=shareWords.share;
  $('rivalTitle').textContent=shareWords.challenge;
  $('leaveDuel').title=shareWords.exit;
  $('leaveDuel').setAttribute('aria-label',shareWords.exit);
  $('shareResult').onclick=openShare;
  $('leaveDuel').onclick=()=>{leaveChallenge();$('goal').innerHTML=tr('goal',{x:sqm(goalArea)});paint()};
  if(!rival){
    if(incomingCode!==null){leaveChallenge();note(shareWords.bad,3700)}
    return
  }
  const r=rival.off;
  modal(shareWords.beat, '<div class="accept"><strong>'+jobName(job.name)+'</strong><p>'+tr('parts',{n:job.layout.length})+' · '+job.decor+'</p>'+
    '<div class="versus"><div><span>'+T.rest+'</span><b>'+sqm(area(r))+'</b></div><div><span>'+T.time+'</span><b>'+stamp(rival.time)+'</b></div></div>'+
    '<p>'+shareWords.them+' · '+r.w+' × '+r.h+' '+T.mm+'</p><p>'+shareWords.rule+'</p>'+
    '<button id="acceptDuel" class="primary">'+shareWords.accept+'</button><button id="skipDuel" class="textAction">'+shareWords.skip+'</button></div>');
  track('challenge_open',{order:rival.level+1});
  $('acceptDuel').onclick=()=>{track('challenge_accept',{order:rival.level+1});dialog.close()};
  $('skipDuel').onclick=()=>{dialog.close();$('leaveDuel').click()}
}
// This drawing is generated from the actual placement, never a screenshot of the user.
function drawCard(c,run,wood){
  const {ps,off,time,url,id}=run,j=jobs[id],paper='#f7f5eb',ink='#153e34',mint='#b3e8cd',orange='#ff965c';
  const fill=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
  const text=(s,x,y,px,color=paper,bold=true,max=1100)=>{
    c.font=(bold?'700 ':'400 ')+px+'px Inter, Arial, sans-serif';c.fillStyle=color;c.fillText(s,x,y,max)
  };
  const rect=(x,y,w,h,r,color)=>{
    c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=color;c.fill()
  };
  const logo=(x,y)=>{
    for(let i=2;i>=0;i--){
      const Y=y+i*13;c.beginPath();c.moveTo(x,Y);c.lineTo(x+31,Y-16);c.lineTo(x+62,Y);c.lineTo(x+31,Y+16);c.closePath();
      c.fillStyle=[orange,mint,'#59a78b'][i];c.strokeStyle=ink;c.lineWidth=3;c.fill();c.stroke()
    }
  };
  function plan(x,y,w){
    const scale=w/W,h=w/2;
    c.save();c.translate(x,y);
    fill(0,0,w,h,'#d7ad7b');
    if(wood)c.drawImage(wood,0,0,w,h);
    for(const p of ps){
      const X=p.x*scale,Y=p.y*scale,A=p.w*scale,B=p.h*scale;
      fill(X,Y,A,B,['#94dcb5df','#f7d997eb','#a6d9e7de','#ff986cdb'][p.t]);
      c.strokeStyle=ink;c.lineWidth=2;c.strokeRect(X,Y,A,B);
      const a=Math.max(A,B),b=Math.min(A,B);
      if(b<28||a<74)continue;
      c.save();c.translate(X+A/2,Y+B/2);
      if(A<B)c.rotate(-Math.PI/2);
      c.textAlign='center';c.textBaseline='middle';
      const name=partName(j.types[p.t][0]);
      const size=Math.min(24,b*.42,a/(name.length*.69));
      if(size>=15)text(name,0,0,size,ink);
      c.restore()
    }
    const a=off.x*scale,b=off.y*scale,d=off.w*scale,e=off.h*scale;
    c.save();c.beginPath();c.rect(a,b,d,e);c.clip();fill(a,b,d,e,'#fffae8c5');
    c.strokeStyle='#fff9e7';c.lineWidth=8;
    for(let i=-e;i<d;i+=22){c.beginPath();c.moveTo(a+i,b);c.lineTo(a+i+e,b+e);c.stroke()}
    c.restore();c.setLineDash([9,7]);c.lineWidth=2.2;c.strokeStyle=ink;
    if(d>3&&e>3)c.strokeRect(a+1,b+1,d-2,e-2);
    c.restore()
  }
  const height=1200;
  fill(0,0,1200,height,ink);
  for(let i=0;i<1200;i+=48){fill(i,0,1,height,'#ffffff08');fill(0,i,1200,1,'#ffffff08')}
  logo(53,61);text('HPL Cut Master',134,85,42);
  c.save();c.textAlign='right';text('RUSHIL DECOR',1143,79,28,mint);c.restore();
  text(jobName(j.name),50,184,62);
  text(tr('parts',{n:ps.length})+'   /   '+j.decor+' '+j.code+'   /   3660 × 1830 '+T.mm,54,232,29,mint,false);
  plan(54,270,1092);
  text(T.rest,54,883,30,mint,false,460);text(T.time,539,883,30,mint,false,274);
  text(sqm(area(off)),50,968,79,paper,true,454);text(stamp(time),535,968,time>=6000?60:77,paper,true,276);
  text(off.w+' × '+off.h+' '+T.mm,54,1016,29,mint,false);
  text(shareWords.beat,51,1125,57,orange,true,755);
  text(shareWords.scan,54,1170,29,paper,false,755);
  const qr=new CutMatrix(0,0);qr.addData(url);qr.make();
  const n=qr.getModuleCount(),side=316,step=Math.floor(side/(n+8)),pad=Math.floor((side-n*step)/2);
  rect(830,853,side,side,19,'#fff');
  for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(qr.isDark(y,x))fill(830+pad+x*step,853+pad+y*step,step,step,'#09291f')
}
function shareMessage(run){
  const j=jobs[run.id];
  return 'HPL Cut Master · '+jobName(j.name)+' · '+tr('parts',{n:run.ps.length})+'\n'+
    T.rest+' '+sqm(area(run.off))+' ('+run.off.w+' × '+run.off.h+' '+T.mm+') · '+T.time+' '+stamp(run.time)+'\n'+shareWords.beat
}
function networkTargets(url,msg){
  const u=encodeURIComponent(url);
  return [
    ['Telegram','https://t.me/share/url?url='+u+'&text='+encodeURIComponent(msg)],
    ['WhatsApp','https://wa.me/?text='+encodeURIComponent(msg+'\n'+url)],
    ['LinkedIn','https://www.linkedin.com/sharing/share-offsite/?url='+u],
    ['Facebook','https://www.facebook.com/sharer/sharer.php?u='+u]
  ]
}
async function buildCard(run){
  const wood=new Image();wood.src='assets/'+jobs[run.id].wood+'.webp';
  try{await wood.decode()}catch{}
  if(document.fonts)await document.fonts.ready;
  const canvas=document.createElement('canvas');canvas.width=canvas.height=1200;
  drawCard(canvas.getContext('2d'),run,wood.naturalWidth?wood:null);
  return new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('PNG')),'image/png'))
}
function openShare(){
  if(mode!=='done')return;
  const run={id:level,time:elapsed,off:largest(placed),ps:placed.slice(),url:duelLink(location.href,level,elapsed,placed)};
  const msg=shareMessage(run),full=msg+'\n'+run.url;
  const choices=networkTargets(run.url,msg);
  modal(shareWords.share,
    '<div id="sharing"><div class="cardBox"><span id="waitCard">'+shareWords.wait+'</span><img hidden id="sharePic" alt="'+shareWords.alt+'"></div>'+
    '<div class="channels">'+choices.map(([name])=>'<a target="_blank" rel="noopener noreferrer">'+name+'</a>').join('')+'</div>'+
    '<button class="primary" id="sendNative">'+icon('share')+shareWords.share+'</button>'+
    '<div class="shareTools"><button id="copyLink">'+icon('link')+shareWords.link+'</button><button id="copyPost">'+icon('copy')+shareWords.post+'</button><a id="saveCard" aria-disabled="true">'+icon('download')+'PNG</a></div>'+
    '<textarea id="copyFallback" aria-label="'+shareWords.manual+'" readonly hidden></textarea>'+
    '<div id="shareNotice" role="status">'+shareWords.notice+'</div></div>');
  const box=$('sharing'),image=$('sharePic'),save=$('saveCard'),info=$('shareNotice'),native=$('sendNative'),manual=$('copyFallback');
  track('share_open',{order:level+1});
  const shared=channel=>track('share_click',{channel,order:level+1});
  box.querySelectorAll('.channels a').forEach((a,i)=>{a.href=choices[i][1];a.addEventListener('click',()=>shared(choices[i][0].toLowerCase()))});
  save.addEventListener('click',()=>{if(!save.hasAttribute('aria-disabled'))shared('png')});
  const name='HPL-Cut-Master-'+job.code+'.png';
  let pngFile=null,blobURL=null,canSendImage=false;
  async function copy(value,success){
    try{
      await navigator.clipboard.writeText(value);info.textContent=success;manual.hidden=true
    }catch{
      manual.value=value;manual.hidden=false;manual.focus();manual.select();manual.setSelectionRange(0,value.length);info.textContent=shareWords.manual
    }
  }
  const hasNative=typeof navigator.share==='function';
  $('copyLink').onclick=()=>{shared('copy_link');copy(run.url,shareWords.copied)};
  $('copyPost').onclick=()=>{shared('copy_text');copy(full,shareWords.both)};
  if(!hasNative){
    native.innerHTML=icon('link')+shareWords.copy;
    $('copyLink').hidden=true;
    native.onclick=$('copyLink').onclick;
  }else{
    native.disabled=true;
    native.onclick=async()=>{
      try{
        const data=canSendImage?{files:[pngFile],text:full}:{text:msg,url:run.url};
        await navigator.share(data);shared(canSendImage?'native_card':'native')
      }catch(e){
        if(e.name!=='AbortError')info.textContent=shareWords.noMenu
      }
    }
  }
  dialog.addEventListener('close',()=>{if(blobURL)URL.revokeObjectURL(blobURL)},{once:true});
  buildCard(run).then(blob=>{
    if(!box.isConnected||!dialog.open)return;
    blobURL=URL.createObjectURL(blob);image.src=blobURL;image.hidden=false;$('waitCard').hidden=true;
    save.href=blobURL;save.download=name;save.removeAttribute('aria-disabled');
    if(hasNative&&typeof File==='function'){
      pngFile=new File([blob],name,{type:'image/png'});
      try{canSendImage=!!navigator.canShare?.({files:[pngFile],text:full})}catch{}
    }
    if(hasNative)native.innerHTML=icon('share')+(canSendImage?shareWords.card:shareWords.share)
  }).catch(()=>{
    if(!box.isConnected)return;
    box.querySelector('.cardBox').hidden=true;save.hidden=true;info.textContent=shareWords.noCard
  }).finally(()=>{native.disabled=false})
}
