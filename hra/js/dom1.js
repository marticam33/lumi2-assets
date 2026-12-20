
{
const cv=document.getElementById('c'),g=cv.getContext('2d');
const VW=1280,VH=720,W=3000,WH=1230;
// úrovne: 0 pivnica, 1 prízemie, 2 poschodie, 3 povala, 4 veža
const FY=[1200,960,720,480,240];
const SHK='lumi2.shards',shGet=()=>{try{return JSON.parse(localStorage.getItem(SHK))||{}}catch(e){return{}}};
const SHARDS=[{f:0,x:1500},{f:3,x:200},{f:4,x:1600}];

const SLAB=24,K=0.56,Z=1.12;
const TAU=Math.PI*2,clamp=(v,a,b)=>v<a?a:v>b?b:v,rnd=(a,b)=>a+Math.random()*(b-a);
const img=s=>{const i=new Image();i.src=s;return i};
const LADI=img('img/prostredie/rebrik-drevo.webp');const TI=img('img/tor.webp'),PI_=img('img/props.webp');

// ================= zvuk =================
let AC=null,muted=!!LSET.mute;const BUF={};
const SFILES=['s-jump','s-land','s-step','s-place','s-crash','s-wrong','s-whistle','s-whine','s-caw','s-roll','s-rattleup','s-toy','rattle','bonk','lever','secret','memory','pick','shard','win','fail','cuckoo','gong','door','mirror'];
const MUS=new Audio('snd/hudba-dom1-pokoj.mp3?v=2012p');MUS.loop=true;MUS.volume=.3*LSET.mus;MUS.preload='auto';
// napínavá vrstva: prelína sa podľa nebezpečenstva (Tik, pasce, naháňačka)
const MUT=new Audio('snd/hudba-dom1-napatie.mp3?v=2012p');MUT.loop=true;MUT.volume=0;MUT.preload='auto';let TENS=0;
function musMix(dt){const p=S.p,t=S.tik;let want=0;
  if(S.chase)want=1;else if(S.scene==='play'){if(t&&t.f===p.f){const d=Math.abs(t.x-p.x);if(t.sus>.15)want=Math.max(want,.6+t.sus*.4);else if(d<700)want=Math.max(want,.45*(1-d/700)+.15)}
    for(const pd of PENDS)if(pd.f===p.f&&Math.abs(pd.x-p.x)<320)want=Math.max(want,.5);for(const q of GEARS)if(q.f===p.f&&Math.abs(q.x-p.x)<280)want=Math.max(want,.45)}
  TENS+=(want-TENS)*Math.min(1,dt*(want>TENS?1.6:.5));const base=.3*LSET.mus;MUS.volume=Math.max(0,base*(1-.8*TENS));MUT.volume=Math.max(0,Math.min(1,base*1.1*TENS));MUT.muted=muted}
function audioInit(){if(AC)return;try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return}
  for(const n of ['tick1','tick2','gear'])fetch('img/'+n+'.mp3').then(r=>r.arrayBuffer()).then(b=>AC.decodeAudioData(b)).then(d=>BUF[n]=d).catch(()=>{});
  for(const n of SFILES)fetch('snd/'+n+'.mp3').then(r=>r.arrayBuffer()).then(b=>AC.decodeAudioData(b)).then(d=>BUF[n]=d).catch(()=>{});
  MUS.muted=muted;MUS.play().catch(()=>{});MUT.muted=muted;MUT.currentTime=MUS.currentTime||0;MUT.play().catch(()=>{})}
function play(n,vol=1,rate=1){if(!AC||muted||!BUF[n])return;const s=AC.createBufferSource(),v=AC.createGain();s.buffer=BUF[n];s.playbackRate.value=rate;v.gain.value=vol*LSET.sfx;s.connect(v).connect(AC.destination);s.start()}
function tone(f,d,type='sine',vol=.15,slide=0,delay=0){if(!AC||muted)return;vol*=LSET.sfx;const t=AC.currentTime+delay,o=AC.createOscillator(),v=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,f+slide),t+d);v.gain.setValueAtTime(vol,t);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v).connect(AC.destination);o.start(t);o.stop(t+d+.02)}
function noise(d,vol=.2,f=2000,delay=0){if(!AC||muted)return;vol*=LSET.sfx;const t=AC.currentTime+delay,n=AC.sampleRate*d|0,b=AC.createBuffer(1,n,AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n)**2;const s=AC.createBufferSource(),fl=AC.createBiquadFilter(),v=AC.createGain();s.buffer=b;fl.type='bandpass';fl.frequency.value=f;fl.Q.value=3;v.gain.value=vol;s.connect(fl).connect(v).connect(AC.destination);s.start(t)}
const sfx={
  rattle(){for(let i=0;i<9;i++)noise(.05,.25,rnd(1500,3800),i*rnd(.03,.06))},
  rattleUp(){for(let i=0;i<7;i++)noise(.04,.22,1800+i*280,i*.05)},
  bone(){[660,880,1320].forEach((f,i)=>tone(f,.25,'triangle',.12,0,i*.08));noise(.05,.2,3000)},
  toy(){[523,659,784,1046,1318].forEach((f,i)=>tone(f,.3,'triangle',.1,0,i*.07))},
  pick(){tone(520,.12,'triangle',.12);tone(780,.16,'triangle',.1,0,.08)},
  place(){tone(330,.2,'triangle',.14);noise(.08,.2,1200);tone(660,.3,'sine',.1,0,.1)},
  jump(){tone(300,.18,'triangle',.1,240)},land(){noise(.06,.18,900)},step(){noise(.03,.05,2500)},
  clank(){tone(140,.08,'square',.05,-40)},alarm(){tone(520,.12,'square',.08);tone(700,.18,'square',.08,0,.12)},
  hit(){noise(.3,.3,700);tone(220,.4,'sawtooth',.08,-150)},
  trip(){noise(.4,.35,500);[400,300,200,120].forEach((f,i)=>tone(f,.12,'square',.07,0,i*.09))},
  wind(){for(let i=0;i<10;i++)tone(900+i*40,.04,'square',.03,0,i*.09)},
  lever(){tone(180,.15,'square',.08,-60);noise(.2,.2,600,.05)},
  secret(){noise(.5,.2,300);[392,494,587,784].forEach((f,i)=>tone(f,.4,'sine',.08,0,.2+i*.1))},
  crash(){noise(.6,.45,300);tone(90,.6,'sawtooth',.12,-50)},
  kuku(){tone(784,.18,'sine',.14);tone(622,.28,'sine',.14,0,.22)},
  wrong(){tone(300,.25,'square',.06,-120)},
  bong(i){tone(196,1.6,'sine',.16,0,i*.55);tone(392,1.2,'sine',.06,0,i*.55)},
  memory(){[262,330,392,523].forEach((f,i)=>tone(f,2.4,'sine',.07,0,i*.25))}
};

{const SMAP={jump:['s-jump',.5],land:['s-land',.55],step:['s-step',.32,0],place:['s-place',.55],crash:['s-crash',.6],wrong:['s-wrong',.5],whistle:['s-whistle',.5],whine:['s-whine',.5],caw:['s-caw',.45],roll:['s-roll',.45],rattleUp:['s-rattleup',.5],toy:['s-toy',.5],rattle:['rattle',.45],hit:['bonk',.6],lever:['lever',.45],secret:['secret',.4],memory:['memory',.6],pick:['pick',.45],kuku:['cuckoo',.5]};
  for(const [k,[n,v,r]] of Object.entries(SMAP)){const syn=sfx[k];if(syn)sfx[k]=(...a)=>{if(BUF[n])play(n,v,r===0?.9+Math.random()*.2:(r||1));else syn(...a)}}}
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
function ptr(e){ // ťuknutie na ciferník nastaví ručičku
  if(!S||!S.ui||S.ui.type!=='dial')return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*VW,y=(e.clientY-r.top)/r.height*VH;
  const dx=x-VW/2,dy=y-330;if(Math.hypot(dx,dy)<240){let h=Math.round(Math.atan2(dx,-dy)/TAU*12);if(h<=0)h+=12;S.ui.hour=h;tone(900,.04,'square',.04)}
  else if(y>560)pressed.D=true;}

// ================= mapa domu =================
// úseky podlahy na každej úrovni (kade sa dá chodiť)
const SEGS=[[[300,2700]],[[70,2930]],[[70,2930]],[[70,320],[370,2930]],[[1270,1730]]];
const ROOMS=[[0,300,2700,'Pivnica'],[1,70,1000,'Otcova dielňa'],[1,1000,2050,'Hala s hodinami'],[1,2050,2930,'Kuchyňa'],
  [2,70,1000,'Otcova pracovňa'],[2,1000,2450,'Chodba s hodinami'],[2,2450,2930,'Izba Tora a Ely'],[3,70,330,'Tajná komôrka'],[3,370,2930,'Povala'],[4,1270,1730,'Hodinová veža']];
const LADDERS=[{x:260,from:1,to:2},{x:2740,from:1,to:2},{x:900,from:2,to:3},{x:2200,from:2,to:3},{x:1330,from:3,to:4},{x:2480,from:0,to:1}];
// tajné prechody: ↓ na jednom konci ťa prenesie na druhý
const PASS=[{id:'clock',a:{f:1,x:1600},b:{f:0,x:1560},la:'↓ dvierka v skrini hodín',lb:'↓ tajné dvierka hore',lock:true},
  {id:'book',a:{f:2,x:560},b:{f:3,x:270},la:'↓ potiahnuť červenú knihu',lb:'↓ späť za knižnicu'},
  {id:'chim',a:{f:1,x:2250},b:{f:3,x:2420},la:'↓ vliezť do komína',lb:'↓ zliezť komínom'},
  {id:'paint',a:{f:2,x:1950},b:{f:4,x:1700},la:'↓ odklopiť obraz',lb:'↓ tunel späť dolu'}];
const HIDES=[{f:2,x:300,k:'stôl',l:'↓ vliezť pod stôl'},{f:2,x:780,k:'záves',l:'↓ schovať sa za záves'},{f:2,x:1250,k:'skriňa',l:'↓ schovať sa do skrine'},{f:2,x:1600,k:'záves',l:'↓ schovať sa za záves'},{f:2,x:2050,k:'hodiny',l:'↓ vliezť do skrinky hodín'},{f:1,x:820,k:'stôl',l:'↓ vliezť pod stôl'}];
const SHADOWS=[{f:2,a:1880,b:1990},{f:2,a:1090,b:1160}];   // tmavé kúty: kto sa plazí, toho nevidno
const CONE=330;
const HATCH=1500;                       // šachta: veža → povala → poschodie → otcove hodiny
const CLOCK={x:1500,f:1};
const KUKU={x:2720,f:1}, BENCH={x:520,f:1}, PHOTO={x:180,f:3}, LEVER={x:1760,f:2}, CLEVER={x:1760,f:0}, MIRROR={x:2870,f:2};
const PENDS=[{x:1660,ph:0,f:3},{x:1820,ph:Math.PI,f:3}];
const GEARS=[{f:3,x:1960,ph:0},{f:3,x:2090,ph:1.3},{f:0,x:1050,ph:.6},{f:0,x:1180,ph:1.9}];
const TOYS0=[{f:3,x:110,k:'teddy',n:'medvedík'},{f:0,x:390,k:'ball',n:'loptička'},{f:4,x:1610,k:'blocks',n:'kocky'}];
const CLOCKS=[[300,1],[800,1],[1250,1],[1750,1],[2600,1],[1150,2],[1450,2],[1650,2],[2300,2],[1300,3],[2600,3]];
const WINDOWS=[[650,1],[2450,1],[300,2],[1250,2],[2650,2],[1180,3],[2600,3],[1500,4],[600,0],[2200,0]];
const PROPS_AT=[['crates-clock-parts',220,1,1.25],['p-gear-crate',820,1,1.2],['p-grandfather-case',1180,1,1.1],['p-grandfather-case',1840,1,1.1],
  ['desk-study',300,2,1.3],['wardrobe-family',1250,2,1.35],['p-grandfather-case',2050,2,1.15],['nclock',2380,2,1.4],['toy-rocking-horse',2600,2,1.25],
  ['trunk-attic',700,3,1.3],['crates-clock-parts',1700,3,1.2],['p-gear-crate',2750,3,1.2],['trunk-attic',2620,0,1.2],['crates-clock-parts',1400,0,1.2],['p-gear-crate',2050,0,1.2]];
const NAMES={kluc:'kľúčik',kyv:'kyvadlo',tkey:'kľúč na naťahovanie',rukov:'rukoväť páky'};

// ================= stav =================
let S;
function newState(){
  S={scene:'title',t:0,time:0,cam:2780-VW/Z/2,camY:FY[2]-VH/Z*.74,
    form:'boy',cut:0,bones:0,fly:[],toys:TOYS0.map(t=>({...t,on:true})),got:0,shards:SHARDS.map((s,i)=>({...s,y:FY[s.f]-150,i,on:!(shGet()[1]||[]).includes(i)})),
    p:{x:2780,y:FY[2],f:2,vx:0,vy:0,face:'L',mode:'stand',mt:0,anim:0,turn:null,air:false,lad:null,pile:0,cool:0,bits:null,inv:0,carry:null},
    cp:{f:2,x:2780},
    tik:{x:1300,f:2,face:1,state:'walk',st:0,spring:9,ph:0,key:0,hasKey:true,hasBone:false,lo:1090,hi:2370,sus:0,cy:0},
    items:[{id:'rukov',x:650,f:0}],
    placed:{kyv:false,tkey:false,w:false},
    kukuDone:false,drawer:false,handle:false,hatch:false,open:{},midnight:false,bow:true,chase:false,mirror:0,
    photoH:2+Math.floor(Math.random()*9),
    weight:{x:1400,f:4,y:FY[4],fall:false},
    hand:{h:7},bubble:null,hint:null,hintT:0,seen:{},mem:0,falls:0,ui:null,tikMsg:null,kukuPop:0,room:'',roomT:0,trail:null};
}
newState();
function say(text,dur=3.2){S.bubble={text,t:dur}}
function tikSay(text,dur=2.4){S.tikMsg={text,t:dur}}
function hint(id,text,dur=7){if(S.seen[id]||S.cut)return;S.seen[id]=1;S.hint=text;S.hintT=dur}
// mesačné úlomky (spoločné úložisko s ostatnými domami)
function shardTake(sh){sh.on=false;const all=shGet(),a=all[1]||[];if(!a.includes(sh.i))a.push(sh.i);all[1]=a;try{localStorage.setItem(SHK,JSON.stringify(all))}catch(e){}
  const k=S.shards.filter(s=>!s.on).length;if(BUF.shard)play('shard',.45);else sfx.toy();say(k===3?'Všetky tri mesačné úlomky z tohto domu!':'Mesačný úlomok! ('+k+'/3)',2.6)}
function drawShard(x,y,t){g.save();g.translate(x,y+Math.sin(t*2+x)*4);g.rotate(Math.sin(t*1.3+x)*.2);g.shadowColor='#bfe0ff';g.shadowBlur=24;
  const gr=g.createLinearGradient(0,-22,0,22);gr.addColorStop(0,'#ffffff');gr.addColorStop(1,'#9cc4ff');g.fillStyle=gr;
  g.beginPath();g.moveTo(0,-24);g.lineTo(12,-4);g.lineTo(7,20);g.lineTo(-8,16);g.lineTo(-12,-6);g.closePath();g.fill();
  g.shadowBlur=0;g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.moveTo(-2,-18);g.lineTo(4,-4);g.lineTo(-4,8);g.closePath();g.fill();g.restore()}
function segOf(f,x){const ss=SEGS[f];let best=ss[0],bd=1e9;for(const s of ss){const d=x<s[0]?s[0]-x:x>s[1]?x-s[1]:0;if(d<bd){bd=d;best=s}}return best}
const roomAt=(f,x)=>ROOMS.find(r=>r[0]===f&&x>=r[1]&&x<r[2]);

// ================= rozpad =================
function makeBits(){const fr=TOR[(S.bow?'b':'n')+':turn-1'],bits=[];for(let r=0;r<6;r++)for(let c=0;c<3;c++)bits.push({c,r,d:rnd(0,.18),dx:rnd(-60,60),dy:rnd(4,26),rot:rnd(-3.5,3.5)});return {fr,bits}}
function drawPile(p){const fr=TOR[(S.bow?'b':'n')+':pile'],k=1.05;g.drawImage(TI,fr[0],fr[1],fr[2],fr[3],p.x-fr[2]*k/2,p.y-fr[3]*k+6,fr[2]*k,fr[3]*k)}
function drawBits(p,t){const {fr,bits}=p.bits,sw=fr[2]/3,sh=fr[3]/6,pa=clamp((t-.72)/.28,0,1);
  if(pa<1){g.save();g.globalAlpha*=1-pa;for(const b of bits){const ti=clamp((t-b.d)/.82,0,1),x0=p.x+(b.c-1)*sw*K,y0=p.y-fr[3]*K+(b.r+.5)*sh*K,x1=p.x+b.dx,y1=p.y-b.dy;
    const x=x0+(x1-x0)*(1-(1-ti)**2),y=y0+(y1-y0)*ti*ti,bo=ti>.85?-Math.sin((ti-.85)/.15*Math.PI)*10:0;
    g.save();g.translate(x,y+bo);g.rotate(b.rot*ti);g.drawImage(TI,fr[0]+b.c*sw,fr[1]+b.r*sh,sw,sh,-sw*K/2,-sh*K/2,sw*K,sh*K);g.restore()}g.restore()}
  if(pa>0){g.save();g.globalAlpha*=pa;drawPile(p);g.restore()}}
const hidden=()=>{const p=S.p;return p.mode==='pile'||(p.mode==='collapse'&&p.mt>.3)||(p.mode==='assemble'&&p.mt<.45)};
function dropCarry(){const p=S.p;if(!p.carry)return;S.items.push({id:p.carry,x:p.x+(p.face==='R'?-30:30),f:p.f});p.carry=null}
function collapse(){const p=S.p;dropCarry();p.mode='collapse';p.mt=0;p.vx=0;p.bits=makeBits();p.pile=0;sfx.rattle()}
function assemble(){const p=S.p;p.mode='assemble';p.mt=0;if(!p.bits)p.bits=makeBits();sfx.rattleUp()}

// zásah: kosť odletí, alebo (bez kostí) rozpad a návrat
function hurt(why,from){const p=S.p;if(p.inv>0||S.cut||['collapse','dead','pile','assemble'].includes(p.mode)||S.scene!=='play')return;
  sfx.hit();S.falls++;const dir=from!=null?Math.sign(p.x-from)||1:(p.face==='R'?-1:1);
  if(S.form==='boy'){p.inv=1.3;p.vy=-300;p.air=true;p.knock=dir*300;say(why,2);return}
  if(S.bones>0){S.bones--;S.fly.push({x:p.x,y:p.y-70,f:p.f,vx:dir*rnd(220,300),vy:-480,t:0});p.inv=1.6;p.vy=-260;p.air=true;p.knock=dir*260;say(why+' Moja kosť! Chyť ju!',2.4)}
  else{p.mode='dead';p.mt=0;p.bits=makeBits();sfx.rattle();say(why,2)}}
function warp(f,x){const p=S.p;p.f=f;p.x=x;p.y=FY[f];p.air=false;p.vy=0;p.lad=null;p.mode='stand';S.camY=clamp(p.y-VH/Z*.74,0,WH-VH/Z);S.cam=clamp(p.x-VW/Z/2,0,W-VW/Z)}
function respawn(){const p=S.p;warp(S.cp.f,S.cp.x);p.face='R';p.inv=1.2;p.bits=makeBits();assemble();
  const t=S.tik;if(S.chase){t.f=p.f;t.x=p.x-450;t.state='chase2';t.st=0;S.trail=null}}
function leaveFloor(fromF,fromX,toF,toX){if(S.chase&&S.tik.f===fromF)S.trail={f:fromF,x:fromX,tf:toF,tx:toX}}

// ================= interakcie (↓) =================
function nearThing(){
  const p=S.p,c=p.carry,n=(o,r=60)=>o.f===p.f&&Math.abs(p.x-o.x)<r,t=S.tik;
  if(n(CLOCK,55)){
    if(c==='kyv'||c==='tkey')return{label:'↓ vložiť '+NAMES[c],act:()=>{S.placed[c]=true;p.carry=null;sfx.place();say(c==='kyv'?'Kyvadlo sedí ako uliate.':'Kľúč pasuje!',2.4);checkAll()}};
    if(S.placed.kyv&&S.placed.tkey&&S.placed.w&&!S.midnight)return{label:'↓ nastaviť polnoc',act:()=>openDial('clock')};
    if(!S.midnight)return{label:'↓ pozrieť hodiny',act:()=>{const m=[];if(!S.placed.kyv)m.push('kyvadlo');if(!S.placed.tkey)m.push('kľúč na naťahovanie');if(!S.placed.w)m.push('závažie');say('Otcove hodiny stoja. Chýba im: '+m.join(', ')+'.',3.6)}}}
  for(const ps of PASS){for(const side of ['a','b']){const e=ps[side],o=ps[side==='a'?'b':'a'];if(!n(e,30))continue;
    if(ps.lock){if(side==='a')return{label:'↓ skriňa hodín',act:()=>say('Skriňa hodín má na boku dvierka, ale sú zaseknuté. Asi sa otvárajú zospodu.',3.4)};continue}
    return{label:ps[side==='a'?'la':'lb'],act:()=>{if(c==='w')return;leaveFloor(p.f,p.x,o.f,o.x);const first=!S.open[ps.id];S.open[ps.id]=1;sfx.secret();S.fade=.5;setTimeout(()=>{warp(o.f,o.x);if(first)secretSay(ps.id)},180)}}}}
  if(n(CLEVER,50)&&PASS[0].lock)return{label:'↓ potiahnuť páčku',act:()=>{PASS[0].lock=false;sfx.lever();sfx.secret();say('Niečo nado mnou cvaklo. Tajné dvierka vedú rovno k otcovým hodinám!',3.4)}};
  if(n(KUKU,60)&&!S.kukuDone)return{label:'↓ nastaviť kukučku',act:()=>openDial('kuku')};
  if(n(BENCH,70)){if(c==='kluc')return{label:'↓ odomknúť zásuvku',act:()=>{p.carry='kyv';S.drawer=true;sfx.place();say('Zásuvka cvakla… a vnútri je kyvadlo!',2.8)}};
    if(!S.drawer)return{label:'↓ zásuvka',act:()=>say('Zásuvka je zamknutá. Chcelo by to malý kľúčik.',2.8)}}
  if(n(PHOTO,60))return{label:'↓ pozrieť fotku',act:()=>{S.ui={type:'photo'};sfx.pick()}};
  if(n(LEVER,50)){if(!S.handle){if(c==='rukov')return{label:'↓ nasadiť rukoväť',act:()=>{S.handle=true;p.carry=null;sfx.place();say('Rukoväť sedí. Teraz sa dá páka potiahnuť!',2.6)}};
      return{label:'↓ páka',act:()=>say('Páke chýba rukoväť. Videl som ju niekde dole v pivnici…',3)}}
    return{label:S.hatch?'↓ zatvoriť dvierka':'↓ potiahnuť páku',act:()=>{S.hatch=!S.hatch;sfx.lever();if(S.hatch)say('Hore to cvaklo. Padacie dvierka až do veže sú otvorené!',3)}}}
  if(n(MIRROR,80)&&!S.midnight)return{label:'↓ zrkadlo',act:()=>say('Ela! Si tam? Zrkadlo je studené a tmavé… Otvorí sa až o polnoci.',3.2)};
  if(S.form==='boy'&&t.hasKey&&t.f===p.f&&Math.abs(p.x-t.x)<70&&(t.state==='stop'||(['walk','slow','wind'].includes(t.state)&&Math.sign(p.x-t.x)!==t.face)))
    return{label:'↓ vytiahnuť kľúč',act:()=>{dropCarry();t.hasKey=false;p.carry='tkey';p.pull=.9;sfx.pick();sfx.wind();tikSay(t.state==='stop'?'…tik…?':'Hej! Kto mi to štrngá na chrbte?!',2.4);if(t.state!=='stop'){t.state='huh';t.st=0}say('Mám Tikov kľúč! Rýchlo s ním k otcovým hodinám.',3)}};
  if(S.form==='boy'){const hd=HIDES.find(h=>n(h,48));if(hd&&!p.carry)return{label:hd.l,act:()=>{p.hide=hd;p.x=hd.x;p.hv=0;p.sneak=false;sfx.place();if(!S.seen.hide1){S.seen.hide1=1;say('Pst… Tu ma nenájde. (šípka = vyliezť)',2.4)}}}}
  const it=S.items.find(i=>n(i,36));
  if(it&&c)return{label:'↓ vymeniť za '+NAMES[it.id],act:()=>{const old=c;p.carry=it.id;it.id=old;sfx.pick()}};
  return null;
}
function secretSay(id){say({book:'Tajná komôrka za knižnicou! Otec tu schovával svoje veci.',chim:'Fuj, sadze! Ale som na povale.',paint:'Tunel za obrazom vedie rovno do veže!',clock:'Tajná cesta!'}[id],3)}
function checkAll(){if(S.placed.kyv&&S.placed.tkey&&S.placed.w)setTimeout(()=>{say('Všetko je na mieste! Teraz nastaviť polnoc.',3);hint('mid','Postav sa k hodinám a stlač ↓ – nastav ručičku na 12.',8)},2600)}
function openDial(kind){S.ui={type:'dial',kind,hour:kind==='kuku'?(S.hand.h||7):(S.p.lastH||6)};sfx.pick()}
function dialOK(){const u=S.ui,p=S.p;
  if(u.kind==='kuku'){S.hand.h=u.hour;S.kukuPop=1.4;sfx.kuku();S.ui=null;
    if(u.hour===S.photoH){S.kukuDone=true;S.items.push({id:'kluc',x:KUKU.x-70,f:1});setTimeout(()=>say('Kuku! Kukučka vyhodila malý kľúčik!',3),500)}
    else{setTimeout(sfx.wrong,500);setTimeout(()=>say(u.hour+' hodín? Kukučka sa mi len vysmiala. Kedy to len bolo…',3.2),500);
      if(!S.seen.photoHint){S.seen.photoHint=1;setTimeout(()=>say('Otec mal fotku, keď hodiny prvýkrát odbili. Kde len ju schoval? Vždy schovával veci za knižnicou…',4.4),4200)}}}
  else{p.lastH=u.hour;if(u.hour===12){S.ui=null;LUMI2MINI.house(1,startMidnight,{play:(n,v,r)=>play(n,v||.5,r||1),tone})}else{sfx.wrong();S.ui=null;say('Nie, otcove hodiny sa majú prebudiť o polnoci.',2.6)}}}
function startMidnight(){S.midnight=true;S.cut=1;for(let i=0;i<12;i++)sfx.bong(i);say('Bim… bam… Hodiny idú! Dvanásť úderov…',3);S.hint=null;
  const T=(ms,f)=>setTimeout(f,ms);
  T(3600,()=>{S.mirror=1;sfx.memory();say('Hore v izbe sa niečo rozsvietilo! Zrkadlo!',2.8)});
  T(6200,()=>{S.beam=1;S.moon={text:'Ktože to chce za sestrou? Choď teda, ak sa odvážiš… Za zrkadlom je zima.',t:3.6};noise(1.2,.3,400)});
  T(9200,()=>{S.flash=.6;sfx.memory()});
  T(10200,()=>{S.beam=0});
  T(11400,()=>{say('Zrkadlo sa otvorilo! Ela, idem po teba!',3)});
  T(13800,()=>{const t=S.tik;S.cut=0;S.chase=true;t.f=S.p.f;t.x=S.p.x-560;t.state='chase2';t.st=0;t.hasKey=true;tikSay('POLNOC! Stáť, chlapče!',2.6);sfx.alarm();
    S.hint='Utekaj hore do izby k zrkadlu! Skáč a šplhaj – Tik ťa nesmie chytiť.';S.hintT=8;S.cp={f:S.p.f,x:S.p.x}})}

// ================= update =================
function update(dt){
  S.time+=dt;S.t+=dt;musMix(dt);if(tap('M')){muted=!muted;LSET.mute=muted;try{localStorage.setItem('lumi2.set',JSON.stringify(LSET))}catch(e){}MUS.muted=muted}
  S.tick=(S.tick||0)+dt;if(S.tick>=1){S.tick-=1;S.tock=!S.tock;play(S.tock?'tick1':'tick2',S.scene==='title'?.15:.2)}
  if(S.bubble&&(S.bubble.t-=dt)<=0)S.bubble=null;if(S.hintT>0&&(S.hintT-=dt)<=0)S.hint=null;if(S.tikMsg&&(S.tikMsg.t-=dt)<=0)S.tikMsg=null;
  if(S.kukuPop>0)S.kukuPop-=dt;if(S.fade>0)S.fade-=dt;if(S.roomT>0)S.roomT-=dt;
  if(S.scene==='title'){if(tap('X')){LUMI2HUB.go(0);return}if(anyTap()){S.scene='wake';S.t=0}return}
  if(S.scene==='wake'){if(!S.seen.w){S.seen.w=1;S.intro=0}S.intro+=dt;
    if(S.intro>5.6&&anyTap()){S.scene='play';S.hint=null;
      setTimeout(()=>say('Ela?! ELA! Zrkadlo ju vtiahlo dnu…',3),400);
      setTimeout(()=>{if(S.midnight)return;say('Otec vravel, že jeho veľké hodiny dole v hale otvárajú cestu o polnoci. Ale stoja!',4);hint('goal','Rozbehni otcove hodiny! Chýba kyvadlo, kľúč na naťahovanie a závažie.',8)},3800);
      setTimeout(()=>hint('ctrl','← → chôdza · medzerník skok · ↑ ↓ rebrík · ↓ pri veciach = použiť',8),12800)}return}
  if(S.scene==='memory'){S.mem+=dt;if(S.mem>7&&!S.saved){S.saved=1;LUMI2HUB.done(1)}if(S.mem>7&&(tap('R')||tap('E')||tap('J'))){LUMI2HUB.go(2)}if(S.mem>7&&tap('X')){LUMI2HUB.go(0)}return}
  if(LUMI2MINI.active()){LUMI2MINI.update(dt,{keys,tap});return}
  if(S.ui){updUI();return}
  const p=S.p;
  if(S.flash>0)S.flash-=dt*.8;if(S.trans)S.trans.t+=dt;if(S.moon&&(S.moon.t-=dt)<=0)S.moon=null;
  if(S.cut){for(const k in pressed)pressed[k]=false;p.mt+=dt;p.anim+=dt;if(p.mode==='assemble'&&p.mt>=.7){p.mode='stand';p.mt=0}if(!['assemble','pile'].includes(p.mode))p.mode='stand';
    if(p.air){p.vy+=1700*dt;p.y+=p.vy*dt;if(p.y>=FY[p.f]){p.y=FY[p.f];p.air=false}}updTik(dt);cams(dt);return}
  p.mt+=dt;p.anim+=dt;if(p.cool>0)p.cool-=dt;if(p.inv>0)p.inv-=dt;if(p.pull>0)p.pull-=dt;
  if(p.mode==='collapse'){if(p.mt>=.7){p.mode='pile';p.mt=0}}
  else if(p.mode==='dead'){if(p.mt>1.5&&!p.rs){p.rs=1;setTimeout(()=>{respawn();p.rs=0},300)}}
  else if(p.mode==='pile'){p.pile+=dt;if((p.mt>.5&&(tap('D')||tap('U')||tap('J')||keys.L||keys.R))||p.pile>6)assemble()}
  else if(p.mode==='assemble'){if(p.mt>=.7){p.mode='stand';p.mt=0;p.cool=.3}}
  else if(p.mode==='climb'){const L=p.lad;let dy=keys.U?-1:keys.D?1:0;p.y+=dy*170*dt;p.anim+=dy?dt:0;
    if(p.y<=FY[L.to]){p.y=FY[L.to];p.f=L.to;p.mode='stand';p.lad=null;p.lockU=true;pressed.U=false;S.cp={f:p.f,x:p.x};leaveFloor(L.from,L.x,L.to,L.x);arrive()}
    else if(p.y>=FY[L.from]){p.y=FY[L.from];p.f=L.from;p.mode='stand';p.lad=null;pressed.D=false;p.cool=.3;S.cp={f:p.f,x:p.x};leaveFloor(L.to,L.x,L.from,L.x);arrive()}}
  else move(dt);
  // lietajúce kosti
  for(const b of S.fly){b.t+=dt;if(!b.land){b.vy+=1500*dt;const sg=segOf(b.f,b.x);b.x=clamp(b.x+b.vx*dt,sg[0],sg[1]);b.y+=b.vy*dt;
      if(S.hatch&&Math.abs(b.x-HATCH)<30&&b.f>1&&b.y>=FY[b.f]-4)b.f--;
      if(b.y>=FY[b.f]-22){b.y=FY[b.f]-22;if(Math.abs(b.vy)>200){b.vy*=-.4;b.vx*=.6}else b.land=true}}
    if(b.t>.45&&b.f===p.f&&Math.abs(p.x-b.x)<40&&Math.abs(p.y-60-b.y)<90&&canTouch()){b.gone=true;S.bones++;sfx.bone();if(!S.seen.fly1){S.seen.fly1=1;say('Mám ťa! Kosti treba držať pokope.',2.4)}}}
  S.fly=S.fly.filter(b=>!b.gone);
  // Eline hračky (tajné bonusy)
  for(const sh of S.shards)if(sh.on&&sh.f===p.f&&Math.abs(p.x-sh.x)<42&&Math.abs(p.y-62-sh.y)<64&&canTouch())shardTake(sh);
  for(const t of S.toys)if(t.on&&t.f===p.f&&Math.abs(p.x-t.x)<36&&canTouch()){t.on=false;S.got++;sfx.toy();say('Elin '+t.n+'! Schovám ho pre ňu. ('+S.got+'/3)',3)}
  // veci na zemi
  if(!p.carry&&canTouch())for(const it of S.items)if(it.f===p.f&&Math.abs(p.x-it.x)<34){p.carry=it.id;it.gone=true;sfx.pick();
    const msg={tkey:'Tikov kľúč! Rýchlo s ním k otcovým hodinám.',kluc:'Malý kľúčik… od nejakej zásuvky?',rukov:'Rukoväť od páky! Páka je hore na chodbe.'}[it.id];
    if(msg&&!S.seen['it'+it.id]){S.seen['it'+it.id]=1;say(msg,3)}break}
  S.items=S.items.filter(i=>!i.gone);
  // skok do zrkadla
  if(S.chase&&p.f===MIRROR.f&&p.x>MIRROR.x-60&&canTouch()){S.chase=false;S.scene='memory';S.mem=0;sfx.memory()}
  // miestnosti a nápovedy
  const rm=roomAt(p.f,p.x);if(rm&&rm[3]!==S.room){S.room=rm[3];S.roomT=2.2}
  if(p.f===2&&p.mode!=='climb'&&p.x<2450)hint('tik','Strážnik Tik svieti lampášom – do svetla nevchádzaj! ↓ = plaziť sa, pri skrini, závese či stole ↓ = skryť sa. Zozadu mu ↓ vytiahni kľúč.',10);
  if(p.f===0)hint('cellar','Pivnica. Tma, pavučiny… a niečo sa tu leskne.',6);
  if(p.f===4)hint('tower','Hodinová veža! Závažie sa dá tlačiť k padacím dvierkam.',7);
  if(p.f===1&&p.x>2550&&!S.kukuDone)hint('kuku','Kukučkové hodiny! Pri nich stlač ↓ a nastav ručičku.',7);
  if(p.f===2&&p.x<900)hint('book','Knižnica… jedna červená kniha trčí von.',6);
  if(p.f===1&&Math.abs(p.x-2250)<120)hint('chim','Veľký krb. Komínom by sa dalo vyliezť hore…',6);
  updWeight(dt);updTik(dt);updTraps();cams(dt);
}
function cams(dt){const p=S.p,tx=clamp(p.x-VW/Z/2,0,W-VW/Z);S.cam+=(tx-S.cam)*Math.min(1,dt*5);const ty=clamp(p.y-VH/Z*.74,0,WH-VH/Z);S.camY+=(ty-S.camY)*Math.min(1,dt*4)}
const canTouch=()=>!['pile','dead','collapse'].includes(S.p.mode);
function arrive(){const p=S.p;if(p.f===2&&!S.seen.tikSay&&p.x<2450){S.seen.tikSay=1;setTimeout(()=>say('Čo to tam tak cvaká?',2.4),300)}}
function move(dt){
  const p=S.p;if(p.hide){p.hv=0;p.mode='stand';if(tap('D')||tap('J')||tap('U')||keys.L||keys.R){p.hide=null;sfx.place()}pressed.L=pressed.R=false;return}
  if(p.sneak&&(p.carry&&0||S.form!=='boy'||S.chase))p.sneak=false;
  pressed.L=pressed.R=false;let dir=(keys.R?1:0)-(keys.L?1:0);if(p.lockU&&!keys.U)p.lockU=false;if(p.lockU)pressed.U=false;
  const lad=LADDERS.find(l=>Math.abs(p.x-l.x)<34&&((l.from===p.f&&keys.U)||(l.to===p.f&&keys.D)));
  if(lad&&!p.air){p.mode='climb';p.lad=lad;p.x=lad.x;if(lad.to===p.f)p.y=FY[p.f]+4;p.vx=0;p.hv=0;p.anim=0;pressed.D=false;return}
  if(tap('D')&&!p.air&&p.cool<=0){const th=nearThing();if(th){th.act();return}if(S.form==='boy'){p.sneak=!p.sneak;if(p.sneak){sfx.step();if(!S.seen.sneak){S.seen.sneak=1;say('Potichu… po špičkách. (↓ znova = vstať)',2.2)}}return}collapse();hint('pile1','Kôpka vydrží iba chvíľu. Šípkou sa poskladáš skôr.');return}
  const nearLad=LADDERS.some(l=>Math.abs(p.x-l.x)<50&&l.from===p.f);
  if(tap('J')||(tap('U')&&!nearLad)){p.jb=.12;p.sneak=false}else if(p.jb>0)p.jb-=dt;
  if(p.jb>0&&!p.air){p.jb=0;p.vy=-640;p.air=true;sfx.jump();dust(p.x,FY[p.f],4)}
  if(dir){const f=dir>0?'R':'L';if(f!==p.face){p.turn={from:p.face,t:0};p.face=f}}
  const spd=S.form==='skel'?215:p.sneak?88:200;
  if(p.knock){p.x+=p.knock*dt;p.knock*=.9;if(Math.abs(p.knock)<20)p.knock=0}
  const hv0=p.hv||0;if(dir&&Math.sign(dir)!==Math.sign(hv0)&&Math.abs(hv0)>120&&!p.air)dust(p.x,FY[p.f],2);else if(dir&&Math.abs(hv0)<25&&!p.air&&!p.sneak)dust(p.x-dir*12,FY[p.f],3);p.hv=hv0+clamp(dir*spd-hv0,-(dir?1500:1900)*dt,(dir?1500:1900)*dt);if(!dir&&Math.abs(p.hv)<8)p.hv=0;
  const sg=segOf(p.f,p.x);let nx=clamp(p.x+p.hv*dt,sg[0],sg[1]);if(!dir&&(nx===sg[0]||nx===sg[1]))p.hv=0;
  const w=S.weight;if(!w.fall&&!S.placed.w&&w.f===p.f&&dir&&p.y>FY[p.f]-60){const dx=w.x-nx;if(Math.sign(dx)===dir&&Math.abs(dx)<46){p.push=S.time;const ws=segOf(w.f,w.x);w.x=clamp(w.x+dir*80*dt,ws[0]+30,ws[1]-30);nx=w.x-dir*46}}
  {const nx2=clamp(nx,sg[0],sg[1]);p.wd=(p.wd||0)+Math.abs(nx2-p.x);p.x=nx2}
  if(S.hatch&&!p.air&&p.f>1&&Math.abs(p.x-HATCH)<24){leaveFloor(p.f,p.x,1,HATCH);p.air=true;p.vy=60;p.f=1;say('Hupsláá!',1.4)}
  if(p.air){p.vy+=1700*dt;p.y+=p.vy*dt;if(p.y>=FY[p.f]){p.y=FY[p.f];p.air=false;p.sq=Math.min(.22,.08+Math.abs(p.vy)/5000);if(p.vy>500)dust(p.x,FY[p.f],6);p.vy=0;sfx.land()}}
  p.mode=p.air?'jump':(dir||Math.abs(p.hv)>40)?'walk':'stand';
  if(p.mode==='walk'&&!p.sneak){p.stepT=(p.stepT||0)+dt;if(p.stepT>.33){p.stepT=0;sfx.step()}}
  if(p.turn&&(p.turn.t+=dt)>.2)p.turn=null;
}
function updWeight(dt){const w=S.weight;
  if(!w.fall&&!S.placed.w&&S.hatch&&Math.abs(w.x-HATCH)<26){w.fall=true;w.x=HATCH;w.vy=0;w.y=FY[w.f]}
  if(w.fall&&!S.placed.w&&!S.mech){w.vy+=1600*dt;w.y+=w.vy*dt;if(Math.random()<.25)fx('iskry',HATCH+rnd(-30,30),w.y-20,{s:50,L:.3,a:.7});if(w.y>=FY[1]-150){w.y=FY[1]-150;S.mech={t:0};sfx.crash();S.shake=.7;
    for(let i=0;i<3;i++)fx('iskry',HATCH+rnd(-40,40),FY[1]-150+rnd(-20,10),{s:130,L:.5});fx('prach',HATCH,FY[1]-140,{s:170,L:.5});
    if(S.p.f===1&&Math.abs(S.p.x-HATCH)<40)hurt('Au! Na hlavu!')}}
  const m=S.mech;if(m&&!S.placed.w){m.t+=dt;
    if(m.t>.45&&!m.a){m.a=1;play('gear',.5);fx('iskry',HATCH-70,FY[1]-190,{s:110,L:.45});fx('iskry',HATCH+70,FY[1]-190,{s:110,L:.45})}
    if(m.t>1.5&&!m.b){m.b=1;S.placed.w=true;S.shake=.45;sfx.kuku();fx('ulomok',HATCH,FY[1]-230,{s:170,L:.9,vy:-40});for(let i=0;i<4;i++)fx('iskry',HATCH+rnd(-80,80),FY[1]-200+rnd(-40,40),{s:120,L:.55});
      say(S.p.f===1?'Bum! Závažie zapadlo do drážky a kolesá sa roztočili!':'Buch! Až sem počuť, ako sa v hodinách roztočili kolesá!',3);checkAll()}}}
function updTik(dt){
  const t=S.tik,p=S.p;t.st+=dt;let sp=0;const sameF=p.f===t.f&&p.mode!=='climb';
  if(t.state==='walk'){sp=70;if(t.hasKey){t.spring-=dt;t.key+=dt*4}else t.spring-=dt*.5;if(t.spring<=2)t.state='slow'}
  else if(t.state==='slow'){t.spring-=dt;sp=70*Math.max(0,t.spring/2);t.key+=dt*2;if(t.spring<=0){t.state='stop';t.st=0}}
  else if(t.state==='stop'){if(t.hasKey&&t.st>4){t.state='wind';t.st=0;if(sameF)sfx.wind()}
    if(!t.hasKey&&!S.seen.tikDead&&sameF){S.seen.tikDead=1;tikSay('Bez kľúča… sa… nena…tiah…nem…',3)}}
  else if(t.state==='wind'){t.key+=dt*22;if(t.st>1.2){t.state='walk';t.spring=9;t.st=0}}
  else if(t.state==='chase'){sp=160;t.key+=dt*8;t.face=Math.sign(p.x-t.x)||t.face;if(hidden()||p.hide||(p.sneak&&inShadow(p))||!sameF||t.st>3.5){t.state='huh';t.st=0;if(hidden())tikSay('Hm? Iba kôpka starých kostí…');else if(p.hide)tikSay('Kam sa len podel…?',1.6)}}
  else if(t.state==='huh'){if(t.st>1.6){t.state='walk';t.st=0}}
  else if(t.state==='fallen'){if(t.st>4.2){t.state='getup';t.st=0}}
  else if(t.state==='getup'){if(t.st>.8){t.state=S.chase?'chase2':'walk';t.st=0}}
  else if(t.state==='chase2'){t.key+=dt*10;
    if(t.f!==p.f&&S.trail&&S.trail.f===t.f){const dx=S.trail.x-t.x;t.face=Math.sign(dx)||t.face;sp=Math.abs(dx)>8?190:0;
      if(Math.abs(dx)<10){t.climbT=(t.climbT||0)+dt;const H_=FY[S.trail.tf]-FY[t.f];t.cy=H_*Math.min(1,t.climbT/1.1);if(t.climbT>1.1){t.climbT=0;t.cy=0;t.f=S.trail.tf;t.x=S.trail.tx;S.trail=null;t.state='laugh';t.st=0;tikSay('Neutečieš mi!',1.6)}}}
    else{sp=Math.min(S.form==='boy'?186:212,150+t.st*30);t.face=Math.sign(p.x-t.x)||t.face}}
  else if(t.state==='laugh'){if(t.st>1.2){t.state='chase2';t.st=0}}
  if(t.state==='walk'||t.state==='slow')sp*=1-t.sus*.85;if(S.fade>0)S.fade-=dt*1.4;
  if(sp){let nx=t.x+t.face*sp*dt;
    if(!S.chase&&t.state!=='chase'){if(nx>t.hi){nx=t.hi;t.face=-1}if(nx<t.lo){nx=t.lo;t.face=1}
      if(S.hatch&&Math.abs(nx-HATCH)<70&&Math.abs(t.x-HATCH)>=70){t.face*=-1;nx=t.x;if(sameF&&!S.seen.hole){S.seen.hole=1;tikSay('Hups, diera! Tadiaľ nejdem.',2)}}}
    const sg=segOf(t.f,t.x);t.x=clamp(nx,sg[0],sg[1]);t.ph+=dt*sp/22;t.stepT=(t.stepT||0)+dt*sp/70;if(t.stepT>.45){t.stepT=0;if(sameF)sfx.clank()}}
  if(sp>20&&sameF&&hidden()&&Math.abs(p.x-t.x)<38){t.state='fallen';t.st=0;sfx.trip();S.shake=.3;
    tikSay(['Jáúú! Kto tu nechal tie kosti?!','Bác! Zase tie kosti!','Au, môj plechový nos!'][Math.floor(Math.random()*3)])}
  {const watch=!S.chase&&sameF&&(t.state==='walk'||t.state==='slow')&&!hidden()&&!p.hide&&p.inv<=0&&!(p.sneak&&inShadow(p)),dx=p.x-t.x;
   const seen=watch&&Math.sign(dx)===t.face&&Math.abs(dx)<CONE&&Math.abs(t.cy)<1;
   const heard=watch&&!p.sneak&&(p.mode==='walk'||p.mode==='jump')&&Math.sign(dx)!==t.face&&Math.abs(dx)<190;
   if(seen)t.sus=Math.min(1,t.sus+dt*(Math.abs(dx)<170?2.6:1.25));else t.sus=Math.max(0,t.sus-dt*.5);
   if(seen&&t.sus>.25&&!t.susSaid){t.susSaid=1;tikSay('Hm…? Je tam niekto?',1.4);sfx.tickWarn&&sfx.tickWarn()}
   if(!seen&&t.sus<.05)t.susSaid=0;
   if(heard&&!t.turnT){t.turnT=.45;tikSay('Čo to bolo?!',1.2)}
   if(t.turnT){t.turnT-=dt;if(t.turnT<=0){t.turnT=0;if(!p.hide&&!(p.sneak&&inShadow(p))){t.face=Math.sign(p.x-t.x)||t.face;t.sus=Math.max(t.sus,.5)}}}
   if(t.sus>=1){t.sus=0;t.state='chase';t.st=0;sfx.alarm();tikSay('Stáť! Kto sa tu túla po nociach?')}}
  if(sameF&&!hidden()&&!p.hide&&Math.abs(t.cy)<1&&['walk','slow','chase','chase2'].includes(t.state)&&Math.abs(p.x-t.x)<44&&p.y>FY[t.f]-120){
    if(S.form==='boy'&&S.chase){if(p.inv<=0){sfx.hit();S.falls++;const d=Math.sign(p.x-t.x)||1;p.inv=1.6;p.vy=-320;p.air=true;p.knock=d*320;t.state='laugh';t.st=0;const sg=segOf(t.f,t.x);t.x=clamp(t.x-d*160,sg[0],sg[1]);tikSay('Mám ťa! …Ej, vyšmykol sa mi!',2);say('Uf! Ešte že som malý a šikovný.',2)}}
    else if(S.form==='boy'){if(p.inv<=0){sfx.hit();S.falls++;tikSay('Marš do postele, mladý pán!',2.4);p.inv=1.5;t.state='huh';t.st=0;t.sus=0;S.fade=1;p.sneak=false;p.hide=null;{const sp=safeSpot();warp(sp.f,sp.x);p.face=sp.x>t.x?'R':'L';t.face=Math.sign(t.x-p.x)||1}say('Ach jaj, chytil ma. Musím sa mu prikradnúť zozadu.',3)}}
    else if(S.bones>0){hurt('Au!',t.x);t.state='laugh';t.st=0;tikSay('Ha! Mám kosť!',1.4)}else hurt('Au! Tik ma chytil!',t.x)}
}
function gearH(q){const c=(S.time*.8+q.ph)%2.6;return c<.4?c/.4:c<1.5?1:c<1.9?1-(c-1.5)/.4:0}
const pendA=pd=>Math.sin(S.time*1.9+pd.ph)*.95;
function updTraps(){const p=S.p;if(p.mode==='climb'||p.mode==='dead')return;
  for(const q of GEARS){const h=gearH(q),c=(S.time*.8+q.ph)%2.6;
    if(q.f===p.f&&c>2.05&&!q.warn&&Math.abs(p.x-q.x)<520){q.warn=1;tone(1650,.05,'square',.05);tone(1650,.05,'square',.05,0,.16);tone(1650,.05,'square',.05,0,.32)}if(c<2)q.warn=0;
    if(q.f===p.f&&h>.45&&Math.abs(p.x-q.x)<42&&p.y>FY[p.f]-46*h&&p.inv<=0){fx('iskry',p.x,p.y-50,{s:150,L:.45});fx('iskry',q.x,FY[q.f]-40,{s:110,L:.4});S.shake=.4;hurt('Au!',q.x)}
    if(q.f===p.f&&h>0&&h<1&&Math.abs(p.x-q.x)<500&&!q.snd){q.snd=1;play('gear',.16)}if(h===0)q.snd=0}
  for(const pd of PENDS){if(pd.f!==p.f)continue;const a=pendA(pd),L=200,bx=pd.x+Math.sin(a)*L,by=FY[pd.f]-240+SLAB+Math.cos(a)*L;
    if(Math.abs(a)<.12&&!pd.wh&&Math.abs(p.x-pd.x)<480){pd.wh=1;noise(.32,.12,700)}if(Math.abs(a)>.5)pd.wh=0;
    if(Math.abs(p.x-bx)<38&&Math.abs((p.y-(hidden()?20:65))-by)<62&&p.inv<=0){fx('iskry',bx,by,{s:160,L:.5});S.shake=.45;hurt('Bum!',bx);if(p.knock)p.knock*=1.6}}}
function updUI(){const u=S.ui;
  if(u.type==='photo'){if(anyTap()||tap('X'))S.ui=null;return}
  if(tap('L')){u.hour=(u.hour+10)%12+1;tone(900,.04,'square',.04)}
  if(tap('R')){u.hour=u.hour%12+1;tone(900,.04,'square',.04)}
  if(tap('U')||tap('X')){S.ui=null;return}
  if(tap('D')||tap('J')||tap('E'))dialOK();}

// ================= kreslenie =================
let BG=null;
// pozadia miestností od Groka (img/dom1); kým sa nenačítajú, kreslí sa kódom
const D1IMG={},D1BG={'Pivnica':'bg-pivnica','Otcova dielňa':'bg-dielna','Hala s hodinami':'bg-hala','Kuchyňa':'bg-kuchyna','Otcova pracovňa':'bg-pracovna','Chodba s hodinami':'bg-chodba','Izba Tora a Ely':'bg-detska-izba','Povala':'bg-povala','Hodinová veža':'bg-veza','Tajná komôrka':'bg-pracovna'};
for(const k of new Set(Object.values(D1BG))){const i=img('img/dom1/'+k+'.webp');i.onload=()=>{D1IMG[k]=i;BG=null}}
const P1={};for(const k of ['otcove-hodiny-zatvorene','kukuckove-hodiny','fotka-v-rame','kniznica-zatvorena','kniznica-pootocena','obraz-zatvoreny','obraz-otvoreny','paka-hore','paka-dole','zrkadlo-tmave','zrkadlo-svietiace','maly-klucik','velky-kluc','kyvadlo','zavazie','kyvadlo-pasca','stolik-zatvoreny','stolik-otvoreny','padacie-dvierka-zatvorene','padacie-dvierka-otvorene','otcove-hodiny-polnoc','otcove-hodiny-otvorene','kukucka-1','kukucka-2','kukucka-3','ozubene-koleso','zrkadlo-otvorene']){const i=img('img/dom1/prop-'+k+'.webp');i.onload=()=>{P1[k]=i;BG=null}}
function pim(c,k,x,bot,h,flip=false){const i=P1[k];if(!i)return false;const w=i.naturalWidth*h/i.naturalHeight;c.save();if(flip){c.translate(x,0);c.scale(-1,1);x=0}c.drawImage(i,x-w/2,bot-h,w,h);c.restore();return true}
// celý dom ako jeden namaľovaný rez (Grok, dom1/rez-domu): podlahy 0..3 v obrázku → FY[0..3], veža ostáva kódom
const REZ={fy:[985,770,530,255],x:[208,2862]};{const i=img('img/dom1/rez-domu.webp');i.onload=()=>{REZ.im=i;BG=null}}
function rezDraw(b){const im=REZ.im,iw=im.naturalWidth,ih=im.naturalHeight,fy=REZ.fy,pts=[];for(let i=fy.length-1;i>=0;i--)pts.push([fy[i],FY[i]]);
  const k0=(pts[1][1]-pts[0][1])/(pts[1][0]-pts[0][0]),kn=(pts[3][1]-pts[2][1])/(pts[3][0]-pts[2][0]);
  pts.unshift([0,pts[0][1]-pts[0][0]*k0]);const L=pts[pts.length-1];pts.push([ih,L[1]+(ih-L[0])*kn]);
  for(let i=0;i<pts.length-1;i++){const [a0,b0]=pts[i],[a1,b1]=pts[i+1];if(a1>a0)b.drawImage(im,REZ.x[0],a0,REZ.x[1]-REZ.x[0],a1-a0,0,b0,W,b1-b0+.7)}}
const winImg=(f,x)=>REZ.im?true:(()=>{const rr=roomAt(f,x);return rr&&D1IMG[D1BG[rr[3]]]})();
function coverImg(b,im,x,y,w,h,ay=.5,flip=false){const s=Math.max(w/im.naturalWidth,h/im.naturalHeight),sw=w/s,sh=h/s;b.save();if(flip){b.translate(x+w,0);b.scale(-1,1);x=0}b.drawImage(im,(im.naturalWidth-sw)/2,(im.naturalHeight-sh)*ay,sw,sh,x,y,w,h);b.restore()}
const WALL={'Pivnica':'#24201f','Otcova dielňa':'#2e2219','Hala s hodinami':'#2b1f35','Kuchyňa':'#2a2420','Otcova pracovňa':'#261c2a','Chodba s hodinami':'#241b33','Izba Tora a Ely':'#1f2240','Tajná komôrka':'#2a2028','Povala':'#2a2028','Hodinová veža':'#26222a'};
function buildBG(){
  BG=document.createElement('canvas');BG.width=W;BG.height=WH;const b=BG.getContext('2d');
  // nočná obloha okolo veže a skala okolo pivnice
  const sky=b.createLinearGradient(0,0,0,FY[3]-216);sky.addColorStop(0,'#0a0d26');sky.addColorStop(1,'#1a1f4a');b.fillStyle=sky;b.fillRect(0,0,W,FY[3]-216);
  b.fillStyle='#fff6d8';for(let i=0;i<160;i++){b.globalAlpha=rnd(.2,.8);b.fillRect(rnd(0,W),rnd(0,FY[3]-230),2,2)}b.globalAlpha=1;
  b.fillStyle='#f4ecc8';b.beginPath();b.arc(2300,90,38,0,TAU);b.fill();
  // strecha
  b.fillStyle='#1a0f0c';b.beginPath();b.moveTo(0,FY[3]-216);b.lineTo(1500,FY[3]-300);b.lineTo(W,FY[3]-216);b.lineTo(W,FY[3]-200);b.lineTo(0,FY[3]-200);b.fill();
  b.fillStyle='#120c0a';b.fillRect(0,FY[0]-216,W,240);
  if(REZ.im){
    for(const r of ROOMS){const [f,a,c,name]=r;if(f!==4)continue;const top=FY[f]-216,bot=FY[f];b.fillStyle=WALL[name];b.fillRect(a,top,c-a,bot-top);const bi=D1IMG[D1BG[name]];if(bi){coverImg(b,bi,a,top,c-a,bot-top,.75);b.fillStyle='rgba(8,5,12,.3)';b.fillRect(a,top,c-a,bot-top)}}
    rezDraw(b);
    for(const [a,c] of SEGS[4]){const y=FY[4];b.fillStyle='#4a3020';b.fillRect(a-30,y,c-a+60,SLAB);b.fillStyle='#5b3c27';b.fillRect(a-30,y,c-a+60,5)}
    {const ss=SEGS[4],a=ss[0][0],c=ss[ss.length-1][1],top=FY[4]-216;b.fillStyle='#160f0b';b.fillRect(a-40,top,40,240);b.fillRect(c,top,40,240)}
    for(const l of LADDERS){b.fillStyle='rgba(10,6,8,.85)';b.fillRect(l.x-30,FY[l.to]-4,60,14)}
    return}
  for(const r of ROOMS){const [f,a,c,name]=r,top=FY[f]-216,bot=FY[f];b.fillStyle=WALL[name];b.fillRect(a,top,c-a,bot-top);const bi=D1IMG[D1BG[name]];
    if(bi){const n=Math.max(1,Math.round((c-a)/1200));for(let i=0;i<n;i++)coverImg(b,bi,a+(c-a)*i/n,top,(c-a)/n,bot-top,name==='Hodinová veža'?.75:.62,i%2===1);b.fillStyle='rgba(8,5,12,.3)';b.fillRect(a,top,c-a,bot-top)}
    else if(name==='Pivnica'||name==='Hodinová veža'){b.fillStyle='rgba(0,0,0,.22)';for(let y=top;y<bot;y+=28)for(let x=a+((y/28)%2?0:30);x<c;x+=60)b.fillRect(x,y,56,24);b.fillStyle='rgba(255,230,200,.04)';for(let y=top;y<bot;y+=28)b.fillRect(a,y,c-a,2)}
    else if(name==='Kuchyňa'){b.fillStyle='rgba(255,240,220,.05)';for(let y=bot-120;y<bot;y+=30)for(let x=a;x<c;x+=30)b.fillRect(x+2,y+2,26,26)}
    else if(name==='Izba Tora a Ely'){b.fillStyle='rgba(255,240,180,.25)';for(let i=0;i<40;i++){const x=a+((i*97)%(c-a)),y=top+20+((i*53)%150);b.fillRect(x,y,3,3)}}
    else if(f===3){b.fillStyle='rgba(255,220,170,.04)';for(let x=a;x<c;x+=34)b.fillRect(x,top,2,bot-top);b.strokeStyle='#1a120c';b.lineWidth=18;for(let x=a-200;x<c+200;x+=420){b.beginPath();b.moveTo(x,bot);b.lineTo(x+210,top);b.lineTo(x+420,bot);b.stroke()}}
    else{b.fillStyle='rgba(255,230,200,.035)';for(let x=a;x<c;x+=46)b.fillRect(x,top,18,bot-top);b.fillStyle='rgba(255,220,170,.05)';for(let x=a+23;x<c;x+=46)for(let y=top+20;y<bot-70;y+=44){b.beginPath();b.arc(x,y,3,0,TAU);b.fill()}}
    if(!bi&&(f===1||f===2)){b.fillStyle='#1d140f';b.fillRect(a,bot-64,c-a,64);b.fillStyle='#2c1e15';for(let x=a;x<c-110;x+=120)b.fillRect(x+6,bot-58,108,46);b.fillStyle='#3a271a';b.fillRect(a,bot-66,c-a,5)}
    // priečky medzi miestnosťami
    if(a>80&&!(f===3&&a===370)){b.fillStyle='#1a110c';b.fillRect(a-8,top,16,40)}}
  // okná
  for(const [x,f] of WINDOWS){if(winImg(f,x))continue;const bot=FY[f]-80,top=bot-110,ww=f===0?30:42;
    b.fillStyle='#120e22';b.beginPath();b.moveTo(x-ww-8,bot);b.lineTo(x-ww-8,top+40);b.arc(x,top+40,ww+8,Math.PI,0);b.lineTo(x+ww+8,bot);b.fill();
    const gr=b.createLinearGradient(0,top,0,bot);gr.addColorStop(0,'#2f3f78');gr.addColorStop(1,'#1a2148');b.fillStyle=gr;b.beginPath();b.moveTo(x-ww,bot-6);b.lineTo(x-ww,top+40);b.arc(x,top+40,ww,Math.PI,0);b.lineTo(x+ww,bot-6);b.fill();
    if(f===0){b.strokeStyle='#3a3a40';b.lineWidth=4;for(let i=-2;i<=2;i++){b.beginPath();b.moveTo(x+i*12,top+20);b.lineTo(x+i*12,bot);b.stroke()}}
    else{b.strokeStyle='#3b2a1c';b.lineWidth=5;b.beginPath();b.moveTo(x,top+2);b.lineTo(x,bot);b.moveTo(x-ww,top+60);b.lineTo(x+ww,top+60);b.stroke();b.fillStyle='#3b2a1c';b.fillRect(x-ww-14,bot-4,ww*2+28,10)}}
  for(const [n,x,f,s] of PROPS_AT){const r=PROPS[n];if(r)b.drawImage(PI_,r[0],r[1],r[2],r[3],x-r[2]*s/2,FY[f]-r[3]*s+2,r[2]*s,r[3]*s)}
  // krb v kuchyni
  {const x=2250,bot=FY[1];b.fillStyle='#4a4440';b.fillRect(x-90,bot-170,180,170);b.fillStyle='#5a544e';for(let y=bot-170;y<bot;y+=22)for(let i=0;i<4;i++)b.fillRect(x-88+i*45+((y/22)%2?0:20),y+2,40,18);
    b.fillStyle='#0c0808';b.beginPath();b.moveTo(x-55,bot);b.lineTo(x-55,bot-80);b.arc(x,bot-80,55,Math.PI,0);b.lineTo(x+55,bot);b.fill();b.fillStyle='#3a2414';b.fillRect(x-100,bot-178,200,12)}
  // komín na povale
  {const x=2420,bot=FY[3];b.fillStyle='#4a4440';b.fillRect(x-40,bot-216,80,216);b.fillStyle='#0c0808';b.fillRect(x-24,bot-70,48,70)}
  // knižnica (tajný prechod)
  if(!P1['kniznica-zatvorena']){const r=PROPS.bookshelf,s=1.8,x=560;b.drawImage(PI_,r[0],r[1],r[2],r[3],x-r[2]*s/2,FY[2]-r[3]*s+2,r[2]*s,r[3]*s);b.fillStyle='#c0392b';b.fillRect(x+12,FY[2]-150,7,22)}
  // obraz s tunelom
  if(!P1['obraz-zatvoreny']){const x=1950,y=FY[2]-190;b.fillStyle='#b88a3a';b.fillRect(x-48,y,96,74);b.fillStyle='#2a3a5a';b.fillRect(x-40,y+8,80,58);b.fillStyle='#3a5a3a';b.beginPath();b.moveTo(x-40,y+66);b.lineTo(x-10,y+30);b.lineTo(x+15,y+50);b.lineTo(x+40,y+28);b.lineTo(x+40,y+66);b.fill();b.fillStyle='#f4ecc8';b.beginPath();b.arc(x+20,y+20,6,0,TAU);b.fill()}
  // postele v izbe
  for(const [x,w] of [[2560,120],[2760,90]]){const bot=FY[2];b.fillStyle='#4a2c18';b.fillRect(x-w/2,bot-50,w,40);b.fillRect(x-w/2,bot-80,10,80);b.fillStyle='#e8dcc8';b.fillRect(x-w/2+10,bot-60,w-14,14);b.fillStyle='#3a4a8a';b.fillRect(x-w/2+30,bot-58,w-34,22)}
  // zvony vo veži
  for(const x of [1380,1620]){const y=FY[4]-200;b.fillStyle='#6a4a1a';b.fillRect(x-3,FY[4]-216,6,20);b.fillStyle='#b88a3a';b.beginPath();b.moveTo(x-30,y+60);b.quadraticCurveTo(x-26,y,x,y);b.quadraticCurveTo(x+26,y,x+30,y+60);b.fill()}
  // podlahy
  for(let f=0;f<5;f++)for(const [a,c] of SEGS[f]){const y=FY[f];b.fillStyle=f===0?'#3a3430':'#4a3020';b.fillRect(a-30,y,c-a+60,SLAB);b.fillStyle=f===0?'#4a443e':'#5b3c27';b.fillRect(a-30,y,c-a+60,5);b.fillStyle='#2e1d13';for(let x=a;x<c;x+=90)b.fillRect(x+((f*37)%90),y+6,3,SLAB-6)}
  // stena tajnej komôrky a obvodové steny
  b.fillStyle='#160f0b';b.fillRect(326,FY[3]-216,40,216);
  for(let f=0;f<5;f++){const ss=SEGS[f],a=ss[0][0],c=ss[ss.length-1][1],top=FY[f]-216;b.fillRect(a-40,top,40,240);b.fillRect(c,top,40,240)}
  for(const l of LADDERS){b.fillStyle='#0a0608';b.fillRect(l.x-34,FY[l.to],68,SLAB)}
}
function sp(n,x,y,k=K){const r=TOR[n];if(r)g.drawImage(TI,r[0],r[1],r[2],r[3],x-r[2]*k/2,y-r[3]*k,r[2]*k,r[3]*k)}
const ITEMIMG={kluc:['maly-klucik',34],tkey:['velky-kluc',40],kyv:['kyvadlo',62],w:['zavazie',52]};
function drawItem(id,x,y,s=1){g.save();g.translate(x,y);g.scale(s,s);
  const ii=ITEMIMG[id];if(ii&&P1[ii[0]]){pim(g,ii[0],0,ii[1]/2+(id==='kyv'?-6:0),ii[1]);g.restore();return}
  if(id==='kluc'){g.strokeStyle='#e8c25a';g.fillStyle='#e8c25a';g.lineWidth=4;g.beginPath();g.arc(-10,0,7,0,TAU);g.stroke();g.fillRect(-3,-2,22,4);g.fillRect(13,0,4,8);g.fillRect(7,0,4,6)}
  else if(id==='tkey'){g.fillStyle='#d9ad45';g.fillRect(-2,-4,26,8);g.beginPath();g.ellipse(-12,-11,10,13,0,0,TAU);g.fill();g.beginPath();g.ellipse(-12,11,10,13,0,0,TAU);g.fill();g.fillStyle='#8a6420';g.beginPath();g.arc(-12,0,4,0,TAU);g.fill()}
  else if(id==='kyv'){g.fillStyle='#b8923f';g.fillRect(-2,-34,4,40);const rg=g.createRadialGradient(-4,6,2,0,10,16);rg.addColorStop(0,'#ffe7a0');rg.addColorStop(1,'#8a6420');g.fillStyle=rg;g.beginPath();g.arc(0,10,14,0,TAU);g.fill()}
  else if(id==='w'){const lg=g.createLinearGradient(-14,0,14,0);lg.addColorStop(0,'#7a5a20');lg.addColorStop(.4,'#f0cf7a');lg.addColorStop(1,'#6a4a18');g.fillStyle=lg;g.beginPath();g.roundRect(-14,-24,28,48,5);g.fill()}
  else if(id==='rukov'){g.fillStyle='#888';g.fillRect(-3,-22,6,34);g.fillStyle='#c0392b';g.beginPath();g.arc(0,-24,8,0,TAU);g.fill()}
  g.restore()}
function drawBone(x,y,s=1,glow=true){g.save();g.translate(x,y);g.rotate(-.35);g.scale(s,s);if(glow){g.shadowColor='#ffe9a8';g.shadowBlur=18}
  g.fillStyle='#efe4c8';g.fillRect(-16,-4,32,8);for(const [a,b] of [[-17,-5],[-17,5],[17,-5],[17,5]]){g.beginPath();g.arc(a,b,6,0,TAU);g.fill()}g.restore()}
function drawToy(t,x,y){g.save();g.translate(x,y);g.shadowColor='#ffd6f0';g.shadowBlur=16;
  if(t.k==='teddy'){g.fillStyle='#a8743c';g.beginPath();g.arc(0,-6,12,0,TAU);g.fill();g.beginPath();g.arc(0,12,14,0,TAU);g.fill();g.beginPath();g.arc(-9,-15,5,0,TAU);g.arc(9,-15,5,0,TAU);g.fill();g.fillStyle='#222';g.fillRect(-5,-9,2,2);g.fillRect(3,-9,2,2)}
  else if(t.k==='ball'){g.fillStyle='#d23a3a';g.beginPath();g.arc(0,6,13,0,TAU);g.fill();g.fillStyle='#f4e04a';g.fillRect(-13,3,26,5)}
  else{const c=['#d23a3a','#3a7ad2','#e8c25a'];for(let i=0;i<3;i++){g.fillStyle=c[i];g.fillRect(-18+i*12,6-(i===1?12:0),12,12)}}
  g.restore()}
function drawFather(){
  const x=CLOCK.x,bot=FY[1],w=118,h=250,top=bot-h;
  if(S.midnight&&P1['otcove-hodiny-polnoc']){pim(g,'otcove-hodiny-polnoc',x,bot+2,290);g.fillStyle=PASS[0].lock?'#3a2010':'#120b07';g.fillRect(x+w/2-4,bot-110,22,110);return}
  if(P1['otcove-hodiny-zatvorene']){const H=290;if(S.midnight){g.save();g.shadowColor='#9fc3ff';g.shadowBlur=24+10*Math.sin(S.time*4)}pim(g,'otcove-hodiny-zatvorene',x,bot+2,H);if(S.midnight)g.restore();
    {const wy=bot-H*.62,wh=H*.36;g.fillStyle='#0d0907';g.beginPath();g.roundRect(x-26,wy,52,wh,[20,20,4,4]);g.fill();
      if(S.placed.kyv)drawItem('kyv',x-4,wy+wh*.5,1.15);
      if(S.placed.w)drawItem('w',x+15,wy+wh*.42,.7);
      const ky=bot-H*.7;if(S.placed.tkey)drawItem('tkey',x+28,ky,.5);else{g.fillStyle='#0a0604';g.beginPath();g.arc(x+20,ky,4,0,TAU);g.fill()}}
    g.fillStyle=PASS[0].lock?'#3a2010':'#120b07';g.fillRect(x+w/2-4,bot-110,22,110);g.strokeStyle='#6b4426';g.lineWidth=2;g.strokeRect(x+w/2-4,bot-110,22,110);return}
  g.fillStyle='#2a170c';g.beginPath();g.moveTo(x-w/2-8,top+40);g.lineTo(x,top-14);g.lineTo(x+w/2+8,top+40);g.fill();
  g.fillStyle='#4a2a16';g.fillRect(x-w/2,top+30,w,h-30);g.fillStyle='#5e3820';g.fillRect(x-w/2+8,top+40,w-16,h-50);
  const cy=top+84;g.fillStyle='#d9a441';g.beginPath();g.arc(x,cy,40,0,TAU);g.fill();g.fillStyle='#efe3c4';g.beginPath();g.arc(x,cy,34,0,TAU);g.fill();
  g.strokeStyle='#3a2414';g.lineWidth=2;for(let i=0;i<12;i++){const a=i/12*TAU;g.beginPath();g.moveTo(x+Math.sin(a)*28,cy-Math.cos(a)*28);g.lineTo(x+Math.sin(a)*33,cy-Math.cos(a)*33);g.stroke()}
  const hh=S.midnight?(S.time*.02):(S.p.lastH||7)/12*TAU,mm=S.midnight?S.time*.24:-.6;g.lineWidth=4;g.beginPath();g.moveTo(x,cy);g.lineTo(x+Math.sin(hh)*18,cy-Math.cos(hh)*18);g.stroke();g.lineWidth=2.5;g.beginPath();g.moveTo(x,cy);g.lineTo(x+Math.sin(mm)*27,cy-Math.cos(mm)*27);g.stroke();
  g.fillStyle='#d9a441';g.beginPath();g.arc(x,top+14,9,0,TAU);g.fill();
  const py=top+136;g.fillStyle='#120b07';g.fillRect(x-34,py,68,100);
  if(S.placed.kyv){const a=S.midnight?Math.sin(S.time*3)*.35:0;g.save();g.translate(x,py+6);g.rotate(a);drawItem('kyv',0,60,1.3);g.restore()}
  else{g.setLineDash([5,4]);g.strokeStyle='rgba(255,230,160,.45)';g.beginPath();g.arc(x,py+74,18,0,TAU);g.stroke();g.setLineDash([])}
  if(S.placed.w)drawItem('w',x+22,py+40,.8);else{g.setLineDash([5,4]);g.strokeStyle='rgba(255,230,160,.45)';g.strokeRect(x+12,py+18,20,40);g.setLineDash([])}
  g.fillStyle=S.placed.tkey?'#d9ad45':'#0a0604';g.beginPath();g.arc(x+22,cy+30,5,0,TAU);g.fill();if(S.placed.tkey)drawItem('tkey',x+30,cy+30,.5);
  // bočné dvierka skrine (tajný prechod do pivnice)
  g.fillStyle=PASS[0].lock?'#3a2010':'#120b07';g.fillRect(x+w/2,bot-110,22,110);g.strokeStyle='#6b4426';g.lineWidth=2;g.strokeRect(x+w/2,bot-110,22,110);
}
function drawKuku(){const x=KUKU.x,bot=FY[1];if(P1['kukuckove-hodiny']){const H=200,b2=bot-26;pim(g,'kukuckove-hodiny',x,b2,H);
    if(S.kukuPop>0&&P1['kukucka-1']){const q=1.4-S.kukuPop,fr=q<.15?1:q<.3?2:3,o=Math.sin(Math.min(1,q*4)*Math.PI/2)*30*(S.kukuPop>.3?1:S.kukuPop/.3);pim(g,'kukucka-'+fr,x,b2-H*.38-o,64)}else if(S.kukuPop>0){const o=Math.sin(Math.min(1,(1.4-S.kukuPop)*4)*Math.PI/2)*22*(S.kukuPop>.3?1:S.kukuPop/.3),by=b2-H*.5;g.fillStyle='#f2c94c';g.beginPath();g.ellipse(x+o*.2,by-o,11,9,0,0,TAU);g.fill();g.fillStyle='#e07b39';g.beginPath();g.moveTo(x+9,by-o-2);g.lineTo(x+20,by-o+1);g.lineTo(x+9,by-o+4);g.fill();g.fillStyle='#111';g.beginPath();g.arc(x+4,by-o-4,2,0,TAU);g.fill()}return}
  const r=PROPS['p-cuckoo-cabinet'],s=1.3;g.drawImage(PI_,r[0],r[1],r[2],r[3],x-r[2]*s/2,bot-r[3]*s+2,r[2]*s,r[3]*s);
  if(S.kukuPop>0){const o=Math.sin(Math.min(1,(1.4-S.kukuPop)*4)*Math.PI/2)*28*(S.kukuPop>.3?1:S.kukuPop/.3);const by=bot-r[3]*s+48;g.fillStyle='#f2c94c';g.beginPath();g.ellipse(x,by-o+20,11,9,0,0,TAU);g.fill();g.fillStyle='#e07b39';g.beginPath();g.moveTo(x+9,by-o+18);g.lineTo(x+20,by-o+21);g.lineTo(x+9,by-o+24);g.fill();g.fillStyle='#111';g.beginPath();g.arc(x+4,by-o+16,2,0,TAU);g.fill()}}
function drawBench(){if(pim(g,S.drawer?'stolik-otvoreny':'stolik-zatvoreny',BENCH.x,FY[1]+4,S.drawer?128:128))return;const r=PROPS['workbench-clockmaker'],s=1.4,x=BENCH.x,bot=FY[1];g.drawImage(PI_,r[0],r[1],r[2],r[3],x-r[2]*s/2,bot-r[3]*s+2,r[2]*s,r[3]*s);
  g.fillStyle=S.drawer?'#1a0f08':'#6b4426';g.fillRect(x-22,bot-96,44,16);g.fillStyle='#d6b05a';g.beginPath();g.arc(x,bot-88,3,0,TAU);g.fill()}
function drawPhoto(){const r=PROPS['photo-family'],s=1.4,x=PHOTO.x,y=FY[PHOTO.f]-140;g.save();g.shadowColor='#ffe3a3';g.shadowBlur=10+6*Math.sin(S.time*2);if(P1['fotka-v-rame']){pim(g,'fotka-v-rame',x,y+70,72);g.restore();return}g.drawImage(PI_,r[0],r[1],r[2],r[3],x-r[2]*s/2,y,r[2]*s,r[3]*s);g.restore()}
function drawLever(o,on,has=true){const x=o.x,bot=FY[o.f];if(has&&pim(g,on?'paka-dole':'paka-hore',x,bot+2,on?62:78))return;if(!has&&P1['paka-hore']){g.save();g.beginPath();g.rect(x-60,bot-26,120,30);g.clip();g.globalAlpha=.9;pim(g,'paka-hore',x,bot+2,78);g.restore();return}g.fillStyle='#2a2a30';g.fillRect(x-14,bot-50,28,50);if(!has)return;g.save();g.translate(x,bot-44);g.rotate(on?.7:-.7);g.fillStyle='#888';g.fillRect(-3,-46,6,46);g.fillStyle='#c0392b';g.beginPath();g.arc(0,-48,8,0,TAU);g.fill();g.restore()}
function drawHatches(){if(P1['padacie-dvierka-zatvorene']){for(const f of [2,3,4]){const y=FY[f];g.fillStyle='#0a0608';g.fillRect(HATCH-34,y,68,SLAB);const i=P1[S.hatch?'padacie-dvierka-otvorene':'padacie-dvierka-zatvorene'],w=96,h=S.hatch?w*i.naturalHeight/i.naturalWidth*.55:30;g.drawImage(i,HATCH-w/2,y+(S.hatch?-h+16:-8),w,h)}return}for(const f of [2,3,4]){const y=FY[f];g.fillStyle='#0a0608';g.fillRect(HATCH-32,y,64,SLAB);
  if(!S.hatch){g.fillStyle='#6b4628';g.fillRect(HATCH-32,y,64,8);g.strokeStyle='#2e1d13';g.lineWidth=2;g.strokeRect(HATCH-32,y,64,8)}
  else{g.fillStyle='#6b4628';g.save();g.translate(HATCH-32,y);g.rotate(1.3);g.fillRect(0,-4,34,6);g.restore();g.save();g.translate(HATCH+32,y);g.rotate(-1.3);g.fillRect(-34,-4,34,6);g.restore()}}}
function drawPassMarks(){ // jemné iskričky pri tajných prechodoch, ktoré už poznáš
  for(const ps of PASS){if(!S.open[ps.id])continue;for(const e of [ps.a,ps.b]){g.fillStyle='rgba(255,230,160,'+(.35+.25*Math.sin(S.time*3+e.x))+')';g.beginPath();g.arc(e.x,FY[e.f]-150,4,0,TAU);g.fill()}}}
// tieň, pruženie, náklon a prach (ako v spoločnom engine)
const DUST=[];function dust(x,y,n){if(n>=3&&typeof fx==='function')fx('prach',x,y-18,{s:60+n*7,L:.42,a:.8});for(let i=0;i<n;i++)DUST.push({x:x+rnd(-14,14),y:y-2,vx:rnd(-70,70),vy:rnd(-50,-10),t:0,L:rnd(.35,.6),r:rnd(4,8)})}
function drawDust(){const dt=1/60;if(typeof fxDraw==='function')fxDraw(g,dt);for(let i=DUST.length-1;i>=0;i--){const d=DUST[i];d.t+=dt;if(d.t>d.L){DUST.splice(i,1);continue}d.x+=d.vx*dt;d.y+=d.vy*dt;d.vx*=.94;const a=1-d.t/d.L;g.fillStyle='rgba(220,205,180,'+(.35*a)+')';g.beginPath();g.arc(d.x,d.y,d.r*(1+d.t*2),0,TAU);g.fill()}}
function drawTor(){const p=S.p;if(p.mode!=='climb'){const h=Math.max(0,FY[p.f]-p.y),k=Math.max(.35,1-h/260);g.fillStyle='rgba(0,0,0,'+(.38*k)+')';g.beginPath();g.ellipse(p.x,FY[p.f]+1,30*k,6*k,0,0,TAU);g.fill()}
  if(p.sq>0)p.sq=Math.max(0,p.sq-(1/60)*1.1);let sx=1,sy=1;if(p.air&&p.mode!=='climb'){const v=clamp(Math.abs(p.vy)/900,0,1);sy=1+.09*v;sx=1-.06*v}else if(p.sq>0){sy=1-.5*p.sq;sx=1+.45*p.sq}else if(p.mode==='stand')sy=1+.012*Math.sin(S.time*3.1);
  const ln=p.mode==='walk'||p.mode==='jump'?clamp((p.hv||0)/200,-1,1)*.05:0;g.save();g.translate(p.x,p.y);g.rotate(ln);g.scale(sx,sy);g.translate(-p.x,-p.y);drawTor0();g.restore();drawDust()}
function drawTor0(){const p=S.p,pre=S.bow?'b:':'n:';if(S.form==='boy'){drawBoy(p);drawCarry(p);return}
  g.save();if(p.inv>0&&p.mode!=='assemble')g.globalAlpha=.45+.45*Math.sin(S.time*30);
  if(p.mode==='collapse'||p.mode==='dead')drawBits(p,clamp(p.mt/.7,0,1));
  else if(p.mode==='assemble')drawBits(p,1-clamp(p.mt/.7,0,1));
  else if(p.mode==='pile'){drawPile(p);g.strokeStyle='rgba(240,220,170,.7)';g.lineWidth=4;g.beginPath();g.arc(p.x,p.y-120,12,-Math.PI/2,-Math.PI/2+TAU*(1-p.pile/6));g.stroke()}
  else if(p.mode==='climb'&&KOS('kost-rebrik-1'))sprDraw(g,'kost','kost-rebrik-'+(1+Math.floor(p.anim*9)%nfr('kost','kost-rebrik-')),p.x,p.y+4,false);
  else if(p.mode==='climb')sp('climb-'+(Math.floor(p.anim*8)%6),p.x,p.y+4);
  else if(p.turn){const seq=p.turn.from==='R'?[2,1,0]:[0,1,2];sp(pre+'turn-'+seq[Math.min(2,Math.floor(p.turn.t/.2*3))],p.x,p.y)}
  else if(p.inv>1.1&&p.knock&&sprReady('kost'))sprDraw(g,'kost','kost-zasah',p.x,p.y+3,p.face==='R')
  else if(p.pose&&p.pose.t>0&&sprReady('kost'))sprDraw(g,'kost',p.pose.k,p.x,p.y+3,p.face==='L')
  else if(p.mode==='walk'&&KOS('kost-chodza-1')){const b=p.carry?'kost-nesie-':'kost-chodza-',n=nfr('kost',b),ph=(p.wd||0)/17*n/8;SPRB.f=ph%1;SPRB.n=n;sprDraw(g,'kost',b+(1+Math.floor(ph)%n),p.x,p.y+3,p.face==='L')}
  else if(p.mode==='walk'&&p.carry&&sprReady('kost'))sprDraw(g,'kost','kost-nesie-'+(1+Math.floor(p.anim*8)%4),p.x,p.y+3,p.face==='L')
  else if(p.mode==='walk')sp(pre+'walk-'+p.face+'-'+(Math.floor(p.anim*12)%8),p.x,p.y);
  else if(p.mode==='jump'&&sprReady('kost'))sprDraw(g,'kost','kost-skok-'+(p.vy<-350?2:p.vy<-60?3:p.vy<250?4:5),p.x,p.y+3,p.face==='L')
  else if(p.mode==='jump'){g.translate(p.x,p.y);g.scale(1,p.vy<0?1.05:.97);sp(pre+'idle-'+p.face+'-0',0,0)}
  else if(KOS('kost-stoji-1'))sprDraw(g,'kost','kost-stoji-'+(1+Math.floor(S.time*5)%nfr('kost','kost-stoji-')),p.x,p.y+3,p.face==='L');
  else sp(pre+'idle-'+p.face+'-'+(Math.floor(p.anim*4)%4),p.x,p.y);
  g.restore();drawCarry(p)}
function KOS(k){return sprReady('kost')&&!!SPR.kost.fr[k]}
function drawCarry(p){
  if(p.carry&&['stand','walk','jump'].includes(p.mode)){const s=(p.carry==='w'?1:1.25)*.75,hy=p.y-(p.sneak?34:50),hx=p.x+(p.face==='R'?(p.sneak?22:14):(p.sneak?-22:-14));
    g.save();g.shadowColor='#ffe3a3';g.shadowBlur=14;drawItem(p.carry,hx,hy+Math.sin(p.anim*10)*1.2,s);g.restore()}}
// dočasný chlapec Tor (kreslený kódom, nahradia ho sprity od Groka)
function boyFrame(p){
  if(S.trans)return null;
  if(p.mode==='climb'){const n=nfr('boy','tor-rebrik-'),ph=p.anim*9;SPRB.f=ph%1;SPRB.n=n;return 'tor-rebrik-'+(1+Math.floor(ph)%n)}
  if(p.pull>0)return 'tor-kluc-'+(1+Math.min(3,Math.floor((0.9-p.pull)/0.9*4)));
  if(p.inv>0.9&&p.knock)return 'tor-zasah-'+(1+Math.min(2,Math.floor((1.5-p.inv)/0.2)));
  if(S.beam)return 'tor-strach-'+(1+Math.floor(S.time*3)%2);
  if(p.mode==='jump')return 'tor-skok-'+(p.vy<-350?2:p.vy<-60?3:p.vy<250?4:5);
  if(p.turn)return 'tor-otocka-'+(p.turn.from==='R'?[3,2,1]:[1,2,3])[Math.min(2,Math.floor(p.turn.t/.2*3))];
  if(p.sneak&&p.mode==='walk'){const n=nfr('boy','tor-plizenie-'),ph=(p.wd||0)/8*n/8;SPRB.f=ph%1;SPRB.n=n;return 'tor-plizenie-'+(1+Math.floor(ph)%n)}
  if(p.sneak)return 'tor-plizenie-1';
  if(p.mode==='walk'){if(S.time-(p.push||-9)<.15){const ph=(p.wd||0)/7;SPRB.f=ph%1;SPRB.n=6;return 'tor-tlacenie-'+(1+Math.floor(ph)%6)}const b=p.carry?'tor-nesenie-':'tor-chodza-',n=nfr('boy',b),ph=(p.wd||0)/16*n/8;SPRB.f=ph%1;SPRB.n=n;return b+(1+Math.floor(ph)%n)}
  if(p.carry)return 'tor-nesenie-1';
  if(p.f===MIRROR.f&&Math.abs(p.x-MIRROR.x)<90&&!S.midnight)return 'tor-zrkadlo';
  {const n=nfr('boy','tor-stoji-');return 'tor-stoji-'+(1+Math.floor(S.time*4*n/6)%n)}}
function drawBoy(p){
  if(S.trans){const i=Math.min(7,Math.floor(S.trans.t/0.5));g.save();if(i>=2&&i<=5){g.shadowColor='#bcd4ff';g.shadowBlur=40}sprDraw(g,'premena','tor-premena-'+(i+1),p.x,p.y);g.restore();return}
  if(p.hide){drawHideMark(p);return}
  {const fr=boyFrame(p);if(fr){g.save();if(p.inv>0)g.globalAlpha=.45+.45*Math.sin(S.time*30);if(p.sneak&&inShadow(p))g.globalAlpha*=.45;if(S.flash>0){g.shadowColor='#bcd4ff';g.shadowBlur=40*S.flash}
    const flip=p.mode!=='climb'&&!p.turn&&fr!=='tor-zrkadlo'&&p.face==='L';const ok=sprDraw(g,'boy',fr,p.x,p.y+3,flip);g.restore();if(ok)return}}
  g.save();if(p.inv>0)g.globalAlpha=.45+.45*Math.sin(S.time*30);
  if(S.flash>0){g.shadowColor='#bcd4ff';g.shadowBlur=40*S.flash}
  g.translate(p.x,p.y);const face=p.mode==='climb'?0:(p.turn&&p.turn.t<.1?0:(p.face==='R'?1:-1));if(face<0)g.scale(-1,1);
  const walk=p.mode==='walk',sw=walk?Math.sin(p.anim*12)*.55:0,bob=walk?-Math.abs(Math.sin(p.anim*12))*3:0;
  const climb=p.mode==='climb',jump=p.mode==='jump';g.translate(0,bob);
  const skin='#f2cfa8',hair='#5a3a22';
  const leg=(a,c,dx)=>{g.save();g.translate(dx,-56);g.rotate(jump?(dx<0?-.7:.5):climb?Math.sin(p.anim*8+dx)*.5:a);g.fillStyle=c;g.fillRect(-6,0,12,30);g.fillStyle='#f4f1ea';g.fillRect(-6,26,12,16);g.fillStyle='#2a1a12';g.fillRect(-7,40,face===0?14:18,8);g.restore()};
  leg(-sw,'#3d2a20',-5);leg(sw,'#4a3428',5);
  g.fillStyle='#3d2a20';g.fillRect(-15,-66,30,14); // krátke nohavice
  g.fillStyle='#f4f1ea';g.beginPath();g.roundRect(-15,-104,30,42,6);g.fill(); // košeľa
  g.fillStyle='#4a3428';g.fillRect(-11,-104,4,40);g.fillRect(7,-104,4,40); // traky
  const arm=(a,dx)=>{g.save();g.translate(dx,-100);g.rotate(climb?Math.PI+.3*Math.sin(p.anim*8+dx):jump?-2.4:a+(p.carry?-1.1:0));g.fillStyle='#f4f1ea';g.fillRect(-5,0,10,26);g.fillStyle=skin;g.beginPath();g.arc(0,30,5,0,TAU);g.fill();g.restore()};
  arm(sw*.9,face===0?-17:-4);if(face===0)arm(-sw*.9,17);
  // motýlik
  g.fillStyle='#22336e';g.beginPath();g.moveTo(0,-104);g.lineTo(-9,-109);g.lineTo(-9,-99);g.fill();g.beginPath();g.moveTo(0,-104);g.lineTo(9,-109);g.lineTo(9,-99);g.fill();
  // hlava
  g.fillStyle=skin;g.beginPath();g.arc(1,-124,19,0,TAU);g.fill();
  g.fillStyle=hair;g.beginPath();g.arc(-1,-130,19,Math.PI*.95,Math.PI*2.1);g.fill();g.beginPath();g.arc(face===0?0:-12,-132,9,0,TAU);g.fill();
  if(!climb){g.fillStyle='#2a1a12';if(face===0){g.beginPath();g.arc(-7,-124,2.6,0,TAU);g.arc(8,-124,2.6,0,TAU);g.fill()}else{g.beginPath();g.arc(10,-124,2.6,0,TAU);g.fill();g.fillStyle='#e8a08a';g.beginPath();g.arc(12,-117,3.5,0,TAU);g.fill()}}
  else{g.fillStyle=hair;g.beginPath();g.arc(1,-124,19,0,TAU);g.fill()}
  g.restore();
  if(S.flash>0){g.save();g.globalAlpha=Math.min(1,S.flash);g.fillStyle='#dfe9ff';g.beginPath();g.ellipse(p.x,p.y-70,40,80,0,0,TAU);g.fill();g.restore()}}
function drawMirror(){const x=MIRROR.x,bot=FY[MIRROR.f],w=96,h=190,top=bot-h-6;
  if(P1['zrkadlo-tmave']){const o=S.mirror;pim(g,o&&P1['zrkadlo-svietiace']?'zrkadlo-svietiace':'zrkadlo-tmave',x,bot+2,215);
    if(o){g.save();g.globalCompositeOperation='lighter';g.translate(x,bot-105);g.rotate(S.time);g.strokeStyle='rgba(180,210,255,.35)';g.lineWidth=3;for(let i=0;i<3;i++){g.beginPath();g.ellipse(0,0,32-i*9,70-i*18,0,i,i+3.5);g.stroke()}g.restore()}return}
  g.fillStyle='#b88a3a';g.beginPath();g.ellipse(x,top+h/2,w/2+12,h/2+12,0,0,TAU);g.fill();
  const o=S.mirror,gr=g.createRadialGradient(x,top+h/2,5,x,top+h/2,h/2);
  if(o){gr.addColorStop(0,'#ffffff');gr.addColorStop(.35,'#9fc3ff');gr.addColorStop(1,'#3a3f9a')}else{gr.addColorStop(0,'#3a4466');gr.addColorStop(1,'#141826')}
  g.fillStyle=gr;g.beginPath();g.ellipse(x,top+h/2,w/2,h/2,0,0,TAU);g.fill();
  if(o){g.save();g.translate(x,top+h/2);g.rotate(S.time);g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=3;for(let i=0;i<3;i++){g.beginPath();g.ellipse(0,0,w/2-10-i*12,h/2-14-i*20,0,i,i+3.5);g.stroke()}g.restore()}
  else{g.fillStyle='rgba(200,220,255,.18)';g.beginPath();g.ellipse(x-14,top+60,10,30,.3,0,TAU);g.fill()}}
function drawBeam(){if(!S.beam)return;const p=S.p;g.save();g.globalCompositeOperation='lighter';const sx=p.x+260,gl=g.createLinearGradient(sx,p.y-500,p.x,p.y);gl.addColorStop(0,'rgba(170,200,255,.9)');gl.addColorStop(1,'rgba(170,200,255,.35)');g.fillStyle=gl;
  g.beginPath();g.moveTo(sx-30,p.y-520);g.lineTo(sx+30,p.y-520);g.lineTo(p.x+30,p.y);g.lineTo(p.x-30,p.y);g.fill();g.restore()}
function tikFrame(t){const st=t.state;
  if(st==='walk')return 'tik-chodza-'+(1+Math.floor(t.ph*.9)%8);
  if(st==='slow')return 'tik-dotika-'+(1+Math.min(3,Math.floor((2-Math.max(0,t.spring))/2*4)));
  if(st==='stop')return t.hasKey?'tik-vypnuty':'tik-bez-kluca';
  if(st==='wind')return 'tik-natahovanie-'+(1+Math.floor(t.st*6)%4);
  if(st==='chase'||st==='chase2')return t.st<.45&&st==='chase'?'tik-zbadal':'tik-nahana-'+(1+Math.floor(t.ph*.8)%6);
  if(st==='huh')return t.hasKey?'tik-zbadal':'tik-bez-kluca';
  if(st==='laugh')return 'tik-zbadal';
  if(st==='fallen')return 'tik-lezi-'+(1+Math.floor(t.st*2)%2);
  if(st==='getup')return 'tik-vstava-'+(1+Math.min(2,Math.floor(t.st/.8*3)));
  return 'tik-vypnuty'}
function drawTik(){
  {const t=S.tik,fr=tikFrame(t),flip=fr.startsWith('tik-lezi')?t.face>0:t.face<0;
   if(sprDraw(g,'tik',fr,t.x,FY[t.f]+t.cy+3,flip)){drawLantern(t);g.font='600 26px "EB Garamond"';g.textAlign='center';g.fillStyle='#ffe08a';const hy=FY[t.f]+t.cy-160,x=t.x;if(t.sus>.2&&t.state!=='chase'){g.fillStyle=t.sus>.6?'#ff6a4a':'#ffd75a';g.font='700 35px "EB Garamond"';g.fillText(t.sus>.6?'?!':'?',x,hy-6)}
     if(t.state==='chase'||t.state==='chase2')g.fillText('!',x,hy);if(t.state==='huh')g.fillText('?',x,hy);
     if(t.state==='stop'){g.globalAlpha=.6+.4*Math.sin(S.time*4);g.fillText(t.hasKey?'…tik':'…',x+18,hy);g.globalAlpha=1}
     if(t.state==='fallen'){for(let i=0;i<3;i++){const a=S.time*4+i*2.1;g.fillText('★',x+t.face*120+Math.cos(a)*30,FY[t.f]-50+Math.sin(a)*8)}}
     if(t.state==='wind'){g.font='600 19px "EB Garamond"';g.fillText('cvak-cvak-cvak',x,hy)}return}}
const t=S.tik,x=t.x,y=FY[t.f],moving=['walk','slow','chase','chase2'].includes(t.state),sw=moving?Math.sin(t.ph)*.45:0,bob=moving?-Math.abs(Math.sin(t.ph))*3:0;
  g.save();g.translate(x,y+bob);if(t.face<0)g.scale(-1,1);
  if(t.state==='fallen'){g.translate(-20,-24);g.rotate(Math.PI/2*.96)}else if(t.state==='getup'){g.rotate(Math.PI/2*(1-t.st/.8)*.9)}else if(t.state==='stop')g.rotate(.06);
  const leg=(a,c)=>{g.save();g.translate(0,-70);g.rotate(a);g.fillStyle=c;g.fillRect(-9,0,18,58);g.fillStyle='#111';g.fillRect(-10,52,24,14);g.restore()};
  leg(-sw,'#28407a');leg(sw,'#30508f');
  if(t.hasKey){g.save();g.translate(-26,-110);g.fillStyle='#c9a24a';g.fillRect(-14,-3,14,6);g.translate(-16,0);g.scale(Math.max(.15,Math.abs(Math.cos(t.key))),1);g.beginPath();g.ellipse(-10,0,10,14,0,0,TAU);g.fill();g.beginPath();g.ellipse(10,0,10,14,0,0,TAU);g.fill();g.restore()}
  else{g.fillStyle='#111';g.beginPath();g.arc(-25,-110,3,0,TAU);g.fill()}
  g.fillStyle='#b8282e';g.beginPath();g.roundRect(-24,-132,48,66,8);g.fill();
  g.strokeStyle='#f2eee6';g.lineWidth=6;g.beginPath();g.moveTo(-20,-128);g.lineTo(20,-72);g.moveTo(20,-128);g.lineTo(-20,-72);g.stroke();
  g.fillStyle='#e6c15a';for(let i=0;i<3;i++){g.beginPath();g.arc(0,-120+i*18,3.5,0,TAU);g.fill()}
  g.fillStyle='#1d1d1d';g.fillRect(-25,-76,50,8);
  if(t.hasBone){g.save();g.translate(-18,-100);g.scale(.55,.55);g.rotate(.8);g.fillStyle='#efe4c8';g.fillRect(-16,-4,32,8);for(const [a,b] of [[-17,-5],[-17,5],[17,-5],[17,5]]){g.beginPath();g.arc(a,b,6,0,TAU);g.fill()}g.restore()}
  g.save();g.translate(4,-126);g.rotate(sw*.8+(t.state==='chase'||t.state==='chase2'?-1.2:0));g.fillStyle='#a52228';g.fillRect(-7,0,14,46);g.fillStyle='#f1d3b8';g.beginPath();g.arc(0,50,7,0,TAU);g.fill();g.restore();
  g.fillStyle='#f1d3b8';g.beginPath();g.arc(2,-152,20,0,TAU);g.fill();g.fillStyle='#e88a8a';g.beginPath();g.arc(12,-146,5,0,TAU);g.fill();
  g.fillStyle='#1a1a1a';if(t.state==='stop'||t.state==='fallen'){g.fillRect(6,-157,9,2)}else{g.beginPath();g.arc(11,-156,3.2,0,TAU);g.fill()}
  g.fillStyle='#4a2c18';g.beginPath();g.ellipse(13,-143,9,3,0,0,TAU);g.fill();
  g.fillStyle='#151515';g.fillRect(-16,-208,38,44);g.fillStyle='#e6c15a';g.fillRect(-16,-170,38,5);g.beginPath();g.arc(3,-190,6,0,TAU);g.fill();g.fillStyle='#d23a3a';g.beginPath();g.ellipse(3,-214,6,10,0,0,TAU);g.fill();
  g.restore();
  g.font='600 26px "EB Garamond"';g.textAlign='center';g.fillStyle='#ffe08a';const hy=y-232;
  if(t.state==='chase'||t.state==='chase2')g.fillText('!',x,hy);if(t.state==='huh')g.fillText('?',x,hy);
  if(t.state==='stop'){g.globalAlpha=.6+.4*Math.sin(S.time*4);g.fillText(t.hasKey?'…tik':'…',x+18,hy);g.globalAlpha=1}
  if(t.state==='fallen'){for(let i=0;i<3;i++){const a=S.time*4+i*2.1;g.fillText('★',x+t.face*150+Math.cos(a)*30,y-60+Math.sin(a)*8)}}
  if(t.state==='wind'){g.font='600 19px "EB Garamond"';g.fillText('cvak-cvak-cvak',x,hy)}}
function safeSpot(){const t=S.tik,C=[S.cp,{f:2,x:2820},{f:1,x:2400},{f:3,x:700}];
  for(const s of C){if(s.f===t.f&&(Math.abs(s.x-t.x)<720||(s.x>t.lo-180&&s.x<t.hi+180)))continue;return s}return C[1]}
function inShadow(p){return SHADOWS.some(z=>z.f===p.f&&p.x>z.a&&p.x<z.b)}
function drawLantern(t){if(['fallen','getup'].includes(t.state))return;const sw=Math.sin(S.time*5)*.18,x=t.x+t.face*30,y=FY[t.f]+t.cy-78;
  g.save();g.translate(x,y);g.rotate(sw);g.strokeStyle='#3a2a14';g.lineWidth=2;g.beginPath();g.moveTo(0,-14);g.lineTo(0,-4);g.stroke();
  const on=t.state!=='stop',rg=g.createRadialGradient(0,8,1,0,8,on?40:10);rg.addColorStop(0,on?'rgba(255,220,130,.9)':'rgba(120,90,50,.5)');rg.addColorStop(1,'rgba(255,200,90,0)');g.fillStyle=rg;g.beginPath();g.arc(0,8,on?40:10,0,TAU);g.fill();
  g.fillStyle='#6a4a1e';g.fillRect(-7,-4,14,4);g.fillRect(-7,18,14,4);g.fillStyle=on?'#ffe7a0':'#5a4a30';g.fillRect(-5,0,10,18);g.strokeStyle='#8a6a2a';g.lineWidth=1.5;g.strokeRect(-5,0,10,18);g.restore()}
function coneOn(){const t=S.tik;return ['walk','slow','chase','chase2'].includes(t.state)&&Math.abs(t.cy)<1}
function coneHoles(hole){if(!coneOn())return;const t=S.tik;for(let i=1;i<=4;i++)hole(t.x+t.face*CONE*i/4.6,FY[t.f]-60,60+i*18,.55)}
function drawCone(){if(!coneOn())return;const t=S.tik,ch=t.state==='chase'||t.state==='chase2',k=ch?1:t.sus;
  const r=255,gg=Math.round(214-170*k),b=Math.round(110-80*k),x0=(t.x+t.face*30-S.cam)*Z,y0=(FY[t.f]+t.cy-76-S.camY)*Z,x1=(t.x+t.face*CONE-S.cam)*Z,yt=(FY[t.f]-175-S.camY)*Z,yb=(FY[t.f]+4-S.camY)*Z;
  g.save();g.globalCompositeOperation='lighter';const gr=g.createLinearGradient(x0,0,x1,0);gr.addColorStop(0,`rgba(${r},${gg},${b},${.5+.2*k})`);gr.addColorStop(1,`rgba(${r},${gg},${b},0)`);
  g.fillStyle=gr;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,yt);g.lineTo(x1,yb);g.closePath();g.fill();g.restore()}
function drawShadows(){g.save();for(const z of SHADOWS){const x=(z.a-S.cam)*Z,w=(z.b-z.a)*Z,y=(FY[z.f]-230-S.camY)*Z,h=232*Z;if(x>VW||x+w<0)continue;
  const gr=g.createLinearGradient(x,0,x+w,0);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.25,'rgba(2,1,6,.72)');gr.addColorStop(.75,'rgba(2,1,6,.72)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x,y,w,h)}g.restore()}
function drawHides(){for(const h of HIDES){if(h.k!=='záves')continue;const x=h.x,bot=FY[h.f],top=bot-215,sway=Math.sin(S.time*1.3)*3;
  g.fillStyle='#3a1020';g.fillRect(x-62,top-6,124,10);
  for(let i=0;i<5;i++){const a=x-60+i*24,gr=g.createLinearGradient(a,0,a+24,0);gr.addColorStop(0,'#4a0f22');gr.addColorStop(.5,'#8a2440');gr.addColorStop(1,'#3a0a1a');g.fillStyle=gr;
    g.beginPath();g.moveTo(a,top);g.lineTo(a+24,top);g.lineTo(a+24+sway*(i-2)*.4,bot);g.lineTo(a+sway*(i-2)*.4,bot);g.fill()}
  g.fillStyle='#c9a24a';g.beginPath();g.arc(x+50,top+110,6,0,TAU);g.fill()}}
function drawHideMark(p){const h=p.hide;g.save();g.globalAlpha=.55+.2*Math.sin(S.time*3);g.font='600 21px "EB Garamond"';g.textAlign='center';g.fillStyle='#ffe3a3';
  g.fillText(h.k==='záves'?'· · ·':'👀',h.x,FY[h.f]-(h.k==='stôl'?50:100));g.restore()}
function drawShaft(){const x=HATCH;g.save();g.strokeStyle='rgba(200,160,80,.55)';g.lineWidth=5;
  for(const f of [2,3,4]){const top=FY[f]-232,bot=FY[f];for(const dx of [-38,38]){g.beginPath();g.moveTo(x+dx,top);g.lineTo(x+dx,bot);g.stroke()}
    g.fillStyle='rgba(230,190,110,.7)';for(let y=top+20;y<bot;y+=44){g.beginPath();g.arc(x-38,y,3,0,TAU);g.arc(x+38,y,3,0,TAU);g.fill()}}
  {const top=FY[1]-232,bot=FY[1]-150;for(const dx of [-38,38]){g.beginPath();g.moveTo(x+dx,top);g.lineTo(x+dx,bot);g.stroke()}
   g.fillStyle='#6a4a22';g.fillRect(x-46,bot-4,92,12);g.fillStyle='#c9a24a';g.fillRect(x-46,bot-4,92,3);g.fillStyle='#120a06';g.fillRect(x-30,bot-2,60,8)}
  if(S.mech){const sp=S.placed.w?.8:6,gr=PROPS.gear,oz=P1['ozubene-koleso'];if(gr||oz)for(const [dx,dir,sc] of [[-74,1,.6],[74,-1,.5]]){g.save();g.translate(x+dx,FY[1]-196);g.rotate(S.time*sp*dir);if(oz){const d=90*sc/.6;g.drawImage(oz,-d/2,-d/2,d,d);g.restore();continue}g.drawImage(PI_,gr[0],gr[1],gr[2],gr[3],-gr[2]*sc/2,-gr[3]*sc/2,gr[2]*sc,gr[3]*sc);g.restore()}}
  g.restore()}
function drawWorld(){
  const cam=S.cam,cy=S.camY;let sx=0,sy=0;if(S.shake>0){sx=rnd(-6,6)*S.shake;sy=rnd(-6,6)*S.shake}
  g.save();g.translate(sx,sy);g.scale(Z,Z);g.translate(-cam,-cy);
  if(BG)g.drawImage(BG,cam,cy,VW/Z,VH/Z,cam,cy,VW/Z,VH/Z);
  if(!REZ.im)for(const [x,f] of CLOCKS){const c=FY[f]-170;g.fillStyle='#3a2716';g.beginPath();g.arc(x,c,24,0,TAU);g.fill();g.fillStyle='#e8dcc0';g.beginPath();g.arc(x,c,19,0,TAU);g.fill();
    g.strokeStyle='#2a1a10';g.lineWidth=2.5;const a=S.time*TAU/60+x,b=S.time*TAU/720+x*.3;g.beginPath();g.moveTo(x,c);g.lineTo(x+Math.sin(a)*15,c-Math.cos(a)*15);g.moveTo(x,c);g.lineTo(x+Math.sin(b)*10,c-Math.cos(b)*10);g.stroke()}
  drawHatches();
  for(const l of LADDERS){const top=FY[l.to]-6,bot=FY[l.from];if(LADI.naturalWidth){const w=60,th=w*LADI.naturalHeight/LADI.naturalWidth;g.save();g.beginPath();g.rect(l.x-w,top,w*2,bot-top+4);g.clip();for(let y=bot+4-th;y>top-th;y-=th-4)g.drawImage(LADI,l.x-w/2,y,w,th);g.restore();continue}g.fillStyle='#6b4628';g.fillRect(l.x-26,top,7,bot-top);g.fillRect(l.x+19,top,7,bot-top);g.fillStyle='#8a5c34';for(let y=top+14;y<bot;y+=26)g.fillRect(l.x-22,y,44,6)}
  pim(g,S.open.book&&P1['kniznica-pootocena']?'kniznica-pootocena':'kniznica-zatvorena',560,FY[2]+2,200);pim(g,S.open.paint&&P1['obraz-otvoreny']?'obraz-otvoreny':'obraz-zatvoreny',1950,FY[2]-70,118);
  drawFather();drawKuku();drawBench();drawPhoto();drawLever(LEVER,S.hatch,S.handle);drawLever(CLEVER,!PASS[0].lock);drawMirror();drawPassMarks();
  const gr=PROPS.gear;
  for(const q of GEARS){const c=(S.time*.8+q.ph)%2.6;if(c>2.05){g.save();g.globalAlpha=.35+.35*Math.sin(S.time*28);g.fillStyle='#ff4a2a';g.beginPath();g.ellipse(q.x,FY[q.f]+2,52,7,0,0,TAU);g.fill();g.restore()}}
  for(const q of GEARS){const h=gearH(q),y=FY[q.f];g.save();g.beginPath();g.rect(q.x-80,y-140,160,140);g.clip();g.translate(q.x,y+48-70*h);g.rotate(S.time*3);if(P1['ozubene-koleso'])g.drawImage(P1['ozubene-koleso'],-62,-63,124,127);else g.drawImage(PI_,gr[0],gr[1],gr[2],gr[3],-gr[2]*.55,-gr[3]*.55,gr[2]*1.1,gr[3]*1.1);g.restore();g.fillStyle='#120b08';g.fillRect(q.x-58,y,116,6)}
  for(const pd of PENDS){const a=pendA(pd),L=200,top=FY[pd.f]-240+SLAB,bx=pd.x+Math.sin(a)*L,by=top+Math.cos(a)*L;
    if(P1['kyvadlo-pasca']){const i=P1['kyvadlo-pasca'],h=L+52,w=i.naturalWidth*h/i.naturalHeight;g.save();g.translate(pd.x,top);g.rotate(-a);g.drawImage(i,-w/2,-6,w,h);g.restore();continue}
    g.strokeStyle='#b8923f';g.lineWidth=5;g.beginPath();g.moveTo(pd.x,top);g.lineTo(bx,by);g.stroke();const rg=g.createRadialGradient(bx-8,by-8,4,bx,by,30);rg.addColorStop(0,'#ffe7a0');rg.addColorStop(1,'#8a6420');g.fillStyle=rg;g.beginPath();g.arc(bx,by,28,0,TAU);g.fill();g.fillStyle='#5a3f18';g.fillRect(pd.x-12,top,24,10)}
  drawShaft();drawHides();
  const w=S.weight;if(!S.placed.w){const wy=w.fall?w.y+(S.mech?Math.min(1,S.mech.t/.4)*22:0):FY[w.f];drawItem('w',w.x,wy-30,1.6);if(!w.fall){g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(w.x,FY[w.f]+2,26,5,0,0,TAU);g.fill()}}
  for(const t of S.toys)if(t.on)drawToy(t,t.x,FY[t.f]-26+Math.sin(S.time*2+t.x)*3);
  for(const sh of S.shards)if(sh.on)drawShard(sh.x,sh.y,S.time);
  for(const b of S.fly)drawBone(b.x,b.y,1,true);
  for(const it of S.items){g.save();g.shadowColor='#ffe3a3';g.shadowBlur=16;drawItem(it.id,it.x,FY[it.f]-24+Math.sin(S.time*3+it.x)*3,1.3);g.restore()}
  drawTik();drawTor();drawBeam();
  const th=S.scene==='play'&&!S.cut&&canTouch()&&S.p.mode!=='climb'?nearThing():null;S.prompt=th?th.label:null;
  g.restore();
}
function drawLight(){
  if(!drawLight.c){drawLight.c=document.createElement('canvas');drawLight.c.width=VW/2;drawLight.c.height=VH/2}
  const c=drawLight.c,l=c.getContext('2d'),cam=S.cam,cy=S.camY,s=.5*Z,p=S.p;
  l.globalCompositeOperation='source-over';l.clearRect(0,0,c.width,c.height);l.fillStyle=p.f===0?'rgba(4,3,8,.9)':S.midnight?'rgba(6,4,14,.7)':'rgba(6,4,14,.8)';l.fillRect(0,0,c.width,c.height);
  l.globalCompositeOperation='destination-out';
  const hole=(x,y,r,a=1)=>{const X=(x-cam)*s,Y=(y-cy)*s;if(X<-r||X>c.width+r||Y<-r||Y>c.height+r)return;const gr=l.createRadialGradient(X,Y,0,X,Y,r*s);gr.addColorStop(0,'rgba(0,0,0,'+a+')');gr.addColorStop(1,'rgba(0,0,0,0)');l.fillStyle=gr;l.fillRect(0,0,c.width,c.height)};
  hole(p.x,p.y-70,p.f===0?260:360,.95);hole(1500,FY[4]-500,700,.5);
  for(const [x,f] of WINDOWS)hole(x,FY[f]-150,170,.6);if(!REZ.im)for(const [x,f] of CLOCKS)hole(x,FY[f]-170,60,.35);
  hole(CLOCK.x,FY[1]-140,190,.6);hole(MIRROR.x,FY[2]-100,S.mirror?340:120,S.mirror?.9:.4);hole(KUKU.x,FY[1]-120,120,.4);hole(PHOTO.x,FY[3]-110,110,.5);hole(LEVER.x,FY[2]-40,90,.4);hole(CLEVER.x,FY[0]-40,80,.4);hole(BENCH.x,FY[1]-70,110,.35);hole(2250,FY[1]-40,140,.5);
  for(const b of S.fly)hole(b.x,b.y,90,.5);for(const it of S.items)hole(it.x,FY[it.f]-24,90,.55);for(const t of S.toys)if(t.on)hole(t.x,FY[t.f]-26,70,.5);for(const sh of S.shards)if(sh.on)hole(sh.x,sh.y,80,.55);
  hole(S.tik.x,FY[S.tik.f]+S.tik.cy-75,150,.5);coneHoles(hole);if(!S.placed.w)hole(S.weight.x,FY[S.weight.f]-40,100,.4);for(const pd of PENDS)hole(pd.x,FY[pd.f]-120,160,.4);
  g.drawImage(c,0,0,VW,VH);drawCone();drawShadows();
  g.save();g.globalCompositeOperation='lighter';g.scale(Z,Z);g.translate(0,-cy);
  for(const [x,f] of WINDOWS){if(f===0||winImg(f,x))continue;const sx=x-cam;if(sx<-300||sx>VW+300)continue;const top=FY[f]-200,gr=g.createLinearGradient(0,top,0,FY[f]);gr.addColorStop(0,'rgba(110,140,255,.10)');gr.addColorStop(1,'rgba(110,140,255,0)');g.fillStyle=gr;
    g.beginPath();g.moveTo(sx-40,top+40);g.lineTo(sx+40,top+40);g.lineTo(sx+150,FY[f]);g.lineTo(sx+30,FY[f]);g.fill()}
  g.restore();
}
const BUBR=[];function bubble(text,x,y,bg='#f6ecd6',ink='#1f1622'){if(!LSET.sub)return;g.font='600 24px "EB Garamond"';const words=text.split(' '),lines=[];let cur='';
  for(const w of words){const t=cur?cur+' '+w:w;if(g.measureText(t).width>320&&cur){lines.push(cur);cur=w}else cur=t}lines.push(cur);
  let w=Math.max(...lines.map(s=>g.measureText(s).width))+28,h=lines.length*26+16,bx=clamp(x-w/2,12,VW-w-12),by=clamp(y-h,80,VH-h-90),tx=clamp(x,bx+20,bx+w-20);let tail=y-h>=80;for(const r of BUBR){if(bx<r.x+r.w+6&&bx+w+6>r.x&&by<r.y+r.h+8&&by+h+8>r.y){by=r.y-h-12;tail=false;if(by<10){by=r.y+r.h+12}}}BUBR.push({x:bx,y:by,w,h});
  g.fillStyle=bg;g.beginPath();g.roundRect(bx,by,w,h,14);g.fill();if(tail){g.beginPath();g.moveTo(tx-9,by+h-1);g.lineTo(tx+9,by+h-1);g.lineTo(tx,by+h+12);g.fill()}
  g.fillStyle=ink;g.textAlign='left';g.textBaseline='top';lines.forEach((s,i)=>g.fillText(s,bx+14,by+9+i*26));g.textBaseline='alphabetic'}
function drawHUD(){
  if(S.fade>0){g.fillStyle='rgba(0,0,0,'+Math.min(1,S.fade)+')';g.fillRect(0,0,VW,VH)}
  g.fillStyle='rgba(12,8,20,.72)';g.beginPath();g.roundRect(16,14,286,52,16);g.fill();
  if(S.form==='skel'){for(let i=0;i<5;i++){g.globalAlpha=i<S.bones?1:.22;drawBone(46+i*52,40,.85,i<S.bones);g.globalAlpha=1}}
  else{g.font='600 21px "EB Garamond"';g.textAlign='left';g.fillStyle='#e9dcc0';g.fillText('Tor hľadá Elu',34,47);g.font='600 18px "EB Garamond"';g.fillStyle='#e7b8d8';g.textAlign='right';g.fillText('hračky '+S.got+'/3',288,47)}
  g.fillStyle='rgba(12,8,20,.72)';g.beginPath();g.roundRect(16,72,286,S.midnight?52:118,16);g.fill();
  g.font='600 20px "EB Garamond"';g.textAlign='left';g.fillStyle='#ffe3a3';
  if(S.midnight)g.fillText(S.chase?'Uteč pred Tikom do zrkadla!':'Polnoc…',32,104);
  else{g.fillText('Rozbehni otcove hodiny',32,98);
    [['kyv','kyvadlo'],['tkey','kľúč na naťahovanie'],['w','závažie']].forEach(([id,n],i)=>{const ok=S.placed[id],y=122+i*22;g.font='600 19px "EB Garamond"';g.fillStyle=ok?'#9fe0a0':'#e9dcc0';g.fillText((ok?'✓ ':'○ ')+n,40,y)})}
  if(S.p.carry){g.fillStyle='rgba(12,8,20,.72)';const y=S.midnight?132:198;g.beginPath();g.roundRect(16,y,286,46,16);g.fill();drawItem(S.p.carry,48,y+23,1);g.font='600 19px "EB Garamond"';g.fillStyle='#e9dcc0';g.textAlign='left';g.fillText('Nesieš: '+NAMES[S.p.carry],78,y+29)}
  g.font='600 21px "EB Garamond"';g.textAlign='right';g.fillStyle='#e9dcc0';g.fillText('Dom 1 · Stará hodináreň',VW-22,40);
  g.font='600 17px "EB Garamond"';g.fillStyle='#a99bb8';g.fillText(muted?'zvuk vypnutý (M)':'M = zvuk',VW-22,60);g.fillStyle='#bfe0ff';g.fillText('◆ mesačné úlomky '+S.shards.filter(s=>!s.on).length+'/3',VW-22,80);
  if(S.roomT>0){g.globalAlpha=Math.min(1,S.roomT*2);g.font='700 26px "Cinzel Decorative",serif';g.textAlign='center';g.fillStyle='#f0e2bf';g.fillText(S.room,VW/2,52);g.globalAlpha=1}
  if(S.prompt){g.font='600 24px "EB Garamond"';const w=g.measureText(S.prompt).width+30,x=(S.p.x-S.cam)*Z,y=(S.p.y-S.camY)*Z+24;g.fillStyle='rgba(217,164,65,.92)';g.beginPath();g.roundRect(clamp(x-w/2,10,VW-w-10),y,w,34,17);g.fill();g.fillStyle='#1b1020';g.textAlign='center';g.fillText(S.prompt,clamp(x,w/2+10,VW-w/2-10),y+24)}
  if(S.hint){g.font='600 24px "EB Garamond"';const L=[];let cur='';for(const wd of S.hint.split(' ')){const t=cur?cur+' '+wd:wd;if(g.measureText(t).width>VW-160&&cur){L.push(cur);cur=wd}else cur=t}L.push(cur);
    const w=Math.max(...L.map(s=>g.measureText(s).width))+44,h=L.length*28+18;g.fillStyle='rgba(12,8,20,.85)';g.beginPath();g.roundRect(VW/2-w/2,VH-18-h,w,h,20);g.fill();g.fillStyle='#ffe3a3';g.textAlign='center';L.forEach((s,i)=>g.fillText(s,VW/2,VH-18-h+30+i*28))}
  BUBR.length=0;if(S.bubble&&S.scene==='play'){const p=S.p;bubble(S.bubble.text,(p.x-S.cam)*Z,(p.y-(p.mode==='pile'?80:108)-S.camY)*Z)}
  if(S.moon){const Z=zab('img/dom1/zaber-mesiac.webp');if(Z){g.save();g.globalAlpha=Math.min(1,(3.6-S.moon.t)*2,S.moon.t*2);g.drawImage(Z,VW/2-170,20,340,340*Z.naturalHeight/Z.naturalWidth);g.restore()}bubble('Mesiac: '+S.moon.text,VW/2,Z?400:200,'#dfe7ff','#1a2148')}
  if(S.tikMsg){const t=S.tik;bubble(S.tikMsg.text,(t.x-S.cam)*Z,(FY[t.f]+t.cy-172-S.camY)*Z,'#e9d6c0','#2a160c')}
  if(S.fade>0){g.fillStyle='rgba(0,0,0,'+Math.min(1,S.fade*2)+')';g.fillRect(0,0,VW,VH)}
}
function dial(cx,cy,R,hour,title,sub){
  g.fillStyle='rgba(5,3,10,.82)';g.fillRect(0,0,VW,VH);
  g.textAlign='center';g.fillStyle='#f0e2bf';g.font='700 30px "Cinzel Decorative",serif';g.fillText(title,VW/2,70);
  const ZD=zab(title==='Kukučkové hodiny'?'img/dom1/zaber-cifernik-kukucka.webp':'img/dom1/zaber-cifernik-otcove.webp');if(ZD){const d=(R+30)*2;g.drawImage(ZD,cx-d/2,cy-d/2,d,d)}else{
  g.fillStyle='#4a2a16';g.beginPath();g.arc(cx,cy,R+22,0,TAU);g.fill();g.fillStyle='#efe3c4';g.beginPath();g.arc(cx,cy,R,0,TAU);g.fill();
  g.fillStyle='#3a2414';g.font='600 40px "EB Garamond"';g.textBaseline='middle';for(let i=1;i<=12;i++){const a=i/12*TAU;g.fillText(i,cx+Math.sin(a)*(R-40),cy-Math.cos(a)*(R-40))}g.textBaseline='alphabetic'}
  g.strokeStyle='#2a1a10';g.lineCap='round';g.lineWidth=12;const a=hour/12*TAU;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.sin(a)*(R*.55),cy-Math.cos(a)*(R*.55));g.stroke();
  g.lineWidth=6;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx,cy-R*.8);g.stroke();g.lineCap='butt';g.fillStyle='#d9a441';g.beginPath();g.arc(cx,cy,12,0,TAU);g.fill();
  g.font='600 26px "EB Garamond"';g.fillStyle='#ffe3a3';g.fillText(sub,VW/2,VH-110);
  g.font='600 21px "EB Garamond"';g.fillStyle='#cdb9e6';g.fillText('← → otáčaj ručičkou (alebo ťukni na číslo)  ·  ↓ potvrdiť  ·  ↑ späť',VW/2,VH-70);}
function drawUI(){const u=S.ui;
  if(u.type==='dial'){dial(VW/2,330,220,u.hour,u.kind==='kuku'?'Kukučkové hodiny':'Otcove hodiny',u.kind==='kuku'?'Na koľko hodín nastaviť kukučku?':'Nastav polnoc – 12 hodín.');return}
  // fotka zväčšená
  g.fillStyle='rgba(5,3,10,.85)';g.fillRect(0,0,VW,VH);const x=VW/2-330,y=60,w=660,h=520;
  g.save();g.translate(VW/2,y+h/2);g.rotate(-.02);g.fillStyle='#efe2c6';g.fillRect(-w/2-18,-h/2-18,w+36,h+70);
  const ZF=zab('img/dom1/zaber-fotka.webp');if(ZF){g.save();g.beginPath();g.rect(-w/2,-h/2,w,h);g.clip();const s2=Math.max(w/ZF.naturalWidth,h/ZF.naturalHeight);g.drawImage(ZF,-ZF.naturalWidth*s2/2,-ZF.naturalHeight*s2/2,ZF.naturalWidth*s2,ZF.naturalHeight*s2);g.restore();
    {const cx=165,cy=-110,a=S.photoH/12*TAU;g.strokeStyle='#2a1a10';g.lineCap='round';g.lineWidth=7;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.sin(a)*30,cy-Math.cos(a)*30);g.stroke();g.lineWidth=4;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx,cy-46);g.stroke();g.lineCap='butt'}}
  else{const rg=g.createRadialGradient(0,0,40,0,0,420);rg.addColorStop(0,'#c9a06a');rg.addColorStop(1,'#5e4024');g.fillStyle=rg;g.fillRect(-w/2,-h/2,w,h);
  // na fotke: stojace hodiny, otec a chlapec (siluety)
  g.fillStyle='rgba(50,30,14,.85)';g.fillRect(90,-200,150,400);g.beginPath();g.moveTo(80,-200);g.lineTo(165,-250);g.lineTo(250,-200);g.fill();
  const cx=165,cy=-110;g.fillStyle='#f1e3c3';g.beginPath();g.arc(cx,cy,58,0,TAU);g.fill();g.strokeStyle='#3a2414';g.lineWidth=3;
  for(let i=0;i<12;i++){const a=i/12*TAU;g.beginPath();g.moveTo(cx+Math.sin(a)*46,cy-Math.cos(a)*46);g.lineTo(cx+Math.sin(a)*54,cy-Math.cos(a)*54);g.stroke()}
  g.lineCap='round';g.lineWidth=7;const a=S.photoH/12*TAU;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.sin(a)*30,cy-Math.cos(a)*30);g.stroke();g.lineWidth=4;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx,cy-46);g.stroke();g.lineCap='butt';
  g.fillStyle='rgba(50,30,14,.85)';g.beginPath();g.arc(-170,-120,42,0,TAU);g.fill();g.beginPath();g.roundRect(-232,-78,124,280,40);g.fill();g.beginPath();g.arc(-40,-10,30,0,TAU);g.fill();g.beginPath();g.roundRect(-82,20,84,180,28);g.fill();
  g.fillStyle='#2a3f8a';g.beginPath();g.moveTo(-40,28);g.lineTo(-58,18);g.lineTo(-58,38);g.fill();g.beginPath();g.moveTo(-40,28);g.lineTo(-22,18);g.lineTo(-22,38);g.fill()}
  g.fillStyle='#3a2414';g.font='italic 26px Georgia,serif';g.textAlign='center';g.fillText('Prvýkrát odbili o '+S.photoH+'. hodine – s Torom',0,h/2+38);
  g.restore();g.font='600 21px "EB Garamond"';g.fillStyle='#cdb9e6';g.textAlign='center';g.fillText('Stlač ľubovoľnú klávesu',VW/2,VH-24);}
function drawIntro(){const t=S.intro||0;g.fillStyle='#07050c';g.fillRect(0,0,VW,VH);{const Z=zab('img/dom1/zaber-uvod.webp');if(Z){zabCover(g,Z,Math.min(.5,t*.4));g.fillStyle='rgba(5,3,12,.35)';g.fillRect(0,0,VW,VH)}}g.textAlign='center';
  const L=[[0,'Tej noci nesvietil na nebi ani jeden mesiac.'],[1.4,'Malá Ela sa pozrela do starého zrkadla…'],[2.8,'…a Mesiac si ju vzal k sebe.'],[4.4,'Jej brat Tor sa zobudil na tichý plač zo zrkadla.']];
  g.font='600 33px "EB Garamond"';L.forEach(([t0,s],i)=>{if(t<t0)return;g.globalAlpha=clamp(t-t0,0,1);g.fillStyle='#e9dcc0';g.fillText(s,VW/2,240+i*56)});g.globalAlpha=1;
  if(t>5.6){g.font='600 24px "EB Garamond"';g.fillStyle='#ffe3a3';g.globalAlpha=.6+.4*Math.sin(S.time*3);g.fillText('Stlač ľubovoľnú klávesu',VW/2,VH-60);g.globalAlpha=1}}
function drawTitle(){houseCard(g,1,'Stará hodináreň',S.time)}
function drawMemory(){const m=S.mem;g.fillStyle='#0b0d24';g.fillRect(0,0,VW,VH);g.globalAlpha=clamp(m/1.2,0,1);const ZM=zab('img/dom1/zaber-spomienka.webp');if(ZM){zabCover(g,ZM,clamp(m/1.2,0,1));g.globalAlpha=clamp(m/1.2,0,1)}else{
  const cx=VW/2,cy=300,gr=g.createRadialGradient(cx,cy,10,cx,cy,260);gr.addColorStop(0,'#ffffff');gr.addColorStop(.3,'#9fc3ff');gr.addColorStop(1,'rgba(30,40,120,0)');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,260,0,TAU);g.fill();
  g.save();g.translate(cx,cy);g.rotate(m*.8);g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=3;for(let i=0;i<5;i++){g.beginPath();g.arc(0,0,40+i*36,i,i+3.6);g.stroke()}g.restore();
  const k=Math.max(.15,1-m/4);g.save();g.translate(cx,cy+90*k);if(!sprDraw(g,'boy','tor-otocka-2',0,40*k,false,1.4*k))sp('n:turn-1',0,0,K*1.4*k);g.restore()}g.globalAlpha=1;
  const L=[[1.2,90,'Tor skočil do zrkadla za Elou…','700 32px "Cinzel Decorative",serif'],[3.5,560,'Bol to ešte obyčajný chlapec s modrým motýlikom.','600 28px "EB Garamond"'],[5.5,600,'Za zrkadlom je zima. Ale Ela je niekde tam vnútri.','600 31px "EB Garamond"']];
  g.textAlign='center';for(const [t0,y,s,f] of L){if(m<t0)continue;g.globalAlpha=clamp(m-t0,0,1);g.font=f;g.fillStyle='#fff4dc';g.fillText(s,VW/2,y)}g.globalAlpha=1;
  if(m>7){g.fillStyle='rgba(20,10,40,.8)';g.beginPath();g.roundRect(VW/2-320,642,640,56,28);g.fill();g.font='600 25px "EB Garamond"';g.fillStyle='#ffe3a3';g.fillText('Koniec Domu 1 · Enter = Dom 2 · Esc = mapa',VW/2,678)}}
function render(){
  if(S.scene==='title'){drawTitle();return}
  if(S.scene==='wake'){drawIntro();return}
  if(S.scene==='memory'){drawMemory();return}
  if(!BG&&PI_.complete&&PI_.naturalWidth)buildBG();
  g.fillStyle='#07050c';g.fillRect(0,0,VW,VH);drawWorld();drawLight();if(!S._fg)S._fg=fgAuto(ROOMS.filter(r=>r[0]<4),FY);fgLayer(g,S._fg,S.cam,S.camY,Z,VW,VH);atmos(g,(S.p.x-S.cam)*Z,(S.p.y-70-S.camY)*Z,S.cam,S.camY,S.time,VW,VH);drawHUD();if(S.ui)drawUI();LUMI2MINI.draw(g);
}
function fit(){const s=Math.min(innerWidth/VW,innerHeight/VH);cv.style.width=VW*s+'px';cv.style.height=VH*s+'px'}
addEventListener('resize',fit);fit();
let last=performance.now();
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;if(S.shake>0)S.shake-=dt;update(dt);render();requestAnimationFrame(loop)}
requestAnimationFrame(loop);
window.LUMI2={get S(){return S},mid:()=>startMidnight()}; // pomôcka na ladenie
}

