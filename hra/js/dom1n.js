// LUMI 2 – Dom 1 nanovo: dom v reze, každá izba má hĺbku (maľba ElevenLabs), oživené predmety, Tik hliadkuje
(()=>{
const cv=document.getElementById('c'),g=cv.getContext('2d'),VH=720;let VW=1280;
// na celú obrazovku: šírka plátna podľa pomeru strán displeja (bez čiernych pásov a bez deformácie)
function fit(){const a=innerWidth/innerHeight;VW=Math.round(Math.max(900,Math.min(1800,VH*a)));if(cv.width!==VW)cv.width=VW;cv.height=VH;
  const s=Math.min(innerWidth/VW,innerHeight/VH);cv.style.width=Math.round(VW*s)+'px';cv.style.height=Math.round(VH*s)+'px'}
addEventListener('resize',fit);fit();
function goFull(){const d=document;if(d.fullscreenElement||d.webkitFullscreenElement)return;const el=d.documentElement;try{const r=(el.requestFullscreen||el.webkitRequestFullscreen).call(el);if(r&&r.then)r.then(()=>{try{screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}).catch(()=>{})}catch(e){}}
const MOB=matchMedia('(pointer:coarse)').matches;
const T2=document.getElementById('touch2');if(T2)T2.style.visibility='visible';
const V='?v=2301d';
const IMG={};for(const k of ['dom','kyvadlo','konik','kyv-hodiny','kyv-stena','lampa-vyp','kukucka-vtak'])
  {IMG[k]=new Image();IMG[k].src='img/dom1n/'+k+'.webp'+V}
IMG.ohen=new Image();IMG.ohen.src='img/dom1/krb-ohen.webp?v=2102f';
IMG.rebrik=new Image();IMG.rebrik.src='img/prostredie/rebrik-drevo.webp';
const ok=i=>i&&i.complete&&i.naturalWidth>0;
if(typeof SPR!=='undefined')SPR.tik2={img:'img/tik2.webp?v=2102d',s:.5,fr:{"tik2-chodza-1":[0,0,280,400,-130,-398],"tik2-chodza-2":[282,0,235,398,-108,-396],"tik2-chodza-3":[519,0,229,403,-100,-401],"tik2-chodza-4":[750,0,200,404,-76,-402],"tik2-chodza-5":[952,0,231,401,-102,-399],"tik2-chodza-6":[1185,0,273,398,-120,-396],"tik2-chodza-7":[1460,0,278,397,-119,-395],"tik2-chodza-8":[1740,0,305,396,-128,-395],"tik2-chodza-9":[0,406,280,400,-130,-398],"tik2-chodza-10":[282,406,235,401,-107,-399],"tik2-chodza-11":[519,406,223,408,-95,-406],"tik2-chodza-12":[744,406,201,405,-76,-403],"tik2-chodza-13":[947,406,234,402,-100,-400],"tik2-chodza-14":[1183,406,272,397,-119,-395],"tik2-chodza-15":[1457,406,282,394,-119,-392],"tik2-chodza-16":[1741,406,303,395,-127,-393],"tik2-otocka-1":[0,816,126,410,-63,-409],"tik2-otocka-2":[128,816,169,413,-84,-412],"tik2-otocka-3":[299,816,165,414,-82,-413],"tik2-otocka-4":[466,816,168,407,-84,-406],"tik2-otocka-5":[636,816,165,410,-82,-409],"tik2-otocka-6":[803,816,121,405,-60,-404],"tik2-hlada-1":[926,816,166,411,-82,-410],"tik2-hlada-2":[1094,816,210,410,-105,-409],"tik2-hlada-3":[1306,816,225,410,-112,-409],"tik2-hlada-4":[1533,816,235,408,-118,-408],"tik2-hlada-5":[1770,816,242,406,-121,-405],"tik2-hlada-6":[0,1232,182,397,-90,-396],"tik2-hlada-7":[184,1232,153,406,-77,-405],"tik2-hlada-8":[339,1232,157,413,-78,-412],"tik2-hlada-9":[498,1232,156,412,-78,-412],"tik2-hlada-10":[656,1232,157,410,-78,-409],"tik2-nahana-1":[815,1232,390,391,-229,-389],"tik2-nahana-2":[1207,1232,385,387,-229,-385],"tik2-nahana-3":[1594,1232,309,395,-160,-394],"tik2-nahana-4":[0,1647,369,385,-225,-383],"tik2-nahana-5":[371,1647,395,383,-228,-381],"tik2-nahana-6":[768,1647,380,386,-229,-385],"tik2-nahana-7":[1150,1647,391,393,-229,-391],"tik2-nahana-8":[1543,1647,384,389,-229,-387],"tik2-nahana-9":[0,2042,296,396,-151,-395],"tik2-nahana-10":[298,2042,369,387,-223,-385],"tik2-nahana-11":[669,2042,394,386,-229,-385],"tik2-nahana-12":[1065,2042,379,387,-229,-385],"tik2-rebrik-1":[1446,2042,146,407,-72,-406],"tik2-rebrik-2":[1594,2042,144,407,-72,-406],"tik2-rebrik-3":[1740,2042,144,395,-71,-395],"tik2-rebrik-4":[1886,2042,144,406,-72,-405],"tik2-rebrik-5":[0,2451,144,413,-72,-412],"tik2-rebrik-6":[146,2451,141,413,-70,-412],"tik2-rebrik-7":[289,2451,143,413,-71,-412],"tik2-rebrik-8":[434,2451,140,413,-69,-412],"tik2-oprava-1":[576,2451,204,412,-102,-411],"tik2-oprava-2":[782,2451,203,412,-101,-411],"tik2-oprava-3":[987,2451,204,412,-102,-411],"tik2-oprava-4":[1193,2451,202,412,-101,-411],"tik2-oprava-5":[1397,2451,199,408,-99,-407],"tik2-oprava-6":[1598,2451,199,407,-99,-406],"tik2-oprava-7":[1799,2451,198,406,-98,-406],"tik2-oprava-8":[0,2866,200,407,-99,-406],"tik2-chyta-1":[202,2866,290,410,-145,-409],"tik2-chyta-2":[494,2866,312,410,-156,-410],"tik2-chyta-3":[808,2866,389,409,-194,-408],"tik2-chyta-4":[1199,2866,390,409,-195,-408],"tik2-chyta-5":[1591,2866,343,418,-171,-418],"tik2-chyta-6":[0,3286,332,408,-169,-407]}};
const W=3840,H=2160;
// ===== podlahy (y čiary chôdze v pixeloch obrázka) =====
const FL=[
  {n:'pivnica',y:2080,x0:1470,x1:3080},
  {n:'prízemie',y:1605,x0:650,x1:3130,yf:x=>x<1525?1650:1605},
  {n:'poschodie',y:935,x0:1370,x1:3050},
  {n:'povala',y:408,x0:1330,x1:3020}];
const FY=(f,x)=>FL[f].yf?FL[f].yf(x):FL[f].y;
// schody v hale (prízemie → poschodie), rebrík na povalu, poklop do pivnice
const LINKS=[
  {k:'st',a:{f:1,x:1935},b:{f:2,x:2335},path:[[1935,1605],[2285,1290],[2335,935]]},
  {k:'lad',a:{f:2,x:2985},b:{f:3,x:2985}},
  {k:'lad',a:{f:0,x:1790},b:{f:1,x:1790},trap:true}];
const TORH=172,TIKK=1.2;
const keys={},pressed={};
const MAP={ArrowLeft:'L',KeyA:'L',ArrowRight:'R',KeyD:'R',ArrowUp:'U',KeyW:'U',ArrowDown:'D',KeyS:'D',KeyE:'D',Space:'U',Escape:'X',KeyN:'N'};
let AC=null,started=false;const AU={};
function snd(n,loop,vol){const a=new Audio('snd/'+n+'.mp3');a.loop=!!loop;a.volume=vol||0;return a}
function audio(){if(started)return;started=true;
  const ML=['hudba-dom1-pokoj-1','hudba-dom1-pokoj-2'];let mi=0;AU.mus=snd(ML[0],false,.38*(LSET.mus??1));AU.mus.addEventListener('ended',()=>{mi=1-mi;AU.mus.src='snd/'+ML[mi]+'.mp3';AU.mus.play().catch(()=>{})});AU.ohen=snd('amb-ohen',true,0);
  for(const k of ['mus','ohen'])AU[k].play().catch(()=>{})}
const kd=k=>{if(!keys[k])pressed[k]=true;keys[k]=true;audio()},ku=k=>{keys[k]=false};
addEventListener('keydown',e=>{const k=MAP[e.code];if(k){kd(k);e.preventDefault()}});
addEventListener('keyup',e=>{const k=MAP[e.code];if(k)ku(k)});
for(const b of document.querySelectorAll('#touch button,#touch2 button')){const k=MAP[b.dataset.k];
  b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);b.classList.add('on');kd(k);if(MOB)goFull()});
  for(const ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,()=>{b.classList.remove('on');ku(k)})}
cv.addEventListener('pointerdown',()=>{audio();if(MOB)goFull()});
const SFX={};function sfx(n,vol=.4,rate=1){if(!started||LSET.mute)return;let a=SFX[n];if(!a)a=SFX[n]=new Audio('snd/'+n+'.mp3');const c=a.cloneNode();c.volume=Math.min(1,vol*(LSET.sfx??1));c.playbackRate=rate;c.play().catch(()=>{})}

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const S={t:0,p:{x:1750,y:935,f:2,face:1,wd:0,mv:false,mode:'walk',lk:null,lt:0},cam:1100,camY:500,Z:.95,
  lamp:true,horse:{a:0,v:0},cuck:{t:12,out:0},flash:0,tik:{x:2600,f:1,face:-1,ph:0,wait:0},dust:[]};
window.LUMI2={S};
for(let i=0;i<120;i++)S.dust.push({x:600+Math.random()*2600,y:300+Math.random()*1800,r:.8+Math.random()*1.8,vx:(Math.random()-.5)*5,vy:-2-Math.random()*4,ph:Math.random()*6});

// ===== svetlá v dome (pre žiaru aj farbu postáv) =====
const LIGHTS=[ // x,y,polomer,farba,mihotanie
  [1302,762,260,'255,170,80',1],[2470,700,330,'140,255,120',0,'lamp'],[1390,1350,220,'255,160,70',1],[2070,1270,200,'255,170,80',1],
  [2810,1450,520,'255,130,40',2],[3040,1415,200,'255,170,80',1],[2270,1990,220,'255,170,80',1],[1910,1035,180,'255,170,80',1]];
const MOON=[[1745,690,300],[2920,630,240],[2170,1820,280],[3400,1260,260],[790,1180,260]];
function lightAt(x,y){let w=0,c=[0,0,0];for(const L of LIGHTS){if(L[6]==='lamp'&&!S.lamp)continue;const d=Math.hypot(x-L[0],(y-L[1])*1.3),k=clamp(1-d/(L[2]*2.2),0,1);if(k>0){w+=k;const q=L[3].split(',').map(Number);for(let i=0;i<3;i++)c[i]+=q[i]*k}}
  let m=0;for(const M of MOON){m+=clamp(1-Math.hypot(x-M[0],y-M[1])/(M[2]*2.4),0,1)}return {w:Math.min(1,w),c:w?c.map(v=>v/w):[255,170,80],m:Math.min(1,m)}}

// ===== postavy zafarbené svetlom izby =====
const TC=document.createElement('canvas');TC.width=600;TC.height=600;const tg=TC.getContext('2d');
function litSprite(set,key,x,y,flip,k){if(!sprReady(set))return;const f=SPR[set].fr[key];if(!f)return;const s=SPR[set].s*k;
  tg.setTransform(1,0,0,1,0,0);tg.globalCompositeOperation='source-over';tg.clearRect(0,0,600,600);
  const ox=300,oy=580;tg.save();tg.translate(ox,oy);if(flip)tg.scale(-1,1);tg.drawImage(SPRI[set],f[0],f[1],f[2],f[3],f[4]*s,f[5]*s,f[2]*s,f[3]*s);tg.restore();
  const L=lightAt(x,y-80);tg.globalCompositeOperation='source-atop';
  tg.fillStyle='rgba(10,12,28,'+(0.5-0.32*L.w-0.1*L.m)+')';tg.fillRect(0,0,600,600);
  if(L.w>0.05){const gr=tg.createLinearGradient(0,0,600,0);const c='rgba('+L.c.map(Math.round).join(',')+',';gr.addColorStop(0,c+(.28*L.w)+')');gr.addColorStop(1,c+(.08*L.w)+')');tg.fillStyle=gr;tg.fillRect(0,0,600,600)}
  tg.fillStyle='rgba(120,160,255,'+(0.06+0.16*L.m)+')';tg.fillRect(0,0,600,600);
  g.drawImage(TC,x-ox,y-oy)}
function shadow(x,y,w,a){const gr=g.createRadialGradient(x,y,0,x,y,w);gr.addColorStop(0,'rgba(0,0,6,'+a+')');gr.addColorStop(1,'rgba(0,0,6,0)');g.save();g.translate(x,y);g.scale(1,.25);g.translate(-x,-y);g.fillStyle=gr;g.fillRect(x-w,y-w,w*2,w*2);g.restore()}

function boyKey(p){
  if(p.mode==='lad'){const n=nfr('boy','tor-rebrik-');return 'tor-rebrik-'+(1+Math.floor(p.cl*9)%n)}
  if(p.mv){const n=nfr('boy','tor-chodza-');return 'tor-chodza-'+(1+Math.floor(p.wd/22*n/8)%n)}
  const n=nfr('boy','tor-stoji-');return 'tor-stoji-'+(1+Math.floor(S.t*4*n/6)%n)}

// ===== pohyb Tora =====
function linkAt(p,dir){// dir +1 = hore, -1 = dole
  for(const L of LINKS){const e=dir>0?L.a:L.b;if(e.f===p.f&&Math.abs(p.x-e.x)<(L.k==='st'?60:45))return L}return null}
function updTor(dt){const p=S.p;
  const ax=(keys.R?1:0)-(keys.L?1:0);
  if(p.mode==='walk'){
    if(pressed.U){const L=linkAt(p,1);if(L){p.mode=L.k;p.lk=L;p.lt=0;p.x=L.a.x;if(L.k==='lad')p.face=1}}
    else if(pressed.D){const L=linkAt(p,-1);if(L){p.mode=L.k;p.lk=L;p.lt=1;p.x=L.b.x}else interact()}
    if(p.mode==='walk'){p.mv=!!ax;if(ax)p.face=ax;const F=FL[p.f];const ox=p.x;p.x=clamp(p.x+ax*300*dt,F.x0,F.x1);p.wd+=Math.abs(p.x-ox);p.y=FY(p.f,p.x);
      if(p.mv&&Math.floor((p.wd-Math.abs(p.x-ox))/176)!==Math.floor(p.wd/176))sfx('s-step',.2,.9+Math.random()*.2);if(!p.mv)p.wd=0}
  }else{const L=p.lk,len=L.k==='st'?1.6:1.4;const dir=(keys.U||keys.R&&L.k==='st'?1:0)-(keys.D||keys.L&&L.k==='st'?1:0);
    p.lt=clamp(p.lt+dir*dt/len,0,1);p.mv=!!dir;if(L.k==='st'&&dir)p.face=dir>0?1:-1;p.cl=(p.cl||0)+(dir?dt:0);
    if(L.path){const P=L.path,u=p.lt<.8?p.lt/.8:1+(p.lt-.8)/.2,i=Math.min(P.length-2,Math.floor(u)),q=u-i;p.x=P[i][0]+(P[i+1][0]-P[i][0])*q;p.y=P[i][1]+(P[i+1][1]-P[i][1])*q}else{const ya=FY(L.a.f,L.a.x),yb=FY(L.b.f,L.b.x);p.x=L.a.x+(L.b.x-L.a.x)*p.lt;p.y=ya+(yb-ya)*p.lt}
    if(L.k==='st'&&dir){const o=p.wd;p.wd+=Math.abs(dir)*dt*260;if(Math.floor(o/176)!==Math.floor(p.wd/176))sfx('s-step',.22,.85)}
    if(p.lt>=1&&dir>0){p.mode='walk';p.f=L.b.f;p.y=FY(p.f,p.x)}else if(p.lt<=0&&dir<0){p.mode='walk';p.f=L.a.f;p.y=FY(p.f,p.x)}}}
function interact(){const p=S.p;if(p.f===2&&Math.abs(p.x-2470)<130){S.lamp=!S.lamp;sfx('lever',.35,1.4)}}

// ===== Tik hliadkuje na prízemí =====
function updTik(dt){const t=S.tik;
  if(t.wait>0){t.wait-=dt;if(t.wait<=0)t.face*=-1;return}
  t.x+=t.face*95*dt;t.ph+=dt;if(t.x<1560||t.x>3080){t.x=clamp(t.x,1560,3080);t.wait=2.5}
  const p=S.p;if(p.mode==='walk'&&p.f===1&&!S.flash&&Math.sign(p.x-t.x)===t.face&&Math.abs(p.x-t.x)<360){caught()}}
function caught(){S.flash=1.2;sfx('s-crash',.5)}

function update(dt){S.t+=dt;if(pressed.X){location.hash='';location.reload();return}
  if(S.flash>0){const o=S.flash;S.flash=Math.max(0,S.flash-dt);if(o>.6&&S.flash<=.6){const p=S.p;p.mode='walk';p.f=2;p.x=1780;p.y=FY(2,p.x)}}
  updTor(dt);updTik(dt);
  // koník sa rozhojdá, keď okolo neho Tor prejde
  const h=S.horse,p=S.p;if(p.f===2&&p.mode==='walk'&&p.mv&&Math.abs(p.x-2045)<70&&Math.abs(h.v)<.3&&Math.abs(h.a)<.03){h.v=(p.face>0?1:-1)*.55;sfx('h-vrzanie',.25,1.3)}
  h.v+=(-h.a*9-h.v*.55)*dt;h.a+=h.v*dt;
  // kukučka
  const c=S.cuck;c.t-=dt;if(c.t<=0){c.out=2.2;c.t=18+Math.random()*10;const d=Math.hypot(p.x-1205,p.y-1500);sfx('cuckoo',clamp(.55-d/3000,.05,.55))}if(c.out>0)c.out-=dt;
  // kamera
  const vw=VW/S.Z,vh=VH/S.Z;const tx=clamp(p.x-vw/2+p.face*vw*.08,0,W-vw),ty=clamp(p.y-vh*.78,0,H-vh);
  S.cam+=(tx-S.cam)*Math.min(1,dt*3);S.camY+=(ty-S.camY)*Math.min(1,dt*3);
  // zvuk okolia: praskanie ohňa pri krbe
  if(started){const df=Math.hypot(p.x-2810,(p.y-1500)*1.5);AU.ohen.volume=clamp(.6-df/1400,0,.6)*(LSET.sfx??1);
}
  for(const q of S.dust){q.x+=q.vx*dt+Math.sin(S.t*.7+q.ph)*3*dt;q.y+=q.vy*dt;if(q.y<250){q.y=2100;q.x=600+Math.random()*2600}}
  for(const k in pressed)pressed[k]=false}

// ===== kreslenie =====
function swing(img,px,py,ox,oy,ang,clip){if(!ok(img))return;g.save();if(clip){g.beginPath();g.rect(...clip);g.clip()}g.translate(px,py);g.rotate(ang);g.drawImage(img,-ox,-oy);g.restore()}
function render(){const Z=S.Z,cx=S.cam,cy=S.camY,t=S.t,p=S.p;
  g.setTransform(1,0,0,1,0,0);g.fillStyle='#05040a';g.fillRect(0,0,VW,VH);
  g.setTransform(Z,0,0,Z,-cx*Z,-cy*Z);
  if(ok(IMG.dom))g.drawImage(IMG.dom,0,0);
  // kyvadlá hodín
  swing(IMG['kyv-hodiny'],1707,1275,19,3,Math.sin(t*Math.PI/1.1)*.07,[1686,1270,42,158]);
  swing(IMG['kyv-stena'],1542,1194,14,2,Math.sin(t*Math.PI/.8+1)*.12);
  // obrie kyvadlo v pivnici
  const ka=Math.sin(t*Math.PI/2.2)*.42;
  {const bx=2070+Math.sin(ka)*250;shadow(bx,2082,110,.45)}
  swing(IMG.kyvadlo,2070,1690,105,20,ka);
  // hojdací koník
  if(ok(IMG.konik)){g.save();g.translate(2045,898);g.rotate(S.horse.a);g.drawImage(IMG.konik,-100,-153);g.restore()}
  // lampa vypnutá
  if(!S.lamp&&ok(IMG['lampa-vyp']))g.drawImage(IMG['lampa-vyp'],2380,600);
  // oheň v krbe
  if(ok(IMG.ohen)){const fr=Math.floor(t*10)%8,fw=183,fh=200;g.globalCompositeOperation='lighter';g.globalAlpha=.85;g.drawImage(IMG.ohen,fr*fw,0,fw,fh,2752,1338,112,124);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  // kukučka vyletí z dvierok
  if(S.cuck.out>0&&ok(IMG['kukucka-vtak'])){const u=S.cuck.out,o=Math.min(1,Math.min(2.2-u,u)*4);g.save();g.beginPath();g.rect(1100,1060,180,80);g.clip();g.drawImage(IMG['kukucka-vtak'],1202-26-o*30,1080,52,52);g.restore()}
  // postavy
  const t2=S.tik,tk=TIKK;shadow(t2.x,FY(1,t2.x)+2,90,.5);
  const tkey=t2.wait>0?'tik2-chodza-1':'tik2-chodza-'+(1+Math.floor(t2.ph*2.45)%16);litSprite('tik2',tkey,t2.x,FY(1,t2.x)+4,t2.face<0,tk);
  if(!(S.flash>.6)){if(p.mode==='walk')shadow(p.x,p.y+2,60,.55);litSprite('boy',boyKey(p),p.x,p.y+4,p.mode==='lad'?false:p.face<0,1)}
  // rebríky (pred Torom, aby lezenie vyzeralo, že je na ňom)
  if(ok(IMG.rebrik)){for(const L of LINKS)if(L.k==='lad'){const y0=FY(L.b.f,L.b.x)-40,y1=FY(L.a.f,L.a.x)+6;g.globalAlpha=p.mode==='lad'&&p.lk===L?.75:1;g.drawImage(IMG.rebrik,L.a.x-38,y0,76,y1-y0);g.globalAlpha=1}}
  // svetlá: mihotanie sviečok, krb, lampa, lampáš Tika
  g.globalCompositeOperation='lighter';
  for(const L of LIGHTS){if(L[6]==='lamp'&&!S.lamp)continue;const fl=L[4]===2?.85+.15*Math.sin(t*9)+.08*Math.sin(t*23):L[4]?.9+.1*Math.sin(t*11+L[0]):1;const r=L[2]*fl;
    const gr=g.createRadialGradient(L[0],L[1],0,L[0],L[1],r);gr.addColorStop(0,'rgba('+L[3]+','+(L[4]===2?.22:.14)+')');gr.addColorStop(1,'rgba('+L[3]+',0)');g.fillStyle=gr;g.fillRect(L[0]-r,L[1]-r,r*2,r*2)}
  {const lx=t2.x+t2.face*.21*172*tk*1.4,ly=FY(1,t2.x)-.36*172*tk*1.4;const gr=g.createRadialGradient(lx,ly,0,lx,ly,300);gr.addColorStop(0,'rgba(255,190,90,.3)');gr.addColorStop(1,'rgba(255,150,60,0)');g.fillStyle=gr;g.fillRect(lx-300,ly-300,600,600)}
  for(const q of S.dust){const a=.18*(0.5+0.5*Math.sin(t*1.3+q.ph));g.fillStyle='rgba(220,225,255,'+a+')';g.beginPath();g.arc(q.x,q.y,q.r,0,7);g.fill()}
  g.globalCompositeOperation='source-over';
  // stmavenie, keď je lampa vypnutá
  if(!S.lamp){const gr=g.createRadialGradient(2470,720,40,2470,720,520);gr.addColorStop(0,'rgba(4,6,18,.45)');gr.addColorStop(1,'rgba(4,6,18,0)');g.fillStyle=gr;g.fillRect(1950,200,1040,1040)}
  // ===== obrazovka =====
  g.setTransform(1,0,0,1,0,0);
  const gr=g.createRadialGradient(VW/2,VH*.55,VH*.4,VW/2,VH*.55,VH);gr.addColorStop(0,'rgba(3,2,10,0)');gr.addColorStop(1,'rgba(3,2,10,.6)');g.fillStyle=gr;g.fillRect(0,0,VW,VH);
  // nápoveda pri predmetoch
  let hint='';if(p.mode==='walk'){if(linkAt(p,1))hint=linkAt(p,1).k==='st'?'▲ hore po schodoch':'▲ vyliezť';else if(linkAt(p,-1))hint=linkAt(p,-1).k==='st'?'▼ dole po schodoch':'▼ zliezť dole';else if(p.f===2&&Math.abs(p.x-2470)<130)hint=S.lamp?'▼ zhasnúť lampu':'▼ rozsvietiť lampu'}
  if(hint){const sx=(p.x-cx)*Z,sy=(p.y-200-cy)*Z;g.font='600 20px "EB Garamond",serif';g.textAlign='center';g.fillStyle='rgba(10,8,20,.6)';const w=g.measureText(hint).width+24;g.fillRect(sx-w/2,sy-22,w,30);g.fillStyle='#f3e9d2';g.fillText(hint,sx,sy)}
  if(S.flash>0){const a=S.flash>.6?(1.2-S.flash)/.6:S.flash/.6;g.fillStyle='rgba(225,235,255,'+a+')';g.fillRect(0,0,VW,VH)}
  if(t<8){g.globalAlpha=Math.min(1,(8-t)/2);g.font='600 19px "EB Garamond",serif';g.textAlign='center';g.fillStyle='#d8cdee';g.fillText('Nový Dom 1 (skúška): ◀ ▶ chôdza, ▲ ▼ schody a rebríky, ▼ pri lampe ju zapne/zhasne, Esc menu',VW/2,VH-20);g.globalAlpha=1}
}
let last=performance.now();
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;update(dt);render();requestAnimationFrame(loop)}
requestAnimationFrame(loop);
})();
