// LUMI 2 – spoločný engine pre domy 2 až 10 (Tor ako kostlivec)
// Dom sa opisuje objektom H (pozri js/dom2.js) a spustí sa cez LUMI2E.run(H).
window.LUMI2E={run(H){
const cv=document.getElementById('c'),g=cv.getContext('2d');
const VW=1280,VH=720,Z=1.12,K=0.56,SLAB=24;
const W=H.W,WH=H.WH||1230,FY=H.FY,SEGS=H.SEGS,LADDERS=H.LADDERS||[],PASS=H.PASS||[];
const TAU=Math.PI*2,clamp=(v,a,b)=>v<a?a:v>b?b:v,rnd=(a,b)=>a+Math.random()*(b-a);
const img=s=>{const i=new Image();i.src=s;return i};
const TI=img('img/tor.webp'),PI_=img('img/props.webp');
// obrázky domu (od Groka); kým nie sú, kreslí sa dočasná grafika kódom
const IMG={};for(const [k,src] of Object.entries(H.images||{})){const i=img(src);i.onload=()=>{IMG[k]=i;BG=null};}

// ================= zvuk =================
let AC=null,muted=!!LSET.mute;const BUF={};
// zvuky a hudba od ElevenLabs (snd/), syntetické pípance zostávajú ako záloha
const SFILES=['s-jump','s-land','s-step','s-place','s-crash','s-wrong','s-whistle','s-whine','s-caw','s-roll','s-rattleup','s-toy','rattle','bonk','lever','secret','memory','bark','pick','shard','win','fail','bell','train','cuckoo','gong','chalk','ghost','mirror','jack','applause','squeak','sewing','ice','sand','door','organ'];
const MUS=new Audio('snd/hudba-dom'+H.n+'.mp3?v=2012f');MUS.loop=true;MUS.volume=.3*LSET.mus;MUS.preload='auto';
// hlas Tora v spomienke (ElevenLabs), len pre domy, ktoré ho majú
const VOICE=(H.voice||[2,3,4,5,6,7,8,9,10].includes(H.n))?new Audio(H.voice||'snd/hlas-dom'+H.n+'.mp3'):null;if(VOICE){VOICE.preload='auto';VOICE.volume=.95}
// hlášky postáv (ElevenLabs): presný text bubliny → súbor v snd/vo/
const VO=Object.assign({'Priadem a priadem a neviem prestať… Stratila som tri klbká. Kým ich nemám, kolovrat sa nezastaví.':'p1','Kolovrat stojí! Ihly odpočívajú. Ďakujem, kostlivček.':'p2','Chi-chi! Ďalšia minúta do zbierky!':'r1','Nieee! Moje minúty!':'r2','Kostlivec v mojej továrni? Utiekli mi tri hračky a stratila sa zlatá niť. Prines ich a niečo ti ušijem.':'h1','Chcem tvoje oči. Tie modré, sklenené.':'h2','Tor! Konečne si tu!':'e1','Mám ho! Strieborné kyvadlo!':'e2','Tor… ten piesok stačí len pre jedného.':'e3','Kryštál sa rozsvietil… a mreža sa zdvihla!':'e4','Poskladal som sa. Ešte raz!':'t1','Ela! Neboj sa, dostanem ťa domov.':'t2','Moje červené klbko! Ďakujem…':'p3','Zlaté! Už sa mi chce menej priasť…':'p4','Modré… to posledné. Konečne!':'p5','Toto mám pre teba. Strih na motýlik z modrého zamatu. Raz ho tu nechala jedna pani…':'p6','Aha, voľné minúty!':'r3','Daj mi svoj čas, kostlivček!':'r4','Tik-tak, mám ťa!':'r5','Chi-chi! Scenár je môj! Dám ho len inému šašovi!':'j1','Cha-cha! Kolega šašo! Tu máš, aj tak to čítať neviem!':'j2','Ty! Kostlivec! Potrebujem pomoc, inak predstavenie nezačne!':'d1','Masky ukradli, čo treba. Šošovka reflektora je hore na povrazisku, kľuka opony v podjavisku a scenár drží ten nezbedný šašo.':'d2','Všetko máme! Na miesta, predstavenie začína!':'d3','Masky, na javisko! Ukážte svoje tváre!':'d4','Výborne! Ešte dve veci.':'d5','Skvelé! Už len jedna!':'d6','Na kolená pred kráľom!':'k1','Tvoja tvár bude moja!':'k2','Búúú! Daj mi tvár!':'g1','Uuu, nová tvár!':'g2','Hm, dobre. Ešte tri.':'h3','Dobre. Ešte dve.':'h4','Šikovný kostlivec. Ešte jedna.':'h5','Všetko mám! Teraz sa porozprávame.':'h6','Stratená vec! Treba ju zašiť!':'h7','Stáť! Treba ťa premerať!':'f1','Ach, aké pekné kosti na šaty!':'f2','Ešte raz! Nevzdám sa.':'t3','Vezmi si ho. Len nech Ela nezamrzne.':'t4','Moje ruky… sú to kosti! …To nič. Ela, idem po teba.':'t5','Ela! Je tam dole v mesačnom odraze… mrzne a bledne!':'t6','Kosti… aspoň ruku môžem poslať tam, kam nedočiahnem.':'t7','Ak to Elu dostane domov… vezmi si ich.':'t8','Oči si vzal… ale modré svetlo v nich mi ostalo.':'t9','Mesačný piesok ma zohrial… zase som chlapec! Aspoň na chvíľu.':'t10','Ktože to chce za sestrou? Živý tu nevydrží. Dám ti cestu… ale tvoje teplo si nechám ja!':'m1'},H.vo||{});
let VOP=null;
function vo(text){const f=VO[text];if(!f||muted)return;if(VOP&&!VOP.ended&&!VOP.paused){if(VOP._f===f)return;VOP.pause()}
  VOP=new Audio(f.includes('/')?f:'snd/vo/'+f+'.mp3');VOP._f=f;VOP.volume=.95*Math.max(.3,LSET.sfx);MUS.volume=.12*LSET.mus;const back=()=>{MUS.volume=.3*LSET.mus};VOP.onended=back;VOP.play().catch(back)}
function audioInit(){if(AC)return;try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return}
  for(const n of ['tick1','tick2','gear',...(H.sounds||[])])fetch('img/'+n+'.mp3').then(r=>r.arrayBuffer()).then(b=>AC.decodeAudioData(b)).then(d=>BUF[n]=d).catch(()=>{});
  for(const n of SFILES)fetch('snd/'+n+'.mp3').then(r=>r.arrayBuffer()).then(b=>AC.decodeAudioData(b)).then(d=>BUF[n]=d).catch(()=>{});
  MUS.muted=muted;MUS.play().catch(()=>{})}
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
  hit(){noise(.3,.3,700);tone(220,.4,'sawtooth',.08,-150)},
  lever(){tone(180,.15,'square',.08,-60);noise(.2,.2,600,.05)},
  secret(){noise(.5,.2,300);[392,494,587,784].forEach((f,i)=>tone(f,.4,'sine',.08,0,.2+i*.1))},
  crash(){noise(.6,.45,300);tone(90,.6,'sawtooth',.12,-50)},
  wrong(){tone(300,.25,'square',.06,-120)},
  memory(){[262,330,392,523].forEach((f,i)=>tone(f,2.4,'sine',.07,0,i*.25))},
  whistle(){tone(1800,.5,'sine',.12,300);tone(2200,.35,'sine',.08,-200,.5)},
  bark(){noise(.12,.35,500);tone(260,.12,'sawtooth',.1,-80);noise(.12,.35,500,.22);tone(280,.12,'sawtooth',.1,-90,.22)},
  woof(){noise(.2,.4,350);tone(170,.25,'sawtooth',.12,-60)},
  whine(){tone(900,.6,'sine',.06,-300)},
  caw(){tone(700,.18,'sawtooth',.08,-300);tone(650,.2,'sawtooth',.07,-300,.22)},
  roll(){for(let i=0;i<6;i++)noise(.08,.12,250,i*.1)}
};
{const SMAP={jump:['s-jump',.5],land:['s-land',.55],step:['s-step',.32,0],place:['s-place',.55],crash:['s-crash',.6],wrong:['s-wrong',.5],whistle:['s-whistle',.5],whine:['s-whine',.5],caw:['s-caw',.45],roll:['s-roll',.45],rattleUp:['s-rattleup',.5],toy:['s-toy',.5],rattle:['rattle',.45],hit:['bonk',.6],lever:['lever',.45],secret:['secret',.4],memory:['memory',.6],bark:['bark',.6],woof:['bark',.6,.85],pick:['pick',.45],bone:['pick',.45,1.3]};
  for(const [k,[n,v,r]] of Object.entries(SMAP)){const syn=sfx[k];sfx[k]=()=>{if(BUF[n])play(n,v,r===0?.9+Math.random()*.2:(r||1));else syn()}}
  for(const n of SFILES)if(!sfx[n])sfx[n]=(v=.5,r=1)=>play(n,v,r)}

// ================= vstup =================
const keys={},pressed={};
function kd(k){if(!keys[k])pressed[k]=true;keys[k]=true;audioInit();if(AC&&AC.state==='suspended')AC.resume()}
function ku(k){keys[k]=false}
const MAP={ArrowLeft:'L',KeyA:'L',ArrowRight:'R',KeyD:'R',ArrowUp:'U',KeyW:'U',ArrowDown:'D',KeyS:'D',Space:'J',Enter:'E',KeyE:'D',KeyM:'M',Escape:'X'};
addEventListener('keydown',e=>{const k=MAP[e.code];if(k){kd(k);e.preventDefault()}});
addEventListener('keyup',e=>{const k=MAP[e.code];if(k)ku(k)});
cv.addEventListener('pointerdown',()=>kd('E'));cv.addEventListener('pointerup',()=>ku('E'));
for(const b of document.querySelectorAll('#touch button,#touch2 button')){const k=MAP[b.dataset.k];
  b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);b.classList.add('on');kd(k)});
  for(const ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,()=>{b.classList.remove('on');ku(k)})}
const tap=k=>{const v=pressed[k];pressed[k]=false;return v};
const anyTap=()=>['E','J','U','D','L','R'].some(k=>tap(k));

// ================= stav =================
let S;
function newState(){
  S={scene:'title',t:0,time:0,cut:0,bones:5,fly:[],got:0,falls:0,seen:{},open:{},done:{},
    toys:(H.toys||[]).map(t=>({...t,on:true})),items:(H.items||[]).map(i=>({...i})),
    p:{x:H.start.x,y:FY[H.start.f],f:H.start.f,vx:0,vy:0,face:'R',mode:'stand',mt:0,anim:0,turn:null,air:false,lad:null,pile:0,cool:0,bits:null,inv:0,carry:null},
    cp:{...H.start},bubble:null,hint:null,hintT:0,npc:null,room:'',roomT:0,fade:0,shake:0,mem:0,intro:0};
  S.cam=clamp(S.p.x-VW/Z/2,0,W-VW/Z);S.camY=clamp(S.p.y-VH/Z*.74,0,WH-VH/Z);
  S.shards=shardInit();S.h=H.init?H.init(E):{};
}
const say=(text,dur=3.2)=>{S.bubble={text,t:dur};vo(text)};
const npcSay=(text,x,f,dur=2.4,col)=>{S.npc={text,x,f,t:dur,col};vo(text)};
function hint(id,text,dur=7){if(S.seen[id]||S.cut)return;S.seen[id]=1;S.hint=text;S.hintT=dur}
function segOf(f,x){const ss=SEGS[f];let best=ss[0],bd=1e9;for(const s of ss){const d=x<s[0]?s[0]-x:x>s[1]?x-s[1]:0;if(d<bd){bd=d;best=s}}return best}
const roomAt=(f,x)=>H.ROOMS.find(r=>r[0]===f&&x>=r[1]&&x<r[2]);
// ================= mesačné úlomky (3 v každom dome, ostávajú zozbierané aj po odchode) =================
const SHK='lumi2.shards',shGet=()=>{try{return JSON.parse(localStorage.getItem(SHK))||{}}catch(e){return{}}};
function shardSpots(){if(H.shards)return H.shards;const R=H.ROOMS,n=R.length,out=[];
  for(const q of [.17,.5,.83]){let r=R[Math.min(n-1,Math.floor(n*q))];if(out.some(o=>o.r===r))r=R[Math.min(n-1,Math.floor(n*q)+1)];
    const [f,a,c]=r;let x=a+(c-a)*.62;const sg=segOf(f,x);x=clamp(x,sg[0]+50,sg[1]-50);out.push({f,x,r})}
  return out.map(({f,x})=>({f,x}))}
function shardInit(){const got=shGet()[H.n]||[];return shardSpots().map((s,i)=>({f:s.f,x:s.x,y:FY[s.f]-(s.h||150),i,on:!got.includes(i)}))}
function shardTake(sh){sh.on=false;const all=shGet(),a=all[H.n]||[];if(!a.includes(sh.i))a.push(sh.i);all[H.n]=a;try{localStorage.setItem(SHK,JSON.stringify(all))}catch(e){}
  const k=S.shards.filter(s=>!s.on).length;sfx.shard();say(k===3?'Všetky tri mesačné úlomky z tohto domu!':'Mesačný úlomok! ('+k+'/3)',2.6)}
function drawShard(x,y,t){g.save();g.translate(x,y+Math.sin(t*2+x)*4);g.rotate(Math.sin(t*1.3+x)*.2);g.shadowColor='#bfe0ff';g.shadowBlur=24;
  const gr=g.createLinearGradient(0,-22,0,22);gr.addColorStop(0,'#ffffff');gr.addColorStop(1,'#9cc4ff');g.fillStyle=gr;
  g.beginPath();g.moveTo(0,-24);g.lineTo(12,-4);g.lineTo(7,20);g.lineTo(-8,16);g.lineTo(-12,-6);g.closePath();g.fill();
  g.shadowBlur=0;g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.moveTo(-2,-18);g.lineTo(4,-4);g.lineTo(-4,8);g.closePath();g.fill();g.restore()}

// ================= rozpad na kôpku =================
function makeBits(){const fr=TOR['b:turn-1'],bits=[];for(let r=0;r<6;r++)for(let c=0;c<3;c++)bits.push({c,r,d:rnd(0,.18),dx:rnd(-60,60),dy:rnd(4,26),rot:rnd(-3.5,3.5)});return {fr,bits}}
function drawPile(p){const fr=TOR['b:pile'],k=1.05;g.drawImage(TI,fr[0],fr[1],fr[2],fr[3],p.x-fr[2]*k/2,p.y-fr[3]*k+6,fr[2]*k,fr[3]*k)}
function drawBits(p,t){const {fr,bits}=p.bits,sw=fr[2]/3,sh=fr[3]/6,pa=clamp((t-.72)/.28,0,1);
  if(pa<1){g.save();g.globalAlpha*=1-pa;for(const b of bits){const ti=clamp((t-b.d)/.82,0,1),x0=p.x+(b.c-1)*sw*K,y0=p.y-fr[3]*K+(b.r+.5)*sh*K,x1=p.x+b.dx,y1=p.y-b.dy;
    const x=x0+(x1-x0)*(1-(1-ti)**2),y=y0+(y1-y0)*ti*ti,bo=ti>.85?-Math.sin((ti-.85)/.15*Math.PI)*10:0;
    g.save();g.translate(x,y+bo);g.rotate(b.rot*ti);g.drawImage(TI,fr[0]+b.c*sw,fr[1]+b.r*sh,sw,sh,-sw*K/2,-sh*K/2,sw*K,sh*K);g.restore()}g.restore()}
  if(pa>0){g.save();g.globalAlpha*=pa;drawPile(p);g.restore()}}
const isBoy=()=>!!(H.boy&&H.boy(E));
const hidden=()=>{const p=S.p;return p.mode==='pile'||(p.mode==='collapse'&&p.mt>.3)||(p.mode==='assemble'&&p.mt<.45)};
const canTouch=()=>!['pile','dead','collapse'].includes(S.p.mode);
function dropCarry(){const p=S.p;if(!p.carry)return;S.items.push({id:p.carry,x:p.x+(p.face==='R'?-30:30),f:p.f});p.carry=null}
function collapse(){const p=S.p;dropCarry();if(isBoy()){p.mode='pile';p.mt=0;p.vx=0;p.pile=0;return}p.mode='collapse';p.mt=0;p.vx=0;p.bits=makeBits();p.pile=0;sfx.rattle()}
function assemble(){const p=S.p;if(isBoy()){p.mode='stand';p.mt=0;p.cool=.2;return}p.mode='assemble';p.mt=0;if(!p.bits)p.bits=makeBits();sfx.rattleUp()}
// zásah: kosť odletí (dá sa chytiť), bez kostí sa Tor rozpadne a vráti na kontrolný bod
function hurt(why,from){const p=S.p;if(p.inv>0||S.cut||['collapse','dead','assemble'].includes(p.mode)||S.scene!=='play')return false;
  if(p.mode==='pile'){p.mode='stand'}
  sfx.hit();S.falls++;const dir=from!=null?Math.sign(p.x-from)||1:(p.face==='R'?-1:1);dropCarry();
  if(isBoy()){if(S.bones>0){S.bones--;p.inv=1.6;p.vy=-260;p.air=true;p.knock=dir*260;say(why,2.2);return true}p.mode='dead';p.mt=0;say(why,2);return true}
  if(S.bones>0){S.bones--;const b={x:p.x,y:p.y-70,f:p.f,vx:dir*rnd(220,300),vy:-480,t:0};S.fly.push(b);p.inv=1.6;p.vy=-260;p.air=true;p.knock=dir*260;say(why+' Moja kosť! Chyť ju!',2.4);H.onBoneLost&&H.onBoneLost(E,b);return true}
  p.mode='dead';p.mt=0;p.bits=makeBits();sfx.rattle();say(why,2);return true}
function warp(f,x){const p=S.p;p.hv=0;p.f=f;p.x=x;p.y=FY[f];p.air=false;p.vy=0;p.lad=null;p.mode='stand';S.camY=clamp(p.y-VH/Z*.74,0,WH-VH/Z);S.cam=clamp(p.x-VW/Z/2,0,W-VW/Z)}
function respawn(){const p=S.p;warp(S.cp.f,S.cp.x);p.face='R';p.inv=1.2;S.bones=Math.max(S.bones,3);if(isBoy()){p.mode='stand';say('Ešte raz! Nevzdám sa.',2)}else{p.bits=makeBits();assemble();say('Poskladal som sa. Ešte raz!',2)}H.onRespawn&&H.onRespawn(E)}
function goPass(ps,side){const o=ps[side==='a'?'b':'a'],first=!S.open[ps.id];S.open[ps.id]=1;sfx.secret();S.fade=.5;
  setTimeout(()=>{warp(o.f,o.x);S.cp={f:o.f,x:o.x};if(first&&ps.msg)say(ps.msg,3)},180)}

// ================= interakcie (↓) =================
function nearThing(){
  const p=S.p,near=(o,r=60)=>o.f===p.f&&Math.abs(p.x-o.x)<r;
  const own=H.interact&&H.interact(E,near);if(own)return own;
  for(const ps of PASS)for(const side of ['a','b']){const e=ps[side];if(!near(e,30))continue;
    if(ps.lock&&ps.lock(E))return{label:ps[side==='a'?'la':'lb'],act:()=>say(ps.lockMsg||'Zatiaľ to nejde.',3)};
    return{label:ps[side==='a'?'la':'lb'],act:()=>goPass(ps,side)}}
  const it=S.items.find(i=>near(i,36));
  if(it&&p.carry)return{label:'↓ vymeniť za '+H.names[it.id],act:()=>{const old=p.carry;p.carry=it.id;it.id=old;sfx.pick()}};
  return null;
}

// ================= update =================
function update(dt){
  S.time+=dt;S.t+=dt;if(tap('M')){muted=!muted;LSET.mute=muted;try{localStorage.setItem('lumi2.set',JSON.stringify(LSET))}catch(e){}MUS.muted=muted;if(VOICE)VOICE.muted=muted;if(VOP)VOP.muted=muted}
  if(S.bubble&&(S.bubble.t-=dt)<=0)S.bubble=null;if(S.hintT>0&&(S.hintT-=dt)<=0)S.hint=null;if(S.npc&&(S.npc.t-=dt)<=0)S.npc=null;
  if(S.fade>0)S.fade-=dt;if(S.roomT>0)S.roomT-=dt;if(S.shake>0)S.shake-=dt;
  if(S.scene==='title'){if(tap('X')){LUMI2HUB.go(0);return}if(anyTap()){S.scene='intro';S.intro=0}return}
  if(S.scene==='intro'){S.intro+=dt;const last=H.intro[H.intro.length-1][0]+1.2;if(S.intro>last&&anyTap()){S.scene='play';H.onStart&&H.onStart(E)}return}
  if(S.scene==='memory'){S.mem+=dt;if(S.mem>H.memory.wait&&!S.saved){S.saved=1;LUMI2HUB.done(H.n)}
    if(S.mem>H.memory.wait){if(tap('X'))LUMI2HUB.go(0);else if(tap('E')||tap('J')||tap('R'))LUMI2HUB.go(H.next||0)}return}
  if(LUMI2MINI.active()){LUMI2MINI.update(dt,{keys,tap});return}
  if(tap('X')){S.paused=!S.paused}
  if(S.paused){if(tap('D')||tap('J')||tap('E'))LUMI2HUB.go(0);if(tap('U'))S.paused=false;return}
  if(S.ui){H.updUI&&H.updUI(E,dt);return}
  const p=S.p;
  if(S.cut){for(const k in pressed)pressed[k]=false;p.mt+=dt;p.anim+=dt;if(p.mode==='assemble'&&p.mt>=.7){p.mode='stand';p.mt=0}
    if(p.air){p.vy+=1700*dt;p.y+=p.vy*dt;if(p.y>=FY[p.f]){p.y=FY[p.f];p.air=false}}H.update&&H.update(E,dt);cams(dt);return}
  p.mt+=dt;p.anim+=dt;if(p.cool>0)p.cool-=dt;if(p.inv>0)p.inv-=dt;if(p.pose)p.pose.t-=dt;
  if(p.mode==='collapse'){if(p.mt>=.7){p.mode='pile';p.mt=0}}
  else if(p.mode==='dead'){if(p.mt>1.5&&!p.rs){p.rs=1;setTimeout(()=>{respawn();p.rs=0},300)}}
  else if(p.mode==='pile'){p.pile+=dt;if((p.mt>.5&&(tap('D')||tap('U')||tap('J')||keys.L||keys.R))||p.pile>6)assemble()}
  else if(p.mode==='assemble'){if(p.mt>=.7){p.mode='stand';p.mt=0;p.cool=.3}}
  else if(p.mode==='climb'){const L=p.lad;let dy=keys.U?-1:keys.D?1:0;p.y+=dy*170*dt;p.anim+=dy?dt:0;
    if(p.y<=FY[L.to]){p.y=FY[L.to];p.f=L.to;p.mode='stand';p.lad=null;p.lockU=true;pressed.U=false;S.cp={f:p.f,x:p.x}}
    else if(p.y>=FY[L.from]){p.y=FY[L.from];p.f=L.from;p.mode='stand';p.lad=null;pressed.D=false;p.cool=.3;S.cp={f:p.f,x:p.x}}}
  else move(dt);
  // lietajúce kosti
  for(const b of S.fly){b.t+=dt;if(b.held)continue;if(!b.land){b.vy+=1500*dt;const sg=segOf(b.f,b.x);b.x=clamp(b.x+b.vx*dt,sg[0],sg[1]);b.y+=b.vy*dt;
      if(b.y>=FY[b.f]-22){b.y=FY[b.f]-22;if(Math.abs(b.vy)>200){b.vy*=-.4;b.vx*=.6}else b.land=true}}
    if(b.t>.45&&b.f===p.f&&Math.abs(p.x-b.x)<40&&Math.abs(p.y-60-b.y)<90&&canTouch()){b.gone=true;S.bones=Math.min(5,S.bones+1);sfx.bone();if(!S.seen.fly1){S.seen.fly1=1;say('Mám ťa! Kosti treba držať pokope.',2.4)}}}
  S.fly=S.fly.filter(b=>!b.gone);
  for(const sh of S.shards)if(sh.on&&sh.f===p.f&&Math.abs(p.x-sh.x)<42&&Math.abs(p.y-62-sh.y)<64&&canTouch())shardTake(sh);
  // Eline veci (tajné bonusy)
  for(const t of S.toys)if(t.on&&t.f===p.f&&Math.abs(p.x-t.x)<36&&canTouch()){t.on=false;S.got++;sfx.toy();say((t.msg||'Elin '+t.n+'! Schovám ho pre ňu.')+' ('+S.got+'/'+S.toys.length+')',3)}
  // veci na zemi: Tor nesie vždy len jednu
  if(!p.carry&&canTouch()&&!(H.noPick&&H.noPick(E)))for(const it of S.items)if(it.f===p.f&&Math.abs(p.x-it.x)<34&&!it.fixed){p.carry=it.id;it.gone=true;sfx.pick();
    const msg=H.pickMsg&&H.pickMsg[it.id];if(msg&&!S.seen['it'+it.id]){S.seen['it'+it.id]=1;say(msg,3)}break}
  S.items=S.items.filter(i=>!i.gone);
  const rm=roomAt(p.f,p.x);if(rm&&rm[3]!==S.room){S.room=rm[3];S.roomT=2.2}
  H.update&&H.update(E,dt);cams(dt);
}
function cams(dt){const p=S.p,tx=clamp(p.x-VW/Z/2,0,W-VW/Z);S.cam+=(tx-S.cam)*Math.min(1,dt*5);const ty=clamp(p.y-VH/Z*.74,0,WH-VH/Z);S.camY+=(ty-S.camY)*Math.min(1,dt*4)}
function move(dt){
  const p=S.p;pressed.L=pressed.R=false;let dir=(keys.R?1:0)-(keys.L?1:0);if(p.lockU&&!keys.U)p.lockU=false;if(p.lockU)pressed.U=false;
  if(p.slow)dir*=p.slow;
  const lad=LADDERS.find(l=>!(l.off&&l.off(E))&&Math.abs(p.x-l.x)<34&&((l.from===p.f&&keys.U)||(l.to===p.f&&keys.D)));
  if(lad&&!p.air){p.mode='climb';p.lad=lad;p.x=lad.x;if(lad.to===p.f)p.y=FY[p.f]+4;p.vx=0;p.hv=0;p.anim=0;pressed.D=false;return}
  if(tap('D')&&!p.air&&p.cool<=0){const th=nearThing();if(th){th.act();return}collapse();if(isBoy())hint('crouch1','Prikrčený a ticho. Šípkou sa postavíš.');else hint('pile1','Kôpka vydrží iba chvíľu. Šípkou sa poskladáš skôr.');return}
  const nearLad=LADDERS.some(l=>Math.abs(p.x-l.x)<50&&l.from===p.f&&!(l.off&&l.off(E)));
  if(tap('J')||(tap('U')&&!nearLad))p.jb=.12;else if(p.jb>0)p.jb-=dt;
  if(p.jb>0&&!p.air){p.jb=0;p.vy=-((H.jumpV&&H.jumpV(E))||640);p.air=true;sfx.jump();dust(p.x,FY[p.f],4)}
  if(dir){const f=dir>0?'R':'L';if(f!==p.face){p.turn={from:p.face,t:0};p.face=f}}
  if(p.knock){p.x+=p.knock*dt;p.knock*=.9;if(Math.abs(p.knock)<20)p.knock=0}
  const sp_=(H.speed&&H.speed(E))||215,tv=dir*sp_,hv0=p.hv||0;if(dir&&Math.sign(dir)!==Math.sign(hv0)&&Math.abs(hv0)>120&&!p.air)dust(p.x,FY[p.f],2);else if(dir&&Math.abs(hv0)<25&&!p.air&&!p.sneak)dust(p.x-dir*12,FY[p.f],3);
  p.hv=hv0+clamp(tv-hv0,-(dir?1500:1900)*dt,(dir?1500:1900)*dt);if(!dir&&Math.abs(p.hv)<8)p.hv=0;
  const sg=segOf(p.f,p.x);let nx=clamp(p.x+p.hv*dt,sg[0],sg[1]);if(nx===sg[0]||nx===sg[1])p.hv=dir?p.hv:0;
  // zatvorené dvere (H.blocks): nedajú sa prejsť, kým nie sú otvorené
  for(const bl of H.blocks||[]){if(bl.f!==p.f||(bl.open&&bl.open(E)))continue;if(p.x<=bl.x&&nx>bl.x-18){nx=bl.x-18;p.hv=0;bump(bl)}else if(p.x>=bl.x&&nx<bl.x+18){nx=bl.x+18;p.hv=0;bump(bl)}}
  p.wd=(p.wd||0)+Math.abs(nx-p.x);p.x=nx;
  if(p.air){p.vy+=1700*dt;p.y+=p.vy*dt;if(p.y>=FY[p.f]){p.y=FY[p.f];p.air=false;p.sq=Math.min(.22,.08+Math.abs(p.vy)/5000);if(p.vy>500)dust(p.x,FY[p.f],6);p.vy=0;sfx.land()}}
  p.mode=p.air?'jump':(dir||Math.abs(p.hv)>40)?'walk':'stand';
  if(p.mode==='walk'){p.stepT=(p.stepT||0)+dt;if(p.stepT>.33){p.stepT=0;sfx.step()}}
  if(p.turn&&(p.turn.t+=dt)>.2)p.turn=null;
}
function bump(bl){if(!S.seen['bl'+bl.x+bl.f]||S.bumpT<S.time-4){S.seen['bl'+bl.x+bl.f]=1;S.bumpT=S.time;if(bl.msg)say(typeof bl.msg==='function'?bl.msg(E):bl.msg,2.8)}}
function finish(){S.scene='memory';S.mem=0;sfx.memory();if(VOICE)setTimeout(()=>{if(muted)return;MUS.volume=.1*LSET.mus;VOICE.onended=()=>{MUS.volume=.3*LSET.mus};VOICE.play().catch(()=>{})},1000)}

// ================= kreslenie =================
let BG=null;
function sp(n,x,y,k=K){const r=TOR[n];if(r)g.drawImage(TI,r[0],r[1],r[2],r[3],x-r[2]*k/2,y-r[3]*k,r[2]*k,r[3]*k)}
function prop(n,x,f,s){const r=PROPS[n];if(r)g.drawImage(PI_,r[0],r[1],r[2],r[3],x-r[2]*s/2,FY[f]-r[3]*s+2,r[2]*s,r[3]*s)}
// obrázok od Groka postavený na zem (x = stred, y = spodok), výška h; vráti false, ak ešte nie je
// Grokove pozadia miestností: map = {názov miestnosti: kľúč v H.images}; obrázok sa natiahne na miestnosť (široké sa delia na zrkadlené dlaždice)
function cover(b,im,x,y,w,h,ay=.6,flip=false){const s=Math.max(w/im.naturalWidth,h/im.naturalHeight),sw=w/s,sh=h/s;b.save();if(flip){b.translate(x+w,0);b.scale(-1,1);x=0}b.drawImage(im,(im.naturalWidth-sw)/2,(im.naturalHeight-sh)*ay,sw,sh,x,y,w,h);b.restore()}
function roomImg(b,r,map,dark=.12,hh=216){const [f,a,c,name]=r,k=map[name],im=k&&IMG[k];if(!im)return false;const top=FY[f]-hh,n=Math.max(1,Math.round((c-a)/1100));
  for(let i=0;i<n;i++)cover(b,im,a+(c-a)*i/n,top,(c-a)/n,hh,.62,i%2===1);if(dark){b.fillStyle='rgba(6,6,14,'+dark+')';b.fillRect(a,top,c-a,hh)}return true}
function roomBG(b,map,dark=.12,hh=216){let n0=0;for(const r of H.ROOMS){const [f,a,c,name]=r,k=map[name],im=k&&IMG[k];if(!im)continue;const top=FY[f]-hh,n=Math.max(1,Math.round((c-a)/1100));
  for(let i=0;i<n;i++)cover(b,im,a+(c-a)*i/n,top,(c-a)/n,hh,.62,i%2===1);if(dark){b.fillStyle='rgba(6,6,14,'+dark+')';b.fillRect(a,top,c-a,hh)}n0++}return n0}
function pic(k,x,y,h,flip=false,ctx=g){const i=IMG[k];if(!i)return false;const w=i.naturalWidth/i.naturalHeight*h;ctx.save();ctx.translate(x,y);if(flip)ctx.scale(-1,1);ctx.drawImage(i,-w/2,-h,w,h);ctx.restore();return true}
function drawBone(x,y,s=1,glow=true){g.save();g.translate(x,y);g.rotate(-.35);g.scale(s,s);if(glow){g.shadowColor='#ffe9a8';g.shadowBlur=18}
  g.fillStyle='#efe4c8';g.fillRect(-16,-4,32,8);for(const [a,b] of [[-17,-5],[-17,5],[17,-5],[17,5]]){g.beginPath();g.arc(a,b,6,0,TAU);g.fill()}g.restore()}
// tieň pod postavou a pružný pohyb (stlačenie pri dopade, natiahnutie vo výskoku, dýchanie v stoji)
function contactShadow(x,fy,h,r=34){const k=clamp(1-h/260,.25,1);g.save();g.globalAlpha=.42*k;const gr=g.createRadialGradient(x,fy-2,1,x,fy-2,r*k+6);gr.addColorStop(0,'rgba(0,0,0,.9)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.scale(1,.28);g.beginPath();g.arc(x,(fy-2)/.28,r*k+6,0,TAU);g.fill();g.restore()}
function squash(p){if(p.sq>0)p.sq=Math.max(0,p.sq-(1/60)*1.1);let sx=1,sy=1;
  if(p.air&&p.mode!=='climb'){const v=clamp(Math.abs(p.vy)/900,0,1);sy=1+.09*v;sx=1-.06*v}
  else if(p.sq>0){const k=Math.sin(Math.min(1,p.sq/.22)*Math.PI/2);sy=1-.5*p.sq*k;sx=1+.45*p.sq*k}
  else if(p.mode==='stand'||(p.mode!=='walk'&&p.mode!=='climb'&&p.mode!=='pile'))sy=1+.012*Math.sin(S.time*3.1);
  return [sx,sy]}
// celý dom ako jeden namaľovaný rez (ako v LUMI 1): H.house={k:kľúč v H.images, fy:[y podlahy 0..3 v obrázku], x:[ľavý,pravý okraj v obrázku]}
// obrázok sa po pásoch natiahne tak, aby namaľované podlahy sedeli presne na FY
// rebrík od Groka (prostredie/rebrik-drevo), skladaný po kusoch; pokazený rebrík má len spodok
const LADI=img('img/prostredie/rebrik-drevo.webp');
function ladderImg(l,top,bot){if(!LADI.complete||!LADI.naturalWidth)return false;const w=60,th=w*LADI.naturalHeight/LADI.naturalWidth,broken=l.off&&l.off(E),t0=broken?top+(bot-top)*.55:top;
  g.save();g.beginPath();g.rect(l.x-w,t0,w*2,bot-t0+4);g.clip();for(let y=bot+4-th;y>top-th;y-=th-4)g.drawImage(LADI,l.x-w/2,y,w,th);g.restore();return true}
function houseBG(b){const hs=H.house,im=hs&&IMG[hs.k];if(!im)return false;const iw=im.naturalWidth,ih=im.naturalHeight,fy=hs.fy,ix=hs.x||[0,iw];
  const pts=[];for(let i=fy.length-1;i>=0;i--)pts.push([fy[i],FY[i]]);
  const k0=(pts[1][1]-pts[0][1])/(pts[1][0]-pts[0][0]),kn=(pts[pts.length-1][1]-pts[pts.length-2][1])/(pts[pts.length-1][0]-pts[pts.length-2][0]);
  pts.unshift([0,pts[0][1]-pts[0][0]*k0]);const L=pts[pts.length-1];pts.push([ih,L[1]+(ih-L[0])*kn]);
  b.fillStyle=hs.sky||'#0b1226';b.fillRect(0,0,W,WH);
  for(let i=0;i<pts.length-1;i++){const [a0,b0]=pts[i],[a1,b1]=pts[i+1];if(a1<=a0)continue;b.drawImage(im,ix[0],a0,ix[1]-ix[0],a1-a0,0,b0,W,b1-b0+.7)}
  hs.draw&&hs.draw(E,b);return true}
// podlahy s hĺbkou (pohľad mierne zhora, ako v LUMI 1): doskový povrch nad čiarou podlahy a čelná doska pod ňou
const FLOORPAL={wood:['#4a3020','#8a6040','#3a2416','#b88a5a','#2a1a10'],stone:['#3a3a42','#6a6a76','#2a2a32','#9a9aa8','#1a1a20'],earth:['#3a2a1a','#6a4a2a','#2a1c10','#8a6a3a','#1a1008'],snow:['#8a9ab0','#e0eaf6','#5a6a80','#ffffff','#3a4458'],silver:['#4a5068','#9aa4c4','#30364a','#d0d8f0','#20242f']};
function floors3D(b,style){const D=20;for(let f=0;f<FY.length;f++){const st=(typeof style==='function'?style(f):style)||'wood',P=FLOORPAL[st]||FLOORPAL.wood,y=FY[f]+9;
  for(const [x0,x1] of SEGS[f]){const w=x1-x0;if(w<8)continue;
    // tieň na stene za podlahou
    let gr=b.createLinearGradient(0,y-D-26,0,y-D);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.35)');b.fillStyle=gr;b.fillRect(x0,y-D-26,w,26);
    // povrch (zadná hrana tmavšia, predná svetlejšia)
    gr=b.createLinearGradient(0,y-D,0,y);gr.addColorStop(0,P[0]);gr.addColorStop(1,P[1]);b.fillStyle=gr;b.fillRect(x0,y-D,w,D);
    if(st==='wood'||st==='silver'){b.strokeStyle='rgba(0,0,0,.28)';b.lineWidth=1.2;for(let x=x0+((x0*13)%38)+10;x<x1-4;x+=38){b.beginPath();b.moveTo(x+(x-1600)*.012,y-D);b.lineTo(x,y);b.stroke()}
      b.strokeStyle='rgba(0,0,0,.18)';b.beginPath();b.moveTo(x0,y-D*.5);b.lineTo(x1,y-D*.5);b.stroke()}
    if(st==='snow'){b.fillStyle='rgba(255,255,255,.6)';for(let x=x0+7;x<x1;x+=23)b.fillRect(x,y-D+((x*7)%D),2,2)}
    if(st==='earth'||st==='stone'){b.fillStyle='rgba(0,0,0,.22)';for(let x=x0+5;x<x1;x+=17){const yy=y-D+3+((x*11)%(D-6));b.beginPath();b.ellipse(x,yy,4+((x*3)%5),1.6,0,0,TAU);b.fill()}}
    // svetlá hrana vpredu a čelná doska
    b.fillStyle=P[3];b.globalAlpha=.55;b.fillRect(x0,y-1.5,w,2);b.globalAlpha=1;
    gr=b.createLinearGradient(0,y,0,y+SLAB);gr.addColorStop(0,P[2]);gr.addColorStop(1,P[4]);b.fillStyle=gr;b.fillRect(x0,y+.5,w,SLAB-5);
    b.fillStyle='rgba(255,255,255,.06)';b.fillRect(x0,y+3,w,2);
    // bočné hrany
    b.fillStyle='rgba(0,0,0,.35)';b.fillRect(x0,y-D,3,D+SLAB-5);b.fillRect(x1-3,y-D,3,D+SLAB-5)}}}
function drawTor(){const p=S.p;if(p.mode!=='climb'&&p.mode!=='dead')contactShadow(p.x,FY[p.f],Math.max(0,FY[p.f]-p.y));
  const [sx,sy]=squash(p),ln=p.mode==='walk'||p.mode==='jump'?clamp((p.hv||0)/215,-1,1)*.05:0;g.save();g.translate(p.x,p.y);g.rotate(ln);g.scale(sx,sy);g.translate(-p.x,-p.y);drawTor0();g.restore();drawDust()}
// prach pod nohami (doskok, odraz, prudká otočka)
const DUST=[];function dust(x,y,n){if(n>=3&&typeof fx==='function')fx('prach',x,y-18,{s:60+n*7,L:.42,a:.8});for(let i=0;i<n;i++)DUST.push({x:x+rnd(-14,14),y:y-2,vx:rnd(-70,70),vy:rnd(-50,-10),t:0,L:rnd(.35,.6),r:rnd(4,8)})}
function drawDust(){const dt=1/60;if(typeof fxDraw==='function')fxDraw(g,dt);for(let i=DUST.length-1;i>=0;i--){const d=DUST[i];d.t+=dt;if(d.t>d.L){DUST.splice(i,1);continue}d.x+=d.vx*dt;d.y+=d.vy*dt;d.vx*=.94;const a=1-d.t/d.L;g.fillStyle='rgba(220,205,180,'+(.35*a)+')';g.beginPath();g.arc(d.x,d.y,d.r*(1+d.t*2),0,TAU);g.fill()}}
function drawTor0(){const p=S.p;if(H.drawPlayer&&H.drawPlayer(E))return;
  g.save();if(p.inv>0&&p.mode!=='assemble')g.globalAlpha=.45+.45*Math.sin(S.time*30);
  if(p.mode==='collapse'||p.mode==='dead')drawBits(p,clamp(p.mt/.7,0,1));
  else if(p.mode==='assemble')drawBits(p,1-clamp(p.mt/.7,0,1));
  else if(p.mode==='pile'){drawPile(p);g.strokeStyle='rgba(240,220,170,.7)';g.lineWidth=4;g.beginPath();g.arc(p.x,p.y-120,12,-Math.PI/2,-Math.PI/2+TAU*(1-p.pile/6));g.stroke()}
  else if(p.mode==='climb'&&sprReady('kost')&&SPR.kost.fr['kost-rebrik-1'])sprDraw(g,'kost','kost-rebrik-'+(1+Math.floor(p.anim*9)%nfr('kost','kost-rebrik-')),p.x,p.y+4,false);
  else if(p.mode==='climb')sp('climb-'+(Math.floor(p.anim*8)%6),p.x,p.y+4);
  else if(p.turn){const seq=p.turn.from==='R'?[2,1,0]:[0,1,2];sp('b:turn-'+seq[Math.min(2,Math.floor(p.turn.t/.2*3))],p.x,p.y)}
  else if(p.inv>1.1&&p.knock&&sprReady('kost'))sprDraw(g,'kost','kost-zasah',p.x,p.y+3,p.face==='R')
  else if(p.pose&&p.pose.t>0&&sprReady('kost'))sprDraw(g,'kost',p.pose.k,p.x,p.y+3,p.face==='L')
  else if(p.mode==='walk'&&sprReady('kost')&&SPR.kost.fr['kost-chodza-1']){const b=p.carry?'kost-nesie-':'kost-chodza-',n=nfr('kost',b),ph=(p.wd||0)/17*n/8;SPRB.f=ph%1;SPRB.n=n;sprDraw(g,'kost',b+(1+Math.floor(ph)%n),p.x,p.y+3,p.face==='L')}
  else if(p.mode==='walk'&&p.carry&&sprReady('kost'))sprDraw(g,'kost','kost-nesie-'+(1+Math.floor(p.anim*8)%4),p.x,p.y+3,p.face==='L')
  else if(p.mode==='walk')sp('b:walk-'+p.face+'-'+(Math.floor(p.anim*12)%8),p.x,p.y);
  else if(p.mode==='jump'&&sprReady('kost'))sprDraw(g,'kost','kost-skok-'+(p.vy<-350?2:p.vy<-60?3:p.vy<250?4:5),p.x,p.y+3,p.face==='L')
  else if(p.mode==='jump'){g.translate(p.x,p.y);g.scale(1,p.vy<0?1.05:.97);sp('b:idle-'+p.face+'-0',0,0)}
  else if(sprReady('kost')&&SPR.kost.fr['kost-stoji-1'])sprDraw(g,'kost','kost-stoji-'+(1+Math.floor(S.time*5)%nfr('kost','kost-stoji-')),p.x,p.y+3,p.face==='L');
  else sp('b:idle-'+p.face+'-'+(Math.floor(p.anim*4)%4),p.x,p.y);
  g.restore();
  if(p.carry&&['stand','walk','jump'].includes(p.mode)){const x=p.x+(p.face==='R'?14:-14),y=p.y-50+Math.sin(p.anim*10)*1.2;g.save();g.shadowColor='#ffe3a3';g.shadowBlur=14;H.drawItem(E,p.carry,x,y,.8);g.restore()}}
function drawWorld(){
  const cam=S.cam,cy=S.camY;let sx=0,sy=0;if(S.shake>0){sx=rnd(-6,6)*S.shake;sy=rnd(-6,6)*S.shake}
  g.save();g.translate(sx,sy);g.scale(Z,Z);g.translate(-cam,-cy);
  if(!BG){BG=document.createElement('canvas');BG.width=W;BG.height=WH;const bx=BG.getContext('2d');if(!houseBG(bx)){H.buildBG(E,bx);if(H.floorStyle)floors3D(bx,H.floorStyle)}}
  g.drawImage(BG,cam,cy,VW/Z,VH/Z,cam,cy,VW/Z,VH/Z);
  for(const l of LADDERS){if(l.hide)continue;const top=FY[l.to]-6,bot=FY[l.from];if(ladderImg(l,top,bot))continue;g.fillStyle=l.col||'#6b4628';g.fillRect(l.x-26,top,7,bot-top);g.fillRect(l.x+19,top,7,bot-top);g.fillStyle=l.col2||'#8a5c34';
    const broken=l.off&&l.off(E);for(let y=top+14;y<bot;y+=26){if(broken&&y<top+(bot-top)*.55)continue;g.fillRect(l.x-22,y,44,6)}}
  for(const ps of PASS){if(!S.open[ps.id])continue;for(const e of [ps.a,ps.b]){g.fillStyle='rgba(255,230,160,'+(.35+.25*Math.sin(S.time*3+e.x))+')';g.beginPath();g.arc(e.x,FY[e.f]-150,4,0,TAU);g.fill()}}
  H.drawBack&&H.drawBack(E);
  for(const t of S.toys)if(t.on)H.drawToy(E,t,t.x,FY[t.f]-26+Math.sin(S.time*2+t.x)*3);
  for(const sh of S.shards)if(sh.on)drawShard(sh.x,sh.y,S.time);
  for(const b of S.fly)if(!b.held)drawBone(b.x,b.y,1,true);
  for(const it of S.items){g.save();g.shadowColor='#ffe3a3';g.shadowBlur=16;H.drawItem(E,it.id,it.x,FY[it.f]-24+(it.fixed?0:Math.sin(S.time*3+it.x)*3),1.2);g.restore()}
  H.drawActors&&H.drawActors(E,'back');drawTor();H.drawActors&&H.drawActors(E,'front');
  H.drawFront&&H.drawFront(E);
  const th=S.scene==='play'&&!S.cut&&canTouch()&&S.p.mode!=='climb'?nearThing():null;S.prompt=th?th.label:null;
  g.restore();
}
let LC=null;
function drawLight(){
  if(!LC){LC=document.createElement('canvas');LC.width=VW/2;LC.height=VH/2}
  const l=LC.getContext('2d'),cam=S.cam,cy=S.camY,s=.5*Z,p=S.p;
  l.globalCompositeOperation='source-over';l.clearRect(0,0,LC.width,LC.height);l.fillStyle=H.dark(E,p.f);l.fillRect(0,0,LC.width,LC.height);
  l.globalCompositeOperation='destination-out';
  const hole=(x,y,r,a=1)=>{const X=(x-cam)*s,Y=(y-cy)*s;if(X<-r||X>LC.width+r||Y<-r||Y>LC.height+r)return;const gr=l.createRadialGradient(X,Y,0,X,Y,r*s);gr.addColorStop(0,'rgba(0,0,0,'+a+')');gr.addColorStop(1,'rgba(0,0,0,0)');l.fillStyle=gr;l.fillRect(0,0,LC.width,LC.height)};
  hole(p.x,p.y-70,p.f===0?280:360,.95);
  for(const b of S.fly)hole(b.x,b.y,90,.5);for(const it of S.items)hole(it.x,FY[it.f]-24,90,.55);for(const t of S.toys)if(t.on)hole(t.x,FY[t.f]-26,70,.5);for(const sh of S.shards)if(sh.on)hole(sh.x,sh.y,80,.55);
  H.lights&&H.lights(E,hole);
  g.save();g.globalAlpha=H.lightK||.72;g.drawImage(LC,0,0,VW,VH);g.restore();
  if(H.fg!==false&&typeof fgLayer==='function'){if(!H._fg){if(H.fgHouse&&typeof fgAuto2==='function'){fgHouse(H.n,H.fgHouse);H._fg=fgAuto2(H.ROOMS,FY,H.n,H.fgHouse)}else H._fg=Array.isArray(H.fg)?H.fg:fgAuto(H.ROOMS,FY,H.fgSet)}fgLayer(g,H._fg,cam,cy,Z,VW,VH)}
  if(typeof atmos==='function')atmos(g,(p.x-cam)*Z,(p.y-70-cy)*Z,cam,cy,S.time,VW,VH);
}
const BUBR=[];function bubble(text,x,y,bg='#f6ecd6',ink='#1f1622'){if(!LSET.sub)return;g.font='600 24px "EB Garamond"';const words=text.split(' '),lines=[];let cur='';
  for(const w of words){const t=cur?cur+' '+w:w;if(g.measureText(t).width>320&&cur){lines.push(cur);cur=w}else cur=t}lines.push(cur);
  let w=Math.max(...lines.map(s=>g.measureText(s).width))+28,h=lines.length*26+16,bx=clamp(x-w/2,12,VW-w-12),by=clamp(y-h,80,VH-h-90),tx=clamp(x,bx+20,bx+w-20);let tail=y-h>=80;for(const r of BUBR){if(bx<r.x+r.w+6&&bx+w+6>r.x&&by<r.y+r.h+8&&by+h+8>r.y){by=r.y-h-12;tail=false;if(by<10){by=r.y+r.h+12}}}BUBR.push({x:bx,y:by,w,h});
  g.fillStyle=bg;g.beginPath();g.roundRect(bx,by,w,h,14);g.fill();if(tail){g.beginPath();g.moveTo(tx-9,by+h-1);g.lineTo(tx+9,by+h-1);g.lineTo(tx,by+h+12);g.fill()}
  g.fillStyle=ink;g.textAlign='left';g.textBaseline='top';lines.forEach((s,i)=>g.fillText(s,bx+14,by+9+i*26));g.textBaseline='alphabetic'}
function drawHeart(x,y,on){g.save();g.translate(x,y);g.fillStyle=on?'#ff6b7a':'#6a4a5a';g.beginPath();g.moveTo(0,10);g.bezierCurveTo(-22,-6,-12,-22,0,-10);g.bezierCurveTo(12,-22,22,-6,0,10);g.fill();g.restore()}
function drawHUD(){
  g.fillStyle='rgba(12,8,20,.72)';g.beginPath();g.roundRect(16,14,286,52,16);g.fill();
  for(let i=0;i<5;i++){g.globalAlpha=i<S.bones?1:.22;if(isBoy())drawHeart(46+i*52,40,i<S.bones);else drawBone(46+i*52,40,.85,i<S.bones);g.globalAlpha=1}
  const goals=H.goals(E);g.fillStyle='rgba(12,8,20,.72)';g.beginPath();g.roundRect(16,72,286,46+goals.list.length*22,16);g.fill();
  g.font='600 20px "EB Garamond"';g.textAlign='left';g.fillStyle='#ffe3a3';g.fillText(goals.title,32,98);
  goals.list.forEach(([ok,n],i)=>{g.font='600 19px "EB Garamond"';g.fillStyle=ok?'#9fe0a0':'#e9dcc0';g.fillText((ok?'✓ ':'○ ')+n,40,122+i*22)});
  let y=124+goals.list.length*22;
  if(S.p.carry){g.fillStyle='rgba(12,8,20,.72)';g.beginPath();g.roundRect(16,y,286,46,16);g.fill();H.drawItem(E,S.p.carry,48,y+23,.9);g.font='600 19px "EB Garamond"';g.fillStyle='#e9dcc0';g.textAlign='left';g.fillText('Nesieš: '+H.names[S.p.carry],78,y+29)}
  g.font='600 21px "EB Garamond"';g.textAlign='right';g.fillStyle='#e9dcc0';g.fillText('Dom '+H.n+' · '+H.name,VW-22,40);
  g.font='600 17px "EB Garamond"';g.fillStyle='#a99bb8';g.fillText((muted?'zvuk vypnutý (M)':'M = zvuk')+' · Esc = pauza',VW-22,60);
  if(S.toys.length){g.fillStyle='#e7b8d8';g.fillText('Eline veci '+S.got+'/'+S.toys.length,VW-22,80)}
  g.fillStyle='#bfe0ff';g.fillText('◆ mesačné úlomky '+S.shards.filter(s=>!s.on).length+'/3',VW-22,S.toys.length?100:80);
  if(S.roomT>0){g.globalAlpha=Math.min(1,S.roomT*2);g.font='700 26px "Cinzel Decorative",serif';g.textAlign='center';g.fillStyle='#f0e2bf';g.fillText(S.room,VW/2,52);g.globalAlpha=1}
  if(S.prompt){g.font='600 24px "EB Garamond"';const w=g.measureText(S.prompt).width+30,x=(S.p.x-S.cam)*Z,yy=(S.p.y-S.camY)*Z+24;g.fillStyle='rgba(217,164,65,.92)';g.beginPath();g.roundRect(clamp(x-w/2,10,VW-w-10),yy,w,34,17);g.fill();g.fillStyle='#1b1020';g.textAlign='center';g.fillText(S.prompt,clamp(x,w/2+10,VW-w/2-10),yy+24)}
  if(S.hint){g.font='600 24px "EB Garamond"';const L=[];let cur='';for(const wd of S.hint.split(' ')){const t=cur?cur+' '+wd:wd;if(g.measureText(t).width>VW-160&&cur){L.push(cur);cur=wd}else cur=t}L.push(cur);
    const w=Math.max(...L.map(s=>g.measureText(s).width))+44,h=L.length*28+18;g.fillStyle='rgba(12,8,20,.85)';g.beginPath();g.roundRect(VW/2-w/2,VH-18-h,w,h,20);g.fill();g.fillStyle='#ffe3a3';g.textAlign='center';L.forEach((s,i)=>g.fillText(s,VW/2,VH-18-h+30+i*28))}
  BUBR.length=0;if(S.bubble){const p=S.p;bubble(S.bubble.text,(p.x-S.cam)*Z,(p.y-(p.mode==='pile'?80:108)-S.camY)*Z)}
  if(S.npc){const n=S.npc;bubble(n.text,(n.x-S.cam)*Z,(FY[n.f]-(n.h||200)-S.camY)*Z,n.col||'#e9d6c0','#2a160c')}
  if(S.fade>0){g.fillStyle='rgba(0,0,0,'+Math.min(1,S.fade*2)+')';g.fillRect(0,0,VW,VH)}
  if(S.paused){g.fillStyle='rgba(5,3,10,.8)';g.fillRect(0,0,VW,VH);g.textAlign='center';g.fillStyle='#f0e2bf';g.font='700 40px "Cinzel Decorative",serif';g.fillText('Pauza',VW/2,300);
    g.font='600 26px "EB Garamond"';g.fillStyle='#ffe3a3';g.fillText('↓ alebo Enter = späť na mapu domov',VW/2,370);g.fillText('Esc alebo ↑ = hrať ďalej',VW/2,410)}
}
function drawTitle(){g.fillStyle='#07050c';g.fillRect(0,0,VW,VH);H.drawTitle&&H.drawTitle(E);
  g.textAlign='center';g.fillStyle='#f0e2bf';g.font='700 64px "Cinzel Decorative",serif';g.fillText('LUMI 2',VW/2,120);g.font='600 31px "EB Garamond"';g.fillStyle='#cdb9e6';g.fillText('Dom '+H.n+' · '+H.name,VW/2,162);
  g.font='600 26px "EB Garamond"';g.fillStyle='#ffe3a3';g.globalAlpha=.6+.4*Math.sin(S.time*3);g.fillText('Klikni alebo stlač medzerník',VW/2,VH-60);g.globalAlpha=1;
  g.font='600 18px "EB Garamond"';g.fillStyle='#8f82a3';g.fillText('Prototyp – grafika je zatiaľ dočasná · Esc = mapa domov',VW/2,VH-26)}
function drawIntro(){const t=S.intro;g.fillStyle='#07050c';g.fillRect(0,0,VW,VH);g.textAlign='center';g.font='600 33px "EB Garamond"';
  H.intro.forEach(([t0,s],i)=>{if(t<t0)return;g.globalAlpha=clamp(t-t0,0,1);g.fillStyle='#e9dcc0';g.fillText(s,VW/2,220+i*56)});g.globalAlpha=1;
  if(t>H.intro[H.intro.length-1][0]+1.2){g.font='600 24px "EB Garamond"';g.fillStyle='#ffe3a3';g.globalAlpha=.6+.4*Math.sin(S.time*3);g.fillText('Stlač ľubovoľnú klávesu',VW/2,VH-60);g.globalAlpha=1}}
function drawMemory(){const m=S.mem;g.fillStyle='#120d1c';g.fillRect(0,0,VW,VH);g.globalAlpha=clamp(m/1.2,0,1);
  if(!pic('memory',VW/2,600,460))H.memory.draw(E,m);g.globalAlpha=1;
  const vg=g.createRadialGradient(VW/2,VH/2,200,VW/2,VH/2,760);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(10,6,20,.9)');g.fillStyle=vg;g.fillRect(0,0,VW,VH);
  g.textAlign='center';for(const [t0,y,s,f] of H.memory.lines){if(m<t0)continue;g.globalAlpha=clamp(m-t0,0,1);g.font=f;g.fillStyle='#fff4dc';g.fillText(s,VW/2,y)}g.globalAlpha=1;
  if(m>H.memory.wait){g.fillStyle='rgba(20,10,40,.85)';g.beginPath();g.roundRect(VW/2-340,642,680,56,28);g.fill();g.font='600 25px "EB Garamond"';g.fillStyle='#ffe3a3';
    g.fillText('Koniec Domu '+H.n+' · Eline veci: '+S.got+'/'+S.toys.length+' · ◆ '+S.shards.filter(s=>!s.on).length+'/3 · Enter = '+(H.next?'Dom '+H.next:'mapa')+' · Esc = mapa',VW/2,678)}}
function render(){
  if(S.scene==='title'){drawTitle();return}
  if(S.scene==='intro'){drawIntro();return}
  if(S.scene==='memory'){drawMemory();return}
  g.fillStyle='#07050c';g.fillRect(0,0,VW,VH);drawWorld();drawLight();drawHUD();if(S.ui&&H.drawUI)H.drawUI(E);LUMI2MINI.draw(g);
}
const mini=(onWin,extra)=>LUMI2MINI.house(H.n,onWin,{play:(n,v,r)=>play(n,v||.5,r||1),tone},extra);
const E={get S(){return S},resetBG:()=>{BG=null},mini,cover,roomBG,roomImg,g,H,VW,VH,Z,K,W,WH,FY,SEGS,SLAB,TAU,clamp,rnd,sfx,tone,noise,play,keys,tap,anyTap,pressed,IMG,
  say,npcSay,hint,hurt,collapse,assemble,hidden,canTouch,warp,dropCarry,segOf,sp,prop,pic,drawBone,bubble,finish,
  get PI(){return PI_},get TI(){return TI}};
newState();
function fit(){const s=Math.min(innerWidth/VW,innerHeight/VH);cv.style.width=VW*s+'px';cv.style.height=VH*s+'px'}
addEventListener('resize',fit);fit();
let last=performance.now();
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;update(dt);render();requestAnimationFrame(loop)}
requestAnimationFrame(loop);
window.LUMI2={get S(){return S},E};
}};
