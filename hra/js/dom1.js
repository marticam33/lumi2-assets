// LUMI 2 · Dom 1 · Zrkadlová ozvena otcovho domu (4 scény: izba, chodba, dielňa, povala a veža)
{
const cv=document.getElementById('c'),g=cv.getContext('2d');
const VW=1280,VH=720,TAU=Math.PI*2,clamp=(v,a,b)=>v<a?a:v>b?b:v,rnd=(a,b)=>a+Math.random()*(b-a);
const img=s=>{const i=new Image();i.src=s;return i};
const KB=.62,KT=.86;                       // mierka Tora a Tika (Tik je väčší)
const SHK='lumi2.shards',shGet=()=>{try{return JSON.parse(localStorage.getItem(SHK))||{}}catch(e){return{}}};
const V='?v=2012q';

// ================= zvuk =================
let AC=null,muted=!!LSET.mute;const BUF={};
const SFILES=['s-jump','s-land','s-step','s-place','s-crash','s-wrong','bonk','lever','secret','memory','pick','shard','cuckoo','gong','door','mirror',
  'h-srdce','h-vrzanie','h-pad','h-lak','h-krok','h-chichot','h-chrapot','h-kuku'];
const MUS=new Audio('snd/hudba-dom1-pokoj.mp3?v=2012p');MUS.loop=true;MUS.volume=.3*LSET.mus;MUS.preload='auto';
const MUT=new Audio('snd/hudba-dom1-napatie.mp3?v=2012p');MUT.loop=true;MUT.volume=0;MUT.preload='auto';let TENS=0;
function musMix(dt){let want=0;const t=S.tik,p=S.p;
  if(S.scene==='play'){if(S.grab||S.chase||t.state==='chase')want=1;else if(t.state==='search')want=.75;
    else if(t.on&&t.f===p.f&&!['sleep','slump','off'].includes(t.state)){const d=Math.abs(t.x-p.x);want=Math.max(t.sus*.9,d<800?.2+.45*(1-d/800):0)}
    if(S.a&&S.a.steps>0)want=Math.max(want,.85);if(S.hb>.1)want=Math.max(want,.5+S.hb*.4);if(S.sc==='D1')want=Math.max(want,.35)}
  TENS+=(want-TENS)*Math.min(1,dt*(want>TENS?1.6:.5));const base=.3*LSET.mus;MUS.volume=Math.max(0,base*(1-.85*TENS));MUT.volume=Math.max(0,Math.min(1,base*1.1*TENS));MUS.muted=MUT.muted=muted}
function audioInit(){if(AC)return;try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return}
  for(const n of ['tick1','tick2','gear'])fetch('img/'+n+'.mp3').then(r=>r.arrayBuffer()).then(b=>AC.decodeAudioData(b)).then(d=>BUF[n]=d).catch(()=>{});
  for(const n of SFILES)fetch('snd/'+n+'.mp3'+V).then(r=>r.arrayBuffer()).then(b=>AC.decodeAudioData(b)).then(d=>BUF[n]=d).catch(()=>{});
  MUS.muted=muted;MUS.play().catch(()=>{});MUT.muted=muted;MUT.currentTime=MUS.currentTime||0;MUT.play().catch(()=>{})}
function play(n,vol=1,rate=1){if(!AC||muted||!BUF[n])return false;const s=AC.createBufferSource(),v=AC.createGain();s.buffer=BUF[n];s.playbackRate.value=rate;v.gain.value=vol*LSET.sfx;s.connect(v).connect(AC.destination);s.start();return true}
function tone(f,d,type='sine',vol=.15,slide=0,delay=0){if(!AC||muted)return;vol*=LSET.sfx;const t=AC.currentTime+delay,o=AC.createOscillator(),v=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,f+slide),t+d);v.gain.setValueAtTime(vol,t);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v).connect(AC.destination);o.start(t);o.stop(t+d+.02)}
const sfx={
  jump:()=>play('s-jump',.4)||tone(300,.18,'triangle',.08,240),land:()=>play('s-land',.45),step:()=>play('s-step',.22,.9+Math.random()*.2),
  pick:()=>play('pick',.45)||tone(620,.15,'triangle',.1),place:()=>play('s-place',.5),crash:()=>play('s-crash',.7),wrong:()=>play('s-wrong',.45),
  hit:()=>play('bonk',.6),lever:()=>play('lever',.45),secret:()=>play('secret',.4),memory:()=>play('memory',.6),
  kuku:()=>play('cuckoo',.5),bong:i=>setTimeout(()=>play('gong',.5)||tone(196,1.6,'sine',.16),i*650),
  tik:()=>play('h-krok',.5),sting:()=>play('h-lak',.65),creak:()=>play('h-vrzanie',.45)};

// ================= vstup =================
const keys={},pressed={};
function kd(k){if(!keys[k])pressed[k]=true;keys[k]=true;audioInit();if(AC&&AC.state==='suspended')AC.resume()}
function ku(k){keys[k]=false}
const MAP={ArrowLeft:'L',KeyA:'L',ArrowRight:'R',KeyD:'R',ArrowUp:'U',KeyW:'U',ArrowDown:'D',KeyS:'D',Space:'J',Enter:'E',KeyE:'D',KeyM:'M',Escape:'X'};
addEventListener('keydown',e=>{const k=MAP[e.code];if(k){kd(k);e.preventDefault()}});
addEventListener('keyup',e=>{const k=MAP[e.code];if(k)ku(k)});
cv.addEventListener('pointerdown',e=>{kd('E');ptr(e)});cv.addEventListener('pointerup',()=>ku('E'));
for(const b of document.querySelectorAll('#touch button,#touch2 button')){const k=MAP[b.dataset.k];
  b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);b.classList.add('on');kd(k)});
  for(const ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,()=>{b.classList.remove('on');ku(k)})}
const tap=k=>{const v=pressed[k];pressed[k]=false;return v};
const anyTap=()=>['E','J','U','D','L','R'].some(k=>tap(k));
function ptr(e){if(!S||!S.ui||S.ui.type!=='dial')return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*VW,y=(e.clientY-r.top)/r.height*VH;
  const dx=x-VW/2,dy=y-330;if(Math.hypot(dx,dy)<240){let h=Math.round(Math.atan2(dx,-dy)/TAU*12);if(h<=0)h+=12;S.ui.hour=h;tone(900,.04,'square',.04)}else if(y>560)pressed.D=true}

// ================= obrázky =================
const BGI={};for(const k of ['bg-detska-izba','bg-chodba','bg-dielna','bg-pracovna','bg-povala','bg-veza'])BGI[k]=img('img/dom1/'+k+'.webp');
const P1={};for(const k of ['kreslo','lampa-olejova','lampa-olejova-zhasnuta','zvon-pokoj','zvon-rozhojdany','kniznica-zatvorena','kniznica-pootocena','nastenne-hodiny','debna-hodiny',
  'otcove-hodiny-zatvorene','otcove-hodiny-otvorene','otcove-hodiny-polnoc','stolik-zatvoreny','stolik-otvoreny','kukuckove-hodiny','kukucka-1','kukucka-2','kukucka-3','zrkadlo-tmave','zrkadlo-svietiace','zrkadlo-otvorene',
  'ozubene-koleso','kyvadlo-pasca','kyvadlo','zavazie','maly-klucik','velky-kluc','fotka-v-rame','padacie-dvierka-zatvorene','padacie-dvierka-otvorene','svietnik',
  'stuzka-ela','zosit-ela','zaves-1','zaves-2','zaves-3','kriedova-sipka','rucicka','svetlo-okno'])P1[k]=img('img/dom1/prop-'+k+'.webp'+V);
const MOON=img('img/dom1/mesiac-kliatba.webp'),LADI=img('img/prostredie/rebrik-drevo.webp');
const ok=i=>i&&i.complete&&i.naturalWidth>0;
function pim(k,x,bot,h,flip=false,a=1){const i=P1[k];if(!ok(i))return false;const w=i.naturalWidth*h/i.naturalHeight;g.save();g.globalAlpha*=a;if(flip){g.translate(x,0);g.scale(-1,1);x=0}g.drawImage(i,x-w/2,bot-h,w,h);g.restore();return true}
const ITEMS={tkey:['velky-kluc',44,'Tikov kľúč'],kluc:['maly-klucik',34,'kľúčik'],kyv:['kyvadlo',64,'kyvadlo'],stuzka:['stuzka-ela',40,'Elina stužka'],zosit:['zosit-ela',46,'Elin zošit']};
function drawItem(id,x,y,s=1){const it=ITEMS[id];if(!it)return;if(pim(it[0],x,y+it[1]*s/2,it[1]*s))return;
  // dočasne, kým Grok nedodá obrázok: jemná žiara
  g.save();g.fillStyle=id==='stuzka'?'#ff7fb0':id==='zosit'?'#e8d9b0':'#e8c25a';g.shadowColor=g.fillStyle;g.shadowBlur=14;g.beginPath();g.arc(x,y,9*s,0,TAU);g.fill();g.restore()}

// ================= scény =================
// floors: y podlahy a úseky, kade sa dá chodiť; ladders: x, z ktorej podlahy na ktorú
const SC={
  A:{name:'Prázdna posteľ',W:1280,H:720,panels:[['bg-detska-izba',0]],floors:[{y:640,s:[[60,1250]]}],ladders:[],dark:.62,
     hides:[{f:0,x:250,k:'postel',l:'↓ vliezť pod posteľ',safe:1},{f:0,x:70,k:'skrina',l:'↓ skryť sa do skrine',safe:1}],start:{x:640,f:0}},
  B:{name:'Tikova obchôdzka',W:2560,H:720,panels:[['bg-chodba',1],['bg-chodba',0]],floors:[{y:640,s:[[40,2530]]}],ladders:[],dark:.86,
     hides:[{f:0,x:560,k:'hodiny',l:'↓ vliezť do skrinky hodín',safe:1},{f:0,x:1250,k:'debna',l:'↓ skrčiť sa za debnu',safe:1},{f:0,x:1760,k:'zaves',l:'↓ schovať sa za záves',safe:0}],
     moon:[1095,1465],start:{x:70,f:0}},
  C:{name:'Fotka a kukučka',W:2560,H:720,panels:[['bg-pracovna',0],['bg-dielna',0]],floors:[{y:640,s:[[40,2530]]}],ladders:[],dark:.66,hides:[],start:{x:70,f:0}},
  D1:{name:'Povala',W:2560,H:720,panels:[['bg-povala',0],['bg-povala',1]],floors:[{y:640,s:[[40,2530]]}],ladders:[],dark:.8,hides:[{f:0,x:300,k:'truhla',l:'↓ skryť sa za truhly',safe:1}],start:{x:70,f:0}},
  D2:{name:'Hodinová veža',W:1280,H:1440,panels:null,floors:[{y:1290,s:[[270,1010]]},{y:880,s:[[300,600],[680,1000]]},{y:600,s:[[405,600],[680,1000]]}],
     ladders:[{x:975,from:0,to:1},{x:430,from:1,to:2}],dark:.72,hides:[],start:{x:300,f:0}}};
const ORDER=['A','B','C','D1','D2'];
const SHARDS={B:{x:1290,f:0,i:0},C:{x:80,f:0,i:1},D2:{x:990,f:2,i:2}};
const CHAIR=2330,CLOCKD2=640;

// ================= stav =================
let S,SCN=SC.A;
function newState(){S={scene:'title',t:0,time:0,sc:'A',cam:0,camY:0,
  p:{x:640,y:640,f:0,hv:0,vy:0,air:false,face:'R',mode:'stand',anim:0,wd:0,sneak:false,hide:null,hideSeen:false,lad:null,pull:0,inv:0,turn:null,cool:0,knock:0,sq:0},
  cp:{x:640,f:0},inv:{},placed:{kyv:false,tkey:false,w:false},seen:{},bubble:null,hint:null,hintT:0,tikMsg:null,ui:null,fade:0,shake:0,hb:0,hbT:0,
  tik:{on:false,x:0,f:0,face:-1,state:'off',st:0,sus:0,cy:0,ph:0,lo:0,hi:0},items:[],
  a:null,b:null,c:null,d1:null,d2:null,falls:0,photoH:2+Math.floor(Math.random()*9),grab:null,chase:false,midnight:false,mem:0,roomT:0,trans:null,cut:0}}
newState();
const say=(text,dur=3)=>{S.bubble={text,t:dur}},tikSay=(text,dur=2.2)=>{S.tikMsg={text,t:dur}};
function thought(id,text,dur=2.8){if(S.seen[id])return;S.seen[id]=1;say(text,dur)}
function hint(id,text,dur=6){if(S.seen[id])return;S.seen[id]=1;S.hint=text;S.hintT=dur}
const FYf=f=>SCN.floors[f].y;
function segAt(f,x){const ss=SCN.floors[f].s;let best=ss[0],bd=1e9;for(const s of ss){const d=x<s[0]?s[0]-x:x>s[1]?x-s[1]:0;if(d<bd){bd=d;best=s}}return best}
const onSeg=(f,x)=>SCN.floors[f].s.some(s=>x>=s[0]&&x<=s[1]);
function warp(f,x){const p=S.p;p.f=f;p.x=x;p.y=FYf(f);p.air=false;p.vy=0;p.hv=0;p.lad=null;p.mode='stand';p.hide=null;p.sneak=false;camSnap()}
function camSnap(){const p=S.p;S.cam=clamp(p.x-VW/2,0,SCN.W-VW);S.camY=clamp(p.y-VH*.72,0,SCN.H-VH)}

// ================= scény: začiatok a reset =================
function enterScene(id){S.sc=id;SCN=SC[id];S.items=[];S.tik.on=false;S.tik.state='off';S.chase=false;S.hint=null;
  const st=SCN.start;S.cp={x:st.x,f:st.f};warp(st.f,st.x);S.roomT=3;S.fade=1;
  if(id==='A'){S.a={phase:0,lamp:true,ribbon:false,steps:0,t:0,door:0,kuku:0};S.p.air=true;S.p.y=470;S.p.vy=-200;S.p.x=640;
    setTimeout(()=>{if(S.sc==='A')say('Ela?! … Toto je náš dom. Ale je taký… tichý.',3.2)},1400);
    setTimeout(()=>{if(S.sc==='A'&&!S.a.ribbon)thought('ribbon0','Na Elinej posteli sa niečo ružové leskne…',3)},6000)}
  if(id==='B'){S.b={stir:0,stirs:0,key:false,giggle:false,trig:false,loops:0,snore:0};resetTikB()}
  if(id==='C'){S.c={book:false,kuku:0,kukuDone:false,drawer:false,hand:7};setTimeout(()=>{if(S.sc==='C')say('Otcova dielňa… Tu vždy voňalo olejom a drevom.',3)},900)}
  if(id==='D1'){S.d1={jam:false,tick:0};setTimeout(()=>{if(S.sc==='D1')say('Povala. Odtiaľto vedie rebrík do hodinovej veže.',3)},900)}
  if(id==='D2'){S.d2={w:{x:860,f:2,y:600,fall:false,vy:0},hatch:false,bell:0,moon:0,mirror:0};setTimeout(()=>{if(S.sc==='D2')say('Otcove veľké hodiny! Tu dole je ich srdce.',3)},900)}}
function resetTikB(){const t=S.tik;Object.assign(t,{on:true,x:1000,f:0,face:1,state:S.b&&S.b.key?'slump':S.b&&S.b.trig?'sleep':'patrol',st:0,sus:0,cy:0,lo:380,hi:2120});if(t.state!=='patrol')t.x=CHAIR,t.face=-1}
function resetScene(){const p=S.p;
  if(S.sc==='A'){S.a.phase=1;S.a.steps=0;S.a.lamp=true;S.a.door=0;S.a.t=0;warp(0,640)}
  else if(S.sc==='B'){if(S.b.trig&&!S.b.key){S.b.stir=0;S.b.stirs=0}resetTikB();warp(0,S.cp.x)}
  else if(S.sc==='D2'){warp(0,880);const t=S.tik;Object.assign(t,{on:true,x:280,f:0,face:1,state:'chase',st:-1.5,sus:0,cy:0,climb:null});S.d2.hatch=false}
  else warp(S.cp.f,S.cp.x);p.inv=1.2}
function nextScene(){const i=ORDER.indexOf(S.sc);if(i<ORDER.length-1&&!S.trans){S.trans={to:ORDER[i+1],t:0};play('door',.4)}}

// ================= pohyb Tora =================
function move(dt){const p=S.p;
  if(p.hide){p.hv=0;p.mode='stand';if(tap('D')||tap('J')||tap('U')||keys.L||keys.R){p.hide=null;p.hideSeen=false;sfx.place()}pressed.L=pressed.R=false;return}
  if(p.pull>0){p.pull-=dt;p.hv=0;p.mode='stand';return}
  pressed.L=pressed.R=false;const dir=(keys.R?1:0)-(keys.L?1:0);if(p.lockU&&!keys.U)p.lockU=false;if(p.lockU)pressed.U=false;
  const lad=SCN.ladders.find(l=>Math.abs(p.x-l.x)<34&&((l.from===p.f&&keys.U)||(l.to===p.f&&keys.D))&&!(S.d2&&S.d2.hatch&&l.to===2));
  if(lad&&!p.air){p.mode='climb';p.lad=lad;p.x=lad.x;if(lad.to===p.f)p.y=FYf(p.f)+4;p.hv=0;p.anim=0;pressed.D=false;return}
  if(tap('D')&&!p.air&&p.cool<=0){const th=nearThing();if(th){th.act();p.cool=.25;return}p.sneak=!p.sneak;sfx.step();if(p.sneak)thought('sneak','Potichu… po špičkách. (↓ znova = vstať)',2.2);return}
  const nearLad=SCN.ladders.some(l=>Math.abs(p.x-l.x)<50&&l.from===p.f);
  if(tap('J')||(tap('U')&&!nearLad)){p.jb=.12;p.sneak=false}else if(p.jb>0)p.jb-=dt;
  if(p.jb>0&&!p.air){p.jb=0;p.vy=-620;p.air=true;sfx.jump()}
  if(dir){const f=dir>0?'R':'L';if(f!==p.face){p.turn={from:p.face,t:0};p.face=f}}
  const spd=p.sneak?88:200;
  if(p.knock){p.hv=p.knock;p.knock*=.88;if(Math.abs(p.knock)<25)p.knock=0}
  else{const hv0=p.hv||0;p.hv=hv0+clamp(dir*spd-hv0,-(dir?1500:1900)*dt,(dir?1500:1900)*dt);if(!dir&&Math.abs(p.hv)<8)p.hv=0}
  let nx=p.x+p.hv*dt;
  // prekážky v scéne
  nx=blockers(nx,dir);
  if(!p.air){const sg=segAt(p.f,p.x);if(nx<sg[0]||nx>sg[1]){if(p.f>0){p.air=true;p.vy=40}else nx=clamp(nx,sg[0],sg[1])}}
  else{const s0=SCN.floors[0].s;nx=clamp(nx,s0[0][0],s0[s0.length-1][1])}
  p.wd=(p.wd||0)+Math.abs(nx-p.x);p.x=nx;
  if(p.air){const y0=p.y;p.vy+=1700*dt;p.y+=p.vy*dt;
    if(p.vy>0){let land=-1;for(let f=0;f<SCN.floors.length;f++){const fy=FYf(f);if(y0<=fy+1&&p.y>=fy&&onSeg(f,p.x)){if(land<0||fy<FYf(land))land=f}}
      if(land>=0){const v=p.vy;p.y=FYf(land);p.f=land;p.air=false;p.sq=Math.min(.22,.08+v/5000);p.vy=0;sfx.land();if(!p.sneak)din(p.x,v>700?650:420)}
      else if(p.y>SCN.H+200){warp(S.cp.f,S.cp.x)}}}
  p.mode=p.air?'jump':(Math.abs(p.hv)>40)?'walk':'stand';
  if(p.mode==='walk'&&!p.sneak){p.stepT=(p.stepT||0)+dt;if(p.stepT>.33){p.stepT=0;sfx.step()}}
  if(p.turn&&(p.turn.t+=dt)>.2)p.turn=null}
function climb(dt){const p=S.p,L=p.lad;const dy=keys.U?-1:keys.D?1:0;p.y+=dy*170*dt;p.anim+=dy?dt:0;
  if(p.y<=FYf(L.to)){p.y=FYf(L.to);p.f=L.to;p.mode='stand';p.lad=null;p.lockU=true;pressed.U=false;arrive()}
  else if(p.y>=FYf(L.from)){p.y=FYf(L.from);p.f=L.from;p.mode='stand';p.lad=null;pressed.D=false;p.cool=.3}}
function arrive(){if(S.sc==='D2'&&S.chase&&S.p.f===2&&!S.d2.hatch){S.d2.hatch=true;sfx.crash();S.shake=.5;
  const t=S.tik;setTimeout(()=>{if(t.f<2&&Math.abs(t.x-430)<200){tikSay('Au! Môj plechový nos! Otvor, ty malý…!',2.6);t.state='bang';t.st=0}},350);say('Bum! Dvierka sa za mnou zabuchli!',2.4)}}
function hurt(why,from){const p=S.p;if(p.inv>0||S.grab)return;sfx.hit();const d=Math.sign(p.x-from)||-1;p.inv=1.2;p.vy=-300;p.air=true;p.knock=d*330;say(why,1.8)}
// ================= predmety a prekážky v scénach =================
const LAMP=862,RIBBON=990,KUKUA={x:452,bot:330},PEND={x:820,py:110,L:470},GEAR=1650,MIRRORX=965,KNIZ=230,PHOTOX=262,KUKUC=1590,STOL=2250,WALLCL=[760,1460,2040];
const pendA=()=>Math.sin(S.time*1.9)*.95;
function blockers(nx,dir){const p=S.p;
  if(S.sc==='D1'&&!S.d1.jam){const L=GEAR-112,R=GEAR+112;if(p.x<=GEAR&&nx>L){nx=L;if(dir>0)hurt('Au! To koleso ma odhodilo!',GEAR)}if(p.x>GEAR&&nx<R){nx=R;if(dir<0)hurt('Au!',GEAR)}}
  if(S.sc==='D2'&&p.f===2&&!p.air){const w=S.d2.w;if(!w.fall&&!S.placed.w&&dir){const dx=w.x-nx;if(Math.sign(dx)===dir&&Math.abs(dx)<46){p.push=S.time;w.x+=dir*80*(1/60);nx=w.x-dir*46;
      if(w.x<676){w.fall=true;w.x=640;w.vy=0;sfx.crash();say('Padá!',1.2)}if(w.x>990)w.x=990}}}
  return nx}
function din(x,r){const t=S.tik;if(S.sc!=='B'||!t.on)return;
  if(['sleep','stir'].includes(t.state)){if(Math.abs(x-CHAIR)<r+150)S.b.stir+=.55}
  else if(['patrol','look','search'].includes(t.state)&&Math.abs(x-t.x)<r){t.state='search';t.st=0;t.tx=x;t.face=Math.sign(x-t.x)||t.face;tikSay('Čo to bolo?!',1.4)}}
function nearThing(){const p=S.p,n=(x,r=60,f=0)=>p.f===f&&Math.abs(p.x-x)<r,I=S.inv;
  for(const h of SCN.hides)if(n(h.x,46,h.f))return{label:h.l,act:()=>{p.hide=h;p.x=h.x;p.hv=0;p.sneak=false;p.hideSeen=tikSeesNow();sfx.place();thought('hide','Pst… Tu ma nenájde. (šípka = vyliezť)',2.4)}};
  if(S.sc==='A'){const a=S.a;
    if(n(LAMP,64)&&a.lamp)return{label:'↓ zhasnúť lampu',act:()=>{a.lamp=false;play('s-place',.3);tone(180,.3,'sine',.06,-80);if(a.phase>=1)say('Pst… tma ma schová.',2)}};
    if(n(RIBBON,70)&&!a.ribbon)return{label:'↓ vziať Elinu stužku',act:()=>{a.ribbon=true;I.stuzka=1;sfx.pick();say('Elina stužka… Bola tu. Ela, kde si?',3);a.phase=1;a.t=0}}}
  if(S.sc==='B'){const t=S.tik;if(!S.b.key&&['sleep','stir'].includes(t.state)&&p.x>CHAIR+15&&p.x<CHAIR+125)
      return{label:'↓ vytiahnuť kľúč',act:()=>{S.b.key=true;I.tkey=1;p.pull=.9;p.face='L';play('pick',.5);tone(900,.05,'square',.03);t.state='slump';t.st=0;tikSay('…tik… …ta…k…',2.6);setTimeout(()=>say('Mám Tikov kľúč! A Tik zastal.',2.6),900)}}}
  if(S.sc==='C'){const c=S.c;
    if(n(KNIZ,80)&&!c.book)return{label:'↓ potiahnuť červenú knihu',act:()=>{c.book=true;sfx.secret();say('Knižnica sa pootočila! Za ňou visí fotka.',2.8)}};
    if(n(PHOTOX,46)&&c.book)return{label:'↓ pozrieť fotku',act:()=>{S.ui={type:'photo'};sfx.pick()}};
    if(n(KUKUC,70)&&!c.kukuDone)return{label:'↓ nastaviť kukučku',act:()=>{S.ui={type:'dial',kind:'kuku',hour:c.hand};sfx.pick()}};
    if(n(STOL,80)&&!c.drawer){if(I.kluc)return{label:'↓ odomknúť zásuvku',act:()=>{c.drawer=true;delete I.kluc;I.kyv=1;sfx.place();say('Zásuvka cvakla… a vnútri je otcovo kyvadlo!',3)}};
      return{label:'↓ zásuvka',act:()=>say('Zamknuté. Chcelo by to malý kľúčik.',2.4)}}}
  if(S.sc==='D1'){if(!S.d1.jam&&I.kyv&&p.x<GEAR&&p.x>GEAR-230)return{label:'↓ zaseknúť koleso kyvadlom',act:()=>{S.d1.jam=true;delete I.kyv;play('gear',.5);sfx.crash();S.shake=.3;say('Koleso stojí! Rýchlo popri ňom.',2.4)}};
    if(S.d1.jam&&p.x>GEAR+90&&p.x<GEAR+260)return{label:'↓ vytiahnuť kyvadlo',act:()=>{S.d1.jam=false;I.kyv=1;sfx.pick();say('Kyvadlo mám späť. Koleso sa zase točí.',2.4)}}}
  if(S.sc==='D2'&&!S.midnight&&n(CLOCKD2,70,0)){const P=S.placed;
    if(I.kyv&&!P.kyv)return{label:'↓ vložiť kyvadlo',act:()=>{P.kyv=true;delete I.kyv;sfx.place();say('Kyvadlo sedí ako uliate.',2.2)}};
    if(I.tkey&&!P.tkey)return{label:'↓ vložiť kľúč',act:()=>{P.tkey=true;delete I.tkey;sfx.place();say('Tikov kľúč pasuje!',2.2)}};
    if(P.kyv&&P.tkey&&P.w)return{label:'↓ nastaviť polnoc',act:()=>{S.ui={type:'dial',kind:'clock',hour:11};sfx.pick()}};
    return{label:'↓ otcove hodiny',act:()=>{const m=[];if(!P.kyv)m.push('kyvadlo');if(!P.tkey)m.push('kľúč');if(!P.w)m.push('závažie');say('Hodiny stoja. Chýba: '+m.join(', ')+'.'+(P.w?'':' Závažie je hore vo veži.'),3.4)}}}
  return null}
function dialOK(){const u=S.ui;
  if(u.kind==='kuku'){const c=S.c;c.hand=u.hour;c.kuku=1.4;S.ui=null;
    if(u.hour===S.photoH){c.kukuDone=true;play('h-kuku',.6)||sfx.kuku();S.shake=.25;setTimeout(()=>{S.items.push({id:'zosit',x:KUKUC+60,f:0,y:400,vy:0});say('Z kukučky vypadol… Elin zošit!',2.6)},700)}
    else{sfx.kuku();setTimeout(sfx.wrong,500);setTimeout(()=>say(u.hour+' hodín? Nie… Na fotke bol iný čas.',2.8),500)}}
  else{if(u.hour===12){S.ui=null;LUMI2MINI.house(1,startMidnight,{play:(n,v,r)=>play(n,v||.5,r||1),tone})}else{sfx.wrong();S.ui=null;say('Nie. Brána sa otvára o polnoci – dvanásť.',2.6)}}}
function updUI(){const u=S.ui;
  if(u.type==='photo'||u.type==='zosit'){if(S.t-(u.t0||0)>.4&&(anyTap()||tap('X'))){S.ui=null;if(u.type==='zosit'){S.inv.kluc=1;sfx.pick();setTimeout(()=>say('Medzi stránkami bol malý kľúčik! A Ela nakreslila zrkadlo o polnoci…',3.6),300)}}return}
  if(tap('L')){u.hour=(u.hour+10)%12+1;tone(900,.04,'square',.04)}
  if(tap('R')){u.hour=u.hour%12+1;tone(900,.04,'square',.04)}
  if(tap('U')||tap('X')){S.ui=null;return}
  if(tap('D')||tap('J')||tap('E'))dialOK()}

// ================= Tik =================
function hideSafe(h){return h.safe||(h.k==='zaves'&&curtain()<.55)}
const curtain=()=>Math.max(0,Math.sin(S.time*.85)*.5+Math.sin(S.time*2.1)*.15+.2);   // 0 = visí rovno, >.55 = prievan ho odfúkol
const inMoon=x=>S.sc==='B'&&SCN.moon.some(m=>Math.abs(x-moonX(m))<75);
const moonX=m=>m+Math.sin(S.time*.22+m)*70;
const awake=t=>['patrol','look','search','tochair','chase'].includes(t.state);
function visRange(){const p=S.p;if(p.hide)return hideSafe(p.hide)?0:420;if(inMoon(p.x))return p.sneak?460:720;return p.sneak?150:400}
function tikSeesNow(){const t=S.tik,p=S.p;if(!t.on||!awake(t)||t.f!==p.f)return false;const dx=p.x-t.x;return t.state==='chase'?Math.abs(dx)<700:(Math.sign(dx)===t.face&&Math.abs(dx)<(inMoon(p.x)?720:420))}
function tikCatch(msg){if(S.grab||S.p.inv>0)return;S.grab={t:0,msg};sfx.sting();sfx.hit();S.tik.state='look';S.tik.st=0}
function grabEnd(){const m=S.grab.msg;S.grab=null;S.falls++;S.fade=1;resetScene();tikSay(m,2.4);
  say(S.falls<3?'Chytil ma… Musím byť tichší. Tma a úkryty sú moji priatelia.':'Znova… Potichu, Tor. Počkaj, kým sa otočí.',3)}
function tikGo(t,f,x,spd,dt){ // pohyb s lezením po rebríkoch, vráti true v cieli
  if(t.climb){const c=t.climb;c.t+=dt;t.cy=(FYf(c.tf)-FYf(t.f))*Math.min(1,c.t/1.2);if(c.t>1.2){t.f=c.tf;t.cy=0;t.x=c.x;t.climb=null}return false}
  let tx=x;if(t.f!==f){const up=f>t.f,cand=SCN.ladders.filter(l=>up?l.from===t.f:l.to===t.f);if(!cand.length)return true;
    const l=cand.reduce((a,b)=>Math.abs(a.x-t.x)<Math.abs(b.x-t.x)?a:b);tx=l.x;
    if(Math.abs(tx-t.x)<8){if(up&&l.to===2&&S.d2&&S.d2.hatch){t.face=1;return false}t.climb={t:0,tf:up?l.to:l.from,x:l.x};return false}}
  const dx=tx-t.x;t.face=Math.sign(dx)||t.face;const st=Math.min(Math.abs(dx),spd*dt);t.x+=Math.sign(dx)*st;t.ph+=dt*spd/22;
  if(st>0){t.stepT=(t.stepT||0)+dt*spd/70;if(t.stepT>.55){t.stepT=0;const d=Math.abs(t.x-S.p.x)+Math.abs(t.f-S.p.f)*300;if(d<1100)play('h-krok',.55*(1-d/1100))}}
  return t.f===f&&Math.abs(dx)<10}
function tikUpd(dt){const t=S.tik,p=S.p;if(!t.on)return;t.st+=dt;const sameF=t.f===p.f&&p.mode!=='climb';
  switch(t.state){
    case 'patrol':{const tx=t.face>0?t.hi:t.lo;if(tikGo(t,t.f,tx,72,dt)){t.state='look';t.st=0}break}
    case 'look':if(t.st>1.7){t.face*=-1;t.state='patrol';t.st=0;if(t.face<0&&S.sc==='B'){S.b.loops++;if(S.b.loops>=2||p.x>1500)S.b.trig=true}
        if(S.sc==='B'&&S.b.trig&&!S.b.key&&t.face>0){t.state='tochair';tikSay('Zíív… Tie staré pružiny… Len na chvíľočku si sadnem…',3)}}break;
    case 'tochair':if(tikGo(t,0,CHAIR,70,dt)){t.state='sleep';t.st=0;t.face=-1;t.sus=0}break;
    case 'search':{if(t.tx!=null&&!tikGo(t,t.f,t.tx,110,dt))break;t.tx=null;const k=Math.floor(t.st/1.2);if(k!==t.lk){t.lk=k;if(k>0)t.face*=-1;if(k===1)tikSay(['Kde si…?','Viem, že si tu…','Tik… tak… tik… tak…'][Math.floor(Math.random()*3)],1.6)}
      if(p.hide&&p.hideSeen&&sameF&&Math.abs(p.x-t.x)<400){t.state='chase';t.st=0}
      if(t.st>4.2){t.state=S.sc==='B'&&S.b.trig&&!S.b.key?'tochair':'patrol';t.st=0;if(p.hide)tikSay('Hm… asi sa mi to zdalo.',1.6)}break}
    case 'chase':{if(t.st<0)break;
      if(p.hide&&!p.hideSeen&&hideSafe(p.hide)&&S.sc!=='D2'){t.state='search';t.st=0;t.tx=p.x;tikSay('Kam sa len podel…?',1.6);break}
      const tf=p.mode==='climb'&&p.lad?(p.lad.from===t.f?p.lad.to:p.f):p.f;tikGo(t,tf,p.x,S.sc==='D2'?175:180,dt);
      if(S.sc==='B'&&t.st>7&&Math.abs(p.x-t.x)>500){t.state='search';t.st=0}break}
    case 'sleep':S.b.snore-=dt;if(S.b.snore<=0){S.b.snore=6;const d=Math.abs(p.x-CHAIR);if(d<1200)play('h-chrapot',.6*(1-d/1200))}
      if(!p.sneak&&p.mode==='walk'&&Math.abs(p.x-CHAIR)<380)S.b.stir+=dt*.9;S.b.stir=Math.max(0,S.b.stir-dt*.15);
      if(S.b.stir>=1){S.b.stir=0;S.b.stirs++;t.state='stir';t.st=0;if(S.b.stirs>=3){t.state='chase';t.st=0;sfx.sting();tikSay('Kto mi to dupoce pod nosom?! STÁŤ!',2.4)}else tikSay(['Mmm… kto… tik…?','Hm?! …nič… chrr…'][S.b.stirs-1],1.8)}break;
    case 'stir':if(t.st>1.1)t.state='sleep';break;
    case 'bang':if(t.st>1.6){t.st=0;play('bonk',.4);tikSay(['Otvor!','Bum! Bum!','Však ja si ťa nájdem!'][Math.floor(Math.random()*3)],1.4)}break}
  // zrak a sluch
  if(['patrol','look','search','tochair'].includes(t.state)&&sameF&&!S.grab&&p.inv<=0){const dx=p.x-t.x,r=visRange();
    const seen=Math.sign(dx)===t.face&&Math.abs(dx)<r&&Math.abs(t.cy)<1,heard=!p.sneak&&!p.hide&&p.mode==='walk'&&Math.abs(dx)<140;
    if(seen)t.sus=Math.min(1,t.sus+dt*(Math.abs(dx)<200?2.4:1.2));else t.sus=Math.max(0,t.sus-dt*.45);
    if(heard&&Math.sign(dx)!==t.face&&!t.turnT){t.turnT=.5;tikSay('Hm?',1)}
    if(t.turnT){t.turnT-=dt;if(t.turnT<=0){t.turnT=0;t.face=Math.sign(p.x-t.x)||t.face}}
    if(t.sus>=1){t.sus=0;t.state='chase';t.st=0;sfx.sting();tikSay('Stáť! Kto sa tu túla po nociach?!',2)}}
  // chytenie
  if(sameF&&Math.abs(t.cy)<1&&['chase','patrol','search','tochair'].includes(t.state)&&Math.abs(p.x-t.x)<48&&(!p.hide||p.hideSeen||!hideSafe(p.hide)))
    tikCatch(S.sc==='D2'?'Mám ťa! Polnoc nepatrí deťom!':'Marš do postele, mladý pán!')}

// ================= scénické udalosti =================
function updA(dt){const a=S.a,p=S.p;a.t+=dt;if(a.kuku>0)a.kuku-=dt;S.tik.x=1235;S.tik.f=0;
  if(a.phase===1){if(a.t>1.3&&!a.kk){a.kk=1;a.kuku=1.4;play('h-kuku',.7)||sfx.kuku();S.shake=.3;setTimeout(()=>say('Ššš! Kukučka! To muselo byť počuť v celom dome…',2.6),1000)}
    if(a.t>3.2){a.steps+=dt;a.stepT=(a.stepT||0)-dt;if(a.stepT<=0){a.stepT=.8;play("h-krok",.2+.55*Math.min(1,a.steps/5))}
      if(a.lamp&&a.steps>1.6&&!a.ls){a.ls=1;say('Kroky! Lampa ešte svieti…',2.2)}
      if(a.steps>5.5){a.phase=2;a.t=0;sfx.creak()}}}
  else if(a.phase===2){a.door=Math.min(1,a.t/1.2);
    if(a.t>1.5&&a.t<3.6&&!S.grab){if(a.lamp)tikCatch('Kto tu ešte svieti?! Hneď do postele!');else if((!p.hide||!hideSafe(p.hide))&&p.x>800)tikCatch('Ha! Ty nespíš, chlapče!')}
    if(a.t>=3.6&&!S.grab){a.phase=3;a.t=0;tikSay('Hm… tma ako vo vreci. Všetci spia. Tik… tak…',2.6);a.stepT=0}}
  else if(a.phase===3){a.door=Math.max(.3,1-a.t);a.stepT-=dt;if(a.t<4&&a.stepT<=0){a.stepT=.9;play('h-krok',.5*(1-a.t/4))}
    if(a.t>2.6)thought('dark','Uf… Tma ma schovala. Idem za Elou – cez chodbu.',3);if(p.x>1232&&a.t>1)nextScene()}
  if(a.phase<3&&p.x>1232)p.x=1232}
function updB(dt){const b=S.b,p=S.p,t=S.tik;
  hint('tik','Tik svieti lampášom. Drž sa v tme. ↓ = plaziť sa alebo skryť sa. Skoky počuje.',7);
  if(p.x>1840&&!b.giggle){b.giggle=1;S.arrowT=0;play('h-chichot',.8);setTimeout(()=>say('Ela?! To bol jej smiech… a tam je jej kriedová šípka!',3),2600)}
  if(S.arrowT!=null)S.arrowT+=dt;
  if(['sleep','stir','slump'].includes(t.state)&&p.x>1500)S.cp={f:0,x:1560};
  if(!b.key&&p.x>2495){p.x=2495;thought('needkey','Tik má na chrbte naťahovací kľúč od otcových hodín. Bez neho to nepôjde.',3.4)}
  if(b.key&&p.x>2495)nextScene()}
function updC(dt){const c=S.c,p=S.p,I=S.inv;if(c.kuku>0)c.kuku-=dt;
  if(p.x>1300&&!S.seen.scareC){S.seen.scareC=1;play('h-pad',.6);S.shake=.35;fx('prach',1520,600,{s:170,L:.7});setTimeout(()=>say('Áách! … Iba spadla krabička s kolieskami.',2.6),600)}
  for(const it of S.items){if(it.y<640){it.vy+=1400*dt;it.y=Math.min(640,it.y+it.vy*dt)}
    if(!it.gone&&it.y>=640&&Math.abs(p.x-it.x)<40){it.gone=true;I[it.id]=1;sfx.memory();S.ui={type:'zosit',t0:S.t}}}
  S.items=S.items.filter(i=>!i.gone);
  if(p.x>2495){if(I.kyv)nextScene();else{p.x=2495;thought('needkyv','Hore na povalu pôjdem, až keď budem mať otcovo kyvadlo.',3)}}}
function updD1(dt){const p=S.p,d=S.d1,a=pendA();
  if(Math.sign(a)!==Math.sign(d.la||a)){const dd=Math.abs(p.x-PEND.x);if(dd<1100)play('tick1',.5*(1-dd/1100)+.1)}d.la=a;
  const bx=PEND.x+Math.sin(a)*PEND.L,by=PEND.py+Math.cos(a)*PEND.L;if(Math.abs(p.x-bx)<38&&by>p.y-(p.sneak?72:140)&&!p.air){fx('iskry',bx,by,{s:140,L:.4});S.shake=.35;hurt('Bum! Kyvadlo!',bx)}
  if(!d.jam&&Math.abs(p.x-GEAR)<500){d.gs=(d.gs||0)-dt;if(d.gs<=0){d.gs=1.4;play('gear',.25)}}
  thought('pend','Kyvadlo kýva ako metronóm. Tik… tak… Musím chytiť správny okamih.',3);
  if(p.x>2495){if(S.inv.kyv)nextScene();else{p.x=2495;thought('kyvback','Kyvadlo! Ostalo v kolese. Musím si ho vziať späť.',3)}}}
function updD2(dt){const d=S.d2,w=d.w,p=S.p,t=S.tik;
  if(w.fall&&!S.placed.w){w.vy+=1500*dt;w.y+=w.vy*dt;if(w.y>820&&!w.bell){w.bell=1;play('gong',.6);d.bell=.6}
    if(w.y>=1290){w.y=1290;S.placed.w=true;sfx.crash();S.shake=.8;S.flash=.5;for(let i=0;i<4;i++)fx('iskry',CLOCKD2+rnd(-60,60),1200+rnd(-40,20),{s:130,L:.5});fx('prach',CLOCKD2,1260,{s:200,L:.6});
      setTimeout(()=>say('BUM! Závažie zapadlo rovno do hodín!',2.6),500)}}
  if(d.bell>0)d.bell=Math.max(0,d.bell-dt*.12);if(S.midnight)d.moon=Math.min(1,d.moon+dt*.3);
  if(S.chase&&t.state==='chase'&&d.hatch&&t.f<2&&Math.abs(t.x-430)<14){t.state='bang';t.st=0}
  if(S.chase&&p.f===2&&Math.abs(p.x-MIRRORX)<55&&!p.air){S.chase=false;S.scene='memory';S.mem=0;sfx.memory();play('mirror',.5)}}
function startMidnight(){S.midnight=true;S.cut=1;const d=S.d2;for(let i=0;i<12;i++)sfx.bong(i);d.bell=1;say('Bim… bam… Hodiny idú! Dvanásť úderov…',3);
  const T=(ms,f)=>setTimeout(f,ms);
  T(3800,()=>{S.moonMsg={text:'Ktože to chce za sestrou? Choď, ak sa odvážiš… Za zrkadlom je zima.',t:4.2};sfx.memory()});
  T(8400,()=>{d.mirror=1;play('mirror',.5);say('Hore na veži sa rozsvietilo zrkadlo!',2.6)});
  T(10600,()=>{const t=S.tik;Object.assign(t,{on:true,x:280,f:0,face:1,state:'chase',st:-1.2,sus:0,cy:0,climb:null});if(S.p.f===0&&S.p.x<560)warp(0,640);sfx.sting();tikSay('POLNOC ma natiahla! Teraz ťa mám, chlapče!',2.6);
    S.cut=0;S.chase=true;S.cp={f:0,x:880};hint('run','Utekaj hore k zrkadlu!',5)})}
function updHeart(dt){const p=S.p,t=S.tik;let h=0;
  if(t.on&&awake(t)&&t.f===p.f){const d=Math.abs(t.x-p.x);if((p.hide||p.sneak)&&d<650)h=1-d/650;if(t.state==='chase')h=Math.max(h,.65)}
  if(S.sc==='A'&&S.a&&S.a.phase===2)h=.9;
  S.hb+=(h-S.hb)*Math.min(1,dt*3);
  if(S.hb>.08){S.hbT-=dt;if(S.hbT<=0){S.hbT=1.05-.5*S.hb;play('h-srdce',.2+.6*S.hb)||tone(55,.12,'sine',.25*S.hb);S.hbP=1}}
  if(S.hbP>0)S.hbP-=dt*3}

// ================= hlavná slučka =================
function update(dt){
  S.time+=dt;S.t+=dt;if(S.scene==='play')musMix(dt);if(tap('M')){muted=!muted;LSET.mute=muted;try{localStorage.setItem('lumi2.set',JSON.stringify(LSET))}catch(e){}MUS.muted=MUT.muted=muted}
  if(S.bubble&&(S.bubble.t-=dt)<=0)S.bubble=null;if(S.hintT>0&&(S.hintT-=dt)<=0)S.hint=null;if(S.tikMsg&&(S.tikMsg.t-=dt)<=0)S.tikMsg=null;if(S.moonMsg&&(S.moonMsg.t-=dt)<=0)S.moonMsg=null;
  if(S.fade>0)S.fade-=dt*1.4;if(S.roomT>0)S.roomT-=dt;if(S.flash>0)S.flash-=dt;
  if(S.scene==='title'){if(tap('X')){LUMI2HUB.go(0);return}if(anyTap()){S.scene='wake';S.intro=0}return}
  if(S.scene==='wake'){S.intro+=dt;if(S.intro>6&&anyTap()){S.scene='play';enterScene('A')}return}
  if(S.scene==='memory'){S.mem+=dt;if(S.mem>7&&!S.saved){S.saved=1;LUMI2HUB.done(1)}if(S.mem>7&&(tap('R')||tap('E')||tap('J')))LUMI2HUB.go(2);if(S.mem>7&&tap('X'))LUMI2HUB.go(0);return}
  if(LUMI2MINI.active()){LUMI2MINI.update(dt,{keys,tap});return}
  if(S.ui){updUI();return}
  if(tap('X')){LUMI2HUB.go(0);return}
  if(S.trans){S.trans.t+=dt;if(S.trans.t>.45&&!S.trans.done){S.trans.done=1;enterScene(S.trans.to)}if(S.trans.t>.5)S.trans=null;cams(dt);return}
  if(S.grab){for(const k in pressed)pressed[k]=false;S.grab.t+=dt;S.shake=Math.max(S.shake,.12);if(S.grab.t>1.35)grabEnd();cams(dt);return}
  const p=S.p;p.anim+=dt;if(p.cool>0)p.cool-=dt;if(p.inv>0)p.inv-=dt;
  if(S.cut){for(const k in pressed)pressed[k]=false;const k0={...keys};for(const k in keys)keys[k]=false;move(dt);Object.assign(keys,k0)}
  else if(p.mode==='climb')climb(dt);else move(dt);
  {const sh=SHARDS[S.sc];if(sh&&!shardHave(sh.i)&&p.f===sh.f&&Math.abs(p.x-sh.x)<44)shardTake(sh)}
  ({A:updA,B:updB,C:updC,D1:updD1,D2:updD2})[S.sc](dt);
  tikUpd(dt);updHeart(dt);cams(dt)}
function cams(dt){const p=S.p,tx=clamp(p.x-VW/2,0,SCN.W-VW),ty=clamp(p.y-VH*.72,0,SCN.H-VH);S.cam+=(tx-S.cam)*Math.min(1,dt*4);S.camY+=(ty-S.camY)*Math.min(1,dt*4)}
const shardHave=i=>(shGet()[1]||[]).includes(i);
function shardTake(sh){const all=shGet(),a=all[1]||[];if(!a.includes(sh.i))a.push(sh.i);all[1]=a;try{localStorage.setItem(SHK,JSON.stringify(all))}catch(e){}
  play('shard',.45);say(a.length>=3?'Všetky tri mesačné úlomky z tohto domu!':'Mesačný úlomok! ('+a.length+'/3)',2.4)}

// ================= kreslenie =================
function drawShard(x,y,t){g.save();g.translate(x,y+Math.sin(t*2+x)*4);g.rotate(Math.sin(t*1.3+x)*.2);g.shadowColor='#bfe0ff';g.shadowBlur=24;
  const gr=g.createLinearGradient(0,-22,0,22);gr.addColorStop(0,'#ffffff');gr.addColorStop(1,'#9cc4ff');g.fillStyle=gr;
  g.beginPath();g.moveTo(0,-24);g.lineTo(12,-4);g.lineTo(7,20);g.lineTo(-8,16);g.lineTo(-12,-6);g.closePath();g.fill();
  g.shadowBlur=0;g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.moveTo(-2,-18);g.lineTo(4,-4);g.lineTo(-4,8);g.closePath();g.fill();g.restore()}
function drawBG(){
  if(SCN.panels){SCN.panels.forEach(([k,flip],i)=>{const im=BGI[k];if(!ok(im))return;const x=i*1280;if(x>S.cam+VW||x+1280<S.cam)return;
    g.save();if(flip){g.translate(x+1280,0);g.scale(-1,1);g.drawImage(im,0,0,1280,720)}else g.drawImage(im,x,0,1280,720);g.restore()});return}
  // veža: vysoký obraz v strede, kamenné boky do tmy
  g.fillStyle='#0d0a12';g.fillRect(0,0,1280,1440);const im=BGI['bg-veza'];if(ok(im)){g.drawImage(im,235,0,810,1440);
    for(const [x0,x1] of [[235,330],[1045,950]]){const gr=g.createLinearGradient(x0,0,x1,0);gr.addColorStop(0,'rgba(13,10,18,1)');gr.addColorStop(1,'rgba(13,10,18,0)');g.fillStyle=gr;g.fillRect(Math.min(x0,x1),0,Math.abs(x1-x0),1440)}
    // plošiny z namaľovanej podlahy veže
    for(const f of [1,2])for(const [a,b] of SCN.floors[f].s){g.drawImage(im,140,1128,440,40,a-6,FYf(f)-6,b-a+12,30);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(a-6,FYf(f)+22,b-a+12,8)}}}
function drawLadders(){for(const l of SCN.ladders){const top=FYf(l.to)-6,bot=FYf(l.from);if(!ok(LADI))continue;const w=62,th=w*LADI.naturalHeight/LADI.naturalWidth;
  g.save();g.beginPath();g.rect(l.x-w,top,w*2,bot-top+4);g.clip();for(let y=bot+4-th;y>top-th;y-=th-4)g.drawImage(LADI,l.x-w/2,y,w,th);g.restore()}}
function kukuPop(x,bot,H,t){if(t<=0)return;const q=1.4-t,fr=q<.15?1:q<.3?2:3,o=Math.sin(Math.min(1,q*4)*Math.PI/2)*26*(t>.3?1:t/.3);pim('kukucka-'+fr,x,bot-H*.38-o,H*.32)}
function drawProps(){const p=S.p,T=S.time;
  if(S.sc==='A'){const a=S.a;pim('kukuckove-hodiny',KUKUA.x,KUKUA.bot,150);kukuPop(KUKUA.x,KUKUA.bot,150,a.kuku);
    if(!a.lamp&&!pim('lampa-olejova-zhasnuta',LAMP,432,74)){const gr=g.createRadialGradient(LAMP,378,4,LAMP,378,60);gr.addColorStop(0,'rgba(10,6,14,.9)');gr.addColorStop(1,'rgba(10,6,14,0)');g.fillStyle=gr;g.fillRect(LAMP-60,318,120,120)}
    if(!a.ribbon){g.save();g.shadowColor='#ff9ccc';g.shadowBlur=12+8*Math.sin(T*3);drawItem('stuzka',RIBBON,418,1);g.restore()}
    if(a.phase===2&&a.door>.5){g.save();g.globalAlpha=Math.min(1,(a.door-.5)*2);sprDraw(g,'tik','tik-zbadal',1262,646,true,KT);g.restore();drawLantern({x:1262,f:0,face:-1,cy:0,state:'look'})}}
  if(S.sc==='B'){pim('otcove-hodiny-zatvorene',560,646,270);pim('debna-hodiny',1250,648,105);drawCurtain(1760);
    if(S.arrowT!=null){const al=Math.min(1,S.arrowT/1.5);if(!pim('kriedova-sipka',2010,505,70,false,al)){g.save();g.globalAlpha=al*.85;g.strokeStyle='#f4f1ea';g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(1960,470);g.lineTo(2060,470);g.moveTo(2040,455);g.lineTo(2062,470);g.lineTo(2040,485);g.stroke();g.restore()}}}
  if(S.sc==='C'){const c=S.c;
    if(c.book){g.save();g.shadowColor='#ffe3a3';g.shadowBlur=10+6*Math.sin(T*2);pim('fotka-v-rame',PHOTOX,468,76);g.restore()}
    pim(c.book?'kniznica-pootocena':'kniznica-zatvorena',c.book?110:KNIZ,648,330);
    for(const x of WALLCL){const H=140,cy=400-H*.69;pim('nastenne-hodiny',x,400,H);const ang=Math.atan2(p.x-x,-(p.y-80-cy));
      if(!pim2rot('rucicka',x,cy,34,ang)){g.save();g.translate(x,cy);g.rotate(ang);g.strokeStyle='#1a1008';g.lineWidth=3;g.beginPath();g.moveTo(0,4);g.lineTo(0,-20);g.stroke();g.restore()}}
    pim('kukuckove-hodiny',KUKUC,470,170);kukuPop(KUKUC,470,170,c.kuku);pim(c.drawer?'stolik-otvoreny':'stolik-zatvoreny',STOL,650,132);
    for(const it of S.items)drawItem(it.id,it.x,it.y-14,1.1)}
  if(S.sc==='D1'){const a=pendA(),i=P1['kyvadlo-pasca'];if(ok(i)){const h=PEND.L+70,w=i.naturalWidth*h/i.naturalHeight;g.save();g.translate(PEND.x,PEND.py);g.rotate(-a);g.drawImage(i,-w/2,-30,w,h);g.restore()}
    const gi=P1['ozubene-koleso'];if(ok(gi)){g.save();g.beginPath();g.rect(GEAR-200,380,400,270);g.clip();g.translate(GEAR,620);g.rotate(S.d1.jam?.3:T*1.6);g.drawImage(gi,-150,-150,300,300);g.restore();
      if(S.d1.jam){g.save();g.translate(GEAR-70,520);g.rotate(-.6);drawItem('kyv',0,0,1.3);g.restore()}}}
  if(S.sc==='D2'){const d=S.d2;drawLadders();
    if(d.bell>0){const i=P1['zvon-rozhojdany'];if(ok(i)){const h=230,w=i.naturalWidth*h/i.naturalHeight;g.save();g.translate(640,612);g.rotate(Math.sin(T*5)*.22*d.bell);g.drawImage(i,-w/2,0,w,h);g.restore()}}
    if(d.moon>0&&ok(MOON)){g.save();g.globalAlpha=d.moon;g.globalCompositeOperation='lighter';g.drawImage(MOON,650-130,130-130,260,260);g.restore()}
    pim(d.mirror?'zrkadlo-svietiace':'zrkadlo-tmave',MIRRORX,604,150);if(d.mirror){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.35+.15*Math.sin(T*3);pim('zrkadlo-svietiace',MIRRORX,604,150);g.restore()}
    pim(S.midnight?'otcove-hodiny-polnoc':'otcove-hodiny-zatvorene',CLOCKD2,1294,300);
    if(S.placed.kyv)drawItem('kyv',CLOCKD2-30,1150,.8);if(S.placed.tkey)drawItem('tkey',CLOCKD2+34,1100,.7);
    if(!S.placed.w)pim('zavazie',d.w.x,d.w.y+2,80);
    {const hi=P1[d.hatch?'padacie-dvierka-zatvorene':'padacie-dvierka-otvorene'];if(ok(hi)){const w=100,h=d.hatch?30:w*hi.naturalHeight/hi.naturalWidth*.5;g.drawImage(hi,430-w/2,600+(d.hatch?-10:-h+14),w,h)}}}
  {const sh=SHARDS[S.sc];if(sh&&!shardHave(sh.i))drawShard(sh.x,FYf(sh.f)-120,T)}}
function pim2rot(k,x,y,h,a){const i=P1[k];if(!ok(i))return false;const w=i.naturalWidth*h/i.naturalHeight;g.save();g.translate(x,y);g.rotate(a);g.drawImage(i,-w/2,-h+4,w,h);g.restore();return true}
function drawCurtain(x){const c=curtain(),k=c<.25?1:c<.55?2:3;if(pim('zaves-'+k,x,648,300))return;
  // dočasný záves (kým nepríde Grokov obrázok): odfúknutý prievanom = nekryje
  const bot=648,top=bot-300,sw=c*70;g.fillStyle='#2a0a16';g.fillRect(x-70,top-8,140,10);
  for(let i=0;i<5;i++){const a=x-62+i*25,gr=g.createLinearGradient(a,0,a+25,0);gr.addColorStop(0,'#3a0a1a');gr.addColorStop(.5,'#7a1f38');gr.addColorStop(1,'#2a0812');g.fillStyle=gr;
    g.beginPath();g.moveTo(a,top);g.lineTo(a+25,top);g.lineTo(a+25+sw*(i+1)*.5,bot-20*c);g.lineTo(a+sw*(i+1)*.5,bot-20*c);g.fill()}}
function drawLantern(t){const sw=Math.sin(S.time*5)*.18,x=t.x+t.face*44,y=FYf(t.f)+(t.cy||0)-112,on=!['sleep','stir','slump'].includes(t.state);
  g.save();g.translate(x,y);g.rotate(sw);const rg=g.createRadialGradient(0,10,1,0,10,on?56:12);rg.addColorStop(0,on?'rgba(255,220,130,.9)':'rgba(120,90,50,.5)');rg.addColorStop(1,'rgba(255,200,90,0)');g.fillStyle=rg;g.beginPath();g.arc(0,10,on?56:12,0,TAU);g.fill();
  g.fillStyle='#6a4a1e';g.fillRect(-9,-4,18,5);g.fillRect(-9,24,18,5);g.fillStyle=on?'#ffe7a0':'#5a4a30';g.fillRect(-7,1,14,23);g.restore()}
function tikFrame(t){const st=t.state;
  if(st==='patrol'||st==='tochair'||(st==='search'&&t.tx!=null))return 'tik-chodza-'+(1+Math.floor(t.ph*.9)%8);
  if(st==='chase'||st==='bang')return t.climb?'tik-chodza-'+(1+Math.floor(S.time*8)%8):'tik-nahana-'+(1+Math.floor(t.ph*.8)%6);
  if(st==='sleep')return SPR.tik.fr['tik-kreslo-1']?'tik-kreslo-'+(1+Math.floor(S.time*.8)%2):'tik-vypnuty';
  if(st==='stir')return SPR.tik.fr['tik-kreslo-3']?'tik-kreslo-3':'tik-zbadal';
  if(st==='slump')return SPR.tik.fr['tik-kreslo-1']?'tik-kreslo-1':'tik-bez-kluca';
  return 'tik-zbadal'}
function drawTik(){const t=S.tik;if(!t.on||S.sc==='A')return;const seat=S.sc==='B'&&['sleep','stir','slump'].includes(t.state);
  if(seat){const own=!!SPR.tik.fr['tik-kreslo-1'];const bob=t.state==='stir'?Math.sin(S.time*20)*3:0;
    if(own){sprDraw(g,'tik',tikFrame(t),CHAIR,650,false,KT);return}
    pim('kreslo',CHAIR,652,190);g.save();g.beginPath();g.rect(CHAIR-200,0,400,592);g.clip();sprDraw(g,'tik',tikFrame(t),CHAIR+4,676+bob,true,KT);g.restore();
    if(t.state!=='slump'){g.font='600 26px "EB Garamond"';g.fillStyle='rgba(220,230,255,.7)';g.textAlign='center';g.fillText('z',CHAIR-30+Math.sin(S.time)*6,470-(S.time*12%30));}return}
  sprDraw(g,'tik',tikFrame(t),t.x,FYf(t.f)+(t.cy||0)+3,t.face<0,KT);drawLantern(t);
  if(t.sus>.15&&t.state!=='chase'){g.font='700 38px "EB Garamond"';g.textAlign='center';g.fillStyle=t.sus>.6?'#ff6a4a':'#ffd75a';g.fillText(t.sus>.6?'?!':'?',t.x,FYf(t.f)+(t.cy||0)-215)}
  if(t.state==='chase'||t.state==='bang'){g.font='700 38px "EB Garamond"';g.textAlign='center';g.fillStyle='#ff6a4a';g.fillText('!',t.x,FYf(t.f)+(t.cy||0)-215)}}
function boyFrame(p){
  if(p.mode==='climb'){const n=nfr('boy','tor-rebrik-'),ph=p.anim*9;SPRB.f=ph%1;SPRB.n=n;return 'tor-rebrik-'+(1+Math.floor(ph)%n)}
  if(p.pull>0)return 'tor-kluc-'+(1+Math.min(3,Math.floor((0.9-p.pull)/0.9*4)));
  if(p.inv>0.8&&p.knock)return 'tor-zasah-'+(1+Math.min(2,Math.floor((1.2-p.inv)/0.15)));
  if(S.midnight&&S.cut)return 'tor-strach-'+(1+Math.floor(S.time*3)%2);
  if(p.mode==='jump')return 'tor-skok-'+(p.vy<-350?2:p.vy<-60?3:p.vy<250?4:5);
  if(p.turn)return 'tor-otocka-'+(p.turn.from==='R'?[3,2,1]:[1,2,3])[Math.min(2,Math.floor(p.turn.t/.2*3))];
  if(p.sneak&&p.mode==='walk'){const n=nfr('boy','tor-plizenie-'),ph=(p.wd||0)/8*n/8;SPRB.f=ph%1;SPRB.n=n;return 'tor-plizenie-'+(1+Math.floor(ph)%n)}
  if(p.sneak)return 'tor-plizenie-1';
  if(p.mode==='walk'){if(S.time-(p.push||-9)<.15){const ph=(p.wd||0)/7;SPRB.f=ph%1;SPRB.n=6;return 'tor-tlacenie-'+(1+Math.floor(ph)%6)}const n=nfr('boy','tor-chodza-'),ph=(p.wd||0)/18*n/8;SPRB.f=ph%1;SPRB.n=n;return 'tor-chodza-'+(1+Math.floor(ph)%n)}
  const n=nfr('boy','tor-stoji-');return 'tor-stoji-'+(1+Math.floor(S.time*4*n/6)%n)}
function drawTor(){const p=S.p;
  if(p.hide){const vis=!hideSafe(p.hide);if(vis){g.save();g.globalAlpha=.55;sprDraw(g,'boy','tor-strach-1',p.x,p.y+3,p.face==='L',KB);g.restore()}
    g.save();g.globalAlpha=.5+.2*Math.sin(S.time*3);g.font='600 22px "EB Garamond"';g.textAlign='center';g.fillStyle=vis?'#ff8a6a':'#ffe3a3';g.fillText(vis?'vidno ťa!':'· · ·',p.x,p.y-(p.hide.k==='postel'?40:150));g.restore();return}
  if(p.mode!=='climb'){const h=Math.max(0,FYf(p.f)-p.y),k=Math.max(.35,1-h/260);g.fillStyle='rgba(0,0,0,'+(.38*k)+')';g.beginPath();g.ellipse(p.x,p.air?p.y+Math.min(h,400):FYf(p.f)+1,30*k,6*k,0,0,TAU);g.fill()}
  if(p.sq>0)p.sq=Math.max(0,p.sq-(1/60)*1.1);let sx=1,sy=1;if(p.air){const v=clamp(Math.abs(p.vy)/900,0,1);sy=1+.08*v;sx=1-.05*v}else if(p.sq>0){sy=1-.5*p.sq;sx=1+.45*p.sq}
  const fr=boyFrame(p);g.save();g.translate(p.x,p.y);g.scale(sx,sy);g.translate(-p.x,-p.y);if(p.inv>0)g.globalAlpha=.5+.4*Math.sin(S.time*30);
  if(S.flash>0){g.shadowColor='#bcd4ff';g.shadowBlur=40*S.flash}
  sprDraw(g,'boy',fr,p.x,p.y+3,p.mode!=='climb'&&!p.turn&&p.face==='L',KB);g.restore();if(typeof fxDraw==='function')fxDraw(g,1/60)}
function drawLight(){
  if(!drawLight.c){drawLight.c=document.createElement('canvas');drawLight.c.width=VW/2;drawLight.c.height=VH/2}
  const c=drawLight.c,l=c.getContext('2d'),cam=S.cam,cy=S.camY,s=.5,p=S.p,T=S.time;
  let dk=SCN.dark;if(S.sc==='A')dk=S.a.lamp?.5:.86;if(S.sc==='D2'&&S.midnight)dk=.62;
  l.globalCompositeOperation='source-over';l.clearRect(0,0,c.width,c.height);l.fillStyle='rgba(5,3,12,'+dk+')';l.fillRect(0,0,c.width,c.height);
  l.globalCompositeOperation='destination-out';
  const hole=(x,y,r,a=1)=>{const X=(x-cam)*s,Y=(y-cy)*s;if(X<-r||X>c.width+r||Y<-r||Y>c.height+r)return;const gr=l.createRadialGradient(X,Y,0,X,Y,r*s);gr.addColorStop(0,'rgba(0,0,0,'+a+')');gr.addColorStop(1,'rgba(0,0,0,0)');l.fillStyle=gr;l.fillRect(0,0,c.width,c.height)};
  const fl=1+.04*Math.sin(T*13)+.03*Math.sin(T*7.3);
  hole(p.x,p.y-70,(p.hide?110:180)*fl,p.hide?.35:.55);
  if(S.sc==='A'){const a=S.a;if(a.lamp)hole(LAMP,380,520*fl,.95);hole(1215,250,280,.6);hole(110,370,120,.35);if(a.phase>=1)hole(1270,580,60+a.steps*22+a.door*260,.85);if(!a.ribbon)hole(RIBBON,418,70,.5)}
  if(S.sc==='B'){for(const m of SCN.moon)hole(moonX(m),560,160,.8);for(const x of [470,890,1670,2090])hole(x,330,90,.45);hole(560,520,90,.3)}
  if(S.sc==='C'){for(const x of [1280+190,1280+390,1280+540])hole(x,450,240,.7);hole(450,560,300,.85);hole(1280+50,250,200,.5);hole(STOL,560,120,.4)}
  if(S.sc==='D1'){for(const x of [240,2320])hole(x,420,200,.75);for(const x of [1160,1400])hole(x,300,260,.6);hole(PEND.x,520,200,.45);hole(GEAR,560,200,.4)}
  if(S.sc==='D2'){hole(650,130,S.midnight?520:360,.75);for(const [x,y] of [[400,240],[960,620],[460,1100]])hole(x,y,200,.7);hole(CLOCKD2,1150,200,.5);hole(MIRRORX,520,S.d2.mirror?320:110,S.d2.mirror?.9:.4)}
  const t=S.tik;if(t.on&&S.sc!=='A'){const on=!['sleep','stir','slump'].includes(t.state);hole(t.x+t.face*44,FYf(t.f)+(t.cy||0)-110,on?260:90,on?.85:.3);
    if(awake(t)&&Math.abs(t.cy||0)<1)for(let i=1;i<=4;i++)hole(t.x+t.face*400*i/4.6,FYf(t.f)-80,70+i*20,.55)}
  if(S.sc==='A'&&S.a.phase===2&&S.a.door>.5)for(let i=1;i<=4;i++)hole(1262-430*i/4.6,560,70+i*22,.6);
  g.drawImage(c,0,0,VW,VH);
  g.save();g.globalCompositeOperation='lighter';g.translate(-cam,-cy);
  if(S.sc==='B')for(const m of SCN.moon){const x=moonX(m),gr=g.createLinearGradient(0,300,0,645);gr.addColorStop(0,'rgba(120,150,255,0)');gr.addColorStop(1,'rgba(120,150,255,.16)');g.fillStyle=gr;g.beginPath();g.moveTo(x-140,300);g.lineTo(x-40,300);g.lineTo(x+70,645);g.lineTo(x-70,645);g.fill()}
  if(t.on&&S.sc!=='A'&&awake(t)){const x=t.x+t.face*44,y=FYf(t.f)+(t.cy||0)-110,gr=g.createRadialGradient(x,y,4,x,y,200);gr.addColorStop(0,'rgba(255,190,90,.22)');gr.addColorStop(1,'rgba(255,190,90,0)');g.fillStyle=gr;g.fillRect(x-200,y-200,400,400)}
  g.restore()}
const BUBR=[];function bubble(text,x,y,bg='#f6ecd6',ink='#1f1622'){if(!LSET.sub)return;g.font='600 24px "EB Garamond"';const words=text.split(' '),lines=[];let cur='';
  for(const w of words){const t=cur?cur+' '+w:w;if(g.measureText(t).width>320&&cur){lines.push(cur);cur=w}else cur=t}lines.push(cur);
  let w=Math.max(...lines.map(s=>g.measureText(s).width))+28,h=lines.length*26+16,bx=clamp(x-w/2,12,VW-w-12),by=clamp(y-h,80,VH-h-90),tx=clamp(x,bx+20,bx+w-20);let tail=y-h>=80;for(const r of BUBR){if(bx<r.x+r.w+6&&bx+w+6>r.x&&by<r.y+r.h+8&&by+h+8>r.y){by=r.y-h-12;tail=false;if(by<10)by=r.y+r.h+12}}BUBR.push({x:bx,y:by,w,h});
  g.fillStyle=bg;g.beginPath();g.roundRect(bx,by,w,h,14);g.fill();if(tail){g.beginPath();g.moveTo(tx-9,by+h-1);g.lineTo(tx+9,by+h-1);g.lineTo(tx,by+h+12);g.fill()}
  g.fillStyle=ink;g.textAlign='left';g.textBaseline='top';lines.forEach((s,i)=>g.fillText(s,bx+14,by+9+i*26));g.textBaseline='alphabetic'}
function goalText(){const I=S.inv;switch(S.sc){case 'A':return S.a.phase===0?'Nájdi stopu po Ele':S.a.phase<3?'Schovaj sa pred krokmi':'Choď do chodby';
  case 'B':return S.b.key?'Pokračuj do dielne':['sleep','stir'].includes(S.tik.state)?'Vytiahni Tikovi kľúč zozadu':'Prekradni sa okolo Tika';
  case 'C':return I.kyv?'Hore na povalu':S.c.kukuDone?'Otvor zásuvku':S.c.book?'Nastav kukučku podľa fotky':'Preskúmaj otcovu dielňu';
  case 'D1':return 'Prejdi cez povalu do veže';
  case 'D2':return S.chase?'Uteč hore k zrkadlu!':S.midnight?'Polnoc…':S.placed.kyv&&S.placed.tkey&&S.placed.w?'Nastav polnoc':'Rozbehni otcove hodiny'}}
function drawHUD(){const p=S.p;
  if(p.hide||S.hb>.05){const a=(p.hide?.35:0)+S.hb*.35*(.6+.4*(S.hbP||0)),gr=g.createRadialGradient(VW/2,VH/2,VH*.3,VW/2,VH/2,VH*.85);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(20,0,6,'+Math.min(.85,a)+')');g.fillStyle=gr;g.fillRect(0,0,VW,VH)}
  g.fillStyle='rgba(12,8,20,.6)';g.beginPath();g.roundRect(16,14,330,48,16);g.fill();
  g.font='600 21px "EB Garamond"';g.textAlign='left';g.fillStyle='#ffe3a3';g.fillText(goalText(),32,45);
  const inv=Object.keys(S.inv);if(inv.length){g.fillStyle='rgba(12,8,20,.6)';g.beginPath();g.roundRect(16,68,34+inv.length*52,52,16);g.fill();inv.forEach((id,i)=>drawItem(id,48+i*52,94,.9))}
  g.font='600 19px "EB Garamond"';g.textAlign='right';g.fillStyle='#e9dcc0';g.fillText('Dom 1 · Stará hodináreň',VW-22,36);g.font='600 16px "EB Garamond"';g.fillStyle='#a99bb8';g.fillText((muted?'zvuk vypnutý (M)':'M = zvuk')+' · Esc = mapa',VW-22,56);
  g.fillStyle='#bfe0ff';g.fillText('◆ '+(shGet()[1]||[]).length+'/3',VW-22,76);
  if(S.roomT>0){g.globalAlpha=Math.min(1,S.roomT*1.5);g.font='700 30px "Cinzel Decorative",serif';g.textAlign='center';g.fillStyle='#f0e2bf';g.fillText(SCN.name,VW/2,118);g.globalAlpha=1}
  if(S.prompt){g.font='600 23px "EB Garamond"';const w=g.measureText(S.prompt).width+30,x=p.x-S.cam,y=p.y-S.camY+22;g.fillStyle='rgba(217,164,65,.92)';g.beginPath();g.roundRect(clamp(x-w/2,10,VW-w-10),y,w,34,17);g.fill();g.fillStyle='#1b1020';g.textAlign='center';g.fillText(S.prompt,clamp(x,w/2+10,VW-w/2-10),y+24)}
  if(S.hint){g.font='600 23px "EB Garamond"';const w=g.measureText(S.hint).width+44;g.fillStyle='rgba(12,8,20,.82)';g.beginPath();g.roundRect(VW/2-w/2,VH-64,w,46,20);g.fill();g.fillStyle='#ffe3a3';g.textAlign='center';g.fillText(S.hint,VW/2,VH-33)}
  BUBR.length=0;if(S.bubble)bubble(S.bubble.text,p.x-S.cam,p.y-170-S.camY);
  if(S.tikMsg){const t=S.tik;bubble(S.tikMsg.text,t.x-S.cam,FYf(t.f)+(t.cy||0)-250-S.camY,'#e9d6c0','#2a160c')}
  if(S.moonMsg)bubble('Mesiac: '+S.moonMsg.text,VW/2,200,'#dfe7ff','#1a2148');
  if(S.grab){const k=S.grab.t,a=Math.min(1,k*2.5);g.fillStyle='rgba(60,0,10,'+(.55*a)+')';g.fillRect(0,0,VW,VH);g.save();g.globalAlpha=a;sprDraw(g,'tik','tik-zbadal',VW/2+Math.sin(k*40)*4,VH+80,false,1.9+k*.3);g.restore()}
  const f=Math.max(S.fade,S.trans?Math.min(1,S.trans.t/.45):0);if(f>0){g.fillStyle='rgba(0,0,0,'+Math.min(1,f)+')';g.fillRect(0,0,VW,VH)}}
function dial(cx,cy,R,hour,title,sub){
  g.fillStyle='rgba(5,3,10,.82)';g.fillRect(0,0,VW,VH);g.textAlign='center';g.fillStyle='#f0e2bf';g.font='700 30px "Cinzel Decorative",serif';g.fillText(title,VW/2,70);
  const ZD=zab(title==='Kukučkové hodiny'?'img/dom1/zaber-cifernik-kukucka.webp':'img/dom1/zaber-cifernik-otcove.webp');if(ZD){const d=(R+30)*2;g.drawImage(ZD,cx-d/2,cy-d/2,d,d)}else{
  g.fillStyle='#4a2a16';g.beginPath();g.arc(cx,cy,R+22,0,TAU);g.fill();g.fillStyle='#efe3c4';g.beginPath();g.arc(cx,cy,R,0,TAU);g.fill();
  g.fillStyle='#3a2414';g.font='600 40px "EB Garamond"';g.textBaseline='middle';for(let i=1;i<=12;i++){const a=i/12*TAU;g.fillText(i,cx+Math.sin(a)*(R-40),cy-Math.cos(a)*(R-40))}g.textBaseline='alphabetic'}
  g.strokeStyle='#2a1a10';g.lineCap='round';g.lineWidth=12;const a=hour/12*TAU;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.sin(a)*(R*.55),cy-Math.cos(a)*(R*.55));g.stroke();
  g.lineWidth=6;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx,cy-R*.8);g.stroke();g.lineCap='butt';g.fillStyle='#d9a441';g.beginPath();g.arc(cx,cy,12,0,TAU);g.fill();
  g.font='600 26px "EB Garamond"';g.fillStyle='#ffe3a3';g.fillText(sub,VW/2,VH-110);g.font='600 21px "EB Garamond"';g.fillStyle='#cdb9e6';g.fillText('← → otáčaj ručičkou (alebo ťukni na číslo)  ·  ↓ potvrdiť  ·  ↑ späť',VW/2,VH-70)}
function drawUI(){const u=S.ui;
  if(u.type==='dial'){dial(VW/2,330,220,u.hour,u.kind==='kuku'?'Kukučkové hodiny':'Otcove hodiny',u.kind==='kuku'?'Na koľko hodín nastaviť kukučku?':'Nastav polnoc – 12 hodín.');return}
  g.fillStyle='rgba(5,3,10,.88)';g.fillRect(0,0,VW,VH);
  if(u.type==='zosit'){const Z=zab('img/dom1/zaber-zosit.webp');if(Z)zabCover(g,Z,1);else{g.save();g.translate(VW/2,330);g.rotate(-.03);g.fillStyle='#efe2c6';g.fillRect(-300,-220,600,440);g.strokeStyle='#9ab';g.lineWidth=1;for(let y=-180;y<200;y+=28){g.beginPath();g.moveTo(-280,y);g.lineTo(280,y);g.stroke()}
      g.font='italic 30px Georgia,serif';g.fillStyle='#3a2a6a';g.textAlign='center';g.fillText('Zrkadlo… a polnoc.',0,-120);g.fillText('Tor ma nájde.',0,-70);g.restore()}
    g.font='600 27px "EB Garamond"';g.fillStyle='#fff4dc';g.textAlign='center';g.fillText('Elin zošit. Nakreslila zrkadlo a hodiny o polnoci… a seba s Torom.',VW/2,VH-62);
    g.font='600 19px "EB Garamond"';g.fillStyle='#cdb9e6';g.fillText('Stlač ľubovoľnú klávesu',VW/2,VH-26);return}
  const y=60,w=660,h=520;g.save();g.translate(VW/2,y+h/2);g.rotate(-.02);g.fillStyle='#efe2c6';g.fillRect(-w/2-18,-h/2-18,w+36,h+70);
  const ZF=zab('img/dom1/zaber-fotka.webp');if(ZF){g.save();g.beginPath();g.rect(-w/2,-h/2,w,h);g.clip();const s2=Math.max(w/ZF.naturalWidth,h/ZF.naturalHeight);g.drawImage(ZF,-ZF.naturalWidth*s2/2,-ZF.naturalHeight*s2/2,ZF.naturalWidth*s2,ZF.naturalHeight*s2);g.restore();
    const cx=165,cy=-110,a=S.photoH/12*TAU;g.strokeStyle='#2a1a10';g.lineCap='round';g.lineWidth=7;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.sin(a)*30,cy-Math.cos(a)*30);g.stroke();g.lineWidth=4;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx,cy-46);g.stroke();g.lineCap='butt'}
  else if(ok(P1['fotka-v-rame'])){const i=P1['fotka-v-rame'],s2=Math.min(w/i.naturalWidth,h/i.naturalHeight);g.drawImage(i,-i.naturalWidth*s2/2,-i.naturalHeight*s2/2,i.naturalWidth*s2,i.naturalHeight*s2)}
  g.fillStyle='#3a2414';g.font='italic 26px Georgia,serif';g.textAlign='center';g.fillText('Prvýkrát odbili o '+S.photoH+'. hodine – s Torom',0,h/2+38);
  g.restore();g.font='600 21px "EB Garamond"';g.fillStyle='#cdb9e6';g.textAlign='center';g.fillText('Stlač ľubovoľnú klávesu',VW/2,VH-24)}
function drawIntro(){const t=S.intro||0;g.fillStyle='#07050c';g.fillRect(0,0,VW,VH);{const Z=zab('img/dom1/zaber-uvod.webp');if(Z){zabCover(g,Z,Math.min(.5,t*.4));g.fillStyle='rgba(5,3,12,.35)';g.fillRect(0,0,VW,VH)}}g.textAlign='center';
  const L=[[0,'Tor skočil do zrkadla za Elou…'],[1.4,'…a dopadol do domu, ktorý vyzeral ako ich vlastný.'],[3,'Všetky hodiny v ňom stáli. Bolo 23:59.'],[4.6,'A niekde v tme cvakal strážnik Tik.']];
  g.font='600 33px "EB Garamond"';L.forEach(([t0,s],i)=>{if(t<t0)return;g.globalAlpha=clamp(t-t0,0,1);g.fillStyle='#e9dcc0';g.fillText(s,VW/2,240+i*56)});g.globalAlpha=1;
  if(t>6){g.font='600 24px "EB Garamond"';g.fillStyle='#ffe3a3';g.globalAlpha=.6+.4*Math.sin(S.time*3);g.fillText('Stlač ľubovoľnú klávesu',VW/2,VH-60);g.globalAlpha=1}}
function drawMemory(){const m=S.mem;g.fillStyle='#0b0d24';g.fillRect(0,0,VW,VH);const ZM=zab('img/dom1/zaber-spomienka.webp');if(ZM)zabCover(g,ZM,clamp(m/1.2,0,1));
  else{g.globalAlpha=clamp(m/1.2,0,1);const cx=VW/2,cy=300,gr=g.createRadialGradient(cx,cy,10,cx,cy,260);gr.addColorStop(0,'#ffffff');gr.addColorStop(.3,'#9fc3ff');gr.addColorStop(1,'rgba(30,40,120,0)');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,260,0,TAU);g.fill();
    const k=Math.max(.15,1-m/4);sprDraw(g,'boy','tor-otocka-2',cx,cy+130*k,false,1.4*k);g.globalAlpha=1}
  const L=[[1.2,90,'Tor skočil do zrkadla hlbšie…','700 32px "Cinzel Decorative",serif'],[3.5,560,'Elina stužka mu hriala vo vrecku.','600 28px "EB Garamond"'],[5.5,600,'Za zrkadlom je zima. Ale Ela je niekde tam vnútri.','600 31px "EB Garamond"']];
  g.textAlign='center';for(const [t0,y,s,f] of L){if(m<t0)continue;g.globalAlpha=clamp(m-t0,0,1);g.font=f;g.fillStyle='#fff4dc';g.fillText(s,VW/2,y)}g.globalAlpha=1;
  if(m>7){g.fillStyle='rgba(20,10,40,.8)';g.beginPath();g.roundRect(VW/2-320,642,640,56,28);g.fill();g.font='600 25px "EB Garamond"';g.fillStyle='#ffe3a3';g.fillText('Koniec Domu 1 · Enter = Dom 2 · Esc = mapa',VW/2,678)}}
function render(){
  if(S.scene==='title'){houseCard(g,1,'Stará hodináreň',S.time);return}
  if(S.scene==='wake'){drawIntro();return}
  if(S.scene==='memory'){drawMemory();return}
  g.fillStyle='#07050c';g.fillRect(0,0,VW,VH);const sh=S.shake>0?(Math.random()-.5)*S.shake*18:0;
  g.save();g.translate(-Math.round(S.cam)+sh,-Math.round(S.camY)+sh*.5);drawBG();drawProps();if(S.sc!=='D2')drawLadders();drawTik();drawTor();g.restore();
  drawLight();
  const th=S.scene==='play'&&!S.cut&&!S.grab&&!S.trans&&S.p.mode!=='climb'&&!S.p.hide?nearThing():null;S.prompt=th?th.label:null;
  atmos(g,S.p.x-S.cam,S.p.y-70-S.camY,S.cam,S.camY,S.time,VW,VH);drawHUD();if(S.ui)drawUI();LUMI2MINI.draw(g)}
function fit(){const s=Math.min(innerWidth/VW,innerHeight/VH);cv.style.width=VW*s+'px';cv.style.height=VH*s+'px'}
addEventListener('resize',fit);fit();
let last=performance.now();
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;if(S.shake>0)S.shake-=dt;update(dt);render();requestAnimationFrame(loop)}
requestAnimationFrame(loop);
window.LUMI2={get S(){return S},mid:()=>startMidnight(),go:id=>{S.scene='play';enterScene(id)}};
}
