// LUMI 2 · Dom 1 · Otcov dom ako prierez (LUMI 1): poschodia, schody, dvere do miestností, Tik hliadkuje po celom dome
{
const cv=document.getElementById('c'),g=cv.getContext('2d');
const VW=1280,VH=720,TAU=Math.PI*2,clamp=(v,a,b)=>v<a?a:v>b?b:v,rnd=(a,b)=>a+Math.random()*(b-a);
const img=s=>{const i=new Image();i.src=s;return i};
const KB=.62,KT=.86;                       // mierka Tora a Tika (Tik je väčší)
const SHK='lumi2.shards',shGet=()=>{try{return JSON.parse(localStorage.getItem(SHK))||{}}catch(e){return{}}};
const V='?v=2012r';

// ================= zvuk =================
let AC=null,muted=!!LSET.mute;const BUF={};
const SFILES=['s-jump','s-land','s-step','s-place','s-crash','s-wrong','bonk','lever','secret','memory','pick','shard','cuckoo','gong','door','mirror',
  'h-srdce','h-vrzanie','h-pad','h-lak','h-krok','h-chichot','h-chrapot','h-kuku'];
const MUS=new Audio('snd/hudba-dom1-pokoj.mp3?v=2012p');MUS.loop=true;MUS.volume=.3*LSET.mus;MUS.preload='auto';
const MUT=new Audio('snd/hudba-dom1-napatie.mp3?v=2012p');MUT.loop=true;MUT.volume=0;MUT.preload='auto';let TENS=0;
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

function musMix(dt){let want=0;const t=S.tik,p=S.p;
  if(S.scene==='play'){if(S.caught||S.chase||t.state==='chase')want=1;else if(t.state==='search')want=.75;
    else if(t.sc===S.sc&&t.f===p.f&&awake(t)){const d=Math.abs(t.x-p.x)/SCN.vs;want=Math.max(t.sus*.9,d<800?.2+.45*(1-d/800):0)}
    else if(awake(t)&&tikDoorDist()<500)want=.35;
    if(S.hb>.1)want=Math.max(want,.5+S.hb*.4)}
  TENS+=(want-TENS)*Math.min(1,dt*(want>TENS?1.6:.5));const base=.3*LSET.mus;MUS.volume=Math.max(0,base*(1-.85*TENS));MUT.volume=Math.max(0,Math.min(1,base*1.1*TENS));MUS.muted=MUT.muted=muted}

// ================= obrázky =================
const BGI={};for(const k of ['bg-detska-izba','bg-dielna','bg-pracovna','bg-veza'])BGI[k]=img('img/dom1/'+k+'.webp');
const REZI=img('img/dom1/rez-domu.webp'),ULOM=img('img/efekty/ulomok.webp');
const P1={};for(const k of ['kreslo','lampa-olejova-zhasnuta','zvon-pokoj','zvon-rozhojdany','kniznica-zatvorena','kniznica-pootocena','nastenne-hodiny',
  'otcove-hodiny-zatvorene','otcove-hodiny-otvorene','otcove-hodiny-polnoc','stolik-zatvoreny','stolik-otvoreny','kukuckove-hodiny','kukucka-1','kukucka-2','kukucka-3','zrkadlo-svietiace',
  'ozubene-koleso','kyvadlo-pasca','kyvadlo','zavazie','maly-klucik','velky-kluc','fotka-v-rame','stuzka-ela','zosit-ela','zaves-1','zaves-2','zaves-3','kriedova-sipka','rucicka','drazka-zavazia','sachta','dvere-zatvorene','dvere-pootvorene','kreslo-bok'])P1[k]=img('img/dom1/prop-'+k+'.webp'+V);
const MOON=img('img/dom1/mesiac-kliatba.webp'),LADI=img('img/prostredie/rebrik-drevo.webp');
const ok=i=>i&&i.complete&&i.naturalWidth>0;
function pim(k,x,bot,h,flip=false,a=1){const i=P1[k];if(!ok(i))return false;const w=i.naturalWidth*h/i.naturalHeight;g.save();g.globalAlpha*=a;if(flip){g.translate(x,0);g.scale(-1,1);x=0}g.drawImage(i,x-w/2,bot-h,w,h);g.restore();return true}
function pim2rot(k,x,y,h,a){const i=P1[k];if(!ok(i))return false;const w=i.naturalWidth*h/i.naturalHeight;g.save();g.translate(x,y);g.rotate(a);g.drawImage(i,-w/2,-h+4,w,h);g.restore();return true}
const ITEMS={tkey:['velky-kluc',44,'Tikov kľúč'],kluc:['maly-klucik',34,'kľúčik'],kyv:['kyvadlo',64,'kyvadlo'],stuzka:['stuzka-ela',40,'Elina stužka'],zosit:['zosit-ela',46,'Elin zošit']};
function drawItem(id,x,y,s=1){const it=ITEMS[id];if(it)pim(it[0],x,y+it[1]*s/2,it[1]*s)}

// ================= dom: prierez + miestnosti =================
// H = celý dom z boku (rez-domu.webp 3072×1024, súradnice obrázka). Podlahy: 0 pivnica, 1 prízemie, 2 poschodie, 3 povala.
// ladders: x0 dole, x1 hore (schody idú šikmo, rebrík rovno)
const CHAIR=1700,CLOCK=1515,GEAR=2330,PEND={x:1520,py:40,L:158},MIRX=640;
const SC={
  H:{name:'Otcov dom',W:3072,H:1024,Z:1.25,kB:.42,kT:.58,vs:.75,dark:.52,
     floors:[{y:985,s:[[420,2640]]},{y:770,s:[[262,2800]]},{y:530,s:[[262,2800]]},{y:255,s:[[262,2800]]}],
     ladders:[{x0:1340,x1:1200,from:1,to:2,k:'st'},{x0:1690,x1:1830,from:1,to:2,k:'st'},{x0:1180,x1:1180,from:2,to:3,k:'lad'},{x0:2470,x1:2470,from:0,to:1,k:'lad'}],
     hides:[{f:2,x:1291,k:'hodiny',l:'↓ vliezť do skrinky hodín',safe:1},{f:2,x:1007,k:'zaves',l:'↓ schovať sa za záves',safe:0},{f:2,x:2066,k:'zaves',l:'↓ schovať sa za záves',safe:0},
       {f:1,x:1262,k:'schody',l:'↓ skrčiť sa pod schody',safe:1},{f:1,x:2655,k:'stol',l:'↓ skrčiť sa pod stôl',safe:1},{f:0,x:1397,k:'sudy',l:'↓ skryť sa za sudy',safe:1},{f:3,x:430,k:'truhly',l:'↓ skryť sa za truhly',safe:1}]},
  izba:{name:'Detská izba',W:1280,H:720,Z:1,kB:.62,kT:.86,vs:1,panel:'bg-detska-izba',floors:[{y:640,s:[[60,1250]]}],ladders:[],
     hides:[{f:0,x:250,k:'postel',l:'↓ vliezť pod posteľ',safe:1},{f:0,x:70,k:'skrina',l:'↓ skryť sa do skrine',safe:1}],entry:{x:1205,f:0,face:-1}},
  prac:{name:'Otcova pracovňa',W:1280,H:720,Z:1,kB:.62,kT:.86,vs:1,panel:'bg-pracovna',dark:.68,floors:[{y:640,s:[[60,1250]]}],ladders:[],
     hides:[{f:0,x:880,k:'stol',l:'↓ vliezť pod písací stôl',safe:1}],entry:{x:1205,f:0,face:-1}},
  diel:{name:'Otcova dielňa',W:1280,H:720,Z:1,kB:.62,kT:.86,vs:1,panel:'bg-dielna',dark:.68,floors:[{y:640,s:[[60,1250]]}],ladders:[],
     hides:[{f:0,x:640,k:'stol',l:'↓ vliezť pod pracovný stôl',safe:1}],entry:{x:1205,f:0,face:-1}},
  veza:{name:'Hodinová veža',W:1280,H:1440,Z:1,kB:.62,kT:.86,vs:1,dark:.72,floors:[{y:1290,s:[[270,1010]]},{y:880,s:[[300,600],[680,1000]]},{y:600,s:[[405,600],[680,1000]]}],
     ladders:[{x0:975,x1:975,from:0,to:1,k:'lad'},{x0:430,x1:430,from:1,to:2,k:'lad'}],hides:[],entry:{x:320,f:0,face:1}}};
// dvere v priereze → miestnosť; z miestnosti sa vychádza krajom (izba, pracovňa, dielňa vpravo, veža vľavo dole)
const DOORS=[{f:2,x:2250,to:'izba',l:'↑ vojsť do detskej izby'},{f:2,x:820,to:'prac',l:'↑ vojsť do pracovne'},{f:1,x:820,to:'diel',l:'↑ vojsť do dielne'},{f:3,x:2720,to:'veza',l:'↑ vyliezť do hodinovej veže'}];
const ROOMS=[[3,262,2800,'Povala'],[2,262,900,'Pracovňa'],[2,900,2160,'Horná chodba'],[2,2160,2800,'Detská izba'],[1,262,900,'Dielňa'],[1,900,2160,'Hala s otcovými hodinami'],[1,2160,2800,'Kuchyňa'],[0,0,3072,'Pivnica']];
const roomName=()=>{if(S.sc!=='H')return SCN.name;const p=S.p,r=ROOMS.find(r=>r[0]===p.f&&p.x>=r[1]&&p.x<r[2]);return r?r[3]:''};
// svetlá v priereze (teplé lampy a krby, studené okná s mesiacom), súradnice obrázka
const LW=[[596,120,150],[836,144,130],[1048,110,120],[1328,168,140],[1727,140,130],[2015,110,120],[2236,140,140],
  [524,492,230],[316,400,130],[440,400,130],[680,460,140],[1157,350,190],[1900,350,190],[2300,450,140],[2756,430,150],
  [312,676,160],[656,620,150],[788,620,150],[1103,640,150],[1416,636,130],[1500,644,150],[1568,636,130],[1894,610,180],[2568,700,230],[2744,668,150],
  [460,892,160],[876,848,150],[1332,880,170],[1736,880,160],[2208,880,150],[2612,892,160]];
const LC=[[2426,120,230],[1103,100,120],[1965,100,120],[782,400,130],[1007,400,140],[2066,400,140],[2445,400,150],[2445,640,140]];
const SHARDS={H:[{x:2000,f:0,i:0},{x:560,f:3,i:1}],veza:[{x:990,f:2,i:2}]};
const RT=[[2,2120],[2,960],[1,1000],[1,2120],[2,1880]];   // Tikova obchôdzka po dome

// ================= stav =================
let S,SCN=SC.izba;
const fy=(sc,f)=>SC[sc].floors[f].y,FYf=f=>fy(S.sc,f),lerp=(a,b,u)=>a+(b-a)*u;
function newState(){S={scene:'title',t:0,time:0,sc:'izba',cam:0,camY:0,
  p:{x:640,y:640,f:0,hv:0,vy:0,air:false,face:'R',mode:'stand',anim:0,wd:0,sneak:false,hide:null,hideSeen:false,lad:null,u:0,pull:0,inv:0,turn:null,cool:0,knock:0,sq:0},
  cp:{sc:'izba',x:900,f:0},inv:{},placed:{kyv:false,tkey:false,w:false},seen:{},caps:[],hint:null,hintT:0,ui:null,fade:0,shake:0,hb:0,hbT:0,
  tik:{sc:'H',x:1900,f:2,face:1,state:'patrol',st:0,sus:0,ph:0,ri:0,loops:0,climb:null,tg:null,sleepT:0},
  iz:{phase:0,lamp:true,ribbon:false,t:0,kuku:0},pr:{book:false},dl:{kuku:0,kukuDone:false,drawer:false,hand:7},vz:{w:{x:860,f:2,y:600,fall:false,vy:0},bell:0},
  gearJam:false,stir:0,stirs:0,keyGone:false,items:[],chase:false,midnight:false,mirror:0,mem:0,roomT:0,trans:null,cut:0,caught:null,falls:0,photoH:2+Math.floor(Math.random()*9)}}
newState();
function cap(who,text,dur=3){if(!LSET.sub&&who!=='Mesiac')return;S.caps=S.caps.filter(c=>c.text!==text);S.caps.push({who,text,t:dur});if(S.caps.length>2)S.caps.shift()}
const say=(text,dur=3)=>cap('Tor',text,dur);
function tikSay(text,dur=2.2){const t=S.tik;if(t.sc===S.sc||tikDoorDist()<700)cap('Tik',text,dur)}
function thought(id,text,dur=2.8){if(S.seen[id])return;S.seen[id]=1;say(text,dur)}
function hint(id,text,dur=6){if(S.seen[id])return;S.seen[id]=1;S.hint=text;S.hintT=dur}
function segAt(f,x){const ss=SCN.floors[f].s;let best=ss[0],bd=1e9;for(const s of ss){const d=x<s[0]?s[0]-x:x>s[1]?x-s[1]:0;if(d<bd){bd=d;best=s}}return best}
const onSeg=(f,x)=>SCN.floors[f].s.some(s=>x>=s[0]&&x<=s[1]);
function warp(f,x){const p=S.p;p.f=f;p.x=x;p.y=FYf(f);p.air=false;p.vy=0;p.hv=0;p.lad=null;p.mode='stand';p.hide=null;p.sneak=false;camSnap()}
const viewW=()=>VW/SCN.Z,viewH=()=>VH/SCN.Z;
function camSnap(){const p=S.p;S.cam=clamp(p.x-viewW()/2,0,SCN.W-viewW());S.camY=clamp(p.y-viewH()*.68,0,SCN.H-viewH())}
// vzdialenosť Tika k dverám miestnosti, kde je Tor (v priereze), na kroky a reakcie spoza dverí
function tikDoorDist(){const t=S.tik;if(t.sc===S.sc)return Math.abs(t.x-S.p.x)/SCN.vs+Math.abs(t.f-S.p.f)*400;
  if(S.sc!=='H'&&t.sc==='H'){const d=DOORS.find(d=>d.to===S.sc);return Math.abs(t.x-d.x)/.75+Math.abs(t.f-d.f)*400}
  if(S.sc==='H'&&t.sc!=='H'){const d=DOORS.find(d=>d.to===t.sc);return (Math.abs(S.p.x-d.x)+Math.abs(S.p.f-d.f)*300)/.75+200}return 1e9}

// ================= vstup do miestností =================
function enterScene(id,f,x,face){S.sc=id;SCN=SC[id];S.items=[];S.cp={sc:id,x,f};warp(f,x);if(face)S.p.face=face>0?'R':'L';S.roomT=2.6;
  if(id==='H')hint('house','Tik hliadkuje po dome. Drž sa v tme a skrývaj sa (↓). ↑ pri dverách = vojsť.',7);
  if(id==='prac')thought('prac','Otcova pracovňa… Tu vždy voňalo tabakom a papierom.',3);
  if(id==='diel')thought('diel','Otcova dielňa. Všade hodiny… a kukučka.',3);
  if(id==='veza')thought('veza','Hodinová veža. Hore visí závažie od otcových hodín.',3)}
function goDoor(d){if(S.trans)return;S.trans={t:0,fn:()=>{const e=SC[d.to].entry;enterScene(d.to,e.f,e.x,e.face)}};play('door',.4);sfx.creak()}
function goOut(){if(S.trans)return;const d=DOORS.find(d=>d.to===S.sc);S.trans={t:0,fn:()=>enterScene('H',d.f,d.x,d.x>1500?-1:1)};play('door',.4)}

// ================= pohyb Tora =================
function move(dt){const p=S.p;
  if(p.hide){p.hv=0;p.mode='stand';if(tap('D')||tap('J')||tap('U')||keys.L||keys.R){p.hide=null;p.hideSeen=false;sfx.place()}pressed.L=pressed.R=false;return}
  if(p.pull>0){p.pull-=dt;p.hv=0;p.mode='stand';return}
  pressed.L=pressed.R=false;const dir=(keys.R?1:0)-(keys.L?1:0);if(p.lockU&&!keys.U)p.lockU=false;if(p.lockU)pressed.U=false;
  if(!p.air&&S.sc==='H'&&pressed.U&&!S.chase||(!p.air&&S.sc==='H'&&pressed.U&&S.chase)){const d=DOORS.find(d=>d.f===p.f&&Math.abs(p.x-d.x)<75);if(d){pressed.U=false;goDoor(d);return}}
  const lad=SCN.ladders.find(L=>(L.from===p.f&&Math.abs(p.x-L.x0)<34&&keys.U)||(L.to===p.f&&Math.abs(p.x-L.x1)<34&&keys.D));
  if(lad&&!p.air){p.mode='climb';p.lad=lad;p.u=lad.from===p.f?0:1;p.x=p.u?lad.x1:lad.x0;p.hv=0;p.anim=0;pressed.D=false;pressed.U=false;return}
  if(tap('D')&&!p.air&&p.cool<=0){const th=nearThing();if(th&&th.act){th.act();p.cool=.25;return}p.sneak=!p.sneak;sfx.step();if(p.sneak)thought('sneak','Potichu… po špičkách. (↓ znova = vstať)',2.2);return}
  const nearLad=SCN.ladders.some(L=>Math.abs(p.x-L.x0)<50&&L.from===p.f);
  if(tap('J')||(tap('U')&&!nearLad)){p.jb=.12;p.sneak=false}else if(p.jb>0)p.jb-=dt;
  if(p.jb>0&&!p.air){p.jb=0;p.vy=-620*(SCN.Z>1?.82:1);p.air=true;sfx.jump()}
  if(dir){const f=dir>0?'R':'L';if(f!==p.face){p.turn={from:p.face,t:0};p.face=f}}
  const spd=(p.sneak?88:200)*SCN.vs;
  if(p.knock){p.hv=p.knock;p.knock*=.88;if(Math.abs(p.knock)<25)p.knock=0}
  else{const hv0=p.hv||0,acc=(dir?1500:1900)*SCN.vs*dt;p.hv=hv0+clamp(dir*spd-hv0,-acc,acc);if(!dir&&Math.abs(p.hv)<8)p.hv=0}
  let nx=p.x+p.hv*dt;nx=blockers(nx,dir);
  if(!p.air){const sg=segAt(p.f,p.x);if(nx<sg[0]||nx>sg[1]){const gap=SCN.floors[p.f].s.some(s=>s!==sg&&(nx<sg[0]?s[1]<=sg[0]:s[0]>=sg[1]));
      if(gap&&p.f>0){p.air=true;p.vy=40}else{
        if(S.sc!=='H'&&S.sc!=='veza'&&nx>sg[1]-2&&dir>0){goOut();nx=sg[1]}
        else if(S.sc==='veza'&&p.f===0&&nx<sg[0]+2&&dir<0){goOut();nx=sg[0]}
        nx=clamp(nx,sg[0],sg[1])}}}
  else{const s0=SCN.floors[p.f].s;nx=clamp(nx,Math.min(...SCN.floors.map(F=>F.s[0][0])),Math.max(...SCN.floors.map(F=>F.s[F.s.length-1][1])))}
  p.wd=(p.wd||0)+Math.abs(nx-p.x)/SCN.vs;p.x=nx;
  if(p.air){const y0=p.y;p.vy+=1700*dt;p.y+=p.vy*dt;
    if(p.vy>0){let land=-1;for(let f=0;f<SCN.floors.length;f++){const fyy=FYf(f);if(y0<=fyy+1&&p.y>=fyy&&onSeg(f,p.x)){if(land<0||fyy<FYf(land))land=f}}
      if(land>=0){const v=p.vy;p.y=FYf(land);p.f=land;p.air=false;p.sq=Math.min(.22,.08+v/5000);p.vy=0;sfx.land();if(!p.sneak)din(p.x,(v>700?650:420)*SCN.vs)}
      else if(p.y>SCN.H+200)warp(S.cp.f,S.cp.x)}}
  p.mode=p.air?'jump':(Math.abs(p.hv)>40*SCN.vs)?'walk':'stand';
  if(p.mode==='walk'&&!p.sneak){p.stepT=(p.stepT||0)+dt;if(p.stepT>.33){p.stepT=0;sfx.step()}}
  if(p.turn&&(p.turn.t+=dt)>.2)p.turn=null}
function climb(dt){const p=S.p,L=p.lad,st=L.k==='st',y0=FYf(L.from),y1=FYf(L.to);let d=(keys.U?1:0)-(keys.D?1:0);
  if(st){const up=Math.sign(L.x1-L.x0);if(keys.R)d+=up>0?1:-1;if(keys.L)d+=up>0?-1:1;d=clamp(d,-1,1)}
  const dist=Math.hypot(L.x1-L.x0,y1-y0);p.u=clamp(p.u+d*(st?150:170)*SCN.vs/dist*dt*(SCN.Z>1?1.25:1),0,1);
  const ox=p.x;p.x=lerp(L.x0,L.x1,p.u);p.y=lerp(y0,y1,p.u);p.anim+=d?dt:0;p.wd+=Math.abs(p.x-ox)/SCN.vs+(st?Math.abs(d)*90*dt:0);
  if(st&&d){p.face=(L.x1-L.x0)*d>0?'R':'L';p.stepT=(p.stepT||0)+dt;if(p.stepT>.3){p.stepT=0;sfx.step()}}
  if(p.u>=1&&d>0){p.f=L.to;p.y=y1;p.mode='stand';p.lad=null;p.lockU=true;pressed.U=false}
  else if(p.u<=0&&d<0){p.f=L.from;p.y=y0;p.mode='stand';p.lad=null;pressed.D=false;p.cool=.3}}
function hurt(why,from){const p=S.p;if(p.inv>0||S.caught)return;sfx.hit();const d=Math.sign(p.x-from)||-1;p.inv=1.2;p.vy=-260;p.air=true;p.knock=d*260*SCN.vs;say(why,1.8)}

// ================= prekážky (povala, veža) =================
const pendA=()=>Math.sin(S.time*1.9)*.95;
function blockers(nx,dir){const p=S.p;
  if(S.sc==='H'&&p.f===3&&!S.gearJam){const L=GEAR-74,R=GEAR+74;if(p.x<=GEAR&&nx>L){nx=L;if(dir>0)hurt('Au! To koleso ma odhodilo!',GEAR)}if(p.x>GEAR&&nx<R){nx=R;if(dir<0)hurt('Au!',GEAR)}}
  if(S.sc==='veza'&&p.f===2&&!p.air){const w=S.vz.w;if(!w.fall&&!S.placed.w&&dir){const dx=w.x-nx;if(Math.sign(dx)===dir&&Math.abs(dx)<46){p.push=S.time;w.x+=dir*80*(1/60);nx=w.x-dir*46;
      if(w.x<676){w.fall=true;w.x=640;w.vy=0;sfx.crash();say('Padá!',1.2)}if(w.x>990)w.x=990}}}
  return nx}

// ================= hluk =================
// hluk v miestnosti počuť cez dvere (slabšie); Tik ide pozrieť presne tam, kde to bolo
function din(x,r,f=S.p.f,sc=S.sc){const t=S.tik;let dist;if(S.t<(S.quiet||0))return;
  if(t.sc===sc)dist=Math.abs(x-t.x)/SC[sc].vs+Math.abs(f-t.f)*400;
  else if(t.sc==='H'){const d=DOORS.find(d=>d.to===sc);dist=Math.abs(d.x-t.x)/.75+Math.abs(d.f-t.f)*400;r*=.7}
  else return;
  if(['sleep','stir'].includes(t.state)){if(dist<r+150)S.stir+=.55}
  else if(['patrol','look','search','tochair','wake'].includes(t.state)&&dist<r&&!S.midnight){t.state='search';t.st=0;t.tg={sc,x,f};t.arr=false;tikSay(['Čo to bolo?!','Kto je tam?','Hm?! Kto tam rachotí?'][Math.floor(Math.random()*3)],1.6)}}

// ================= interakcie =================
function nearThing(){const p=S.p,n=(x,r=60,f=0)=>p.f===f&&Math.abs(p.x-x)<r*SCN.vs,I=S.inv,P=S.placed;
  for(const h of SCN.hides)if(n(h.x,46,h.f)&&!S.midnight)return{label:h.l,act:()=>{p.hide=h;p.x=h.x;p.hv=0;p.sneak=false;p.hideSeen=tikSeesNow();sfx.place();thought('hide','Pst… Tu ma nenájde. (šípka = vyliezť)',2.4)}};
  if(S.sc==='H'){
    for(const d of DOORS)if(n(d.x,75/.75,d.f))return{label:d.l};
    if(n(CLOCK,80,1)&&!S.midnight){
      if(I.kyv&&!P.kyv)return{label:'↓ vložiť kyvadlo',act:()=>{P.kyv=true;delete I.kyv;sfx.place();say('Kyvadlo sedí ako uliate.',2.2)}};
      if(I.tkey&&!P.tkey)return{label:'↓ vložiť Tikov kľúč',act:()=>{P.tkey=true;delete I.tkey;sfx.place();say('Kľúč pasuje! Natiahnem ich…',2.2)}};
      if(P.kyv&&P.tkey&&P.w)return{label:'↓ nastaviť polnoc',act:()=>{S.ui={type:'dial',kind:'clock',hour:11};sfx.pick()}};
      return{label:'↓ otcove hodiny',act:()=>{S.seen.clock=1;const m=[];if(!P.kyv)m.push('kyvadlo');if(!P.tkey)m.push('naťahovací kľúč');if(!P.w)m.push('závažie');
        say('Otcove hodiny stoja na 23:59. Chýba im: '+m.join(', ')+'.',3.4);if(!P.tkey)setTimeout(()=>say('Taký kľúč má Tik na chrbte…',2.6),3500)}}}
    if(p.f===2&&!S.keyGone&&['sleep','stir'].includes(S.tik.state)&&S.tik.sc==='H'&&p.x>CHAIR-105&&p.x<CHAIR-20)
      return{label:'↓ vytiahnuť kľúč',act:()=>{const t=S.tik;S.keyGone=true;I.tkey=1;p.pull=.9;p.face='R';play('pick',.5);tone(900,.05,'square',.03);t.state='slump';t.st=0;tikSay('…tik… …ta…k…',2.6);setTimeout(()=>say('Mám Tikov kľúč! A Tik zastal.',2.6),900)}};
    if(p.f===3&&!S.gearJam&&I.kyv&&Math.abs(p.x-GEAR)<200)return{label:'↓ zaseknúť koleso kyvadlom',act:()=>{S.gearJam=true;S.jamSide=Math.sign(p.x-GEAR);delete I.kyv;play('gear',.5);sfx.crash();S.shake=.3;say('Koleso stojí! Rýchlo popri ňom.',2.4)}};
    if(p.f===3&&S.gearJam&&Math.abs(p.x-GEAR)>60&&Math.abs(p.x-GEAR)<200&&Math.sign(p.x-GEAR)!==S.jamSide)return{label:'↓ vytiahnuť kyvadlo',act:()=>{S.gearJam=false;I.kyv=1;sfx.pick();say('Kyvadlo mám späť. Koleso sa zase točí.',2.4)}};
    return null}
  if(p.x>1150&&S.sc!=='veza')return{label:'→ späť do domu'};
  if(S.sc==='veza'&&p.f===0&&p.x<380)return{label:'← späť na povalu'};
  if(S.sc==='izba'){const a=S.iz;
    if(n(862,64)&&a.lamp)return{label:'↓ zhasnúť lampu',act:()=>{a.lamp=false;play('s-place',.3);tone(180,.3,'sine',.06,-80);say('Pst… tma ma schová.',2)}};
    if(n(862,64)&&!a.lamp&&!S.chase)return{label:'↓ zapáliť lampu',act:()=>{a.lamp=true;play('s-place',.3)}};
    if(n(990,70)&&!a.ribbon)return{label:'↓ vziať Elinu stužku',act:()=>{a.ribbon=true;I.stuzka=1;sfx.pick();say('Elina stužka… Bola tu. Ela, kde si?',3);a.phase=1;a.t=0}};
    if(n(MIRX,70))return{label:S.mirror?'↑ skočiť do zrkadla':'↓ zrkadlo',act:()=>{if(S.mirror)enterMirror();else say('Zrkadlo je tmavé. Ela vošla dnu o polnoci…',2.6)}}}
  if(S.sc==='prac'){const c=S.pr;
    if(n(230,80)&&!c.book)return{label:'↓ potiahnuť červenú knihu',act:()=>{c.book=true;sfx.secret();din(230,500);say('Knižnica sa pootočila! Za ňou visí fotka.',2.8)}};
    if(n(262,46)&&c.book)return{label:'↓ pozrieť fotku',act:()=>{S.ui={type:'photo'};sfx.pick()}}}
  if(S.sc==='diel'){const c=S.dl;
    if(n(310,70)&&!c.kukuDone)return{label:'↓ nastaviť kukučku',act:()=>{S.ui={type:'dial',kind:'kuku',hour:c.hand};sfx.pick()}};
    if(n(970,80)&&!c.drawer){if(I.kluc)return{label:'↓ odomknúť zásuvku',act:()=>{c.drawer=true;delete I.kluc;I.kyv=1;sfx.place();say('Zásuvka cvakla… a vnútri je otcovo kyvadlo!',3)}};
      return{label:'↓ zásuvka',act:()=>say('Zamknuté. Chcelo by to malý kľúčik.',2.4)}}}
  return null}
function dialOK(){const u=S.ui;
  if(u.kind==='kuku'){const c=S.dl;c.hand=u.hour;c.kuku=1.4;S.ui=null;din(310,1500);
    if(u.hour===S.photoH){c.kukuDone=true;play('h-kuku',.6)||sfx.kuku();S.shake=.25;setTimeout(()=>{S.items.push({id:'zosit',x:370,f:0,y:400,vy:0});say('Z kukučky vypadol… Elin zošit!',2.6)},700)}
    else{sfx.kuku();setTimeout(sfx.wrong,500);setTimeout(()=>say(u.hour+' hodín? Nie… Na fotke bol iný čas. A kukala nahlas!',2.8),500)}}
  else{if(u.hour===12){S.ui=null;LUMI2MINI.house(1,startMidnight,{play:(n,v,r)=>play(n,v||.5,r||1),tone})}else{sfx.wrong();S.ui=null;say('Nie. Zrkadlo sa otvára o polnoci – dvanásť.',2.6)}}}
function updUI(){const u=S.ui;
  if(u.type==='photo'||u.type==='zosit'){if(S.t-(u.t0||0)>.4&&(anyTap()||tap('X'))){S.ui=null;if(u.type==='zosit'){delete S.inv.zosit;S.inv.kluc=1;sfx.pick();setTimeout(()=>say('Medzi stránkami bol malý kľúčik! A Ela nakreslila zrkadlo o polnoci…',3.6),300)}}return}
  if(tap('L')){u.hour=(u.hour+10)%12+1;tone(900,.04,'square',.04)}
  if(tap('R')){u.hour=u.hour%12+1;tone(900,.04,'square',.04)}
  if(tap('U')||tap('X')){S.ui=null;return}
  if(tap('D')||tap('J')||tap('E'))dialOK()}

// ================= Tik =================
const curtain=()=>Math.max(0,Math.sin(S.time*.85)*.5+Math.sin(S.time*2.1)*.15+.2);   // > .55 = prievan odfúkol záves
function hideSafe(h){if(h.k==='zaves')return curtain()<.55;if(h.k==='postel'&&S.iz.lamp)return false;return !!h.safe}
const awake=t=>['patrol','look','search','tochair','chase','wake','wind'].includes(t.state);
function visRange(){const p=S.p;let r;if(p.hide)r=hideSafe(p.hide)?0:420;else if(S.sc==='izba'&&S.iz.lamp)r=950;else r=p.sneak?150:400;return r*SCN.vs}
function tikSeesNow(){const t=S.tik,p=S.p;if(t.sc!==S.sc||!awake(t)||t.f!==p.f||t.climb)return false;const dx=p.x-t.x;return t.state==='chase'?Math.abs(dx)<700*SCN.vs:(Math.sign(dx)===t.face&&Math.abs(dx)<visRange()+1)}
function tikY(t){if(t.climb){const L=t.climb.L;return lerp(fy(t.sc,L.from),fy(t.sc,L.to),clamp(t.climb.u,0,1))}return fy(t.sc,t.f)}
function stepSnd(t,spd,dt){t.stepT=(t.stepT||0)+dt*spd/70;if(t.stepT>.55){t.stepT=0;const d=tikDoorDist();if(d<1100)play('h-krok',.55*(1-d/1100)*(t.sc===S.sc?1:.7))}}
function tikGo(t,f,x,spd,dt,lad){const D=SC[t.sc],vs=D.vs;spd*=vs;
  if(t.climb){const c=t.climb,L=c.L,dist=Math.hypot(L.x1-L.x0,fy(t.sc,L.from)-fy(t.sc,L.to));c.u+=c.dir*spd*.85/dist*dt;const u=clamp(c.u,0,1);t.x=lerp(L.x0,L.x1,u);t.ph+=dt*spd/(22*vs);
    if(L.k==='st')t.face=Math.sign((L.x1-L.x0)*c.dir)||t.face;stepSnd(t,spd/vs,dt);
    if(c.u>=1||c.u<=0){t.f=c.u>=1?L.to:L.from;t.x=c.u>=1?L.x1:L.x0;t.climb=null}return false}
  let tx=x;if(t.f!==f){const up=f>t.f,cand=D.ladders.filter(L=>(up?L.from===t.f:L.to===t.f)&&(lad||L.k==='st'));if(!cand.length)return true;
    const L=cand.reduce((a,b)=>Math.abs((up?a.x0:a.x1)-t.x)<Math.abs((up?b.x0:b.x1)-t.x)?a:b);tx=up?L.x0:L.x1;
    if(Math.abs(tx-t.x)<8){t.climb={L,u:up?0:1,dir:up?1:-1};return false}}
  const dx=tx-t.x;t.face=Math.sign(dx)||t.face;const st=Math.min(Math.abs(dx),spd*dt);t.x+=Math.sign(dx)*st;if(st>0){t.ph+=dt*spd/(22*vs);stepSnd(t,spd/vs,dt)}
  return t.f===f&&Math.abs(x-t.x)<10}
// cesta aj cez dvere medzi prierezom a miestnosťami
function tikTo(t,tg,spd,dt,lad=true){
  if(t.sc===tg.sc)return tikGo(t,tg.f,tg.x,spd,dt,lad);
  if(t.sc==='H'){const d=DOORS.find(d=>d.to===tg.sc);if(tikGo(t,d.f,d.x,spd,dt,true)){const e=SC[tg.sc].entry;t.sc=tg.sc;t.x=e.x;t.f=e.f;t.face=e.face;t.climb=null;
      if(S.sc===tg.sc){sfx.creak();play('door',.35)}}return false}
  const e=SC[t.sc].entry;if(tikGo(t,e.f,e.x,spd,dt,true)){const d=DOORS.find(d=>d.to===t.sc);if(S.sc===t.sc)play('door',.3);t.sc='H';t.x=d.x;t.f=d.f;t.climb=null}return false}
function tikUpd(dt){const t=S.tik,p=S.p;for(const d of DOORS){const near=(S.sc==='H'&&p.f===d.f&&Math.abs(p.x-d.x)<70)||(t.sc==='H'&&t.f===d.f&&Math.abs(t.x-d.x)<60)||(d.to==='izba'&&S.iz.lamp)||(d.to==='izba'&&S.mirror);d.open=(d.open||0)+((near?1:0)-(d.open||0))*Math.min(1,dt*6)}t.st+=dt;const same=t.sc===S.sc,sameF=same&&t.f===p.f&&p.mode!=='climb'&&!t.climb;
  switch(t.state){
    case 'patrol':{const r=RT[t.ri%RT.length];if(tikTo(t,{sc:'H',f:r[0],x:r[1]},72,dt,false)){t.state='look';t.st=0}break}
    case 'look':if(t.st>1.7){t.ri=(t.ri+1)%RT.length;if(t.ri===0)t.loops++;t.state='patrol';t.st=0;
        if(t.loops>=1&&!S.midnight){t.state='tochair';t.loops=0;tikSay('Zíív… Tie staré pružiny… Len na chvíľočku si sadnem…',3)}}break;
    case 'tochair':if(tikTo(t,{sc:'H',f:2,x:CHAIR},70,dt,false)){t.state='sleep';t.st=0;t.face=1;t.sus=0;t.sleepT=0;S.stir=0;S.stirs=0}break;
    case 'sleep':{t.sleepT+=dt;S.snore=(S.snore||0)-dt;if(S.snore<=0){S.snore=6;const d=tikDoorDist();if(d<1200)play('h-chrapot',.6*(1-d/1200))}
      if(same&&sameF&&!p.sneak&&p.mode==='walk'&&Math.abs(p.x-CHAIR)<380*SCN.vs)S.stir+=dt*.9;S.stir=Math.max(0,S.stir-dt*.15);
      if(S.stir>=1){S.stir=0;S.stirs++;t.state='stir';t.st=0;if(S.stirs>=3){t.state='chase';t.st=0;sfx.sting();tikSay('Kto mi to dupoce pod nosom?! STÁŤ!',2.4)}else tikSay(['Mmm… kto… tik…?','Hm?! …nič… chrr…'][S.stirs-1],1.8)}
      if(t.sleepT>40&&t.state==='sleep'){t.state='wake';t.st=0;tikSay('Tik… tak… Kto mi kradne spánok? Ide sa na obchôdzku.',2.4)}break}
    case 'stir':if(t.st>1.1)t.state='sleep';break;
    case 'wake':if(t.st>1.3){t.state='patrol';t.st=0;t.ri=0}break;
    case 'slump':if(t.st>22){t.state='wind';t.st=0;tikSay('Kto… mi… vzal… kľúč? Natiahnem sa… rukou… tik… tak!',3)}break;
    case 'wind':if(t.st>3.6){t.state='patrol';t.st=0;t.ri=0;t.loops=-1}break;
    case 'search':{if(!t.arr){if(tikTo(t,t.tg,110,dt))t.arr=true,t.st=0;break}
      const k=Math.floor(t.st/1.2);if(k!==t.lk){t.lk=k;if(k>0)t.face*=-1;if(k===1)tikSay(['Kde si…?','Viem, že si tu…','Tik… tak… tik… tak…'][Math.floor(Math.random()*3)],1.6)}
      if(p.hide&&p.hideSeen&&sameF&&Math.abs(p.x-t.x)<400*SCN.vs){t.state='chase';t.st=0}
      if(t.st>4.2){t.state='patrol';t.st=0;if(p.hide&&same)tikSay('Hm… asi sa mi to zdalo.',1.6)}break}
    case 'chase':{if(t.st<0)break;
      if(p.hide&&!p.hideSeen&&hideSafe(p.hide)&&!S.midnight){t.state='search';t.st=0;t.tg={sc:S.sc,x:p.x,f:p.f};t.arr=false;tikSay('Kam sa len podel…?',1.6);break}
      let tf=p.f;if(p.mode==='climb'&&p.lad)tf=p.lad.from===t.f?p.lad.to:p.f;
      tikTo(t,{sc:S.sc,f:tf,x:p.x},S.midnight?168:178,dt,true);
      if(!S.midnight&&t.st>8&&(!same||Math.abs(p.x-t.x)>600*SCN.vs)){t.state='search';t.st=0;t.tg={sc:S.sc,x:p.x,f:p.f};t.arr=false}break}}
  // zrak a sluch
  if(['patrol','look','search','tochair','wake'].includes(t.state)&&sameF&&!S.caught&&p.inv<=0){const dx=p.x-t.x,r=visRange();
    const seen=Math.sign(dx)===t.face&&Math.abs(dx)<r,heard=!p.sneak&&!p.hide&&p.mode==='walk'&&Math.abs(dx)<140*SCN.vs;
    if(seen)t.sus=Math.min(1,t.sus+dt*(Math.abs(dx)<200*SCN.vs||(S.sc==='izba'&&S.iz.lamp)?2.4:1.2));else t.sus=Math.max(0,t.sus-dt*.45);
    if(heard&&Math.sign(dx)!==t.face&&!t.turnT){t.turnT=.5;tikSay('Hm?',1)}
    if(t.turnT){t.turnT-=dt;if(t.turnT<=0){t.turnT=0;t.face=Math.sign(p.x-t.x)||t.face}}
    if(t.sus>=1){t.sus=0;t.state='chase';t.st=0;sfx.sting();tikSay(S.sc==='izba'&&S.iz.lamp?'Kto tu svieti?! Ha, ty nespíš!':'Stáť! Kto sa tu túla po nociach?!',2)}}
  // chytenie
  if(sameF&&['chase','patrol','search','tochair','look'].includes(t.state)&&t.st>=0&&Math.abs(p.x-t.x)<48*SCN.vs&&(!p.hide||p.hideSeen||!hideSafe(p.hide)))
    tikCatch(S.midnight?'Mám ťa! Polnoc nepatrí deťom!':'Marš do postele, mladý pán!')}
function tikCatch(msg){if(S.caught||S.p.inv>0)return;S.caught={t:0};sfx.sting();sfx.hit();S.tik.state='look';S.tik.st=0;cap('Tik',msg,2.6)}
function caughtEnd(){S.caught=null;S.falls++;S.fade=1;const t=S.tik,cp=S.cp;
  if(S.midnight){enterScene('H',1,CLOCK);Object.assign(t,{sc:'H',x:900,f:1,face:1,state:'chase',st:-1.4,sus:0,climb:null})}
  else{if(cp.sc==='H')warp(cp.f,cp.x);else enterScene(cp.sc,cp.f,cp.x);
    if(!['sleep','stir','slump','wind'].includes(t.state)){let best=0,bd=-1;RT.forEach((r,i)=>{const d=Math.abs(r[1]-(cp.sc==='H'?cp.x:DOORS.find(d=>d.to===cp.sc).x))+Math.abs(r[0]-(cp.sc==='H'?cp.f:2))*500;if(d>bd){bd=d;best=i}});
      Object.assign(t,{sc:'H',x:RT[best][1],f:RT[best][0],state:'patrol',ri:best,st:0,sus:0,climb:null})}}
  S.p.inv=1.4;say(S.falls<3?'Chytil ma… Tma a úkryty sú moji priatelia. Musím byť tichší.':'Znova… Potichu, Tor. Počkaj, kým sa otočí.',3)}

// ================= udalosti =================
function updIzba(dt){const a=S.iz,t=S.tik;a.t+=dt;if(a.kuku>0)a.kuku-=dt;
  if(a.phase===1&&a.t>1.4){a.phase=2;a.kuku=1.4;play('h-kuku',.7)||sfx.kuku();S.shake=.3;S.quiet=0;din(452,99999,0,'izba');setTimeout(()=>say('Ššš! Kukučka! To muselo byť počuť v celom dome…',2.6),900);
    setTimeout(()=>hint('lamp','Kroky! Zhasni lampu (↓ pri lampe) a schovaj sa pod posteľ.',7),2600)}
  if(S.chase&&S.mirror&&S.p.f===0&&Math.abs(S.p.x-MIRX)<60&&!S.p.air)enterMirror()}
function enterMirror(){if(S.scene!=='play')return;S.chase=false;S.scene='memory';S.mem=0;sfx.memory();play('mirror',.5)}
function updH(dt){const p=S.p;
  if(p.f===2&&p.x<1400&&!S.giggle){S.giggle=1;S.arrowT=0;play('h-chichot',.8);setTimeout(()=>say('Ela?! To bol jej smiech… A tam je jej kriedová šípka – do pracovne!',3.2),2600)}
  if(S.arrowT!=null)S.arrowT+=dt;
  if(p.f===1&&Math.abs(p.x-CLOCK)<260&&!S.seen.clockSee){S.seen.clockSee=1;say('Otcove veľké hodiny… Stoja. Keby išli, odbila by polnoc.',3)}
  if(p.f===3){const a=pendA();if(Math.sign(a)!==Math.sign(S.pla||a)){const dd=Math.abs(p.x-PEND.x);if(dd<900)play('tick1',.5*(1-dd/900)+.1)}S.pla=a;
    const bx=PEND.x+Math.sin(a)*PEND.L,by=PEND.py+Math.cos(a)*PEND.L;if(Math.abs(p.x-bx)<26&&by>p.y-(p.sneak?50:92)&&!p.air){fx('iskry',bx,by,{s:90,L:.4});S.shake=.35;hurt('Bum! Kyvadlo! (Prikrčiť sa ↓)',bx)}
    if(!S.gearJam&&Math.abs(p.x-GEAR)<500){S.gs=(S.gs||0)-dt;if(S.gs<=0){S.gs=1.4;play('gear',.25)}}
    if(Math.abs(p.x-GEAR)<260&&!S.gearJam)thought('gear',S.inv.kyv?'Obrovské koleso… Keby som ho niečím zasekol – napríklad kyvadlom.':'Obrovské koleso mi zatarasilo cestu do veže. Treba ho niečím zastaviť.',3.4)}
  for(const it of S.items){}}
function updPrac(dt){}
function updDiel(dt){const c=S.dl,p=S.p,I=S.inv;if(c.kuku>0)c.kuku-=dt;
  for(const it of S.items){if(it.y<640){it.vy+=1400*dt;it.y=Math.min(640,it.y+it.vy*dt)}
    if(!it.gone&&it.y>=640&&Math.abs(p.x-it.x)<40){it.gone=true;I[it.id]=1;sfx.memory();S.ui={type:'zosit',t0:S.t}}}
  S.items=S.items.filter(i=>!i.gone)}
function updVeza(dt){const d=S.vz,w=d.w;
  if(w.fall&&!S.placed.w){w.vy+=1500*dt;w.y+=w.vy*dt;if(w.y>820&&!w.bell){w.bell=1;play('gong',.6);d.bell=.6}
    if(w.y>=1290){w.y=1290;S.placed.w=true;sfx.crash();S.shake=.8;for(let i=0;i<4;i++)fx('iskry',640+rnd(-50,50),1240,{s:130,L:.5});fx('prach',640,1270,{s:200,L:.6});
      din(CLOCK,1400,1,'H');setTimeout(()=>say('BUM! Závažie zletelo šachtou až dolu do otcových hodín!',3),500)}}
  if(d.bell>0)d.bell=Math.max(0,d.bell-dt*.12)}
function startMidnight(){S.midnight=true;S.cut=1;for(let i=0;i<12;i++)sfx.bong(i);say('Bim… bam… Hodiny idú! Dvanásť úderov…',3);
  const T=(ms,f)=>setTimeout(f,ms);
  T(3800,()=>{cap('Mesiac','Ktože to chce za sestrou? Choď, ak sa odvážiš… Za zrkadlom je zima.',4.4);sfx.memory()});
  T(8400,()=>{S.mirror=1;play('mirror',.5);say('Hore v detskej izbe sa rozsvietilo zrkadlo!',2.8)});
  T(10600,()=>{const t=S.tik;Object.assign(t,{sc:'H',x:900,f:1,face:1,state:'chase',st:-1.3,sus:0,climb:null});sfx.sting();cap('Tik','POLNOC ma natiahla! Teraz ťa mám, chlapče!',2.6);
    S.cut=0;S.chase=true;S.cp={sc:'H',f:1,x:CLOCK};hint('run','Utekaj hore do detskej izby k zrkadlu!',5)})}
function updHeart(dt){const p=S.p,t=S.tik;let h=0;
  if(t.sc===S.sc&&awake(t)&&t.f===p.f){const d=Math.abs(t.x-p.x)/SCN.vs;if((p.hide||p.sneak)&&d<650)h=1-d/650;if(t.state==='chase')h=Math.max(h,.65)}
  else if(awake(t)&&t.state!=='patrol'&&tikDoorDist()<400&&S.sc!=='H')h=.6;
  S.hb+=(h-S.hb)*Math.min(1,dt*3);
  if(S.hb>.08){S.hbT-=dt;if(S.hbT<=0){S.hbT=1.05-.5*S.hb;play('h-srdce',.2+.6*S.hb)||tone(55,.12,'sine',.25*S.hb);S.hbP=1}}
  if(S.hbP>0)S.hbP-=dt*3}

// ================= hlavná slučka =================
function update(dt){
  S.time+=dt;S.t+=dt;if(S.scene==='play')musMix(dt);if(tap('M')){muted=!muted;LSET.mute=muted;try{localStorage.setItem('lumi2.set',JSON.stringify(LSET))}catch(e){}MUS.muted=MUT.muted=muted}
  for(const c of S.caps)c.t-=dt;S.caps=S.caps.filter(c=>c.t>0);if(S.hintT>0&&(S.hintT-=dt)<=0)S.hint=null;
  if(S.fade>0)S.fade-=dt*1.4;if(S.roomT>0)S.roomT-=dt;
  if(S.scene==='title'){if(tap('X')){LUMI2HUB.go(0);return}if(anyTap()){S.scene='wake';S.intro=0}return}
  if(S.scene==='wake'){S.intro+=dt;if(S.intro>6&&anyTap()){S.scene='play';startGame()}return}
  if(S.scene==='memory'){S.mem+=dt;if(S.mem>7&&!S.saved){S.saved=1;LUMI2HUB.done(1)}if(S.mem>7&&(tap('R')||tap('E')||tap('J')))LUMI2HUB.go(2);if(S.mem>7&&tap('X'))LUMI2HUB.go(0);return}
  if(LUMI2MINI.active()){LUMI2MINI.update(dt,{keys,tap});return}
  if(S.ui){updUI();return}
  if(tap('X')){LUMI2HUB.go(0);return}
  if(S.trans){S.trans.t+=dt;if(S.trans.t>.3&&!S.trans.done){S.trans.done=1;S.trans.fn();S.fade=1}if(S.trans.t>.32)S.trans=null;tikUpd(dt);return}
  if(S.caught){for(const k in pressed)pressed[k]=false;S.caught.t+=dt;S.shake=Math.max(S.shake,.1);if(S.caught.t>1.4)caughtEnd();cams(dt);return}
  const p=S.p;p.anim+=dt;if(p.cool>0)p.cool-=dt;if(p.inv>0)p.inv-=dt;
  if(S.cut){for(const k in pressed)pressed[k]=false;const k0={...keys};for(const k in keys)keys[k]=false;move(dt);Object.assign(keys,k0)}
  else if(p.mode==='climb')climb(dt);else move(dt);
  for(const sh of SHARDS[S.sc]||[])if(!shardHave(sh.i)&&p.f===sh.f&&Math.abs(p.x-sh.x)<44*SCN.vs)shardTake(sh);
  ({H:updH,izba:updIzba,prac:updPrac,diel:updDiel,veza:updVeza})[S.sc](dt);
  {const a=S.iz,t=S.tik;if(a.phase===2){if(t.sc==='izba')a.wasIn=1;if((a.wasIn&&t.sc!=='izba')||S.sc!=='izba'){a.phase=3;if(S.sc==='izba')setTimeout(()=>say('Uf… odišiel. Musím nájsť Elu… a rozbehnúť otcove hodiny.',3.2),600)}}}
  tikUpd(dt);updHeart(dt);cams(dt)}
function startGame(){S.quiet=S.t+3;enterScene('H',2,2560,-1);S.p.air=true;S.p.y=fy('H',2)-160;S.p.vy=-120;S.iz.phase=0;S.cp={sc:'H',x:2560,f:2};S.roomT=0;
  fx('iskry',2560,fy('H',2)-80,{s:120,L:.6});play('mirror',.4);
  setTimeout(()=>{if(S.scene==='play')say('Ela?! … Toto je náš dom. Ale je taký… tichý.',3.2)},1400);
  setTimeout(()=>{if(S.scene==='play'&&!S.iz.ribbon)say('Pozriem sa do našej izby. Dvere sú hneď vedľa (↑).',3.4)},5200)}
function cams(dt){const p=S.p,tx=clamp(p.x-viewW()/2,0,SCN.W-viewW()),ty=clamp(p.y-viewH()*.68,0,SCN.H-viewH());S.cam+=(tx-S.cam)*Math.min(1,dt*4);S.camY+=(ty-S.camY)*Math.min(1,dt*4)}
const shardHave=i=>(shGet()[1]||[]).includes(i);
function shardTake(sh){const all=shGet(),a=all[1]||[];if(!a.includes(sh.i))a.push(sh.i);all[1]=a;try{localStorage.setItem(SHK,JSON.stringify(all))}catch(e){}
  play('shard',.45);say(a.length>=3?'Všetky tri mesačné úlomky z tohto domu!':'Mesačný úlomok! ('+a.length+'/3)',2.4)}

// ================= kreslenie =================
function drawShard(x,y,t){if(!ok(ULOM))return;const n=8,fw=ULOM.naturalWidth/n,fh=ULOM.naturalHeight,fr=Math.floor(t*10)%n,s=SCN.Z>1?.5:.62;
  g.save();g.globalCompositeOperation='lighter';g.drawImage(ULOM,fr*fw,0,fw,fh,x-fw*s/2,y-fh*s/2+Math.sin(t*2+x)*4,fw*s,fh*s);g.restore()}
function drawBG(){
  if(S.sc==='H'){g.fillStyle='#07050c';g.fillRect(0,0,3072,1024);if(ok(REZI))g.drawImage(REZI,0,0,3072,1024);return}
  if(SCN.panel){const im=BGI[SCN.panel];if(ok(im))g.drawImage(im,0,0,1280,720);return}
  g.fillStyle='#0d0a12';g.fillRect(0,0,1280,1440);const im=BGI['bg-veza'];if(ok(im)){g.drawImage(im,235,0,810,1440);
    for(const [x0,x1] of [[235,330],[1045,950]]){const gr=g.createLinearGradient(x0,0,x1,0);gr.addColorStop(0,'rgba(13,10,18,1)');gr.addColorStop(1,'rgba(13,10,18,0)');g.fillStyle=gr;g.fillRect(Math.min(x0,x1),0,Math.abs(x1-x0),1440)}
    for(const f of [1,2])for(const [a,b] of SCN.floors[f].s){g.drawImage(im,140,1128,440,40,a-6,FYf(f)-6,b-a+12,30);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(a-6,FYf(f)+22,b-a+12,8)}}}
function drawLadders(){for(const L of SCN.ladders){if(L.k!=='lad'||!ok(LADI))continue;const top=FYf(L.to)-6,bot=FYf(L.from),w=SCN.Z>1?44:62,th=w*LADI.naturalHeight/LADI.naturalWidth;
  g.save();g.beginPath();g.rect(L.x0-w,top,w*2,bot-top+4);g.clip();for(let y=bot+4-th;y>top-th;y-=th-4)g.drawImage(LADI,L.x0-w/2,y,w,th);g.restore()}}
function kukuPop(x,bot,H,t){if(t<=0)return;const q=1.4-t,fr=q<.15?1:q<.3?2:3,o=Math.sin(Math.min(1,q*4)*Math.PI/2)*26*(t>.3?1:t/.3);pim('kukucka-'+fr,x,bot-H*.38-o,H*.32)}
function drawCurtain(x,bot,h){const c=curtain(),k=c<.25?1:c<.55?2:3;pim('zaves-'+k,x,bot,h)}
function drawProps(){const p=S.p,T=S.time,P=S.placed;
  if(S.sc==='H'){
    for(const d of DOORS){const y=fy('H',d.f),open=d.open>.5;if(open){const gr=g.createRadialGradient(d.x,y-80,4,d.x,y-80,150);gr.addColorStop(0,'rgba(255,200,120,.25)');gr.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=gr;g.fillRect(d.x-150,y-230,300,240)}
      pim(open?'dvere-pootvorene':'dvere-zatvorene',d.x,y+4,d.f===3?150:176)}
    pim(S.midnight?'otcove-hodiny-polnoc':P.kyv||P.tkey||P.w?'otcove-hodiny-otvorene':'otcove-hodiny-zatvorene',CLOCK,772,215);
    if(P.kyv)drawItem('kyv',CLOCK-16,700,.55);if(P.tkey)drawItem('tkey',CLOCK+18,660,.5);
    const t=S.tik;if(!(t.sc==='H'&&['sleep','stir','slump'].includes(t.state)))pim('kreslo-bok',CHAIR,533,100);
    drawCurtain(1007,532,190);drawCurtain(2066,532,190);
    if(S.arrowT!=null)pim('kriedova-sipka',880,470,42,true,Math.min(1,S.arrowT/1.5));
    {const a=pendA(),i=P1['kyvadlo-pasca'];if(ok(i)){const h=PEND.L+40,w=i.naturalWidth*h/i.naturalHeight;g.save();g.translate(PEND.x,PEND.py);g.rotate(-a);g.drawImage(i,-w/2,-18,w,h);g.restore()}}
    const gi=P1['ozubene-koleso'];if(ok(gi)){g.save();g.beginPath();g.rect(GEAR-110,40,220,218);g.clip();g.translate(GEAR,190);g.rotate(S.gearJam?.3:T*1.6);g.drawImage(gi,-95,-95,190,190);g.restore();
      if(S.gearJam){g.save();g.translate(GEAR+S.jamSide*40,200);g.rotate(-.6*S.jamSide);drawItem('kyv',0,0,.8);g.restore()}}}
  if(S.sc!=='H'&&S.sc!=='veza'){const near=p.x>1100;pim(near?'dvere-pootvorene':'dvere-zatvorene',1232,646,330)}
  if(S.sc==='veza')pim(S.p.f===0&&S.p.x<420?'dvere-pootvorene':'dvere-zatvorene',292,1296,300);
  if(S.sc==='izba'){const a=S.iz;pim('kukuckove-hodiny',452,330,150);kukuPop(452,330,150,a.kuku);
    if(!a.lamp)pim('lampa-olejova-zhasnuta',862,432,74);
    if(!a.ribbon){g.save();g.shadowColor='#ff9ccc';g.shadowBlur=10;drawItem('stuzka',990,418,1);g.restore()}
    if(S.mirror){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.55+.2*Math.sin(T*3);pim('zrkadlo-svietiace',MIRX,452,400);g.restore()}}
  if(S.sc==='prac'){const c=S.pr;
    if(c.book){g.save();g.shadowColor='#ffe3a3';g.shadowBlur=10+6*Math.sin(T*2);pim('fotka-v-rame',262,468,76);g.restore()}
    pim(c.book?'kniznica-pootocena':'kniznica-zatvorena',c.book?110:230,648,330);wallClock(760)}
  if(S.sc==='diel'){const c=S.dl;wallClock(180);wallClock(760);
    pim('kukuckove-hodiny',310,470,170);kukuPop(310,470,170,c.kuku);pim(c.drawer?'stolik-otvoreny':'stolik-zatvoreny',970,650,132);
    for(const it of S.items)drawItem(it.id,it.x,it.y-14,1.1)}
  if(S.sc==='veza'){const d=S.vz;drawLadders();
    if(d.bell>0){const i=P1['zvon-rozhojdany'];if(ok(i)){const h=230,w=i.naturalWidth*h/i.naturalHeight;g.save();g.translate(640,612);g.rotate(Math.sin(T*5)*.22*d.bell);g.drawImage(i,-w/2,0,w,h);g.restore()}}
    pim('drazka-zavazia',640,1296,120);if(!S.placed.w&&d.w.y<1290)pim('zavazie',d.w.x,d.w.y+2,80)}
  for(const sh of SHARDS[S.sc]||[])if(!shardHave(sh.i))drawShard(sh.x,FYf(sh.f)-(SCN.Z>1?70:120),T)}
function wallClock(x){const p=S.p,H=140,cy=400-H*.69;pim('nastenne-hodiny',x,400,H);pim2rot('rucicka',x,cy,34,Math.atan2(p.x-x,-(p.y-80-cy)))}
function drawLantern(t,y,k){const sw=Math.sin(S.time*5)*.18,x=t.x+t.face*44*k,ly=y-112*k,on=awake(t);
  g.save();g.translate(x,ly);g.rotate(sw);g.scale(k,k);const rg=g.createRadialGradient(0,10,1,0,10,on?56:12);rg.addColorStop(0,on?'rgba(255,220,130,.9)':'rgba(120,90,50,.5)');rg.addColorStop(1,'rgba(255,200,90,0)');g.fillStyle=rg;g.beginPath();g.arc(0,10,on?56:12,0,TAU);g.fill();
  g.fillStyle='#6a4a1e';g.fillRect(-9,-4,18,5);g.fillRect(-9,24,18,5);g.fillStyle=on?'#ffe7a0':'#5a4a30';g.fillRect(-7,1,14,23);g.restore()}
function tikFrame(t){const st=t.state;
  if(st==='patrol'||st==='tochair'||(st==='search'&&!t.arr))return 'tik-chodza-'+(1+Math.floor(t.ph*.9)%8);
  if(st==='chase')return t.climb&&t.climb.L.k==='lad'?'tik-chodza-'+(1+Math.floor(S.time*8)%8):'tik-nahana-'+(1+Math.floor(t.ph*.8)%6);
  if(st==='sleep')return 'tik-kreslo-'+(1+Math.floor(S.time*.8)%2);
  if(st==='stir')return 'tik-kreslo-3';if(st==='slump')return 'tik-kreslo-1';
  if(st==='wake')return 'tik-vstava-'+(1+Math.min(2,Math.floor(t.st/1.3*3)));
  if(st==='wind')return 'tik-natahovanie-'+(1+Math.floor(t.st*3)%4);
  return 'tik-zbadal'}
function drawTik(){const t=S.tik;if(t.sc!==S.sc)return;const k=SCN.kT,ks=k/.86,y=tikY(t);
  if(['sleep','stir','slump'].includes(t.state)){sprDraw(g,'tik',tikFrame(t),CHAIR,fy('H',2)+3,false,k);
    if(t.state!=='slump'){g.font='600 '+Math.round(26*ks)+'px "EB Garamond"';g.fillStyle='rgba(220,230,255,.7)';g.textAlign='center';g.fillText('z',CHAIR+20+Math.sin(S.time)*6,y-130*ks-(S.time*12%30)*ks)}return}
  sprDraw(g,'tik',tikFrame(t),t.x,y+3,t.face<0&&t.state!=='wake'&&t.state!=='wind',k);if(t.state!=='wake'&&t.state!=='wind')drawLantern(t,y,ks);
  if(t.sus>.15&&t.state!=='chase'){g.font='700 '+Math.round(38*ks)+'px "EB Garamond"';g.textAlign='center';g.fillStyle=t.sus>.6?'#ff6a4a':'#ffd75a';g.fillText(t.sus>.6?'?!':'?',t.x,y-215*ks)}
  if(t.state==='chase'){g.font='700 '+Math.round(38*ks)+'px "EB Garamond"';g.textAlign='center';g.fillStyle='#ff6a4a';g.fillText('!',t.x,y-215*ks)}}
function boyFrame(p){
  if(p.mode==='climb'){if(p.lad.k==='st'){const n=nfr('boy','tor-chodza-'),ph=(p.wd||0)/18*n/8;SPRB.f=ph%1;SPRB.n=n;return 'tor-chodza-'+(1+Math.floor(ph)%n)}
    const n=nfr('boy','tor-rebrik-'),ph=p.anim*9;SPRB.f=ph%1;SPRB.n=n;return 'tor-rebrik-'+(1+Math.floor(ph)%n)}
  if(p.pull>0)return 'tor-kluc-'+(1+Math.min(3,Math.floor((0.9-p.pull)/0.9*4)));
  if(p.inv>0.8&&p.knock)return 'tor-zasah-'+(1+Math.min(2,Math.floor((1.2-p.inv)/0.15)));
  if(S.midnight&&S.cut)return 'tor-strach-'+(1+Math.floor(S.time*3)%2);
  if(p.mode==='jump')return 'tor-skok-'+(p.vy<-350?2:p.vy<-60?3:p.vy<250?4:5);
  if(p.turn)return 'tor-otocka-'+(p.turn.from==='R'?[3,2,1]:[1,2,3])[Math.min(2,Math.floor(p.turn.t/.2*3))];
  if(p.sneak&&p.mode==='walk'){const n=nfr('boy','tor-plizenie-'),ph=(p.wd||0)/8*n/8;SPRB.f=ph%1;SPRB.n=n;return 'tor-plizenie-'+(1+Math.floor(ph)%n)}
  if(p.sneak)return 'tor-plizenie-1';
  if(p.mode==='walk'){if(S.time-(p.push||-9)<.15){const ph=(p.wd||0)/7;SPRB.f=ph%1;SPRB.n=6;return 'tor-tlacenie-'+(1+Math.floor(ph)%6)}const n=nfr('boy','tor-chodza-'),ph=(p.wd||0)/18*n/8;SPRB.f=ph%1;SPRB.n=n;return 'tor-chodza-'+(1+Math.floor(ph)%n)}
  const n=nfr('boy','tor-stoji-');return 'tor-stoji-'+(1+Math.floor(S.time*4*n/6)%n)}
function drawTor(){const p=S.p,k=SCN.kB,ks=k/.62;
  if(p.hide){const vis=!hideSafe(p.hide);if(vis){g.save();g.globalAlpha=.55;sprDraw(g,'boy','tor-strach-1',p.x,p.y+3,p.face==='L',k);g.restore()}
    g.save();g.globalAlpha=.5+.2*Math.sin(S.time*3);g.font='600 '+Math.round(22*ks)+'px "EB Garamond"';g.textAlign='center';g.fillStyle=vis?'#ff8a6a':'#ffe3a3';g.fillText(vis?'vidno ťa!':'· · ·',p.x,p.y-(p.hide.k==='postel'?40:150)*ks);g.restore();return}
  if(p.mode!=='climb'){const h=Math.max(0,FYf(p.f)-p.y),q=Math.max(.35,1-h/260);g.fillStyle='rgba(0,0,0,'+(.38*q)+')';g.beginPath();g.ellipse(p.x,p.air?p.y+Math.min(h,400):FYf(p.f)+1,30*q*ks,6*q*ks,0,0,TAU);g.fill()}
  if(p.sq>0)p.sq=Math.max(0,p.sq-(1/60)*1.1);let sx=1,sy=1;if(p.air){const v=clamp(Math.abs(p.vy)/900,0,1);sy=1+.08*v;sx=1-.05*v}else if(p.sq>0){sy=1-.5*p.sq;sx=1+.45*p.sq}
  const fr=boyFrame(p),flip=p.mode==='climb'?(p.lad.k==='st'&&p.face==='L'):(!p.turn&&p.face==='L');
  g.save();g.translate(p.x,p.y);g.scale(sx,sy);g.translate(-p.x,-p.y);if(p.inv>0)g.globalAlpha=.5+.4*Math.sin(S.time*30);
  sprDraw(g,'boy',fr,p.x,p.y+3,flip,k);g.restore();if(typeof fxDraw==='function')fxDraw(g,1/60)}
function drawLight(){
  if(!drawLight.c){drawLight.c=document.createElement('canvas');drawLight.c.width=VW/2;drawLight.c.height=VH/2}
  const c=drawLight.c,l=c.getContext('2d'),cam=S.cam,cy=S.camY,Z=SCN.Z,s=.5*Z,p=S.p,T=S.time,t=S.tik;
  let dk=SCN.dark||.6;if(S.sc==='izba')dk=S.iz.lamp?.5:.84;if(S.midnight&&S.sc==='izba')dk=.6;
  l.globalCompositeOperation='source-over';l.clearRect(0,0,c.width,c.height);l.fillStyle='rgba(5,3,12,'+dk+')';l.fillRect(0,0,c.width,c.height);
  l.globalCompositeOperation='destination-out';
  const hole=(x,y,r,a=1)=>{const X=(x-cam)*s,Y=(y-cy)*s,R=r*s;if(X<-R||X>c.width+R||Y<-R||Y>c.height+R)return;const gr=l.createRadialGradient(X,Y,0,X,Y,R);gr.addColorStop(0,'rgba(0,0,0,'+a+')');gr.addColorStop(1,'rgba(0,0,0,0)');l.fillStyle=gr;l.fillRect(X-R,Y-R,R*2,R*2)};
  const fl=1+.04*Math.sin(T*13)+.03*Math.sin(T*7.3);
  hole(p.x,p.y-70*SCN.kB/.62,(p.hide?110:180)*SCN.vs*fl,p.hide?.35:.5);
  if(S.sc==='H'){for(const [x,y,r] of LW)hole(x,y,r*fl,.8);for(const [x,y,r] of LC)hole(x,y,r,.7)}
  if(S.sc==='izba'){const a=S.iz;if(a.lamp)hole(862,380,520*fl,.95);hole(1215,250,280,.6);hole(110,370,120,.35);if(!a.ribbon)hole(990,418,70,.5);if(S.mirror)hole(MIRX,260,380,.95)}
  if(S.sc==='prac'){hole(820,370,260*fl,.75);hole(1080,480,320*fl,.9);hole(1230,250,220,.55);if(S.pr.book)hole(262,430,90,.5)}
  if(S.sc==='diel'){for(const x of [380,790,1100])hole(x,480,250*fl,.75);hole(60,470,200,.5);hole(970,560,110,.4)}
  if(S.sc==='veza'){hole(650,130,360,.75);for(const [x,y] of [[400,240],[960,620],[460,1100]])hole(x,y,200,.7);hole(640,1220,160,.45)}
  if(t.sc===S.sc){const y=tikY(t),ks=SCN.kT/.86,on=awake(t)&&t.state!=='wake'&&t.state!=='wind';const lx=t.x+t.face*44*ks,ly=y-110*ks;
    if(['sleep','stir','slump'].includes(t.state))hole(CHAIR,y-60*ks,90*ks,.3);
    else{hole(lx,ly,(on?260:90)*SCN.vs,on?.85:.3);if(on&&!t.climb)for(let i=1;i<=4;i++)hole(t.x+t.face*400*SCN.vs*i/4.6,y-80*ks,(70+i*20)*SCN.vs,.55)}}
  g.drawImage(c,0,0,VW,VH);
  g.save();g.globalCompositeOperation='lighter';g.scale(Z,Z);g.translate(-cam,-cy);
  if(S.sc==='H')for(const [x,y,r] of LC){const gr=g.createRadialGradient(x,y,4,x,y,r*1.3);gr.addColorStop(0,'rgba(120,150,255,.16)');gr.addColorStop(1,'rgba(120,150,255,0)');g.fillStyle=gr;g.fillRect(x-r*1.3,y-r*1.3,r*2.6,r*2.6)}
  if(S.sc==='H')for(const [x,y,r] of LW){const gr=g.createRadialGradient(x,y,2,x,y,r*.8);gr.addColorStop(0,'rgba(255,180,90,.10)');gr.addColorStop(1,'rgba(255,180,90,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}
  if(t.sc===S.sc&&awake(t)&&t.state!=='wake'&&t.state!=='wind'){const ks=SCN.kT/.86,x=t.x+t.face*44*ks,y=tikY(t)-110*ks,R=200*SCN.vs,gr=g.createRadialGradient(x,y,4,x,y,R);gr.addColorStop(0,'rgba(255,190,90,.22)');gr.addColorStop(1,'rgba(255,190,90,0)');g.fillStyle=gr;g.fillRect(x-R,y-R,R*2,R*2)}
  if(S.sc==='izba'&&S.mirror){const gr=g.createRadialGradient(MIRX,260,10,MIRX,260,300);gr.addColorStop(0,'rgba(150,190,255,.35)');gr.addColorStop(1,'rgba(150,190,255,0)');g.fillStyle=gr;g.fillRect(MIRX-300,0,600,600)}
  g.restore()}
function goalText(){const I=S.inv,P=S.placed;
  if(S.chase)return 'Uteč do detskej izby k zrkadlu!';if(S.midnight)return 'Polnoc…';
  if(!S.iz.ribbon)return S.sc==='izba'?'Rozhliadni sa po izbe':'Vojdi do detskej izby (↑ pri dverách)';
  if(S.iz.phase===2)return 'Schovaj sa! Zhasni lampu';
  if(P.kyv&&P.tkey&&P.w)return 'Nastav na otcových hodinách polnoc';
  if(!S.seen.clock&&!S.seen.clockSee)return 'Nájdi otcove hodiny (hala, prízemie)';
  const m=[];if(!P.kyv)m.push(I.kyv?'kyvadlo ✓':'kyvadlo');if(!P.tkey)m.push(I.tkey?'kľúč ✓':'Tikov kľúč');if(!P.w)m.push('závažie (veža)');return 'Hodinám chýba: '+m.join(' · ')}
function drawCaptions(){const L=S.caps;if(!L.length)return;g.font='600 25px "EB Garamond"';g.textAlign='center';
  const lines=L.map(c=>({who:c.who,text:c.text,a:Math.min(1,c.t*2)})),h=lines.length*34+20,y0=VH-h-10;
  const gr=g.createLinearGradient(0,y0-20,0,VH);gr.addColorStop(0,'rgba(5,3,12,0)');gr.addColorStop(.35,'rgba(5,3,12,.72)');gr.addColorStop(1,'rgba(5,3,12,.85)');g.fillStyle=gr;g.fillRect(0,y0-20,VW,VH-y0+20);
  const COL={Tor:'#ffe3a3',Tik:'#ff9a7a',Mesiac:'#bcd4ff'};
  lines.forEach((c,i)=>{const y=y0+30+i*34,nm=c.who+': ',w1=g.measureText(nm).width,w2=g.measureText(c.text).width,x=VW/2-(w1+w2)/2;g.globalAlpha=c.a;g.textAlign='left';
    g.fillStyle=COL[c.who]||'#fff';g.fillText(nm,x,y);g.fillStyle='#f4ead6';g.fillText(c.text,x+w1,y)});g.globalAlpha=1;g.textAlign='center'}
function drawHUD(){const p=S.p,Z=SCN.Z;
  if(p.hide||S.hb>.05){const a=(p.hide?.35:0)+S.hb*.35*(.6+.4*(S.hbP||0)),gr=g.createRadialGradient(VW/2,VH/2,VH*.3,VW/2,VH/2,VH*.85);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(20,0,6,'+Math.min(.85,a)+')');g.fillStyle=gr;g.fillRect(0,0,VW,VH)}
  g.font='600 21px "EB Garamond"';const gt=goalText(),gw=Math.max(300,g.measureText(gt).width+34);
  g.fillStyle='rgba(12,8,20,.6)';g.beginPath();g.roundRect(16,14,gw,48,16);g.fill();g.textAlign='left';g.fillStyle='#ffe3a3';g.fillText(gt,32,45);
  const inv=Object.keys(S.inv);if(inv.length){g.fillStyle='rgba(12,8,20,.6)';g.beginPath();g.roundRect(16,68,34+inv.length*52,52,16);g.fill();inv.forEach((id,i)=>drawItem(id,48+i*52,94,.9))}
  g.font='600 19px "EB Garamond"';g.textAlign='right';g.fillStyle='#e9dcc0';g.fillText('Dom 1 · '+roomName(),VW-22,36);g.font='600 16px "EB Garamond"';g.fillStyle='#a99bb8';g.fillText((muted?'zvuk vypnutý (M)':'M = zvuk')+' · Esc = mapa',VW-22,56);
  g.fillStyle='#bfe0ff';g.fillText('◆ '+(shGet()[1]||[]).length+'/3',VW-22,76);
  if(S.roomT>0&&S.sc!=='H'){g.globalAlpha=Math.min(1,S.roomT*1.5);g.font='700 30px "Cinzel Decorative",serif';g.textAlign='center';g.fillStyle='#f0e2bf';g.fillText(SCN.name,VW/2,118);g.globalAlpha=1}
  if(S.prompt){g.font='600 23px "EB Garamond"';const w=g.measureText(S.prompt).width+30,x=(p.x-S.cam)*Z,y=(p.y-S.camY)*Z+22;g.fillStyle='rgba(217,164,65,.92)';g.beginPath();g.roundRect(clamp(x-w/2,10,VW-w-10),Math.min(y,VH-150),w,34,17);g.fill();g.fillStyle='#1b1020';g.textAlign='center';g.fillText(S.prompt,clamp(x,w/2+10,VW-w/2-10),Math.min(y,VH-150)+24)}
  if(S.hint){g.font='600 21px "EB Garamond"';const w=g.measureText(S.hint).width+40;g.fillStyle='rgba(12,8,20,.78)';g.beginPath();g.roundRect(VW/2-w/2,72,w,40,18);g.fill();g.fillStyle='#ffe3a3';g.textAlign='center';g.fillText(S.hint,VW/2,99)}
  drawCaptions();
  if(S.caught){const k=S.caught.t,a=Math.min(1,k*1.6);g.fillStyle='rgba(70,0,12,'+(.55*a)+')';g.fillRect(0,0,VW,VH);if(k>.9){g.fillStyle='rgba(0,0,0,'+Math.min(1,(k-.9)*2)+')';g.fillRect(0,0,VW,VH)}}
  const f=Math.max(S.fade,S.trans?Math.min(1,S.trans.t/.3):0);if(f>0){g.fillStyle='rgba(0,0,0,'+Math.min(1,f)+')';g.fillRect(0,0,VW,VH)}}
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
  g.fillStyle='#07050c';g.fillRect(0,0,VW,VH);const sh=S.shake>0?(Math.random()-.5)*S.shake*18:0,Z=SCN.Z;
  g.save();g.translate(sh,sh*.5);g.scale(Z,Z);g.translate(-Math.round(S.cam*Z)/Z,-Math.round(S.camY*Z)/Z);drawBG();if(S.sc==='H')drawLadders();drawProps();drawTik();drawTor();g.restore();
  drawLight();
  const th=S.scene==='play'&&!S.cut&&!S.caught&&!S.trans&&S.p.mode!=='climb'&&!S.p.hide?nearThing():null;S.prompt=th?th.label:null;
  atmos(g,(S.p.x-S.cam)*Z,(S.p.y-70-S.camY)*Z,S.cam*Z,S.camY*Z,S.time,VW,VH);drawHUD();if(S.ui)drawUI();LUMI2MINI.draw(g)}
function fit(){const s=Math.min(innerWidth/VW,innerHeight/VH);cv.style.width=VW*s+'px';cv.style.height=VH*s+'px'}
addEventListener('resize',fit);fit();
let last=performance.now();
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;if(S.shake>0)S.shake-=dt;update(dt);render();requestAnimationFrame(loop)}
requestAnimationFrame(loop);
window.LUMI2={get S(){return S},mid:()=>startMidnight(),start:()=>{S.scene='play';startGame()},tp:(sc,f,x)=>{S.scene='play';enterScene(sc,f,x)},give:(...a)=>a.forEach(i=>S.inv[i]=1)};
}
