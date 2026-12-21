// LUMI 2 · Dom 1 · Otcov dom ako prierez (LUMI 1): poschodia, schody, dvere do miestností, Tik hliadkuje po celom dome
{
const cv=document.getElementById('c');let g=cv.getContext('2d');
const VW=1280,VH=720,TAU=Math.PI*2,clamp=(v,a,b)=>v<a?a:v>b?b:v,rnd=(a,b)=>a+Math.random()*(b-a);
const img=s=>{const i=new Image();i.src=s;return i};
const LOOKB=[1052,92,212,38];             // tlačidlo Rozhliadnuť sa
const SHK='lumi2.shards',shGet=()=>{try{return JSON.parse(localStorage.getItem(SHK))||{}}catch(e){return{}}};
const V='?v=2012r',V2='?v=2101p';

// ================= zvuk =================
let AC=null,muted=!!LSET.mute;const BUF={};
const SFILES=['s-jump','s-land','s-step','s-place','s-crash','s-wrong','bonk','lever','secret','memory','pick','shard','cuckoo','gong','door','mirror',
  'h-srdce','h-vrzanie','h-pad','h-lak','tik-krok','tik-strojcek','tik-natiahnutie','h-chichot','h-chrapot','h-kuku'];
const MUSL=['snd/hudba-dom1-pokoj-1.mp3?v=2101z','snd/hudba-dom1-pokoj-2.mp3?v=2101z'];let MUSI=Math.random()<.5?0:1;const MUS=new Audio(MUSL[MUSI]);MUS.loop=false;MUS.addEventListener('ended',()=>{MUSI=(MUSI+1)%MUSL.length;MUS.src=MUSL[MUSI];MUS.play().catch(()=>{})});MUS.volume=.3*LSET.mus;MUS.preload='auto';
const MUT=new Audio('snd/hudba-dom1-napatie.mp3?v=2101z');MUT.loop=true;MUT.volume=0;MUT.preload='auto';let TENS=0;
function audioInit(){if(AC)return;try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return}
  for(const n of ['tick1','tick2','gear'])fetch('img/'+n+'.mp3').then(r=>r.arrayBuffer()).then(b=>AC.decodeAudioData(b)).then(d=>BUF[n]=d).catch(()=>{});
  for(const n of SFILES)fetch('snd/'+n+'.mp3'+V).then(r=>r.arrayBuffer()).then(b=>AC.decodeAudioData(b)).then(d=>BUF[n]=d).catch(()=>{});
  TA.lp=AC.createBiquadFilter();TA.lp.type='lowpass';TA.lp.frequency.value=2000;TA.g=AC.createGain();TA.g.gain.value=0;TA.lg=AC.createGain();TA.lg.gain.value=0;TA.lg.connect(TA.lp);TA.lp.connect(TA.g).connect(AC.destination);
  MUS.muted=muted;MUS.play().catch(()=>{});MUT.muted=muted;MUT.play().catch(()=>{})}
// Tikove zvuky (Grok zvuky/): idú cez vlastnú cestu s útlmom podľa vzdialenosti a tlmením (dolná prepusť), keď je v inej izbe
const TA={};
function tikPlay(n,vol=1,rate=1){if(!AC||muted||!BUF[n]||!TA.lp)return;const s=AC.createBufferSource(),v=AC.createGain();s.buffer=BUF[n];s.playbackRate.value=rate;v.gain.value=vol*LSET.sfx;s.connect(v).connect(TA.lp);s.start()}
const tikWind=()=>tikPlay('tik-natiahnutie',.55,.97+Math.random()*.06);
function tikAudio(dt){if(!AC||!TA.lp)return;const t=S.tik,now=AC.currentTime;t.mvT=Math.max(0,(t.mvT||0)-dt);
  if(!TA.loop&&BUF['tik-strojcek']){const s=AC.createBufferSource();s.buffer=BUF['tik-strojcek'];s.loop=true;s.connect(TA.lg);s.start();TA.loop=s}
  const d=tikDoorDist(),att=S.scene==='play'&&d<1200?Math.pow(1-d/1200,1.6):0,same=t.sc===S.sc,room=same&&roomAt(t.sc,t.f,t.x)===roomName();
  TA.g.gain.setTargetAtTime(att*(same?1:.55),now,.15);TA.lp.frequency.setTargetAtTime(room?9000:(same?1800:650),now,.25);
  TA.lg.gain.setTargetAtTime(muted?0:(t.mvT>0?.2:0)*LSET.sfx,now,.25)}
function play(n,vol=1,rate=1){if(!AC||muted||!BUF[n])return false;const s=AC.createBufferSource(),v=AC.createGain();s.buffer=BUF[n];s.playbackRate.value=rate;v.gain.value=vol*LSET.sfx;s.connect(v).connect(AC.destination);s.start();return true}
function tone(f,d,type='sine',vol=.15,slide=0,delay=0){if(!AC||muted)return;vol*=LSET.sfx;const t=AC.currentTime+delay,o=AC.createOscillator(),v=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,f+slide),t+d);v.gain.setValueAtTime(vol,t);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v).connect(AC.destination);o.start(t);o.stop(t+d+.02)}
const sfx={
  jump:()=>play('s-jump',.4)||tone(300,.18,'triangle',.08,240),land:()=>play('s-land',.45),step:()=>play('s-step',.22,.9+Math.random()*.2),
  pick:()=>play('pick',.45)||tone(620,.15,'triangle',.1),place:()=>play('s-place',.5),crash:()=>play('s-crash',.7),wrong:()=>play('s-wrong',.45),
  hit:()=>play('bonk',.6),lever:()=>play('lever',.45),secret:()=>play('secret',.4),memory:()=>play('memory',.6),
  kuku:()=>play('cuckoo',.5),bong:i=>setTimeout(()=>play('gong',.5)||tone(196,1.6,'sine',.16),i*650),
  tik:()=>tikPlay('tik-krok',.5,.96+Math.random()*.08),sting:()=>play('h-lak',.65),creak:()=>play('h-vrzanie',.45)};

// ================= vstup =================
const keys={},pressed={};
function kd(k){if(!keys[k])pressed[k]=true;keys[k]=true;audioInit();if(AC&&AC.state==='suspended')AC.resume()}
function ku(k){keys[k]=false}
const MAP={ArrowLeft:'L',KeyA:'L',ArrowRight:'R',KeyD:'R',ArrowUp:'U',KeyW:'U',ArrowDown:'D',KeyS:'D',Space:'J',Enter:'E',KeyE:'D',KeyM:'M',Escape:'X',Tab:'M',KeyN:'N'};
addEventListener('keydown',e=>{const k=MAP[e.code];if(k){kd(k);e.preventDefault()}});
addEventListener('keyup',e=>{const k=MAP[e.code];if(k)ku(k)});
cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*VW,y=(e.clientY-r.top)/r.height*VH;if(S&&S.scene==='play'&&!S.ui&&x>LOOKB[0]&&x<LOOKB[0]+LOOKB[2]&&y>LOOKB[1]&&y<LOOKB[1]+LOOKB[3]){pressed.M=true;return}kd('E');ptr(e)});cv.addEventListener('pointerup',()=>ku('E'));
for(const b of document.querySelectorAll('#touch button,#touch2 button')){const k=MAP[b.dataset.k];
  b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);b.classList.add('on');kd(k)});
  for(const ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,()=>{b.classList.remove('on');ku(k)})}
const tap=k=>{const v=pressed[k];pressed[k]=false;return v};
const anyTap=()=>['E','J','U','D','L','R'].some(k=>tap(k));
function ptr(e){if(!S||!S.ui||S.ui.type!=='dial')return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*VW,y=(e.clientY-r.top)/r.height*VH;
  const dx=x-DC.x,dy=y-DC.y;if(Math.hypot(dx,dy)<DC.r+20){let h=Math.round(Math.atan2(dx,-dy)/TAU*12);if(h<=0)h+=12;S.ui.hour=h;tone(900,.04,'square',.04)}else if(y>560)pressed.D=true}

function musMix(dt){let want=0;const t=S.tik,p=S.p;
  if(S.scene==='play'){if(S.caught||S.chase||t.state==='chase')want=1;else if(t.state==='search')want=.75;
    else if(t.sc===S.sc&&t.f===p.f&&awake(t)){const d=Math.abs(t.x-p.x)/SCN.vs;want=Math.max(t.sus*.9,d<800?.2+.45*(1-d/800):0)}
    else if(awake(t)&&tikDoorDist()<500)want=.35;
    if(S.hb>.1)want=Math.max(want,.5+S.hb*.4)}
  TENS+=(want-TENS)*Math.min(1,dt*(want>TENS?1.6:.5));const base=.3*LSET.mus;MUS.volume=Math.max(0,base*(1-.85*TENS));MUT.volume=Math.max(0,Math.min(1,base*1.1*TENS));MUS.muted=MUT.muted=muted}

// ================= obrázky =================
const V3='?v=2102a';const BGI={H:img('img/dom1/prierez-dom.webp'+V3),B:img('img/dom1/prierez-pivnica.webp'+V3)},PENDI=img('img/dom1/pivnica-kyvadlo.webp'+V2),ULOM=img('img/efekty/ulomok.webp');
const P1={};for(const k of ['lampa-olejova-zhasnuta','kukucka-1','kukucka-2','kukucka-3','zrkadlo-svietiace','kyvadlo','zavazie','maly-klucik','zosit-ela','zaves','kriedova-sipka','rucicka',
  'padacie-dvierka-zatvorene','padacie-dvierka-otvorene'])P1[k]=img('img/dom1/prop-'+k+'.webp'+V);
const ok=i=>i&&i.complete&&i.naturalWidth>0;
function pim(k,x,bot,h,flip=false,a=1){const i=P1[k];if(!ok(i))return false;const w=i.naturalWidth*h/i.naturalHeight;g.save();g.globalAlpha*=a;if(flip){g.translate(x,0);g.scale(-1,1);x=0}g.drawImage(i,x-w/2,bot-h,w,h);g.restore();return true}
const ITEMS={kluc:['maly-klucik',30,'kľúčik'],kyv:['kyvadlo',56,'kyvadlo'],ruc:['rucicka',44,'ručička'],zav:['zavazie',46,'závažie'],zosit:['zosit-ela',40,'Elin zošit']};
// ikony predmetov od Groka (PRIORITA 15 D), inak prop
const IKO={kluc:'klucik',kyv:'kyvadlo',ruc:'rucicka',zav:'zavazie',zosit:'zosit'};for(const k in IKO)P1['ik-'+k]=img('img/dom1/ikona-'+IKO[k]+'.webp?v=2101t');
function drawItem(id,x,y,s=1,ik=false){const it=ITEMS[id];if(!it)return;if(ik&&pim('ik-'+id,x,y+22*s,44*s))return;pim(it[0],x,y+it[1]*s/2,it[1]*s)}

// ================= dom: dva prierezy =================
// H = dom nad zemou (dom1-prierez, 1600×900): 0 prízemie, 1 poschodie, 2 povala
// B = pivnica (dom1-pivnica-prierez, 1600×900): 1 horná pivnica (B1), 0 hlboká krypta (B2)
// ladders: x0 dole, x1 hore (schody šikmo, rebrík rovno); walls: stĺpy [x0,x1,poschodie] – prejsť sa dá len pri podlahe (otvorom)
const CLOCK=692,KUKU=528,HATCH=345,MIRX=1036,LAMPX=436,ZOSX=1180,PEND={x:765,py:182,L:194},VALVE=1190,GEARX=955,VAULT={x:1208,y:600};
const SC={
  H:{name:'Otcov dom',W:1600,H:900,Z:1.7,cx:[190,1410],cy:[30,840],kB:.448,kT:.505,vs:.72,dark:.56,
     floors:[{y:776,s:[[296,1304]]},{y:552,s:[[296,1304]]},{y:324,s:[[400,1200]]}],
     ladders:[{x0:835,x1:955,from:0,to:1,k:'st'},{x0:636,x1:636,from:1,to:2,k:'lad'}],
     walls:[[570,592,0],[570,592,1],[970,996,0],[970,996,1]],
     hides:[{f:0,x:415,k:'stol',l:'↓ skrčiť sa pod stôl',fg:[296,698,505,778]},{f:0,x:1065,k:'stol',l:'↓ skrčiť sa pod stôl',fg:[990,698,1142,778]},{f:1,x:460,k:'stol',l:'↓ skrčiť sa pod stôl',lamp:1,fg:[392,490,538,554]},
       {f:1,x:803,k:'hodiny',l:'↓ vliezť do skrinky hodín',fg:[772,440,834,554]},{f:1,x:718,k:'zaves',l:'↓ schovať sa za záves'},{f:1,x:888,k:'zaves',l:'↓ schovať sa za záves'},
       {f:1,x:1220,k:'postel',l:'↓ vliezť pod posteľ',fg:[1146,494,1290,554]},{f:2,x:795,k:'truhly',l:'↓ skryť sa za truhly',fg:[738,278,852,326]}]},
  B:{name:'Pivnica',W:1600,H:900,Z:1.7,cx:[90,1510],cy:[110,790],kB:.512,kT:.575,vs:.82,dark:.64,
     floors:[{y:735,s:[[175,1425]]},{y:459,s:[[175,1425]]}],
     ladders:[{x0:1363,x1:1363,from:0,to:1,k:'lad'}],
     walls:[[524,560,1],[1018,1054,1],[1020,1068,0]],
     hides:[{f:1,x:222,k:'sudy',l:'↓ skryť sa za sudy',fg:[178,372,266,461]},{f:1,x:465,k:'sudy',l:'↓ skryť sa za debny',fg:[425,380,524,461]},{f:0,x:250,k:'truhly',l:'↓ skryť sa za truhly',fg:[186,640,304,737]},{f:0,x:860,k:'truhly',l:'↓ skryť sa za truhly',fg:[790,640,905,737]}]}};
// poklop: Dielňa (H, prízemie) ↔ schody v hornej pivnici (B1)
const LINK={H:{f:0,x:HATCH},B:{f:1,x:330}};
const ROOMS={H:[[2,400,1200,'Povala'],[1,296,581,'Otcova pracovňa'],[1,581,983,'Horná chodba'],[1,983,1304,'Detská izba'],[0,296,581,'Hodinárska dielňa'],[0,581,983,'Hala s otcovými hodinami'],[0,983,1304,'Obývačka']],
  B:[[1,175,542,'Pivničný sklad'],[1,542,1036,'Hodinová jama'],[1,1036,1425,'Kotolňa'],[0,175,1044,'Hlboká krypta'],[0,1044,1425,'Hodinový trezor']]};
const roomAt=(sc,f,x)=>{const r=ROOMS[sc].find(r=>r[0]===f&&x>=r[1]&&x<r[2]);return r?r[3]:''};
const roomName=()=>roomAt(S.sc,S.p.f,S.p.x);
// svetlá: teplé (lampy, krb, lampáše) a studené (okná s mesiacom)
const LW={H:[[355,672,150],[1187,712,210],[704,470,80]],B:[[235,296,150],[597,320,140],[995,320,150],[1192,405,210],[248,600,140],[939,596,140]]};
const LC={H:[[488,432,120],[728,448,110],[888,448,110],[1120,440,120],[800,648,110],[1069,640,110],[800,216,90],[1430,125,220]],B:[[640,600,120]]};
const SHARDS={H:[{x:520,f:2,i:0},{x:1250,f:0,i:1}],B:[{x:640,f:0,i:2}]};
const RT=[[0,1150],[0,700],[0,430],[1,430],[1,780],[1,1150],[0,760]];   // Tikova obchôdzka (prízemie a poschodie)

// ================= stav =================
let S,SCN=SC.H;
const fy=(sc,f)=>SC[sc].floors[f].y,FYf=f=>fy(S.sc,f),lerp=(a,b,u)=>a+(b-a)*u;
function newState(){S={scene:'title',t:0,time:0,sc:'H',cam:0,camY:0,zoom:1.7,look:false,
  p:{x:MIRX,y:552,f:1,hv:0,vy:0,air:false,face:'L',mode:'stand',anim:0,wd:0,sneak:false,hide:null,hideSeen:false,lad:null,u:0,pull:0,inv:0,turn:null,cool:0,knock:0,sq:0},
  cp:{sc:'H',x:MIRX,f:1},inv:{},placed:{kyv:false,ruc:false,zav:false},seen:{},caps:[],hint:null,hintT:0,ui:null,fade:0,shake:0,hb:0,hbT:0,
  tik:{sc:'H',x:1150,f:0,face:-1,state:'patrol',st:0,sus:0,ph:0,ri:0,climb:null,tg:null},
  zosit:false,zosRead:false,arrowT:null,lamp:true,kuku:0,kukuDone:false,keyDrop:null,hatchOpen:false,steam:true,pendA:0,pendV:0,pendPh:0,pendAmp:.42,gearA:0,gearV:1,vaultOpen:false,got:{},
  items:[],chase:false,midnight:false,mirror:0,mem:0,roomT:0,trans:null,cut:0,caught:null,falls:0,photoH:2+Math.floor(Math.random()*9)}}
newState();
function cap(who,text,dur=3){if(!LSET.sub&&who!=='Mesiac')return;S.caps=S.caps.filter(c=>c.text!==text);S.caps.push({who,text,t:dur});if(S.caps.length>2)S.caps.shift()}
const say=(text,dur=3)=>cap('Tor',text,dur);
function tikSay(text,dur=2.2){if(tikDoorDist()<700)cap('Tik',text,dur)}
function thought(id,text,dur=2.8){if(S.seen[id])return;S.seen[id]=1;say(text,dur)}
function hint(id,text,dur=6){if(S.seen[id])return;S.seen[id]=1;S.hint=text;S.hintT=dur}
function segAt(f,x){const ss=SCN.floors[f].s;let best=ss[0],bd=1e9;for(const s of ss){const d=x<s[0]?s[0]-x:x>s[1]?x-s[1]:0;if(d<bd){bd=d;best=s}}return best}
const onSeg=(f,x)=>SCN.floors[f].s.some(s=>x>=s[0]&&x<=s[1]);
function warp(f,x){const p=S.p;p.f=f;p.x=x;p.y=FYf(f);p.air=false;p.vy=0;p.hv=0;p.lad=null;p.mode='stand';p.hide=null;p.sneak=false;camSnap()}
const viewW=()=>VW/S.zoom,viewH=()=>VH/S.zoom;
function camTarget(){const p=S.p,vw=viewW(),vh=viewH(),la=S.look?0:clamp(p.hv*.45,-110,110)+(p.face==='R'?40:-40),[X0,X1]=SCN.cx,[Y0,Y1]=SCN.cy;
  const ax=(v,a,b,c,W)=>v>=b-a?clamp((a+b)/2-v/2,0,Math.max(0,W-v)):clamp(c-v/2,a,b-v);
  return[ax(vw,X0,X1,p.x+la,SCN.W),ax(vh,Y0,Y1,p.y-vh*.16,SCN.H)]}
function camSnap(){const [x,y]=camTarget();S.cam=x;S.camY=y}
// vzdialenosť Tika k Torovi (cez poklop, ak sú v inej časti domu)
function viaLink(sc,f,x){const L=LINK[sc];return Math.abs(x-L.x)/SC[sc].vs+Math.abs(f-L.f)*400}
function tikDoorDist(){const t=S.tik,p=S.p;if(t.sc===S.sc)return Math.abs(t.x-p.x)/SCN.vs+Math.abs(t.f-p.f)*400;return viaLink(S.sc,p.f,p.x)+viaLink(t.sc,t.f,t.x)+200}

// ================= prechod poklopom =================
function enterScene(id,f,x,face){S.sc=id;SCN=SC[id];S.cp={sc:id,x,f};warp(f,x);if(face)S.p.face=face>0?'R':'L';S.roomT=2.6;
  if(id==='B')thought('pivnica','Pivnica… Je tu zima a niekde dole syčí para.',3);
  if(id==='B'&&S.steam)setTimeout(()=>hint('pend','Obrie kyvadlo! Prebehni, keď je hore na boku, alebo prejdi prikrčený (↓).',6),2600)}
function goLink(to){if(S.trans)return;S.trans={t:0,fn:()=>{const L=LINK[to];enterScene(to,L.f,to==='B'?L.x+50:L.x+40,1)}};play('door',.4);sfx.creak()}

// ================= pohyb Tora =================
function move(dt){const p=S.p;
  if(p.hide){p.hv=0;p.mode='stand';if(tap('D')||tap('J')||tap('U')||keys.L||keys.R){p.hide=null;p.hideSeen=false;sfx.place()}pressed.L=pressed.R=false;return}
  if(p.pull>0){p.pull-=dt;p.hv=0;p.mode='stand';return}
  pressed.L=pressed.R=false;const dir=(keys.R?1:0)-(keys.L?1:0);if(p.lockU&&!keys.U)p.lockU=false;if(p.lockU)pressed.U=false;
  // schody z pivnice hore do dielne
  if(!p.air&&S.sc==='B'&&p.f===1&&p.x<400&&pressed.U){pressed.U=false;goLink('H');return}
  const lad=SCN.ladders.find(L=>(L.from===p.f&&Math.abs(p.x-L.x0)<26&&keys.U)||(L.to===p.f&&Math.abs(p.x-L.x1)<26&&keys.D));
  if(lad&&!p.air){p.mode='climb';p.lad=lad;p.u=lad.from===p.f?0:1;p.x=p.u?lad.x1:lad.x0;p.hv=0;p.anim=0;pressed.D=false;pressed.U=false;return}
  if(tap('D')&&!p.air&&p.cool<=0){const th=nearThing();if(th&&th.act){th.act();p.cool=.25;return}p.sneak=!p.sneak;sfx.step();if(p.sneak)thought('sneak','Potichu… po špičkách. (↓ znova = vstať)',2.2);return}
  const nearLad=SCN.ladders.some(L=>Math.abs(p.x-L.x0)<40&&L.from===p.f)||(S.sc==='B'&&p.f===1&&p.x<400);
  if(tap('J')||(tap('U')&&!nearLad)){p.jb=.12;p.sneak=false}else if(p.jb>0)p.jb-=dt;
  if(p.jb>0&&!p.air){p.jb=0;p.vy=-560*Math.sqrt(SCN.vs);p.air=true;sfx.jump()}
  if(dir){const f=dir>0?'R':'L';if(f!==p.face){p.turn={from:p.face,t:0};p.face=f}}
  const spd=(p.sneak?88:200)*SCN.vs;
  if(p.knock){p.hv=p.knock;p.knock*=.88;if(Math.abs(p.knock)<25)p.knock=0}
  else{const hv0=p.hv||0,acc=(dir?1500:1900)*SCN.vs*dt;p.hv=hv0+clamp(dir*spd-hv0,-acc,acc);if(!dir&&Math.abs(p.hv)<8)p.hv=0}
  let nx=p.x+p.hv*dt;nx=blockers(nx,dir);
  // stĺpy medzi izbami: vo vzduchu sa cez ne neprejde, len otvorom pri podlahe
  if(p.air&&p.y<FYf(p.f)-50)for(const w of SCN.walls||[])if(w[2]===p.f){if(p.x<=w[0]&&nx>w[0])nx=w[0];if(p.x>=w[1]&&nx<w[1])nx=w[1]}
  if(!p.air){const sg=segAt(p.f,p.x);nx=clamp(nx,sg[0],sg[1])}
  else{const F=SCN.floors[p.f].s;nx=clamp(nx,F[0][0],F[F.length-1][1])}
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
  const dist=Math.hypot(L.x1-L.x0,y1-y0);p.u=clamp(p.u+d*(st?150:170)*SCN.vs/dist*dt*1.15,0,1);
  const ox=p.x;p.x=lerp(L.x0,L.x1,p.u);p.y=lerp(y0,y1,p.u);if(d&&p.u>0&&p.u<1)p.cl=(p.cl||0)+dt;p.wd+=Math.abs(p.x-ox)/SCN.vs+(st?Math.abs(d)*90*dt:0);
  if(st&&d){p.face=(L.x1-L.x0)*d>0?'R':'L';p.stepT=(p.stepT||0)+dt;if(p.stepT>.3){p.stepT=0;sfx.step()}}
  if(p.u>=1&&d>0){p.f=L.to;p.y=y1;p.mode='stand';p.lad=null;p.lockU=true;pressed.U=false}
  else if(p.u<=0&&d<0){p.f=L.from;p.y=y0;p.mode='stand';p.lad=null;pressed.D=false;p.cool=.3}}
function hurt(why,from){const p=S.p;if(p.inv>0||S.caught)return;sfx.hit();const d=Math.sign(p.x-from)||-1;p.inv=1.2;p.vy=-240;p.air=true;p.knock=d*260*SCN.vs;say(why,1.8)}
function blockers(nx){return nx}

// ================= hluk =================
// hluk počuť aj cez poklop (slabšie); Tik ide pozrieť presne tam, kde to bolo
function din(x,r,f=S.p.f,sc=S.sc){const t=S.tik;let dist;if(S.t<(S.quiet||0))return;
  if(t.sc===sc)dist=Math.abs(x-t.x)/SC[sc].vs+Math.abs(f-t.f)*400;else{dist=viaLink(sc,f,x)+viaLink(t.sc,t.f,t.x)+200;r*=.6}
  if(['patrol','look','search'].includes(t.state)&&dist<r&&!S.midnight){t.state='search';t.st=0;t.tg={sc,x,f};t.arr=false;tikSay(['Čo to bolo?!','Kto je tam?','Hm?! Kto tam rachotí?'][Math.floor(Math.random()*3)],1.6)}}

// ================= interakcie =================
function nearThing(){const p=S.p,n=(x,r=60,f=0)=>p.f===f&&Math.abs(p.x-x)<r*SCN.vs,I=S.inv,P=S.placed;
  for(const h of SCN.hides)if(n(h.x,40,h.f)&&!S.midnight)return{label:h.l,act:()=>{p.hide=h;p.x=h.x;p.hv=0;p.sneak=false;p.hideSeen=tikWatching();sfx.place();if(p.hideSeen){const t=S.tik;if(t.state!=='chase'){t.state='chase';t.st=0;sfx.sting();tikSay('Vidím ťa! Myslíš, že sa predo mnou schováš?',2.2)}say('Videl ma, ako sa schovávam! Musím utekať…',2.4);S.hint='Tik ťa videl vliezť do úkrytu. Schovávaj sa, keď je otočený alebo ďaleko.';S.hintT=4}else thought('hide','Pst… Tu ma nenájde, kým ma nevidel vliezť dnu. (← → = vyliezť)',3);
    if(h.lamp&&S.lamp)setTimeout(()=>{if(p.hide===h&&S.lamp)thought('lampHide','Pri rozsvietenej lampe ma tu uvidí… Mal by som ju zhasnúť.',3)},700)}};
  if(S.sc==='H'){
    if(n(CLOCK,70,0)&&!S.midnight){
      for(const k of ['kyv','ruc','zav'])if(I[k]&&!P[k])return{label:'↓ vložiť '+ITEMS[k][2],act:()=>{P[k]=true;delete I[k];sfx.place();S.cp={sc:'H',f:0,x:CLOCK};
        say({kyv:'Kyvadlo sedí ako uliate.',ruc:'Ručička je na mieste.',zav:'Závažie visí. Hodiny sú celé!'}[k],2.4)}};
      if(P.kyv&&P.ruc&&P.zav)return{label:'↓ nastaviť polnoc',act:()=>{S.ui={type:'dial',kind:'clock',hour:11};sfx.pick()}};
      return{label:'↓ otcove hodiny',act:()=>{S.seen.clock=1;const m=[];if(!P.kyv)m.push('kyvadlo');if(!P.ruc)m.push('ručička');if(!P.zav)m.push('závažie');
        say('Otcove hodiny stoja na 23:59. Chýba im: '+m.join(', ')+'.',3.4);if(!S.hatchOpen)setTimeout(()=>say('Otec nosil súčiastky dolu do pivnice…',2.6),3500)}}}
    if(n(KUKU,60,0)&&!S.kukuDone&&!S.midnight)return{label:'↓ nastaviť kukučku',act:()=>{S.ui={type:'dial',kind:'kuku',hour:S.dlHand||7};sfx.pick()}};
    if(n(HATCH,55,0)&&!S.midnight){if(S.hatchOpen)return{label:'↓ zísť poklopom do pivnice',act:()=>goLink('B')};
      if(I.kluc)return{label:'↓ odomknúť poklop',act:()=>{S.hatchOpen=true;delete I.kluc;sfx.place();play('door',.4);din(HATCH,500);say('Cvak! Poklop je odomknutý. Dolu do pivnice…',2.6)}};
      return{label:'↓ poklop do pivnice',act:()=>say('Zamknutý. Kľúčik by mohol byť niekde v dielni…',2.6)}}
    if(n(LAMPX,55,1)&&!S.chase)return{label:S.lamp?'↓ zhasnúť lampu':'↓ zapáliť lampu',act:()=>{S.lamp=!S.lamp;play('s-place',.3);if(!S.lamp){tone(180,.3,'sine',.06,-80);say('Pst… tma ma schová.',2)}}};
    if(n(ZOSX,55,1)&&!S.zosit)return{label:'↓ zdvihnúť Elin zošit',act:()=>{S.zosit=true;sfx.memory();S.ui={type:'zosit',t0:S.t}}};
    if(n(MIRX,60,1))return{label:S.mirror?'↑ skočiť do zrkadla':'↓ zrkadlo',act:()=>{if(S.mirror)enterMirror();else say('Tadiaľto som skočil za Elou… Ale teraz je zrkadlo tmavé a studené. Ďalej ma pustí až o polnoci?',3.8)}};
    if(S.keyDrop&&n(S.keyDrop.x,50,0))return{label:'↓ zdvihnúť kľúčik',act:()=>{S.keyDrop=null;I.kluc=1;sfx.pick();say('Malý kľúčik z kukučky! Pasuje na poklop?',2.6)}};
    return null}
  if(S.sc==='B'){
    if(p.f===1&&p.x<400)return{label:'↑ hore do dielne'};
    if(n(VALVE,60,1))return{label:S.steam?'↓ zatočiť parným ventilom':'↓ pustiť paru',act:()=>{S.steam=!S.steam;play('lever',.5);tone(S.steam?300:900,.6,'sawtooth',.03,S.steam?400:-700);S.shake=.25;
      if(!S.steam){say('Para utíchla… Obrie kyvadlo spomaľuje. A kolesá stoja!',3);if(!S.vaultOpen){S.vaultOpen=true;setTimeout(()=>{sfx.crash();S.shake=.4;say('Dolu niečo zarachotilo… Hodinový trezor sa otvoril!',3)},2600)}}
      else say('Para zase syčí. Kyvadlo sa rozhojdáva.',2.4)}};
    if(n(GEARX-60,70,1)&&!S.got.ruc)return S.gearV>.05?{label:'↓ ozubené kolesá',act:()=>say('V kolese je zaseknutá ručička! Ale kým sa točí, prsty tam nedám.',3)}:{label:'↓ vytiahnuť ručičku z kolesa',act:()=>{S.got.ruc=1;I.ruc=1;sfx.pick();S.cp={sc:'B',f:1,x:GEARX};say('Otcova ručička!',2.2)}};
    if(n(PEND.x,50,1)&&!S.got.kyv)return S.pendAmp>.02?{label:'↓ obrie kyvadlo',act:()=>say('Na jeho reťazi visí otcovo malé kyvadlo… Kým sa hojdá, nedočiahnem.',3)}:{label:'↓ odopnúť kyvadlo z reťaze',act:()=>{S.got.kyv=1;I.kyv=1;sfx.pick();S.cp={sc:'B',f:1,x:PEND.x};say('Mám otcovo kyvadlo!',2.2)}};
    if(n(VAULT.x,70,0)){if(!S.vaultOpen)return{label:'↓ hodinový trezor',act:()=>say('Okrúhle dvere s ciferníkom. Zatvorené… Počuť za nimi tikot pary.',3)};
      if(!S.got.zav)return{label:'↓ vziať závažie',act:()=>{S.got.zav=1;I.zav=1;sfx.pick();S.cp={sc:'B',f:0,x:VAULT.x};say('Závažie z otcových hodín! Ťažké…',2.4)}}}
    return null}
  return null}
function dialOK(){const u=S.ui;
  if(u.kind==='kuku'){S.dlHand=u.hour;S.kuku=1.4;S.ui=null;din(KUKU,1600,0,'H');
    if(u.hour===S.photoH){S.kukuDone=true;play('h-kuku',.6)||sfx.kuku();S.shake=.25;setTimeout(()=>{S.keyDrop={x:KUKU-40,y:600,vy:0};say('Z kukučky vypadol malý kľúčik!',2.6)},700);
      const t=S.tik;if(t.state!=='chase'){t.state='lured';t.st=0;t.arr=false;setTimeout(()=>tikSay('Kukučka?! Kto mi rozladil kukučku? Musím ju opraviť…',2.8),1200)}}
    else{sfx.kuku();setTimeout(sfx.wrong,500);setTimeout(()=>say(u.hour+' hodín? Nie… V zošite bol iný čas. A kukala nahlas!',2.8),500)}}
  else{if(u.hour===12){S.ui=null;LUMI2MINI.house(1,startMidnight,{play:(n,v,r)=>play(n,v||.5,r||1),tone})}else{sfx.wrong();S.ui=null;say('Nie… Zrkadlo ma pustí za Elou len o polnoci. Dvanásť.',2.6)}}}
function updUI(){const u=S.ui;
  if(u.type==='zosit'){if(S.t-(u.t0||0)>.6&&(anyTap()||tap('X'))){S.ui=null;S.zosRead=true;S.arrowT=0;S.cp={sc:'H',f:1,x:ZOSX};
    setTimeout(()=>say('Ela mi tu nechala stopu! Kukučka o '+S.photoH+'. hodine… a kriedová šípka do dielne, k poklopu.',3.6),300);setTimeout(()=>hint('kuku','Kukučkové hodiny sú v dielni na prízemí (↓ pri nich).',6),4200)}return}
  if(tap('L')){u.hour=(u.hour+10)%12+1;tone(900,.04,'square',.04)}
  if(tap('R')){u.hour=u.hour%12+1;tone(900,.04,'square',.04)}
  if(tap('U')||tap('X')){S.ui=null;return}
  if(tap('D')||tap('J')||tap('E'))dialOK()}

// ================= Tik =================
function hideSafe(h){if(h.lamp&&S.lamp)return false;return true}
const awake=t=>['patrol','look','search','chase','lured'].includes(t.state);
function inStudy(){const p=S.p;return S.sc==='H'&&p.f===1&&p.x<581}
function visRange(){const p=S.p;let r;if(p.hide)r=hideSafe(p.hide)?0:420;else if(inStudy()&&S.lamp)r=750;else r=p.sneak?150:400;return r*SCN.vs}
function tikSeesNow(){const t=S.tik,p=S.p;if(t.sc!==S.sc||!awake(t)||t.state==='lured'||Math.abs(p.y-tikY(t))>62*SCN.vs/.72)return false;const dx=p.x-t.x;return t.state==='chase'?Math.abs(dx)<700*SCN.vs:(Math.sign(dx)===t.face&&Math.abs(dx)<visRange()+1)}
// videl Tik Tora vliezť do úkrytu? (otočený k nemu, blízko, v tej istej časti domu a na tom istom poschodí)
function tikWatching(){const t=S.tik,p=S.p;if(t.sc!==S.sc||Math.abs(p.y-tikY(t))>62*SCN.vs/.72||!['patrol','look','search','chase'].includes(t.state)||t.st<0)return false;const dx=p.x-t.x,r=(t.state==='chase'?330:(inStudy()&&S.lamp?600:330))*SCN.vs;return Math.sign(dx)===t.face&&Math.abs(dx)<r}
function tikY(t){if(t.climb){const L=t.climb.L;return lerp(fy(t.sc,L.from),fy(t.sc,L.to),clamp(t.climb.u,0,1))}return fy(t.sc,t.f)}
// krok: pri chôdzi presne na došľap bábky (fáza ako v pupDraw), na rebríku podľa času
const tikArg=t=>t.ph*(t.state==='chase'?2.0:1.9);
function stepSnd(t,spd,dt){t.mvT=.2;if(!(t.climb&&t.climb.L.k==='lad')){const sp=Math.sin(tikArg(t));if(t.lsp!==undefined&&t.lsp>-.97&&sp<=-.97)sfx.tik();t.lsp=sp;return}
  t.stepT=(t.stepT||0)+dt*spd/70;if(t.stepT>.55){t.stepT=0;sfx.tik()}}
function tikGo(t,f,x,spd,dt,lad){const D=SC[t.sc],vs=D.vs;spd*=vs;
  if(t.climb){const c=t.climb,L=c.L,dist=Math.hypot(L.x1-L.x0,fy(t.sc,L.from)-fy(t.sc,L.to));c.u+=c.dir*spd*.85/dist*dt;const u=clamp(c.u,0,1);t.x=lerp(L.x0,L.x1,u);t.ph+=dt*spd/(22*vs);
    if(L.k==='st')t.face=Math.sign((L.x1-L.x0)*c.dir)||t.face;stepSnd(t,spd/vs,dt);
    if(c.u>=1||c.u<=0){t.f=c.u>=1?L.to:L.from;t.x=c.u>=1?L.x1:L.x0;t.climb=null}return false}
  let tx=x;if(t.f!==f){const up=f>t.f,cand=D.ladders.filter(L=>(up?L.from===t.f:L.to===t.f)&&(lad||L.k==='st'));if(!cand.length)return true;
    const L=cand.reduce((a,b)=>Math.abs((up?a.x0:a.x1)-t.x)<Math.abs((up?b.x0:b.x1)-t.x)?a:b);tx=up?L.x0:L.x1;
    if(Math.abs(tx-t.x)<6){t.climb={L,u:up?0:1,dir:up?1:-1};return false}}
  const dx=tx-t.x,nf=Math.sign(dx);if(nf&&nf!==t.face&&Math.abs(dx)>4){if(!t.turnT){t.turnT=.5;t.turnTo=nf;tikWind()}return false}if(t.turnT)return false;const st=Math.min(Math.abs(dx),spd*dt);t.x+=Math.sign(dx)*st;if(st>0){t.ph+=dt*spd/(22*vs);stepSnd(t,spd/vs,dt)}
  return t.f===f&&Math.abs(x-t.x)<8}
// cesta aj cez poklop medzi domom a pivnicou
function tikTo(t,tg,spd,dt,lad=true){
  if(t.sc===tg.sc)return tikGo(t,tg.f,tg.x,spd,dt,lad);
  const L=LINK[t.sc];if(tikGo(t,L.f,L.x,spd,dt,true)){const o=t.sc==='H'?'B':'H',L2=LINK[o];t.sc=o;t.x=L2.x;t.f=L2.f;t.climb=null;if(S.sc===o||S.sc===t.sc){play('door',.35);sfx.creak()}}return false}
function tikUpd(dt){const t=S.tik,p=S.p;t.st+=dt;if(t.turnT){t.turnT-=dt;if(t.turnT<=0){t.turnT=0;t.face=t.turnTo||t.face;t.turnTo=0}}if(t.state!=='chase'&&t.state!=='search')t.wound=0;else if(!t.wound){t.wound=1;tikWind()}const same=t.sc===S.sc,sameF=same&&Math.abs(p.y-tikY(t))<62*SCN.vs/.72&&!(p.mode==='climb'&&p.lad.k==='lad'&&t.climb&&t.climb.L!==p.lad);
  switch(t.state){
    case 'patrol':{const r=RT[t.ri%RT.length];if(tikTo(t,{sc:'H',f:r[0],x:r[1]},72,dt,false)){t.state='look';t.st=0}break}
    case 'look':if(t.st>1.8){t.ri=(t.ri+1)%RT.length;t.state='patrol';t.st=0}break;
    case 'lured':{if(!t.arr){if(tikTo(t,{sc:'H',f:0,x:KUKU-34},100,dt,false)){t.arr=true;t.st=0;t.face=1;tikSay('Tik… tak… Kto ťa rozladil, moja milá?',2.4)}break}
      t.face=1;if(t.st>16){t.state='patrol';t.st=0;t.ri=2;tikSay('Tak. Zase ide presne. A teraz obchôdzka!',2.2)}break}
    case 'search':{if(!t.arr){if(tikTo(t,t.tg,110,dt))t.arr=true,t.st=0;break}
      const k=Math.floor(t.st/1.2);if(k!==t.lk){t.lk=k;if(k>0)t.face*=-1;if(k===1)tikSay(['Kde si…?','Viem, že si tu…','Tik… tak… tik… tak…'][Math.floor(Math.random()*3)],1.6)}
      if(p.hide&&p.hideSeen&&sameF&&Math.abs(p.x-t.x)<400*SCN.vs){t.state='chase';t.st=0}
      if(t.st>4.2){t.state='patrol';t.st=0;if(p.hide&&same)tikSay('Hm… asi sa mi to zdalo.',1.6)}break}
    case 'chase':{if(t.st<0)break;
      if(p.hide&&!p.hideSeen&&hideSafe(p.hide)&&!S.midnight){t.state='search';t.st=0;t.tg={sc:S.sc,x:p.x,f:p.f};t.arr=false;tikSay('Kam sa len podel…?',1.6);break}
      let tf=p.f;if(p.mode==='climb'&&p.lad)tf=p.lad.from===t.f?p.lad.to:p.f;
      tikTo(t,{sc:S.sc,f:tf,x:p.x},S.midnight?165:176,dt,true);
      if(!S.midnight&&t.st>8&&(!same||Math.abs(p.x-t.x)>600*SCN.vs)){t.state='search';t.st=0;t.tg={sc:S.sc,x:p.x,f:p.f};t.arr=false}break}}
  // zrak a sluch
  if(['patrol','look','search'].includes(t.state)&&sameF&&!S.caught&&p.inv<=0){const dx=p.x-t.x,r=visRange();
    const seen=Math.sign(dx)===t.face&&Math.abs(dx)<r,heard=!p.sneak&&!p.hide&&p.mode==='walk'&&Math.abs(dx)<140*SCN.vs;
    if(seen)t.sus=Math.min(1,t.sus+dt*(Math.abs(dx)<200*SCN.vs||(inStudy()&&S.lamp)?2.4:1.2));else t.sus=Math.max(0,t.sus-dt*.45);
    if(heard&&Math.sign(dx)!==t.face&&!t.turnT){t.turnT=.5;t.turnTo=Math.sign(dx);tikWind();tikSay('Hm?',1)}
    if(t.sus>=1){t.sus=0;t.state='chase';t.st=0;sfx.sting();tikSay(inStudy()&&S.lamp?'Kto tu svieti?! Ha, ty nespíš!':'Stáť! Kto sa tu túla po nociach?!',2)}}
  // chytenie
  if(sameF&&['chase','patrol','search','look'].includes(t.state)&&t.st>=0&&Math.abs(p.x-t.x)<36*SCN.vs/.72&&(!p.hide||p.hideSeen||!hideSafe(p.hide)))
    tikCatch(S.midnight?'Mám ťa! Polnoc nepatrí deťom!':'Marš do postele, mladý pán!')}
function tikCatch(msg){if(S.caught||S.p.inv>0)return;const t=S.tik,p=S.p,sd=Math.sign(t.x-p.x)||-t.face||1;S.caught={t:0,ty:p.y,y0:tikY(t),x0:t.x,tx:p.x+sd*30*SCN.vs/.72};t.face=-sd;t.turnT=0;sfx.sting();sfx.hit();S.tik.state='look';S.tik.st=0;cap('Tik',msg,2.6)}
function caughtEnd(){S.caught=null;S.falls++;S.fade=1;const t=S.tik,cp=S.cp;
  if(S.midnight){enterScene('H',0,CLOCK);Object.assign(t,{sc:'H',x:380,f:0,face:1,state:'chase',st:-1.6,sus:0,climb:null})}
  else{enterScene(cp.sc,cp.f,cp.x);
    let best=0,bd=-1;RT.forEach((r,i)=>{const d=cp.sc==='H'?Math.abs(r[1]-cp.x)+Math.abs(r[0]-cp.f)*500:Math.abs(r[1]-HATCH)+r[0]*500;if(d>bd){bd=d;best=i}});
    Object.assign(t,{sc:'H',x:RT[best][1],f:RT[best][0],state:'patrol',ri:best,st:0,sus:0,climb:null})}
  S.p.inv=1.4;say(S.falls<3?'Chytil ma… Tma a úkryty sú moji priatelia. Musím byť tichší.':'Znova… Potichu, Tor. Počkaj, kým sa otočí.',3)}

// ================= udalosti =================
function enterMirror(){if(S.scene!=='play')return;S.chase=false;S.scene='memory';S.mem=0;sfx.memory();play('mirror',.5)}
function updH(dt){const p=S.p;if(S.kuku>0)S.kuku-=dt;if(S.arrowT!=null)S.arrowT+=dt;
  if(S.keyDrop&&S.keyDrop.y<776){const k=S.keyDrop;k.vy+=1400*dt;k.y=Math.min(776,k.y+k.vy*dt)}
  if(p.f===0&&Math.abs(p.x-CLOCK)<200&&!S.seen.clockSee){S.seen.clockSee=1;say('Otcove veľké hodiny… Stoja. Keby odbili polnoc, zrkadlo by ma pustilo ďalej za Elou.',3)}
  if(p.f===1&&p.x>1080&&!S.zosit)thought('zosSee','Na zemi pri posteli leží Elin zošit!',2.4);
  if(p.f===1&&p.x<581&&S.lamp)thought('study','Otcova pracovňa. Lampa tu svieti ako maják… Tik ma uvidí zďaleka.',3.2);
  if(S.chase&&S.mirror&&p.f===1&&Math.abs(p.x-MIRX)<40&&!p.air)enterMirror()}
function updB(dt){const p=S.p;
  // obrie kyvadlo: tlmené hojdanie, kým ide para
  S.pendAmp+=((S.steam?.42:0)-S.pendAmp)*Math.min(1,dt*(S.steam?.8:.45));if(!S.steam&&S.pendAmp<.004)S.pendAmp=0;
  S.pendPh+=dt*1.55;const pa=S.pendA;S.pendA=S.pendAmp*Math.sin(S.pendPh);S.pendV=S.pendAmp*1.55*Math.cos(S.pendPh);
  if(Math.sign(S.pendA)!==Math.sign(pa)&&S.pendAmp>.05){const dd=Math.abs(p.x-PEND.x);if(p.f===1&&dd<900)play('tick1',.5*(1-dd/900)+.1)}
  S.gearV+=((S.steam?1:0)-S.gearV)*Math.min(1,dt*1.2);S.gearA+=S.gearV*dt*1.4;
  if(S.steam&&p.f===1&&Math.abs(p.x-PEND.x)<500){S.gs=(S.gs||0)-dt;if(S.gs<=0){S.gs=1.4;play('gear',.22)}}
  if(p.f===1&&!p.sneak&&!p.air&&p.mode!=='climb'&&S.pendAmp>.1&&Math.abs(S.pendA)<.2){const bx=PEND.x+Math.sin(S.pendA)*PEND.L;if(Math.abs(p.x-bx)<30){if(typeof fx==='function')fx('iskry',bx,PEND.py+PEND.L,{s:70,L:.4});S.shake=.35;hurt('Bum! Kyvadlo! (Prikrčiť sa ↓)',bx)}}
  if(p.f===1&&Math.abs(p.x-VALVE)<220)thought('valve','Kotol a parný ventil… Para poháňa celé to kyvadlo!',3);
  if(p.f===0&&Math.abs(p.x-VAULT.x)<260)thought('vault','Okrúhly hodinový trezor… ako veľké hodiny vo dverách.',3)}
function startMidnight(){S.midnight=true;S.cut=1;S.look=false;for(let i=0;i<12;i++)sfx.bong(i);say('Bim… bam… Hodiny idú! Dvanásť úderov…',3);
  const T=(ms,f)=>setTimeout(f,ms);
  T(3800,()=>{cap('Mesiac','Ktože prišiel za sestrou až sem? Choď hlbšie, ak sa odvážiš… Tam je ešte väčšia zima.',4.4);sfx.memory()});
  T(8400,()=>{S.mirror=1;play('mirror',.5);say('Zrkadlo v detskej izbe sa rozsvietilo! Teraz ma pustí ďalej za Elou.',2.8)});
  T(10600,()=>{const t=S.tik;Object.assign(t,{sc:'H',x:380,f:0,face:1,state:'chase',st:-1.3,sus:0,climb:null});sfx.sting();cap('Tik','POLNOC ma natiahla! Teraz ťa mám, chlapče!',2.6);
    S.cut=0;S.chase=true;S.cp={sc:'H',f:0,x:CLOCK};hint('run','Utekaj po schodoch hore do detskej izby k zrkadlu!',5)})}
function updHeart(dt){const p=S.p,t=S.tik;let h=0;
  if(t.sc===S.sc&&awake(t)&&t.state!=='lured'&&t.f===p.f){const d=Math.abs(t.x-p.x)/SCN.vs;if((p.hide||p.sneak)&&d<650)h=1-d/650;if(t.state==='chase')h=Math.max(h,.65)}
  S.hb+=(h-S.hb)*Math.min(1,dt*3);
  if(S.hb>.08){S.hbT-=dt;if(S.hbT<=0){S.hbT=1.05-.5*S.hb;play('h-srdce',.2+.6*S.hb)||tone(55,.12,'sine',.25*S.hb);S.hbP=1}}
  if(S.hbP>0)S.hbP-=dt*3}

// ================= hlavná slučka =================
function update(dt){
  S.time+=dt;S.t+=dt;if(S.scene==='play')musMix(dt);tikAudio(dt);if(tap('N')){muted=!muted;LSET.mute=muted;try{localStorage.setItem('lumi2.set',JSON.stringify(LSET))}catch(e){}MUS.muted=MUT.muted=muted}
  for(const c of S.caps)c.t-=dt;S.caps=S.caps.filter(c=>c.t>0);if(S.hintT>0&&(S.hintT-=dt)<=0)S.hint=null;
  if(S.fade>0)S.fade-=dt*1.4;if(S.roomT>0)S.roomT-=dt;
  if(S.scene==='title'){if(tap('X')){LUMI2HUB.go(0);return}if(anyTap()){S.scene='wake';S.intro=0}return}
  if(S.scene==='wake'){S.intro+=dt;if(S.intro>6&&anyTap()){S.scene='play';startGame()}return}
  if(S.scene==='memory'){S.mem+=dt;if(S.mem>7&&!S.saved){S.saved=1;LUMI2HUB.done(1)}if(S.mem>7&&(tap('R')||tap('E')||tap('J')))LUMI2HUB.go(2);if(S.mem>7&&tap('X'))LUMI2HUB.go(0);return}
  if(LUMI2MINI.active()){LUMI2MINI.update(dt,{keys,tap});return}
  if(S.ui){updUI();return}
  if(tap('X')){LUMI2HUB.go(0);return}
  if(tap('M')&&!S.cut){S.look=!S.look;play('s-place',.2)}
  {const zt=S.look?Math.min(VW/SCN.W,VH/SCN.H):SCN.Z;S.zoom+=(zt-S.zoom)*Math.min(1,dt*3.2);if(Math.abs(zt-S.zoom)<.002)S.zoom=zt}
  if(S.trans){S.trans.t+=dt;if(S.trans.t>.3&&!S.trans.done){S.trans.done=1;S.trans.fn();S.fade=1}if(S.trans.t>.32)S.trans=null;tikUpd(dt);return}
  if(S.caught){for(const k in pressed)pressed[k]=false;S.caught.t+=dt;S.shake=Math.max(S.shake,.1);if(S.caught.t>1.4)caughtEnd();cams(dt);return}
  const p=S.p;p.anim+=dt;if(p.cool>0)p.cool-=dt;if(p.inv>0)p.inv-=dt;
  if(S.cut){for(const k in pressed)pressed[k]=false;const k0={...keys};for(const k in keys)keys[k]=false;move(dt);Object.assign(keys,k0)}
  else if(p.mode==='climb')climb(dt);else move(dt);
  for(const sh of SHARDS[S.sc]||[])if(!shardHave(sh.i)&&p.f===sh.f&&Math.abs(p.x-sh.x)<34*SCN.vs/.72)shardTake(sh);
  if(S.sc==='H')updH(dt);else updB(dt);if(S.sc==='H'&&S.kuku>0);
  tikUpd(dt);updHeart(dt);cams(dt)}
function startGame(){S.quiet=S.t+3;enterScene('H',1,MIRX,-1);S.p.air=true;S.p.y=fy('H',1)-120;S.p.vy=-100;S.cp={sc:'H',x:MIRX,f:1};S.roomT=0;
  if(typeof fx==='function')fx('iskry',MIRX,fy('H',1)-70,{s:90,L:.6});play('mirror',.4);
  setTimeout(()=>{if(S.scene==='play')say('Ela?! … Naša izba. Ale všetko je naopak… Som za zrkadlom. Kde si, Ela?',3.6)},1400);
  setTimeout(()=>{if(S.scene==='play')hint('house','Tik hliadkuje po dome. Drž sa v tme a skrývaj sa (↓). M = rozhliadnuť sa.',7)},5000)}
function cams(dt){const [tx,ty]=camTarget(),k=Math.min(1,dt*(S.look?3:4));S.cam+=(tx-S.cam)*k;S.camY+=(ty-S.camY)*k}
const shardHave=i=>(shGet()[1]||[]).includes(i);
function shardTake(sh){const all=shGet(),a=all[1]||[];if(!a.includes(sh.i))a.push(sh.i);all[1]=a;try{localStorage.setItem(SHK,JSON.stringify(all))}catch(e){}
  play('shard',.45);say(a.length>=3?'Všetky tri mesačné úlomky z tohto domu!':'Mesačný úlomok! ('+a.length+'/3)',2.4)}

// ================= kreslenie =================
function drawShard(x,y,t){if(!ok(ULOM))return;const n=8,fw=ULOM.naturalWidth/n,fh=ULOM.naturalHeight,fr=Math.floor(t*10)%n,s=.36;
  g.save();g.globalCompositeOperation='lighter';g.drawImage(ULOM,fr*fw,0,fw,fh,x-fw*s/2,y-fh*s/2+Math.sin(t*2+x)*3,fw*s,fh*s);g.restore()}

// ===== 2.5D: mäkké kontaktové tiene, farba svetla na postavách, 3D drevené popredie =====
function softSh(x,y,rx,ry,a){g.save();g.translate(x,y);g.scale(1,ry/rx);const gr=g.createRadialGradient(0,0,0,0,0,rx);gr.addColorStop(0,'rgba(0,0,0,'+a+')');gr.addColorStop(.55,'rgba(0,0,0,'+(a*.6)+')');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(0,0,rx,0,TAU);g.fill();g.restore()}
// svetlo v mieste: teplé (lampy, krb, Tikov lampáš) proti studenému (mesiac z okien)
function lightAt(x,y){let w=0,c=.25;for(const [lx,ly,r] of LW[S.sc]){const d=Math.hypot(x-lx,(y-ly)*1.4);w+=Math.max(0,1-d/(r*1.8))}
  for(const [lx,ly,r] of LC[S.sc]){const d=Math.hypot(x-lx,(y-ly)*1.4);c+=Math.max(0,1-d/(r*1.8))*.8}
  if(S.sc==='H'&&S.lamp){const d=Math.hypot(x-LAMPX,y-462);w+=Math.max(0,1-d/300)*1.2}
  const t=S.tik;if(t.sc===S.sc&&awake(t)&&!(t.state==='lured'&&t.arr)){const d=Math.abs(x-t.x)+Math.abs(y-tikY(t)+90)*.6;if(d>20)w+=Math.max(0,1-d/260)*.9}
  return w>c?{c:'255,165,85',a:Math.min(.22,(w-c*.4)*.2)}:{c:'105,135,230',a:Math.min(.2,c*.13)}}
// kreslí postavu do pomocného plátna (rovnaká transformácia), zafarbí ju svetlom (source-atop) a vloží späť
const TCV=document.createElement('canvas'),TCX=TCV.getContext('2d');
function tintDraw(bx,by,bw,bh,L,fn){if(!L||L.a<.01){fn();return}const m=g.getTransform(),sx=Math.floor(m.a*bx+m.e),sy=Math.floor(m.d*by+m.f),w=Math.ceil(m.a*bw)+2,h=Math.ceil(m.d*bh)+2;
  if(w<4||h<4||w>2000||h>2000){fn();return}if(TCV.width<w)TCV.width=w;if(TCV.height<h)TCV.height=h;
  TCX.setTransform(1,0,0,1,0,0);TCX.globalCompositeOperation='source-over';TCX.globalAlpha=1;TCX.filter='none';TCX.clearRect(0,0,w,h);TCX.setTransform(m.a,m.b,m.c,m.d,m.e-sx,m.f-sy);
  const G=g;g=TCX;try{fn()}finally{g=G}
  TCX.setTransform(1,0,0,1,0,0);TCX.globalCompositeOperation='source-atop';TCX.fillStyle='rgba('+L.c+','+L.a+')';TCX.fillRect(0,0,w,h);TCX.globalCompositeOperation='source-over';
  g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(TCV,0,0,w,h,sx,sy,w,h);g.restore()}
// kontaktové tiene pod namaľovaným nábytkom [x, poschodie, šírka]
const PSH={H:[[460,1,150],[803,1,56],[1121,1,64],[1218,1,140],[415,0,190],[688,0,56],[637,0,60],[1065,0,140],[1187,0,120],[500,2,110],[685,2,90],[797,2,90],[1122,2,110]],
  B:[[222,1,100],[475,1,110],[245,0,130],[860,0,120],[1207,0,150]]};
// zadná stena: namiesto rozmazania hĺbka stmavením a chladnejším tónom hore v každej miestnosti
function drawDepth(){const D=SCN,fl=D.floors;for(let i=0;i<fl.length;i++){const y1=fl[i].y,y0=i+1<fl.length?fl[i+1].y+30:y1-230,[[a,b]]=fl[i].s;
    const gr=g.createLinearGradient(0,y0,0,y1);gr.addColorStop(0,'rgba(18,26,58,.34)');gr.addColorStop(.55,'rgba(18,26,58,.12)');gr.addColorStop(1,'rgba(18,26,58,0)');g.fillStyle=gr;g.fillRect(a,y0,b-a,y1-y0)}
  for(const [x,f,w] of PSH[S.sc]||[])softSh(x,fy(S.sc,f)+2,w*.55,7,.45)}
// popredie: Grokove 3D drevené stĺpy a trámy, mierny paralax (pohnú sa o kúsok viac ako rovina chôdze)
const FGS=img('img/dom1/popredie-stlp.webp?v=2101z'),FGT=img('img/dom1/popredie-tram.webp?v=2101z');
const FGD={H:{st:[[288,324,790],[581,324,790],[983,324,790],[1312,324,790]],tr:[[553,288,1312],[779,288,1312],[327,288,1312]]},
  B:{st:[[166,200,748],[542,200,472],[1036,200,472],[1044,459,748],[1434,200,748]],tr:[[462,166,1434],[738,166,1434]]}};
function drawFG(){const D=FGD[S.sc];if(!D)return;const Z=S.zoom,cc=S.cam+VW/(2*Z),ccy=S.camY+VH/(2*Z),px=-(cc-SCN.W/2)*.06,py=-(ccy-SCN.H/2)*.03;
  g.save();g.translate(px,py);
  if(ok(FGT)){const th=26,tw=FGT.naturalWidth*th/FGT.naturalHeight;for(const [y,a,b] of D.tr){g.save();g.beginPath();g.rect(a,y-2,b-a,th+4);g.clip();for(let x=a;x<b;x+=tw)g.drawImage(FGT,x,y,tw,th);g.restore();
      const gr=g.createLinearGradient(0,y+th,0,y+th+10);gr.addColorStop(0,'rgba(0,0,0,.35)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(a,y+th,b-a,10)}}
  if(ok(FGS))for(const [x,y0,y1] of D.st){const w=30;const gr=g.createLinearGradient(x+w/2,0,x+w/2+12,0);gr.addColorStop(0,'rgba(0,0,0,.3)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x+w/2,y0,12,y1-y0);g.drawImage(FGS,x-w/2,y0-6,w,y1-y0+12)}
  g.restore()}
function drawBG(){g.fillStyle='#07050c';g.fillRect(0,0,SCN.W,SCN.H);const im=BGI[S.sc];if(ok(im))g.drawImage(im,0,0,SCN.W,SCN.H)}
function kukuPop(x,bot,t){if(t<=0)return;const q=1.4-t,e=u=>u<0?0:u>1?1:u*u*(3-2*u),o=e(q/.35)*(1-e((q-1.05)/.35))*13,bob=Math.sin(q*18)*1.2*e(q/.35)*(1-e((q-1.05)/.35));pim('kukucka-3',x+o,bot+bob,16,false,Math.min(1,o/4))}
// záves: jeden sprite, jemné plynulé vlnenie po pásoch (spodok sa hýbe viac)
function drawCurtain(x,bot,h,ph){const i=P1.zaves;if(!ok(i))return;const w=i.naturalWidth*h/i.naturalHeight,n=24,T=S.time,sh=i.naturalHeight/n,dh=h/n;
  for(let j=0;j<n;j++){const u=j/n,off=Math.sin(T*1.25+ph+u*3.2)*3.2*u+Math.sin(T*.6+ph)*1.2*u,sq=1+Math.sin(T*1.25+ph+u*3.2+1.2)*.03*u;
    g.drawImage(i,0,j*sh,i.naturalWidth,sh+1,x-w*sq/2+off,bot-h+j*dh,w*sq,dh+1)}}
const CURT=[[718,552,170,0],[888,552,170,1.7]];
// pohyblivé predmety Domu 1 z Grokových sheetov (PRIORITA 15 C), img/dom1/pohyb.webp; zjednotený výrez na sheet → bez skákania
const PA={"kukucka":{"w":197,"h":300,"f":[[0,0],[199,0],[398,0],[597,0],[796,0],[995,0],[1194,0],[1393,0]]},"lampa":{"w":157,"h":300,"f":[[1592,0],[1751,0],[0,302],[159,302],[318,302],[477,302],[636,302],[795,302]]},"lampa-zhasina":{"w":143,"h":300,"f":[[954,302],[1099,302],[1244,302],[1389,302],[1534,302],[1679,302]]},"ventil":{"w":200,"h":300,"f":[[1824,302],[0,604],[202,604],[404,604],[606,604],[808,604],[1010,604],[1212,604]]},"trezor":{"w":296,"h":300,"f":[[1414,604],[1712,604],[0,906],[298,906],[596,906],[894,906],[1192,906],[1490,906]]},"poklop":{"w":300,"h":299,"f":[[0,1208],[302,1208],[604,1208],[906,1208],[1208,1208],[1510,1208]]},"zrkadlo-svieti":{"w":194,"h":300,"f":[[1812,1208],[0,1510],[196,1510],[392,1510],[588,1510],[784,1510],[980,1510],[1176,1510]]}},PAI=img('img/dom1/pohyb.webp?v=2101w');
function pa(n,i,x,bot,h,a=1){const d=PA[n];if(!d||!ok(PAI))return false;i=Math.max(0,Math.min(d.f.length-1,i|0));const w=h*d.w/d.h,[sx,sy]=d.f[i];g.save();g.globalAlpha*=a;g.drawImage(PAI,sx,sy,d.w,d.h,x-w/2,bot-h,w,h);g.restore();return true}
const PST={};function pchg(k,v){const o=PST[k];if(!o||o.v!==v)PST[k]={v,t:S.time,first:!o};return S.time-PST[k].t+(PST[k].first?99:0)}
function drawProps(){const p=S.p,T=S.time,P=S.placed;
  if(S.sc==='H'){
    // otcove hodiny: vložené diely žiaria pri hodinách
    const pl=['kyv','ruc','zav'].filter(k=>P[k]);if(pl.length||S.midnight){const gr=g.createRadialGradient(CLOCK,690,4,CLOCK,690,S.midnight?120:50+pl.length*14);gr.addColorStop(0,S.midnight?'rgba(190,215,255,.45)':'rgba(255,215,140,.28)');gr.addColorStop(1,'rgba(255,215,140,0)');g.save();g.globalCompositeOperation='lighter';g.fillStyle=gr;g.fillRect(CLOCK-130,560,260,220);g.restore()}
    if(!pa('kukucka',S.kuku>0?Math.floor((1-S.kuku/1.4)*8):0,531,695,104))kukuPop(KUKU,612,S.kuku);
    if(S.keyDrop){g.save();g.shadowColor='#ffe3a3';g.shadowBlur=8+4*Math.sin(T*3);drawItem('kluc',S.keyDrop.x,S.keyDrop.y-8,.7);g.restore()}
    {const dt=pchg('hatch',!!S.hatchOpen);if(!pa('poklop',S.hatchOpen?dt*10:0,HATCH,782,80))pim(S.hatchOpen?'padacie-dvierka-otvorene':'padacie-dvierka-zatvorene',HATCH,781,S.hatchOpen?34:20)}
    if(S.arrowT!=null)pim('kriedova-sipka',HATCH+62,774,12,true,Math.min(.9,S.arrowT/1.5));
    {const dt=pchg('lamp',!!S.lamp);if(!S.lamp){g.save();const gr=g.createRadialGradient(LAMPX,462,1,LAMPX,462,20);gr.addColorStop(0,'rgba(12,9,16,.88)');gr.addColorStop(.7,'rgba(12,9,16,.6)');gr.addColorStop(1,'rgba(12,9,16,0)');g.fillStyle=gr;g.fillRect(LAMPX-22,440,44,44);g.restore()}
      // lampa pevne stojí na stole: vždy tá istá snímka (Grokove snímky majú rôznu veľkosť → nafukovala sa); dýcha len žiara v drawLight
      if(S.lamp)pa('lampa',4,LAMPX,493,56);else{g.save();g.filter='brightness(.5) saturate(.6)';pa('lampa',4,LAMPX,493,56);g.restore();const k=Math.max(0,1-dt*2.5);if(k>0){const gr=g.createRadialGradient(LAMPX,462,1,LAMPX,462,14);gr.addColorStop(0,'rgba(255,190,100,'+(.5*k)+')');gr.addColorStop(1,'rgba(255,190,100,0)');g.fillStyle=gr;g.fillRect(LAMPX-14,448,28,28)}}}
    if(!S.zosit){g.save();g.shadowColor='#ff9ccc';g.shadowBlur=10+5*Math.sin(T*2.4);drawItem('zosit',ZOSX,540,.8);g.restore()}
    for(const c of CURT)drawCurtain(...c);
    if(S.mirror){if(!pa('zrkadlo-svieti',Math.floor(T*8)%8,MIRX+2,553,168)){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.55+.2*Math.sin(T*3);pim('zrkadlo-svietiace',MIRX+2,552,165);g.restore()}}}
  else{
    // ozubené kolesá v hodinovej jame (otáčame vyrezaný kruh z pozadia) – v druhom vězí ručička
    const im=BGI.B;if(ok(im))for(const [cx,cy,r,dir] of [[825,259,50,1],[857,350,53,-1]]){g.save();g.beginPath();g.arc(cx,cy,r,0,TAU);g.clip();g.translate(cx,cy);g.rotate(S.gearA*dir*(dir<0?.94:1));{const kx=im.naturalWidth/SCN.W;g.drawImage(im,(cx-r)*kx,(cy-r)*kx,r*2*kx,r*2*kx,-r,-r,r*2,r*2)}
      if(dir<0&&!S.got.ruc){g.rotate(.6);drawItem('ruc',0,-r*.45,.75)}g.restore()}
    if(!S.got.ruc&&S.gearV<.05){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.25+.15*Math.sin(T*3);g.fillStyle='#ffe3a3';g.beginPath();g.arc(857,350,22,0,TAU);g.fill();g.restore()}
    // obrie kyvadlo
    if(ok(PENDI)){const w=PENDI.naturalWidth,h=PENDI.naturalHeight;g.save();g.translate(PEND.x,PEND.py);g.rotate(-S.pendA);g.drawImage(PENDI,710-PEND.x,170-PEND.py,w,h);
      if(!S.got.kyv)drawItem('kyv',0,PEND.L-74,.62);g.restore()}
    // hodinový trezor
    // parný ventil pri kotle: para slabne pri zatváraní (8 snímok)
    {const dt=pchg('steam',!!S.steam);pa('ventil',S.steam?(dt<1.2&&!PST.steam.first?7-dt*6:Math.floor(T*6)%3):Math.min(7,dt*6),1248,460,72)}
    {const dt=pchg('vault',!!S.vaultOpen);pa('trezor',S.vaultOpen?dt*7:0,1207,708,176)}
    if(S.vaultOpen){const v=VAULT;g.save();if(!ok(PAI)){g.fillStyle='rgba(6,4,8,.92)';g.beginPath();g.arc(v.x,v.y,58,0,TAU);g.fill()}const gr=g.createRadialGradient(v.x,v.y+10,2,v.x,v.y+10,70);gr.addColorStop(0,'rgba(255,200,110,.35)');gr.addColorStop(1,'rgba(255,200,110,0)');g.fillStyle=gr;g.fillRect(v.x-70,v.y-60,140,140);g.restore();
      if(!S.got.zav)pim('zavazie',v.x,v.y+40,56)}}
  for(const sh of SHARDS[S.sc]||[])if(!shardHave(sh.i))drawShard(sh.x,FYf(sh.f)-46,T)}
function drawLantern(t,y,k){const on=awake(t);if(TIK2()){const [x,ly]=lantPos(t,y);g.save();g.globalCompositeOperation='lighter';const rg=g.createRadialGradient(x,ly,1,x,ly,(on?60:14)*k);rg.addColorStop(0,on?'rgba(255,220,130,.55)':'rgba(120,90,50,.3)');rg.addColorStop(1,'rgba(255,200,90,0)');g.fillStyle=rg;g.beginPath();g.arc(x,ly,(on?60:14)*k,0,TAU);g.fill();g.restore();return}const sw=Math.sin(S.time*5)*.18,x=t.x+t.face*44*k,ly=y-112*k;
  g.save();g.translate(x,ly);g.rotate(sw);g.scale(k,k);const rg=g.createRadialGradient(0,10,1,0,10,on?56:12);rg.addColorStop(0,on?'rgba(255,220,130,.9)':'rgba(120,90,50,.5)');rg.addColorStop(1,'rgba(255,200,90,0)');g.fillStyle=rg;g.beginPath();g.arc(0,10,on?56:12,0,TAU);g.fill();
  g.fillStyle='#6a4a1e';g.fillRect(-9,-4,18,5);g.fillRect(-9,24,18,5);g.fillStyle=on?'#ffe7a0':'#5a4a30';g.fillRect(-7,1,14,23);g.restore()}
// Grokove sheety Tika (PRIORITA 15 B): chôdza 16, otočka 6, hľadá 10, naháňa 12, rebrík 8, oprava 8, chytá 6. Registrácia 512-buniek: päty (256,481).
if(typeof SPR!=='undefined')SPR.tik2={img:'img/tik2.webp?v=2101w',s:.5,fr:{"tik2-chodza-1":[0,0,224,404,-112,-403],"tik2-chodza-2":[226,0,222,403,-111,-402],"tik2-chodza-3":[450,0,220,401,-109,-401],"tik2-chodza-4":[672,0,218,401,-109,-400],"tik2-chodza-5":[892,0,221,402,-110,-401],"tik2-chodza-6":[1115,0,220,402,-109,-401],"tik2-chodza-7":[1337,0,218,401,-109,-400],"tik2-chodza-8":[1557,0,219,400,-109,-400],"tik2-chodza-9":[1778,0,219,399,-109,-398],"tik2-chodza-10":[0,406,220,399,-110,-398],"tik2-chodza-11":[222,406,217,398,-109,-397],"tik2-chodza-12":[441,406,217,397,-109,-396],"tik2-chodza-13":[660,406,220,399,-109,-398],"tik2-chodza-14":[882,406,221,400,-110,-399],"tik2-chodza-15":[1105,406,216,398,-109,-397],"tik2-chodza-16":[1323,406,217,397,-109,-396],"tik2-otocka-1":[1542,406,123,400,-61,-400],"tik2-otocka-2":[1667,406,165,403,-82,-402],"tik2-otocka-3":[1834,406,161,404,-80,-403],"tik2-otocka-4":[0,812,164,398,-82,-397],"tik2-otocka-5":[166,812,161,400,-80,-400],"tik2-otocka-6":[329,812,118,395,-59,-394],"tik2-hlada-1":[449,812,162,401,-80,-400],"tik2-hlada-2":[613,812,206,400,-102,-400],"tik2-hlada-3":[821,812,220,400,-109,-400],"tik2-hlada-4":[1043,812,230,399,-115,-399],"tik2-hlada-5":[1275,812,237,397,-118,-396],"tik2-hlada-6":[1514,812,178,388,-88,-387],"tik2-hlada-7":[1694,812,149,397,-75,-396],"tik2-hlada-8":[1845,812,153,403,-77,-402],"tik2-hlada-9":[0,1217,152,402,-77,-402],"tik2-hlada-10":[154,1217,153,400,-77,-400],"tik2-nahana-1":[309,1217,390,402,-195,-401],"tik2-nahana-2":[701,1217,384,404,-191,-403],"tik2-nahana-3":[1087,1217,391,399,-195,-398],"tik2-nahana-4":[1480,1217,383,393,-191,-393],"tik2-nahana-5":[0,1623,391,403,-195,-403],"tik2-nahana-6":[393,1623,384,400,-192,-400],"tik2-nahana-7":[779,1623,383,396,-191,-395],"tik2-nahana-8":[1164,1623,382,400,-190,-400],"tik2-nahana-9":[1548,1623,386,406,-192,-405],"tik2-nahana-10":[0,2031,377,400,-189,-400],"tik2-nahana-11":[379,2031,383,400,-191,-399],"tik2-nahana-12":[764,2031,377,398,-189,-398],"tik2-rebrik-1":[1143,2031,142,398,-70,-397],"tik2-rebrik-2":[1287,2031,141,398,-70,-397],"tik2-rebrik-3":[1430,2031,141,386,-69,-385],"tik2-rebrik-4":[1573,2031,141,397,-70,-396],"tik2-rebrik-5":[1716,2031,141,403,-70,-402],"tik2-rebrik-6":[1859,2031,138,403,-69,-402],"tik2-rebrik-7":[0,2436,140,403,-69,-402],"tik2-rebrik-8":[142,2436,137,403,-68,-402],"tik2-oprava-1":[281,2436,199,402,-100,-401],"tik2-oprava-2":[482,2436,198,402,-99,-401],"tik2-oprava-3":[682,2436,199,402,-100,-401],"tik2-oprava-4":[883,2436,198,402,-99,-401],"tik2-oprava-5":[1083,2436,194,399,-97,-398],"tik2-oprava-6":[1279,2436,194,398,-97,-397],"tik2-oprava-7":[1475,2436,193,397,-96,-397],"tik2-oprava-8":[1670,2436,195,398,-97,-397],"tik2-chyta-1":[0,2841,283,400,-141,-400],"tik2-chyta-2":[285,2841,304,400,-152,-400],"tik2-chyta-3":[591,2841,380,400,-190,-399],"tik2-chyta-4":[973,2841,381,400,-190,-399],"tik2-chyta-5":[1356,2841,335,408,-167,-408],"tik2-chyta-6":[1693,2841,324,399,-165,-398]}};
const TIK2=()=>sprReady('tik2');
// marti 21. 12.: Grokových 16 snímok chôdze má stále tú istú rozkročenú pózu → Tik ako bábka: telo + dve nohy z 1. snímky,
// nohy sa otáčajú v bedrách a striedajú (skutočný krok), telo sa pri prekrížení nôh mierne zdvihne.
// cfg v súradniciach 512-bunky Grokovho sheetu: cut = výška bedier, sx = deliaca čiara nôh, lan = obdĺžnik lampáša (patrí k telu), pb/pf = čapy nôh, bb/bf = uhol nohy v póze
const PUPC={chodza:{key:'tik2-chodza-1',cut:350,sx:237,lan:[325,0,512,438],pb:[222,352],pf:[252,352],bb:.61,bf:.49,L:125},
  nahana:{key:'tik2-nahana-1',cut:368,sx:232,lan:[405,0,512,360],pb:[212,370],pf:[250,370],bb:.95,bf:.55,L:118}};
const PUP={};
function pupBuild(n){if(PUP[n]!==undefined)return PUP[n];const c=PUPC[n],f=SPR.tik2&&SPR.tik2.fr[c.key];if(!f||!sprReady('tik2'))return null;
  const [sx,sy,w,h,ox,oy]=f,K=.8898776418242491,L=(x,y)=>[(x-256)*K-ox,(y-481)*K-oy];
  const src=document.createElement('canvas');src.width=w;src.height=h;const q=src.getContext('2d');q.drawImage(SPRI.tik2,sx,sy,w,h,0,0,w,h);
  let d;try{d=q.getImageData(0,0,w,h)}catch(e){PUP[n]=null;return null}
  const [cy]=[L(0,c.cut)[1]],[spx]=L(c.sx,0),[lx0,ly0]=L(c.lan[0],c.lan[1]),[lx1,ly1]=L(c.lan[2],c.lan[3]);
  const mk=test=>{const cv=document.createElement('canvas');cv.width=w;cv.height=h;const g2=cv.getContext('2d'),o=g2.createImageData(w,h);
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){const j=(y*w+x)*4;if(d.data[j+3]&&test(x,y)){o.data[j]=d.data[j];o.data[j+1]=d.data[j+1];o.data[j+2]=d.data[j+2];o.data[j+3]=d.data[j+3]}}g2.putImageData(o,0,0);return cv};
  const lan=(x,y)=>x>=lx0&&x<lx1&&y>=ly0&&y<ly1;
  // telo siaha o kúsok nižšie než rez nôh, aby nebolo vidieť švík
  const P={torso:mk((x,y)=>y<cy+10||lan(x,y)),back:mk((x,y)=>y>=cy-6&&x<spx&&!lan(x,y)),front:mk((x,y)=>y>=cy-6&&x>=spx&&!lan(x,y)),
    pb:L(...c.pb),pf:L(...c.pf),ox,oy,c};PUP[n]=P;return P}
function pupDraw(n,x,y,flip,k,ph){const P=pupBuild(n);if(!P)return false;const c=P.c,s=.5*k,sp=Math.sin(ph),
    rf=-c.bf*(1-sp),rb=c.bb*(1-sp),af=Math.abs(c.bf*sp),ab=Math.abs(c.bb*sp),lift=c.L*.8898776418242491*(Math.max(Math.cos(af),Math.cos(ab))-Math.cos(Math.max(c.bf,c.bb)*.8));
  g.save();g.translate(x,y);if(flip)g.scale(-1,1);g.scale(s,s);g.translate(P.ox,P.oy-Math.max(0,lift));
  const leg=(cv,pv,r)=>{g.save();g.translate(pv[0],pv[1]);g.rotate(r);g.translate(-pv[0],-pv[1]);g.drawImage(cv,0,0);g.restore()};
  // noha, ktorá je práve vzadu, sa kreslí prvá
  if(sp>0){leg(P.back,P.pb,rb);leg(P.front,P.pf,rf)}else{leg(P.front,P.pf,rf);leg(P.back,P.pb,rb)}
  g.rotate(Math.sin(ph*2)*.012);g.drawImage(P.torso,0,0);g.restore();return true}
function tikFrame2(t){const st=t.state,F=(a,n,f)=>{f=Math.max(0,f);const i=Math.floor(f)%n;SPRB.f=0;SPRB.n=n;return 'tik2-'+a+'-'+(1+i)},C=(a,n,u)=>{SPRB.f=0;return 'tik2-'+a+'-'+(1+Math.max(0,Math.min(n-1,Math.floor(u*n))))};
  if(S.caught)return C('chyta',6,S.caught.t*1.6);
  if(t.climb&&t.climb.L.k==='lad')return F('rebrik',8,t.ph*2.2);
  if(t.turnT>0)return C('otocka',6,1-t.turnT/.5);
  if(st==='chase')return F('nahana',12,t.ph*2.5);
  if(st==='patrol'||(st==='search'&&!t.arr)||(st==='lured'&&!t.arr))return F('chodza',16,t.ph*4.6);
  if(st==='lured')return F('oprava',8,t.st*5);
  if(st==='look')return C('hlada',10,t.st/1.8);
  if(st==='search')return F('hlada',10,t.st*2.4);
  return 'tik2-hlada-1'}
// poloha lampáša v ruke (z bunky Grokovho sheetu → svet): chôdza (96,-211), naháňanie (137,-256)
function lantPos(t,y){const k=SCN.kT*.445,ch=t.state==='chase'&&!(t.climb&&t.climb.L.k==='lad');const dx=ch?137:96,dy=ch?-256:-211;
  if(!TIK2()){const ks=SCN.kT/.86;return [t.x+t.face*44*ks,y-110*ks]}return [t.x+t.face*dx*k,y+dy*k]}
function tikFrame(t){const st=t.state;
  if(st==='patrol'||(st==='search'&&!t.arr)||(st==='lured'&&!t.arr)){const ph=t.ph*2.3;SPRB.f=ph%1;SPRB.n=8;return 'tik-chodza-'+(1+Math.floor(ph)%8)}
  if(st==='lured'){const ph=t.st*2.6;SPRB.f=ph%1;SPRB.n=4;return 'tik-natahovanie-'+(1+Math.floor(ph)%4)}
  if(st==='chase'){if(t.climb&&t.climb.L.k==='lad'){const ph=t.ph*2;SPRB.f=ph%1;SPRB.n=8;return 'tik-chodza-'+(1+Math.floor(ph)%8)}const ph=t.ph*1.25;SPRB.f=ph%1;SPRB.n=6;return 'tik-nahana-'+(1+Math.floor(ph)%6)}
  return 'tik-zbadal'}
function drawTik(){const t=S.tik;if(t.sc!==S.sc)return;const k=SCN.kT,ks=k/.86,C=S.caught;let y=tikY(t);
  if(C&&C.ty!==undefined){const u=Math.min(1,C.t*5);y=lerp(C.y0,C.ty,u);t.x=lerp(C.x0,C.tx,u)}
  const pn0=TIK2()&&!C&&!(t.turnT>0)&&!(t.climb&&t.climb.L.k==='lad')&&(t.state==='chase'||t.mvT>0),sp=Math.sin(tikArg(t)),dip=pn0?1.6*Math.pow(Math.max(0,-sp),6):0;
  if(!(t.climb&&t.climb.L.k==='lad'))softSh(t.x,y+2,30*k/.5,6*k/.5,.5);
  y+=dip;const L=lightAt(t.x,y-60);tintDraw(t.x-110,y-175,220,200,L,()=>drawTik2(t,k,ks,y))}
function drawTik2(t,k,ks,y){
  {const walk=['patrol','chase','search'].includes(t.state)||(t.state==='lured'&&!t.arr),bob=walk?Math.abs(Math.sin(t.ph*Math.PI*1.15))*2.2*k/.5:Math.sin(S.time*1.6)*.8;const T2=TIK2(),fr=T2?tikFrame2(t):tikFrame(t);g.save();g.translate(t.x,y+3);g.scale(1,1+(walk||T2?0:Math.sin(S.time*1.6)*.006));g.translate(-t.x,-(y+3));const fl=t.face<0&&!(t.state==='lured'&&t.arr),pn=T2&&!S.caught&&!(t.turnT>0)&&!(t.climb&&t.climb.L.k==='lad')?(t.state==='chase'?'nahana':(fr.indexOf('tik2-chodza')===0?'chodza':null)):null;
    if(!(pn&&pupDraw(pn,t.x,y+3,fl,k,tikArg(t))))sprDraw(g,T2?'tik2':'tik',fr,t.x,y+3-(T2?0:bob),fl,k);g.restore()}if(!(t.state==='lured'&&t.arr)&&!(TIK2()&&(S.caught||(t.climb&&t.climb.L.k==='lad')||t.turnT>0)))drawLantern(t,y,ks);
  if(t.sus>.15&&t.state!=='chase'){g.font='700 '+Math.round(38*ks)+'px "EB Garamond"';g.textAlign='center';g.fillStyle=t.sus>.6?'#ff6a4a':'#ffd75a';g.fillText(t.sus>.6?'?!':'?',t.x,y-215*ks)}
  if(t.state==='chase'){g.font='700 '+Math.round(38*ks)+'px "EB Garamond"';g.textAlign='center';g.fillStyle='#ff6a4a';g.fillText('!',t.x,y-215*ks)}}
function boyFrame(p){
  if(p.mode==='climb'){if(p.lad.k==='st'){const n=nfr('boy','tor-chodza-'),ph=(p.wd||0)/18*n/8;SPRB.f=ph%1;SPRB.n=n;return 'tor-chodza-'+(1+Math.floor(ph)%n)}
    const n=nfr('boy','tor-rebrik-'),ph=(p.cl||0)*9;SPRB.f=ph%1;SPRB.n=n;return 'tor-rebrik-'+(1+Math.floor(ph)%n)}
  if(p.pull>0)return 'tor-kluc-'+(1+Math.min(3,Math.floor((0.9-p.pull)/0.9*4)));
  if(p.inv>0.8&&p.knock)return 'tor-zasah-'+(1+Math.min(2,Math.floor((1.2-p.inv)/0.15)));
  if(S.midnight&&S.cut)return 'tor-strach-'+(1+Math.floor(S.time*3)%2);
  if(p.mode==='jump')return 'tor-skok-'+(p.vy<-350?2:p.vy<-60?3:p.vy<250?4:5);
  if(p.turn)return 'tor-otocka-'+(p.turn.from==='R'?[3,2,1]:[1,2,3])[Math.min(2,Math.floor(p.turn.t/.2*3))];
  if(p.sneak&&p.mode==='walk'){const n=nfr('boy','tor-plizenie-'),ph=(p.wd||0)/8*n/8;SPRB.f=ph%1;SPRB.n=n;return 'tor-plizenie-'+(1+Math.floor(ph)%n)}
  if(p.sneak)return 'tor-plizenie-1';
  if(p.mode==='walk'){const n=nfr('boy','tor-chodza-'),ph=(p.wd||0)/18*n/8;SPRB.f=ph%1;SPRB.n=n;return 'tor-chodza-'+(1+Math.floor(ph)%n)}
  const n=nfr('boy','tor-stoji-');return 'tor-stoji-'+(1+Math.floor(S.time*4*n/6)%n)}
// Grokove sheety skrytého Tora (PRIORITA 15 A): 8 snímok, img/dom1/skryty.webp
if(typeof SPR!=='undefined')SPR.skry={img:'img/dom1/skryty.webp?v=2101t',s:.5,fr:{"skryty-cupi-1":[0,0,213,254,-78,-254],"skryty-cupi-2":[215,0,200,264,-73,-264],"skryty-cupi-3":[417,0,196,272,-72,-272],"skryty-cupi-4":[615,0,200,274,-74,-274],"skryty-cupi-5":[817,0,207,268,-70,-268],"skryty-cupi-6":[1026,0,214,263,-71,-263],"skryty-cupi-7":[1242,0,223,231,-72,-231],"skryty-cupi-8":[1467,0,222,226,-70,-226],"skryty-postel-1":[1691,0,326,146,-152,-146],"skryty-postel-2":[0,276,325,146,-151,-146],"skryty-postel-3":[327,276,328,145,-152,-145],"skryty-postel-4":[657,276,332,148,-154,-148],"skryty-postel-5":[991,276,332,147,-152,-147],"skryty-postel-6":[1325,276,334,146,-152,-146],"skryty-postel-7":[1661,276,337,140,-150,-140],"skryty-postel-8":[0,426,339,135,-150,-135],"skryty-skrinka-1":[341,426,145,331,-50,-331],"skryty-skrinka-2":[488,426,145,332,-50,-332],"skryty-skrinka-3":[635,426,144,329,-50,-329],"skryty-skrinka-4":[781,426,145,328,-50,-328],"skryty-skrinka-5":[928,426,145,331,-50,-331],"skryty-skrinka-6":[1075,426,142,330,-50,-330],"skryty-skrinka-7":[1219,426,143,332,-52,-332],"skryty-skrinka-8":[1364,426,144,328,-51,-328],"skryty-zaves-1":[1510,426,150,328,-43,-328],"skryty-zaves-2":[1662,426,148,329,-42,-329],"skryty-zaves-3":[1812,426,150,329,-42,-329],"skryty-zaves-4":[0,760,152,328,-42,-328],"skryty-zaves-5":[154,760,154,331,-44,-331],"skryty-zaves-6":[310,760,150,332,-43,-332],"skryty-zaves-7":[462,760,150,331,-43,-331],"skryty-zaves-8":[614,760,153,331,-40,-331]}};
// marti 21. 12.: v úkryte nie neustály pohyb. Tor väčšinou stojí v jednej póze, občas sa pomaly pohne (pár snímok)
// a raz za čas sa otočí na druhú stranu; keď je Tik blízko, pozerá smerom k nemu.
const HS={h:null,fr:0,tgt:0,next:0,flip:false,flipNext:0,lt:0};
function hidStep(){const t=S.time,p=S.p;if(HS.lt===t)return;const dt=Math.min(.1,t-(HS.lt||t));HS.lt=t;const r=(a,b)=>a+Math.random()*(b-a);
  if(HS.h!==p.hide){HS.h=p.hide;HS.fr=HS.tgt=Math.floor(r(0,3));HS.flip=p.face==='L';HS.next=t+r(2.5,5);HS.flipNext=t+r(5,10)}
  if(t>HS.next){let n;do{n=Math.max(0,Math.min(7,Math.round(HS.fr)+(Math.random()<.5?-1:1)*Math.floor(r(1,4))))}while(n===Math.round(HS.fr));HS.tgt=n;HS.next=t+r(3,7)}
  const d=HS.tgt-HS.fr;HS.fr+=Math.sign(d)*Math.min(Math.abs(d),dt*2.2);
  const tk=S.tik;if(tk&&tk.sc===S.sc&&Math.abs(tk.x-p.x)<420*SCN.vs&&Math.abs(tikY(tk)-p.y)<80){const want=tk.x<p.x;if(want!==HS.flip&&Math.abs(d)<.01){HS.flip=want;HS.flipNext=t+r(4,8)}}
  else if(t>HS.flipNext&&Math.abs(d)<.01){if(Math.random()<.6)HS.flip=!HS.flip;HS.flipNext=t+r(6,12)}}
function skryKey(kind){hidStep();const f=Math.min(7,HS.fr),i=Math.round(f);SPRB.f=0;SPRB.n=8;return 'skryty-'+kind+'-'+(1+i)}
// jemný mesačný obrys siluety: tvar posunutý o ~1.5 px do 8 smerov mínus samotný tvar (offscreen plátno v súradniciach obrazovky)
const RIMC=document.createElement('canvas'),RIMG=RIMC.getContext('2d');
function rimSil(x,y,key,flip,k,sy,al){const m=g.getTransform(),W=g.canvas.width,H=g.canvas.height;if(RIMC.width!==W||RIMC.height!==H){RIMC.width=W;RIMC.height=H}
  const q=RIMG;q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,W,H);const d=1.6;
  const one=(ox,oy)=>{q.setTransform(m.a,m.b,m.c,m.d,m.e+ox,m.f+oy);q.translate(x,y);q.scale(1,sy);q.translate(-x,-y);const gg=g;sprDrawTo(q,key,x,y,flip,k)};
  for(const [ox,oy] of [[d,0],[-d,0],[0,d],[0,-d],[d*.7,d*.7],[-d*.7,d*.7],[d*.7,-d*.7],[-d*.7,-d*.7]])one(ox,oy);
  q.globalCompositeOperation='destination-out';one(0,0);q.globalCompositeOperation='source-in';q.setTransform(1,0,0,1,0,0);q.fillStyle='rgb(175,200,245)';q.fillRect(0,0,W,H);q.globalCompositeOperation='source-over';
  g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=al;g.drawImage(RIMC,0,0);g.restore()}
function sprDrawTo(q,key,x,y,flip,k){const S_=SPR.skry,f=S_&&S_.fr[key];if(!f||!sprReady('skry'))return;const s=S_.s*k;q.save();q.translate(x,y);if(flip)q.scale(-1,1);q.drawImage(SPRI.skry,f[0],f[1],f[2],f[3],f[4]*s,f[5]*s,f[2]*s,f[3]*s);q.restore()}
function torLit(){const p=S.p;tintDraw(p.x-90,p.y-170,180,190,lightAt(p.x,p.y-50),drawTor)}
function drawTor(){const p=S.p,k=SCN.kB,ks=k/.62;
  if(p.hide){const h=p.hide,vis=!hideSafe(h)||p.hideSeen,br=.5+.5*Math.sin(S.time*2.2);
    // Tor v tieni za/pod nábytkom: tmavá pričupená silueta, cez ňu sa znova nakreslí nábytok z pozadia → ostane len jemný obrys
    const sil=(x,fr,flip,sy=1,al=1,fl='brightness(.22) saturate(.3)')=>{g.save();g.globalAlpha=al;g.filter=fl;g.translate(x,p.y+3);g.scale(1,sy*(1+br*.006));g.translate(-x,-(p.y+3));const kind={'tor-plizenie-1':'cupi','tor-strach-1':'zaves'}[fr]||fr,key=skryKey(kind);flip=HS.flip;if(!sprDraw(g,'skry',key,x,p.y+3,flip,k))sprDraw(g,'boy',fr,x,p.y+3,flip,k);g.restore();if(al<1)rimSil(x,p.y+3,key,flip,k,sy*(1+br*.012),vis?.7:.38)};
    if(h.k==='zaves'){sil(h.x-8,'tor-strach-1',false);const c=CURT.find(c=>c[0]===h.x);if(c){g.save();g.globalAlpha=.88;drawCurtain(...c);g.restore()}sil(h.x-8,'tor-strach-1',false,1,.3,'brightness(.1) saturate(.4)')}
    else{if(h.k==='postel')sil(h.x,'postel',p.face==='L');else if(h.k==='hodiny')sil(h.x,'skrinka',false,1);else sil(h.x,'cupi',h.x>800,1);
      const im=BGI[S.sc];if(h.fg&&ok(im)){const [a,b,c,d]=h.fg,kx=im.naturalWidth/SCN.W;g.save();g.globalAlpha=.8;g.drawImage(im,a*kx,b*kx,(c-a)*kx,(d-b)*kx,a,b,c-a,d-b);g.restore()}
      // jemný obrys siluety v tieni (mesačný lem), aby hráč videl, kde Tor je
      const RIM='brightness(.12) saturate(.4)';
      if(h.k==='postel')sil(h.x,'postel',p.face==='L',1,.42,RIM);else if(h.k==='hodiny')sil(h.x,'skrinka',false,1,.42,RIM);else sil(h.x,'cupi',h.x>800,1,.42,RIM)}
    g.save();g.globalAlpha=.55+.25*br;g.font='600 '+Math.round(16*ks)+'px "EB Garamond"';g.textAlign='center';g.fillStyle=vis?'#ff8a6a':'#bfe0ff';g.fillText(vis?'vidno ťa!':'skrytý',p.x,p.y-(h.k==='postel'?50:100)*ks);g.restore();return}
  if(p.mode!=='climb'){const h=Math.max(0,FYf(p.f)-p.y),q=Math.max(.35,1-h/260);softSh(p.x,p.air?p.y+Math.min(h,400):FYf(p.f)+1,30*q*ks,6.5*q*ks,.55*q)}
  if(p.sq>0)p.sq=Math.max(0,p.sq-(1/60)*1.1);let sx=1,sy=1;if(p.air){const v=clamp(Math.abs(p.vy)/900,0,1);sy=1+.08*v;sx=1-.05*v}else if(p.sq>0){sy=1-.5*p.sq;sx=1+.45*p.sq}
  const fr=boyFrame(p),flip=p.mode==='climb'?(p.lad.k==='st'&&p.face==='L'):(!p.turn&&p.face==='L');
  g.save();g.translate(p.x,p.y);g.scale(sx,sy);g.translate(-p.x,-p.y);if(p.inv>0)g.globalAlpha=.5+.4*Math.sin(S.time*30);
  sprDraw(g,'boy',fr,p.x,p.y+3,flip,k);g.restore();if(typeof fxDraw==='function')fxDraw(g,1/60)}
function drawLight(){
  if(!drawLight.c){drawLight.c=document.createElement('canvas');drawLight.c.width=VW/2;drawLight.c.height=VH/2}
  const c=drawLight.c,l=c.getContext('2d'),cam=S.cam,cy=S.camY,Z=S.zoom,s=.5*Z,p=S.p,T=S.time,t=S.tik,vs=SCN.vs;
  let dk=SCN.dark||.6;if(S.look)dk*=.8;
  l.globalCompositeOperation='source-over';l.clearRect(0,0,c.width,c.height);l.fillStyle='rgba(5,3,12,'+dk+')';l.fillRect(0,0,c.width,c.height);
  l.globalCompositeOperation='destination-out';
  const hole=(x,y,r,a=1)=>{const X=(x-cam)*s,Y=(y-cy)*s,R=r*s;if(X<-R||X>c.width+R||Y<-R||Y>c.height+R)return;const gr=l.createRadialGradient(X,Y,0,X,Y,R);gr.addColorStop(0,'rgba(0,0,0,'+a+')');gr.addColorStop(1,'rgba(0,0,0,0)');l.fillStyle=gr;l.fillRect(X-R,Y-R,R*2,R*2)};
  const fl=1+.04*Math.sin(T*13)+.03*Math.sin(T*7.3);
  hole(p.x,p.y-50*vs/.72,(p.hide?80:130)*vs/.72*fl,p.hide?.35:.5);
  for(const [x,y,r] of LW[S.sc])hole(x,y,r*fl,.8);for(const [x,y,r] of LC[S.sc])hole(x,y,r,.7);
  if(S.sc==='H'){if(S.lamp)hole(LAMPX,462,260*fl,.92);if(!S.zosit)hole(ZOSX,530,50,.5);if(S.mirror)hole(MIRX,470,220,.95);if(S.keyDrop)hole(S.keyDrop.x,S.keyDrop.y-10,40,.5)}
  else{if(S.vaultOpen)hole(VAULT.x,VAULT.y,110,.6)}
  if(t.sc===S.sc){const y=tikY(t),ks=SCN.kT/.86,on=awake(t)&&!(t.state==='lured'&&t.arr);const [lx,ly]=lantPos(t,y);
    hole(lx,ly,(on?190:70)*vs/.72,on?.85:.3);if(on&&!t.climb)for(let i=1;i<=4;i++)hole(t.x+t.face*300*vs*i/4.6/.72,y-60*ks,(50+i*15)*vs/.72,.55)}
  g.drawImage(c,0,0,VW,VH);
  g.save();g.globalCompositeOperation='lighter';g.scale(Z,Z);g.translate(-cam,-cy);
  for(const [x,y,r] of LC[S.sc]){const gr=g.createRadialGradient(x,y,4,x,y,r*1.3);gr.addColorStop(0,'rgba(120,150,255,.14)');gr.addColorStop(1,'rgba(120,150,255,0)');g.fillStyle=gr;g.fillRect(x-r*1.3,y-r*1.3,r*2.6,r*2.6)}
  for(const [x,y,r] of LW[S.sc]){const gr=g.createRadialGradient(x,y,2,x,y,r*.8);gr.addColorStop(0,'rgba(255,180,90,.10)');gr.addColorStop(1,'rgba(255,180,90,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}
  if(S.sc==='H'&&S.lamp){const gr=g.createRadialGradient(LAMPX,462,2,LAMPX,462,200*fl);gr.addColorStop(0,'rgba(255,190,100,'+(.2+.03*Math.sin(S.time*1.3))+')');gr.addColorStop(1,'rgba(255,190,100,0)');g.fillStyle=gr;g.fillRect(LAMPX-200,262,400,400)}
  if(t.sc===S.sc&&awake(t)&&!(t.state==='lured'&&t.arr)){const ks=SCN.kT/.86,[x,y]=lantPos(t,tikY(t)),R=150*vs/.72,gr=g.createRadialGradient(x,y,4,x,y,R);gr.addColorStop(0,'rgba(255,190,90,.22)');gr.addColorStop(1,'rgba(255,190,90,0)');g.fillStyle=gr;g.fillRect(x-R,y-R,R*2,R*2)}
  if(S.sc==='H'&&S.mirror){const gr=g.createRadialGradient(MIRX,470,10,MIRX,470,220);gr.addColorStop(0,'rgba(150,190,255,.35)');gr.addColorStop(1,'rgba(150,190,255,0)');g.fillStyle=gr;g.fillRect(MIRX-220,250,440,440)}
  g.restore()}
function goalText(){const I=S.inv,P=S.placed;
  if(S.chase)return 'Uteč hore do detskej izby k zrkadlu!';if(S.midnight)return 'Polnoc…';
  if(!S.zosRead)return 'Rozhliadni sa po detskej izbe';
  if(P.kyv&&P.ruc&&P.zav)return 'Nastav na otcových hodinách polnoc';
  if(!S.kukuDone)return 'Nastav kukučku v dielni na '+S.photoH+'. hodinu';
  if(!S.hatchOpen)return I.kluc?'Odomkni poklop v dielni':'Zdvihni kľúčik pod kukučkou';
  const m=[];for(const k of ['kyv','ruc','zav'])if(!P[k])m.push(ITEMS[k][2]+(I[k]?' ✓':''));return 'Otcovým hodinám chýba: '+m.join(' · ')}
function drawCaptions(){const L=S.caps;if(!L.length)return;g.font='600 25px "EB Garamond"';g.textAlign='center';
  const lines=L.map(c=>({who:c.who,text:c.text,a:Math.min(1,c.t*2)})),h=lines.length*34+20,y0=VH-h-10;
  const gr=g.createLinearGradient(0,y0-20,0,VH);gr.addColorStop(0,'rgba(5,3,12,0)');gr.addColorStop(.35,'rgba(5,3,12,.72)');gr.addColorStop(1,'rgba(5,3,12,.85)');g.fillStyle=gr;g.fillRect(0,y0-20,VW,VH-y0+20);
  const COL={Tor:'#ffe3a3',Tik:'#ff9a7a',Mesiac:'#bcd4ff'};
  lines.forEach((c,i)=>{const y=y0+30+i*34,nm=c.who+': ',w1=g.measureText(nm).width,w2=g.measureText(c.text).width,x=VW/2-(w1+w2)/2;g.globalAlpha=c.a;g.textAlign='left';
    g.fillStyle=COL[c.who]||'#fff';g.fillText(nm,x,y);g.fillStyle='#f4ead6';g.fillText(c.text,x+w1,y)});g.globalAlpha=1;g.textAlign='center'}
function drawHUD(){const p=S.p,Z=S.zoom;
  if(p.hide||S.hb>.05){const a=(p.hide?.35:0)+S.hb*.35*(.6+.4*(S.hbP||0)),gr=g.createRadialGradient(VW/2,VH/2,VH*.3,VW/2,VH/2,VH*.85);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(20,0,6,'+Math.min(.85,a)+')');g.fillStyle=gr;g.fillRect(0,0,VW,VH)}
  g.font='600 21px "EB Garamond"';const gt=goalText(),gw=Math.max(300,g.measureText(gt).width+34);
  g.fillStyle='rgba(12,8,20,.6)';g.beginPath();g.roundRect(16,14,gw,48,16);g.fill();g.textAlign='left';g.fillStyle='#ffe3a3';g.fillText(gt,32,45);
  const inv=Object.keys(S.inv);if(inv.length){g.fillStyle='rgba(12,8,20,.6)';g.beginPath();g.roundRect(16,68,34+inv.length*52,52,16);g.fill();inv.forEach((id,i)=>drawItem(id,48+i*52,94,.9,true))}
  g.font='600 19px "EB Garamond"';g.textAlign='right';g.fillStyle='#e9dcc0';g.fillText('Dom 1 · '+roomName(),VW-22,36);{const v=(document.querySelector('script[src*="hub.js"]')||{}).src||'';g.save();g.font='500 12px "EB Garamond"';g.textAlign='left';g.fillStyle='rgba(200,190,220,.45)';g.fillText('verzia '+(v.split('v=')[1]||'?')+(TIK2()?' · Tik 16':' · Tik načítava…'),12,VH-8);g.restore()}g.font='600 16px "EB Garamond"';g.fillStyle='#a99bb8';g.fillText((muted?'zvuk vypnutý (N)':'N = zvuk')+' · Esc = mapa',VW-22,56);
  g.fillStyle='#bfe0ff';g.fillText('◆ '+(shGet()[1]||[]).length+'/3',VW-22,76);
  {const [x,y,w,h]=LOOKB;g.fillStyle=S.look?'rgba(217,164,65,.92)':'rgba(12,8,20,.6)';g.beginPath();g.roundRect(x,y,w,h,18);g.fill();g.strokeStyle='rgba(255,227,163,.5)';g.lineWidth=1.5;g.stroke();
    g.font='600 19px "EB Garamond"';g.textAlign='center';g.fillStyle=S.look?'#1b1020':'#ffe3a3';g.fillText(S.look?'◉ Späť k Torovi (M)':'◎ Rozhliadnuť sa (M)',x+w/2,y+25)}
  if(S.roomT>0&&S.sc==='B'){g.globalAlpha=Math.min(1,S.roomT*1.5);g.font='700 30px "Cinzel Decorative",serif';g.textAlign='center';g.fillStyle='#f0e2bf';g.fillText(SCN.name,VW/2,160);g.globalAlpha=1}
  if(S.prompt){g.font='600 23px "EB Garamond"';const w=g.measureText(S.prompt).width+30,x=(p.x-S.cam)*Z,y=(p.y-S.camY)*Z+22;g.fillStyle='rgba(217,164,65,.92)';g.beginPath();g.roundRect(clamp(x-w/2,10,VW-w-10),Math.min(y,VH-150),w,34,17);g.fill();g.fillStyle='#1b1020';g.textAlign='center';g.fillText(S.prompt,clamp(x,w/2+10,VW-w/2-10),Math.min(y,VH-150)+24)}
  if(S.hint){g.font='600 21px "EB Garamond"';const w=g.measureText(S.hint).width+40;g.fillStyle='rgba(12,8,20,.78)';g.beginPath();g.roundRect(VW/2-w/2,72,w,40,18);g.fill();g.fillStyle='#ffe3a3';g.textAlign='center';g.fillText(S.hint,VW/2,99)}
  drawCaptions();
  if(S.caught){const k=S.caught.t,a=Math.min(1,k*1.6);g.fillStyle='rgba(70,0,12,'+(.55*a)+')';g.fillRect(0,0,VW,VH);if(k>.9){g.fillStyle='rgba(0,0,0,'+Math.min(1,(k-.9)*2)+')';g.fillRect(0,0,VW,VH)}}
  const f=Math.max(S.fade,S.trans?Math.min(1,S.trans.t/.3):0);if(f>0){g.fillStyle='rgba(0,0,0,'+Math.min(1,f)+')';g.fillRect(0,0,VW,VH)}}
// Hádanka s hodinami: Grokove detaily hodín bez ručičiek (PRIORITA 15 D) + ručičky ako sprity, otáčajú sa plynulo okolo stredu ciferníka
const DC={x:VW/2,y:330,r:220};
const DIALS={kuku:{img:'img/dom1/zaber-kukucka-detail.webp',cx:639,cy:428,R:172,dy:-60},clock:{img:'img/dom1/zaber-otcove-hodiny-detail.webp',cx:634,cy:178,R:148,dy:120}};
const HANDS={h:{img:'img/dom1/rucicka-hodinova.webp',px:64,py:482,tip:176},m:{img:'img/dom1/rucicka-minutova.webp',px:64,py:482,tip:36}};
function hand(H,cx,cy,len,ang,w){const im=zab(H.img);if(!im){g.save();g.strokeStyle='#2a1a10';g.lineCap='round';g.lineWidth=w;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.sin(ang)*len,cy-Math.cos(ang)*len);g.stroke();g.restore();return}
  const s=len/(H.py-H.tip);g.save();g.translate(cx,cy);g.rotate(ang);g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=8;g.shadowOffsetX=4;g.shadowOffsetY=5;g.drawImage(im,-H.px*s,-H.py*s,128*s,512*s);g.restore()}
function dial(cx,cy,R,hour,title,sub){
  const u=S.ui,D=DIALS[u&&u.kind==='kuku'?'kuku':'clock'],Z=zab(D.img);
  g.fillStyle='#07050c';g.fillRect(0,0,VW,VH);
  if(Z){g.drawImage(Z,0,D.dy,VW,VH);cx=D.cx;cy=D.cy+D.dy;R=D.R}
  DC.x=cx;DC.y=cy;DC.r=R;
  if(!Z){g.fillStyle='#4a2a16';g.beginPath();g.arc(cx,cy,R+22,0,TAU);g.fill();g.fillStyle='#efe3c4';g.beginPath();g.arc(cx,cy,R,0,TAU);g.fill();
    g.fillStyle='#3a2414';g.font='600 40px "EB Garamond"';g.textAlign='center';g.textBaseline='middle';for(let i=1;i<=12;i++){const a=i/12*TAU;g.fillText(i,cx+Math.sin(a)*(R-40),cy-Math.cos(a)*(R-40))}g.textBaseline='alphabetic'}
  // ručička plynulo dobieha na zvolenú hodinu (najkratšou cestou)
  if(u){if(u.ha==null)u.ha=hour;let d=((hour-u.ha)%12+18)%12-6;u.ha+=d*Math.min(1,.2);}
  const ha=(u?u.ha:hour)/12*TAU;
  hand(HANDS.m,cx,cy,R*.86,0,6);hand(HANDS.h,cx,cy,R*.6,ha,12);
  g.fillStyle='#d9a441';g.beginPath();g.arc(cx,cy,R*.06,0,TAU);g.fill();g.fillStyle='#5a3a18';g.beginPath();g.arc(cx,cy,R*.025,0,TAU);g.fill();
  const tb=Math.max(120,D.dy+70);let gr=g.createLinearGradient(0,0,0,tb);gr.addColorStop(0,'rgba(5,3,10,1)');gr.addColorStop(Math.max(0,(D.dy-10)/tb),'rgba(5,3,10,.9)');gr.addColorStop(1,'rgba(5,3,10,0)');g.fillStyle=gr;g.fillRect(0,0,VW,tb);
  gr=g.createLinearGradient(0,VH-170,0,VH);gr.addColorStop(0,'rgba(5,3,10,0)');gr.addColorStop(1,'rgba(5,3,10,.9)');g.fillStyle=gr;g.fillRect(0,VH-170,VW,170);
  g.textAlign='center';g.fillStyle='#f0e2bf';g.font='700 30px "Cinzel Decorative",serif';g.fillText(title,VW/2,54);
  g.font='600 26px "EB Garamond"';g.fillStyle='#ffe3a3';g.fillText(sub,VW/2,VH-74);g.font='600 21px "EB Garamond"';g.fillStyle='#cdb9e6';g.fillText('← → otáčaj ručičkou (alebo ťukni na číslo)  ·  ↓ potvrdiť  ·  ↑ späť',VW/2,VH-38)}
function drawUI(){const u=S.ui;
  if(u.type==='dial'){dial(VW/2,330,220,u.hour,u.kind==='kuku'?'Kukučkové hodiny':'Otcove hodiny',u.kind==='kuku'?'Na koľko hodín nastaviť kukučku?':'Nastav polnoc – 12 hodín.');return}
  g.fillStyle='rgba(5,3,10,.9)';g.fillRect(0,0,VW,VH);
  if(u.type==='zosit'){const Z=zab('img/dom1/zaber-zosit.webp');if(Z)zabCover(g,Z,Math.min(1,(S.t-u.t0)*2));else{g.save();g.translate(VW/2,330);g.rotate(-.03);g.fillStyle='#efe2c6';g.fillRect(-300,-220,600,440);g.restore()}
    // Elina detská kresba cez stranu: kukučka s ručičkou na hodine z fotky a šípka dolu k poklopu
    g.save();g.translate(VW/2+250,250);g.rotate(.05);g.fillStyle='rgba(250,240,215,.92)';g.beginPath();g.roundRect(-120,-120,240,250,10);g.fill();
    g.strokeStyle='#5a3a8a';g.lineWidth=4;g.lineCap='round';g.beginPath();g.arc(0,-20,62,0,TAU);g.stroke();
    const a=S.photoH/12*TAU;g.beginPath();g.moveTo(0,-20);g.lineTo(Math.sin(a)*40,-20-Math.cos(a)*40);g.stroke();g.beginPath();g.moveTo(0,-20);g.lineTo(0,-72);g.stroke();
    g.font='italic 700 26px Georgia,serif';g.fillStyle='#5a3a8a';g.textAlign='center';g.fillText('kuku! '+S.photoH,0,80);g.strokeStyle='#c04a6a';g.beginPath();g.moveTo(-70,108);g.lineTo(60,108);g.moveTo(-70,108);g.lineTo(-50,96);g.moveTo(-70,108);g.lineTo(-50,120);g.stroke();g.restore();
    g.font='600 27px "EB Garamond"';g.fillStyle='#fff4dc';g.textAlign='center';g.fillText('Ela mi tu nechala zošit: kukučka o '+S.photoH+'. hodine… a šípka dolu do dielne. Vedela, že prídem!',VW/2,VH-62);
    g.font='600 19px "EB Garamond"';g.fillStyle='#cdb9e6';g.fillText('Stlač ľubovoľnú klávesu',VW/2,VH-26)}}
function drawIntro(){const t=S.intro||0;g.fillStyle='#07050c';g.fillRect(0,0,VW,VH);{const Z=zab('img/dom1/zaber-uvod.webp');if(Z){zabCover(g,Z,Math.min(.5,t*.4));g.fillStyle='rgba(5,3,12,.35)';g.fillRect(0,0,VW,VH)}}g.textAlign='center';
  const L=[[0,'Tor skočil do zrkadla za Elou…'],[1.4,'…a ocitol sa v ich detskej izbe. Lenže za zrkadlom bolo všetko naopak.'],[3,'Všetky hodiny v dome stáli. Bolo 23:59.'],[4.6,'A niekde v tme cvakal strážnik Tik.']];
  g.font='600 33px "EB Garamond"';L.forEach(([t0,s],i)=>{if(t<t0)return;g.globalAlpha=clamp(t-t0,0,1);g.fillStyle='#e9dcc0';g.fillText(s,VW/2,240+i*56)});g.globalAlpha=1;
  if(t>6){g.font='600 24px "EB Garamond"';g.fillStyle='#ffe3a3';g.globalAlpha=.6+.4*Math.sin(S.time*3);g.fillText('Stlač ľubovoľnú klávesu',VW/2,VH-60);g.globalAlpha=1}}
function drawMemory(){const m=S.mem;g.fillStyle='#0b0d24';g.fillRect(0,0,VW,VH);const ZM=zab('img/dom1/zaber-spomienka.webp');if(ZM)zabCover(g,ZM,clamp(m/1.2,0,1));
  else{g.globalAlpha=clamp(m/1.2,0,1);const cx=VW/2,cy=300,gr=g.createRadialGradient(cx,cy,10,cx,cy,260);gr.addColorStop(0,'#ffffff');gr.addColorStop(.3,'#9fc3ff');gr.addColorStop(1,'rgba(30,40,120,0)');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,260,0,TAU);g.fill();
    const k=Math.max(.15,1-m/4);sprDraw(g,'boy','tor-otocka-2',cx,cy+130*k,false,1.4*k);g.globalAlpha=1}
  const L=[[1.2,90,'Tor skočil do zrkadla hlbšie…','700 32px "Cinzel Decorative",serif'],[3.5,560,'Elin zošit mu hrial vo vrecku.','600 28px "EB Garamond"'],[5.5,600,'Za zrkadlom je zima. Ale Ela je niekde tam vnútri.','600 31px "EB Garamond"']];
  g.textAlign='center';for(const [t0,y,s,f] of L){if(m<t0)continue;g.globalAlpha=clamp(m-t0,0,1);g.font=f;g.fillStyle='#fff4dc';g.fillText(s,VW/2,y)}g.globalAlpha=1;
  if(m>7){g.fillStyle='rgba(20,10,40,.8)';g.beginPath();g.roundRect(VW/2-320,642,640,56,28);g.fill();g.font='600 25px "EB Garamond"';g.fillStyle='#ffe3a3';g.fillText('Koniec Domu 1 · Enter = Dom 2 · Esc = mapa',VW/2,678)}}
function render(){
  if(S.scene==='title'){houseCard(g,1,'Stará hodináreň',S.time);return}
  if(S.scene==='wake'){drawIntro();return}
  if(S.scene==='memory'){drawMemory();return}
  g.fillStyle='#07050c';g.fillRect(0,0,VW,VH);const sh=S.shake>0?(Math.random()-.5)*S.shake*18:0,Z=S.zoom;
  g.save();g.translate(sh,sh*.5);g.scale(Z,Z);g.translate(-S.cam,-S.camY);drawBG();drawDepth();drawProps();if(S.p.hide){drawTor();drawTik()}else{drawTik();torLit()}drawFG();g.restore();
  drawLight();
  const th=S.scene==='play'&&!S.cut&&!S.caught&&!S.trans&&S.p.mode!=='climb'&&!S.p.hide?nearThing():null;S.prompt=th?th.label:null;
  atmos(g,(S.p.x-S.cam)*Z,(S.p.y-50-S.camY)*Z,S.cam*Z,S.camY*Z,S.time,VW,VH);drawHUD();if(S.ui)drawUI();LUMI2MINI.draw(g)}
function fit(){const s=Math.min(innerWidth/VW,innerHeight/VH);cv.style.width=VW*s+'px';cv.style.height=VH*s+'px'}
addEventListener('resize',fit);fit();
let last=performance.now();
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;if(S.shake>0)S.shake-=dt;update(dt);render();requestAnimationFrame(loop)}
requestAnimationFrame(loop);
window.LUMI2={get S(){return S},mid:()=>startMidnight(),start:()=>{S.scene='play';startGame()},tp:(sc,f,x)=>{S.scene='play';enterScene(sc,f,x)},give:(...a)=>a.forEach(i=>S.inv[i]=1)};
}
