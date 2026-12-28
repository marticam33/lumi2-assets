// LUMI 2 – skúšobná izba Domu 1 „do hĺbky“ (nočná mora 2,5D): blízka kamera, chôdza aj do hĺbky izby, hmla, mesačný lúč, prach, popredie s paralaxou
(()=>{
const cv=document.getElementById('c'),g=cv.getContext('2d'),VW=1280,VH=720;
const T2=document.getElementById('touch2');if(T2)T2.style.visibility='visible';
const V='?v=2301a';
const IMG={};for(const [k,s] of [['bg','izba-detska-0'],['fgl','izba-detska-fgl'],['fgr','izba-detska-fgr']]){IMG[k]=new Image();IMG[k].src='img/dom1/'+s+'.webp'+V}
const ok=i=>i&&i.complete&&i.naturalWidth>0;
if(typeof SPR!=='undefined')SPR.tik2={img:'img/tik2.webp?v=2102d',s:.5,fr:{"tik2-chodza-1":[0,0,280,400,-130,-398],"tik2-chodza-2":[282,0,235,398,-108,-396],"tik2-chodza-3":[519,0,229,403,-100,-401],"tik2-chodza-4":[750,0,200,404,-76,-402],"tik2-chodza-5":[952,0,231,401,-102,-399],"tik2-chodza-6":[1185,0,273,398,-120,-396],"tik2-chodza-7":[1460,0,278,397,-119,-395],"tik2-chodza-8":[1740,0,305,396,-128,-395],"tik2-chodza-9":[0,406,280,400,-130,-398],"tik2-chodza-10":[282,406,235,401,-107,-399],"tik2-chodza-11":[519,406,223,408,-95,-406],"tik2-chodza-12":[744,406,201,405,-76,-403],"tik2-chodza-13":[947,406,234,402,-100,-400],"tik2-chodza-14":[1183,406,272,397,-119,-395],"tik2-chodza-15":[1457,406,282,394,-119,-392],"tik2-chodza-16":[1741,406,303,395,-127,-393],"tik2-otocka-1":[0,816,126,410,-63,-409],"tik2-otocka-2":[128,816,169,413,-84,-412],"tik2-otocka-3":[299,816,165,414,-82,-413],"tik2-otocka-4":[466,816,168,407,-84,-406],"tik2-otocka-5":[636,816,165,410,-82,-409],"tik2-otocka-6":[803,816,121,405,-60,-404],"tik2-hlada-1":[926,816,166,411,-82,-410],"tik2-hlada-2":[1094,816,210,410,-105,-409],"tik2-hlada-3":[1306,816,225,410,-112,-409],"tik2-hlada-4":[1533,816,235,408,-118,-408],"tik2-hlada-5":[1770,816,242,406,-121,-405],"tik2-hlada-6":[0,1232,182,397,-90,-396],"tik2-hlada-7":[184,1232,153,406,-77,-405],"tik2-hlada-8":[339,1232,157,413,-78,-412],"tik2-hlada-9":[498,1232,156,412,-78,-412],"tik2-hlada-10":[656,1232,157,410,-78,-409],"tik2-nahana-1":[815,1232,390,391,-229,-389],"tik2-nahana-2":[1207,1232,385,387,-229,-385],"tik2-nahana-3":[1594,1232,309,395,-160,-394],"tik2-nahana-4":[0,1647,369,385,-225,-383],"tik2-nahana-5":[371,1647,395,383,-228,-381],"tik2-nahana-6":[768,1647,380,386,-229,-385],"tik2-nahana-7":[1150,1647,391,393,-229,-391],"tik2-nahana-8":[1543,1647,384,389,-229,-387],"tik2-nahana-9":[0,2042,296,396,-151,-395],"tik2-nahana-10":[298,2042,369,387,-223,-385],"tik2-nahana-11":[669,2042,394,386,-229,-385],"tik2-nahana-12":[1065,2042,379,387,-229,-385],"tik2-rebrik-1":[1446,2042,146,407,-72,-406],"tik2-rebrik-2":[1594,2042,144,407,-72,-406],"tik2-rebrik-3":[1740,2042,144,395,-71,-395],"tik2-rebrik-4":[1886,2042,144,406,-72,-405],"tik2-rebrik-5":[0,2451,144,413,-72,-412],"tik2-rebrik-6":[146,2451,141,413,-70,-412],"tik2-rebrik-7":[289,2451,143,413,-71,-412],"tik2-rebrik-8":[434,2451,140,413,-69,-412],"tik2-oprava-1":[576,2451,204,412,-102,-411],"tik2-oprava-2":[782,2451,203,412,-101,-411],"tik2-oprava-3":[987,2451,204,412,-102,-411],"tik2-oprava-4":[1193,2451,202,412,-101,-411],"tik2-oprava-5":[1397,2451,199,408,-99,-407],"tik2-oprava-6":[1598,2451,199,407,-99,-406],"tik2-oprava-7":[1799,2451,198,406,-98,-406],"tik2-oprava-8":[0,2866,200,407,-99,-406],"tik2-chyta-1":[202,2866,290,410,-145,-409],"tik2-chyta-2":[494,2866,312,410,-156,-410],"tik2-chyta-3":[808,2866,389,409,-194,-408],"tik2-chyta-4":[1199,2866,390,409,-195,-408],"tik2-chyta-5":[1591,2866,343,418,-171,-418],"tik2-chyta-6":[0,3286,332,408,-169,-407]}};
// ===== svet = pixely obrázka izby (3840×1440) =====
const W=3840,H=1440;
const YF=1335,YB=1135,KF=1,KBK=.6;            // predný a zadný okraj podlahy, kde sa dá chodiť; mierka postáv vpredu/vzadu
const depthK=y=>KBK+(KF-KBK)*(y-YB)/(YF-YB);
const XL=y=>560+(YF-y)*0.9, XR=y=>3420-(YF-y)*0.7; // podlaha sa dozadu zužuje
const TORH=205,TIKH=330;                       // výška Tora a Tika vpredu (px obrázka)
const keys={},pressed={};
const MAP={ArrowLeft:'L',KeyA:'L',ArrowRight:'R',KeyD:'R',ArrowUp:'U',KeyW:'U',ArrowDown:'D',KeyS:'D',Escape:'X',KeyN:'N'};
let AC=null,mus=null;
function audio(){if(AC)return;try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}
  mus=new Audio('snd/hudba-dom1-dobrodruzstvo.mp3');mus.loop=true;mus.volume=.45*(LSET.mus??1);mus.play().catch(()=>{})}
const kd=k=>{if(!keys[k])pressed[k]=true;keys[k]=true;audio()},ku=k=>{keys[k]=false};
addEventListener('keydown',e=>{const k=MAP[e.code];if(k){kd(k);e.preventDefault()}});
addEventListener('keyup',e=>{const k=MAP[e.code];if(k)ku(k)});
for(const b of document.querySelectorAll('#touch button,#touch2 button')){const k=MAP[b.dataset.k];
  b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);b.classList.add('on');kd(k)});
  for(const ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,()=>{b.classList.remove('on');ku(k)})}
cv.addEventListener('pointerdown',()=>audio());
const STEP=new Audio('snd/s-step.mp3');
function step(k){const a=STEP.cloneNode();a.volume=Math.min(1,.18*k*(LSET.sfx??1));a.playbackRate=.9+Math.random()*.2;a.play().catch(()=>{})}

const S={t:0,p:{x:900,y:1300,face:1,wd:0,mv:false},cam:0,camY:0,Z:.63,
  tik:{x:2900,y:1150,face:-1,ph:0,wait:0,turn:0},dust:[],fog:[]};
window.LUMI2={S};
// prach v troch hĺbkach
for(let i=0;i<140;i++){const d=[.85,1,1.25][i%3];S.dust.push({x:Math.random()*W,y:300+Math.random()*1100,d,r:(d>1?3.2:d<1?1.2:2)*(0.6+Math.random()*.8),vx:(Math.random()-.5)*6,vy:-2-Math.random()*5,ph:Math.random()*6})}
// hmla nad zadnou podlahou
for(let i=0;i<16;i++)S.fog.push({x:Math.random()*W,y:1020+Math.random()*190,r:260+Math.random()*320,v:6+Math.random()*10,a:.05+Math.random()*.07});

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
// mesačný lúč z okna (súradnice obrázka): štvoruholník okno → podlaha
const BEAM=[[2200,450],[2430,470],[2300,1190],[1640,1170]];
function inBeam(x,y){// jednoduchý test: vodorovne medzi ľavým a pravým okrajom lúča v danej výške
  const t=clamp((y-460)/(1180-460),0,1),l=2200+(1640-2200)*t,r=2430+(2300-2430)*t;return x>l&&x<r?Math.min(1,Math.min(x-l,r-x)/120):0}
const CANDLE=[1328,668];
// lúč predkreslený raz v štvrtinovej veľkosti s rozmazanými okrajmi
const BEAMC=document.createElement('canvas');BEAMC.width=W/4;BEAMC.height=H/4;{const b=BEAMC.getContext('2d');b.filter='blur(14px)';b.scale(.25,.25);b.beginPath();b.moveTo(...BEAM[0]);for(const q of BEAM.slice(1))b.lineTo(...q);b.closePath();
  const gr=b.createLinearGradient(2300,460,1950,1180);gr.addColorStop(0,'rgba(170,200,255,.11)');gr.addColorStop(1,'rgba(170,200,255,.025)');b.fillStyle=gr;b.fill()}

// ===== postavy s farbou svetla izby =====
const TC=document.createElement('canvas');TC.width=512;TC.height=512;const tg=TC.getContext('2d');
function litSprite(set,key,x,y,flip,k,light,warm){// nakreslí sprite do pomocného plátna, stmaví a zafarbí podľa svetla
  if(!sprReady(set))return;const f=SPR[set].fr[key];if(!f)return;const s=SPR[set].s*k;
  tg.setTransform(1,0,0,1,0,0);tg.globalCompositeOperation='source-over';tg.clearRect(0,0,512,512);
  const ox=256,oy=500;tg.save();tg.translate(ox,oy);if(flip)tg.scale(-1,1);tg.drawImage(SPRI[set],f[0],f[1],f[2],f[3],f[4]*s,f[5]*s,f[2]*s,f[3]*s);tg.restore();
  tg.globalCompositeOperation='source-atop';
  tg.fillStyle='rgba(8,12,30,'+(0.62-0.42*light)+')';tg.fillRect(0,0,512,512);
  tg.fillStyle='rgba(120,160,255,'+(0.12+0.2*light)+')';tg.fillRect(0,0,512,512);
  if(warm>0){const gr=tg.createLinearGradient(0,0,512,0);gr.addColorStop(0,'rgba(255,150,60,'+(.35*warm)+')');gr.addColorStop(.6,'rgba(255,150,60,0)');tg.fillStyle=gr;tg.fillRect(0,0,512,512)}
  // mesačný lem zhora
  const rg=tg.createLinearGradient(0,oy-f[3]*s*1.05,0,oy-f[3]*s*.55);rg.addColorStop(0,'rgba(190,215,255,'+(.25+.35*light)+')');rg.addColorStop(1,'rgba(190,215,255,0)');tg.fillStyle=rg;tg.fillRect(0,0,512,512);
  g.drawImage(TC,x-ox,y-oy)}
function shadow(x,y,w,a){const gr=g.createRadialGradient(x,y,0,x,y,w);gr.addColorStop(0,'rgba(0,0,6,'+a+')');gr.addColorStop(1,'rgba(0,0,6,0)');g.save();g.translate(x,y);g.scale(1,.22);g.translate(-x,-y);g.fillStyle=gr;g.fillRect(x-w,y-w,w*2,w*2);g.restore()}

function boyKey(p){if(p.mv){const n=nfr('boy','tor-chodza-');const ph=p.wd/26*n/8;return 'tor-chodza-'+(1+Math.floor(ph)%n)}
  const n=nfr('boy','tor-stoji-');return 'tor-stoji-'+(1+Math.floor(S.t*4*n/6)%n)}
function drawTor(){const p=S.p,dk=depthK(p.y),k=TORH*dk/172;
  shadow(p.x,p.y+2,70*dk,.6);
  const light=Math.max(inBeam(p.x,p.y),.15),warm=clamp(1-Math.hypot(p.x-CANDLE[0],(p.y-CANDLE[1])*.5)/900,0,1)*.8;
  litSprite('boy',boyKey(p),p.x,p.y+4,p.face<0,k,light,warm)}
function drawTik(){const t=S.tik,dk=depthK(t.y),k=TIKH*dk/200;
  shadow(t.x,t.y+2,95*dk,.55);
  const key=t.wait>0?'tik2-chodza-1':'tik2-chodza-'+(1+Math.floor(t.ph*TKMc)%16);
  litSprite('tik2',key,t.x,t.y+4,t.face<0,k,Math.max(inBeam(t.x,t.y),.1),0)}
const TKMc=2.45;
// lampáš Tika – teplé svetlo v tme
function tikLantern(){const t=S.tik,dk=depthK(t.y),h=TIKH*dk;return [t.x+t.face*.21*h,t.y-.36*h,dk]}

function update(dt){S.t+=dt;const p=S.p;
  if(pressed.X){location.hash='';location.reload();return}pressed.X=false;
  let ax=(keys.R?1:0)-(keys.L?1:0),az=(keys.D?1:0)-(keys.U?1:0);
  const dk=depthK(p.y),sp=330*dk;
  p.mv=!!(ax||az);if(ax)p.face=ax;
  const ox=p.x,oy=p.y;
  p.y=clamp(p.y+az*sp*.55*dt,YB,YF);p.x=clamp(p.x+ax*sp*dt,XL(p.y),XR(p.y));
  const d=Math.hypot(p.x-ox,(p.y-oy)*1.6);const w0=p.wd;p.wd+=d/dk;
  const n=nfr('boy','tor-chodza-'),per=26*8/n*n/2;if(Math.floor(w0/per)!==Math.floor(p.wd/per))step(dk);
  if(!p.mv)p.wd=0;
  // Tik hliadkuje vzadu, otáča sa a postojí
  const t=S.tik;if(t.wait>0){t.wait-=dt;if(t.wait<=0)t.face*=-1}else{t.x+=t.face*110*depthK(t.y)*dt;t.ph+=dt;if(t.x<1150||t.x>3200){t.x=clamp(t.x,1150,3200);t.wait=2.5}}
  // kamera: drží sa Tora, mierne sa priblíži, keď ide do hĺbky
  const Z=.63*(1+.08*(1-dk)/(1-KBK));S.Z+=(Z-S.Z)*Math.min(1,dt*2);
  const vw=VW/S.Z,vh=VH/S.Z;const tx=clamp(p.x-vw/2+p.face*vw*.08,0,W-vw);S.cam+=(tx-S.cam)*Math.min(1,dt*3);
  const ty=clamp(H-vh-(1-dk)*60,0,H-vh);S.camY+=(ty-S.camY)*Math.min(1,dt*2);
  for(const q of S.dust){q.x+=q.vx*dt+Math.sin(S.t*.7+q.ph)*3*dt;q.y+=q.vy*dt;if(q.y<250){q.y=1400;q.x=Math.random()*W}}
  for(const f of S.fog){f.x+=f.v*dt;if(f.x-f.r>W)f.x=-f.r}
  for(const k in pressed)pressed[k]=false}

function render(){const Z=S.Z,cx=S.cam,cy=S.camY,t=S.t;
  g.setTransform(1,0,0,1,0,0);g.fillStyle='#05040a';g.fillRect(0,0,VW,VH);
  g.setTransform(Z,0,0,Z,-cx*Z,-cy*Z);
  if(ok(IMG.bg))g.drawImage(IMG.bg,0,0);
  // mihotanie sviečky
  const fl=1+.08*Math.sin(t*11)+.05*Math.sin(t*23.7);
  g.globalCompositeOperation='lighter';
  let gr=g.createRadialGradient(CANDLE[0],CANDLE[1],0,CANDLE[0],CANDLE[1],420*fl);gr.addColorStop(0,'rgba(255,150,60,.22)');gr.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=gr;g.fillRect(CANDLE[0]-500,CANDLE[1]-500,1000,1000);
  // mesačný lúč, jemne dýcha
  g.globalAlpha=.75+.25*Math.sin(t*.6);g.drawImage(BEAMC,0,0,W,H);g.globalAlpha=1;
  g.globalCompositeOperation='source-over';
  // hmla vzadu
  for(const f of S.fog){gr=g.createRadialGradient(f.x,f.y,0,f.x,f.y,f.r);gr.addColorStop(0,'rgba(120,140,190,'+f.a+')');gr.addColorStop(1,'rgba(120,140,190,0)');g.fillStyle=gr;g.save();g.translate(f.x,f.y);g.scale(1,.35);g.translate(-f.x,-f.y);g.fillRect(f.x-f.r,f.y-f.r,f.r*2,f.r*2);g.restore()}
  // postavy podľa hĺbky
  const L=[[S.tik.y,drawTik],[S.p.y,drawTor]].sort((a,b)=>a[0]-b[0]);
  // svetlo lampáša Tika
  const [lx,ly,ldk]=tikLantern();g.globalCompositeOperation='lighter';gr=g.createRadialGradient(lx,ly,0,lx,ly,520*ldk);gr.addColorStop(0,'rgba(255,190,90,.30)');gr.addColorStop(.25,'rgba(255,150,60,.12)');gr.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=gr;g.fillRect(lx-600,ly-600,1200,1200);g.globalCompositeOperation='source-over';
  for(const [,f] of L)f();
  g.globalCompositeOperation='lighter';gr=g.createRadialGradient(lx,ly,0,lx,ly,40*ldk);gr.addColorStop(0,'rgba(255,220,150,.9)');gr.addColorStop(1,'rgba(255,160,60,0)');g.fillStyle=gr;g.fillRect(lx-60,ly-60,120,120);
  // prach (v lúči svieti)
  for(const q of S.dust){const sx=q.x-(cx*(q.d-1)),b=inBeam(sx,q.y);const a=(.08+.6*b)*(0.6+0.4*Math.sin(t*1.3+q.ph));g.fillStyle='rgba(210,225,255,'+a+')';g.beginPath();g.arc(sx,q.y,q.r,0,7);g.fill()}
  g.globalCompositeOperation='source-over';
  // ===== obrazovka: popredie s paralaxou, tma, vinetácia =====
  g.setTransform(1,0,0,1,0,0);
  const vw=VW/Z,maxc=W-vw,u=maxc>0?cx/maxc:0;
  if(ok(IMG.fgl)){const h=VH*1.04,w=IMG.fgl.naturalWidth/IMG.fgl.naturalHeight*h;g.drawImage(IMG.fgl,-w*.42-u*700,VH-h,w,h)}
  if(ok(IMG.fgr)){const h=VH*1.04,w=IMG.fgr.naturalWidth/IMG.fgr.naturalHeight*h;g.drawImage(IMG.fgr,VW-w*.6+(1-u)*700,VH-h,w,h)}
  gr=g.createRadialGradient(VW/2,VH*.55,VH*.35,VW/2,VH*.55,VH*.95);gr.addColorStop(0,'rgba(3,2,10,0)');gr.addColorStop(1,'rgba(3,2,10,.78)');g.fillStyle=gr;g.fillRect(0,0,VW,VH);
  gr=g.createLinearGradient(0,0,0,VH*.3);gr.addColorStop(0,'rgba(3,2,10,.55)');gr.addColorStop(1,'rgba(3,2,10,0)');g.fillStyle=gr;g.fillRect(0,0,VW,VH*.3);
  if(t<9){g.globalAlpha=Math.min(1,(9-t)/2);g.font='600 20px "EB Garamond",serif';g.textAlign='center';g.fillStyle='#d8cdee';g.fillText('Skúšobná izba: ◀ ▶ chôdza, ▲ ▼ do hĺbky izby a späť, Esc späť do menu',VW/2,VH-24);g.globalAlpha=1}
}
let last=performance.now();
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;update(dt);render();requestAnimationFrame(loop)}
requestAnimationFrame(loop);
})();
