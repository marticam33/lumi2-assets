// LUMI 2 – Dom 2: dom lekárnika a skleník (Grokov prierez PRIORITA 30, časť A)
// Dve maľby tej istej scény: zamrznutá a teplá. Päť lámp rozohreje okolie, veľká pec v pivnici nakoniec roztopí celý dom.
// Šesť úlomkov Mesiaca, skrýše a návštevy Mrazivej panej. Búrka a úlohy pribudnú neskôr.
(()=>{
const cv=document.getElementById('c'),VH=720;let g=cv.getContext('2d');let VW=1280;
// na celú obrazovku: šírka plátna podľa pomeru strán displeja (bez čiernych pásov a bez deformácie)
function fit(){const a=innerWidth/innerHeight;VW=Math.round(Math.max(900,Math.min(1800,VH*a)));if(cv.width!==VW)cv.width=VW;cv.height=VH;
  const s=Math.min(innerWidth/VW,innerHeight/VH);cv.style.width=Math.round(VW*s)+'px';cv.style.height=Math.round(VH*s)+'px'}
addEventListener('resize',fit);fit();
function goFull(){const d=document;if(d.fullscreenElement||d.webkitFullscreenElement)return;const el=d.documentElement;try{const r=(el.requestFullscreen||el.webkitRequestFullscreen).call(el);if(r&&r.then)r.then(()=>{try{screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}).catch(()=>{})}catch(e){}}
const MOB=matchMedia('(pointer:coarse)').matches;
const T2=document.getElementById('touch2');if(T2)T2.style.visibility='visible';
const V='?v=2612n';
const IMG={};const im=(k,s)=>{IMG[k]=new Image();IMG[k].src=s+V};
for(const k of ['teplo','mraz'])im(k,'img/dom2l/'+k+'.webp');im('veci','img/dom2n/veci.webp');im('pani','img/dom2n/pani.webp');im('zivot','img/dom1n/zivot.webp');im('ulomok','img/efekty/ulomok.webp');im('ulik','img/efekty/ulomok-ikona.webp');im('lampa6','img/dom2l/lampa.webp');im('pec','img/dom2l/pec.webp');
const ok=i=>i&&i.complete&&i.naturalWidth>0;
if(typeof SPR!=='undefined'){SPR.tor21={img:'img/tor21.webp?v=2302p',s:.5,fr:{"tor-krci-1":[0,0,101,345,-51,-344],"tor-krci-2":[103,0,101,344,-51,-343],"tor-krci-3":[206,0,129,303,-65,-302],"tor-krci-4":[337,0,153,248,-77,-247],"tor-krci-5":[492,0,159,216,-80,-215],"tor-krci-6":[653,0,162,195,-82,-194],"tor-krci-7":[817,0,157,185,-79,-184],"tor-krci-8":[976,0,155,180,-78,-179],"tor-skryty-1":[1133,0,154,179,-78,-178],"tor-skryty-2":[1289,0,156,177,-79,-176],"tor-skryty-3":[1447,0,154,178,-78,-177],"tor-skryty-4":[1603,0,158,195,-80,-194],"tor-skryty-5":[1763,0,150,200,-76,-199],"tor-skryty-6":[1915,0,145,204,-73,-203],"tor-skryty-7":[2062,0,144,204,-73,-203],"tor-skryty-8":[2208,0,156,191,-79,-190],"tor-vlieza-1":[2366,0,101,346,-51,-345],"tor-vlieza-2":[2469,0,160,302,-81,-301],"tor-vlieza-3":[2631,0,121,255,-61,-254],"tor-vlieza-4":[2754,0,119,261,-60,-260],"tor-vlieza-5":[2875,0,121,261,-61,-260],"tor-vlieza-6":[2998,0,135,262,-68,-261],"tor-vlieza-7":[3135,0,213,224,-107,-223],"tor-vlieza-8":[3350,0,291,183,-146,-182],"tor-vlieza-9":[3643,0,314,177,-158,-176],"tor-vlieza-10":[0,348,287,167,-144,-166],"tor-vlieza-11":[289,348,266,124,-134,-123],"tor-vlieza-12":[557,348,256,100,-129,-99],"tor-vylieza-1":[815,348,258,102,-130,-101],"tor-vylieza-2":[1075,348,265,124,-133,-123],"tor-vylieza-3":[1342,348,257,158,-129,-157],"tor-vylieza-4":[1601,348,270,197,-136,-196],"tor-vylieza-5":[1873,348,303,202,-152,-201],"tor-vylieza-6":[2178,348,272,198,-137,-197],"tor-vylieza-7":[2452,348,224,265,-113,-264],"tor-vylieza-8":[2678,348,176,299,-89,-298],"tor-vylieza-9":[2856,348,120,342,-61,-341],"tor-vylieza-10":[2978,348,100,346,-51,-345]}};}
if(typeof SPR!=='undefined'){SPR.tor22={img:'img/tor22.webp?v=2302y',s:.5,fr:{"tor-paka-1":[0,0,100,346,-51,-345],"tor-paka-2":[102,0,119,344,-60,-343],"tor-paka-3":[223,0,154,340,-78,-339],"tor-paka-4":[379,0,234,333,-118,-332],"tor-paka-5":[615,0,232,333,-117,-332],"tor-paka-6":[849,0,192,339,-97,-338],"tor-paka-7":[1043,0,187,320,-94,-319],"tor-paka-8":[1232,0,189,316,-95,-315],"tor-paka-9":[1423,0,185,323,-93,-322],"tor-paka-10":[1610,0,190,314,-96,-313],"tor-ventil-1":[1802,0,171,345,-86,-344],"tor-ventil-2":[1975,0,169,345,-85,-344],"tor-ventil-3":[2146,0,177,346,-89,-345],"tor-ventil-4":[2325,0,155,346,-78,-345],"tor-ventil-5":[2482,0,147,346,-74,-345],"tor-ventil-6":[2631,0,144,341,-73,-340],"tor-ventil-7":[2777,0,161,336,-81,-335],"tor-ventil-8":[2940,0,153,334,-77,-333],"tor-ventil-9":[3095,0,162,335,-82,-334],"tor-ventil-10":[3259,0,140,339,-71,-338],"tor-ventil-11":[3401,0,159,341,-80,-340],"tor-ventil-12":[3562,0,174,342,-88,-341],"tor-studna-1":[3738,0,141,385,-71,-384],"tor-studna-2":[3881,0,145,385,-73,-384],"tor-studna-3":[0,387,161,385,-81,-384],"tor-studna-4":[163,387,187,385,-94,-384],"tor-studna-5":[352,387,175,385,-88,-384],"tor-studna-6":[529,387,162,385,-83,-384],"tor-studna-7":[693,387,157,385,-79,-384],"tor-studna-8":[852,387,141,385,-71,-384],"tor-studna-9":[995,387,154,385,-78,-384],"tor-studna-10":[1151,387,173,385,-87,-384],"tor-studna-11":[1326,387,175,385,-89,-384],"tor-studna-12":[1503,387,160,385,-82,-384],"tor-retiazka-1":[1665,387,100,346,-51,-345],"tor-retiazka-2":[1767,387,180,348,-91,-347],"tor-retiazka-3":[1949,387,112,385,-57,-384],"tor-retiazka-4":[2063,387,109,385,-55,-384],"tor-retiazka-5":[2174,387,111,385,-56,-384],"tor-retiazka-6":[2287,387,145,324,-73,-323],"tor-retiazka-7":[2434,387,112,254,-57,-253],"tor-retiazka-8":[2548,387,116,253,-59,-252],"tor-retiazka-9":[2666,387,107,333,-54,-332],"tor-retiazka-10":[2775,387,101,345,-51,-344],"tor-truhla-1":[2878,387,100,346,-51,-345],"tor-truhla-2":[2980,387,101,340,-51,-339],"tor-truhla-3":[3083,387,195,285,-98,-284],"tor-truhla-4":[3280,387,196,265,-99,-264],"tor-truhla-5":[3478,387,225,261,-113,-260],"tor-truhla-6":[3705,387,223,259,-112,-258],"tor-truhla-7":[0,774,228,285,-115,-284],"tor-truhla-8":[230,774,163,320,-82,-319],"tor-truhla-9":[395,774,203,317,-102,-316],"tor-truhla-10":[600,774,211,315,-106,-314],"tor-dviha-1":[813,774,100,346,-51,-345],"tor-dviha-2":[915,774,113,342,-57,-341],"tor-dviha-3":[1030,774,176,276,-89,-275],"tor-dviha-4":[1208,774,187,247,-94,-246],"tor-dviha-5":[1397,774,171,290,-86,-289],"tor-dviha-6":[1570,774,115,345,-58,-344],"tor-dviha-7":[1687,774,101,347,-51,-346],"tor-dviha-8":[1790,774,98,347,-50,-346],"tor-leze-1":[1890,774,100,346,-51,-346],"tor-leze-2":[1992,774,163,347,-82,-347],"tor-leze-3":[2157,774,192,350,-97,-350],"tor-leze-4":[2351,774,178,336,-90,-336],"tor-leze-5":[2531,774,170,332,-86,-332],"tor-leze-6":[2703,774,183,289,-92,-289],"tor-leze-7":[2888,774,209,218,-105,-218],"tor-leze-8":[3099,774,196,195,-99,-195],"tor-leze-9":[3297,774,174,204,-88,-204],"tor-leze-10":[3473,774,161,217,-81,-217],"tor-zoskok-1":[3636,774,160,218,-81,-218],"tor-zoskok-2":[3798,774,224,334,-113,-334],"tor-zoskok-3":[0,1126,247,301,-124,-301],"tor-zoskok-4":[249,1126,177,291,-89,-291],"tor-zoskok-5":[428,1126,178,213,-90,-213],"tor-zoskok-6":[608,1126,167,294,-84,-294],"tor-zoskok-7":[777,1126,102,349,-51,-349],"tor-zoskok-8":[881,1126,100,346,-51,-346],"tor-chyteny-1":[983,1126,124,311,-63,-310],"tor-chyteny-2":[1109,1126,188,343,-95,-342],"tor-chyteny-3":[1299,1126,128,358,-65,-357],"tor-chyteny-4":[1429,1126,115,373,-58,-372],"tor-chyteny-5":[1546,1126,245,317,-123,-316],"tor-chyteny-6":[1793,1126,197,348,-99,-347],"tor-chyteny-7":[1992,1126,269,363,-135,-362],"tor-chyteny-8":[2263,1126,202,367,-102,-366],"tor-zapostel-1":[2467,1126,101,343,-51,-342],"tor-zapostel-2":[2570,1126,122,316,-62,-315],"tor-zapostel-3":[2694,1126,197,261,-99,-260],"tor-zapostel-4":[2893,1126,230,228,-116,-227],"tor-zapostel-5":[3125,1126,229,218,-115,-217],"tor-zapostel-6":[3356,1126,229,218,-115,-217],"tor-zapostel-7":[3587,1126,229,210,-115,-209],"tor-zapostel-8":[3818,1126,229,200,-115,-199],"tor-zapostel-9":[0,1501,229,194,-115,-193],"tor-zapostel-10":[231,1501,229,194,-115,-193],"tor-plazi-1":[462,1501,314,177,-158,-176],"tor-plazi-2":[778,1501,279,174,-140,-173],"tor-plazi-3":[1059,1501,291,173,-146,-172],"tor-plazi-4":[1352,1501,308,180,-155,-179],"tor-plazi-5":[1662,1501,307,173,-154,-172],"tor-plazi-6":[1971,1501,291,172,-146,-171],"tor-plazi-7":[2264,1501,300,175,-151,-174],"tor-plazi-8":[2566,1501,318,177,-160,-176],"tor-plazi-9":[2886,1501,286,174,-144,-173],"tor-plazi-10":[3174,1501,291,172,-146,-171],"tor-plazi-11":[3467,1501,291,175,-146,-174],"tor-plazi-12":[3760,1501,303,180,-152,-179]}};}
function setOf(set,key){if(typeof SPR==='undefined')return set;if(set==='boy'&&SPR.tor21&&SPR.tor21.fr[key])return 'tor21';if(set==='boy'&&SPR.tor22&&SPR.tor22.fr[key])return 'tor22';if(set==='tik2'&&SPR.tik22&&SPR.tik22.fr[key])return 'tik22';if(set==='tik2'&&SPR.tik21&&SPR.tik21.fr[key])return 'tik21';return set}
for(const q of ['boy','tor21','tor22'])if(typeof SPR!=='undefined'&&SPR[q])sprReady(q); // nech sú snímky pripravené skôr, než ich treba
const W=3840,H=2160;
// ===== podlahy: čiara chôdze v POPREDÍ podlahy, súradnice odmerané z Grokovho prierezu =====
const FL=[{n:'pivnica',y:2060,x0:930,x1:3020},{n:'prízemie',y:1556,x0:900,x1:3080},{n:'poschodie',y:1020,x0:880,x1:2960},{n:'skleník',y:476,x0:880,x1:2940}];
const FY=(f,x)=>FL[f].y;
const LINKS=[{k:'lad',a:{f:2,x:972},b:{f:3,x:1030}}]; // namaľovaný šikmý rebrík do skleníka
const TORK=1.22;
const ST={dole:1990,hore:1700},TR={x:1935,stoj:2112}; // schody v hale, poklop v podlahe
const keys={},pressed={};
const MAP={ArrowLeft:'L',KeyA:'L',ArrowRight:'R',KeyD:'R',ArrowUp:'U',KeyW:'U',ArrowDown:'D',KeyS:'D',KeyE:'D',Space:'U',Escape:'X'};
let started=false;const AU={};
function snd(n,loop,vol){const a=new Audio('snd/'+n+'.mp3');a.loop=!!loop;a.volume=vol||0;return a}
const MUS_CALM='hudba-dom1n-temna-b',MUS_CHASE='hudba-dom1n-nahanacka2';
function audio(){if(started)return;started=true;AU.mus=snd(MUS_CALM,true,.4*(LSET.mus??1));AU.chase=snd(MUS_CHASE,true,0);AU.fire=snd('amb-ohen',true,0);for(const k in AU)AU[k].play().catch(()=>{})}
const kd=k=>{if(!keys[k])pressed[k]=true;keys[k]=true;audio()},ku=k=>{keys[k]=false};
addEventListener('keydown',e=>{const k=MAP[e.code];if(k){kd(k);e.preventDefault()}});
addEventListener('keyup',e=>{const k=MAP[e.code];if(k)ku(k)});
for(const b of document.querySelectorAll('#touch button,#touch2 button')){const k=MAP[b.dataset.k];
  b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);b.classList.add('on');kd(k);if(MOB)goFull()});
  for(const ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,()=>{b.classList.remove('on');ku(k)})}
cv.addEventListener('pointerdown',()=>{audio();if(MOB)goFull()});
const SFX={};function sfxSeg(n,t0,dur,vol=.4,rate=1){if(!started||LSET.mute)return;let a=SFX[n];if(!a)a=SFX[n]=new Audio('snd/'+n+'.mp3');const c=a.cloneNode();c.volume=Math.min(1,vol*(LSET.sfx??1));c.playbackRate=rate;try{c.currentTime=t0}catch(e){}c.play().catch(()=>{});setTimeout(()=>{c.pause()},dur*1000/rate)}
function sfx(n,vol=.4,rate=1){if(!started||LSET.mute)return;let a=SFX[n];if(!a)a=SFX[n]=new Audio('snd/'+n+'.mp3');const c=a.cloneNode();c.volume=Math.min(1,vol*(LSET.sfx??1));c.playbackRate=rate;c.play().catch(()=>{})}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u,ease=u=>u*u*(3-2*u);

const S={t:0,p:{x:2560,y:1556,f:1,face:-1,wd:0,mv:false,mode:'walk',lk:null,lt:0},cam:900,camY:0,Z:.48,dust:[],thaw:[],msg:null,heat:78,cold:0,fire:[0,0,0,0,0,0],melts:[],lid:0,fog:[],seen:{},lives:3,flash:0,safeT:0,cp:null,hurt:0};
function say(t,d=3.6){S.msg={t,d,a:0}}
const lit=i=>S.fire[i]>0,litN=()=>S.fire.filter(q=>q>0).length;

// ===== päť lámp a veľká pec: lampa rozohreje len okolie, pec v pivnici nakoniec roztopí celý dom =====
// Tri lampy sú namaľované v dome, s:1 sú samostatné sprity; pec je posledná (PEC)
const LAMPS=[{f:2,x:1135,fy:1012,ly:832,s:1,n:'V spálni'},{f:2,x:2783,ly:830,n:'V knižnici'},{f:1,x:985,fy:1514,ly:1334,s:1,n:'Vo varni'},{f:1,x:2834,ly:1340,n:'V lekárni'},{f:3,x:2050,ly:285,n:'V skleníku'},{f:0,x:2640,fy:2050,ly:1940}],PEC=5;
// kam až siaha teplo: obdĺžniky [x0,y0,x1,y1]
const REG=[[[700,528,1622,1040]],[[2242,528,3010,1040]],[[700,1060,1622,1612]],[[2242,1060,3010,1612],[2990,1240,3180,1612]],[[700,0,3010,528]],[[0,0,W,H]]];
const MD=[9,9,9,9,10,12],FM=[.66,.74,.7,.74,.62,1.22]; // čas v sekundách a kam až ľad ustúpi (nad 1 = celé)
const DARO=1.3; // najprv sa rozhorí plameň, až potom sa pohne teplo
let HC=null;const hc=()=>{if(!HC&&ok(IMG.mraz)){HC=document.createElement('canvas');HC.width=W;HC.height=H;HC.getContext('2d').drawImage(IMG.mraz,0,0,W,H)}return HC};
// hranica tepla: malé pole (1 bod = 10 px) so vzdialenosťou od lampy a nerovnosťami, aby sa ľad roztápal nepravidelne
const MQ=10;const hsh=(x,y)=>{const v=Math.sin(x*127.1+y*311.7)*43758.5;return v-Math.floor(v)},vno=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=ease(x-i),v=ease(y-j);return lerp(lerp(hsh(i,j),hsh(i+1,j),u),lerp(hsh(i,j+1),hsh(i+1,j+1),u),v)};
function field(m){const R=REG[m.i],x=Math.max(0,Math.min(...R.map(q=>q[0]))-20),y=Math.max(0,Math.min(...R.map(q=>q[1]))-20),x1=Math.min(W,Math.max(...R.map(q=>q[2]))+20),y1=Math.min(H,Math.max(...R.map(q=>q[3]))+20),w=Math.ceil((x1-x)/MQ),h=Math.ceil((y1-y)/MQ);
  const D=new Float32Array(w*h),E=new Float32Array(w*h);let mx=0;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const X=x+(i+.5)*MQ,Y=y+(j+.5)*MQ,k=j*w+i;let e=0;for(const q of R){const v=Math.min(X-q[0],q[2]-X,Y-q[1],q[3]-Y);e=Math.max(e,clamp(.5+v/(2*MQ),0,1))}E[k]=e;if(!e)continue;const d=Math.hypot(X-m.x,(Y-m.y)*1.15);D[k]=d;if(d>mx)mx=d}
  for(let k=0;k<D.length;k++){const i=k%w,j=k/w|0;const z=m.i===PEC?.42:1;D[k]=D[k]/mx+((vno(i/9,j/9)-.5)*.2+(vno(i/3.2,j/3.2)-.5)*.1)*z}
  const mk=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},t=document.createElement('canvas');t.width=Math.ceil(w*MQ/2);t.height=Math.ceil(h*MQ/2);
  Object.assign(m,{bx:x,by:y,w,h,D,E,mc:mk(),gc:mk(),tc:t})}
function maskAt(m,f){const {w,h,D,E}=m,z=m.i===PEC?.42:1,ga=m.i===PEC?46:74,o=m.mc.getContext('2d'),q=m.gc.getContext('2d'),A=o.createImageData(w,h),G=q.createImageData(w,h);for(let k=0;k<D.length;k++){if(!E[k])continue;const v=f-D[k];A.data[k*4+3]=255*E[k]*ease(clamp(v/(.16*z)+.5,0,1));const b=v/(.07*z),g1=Math.exp(-b*b)*E[k];if(g1>.02){G.data[k*4]=255;G.data[k*4+1]=178;G.data[k*4+2]=88;G.data[k*4+3]=ga*g1}}o.putImageData(A,0,0);q.putImageData(G,0,0)}
function warm(m,c,s){const o=c.getContext('2d');o.globalCompositeOperation='source-over';o.clearRect(0,0,c.width,c.height);o.imageSmoothingQuality='high';o.drawImage(m.mc,0,0,m.w*MQ*s,m.h*MQ*s);o.globalCompositeOperation='source-in';const ww=Math.min(W-m.bx,m.w*MQ),hh=Math.min(H-m.by,m.h*MQ);o.drawImage(IMG.teplo,m.bx,m.by,ww,hh,0,0,ww*s,hh*s)}
function bake(m){const c=hc();if(!c)return;maskAt(m,FM[m.i]>1?9:FM[m.i]);const t=document.createElement('canvas');t.width=m.w*MQ;t.height=m.h*MQ;warm(m,t,1);c.getContext('2d').drawImage(t,m.bx,m.by);t.width=t.height=1}
function startMelt(i,x,y){const m={i,x,y,t:0,d:MD[i]};field(m);S.melts.push(m)}
const ZON=[[250,474,528],[590,1006,1060],[1122,1500,1612],[1674,2000,2150]]; // strop, podlaha a spodok poschodia
const DROP=[]; // cencúle a kvapky, ktoré padajú, keď k nim príde teplo
function updMelt(dt){if(VIDON){// topenie v hre ide presne s videom, aj na pomalom zariadení
    const v=VIDON.v,i=VIDON.i,z=(DARO+MD[i])*v.currentTime/((v.duration||9)-1.25);for(const m of S.melts)if(m.i===i)m.t=Math.max(m.t,z);S.fire[i]=Math.max(S.fire[i],z)}
  for(const m of S.melts){m.t+=dt;const u=clamp((m.t-DARO)/m.d,0,1);m.f=lerp(-.1,FM[m.i],1-(1-u)*(1-u*.35));maskAt(m,m.f);
    if(u>0&&u<1&&!(VIDON&&VIDON.i===m.i))for(let n=0;n<(m.i===PEC?7:3);n++){if(Math.random()>dt*22)continue;// náhodné miesto práve na hranici tepla
      for(let a=0;a<25;a++){const k=Math.random()*m.D.length|0;if(m.E[k]<1||Math.abs(m.D[k]-m.f)>.05)continue;const X=m.bx+(k%m.w)*MQ,Y=m.by+(k/m.w|0)*MQ;const z=ZON.find(q=>Y<q[2]);if(X<780||X>2940||!z)break;if(n%3===0)S.fog.push({x:X,y:Y,vx:(Math.random()-.5)*20,vy:-34-Math.random()*26,r:26+Math.random()*44,t:0,l:2.2,c:1});else{const ice=n%3===1&&Math.random()<.3;DROP.push({x:X,y:z[0]+Math.random()*30,v:0,bot:z[1],ice,h:46+Math.random()*50,wait:ice?.5+Math.random()*.3:0})}break}}
    if(m.t-DARO>=m.d){bake(m);m.done=1}}
  S.melts=S.melts.filter(m=>!m.done);
  for(const q of DROP){if(q.wait>0){q.wait-=dt;continue}q.v+=1500*dt;q.y+=q.v*dt;if(q.y+(q.ice?q.h*.5:0)>q.bot){q.dead=1;if(q.ice){sfx('ice',.13,1.5+Math.random()*.4);for(let i=0;i<5;i++)S.fog.push({x:q.x,y:q.bot,vx:(Math.random()-.5)*170,vy:-60-Math.random()*70,r:4+Math.random()*6,t:0,l:.6})}else S.fog.push({x:q.x,y:q.bot,vx:0,vy:-14,r:6,t:0,l:.35})}}
  for(let i=DROP.length-1;i>=0;i--)if(DROP[i].dead)DROP.splice(i,1)}
function drawDrops(){for(const q of DROP){if(q.ice)vec('cencul',q.x+(q.wait>0?Math.sin(S.t*60)*1.5:0),q.y,q.h,{ay:0,a:.92});else{g.fillStyle='rgba(200,228,255,.75)';g.beginPath();g.ellipse(q.x,q.y,1.8,4+Math.min(9,q.v*.012),0,0,7);g.fill()}}}
function drawHouse(){const c=hc();if(!c)return;const Z=S.Z,x=Math.max(0,S.cam-4),y=Math.max(0,S.camY-4),w=Math.min(W-x,VW/Z+8),h=Math.min(H-y,VH/Z+8);g.drawImage(c,x,y,w,h,x,y,w,h);
  for(const m of S.melts){if(m.f===undefined)continue;if(m.ft!==S.t){m.ft=S.t;warm(m,m.tc,.5)}g.drawImage(m.tc,m.bx,m.by,m.w*MQ,m.h*MQ);g.save();g.globalCompositeOperation='lighter';g.drawImage(m.gc,m.bx,m.by,m.w*MQ,m.h*MQ);g.restore()}}
// samostatné lampy: ten istý predmet, zamrznutý sa prelne do horiaceho
function drawLamps(){drawPec();const I=IMG.lampa6;if(!ok(I))return;const w=I.naturalWidth/2,h=I.naturalHeight,H1=282,W1=w/h*H1;LAMPS.forEach((q,i)=>{if(!q.s)return;const k=ease(clamp(S.fire[i]/1.4,0,1));shadow(q.x,q.fy-2,62,.5);if(k<1)g.drawImage(cold('lampa',I,1,'rgb(118,142,190)'),q.x-W1/2,q.fy-H1,W1,H1);if(k>0){g.save();g.globalAlpha=k;g.drawImage(I,0,0,w,h,q.x-W1/2,q.fy-H1,W1,H1);g.restore()}})}
function drawPec(){const I=IMG.pec;if(!ok(I))return;const q=LAMPS[PEC],w=I.naturalWidth/2,h=I.naturalHeight,H1=318,W1=w/h*H1,F=S.fire[PEC],k=ease(clamp(F/2,0,1)),n=Math.min(5,litN());shadow(q.x,q.fy-4,W1*.62,.6);const sh=F>0&&F<5?Math.sin(S.t*47)*1.4*(1-F/5):S.huk>0?Math.sin(S.t*53)*1.6:0;
  if(k<1){g.save();g.translate(q.x+sh,0);g.scale(-1,1);g.drawImage(cold('pec',I,1,'rgb(140,160,205)'),-W1/2,q.fy-H1,W1,H1);g.restore()}if(k>0){g.save();g.globalAlpha=k;g.drawImage(I,0,0,w,h,q.x-W1/2+sh,q.fy-H1,W1,H1);g.restore()}
  drawVent(sh);if(!F&&n){// každá zapálená lampa trochu rozožeraví ohnisko: hráč vidí, že pec s lampami súvisí
    const r=90,y=q.fy-H1*.3,a=n/5*(.55+.12*Math.sin(S.t*3)),gr=g.createRadialGradient(q.x,y,0,q.x,y,r);gr.addColorStop(0,'rgba(255,120,40,'+a+')');gr.addColorStop(1,'rgba(255,90,20,0)');g.save();g.globalCompositeOperation='lighter';g.fillStyle=gr;g.fillRect(q.x-r,y-r,r*2,r*2);g.restore()}}
// časti maľby, ktoré stoja PRED Torom: stĺpy v popredí a zábradlie schodov
const poly=q=>{const P=new Path2D();q.forEach((v,j)=>P[j?'lineTo':'moveTo'](v[0],v[1]));P.closePath();return P};
const PIL=[[2,1597,1645],[2,2218,2268],[1,1600,1645],[1,2219,2269]].map(([f,a,b])=>{const t=f===2?700:1230,c=f===2?1000:1540,e=f===2?1030:1580,k=f===2?4:11;return {f,x:(a+b)/2,P:poly([[a,t],[b,t],[b,c],[b+k,c+6],[b+k,e],[a-k,e],[a-k,c+6],[a,c]])}});
const RAIL=(()=>{const P=new Path2D();P.addPath(poly([[1772,1085],[1790,1085],[1976,1288],[1976,1308],[1966,1306]]));P.addPath(poly([[1967,1262],[1986,1262],[1986,1478],[1967,1478]]));
  for(const x of [1788,1823,1858,1893,1929])P.addPath(poly([[x-5,1100+(x-1788)*1.09],[x+5,1108+(x-1788)*1.09],[x+5,1236+(x-1788)*1.09],[x-5,1226+(x-1788)*1.09]]));return P})();
function front(P){g.save();g.clip(P);drawHouse();g.restore()}
const VE={lampa:[668,962,66,112],cencul:[623,962,41,120],lad:[404,962,215,190],hv0:[1136,962,80,80],hv1:[1220,962,80,80],hv2:[1304,962,80,80],hv3:[1388,962,80,80]};
function vec(n,x,y,h,o={}){const q=VE[n],i=IMG.veci;if(!ok(i))return;const w=(o.w??q[2]/q[3]*h);g.save();g.globalAlpha*=o.a??1;g.translate(x,y);if(o.r)g.rotate(o.r);if(o.fl)g.scale(-1,1);g.drawImage(i,q[0],q[1],q[2],q[3],-w*(o.ax??.5),-h*(o.ay??1),w,h);g.restore()}
function playAct(steps,done){S.act={steps,i:0,t:0,done,cur:null};S.p.mv=false;S.p.vx=0;const s=steps[0];if(s.on)s.on();S.act.cur=s.f(0)}
function updAct(dt){const a=S.act;if(!a)return false;const s=a.steps[a.i];a.t+=dt;const u=Math.min(1,a.t/s.d);a.cur=s.f(u);const p=S.p;p.x=a.cur.x;
  if(a.t>=s.d){if(s.end)s.end();a.i++;a.t=0;if(a.i>=a.steps.length){S.act=null;if(a.done)a.done();return true}const n=a.steps[a.i];if(n.on)n.on();a.cur=n.f(0)}return true}
function actAt(X,fl,parts,done){const p=S.p,x0=p.x,y=FY(p.f,X),f=p.f;const st=[];
  if(Math.abs(x0-X)>3)st.push({d:Math.abs(x0-X)/300,f:u=>({k:'tor-chodza-'+(1+Math.floor(u*Math.abs(x0-X)/22)%16),x:lerp(x0,X,u),y,sc:1,fl:X<x0})});
  for(const q of parts)st.push({d:q.d,on:q.on,end:q.end,f:u=>{if(q.tick)q.tick(u);const n=q.ks.length,i=q.fps?Math.floor(u*q.d*q.fps)%n:Math.min(n-1,Math.floor(u*n));return {k:q.ks[i],x:X,y,sc:1,fl}}});
  playAct(st,()=>{p.y=FY(f,p.x);p.face=fl?-1:1;if(done)done()})}
// ===== schody: Tor vyjde po namaľovaných stupňoch za strop a na poschodí vyjde z bočných dverí haly =====
const walkK=(i)=>'tor-chodza-'+(1+Math.floor(i)%16);
const SA=[2016,1500],SB=[1974,1452],SC=[1706,1132];
const seg=(a,b,d,fl,clip)=>({d,on:()=>sfx('s-step',.2),f:u=>({k:walkK(u*Math.hypot(b[0]-a[0],b[1]-a[1])/20),x:lerp(a[0],b[0],u),y:lerp(a[1],b[1],u),fl,clip})});
const hop=(a,b,d,fl)=>({d,f:u=>({k:walkK(u*24),x:lerp(a[0],b[0],u),y:lerp(a[1],b[1],u)-Math.abs(Math.sin(u*Math.PI*9))*4,fl,clip:'strop',st:1,q:Math.floor(u*9)}),tick:9});
function stairs(up){const p=S.p,y1=FY(1),y2=FY(2);
  if(up)playAct([...(Math.abs(p.x-2030)>4?[seg([p.x,y1],[2030,y1],Math.abs(p.x-2030)/300,p.x>2030)]:[]),seg([2030,y1],SA,.28,true),seg(SA,SB,.3,true),hop(SB,SC,2.1,true),
    {d:.45,on:()=>{p.f=2},f:u=>({k:walkK(u*6),x:1610,y:lerp(1132,1004,u),fl:false,clip:'nic'})},seg([1610,1004],[1745,y2],.6,false,'dvere')],()=>{p.f=2;p.y=y2;p.face=1});
  else playAct([...(Math.abs(p.x-1745)>4?[seg([p.x,y2],[1745,y2],Math.abs(p.x-1745)/300,p.x>1745)]:[]),seg([1745,y2],[1610,1004],.6,true,'dvere'),
    {d:.45,on:()=>{p.f=1},f:u=>({k:walkK(u*6),x:1706,y:lerp(1004,1132,u),fl:false,clip:'nic'})},hop(SC,SB,1.9,false),seg(SB,SA,.3,false),seg(SA,[2030,y1],.28,false)],()=>{p.f=1;p.y=y1;p.face=1})}
// ===== poklop: namaľované veko sa odklopí na pántoch vzadu, Tor zlezie po rebríku a veko za sebou zavrie =====
const TOP=[1800,2070],LIDQ={by:1514,fy:1578,b0:1815,b1:2054,f0:1800,f1:2070},LADY=[1548,2056];
// rebrík v studenom svetle, kým sa pivnica nerozohreje
let LADC=null;function ladIce(){if(!LADC){const i=IMG.rebrik,c=LADC=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;const o=c.getContext('2d');o.drawImage(i,0,0);o.globalCompositeOperation='source-atop';o.fillStyle='rgba(26,54,116,.55)';o.fillRect(0,0,c.width,c.height)}return LADC}
function drawTrap(){const u=S.lid;if(ok(IMG.rebrik)){g.save();const P=new Path2D();P.rect(1700,1637,480,460);if(u>0)P.addPath(poly([[LIDQ.b0+6,LIDQ.by+3],[LIDQ.b1-6,LIDQ.by+3],[LIDQ.f1-9,LIDQ.fy-6],[LIDQ.f0+9,LIDQ.fy-6]]));
    if(u>0){const q=LIDQ;g.save();g.clip(poly([[q.b0+4,q.by+2],[q.b1-4,q.by+2],[q.f1-7,q.fy-5],[q.f0+7,q.fy-5]]));const gr=g.createLinearGradient(0,q.by,0,q.fy);gr.addColorStop(0,'#1d1410');gr.addColorStop(.35,'#0c0809');gr.addColorStop(1,'#050407');g.fillStyle=gr;g.fillRect(1780,1500,320,90);g.restore()}
    shadow(TR.x,2056,70,.5);g.clip(P);const w=clamp((S.fire[PEC]-3)/4,0,1),L=[TR.x-40,LADY[0]-16,80,LADY[1]-LADY[0]+16];g.filter='brightness(.62)';if(w>0)g.drawImage(IMG.rebrik,...L);if(w<1&&ladIce()){g.globalAlpha=1-w;g.drawImage(LADC,...L)}g.restore()}
  if(u<=0)return;// veko: riadky namaľovaného veka premietnuté do pootočenej roviny (hĺbka 120, pánty vzadu)
  const c=hc();if(!c)return;const q=LIDQ,th=u*1.85,D=118,dep=Math.cos(th),up=Math.sin(th),N=32,pt=v=>{const z=v*D*dep,h=v*D*up,k=z/D,sc=1+k*.13;return {y:q.by+(q.fy-q.by)*k-h*sc*.86,a:lerp(q.b0,TR.x,0)-(TR.x-q.b0)*(sc-1)*.98,b:q.b1+(q.b1-TR.x)*(sc-1)*.98}};
  g.save();if(th>.9)g.filter='brightness('+lerp(.8,.55,clamp((th-.9)/.6,0,1))+')';
  for(let i=0;i<N;i++){const v0=i/N,v1=(i+1)/N,A=pt(v0),B=pt(v1),sy=q.by+(q.fy-q.by)*v0,sh=(q.fy-q.by)/N,sa=lerp(q.b0,q.f0,v0),sb=lerp(q.b1,q.f1,v0),y=Math.min(A.y,B.y),h=Math.abs(B.y-A.y);if(h<.05)continue;g.drawImage(c,sa,sy,sb-sa,Math.max(.8,sh),A.a,y-.4,A.b-A.a,h+.9)}
  g.restore();const E=pt(1),t=7*Math.min(1,u*3);g.fillStyle='#17100c';g.fillRect(E.a,E.y-(th>1.57?0:0),E.b-E.a,t*Math.abs(dep)+2)}
const lidTo=(a,b,d,x,y,fl)=>({d,on:()=>sfx('door',.3,1.25),f:u=>{S.lid=lerp(a,b,ease(u));return {k:'tor-truhla-'+(b>a?1+Math.min(5,Math.floor(u*6)):6-Math.min(5,Math.floor(u*6))),x,y,fl}}});
function trapDown(){const p=S.p,y1=FY(1),y0=FY(0),X=TR.stoj;playAct([...(Math.abs(p.x-X)>4?[seg([p.x,y1],[X,y1],Math.abs(p.x-X)/300,p.x>X)]:[]),lidTo(0,1,.9,X,y1,true),
  {d:.55,f:u=>({k:walkK(u*7),x:lerp(X,TR.x,u),y:lerp(y1,LADY[0]+6,u),fl:true,clip:'diera'})},
  {d:1.25,on:()=>sfx('rattle',.3),f:u=>({k:'tor-rebrik-'+(1+Math.floor(u*14)%12),x:TR.x,y:lerp(LADY[0]+6,1820,u),clip:'diera2'})},
  {d:.8,on:()=>{p.f=0;sfx('s-place',.3,.8)},f:u=>{S.lid=1-ease(u);return {k:'tor-rebrik-'+(1+Math.floor(u*8)%12),x:TR.x,y:lerp(1820,1960,u),clip:'dole'}}},
  {d:.6,end:()=>{S.lid=0;sfx('s-land',.3)},f:u=>({k:'tor-rebrik-'+(1+Math.floor(u*7)%12),x:TR.x,y:lerp(1960,y0,u),clip:'dole'})}],()=>{p.f=0;p.y=y0;p.x=TR.x})}
function trapUp(){const p=S.p,y1=FY(1),y0=FY(0),X=TR.stoj;playAct([...(Math.abs(p.x-TR.x)>4?[seg([p.x,y0],[TR.x,y0],Math.abs(p.x-TR.x)/300,p.x>TR.x)]:[]),
  {d:1,on:()=>sfx('rattle',.3),f:u=>({k:'tor-rebrik-'+(1+Math.floor(u*12)%12),x:TR.x,y:lerp(y0,1830,u),clip:'dole'})},
  {d:.8,on:()=>sfx('door',.3,1.25),f:u=>{S.lid=ease(u);return {k:'tor-rebrik-'+(1+Math.floor(u*4)%12),x:TR.x,y:lerp(1830,1800,u),clip:'dole'}}},
  {d:1.2,on:()=>{p.f=1},f:u=>({k:'tor-rebrik-'+(1+Math.floor(u*13)%12),x:TR.x,y:lerp(1800,LADY[0]+6,u),clip:'diera2'})},
  {d:.55,f:u=>({k:walkK(u*7),x:lerp(TR.x,X,u),y:lerp(LADY[0]+6,y1,u),fl:false,clip:'diera'})},lidTo(1,0,.8,X,y1,true)],()=>{S.lid=0;p.f=1;p.y=y1;p.x=X;p.face=1})}
// ===== rozsvietenie lampy =====
const REACH=['tor-retiazka-1','tor-retiazka-2','tor-retiazka-3','tor-retiazka-4'],BACKR=['tor-retiazka-6','tor-retiazka-7','tor-retiazka-8','tor-retiazka-9'];
function light(i){const q=LAMPS[i],left=S.p.x<q.x,X=q.x+(left?-54:54);actAt(X,!left,[{ks:REACH,d:.7},{ks:['tor-retiazka-4','tor-retiazka-5'],fps:3,d:.8,on:()=>sfx('pec-zapalenie',.5),end:()=>{S.fire[i]=.01;S.cp=i;startMelt(i,q.x,q.ly);if(i===3)hrajVid('lekaren')}},{ks:BACKR,d:.5}],()=>{
  const n=5-LAMPS.filter((q,j)=>j<PEC&&lit(j)).length;if(n)say(q.n+' sa oteplilo, ale zima sa drží v kútoch.',4);else{say('Čo to dole zahučalo? Išlo to z pivnice…',5);S.huk=2.6;sfx('rattle',.5,.5);sfx('pec-zapalenie',.25,.6)}})}
// pec: kým nesvietia všetky lampy, Tor ju len prezrie
function furnace(){const all=LAMPS.every((q,j)=>j===PEC||lit(j));if(!S.vent&&S.part){nasadKoleso();return}
  if(!S.vent||!all){actAt(VENT.stoj,false,[{ks:['tor-ventil-1','tor-ventil-2'],d:.5},{ks:S.vent?['tor-ventil-2','tor-ventil-1','tor-ventil-2']:['tor-ventil-1'],d:.9,on:()=>S.vent&&sfx('rattle',.3,1.2),tick:u=>{if(S.vent)S.va=.06*Math.sin(u*30)}}],()=>{S.va=0;say(!S.vent?(S.seen.kom?'Sem patrí to koleso.':'Z tejto pece kedysi hrialo celý dom. Niekto z nej ale odniesol koleso…'):litN()?'Už sa trochu hýbe! Ako keby cítila každú lampu hore.':'Primrznuté. Aj oheň v nej asi zamrzol…',5)});return}
  actAt(VENT.stoj,false,[{ks:Array.from({length:12},(_,i)=>'tor-ventil-'+(1+i)),d:2.4,fps:10,on:()=>sfx('rattle',.45,.8),tick:u=>S.va=u*u*7},{ks:['tor-ventil-12'],d:.5,on:()=>sfx('pec-zapalenie',.8,.8),end:()=>{S.fire[PEC]=.01;startMelt(PEC,LAMPS[PEC].x,LAMPS[PEC].ly);S.show=MD[PEC]+DARO+2.5;hrajVid('dom');sfx('rattle',.4,.6)}}],()=>{})}
function near(p){if(p.mode!=='walk'||S.act||p.jh)return null;if(p.f===KOM)return p.x<400?{lab:'▼ späť do pivnice',D:zKomory}:!S.part&&!S.vent&&Math.abs(p.x-1150)<110?{lab:'▼ zdvihnúť koleso',D:vezmiKoleso}:null;if(p.f===0&&p.x<1040&&!lit(PEC))return {lab:'▼ vliezť do diery',D:doKomory};if(!lit(PEC)&&p.f===0&&Math.abs(LAMPS[PEC].x-p.x)<170)return {lab:!S.vent&&S.part?'▼ nasadiť koleso':S.vent&&LAMPS.every((q,j)=>j===PEC||lit(j))?'▼ roztočiť koleso':'▼ pozrieť pec',D:furnace};for(let i=0;i<PEC;i++){const q=LAMPS[i];if(!lit(i)&&q.f===p.f&&Math.abs(q.x-p.x)<95)return {lab:'▼ rozsvietiť lampu',D:()=>light(i),x:q.x}}
  if(p.f===1&&p.x>1960&&p.x<2150)return {lab:Math.abs(p.x-TR.stoj)<100?'▲ hore schodmi · ▼ otvoriť poklop':'▲ hore schodmi',U:()=>stairs(1),D:Math.abs(p.x-TR.stoj)<100?trapDown:null};
  if(p.f===1&&p.x>1760&&p.x<2160)return {lab:'▼ otvoriť poklop',D:trapDown};
  if(p.f===2&&p.x>1660&&p.x<1830)return {lab:'▼ dole schodmi',D:()=>stairs(0)};
  if(p.f===0&&Math.abs(p.x-TR.x)<60)return {lab:'▲ hore cez poklop',U:trapUp};
  if(p.f===3&&!S.vitr&&Math.abs(p.x-VIT.x)<95)return {lab:glaN()===6&&lit(PEC)?'▼ zložiť vitráž':'▼ pozrieť rám',D:kOknu};
  for(const h of HIDES)if(h.f===p.f&&Math.abs(h.x-p.x)<Math.max(58,h.w*.4))return {lab:'▼ schovať sa',D:()=>hide(h),h:1};
  const L=linkAt(p,1),K=linkAt(p,-1);if(L)return {lab:'▲ vyliezť do skleníka'};if(K)return {lab:'▼ zliezť dole'};return null}
// svetlá: x, y, polomer, farba, plápolá, ktorý oheň ich rozsvieti, o koľko sekúnd neskôr
const LIGHTS=[[1135,832,330,'255,175,85',1,0],[2783,830,330,'255,175,85',1,1],[985,1334,330,'255,175,85',1,2],[1270,1400,330,'255,140,55',1,2,3],[2834,1340,360,'255,175,85',1,3],[2050,285,460,'255,185,95',1,4],[2640,1900,520,'255,150,60',1,5],[1220,1800,260,'255,165,80',0,5,8],[740,1950,170,'255,160,70',1,5,10],[1935,1180,260,'255,170,85',0,5,7],[1960,700,260,'255,170,85',0,5,9]];
const Lon=L=>S.fire[L[5]]>1.2+(L[6]||0);
const MOON=[[1330,740,300],[2580,760,280],[1500,300,500],[2500,300,500],[890,1260,240],[3050,1250,240]];
function lightAt(x,y){let w=0,c=[0,0,0];for(const L of LIGHTS){if(!Lon(L))continue;const d=Math.hypot(x-L[0],(y-L[1])*1.3),k=clamp(1-d/(L[2]*2.2),0,1);if(k>0){w+=k;const q=L[3].split(',').map(Number);for(let i=0;i<3;i++)c[i]+=q[i]*k}}
  if(!S.skel&&!S.death){const p=S.p,d=Math.hypot(x-p.x,y+80-p.y),k=clamp(1-d/420,0,1)*S.heat/100*.8;if(k>0){w+=k;c[0]+=255*k;c[1]+=165*k;c[2]+=80*k}}
  let m=0;for(const M of MOON){m+=clamp(1-Math.hypot(x-M[0],y-M[1])/(M[2]*2.4),0,1)}return {w:Math.min(1,w),c:w?c.map(v=>v/w):[255,170,80],m:Math.min(1,m)}}
const TC=document.createElement('canvas');TC.width=600;TC.height=600;const tg=TC.getContext('2d');tg.imageSmoothingQuality='high';g.imageSmoothingQuality='high';
let FROST=0,GOLD=0; // námraza a zlatenie pred rozplynutím na hviezdičky
function litSprite(set,key,x,y,flip,k){set=setOf(set,key);if(!sprReady(set))return;const f=SPR[set].fr[key];if(!f)return;const s=SPR[set].s*k;
  tg.setTransform(1,0,0,1,0,0);tg.globalCompositeOperation='source-over';tg.clearRect(0,0,600,600);
  const ox=300,oy=580;tg.save();tg.translate(ox,oy);if(flip)tg.scale(-1,1);tg.drawImage(SPRI[set],f[0],f[1],f[2],f[3],f[4]*s,f[5]*s,f[2]*s,f[3]*s);tg.restore();
  const L=lightAt(x,y-80);tg.globalCompositeOperation='source-atop';
  tg.fillStyle='rgba(10,12,28,'+Math.max(0,0.3-0.24*L.w-0.06*L.m)+')';tg.fillRect(0,0,600,600);
  if(L.w>0.05){const gr=tg.createLinearGradient(0,0,600,0);const c='rgba('+L.c.map(Math.round).join(',')+',';gr.addColorStop(0,c+(.16*L.w)+')');gr.addColorStop(1,c+(.04*L.w)+')');tg.fillStyle=gr;tg.fillRect(0,0,600,600)}
  tg.fillStyle='rgba(120,160,255,'+(0.02+0.05*L.m)+')';tg.fillRect(0,0,600,600);
  if(FROST>0){tg.fillStyle='rgba(125,192,255,'+FROST*.75+')';tg.fillRect(0,0,600,600)}if(GOLD>0){tg.fillStyle='rgba(255,236,175,'+GOLD*.6+')';tg.fillRect(0,0,600,600)}
  g.drawImage(TC,x-ox,y-oy)}
function shadow(x,y,w,a){const gr=g.createRadialGradient(x,y,0,x,y,w);gr.addColorStop(0,'rgba(0,0,6,'+a+')');gr.addColorStop(1,'rgba(0,0,6,0)');g.save();g.translate(x,y);g.scale(1,.25);g.translate(-x,-y);g.fillStyle=gr;g.fillRect(x-w,y-w,w*2,w*2);g.restore()}
function boyKey(p){const st=S.skel?'kost-':'tor-',set=S.skel?'kost':'boy';
  if(p.jh){const n=nfr(set,st+'skok-');return st+'skok-'+(1+Math.min(n-1,Math.floor((p.jv>0?.5-p.jv/1120:.5+(-p.jv)/1120)*n)))}
  if(p.mode==='lad'){const n=nfr(set,st+'rebrik-');return st+'rebrik-'+(1+Math.floor((p.cl||0)*9)%n)}
  if(p.mv){const n=nfr(set,st+'chodza-');return st+'chodza-'+(1+Math.floor(p.wd/22*n/8)%n)}
  const n=nfr(set,st+'stoji-');return st+'stoji-'+(1+Math.floor(S.t*4*n/6)%n)}

// Tor drží lampáš v ruke, vec nesie pred sebou
function drawLamp(x,y,rot,k=1){if(S.skel)return;const h=S.heat/100,fl=.88+.08*Math.sin(S.t*9)+.05*Math.sin(S.t*23);g.save();g.translate(x,y);g.rotate(rot);if(h<=0)g.filter='saturate(.2) brightness(.7)';vec('lampa',0,0,46*k,{ay:0});g.filter='none';
  if(h>0){g.globalCompositeOperation='lighter';const R=(60+190*h+60*(S.pulse||0))*fl,cy=30*k,gr=g.createRadialGradient(0,cy,0,0,cy,R);gr.addColorStop(0,'rgba(255,'+Math.round(130+60*h)+',70,'+(.3+.35*h)+')');gr.addColorStop(.25,'rgba(255,140,55,'+(.10+.14*h)+')');gr.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=gr;g.fillRect(-R,cy-R,R*2,R*2)}g.restore()}
function drawTor(x,y,face){const p=S.p,key=boyKey(p),sw=p.mv?Math.sin(p.wd/88*Math.PI)*.22:Math.sin(S.t*1.6)*.05;
  if(p.mode==='lad'){litSprite('boy',key,x,y,false,TORK);drawLamp(x+30,y-92,.12,.85);return}
  litSprite('boy',key,x,y,face<0,TORK);drawLamp(x+face*26,y-84,-face*sw)}
function linkAt(p,dir){for(const L of LINKS){const e=dir>0?L.a:L.b;if(e.f===p.f&&Math.abs(p.x-e.x)<42)return L}return null}
let PUF=null;
function updFog(dt){for(const q of S.fog){q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.c===3)q.vy+=420*dt}S.fog=S.fog.filter(q=>q.t<q.l);}
const VS=['rgba(165,195,225,.5)','rgba(255,240,220,.4)','rgba(255,180,80,1)','rgba(190,160,100,.8)'];
function drawFog(){if(!PUF){PUF=VS.map(c=>{const k=document.createElement('canvas');k.width=k.height=64;const o=k.getContext('2d'),q=o.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,c);q.addColorStop(1,c.replace(/[\d.]+\)$/,'0)'));o.fillStyle=q;o.fillRect(0,0,64,64);return k})}
  g.save();for(const q of S.fog){const u=q.t/q.l,r=q.r*(1+u*.8)*(q.c===2?1.6:1);g.globalAlpha=(q.c===2?1:.62)*Math.sin(Math.PI*Math.min(1,u*1.05+.02));g.drawImage(PUF[q.c||0],q.x-r,q.y-r*.7,r*2,r*1.4)}g.restore()}

// Mesiac z úvodného filmu ako otáčajúca sa guľa (rovnaký kód ako v Dome 1)
const FMOON={x:400,y:300,r:140,ph:'plain',t:0,len:14,a:180,sm:0},FMI=[new Image(),new Image()];FMI[0].src='img/menu/mesiac-tvar.webp'+V;FMI[1].src='img/menu/mesiac-usmev.webp'+V;
let FTD=null,FTW=0,FTH=0,FLAT=null,FKEY='';const FMS=196,fmc=document.createElement('canvas');fmc.width=fmc.height=FMS;const fmg=fmc.getContext('2d'),FMID=fmg.createImageData(FMS,FMS);
function fmTex(){if(FTD)return true;if(!ok(FMI[0])||!ok(FMI[1]))return false;FTW=FMI[0].naturalWidth;FTH=FMI[0].naturalHeight;
  FTD=FMI.map(i=>{const c=document.createElement('canvas');c.width=FTW;c.height=FTH;const q=c.getContext('2d',{willReadFrequently:true});q.drawImage(i,0,0);return q.getImageData(0,0,FTW,FTH).data});
  FLAT=[];const r=FMS/2-1;for(let y=0;y<FMS;y++)for(let x=0;x<FMS;x++){const X=(x+.5-FMS/2)/r,Y=(y+.5-FMS/2)/r,d=Math.hypot(X,Y);if(d>1.012)continue;const q=Math.min(1,d),Z=Math.sqrt(Math.max(0,1-q*q));
    FLAT.push([(y*FMS+x)*4,Math.atan2(X,Math.max(Z,1e-4))/(Math.PI*2)*FTW,(Math.asin(clamp(Y,-1,1))/Math.PI+.5)*FTH-.5,.60+.46*Math.pow(Z,.45),clamp((1.004-d)*r*.9,0,1)*255])}return true}
function fmPaint(){const k=FMOON.a.toFixed(2)+'|'+FMOON.sm.toFixed(3);if(k===FKEY)return;FKEY=k;const D=FMID.data,A0=FTD[0],A1=FTD[1],off=FMOON.a/360*FTW,m=FMOON.sm,T=[1.12,1.15,1.25];
  for(let j=0;j<FLAT.length;j++){const l=FLAT[j];let u=(l[1]+off)%FTW;if(u<0)u+=FTW;const v=clamp(l[2],0,FTH-1.001),x0=u|0,y0=v|0,fx=u-x0,fy=v-y0,x1=(x0+1)%FTW,a=(y0*FTW+x0)*4,b=(y0*FTW+x1)*4,c=a+FTW*4,d=b+FTW*4,w0=(1-fx)*(1-fy),w1=fx*(1-fy),w2=(1-fx)*fy,w3=fx*fy,o=l[0];
    for(let q=0;q<3;q++){let p=A0[a+q]*w0+A0[b+q]*w1+A0[c+q]*w2+A0[d+q]*w3;if(m>0)p+=(A1[a+q]*w0+A1[b+q]*w1+A1[c+q]*w2+A1[d+q]*w3-p)*m;D[o+q]=p*l[3]*T[q]}D[o+3]=l[4]}
  fmg.putImageData(FMID,0,0)}
const FPH={plain:[22,36],in:3.2,calm:1.4,smile:.9,hold:2.6,sober:.7,out:3.2},FNX={plain:'in',in:'calm',calm:'smile',smile:'hold',hold:'sober',sober:'out',out:'plain'};
function drawMoon(){const dt=clamp(S.t-(FMOON.lt??S.t),0,.1);FMOON.lt=S.t;const M=FMOON,ez=u=>u*u*(3-2*u);M.t+=dt;const u=clamp(M.t/M.len,0,1),p=M.ph;
  if(p==='in')M.a=180+180*ez(u);else if(p==='out')M.a=360+180*ez(u);else if(p==='plain')M.a=180;
  if(p==='smile')M.sm=ez(u);if(p==='sober')M.sm=1-ez(u);
  if(M.t>=M.len){M.ph=FNX[p];M.t=0;const L=FPH[M.ph];M.len=Array.isArray(L)?L[0]+Math.random()*(L[1]-L[0]):L;if(M.ph==='plain'){M.a=180;M.sm=0}}
  const face=p==='calm'||p==='smile'||p==='hold'||p==='sober'?1:p==='in'?ez(u):p==='out'?1-ez(u):0,r=M.r;
  g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(M.x,M.y,r*.8,M.x,M.y,r*1.9);gr.addColorStop(0,'rgba(170,195,255,'+(.16+.1*face)+')');gr.addColorStop(1,'rgba(170,195,255,0)');g.fillStyle=gr;g.fillRect(M.x-r*2,M.y-r*2,r*4,r*4);g.restore();
  if(fmTex()){fmPaint();g.drawImage(fmc,M.x-r,M.y-r,r*2,r*2)}}
// ===== tunel z pivnice do tajnej komory: diera v bočnej stene, nora v reze domu, na konci komora s ventilovým kolesom =====
// Komora je samostatná maľba s vlastnými súradnicami (poschodie 4). Mierka je zvolená tak, aby bol Tor k nábytku v správnom pomere.
const RW=1648,RH=931,KOM=4,ROOM=()=>S.p.f===KOM;FL[KOM]={n:'tajná komora',y:806,x0:300,x1:1190};
im('komora','img/dom2l/komora.webp');im('koleso','img/dom2l/koleso.webp');
const KOL={x:1206,y:688,r:38},VENT={x:2572,y:1928,r:36,stoj:2512}; // koleso opreté o debnu v komore, príruba bez kolesa na peci
// úsek plazenia z bodu do bodu, stm = stmavenie na začiatku a na konci
function plaz(a,b,sp,fl,clip,b0=0,b1=0,on,end){const D=Math.hypot(b[0]-a[0],b[1]-a[1]);let sn=0;return {d:D/sp,on,end,f:u=>{const q=u*D,n=Math.floor(q/62);if(n!==sn){sn=n;sfx('s-step',.13,.7+Math.random()*.15)}return {k:'tor-plazi-'+(1+Math.floor(q/13)%12),x:lerp(a[0],b[0],u),y:lerp(a[1],b[1],u),sc:1,fl,clip,blk:Math.max(b0*clamp(1-q/120,0,1),b1*clamp(1-(D-q)/130,0,1))}}}}
const zohni=(x,y,fl,back)=>({d:.42,f:u=>({k:'tor-krci-'+(1+Math.floor((back?1-u:u)*7.99)),x,y,sc:1,fl})});
const dojdi=(X)=>{const p=S.p,x0=p.x,y=FY(p.f),D=Math.abs(x0-X);return D>3?[{d:D/300,f:u=>({k:'tor-chodza-'+(1+Math.floor(u*D/22)%16),x:lerp(x0,X,u),y,sc:1,fl:X<x0})}]:[]};
function doKomory(){const y=FY(0);playAct([...dojdi(985),zohni(985,y,true),plaz([985,y],[880,2008],150,true,'tunel'),plaz([880,2008],[668,2014],150,true,'tunel'),plaz([668,2014],[262,2030],165,true,'tunel',0,1,0,()=>{S.p.f=KOM;S.fog=[];S.camSnap=1;if(P.st!=='away')P.st='odchod'}),
  plaz([168,722],[330,806],120,false,0,1,0),zohni(330,806,false,true)],()=>{const p=S.p;p.x=330;p.y=FY(KOM);p.face=1;if(!S.seen.kom){S.seen.kom=1;say('Tajná dielňa! O tejto v dome asi nikto nevie…',4)}})}
function zKomory(){playAct([...dojdi(330),zohni(330,806,true),plaz([330,806],[168,722],130,true,0,0,1,0,()=>{S.p.f=0;S.fog=[];S.Z=.48;S.camSnap=1}),plaz([262,2030],[668,2014],175,false,'tunel',1,0),plaz([668,2014],[880,2008],165,false,'tunel'),plaz([880,2008],[985,FY(0)],150,false,'tunel'),zohni(985,FY(0),false,true)],()=>{const p=S.p;p.x=985;p.y=FY(0);p.face=1;if(P.st==='away')P.nv=Math.max(P.nv,9)})}
// ventilové koleso: ten istý predmet stojí v komore, Tor ho zdvihne a nasadí na pec
const krok=(ks,d,o={})=>({ks,d,...o});
function vezmiKoleso(){actAt(1140,false,[krok(['tor-dviha-1','tor-dviha-2','tor-dviha-3'],.5,{end:()=>{S.kz=.01}}),krok(['tor-dviha-4'],.35,{tick:u=>S.kz=Math.max(.01,u)}),krok(['tor-dviha-5','tor-dviha-6'],.35,{on:()=>sfx('s-place',.3,1.2),tick:u=>S.kz=1+u}),krok(['tor-dviha-7','tor-dviha-8'],1,{end:()=>{S.part=1;S.kz=0;sfx('shard',.35,.8)}})],()=>say('Mosadzné koleso. Niekam patrí… ale kam?',4))}
function nasadKoleso(){actAt(VENT.stoj,false,[krok(['tor-ventil-1'],.7,{on:()=>{S.nas=.01},tick:u=>S.nas=Math.max(.01,u),end:()=>{S.nas=0;S.part=0;S.vent=1;sfx('rattle',.35,1.3)}}),krok(['tor-ventil-2','tor-ventil-1'],.5)],()=>say(LAMPS.every((q,j)=>j===PEC||lit(j))?'Sedí! Teraz ním skúsim pohnúť.':'Sedí! Nedá sa ale pohnúť, je primrznuté.',4))}
function kolesoAt(x,y,r,a=0,studene=0){const I=IMG.koleso;if(!ok(I))return;g.save();g.translate(x,y);g.rotate(a);g.drawImage(studene>0?cold('koleso',I,1,'rgb(150,165,200)'):I,0,0,256,256,-r,-r,r*2,r*2);g.restore()}
// príruba na peci a koleso, ktoré sa s Torovými rukami naozaj otáča
function drawVent(sh=0){const I=IMG.koleso;if(!ok(I))return;const k=S.fire[PEC]>0,r=VENT.r;g.save();if(!k)g.filter='brightness(.72) saturate(.55)';g.drawImage(I,256,0,256,256,VENT.x-r*.72+sh,VENT.y-r*.72,r*1.44,r*1.44);if(S.vent)kolesoAt(VENT.x+sh,VENT.y,r,S.va||0);g.restore()}
// koleso v ruke pri nasadzovaní sa kreslí pred Torom
function drawRuka(){const c=S.act&&S.act.cur;if(!c)return;if(S.kz>0){const u=Math.min(1,S.kz),v=clamp(S.kz-1,0,1);kolesoAt(lerp(lerp(KOL.x,c.x+52,u),c.x+46,v),lerp(lerp(KOL.y,FY(KOM)-46,u),FY(KOM)-112,v),KOL.r,lerp(.2,0,u))}
  if(S.nas>0)kolesoAt(lerp(VENT.stoj+40,VENT.x,ease(S.nas)),lerp(FY(0)-96,VENT.y,ease(S.nas)),VENT.r,(1-S.nas)*.6)}
function drawKomora(){const I=IMG.komora;if(!ok(I))return;g.drawImage(I,0,0,RW,RH);const t=S.t;
  g.save();g.globalCompositeOperation='lighter';for(const [x,y,r,q] of [[364,668,100,0],[740,655,60,1.7],[1496,705,120,3.1],[976,480,46,5]]){const a=.1+.07*Math.sin(t*1.5+q),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(90,190,255,'+a+')');gr.addColorStop(1,'rgba(60,150,255,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}g.restore();
  if(!S.part&&!S.vent&&!S.kz){shadow(KOL.x,KOL.y+KOL.r-2,40,.6);g.save();g.filter='brightness(.72) saturate(.7)';kolesoAt(KOL.x,KOL.y,KOL.r,.2);g.restore();const u=Math.max(0,Math.sin(t*1.7))**6;if(u>.02){g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(KOL.x-12,KOL.y-22,0,KOL.x-12,KOL.y-22,30);gr.addColorStop(0,'rgba(190,220,255,'+.5*u+')');gr.addColorStop(1,'rgba(150,190,255,0)');g.fillStyle=gr;g.fillRect(KOL.x-42,KOL.y-52,60,60);g.restore()}}}
// ===== nábytok a skrýše. Grokove kusy (PRIORITA 30 B) =====
// top = nad touto čiarou trčia Torovi vlasy, bot = dokiaľ je vec vpredu plná
// y = spodná hrana na podlahe: každá izba má inú hĺbku podlahy, preto je pri každom kuse zvlášť
// hx = kde za kusom je Torova hlava, cw = polovica šírky, za ktorú sa schová, aby mu netrčali ramená ani ruky
const NB=[{k:'kvetinac',f:3,x:1400,y:477,w:122,top:340,cw:40},{k:'lavica',f:3,x:2480,y:477,w:200,top:367,hx:-52,cw:44},{k:'postel',f:2,x:1420,y:1017,w:300,top:940,cw:58},{k:'kreslo',f:2,x:2470,y:1018,w:116,cw:42},{k:'kredenc',f:1,x:1525,y:1503,w:90,cw:39},{k:'pult',f:1,x:2500,y:1534,w:280,top:1430,hx:-78,cw:52},{k:'regal',f:0,x:1240,y:2034,w:152,cw:55},{k:'sudy',f:0,x:1790,y:2034,w:152,hx:-34,cw:38}];
// veci, za ktoré sa schovať nedá
const DEK=[{k:'zahon',f:3,x:1195,y:477,w:165},{k:'vaza',f:2,x:1214,y:1012,w:40},{k:'kniha',f:2,x:2640,y:1014,w:74},{k:'zrkadlo',f:1,x:2086,y:1502,w:98}];
// všetok nábytok je v jednom súbore (hra/nastroje/dom2l-atlas.py), po načítaní sa rozreže na samostatné kusy
const ATLN={rebrik:[0,0,120,837],zrkadlo:[124,0,240,670],kredenc:[368,0,230,590],kreslo:[602,0,300,581],regal:[906,0,380,578],kniha:[1290,0,180,439],kvetinac:[1474,0,300,426],lavica:[0,841,480,377],vaza:[484,841,100,369],sudy:[588,841,380,363],postel:[972,841,720,347],pult:[0,1222,680,329],zahon:[684,1222,400,96]};
im('nabytok','img/dom2l/nabytok.webp');IMG.nabytok.addEventListener('load',()=>{for(const k in ATLN){const [x,y,w,h]=ATLN[k],c=document.createElement('canvas');c.width=c.naturalWidth=w;c.height=c.naturalHeight=h;c.complete=true;c.getContext('2d').drawImage(IMG.nabytok,x,y,w,h,0,0,w,h);IMG[k==='rebrik'?k:'nb-'+k]=c}});im('kvet','img/dom2l/kvet.webp');
// mesačný kvet v záhone sa otvorí, keď sa skleník zohreje
function drawKvet(){const I=IMG.kvet,n=DEK[0];if(!ok(I))return;const k=warmAt(3,n.x),c=Math.min(15,Math.floor(k*15.99)),y=n.y-30,s=118;g.save();g.filter='brightness('+(.55+.45*k)+')';g.drawImage(I,c*256,0,256,256,n.x-s/2,y-s*.94,s,s);g.restore();if(k>.5){const a=(k-.5)*.5*(.8+.2*Math.sin(S.t*2)),gr=g.createRadialGradient(n.x,y-s*.75,0,n.x,y-s*.75,90);gr.addColorStop(0,'rgba(110,190,255,'+a+')');gr.addColorStop(1,'rgba(80,150,255,0)');g.save();g.globalCompositeOperation='lighter';g.fillStyle=gr;g.fillRect(n.x-90,y-s*.75-90,180,180);g.restore()}}
const HIDES=NB;
// ako veľmi je dané miesto zohriate (0 mráz, 1 teplo)
function warmAt(f,x){const F=S.fire[PEC];let k=F?clamp((F-DARO-1.5-Math.abs(x-2640)/420-f*1.6)/3,0,1):0;LAMPS.forEach((q,i)=>{if(i===PEC||q.f!==f||!lit(i))return;const R=REG[i][0];if(x<R[0]||x>R[2])return;const d=Math.abs(x-q.x)/Math.max(q.x-R[0],R[2]-q.x);if(d<FM[i]-.06)k=Math.max(k,clamp((S.fire[i]-DARO-d*MD[i]*.75)/2,0,1))});return k}
// zamrznutá podoba: studené modré svetlo a námraza na vrchu, vždy z toho istého obrázka
const NBC={};function cold(k,im0=IMG['nb-'+k],half=0,m='rgb(122,138,172)'){if(!NBC[k]){const w=half?im0.naturalWidth/2:im0.naturalWidth,h=im0.naturalHeight,c=NBC[k]=document.createElement('canvas');c.width=w;c.height=h;const o=c.getContext('2d'),dr=()=>o.drawImage(im0,half?w:0,0,w,h,0,0,w,h);dr();if(!half){o.globalCompositeOperation='color';o.globalAlpha=.8;o.fillStyle='rgb(88,104,134)';o.fillRect(0,0,w,h);o.globalAlpha=1}o.globalCompositeOperation='multiply';o.fillStyle=m;o.fillRect(0,0,w,h);
  if(!half){o.globalCompositeOperation='screen';const l=o.createLinearGradient(0,0,0,h);l.addColorStop(0,'rgba(120,148,190,.42)');l.addColorStop(.14,'rgba(66,88,124,.22)');l.addColorStop(.8,'rgba(30,50,95,.12)');l.addColorStop(1,'rgba(110,150,205,.4)');o.fillStyle=l;o.fillRect(0,0,w,h)}o.globalCompositeOperation='destination-in';dr()}return NBC[k]}
function drawNab(n,over){const i=IMG['nb-'+n.k];if(!ok(i))return;const h=n.w*i.naturalHeight/i.naturalWidth,x=n.x-n.w/2,y=n.y-h,k=warmAt(n.f,n.x)*(1-(n.mz||0));n.h=h;if(!over){shadow(n.x,n.y-4,n.w*.64,.6);shadow(n.x,n.y-1,n.w*.54,.75)}if(k<1)g.drawImage(cold(n.k),x,y,n.w,h);if(k>0){g.save();g.globalAlpha=k;g.filter='brightness(.82)';g.drawImage(i,x,y,n.w,h);g.restore()}}
const topOf=h=>h.top||h.y-(h.h||150),botOf=h=>h.bot||h.y;
function drawHidden(){const p=S.p,inn=!!p.hide,h=p.hide||p.uh,k=clamp(inn?p.hk??1:p.uk,0,1),e=ease(k),x0=inn?p.hx0??h.x:h.x,pk=S.t%8,pu=k>=1&&inn&&pk<2.6?pk/2.6:-1;
  const key=k>=1&&inn?'tor-skryty-'+(pu>=0?1+Math.floor(pu*7.99):1):'tor-krci-'+(1+Math.floor(k*7.99)),set=setOf('boy',key),fr=SPR[set]&&SPR[set].fr[key];if(!fr||!sprReady(set))return;
  const hh=-fr[5]*SPR[set].s*TORK,y0=FY(h.f),peek=pu>=0?20*Math.sin(Math.PI*Math.min(1,pu*1.6))*(pu<.62?1:Math.max(0,1-(pu-.62)/.38)):0,hx=h.x+(h.hx||0),x=lerp(x0,hx-14,e),y=lerp(y0,Math.min(topOf(h)-21+hh,h.y+22),e)-peek*.5;
  g.save();if(k>.55){g.beginPath();const cw=lerp(200,h.cw||60,clamp((k-.55)/.4,0,1));g.rect(hx-cw,0,cw*2,botOf(h));g.clip()}g.filter='brightness('+(1-.28*e)+')';sprDraw(g,set,key,x,y,false,TORK);g.restore();if(k>.35)drawNab(h,1);
  const l=.3*e,y2=topOf(h)+20,gr=g.createRadialGradient(hx,y2,0,hx,y2,120);gr.addColorStop(0,'rgba(255,165,75,'+l+')');gr.addColorStop(1,'rgba(255,120,40,0)');g.save();g.globalCompositeOperation='lighter';g.fillStyle=gr;g.fillRect(hx-120,y2-120,240,240);g.restore()}
function hide(h){const p=S.p;p.saw=P.st==='chase'&&P.f===p.f&&Math.abs(P.x-p.x)<330&&!(P.wait>0);p.hide=h;p.hx0=p.x;p.vx=0;p.mv=false;p.hk=0;p.x=h.x;sfx('s-place',.2,1.6)}
function unhide(){const p=S.p;p.uh=p.hide;p.uk=Math.min(1,p.hk??1);p.x=p.hide.x;p.y=FY(p.f);p.hide=null;sfx('s-place',.18,1.3)}

// ===== šesť úlomkov Mesiaca: rozhádzané tak, aby Tor musel prejsť celý dom. Tri sú v ľade, kým sa pri nich neoteplí =====
const SHARDS=[{f:4,x:640},{f:1,x:1190},{f:1,x:2985,ice:1},{f:2,x:1750},{f:2,x:2905,ice:1},{f:3,x:2270,ice:1}];
// nájdené úlomky sa počítajú aj na mape a v galérii
function ulozUl(i){try{const a=JSON.parse(localStorage.getItem('lumi2.shards'))||{},b=a[2]||[];if(!b.includes(i))b.push(i);a[2]=b;localStorage.setItem('lumi2.shards',JSON.stringify(a))}catch(e){}}
function updShards(dt){const p=S.p;for(const q of SHARDS){if(q.got){q.gt=(q.gt||0)+dt;continue}q.u=q.ice?warmAt(q.f,q.x):1;if(p.f!==q.f||p.mode!=='walk'||S.act||p.hide||Math.abs(p.x-q.x)>46)continue;if(q.u>.9){q.got=1;ulozUl(SHARDS.indexOf(q));sfx('shard',.6);const n=SHARDS.filter(v=>v.got).length;say(n===6?'Mám všetkých šesť! Mesiac bude zas celý.':n===1?'Úlomok Mesiaca! Určite ich tu bude viac.':'Úlomok Mesiaca! ('+n+'/6)',3)}else if(!S.seen.lad){S.seen.lad=1;say('Úlomok uviazol v ľade. Chcelo by to teplo.',3.5)}}}
function drawShards(){const t=S.t;if(!ok(IMG.ulomok))return;SHARDS.forEach((q,i)=>{if((q.f===KOM)!==ROOM())return;const G=q.gt||0;if(q.got&&G>.7)return;const y=FY(q.f)-(q.ice&&q.u<.9&&!q.got?40:q.got?21+G*170:21),a=q.got?1-G/.7:1;g.save();g.globalAlpha=a;g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(q.x,y,0,q.x,y,86);gr.addColorStop(0,'rgba(170,200,255,.5)');gr.addColorStop(1,'rgba(170,200,255,0)');g.fillStyle=gr;g.fillRect(q.x-86,y-86,172,172);g.restore();if(!q.got&&!(q.ice&&q.u<.9))shadow(q.x,FY(q.f)-2,46,.6);g.save();g.globalAlpha=a;g.drawImage(IMG.ulomok,!q.got?0:(Math.floor(t*8+i)%8)*256,0,256,256,q.x-34,y-34,68,68);g.restore();if(q.ice&&q.u<1)vec('lad',q.x,FY(q.f)+6,100*(1-q.u*.6),{a:.75*(1-q.u)})})}

// ===== MRAZIVÁ PANI: príde na návštevu, hľadá teplo pri lampách, Tora naháňa, keď ho zbadá. Zachráni ho len skrýša =====
const P={st:'away',f:1,x:2000,dir:-1,a:0,nv:26,t:0,pose:'plavi',old:'plavi',pk:1,tx:0,wait:0,hunt:0,lost:0,fol:0,v:0};
const pose=n=>{if(P.pose!==n){P.old=P.pose;P.pose=n;P.pk=0}},vol=(m=1)=>pFloor()===P.f?clamp(1-Math.abs(S.p.x-P.x)/1500,.12,1)*m:.12*m;
const pFloor=()=>{const p=S.p;return p.mode==='lad'&&p.lk?(FY(p.lk.a.f)-p.y<200?p.lk.a.f:p.lk.b.f):p.f};
function arrive(t0=0){const p=S.p,f=pFloor(),a=FL[f].x0+90,b=FL[f].x1-90;P.f=f;P.x=p.x>(a+b)/2?a:b;P.st='warn';P.t=t0;P.a=0;P.dir=Math.sign(p.x-P.x)||1;pose('plavi');P.pk=1;if(!t0){sfx('pani-dych',.55);say(S.seen.dych?'Zase ten chlad…':'Zrazu mi vidno dych. Niečo sem ide!',3.2);S.seen.dych=1}}
const leave=()=>{P.st='odchod';P.t=0};
function sees(){const p=S.p;return P.a>.8&&!p.hide&&!(p.uk>0)&&!S.death&&!(S.safeT>0)&&pFloor()===P.f&&Math.abs(p.x-P.x)<520}
// ani pri čakaní nestojí na mieste: pomaly pláva doľava a doprava
const plavaj=(dt,a,b)=>{P.x=clamp(P.x+Math.cos(S.t*.8)*30*dt,a,b)};
function updPani(dt){if(ROOM())return;const p=S.p,pf=pFloor();P.v=0;P.pk=Math.min(1,P.pk+dt*3.4);
  if(lit(PEC)){if(P.st!=='away'){P.a=Math.max(0,P.a-dt*.8);snow(P.x,FY(P.f),dt,50);if(P.a<=0)P.st='away'}return}
  if(P.st==='away'){P.a=0;if(!litN()||S.safeT>0)return;P.nv-=dt;if(P.nv<=0&&!S.act)arrive();return}
  if(P.st==='odchod'){P.a=Math.max(0,P.a-dt*.9);snow(P.x,FY(P.f),dt,40);if(P.a<=0){P.st='away';P.nv=30+Math.random()*15}return}
  if(P.st==='presun'){P.a=Math.max(0,P.a-dt*1.4);snow(P.x,FY(P.f),dt,50);if(P.a<=0)arrive(2.2);return}
  if(P.st==='warn'){P.t+=dt;snow(P.x,FY(P.f),dt,16+P.t*8);if(pf!==P.f)arrive(Math.min(P.t,3.2));if(P.t>5){P.st='hunt';P.hunt=17+Math.random()*7;P.tx=p.x;P.wait=.5;P.fol=0}return}
  if(P.a<1){P.a=Math.min(1,P.a+dt*1.1);snow(P.x,FY(P.f),dt,40);return}
  P.hunt-=dt*(p.hide&&!p.saw?1.4:1);P.sn=(P.sn??3)-dt;if(P.sn<0){P.sn=6.5;sfx('pani-dych',.4*vol())}if(P.wait>0)P.wait-=dt;
  const a=FL[P.f].x0+70,b=FL[P.f].x1-70,go=(x,sp)=>{x=clamp(x,a,b);const d=x-P.x;if(Math.abs(d)<7)return true;P.dir=Math.sign(d);P.x+=P.dir*Math.min(Math.abs(d),sp*dt);P.v=sp;return false};
  if(sees()&&P.st!=='chase'){P.st='chase';P.wait=.7;P.lost=0;pose('utoci');P.dir=Math.sign(p.x-P.x)||1;sfx('pani-krik',.6);if(!S.seen.zb){S.seen.zb=1;say('Vidí ma! Preč, skôr než ma chytí!',3)}}
  if(P.st==='chase'){pose('utoci');if(P.wait>0)return;
    if(p.hide){if(p.saw){if(go(p.hide.x-P.dir*70,240)||Math.abs(P.x-p.hide.x)<92){P.grab=(P.grab||0)+dt;if(P.grab>.6){P.grab=0;p.hide=null;p.uk=0;p.y=FY(p.f);die('pani')}}}else{P.st='hunt';P.tx=p.hide.x+(Math.random()<.5?-1:1)*190;P.wait=1;P.hunt=Math.min(P.hunt,10);pose('hlada')}return}
    if(pf!==P.f){P.fol+=dt;go(P.lx??P.x,250);if(P.fol>1.6){P.fol=0;if(P.hunt>0)P.st='presun';else leave()}return}P.lx=p.x;P.fol=0;const c=S.act&&S.act.cur;
    if(Math.abs(p.x-P.x)<82&&(p.mode==='walk'&&(p.jh||0)<80||p.mode==='lad'&&FY(P.f)-p.y<150)&&!(c&&c.clip)){die('pani');return}
    if(Math.abs(p.x-P.x)>820){P.lost+=dt;if(P.lost>.8){P.st='hunt';P.wait=.8}}else P.lost=0;go(p.x,252);return}
  if(pf!==P.f){P.fol+=dt;if(P.fol>4){P.fol=0;if(P.hunt>7)P.st='presun';else leave();return}}else P.fol=0;
  if(P.hunt<=0){leave();return}if(P.wait>0){pose('hlada');plavaj(dt,a,b);return}pose('plavi');
  if(go(P.tx,p.hide&&Math.abs(P.x-p.hide.x)<260?75:125)){P.wait=1.1+Math.random()*1.3;sfx('pani-dych',.3*vol(),1.1);const L=LAMPS.filter((q,i)=>lit(i)&&q.f===P.f&&Math.abs(q.x-P.x)>60);P.tx=L.length&&Math.random()<.5?L[Math.random()*L.length|0].x:Math.random()<.6&&pf===P.f?p.x+(Math.random()-.5)*800:a+Math.random()*(b-a)}}
// ===== puzzle po dome: rozbitá vitráž zo skleníka. Šesť sklíčok je zastrčených za nábytkom, Tor ich nájde, keď tam vlezie =====
im('vitraz','img/dom2l/vitraz.webp');im('ram','img/dom2l/ram.webp');if(SPR.premena)sprReady('premena');
const VIT={x:1645,y:477,h:300,hd:120}; // rám stojí na podlahe skleníka od začiatku
// tvary sklíčok v štvorci 0–1; susedné hrany sú spoločné, preto presne zapadnú
const VB=(()=>{const a=[[0,0],[.37,0],[.67,0],[1,0]],b=[[0,.47],[.31,.55],[.7,.45],[1,.54]],c=[[0,1],[.36,1],[.65,1],[1,1]],v1=[.29,.27],v2=[.74,.22],v3=[.42,.78],v4=[.61,.74],h1=[.16,.42],h2=[.5,.57],h3=[.86,.58];
  return [[a[0],a[1],v1,b[1],h1,b[0]],[a[1],a[2],v2,b[2],h2,b[1],v1],[a[2],a[3],b[3],h3,b[2],v2],[b[0],h1,b[1],v3,c[1],c[0]],[b[1],h2,b[2],v4,c[2],c[1],v3],[b[2],h3,b[3],c[3],c[2],v4]]})();
const VC=VB.map(p=>{const X=p.map(q=>q[0]),Y=p.map(q=>q[1]);return [(Math.min(...X)+Math.max(...X))/2,(Math.min(...Y)+Math.max(...Y))/2]});
const GLA=[{k:'kvetinac',s:1},{k:'postel',s:-1},{k:'kreslo',s:1},{k:'kredenc',s:-1},{k:'pult',s:-1},{k:'regal',s:1}].map((q,i)=>({...q,i,n:NB.find(n=>n.k===q.k)})),glaN=()=>GLA.filter(q=>q.got).length;
function sklo(i,x,y,m,r=0,tma=0){const I=IMG.vitraz;if(!ok(I))return;const c=VC[i];g.save();g.translate(x,y);g.rotate(r);g.scale(m,m);g.translate(-c[0],-c[1]);g.beginPath();VB[i].forEach((q,j)=>j?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.save();g.clip();g.drawImage(I,0,0,1,1);if(tma){g.fillStyle='rgba(8,12,34,'+tma+')';g.fillRect(0,0,1,1)}g.restore();g.lineJoin='round';g.strokeStyle='#17131c';g.lineWidth=.016;g.stroke();g.strokeStyle='rgba(205,220,255,.28)';g.lineWidth=.004;g.stroke();g.restore()}
// sklíčko opreté o nábytok, polovica je schovaná za ním
function drawGla(){const t=S.t;for(const q of GLA){const n=q.n;if(q.got)continue;const x=n.x+q.s*(n.w/2+7),y=n.y-21;sklo(q.i,x,y,104,q.s*.5,.25);const u=Math.max(0,Math.sin(t*1.4+q.i*1.9))**8;if(u>.02){g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(x+q.s*6,y-4,0,x+q.s*6,y-4,36);gr.addColorStop(0,'rgba(190,215,255,'+.6*u+')');gr.addColorStop(1,'rgba(150,190,255,0)');g.fillStyle=gr;g.fillRect(x-42,y-42,90,84);g.restore()}}}
function updGla(dt){const p=S.p;for(const q of GLA)if(q.got)q.gt+=dt;if(!p.hide||(p.hk??1)<1)return;const q=GLA.find(v=>v.n===p.hide&&!v.got);if(!q)return;q.got=1;q.gt=0;sfx('mirror',.3,1.5);const n=glaN();say(n===1?'Farebné sklíčko! Odkiaľ sa asi vylomilo?':n===6?'Posledné sklíčko. Už viem, kam patria.':'Ďalšie sklíčko. ('+n+'/6)',3.2)}
function drawGlaLet(){for(const q of GLA)if(q.got&&q.gt<.9){const k=q.gt/.9;g.save();g.globalAlpha=1-k*k;sklo(q.i,q.n.x+q.s*(1-k)*q.n.w/2,topOf(q.n)-20-k*110,104+40*k,q.s*.5*(1-k));g.restore()}}
// rám so sklom v scéne; O = otvor rámu v obrázku (zlomky šírky a výšky)
const RO=[.187,.269,.814,.767];
function drawRam(x,y,h,full){const I=IMG.ram;if(!ok(I))return null;const w=h*I.naturalWidth/I.naturalHeight,X=x-w/2,Y=y-h,o=[X+RO[0]*w,Y+RO[1]*h,(RO[2]-RO[0])*w,(RO[3]-RO[1])*h];g.fillStyle='rgba(14,22,48,.62)';g.fillRect(...o);if(full)g.drawImage(IMG.vitraz,...o);g.drawImage(I,X,Y,w,h);return o}
function drawVitraz(){shadow(VIT.x,VIT.y-2,120,.6);g.save();const w=warmAt(3,VIT.x);g.filter='brightness('+(.62+.3*w)+') saturate('+(.55+.4*w)+')';const o=drawRam(VIT.x,VIT.y,VIT.h,S.vitr);g.restore();if(o&&!S.vitr){g.save();g.beginPath();g.rect(...o);g.clip();g.strokeStyle='#1a1620';g.lineWidth=4;g.lineJoin='round';for(const P of VB){g.beginPath();P.forEach((q,j)=>g[j?'lineTo':'moveTo'](o[0]+q[0]*o[2],o[1]+q[1]*o[3]));g.closePath();g.stroke()}g.restore()}}
// farebné svetlo Mesiaca cez hotové okno na Tora
function drawLuc(){if(!(S.luc>0))return;const a=Math.min(1,S.luc/2)*(.85+.1*Math.sin(S.t*2)),X=LUCX,c=['255,205,120','130,170,255','210,130,255','110,235,190','255,140,150'];g.save();g.globalCompositeOperation='lighter';g.filter='blur(5px)';for(let i=0;i<5;i++){const y0=VIT.y-VIT.h*.78+i*VIT.h*.13,x0=VIT.x+30,gr=g.createLinearGradient(x0,y0,X,VIT.y);gr.addColorStop(0,'rgba('+c[i]+','+.34*a+')');gr.addColorStop(1,'rgba('+c[i]+','+.1*a+')');g.fillStyle=gr;g.beginPath();g.moveTo(x0,y0);g.lineTo(x0,y0+VIT.h*.13);g.lineTo(X-70+i*30,VIT.y+4);g.lineTo(X-34+i*30,VIT.y+4);g.fill()}g.restore()}
const LUCX=1810;
function kOknu(){const n=glaN();actAt(VIT.x-70,false,[{ks:['tor-ventil-1'],d:.5}],()=>{if(n<6){say(n?'Ešte '+(n>1?'chýbajú nejaké':'jedno nestačí, chýbajú aj ďalšie')+' sklíčka. Niekde sa zakotúľali…':'Rám bez skla. Sklíčka sa museli rozkotúľať po celom dome…',4.5);return}if(!lit(PEC)){say('Rám je celý primrznutý. Kým bude v dome zima, nič do neho nevložím.',4.5);return}otvorPz()})}

// ===== obrazovka skladania: ťuk = otočiť, potiahnuť = vložiť; klávesy ◀ ▶ vybrať, ▲ otočiť, ▼ vložiť =====
const PQ=400,TOU=v=>{for(const i of ['touch','touch2'])document.getElementById(i).style.display=v};
function otvorPz(){pripravFilm();const r=[1,2,3,3,1,2],o=[4,0,5,2,3,1];S.pz={t:0,sel:0,done:0,g:null,k:o.map((i,j)=>({i,r:r[i],a:r[i],home:j,in:0,w:0,s:.66}))};S.msg=null;TOU('none');for(const q of S.pz.k){[q.x,q.y]=pzHome(q)}sfx('memory',.35)}
function zavriPz(){S.pz=null;TOU('')}
const pzO=()=>{const I=IMG.ram,h=PQ/(RO[3]-RO[1]),w=h*I.naturalWidth/I.naturalHeight,X=VW/2-RO[0]*w-PQ/2;return {h,w,x:VW/2-PQ/2,y:VH/2-PQ/2+14,W:(RO[2]-RO[0])*w}};
const pzHome=q=>{const j=q.home,L=j<3,d=Math.min(VW/2-120,PQ/2+215);return [VW/2+(L?-d:d),150+(j%3)*212]},pzCiel=q=>{const o=pzO();return [o.x+VC[q.i][0]*PQ,o.y+VC[q.i][1]*PQ]};
function pzOtoc(q){if(q.in)return;q.r=(q.r+1)%4;sfx('s-place',.25,1.5)}
function pzVloz(q){if(q.in)return;if(q.r!==0){q.w=.45;sfx('s-wrong',.22);return}q.in=1;sfx('mirror',.35,1.25);const z=S.pz;if(z.k.every(v=>v.in)){z.done=.01;sfx('secret',.5)}else z.sel=z.k.findIndex(v=>!v.in)}
function updPz(dt){const z=S.pz;z.t+=dt;if(pressed.X){zavriPz();return}const zv=z.k.map((q,i)=>i).filter(i=>!z.k[i].in);if(zv.length&&!z.g){const n=zv.indexOf(z.sel);if(pressed.R)z.sel=zv[(n+1)%zv.length];if(pressed.L)z.sel=zv[(n+zv.length-1)%zv.length];if(pressed.U)pzOtoc(z.k[z.sel]);if(pressed.D)pzVloz(z.k[z.sel])}
  for(const q of z.k){let d=((q.r-q.a)%4+6)%4-2;q.a+=d*Math.min(1,dt*13);q.w=Math.max(0,q.w-dt);const T=q.in?pzCiel(q):z.g&&z.g.q===q?[z.g.x,z.g.y]:pzHome(q),k=Math.min(1,dt*(z.g&&z.g.q===q?30:10));q.x+=(T[0]-q.x)*k;q.y+=(T[1]-q.y)*k;q.s+=((q.in||z.g&&z.g.q===q&&z.g.m?1:.66)-q.s)*k}
  if(z.done){z.done+=dt;if(z.done>3.2){zavriPz();hotovoVitraz()}}}
function hotovoVitraz(){S.vitr=1;S.luc=.01;S.p.face=1;sfx('memory',.5);const p=S.p,x0=p.x,y=FY(3),D=Math.abs(LUCX-x0),st=(d,k,o={})=>({d,f:()=>({k,x:LUCX,y,sc:1,fl:true}),...o});
  playAct([{d:1,f:()=>({k:'tor-stoji-1',x:x0,y,sc:1,fl:false})},{d:D/260,f:u=>({k:'tor-chodza-'+(1+Math.floor(u*D/22)%16),x:lerp(x0,LUCX,u),y,sc:1,fl:false})},st(2.6,'tor-stoji-1',{on:()=>say('Svieti rovno na mňa… Je to studené a pritom ma to hreje.',4.5)}),{d:4.6,on:()=>sfx('ice',.4,.7),f:u=>({k:'premena',n:1+Math.min(7,Math.floor(u*8)),x:LUCX,y,sc:1,fl:false,sv:Math.sin(u*Math.PI)})},{d:4.5,on:()=>say('Moje ruky… to sú kosti! Ale nebolí to.',4.5),f:u=>({k:'premena',n:8,x:LUCX,y,sc:1,fl:false,sv:0,blk:clamp((u-.72)/.28,0,1)})}],()=>{S.kon=.01})}
{const xy=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width*VW,(e.clientY-r.top)/r.height*VH]},hit=(x,y)=>{const z=S.pz;let b=null,bd=1e9;for(const q of z.k){if(q.in)continue;const d=Math.hypot(q.x-x,q.y-y);if(d<PQ*.27&&d<bd){b=q;bd=d}}return b};
  cv.addEventListener('pointerdown',e=>{if(S.kon>0){if(FILM&&!FILM.koniec){if(FILM.t>1.2&&filmPreskoc(...xy(e)))koniecFilmu()}else if(S.kon>2.5)LUMI2HUB.go(3);return}const z=S.pz;if(!z||z.done)return;const [x,y]=xy(e);if(Math.hypot(x-46,y-46)<38){zavriPz();return}const q=hit(x,y);if(!q)return;z.sel=z.k.indexOf(q);z.g={q,x:q.x,y:q.y,dx:q.x-x,dy:q.y-y,sx:x,sy:y,m:0};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
  cv.addEventListener('pointermove',e=>{const z=S.pz;if(!z||!z.g)return;const [x,y]=xy(e),G=z.g;if(!G.m&&Math.hypot(x-G.sx,y-G.sy)>12)G.m=1;if(G.m){G.x=x+G.dx;G.y=y+G.dy}});
  const up=()=>{const z=S.pz;if(!z||!z.g)return;const G=z.g;z.g=null;if(!G.m){pzOtoc(G.q);return}const c=pzCiel(G.q);if(Math.hypot(G.x-c[0],G.y-c[1])<85)pzVloz(G.q)};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',()=>{if(S.pz)S.pz.g=null})}
function drawPz(){const z=S.pz,o=pzO(),t=z.t,a=ease(clamp(t/.5,0,1));g.save();g.globalAlpha=a;g.fillStyle='rgba(6,8,20,.86)';g.fillRect(0,0,VW,VH);const D=clamp(z.done/1.2,0,1);
  {const R=PQ*(1.05+.25*D),gr=g.createRadialGradient(VW/2,VH/2,0,VW/2,VH/2,R);gr.addColorStop(0,'rgba(150,185,255,'+(.2+.35*D)+')');gr.addColorStop(1,'rgba(120,160,255,0)');g.fillStyle=gr;g.fillRect(0,0,VW,VH)}
  g.fillStyle='rgba(120,150,220,.16)';g.fillRect(o.x,o.y,PQ,PQ);g.save();g.translate(o.x,o.y);g.scale(PQ,PQ);g.lineJoin='round';g.strokeStyle='rgba(20,16,26,.95)';g.lineWidth=.013;for(const P of VB){g.beginPath();P.forEach((q,j)=>g[j?'lineTo':'moveTo'](q[0],q[1]));g.closePath();g.stroke()}g.restore();
  for(const q of z.k)if(q.in)sklo(q.i,q.x,q.y,PQ*q.s,q.a*Math.PI/2);
  g.drawImage(IMG.ram,o.x-RO[0]*o.w,o.y-RO[1]*o.h,o.w,o.h);
  if(D>0){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=a*.35*D*(.8+.2*Math.sin(t*3));g.drawImage(IMG.vitraz,o.x,o.y,PQ,PQ);g.restore()}
  z.k.forEach((q,i)=>{if(q.in||z.g&&z.g.q===q)return;const s=i===z.sel;if(s){const gr=g.createRadialGradient(q.x,q.y,20,q.x,q.y,125);gr.addColorStop(0,'rgba(255,205,110,.42)');gr.addColorStop(1,'rgba(255,190,90,0)');g.fillStyle=gr;g.fillRect(q.x-125,q.y-125,250,250)}sklo(q.i,q.x+(q.w>0?Math.sin(q.w*42)*9:0),q.y,PQ*q.s,q.a*Math.PI/2)});
  if(z.g)sklo(z.g.q.i,z.g.q.x,z.g.q.y,PQ*z.g.q.s,z.g.q.a*Math.PI/2);
  g.textAlign='center';g.fillStyle='rgba(243,233,210,.9)';g.font='600 21px "EB Garamond",serif';if(!z.done)g.fillText(MOB?'Ťukni a sklíčko sa otočí. Potiahni ho do okna.':'◀ ▶ vybrať   ▲ otočiť   ▼ vložiť   alebo myšou: klik otočí, potiahnutie vloží',VW/2,VH-16);
  g.fillStyle='rgba(10,8,20,.7)';g.beginPath();g.arc(46,46,26,0,7);g.fill();g.fillStyle='#f3e9d2';g.font='600 26px "EB Garamond",serif';g.fillText('✕',46,55);g.restore()}
function drawKon(){const a=clamp(S.kon/1.2,0,1);g.fillStyle='#03040c';g.fillRect(0,0,VW,VH);g.save();g.globalAlpha=a;const w=250;g.drawImage(IMG.vitraz,VW/2-w/2,150,w,w);g.strokeStyle='#4a3a26';g.lineWidth=7;g.strokeRect(VW/2-w/2,150,w,w);g.textAlign='center';g.fillStyle='#f3e9d2';g.font='600 34px "EB Garamond",serif';g.fillText('Dom lekárnika je opäť teplý.',VW/2,476);g.font='600 22px "EB Garamond",serif';g.fillStyle='rgba(243,233,210,.75)';g.fillText(SHARDS.filter(q=>q.got).length+' / 6 úlomkov Mesiaca'+(S.kon>2.5?'   ·   ▼ ďalej do školy':''),VW/2,524);g.restore()}
// ===== studená para Mrazivej panej: krúti sa jej pred rukami, valí sa od nôh, podlaha aj nábytok pri nej zamŕzajú =====
// atlas para.webp: 4 víry 256×256 hore, 2 prízemné hmly a 2 námrazy 512×192 dole
im('para','img/dom2l/para.webp');const HM=[],MRZ=[],RUKY={plavi:[70,222],hlada:[122,146],utoci:[116,208],stoji:[40,190]};let hmT=0,rx=70,ry=222;
const vir=(i,x,y,w,r,a)=>{g.save();g.globalAlpha*=a;g.translate(x,y);g.rotate(r);g.drawImage(IMG.para,(i%4)*256,0,256,256,-w/2,-w/2,w,w);g.restore()};
const pas=(i,x,y,w,a,fl)=>{const h=w*.375;g.save();g.globalAlpha*=a;g.translate(x,y);if(fl)g.scale(-1,1);g.drawImage(IMG.para,(i%2)*512,i<2?256:448,512,192,-w/2,-h,w,h);g.restore()};
function updPara(dt){for(const q of HM){q.t+=dt;q.x+=q.vx*dt;q.vx*=1-.5*dt}while(HM.length&&HM[0].t>HM[0].l)HM.shift();for(const q of MRZ)q.t+=dt;while(MRZ.length&&MRZ[0].t>11)MRZ.shift();
  const on=P.st!=='away'&&!ROOM(),R=RUKY[P.pose]||RUKY.plavi;rx+=(R[0]-rx)*Math.min(1,dt*5);ry+=(R[1]-ry)*Math.min(1,dt*5);
  if(on&&(P.a>.15||P.st==='warn')){hmT-=dt;if(hmT<=0){hmT=P.st==='chase'?.13:.2;const s=Math.random()<.5?-1:1;HM.push({f:P.f,x:P.x+s*Math.random()*46,vx:s*(38+Math.random()*52)+P.dir*P.v*.25,i:Math.random()*2|0,s,t:0,l:2.4+Math.random()*.9,w:150+Math.random()*70})}
    const m=MRZ[MRZ.length-1];if(P.a>.4&&(!m||m.f!==P.f||Math.abs(m.x-P.x)>95))MRZ.push({f:P.f,x:P.x,i:2+(MRZ.length+Math.round(P.x/90))%2,t:0,s:P.dir})}
  for(const n of NB){const bl=on&&P.a>.4&&n.f===P.f&&Math.abs(n.x-P.x)<n.w/2+95;n.mz=clamp((n.mz||0)+(bl?dt/.9:-dt/9),0,1)}}
function drawNamraza(){if(!ok(IMG.para))return;for(const q of MRZ){const k=ease(clamp(q.t/.7,0,1));pas(q.i,q.x,FY(q.f)+16,190*(.55+.45*k),k*clamp((11-q.t)/3.5,0,1)*.8,q.s<0)}}
function drawHmla(vpredu){if(!ok(IMG.para))return;HM.forEach((q,j)=>{if((j%3===0)===vpredu)return;const u=q.t/q.l;pas(q.i,q.x,FY(q.f)+12,q.w*(1+u*1.15),Math.sin(Math.PI*Math.min(1,u*.93+.07))*.5,q.s<0)})}
// víry pred rukami: špirála, ktorá sa roztáča smerom k Torovi
function drawViry(zad){if(!ok(IMG.para)||P.a<=0)return;const t=S.t,ch=P.st==='chase'||P.st==='chyta',X=P.st==='chyta'?S.p.x-P.dir*70:P.x+P.dir*rx,Y=FY(P.f)-ry+Math.sin(t*2.1)*6,N=7;for(let i=0;i<N;i++){const h=(t*(ch?.85:.5)+i/N)%1,c=Math.floor(t*(ch?.85:.5)+i/N),A=h*8.5+i*2.4,r=10+52*h,z=Math.sin(A);if((z<0)!==zad)continue;vir(i+c,X+P.dir*(14+h*(ch?150:78))+Math.cos(A)*r,Y+z*r*.72+h*16,46+h*(ch?130:104),P.dir*(t*2.6+i*1.7),P.a*Math.sin(Math.PI*Math.min(1,h*.95+.05))*.8)}}
// ===== Grokove videá topenia: ležia presne na maľbe, na konci plynulo prejdú do hry. Kým sa nenačítajú, topí sa vlastná animácia =====
const VID={dom:{i:PEC,R:[0,0,3840,2160],o:[[872,1945,60,130]]},lekaren:{i:3,R:[2200,1040,1040,585],kraj:1,o:[]}};let VIDON=null;const VC2=document.createElement('canvas');VC2.width=1280;VC2.height=720;const vg=VC2.getContext('2d');
for(const k in VID){const v=document.createElement('video');v.muted=true;v.playsInline=true;v.preload='auto';v.src='video/dom2-'+k+(v.canPlayType('video/mp4; codecs="avc1.64001f"')?'.mp4':'.webm')+V;VID[k].v=v;
  // maska: čo kreslí hra sama (pec, diera do tunela) a mäkké okraje
  const m=VID[k].m=document.createElement('canvas');m.width=1280;m.height=720;const q=m.getContext('2d'),[x,y,w,h]=VID[k].R,s=1280/w;q.fillStyle='#fff';if(VID[k].kraj){q.filter='blur(16px)';q.fillRect(36,36,1208,648);q.filter='none'}else q.fillRect(0,0,1280,720);q.globalCompositeOperation='destination-out';for(const [ox,oy,rx,ry] of VID[k].o){q.save();q.translate((ox-x)*s,(oy-y)*s);q.scale(rx*s,ry*s);const gr=q.createRadialGradient(0,0,.6,0,0,1);gr.addColorStop(0,'#000');gr.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=gr;q.fillRect(-1,-1,2,2);q.restore()}}
function hrajVid(k){const q=VID[k];if(q.v.readyState<3)return;try{q.v.currentTime=0;const p=q.v.play();if(p)p.catch(()=>{if(VIDON===q)VIDON=null})}catch(_){return}VIDON=q}
function drawVid(){const q=VIDON;if(!q)return;const v=q.v,t=v.currentTime,D=v.duration||9;if(v.ended||t>D-.05){VIDON=null;return}if(v.readyState<2)return;vg.globalCompositeOperation='copy';vg.drawImage(v,0,0,1280,720);vg.globalCompositeOperation='destination-in';vg.drawImage(q.m,0,0);g.save();g.globalAlpha=clamp(t/.5,0,1)*clamp((D-t)/1.1,0,1);g.drawImage(VC2,...q.R);g.restore()}
// ===== film na konci domu (Grokova PRIORITA 33): Tor rozpráva zo svojho pohľadu =====
// strih a zvuk: hra/nastroje/dom2-film.sh, časy titulkov v sekundách
const FTIT=[[3.2,5.9,'Myslel som, že ten dom je mŕtvy.'],[5.9,7.9,'On iba mrzol.'],[12.3,15.4,'Hľadala teplo. Tak ako ja.'],[19.1,20.4,'Búrka!'],[20.4,23.2,'Ty si tu čakala celý ten čas?'],[26.6,28.4,'Nebolí to.'],[28.4,31.2,'Len mi je zrazu akosi ľahko.'],[32,34.1,'Ty ma spoznáš aj takto.'],[34.1,37,'Tak poď. Ela je niekde tam.']];
let FILM=null;const filmPreskoc=(x,y)=>x>VW-230&&y<74;
// začne sa sťahovať už pri skladaní vitráže, aby sa na koniec nečakalo
function pripravFilm(){if(FILM)return;const v=document.createElement('video');v.playsInline=true;v.preload='auto';v.src='video/dom2-film'+(v.canPlayType('video/mp4; codecs="avc1.64001f"')?'.mp4':'.webm')+V;FILM={v,t:0,stoji:0,c:-1,hra:0,koniec:0};v.onended=v.onerror=()=>{FILM.koniec=1;if(S.kon>0)TOU('')};v.load()}
function koniecFilmu(){FILM.koniec=1;TOU('');try{FILM.v.pause()}catch(e){}}
// vracia true, kým film beží
function updFilm(dt){pripravFilm();const f=FILM,v=f.v;if(f.koniec)return false;
  if(!f.hra){f.hra=1;TOU('none');for(const k in AU)AU[k].volume=0;v.volume=LSET.mute?0:clamp(LSET.sfx??1,0,1);v.play().catch(()=>{v.muted=true;v.play().catch(koniecFilmu)})}
  f.t+=dt;if(v.currentTime!==f.c){f.c=v.currentTime;f.stoji=0}else if((f.stoji+=dt)>12){koniecFilmu();return false}// sieť sa zasekla: hra pokračuje bez filmu
  if(f.t>1.2&&(pressed.D||pressed.X)){koniecFilmu();return false}return true}
function drawFilm(){const f=FILM;g.fillStyle='#000';g.fillRect(0,0,VW,VH);if(!f)return;const v=f.v;
  if(v.readyState>=2){const k=Math.max(VW/1280,VH/720),w=1280*k,h=720*k;g.drawImage(v,(VW-w)/2,(VH-h)/2,w,h)}
  else if(f.t>1){g.textAlign='center';g.fillStyle='rgba(243,233,210,.7)';g.font='600 22px "EB Garamond",serif';g.fillText('Film sa načítava…',VW/2,VH/2)}
  const c=v.currentTime,q=LSET.sub!==false&&FTIT.find(z=>c>=z[0]&&c<z[1]);
  if(q){g.save();g.globalAlpha=clamp(Math.min(c-q[0],q[1]-c)/.25,0,1);g.textAlign='center';g.font='600 30px "EB Garamond",serif';const w=g.measureText(q[2]).width+56;g.fillStyle='rgba(6,5,14,.62)';g.beginPath();g.roundRect(VW/2-w/2,VH-104,w,54,27);g.fill();g.fillStyle='#f6ecd6';g.fillText(q[2],VW/2,VH-68);g.restore()}
  if(f.t>1.2){g.textAlign='right';g.font='600 19px "EB Garamond",serif';g.fillStyle='rgba(243,233,210,.6)';g.fillText(MOB?'Preskočiť ›':'▼ preskočiť',VW-26,40)}}
function snow(x,y,dt,n){if(Math.random()<n*dt)S.fog.push({x:x+(Math.random()-.5)*150,y:y-Math.random()*270,vx:(Math.random()-.5)*90,vy:-12-Math.random()*30,r:26+Math.random()*44,t:0,l:1.1+Math.random()})}
// kreslenie: maľba po pásikoch, vlasy a šaty sa vlnia, spodok je vír snehu
const PA={plavi:[0,0,207,486,104],hlada:[213,0,309,412,128],utoci:[528,0,310,421,128],stoji:[844,0,237,467,118]},PK=.73;
const PCV=document.createElement('canvas');PCV.width=420;PCV.height=520;const pg=PCV.getContext('2d');
function pani1(n,al){const q=PA[n],t=S.t,H1=q[3];if(al<=0||!ok(IMG.pani))return;pg.setTransform(1,0,0,1,0,0);pg.globalCompositeOperation='source-over';pg.clearRect(0,0,420,520);
  const drag=P.v>200?1:P.v>0?.45:.12;for(let y=0;y<H1;y+=6){const u=y/H1,lo=clamp((u-.45)/.55,0,1),hi=clamp((.42-u)/.42,0,1);const dx=Math.sin(u*9-t*3.1)*(2+7*drag)*lo*lo+Math.sin(u*14-t*2.3)*1.6*hi-drag*12*lo*lo;pg.drawImage(IMG.pani,q[0],q[1]+y,q[2],Math.min(6,H1-y),210-q[4]+dx,516-H1+y,q[2],Math.min(6.6,H1-y))}
  const L=lightAt(P.x,FY(P.f)-160);pg.globalCompositeOperation='source-atop';pg.fillStyle='rgba(18,26,58,'+(.2-.06*L.w)+')';pg.fillRect(0,0,420,520);if(L.w>.05){pg.fillStyle='rgba(255,150,70,'+.05*L.w+')';pg.fillRect(0,0,420,520)}
  const y=FY(P.f)+6+Math.sin(t*1.3)*7,s=PK*(P.f===0?.9:1);g.save();g.globalAlpha=al*P.a*P.a;if(P.a<1)g.filter='blur('+((1-P.a)*7).toFixed(1)+'px)';g.translate(P.x,y);g.rotate(P.dir*(P.v>200?.05:P.v>0?.02:0));g.scale(P.dir*s*(1+(1-P.a)*.2),s*(1+Math.sin(t*2.1)*.008));g.drawImage(PCV,-210,-516);g.restore()}
function drawPani(){drawHmla(false);if(P.a<=0){drawHmla(true);return}drawViry(true);const e=ease(P.pk);shadow(P.x,FY(P.f)+4,110,.35*P.a);g.save();g.globalCompositeOperation='lighter';const cy=FY(P.f)-150,gr=g.createRadialGradient(P.x,cy,0,P.x,cy,260);gr.addColorStop(0,'rgba(90,150,255,'+.13*P.a+')');gr.addColorStop(1,'rgba(90,150,255,0)');g.fillStyle=gr;g.fillRect(P.x-260,cy-260,520,520);g.restore();
  if(e<1)pani1(P.old,1-e);pani1(P.pose,e<1?Math.min(1,e*1.5):1);drawViry(false);drawHmla(true)}
// ===== smrť: Tor zamrzne do ľadu, ľad praskne a Tor sa rozplynie na hviezdičky =====
function die(kind){if(S.death||S.flash>0||S.end||S.safeT>0)return;S.act=null;S.p.vx=0;S.p.jh=0;S.p.hide=null;S.p.uk=0;if(S.p.mode==='lad'){S.p.mode='walk';S.p.f=pFloor();S.p.y=FY(S.p.f)}S.death={t:0,kind};if(kind==='pani'){P.dir=Math.sign(S.p.x-P.x)||1;P.st='chyta';pose('utoci');sfx('pani-krik',.6,.8)}sfx('ice',.5,.8)}
function drawDeath(){const p=S.p,d=S.death,t=d.t,x=p.x,y=p.y+4,fl=d.kind==='pani'?P.dir>0:p.face<0,u=clamp(t/1.2,0,1),T0=1.75,fa=clamp(1-(t-T0-.15)/.5,0,1);
  if(fa>0){g.save();g.globalAlpha=fa;FROST=t<T0?u*.75:.3;GOLD=clamp((t-T0+.1)/.3,0,1);const k=d.kind==='pani'?'tor-chyteny-'+(1+Math.min(3,Math.floor(t/.2))):'tor-krci-'+(1+Math.min(5,Math.floor(t/.22)));litSprite('boy',k,x,y,fl,TORK);FROST=GOLD=0;g.restore()}
  const ia=clamp((t-.45)/.6,0,1)*clamp((T0+.12-t)/.12,0,1);if(ia>0)vec('lad',x,y+14,lerp(150,236,ease(clamp((t-.45)/.6,0,1))),{w:190,a:.6*ia});if(ia>0){g.save();g.globalAlpha=.62*ia;FROST=.45;litSprite('boy',d.kind==='pani'?'tor-chyteny-4':'tor-krci-6',x,y,fl,TORK);FROST=0;g.restore()}
  if(t>T0&&!d.cr){d.cr=1;sfx('ice',.6,1.2);sfx('shard',.5,.8)}stars(x,y,t-T0)}
function stars(x,y,tt){if(tt<=0)return;const r=(i,k)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5;return v-Math.floor(v)};g.save();g.globalCompositeOperation='lighter';for(let i=0;i<36;i++){const u=clamp((tt-r(i,1)*.3)/(.7+r(i,2)*.6),0,1);if(u<=0||u>=1)continue;const px=x+(r(i,3)-.5)*90+(r(i,5)-.5)*110*u,py=y-8-r(i,4)*190-(50+r(i,6)*150)*u,sz=(24+r(i,7)*34)*Math.sin(u*Math.PI);vec('hv'+Math.floor(r(i,8)*4),px,py,sz,{ay:.5,r:tt*(r(i,9)-.5)*4})}g.restore()}
function caught(){S.lives--;S.death=null;S.flash=1.4;setTimeout(()=>sfx('mirror',.4),500)}
function respawn(){const p=S.p,C=S.cp!=null?{f:LAMPS[S.cp].f,x:LAMPS[S.cp].x-60}:{f:1,x:2560};p.mode='walk';p.f=C.f;p.x=C.x;p.y=FY(C.f);p.vx=0;p.face=1;p.hide=null;p.uk=0;p.jh=0;p.mv=false;S.camSnap=1;S.safeT=3;P.st='away';P.a=0;P.nv=24;P.wait=0;P.grab=0;
  if(S.lives<=0){S.lives=3;say('Sviečky dohoreli… Teplo lampy ma však prebralo.',4)}else say(S.cp!=null?'Lampa ma zohriala. Ešte to nevzdám.':'Ešte to nevzdám.',3)}

const ax0=()=>(pressed.R?1:0)-(pressed.L?1:0);
function updTor(dt){const p=S.p;if(S.act){updAct(dt);return}if(S.show>0){p.mv=false;return}if(p.hide&&(p.hk??1)<1)p.hk=Math.min(1,p.hk+dt/.42);if(p.uk>0){p.uk-=dt/.36;p.mv=false;return}if(p.hide){p.mv=false;if(pressed.U||pressed.D||p.hk>=1&&ax0())unhide();return}const ax=(keys.R?1:0)-(keys.L?1:0);
  if(p.mode==='walk'){const n=near(p);if(pressed.D&&n&&n.D){n.D();return}if(pressed.U&&n&&n.U){n.U();return}
    const L=linkAt(p,pressed.U?1:-1);if((pressed.U||pressed.D)&&!p.jh&&L){p.mode='lad';p.lk=L;p.lt=pressed.U?0:1;p.x=pressed.U?L.a.x:L.b.x;p.vx=0;return}
    if(pressed.U&&!p.jh){p.jv=560;p.jh=.01;sfx('s-jump',.3)}
    if(ax)p.face=ax;p.vx=p.vx||0;const tv=ax*300,ac=300/(ax?.1:.09);p.vx+=clamp(tv-p.vx,-ac*dt,ac*dt);p.mv=Math.abs(p.vx)>25;const F=FL[p.f],ox=p.x;p.x=clamp(p.x+p.vx*dt,F.x0,F.x1);if(p.x===F.x0||p.x===F.x1)p.vx=0;const o=p.wd;p.wd+=Math.abs(p.x-ox);p.y=FY(p.f);
    if(p.mv&&Math.floor(o/176)!==Math.floor(p.wd/176))sfx('s-step',.2,.9+Math.random()*.2);if(!p.mv&&!ax)p.wd=0;
    if(p.jh){p.jv-=1700*dt;p.jh=Math.max(0,p.jh+p.jv*dt);if(!p.jh){sfx('s-land',.3);p.jv=0}}
  }else{const L=p.lk,ya=FY(L.a.f),yb=FY(L.b.f),dir=(keys.U?1:0)-(keys.D?1:0);p.lt=clamp(p.lt+dir*dt/((ya-yb)/330),0,1);p.mv=!!dir;p.cl=(p.cl||0)+(dir?dt:0);p.x=lerp(L.a.x,L.b.x,p.lt);p.y=lerp(ya,yb,p.lt);
    if(p.lt>=1&&dir>0){p.mode='walk';p.f=L.b.f;p.y=yb}else if(p.lt<=0&&dir<0){p.mode='walk';p.f=L.a.f;p.y=ya}}}
function update(dt){const clr=()=>{for(const k in pressed)pressed[k]=false};if(S.kon>0){if(!S.ulo){S.ulo=1;LUMI2HUB.done(2)}if(updFilm(dt)){clr();return}S.kon+=dt;if(S.kon>2.5){if(pressed.D||pressed.U)LUMI2HUB.go(3);else if(pressed.X)LUMI2HUB.go(0)}clr();return}if(S.pz){S.t+=dt;updPz(dt);clr();return}if(S.luc>0)S.luc+=dt;if(pressed.X){LUMI2HUB.go(0);return}S.t+=dt;for(let i=0;i<6;i++)if(S.fire[i]>0)S.fire[i]+=dt;
  updMelt(dt);if(S.huk>0)S.huk-=dt;if(S.show>0){S.show-=dt;if(S.show<=0){say('Celý dom sa prebudil! A Mesiac sa pozerá rovno do skleníka…',6)}}if(S.safeT>0&&!(S.flash>0))S.safeT-=dt;if(S.flash>0){const o=S.flash;S.flash=Math.max(0,S.flash-dt);if(o>.7&&S.flash<=.7)respawn()}else if(S.death){S.death.t+=dt;if(S.death.t>3)caught()}else updTor(dt);if(!S.death&&!(S.flash>.7)){updPani(dt);updPara(dt);updShards(dt);updGla(dt)}if(S.p.f===0&&!S.act&&!S.seen.piv){S.seen.piv=1;if(!litN())say('Brr, tu dole je najväčšia zima. Čo je to za obrovskú vec v rohu?',4.5)}updFog(dt);if(S.msg){S.msg.a+=dt;if(S.msg.a>S.msg.d)S.msg=null}
  S.pulse=Math.max(0,(S.pulse||0)-dt*1.4);const p=S.p;S.br=(S.br??2)-dt;const room=p.f===0?PEC:p.f===1?(p.x<1622?2:p.x>2242?3:PEC):p.f===2?(p.x<1622?0:p.x>2242?1:PEC):4;if(S.br<0){S.br=2.2;if(!lit(room)&&!lit(PEC)&&!S.act)for(let i=0;i<3;i++)S.fog.push({x:p.x+p.face*(22+i*5),y:p.y-146-(p.jh||0),vx:p.face*(24+i*8),vy:-8,r:7+i*3,t:0,l:1})}
  {const w=P.st==='chase'||S.death?1:P.st==='hunt'?.4:0;S.chase=(S.chase||0)+(w-(S.chase||0))*Math.min(1,dt*(w?3:.6));if(started){const mv=LSET.mute?0:(LSET.mus??1);AU.mus.volume=clamp(.4*(1-S.chase),0,1)*mv;AU.chase.volume=clamp(.45*S.chase,0,1)*mv}
  const z=P.st==='warn'?clamp(P.t/4,0,1)*.6:P.a>.2&&P.f===pFloor()?clamp(1-Math.abs(P.x-p.x)/950,0,1)*(P.st==='chase'?1:.6):0;S.frost=(S.frost||0)+(z-(S.frost||0))*Math.min(1,dt*2.2)}
  if(started)AU.fire.volume=(lit(2)&&p.f===1?clamp(1-Math.abs(1270-p.x)/900,0,1):0)*.4*(LSET.mute?0:(LSET.sfx??1));
  if(S.p.f===0&&S.p.x<1200&&!S.act&&!S.seen.diera&&!S.msg){S.seen.diera=1;say('Tú dieru nevyhrabala myš. Vošiel by som sa tam po štyroch…',4.5)}camera(dt);for(const q of S.dust){q.x+=q.vx*dt+Math.sin(S.t*.7+q.ph)*4*dt;q.y+=q.vy*dt;if(q.y>2100){q.y=60;q.x=60+Math.random()*3700}}clr()}
function camera(dt){if(ROOM()){const Z=S.Z=Math.max(VH/RH,VW/RW),c=S.act&&S.act.cur,x=c?c.x:S.p.x;S.cam=clamp(x-VW/2/Z,0,Math.max(0,RW-VW/Z));S.camY=Math.max(0,RH-VH/Z);S.cvx=S.cvy=0;S.camSnap=0;return}const zc=S.show>0?Math.max(VH/H,VW/W,.3):.48,oz=S.Z;S.Z+=(Math.min(.48,zc)-S.Z)*Math.min(1,dt*1.1);if(Math.abs(oz-S.Z)>1e-5){S.cam+=VW/2/oz-VW/2/S.Z;S.camY+=VH/2/oz-VH/2/S.Z;const vw=VW/S.Z,vh=VH/S.Z;S.cam=vw>=W?(W-vw)/2:clamp(S.cam,0,W-vw);S.camY=vh>=H?(H-vh)/2:clamp(S.camY,0,H-vh)}const p=S.p,c=S.act&&S.act.cur,px=c?c.x:p.x,py=c?c.y:p.y,vw=VW/S.Z,vh=VH/S.Z;S.la=(S.la??0)+((p.mv?p.face:p.face*.4)*vw*.05-(S.la??0))*Math.min(1,dt*1.4);const tx=vw>=W?(W-vw)/2:clamp(px-vw/2+S.la,0,W-vw),ty=clamp(py-vh*.62,0,H-vh);
  if(S.camSnap||S.t<.1){S.camSnap=0;S.cam=tx;S.camY=ty;S.cvx=S.cvy=0}
  const w=3.4,k=Math.min(dt,.05);for(const [a,v,tg] of [['cam','cvx',tx],['camY','cvy',ty]]){const x=S[a]-tg,vv=S[v]||0,tmp=(vv+w*x)*k;S[v]=(vv-w*tmp)*Math.exp(-w*k);S[a]=tg+(x+tmp)*Math.exp(-w*k)}}
for(let i=0;i<150;i++)S.dust.push({x:60+Math.random()*3700,y:Math.random()*2100,r:1.4+Math.random()*2.2,vx:(Math.random()-.5)*7,vy:6+Math.random()*12,ph:Math.random()*6}); // jemné vločky a prach

// ===== kreslenie =====
const lean=L=>Math.atan2(L.b.x-L.a.x,FY(L.a.f)-FY(L.b.f));
const CLIP={tunel:()=>{g.rect(130,1836,538,236);g.rect(666,1836,131,167);g.rect(887,1700,420,420);g.moveTo(846,2020);g.lineTo(846,1890);g.lineTo(872,1854);g.lineTo(898,1858);g.lineTo(903,1986);g.closePath()},strop:()=>g.rect(1400,1086,800,520),dvere:()=>g.rect(1650,560,600,480),nic:()=>g.rect(0,0,0,0),diera:()=>g.rect(1700,1200,520,372),diera2:()=>{g.rect(1700,1200,520,372);g.rect(1700,1637,520,440)},dole:()=>g.rect(1700,1637,520,440)};
function drawActor(){const p=S.p,c=S.act&&S.act.cur;if(S.flash>.7)return;if(S.death){drawDeath();return}if(p.hide||p.uk>0){drawHidden();return}g.save();if(S.safeT>0)g.globalAlpha=.55+.45*Math.abs(Math.sin(S.t*10));actor(p,c);g.restore()}
function actor(p,c){
  if(c&&c.k==='premena'){shadow(c.x,c.y+2,56,.5);g.save();g.shadowColor='#bcd4ff';g.shadowBlur=30*c.sv;sprDraw(g,'premena','tor-premena-'+c.n,c.x,c.y+4,false,TORK);g.restore();return}
  if(c){g.save();if(c.clip){g.beginPath();CLIP[c.clip]();g.clip()}let k=c.k;if(!SPR[setOf('boy',k)].fr[k])k='tor-stoji-1';if(!/rebrik/.test(k)&&c.clip!=='strop'&&!c.clip)shadow(c.x,c.y+2,56,.5);
    litSprite('boy',k,c.x,c.y+4,c.fl,TORK);const f=c.fl?-1:1,pl=/plazi/.test(k),low=/truhla/.test(k),up=/retiazka-[2-5]/.test(k),rb=/rebrik/.test(k),tn=c.clip==='tunel',lx=c.x+f*62;if(!tn)drawLamp(c.x+(rb?30:f*(pl?62:low?58:up?20:26)),c.y+(rb?-92:pl?-52:low?-74:up?-150:-84),Math.sin(S.t*4)*.08,rb?.85:1);g.restore();if(tn){const v=lx<800?clamp((797-lx)/26,0,1):clamp((lx-860)/26,0,1);if(v>0){g.save();g.globalAlpha=v;drawLamp(lx,c.y-52,Math.sin(S.t*4)*.08,1);g.restore()}}if(c.clip==='strop')front(RAIL)}
  else{g.save();if(p.mode==='lad'){g.translate(p.x,p.y+4);g.rotate(lean(p.lk));g.translate(-p.x,-p.y-4)}else shadow(p.x,p.y+2,56*(1-Math.min(.5,(p.jh||0)/300)),.5);drawTor(p.x,p.y+4-(p.jh||0),p.face);g.restore()}
  const x=c?c.x:p.x;for(const q of PIL)if(q.f===p.f&&Math.abs(q.x-x)<150&&!(c&&c.clip==='strop'))front(q.P)}
function render(){FMOON.x=430+90*Math.cos(S.t*.07);FMOON.y=214+10*Math.sin(S.t*.11);const Z=S.Z,t=S.t,p=S.p;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#05040a';g.fillRect(0,0,VW,VH);const cx=S.cam,cy=S.camY;g.setTransform(Z,0,0,Z,-cx*Z,-cy*Z);
  if(ROOM()){drawKomora();drawShards();drawActor();drawRuka();drawFog()}else{drawHouse();drawVid();drawMoon();drawTrap();drawVitraz();drawKvet();for(const n of DEK)drawNab(n);drawGla();for(const n of NB)drawNab(n);drawLuc();drawLamps();drawNamraza();drawShards();drawDrops();if(p.hide||S.death&&S.death.kind!=='pani'){drawActor();drawPani()}else{drawPani();drawActor()}drawRuka();drawGlaLet();drawFog()}
  g.globalCompositeOperation='lighter';for(const L of LIGHTS){if(ROOM())break;const on=clamp((S.fire[L[5]]-(L[6]||0))/3,0,1);if(!on)continue;const fl=on*.9+.08*Math.sin(t*(L[4]?11:5)+L[0])+.05*Math.sin(t*23+L[1]),r=L[2]*(.5+.5*fl),gr=g.createRadialGradient(L[0],L[1],0,L[0],L[1],r);gr.addColorStop(0,'rgba('+L[3]+','+.2*fl+')');gr.addColorStop(1,'rgba('+L[3]+',0)');g.fillStyle=gr;g.fillRect(L[0]-r,L[1]-r,r*2,r*2)}
  for(let i=0;i<PEC;i++)if(!lit(i)&&!ROOM()){const q=LAMPS[i],u=.5+.5*Math.sin(t*2.6+i*2),r=70+20*u,gr=g.createRadialGradient(q.x,q.ly,0,q.x,q.ly,r);gr.addColorStop(0,'rgba(255,214,120,'+(.16+.16*u)+')');gr.addColorStop(1,'rgba(255,200,90,0)');g.fillStyle=gr;g.fillRect(q.x-r,q.ly-r,r*2,r*2)}
  for(const q of S.dust){g.fillStyle='rgba(220,230,255,'+.25*(.5+.5*Math.sin(t*1.3+q.ph))+')';g.beginPath();g.arc(q.x,q.y,q.r,0,7);g.fill()}
  g.globalCompositeOperation='source-over';g.setTransform(1,0,0,1,0,0);
  {const gr=g.createRadialGradient(VW/2,VH*.55,VH*.45,VW/2,VH*.55,VH*1.1);gr.addColorStop(0,'rgba(3,2,10,0)');gr.addColorStop(1,'rgba(3,2,10,.45)');g.fillStyle=gr;g.fillRect(0,0,VW,VH)}
  if(S.frost>.02){const th=S.frost,vg=g.createRadialGradient(VW/2,VH/2,VH*(.62-.3*th),VW/2,VH/2,VH*1.05);vg.addColorStop(0,'rgba(150,195,240,0)');vg.addColorStop(1,'rgba(185,218,250,'+(.6*th*(.88+.12*Math.sin(t*5)))+')');g.fillStyle=vg;g.fillRect(0,0,VW,VH)}
  const n=near(p),hint=p.hide&&(p.hk??1)>=1?'▼ vyliezť':n&&!S.death&&!(S.show>0)&&!p.hide&&!(p.uk>0)?n.lab:'';if(hint){const sx=clamp((p.x-cx)*Z,170,VW-170),sy=Math.max(96,((p.hide?topOf(p.hide)-66:p.y-215)-cy)*Z);g.font='600 20px "EB Garamond",serif';g.textAlign='center';const w=g.measureText(hint).width+28;g.fillStyle='rgba(10,8,20,.7)';g.beginPath();g.roundRect(sx-w/2,sy-23,w,32,16);g.fill();g.fillStyle='#f3e9d2';g.fillText(hint,sx,sy)}
  {const x0=VW-268;g.fillStyle='rgba(10,8,20,.62)';g.beginPath();g.roundRect(x0,10,256,54,27);g.fill();for(let i=0;i<PEC;i++){const x=x0+30+i*49,on=lit(i);g.save();if(on){const gr=g.createRadialGradient(x,38,0,x,38,30);gr.addColorStop(0,'rgba(255,190,90,.6)');gr.addColorStop(1,'rgba(255,170,60,0)');g.fillStyle=gr;g.fillRect(x-30,8,60,60)}else{g.globalAlpha=.45;g.filter='saturate(.1)'}vec('lampa',x,59,44);g.restore()}}
  {const x0=VW-268,k=SHARDS.filter(q=>q.got).length;g.fillStyle='rgba(10,8,20,.62)';g.beginPath();g.roundRect(x0,70,256,46,23);g.fill();for(let i=0;i<3;i++){if(ok(IMG.zivot))g.drawImage(IMG.zivot,i<S.lives?0:128,0,128,128,x0+12+i*36,74,38,38)}if(ok(IMG.ulik)){g.drawImage(IMG.ulik,x0+146,75,36,36);g.font='700 22px "EB Garamond",serif';g.textAlign='left';g.fillStyle='#dfe8ff';g.fillText(k+' / 6',x0+188,101)}}
  if(S.part&&ok(IMG.koleso)){g.fillStyle='rgba(10,8,20,.62)';g.beginPath();g.roundRect(VW-326,70,50,46,23);g.fill();g.drawImage(IMG.koleso,0,0,256,256,VW-319,75,36,36)}
  {const b=S.act&&S.act.cur&&S.act.cur.blk||0;if(b>0){g.fillStyle='rgba(3,4,12,'+b+')';g.fillRect(0,0,VW,VH)}}
  {const x0=VW-268,n=glaN();if(ok(IMG.vitraz)){g.fillStyle='rgba(10,8,20,.62)';g.beginPath();g.roundRect(x0+128,122,128,46,23);g.fill();for(const q of GLA)sklo(q.i,x0+146+VC[q.i][0]*34,128+VC[q.i][1]*34,34,0,q.got?0:.82);g.font='700 22px "EB Garamond",serif';g.textAlign='left';g.fillStyle='#dfe8ff';g.fillText(n+' / 6',x0+192,153)}}
  if(S.msg){const a=clamp(Math.min(S.msg.a*4,(S.msg.d-S.msg.a)*3),0,1);g.save();g.globalAlpha=a;g.font='600 22px "EB Garamond",serif';g.textAlign='center';const L=84,mw=VW-268-16-L,w=Math.min(mw,g.measureText(S.msg.t).width+40),mx=clamp(VW/2,L+w/2,L+mw-w/2);g.fillStyle='rgba(10,8,22,.78)';g.beginPath();g.roundRect(mx-w/2,14,w,44,22);g.fill();g.fillStyle='#f3e9d2';g.fillText(S.msg.t,mx,43,w-28);g.restore()}
  if(S.pz)drawPz();if(S.kon>0){if(FILM&&FILM.koniec)drawKon();else drawFilm()}
  if(S.flash>0){const a=S.flash>.7?(1.4-S.flash)/.7:S.flash/.7;g.fillStyle='rgba(6,12,26,'+ease(clamp(a,0,1))+')';g.fillRect(0,0,VW,VH)}
}
// čistý obraz domu bez Tora a ukazovateľov ani nábytku (predlohy pre videá od Groka)
function obraz(w){const c=document.createElement('canvas'),k=[g,VW,S.Z,S.cam,S.camY];c.width=w;c.height=w*9/16;g=c.getContext('2d');g.imageSmoothingQuality='high';VW=w;S.Z=w/W;S.cam=S.camY=0;g.scale(S.Z,S.Z);g.drawImage(hc(),0,0);drawLamps();[g,VW,S.Z,S.cam,S.camY]=k;return c}
window.LUMI2={S,obraz,P,SHARDS,NB,GLA,VID,film:()=>FILM,pzCiel,arrive,LAMPS,MES:FMOON,near:()=>near(S.p),update,render,light,tp(f,x){S.p.f=f;S.p.x=x;S.p.y=FY(f);S.p.mode='walk';S.camSnap=1}};
say('Všetko je tu z ľadu… Aspoň tie staré lampy by mohli hriať.',5.5);
let last=performance.now();
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;if(!window.LUMI2.stop){update(dt);render()}requestAnimationFrame(loop)}
requestAnimationFrame(loop);
})();
