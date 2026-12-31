// LUMI 2 – Dom 2: dom lekárnika a skleník (Grokov prierez PRIORITA 30, časť A)
// Dve maľby tej istej scény: zamrznutá a teplá. Päť lámp rozohreje okolie, veľká pec v pivnici nakoniec roztopí celý dom.
// Šesť úlomkov Mesiaca, skrýše a návštevy Mrazivej panej. Fifo, pes zamrznutý v skleníku, sa zobudí po rozkúrení pece.
(()=>{
const cv=document.getElementById('c'),VH=720;let g=cv.getContext('2d');let VW=1280;
// na celú obrazovku: šírka plátna podľa pomeru strán displeja (bez čiernych pásov a bez deformácie)
function fit(){const a=innerWidth/innerHeight;VW=Math.round(Math.max(900,Math.min(1800,VH*a)));if(cv.width!==VW)cv.width=VW;cv.height=VH;
  const s=Math.min(innerWidth/VW,innerHeight/VH);cv.style.width=Math.round(VW*s)+'px';cv.style.height=Math.round(VH*s)+'px'}
addEventListener('resize',fit);fit();
function goFull(){const d=document;if(d.fullscreenElement||d.webkitFullscreenElement)return;const el=d.documentElement;try{const r=(el.requestFullscreen||el.webkitRequestFullscreen).call(el);if(r&&r.then)r.then(()=>{try{screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}).catch(()=>{})}catch(e){}}
const MOB=matchMedia('(pointer:coarse)').matches;
const T2=document.getElementById('touch2');if(T2)T2.style.visibility='visible';
const V='?v=2613h';
const IMG={};const im=(k,s)=>{IMG[k]=new Image();IMG[k].src=s+V};
for(const k of ['teplo','mraz'])im(k,'img/dom2l/'+k+'.webp?n=2615c');im('veci','img/dom2n/veci.webp');im('zivot','img/dom1n/zivot.webp');im('ulomok','img/efekty/ulomok.webp');im('ulik','img/efekty/ulomok-ikona.webp');im('lampa6','img/dom2l/lampa.webp');im('pec','img/dom2l/pec.webp');
const ok=i=>i&&i.complete&&i.naturalWidth>0;
if(typeof SPR!=='undefined'){SPR.tor21={img:'img/dom2l/tor21.webp?v=2613h',s:.5,fr:{"tor-krci-1":[0,0,101,345,-51,-344],"tor-krci-2":[103,0,101,344,-51,-343],"tor-krci-3":[206,0,129,303,-65,-302],"tor-krci-4":[337,0,153,248,-77,-247],"tor-krci-5":[492,0,159,216,-80,-215],"tor-krci-6":[653,0,162,195,-82,-194],"tor-krci-7":[817,0,157,185,-79,-184],"tor-krci-8":[976,0,155,180,-78,-179],"tor-skryty-1":[1133,0,154,179,-78,-178],"tor-skryty-2":[1289,0,156,177,-79,-176],"tor-skryty-3":[1447,0,154,178,-78,-177],"tor-skryty-4":[1603,0,158,195,-80,-194],"tor-skryty-5":[1763,0,150,200,-76,-199],"tor-skryty-6":[1915,0,145,204,-73,-203],"tor-skryty-7":[2062,0,144,204,-73,-203],"tor-skryty-8":[2208,0,156,191,-79,-190],"tor-vlieza-1":[2366,0,101,346,-51,-345],"tor-vlieza-2":[2469,0,160,302,-81,-301],"tor-vlieza-3":[2631,0,121,255,-61,-254],"tor-vlieza-4":[2754,0,119,261,-60,-260],"tor-vlieza-5":[2875,0,121,261,-61,-260],"tor-vlieza-6":[2998,0,135,262,-68,-261],"tor-vlieza-7":[3135,0,213,224,-107,-223],"tor-vlieza-8":[3350,0,291,183,-146,-182],"tor-vlieza-9":[3643,0,314,177,-158,-176],"tor-vlieza-10":[0,348,287,167,-144,-166],"tor-vlieza-11":[289,348,266,124,-134,-123],"tor-vlieza-12":[557,348,256,100,-129,-99],"tor-vylieza-1":[815,348,258,102,-130,-101],"tor-vylieza-2":[1075,348,265,124,-133,-123],"tor-vylieza-3":[1342,348,257,158,-129,-157],"tor-vylieza-4":[1601,348,270,197,-136,-196],"tor-vylieza-5":[1873,348,303,202,-152,-201],"tor-vylieza-6":[2178,348,272,198,-137,-197],"tor-vylieza-7":[2452,348,224,265,-113,-264],"tor-vylieza-8":[2678,348,176,299,-89,-298],"tor-vylieza-9":[2856,348,120,342,-61,-341],"tor-vylieza-10":[2978,348,100,346,-51,-345]}};}
if(typeof SPR!=='undefined'){SPR.tor22={img:'img/dom2l/tor22.webp?v=2613h',s:.5,fr:{"tor-paka-1":[0,0,100,346,-51,-345],"tor-paka-2":[102,0,119,344,-60,-343],"tor-paka-3":[223,0,154,340,-78,-339],"tor-paka-4":[379,0,234,333,-118,-332],"tor-paka-5":[615,0,232,333,-117,-332],"tor-paka-6":[849,0,192,339,-97,-338],"tor-paka-7":[1043,0,187,320,-94,-319],"tor-paka-8":[1232,0,189,316,-95,-315],"tor-paka-9":[1423,0,185,323,-93,-322],"tor-paka-10":[1610,0,190,314,-96,-313],"tor-ventil-1":[1802,0,171,345,-86,-344],"tor-ventil-2":[1975,0,169,345,-85,-344],"tor-ventil-3":[2146,0,177,346,-89,-345],"tor-ventil-4":[2325,0,155,346,-78,-345],"tor-ventil-5":[2482,0,147,346,-74,-345],"tor-ventil-6":[2631,0,144,341,-73,-340],"tor-ventil-7":[2777,0,161,336,-81,-335],"tor-ventil-8":[2940,0,153,334,-77,-333],"tor-ventil-9":[3095,0,162,335,-82,-334],"tor-ventil-10":[3259,0,140,339,-71,-338],"tor-ventil-11":[3401,0,159,341,-80,-340],"tor-ventil-12":[3562,0,174,342,-88,-341],"tor-studna-1":[3738,0,141,385,-71,-384],"tor-studna-2":[3881,0,145,385,-73,-384],"tor-studna-3":[0,387,161,385,-81,-384],"tor-studna-4":[163,387,187,385,-94,-384],"tor-studna-5":[352,387,175,385,-88,-384],"tor-studna-6":[529,387,162,385,-83,-384],"tor-studna-7":[693,387,157,385,-79,-384],"tor-studna-8":[852,387,141,385,-71,-384],"tor-studna-9":[995,387,154,385,-78,-384],"tor-studna-10":[1151,387,173,385,-87,-384],"tor-studna-11":[1326,387,175,385,-89,-384],"tor-studna-12":[1503,387,160,385,-82,-384],"tor-retiazka-1":[1665,387,100,346,-51,-345],"tor-retiazka-2":[1767,387,180,348,-91,-347],"tor-retiazka-3":[1949,387,112,385,-57,-384],"tor-retiazka-4":[2063,387,109,385,-55,-384],"tor-retiazka-5":[2174,387,111,385,-56,-384],"tor-retiazka-6":[2287,387,145,324,-73,-323],"tor-retiazka-7":[2434,387,112,254,-57,-253],"tor-retiazka-8":[2548,387,116,253,-59,-252],"tor-retiazka-9":[2666,387,107,333,-54,-332],"tor-retiazka-10":[2775,387,101,345,-51,-344],"tor-truhla-1":[2878,387,100,346,-51,-345],"tor-truhla-2":[2980,387,101,340,-51,-339],"tor-truhla-3":[3083,387,195,285,-98,-284],"tor-truhla-4":[3280,387,196,265,-99,-264],"tor-truhla-5":[3478,387,225,261,-113,-260],"tor-truhla-6":[3705,387,223,259,-112,-258],"tor-truhla-7":[0,774,228,285,-115,-284],"tor-truhla-8":[230,774,163,320,-82,-319],"tor-truhla-9":[395,774,203,317,-102,-316],"tor-truhla-10":[600,774,211,315,-106,-314],"tor-dviha-1":[813,774,100,346,-51,-345],"tor-dviha-2":[915,774,113,342,-57,-341],"tor-dviha-3":[1030,774,176,276,-89,-275],"tor-dviha-4":[1208,774,187,247,-94,-246],"tor-dviha-5":[1397,774,171,290,-86,-289],"tor-dviha-6":[1570,774,115,345,-58,-344],"tor-dviha-7":[1687,774,101,347,-51,-346],"tor-dviha-8":[1790,774,98,347,-50,-346],"tor-leze-1":[1890,774,100,346,-51,-346],"tor-leze-2":[1992,774,163,347,-82,-347],"tor-leze-3":[2157,774,192,350,-97,-350],"tor-leze-4":[2351,774,178,336,-90,-336],"tor-leze-5":[2531,774,170,332,-86,-332],"tor-leze-6":[2703,774,183,289,-92,-289],"tor-leze-7":[2888,774,209,218,-105,-218],"tor-leze-8":[3099,774,196,195,-99,-195],"tor-leze-9":[3297,774,174,204,-88,-204],"tor-leze-10":[3473,774,161,217,-81,-217],"tor-zoskok-1":[3636,774,160,218,-81,-218],"tor-zoskok-2":[3798,774,224,334,-113,-334],"tor-zoskok-3":[0,1126,247,301,-124,-301],"tor-zoskok-4":[249,1126,177,291,-89,-291],"tor-zoskok-5":[428,1126,178,213,-90,-213],"tor-zoskok-6":[608,1126,167,294,-84,-294],"tor-zoskok-7":[777,1126,102,349,-51,-349],"tor-zoskok-8":[881,1126,100,346,-51,-346],"tor-chyteny-1":[983,1126,124,311,-63,-310],"tor-chyteny-2":[1109,1126,188,343,-95,-342],"tor-chyteny-3":[1299,1126,128,358,-65,-357],"tor-chyteny-4":[1429,1126,115,373,-58,-372],"tor-chyteny-5":[1546,1126,245,317,-123,-316],"tor-chyteny-6":[1793,1126,197,348,-99,-347],"tor-chyteny-7":[1992,1126,269,363,-135,-362],"tor-chyteny-8":[2263,1126,202,367,-102,-366],"tor-zapostel-1":[2467,1126,101,343,-51,-342],"tor-zapostel-2":[2570,1126,122,316,-62,-315],"tor-zapostel-3":[2694,1126,197,261,-99,-260],"tor-zapostel-4":[2893,1126,230,228,-116,-227],"tor-zapostel-5":[3125,1126,229,218,-115,-217],"tor-zapostel-6":[3356,1126,229,218,-115,-217],"tor-zapostel-7":[3587,1126,229,210,-115,-209],"tor-zapostel-8":[3818,1126,229,200,-115,-199],"tor-zapostel-9":[0,1501,229,194,-115,-193],"tor-zapostel-10":[231,1501,229,194,-115,-193],"tor-plazi-1":[462,1501,314,177,-158,-176],"tor-plazi-2":[778,1501,279,174,-140,-173],"tor-plazi-3":[1059,1501,291,173,-146,-172],"tor-plazi-4":[1352,1501,308,180,-155,-179],"tor-plazi-5":[1662,1501,307,173,-154,-172],"tor-plazi-6":[1971,1501,291,172,-146,-171],"tor-plazi-7":[2264,1501,300,175,-151,-174],"tor-plazi-8":[2566,1501,318,177,-160,-176],"tor-plazi-9":[2886,1501,286,174,-144,-173],"tor-plazi-10":[3174,1501,291,172,-146,-171],"tor-plazi-11":[3467,1501,291,175,-146,-174],"tor-plazi-12":[3760,1501,303,180,-152,-179]}};}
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
const MUS_CALM='hudba-dom2-sneh',MUS_CHASE='hudba-dom2-pani';
function audio(){if(started)return;started=true;AU.mus=snd(MUS_CALM,true,.4*(LSET.mus??1));AU.chase=snd(MUS_CHASE,true,0);AU.fire=snd('amb-ohen',true,0);for(const k in AU)AU[k].play().catch(()=>{})}
const kd=k=>{if(!keys[k])pressed[k]=true;keys[k]=true;audio()},ku=k=>{keys[k]=false};
addEventListener('keydown',e=>{const k=MAP[e.code];if(k){if(e.code==='Space'&&!keys.U)pressed.J=true;kd(k);e.preventDefault()}});
addEventListener('keyup',e=>{const k=MAP[e.code];if(k)ku(k)});
for(const b of document.querySelectorAll('#touch button,#touch2 button')){const k=MAP[b.dataset.k];
  b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);b.classList.add('on');kd(k);if(MOB)goFull()});
  for(const ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,()=>{b.classList.remove('on');ku(k)})}
cv.addEventListener('pointerdown',()=>{audio();if(MOB)goFull()});
const SFX={};function sfxSeg(n,t0,dur,vol=.4,rate=1){if(!started||LSET.mute)return;let a=SFX[n];if(!a)a=SFX[n]=new Audio('snd/'+n+'.mp3');const c=a.cloneNode();c.volume=Math.min(1,vol*(LSET.sfx??1));c.playbackRate=rate;try{c.currentTime=t0}catch(e){}c.play().catch(()=>{});setTimeout(()=>{c.pause()},dur*1000/rate)}
function sfx(n,vol=.4,rate=1){if(!started||LSET.mute)return;let a=SFX[n];if(!a)a=SFX[n]=new Audio('snd/'+n+'.mp3');const c=a.cloneNode();c.volume=Math.min(1,vol*(LSET.sfx??1));c.playbackRate=rate;c.play().catch(()=>{})}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u,ease=u=>u*u*(3-2*u);

// telefón: kamera je bližšie a písmo väčšie, na počítači a tablete ostáva pohľad z diaľky
const TEL=MOB&&Math.min(innerWidth,innerHeight)<600,ZK=TEL?.64:.48,UI=TEL?1.3:1;
const S={t:0,p:{x:2560,y:1556,f:1,face:-1,wd:0,mv:false,mode:'walk',lk:null,lt:0},cam:900,camY:0,Z:ZK,dust:[],thaw:[],msg:null,heat:78,cold:0,fire:[0,0,0,0,0,0],melts:[],lid:0,fog:[],seen:{},lives:3,flash:0,safeT:0,cp:null,hurt:0};
function say(t,d=3.6){S.msg={t,d,a:0}}
// ===== Tieň Mesiaca (marti 30. 12.): stopa zamrznutá v ľade vedie z lekárne pod rozbité okno, odtlačok Elinej dlane, kus plášťa pri Fifovi =====
const TAT={tien1:[0,0,526,528],tien2:[530,0,521,519],stopa1:[0,530,517,119],stopa2:[521,530,303,100],gombik:[0,650,73,64],plast:[90,650,243,110],dlan:[340,650,170,190]};
im('tien','img/spolu/tien.webp?n=2615s');
const STO=[[1,2390,1553,1,-1,.8],[2,1880,1022,2,-1,1],[2,1290,1022,1,-1,.8],[3,1330,478,1,1,.7],[3,1590,478,2,1,.9]],DLX=1292,DLY=800,PLX=2626;
function drawStopa(){if(!ok(IMG.tien))return;const t=S.t,kus=(n,x,y,w,h,fl)=>{const q=TAT[n];g.save();g.translate(x,y);if(fl)g.scale(-1,1);g.drawImage(IMG.tien,q[0],q[1],q[2],q[3],-w/2,-h/2,w,h);g.restore()};
  for(const [f,x,y,n,s,k] of STO){const q=TAT['stopa'+n],w=q[2]*k,h=q[3]*k*.38,u=warmAt(f,x);g.save();g.globalCompositeOperation='lighter';g.translate(x,y);g.scale(1,.16);svetlo(0,0,w*.58,'80,110,255',.3+.06*Math.sin(t*1.7+x));g.restore();g.save();g.globalAlpha=.72+.24*u;kus('stopa'+n,x,y,w,h,s<0);g.restore()}
  {const u=1-warmAt(2,DLX);if(u>.03){g.save();g.globalAlpha=.9*u;kus('dlan',DLX,DLY,68,76);g.restore()}}
  g.save();shadow(PLX,480,62,.6);g.globalCompositeOperation='lighter';svetlo(PLX,462,44,'110,140,255',.4+.08*Math.sin(t*1.9));g.globalCompositeOperation='source-over';for(let i=0;i<3;i++){g.globalAlpha=.8-.2*i;kus('plast',PLX+(i-1)*13+Math.sin(t*1.3+i*2)*3,462-i%2*9-Math.sin(t*1.7+i)*2,104-i*16,50-i*8)};g.restore()}
function updStopa(){const p=S.p;if(ROOM()||p.mode!=='walk'||S.act||S.msg||p.hide||P.st==='chase'||P.st==='hunt'||S.death||S.flash>0)return;const pri=(k,f,x,r,t,d)=>{if(!S.seen[k]&&p.f===f&&Math.abs(p.x-x)<r){S.seen[k]=1;say(t,d);return 1}};
  pri('tst',1,2390,260,'Tá istá čierna stopa. Tieň tu bol.',3.6)||warmAt(2,DLX)<.5&&pri('tdl',2,DLX,90,'Elina dlaň. Je blízko.',3.6)||pri('tok',3,1590,100,'Tadiaľto s ňou preletel. Preto je okno rozbité.',4)||B.st!=='lad'&&pri('tpl',3,PLX,160,'Fifo z neho vyhryzol kus dymu! Bránil Elu.',4)}
const lit=i=>S.fire[i]>0,litN=()=>S.fire.filter(q=>q>0).length;

// ===== päť lámp a veľká pec: lampa rozohreje len okolie, pec v pivnici nakoniec roztopí celý dom =====
// Tri lampy sú namaľované v dome, s:1 sú samostatné sprity; pec je posledná (PEC)
const LAMPS=[{f:2,x:1135,fy:1012,ly:832,s:1,n:'V spálni'},{f:2,x:2783,ly:830,n:'V knižnici'},{f:1,x:985,fy:1514,ly:1334,s:1,n:'Vo varni'},{f:1,x:2834,ly:1340,n:'V lekárni'},{f:3,x:2050,ly:285,n:'V skleníku'},{f:0,x:2640,fy:2050,ly:1940}],PEC=5;
// kam až siaha teplo: obdĺžniky [x0,y0,x1,y1]
const REG=[[[700,528,1622,1040]],[[2242,528,3010,1040]],[[700,1060,1622,1612]],[[2242,1060,3010,1612],[2990,1240,3180,1612]],[[700,0,3010,528]],[[0,0,W,H]]];
const MD=[9,9,9,9,10,12],FM=[.66,.74,.7,.74,.62,1.22]; // čas v sekundách a kam až ľad ustúpi (nad 1 = celé)
const MEK=95; // teplo pri stĺpoch medzi izbami slabne postupne, nie rezom
const DARO=1.3; // najprv sa rozhorí plameň, až potom sa pohne teplo
let HC=null;const hc=()=>{if(!HC&&ok(IMG.mraz)){HC=document.createElement('canvas');HC.width=W;HC.height=H;HC.getContext('2d').drawImage(IMG.mraz,0,0,W,H)}return HC};
// hranica tepla: malé pole (1 bod = 10 px) so vzdialenosťou od lampy a nerovnosťami, aby sa ľad roztápal nepravidelne
const MQ=10;const hsh=(x,y)=>{const v=Math.sin(x*127.1+y*311.7)*43758.5;return v-Math.floor(v)},vno=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=ease(x-i),v=ease(y-j);return lerp(lerp(hsh(i,j),hsh(i+1,j),u),lerp(hsh(i,j+1),hsh(i+1,j+1),u),v)};
function field(m){const R=REG[m.i],x=Math.max(0,Math.min(...R.map(q=>q[0]))-MEK-10),y=Math.max(0,Math.min(...R.map(q=>q[1]))-20),x1=Math.min(W,Math.max(...R.map(q=>q[2]))+MEK+10),y1=Math.min(H,Math.max(...R.map(q=>q[3]))+20),w=Math.ceil((x1-x)/MQ),h=Math.ceil((y1-y)/MQ);
  const D=new Float32Array(w*h),E=new Float32Array(w*h);let mx=0;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const X=x+(i+.5)*MQ,Y=y+(j+.5)*MQ,k=j*w+i;let e=0;for(const q of R){const vx=Math.min(X-q[0],q[2]-X)+MEK,vy=Math.min(Y-q[1],q[3]-Y);e=Math.max(e,ease(clamp(vx/(2*MEK),0,1))*clamp(.5+vy/(2*MQ),0,1))}E[k]=e;if(!e)continue;const d=Math.hypot(X-m.x,(Y-m.y)*1.15);D[k]=d;if(d>mx&&R.some(q=>X>q[0]&&X<q[2]))mx=d}
  for(let k=0;k<D.length;k++){const i=k%w,j=k/w|0;const z=m.i===PEC?.42:1;D[k]=D[k]/mx+((vno(i/9,j/9)-.5)*.2+(vno(i/3.2,j/3.2)-.5)*.1)*z}
  const mk=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},t=document.createElement('canvas');t.width=Math.ceil(w*MQ/2);t.height=Math.ceil(h*MQ/2);
  Object.assign(m,{bx:x,by:y,w,h,D,E,mc:mk(),gc:mk(),tc:t})}
function maskAt(m,f){const {w,h,D,E}=m,z=m.i===PEC?.42:1,ga=m.i===PEC?46:74,mk=m.i===PEC?.16:Math.min(.36,.08+Math.max(0,f)*.45), // okraj tepla je pri lampe ostrý, ďalej od nej sa rozplýva
  o=m.mc.getContext('2d'),q=m.gc.getContext('2d'),A=o.createImageData(w,h),G=q.createImageData(w,h);for(let k=0;k<D.length;k++){if(!E[k])continue;const v=f-D[k];A.data[k*4+3]=255*E[k]*ease(clamp(v/(mk*z)+.5,0,1));const b=v/(.07*z),g1=Math.exp(-b*b)*E[k];if(g1>.02){G.data[k*4]=255;G.data[k*4+1]=178;G.data[k*4+2]=88;G.data[k*4+3]=ga*g1}}o.putImageData(A,0,0);q.putImageData(G,0,0)}
function warm(m,c,s){const o=c.getContext('2d');o.globalCompositeOperation='source-over';o.clearRect(0,0,c.width,c.height);o.imageSmoothingQuality='high';o.drawImage(m.mc,0,0,m.w*MQ*s,m.h*MQ*s);o.globalCompositeOperation='source-in';const ww=Math.min(W-m.bx,m.w*MQ),hh=Math.min(H-m.by,m.h*MQ);const I=m.rev?IMG.mraz:IMG.teplo;if(s===.5){const c5=zmensene(m.rev?'mraz5':'teplo5',I,W/2,H/2);o.drawImage(c5,m.bx/2,m.by/2,ww/2,hh/2,0,0,ww/2,hh/2)}else o.drawImage(I,m.bx,m.by,ww,hh,0,0,ww*s,hh*s)}
function bake(m){const c=hc();if(!c)return;if(m.i===PEC&&!m.rev){c.getContext('2d').drawImage(IMG.teplo,0,0,W,H);zmensiDom();return}maskAt(m,m.rev||FM[m.i]>1?9:FM[m.i]);const t=document.createElement('canvas');t.width=m.w*MQ;t.height=m.h*MQ;warm(m,t,1);c.getContext('2d').drawImage(t,m.bx,m.by);t.width=t.height=1;zmensiDom(m.bx,m.by,m.w*MQ,m.h*MQ)}
function startMelt(i,x,y,rev){for(const o of S.melts)if(o.i===i){bake(o);o.done=1}S.melts=S.melts.filter(o=>!o.done);const m={i,x,y,t:0,d:rev?6:MD[i],rev};field(m);S.melts.push(m)}
// Mrazivá pani lampu zhasne a mráz sa z nej rozlezie späť po celej izbe
function zamrz(i){const q=LAMPS[i];S.fire[i]=0;startMelt(i,q.x,q.ly,1);sfx('ice',.6,.7)}
const ZON=[[250,474,528],[590,1006,1060],[1122,1500,1612],[1674,2000,2150]]; // strop, podlaha a spodok poschodia
const DROP=[]; // cencúle a kvapky, ktoré padajú, keď k nim príde teplo
function updMelt(dt){if(VIDON){// topenie v hre ide presne s videom, aj na pomalom zariadení
    const v=VIDON.v,i=VIDON.i,z=(DARO+MD[i])*v.currentTime/((v.duration||9)-1.25);for(const m of S.melts)if(m.i===i)m.t=Math.max(m.t,z);S.fire[i]=Math.max(S.fire[i],z)}
  for(const m of S.melts){m.t+=dt;const u=clamp((m.t-DARO)/m.d,0,1);m.f=lerp(-.1,m.rev?1.35:FM[m.i],1-(1-u)*(1-u*.35));m.sn=(m.sn||0)+1;if(m.i!==PEC||m.sn%2||u>=1){maskAt(m,m.f);m.zm=1}
    if(!m.rev&&u>0&&u<1&&!(VIDON&&VIDON.i===m.i))for(let n=0;n<(m.i===PEC?7:3);n++){if(Math.random()>dt*22)continue;// náhodné miesto práve na hranici tepla
      for(let a=0;a<25;a++){const k=Math.random()*m.D.length|0;if(m.E[k]<1||Math.abs(m.D[k]-m.f)>.05)continue;const X=m.bx+(k%m.w)*MQ,Y=m.by+(k/m.w|0)*MQ;const z=ZON.find(q=>Y<q[2]);if(X<780||X>2940||!z)break;if(n%3===0)S.fog.push({x:X,y:Y,vx:(Math.random()-.5)*20,vy:-34-Math.random()*26,r:26+Math.random()*44,t:0,l:2.2,c:1});else{const ice=n%3===1&&Math.random()<.3;DROP.push({x:X,y:z[0]+Math.random()*30,v:0,bot:z[1],ice,h:46+Math.random()*50,wait:ice?.5+Math.random()*.3:0})}break}}
    if(m.t-DARO>=m.d){bake(m);m.done=1}}
  S.melts=S.melts.filter(m=>!m.done);
  for(const q of DROP){if(q.wait>0){q.wait-=dt;continue}q.v+=1500*dt;q.y+=q.v*dt;if(q.y+(q.ice?q.h*.5:0)>q.bot){q.dead=1;if(q.ice){sfx('ice',.13,1.5+Math.random()*.4);for(let i=0;i<5;i++)S.fog.push({x:q.x,y:q.bot,vx:(Math.random()-.5)*170,vy:-60-Math.random()*70,r:4+Math.random()*6,t:0,l:.6})}else S.fog.push({x:q.x,y:q.bot,vx:0,vy:-14,r:6,t:0,l:.35})}}
  for(let i=DROP.length-1;i>=0;i--)if(DROP[i].dead)DROP.splice(i,1)}
function drawDrops(){for(const q of DROP){if(q.ice)vec('cencul',q.x+(q.wait>0?Math.sin(S.t*60)*1.5:0),q.y,q.h,{ay:0,a:.92});else{g.fillStyle='rgba(200,228,255,.75)';g.beginPath();g.ellipse(q.x,q.y,1.8,4+Math.min(9,q.v*.012),0,0,7);g.fill()}}}
function drawHouse(b){const c=hc();if(!c)return;const Z=S.Z,x=Math.max(0,S.cam-4),y=Math.max(0,S.camY-4),w=Math.min(W-x,VW/Z+8),h=Math.min(H-y,VH/Z+8);if(blizko()&&(HM2||zmensiDom()))vrstva(HM2,b);else if(b)g.drawImage(c,...b,...b);else g.drawImage(c,x,y,w,h,x,y,w,h);
  for(const m of S.melts){if(m.f===undefined)continue;if(m.zm){m.zm=0;warm(m,m.tc,.5)}g.drawImage(m.tc,m.bx,m.by,m.w*MQ,m.h*MQ);g.save();g.globalCompositeOperation='lighter';if(!m.rev)g.drawImage(m.gc,m.bx,m.by,m.w*MQ,m.h*MQ);g.restore()}}
// samostatné lampy: ten istý predmet, zamrznutý sa prelne do horiaceho
function drawLamps(){drawPec();const I=IMG.lampa6;if(!ok(I))return;const w=I.naturalWidth/2,h=I.naturalHeight,H1=282,W1=w/h*H1;LAMPS.forEach((q,i)=>{if(!q.s)return;const k=ease(clamp(S.fire[i]/1.4,0,1));shadow(q.x,q.fy-2,62,.5);if(k<1)g.drawImage(cold('lampa',I,1,'rgb(118,142,190)'),q.x-W1/2,q.fy-H1,W1,H1);if(k>0){g.save();g.globalAlpha=k;g.drawImage(I,0,0,w,h,q.x-W1/2,q.fy-H1,W1,H1);g.restore()}})}
function drawPec(){const I=IMG.pec;if(!ok(I))return;const q=LAMPS[PEC],w=I.naturalWidth/2,h=I.naturalHeight,H1=318,W1=w/h*H1,F=S.fire[PEC],k=ease(clamp(F/2,0,1));shadow(q.x,q.fy-4,W1*.62,.6);const sh=F>0&&F<5?Math.sin(S.t*47)*1.4*(1-F/5):0;
  if(k<1){g.save();g.translate(q.x+sh,0);g.scale(-1,1);g.drawImage(cold('pec',I,1,'rgb(140,160,205)'),-W1/2,q.fy-H1,W1,H1);g.restore()}if(k>0){g.save();g.globalAlpha=k;g.drawImage(I,0,0,w,h,q.x-W1/2+sh,q.fy-H1,W1,H1);g.restore()}
  drawDvierka(sh)}
// časti maľby, ktoré stoja PRED Torom: stĺpy v popredí a zábradlie schodov
const poly=q=>{const P=new Path2D();q.forEach((v,j)=>P[j?'lineTo':'moveTo'](v[0],v[1]));P.closePath();return P};
const PIL=[[2,1597,1645],[2,2218,2268],[1,1600,1645],[1,2219,2269]].map(([f,a,b])=>{const t=f===2?700:1230,c=f===2?1000:1540,e=f===2?1030:1580,k=f===2?4:11;return {f,x:(a+b)/2,b:[a-k-2,t-2,b-a+2*k+4,e-t+4],P:poly([[a,t],[b,t],[b,c],[b+k,c+6],[b+k,e],[a-k,e],[a-k,c+6],[a,c]])}});
const RAIL=(()=>{const P=new Path2D();P.addPath(poly([[1772,1085],[1790,1085],[1976,1288],[1976,1308],[1966,1306]]));P.addPath(poly([[1967,1262],[1986,1262],[1986,1478],[1967,1478]]));
  for(const x of [1788,1823,1858,1893,1929])P.addPath(poly([[x-5,1100+(x-1788)*1.09],[x+5,1108+(x-1788)*1.09],[x+5,1236+(x-1788)*1.09],[x-5,1226+(x-1788)*1.09]]));return P})();
function front(P,b){g.save();g.clip(P);drawHouse(b);g.restore()}
const VE={lampa:[668,962,66,112],cencul:[623,962,41,120],lad:[404,962,215,190],hv0:[1136,962,80,80],hv1:[1220,962,80,80],hv2:[1304,962,80,80],hv3:[1388,962,80,80]};
function vec(n,x,y,h,o={}){const q=VE[n],i=IMG.veci;if(!ok(i))return;const w=(o.w??q[2]/q[3]*h);g.save();g.globalAlpha*=o.a??1;g.translate(x,y);if(o.r)g.rotate(o.r);if(o.fl)g.scale(-1,1);g.drawImage(i,q[0],q[1],q[2],q[3],-w*(o.ax??.5),-h*(o.ay??1),w,h);g.restore()}
function playAct(steps,done){S.act={steps,i:0,t:0,done,cur:null};S.p.mv=false;S.p.vx=0;const s=steps[0];if(s.on)s.on();S.act.cur=s.f(0)}
function updAct(dt){const a=S.act;if(!a)return false;const s=a.steps[a.i];a.t+=a.pribeh?dt:dt*TCIN;const u=Math.min(1,a.t/s.d);a.cur=s.f(u);const p=S.p;p.x=a.cur.x;
  if(a.t>=s.d){if(s.end)s.end();a.i++;a.t=0;if(a.i>=a.steps.length){S.act=null;if(a.done)a.done();return true}const n=a.steps[a.i];if(n.on)n.on();a.cur=n.f(0)}return true}
function actAt(X,fl,parts,done){const p=S.p,x0=p.x,y=FY(p.f,X),f=p.f;const st=[];
  if(Math.abs(x0-X)>3)st.push({d:Math.abs(x0-X)/300,f:u=>({k:'tor-chodza-'+(1+Math.floor(u*Math.abs(x0-X)/22)%16),x:lerp(x0,X,u),y,sc:1,fl:X<x0})});
  for(const q of parts)st.push({d:q.d,o:q.o,on:q.on,end:q.end,f:u=>{if(q.tick)q.tick(u);const n=q.ks.length,i=q.fps?Math.floor(u*q.d*q.fps)%n:Math.min(n-1,Math.floor(u*n));return {k:q.ks[i],x:X,y,sc:1,fl:q.o?!fl:fl}}});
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
// v pivnici stojí rebrík stále (je v nehybnej vrstve), otvor s vekom sa kreslí naživo len vtedy, keď sa poklop hýbe alebo je otvorený
function rebrikP(){const w=clamp((S.fire[PEC]-3)/4,0,1),L=[TR.x-40,LADY[0]-16,80,LADY[1]-LADY[0]+16],F='brightness(.62)';if(w>0)g.drawImage(predfilter('reb',IMG.rebrik,F,L[2],L[3]),...L);if(w<1&&ladIce()){g.globalAlpha=1-w;g.drawImage(predfilter('rebl',LADC,F,L[2],L[3]),...L)}}
function drawTrap(){if(!ok(IMG.rebrik))return;g.save();shadow(TR.x,2056,70,.5);g.beginPath();g.rect(1700,1637,480,460);g.clip();rebrikP();g.restore()}
function drawVeko(){const u=S.lid;if(!(u>0))return;const q=LIDQ;
  if(ok(IMG.rebrik)){g.save();g.clip(poly([[q.b0+4,q.by+2],[q.b1-4,q.by+2],[q.f1-7,q.fy-5],[q.f0+7,q.fy-5]]));const gr=g.createLinearGradient(0,q.by,0,q.fy);gr.addColorStop(0,'#1d1410');gr.addColorStop(.35,'#0c0809');gr.addColorStop(1,'#050407');g.fillStyle=gr;g.fillRect(1780,1500,320,90);rebrikP();g.restore()}
  // veko: riadky namaľovaného veka premietnuté do pootočenej roviny (hĺbka 120, pánty vzadu)
  const c=hc();if(!c)return;const th=u*1.85,D=118,dep=Math.cos(th),up=Math.sin(th),N=32,pt=v=>{const z=v*D*dep,h=v*D*up,k=z/D,sc=1+k*.13;return {y:q.by+(q.fy-q.by)*k-h*sc*.86,a:lerp(q.b0,TR.x,0)-(TR.x-q.b0)*(sc-1)*.98,b:q.b1+(q.b1-TR.x)*(sc-1)*.98}};
  g.imageSmoothingQuality='high';for(let i=0;i<N;i++){const v0=i/N,v1=(i+1)/N,A=pt(v0),B=pt(v1),sy=q.by+(q.fy-q.by)*v0,sh=(q.fy-q.by)/N,sa=lerp(q.b0,q.f0,v0),sb=lerp(q.b1,q.f1,v0),y=Math.min(A.y,B.y),h=Math.abs(B.y-A.y);if(h<.05)continue;g.drawImage(c,sa,sy,sb-sa,Math.max(.8,sh),A.a,y-.4,A.b-A.a,h+.9)}
  // odvrátené veko je v tieni
  if(th>.9){const P=[];for(let i=0;i<=8;i++){const A=pt(i/8);P.push([A.b,A.y]);P.unshift([A.a,A.y])}g.save();g.fillStyle='rgba(0,0,0,'+(1-lerp(.8,.55,clamp((th-.9)/.6,0,1)))+')';g.fill(poly(P));g.restore()}
  const E=pt(1),t=7*Math.min(1,u*3);g.fillStyle='#17100c';g.fillRect(E.a,E.y,E.b-E.a,t*Math.abs(dep)+2)}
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
function light(i){const q=LAMPS[i],left=S.p.x<q.x,X=q.x+(left?-54:54);actAt(X,!left,[/* marti 28. 12. 00:47: jeden plynulý pohyb, priloží lampáš a lampa hneď horí */{ks:sn('zapali',...rad(14,20)),d:.62,end:()=>{sfx('pec-zapalenie',.5);S.fire[i]=.01;S.cp=i;startMelt(i,q.x,q.ly);if(i===3)hrajVid('lekaren')}},{ks:sn('zapali',20),d:.4},{ks:sn('zapali',18,17,16,15,14),d:.45}],()=>{
  const n=5-LAMPS.filter((q,j)=>j<PEC&&lit(j)).length;if(n)say(q.n+' sa oteplilo, ale zima sa drží v kútoch.',4);else say('Svietia všetky! Ale zima ťahá zdola, z pivnice…',4.5)})}
function near(p){if(p.mode!=='walk'||S.act||p.jh)return null;const skr=()=>{for(const h of HIDES)if(h.f===p.f&&Math.abs(h.x-p.x)<Math.max(58,h.w*.4))return {lab:'▼ schovať sa',D:()=>hide(h),h:1}},ul=uloha(p);if(P.st==='warn'&&P.t>1.5||P.a>.3&&(P.st==='hunt'||P.st==='chase')){const h=skr();if(h)return h}if(!S.vitr&&B.st==='lad'&&p.f===3&&Math.abs(p.x-BX)<90)return {lab:lit(PEC)?'▼ zohriať Fifa':'▼ pozrieť do ľadu',D:zohrej};if(cajOk(p))return {lab:'▼ uvariť bylinkový čaj',D:caj};if(p.f===KOM&&p.x<400)return {lab:'▼ späť do pivnice',D:zKomory};if(p.f===KOM)return uloha(p);if(p.f===0&&p.x<1040&&(!lit(PEC)||SHARDS.some(q=>q.f===KOM&&!q.got)))return {lab:'▼ vliezť do diery',D:doKomory};for(let i=0;i<PEC;i++){const q=LAMPS[i];if(!lit(i)&&q.f===p.f&&Math.abs(q.x-p.x)<95&&!(ul&&ul.x&&Math.abs(ul.x-p.x)<Math.abs(q.x-p.x)))return {lab:'▼ rozsvietiť lampu',D:()=>light(i),x:q.x}}
  const poklop=S.odom?trapDown:S.kluc?odomkni:zamknute,plab=S.odom?'▼ otvoriť poklop':S.kluc?'▼ odomknúť poklop':'▼ skúsiť poklop';if(ul)return ul;
  if(p.f===1&&p.x>1970&&p.x<2110){const d=Math.abs(p.x-TR.stoj)<100,ide=vChodzi(p);return {lab:ide?d?plab:'':d?'▲ hore schodmi · '+plab:'▲ hore schodmi',U:()=>stairs(1),D:d?poklop:null}}
  if(p.f===1&&p.x>1760&&p.x<2160)return {lab:plab,D:poklop};
  if(p.f===2&&p.x>1660&&p.x<1830)return {lab:'▼ dole schodmi',D:()=>stairs(0)};
  if(p.f===0&&Math.abs(p.x-TR.x)<60)return {lab:'▲ hore cez poklop',U:trapUp};
  if(p.f===3&&!S.vitr&&Math.abs(p.x-VIT.x)<95)return {lab:glaN()===6&&lit(PEC)?'▼ zložiť vitráž':'▼ pozrieť rám',D:kOknu};
  const h=skr();if(h)return h;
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
// Tor v Dome 2 postupne bledne na ducha (marti 30. 12. 03:59): na začiatku je farebný, s úlomkami, sklíčkami a teplom bledší
let DUCH=0;function bledost(){const c=SHARDS.filter(v=>v.got).length+GLA.filter(v=>v.got).length,k=Math.min(1,c/10+(S.fire.filter(v=>v>0).length>4?.3:0));S.bl=S.bl===undefined?k:S.bl+(k-S.bl)*.01;if(S.bl>.28&&!S.seen.bl&&!S.msg&&!S.act&&!S.death&&S.p.mode==='walk'&&P.st!=='chase'){S.seen.bl=1;say('Som čoraz bledší. Mením sa na ducha!',3.5)}return S.bl}
function duchFarba(){const k=S.bl||0;if(k<.01)return;tg.globalCompositeOperation='source-atop';tg.fillStyle='rgba(188,210,255,'+.38*k+')';tg.fillRect(0,0,600,600);tg.globalCompositeOperation='destination-out';const q=tg.createLinearGradient(0,530,0,584);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(0,0,0,'+.42*k+')');tg.fillStyle=q;tg.fillRect(0,530,600,70);tg.globalCompositeOperation='source-over'}
function duchZiara(x,y){const r=135,a=(S.bl||0)*(.2+.045*Math.sin(S.t*2.1)),q=g.createRadialGradient(x,y-98,8,x,y-98,r);q.addColorStop(0,'rgba(150,188,255,'+a+')');q.addColorStop(1,'rgba(150,188,255,0)');g.save();g.globalCompositeOperation='lighter';g.fillStyle=q;g.fillRect(x-r,y-98-r,2*r,2*r);g.restore()}
// v mesačnom svetle (nie v pivnici) Torovi čoraz častejšie preblikne kostra, premena príde až na konci vo filme
im('kost','img/spolu/kost.webp?n=2615q');const KOS=[[0,0,95,212,-46,-212],[99,0,69,214,-42,-214],[172,0,85,213,-45,-213],[261,0,92,215,-46,-215],[357,0,46,218,-25,-218],[407,0,97,211,-51,-211],[508,0,88,216,-46,-216],[600,0,55,217,-26,-217],[659,0,55,215,-31,-215]];
function kostK(){const p=S.p;if(p.f<1||p.hide||S.act||S.death||S.kon>0||ROOM())return 0;const T=S.fire.filter(v=>v>0).length>4?5:Math.max(6,15-1.5*SHARDS.filter(v=>v.got).length),u=S.t%T;if(S.t<20||u>.7)return 0;return Math.sin(u/.7*Math.PI)*(.72+.28*Math.sign(Math.sin(u*38)))}
function kostra(a,x,y,fl,k){if(!ok(IMG.kost))return;const q=KOS[a==='stoji'?8:Math.floor((((S.p.wd/360)%1+1)%1)*8)%8],m=.97;tg.setTransform(1,0,0,1,0,0);tg.globalCompositeOperation='source-over';tg.clearRect(0,0,600,600);tg.save();tg.translate(300,580);if(fl)tg.scale(-1,1);tg.drawImage(IMG.kost,q[0],q[1],q[2],q[3],q[4]*m,q[5]*m,q[2]*m,q[3]*m);tg.restore();duchFarba();const o=g.globalAlpha;g.globalAlpha=o*k;g.drawImage(TC,x-300,y-580);g.globalAlpha=o;if(!S.seen.kos&&k>.6&&!S.msg){S.seen.kos=1;say('Čo to bolo? Videl som svoje kosti!',3)}}
function litSprite(set,key,x,y,flip,k){DUCH=set==='boy';set=setOf(set,key);if(!sprReady(set))return;const f=SPR[set].fr[key];if(!f)return;const s=SPR[set].s*k;
  tg.setTransform(1,0,0,1,0,0);tg.globalCompositeOperation='source-over';tg.clearRect(0,0,600,600);
  const ox=300,oy=580;tg.save();tg.translate(ox,oy);if(flip)tg.scale(-1,1);tg.drawImage(SPRI[set],f[0],f[1],f[2],f[3],f[4]*s,f[5]*s,f[2]*s,f[3]*s);tg.restore();
  tonuj(x,y)}
// farba svetla v izbe, námraza a zlatenie na postave
function tonuj(x,y){const ox=300,oy=580,L=lightAt(x,y-80);tg.globalCompositeOperation='source-atop';
  tg.fillStyle='rgba(10,12,28,'+Math.max(0,0.3-0.24*L.w-0.06*L.m)+')';tg.fillRect(0,0,600,600);
  if(L.w>0.05){const gr=tg.createLinearGradient(0,0,600,0);const c='rgba('+L.c.map(Math.round).join(',')+',';gr.addColorStop(0,c+(.16*L.w)+')');gr.addColorStop(1,c+(.04*L.w)+')');tg.fillStyle=gr;tg.fillRect(0,0,600,600)}
  tg.fillStyle='rgba(120,160,255,'+(0.02+0.05*L.m)+')';tg.fillRect(0,0,600,600);
  if(FROST>0){tg.fillStyle='rgba(125,192,255,'+FROST*.75+')';tg.fillRect(0,0,600,600)}if(GOLD>0){tg.fillStyle='rgba(255,236,175,'+GOLD*.6+')';tg.fillRect(0,0,600,600)}
  if(DUCH){bledost();duchFarba();duchZiara(x,y)}g.drawImage(TC,x-ox,y-oy)}
function shadow(x,y,w,a){const gr=g.createRadialGradient(x,y,0,x,y,w);gr.addColorStop(0,'rgba(0,0,6,'+a+')');gr.addColorStop(1,'rgba(0,0,6,0)');g.save();g.translate(x,y);g.scale(1,.25);g.translate(-x,-y);g.fillStyle=gr;g.fillRect(x-w,y-w,w*2,w*2);g.restore()}
function boyKey(p){const st=S.skel?'kost-':'tor-',set=S.skel?'kost':'boy';
  if(p.jh){const n=nfr(set,st+'skok-');return st+'skok-'+(1+Math.min(n-1,Math.floor((p.jv>0?.5-p.jv/1120:.5+(-p.jv)/1120)*n)))}
  if(p.mode==='lad'){const n=nfr(set,st+'rebrik-');return st+'rebrik-'+(1+Math.floor((p.cl||0)*9)%n)}
  if(p.mv){const n=nfr(set,st+'chodza-');return st+'chodza-'+(1+Math.floor(p.wd/22*n/8)%n)}
  const n=nfr(set,st+'stoji-');return st+'stoji-'+(1+Math.floor(S.t*4*n/6)%n)}

// Tor drží lampáš v ruke, vec nesie pred sebou
function drawLamp(x,y,rot,k=1,bez=0){if(S.skel)return;const h=S.heat/100,fl=.88+.08*Math.sin(S.t*9)+.05*Math.sin(S.t*23);g.save();g.translate(x,y);g.rotate(rot);if(h<=0)g.filter='saturate(.2) brightness(.7)';if(!bez)vec('lampa',0,0,46*k,{ay:0});g.filter='none';
  if(h>0){g.globalCompositeOperation='lighter';const R=(60+190*h+60*(S.pulse||0))*fl,cy=30*k,gr=g.createRadialGradient(0,cy,0,0,cy,R);gr.addColorStop(0,'rgba(255,'+Math.round(130+60*h)+',70,'+(.3+.35*h)+')');gr.addColorStop(.25,'rgba(255,140,55,'+(.10+.14*h)+')');gr.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=gr;g.fillRect(-R,cy-R,R*2,R*2)}g.restore()}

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
// ===== tunel z pivnice do tajnej komory: diera v bočnej stene, nora v reze domu, na konci komora s páčidlom v ľade =====
// Komora je samostatná maľba s vlastnými súradnicami (poschodie 4). Mierka je zvolená tak, aby bol Tor k nábytku v správnom pomere.
const RW=1648,RH=931,KOM=4,ROOM=()=>S.p.f===KOM;FL[KOM]={n:'tajná komora',y:806,x0:300,x1:1190};
im('komora','img/dom2l/komora.webp');
// úsek plazenia z bodu do bodu, stm = stmavenie na začiatku a na konci
function plaz(a,b,sp,fl,clip,b0=0,b1=0,on,end){const D=Math.hypot(b[0]-a[0],b[1]-a[1]);let sn=0;return {d:D/sp,on,end,f:u=>{const q=u*D,n=Math.floor(q/62);if(n!==sn){sn=n;sfx('s-step',.13,.7+Math.random()*.15)}return {k:'tor-plazi-'+(1+Math.floor(q/13)%12),x:lerp(a[0],b[0],u),y:lerp(a[1],b[1],u),sc:1,fl,clip,blk:Math.max(b0*clamp(1-q/120,0,1),b1*clamp(1-(D-q)/130,0,1))}}}}
const zohni=(x,y,fl,back)=>({d:.42,f:u=>({k:'tor-krci-'+(1+Math.floor((back?1-u:u)*7.99)),x,y,sc:1,fl})});
const dojdi=(X)=>{const p=S.p,x0=p.x,y=FY(p.f),D=Math.abs(x0-X);return D>3?[{d:D/300,f:u=>({k:'tor-chodza-'+(1+Math.floor(u*D/22)%16),x:lerp(x0,X,u),y,sc:1,fl:X<x0})}]:[]};
function doKomory(){const y=FY(0);playAct([...dojdi(985),zohni(985,y,true),plaz([985,y],[880,2008],150,true,'tunel'),plaz([880,2008],[668,2014],150,true,'tunel'),plaz([668,2014],[262,2030],165,true,'tunel',0,1,0,()=>{S.p.f=KOM;S.fog=[];S.camSnap=1;if(P.st!=='away')P.st='odchod'}),
  plaz([168,722],[330,806],120,false,0,1,0),zohni(330,806,false,true)],()=>{const p=S.p;p.x=330;p.y=FY(KOM);p.face=1;if(!S.seen.kom){S.seen.kom=1;say('Tajná dielňa! O tejto v dome asi nikto nevie…',4)}})}
function zKomory(){playAct([...dojdi(330),zohni(330,806,true),plaz([330,806],[168,722],130,true,0,0,1,0,()=>{S.p.f=0;S.fog=[];S.Z=ZK;S.camSnap=1}),plaz([262,2030],[668,2014],175,false,'tunel',1,0),plaz([668,2014],[880,2008],165,false,'tunel'),plaz([880,2008],[985,FY(0)],150,false,'tunel'),zohni(985,FY(0),false,true)],()=>{const p=S.p;p.x=985;p.y=FY(0);p.face=1;if(P.st==='away')P.nv=Math.max(P.nv,9)})}
function drawKomora(){const I=IMG.komora;if(!ok(I))return;g.drawImage(I,0,0,RW,RH);const t=S.t;
  g.save();g.globalCompositeOperation='lighter';for(const [x,y,r,q] of [[364,668,100,0],[740,655,60,1.7],[1496,705,120,3.1],[976,480,46,5]]){const a=.1+.07*Math.sin(t*1.5+q),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(90,190,255,'+a+')');gr.addColorStop(1,'rgba(60,150,255,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}g.restore();
  drawStolLesk();drawPac()}
// zostavené skriptom hra/nastroje/dom2l-pohyby.py
const POH={"pani1":{"plavi":[[1362,1625,182,311,-74,-310],[1546,1625,184,311,-75,-310],[1732,1625,188,311,-79,-310],[0,1939,188,311,-80,-310],[0,1625,186,312,-77,-312],[188,1625,187,312,-79,-312],[1162,993,192,314,-83,-312],[1066,2252,189,310,-82,-310],[377,1625,188,312,-82,-312],[0,1310,189,313,-84,-312],[190,1939,190,311,-86,-310],[382,1939,198,311,-85,-310],[1257,2252,180,310,-83,-310],[567,1625,225,312,-80,-312],[582,1939,200,311,-81,-310],[794,1625,198,312,-87,-310],[191,1310,200,313,-84,-312],[784,1939,193,311,-91,-310],[979,1939,192,311,-96,-310],[994,1625,195,312,-100,-310],[393,1310,183,313,-71,-310],[578,1310,186,313,-75,-312],[766,1310,185,313,-76,-312],[953,1310,185,313,-76,-312]],"hlada":[[790,2876,200,303,-75,-302],[0,2876,210,306,-74,-304],[319,2565,210,308,-73,-306],[1439,2252,210,310,-72,-308],[1173,1939,222,311,-72,-310],[1140,1310,228,313,-73,-312],[1356,993,231,314,-73,-314],[0,993,227,315,-73,-314],[1589,993,221,314,-72,-314],[229,993,217,315,-71,-314],[1812,993,214,314,-72,-312],[1370,1310,210,313,-72,-312],[1397,1939,207,311,-72,-310],[1606,1939,209,311,-72,-310],[1817,1939,211,311,-71,-310],[0,2252,213,311,-71,-310],[1651,2252,209,309,-70,-308],[531,2565,188,308,-70,-306],[212,2876,185,306,-70,-304],[399,2876,185,306,-70,-304],[721,2565,201,308,-70,-306],[1396,2565,203,307,-71,-306],[1601,2565,205,307,-72,-306],[586,2876,202,305,-74,-304]],"otocka":[[1862,2252,164,309,-71,-308],[215,2252,169,311,-69,-310],[386,2252,171,311,-67,-310],[1191,1625,169,312,-67,-310],[448,993,136,315,-67,-314],[1883,668,132,316,-66,-314],[586,993,129,315,-64,-314],[717,993,129,315,-64,-314],[1582,1310,133,313,-66,-312],[559,2252,135,311,-67,-310],[0,2565,155,309,-84,-308],[157,2565,160,309,-88,-308],[924,2565,159,308,-89,-306],[1808,2565,159,307,-91,-306],[1085,2565,160,308,-90,-306],[1247,2565,147,308,-77,-308]],"vanica":[[696,2252,182,311,-74,-310],[880,2252,184,311,-75,-310],[1552,339,320,323,-151,-322],[0,668,310,323,-148,-322],[1585,0,323,327,-154,-326],[1241,339,309,325,-146,-324],[848,993,312,315,-149,-314],[1717,1310,314,313,-149,-312],[1262,668,307,320,-147,-322],[626,668,318,322,-152,-328],[312,668,312,323,-151,-328],[615,339,307,326,-149,-338],[1571,668,310,319,-148,-336],[1260,0,323,328,-154,-336],[632,0,317,331,-152,-340],[951,0,307,330,-141,-338],[0,339,307,327,-148,-332],[924,339,315,326,-150,-340],[309,339,304,327,-146,-348],[0,0,310,337,-151,-354],[312,0,318,332,-150,-354],[946,668,314,321,-146,-354],[992,2876,27,14,51,-282],[1021,2876,2,2,0,0]]},"pani2":{"nahana":[[1394,1829,284,263,-130,-262],[1680,1829,284,263,-130,-262],[278,2095,283,262,-130,-260],[563,2095,283,261,-130,-260],[848,2095,283,261,-130,-260],[1133,2095,283,261,-130,-260],[1027,2623,284,260,-130,-260],[1313,2623,281,260,-130,-260],[1418,2095,278,261,-130,-260],[1698,2095,276,261,-130,-260],[1393,1561,277,264,-130,-262],[280,1561,278,265,-130,-264],[1616,1256,279,267,-130,-266],[0,1561,278,266,-130,-264],[560,1561,277,265,-130,-264],[1672,1561,275,264,-129,-264],[0,1829,275,264,-129,-264],[839,1561,275,265,-130,-264],[277,1829,274,264,-130,-262],[553,1829,275,264,-130,-262],[1116,1561,275,265,-129,-264],[0,2095,276,263,-129,-262],[830,1829,278,264,-129,-262],[1110,1829,282,264,-130,-262]],"chyti":[[553,0,182,312,-84,-310],[737,0,184,312,-84,-312],[179,0,185,313,-84,-312],[366,0,185,313,-88,-312],[1013,631,186,310,-97,-310],[1748,944,205,303,-106,-302],[424,1256,219,301,-116,-300],[645,1256,219,297,-129,-296],[866,1256,230,292,-141,-290],[1098,1256,244,284,-149,-284],[1344,1256,270,273,-159,-272],[0,2360,294,261,-164,-260],[296,2360,294,261,-164,-260],[592,2360,294,261,-164,-260],[888,2360,307,261,-164,-260],[1197,2360,318,261,-164,-260],[1517,2360,328,261,-164,-260],[0,2623,336,261,-164,-260],[338,2623,341,261,-164,-260],[681,2623,344,261,-164,-260]],"ohen":[[176,317,139,311,-68,-310],[923,0,164,312,-70,-310],[317,317,164,311,-72,-310],[483,317,163,311,-72,-310],[648,317,141,311,-72,-310],[1089,0,142,312,-75,-310],[1233,0,143,312,-78,-310],[791,317,143,311,-81,-310],[1201,631,142,310,-84,-310],[936,317,142,311,-87,-310],[1255,944,142,306,-89,-304],[396,944,147,309,-92,-308],[1378,0,165,312,-94,-310],[545,944,168,309,-97,-308],[1098,944,155,308,-98,-306],[1399,944,141,306,-99,-304]],"koniec":[[1545,0,187,312,-79,-310],[1080,317,180,311,-75,-310],[1734,0,177,312,-76,-310],[0,0,177,315,-81,-312],[1262,317,175,311,-85,-310],[1439,317,173,311,-87,-310],[1614,317,174,311,-90,-310],[1790,317,177,311,-90,-310],[0,317,174,312,-85,-310],[1345,631,192,310,-95,-310],[0,631,200,311,-96,-310],[202,631,201,311,-97,-310],[1539,631,201,310,-97,-310],[1742,631,201,310,-97,-310],[0,944,201,310,-97,-310],[715,944,191,309,-97,-310],[908,944,188,309,-94,-310],[203,944,191,310,-96,-310],[405,631,195,311,-98,-310],[602,631,200,311,-101,-310],[804,631,207,311,-106,-310],[0,1256,212,303,-110,-304],[1542,944,204,305,-111,-306],[214,1256,208,303,-112,-306]]},"torl":{"chodza":[[1196,1380,102,218,-22,-217],[773,1380,104,220,-23,-219],[1300,1380,119,218,-36,-217],[279,1604,136,215,-55,-214],[1683,1380,132,216,-54,-215],[553,1380,109,221,-31,-220],[1578,251,104,224,-24,-223],[1139,251,112,225,-31,-224],[959,931,124,222,-43,-220],[1817,1380,140,216,-59,-214],[877,1604,135,213,-57,-212],[417,1604,112,215,-33,-214],[879,1380,103,220,-23,-219],[984,1380,114,219,-33,-218],[0,1604,136,216,-53,-215],[138,1604,139,216,-60,-215],[1421,1380,123,218,-45,-216],[664,1380,107,221,-27,-220],[509,251,106,226,-24,-224],[1253,251,111,225,-29,-223],[1546,1380,135,218,-54,-216],[736,1604,139,214,-60,-213],[1014,1604,122,212,-44,-211],[531,1604,108,215,-29,-213]],"beh":[[165,1822,184,198,-89,-200],[1494,1604,177,201,-82,-200],[351,1822,159,198,-71,-197],[1460,1822,140,194,-39,-193],[1033,1822,152,196,-53,-195],[1673,1604,174,199,-68,-198],[658,1822,187,197,-77,-196],[0,2023,192,188,-84,-187],[1849,1604,189,199,-90,-203],[1315,1604,177,202,-83,-201],[0,1822,163,199,-70,-198],[1187,1822,145,196,-56,-195],[1334,1822,124,196,-37,-195],[512,1822,144,198,-53,-197],[847,1822,184,197,-80,-201],[1704,1822,191,192,-88,-191]],"stoji":[[1159,480,96,223,-23,-222],[1257,480,96,223,-23,-222],[1684,251,95,224,-23,-223],[1781,251,95,224,-23,-223],[1878,251,95,224,-23,-223],[0,480,98,224,-23,-223],[100,480,103,224,-23,-223],[205,480,108,224,-23,-223],[315,480,100,224,-23,-223],[417,480,104,224,-23,-223],[523,480,108,224,-23,-223],[633,480,110,224,-23,-223],[745,480,95,224,-23,-223],[842,480,95,224,-23,-223],[1355,480,95,223,-23,-222],[1452,480,96,223,-23,-222]],"hreje":[[1100,1380,94,219,-37,-218],[1138,1604,89,210,-33,-209],[1602,1822,100,194,-40,-193],[312,2023,131,158,-67,-157],[611,2023,149,146,-63,-145],[762,2023,161,142,-62,-141],[160,2213,160,138,-61,-137],[1730,2023,160,139,-61,-138],[1408,2023,160,140,-61,-139],[925,2023,159,142,-61,-141],[1570,2023,158,140,-61,-139],[1086,2023,159,142,-61,-141],[1247,2023,159,141,-60,-140],[0,2213,158,139,-60,-138],[322,2213,158,138,-60,-137],[482,2213,159,138,-60,-137],[445,2023,164,152,-67,-151],[194,2023,116,178,-57,-177],[1229,1604,84,207,-28,-206],[641,1604,93,215,-37,-214]],"miesa":[[1550,480,86,223,-35,-222],[1638,480,92,223,-36,-222],[1732,480,96,223,-36,-222],[1085,931,98,222,-35,-221],[1830,480,112,223,-36,-222],[0,706,111,223,-36,-222],[113,706,91,223,-35,-222],[206,706,90,223,-34,-222],[298,706,86,223,-34,-222],[386,706,90,223,-36,-222],[478,706,91,223,-38,-222],[571,706,99,223,-37,-222],[672,706,99,223,-37,-222],[773,706,99,223,-37,-222],[1185,931,98,222,-37,-221],[874,706,95,223,-36,-222],[971,706,91,223,-35,-222],[1064,706,92,223,-35,-222],[1158,706,90,223,-35,-222],[1250,706,90,223,-34,-222]],"zapali":[[1342,706,93,223,-38,-222],[1437,706,98,223,-39,-222],[1537,706,99,223,-39,-222],[1285,931,101,222,-38,-221],[1638,706,110,223,-37,-222],[1750,706,108,223,-37,-222],[1860,706,113,223,-37,-222],[1388,931,123,222,-39,-221],[1513,931,121,222,-39,-221],[0,931,118,223,-39,-222],[120,931,117,223,-39,-222],[1636,931,84,222,-37,-221],[1722,931,82,222,-37,-221],[239,931,76,223,-39,-222],[317,931,105,223,-39,-222],[424,931,117,223,-39,-222],[543,931,110,223,-39,-222],[655,931,110,223,-39,-222],[1806,931,107,222,-39,-221],[1915,931,107,222,-39,-221]],"zamrzne":[[0,1156,96,222,-22,-221],[98,1156,111,222,-29,-221],[211,1156,117,222,-28,-221],[330,1156,119,222,-29,-221],[451,1156,120,222,-30,-221],[573,1156,122,222,-32,-221],[697,1156,121,222,-32,-221],[820,1156,122,222,-34,-221],[944,1156,123,222,-34,-221],[1069,1156,123,222,-34,-221],[1194,1156,122,222,-35,-221],[1318,1156,124,222,-35,-221],[1444,1156,125,222,-36,-221],[1571,1156,125,222,-36,-221],[1698,1156,124,222,-35,-221],[1824,1156,122,222,-35,-221],[0,1380,120,222,-33,-221],[122,1380,117,222,-32,-221],[241,1380,117,222,-31,-221],[939,480,117,224,-29,-223],[1283,0,116,233,-28,-232],[955,0,119,242,-29,-241],[517,0,118,247,-29,-246],[1909,0,105,227,-25,-226]],"premena":[[360,1380,96,222,-22,-221],[0,251,97,227,-23,-226],[1809,0,98,229,-24,-228],[1605,0,99,230,-25,-229],[1503,0,100,232,-25,-231],[1401,0,100,233,-25,-232],[617,251,100,226,-24,-225],[719,251,101,226,-24,-225],[822,251,101,226,-24,-225],[99,251,100,227,-24,-226],[201,251,100,227,-24,-226],[303,251,101,227,-24,-226],[406,251,101,227,-24,-226],[1706,0,101,230,-24,-229],[1180,0,101,235,-24,-234],[1076,0,102,242,-25,-241],[0,0,101,249,-25,-248],[103,0,101,249,-25,-248],[637,0,101,247,-25,-246],[206,0,101,249,-25,-248],[413,0,102,248,-25,-247],[309,0,102,249,-25,-248],[848,0,105,245,-26,-244],[740,0,106,246,-25,-245],[925,251,105,226,-24,-225],[1032,251,105,226,-24,-225],[1366,251,105,225,-24,-224],[1473,251,103,225,-23,-224],[1058,480,99,224,-23,-223],[767,931,95,223,-22,-222],[864,931,93,223,-21,-222],[458,1380,93,222,-21,-221]]},"burka":{"ozije":[[152,0,110,139,-52,-138],[505,0,110,129,-52,-128],[542,375,110,118,-52,-117],[654,375,110,118,-52,-117],[766,375,110,118,-52,-117],[878,375,110,118,-52,-117],[990,375,120,118,-57,-117],[1112,375,132,118,-63,-117],[1048,731,86,104,-42,-103],[1570,497,96,114,-48,-113],[493,731,107,106,-49,-105],[602,731,109,106,-50,-105],[870,615,124,110,-62,-109],[996,615,132,110,-69,-109],[1350,731,95,97,-46,-96],[1136,731,98,104,-45,-116],[830,731,98,105,-45,-128],[280,731,95,108,-43,-122],[272,615,90,112,-49,-116],[1957,375,89,116,-48,-115]],"vrci":[[0,375,101,120,-49,-119],[1688,731,113,94,-53,-93],[1447,731,117,97,-54,-96],[377,731,114,108,-53,-107],[1268,615,111,109,-53,-108],[1236,731,112,104,-53,-103],[1803,731,117,94,-54,-93],[930,731,116,105,-54,-104],[1381,615,113,109,-53,-108],[1496,615,109,109,-52,-108],[1607,615,113,109,-53,-108],[713,731,115,106,-53,-105],[1722,615,109,109,-52,-108],[1833,615,107,109,-52,-108],[619,615,107,111,-52,-110],[364,615,110,112,-53,-111]],"lezie":[[690,1024,115,74,-59,-73],[807,1024,116,74,-60,-73],[1041,1024,115,73,-60,-72],[1158,1024,115,72,-59,-71],[1275,1024,113,71,-57,-70],[925,1024,114,74,-58,-73],[1734,938,114,77,-59,-76],[1850,938,116,77,-60,-76],[1501,938,117,78,-61,-77],[0,1024,116,77,-60,-76],[118,1024,115,77,-59,-76],[235,1024,112,77,-58,-76],[462,1024,110,76,-57,-75],[349,1024,111,77,-57,-76],[1620,938,112,78,-58,-77],[574,1024,114,76,-59,-75]],"hrabe":[[361,842,117,92,-60,-91],[1922,731,117,94,-60,-93],[0,842,117,94,-60,-93],[1210,842,117,90,-60,-89],[1574,842,115,88,-59,-87],[1453,842,119,89,-61,-88],[1329,842,122,90,-62,-89],[119,842,120,94,-62,-93],[241,842,118,93,-61,-92],[480,842,118,92,-61,-91],[723,842,119,91,-61,-90],[1566,731,120,97,-61,-96],[600,842,121,92,-61,-91],[844,842,121,91,-61,-90],[967,842,121,91,-61,-90],[1090,842,118,91,-60,-90]],"nesie":[[800,938,116,81,-55,-80],[918,938,115,81,-55,-79],[1035,938,114,81,-54,-78],[111,938,114,83,-54,-79],[1691,842,114,84,-54,-79],[1807,842,111,84,-51,-80],[1920,842,107,84,-48,-82],[0,938,109,84,-49,-83],[227,938,110,83,-50,-83],[455,938,112,82,-52,-81],[569,938,112,82,-53,-79],[1151,938,114,81,-54,-77],[1267,938,115,81,-55,-76],[1384,938,115,81,-55,-78],[339,938,114,83,-54,-81],[683,938,115,82,-55,-81]],"beh":[[1130,615,136,110,-59,-107],[0,731,137,109,-61,-106],[139,731,139,109,-63,-106],[728,615,140,111,-65,-109],[476,615,141,112,-67,-110],[1668,497,142,114,-69,-113],[1812,497,144,114,-71,-113],[796,497,145,115,-73,-114],[943,497,148,115,-76,-114],[0,497,153,116,-81,-115],[155,497,160,116,-84,-115],[1093,497,165,115,-85,-115],[317,497,162,116,-84,-116],[481,497,156,116,-81,-118],[639,497,155,116,-81,-119],[103,375,158,119,-83,-118],[1246,375,157,118,-82,-117],[1260,497,155,115,-79,-114],[1417,497,151,115,-75,-112],[1674,375,146,117,-69,-114],[263,375,141,119,-64,-116],[406,375,134,119,-57,-116],[1822,375,133,117,-57,-114],[136,615,134,113,-58,-110]],"sadne":[[264,0,117,133,-50,-134],[383,0,120,130,-49,-128],[1405,375,124,118,-51,-116],[0,615,134,114,-60,-112],[1531,375,141,118,-68,-114],[1810,0,138,122,-67,-118],[1676,0,132,124,-65,-122],[866,0,112,125,-49,-122],[980,0,105,125,-46,-122]],"sedi":[[1087,0,106,125,-48,-122],[1195,0,114,125,-58,-122],[1311,0,131,125,-76,-122],[617,0,123,126,-68,-124],[1444,0,123,125,-68,-122],[742,0,122,126,-67,-124],[1569,0,105,125,-50,-122]],"koren":[[0,0,150,373,-75,-373]]},"luc":{"luc":[[0,0,214,501,-142,-496],[216,0,215,501,-142,-496],[433,0,216,501,-144,-496],[651,0,216,501,-144,-496],[869,0,216,501,-144,-496],[1087,0,216,501,-144,-496],[1305,0,216,501,-144,-496],[1523,0,216,501,-144,-496],[1741,0,214,501,-142,-496],[0,503,215,501,-142,-496],[217,503,214,501,-142,-496],[433,503,214,501,-142,-496]]}};
// zostavené skriptom hra/nastroje/dom2l-p38.py
POH.torp={"klac":[[815,0,64,222,-29,-222],[1464,278,83,217,-17,-217],[1743,278,101,210,-32,-210],[1265,502,141,192,-77,-192],[152,713,142,177,-78,-177],[881,713,142,176,-78,-176],[1025,713,142,176,-78,-176],[1169,713,142,176,-78,-176],[1313,713,142,176,-78,-176],[1601,713,142,175,-78,-175],[296,713,142,177,-78,-177],[440,713,142,177,-78,-177],[1457,713,142,176,-78,-176],[1745,713,142,175,-78,-175],[584,713,142,177,-78,-176],[1118,502,145,195,-80,-194],[1846,278,132,209,-63,-208],[881,0,64,222,-29,-222]],"tah":[[947,0,64,222,-29,-222],[894,502,100,198,-27,-197],[1428,895,119,162,-29,-161],[1309,1069,129,134,-29,-134],[786,1069,127,142,-29,-142],[392,1069,127,146,-29,-146],[1178,1069,129,136,-29,-135],[1048,1069,128,137,-29,-137],[263,1069,127,147,-29,-147],[1440,1069,130,131,-29,-131],[1652,278,89,213,-22,-213],[1013,0,64,222,-29,-222]],"paci":[[1079,0,64,222,-29,-222],[1145,0,76,222,-31,-221],[1223,0,88,222,-37,-221],[633,0,95,223,-26,-222],[844,278,101,221,-31,-221],[1025,278,96,220,-19,-220],[671,502,113,200,-18,-199],[1650,502,123,182,-19,-181],[1775,502,123,181,-22,-180],[1889,713,126,173,-26,-172],[273,895,127,170,-27,-169],[0,895,125,172,-25,-171],[1408,502,121,184,-17,-183],[996,502,120,198,-19,-197],[250,502,150,203,-45,-202],[0,502,152,209,-53,-209],[1313,0,82,222,-46,-222],[1397,0,64,222,-29,-222]],"pole":[[1463,0,64,222,-29,-222],[1549,278,101,217,-53,-217],[0,713,150,180,-82,-180],[728,713,151,177,-88,-177],[1274,895,152,165,-94,-165],[717,895,157,167,-94,-167],[402,895,158,170,-94,-170],[127,895,144,171,-94,-171],[562,895,153,170,-94,-170],[876,895,197,167,-94,-167],[1075,895,197,167,-91,-167],[505,502,164,201,-76,-201],[730,0,83,223,-29,-223],[1529,0,64,222,-29,-222]],"hlad":[[1595,0,64,222,-29,-222],[1661,0,63,222,-18,-221],[1123,278,77,219,-17,-218],[402,502,101,203,-22,-202],[1531,502,117,183,-26,-182],[1812,895,127,157,-28,-156],[521,1069,130,145,-28,-145],[0,1069,130,153,-27,-152],[1549,895,129,160,-27,-159],[915,1069,131,142,-28,-142],[1680,895,130,160,-27,-159],[653,1069,131,145,-28,-144],[132,1069,129,153,-27,-152],[786,502,106,200,-22,-199],[1202,278,76,219,-16,-218],[1726,0,64,222,-29,-222]],"spic":[[1792,0,64,222,-29,-221],[386,0,74,224,-26,-222],[462,0,82,224,-32,-222],[546,0,85,224,-22,-222],[1280,278,88,218,-19,-216],[154,502,94,209,-15,-208],[1370,278,92,218,-14,-217],[192,0,87,255,-11,-254],[101,0,89,272,-8,-271],[0,0,99,276,-3,-275],[281,0,103,242,-10,-241],[1858,0,64,222,-29,-221]],"vys":[[1924,0,64,222,-29,-222],[0,278,90,222,-29,-222],[92,278,107,222,-30,-222],[201,278,109,222,-30,-222],[312,278,96,222,-31,-222],[410,278,88,222,-29,-222],[500,278,90,222,-16,-222],[592,278,91,222,-15,-222],[685,278,91,222,-15,-222],[947,278,76,221,-24,-221],[778,278,64,222,-29,-222]]};
// ===== Grokove pohyby (PRIORITA 30, časti C–F): Mrazivá pani, Tor s lampášom, Búrka a mesačný lúč =====
for(const k of ['pani1','pani2','torl'])im('po-'+k,'img/dom2l/'+k+'.webp');im('po-burka','img/dom2l/burka2.webp');im('po-torp','img/dom2l/torp.webp?n=2614n');
const PMR={torl:.95,torp:.95,burka:.88,pani1:1.2,pani2:1.2}; // mierka: 1 bod atlasu na svet
const kolko=(s,a)=>POH[s][a].length;
function pohyb(c,s,a,i,k){const I=IMG['po-'+s];if(!ok(I))return false;const A=POH[s][a],q=A[clamp(Math.floor(i),0,A.length-1)];if(q[2]>2)c.drawImage(I,q[0],q[1],q[2],q[3],q[4]*k,q[5]*k,q[2]*k,q[3]*k);return true}
// snímka na podlahe v svetle danej izby
function pohLit(s,a,i,x,y,fl){if(!ok(IMG['po-'+s]))return false;tg.setTransform(1,0,0,1,0,0);tg.globalCompositeOperation='source-over';tg.clearRect(0,0,600,600);tg.save();tg.translate(300,580);if(fl)tg.scale(-1,1);pohyb(tg,s,a,i,PMR[s]);tg.restore();DUCH=s==='torl'||s==='torp';const kk=s==='torl'&&/^(chodza|beh|stoji)$/.test(a)?kostK():0,o=g.globalAlpha;if(kk)g.globalAlpha=o*(1-.85*kk);tonuj(x,y);g.globalAlpha=o;if(kk)kostra(a,x,y,fl,kk);return true}
// kde má Tor v ktorom pohybe plameň lampáša (body Grokovej snímky 512)
const PLAM={chodza:()=>[313,304],beh:()=>[350,352],stoji:()=>[308,302],miesa:()=>[248,366],hreje:i=>i<2||i>17?[272,308]:i<4||i>15?[281,370]:[246,398],zapali:i=>i<12?[150,340]:i===13?[290,300]:[300,i<15?233:175]};
function torL(a,i,x,y,fl){if(!pohLit('torl',a,i,x,y,fl))return false;const q=PLAM[a](Math.floor(i)),f=fl?-1:1;drawLamp(x+f*(q[0]-200)*.494,y-(481-q[1])*.494-30,0,1,1);return true}
const krokF=(x,c,n)=>{const v=x/c*n%n;return v<0?v+n:v};
// marti 28. 12. 00:34: nohy sa nesmú šmýkať. Dĺžka cyklu je zmeraná z chodidla opretého o zem: chôdza 360 px na 24 snímok, beh 320 px na 16 snímok. Pri plnej rýchlosti Tor beží, chôdza ostáva na rozbeh a krátke kroky
const krok=(d,b)=>b?['beh',krokF(d,320,16)]:['chodza',krokF(d,360,24)];
// marti 28. 12. 01:44: Tor sa v skoku nesmie zmenšiť. Skáče preto v tých istých snímkach ako beží: odraz, rozkročený let, dopad na prednú nohu. Z miesta len zdvihne koleno
const SKBEH=[[4,5,6,7,8,9,10],[12,13,14,15,0,1,2]],SKMIE=[11,12,13,13,13,12,11],skokU=p=>clamp((560-p.jv)/1120,0,.999);
function skokZac(p){const b=Math.abs(p.vx||0)>120,i=krokF(p.wd,320,16);p.sks=b?SKBEH[i>=1&&i<9?0:1]:SKMIE;p.skn=b?7:2}
function skokKon(p){if(p.sks&&p.sks!==SKMIE)p.wd=(p.sks[6]+.5)*20;p.sks=null} // beh pokračuje od nohy, na ktorú dopadol
function drawSkok(p,x,y,fl){if(!p.sks)skokZac(p);const u=skokU(p),n=p.sks.length;g.save();g.translate(x,y-100);g.rotate((fl?-1:1)*p.skn*(u*2-1)*Math.PI/180);g.translate(-x,100-y);const r=torL('beh',p.sks[Math.floor(u*n)],x,y,fl);g.restore();return r}
function drawTor(x,y,face){const p=S.p,fl=face<0;if(p.jh&&p.mode!=='lad'&&drawSkok(p,x,y,fl))return;
  if(p.mode!=='lad'&&!p.jh){if(drawKyv(x,y,fl))return;if(p.mv?torL(...krok(p.wd,Math.abs(p.vx)>200),x,y,fl):torL('stoji',S.t*8%16,x,y,fl))return}
  const key=boyKey(p),sw=p.mv?Math.sin(p.wd/88*Math.PI)*.22:Math.sin(S.t*1.6)*.05;
  if(p.mode==='lad'){litSprite('boy',key,x,y,false,TORK);drawLamp(x+30,y-92,.12,.85);return}
  litSprite('boy',key,x,y,fl,TORK);drawLamp(x+face*26,y-84,-face*sw)}
// v činnostiach: '~pohyb:snímka' je nový pohyb, chôdza a státie sa vymenia samy
// Grokove pohyby P38 sú bez lampáša: Tor sa pred prácou otočí, položí ho za seba na dlážku (o:1) a po práci ho zase zdvihne (o:2)
const RUK={1:[6,80],2:[41,55]}; // kde má v pohybe tah ruku, v ktorej lampáš visí
function torP(a,i,x,y,fl){if(!pohLit('torp',a,i,x,y,fl))return false;const A=S.act,s=A&&A.steps[A.i],o=s&&s.o,f=(fl?-1:1)*(o?1:-1),u=o?A.t/s.d:0,h=(o===1&&u<.5||o===2&&u>=.5)&&RUK[i+1];if(h)drawLamp(x+f*h[0],y-h[1],0);else{shadow(x+f*43,y,20,.4);drawLamp(x+f*43,y-46,0)}return true}
function novy(c){const m=/^~(\w+):(\d+)/.exec(c.k);if(m&&POH.torp[m[1]])return torP(m[1],+m[2]-1,c.x,c.y+4,c.fl);if(m)return torL(m[1],+m[2]-1,c.x,c.y+4,c.fl);if(/^tor-chodza/.test(c.k)){const A=S.act,s=A&&A.steps[A.i];return torL(...krok((c.fl?-1:1)*c.x,!!s&&!A.pribeh&&s.d>.5),c.x,c.y+4,c.fl)};return /^tor-stoji/.test(c.k)&&torL('stoji',S.t*8%16,c.x,c.y+4,c.fl)}
const sn=(a,...n)=>n.map(i=>'~'+a+':'+i),rad=(a,b)=>Array.from({length:Math.abs(b-a)+1},(_,i)=>a+Math.sign(b-a)*i);

// ===== Mrazivá pani =====
const PAN={plavi:['pani1','plavi',12,1],hlada:['pani1','hlada',11,1],utoci:['pani2','nahana',17,1],chyti:['pani2','chyti',16,0],ohen:['pani2','ohen',12,0]};
const PCV=document.createElement('canvas');PCV.width=640;PCV.height=460;const pg=PCV.getContext('2d');
function pani1(s,a,i,al,dir){if(al<=0||!ok(IMG['po-'+s]))return;const t=S.t,k=P.f===0?.86:1;pg.setTransform(1,0,0,1,0,0);pg.globalCompositeOperation='source-over';pg.clearRect(0,0,640,460);pg.translate(320,440);pohyb(pg,s,a,i,PMR[s]*k);pg.setTransform(1,0,0,1,0,0);
  const L=lightAt(P.x,FY(P.f)-160);pg.globalCompositeOperation='source-atop';pg.fillStyle='rgba(18,26,58,'+(.2-.06*L.w)+')';pg.fillRect(0,0,640,460);if(L.w>.05){pg.fillStyle='rgba(255,150,70,'+.05*L.w+')';pg.fillRect(0,0,640,460)}
  g.save();g.globalAlpha=al;const u=P.a<1&&(P.st==='hunt'||P.st==='chase')?1-ease(P.a):0;if(u>0&&P.typ!=='bok'){g.beginPath();g.rect(P.x-420,CEIL[P.f]-4,840,FY(P.f)+16-CEIL[P.f]);g.clip()}g.translate(P.x,FY(P.f)+6+Math.sin(t*1.3)*5+(P.typ==='strop'?-300*u:P.typ==='podlaha'?300*u:0));g.scale(dir,1);g.drawImage(PCV,-320,-440);g.restore()}
const paniF=(n,t0)=>{const [s,a,v,l]=PAN[n],N=kolko(s,a),i=(S.t-(t0||0))*v;return [s,a,l?i%N:Math.min(N-1,i)]};
function drawPani(){drawHmla(false);if(P.a<=0){drawHmla(true);return}drawViry(true);const e=ease(P.pk),z=P.a;shadow(P.x,FY(P.f)+4,110,.35*z);g.save();g.globalCompositeOperation='lighter';const cy=FY(P.f)-150,gr=g.createRadialGradient(P.x,cy,0,P.x,cy,260);gr.addColorStop(0,'rgba(90,150,255,'+.13*z+')');gr.addColorStop(1,'rgba(90,150,255,0)');g.fillStyle=gr;g.fillRect(P.x-260,cy-260,520,520);g.restore();
  if(P.dd!==P.dir){if(P.dd)P.ot=S.t;P.dd=P.dir}const o=(S.t-(P.ot??-9))/(P.st==='chase'?.32:.55);
  if(P.a<1)pani1('pani1','vanica',(1-P.a)*23.99,1,P.dir);// príde z vánice a do vánice sa aj rozplynie
  else if(o<1&&P.pose!=='chyti')pani1('pani1','otocka',o*15.99,1,-P.dir);
  else{if(e<1)pani1(...paniF(P.old,P.ot0),1-e,P.dir);pani1(...paniF(P.pose,P.t0),e<1?Math.min(1,e*1.5):1,P.dir)}
  drawViry(false);drawHmla(true)}

// ===== smrť: pani Tora chytí, od nôh ho obrastie ľad a potom sa rozplynie na hviezdičky =====
function drawDeath(){const p=S.p,d=S.death,t=d.t,x=p.x,y=p.y+4,fl=d.kind==='pani'?P.dir>0:p.face<0,zle=d.kind==='rast'||d.kind==='banka',T0=zle?1.15:1.75,fa=clamp(1-(t-T0-.15)/.5,0,1);
  if(fa>0){shadow(x,y,56,.5*fa);g.save();g.globalAlpha=fa;GOLD=clamp((t-T0+.1)/.3,0,1);if(zle)litSprite('boy','tor-chyteny-'+(1+Math.min(3,Math.floor(t/.22))),x,y,fl,TORK);else pohLit('torl','zamrzne',clamp((t-.12)/1.4,0,1)*23.99,x,y,fl);GOLD=0;g.restore()}
  if(t>T0&&!d.cr){d.cr=1;sfx('ice',.6,1.2);sfx('shard',.5,.8)}stars(x,y,t-T0)}
// ===== nečinnosť (marti 28. 12. 00:51: žiadne kývanie s veľkým úsmevom): Tor si raz posvieti lampášom na obe strany, inokedy si k nemu čupne a zohreje si ruky =====
const KYV={po:7,dalej:12,z:0,A:[[['zapali',14,20],.85,0],[['zapali',20,20],1.3,0],[['zapali',20,14],.7,0],[['stoji',1,3],.35,0],[['stoji',1,3],.4,1],[['zapali',14,20],.85,1],[['zapali',20,20],1.5,1],[['zapali',20,14],.7,1],[['stoji',1,3],.3,1]],
  B:[[['hreje',1,6],.95,0],[['hreje',7,14],1.3,0],[['hreje',14,7],1.3,0],[['hreje',7,14],1.3,0],[['hreje',15,20],.95,0]]};
const kyvD=q=>q.reduce((s,v)=>s+v[1],0);
function updKyv(dt){const p=S.p;let akt=S.act||S.death||S.show>0||S.flash>0||S.safeT>0||S.pz||S.sk||S.vitr||S.skel||p.mode!=='walk'||p.hide||p.uk>0||p.jh>0||p.mv||P.st!=='away';
  for(const k in keys)if(keys[k])akt=1;for(const k in pressed)if(pressed[k])akt=1;
  if(akt){S.necin=0;S.kyv=null;S.kyvN=0;return}
  if(S.kyv!=null){S.kyv+=dt;if(S.kyv>=kyvD(KYV[S.kyvK])){S.kyv=null;S.necin=0;S.kyvN=1}return}
  S.necin=(S.necin||0)+dt;if(S.necin>=(S.kyvN?KYV.dalej:KYV.po)){S.kyv=0;S.kyvK='AB'[KYV.z++%2]}}
function drawKyv(x,y,fl){if(S.kyv==null)return false;let t=S.kyv;for(const [[a,i,j],d,o] of KYV[S.kyvK]){if(t<d){const n=j>=i?i-1+t/d*(j-i+.99):i-.01-t/d*(i-j+.98);return torL(a,clamp(n,0,19.99),x,y,o?!fl:fl)}t-=d}return false}
// ===== nábytok a skrýše. Grokove kusy (PRIORITA 30 B) =====
// top = nad touto čiarou trčia Torovi vlasy, bot = dokiaľ je vec vpredu plná
// y = spodná hrana na podlahe: každá izba má inú hĺbku podlahy, preto je pri každom kuse zvlášť
// hx = kde za kusom je Torova hlava, cw = polovica šírky, za ktorú sa schová, aby mu netrčali ramená ani ruky
const NB=[{k:'kvetinac',f:3,x:1400,y:477,w:122,top:320,cw:40},{k:'lavica',f:3,x:2480,y:477,w:200,top:367,hx:-52,cw:44},{k:'postel',f:2,x:1420,y:1017,w:300,top:940,cw:58},{k:'kreslo',f:2,x:2470,y:1018,w:116,cw:42},{k:'kredenc',f:1,x:1525,y:1503,w:90,cw:39},{k:'pult',f:1,x:2590,y:1534,w:280,top:1430,hx:-78,cw:52},{k:'regal',f:0,x:1240,y:2034,w:152,cw:55},{k:'sudy',f:0,x:1790,y:2034,w:152,hx:-34,cw:38},{k:'papradie',f:3,x:2856,y:477,w:138,top:338,cw:46},{k:'debny',f:2,x:2138,y:1017,w:146,top:880,cw:44},{k:'paravan',f:1,x:2338,y:1532,w:186,top:1364,cw:58},{k:'kad',f:0,x:2118,y:2034,w:146,top:1893,cw:52},{k:'skrina',f:0,x:2336,y:2030,w:146,top:1810,cw:50}];
// veci, za ktoré sa schovať nedá
const DEK=[{k:'zahon',f:3,x:1195,y:477,w:165},{k:'vaza',f:2,x:1214,y:1012,w:40},{k:'kniha',f:2,x:2640,y:1014,w:74},{k:'zrkadlo',f:1,x:2086,y:1502,w:98},{k:'kufrik',f:1,x:1704,y:1512,w:74}];
// všetok nábytok je v jednom súbore (hra/nastroje/dom2l-atlas.py), po načítaní sa rozreže na samostatné kusy
const ATLN={rebrik:[0,0,120,837],zrkadlo:[124,0,240,670],kredenc:[368,0,230,590],kreslo:[602,0,300,581],regal:[906,0,380,578],kniha:[1290,0,180,439],kvetinac:[1474,0,300,426],lavica:[0,841,480,377],vaza:[484,841,100,369],sudy:[588,841,380,363],postel:[972,841,720,347],pult:[0,1222,680,329],zahon:[684,1222,400,96]};
// podstavec vázy a pult s knihou sú nižšie, aby Tor na vec naozaj dosiahol: [od riadku, koľko riadkov vypustiť]
const NIZ={vaza:[230,40],kniha:[200,104]};
im('nabytok','img/dom2l/nabytok.webp');IMG.nabytok.addEventListener('load',()=>{for(const k in ATLN){const [x,y,w,h]=ATLN[k],c=document.createElement('canvas');c.width=c.naturalWidth=w;c.height=c.naturalHeight=h;c.complete=true;{const o=c.getContext('2d'),r=NIZ[k];if(r){c.height=c.naturalHeight=h-r[1];o.drawImage(IMG.nabytok,x,y,w,r[0],0,0,w,r[0]);o.drawImage(IMG.nabytok,x,y+r[0]+r[1],w,h-r[0]-r[1],0,r[0],w,h-r[0]-r[1])}else o.drawImage(IMG.nabytok,x,y,w,h,0,0,w,h)}IMG[k==='rebrik'?k:'nb-'+k]=c}});im('kvet','img/dom2l/kvet.webp');
// mesačný kvet v záhone sa otvorí, keď sa skleník zohreje
function drawKvet(){const I=IMG.kvet,n=DEK[0];if(!ok(I))return;const k=warmAt(3,n.x),c=Math.min(15,Math.floor(k*15.99)),y=n.y-30,s=118;g.save();g.drawImage(predfilter('kvet'+c,vyrez(I,'kvet'+c,[c*256,0,256,256],''),'brightness('+(.55+.45*Math.round(k*8)/8).toFixed(2)+')',256,256),0,0,256,256,n.x-s/2,y-s*.94,s,s);g.restore();if(k>.5){const a=(k-.5)*.5*(.8+.2*Math.sin(S.t*2)),gr=g.createRadialGradient(n.x,y-s*.75,0,n.x,y-s*.75,90);gr.addColorStop(0,'rgba(110,190,255,'+a+')');gr.addColorStop(1,'rgba(80,150,255,0)');g.save();g.globalCompositeOperation='lighter';g.fillStyle=gr;g.fillRect(n.x-90,y-s*.75-90,180,180);g.restore()}}
const HIDES=NB;
// ako veľmi je dané miesto zohriate (0 mráz, 1 teplo)
function warmAt(f,x){const F=S.fire[PEC];let k=F?clamp((F-DARO-1.5-Math.abs(x-2640)/420-f*1.6)/3,0,1):0;LAMPS.forEach((q,i)=>{if(i===PEC||q.f!==f||!lit(i))return;const R=REG[i][0];if(x<R[0]||x>R[2])return;const d=Math.abs(x-q.x)/Math.max(q.x-R[0],R[2]-q.x);if(d<FM[i]-.06)k=Math.max(k,clamp((S.fire[i]-DARO-d*MD[i]*.75)/2,0,1))});return k}
// zamrznutá podoba: studené modré svetlo a námraza na vrchu, vždy z toho istého obrázka
const NBC={};function cold(k,im0=IMG['nb-'+k],half=0,m='rgb(122,138,172)'){if(!NBC[k]){const w=half?im0.naturalWidth/2:im0.naturalWidth,h=im0.naturalHeight,c=NBC[k]=document.createElement('canvas');c.width=w;c.height=h;const o=c.getContext('2d'),dr=()=>o.drawImage(im0,half?w:0,0,w,h,0,0,w,h);dr();if(!half){o.globalCompositeOperation='color';o.globalAlpha=.8;o.fillStyle='rgb(88,104,134)';o.fillRect(0,0,w,h);o.globalAlpha=1}o.globalCompositeOperation='multiply';o.fillStyle=m;o.fillRect(0,0,w,h);
  if(!half){o.globalCompositeOperation='screen';const l=o.createLinearGradient(0,0,0,h);l.addColorStop(0,'rgba(120,148,190,.42)');l.addColorStop(.14,'rgba(66,88,124,.22)');l.addColorStop(.8,'rgba(30,50,95,.12)');l.addColorStop(1,'rgba(110,150,205,.4)');o.fillStyle=l;o.fillRect(0,0,w,h)}o.globalCompositeOperation='destination-in';dr();if(!half){// sneh a námraza na všetkých vrchných hranách, aby nábytok patril do zamrznutého domu
    const e=document.createElement('canvas');e.width=w;e.height=h;const q=e.getContext('2d');let z=.5;for(let x=0;x<w;x+=2){z=clamp(z+(Math.random()-.5)*.42,.12,1);const d=Math.max(2,w*.045*z);q.globalCompositeOperation='source-over';q.drawImage(im0,x,0,2,h,x,0,2,h);q.globalCompositeOperation='destination-out';q.save();q.beginPath();q.rect(x,0,2,h);q.clip();q.drawImage(im0,x,0,2,h,x,d,2,h);q.restore()}
    q.globalCompositeOperation='source-in';q.fillStyle='rgb(158,186,232)';q.fillRect(0,0,w,h);o.globalCompositeOperation='source-over';o.globalAlpha=.72;o.drawImage(e,0,0);o.globalAlpha=1}}return NBC[k]}
function drawNab(n,over){const K=n.k+poza(n),i=IMG['nb-'+K];if(!ok(i))return;const h=n.w*i.naturalHeight/i.naturalWidth,x=n.x-n.w/2,y=n.y-h,k=warmAt(n.f,n.x)*(1-(n.mz||0));n.h=h;if(!over){shadow(n.x,n.y-4,n.w*.64,.6);shadow(n.x,n.y-1,n.w*.54,.75)}if(k<1)g.drawImage(zmensene('st-'+K,cold(K),n.w,h),x,y,n.w,h);if(k>0){g.save();g.globalAlpha=k;g.drawImage(predfilter('nb-'+K,i,'brightness(.82)',n.w,h),x,y,n.w,h);g.restore()}}
const topOf=h=>h.top||h.y-(h.h||150),botOf=h=>h.bot||h.y;
function drawHidden(){const p=S.p,inn=!!p.hide,h=p.hide||p.uh,k=clamp(inn?p.hk??1:p.uk,0,1),e=ease(k),x0=inn?p.hx0??h.x:h.x,pk=S.t%8,pu=k>=1&&inn&&pk<2.6?pk/2.6:-1;
  const key=k>=1&&inn?'tor-skryty-'+(pu>=0?1+Math.floor(pu*7.99):1):'tor-krci-'+(1+Math.floor(k*7.99)),set=setOf('boy',key),fr=SPR[set]&&SPR[set].fr[key];if(!fr||!sprReady(set))return;
  const hh=-fr[5]*SPR[set].s*TORK,y0=FY(h.f),peek=pu>=0?20*Math.sin(Math.PI*Math.min(1,pu*1.6))*(pu<.62?1:Math.max(0,1-(pu-.62)/.38)):0,hx=h.x+(h.hx||0),ex=ease(clamp(k/.5,0,1)),ey=ease(clamp((k-.5)/.5,0,1)),x=lerp(x0,hx-14,ex),y=lerp(y0,Math.min(topOf(h)-21+hh,h.y+22),ey)-peek*.5;/* najprv zájde za nábytok, až potom sa zdvihne, aby vedľa neho nestúpal vo vzduchu */
  g.save();if(k>.44){g.beginPath();const cw=lerp(130,h.cw||60,clamp((k-.44)/.08,0,1));g.rect(hx-cw,0,cw*2,botOf(h));g.clip()}g.filter='brightness('+(1-.28*e)+')';sprDraw(g,set,key,x,y,false,TORK);g.restore();if(k>.35)drawNab(h,1);
  const l=.3*e,y2=topOf(h)+20,gr=g.createRadialGradient(hx,y2,0,hx,y2,120);gr.addColorStop(0,'rgba(255,165,75,'+l+')');gr.addColorStop(1,'rgba(255,120,40,0)');g.save();g.globalCompositeOperation='lighter';g.fillStyle=gr;g.fillRect(hx-120,y2-120,240,240);g.restore()}
function hide(h){const p=S.p;p.saw=P.st==='chase'&&P.f===p.f&&Math.abs(P.x-p.x)<270&&!(P.wait>0);p.hide=h;p.hx0=p.x;p.vx=0;p.mv=false;p.hk=0;p.x=h.x;sfx('s-place',.2,1.6)}
// marti 27. 12. 22:00: pri vyliezaní zo skrýše ho nesmie nič zabiť, má 1,4 s na to, aby odišiel
function unhide(){const p=S.p;S.vyT=S.t+1.4;p.uh=p.hide;p.uk=Math.min(1,p.hk??1);p.x=p.hide.x;p.y=FY(p.f);p.hide=null;sfx('s-place',.18,1.3)}

// ===== šesť úlomkov Mesiaca: rozhádzané tak, aby Tor musel prejsť celý dom. Tri sú v ľade, kým sa pri nich neoteplí =====
// Tri sú v ľade, kým sa pri nich neoteplí, jeden je v tajnej dielni, dva (h) sú pohodené na náhodnom mieste, viď rozhod() vo vitraz.js
const SHARDS=[{f:4,x:640},{f:1,x:1190,h:1},{f:1,x:2985,ice:1},{f:2,x:1750,h:1},{f:2,x:2905,ice:1},{f:3,x:2270,ice:1}];
// nájdené úlomky sa počítajú aj na mape a v galérii
function ulozUl(i){try{const a=JSON.parse(localStorage.getItem('lumi2.shards'))||{},b=a[2]||[];if(!b.includes(i))b.push(i);a[2]=b;localStorage.setItem('lumi2.shards',JSON.stringify(a))}catch(e){}}
// náhradná sviečka položená v dome (marti 27. 12. 22:07: dva životy navyše, druhá je vo váze, v knihe alebo v taške)
const SVI={f:0,x:2490};
// veci na zemi (úlomok, sviečka, sklíčko) sa berú vždy rovnako: Tor pri nich dobehne, čupne si a zoberie ich, bez tlačidla. Pred paňou a v skoku ich schmatne v behu
function zober(q,hot){const p=S.p;if(p.jh>0||P.st==='chase'||P.st==='hunt'){q.got=1;hot();return}const l=p.x===q.x?p.face>0:p.x<q.x;actAt(q.x+(l?-46:46),!l,[{ks:['tor-dviha-2','tor-dviha-3'],d:.2,end:()=>{q.ruka=.01}},{ks:['tor-dviha-4','tor-dviha-5','tor-dviha-6'],d:.4,on:()=>sfx('s-place',.25,1.3),tick:u=>{q.ruka=Math.max(.01,u)}},{ks:['tor-dviha-7','tor-dviha-8'],d:.2,end:()=>{q.ruka=0;q.got=1;hot()}}])}
const naZemi=(q,r)=>{const p=S.p;return p.f===q.f&&p.mode==='walk'&&!S.act&&!p.hide&&!(p.uk>0)&&!S.death&&!(S.flash>0)&&!(p.jh>60)&&Math.abs(p.x-q.x)<r};
function updSvi(dt){const q=SVI;if(q.got){q.gt=(q.gt||0)+dt;return}if(naZemi(q,46))zober(q,()=>{q.gt=0;S.lives++;sfx('pick',.6);say('Náhradná sviečka! Mám o pokus viac.',3.2)})}
function drawSvi(){const q=SVI,G=q.gt||0;if(q.ruka||q.got&&G>.5||!ok(IMG.zivot))return;const y=FY(q.f),a=q.got?1-G/.5:1;g.save();g.globalAlpha=a;shadow(q.x,y,34,.55);g.globalCompositeOperation='lighter';svetlo(q.x,y-44,70,'255,180,90',a*(.34+.05*Math.sin(S.t*9)));g.globalCompositeOperation='source-over';g.drawImage(IMG.zivot,0,0,128,128,q.x-25,y-54,56,56);g.restore()}
function updShards(dt){updSvi(dt);updStopa();for(const q of SHARDS){if(q.got){q.gt=(q.gt||0)+dt;continue}q.u=q.ice?warmAt(q.f,q.x):1;if(!naZemi(q,46))continue;if(q.u>.9)zober(q,()=>{ulozUl(SHARDS.indexOf(q));sfx('shard',.6);const n=SHARDS.filter(v=>v.got).length;say(n===6?'Mám všetkých šesť! Bez nich bude Tieň slabší.':n===1?'Úlomok Mesiaca! Určite ich tu bude viac.':'Úlomok Mesiaca! ('+n+'/6)',3)});else if(!S.seen.lad){S.seen.lad=1;say('Úlomok uviazol v ľade. Chcelo by to teplo.',3.5)}}}
function updSkla(){for(const q of GLA)if(!q.got&&naZemi(q,46))return zober(q,()=>{q.gt=9;sfx('mirror',.3,1.5);sklSprava()})}
function drawShards(){if(!ROOM())drawSvi();const t=S.t;if(!ok(IMG.ulomok))return;SHARDS.forEach((q,i)=>{if((q.f===KOM)!==ROOM()||q.ruka)return;const G=q.gt||0;if(q.got&&G>.7)return;const y=FY(q.f)-(q.ice&&q.u<.9&&!q.got?40:q.got?21+G*170:21),a=q.got?1-G/.7:1;g.save();g.globalAlpha=a;g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(q.x,y,0,q.x,y,86);gr.addColorStop(0,'rgba(170,200,255,.5)');gr.addColorStop(1,'rgba(170,200,255,0)');g.fillStyle=gr;g.fillRect(q.x-86,y-86,172,172);g.restore();if(!q.got&&!(q.ice&&q.u<.9))shadow(q.x,FY(q.f)-2,46,.6);g.save();g.globalAlpha=a;g.translate(q.x,y);if(q.h&&!q.got)g.rotate(q.r||0);g.drawImage(IMG.ulomok,!q.got?0:(Math.floor(t*8+i)%8)*256,0,256,256,-34,-34,68,68);g.restore();if(q.ice&&q.u<.97)kryha(2,q.x,FY(q.f)+8,112,q.u)})}

// ===== MRAZIVÁ PANI: príde na návštevu, má rada zimu a mrazí lampy, ktoré Tor zapálil, Tora naháňa, keď ho zbadá. Zachráni ho len skrýša =====
const P={st:'away',f:1,x:2000,dir:-1,a:0,nv:26,t:0,pose:'plavi',old:'plavi',pk:1,tx:0,wait:0,hunt:0,lost:0,fol:0,v:0};
const pose=n=>{if(P.pose!==n){P.old=P.pose;P.ot0=P.t0;P.t0=S.t;P.pose=n;P.pk=0}},vol=(m=1)=>pFloor()===P.f?clamp(1-Math.abs(S.p.x-P.x)/1500,.12,1)*m:.12*m;
const pFloor=()=>{const p=S.p;return p.mode==='lad'&&p.lk?(FY(p.lk.a.f)-p.y<200?p.lk.a.f:p.lk.b.f):p.f};
// marti 28. 12. 00:46: pani bola pomalá a predvídateľná. Prichádza náhodne z boku, zo stropu alebo z podlahy, vždy aspoň 420 px od Tora; niekedy ju len počuť a potom príde odinakadiaľ
// zvuky v snd/pani-strach.mp3: tri príchody po 6 s, 18 s šepot, 22 s výpad
const strach=(i,v)=>sfxSeg('pani-strach',[0,6,12,18,22][i],[6,6,6,4,3][i]-.08,v);
// pani nesmie Torovi odrezať poslednú skrýšu: na strane, kam môže utiecť, musí nejaká byť
const volno=(f,x)=>NB.some(n=>n.f===f&&(n.x-S.p.x)*Math.sign(S.p.x-x)>-60);
function miesto(f,x0){const a=FL[f].x0+90,b=FL[f].x1-90,m=[-1,1].map(d=>x0+d*(420+Math.random()*260)).filter(x=>x>a&&x<b&&volno(f,x));return m.length?m[Math.random()*m.length|0]:x0>(a+b)/2?(volno(f,b)&&b-x0>380?b:a):volno(f,a)&&x0-a>380?a:b}
function arrive(t0=0){const p=S.p,f=pFloor(),a=FL[f].x0+90,b=FL[f].x1-90,T=['bok','strop','podlaha'].filter(q=>q!==P.typ);P.typ=S.seen.dych?T[Math.random()*T.length|0]:'bok';P.f=f;
  if(P.typ==='bok'){const o=[a,b].filter(x=>Math.abs(x-p.x)>600&&volno(f,x));P.x=o.length?o[Math.random()*o.length|0]:p.x>(a+b)/2?a:b}else P.x=miesto(f,p.x);
  P.st='warn';P.zh=null;P.t=t0;P.a=0;P.tich=0;P.vyp=0;P.dir=Math.sign(p.x-P.x)||1;pose('plavi');P.pk=1;
  if(!t0){P.wd=S.seen.dych?2.6+Math.random()*2.2:4.6;P.klam=!!S.seen.dych&&!P.bk&&Math.random()<.2;P.bk=P.klam;P.zv=((P.zv??2)+1+(Math.random()*2|0))%3;strach(P.zv,.85);say(S.seen.dych?'Zase ten chlad…':'Zrazu mi vidno dych. Niečo sem ide!',3.2);S.seen.dych=1}}
// rozplynie sa vo vánici a hneď sa zjaví inde na tom istom poschodí
const zmizni=()=>{P.st='skok';sfx('ice',.4*vol(),.7)};
const leave=()=>{P.st='odchod';P.t=0};
function sees(){const p=S.p;return P.a>.8&&!p.hide&&!(p.uk>0)&&!S.death&&!(S.safeT>0)&&pFloor()===P.f&&Math.abs(p.x-P.x)<520}
// ani pri čakaní nestojí na mieste: pomaly pláva doľava a doprava
const plavaj=(dt,a,b)=>{P.x=clamp(P.x+Math.cos(S.t*.8)*30*dt,a,b)};
const PNAH=335; // rýchlosť naháňania; Tor beží 400, náskok má ostať rovnaký ako predtým (252 : 300)
function updPani(dt){if(ROOM())return;const p=S.p,pf=pFloor();P.v=0;P.pk=Math.min(1,P.pk+dt*3.4);
  if(lit(PEC)){// nahnevaná sa vrhne na Tora, teplo z pece ju zmení na víchricu a tá vyletí von do zimy, kde je jej dobre
    if(!P.kon){P.kon=1;P.t=0;if(P.a<.5||P.f!==0||Math.abs(P.x-2000)>330){P.f=0;P.x=1960;P.a=0}P.st='koniec';P.dir=1;pose('utoci');P.pk=1;sfx('pani-krik',.6,.9)}
    if(P.st==='koniec'){P.t+=dt;if(P.t<2.1){P.a=Math.min(1,P.a+dt*1.4);if(P.a>=1&&P.x<2360){P.x+=250*dt;P.v=250}snow(P.x,FY(0),dt,20)}else if(P.t<3.5){if(P.pose!=='ohen'){pose('ohen');sfx('pani-krik',.5,1.2)}P.x-=55*dt}else{if(!P.vich){P.vich=.01;sfx('door',.5,.8);sfx('pani-dych',.7,.8)}P.a=Math.max(0,P.a-dt*1.1);if(P.a<=0)P.st='away'}}
    if(P.vich>0&&P.vich<4){P.vich+=dt;const C=[[P.x,1900],[1935,1800],[1935,1520],[2300,1420],[3100,1400],[3420,1500],[3800,1300]],u=clamp(P.vich/3,0,1)*(C.length-1),n=Math.min(C.length-2,Math.floor(u)),k=u-n;if(P.vich<3){const vx=(C[n+1][0]-C[n][0])*.55,vy=(C[n+1][1]-C[n][1])*.55,X=lerp(C[n][0],C[n+1][0],k),Y=lerp(C[n][1],C[n+1][1],k);if((P.vn=(P.vn||0)+dt)>.022){P.vn=0;VICH.push({x:X+(Math.random()-.5)*80,y:Y+(Math.random()-.5)*80,vx,vy,i:Math.random()*4|0,r:Math.random()*6,w:110+Math.random()*110,t:0})}S.fog.push({x:X+(Math.random()-.5)*150,y:Y+(Math.random()-.5)*130,vx:vx*1.3,vy:vy*1.3+30,r:2+Math.random()*4,t:0,l:1.1})}}return}
  if(P.st==='away'){P.a=0;if(!litN()&&!S.tep||S.safeT>0)return;P.nv-=dt;if(P.nv<=0&&!S.act)arrive();return}
  if(P.st==='odchod'){P.a=Math.max(0,P.a-dt*.9);snow(P.x,FY(P.f),dt,40);if(P.a<=0){P.st='away';P.nv=30+Math.random()*15}return}
  if(P.st==='presun'){P.a=Math.max(0,P.a-dt*1.4);snow(P.x,FY(P.f),dt,50);if(P.a<=0)arrive(2.2);return}
  if(P.st==='skok'){P.a=Math.max(0,P.a-dt*2.6);snow(P.x,FY(P.f),dt,60);if(P.a<=0){const h=P.hunt;arrive(1);P.hunt=h;P.wd=2;P.rych=1;P.klam=false}return}
  if(P.st==='warn'){P.t+=dt;snow(P.x,P.typ==='strop'?CEIL[P.f]+230:FY(P.f),dt,16+P.t*10);if(pf!==P.f)arrive(Math.min(P.t,P.wd-1.4));
    if(P.t>P.wd){if(P.klam){P.klam=false;P.st='away';P.nv=4+Math.random()*5;return}// len ju bolo počuť
      P.st='hunt';P.hunt=P.rych?Math.max(6,P.hunt):13+Math.random()*10;P.rych=0;P.tx=p.x;P.wait=.2+Math.random()*.6;P.fol=0;P.sn=3;sfx('ice',.45*vol(),.6)}return}
  if(P.a<1){P.a=Math.min(1,P.a+dt*1.7);snow(P.x,FY(P.f),dt,40);return}
  P.hunt-=dt*(p.hide&&!p.saw?1.4:1);P.sn=(P.sn??3)-dt;if(P.sn<0){P.sn=4.5+Math.random()*4;strach(3,.7*vol())}if(P.wait>0)P.wait-=dt;
  const a=FL[P.f].x0+70,b=FL[P.f].x1-70,go=(x,sp)=>{x=clamp(x,a,b);const d=x-P.x;if(Math.abs(d)<7)return true;P.dir=Math.sign(d);P.x+=P.dir*Math.min(Math.abs(d),sp*dt);P.v=sp;return false};
  if(sees()&&P.st!=='chase'){P.st='chase';P.wait=.7;P.tich=0;P.vyp=0;P.bt=.9+Math.random()*1.2;P.lost=0;pose('utoci');P.dir=Math.sign(p.x-P.x)||1;strach(4,.75);if(!S.seen.zb){S.seen.zb=1;say('Vidí ma! Preč, skôr než ma chytí!',3)}}
  if(P.st==='chase'){pose('utoci');if(P.wait>0)return;
    P.bt-=dt;const nah=P.bt<0?(P.bt<-1.1?(P.bt=1+Math.random()*1.6,PNAH):P.bt>-.6?480:230):PNAH;// nárazy vánice: krátky výpad, potom sa na chvíľu zadýcha
    if(p.hide){if(p.saw){if(go(p.hide.x-P.dir*70,300)||Math.abs(P.x-p.hide.x)<92){P.grab=(P.grab||0)+dt;if(P.grab>.6){P.grab=0;p.hide=null;p.uk=0;p.y=FY(p.f);die('pani')}}}else{P.st='hunt';P.tx=p.hide.x+(Math.random()<.5?-1:1)*190;P.wait=1;P.hunt=Math.min(P.hunt,10);pose('hlada')}return}
    if(pf!==P.f){P.fol+=dt;go(P.lx??P.x,nah);if(P.fol>1.6){P.fol=0;if(P.hunt>0)P.st='presun';else leave()}return}P.lx=p.x;P.fol=0;const c=S.act&&S.act.cur;
    if(Math.abs(p.x-P.x)<82&&!(p.uk>0)&&!(S.vyT>S.t)&&(p.mode==='walk'&&(p.jh||0)<80||p.mode==='lad'&&FY(P.f)-p.y<150)&&!(c&&c.clip)){die('pani');return}
    if(Math.abs(p.x-P.x)>820){P.lost+=dt;if(P.lost>.8){P.st='hunt';P.wait=.8}}else P.lost=0;go(p.x,nah);return}
  if(pf!==P.f){P.fol+=dt;if(P.fol>4){P.fol=0;if(P.hunt>7)P.st='presun';else leave();return}}else P.fol=0;
  // nechce v dome teplo: keď Tora nevidí, ide k lampe a zmrazí ju
  if(P.zh==null&&litN()>1&&pf===P.f){const c=LAMPS.map((q,i)=>i).filter(i=>i<PEC&&lit(i)&&LAMPS[i].f===P.f&&S.fire[i]>14);P.zh=c.length&&(!S.seen.zh||Math.random()<.55)?c[Math.random()*c.length|0]:-1;P.zt=0}
  if(P.zh>=0&&lit(P.zh)&&P.hunt<13){const q=LAMPS[P.zh],l=P.x<q.x;P.hunt=Math.max(P.hunt,1.5);if(!P.zt&&!go(q.x+(l?-150:150),210)){pose('plavi');return}P.dir=l?1:-1;pose('chyti');P.zt+=dt;snow(q.x,FY(P.f)-40,dt,26);if(P.zt>3.2){zamrz(P.zh);P.zh=-1;P.wait=1;say(S.seen.zh?q.n+' je zasa tma a mráz!':'Zhasla mi lampu! Nechce tu žiadne teplo.',4);S.seen.zh=1}return}
  if(P.hunt<=0){leave();return}
  if(P.tich>0){P.tich-=dt;pose('hlada');if(P.tich<=0){P.vyp=.75;strach(4,.6*vol())}return}// zmeravie, všetko stíchne…
  if(P.vyp>0){P.vyp-=dt;pose('utoci');snow(P.x,FY(P.f),dt,40);if(P.x<=a+8||P.x>=b-8)P.vyp=0;P.x=clamp(P.x+P.dir*540*dt,a,b);P.v=540;if(P.vyp<=0)P.wait=.7;return}// …a vyrazí naslepo
  if(P.wait>0){pose('hlada');plavaj(dt,a,b);return}pose('plavi');
  if(go(P.tx,p.hide&&Math.abs(P.x-p.hide.x)<260?95:P.sp||190)){P.wait=.35+Math.random()*1.5;P.sp=150+Math.random()*130;const nn=Math.random();if(nn<.2&&P.hunt>4){zmizni();return}if(nn<.42){P.tich=.9+Math.random()*.6;P.dir=Math.random()<.65?Math.sign(p.x-P.x)||1:-P.dir;return}const L=LAMPS.filter((q,i)=>lit(i)&&q.f===P.f&&Math.abs(q.x-P.x)>60);P.tx=L.length&&Math.random()<.5?L[Math.random()*L.length|0].x:Math.random()<.6&&pf===P.f?p.x+(Math.random()-.5)*800:a+Math.random()*(b-a)}}
// zostavené skriptom hra/nastroje/dom2l-veci.py
const ATL2={"skrina":[0,0,346,560],"paravan":[350,0,388,400],"debny":[742,0,350,360],"kad":[1096,0,314,320],"papradie":[0,564,282,320],"kufrik":[286,564,218,180]},VE2={"cenc":[0,0,134,380],"rast0":[138,0,259,289],"rast1":[401,0,259,289],"rast2":[664,0,259,289],"rast3":[927,0,259,289],"dvere":[0,384,243,240],"banka":[247,384,126,200],"drevo":[377,384,211,150],"kaluza":[592,384,498,130],"kluc":[1094,384,212,90],"pacidlo":[0,628,217,80],"skum":[221,628,254,50]};
// ===== úlohy domu: kľúč od poklopu, páčidlo z tajnej dielne, drevo a zaseknuté dvierka pece =====
im('nabytok2','img/dom2l/nabytok2.webp');im('veci2','img/dom2l/veci2.webp');im('kufrik','img/dom2l/kufrik.webp');
// Grokova taška (P39): podoba 0 je zavretá, 5 úplne otvorená
const kufr=i=>{const c=document.createElement('canvas'),h=i?236:180;c.width=c.naturalWidth=218;c.height=c.naturalHeight=h;c.complete=true;c.getContext('2d').drawImage(IMG.kufrik,i*218,236-h,218,h,0,0,218,h);return c};IMG.kufrik.addEventListener('load',()=>{IMG['nb-kufrik']=kufr(0)});
IMG.nabytok2.addEventListener('load',()=>{for(const k in ATL2){if(k==='kufrik')continue;const [x,y,w,h]=ATL2[k],c=document.createElement('canvas');c.width=c.naturalWidth=w;c.height=c.naturalHeight=h;c.complete=true;c.getContext('2d').drawImage(IMG.nabytok2,x,y,w,h,0,0,w,h);IMG['nb-'+k]=c}});
// výrez z atlasu v danom odtieni sa pripraví raz a potom sa len kreslí (filter v každej snímke brzdí telefón)
const VYR={};function vyrez(i,n,q,f){const k=n+'|'+f;let c=VYR[k];if(!c){c=VYR[k]=document.createElement('canvas');c.width=q[2];c.height=q[3];const o=c.getContext('2d');if(f)o.filter=f;o.drawImage(i,q[0],q[1],q[2],q[3],0,0,q[2],q[3])}return c}
function vec2(n,x,y,h,o={}){const q=VE2[n],i=IMG.veci2;if(!ok(i))return;const w=o.w??q[2]/q[3]*h;g.save();g.globalAlpha*=o.a??1;g.translate(x,y);if(o.r)g.rotate(o.r);if(o.fl)g.scale(-1,1);if(o.sx)g.scale(o.sx,o.sy||1);g.drawImage(vyrez(i,n,q,o.jas?'brightness('+Math.round(o.jas*20)/20+')'+(o.tl?' saturate(.55)':''):''),-w*(o.ax??.5),-h*(o.ay??1),w,h);g.restore()}
// veci v ľade sa dajú uvoľniť dvoma spôsobmi: lampou v izbe, alebo pomaly lampášom zblízka
const lad01=o=>Math.max(o.roz||0,o.f===KOM?0:clamp(warmAt(o.f,o.x)*1.6,0,1)),vLade=o=>o.lad&&lad01(o)<.97;
// nepravidelná kryha s tmavým priehľadným stredom (img/dom2l/lad.webp): 0 nízka, 1 vysoká, 2 stredná; ako sa topí, sadá si a kvapká
im('lad','img/dom2l/lad.webp?n=2615a');
const KRY=[[0,0,386,195],[388,0,257,314],[647,0,266,244]],FLA=[917,0,173,275];
function kryha(i,x,y,h,k){if(k>=.97||!ok(IMG.lad))return;const q=KRY[i],H=h*(1-k*.55),w=q[2]/q[3]*h*(1-k*.18);g.save();g.globalAlpha*=clamp((1-k)*2.6,0,1);g.drawImage(vyrez(IMG.lad,'kry'+i,q,'brightness(.86)'),x-w/2,y-H,w,H);
  if(k>.03){g.fillStyle='rgba(196,226,255,.85)';for(let j=0;j<5;j++){const u=(S.t*(.8+j*.13)+j*.37)%1,X=x+w*(-.36+j*.18),Y0=y-H*(.62-.1*(j%3));g.globalAlpha=(1-u)*.9;g.beginPath();g.ellipse(X,lerp(Y0,y-3,u*u),2.1,2.6+3.4*u,0,0,7);g.fill()}}g.restore()}
function drawLad(o,h,i=0){kryha(i,o.x,(o.y??FY(o.f))+8,h,o.lad?lad01(o):1)}
IMG.veci2.addEventListener('load',()=>{const [x,y,w,h]=VE2.dvere,c=document.createElement('canvas');c.width=c.naturalWidth=w;c.height=c.naturalHeight=h;c.complete=true;c.getContext('2d').drawImage(IMG.veci2,x,y,w,h,0,0,w,h);IMG.dvere2=c});
function rozmraz(o,hot){const p=S.p,l=p.x<=o.x,X=o.x+(l?-66:66),z=lad01(o);S.tep=1;actAt(clamp(X,FL[p.f].x0,FL[p.f].x1),!(clamp(X,FL[p.f].x0,FL[p.f].x1)<o.x),[{ks:sn('hreje',...rad(1,6)),d:.8},{ks:sn('hreje',...rad(7,14)),fps:7,d:2.8,on:()=>sfx('ice',.25,.8),tick:u=>{o.roz=Math.max(z,u)}},{ks:sn('hreje',...rad(15,20)),d:.7,on:()=>{o.roz=1;sfx('ice',.3,1.4)}}],()=>hot&&hot())}
// ---- kľúč: pri každej hre je na inom z troch miest ----
const HL=[{n:DEK.find(d=>d.k==='vaza')},{n:DEK.find(d=>d.k==='kniha')},{n:DEK.find(d=>d.k==='kufrik')}].map(q=>({...q,f:q.n.f,x:q.n.x,y:q.n.y,lad:1}));{const r=Math.random()*3|0;HL.forEach((q,i)=>q.co=['kluc','sviecka','nic'][(i+r)%3])}
// Grokove pohyby P38 (atlas torp); kufrík je na zemi, do vázy a knihy siaha Tor vyššie
const PP=o=>[{ks:sn('tah',1,2,3,2),d:.52,o:1,end:()=>sfx('s-place',.18,1.4)},...o,{ks:sn('tah',2,3,2,1),d:.52,o:2}];
// Podoby prehľadávaných vecí (marti 27. 12. 22:04: Tor má vec naozaj otvoriť a vybrať z nej).
// Všetky vznikajú z toho istého namaľovaného obrázka: váza sa nakloní k Torovi, v knihe sa otočí list. Tašku otvára Grokových 6 snímok.
const POZ={vaza:(o,b,i,l)=>{const a=(l?-1:1)*i*.09,px=l?35:66;o.drawImage(b,0,80,100,b.height-80,0,92,100,b.height-80);o.translate(px,92);o.rotate(a);o.drawImage(b,24,0,54,80,24-px,-81,54,80)},
  kniha:(o,b,i,l)=>{o.drawImage(b,0,12);const u=i/7,c=Math.cos(Math.PI*(l?1-u:u)),r=c>0;o.save();o.translate(90,12-Math.sin(Math.PI*u)*9);o.transform(c,-Math.sin(Math.PI*u)*.16*Math.sign(c),0,1,0,0);if(r)o.drawImage(b,91,0,70,84,0,0,70,84);else{o.scale(-1,1);o.drawImage(b,20,0,70,84,-70,0,70,84)}o.restore()},},POV={vaza:12,kniha:12};
const poza=n=>n.po||(n.k==='kufrik'&&HL[2].hl?podoba('kufrik',5,0):'');
function podoba(k,i,l){if(!i)return '';const z='+'+i+(l?'l':''),b=IMG['nb-'+k];if(!ok(b))return '';if(!IMG['nb-'+k+z]&&k==='kufrik')IMG['nb-'+k+z]=kufr(i);if(!IMG['nb-'+k+z]){const mk=q=>{const c=document.createElement('canvas');c.width=c.naturalWidth=q.width;c.height=c.naturalHeight=q.height+POV[k];c.complete=true;POZ[k](c.getContext('2d'),q,i,l);return c};IMG['nb-'+k+z]=mk(b);NBC[k+z]=mk(cold(k))}return z}
// Tor siahne dnu len raz a vec vyberie (marti 27. 12. 22:37)
function prehladaj(q){const H=sn.bind(0,'hlad'),V=sn.bind(0,'vys'),n=q.n,k=n.k,nizko=k==='kufrik',l=!nizko&&S.p.x<=q.x;/* pri kufríku stojí vľavo stĺp, preto vždy sprava */
  const po=(i,m)=>{n.po=podoba(k,Math.round(i),m)},X=q.x+(l?-1:1)*(nizko?46:k==='vaza'?56:62),ruka=()=>{if(q.co!=='nic'){q.let=S.t;q.rx=X+(l?1:-1)*(nizko?54:58);q.ry=FY(q.f)-(nizko?122:147)}};
  const kroky=k==='vaza'?[{ks:V(1,2,4),d:.45},{ks:V(3),d:.95,on:()=>sfx('s-place',.12,1.9),tick:u=>{po(4*ease(Math.min(1,u*2.2)),l);if(u>.45&&!q.hrk){q.hrk=1;sfx('s-rattleup',.2,1.1)}}},{ks:V(5,6),d:.35},{ks:V(7,8,9),d:1.1,on:ruka,tick:u=>po(4*(1-ease(Math.min(1,u*1.6))),l)}]
    :k==='kniha'?[{ks:V(1,2),d:.3},{ks:V(3),d:.95,on:()=>sfx('s-step',.2,1.9),tick:u=>po(Math.min(7,u*8),!l)},{ks:V(5,6),d:.35,on:()=>po(0)},{ks:V(7,8,9),d:1.1,on:ruka}]
    :[{ks:V(1),d:.12},{ks:V(2),d:.75,on:()=>sfx('lever',.25,1.6),tick:u=>po(5*ease(u))},{ks:H(14),d:.75,on:()=>sfx('s-rattleup',.2,1.1)},{ks:H(15),d:.95,on:ruka}];
  actAt(X,!l,PP([...kroky,{ks:nizko?H(16):V(10,11),d:.3}]),()=>{n.po='';q.hl=1;if(q.co==='kluc'){S.kluc=1;sfx('secret',.45);say('Starý kľúč! Čo asi odomyká?',3.5)}else if(q.co==='sviecka'){S.lives++;say('Náhradná sviečka! Mám o pokus viac.',3.2)}else say(['Len zvädnuté bylinky a prach.','Samé recepty na čaj. Kľúč tu nie je.','Samé fľaštičky s liekmi. Nič viac.'][HL.indexOf(q)],3);if(k==='kniha')S.zap=3.4})}
// prečo Mesiac Tora premení: zápisok lekárnika v knihe a Mesiac, ktorý sa po rozkúrení vážne otočí k domu
function updMesiac(dt){if(S.zap>0&&!S.act&&!S.death){S.zap-=dt;if(S.zap<=0)say('Lekárnikov zápisok: „Mesiac dom uspal. Kto zobudí, čo má spať, draho zaplatí.“',7)}
  if(!S.divM&&lit(PEC)&&!(S.show>0)&&S.p.f===3&&S.p.mode==='walk'&&!S.act){S.divM=1;Object.assign(FMOON,{ph:'in',t:0,len:3.2,a:180,sm:0});sfx('memory',.25)}if(S.divM&&S.divM<14){const o=S.divM;S.divM+=dt;if(o<3.6&&S.divM>=3.6)say('Prečo sa na mňa Mesiac tak díva?',4.5);if(FMOON.ph==='calm')FMOON.t=0}
  // kým dom spí, Mesiac sa často otočí a zaškerí. Keď ho Tor zobudí, už z neho tvár neodvráti
  if(S.divM>=14){if(FMOON.ph==='out'||FMOON.ph==='plain'||FMOON.ph==='in')Object.assign(FMOON,{ph:'calm',t:0,len:4+Math.random()*4,a:360,sm:0})}else if(FMOON.ph==='plain'&&FMOON.len>11)FMOON.len=S.t<9?5:7+Math.random()*4}
// ---- páčidlo v tajnej dielni ----
const PAC={f:KOM,x:1128,y:806,lad:1};
function vezmi(o,hot){const l=S.p.x<o.x;actAt(o.x+(l?-46:46),!l,[{ks:['tor-dviha-1','tor-dviha-2','tor-dviha-3'],d:.45,end:()=>{o.ruka=.01}},{ks:['tor-dviha-4','tor-dviha-5','tor-dviha-6'],d:.6,on:()=>sfx('s-place',.3,1.2),tick:u=>{o.ruka=Math.max(.01,u)}},{ks:['tor-dviha-7','tor-dviha-8'],d:.4,end:()=>{o.ruka=0;o.got=1}}],hot)}
// ---- tri zväzky dreva ----
const DRV=[{f:1,x:1424,y:1516,lad:1},{f:2,x:2345,y:1017,lad:1},{f:0,x:1540,y:2040,lad:1}],drN=()=>DRV.filter(d=>d.got).length;
// ---- dvierka pece ----
const DV={x:2672,y:1956,w:112,h:108},PX=2600;
function otvorPec(){const K=sn.bind(0,'paci');actAt(2799,true,PP([{ks:K(1,2,3,4,5,6),d:.95},{ks:K(7,8,9),d:.4,end:()=>sfx('s-place',.4,.8)},{ks:K(10,11,12,11,9,10,11,12,11,9,10,11,12),d:2.1,on:()=>sfx('rattle',.4,.7),tick:u=>{S.dt=Math.sin(u*48)*Math.abs(Math.sin(u*9.4))}},{ks:K(13,14),d:.28,on:()=>{sfx('s-crash',.35,.8);sfx('door',.5,.7)},tick:u=>{S.dt=0;S.dv=ease(u)*.7}},{ks:K(15,16),d:.5,tick:u=>{S.dv=.7+.3*ease(u)}},{ks:K(17,18),d:.55}]),()=>{S.dv=1;say(drN()<3?'Povolili! Vnútri je prázdno. Chcelo by to drevo.':'Povolili! A dreva mám dosť.',4)})}
function zakur(){const K=sn.bind(0,'pole'),pol=(n,ks,d)=>({ks,d,end:()=>{S.vlo=n;sfx('s-place',.4,.7+n*.1)}});actAt(2612,false,PP([{ks:K(1,2),d:.35},pol(1,K(3,3,4),.7),{ks:K(5),d:.22},pol(2,K(6,7,4),.65),{ks:K(5),d:.22},pol(3,K(6,7,4),.65),{ks:K(5),d:.2},{ks:K(8),d:.4},{ks:K(9),d:.35,on:()=>sfx('s-place',.25,2.2)},{ks:K(10,11),d:.7,end:()=>{sfx('pec-zapalenie',.8,.8);S.fire[PEC]=.01;startMelt(PEC,LAMPS[PEC].x,LAMPS[PEC].ly);S.show=MD[PEC]+DARO+2.5;hrajVid('dom');sfx('rattle',.4,.6)}},{ks:K(12),d:.3},{ks:K(13),d:.9},{ks:K(14),d:.4}]),()=>{})}
function pozriPec(){actAt(PX,false,PP([{ks:sn('hlad',1,3,4),d:.4},{ks:sn('hlad',14,4,14,4,14),d:.9,on:()=>sfx('rattle',.25,1.3),tick:u=>{S.dt=Math.sin(u*50)*.6}},{ks:sn('hlad',3,16),d:.4}]),()=>{S.dt=0;say(!S.dv?'Dvierka na peci sú zaseknuté. Holými rukami s nimi nepohnem.':'Pec je hladná. Zatiaľ mám dreva len '+drN()+' z 3.',4.5)})}
function drawDvierka(sh=0){const u=S.dv||0,k=clamp((S.fire[PEC]||0)/3,0,1),x0=DV.x-DV.w/2+sh;if(S.vlo&&!lit(PEC))for(let i=0;i<S.vlo;i++)vec2('drevo',DV.x+[-14,16,0][i],DV.y+[34,35,18][i],32,{jas:.55});
  if(!IMG.dvere2)return;const sx=Math.cos(u*2.05)*(1+.012*(S.dt||0));g.save();g.translate(x0,DV.y-DV.h/2);g.scale(Math.abs(sx)<.05?.05*Math.sign(sx||1):sx,1);if(k<1)g.drawImage(cold('dvere',IMG.dvere2,0,'rgb(150,170,215)'),0,0,DV.w,DV.h);if(k>0){g.globalAlpha=k;g.drawImage(IMG.dvere2,0,0,DV.w,DV.h)}g.restore()}
// ---- zamknutý poklop ----
function odomkni(){const K=sn.bind(0,'klac');actAt(2052,true,PP([{ks:K(1,2,3,4,5),d:.7},{ks:K(6,7,8,9),d:.6},{ks:K(10,11),d:.35,end:()=>sfx('s-place',.3,1.6)},{ks:K(12,13,14,13,12,13,14),d:1.3,on:()=>sfx('s-rattleup',.3,.8),end:()=>{S.odom=1;sfx('lever',.45,1.2)}},{ks:K(15,16,17,18),d:.7}]),()=>{S.kluc=0;say('Cvaklo to!',2);trapDown()})}
function zamknute(){const K=sn.bind(0,'tah');actAt(2072,true,PP([{ks:K(1,2,3,4),d:.5},{ks:K(5,6),d:.4,on:()=>sfx('rattle',.3,1.1)},{ks:K(7),d:.25},{ks:K(8,9),d:.45,on:()=>sfx('rattle',.35,1)},{ks:K(10),d:.25},{ks:K(11,12),d:.6}]),()=>say('Zamknuté. Kľúč musí byť niekde v dome.',4))}
// ---- kreslenie vecí ----
function drawUlohy(){for(const o of DRV){if(o.got||o.ruka||(o.f===KOM)!==ROOM())continue;shadow(o.x,o.y-2,50,.55);vec2('drevo',o.x,o.y,52,{jas:.62+.38*warmAt(o.f,o.x)});drawLad(o,82)}for(const q of HL)if(!q.hl)drawLad(q,q.n.k==='kufrik'?86:q.n.k==='vaza'?132:118,q.n.k==='kufrik'?0:1)}
function drawPac(){if(PAC.got||PAC.ruka)return;shadow(PAC.x,PAC.y,54,.5);vec2('pacidlo',PAC.x,PAC.y+2,26,{jas:.85});drawLad(PAC,72);const u=Math.max(0,Math.sin(S.t*1.7))**6;if(u>.02){g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(PAC.x-14,PAC.y-26,0,PAC.x-14,PAC.y-26,32);gr.addColorStop(0,'rgba(190,220,255,'+.5*u+')');gr.addColorStop(1,'rgba(150,190,255,0)');g.fillStyle=gr;g.fillRect(PAC.x-50,PAC.y-60,72,72);g.restore()}}
function drawRuka(){const c=S.act&&S.act.cur;for(const o of [PAC,...DRV,...GLA,...SHARDS,SVI])if(o.ruka&&c){const f=c.fl?-1:1,u=ease(o.ruka);if(o===SVI||SHARDS.includes(o)){const s=lerp(o===SVI?56:68,42,u),X=lerp(o.x,c.x+f*36,u),Y=lerp(FY(o.f)-24,c.y-88,u);if(o===SVI)g.drawImage(IMG.zivot,0,0,128,128,X-s/2,Y-s/2,s,s);else g.drawImage(IMG.ulomok,0,0,256,256,X-s/2,Y-s/2,s,s);continue}if(GLA.includes(o)){sklo(o.i,lerp(o.x,c.x+f*40,u),lerp(FY(o.f)-16,c.y-92,u),lerp(84,64,u),o.r*(1-u),.1);continue}vec2(o===PAC?'pacidlo':'drevo',lerp(o.x,c.x+f*40,u),lerp(o.y??FY(o.f),c.y-86,u),o===PAC?26:48,{fl:c.fl})}
  {const m=c&&/^~pole:(9|10|11)$/.exec(c.k);if(m){const f=c.fl?-1:1,o=m[1]==='9'?[24,57]:m[1]==='10'?[86,94]:[87,96];g.save();g.globalCompositeOperation='lighter';svetlo(c.x+f*o[0],c.y+4-o[1],46+6*Math.sin(S.t*21),'255,190,90',.75);g.restore()}} // zápalka
  for(const q of HL)if(q.let>0){const t=S.t-q.let;const T=1.1/TCIN;if(t>T||t<0){q.let=0;continue}g.save();g.globalAlpha=clamp(t*8,0,1)*clamp((T-t)*8,0,1);if(q.co==='kluc')vec2('kluc',q.rx,q.ry+4,23);else if(ok(IMG.zivot))g.drawImage(IMG.zivot,0,0,128,128,q.rx-22,q.ry-34,44,44);g.restore()}}
// ťuknutie na obrázok zobratej veci povie, čo to je (marti 27. 12. 15:12); stály nápis pri obrázku nie je
// olej do lampy (marti 27. 12.): kvapky za hádanky sa zbierajú cez všetky domy, minú sa až v tmavom finále
// lumi2.olej = {"dom1":n,"dom2":n}; každý dom si nechá najlepší výsledok
const olejCitaj=()=>{try{const o=JSON.parse(localStorage.getItem('lumi2.olej'));return o&&typeof o==='object'?o:{}}catch(e){return {}}},olejSpolu=o=>Object.values(o).reduce((a,n)=>a+(+n||0),0);
let OLEJ=olejSpolu(olejCitaj());
function olejDaj(n){const o=olejCitaj();o.dom2=Math.max(+o.dom2||0,n);try{localStorage.setItem('lumi2.olej',JSON.stringify(o))}catch(e){}OLEJ=olejSpolu(o)}
const olejText=n=>'+'+n+(n===1?' kvapka':n<5?' kvapky':' kvapiek')+' oleja do lampy';
const VEC={olej:()=>'Olej do lampy. Šetrím ho na tmavé miesta.',kluc:()=>'Starý kľúčik. Niečo ním odomknem.',pacidlo:()=>'Páčidlo. Otvorí aj to, čo sa nechce.',drevo:()=>drN()===3?'Suché drevo. To by na oheň mohlo stačiť.':'Suché drevo. Na poriadny oheň ho treba viac.',ulomok:()=>'Kúsky Mesiaca. Sú poschovávané po celom dome.',sklo:()=>'Farebné sklíčka. Patria do rozbitého okna.'};
let VPL=[];const TUK={k:'',t:-9};
function vecPlocha(k,x,y,w,h){const m=g.getTransform();VPL.push({k,x:m.a*x+m.e,y:m.d*y+m.f,w:w*m.a,h:h*m.d})}
function vecSkok(k,x,y,f){const u=(S.t-TUK.t)/.25,s=TUK.k===k&&u>=0&&u<1?1+.18*Math.sin(Math.PI*u):1;g.save();g.translate(x,y);g.scale(s,s);g.translate(-x,-y);f();g.restore()}
function vecPod(x,y){if(S.kon>0||S.pz||S.sk||S.death||S.show>0)return null;const o=TEL?22:6;let b=null,bd=1e9;for(const q of VPL){const dx=Math.max(q.x-x,0,x-q.x-q.w),dy=Math.max(q.y-y,0,y-q.y-q.h),d=Math.hypot(dx,dy);if(d<o&&d<bd){b=q;bd=d}}return b}
{const xy=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width*VW,(e.clientY-r.top)/r.height*VH]};
  cv.addEventListener('pointerdown',e=>{const q=vecPod(...xy(e));if(!q)return;TUK.k=q.k;TUK.t=S.t;say(VEC[q.k](),3);sfx('s-place',.2,1.5)});
  if(!MOB)cv.addEventListener('pointermove',e=>{const c=vecPod(...xy(e))?'pointer':'';if(cv.style.cursor!==c)cv.style.cursor=c})}
function drawBatoh(){let y=70;VPL=[];const box=(k,w,f)=>{const x=VW-276-w-Math.max(0,S.lives-3)*36;/* pri 4 a 5 sviečkach sa panel rozšíri doľava */vecPlocha(k,x,y,w,46);g.fillStyle='rgba(10,8,20,.62)';g.beginPath();g.roundRect(x,y,w,46,23);g.fill();vecSkok(k,x+w/2,y+23,()=>f(x));y+=52};
  if(S.kluc)box('kluc',62,x=>vec2('kluc',x+31,y+34,21));if(PAC.got&&!S.dv)box('pacidlo',62,x=>vec2('pacidlo',x+31,y+33,18));const n=drN();if(n&&!S.vlo)box('drevo',86,x=>{vec2('drevo',x+27,y+36,27);g.font='700 20px "EB Garamond",serif';g.textAlign='left';g.fillStyle='#dfe8ff';g.fillText(n+'/3',x+50,y+30)});
  if(SHARDS.some(q=>q.got))vecPlocha('ulomok',VW-128,70,116,46);if(glaN())vecPlocha('sklo',VW-140,122,128,46);
  if(OLEJ>0){const x=VW-140;vecPlocha('olej',x,174,128,46);g.fillStyle='rgba(10,8,20,.62)';g.beginPath();g.roundRect(x,174,128,46,23);g.fill();vecSkok('olej',x+36,197,()=>vec('lampa',x+36,216,39));g.font='700 22px "EB Garamond",serif';g.textAlign='left';g.fillStyle='#dfe8ff';g.fillText(OLEJ,x+64,205)}}
// čo môže Tor práve teraz použiť
function uloha(p){if(p.f===KOM)return PAC.got||Math.abs(p.x-PAC.x)>95?!S.elix&&!PAC.got&&vLade(PAC)&&Math.abs(p.x-SKB)<100?{lab:'▼ pozrieť skúmavky',D:kStolu}:null:vLade(PAC)?S.elix?{lab:'▼ poliať ľad',D:polejLad}:{lab:'▼ roztopiť ľad',D:skusLad}:{lab:'▼ zobrať páčidlo',D:()=>vezmi(PAC,()=>say('Páčidlo! Tým sa dá otvoriť aj to, čo sa nechce.',4))};
  if(p.f===0&&!lit(PEC)&&Math.abs(p.x-2680)<185)return !S.dv?PAC.got?{lab:'▼ vypáčiť dvierka',D:otvorPec}:{lab:'▼ pozrieť pec',D:pozriPec}:drN()===3?{lab:'▼ zakúriť v peci',D:zakur}:{lab:'▼ pozrieť pec',D:pozriPec};
  for(const o of DRV)if(!o.got&&o.f===p.f&&Math.abs(p.x-o.x)<84)return vLade(o)?{lab:'▼ roztopiť ľad',x:o.x,D:()=>rozmraz(o)}:{lab:'▼ zobrať drevo',x:o.x,D:()=>vezmi(o,()=>say(drN()===3?'Tri zväzky. To by na oheň mohlo stačiť.':'Suché drevo. ('+drN()+'/3)',3))};
  for(const q of HL)if(!q.hl&&q.f===p.f&&Math.abs(p.x-q.x)<84)return vLade(q)?{lab:'▼ roztopiť ľad',x:q.x,D:()=>rozmraz(q)}:{lab:'▼ prehľadať',x:q.x,D:()=>prehladaj(q)};return null}
// víchrica, na ktorú sa Mrazivá pani zmení: namaľované víry letia domom von do zimy
const VICH=[];function drawVich(){if(!ok(IMG.para)||!VICH.length)return;let l=S.t-(VICH.pt??S.t);VICH.pt=S.t;l=clamp(l,0,.05);for(const q of VICH){q.t+=l;q.x+=q.vx*l;q.y+=q.vy*l;const u=q.t/1.15;if(u<1)vir(q.i,q.x,q.y,q.w*(.7+u*.8),q.r+q.t*5,Math.sin(Math.PI*u)*.62)}while(VICH.length&&VICH[0].t>1.15)VICH.shift();if(!VICH.length)delete VICH.pt}
// ===== puzzle po dome: rozbitá vitráž zo skleníka. Šesť sklíčok je zastrčených za nábytkom, Tor ich nájde, keď tam vlezie =====
im('vitraz','img/dom2l/mozaika.webp');im('ram','img/dom2l/ram.webp?n=2615c');
const VIT={x:1585,y:388,h:346}; // okno je v kamennom múre, ktorý je zapečený v maľbách domu (nastroje/dom2l-mur.py); ram.webp je jeho kamenné ostenie
// Mozaika je tá istá ako vo filme (dom2l-mozaika.py). Súradnice: x 0–1 na šírku, y 0–AS na výšku, hore oblúk
const AS=1200/754,OBS=(800-199)/1935*AS,OBR=(800-205)/1935*AS,obl=(a,b,n)=>Array.from({length:n+1},(_,i)=>{const u=(a+(b-a)*i/n)*Math.PI;return [.5+.495*Math.cos(u),OBS-OBR*Math.sin(u)]});
const OBLUK=[...obl(1,0,28),[.995,AS*.997],[.005,AS*.997]];
// tvary sklíčok; susedné hrany sú spoločné, preto presne zapadnú
const VB=(()=>{const P=(x,y)=>[x,y*AS],b=[P(.005,.37),P(.24,.41),P(.5,.345),P(.77,.4),P(.995,.355)],c=[P(.005,.68),P(.27,.64),P(.5,.7),P(.75,.65),P(.995,.69)],d=[P(.005,.997),P(.5,.997),P(.995,.997)],v1=P(.455,.2),v2=P(.55,.53),v3=P(.45,.85);
  return [[...obl(1,.5,14),v1,b[2],b[1],b[0]],[...obl(.5,0,14),b[4],b[3],b[2],v1],[b[0],b[1],b[2],v2,c[2],c[1],c[0]],[b[2],b[3],b[4],c[4],c[3],c[2],v2],[c[0],c[1],c[2],v3,d[1],d[0]],[c[2],c[3],c[4],d[2],d[1],v3]]})();
const VC=VB.map(p=>{const X=p.map(q=>q[0]),Y=p.map(q=>q[1]);return [(Math.min(...X)+Math.max(...X))/2,(Math.min(...Y)+Math.max(...Y))/2]});
const cesta=(P,x=0,y=0,m=1)=>{g.beginPath();P.forEach((q,j)=>g[j?'lineTo':'moveTo'](x+q[0]*m,y+q[1]*m));g.closePath()};
// marti 28. 12. 01:48: sklíčka ani úlomky nemajú byť schované za nábytkom, sú len tak pohodené po izbách, v každej hre inde. MIESTA = voľné miesta na dlážke podľa poschodí, na každom ležia dve veci
const GLA=[0,1,2,3,4,5].map(i=>({i,f:0,x:0})),glaN=()=>GLA.filter(q=>q.got).length;
const MIESTA=[[1360,1665,2870,2965],[1075,1185,1310,2780],[1062,1760,1850,2010],[1560,1660,1740,2120]],HOD=[...GLA,...SHARDS.filter(q=>q.h)];
(function rozhod(){const zam=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},v=zam([...HOD]);MIESTA.forEach((m,f)=>{const a=zam([...m]),x=a.find(b=>Math.abs(b-a[0])>140);for(const X of [a[0],x]){const q=v.pop();q.f=f;q.x=X}});HOD.forEach(q=>{q.r=(Math.random()-.5)*(q.h?1.2:5)})})();
function sklo(i,x,y,m,r=0,tma=0){const I=IMG.vitraz;if(!ok(I))return;const c=VC[i];g.save();g.translate(x,y);g.rotate(r);g.scale(m,m);g.translate(-c[0],-c[1]);g.beginPath();VB[i].forEach((q,j)=>j?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.save();g.clip();g.drawImage(I,0,0,1,AS);if(tma){g.fillStyle='rgba(8,12,34,'+tma+')';g.fillRect(0,0,1,AS)}g.restore();g.lineJoin='round';g.strokeStyle='#17131c';g.lineWidth=.016;g.stroke();g.strokeStyle='rgba(205,220,255,.28)';g.lineWidth=.004;g.stroke();g.restore()}
// sklíčko leží na dlážke, preto je v šikmom pohľade sploštené; nakreslí sa raz a jemne žiari, aby ho bolo hneď vidieť
const SKC2=[];function drawSkla(){if(!ok(IMG.vitraz))return;for(const q of GLA)if(!q.got&&!q.ruka){let c=SKC2[q.i];if(!c){c=SKC2[q.i]=novePl(240,240);const z=g;g=c.getContext('2d');g.setTransform(1.5,0,0,1.5,80*1.5,80*1.5);g.imageSmoothingQuality='high';g.scale(1,.72);g.filter='brightness(1.25) saturate(1.2)';sklo(q.i,0,0,118,q.r);g=z}
  const y=FY(q.f)-19;shadow(q.x,y+13,58,.65);svetlo(q.x,y,74,'255,214,150',.3);g.drawImage(c,q.x-80,y-80,160,160)}}
function drawLesk(){const t=S.t;for(const q of GLA){if(q.got||q.ruka)continue;const x=q.x,y=FY(q.f)-16,u=Math.max(0,Math.sin(t*1.4+q.i*1.9))**8;if(u>.02){g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(x+6,y-4,0,x+6,y-4,36);gr.addColorStop(0,'rgba(190,215,255,'+.6*u+')');gr.addColorStop(1,'rgba(150,190,255,0)');g.fillStyle=gr;g.fillRect(x-42,y-42,90,84);g.restore()}}}
function sklSprava(){const n=glaN();say(n===1?'Farebné sklíčko! Odkiaľ sa asi vylomilo?':n===6?'Posledné sklíčko. Už viem, kam patria.':'Ďalšie sklíčko. ('+n+'/6)',3.2)}
// miesto mozaiky v obrázku ostenia (zlomky šírky a výšky), na okrajoch zachádza za kameň
const RO=[.1599,.0991,.8482,.9114];
let VTC=null,VTK='';function drawVitraz(){if(!ok(IMG.ram)||!ok(IMG.vitraz))return;const w=Math.round(warmAt(3,VIT.x)*20)/20,k=w+'|'+(S.vitr?1:0),sw=VIT.h*IMG.ram.naturalWidth/IMG.ram.naturalHeight,Q=1.5;
  if(k!==VTK){VTK=k;VTC=novePl(sw*Q,VIT.h*Q);const z=g,t=novePl(sw*Q,VIT.h*Q),o=[RO[0]*sw,RO[1]*VIT.h,(RO[2]-RO[0])*sw,(RO[3]-RO[1])*VIT.h];g=t.getContext('2d');g.scale(Q,Q);g.imageSmoothingQuality='high';
    if(S.vitr)g.drawImage(IMG.vitraz,...o);else{g.fillStyle='rgba(120,160,215,'+(.16-.08*w)+')';cesta(OBLUK,...o);g.fill();g.lineJoin='round';for(const [c,l] of [['#120f16',4.5],['rgba(150,175,215,.35)',1.2]]){g.strokeStyle=c;g.lineWidth=l;for(const P of VB){cesta(P,...o);g.stroke()}}}
    // sklo je za kamenným ostením, preto z neho ostane len to, čo vidno v otvore
    g.globalCompositeOperation='destination-out';g.drawImage(IMG.ram,0,0,sw,VIT.h);g=VTC.getContext('2d');g.filter='brightness('+(.7+.3*w)+') saturate('+(.6+.4*w)+')';g.drawImage(t,0,0);g=z}
  g.drawImage(VTC,VIT.x-sw/2,VIT.y-VIT.h,sw,VIT.h)}
function kOknu(){const n=glaN();const K=sn.bind(0,'spic'),ide=n>=6&&lit(PEC)&&B.st!=='lad';actAt(VIT.x+4,false,PP(ide?[{ks:K(1,2,3,4),d:.6},{ks:K(5,6,7),d:.35},{ks:K(8,9,10,10),d:.8,on:()=>sfx('mirror',.25,1.4)},{ks:K(11,12),d:.35}]:[{ks:K(1,11,11,11,12),d:1}]),()=>{if(n<6){say(n?'Ešte '+(n>1?'chýbajú nejaké':'jedno nestačí, chýbajú aj ďalšie')+' sklíčka. Niekde sa zakotúľali…':'Rám bez skla. Sklíčka sa museli rozkotúľať po celom dome…',4.5);return}if(lit(PEC)&&B.st==='lad'){say('Počkaj… Najprv k Fifovi, je ešte v ľade. Teraz by to už šlo.',4.5);return}if(!lit(PEC)){say('Rám je celý primrznutý. Kým bude v dome zima, nič do neho nevložím.',4.5);return}otvorPz()})}

// ===== obrazovka skladania: ťuk = otočiť, potiahnuť = vložiť; klávesy ◀ ▶ vybrať, ▲ otočiť, ▼ vložiť =====
const PQ=350,TOU=v=>{for(const i of ['touch','touch2'])document.getElementById(i).style.display=v};
function otvorPz(){pripravFilm();const r=[1,2,3,3,1,2],o=[4,0,5,2,3,1];S.pz={t:0,sel:0,done:0,zle:0,g:null,k:o.map((i,j)=>({i,r:r[i],a:r[i],home:j,in:0,w:0,s:.66}))};S.msg=null;TOU('none');for(const q of S.pz.k){[q.x,q.y]=pzHome(q)}sfx('memory',.35)}
function zavriPz(){S.pz=null;TOU('')}
const pzO=()=>{const I=IMG.ram,h=PQ*AS/(RO[3]-RO[1]),w=h*I.naturalWidth/I.naturalHeight;return {h,w,x:VW/2-PQ/2,y:12+RO[1]*h,W:(RO[2]-RO[0])*w}};
const pzHome=q=>{const j=q.home,L=j<3,d=Math.min(VW/2-120,PQ/2+215);return [VW/2+(L?-d:d),150+(j%3)*212]},pzCiel=q=>{const o=pzO();return [o.x+VC[q.i][0]*PQ,o.y+VC[q.i][1]*PQ]};
function pzOtoc(q){if(q.in)return;q.r=(q.r+1)%4;sfx('s-place',.25,1.5)}
function pzVloz(q){if(q.in)return;if(q.r!==0){q.w=.45;S.pz.zle++;sfx('s-wrong',.22);return}q.in=1;sfx('mirror',.35,1.25);const z=S.pz;if(z.k.every(v=>v.in)){z.done=.01;z.olej=3+(z.zle===0?2:z.zle<3?1:0);olejDaj(z.olej+(S.olS||0));sfx('secret',.5);hrajFilmHud()}else z.sel=z.k.findIndex(v=>!v.in)}
function updPz(dt){const z=S.pz;z.t+=dt;if(pressed.X&&!z.done){zavriPz();return}const zv=z.k.map((q,i)=>i).filter(i=>!z.k[i].in);if(zv.length&&!z.g){const n=zv.indexOf(z.sel);const q=drzSmer(z,dt);if(q)z.sel=zv[Math.abs(q)===1?(n+q+zv.length)%zv.length:clamp(n+q/2,0,zv.length-1)];if(!keys.L&&!keys.R){if(pressed.U)pzOtoc(z.k[z.sel]);if(pressed.D)pzVloz(z.k[z.sel])}}
  for(const q of z.k){let d=((q.r-q.a)%4+6)%4-2;q.a+=d*Math.min(1,dt*13);q.w=Math.max(0,q.w-dt);const T=q.in?pzCiel(q):z.g&&z.g.q===q?[z.g.x,z.g.y]:pzHome(q),k=Math.min(1,dt*(z.g&&z.g.q===q?30:10));q.x+=(T[0]-q.x)*k;q.y+=(T[1]-q.y)*k;q.s+=((q.in||z.g&&z.g.q===q&&z.g.m?1:.66)-q.s)*k}
  // marti 28. 12. 01:52: po poslednom sklíčku sa už nevracia do domu. Mozaika sa rozžiari, obraz vletí do Mesiaca a v jeho svetle sa na úder hudby začne film
  if(z.done){z.done+=dt;stisHudbu(z.done/.8);if(z.done>LEAD+.7||z.done>LEAD-.7&&FHUD&&FHUD.currentTime>=LEAD){S.pz=null;S.vitr=1;S.kon=.01}}}
{const xy=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width*VW,(e.clientY-r.top)/r.height*VH]},hit=(x,y)=>{const z=S.pz;let b=null,bd=1e9;for(const q of z.k){if(q.in)continue;const d=Math.hypot(q.x-x,q.y-y);if(d<PQ*.27&&d<bd){b=q;bd=d}}return b};
  cv.addEventListener('pointerdown',e=>{if(S.kon>0){if(FILM&&!FILM.koniec){if(FILM.t>1.2&&filmPreskoc(...xy(e)))koniecFilmu()}else if(S.kon>2.5)LUMI2HUB.go(3);return}const z=S.pz;if(!z||z.done)return;const [x,y]=xy(e);if(Math.hypot(x-46,y-46)<38){zavriPz();return}const q=hit(x,y);if(!q)return;z.sel=z.k.indexOf(q);z.g={q,x:q.x,y:q.y,dx:q.x-x,dy:q.y-y,sx:x,sy:y,m:0};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
  cv.addEventListener('pointermove',e=>{const z=S.pz;if(!z||!z.g)return;const [x,y]=xy(e),G=z.g;if(!G.m&&Math.hypot(x-G.sx,y-G.sy)>12)G.m=1;if(G.m){G.x=x+G.dx;G.y=y+G.dy}});
  const up=()=>{const z=S.pz;if(!z||!z.g)return;const G=z.g;z.g=null;if(!G.m){pzOtoc(G.q);return}const c=pzCiel(G.q);if(Math.hypot(G.x-c[0],G.y-c[1])<85)pzVloz(G.q)};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',()=>{if(S.pz)S.pz.g=null})}
function drawPz(){const z=S.pz,o=pzO(),t=z.t,a=ease(clamp(t/.5,0,1));g.save();g.globalAlpha=a;g.fillStyle='rgba(6,8,20,.86)';g.fillRect(0,0,VW,VH);const D=clamp(z.done/1.2,0,1);
  // let do Mesiaca: MX, MY je stred jeho tváre v mozaike, tep ide v rytme hudby (132 úderov za minútu)
  const Q=clamp((z.done-1.9)/(LEAD-1.9),0,1),zv=1+4.2*Q*Q*Q,MX=o.x+.51*PQ,MY=o.y+.628*PQ,tep=D*Math.exp(-(z.done%(60/132))*6),ku=ease(Q);g.save();
  if(D>0){g.fillStyle='rgba(3,5,18,'+.6*D+')';g.fillRect(0,0,VW,VH);g.translate(lerp(MX,VW/2,ku),lerp(MY,VH/2,ku));g.scale(zv,zv);g.translate(-MX,-MY);
    // lúče Mesiaca za oknom
    g.save();g.globalCompositeOperation='lighter';g.translate(MX,MY);g.rotate(z.done*.12);const lg=g.createRadialGradient(0,0,90,0,0,620);lg.addColorStop(0,'rgba(175,200,255,.5)');lg.addColorStop(1,'rgba(120,140,255,0)');g.fillStyle=lg;for(let i=0;i<14;i++){const A=i/14*6.283,w=.07+.05*Math.sin(i*2.7+z.done*2);g.globalAlpha=D*(.45+.35*tep+.2*Math.sin(i*1.9+z.done*3));g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(A-w)*640,Math.sin(A-w)*640);g.lineTo(Math.cos(A+w)*640,Math.sin(A+w)*640);g.fill()}g.restore()}
  {const R=PQ*(1.05+.25*D),gr=g.createRadialGradient(VW/2,VH/2,0,VW/2,VH/2,R);gr.addColorStop(0,'rgba(150,185,255,'+(.2+.35*D)+')');gr.addColorStop(1,'rgba(120,160,255,0)');g.fillStyle=gr;g.fillRect(0,0,VW,VH)}
  g.fillStyle='rgba(120,150,220,.16)';cesta(OBLUK,o.x,o.y,PQ);g.fill();g.lineJoin='round';g.strokeStyle='rgba(20,16,26,.95)';g.lineWidth=5;for(const P of VB){cesta(P,o.x,o.y,PQ);g.stroke()}
  for(const q of z.k)if(q.in)sklo(q.i,q.x,q.y,PQ*q.s,q.a*Math.PI/2);
  if(D>0){g.save();g.globalAlpha=D;cesta(OBLUK,o.x,o.y,PQ);g.clip();g.drawImage(IMG.vitraz,o.x,o.y,PQ,PQ*AS);g.restore()}// sklíčka zrastú do jedného okna
  g.drawImage(IMG.ram,o.x-RO[0]*o.w,o.y-RO[1]*o.h,o.w,o.h);
  if(D>0){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=D*(.22+.3*tep);g.drawImage(IMG.vitraz,o.x,o.y,PQ,PQ*AS);g.globalAlpha=1;svetlo(MX,MY,150+40*tep,'190,210,255',D*(.12+.22*tep+.3*Q));g.restore()}g.restore();
  z.k.forEach((q,i)=>{if(q.in||z.g&&z.g.q===q)return;const s=i===z.sel;if(s){const gr=g.createRadialGradient(q.x,q.y,20,q.x,q.y,125);gr.addColorStop(0,'rgba(255,205,110,.42)');gr.addColorStop(1,'rgba(255,190,90,0)');g.fillStyle=gr;g.fillRect(q.x-125,q.y-125,250,250)}sklo(q.i,q.x+(q.w>0?Math.sin(q.w*42)*9:0),q.y,PQ*q.s,q.a*Math.PI/2)});
  if(z.g)sklo(z.g.q.i,z.g.q.x,z.g.q.y,PQ*z.g.q.s,z.g.q.a*Math.PI/2);
  g.textAlign='center';g.fillStyle='rgba(243,233,210,.9)';g.font='600 21px "EB Garamond",serif';if(!z.done)g.fillText(window.LUMIPAD==='✕'?'◀ ▶ vybrať   △ otočiť   ✕ vložiť':window.LUMIPAD?'◀ ▶ vybrať   Y otočiť   A vložiť':MOB?'Ťukni a sklíčko sa otočí. Potiahni ho do okna.':'◀ ▶ vybrať   ▲ otočiť   ▼ vložiť   alebo myšou: klik otočí, potiahnutie vloží',VW/2,VH-16);else{const T=olejText(z.olej);g.save();g.globalAlpha=a*clamp((z.done-.5)*3,0,1)*clamp((3.6-z.done)*2.5,0,1);g.font='700 26px "EB Garamond",serif';const w=g.measureText(T).width+84;g.fillStyle='rgba(10,8,20,.82)';g.beginPath();g.roundRect(VW/2-w/2,VH-68,w,54,27);g.fill();vec('lampa',VW/2-w/2+34,VH-20,44);g.fillStyle='#ffdf9a';g.fillText(T,VW/2+22,VH-33);g.restore()}
  if(z.done){const u=clamp((z.done-LEAD+1.1)/1.1,0,1);if(u>0){g.globalAlpha=1;const w=g.createRadialGradient(VW/2,VH/2,0,VW/2,VH/2,VW*.75);w.addColorStop(0,'rgba(250,252,255,'+Math.min(1,u*1.5)+')');w.addColorStop(1,'rgba(205,220,255,'+u*u+')');g.fillStyle=w;g.fillRect(0,0,VW,VH)}g.restore();return}
  g.fillStyle='rgba(10,8,20,.7)';g.beginPath();g.arc(46,46,26,0,7);g.fill();g.fillStyle='#f3e9d2';g.font='600 26px "EB Garamond",serif';g.fillText('✕',46,55);g.restore()}
function drawKon(){const a=clamp(S.kon/1.2,0,1);g.fillStyle='#03040c';g.fillRect(0,0,VW,VH);g.save();g.globalAlpha=a;const h=370,R=IMG.ram,w=h*R.naturalWidth/R.naturalHeight,X=VW/2-w/2,Y=62;g.drawImage(IMG.vitraz,X+RO[0]*w,Y+RO[1]*h,(RO[2]-RO[0])*w,(RO[3]-RO[1])*h);g.drawImage(R,X,Y,w,h);g.textAlign='center';g.fillStyle='#f3e9d2';g.font='600 34px "EB Garamond",serif';g.fillText('Dom lekárnika je opäť teplý.',VW/2,476);g.font='600 22px "EB Garamond",serif';g.fillStyle='rgba(243,233,210,.75)';g.fillText(SHARDS.filter(q=>q.got).length+' / 6 úlomkov Mesiaca'+(S.kon>2.5?'   ·   ▼ ďalej do školy':''),VW/2,524);g.restore()}
// ===== minihra v tajnej dielni (marti 28. 12. 00:51): lekárnikove tinktúry sú v skúmavkách zmiešané vo vrstvách =====
// Tor ich prelieva, kým nie je v každej skúmavke jedna. Z čistých tinktúr vznikne teplý elixír, ktorý roztopí ľad okolo páčidla.
im('stol','img/dom2l/stol.webp');im('skumavka','img/dom2l/skumavka.webp');
const SKX=i=>329+103.6*i,SKH=165,SKD=503,SKW=54,SKV=84,SKN=7,SKK=3,SKF=['255,170,48','226,52,84','52,205,120','58,160,255','172,98,255']; // stred otvoru, okraj a dno skúmavky, šírka, výška vrstvy, počet, vrstiev, farby
const SKB=930; // miesto pri stole v dielni
// ťah: z vrchu i do j sa preleje celá súvislá vrstva jednej farby, koľko sa zmestí
const skKolko=(a,i,j)=>{const A=a[i],B=a[j];if(i===j||!A.length||B.length>=SKK)return 0;const c=A[A.length-1];if(B.length&&B[B.length-1]!==c)return 0;let n=0;while(n<A.length&&A[A.length-1-n]===c)n++;return Math.min(n,SKK-B.length)};
const skTah=(a,i,j,n)=>a.map((v,k)=>k===i?v.slice(0,v.length-n):k===j?[...v,...Array(n).fill(a[i][a[i].length-1])]:v);
const skCista=v=>v.length===SKK&&v.every(c=>c===v[0]),skHotovo=a=>a.every(v=>!v.length||skCista(v));
// najkratšia cesta k cieľu; pri pomoci hráčovi aj pri skúške, či sa zadanie dá vyriešiť
function skCesta(a){const kl=s=>s.map(v=>v.join('')).sort().join('|'),Q=[{a,p:null,m:null}],V=new Set([kl(a)]);
  for(let q=0;q<Q.length&&q<60000;q++){const u=Q[q];if(skHotovo(u.a)){const R=[];for(let x=u;x.m;x=x.p)R.unshift(x.m);return R}
    for(let i=0;i<SKN;i++){const A=u.a[i];if(!A.length||skCista(A))continue;let pr=0;for(let j=0;j<SKN;j++){const n=skKolko(u.a,i,j);if(!n)continue;if(!u.a[j].length){if(pr||A.every(c=>c===A[0]))continue;pr=1}const b=skTah(u.a,i,j,n),k=kl(b);if(!V.has(k)){V.add(k);Q.push({a:b,p:u,m:[i,j]})}}}}
  return null}
function skZadanie(){for(let k=0;k<80;k++){const f=[0,1,2,3,4].flatMap(c=>Array(SKK).fill(c));for(let i=f.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[f[i],f[j]]=[f[j],f[i]]}const a=[];for(let i=0;i<5;i++)a.push(f.slice(i*SKK,i*SKK+SKK));if(a.some(skCista))continue;a.push([],[]);const c=skCesta(a);if(c&&c.length>=8&&c.length<=12)return {a,n:c.length}}
  return {a:[[0,1,2],[3,4,0],[1,2,3],[4,0,1],[2,3,4],[],[]],n:12}}
function otvorSk(){const z=skZadanie();S.sk={t:0,a:z.a,z0:z.a,min:z.n,tah:0,pom:0,h:[],kur:0,sel:-1,an:null,done:0,up:Array(SKN).fill(0),zle:Array(SKN).fill(0),lesk:Array(SKN).fill(0),rada:null,x:[]};S.msg=null;TOU('none');sfx('memory',.35)}
function zavriSk(){S.sk=null;TOU('')}
function kStolu(){actAt(SKB,false,PP([{ks:sn('spic',1,11,11,12),d:.7,on:()=>sfx('mirror',.2,1.6)}]),otvorSk)}
// lampáš na hrubý ľad v dielni nestačí
function skusLad(){const l=S.p.x<=PAC.x;S.tep=1;actAt(PAC.x+(l?-66:66),!l,[{ks:sn('hreje',...rad(1,6)),d:.8},{ks:sn('hreje',...rad(7,12)),d:1.1,on:()=>sfx('ice',.2,.7)},{ks:sn('hreje',...rad(15,20)),d:.7}],()=>say('Tento ľad je hrubší než ostatný, lampáš naň nestačí. Čo to má lekárnik na stole?',5))}
function polejLad(){const l=S.p.x<=PAC.x,z=PAC.roz||0;actAt(PAC.x+(l?-58:58),!l,[{ks:sn('zapali',1,2,3),d:.5},{ks:sn('zapali',4,5,6,7,8,9,10),d:2,on:()=>{sfx('skumavka-liatie',.5,.8);sfx('ice',.3,.8)},tick:u=>{PAC.roz=Math.max(z,u)}},{ks:sn('zapali',11,12,13),d:.5,on:()=>{PAC.roz=1;sfx('ice',.35,1.4)}}],()=>{})}
function skKlik(i){const z=S.sk;if(z.an||z.done)return;z.kur=i;z.rada=null;
  if(z.sel<0){if(!z.a[i].length||skCista(z.a[i])){z.zle[i]=.35;sfx('s-wrong',.12,1.3);return}z.sel=i;sfx('s-place',.25,1.7);return}
  if(z.sel===i){z.sel=-1;sfx('s-place',.2,1.3);return}
  const n=skKolko(z.a,z.sel,i);if(!n){z.zle[i]=.35;sfx('s-wrong',.18);if(!z.kl&&z.a[i].length&&!skCista(z.a[i]))z.sel=i;return}// myšou sa vyberie druhá, z ruky (klávesy, ovládač) skúmavka neuskočí
  z.h.push(z.a);z.tah++;z.an={i:z.sel,j:i,n,t:0,x0:z.nx??SKX(z.sel),y0:z.ny??SKH-46,r0:z.nr||0,c:z.a[z.sel][z.a[z.sel].length-1],zn:0};z.sel=-1}
function skSpat(){const z=S.sk;if(z.an||z.done||!z.h.length)return;z.a=z.h.pop();z.sel=-1;z.rada=null;sfx('s-place',.2,1.1)}
function skZnova(){const z=S.sk;if(z.an||z.done||!z.h.length)return;z.a=z.z0;z.h=[];z.tah=0;z.sel=-1;z.rada=null;sfx('mirror',.25,.9)}
function skRada(){const z=S.sk;if(z.an||z.done)return;let c=skCesta(z.a);while(!c&&z.h.length){z.a=z.h.pop();c=skCesta(z.a)}if(!c||!c.length)return;z.pom++;z.sel=-1;z.rada={m:c[0],t:0};sfx('shard',.3,1.3)}
const SKT1=.32,SKL=.34,SKT2=.3;
// podržanie ◀ ▶ posúva ďalej samo (marti 28. 12. 18:22: na ovládači sa skúmavka nedala preniesť na kraj); vráti -1, 0 alebo 1
function drzSmer(z,dt){const d=(keys.R?1:0)-(keys.L?1:0),t=(pressed.R?1:0)-(pressed.L?1:0);if(t){z.kl=1;z.rp=.34;return t}if(!d){z.rp=0;return 0}if((z.rp-=dt)<=0){z.rp=.15;return d*2}return 0}
// skúmavka v ruke putuje s výberom: drží sa vedľa vybranej, na strane, z ktorej prišla, aby bolo vidno, kam sa bude liať
const skNes=z=>z.sel<0||z.sel===z.kur?0:z.sel<z.kur?-1:1,vidKur=z=>!z.done&&!z.an&&(!MOB||z.kl||window.LUMIPAD);
function updSk(dt){const z=S.sk;z.t+=dt;if(pressed.X){zavriSk();return}
  const q=drzSmer(z,dt);if(q)z.kur=Math.abs(q)===1?(z.kur+q+SKN)%SKN:clamp(z.kur+q/2,0,SKN-1);
  // ▲ zdvihne, ▼ (✕ na ovládači) zdvihne aj naleje; medzerník a △ vrátia ťah. Šikmá páčka pri posúvaní nič nenaleje
  if(pressed.J)skSpat();else if(pressed.D&&!keys.L&&!keys.R||pressed.U&&z.sel<0&&!keys.L&&!keys.R)skKlik(z.kur);
  if(!S.sk)return;for(let i=0;i<SKN;i++){z.up[i]+=((z.sel===i?1:0)-z.up[i])*Math.min(1,dt*16);z.zle[i]=Math.max(0,z.zle[i]-dt);z.lesk[i]=Math.max(0,z.lesk[i]-dt)}
  {const s=skNes(z),k=Math.min(1,dt*13),i=z.sel;if(i<0)z.nx=undefined;else{if(z.nx===undefined){z.nx=SKX(i);z.ny=SKH;z.nr=0}z.nx+=(SKX(z.kur)+s*53-z.nx)*k;z.ny+=(SKH-(s?74:46)-z.ny)*k;z.nr+=(-s*.13-z.nr)*k}}
  if(z.rada){z.rada.t+=dt;if(z.rada.t>4)z.rada=null}
  const A=z.an;if(A){A.t+=dt;const L=SKL*A.n;if(!A.zn&&A.t>SKT1-.05){A.zn=1;sfxSeg('skumavka-liatie',.15,.5+L,.6,1+.12*z.a[A.j].length)}
    if(A.t>=SKT1+L&&!A.ok){A.ok=1;z.a=skTah(z.a,A.i,A.j,A.n);if(skCista(z.a[A.j])){z.lesk[A.j]=1;sfx('shard',.4,1.2)}}
    if(A.t>=SKT1+L+SKT2){z.an=null;if(skHotovo(z.a)){z.done=.01;z.olej=1+(z.pom?0:1)+(!z.pom&&z.tah<=z.min+3?1:0);S.olS=Math.max(S.olS||0,z.olej);olejDaj(S.olS);sfx('secret',.5)}}}
  if(z.done){z.done+=dt;if(z.done>3.6){zavriSk();S.elix=1;say('Teplý elixír! Hreje aj cez sklo.',3);polejLad()}}}
// L1 a R1 na ovládači (hub.js ich posiela ako Q a F)
addEventListener('keydown',e=>{if(!S.sk||e.repeat||S.sk.t<.3)return;if(e.code==='KeyQ')skZnova();else if(e.code==='KeyF')skRada()});
// umiestnenie maľby stola na obrazovke
const skM=()=>{const s=Math.max(1,VW/1280);return {s,x:VW/2-640*s,y:-(720*s-VH)*.35}};
const SKG=[['↶','krok späť',skSpat],['↻','odznova',skZnova],['?','poradiť',skRada]],skGx=i=>VW/2+(i-1)*190*Math.min(UI,1.15);
{const xy=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width*VW,(e.clientY-r.top)/r.height*VH]};
  cv.addEventListener('pointerdown',e=>{const z=S.sk;if(!z||z.t<.3)return;const [x,y]=xy(e);if(Math.hypot(x-46,y-46)<40){if(!z.done)zavriSk();return}
    for(let i=0;i<3;i++)if(Math.abs(x-skGx(i))<88*Math.min(UI,1.15)&&y>VH-72){SKG[i][2]();return}
    const m=skM(),X=(x-m.x)/m.s,Y=(y-m.y)/m.s,i=Math.round((X-329)/103.6);if(i>=0&&i<SKN&&Math.abs(X-SKX(i))<50&&Y>SKH-70&&Y<570)skKlik(i)})}
// skúmavka: (tx,ty) stred okraja, r náklon, vrstvy ako [farba, výška]; hladina ostáva vodorovná aj v naklonenej
const SKLN=SKD-SKH;
function skTelo(o=0){const r=SKW/2-4+o;g.beginPath();g.moveTo(-r,26);g.lineTo(-r,SKLN-r-3);g.arc(0,SKLN-r-3,r,Math.PI,0,true);g.lineTo(r,26);g.closePath()}
function skumavka(tx,ty,r,V,zl=0,sid=0){g.save();g.translate(tx,ty);g.rotate(r);
  g.fillStyle='rgba(120,160,220,.07)';skTelo();g.fill();
  g.save();skTelo();g.clip();const cs=Math.cos(r),dno=SKLN-7;let h=0;const T=S.t;
  V.forEach(([c,v],k)=>{const y0=dno-h+(k?0:12),y1=dno-h-v;h+=v;if(v<=.5)return;
    // vodorovná hladina v naklonenom skle: šikmý okraj v súradniciach skúmavky
    const R=70,sk=y=>[y+Math.tan(r)*R,y-Math.tan(r)*R],a=sk(y1),b=k?sk(y0):[y0,y0];g.beginPath();g.moveTo(-R,a[0]);g.lineTo(R,a[1]);g.lineTo(R,Math.max(b[1],k?-1e4:0));g.lineTo(-R,b[0]);g.closePath();
    const C=c.split(',').map((q,i)=>Math.round(lerp(+q,[255,186,74][i],zl))),mk=(m,al)=>'rgba('+C.map(q=>Math.min(255,Math.round(q*m))).join(',')+','+al+')',gr=g.createLinearGradient(-SKW/2,0,SKW/2,0);gr.addColorStop(0,mk(.34,.97));gr.addColorStop(.3,mk(.95,.95));gr.addColorStop(.5,mk(1.12,.93));gr.addColorStop(.78,mk(.72,.95));gr.addColorStop(1,mk(.28,.97));g.fillStyle=gr;g.fill();
    g.save();g.clip();if(cs>.9){const q=g.createLinearGradient(0,y1,0,y0);q.addColorStop(0,'rgba(255,255,255,.16)');q.addColorStop(.25,'rgba(255,255,255,0)');q.addColorStop(1,'rgba(4,4,20,.34)');g.fillStyle=q;g.fillRect(-40,y1,80,y0-y1+2)}
      for(let b=0;b<4;b++){const u=(T*(.16+.05*b)+b*.29+k*.37+sid*.13)%1;g.globalAlpha=.5*Math.sin(u*Math.PI);g.fillStyle=mk(1.7,1);g.beginPath();g.arc(-15+b*10+3*Math.sin(T*2+b+k),y0-8-u*(v-12),1.3+b%3*.7,0,7);g.fill()}g.restore();
    const el=(y,al)=>{g.save();g.translate(0,y);g.rotate(-r);g.fillStyle=mk(1.45,al);g.beginPath();g.ellipse(0,0,(SKW/2-3)/Math.max(.35,cs),4.2*Math.max(.3,cs),0,0,7);g.fill();g.restore()};if(k===V.length-1)el(y1,.95);else{g.strokeStyle=mk(.3,.45);g.lineWidth=1.5;g.beginPath();g.moveTo(-R,a[0]);g.lineTo(R,a[1]);g.stroke()}});
  g.restore();const I=IMG.skumavka;if(ok(I)){const w=72;g.drawImage(I,-w/2,-2,w,SKLN+4)}g.restore()}
// predná hrana stojana prekryje sklo, takže skúmavka naozaj stojí v otvore
function skHrana(i,y,y1){const x=SKX(i);g.save();g.beginPath();g.moveTo(x-38,y1);g.lineTo(x-38,y);g.lineTo(x-30,y);g.ellipse(x,y,30,3.6,0,Math.PI,0,true);g.lineTo(x+38,y);g.lineTo(x+38,y1);g.closePath();g.clip();g.drawImage(IMG.stol,x-40,y-2,80,y1-y+4,x-40,y-2,80,y1-y+4);g.restore()}
function drawSk(){const z=S.sk,m=skM(),t=z.t,a=ease(clamp(t/.4,0,1)),D=clamp(z.done/1.4,0,1);if(!ok(IMG.stol)||!ok(IMG.skumavka)){g.fillStyle='#05060f';g.fillRect(0,0,VW,VH);return}
  g.save();g.globalAlpha=a;g.save();g.translate(m.x,m.y);g.scale(m.s,m.s);g.imageSmoothingQuality='high';g.drawImage(IMG.stol,0,0,1280,720);
  g.save();g.globalCompositeOperation='lighter';svetlo(92,408,120,'70,130,255',.22+.08*Math.sin(t*9)+.05*Math.sin(t*23));g.restore();
  const A=z.an,vr=(v)=>v.map(c=>[SKF[c],SKV]);let prud=null,ruka=null;const ziar=[];
  for(let i=0;i<SKN;i++){let V=vr(z.a[i]),x=SKX(i),y=SKH-46*ease(z.up[i]),r=0;
    if(!A&&i===z.sel&&z.nx!==undefined){ruka=[z.nx,z.ny,z.nr,V,i];continue}
    if(z.zle[i]>0)x+=Math.sin(z.zle[i]*46)*5;
    if(A&&(i===A.i||i===A.j)){const L=SKL*A.n,u=clamp((A.t-SKT1)/L,0,1);
      if(i===A.j){if(!A.ok&&u>0)V=[...V,[SKF[A.c],SKV*A.n*u]]}
      else{ // z ruky nad druhú skúmavku: náklon presne taký, aby hladina siahala po okraj
        const ply=z.a[i].length-(A.ok?0:A.n),W=(A.ok?z.a[i]:z.a[i].slice(0,ply)),zv=A.ok?0:SKV*A.n*(1-u);V=vr(W);if(zv>0)V.push([SKF[A.c],zv]);const dr=A.j>A.i?1:-1,H=V.reduce((s,q)=>s+q[1],0),nak=Math.atan((SKLN-7-H-14)/(SKW/2-4)),e=ease(clamp(A.t/SKT1,0,1))*(1-ease(clamp((A.t-SKT1-L)/SKT2,0,1)));r=dr*nak*e;
        const R0=SKW/2+2,cx=SKX(A.j)-dr*3-dr*R0*Math.cos(nak),cy=SKH-26-R0*Math.sin(nak);{const zac=A.t<SKT1+L;x=lerp(zac?A.x0:SKX(i),cx,e);y=lerp(zac?A.y0:SKH,cy,e);if(zac)r+=A.r0*(1-e)}
        if(u>0&&u<1){const X=SKX(A.j),Y0=SKH-26,Y1=SKD-7-z.a[A.j].length*SKV-SKV*A.n*u,C=SKF[A.c];prud=()=>{const q=Math.min(1,u*9,(1-u)*7),gr=g.createLinearGradient(X-5,0,X+5,0);gr.addColorStop(0,'rgba('+C+',.75)');gr.addColorStop(.45,'rgba(255,255,255,.75)');gr.addColorStop(1,'rgba('+C+',.85)');g.fillStyle=gr;g.beginPath();g.moveTo(X-5*q-dr*3,Y0);g.quadraticCurveTo(X-2.6*q,Y0+24,X-2.4*q,Y1);g.lineTo(X+2.4*q,Y1);g.quadraticCurveTo(X+2.6*q,Y0+24,X+5*q-dr*3,Y0-2);g.fill();g.fillStyle='rgba('+C+',.6)';for(let k=0;k<4;k++){const w=(t*5+k*.25)%1;g.beginPath();g.arc(X+(k-1.5)*7*w,Y1-16*Math.sin(w*Math.PI),2.2*(1-w*.6),0,7);g.fill()}}}
        ruka=[x,y,r,V,i];continue}}
    skumavka(x,y,r,V,ease(D),i);{const q=Math.max(skCista(z.a[i])?.3+.1*Math.sin(t*2+i):0,z.lesk[i],D*.6);if(q>0&&V.length)ziar.push([x,y+SKLN*.55,D>.5?'255,190,90':V[V.length-1][0],q])}
    skHrana(i,400,420);if(y>SKH-12)skHrana(i,492,520);
    if(vidKur(z)&&i===z.kur&&z.sel>=0&&skNes(z)){const yy=SKH-30+6*Math.sin(t*5);svetlo(SKX(i),532,60,'255,205,110',.75);g.fillStyle='#ffd987';g.beginPath();for(const [dx,dy] of [[0,15],[13,-3],[-13,-3]])g.lineTo(SKX(i)+dx,yy+dy);g.closePath();g.fill()}
    if(z.sel<0&&vidKur(z)&&i===z.kur||z.rada&&z.rada.m.includes(i)){const rd=z.rada&&z.rada.m.includes(i),k=rd?(z.rada.m[0]===i?0:.5):0;svetlo(SKX(i),532,60,'255,205,110',rd?.6+.4*Math.sin((t+k)*6):.55);
      if(rd){const s=z.rada.m[0]===i,yy=SKH-34+7*Math.sin(t*5);g.fillStyle='#ffd987';g.beginPath();for(const [dx,dy] of s?[[0,-14],[12,2],[-12,2]]:[[0,14],[12,-2],[-12,-2]])g.lineTo(SKX(i)+dx,yy+dy);g.closePath();g.fill()}}}
  if(ziar.length){g.save();g.globalCompositeOperation='lighter';for(const [x,y,c,q] of ziar)svetlo(x,y,130,c,q*.55);g.restore()} // žiara čistých tinktúr aj cez stojan
  if(prud)prud();if(ruka)skumavka(...ruka.slice(0,4),0,ruka[4]); // skúmavka v ruke je pred ostatnými
  // hotovo: z tinktúr stúpajú zlaté iskry a spoja sa
  if(D>0)for(let k=0;k<46;k++){const u=(z.done*.55+k*.137)%1,x0=SKX(k%5*1.5),X=lerp(x0,640,u*u)+14*Math.sin(t*3+k),Y=lerp(300,120,u);svetlo(X,Y,7+k%3*4,'255,215,130',D*Math.sin(u*Math.PI)*.9)}
  if(D>0){g.save();g.globalCompositeOperation='lighter';svetlo(640,330,480,'255,180,80',.34*D);g.restore()}
  if(D>0)svetlo(640,120,150,'255,200,110',D*(.55+.15*Math.sin(t*4)));
  g.restore();
  g.textAlign='center';if(!z.done){const k=Math.min(UI,1.15);SKG.forEach(([s0,n],i)=>{const s=window.LUMIPAD?(LUMIPAD==='A'?['Y','LB','RB']:['△','L1','R1'])[i]:s0,x=skGx(i),vy=i<2&&!z.h.length;g.save();g.globalAlpha=a*(vy?.4:1);g.translate(x,VH-40);g.scale(k,k);g.fillStyle='rgba(10,8,20,.78)';g.beginPath();g.roundRect(-84,-23,168,46,23);g.fill();g.strokeStyle='rgba(201,167,101,.55)';g.lineWidth=1.5;g.stroke();g.fillStyle='#ffd987';g.font='700 24px "EB Garamond",serif';g.fillText(s,-56,8);g.fillStyle='#f3e9d2';g.font='600 20px "EB Garamond",serif';g.fillText(n,16,7);g.restore()});
    const T='Lekárnikove tinktúry sa pomiešali. Oddeľ ich.';g.save();g.globalAlpha=a*clamp(z.tah?0:12-t,0,1);g.translate(VW/2,46);g.scale(k,k);g.font='600 23px "EB Garamond",serif';const w=g.measureText(T).width+44;g.fillStyle='rgba(10,8,22,.78)';g.beginPath();g.roundRect(-w/2,-23,w,44,22);g.fill();g.fillStyle='#f3e9d2';g.fillText(T,0,7);g.restore();
    g.fillStyle='rgba(10,8,20,.7)';g.beginPath();g.arc(46,46,26,0,7);g.fill();g.fillStyle='#f3e9d2';g.font='600 26px "EB Garamond",serif';g.fillText('✕',46,55)}
  else{const T=olejText(z.olej);g.save();g.globalAlpha=a*clamp((z.done-.8)*3,0,1);g.font='700 26px "EB Garamond",serif';const w=g.measureText(T).width+84;g.fillStyle='rgba(10,8,20,.82)';g.beginPath();g.roundRect(VW/2-w/2,VH-68,w,54,27);g.fill();vec('lampa',VW/2-w/2+34,VH-20,44);g.fillStyle='#ffdf9a';g.fillText(T,VW/2+22,VH-33);g.restore()}
  g.restore()}
// v dielni: tinktúry na stole sa jemne lesknú, kým ich Tor neoddelí
function drawStolLesk(){if(S.elix||PAC.got)return;const t=S.t;g.save();g.globalCompositeOperation='lighter';[[1053,480],[1099,482],[916,424],[694,532]].forEach(([x,y],i)=>svetlo(x,y,46,SKF[i],.16+.14*Math.sin(t*1.8+i*1.5)));g.restore()}
// ===== studená para Mrazivej panej: krúti sa jej pred rukami, valí sa od nôh, podlaha aj nábytok pri nej zamŕzajú =====
// atlas para.webp: 4 víry 256×256 hore, 2 prízemné hmly a 2 námrazy 512×192 dole
im('para','img/dom2l/para.webp');const HM=[],MRZ=[],RUKY={plavi:[112,232],hlada:[142,236],utoci:[160,222],chyti:[130,240],ohen:[60,250]};let hmT=0,rx=70,ry=222;
const vir=(i,x,y,w,r,a)=>{g.save();g.globalAlpha*=a;g.translate(x,y);g.rotate(r);g.drawImage(IMG.para,(i%4)*256,0,256,256,-w/2,-w/2,w,w);g.restore()};
const pas=(i,x,y,w,a,fl,h=w*.375)=>{g.save();g.globalAlpha*=a;g.translate(x,y);if(fl)g.scale(-1,1);g.drawImage(IMG.para,(i%2)*512,i<2?256:448,512,192,-w/2,-h,w,h);g.restore()};
function updPara(dt){for(const q of HM){q.t+=dt;q.x+=q.vx*dt;q.vx*=1-.5*dt}while(HM.length&&HM[0].t>HM[0].l)HM.shift();for(const q of MRZ)q.t+=dt;while(MRZ.length&&MRZ[0].t>11)MRZ.shift();
  const on=P.st!=='away'&&!ROOM(),R=RUKY[P.pose]||RUKY.plavi;rx+=(R[0]-rx)*Math.min(1,dt*5);ry+=(R[1]-ry)*Math.min(1,dt*5);
  if(on&&(P.a>.15||P.st==='warn')){hmT-=dt;if(hmT<=0){hmT=P.st==='chase'?.13:.2;const s=Math.random()<.5?-1:1;HM.push({f:P.f,x:P.x+s*Math.random()*46,vx:s*(38+Math.random()*52)+P.dir*P.v*.25,i:Math.random()*2|0,s,t:0,l:2.4+Math.random()*.9,w:150+Math.random()*70})}
    const m=MRZ[MRZ.length-1];if(P.a>.4&&(!m||m.f!==P.f||Math.abs(m.x-P.x)>95))MRZ.push({f:P.f,x:P.x,i:2+(MRZ.length+Math.round(P.x/90))%2,t:0,s:P.dir})}
  for(const n of NB){const bl=on&&P.a>.4&&n.f===P.f&&Math.abs(n.x-P.x)<n.w/2+95;n.mz=clamp((n.mz||0)+(bl?dt/.9:-dt/9),0,1)}}
function drawNamraza(){if(!ok(IMG.para))return;for(const q of MRZ){const k=ease(clamp(q.t/.7,0,1));const a=k*clamp((11-q.t)/5,0,1),W=.55+.45*k;pas(q.i,q.x,FY(q.f)+15,430*W,a*.2,q.s<0,42);pas(q.i-2,q.x+30*Math.sin(S.t*.35+q.x),FY(q.f)+16,470*W,a*.3,q.s>0,54)}}
function drawHmla(vpredu){if(!ok(IMG.para))return;HM.forEach((q,j)=>{if((j%3===0)===vpredu)return;const u=q.t/q.l;pas(q.i,q.x,FY(q.f)+12,q.w*(1+u*1.15),Math.sin(Math.PI*Math.min(1,u*.93+.07))*.5,q.s<0)})}
// víry pred rukami: špirála, ktorá sa roztáča smerom k Torovi
function drawViry(zad){if(!ok(IMG.para)||P.a<=0)return;const t=S.t,ch=P.st==='chase'||P.st==='chyta',X=P.x+P.dir*rx,Y=FY(P.f)-ry+Math.sin(t*2.1)*6,N=7;for(let i=0;i<N;i++){const h=(t*(ch?.85:.5)+i/N)%1,c=Math.floor(t*(ch?.85:.5)+i/N),A=h*8.5+i*2.4,r=10+52*h,z=Math.sin(A);if((z<0)!==zad)continue;vir(i+c,X+P.dir*(14+h*(ch?150:78))+Math.cos(A)*r,Y+z*r*.72+h*16,46+h*(ch?130:104),P.dir*(t*2.6+i*1.7),P.a*Math.sin(Math.PI*Math.min(1,h*.95+.05))*.8)}}
// ===== psík Fifo: od začiatku je v ľade v skleníku, uvoľní sa až po rozkúrení pece a ostáva len hore =====
const BX=2700,BY=477,B={st:'lad',f:3,x:BX,y:BY,fl:true,an:'ozije',t0:0,oz:0,dr:0};
const bAn=a=>{if(B.an!==a){B.an=a;B.t0=S.t}},hav=(v=.5)=>sfx('burka',v,.95+Math.random()*.12);
function zohrej(){if(!lit(PEC)){actAt(BX-98,false,[{ks:sn('hreje',1,2,3,4),d:.6},{ks:sn('hreje',5),d:.8},{ks:sn('hreje',18,19,20),d:.4}],()=>say('Fifo! Je celý v ľade… Na ten treba teplo z celého domu.',4.5));return}
  sfx('memory',.3);actAt(BX-98,false,[{ks:sn('hreje',...rad(1,6)),d:.9},{ks:sn('hreje',...rad(7,14)),fps:7,d:3.2,tick:u=>{B.oz=u*.4},on:()=>sfx('ice',.3,.8)},{ks:sn('hreje',...rad(15,20)),d:.9,tick:u=>{B.oz=.4+u*.28}},{ks:sn('stoji',1),d:1.2,on:()=>hav(),tick:u=>{B.oz=.68+u*.32}}],()=>{B.st='volna';B.y=FY(3);bAn('sedi');say('Si v poriadku, Fifo! Poď, ideme spolu.',4)});S.act.pribeh=1}
function updBurka(dt){const p=S.p;if(B.st==='lad'){if(!S.act)B.oz=0;return}if(p.f!==3){if(B.an!=='sedi')bAn('sedi');return}
  const d=p.x-B.x,ad=Math.abs(d);if(ad>170||B.go&&ad>94){B.go=1;const v=clamp(ad*2.3,190,430),s=Math.min(Math.max(0,ad-80),v*dt);B.fl=d<0;B.x+=Math.sign(d)*s;B.dr+=s;bAn('beh');return}B.go=0;
  if(B.an!=='sadne'&&B.an!=='sedi'){B.fl=d<0;bAn('sadne')}else if(B.an==='sadne'&&S.t-B.t0>.5)bAn('sedi');if(ad>20)B.fl=d<0}
function drawBurka(){if(ROOM())return;const t=S.t-B.t0,N=kolko('burka',B.an);let i=0;
  if(B.st!=='volna')i=clamp(B.oz,0,1)*19.99;else if(B.an==='beh')i=krokF(B.dr,215,24);else if(B.an==='sedi'){const v=t*7%(2*N-2);i=v<N?v:2*N-2-v}else i=t*18;
  const ice=B.st!=='volna'&&B.oz<.3;shadow(B.x,B.y+1,ice?84:48,.55);pohLit('burka',B.st==='volna'?B.an:'ozije',i,B.x,B.y+3,B.fl);
  if(ice){const u=Math.max(0,Math.sin(S.t*1.3))**10*.5;if(u>.02){const gr=g.createRadialGradient(B.x-26,B.y-104,0,B.x-26,B.y-104,46);gr.addColorStop(0,'rgba(210,230,255,'+u+')');gr.addColorStop(1,'rgba(170,205,255,0)');g.save();g.globalCompositeOperation='lighter';g.fillStyle=gr;g.fillRect(B.x-72,B.y-150,92,92);g.restore()}}}
// bylinkový čaj v kotli na ohni vráti jednu sviečku
const cajOk=p=>p.f===1&&lit(2)&&S.lives<3&&S.t>(S.cajT||0)&&Math.abs(p.x-1270)<80;
function caj(){actAt(1215,false,[{ks:sn('miesa',...rad(1,6)),d:1.2},{ks:sn('miesa',7,8,9,11,12,13,14,15,17,18,19,20),d:2.3,on:()=>sfx('s-place',.2,1.4),tick:u=>{if(Math.random()<.3)S.fog.push({x:1270+(Math.random()-.5)*60,y:1390,vx:(Math.random()-.5)*14,vy:-40-Math.random()*26,r:14+Math.random()*20,t:0,l:1.3,c:1})}},{ks:sn('stoji',1),d:.4}],()=>{S.lives=Math.min(3,S.lives+1);S.cajT=S.t+1e7;S.pulse=1;sfx('secret',.35);say('Čaj z byliniek hreje až v prstoch.',3.5)})}
// ===== malé nástrahy: baňky, skúmavky, cencúle, ľad na podlahe a chňapajúca rastlina =====
const CEIL=[1628,1086,548,178],CH=[104,104,104,84];
const CEN=[{f:2,x:1580},{f:2,x:1960},{f:1,x:1180},{f:0,x:1120},{f:0,x:1660},{f:0,x:2440},{f:3,x:1834},{f:3,x:2370}].map(q=>({...q,s:0,t:0,y:0,v:0}));
const KAL=[{f:1,x:1260,w:210},{f:2,x:1950,w:230},{f:0,x:1420,w:200},{f:3,x:1500,w:200}],naLade=(f,x)=>KAL.some(q=>q.f===f&&Math.abs(q.x-x)<q.w*.42&&warmAt(q.f,q.x)<.5);
const BAN=[{f:1,a:1795,b:1895,x:1850,d:1},{f:0,a:2190,b:2500,x:2260,d:1}].map((q,i)=>({...q,t:i*.23}));
const SKU={f:1,x0:3030,x1:2290,t:7,s:0,x:0},RAS={x:1922,y:478,s:0,t:0,fl:true};
const zasah=(x,r,h,d=0)=>{const p=S.p;return p.mode==='walk'&&!p.hide&&!(p.uk>0)&&!S.act&&!S.death&&!(S.safeT>0)&&!(S.poAkte>S.t)&&!(S.vyT>S.t)&&Math.abs(p.x-x)<r&&(p.jh||0)<h&&(p.jh||0)+205>d};
const crepy=(x,y,c=0)=>{for(let i=0;i<7;i++)S.fog.push({x,y:y-8,vx:(Math.random()-.5)*230,vy:-50-Math.random()*90,r:5+Math.random()*8,t:0,l:.7,c})};
function updNastrahy(dt){if(ROOM())return;if(S.act)S.poAkte=S.t+.9;if(S.rx!=null&&(S.p.f!==1||Math.abs(S.p.x-S.rx)>90))S.rx=null; // kým Tor po smrti stojí pri lampe, skúmavka sa nekotúľa
  const p=S.p,cis=!(S.show>0),bl=f=>pFloor()===f;
  for(const q of CEN){const w=warmAt(q.f,q.x)>.45;if(q.s===0){if(w){q.t=0;continue}if(q.t>0){q.t-=dt;continue}if(cis&&bl(q.f)&&p.mode==='walk'&&!p.hide&&!S.act&&Math.abs(p.x-q.x)<120){q.s=1;q.t=0;sfx('ice',.22,1.7)}}
    else if(q.s===1){q.t+=dt;if((q.k=(q.k||0)+dt)>.09){q.k=0;S.fog.push({x:q.x+(Math.random()-.5)*46,y:CEIL[q.f]+20,vx:(Math.random()-.5)*20,vy:90+Math.random()*70,r:4+Math.random()*5,t:0,l:.9,c:0})}if(q.t>1.15){q.s=2;q.v=0;q.y=0}}else{q.v+=1700*dt;q.y+=q.v*dt;const y=CEIL[q.f]+q.y+CH[q.f]-12;if(q.f===p.f&&y>FY(q.f)-(p.jh||0)-190&&zasah(q.x,22,999)){q.s=0;q.t=60;crepy(q.x,y);die('cencul');continue}if(y>FY(q.f)-4){q.s=0;q.t=15;crepy(q.x,FY(q.f));sfx('ice',.35,1.3)}}}
  if(lit(PEC)){SKU.s=0}else{
    for(const q of BAN){q.t+=dt;const u=q.t%.72/.72;q.h=Math.sin(Math.PI*clamp((u-.18)/.82,0,1))*30;// keď Tor stojí, fľaštička skáče na mieste a neženie sa do neho
      const st=p.f===q.f&&!(Math.abs(p.vx||0)>25)&&!p.jh&&(p.x-q.x)*q.d>0&&Math.abs(p.x-q.x)<120;if(u>.18&&!st){q.x+=q.d*85*dt;if(q.x>q.b||q.x<q.a){q.x=clamp(q.x,q.a,q.b);q.d*=-1}}const k=Math.floor(q.t/.72);if(k!==q.k){q.k=k;if(bl(q.f)&&Math.abs(q.x-p.x)<700)sfx('s-place',.09,2.1)}if(cis&&p.f===q.f&&zasah(q.x,24,q.h+34,q.h)){crepy(q.x,FY(q.f)-q.h);sfx('mirror',.4,1.4);q.x=p.x<(q.a+q.b)/2?q.b:q.a;die('banka')}}
    if(SKU.s){SKU.t+=dt;if(SKU.s===1){if(SKU.t>1){SKU.s=2;SKU.x=SKU.x0;SKU.r=0}}else{SKU.x-=235*dt;SKU.r-=dt*5.2;if(cis&&p.f===1&&zasah(SKU.x,38,46)){crepy(SKU.x,FY(1));sfx('mirror',.4,1.7);SKU.s=0;SKU.t=12;die('skum')}else if(SKU.x<SKU.x1){crepy(SKU.x,FY(1));sfx('mirror',.22,1.8);SKU.s=0;SKU.t=9+Math.random()*6}}}
    else if(cis&&P.st==='away'&&p.f===1&&p.x>2230&&!p.hide&&!S.act&&S.rx==null){SKU.t-=dt;if(SKU.t<=0){SKU.s=1;SKU.t=0;sfx('s-rattleup',.25,1.6)}}}
  const T=RAS,w=warmAt(3,T.x)>.6&&B.st==='lad';T.t+=dt;const near1=p.f===3&&p.mode==='walk'&&!p.hide&&!S.act&&Math.abs(p.x-T.x)<130;if(!w){T.s=0;return}
  if(T.s===0&&near1&&T.t>.4){T.s=1;T.t=0;T.fl=p.x<T.x;sfx('squeak',.2,.6)}else if(T.s===1&&T.t>.6){T.s=2;T.t=0;T.fl=p.x<T.x}else if(T.s===2&&T.t>.2){T.s=3;T.t=0;sfx('bonk',.3,1.3)}else if(T.s===3){if(T.t<.16&&cis&&p.f===3&&(p.x<T.x)===T.fl&&zasah(T.x+(T.fl?-46:46),58,88))die('rast');if(T.t>.45){T.s=4;T.t=0}}else if(T.s===4&&T.t>2.3){T.s=0;T.t=0}}
function drawKaluze(){for(const q of KAL){const k=1-clamp(warmAt(q.f,q.x)*1.8,0,1);if(k>.02)vec2('kaluza',q.x,FY(q.f)+12,27,{w:q.w,a:.7*k,jas:.8})}}
function drawNastrahy(){const t=S.t;for(const q of CEN){if(q.s)shadow(q.x,FY(q.f),q.s===1?16+18*q.t:38,.55);const w=warmAt(q.f,q.x);if(w>.45||q.s===0&&q.t>1.2)continue;const k=q.s===0&&q.t>0?1-q.t/1.2:1;g.save();g.beginPath();if(q.s<2)g.rect(q.x-60,CEIL[q.f]-6,120,300);else g.rect(q.x-60,0,120,FY(q.f)+6);g.clip();vec2('cenc',q.x+(q.s===1?Math.sin(t*70)*2.4:0),CEIL[q.f]-8+q.y,CH[q.f]*k,{ay:0,jas:.8});g.restore()}
  if(!lit(PEC)){for(const q of BAN){const y=FY(q.f)-4-(q.h||0),u=q.t%.72/.72,st=u<.18?1-.16*Math.sin(u/.18*Math.PI):1+.05*(q.h||0)/30;shadow(q.x,FY(q.f),32*(1-(q.h||0)/130),.5);g.save();g.translate(q.x,y);g.rotate(q.d*.1*(q.h||0)/30);g.scale(2-st,st);const gr=g.createRadialGradient(0,-22,0,0,-22,62);gr.addColorStop(0,'rgba(190,90,255,'+(.5+.14*Math.sin(t*4+q.a))+')');gr.addColorStop(1,'rgba(150,60,255,0)');g.save();g.globalCompositeOperation='lighter';g.fillStyle=gr;g.fillRect(-62,-84,124,124);g.restore();{const w=warmAt(q.f,q.x);if(w<1&&ok(IMG.lad))g.drawImage(vyrez(IMG.lad,'fla',FLA,''),-27,-85,54,86);if(w>0){g.globalAlpha=w;vec2('banka',0,0,84,{fl:q.d<0,jas:1});g.globalAlpha=1}}g.restore()}
    if(SKU.s===2){const h=Math.abs(Math.sin(SKU.r))*26;shadow(SKU.x,FY(1),34,.45);svetlo(SKU.x,FY(1)-12-h,70,'90,255,215',.5);vec2('skum',SKU.x,FY(1)-14-h,24,{ay:.5,r:SKU.r,jas:1.2})}else if(SKU.s===1)vec2('skum',SKU.x0-14+Math.sin(t*50)*2,1494,24,{ay:.5,jas:1.2,r:-.2+Math.sin(t*40)*.06})}
  const T=RAS,w=warmAt(3,T.x),i=T.s===4?3:T.s,b=T.s===0?Math.sin(t*1.6)*.02:T.s===4?Math.sin(t*3)*.02:0,q=VE2['rast'+(T.s===4&&T.t>1.2?0:i)],k=.51;if(ok(IMG.veci2)){shadow(T.x,T.y,36,.55);g.save();g.translate(T.x,T.y);if(T.fl)g.scale(-1,1);g.transform(1,0,b,1,0,0);const n='rast'+(T.s===4&&T.t>1.2?0:i),R=(f,a)=>{g.globalAlpha=a;g.drawImage(vyrez(IMG.veci2,n,q,f),-94*k,-q[3]*k,q[2]*k,q[3]*k)};if(w<1)R('brightness(.55) saturate(.2)',1);if(w>0)R('brightness(.9) saturate(.95)',w);g.restore()}}
// ===== Grokove videá topenia: ležia presne na maľbe, na konci plynulo prejdú do hry. Kým sa nenačítajú, topí sa vlastná animácia =====
const VID={dom:{i:PEC,R:[0,0,3840,2160],o:[[872,1945,60,130]]},lekaren:{i:3,R:[2200,1040,1040,585],kraj:1,o:[]}};let VIDON=null;const VC2=document.createElement('canvas');VC2.width=1280;VC2.height=720;const vg=VC2.getContext('2d');
for(const k in VID){const v=document.createElement('video');v.muted=true;v.playsInline=true;v.preload='auto';v.src='video/dom2-'+k+(v.canPlayType('video/mp4; codecs="avc1.64001f"')?'.mp4':'.webm')+V;VID[k].v=v;
  // maska: čo kreslí hra sama (pec, diera do tunela) a mäkké okraje
  const m=VID[k].m=document.createElement('canvas');m.width=1280;m.height=720;const q=m.getContext('2d'),[x,y,w,h]=VID[k].R,s=1280/w;q.fillStyle='#fff';if(VID[k].kraj){q.filter='blur(16px)';q.fillRect(36,36,1208,648);q.filter='none'}else q.fillRect(0,0,1280,720);q.globalCompositeOperation='destination-out';for(const [ox,oy,rx,ry] of VID[k].o){q.save();q.translate((ox-x)*s,(oy-y)*s);q.scale(rx*s,ry*s);const gr=q.createRadialGradient(0,0,.6,0,0,1);gr.addColorStop(0,'#000');gr.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=gr;q.fillRect(-1,-1,2,2);q.restore()}}
function hrajVid(k){const q=VID[k];if(q.v.readyState<3)return;try{q.v.currentTime=0;const p=q.v.play();if(p)p.catch(()=>{if(VIDON===q)VIDON=null})}catch(_){return}VIDON=q}
function drawVid(){const q=VIDON;if(!q)return;const v=q.v,t=v.currentTime,D=v.duration||9;if(v.ended||t>D-.05){VIDON=null;return}if(v.readyState<2)return;vg.globalCompositeOperation='copy';vg.drawImage(v,0,0,1280,720);vg.globalCompositeOperation='destination-in';vg.drawImage(q.m,0,0);g.save();g.globalAlpha=clamp(t/.5,0,1)*clamp((D-t)/1.1,0,1);g.drawImage(VC2,...q.R);g.restore()}
// ===== film na konci domu (strih 9 z klipov dom2/film2): Tor rozpráva zo svojho pohľadu =====
// strih a zvuk robí filmové vlákno (vetva claude/project-thread-5cvohh, film/), časy titulkov v sekundách
const FTIT=[[0.8,4.2,'Za zrkadlom… všetko spalo pod ľadom.'],[5,8.3,'A po dome sa zakrádala ona… tichá ako sneh.'],[8.3,11.9,'Skrýval som sa pred ňou… v každom kúte.'],[11.9,13.3,'Ale ona ma našla.'],[13.3,15.9,'A rozzúrila sa ako víchrica!'],[16.3,17.9,'Tak som zakúril.'],[17.9,20.9,'A celý dom zrazu ožil!'],[22.3,25.45,'Fifo? Aj ty si tu? V tomto svete?'],[25.45,28.1,'A ja som oživil, čo malo ostať spať…'],[28.1,30.7,'A niekto ma celý čas sledoval…'],[30.7,33.9,'Zavolal ma do svojho svetla… a bolo to krásne.'],[33.9,36.4,'Nevedel som… čo si za to vezme.'],[40,42.7,'Čo… čo sa to so mnou stalo?!'],[43.1,45.1,'Mesiac ma… začaroval.'],[45.7,49.3,'Vzal mi to najdôležitejšie… moje telo.'],[49.5,51.3,'Nechal mi len kosti.'],[52.8,55.6,'Fifo… ty ma spoznávaš? Aj takto?'],[55.6,56.55,'Dobrý pes…'],[56.55,58.3,'Ela! Vidím ju!'],[58.3,61.2,'Nesie ju k Mesiacu. Musím ju stihnúť!'],[61.2,63,'Fifo, ideme!']];
// Hudba (nastroje/dom2-film/hudba-film.py) je zvlášť, spoločná pre všetky jazyky: začne pri poslednom sklíčku a plynie cez celý film. Film sa začína v jej čase LEAD (3 takty, 132 úderov za minútu)
const LEAD=60/132*12;let FHUD=null,FHS=0;
const fhudHlas=k=>{if(FHUD)FHUD.volume=LSET.mute?0:clamp(.85*(LSET.mus??1)*k,0,1)};
function hrajFilmHud(){if(!FHUD)return;fhudHlas(1);FHUD.play().catch(()=>{})}
function stisHudbu(u){const k=clamp(1-u,0,1);fhudHlas(1);for(const n of ['mus','chase','fire'])if(AU[n])AU[n].volume=Math.min(AU[n].volume,k)}
// hudba sa drží obrazu: keď sa film zasekne, počká, malý rozdiel dobehne rýchlosťou, veľký skokom (len ak server vie posúvať)
function hudKFilmu(f,v){const h=FHUD;if(!h)return;fhudHlas(1);if(f.stoji>.25){h.pause();return}if(h.paused&&!h.ended)h.play().catch(()=>{});const c=LEAD+v.currentTime,r=c-h.currentTime,n=performance.now();
  if(Math.abs(r)>.35&&n-FHS>1500&&h.seekable.length&&h.seekable.end(0)>=c){FHS=n;h.currentTime=c;h.playbackRate=1}else h.playbackRate=Math.abs(r)>.06?1+clamp(r*.3,-.05,.05):1}
let FILM=null;const filmPreskoc=(x,y)=>x>VW-230&&y<74;
// začne sa sťahovať už pri skladaní vitráže, aby sa na koniec nečakalo
function pripravFilm(){if(FILM)return;FHUD=new Audio('snd/hudba-dom2-film.mp3?v=2615h');FHUD.preload='auto';FHUD.load();const v=document.createElement('video');v.playsInline=true;v.preload='auto';v.src='video/dom2-film'+(v.canPlayType('video/mp4; codecs="avc1.64001f"')?'.mp4':'.webm')+'?v=2616a';FILM={v,t:0,stoji:0,c:-1,hra:0,koniec:0};v.onended=v.onerror=()=>{FILM.koniec=1;if(S.kon>0)TOU('')};v.load()}
function koniecFilmu(){FILM.koniec=1;FILM.presk=1;TOU('');try{FILM.v.pause()}catch(e){}}
// vracia true, kým film beží
function updFilm(dt){pripravFilm();const f=FILM,v=f.v;if(f.koniec){f.dz=Math.max(0,(f.dz??1)-(f.presk?dt*1.2:0));fhudHlas(f.dz);if(!f.dz&&FHUD)FHUD.pause();return false}
  if(!f.hra){f.hra=1;TOU('none');for(const k in AU)AU[k].volume=0;v.volume=LSET.mute?0:clamp(LSET.sfx??1,0,1);v.play().catch(()=>{v.muted=true;v.play().catch(koniecFilmu)})}
  f.t+=dt;if(v.currentTime!==f.c){f.c=v.currentTime;f.stoji=0}else if((f.stoji+=dt)>12){koniecFilmu();return false}// sieť sa zasekla: hra pokračuje bez filmu
  if(f.t>1.2&&(pressed.D||pressed.X)){koniecFilmu();return false}hudKFilmu(f,v);return true}
function drawFilm(){const f=FILM;g.fillStyle='#000';g.fillRect(0,0,VW,VH);if(!f)return;const v=f.v;
  if(v.readyState>=2){const k=Math.max(VW/1280,VH/720),w=1280*k,h=720*k;g.drawImage(v,(VW-w)/2,(VH-h)/2,w,h)}
  else if(f.t>1){g.textAlign='center';g.fillStyle='rgba(243,233,210,.7)';g.font='600 22px "EB Garamond",serif';g.fillText('Film sa načítava…',VW/2,VH/2)}
  const c=v.currentTime,q=LSET.sub!==false&&FTIT.find(z=>c>=z[0]&&c<z[1]);
  if(q){g.save();g.globalAlpha=clamp(Math.min(c-q[0],q[1]-c)/.25,0,1);g.textAlign='center';g.font='600 30px "EB Garamond",serif';const w=g.measureText(q[2]).width+56;g.fillStyle='rgba(6,5,14,.62)';g.beginPath();g.roundRect(VW/2-w/2,VH-104,w,54,27);g.fill();g.fillStyle='#f6ecd6';g.fillText(q[2],VW/2,VH-68);g.restore()}
  if(f.t<.9){g.fillStyle='rgba(235,242,255,'+(1-f.t/.9)+')';g.fillRect(0,0,VW,VH)}
  if(f.t>1.2){g.textAlign='right';g.font='600 19px "EB Garamond",serif';g.fillStyle='rgba(243,233,210,.6)';g.fillText(MOB?'Preskočiť ›':'▼ preskočiť',VW-26,40)}}
// ===== rýchle kreslenie: všetko, čo v dome stojí a nemení sa, je v jednej vrstve presne vo veľkosti obrazovky =====
// Filtre a zmenšovanie veľkých malieb sa rátajú raz, nie v každej snímke.
const ZS=ZK,novePl=(w,h)=>{const c=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);return c};
// zmenšený dom; po každom roztopení alebo zamrznutí sa prekreslí len zmenená časť
let HM2=null,domV=0;function zmensiDom(x=0,y=0,w=W,h=H){const c=hc();if(!c)return null;if(!HM2){HM2=novePl(W*ZS,H*ZS);x=y=0;w=W;h=H}const o=HM2.getContext('2d'),X=Math.max(0,Math.floor(x*ZS)-1),Y=Math.max(0,Math.floor(y*ZS)-1),R=Math.min(HM2.width,Math.ceil((x+w)*ZS)+1),B=Math.min(HM2.height,Math.ceil((y+h)*ZS)+1);o.imageSmoothingQuality='high';o.drawImage(c,X/ZS,Y/ZS,(R-X)/ZS,(B-Y)/ZS,X,Y,R-X,B-Y);domV++;return HM2}
// výrez vrstvy na obrazovku; b = [x,y,š,v] vo svete, keď stačí len časť
function vrstva(c,b){const Z=S.Z,x0=Math.max(0,b?b[0]:S.cam-4),y0=Math.max(0,b?b[1]:S.camY-4),x1=Math.min(W,b?b[0]+b[2]:S.cam+VW/Z+4),y1=Math.min(H,b?b[1]+b[3]:S.camY+VH/Z+4);if(x1<=x0||y1<=y0)return;g.drawImage(c,x0*ZS,y0*ZS,(x1-x0)*ZS,(y1-y0)*ZS,x0,y0,x1-x0,y1-y0)}
const blizko=()=>S.Z<=ZS+.002;
// obrázok s hotovým filtrom vo veľkosti, v akej je vo svete
const PREF={};function predfilter(k,im0,f,w,h){const id=k+'|'+f;let c=PREF[id];if(!c){c=PREF[id]=novePl(w,h);const o=c.getContext('2d');o.imageSmoothingQuality='high';o.filter=f;o.drawImage(im0,0,0,c.width,c.height)}return c}
const ZMN={};function zmensene(k,im0,w,h){let c=ZMN[k];if(!c){c=ZMN[k]=novePl(w,h);const o=c.getContext('2d');o.imageSmoothingQuality='high';o.drawImage(im0,0,0,c.width,c.height)}return c}
// mäkké svetlo: jedna škvrna pre každú farbu, sila je v priehľadnosti
const SVT={};function svetlo(x,y,r,far,a){if(a<=.004)return;let c=SVT[far];if(!c){c=SVT[far]=novePl(128,128);const o=c.getContext('2d'),q=o.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba('+far+',1)');q.addColorStop(1,'rgba('+far+',0)');o.fillStyle=q;o.fillRect(0,0,128,128)}const p=g.globalAlpha;g.globalAlpha=p*Math.min(1,a);g.drawImage(c,x-r,y-r,r*2,r*2);g.globalAlpha=p}
// vrstva: dom, rebrík v pivnici, okno, nábytok, sklíčka
let SL=null,SK='',SKC='',SN=0;
const stav=()=>{let k=domV+'|'+(S.vitr?1:0)+'|'+warmAt(3,VIT.x).toFixed(2)+'|'+clamp((S.fire[PEC]-3)/4,0,1).toFixed(2)+'|';for(const n of DEK)k+=','+poza(n)+warmAt(n.f,n.x).toFixed(2);for(const n of NB)k+=','+(warmAt(n.f,n.x)*(1-(n.mz||0))).toFixed(2);return k};
function stojace(){drawTrap();drawVitraz();for(const n of DEK)drawNab(n);for(const n of NB)drawNab(n)}
function drawDom(){const kl=blizko()&&!S.melts.length&&!VIDON;let ok2=false;if(kl){const k=stav();if(k===SK)ok2=true;else{SN=k===SKC?SN+1:0;SKC=k;if(SN>=4||!SL){if(!HM2)zmensiDom();if(HM2&&vsetkoNacitane()){SL=SL||novePl(W*ZS,H*ZS);const o=SL.getContext('2d'),z=g;o.setTransform(1,0,0,1,0,0);o.clearRect(0,0,SL.width,SL.height);o.drawImage(HM2,0,0);o.setTransform(ZS,0,0,ZS,0,0);o.imageSmoothingQuality='high';g=o;stojace();g=z;SK=k;ok2=true}}}}
  if(ok2){vrstva(SL);drawMoon()}else{drawHouse();drawVid();drawMoon();stojace()}drawVeko();drawKvet();drawLesk()}
let nacOk=false;const vsetkoNacitane=()=>nacOk||(nacOk=['rebrik','vitraz','ram',...NB.map(n=>'nb-'+n.k),...DEK.map(n=>'nb-'+n.k)].every(k=>ok(IMG[k])));
// stmavené okraje obrazovky
let VGN=null;function drawOkraj(){if(!VGN||VGN.vw!==VW){VGN=novePl(VW/4,VH/4);VGN.vw=VW;const o=VGN.getContext('2d'),w=VGN.width,h=VGN.height,q=o.createRadialGradient(w/2,h*.55,h*.45,w/2,h*.55,h*1.1);q.addColorStop(0,'rgba(3,2,10,0)');q.addColorStop(1,'rgba(3,2,10,.45)');o.fillStyle=q;o.fillRect(0,0,w,h)}g.drawImage(VGN,0,0,VW,VH)}
// ikona mozaiky v rohu
let MZI=null,MZK='';function ikonaMoz(x,y){const k=GLA.map(q=>q.got?1:0).join('');if(k!==MZK||!MZI){MZK=k;MZI=novePl(96,136);const z=g;g=MZI.getContext('2d');g.setTransform(3,0,0,3,0,0);g.imageSmoothingQuality='high';g.fillStyle='rgba(150,180,240,.34)';g.lineJoin='round';cesta(OBLUK,4,3,24);g.fill();g.strokeStyle='#c9a765';g.lineWidth=3;g.stroke();for(const q of GLA)sklo(q.i,4+VC[q.i][0]*24,3+VC[q.i][1]*24,24,0,q.got?0:.5);g=z}g.drawImage(MZI,x-4,y-3,32,136/3)}
// zhasnutá lampa v ukazovateli: odfarbí sa raz, nie v každej snímke
let LTM=null;function lampaTma(x,y){if(!LTM){if(!ok(IMG.veci))return;LTM=novePl(180,180);const z=g;g=LTM.getContext('2d');g.setTransform(3,0,0,3,0,0);g.imageSmoothingQuality='high';g.filter='saturate(.1)';vec('lampa',30,55,44);g=z}g.drawImage(LTM,x-30,y-55,60,60)}
function snow(x,y,dt,n){if(Math.random()<n*dt)S.fog.push({x:x+(Math.random()-.5)*150,y:y-Math.random()*270,vx:(Math.random()-.5)*90,vy:-12-Math.random()*30,r:26+Math.random()*44,t:0,l:1.1+Math.random()})}
// ===== smrť: Tor zamrzne do ľadu, ľad praskne a Tor sa rozplynie na hviezdičky =====
function die(kind){if(S.death||S.flash>0||S.end||S.safeT>0)return;S.act=null;S.p.vx=0;S.p.jh=0;S.p.hide=null;S.p.uk=0;if(S.p.mode==='lad'){S.p.mode='walk';S.p.f=pFloor();S.p.y=FY(S.p.f)}S.death={t:0,kind};if(kind==='pani'){P.dir=Math.sign(S.p.x-P.x)||1;P.st='chyta';pose('chyti');P.cx=P.x;sfx('pani-krik',.6,.8)}sfx('ice',.5,.8)}
function stars(x,y,tt){if(tt<=0)return;const r=(i,k)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5;return v-Math.floor(v)};g.save();g.globalCompositeOperation='lighter';for(let i=0;i<36;i++){const u=clamp((tt-r(i,1)*.3)/(.7+r(i,2)*.6),0,1);if(u<=0||u>=1)continue;const px=x+(r(i,3)-.5)*90+(r(i,5)-.5)*110*u,py=y-8-r(i,4)*190-(50+r(i,6)*150)*u,sz=(24+r(i,7)*34)*Math.sin(u*Math.PI);vec('hv'+Math.floor(r(i,8)*4),px,py,sz,{ay:.5,r:tt*(r(i,9)-.5)*4})}g.restore()}
function caught(){S.lives--;S.death=null;if(S.lives<=0&&window.LUMI2HUB&&LUMI2HUB.koniec){S.flash=1.4;S.koh=1;sfx('mirror',.4);LUMI2HUB.koniec(2);return}S.flash=1.4;setTimeout(()=>sfx('mirror',.4),500)}
function respawn(){const p=S.p,C=S.cp!=null?{f:LAMPS[S.cp].f,x:LAMPS[S.cp].x-60}:{f:1,x:2560};p.mode='walk';p.f=C.f;p.x=C.x;p.y=FY(C.f);p.vx=0;p.face=1;p.hide=null;p.uk=0;p.jh=0;p.mv=false;S.camSnap=1;S.safeT=5;P.st='away';P.a=0;P.nv=45;SKU.s=0;SKU.t=20;S.rx=p.x;P.wait=0;P.grab=0;
  if(S.lives<=0){S.lives=3;say('Sviečky dohoreli… Teplo lampy ma však prebralo.',4)}else say(S.cp!=null?'Lampa ma zohriala. Ešte to nevzdám.':'Ešte to nevzdám.',3)}

// ===== pamätanie postupu (marti 27. 12. 21:10): po novom nahratí alebo zatvorení stránky Tor pokračuje tam, kde bol =====
// lumi2.postup = {"dom1":{…},"dom2":{…}}, každý dom píše len svoju časť; hotový dom a Nová hra ju zmažú
const POS=(()=>{const K='lumi2.postup',V=1;let n=0,konec=0,peciem=null;
  const vsetko=()=>{try{const o=JSON.parse(localStorage.getItem(K));return o&&typeof o==='object'?o:{}}catch(e){return {}}};
  const pis=d=>{const o=vsetko();if(d)o.dom2=d;else delete o.dom2;try{localStorage.setItem(K,JSON.stringify(o))}catch(e){}};
  const pokoj=()=>{const p=S.p;return !konec&&S.t>4&&p.mode==='walk'&&!p.hide&&!(p.uk>0)&&!(p.jh>0)&&!S.act&&!S.death&&!(S.flash>0)&&!(S.show>0)&&!S.pz&&!S.sk&&!(S.kon>0)&&!S.vitr};
  function uloz(){if(!pokoj())return;const p=S.p,b=a=>a.map(q=>q.got?1:0),r=a=>a.map(q=>+(q.roz||0).toFixed(2));
    pis({v:V,f:p.f,x:Math.round(p.x),fc:p.face,fire:S.fire.map(q=>q>0?1:0),lives:S.lives,cp:S.cp??null,svi:SVI.got?1:0,kluc:S.kluc?1:0,odom:S.odom?1:0,dv:S.dv?1:0,vlo:S.vlo||0,tep:S.tep?1:0,elix:S.elix?1:0,olS:S.olS||0,divM:S.divM?1:0,seen:S.seen,
      caj:Math.max(0,Math.round((S.cajT||0)-S.t)),kon:P.kon?1:0,pes:B.st,sh:b(SHARDS),mi:HOD.map(q=>[q.f,q.x]),gla:b(GLA),drv:b(DRV),drvR:r(DRV),pac:[PAC.got?1:0,+(PAC.roz||0).toFixed(2)],hl:HL.map(q=>[q.co,q.hl?1:0,+(q.roz||0).toFixed(2)])})}
  function obnov(){const d=vsetko().dom2;if(!d)return false;
    try{if(d.v!==V||!FL[d.f]||!isFinite(d.x)||d.fire.length!==6||d.hl.length!==HL.length||d.sh.length!==SHARDS.length||d.gla.length!==GLA.length||d.drv.length!==DRV.length)throw 0;
      const p=S.p;p.f=d.f;p.x=clamp(d.x,FL[d.f].x0,FL[d.f].x1);p.y=FY(d.f,p.x);p.face=d.fc<0?-1:1;
      S.lives=clamp(d.lives|0,1,5);if(d.cp!=null&&LAMPS[d.cp])S.cp=d.cp;if(d.kluc)S.kluc=1;if(d.odom)S.odom=1;if(d.dv)S.dv=1;if(d.vlo)S.vlo=d.vlo;if(d.tep)S.tep=1;if(d.elix)S.elix=1;if(d.olS)S.olS=d.olS;if(d.divM)S.divM=14;Object.assign(S.seen,d.seen);if(d.caj)S.cajT=d.caj;if(d.svi)SVI.got=1,SVI.gt=9;
      const g=(a,z)=>a.forEach((q,i)=>{if(z[i]){q.got=1;q.gt=9}});g(SHARDS,d.sh);if(d.mi&&d.mi.length===HOD.length)HOD.forEach((q,i)=>{[q.f,q.x]=d.mi[i]});g(GLA,d.gla);g(DRV,d.drv);DRV.forEach((q,i)=>{if(d.drvR[i])q.roz=d.drvR[i]});if(d.pac[0])PAC.got=1;if(d.pac[1])PAC.roz=d.pac[1];
      d.hl.forEach(([co,h,r],i)=>{const q=HL[i];q.co=co;if(h)q.hl=1;if(r)q.roz=r});
      d.fire.forEach((z,i)=>{if(z)S.fire[i]=30});peciem=d.fire[PEC]?[PEC]:d.fire.map((z,i)=>z?i:-1).filter(i=>i>=0);
      if(d.fire[PEC]){P.kon=1;P.st='away';P.a=0;S.fire=S.fire.map(()=>30)}
      if(d.pes==='volna'){B.st='volna';B.x=p.f===3?clamp(p.x-p.face*110,FL[3].x0,FL[3].x1):BX-98;bAn('sedi')}
      P.nv=45;S.safeT=5;S.camSnap=1;return true}catch(e){pis(null);return false}}
  // roztopené izby sa do maľby domu zapečú, len čo sú obrázky načítané
  function tik(dt){if(peciem&&hc()&&ok(IMG.teplo)){for(const i of peciem){const q=LAMPS[i],m={i,x:q.x,y:q.ly};if(i!==PEC)field(m);bake(m)}peciem=null}n+=dt;if(n>2){n=0;uloz()}}
  const hned=()=>{try{uloz()}catch(e){}};addEventListener('pagehide',hned);document.addEventListener('visibilitychange',()=>{if(document.hidden)hned()});
  // skratka na skúšanie konca (marti 28. 12. 02:00): trikrát za sebou K postaví Tora k mozaike, dom je teplý a všetko nájdené
  let kn=0,kt=0;addEventListener('keydown',e=>{if(e.code!=='KeyK'||e.repeat)return;const c=performance.now();kn=c-kt<900?kn+1:1;kt=c;if(kn<3)return;finale()});function finale(){konec=1;const j=a=>a.map(()=>1);
    pis({v:V,f:3,x:VIT.x+60,fc:-1,fire:j(S.fire),lives:S.lives>0?S.lives:3,cp:null,svi:1,kluc:1,odom:1,dv:1,vlo:3,tep:1,elix:1,olS:S.olS||0,divM:1,seen:{...S.seen,diera:1},caj:0,kon:1,pes:'volna',sh:j(SHARDS),mi:HOD.map(q=>[q.f,q.x]),gla:j(GLA),drv:j(DRV),drvR:DRV.map(()=>1),pac:[1,1],hl:HL.map(q=>[q.co,1,1])});location.reload()}
  if(!(S.kon>0)){const b=document.createElement('button');b.textContent='⏭ Finále';b.title='Skúška: rovno k mozaike';b.style.cssText="position:fixed;right:12px;top:166px;z-index:4;min-height:44px;padding:6px 16px;border-radius:22px;border:2px solid #c9a24a;background:#17111fdd;color:#f3e9d2;font:600 19px 'EB Garamond',Georgia,serif;cursor:pointer;touch-action:manipulation";const vse=()=>SHARDS.every(q=>q.got)&&GLA.every(q=>q.got)&&lit(PEC);b.addEventListener('click',()=>{b.blur();if(!vse())return finale();if(S.kon>0||S.death)return;S.act=null;S.msg=null;S.pz=null;S.vitr=1;S.kon=.01;b.remove()});document.body.append(b);addEventListener('hashchange',()=>b.remove());const kuk=setInterval(()=>{if(S.kon>0){b.remove();clearInterval(kuk)}else b.textContent=vse()?'⏭ Film':'⏭ Finále';b.style.display=S.sk?'none':''},400)}
  return {obnov,tik,hotovo(){konec=1;pis(null)}}})();
// marti 27. 12. 23:53: Tor má byť svižnejší. TCH chôdza (bolo 300), TSCH schody a rebríky (bolo 330), TCIN zrýchlenie činností; príbehové scény (S.act.pribeh) idú pôvodným tempom
const TCH=400,TSCH=440,TCIN=1.4;
// marti 28. 12. 01:43: ▲ je skok aj schody. V chôdzi ▲ vždy skočí, na schody či rebrík ide len stojaci Tor, alebo keď hráč ▲ drží aj po doskoku. Medzerník (pressed.J) je vždy skok. Pred paňou ide na schody hneď, ak pred ním nie je fľaštička
const vChodzi=p=>keys.R!==keys.L&&(keys.R||keys.L)&&Math.abs(p.vx||0)>25&&!(P.st==='chase'&&P.f===p.f&&!BAN.some(q=>q.f===p.f&&!lit(PEC)&&Math.abs(q.x-p.x)<270&&(q.x-p.x)*(keys.R?1:-1)>0));
const ax0=()=>(pressed.R?1:0)-(pressed.L?1:0);
function updTor(dt){const p=S.p;if(S.act){updAct(dt);return}if(S.show>0){p.mv=false;return}if(p.hide&&(p.hk??1)<1)p.hk=Math.min(1,p.hk+dt/.3);if(p.uk>0){p.uk-=dt/.26;p.mv=false;return}if(p.hide){p.mv=false;if(pressed.U||pressed.D||p.hk>=1&&ax0())unhide();return}const ax=(keys.R?1:0)-(keys.L?1:0);
  if(p.mode==='walk'){const n=near(p);if(pressed.D&&n&&n.D){n.D();return}if(!keys.U)p.drz=0;const hore=!p.jh&&(p.drz||pressed.U&&!pressed.J&&!vChodzi(p));if(hore&&n&&n.U){p.drz=0;n.U();return}
    const L=linkAt(p,hore?1:-1);if((hore||pressed.D)&&!p.jh&&L){p.drz=0;p.mode='lad';p.lk=L;p.lt=hore?0:1;p.x=hore?L.a.x:L.b.x;p.vx=0;return}
    if(pressed.U&&!p.jh){p.drz=pressed.J?0:1;p.jv=560;p.jh=.01;skokZac(p);sfx('s-jump',.3)}
    if(ax)p.face=ax;p.vx=p.vx||0;const tv=ax*TCH,ac=TCH/(!p.jh&&naLade(p.f,p.x)?1.1:ax?.1:.09);p.vx+=clamp(tv-p.vx,-ac*dt,ac*dt);p.mv=Math.abs(p.vx)>25;const F=FL[p.f],ox=p.x;p.x=clamp(p.x+p.vx*dt,F.x0,F.x1);if(p.x===F.x0||p.x===F.x1)p.vx=0;const o=p.wd;p.wd+=Math.abs(p.x-ox);p.y=FY(p.f);
    if(p.mv&&Math.floor(o/160)!==Math.floor(p.wd/160))sfx('s-step',.2,.9+Math.random()*.2);if(!p.mv&&!ax)p.wd=0;
    if(p.jh){p.jv-=1700*dt;p.jh=Math.max(0,p.jh+p.jv*dt);if(!p.jh){sfx('s-land',.3);p.jv=0;skokKon(p)}}
  }else{const L=p.lk,ya=FY(L.a.f),yb=FY(L.b.f),dir=(keys.U?1:0)-(keys.D?1:0);p.lt=clamp(p.lt+dir*dt/((ya-yb)/TSCH),0,1);p.mv=!!dir;p.cl=(p.cl||0)+(dir?dt*TSCH/330:0);p.x=lerp(L.a.x,L.b.x,p.lt);p.y=lerp(ya,yb,p.lt);
    if(p.lt>=1&&dir>0){p.mode='walk';p.f=L.b.f;p.y=yb}else if(p.lt<=0&&dir<0){p.mode='walk';p.f=L.a.f;p.y=ya}}}
// hudba: pokojná zasnežená počas hľadania, úplne iná pri Mrazivej panej (marti 28. 12. 00:51). Pokojná stíchne už pri varovaní, hudba panej začne vždy od začiatku
function hlas(dt){const ide=P.st!=='away'&&P.st!=='warn'&&P.st!=='odchod',w=P.st==='chase'||S.death?1:ide?.62:0;if(w&&!(S.chase>.02)&&AU.chase)try{AU.chase.currentTime=0}catch(e){}S.chase=(S.chase||0)+(w-(S.chase||0))*Math.min(1,dt*(w?3:.6));
  const tt=P.tich>0&&P.st==='hunt'?0:1,c=P.st==='warn'?.18:ide?0:1;S.tm=(S.tm??1)+(tt-(S.tm??1))*Math.min(1,dt*(tt?2:9));S.kl=(S.kl??1)+(c-(S.kl??1))*Math.min(1,dt*(c===1?.5:2.5));
  if(started){const mv=LSET.mute?0:(LSET.mus??1);AU.mus.volume=clamp(.5*S.kl,0,1)*mv;AU.chase.volume=clamp(.45*S.chase*S.tm,0,1)*mv}}
function update(dt){const clr=()=>{for(const k in pressed)pressed[k]=false};if(S.kon>0){if(!S.ulo){S.ulo=1;LUMI2HUB.done(2);POS.hotovo()}if(updFilm(dt)){clr();return}S.kon+=dt;if(S.kon>2.5){if(pressed.D||pressed.U)LUMI2HUB.go(3);else if(pressed.X)LUMI2HUB.go(0)}clr();return}if(S.koh){clr();return}if(S.pz){S.t+=dt;updPz(dt);clr();return}if(S.sk){S.t+=dt;updSk(dt);hlas(dt);clr();return}if(pressed.X){LUMI2HUB.go(0);return}S.t+=dt;for(let i=0;i<6;i++)if(S.fire[i]>0)S.fire[i]+=dt;
  POS.tik(dt);updMelt(dt);if(S.show>0){S.show-=dt;if(S.show<=0){for(let i=0;i<PEC;i++)if(!lit(i))S.fire[i]=.01;say('Celý dom sa prebudil! Teplo ide až hore do skleníka.',5)}}if(S.safeT>0&&!(S.flash>0))S.safeT-=dt;if(S.flash>0){const o=S.flash;S.flash=Math.max(0,S.flash-dt*.7);if(o>.7&&S.flash<=.7)respawn()}else if(S.death){S.death.t+=dt;if(S.death.kind==='pani')P.x=lerp(P.cx,S.p.x-P.dir*128,ease(clamp(S.death.t/.5,0,1)));if(S.death.t>3)caught()}else updTor(dt);updKyv(dt);if(!S.death&&!(S.flash>.7)){updPani(dt);updPara(dt);updBurka(dt);updNastrahy(dt);updMesiac(dt);updShards(dt);updSkla()}if(S.p.f===0&&!S.act&&!S.seen.piv){S.seen.piv=1;if(!litN())say('Brr, tu dole je najväčšia zima. Čo je to za obrovskú vec v rohu?',4.5)}updFog(dt);if(S.msg){S.msg.a+=dt;if(S.msg.a>S.msg.d)S.msg=null}
  S.pulse=Math.max(0,(S.pulse||0)-dt*1.4);const p=S.p;S.br=(S.br??2)-dt;const room=p.f===0?PEC:p.f===1?(p.x<1622?2:p.x>2242?3:PEC):p.f===2?(p.x<1622?0:p.x>2242?1:PEC):4;if(S.br<0){S.br=2.2;if(!lit(room)&&!lit(PEC)&&!S.act)for(let i=0;i<3;i++)S.fog.push({x:p.x+p.face*(22+i*5),y:p.y-146-(p.jh||0),vx:p.face*(24+i*8),vy:-8,r:7+i*3,t:0,l:1})}
  hlas(dt);
  {const z=P.tich>0&&P.st==='hunt'&&P.f===pFloor()?1:P.st==='warn'?clamp(P.t/(P.wd||4),0,1)*.7:P.a>.2&&P.f===pFloor()?clamp(1-Math.abs(P.x-p.x)/950,0,1)*(P.st==='chase'?1:.6):0;S.frost=(S.frost||0)+(z-(S.frost||0))*Math.min(1,dt*2.2)}
  if(started)AU.fire.volume=(lit(2)&&p.f===1?clamp(1-Math.abs(1270-p.x)/900,0,1):0)*.4*(LSET.mute?0:(LSET.sfx??1));
  if(S.p.f===0&&S.p.x<1200&&!S.act&&!S.seen.diera&&!S.msg){S.seen.diera=1;say('Tú dieru nevyhrabala myš. Vošiel by som sa tam po štyroch…',4.5)}camera(dt);for(const q of S.dust){q.x+=q.vx*dt+Math.sin(S.t*.7+q.ph)*4*dt;q.y+=q.vy*dt;if(q.y>2100){q.y=60;q.x=60+Math.random()*3700}}clr()}
function camera(dt){if(ROOM()){const Z=S.Z=Math.max(VH/RH,VW/RW),c=S.act&&S.act.cur,x=c?c.x:S.p.x;S.cam=clamp(x-VW/2/Z,0,Math.max(0,RW-VW/Z));S.camY=Math.max(0,RH-VH/Z);S.cvx=S.cvy=0;S.camSnap=0;return}const zc=S.show>0?Math.max(VH/H,VW/W,.3):ZK,oz=S.Z;S.Z+=(Math.min(ZK,zc)-S.Z)*Math.min(1,dt*1.1);if(Math.abs(oz-S.Z)>1e-5){S.cam+=VW/2/oz-VW/2/S.Z;S.camY+=VH/2/oz-VH/2/S.Z;const vw=VW/S.Z,vh=VH/S.Z;S.cam=vw>=W?(W-vw)/2:clamp(S.cam,0,W-vw);S.camY=vh>=H?(H-vh)/2:clamp(S.camY,0,H-vh)}const p=S.p,c=S.act&&S.act.cur,px=c?c.x:p.x,py=c?c.y:p.y,vw=VW/S.Z,vh=VH/S.Z;S.la=(S.la??0)+((p.mv?p.face:p.face*.4)*vw*.05-(S.la??0))*Math.min(1,dt*1.4);const tx=vw>=W?(W-vw)/2:clamp(px-vw/2+S.la,0,W-vw),ty=clamp(py-vh*.62,0,H-vh);
  if(S.camSnap||S.t<.1){S.camSnap=0;S.cam=tx;S.camY=ty;S.cvx=S.cvy=0}
  const w=3.4,k=Math.min(dt,.05);for(const [a,v,tg] of [['cam','cvx',tx],['camY','cvy',ty]]){const x=S[a]-tg,vv=S[v]||0,tmp=(vv+w*x)*k;S[v]=(vv-w*tmp)*Math.exp(-w*k);S[a]=tg+(x+tmp)*Math.exp(-w*k)}}
for(let i=0;i<150;i++)S.dust.push({x:60+Math.random()*3700,y:Math.random()*2100,r:1.4+Math.random()*2.2,vx:(Math.random()-.5)*7,vy:6+Math.random()*12,ph:Math.random()*6}); // jemné vločky a prach

// ===== kreslenie =====
const lean=L=>Math.atan2(L.b.x-L.a.x,FY(L.a.f)-FY(L.b.f));
const CLIP={tunel:()=>{g.rect(130,1836,538,236);g.rect(666,1836,131,167);g.rect(887,1700,420,420);g.moveTo(846,2020);g.lineTo(846,1890);g.lineTo(872,1854);g.lineTo(898,1858);g.lineTo(903,1986);g.closePath()},strop:()=>g.rect(1400,1086,800,520),dvere:()=>g.rect(1650,560,600,480),nic:()=>g.rect(0,0,0,0),diera:()=>g.rect(1700,1200,520,372),diera2:()=>{g.rect(1700,1200,520,372);g.rect(1700,1637,520,440)},dole:()=>g.rect(1700,1637,520,440)};
function drawActor(){const p=S.p,c=S.act&&S.act.cur;if(S.flash>.7)return;if(S.death){drawDeath();return}if(p.hide||p.uk>0){drawHidden();return}g.save();if(S.flash>0)g.globalAlpha=ease(clamp(1.25-S.flash/.56,0,1));else if(S.safeT>0)g.globalAlpha=.8+.2*Math.cos((5-S.safeT)*7);actor(p,c);g.restore();if(S.safeT>0&&S.safeT>4)stars(p.x,p.y+4,1.15*S.flash/.7+.35*(S.safeT-4))}
function actor(p,c){
  if(c){g.save();if(c.clip){g.beginPath();CLIP[c.clip]();g.clip()}let k=c.k;const T=/^(~|tor-chodza|tor-stoji)/.test(k);if(!T&&!SPR[setOf('boy',k)].fr[k])k='tor-stoji-1';if(!/rebrik/.test(k)&&c.clip!=='strop'&&!c.clip)shadow(c.x,c.y+2,56,.5);
    if(T&&novy(c)){g.restore();if(c.clip==='strop')front(RAIL)}else{litSprite('boy',k,c.x,c.y+4,c.fl,TORK);const f=c.fl?-1:1,pl=/plazi/.test(k),low=/truhla/.test(k),up=/retiazka-[2-5]/.test(k),rb=/rebrik/.test(k),tn=c.clip==='tunel',lx=c.x+f*62;if(!tn)drawLamp(c.x+(rb?30:f*(pl?62:low?58:up?20:26)),c.y+(rb?-92:pl?-52:low?-74:up?-150:-84),Math.sin(S.t*4)*.08,rb?.85:1);g.restore();if(tn){const v=lx<800?clamp((797-lx)/26,0,1):clamp((lx-860)/26,0,1);if(v>0){g.save();g.globalAlpha=v;drawLamp(lx,c.y-52,Math.sin(S.t*4)*.08,1);g.restore()}}if(c.clip==='strop')front(RAIL)}}
  else{g.save();if(p.mode==='lad'){g.translate(p.x,p.y+4);g.rotate(lean(p.lk));g.translate(-p.x,-p.y-4)}else shadow(p.x,p.y+2,56*(1-Math.min(.5,(p.jh||0)/300)),.5);drawTor(p.x,p.y+4-(p.jh||0),p.face);g.restore()}
  const x=c?c.x:p.x;for(const q of PIL)if(q.f===p.f&&Math.abs(q.x-x)<150&&!(c&&c.clip==='strop'))front(q.P,q.b)}
function render(){FMOON.x=430+90*Math.cos(S.t*.07);FMOON.y=214+10*Math.sin(S.t*.11);const Z=S.Z,t=S.t,p=S.p;/* Mesiac je ďaleko: ide s pohľadom, aby ho okraj neorezal, ale nevojde za strechu */FMOON.x=Math.max(FMOON.x,Math.min(S.cam+172,565));FMOON.y=Math.max(FMOON.y,Math.min(S.camY+158,300));g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#05040a';g.fillRect(0,0,VW,VH);const cx=S.cam,cy=S.camY;g.setTransform(Z,0,0,Z,-cx*Z,-cy*Z);
  if(ROOM()){drawKomora();drawShards();drawActor();drawRuka();drawFog()}else{drawDom();drawStopa();drawUlohy();drawLamps();drawNamraza();drawKaluze();drawSkla();drawShards();drawDrops();drawNastrahy();if(p.hide||S.death&&S.death.kind!=='pani'){drawBurka();drawActor();drawPani()}else{drawPani();drawBurka();drawActor()}drawRuka();drawFog();drawVich()}
  g.globalCompositeOperation='lighter';for(const L of LIGHTS){if(ROOM())break;const on=clamp((S.fire[L[5]]-(L[6]||0))/3,0,1);if(!on)continue;const fl=on*.9+.08*Math.sin(t*(L[4]?11:5)+L[0])+.05*Math.sin(t*23+L[1]),r=L[2]*(.5+.5*fl),x=L[0],y=L[1];if(x+r>cx&&x-r<cx+VW/Z&&y+r>cy&&y-r<cy+VH/Z)svetlo(x,y,r,L[3],.2*fl)}
  for(let i=0;i<PEC;i++)if(!lit(i)&&!ROOM()){const q=LAMPS[i],u=.5+.5*Math.sin(t*2.6+i*2),r=70+20*u,y=q.ly;svetlo(q.x,y,r,'255,214,120',.16+.16*u)}
  for(const q of S.dust)if(q.x>cx&&q.x<cx+VW/Z&&q.y>cy&&q.y<cy+VH/Z)svetlo(q.x,q.y,q.r*1.7,'220,230,255',.4*(.5+.5*Math.sin(t*1.3+q.ph)));
  g.globalCompositeOperation='source-over';g.setTransform(1,0,0,1,0,0);
  drawOkraj();
  if(S.frost>.02){const th=S.frost,vg=g.createRadialGradient(VW/2,VH/2,VH*(.62-.3*th),VW/2,VH/2,VH*1.05);vg.addColorStop(0,'rgba(150,195,240,0)');vg.addColorStop(1,'rgba(185,218,250,'+(.6*th*(.88+.12*Math.sin(t*5)))+')');g.fillStyle=vg;g.fillRect(0,0,VW,VH)}
  const n=near(p),hint=p.hide&&(p.hk??1)>=1?'▼ vyliezť zo skrýše':n&&!S.death&&!(S.flash>0)&&!(S.show>0)&&!p.hide&&!(p.uk>0)?n.lab:'';if(hint){const bl=p.hide&&P.a>.2&&P.f===p.f?clamp((Math.abs(P.x-p.x)-170)/190,0,1):1;g.save();g.globalAlpha=bl;g.translate(clamp((p.x-cx)*Z,170*UI,VW-170*UI),Math.max(96*UI,((p.hide?topOf(p.hide)-66:p.y-215)-cy)*Z));g.scale(UI,UI);const sx=0,sy=0;g.font='600 20px "EB Garamond",serif';g.textAlign='center';const w=g.measureText(hint).width+28;g.fillStyle='rgba(10,8,20,.7)';g.beginPath();g.roundRect(sx-w/2,sy-23,w,32,16);g.fill();g.fillStyle='#f3e9d2';g.fillText(hint,sx,sy);g.restore()}
  // rad lámp sa ukáže, len keď sa niektorá zapáli alebo zhasne, inak nezakrýva strechu
  {const zn=LAMPS.map((q,i)=>i<PEC&&lit(i)?1:0).join('');if(S.lmZ!==zn){S.lmZ=zn;S.lmT=S.t}const u=S.t-S.lmT;S.lmA=clamp(Math.min(u*3+.2,(6-u)*1.5),0,1)}
  g.save();g.translate(VW,0);g.scale(UI,UI);g.translate(-VW,0); // ukazovatele v rohu
  if(S.lmA>0){g.save();g.globalAlpha=S.lmA;const x0=VW-268;g.fillStyle='rgba(10,8,20,.62)';g.beginPath();g.roundRect(x0,10,256,54,27);g.fill();for(let i=0;i<PEC;i++){const x=x0+30+i*49,on=lit(i);g.save();if(on){const gr=g.createRadialGradient(x,38,0,x,38,30);gr.addColorStop(0,'rgba(255,190,90,.6)');gr.addColorStop(1,'rgba(255,170,60,0)');g.fillStyle=gr;g.fillRect(x-30,8,60,60);vec('lampa',x,59,44)}else{g.globalAlpha=.45*S.lmA;lampaTma(x,59)}g.restore()}g.restore()}
  g.save();g.translate(0,-60*(1-ease(S.lmA||0)));
  {const nz=Math.max(3,S.lives),x0=VW-160-nz*36,dz=(nz-3)*36,k=SHARDS.filter(q=>q.got).length;g.fillStyle='rgba(10,8,20,.62)';g.beginPath();g.roundRect(x0,70,148+nz*36,46,23);g.fill();for(let i=0;i<nz;i++){if(ok(IMG.zivot))g.drawImage(IMG.zivot,i<S.lives?0:128,0,128,128,x0+12+i*36,74,38,38)}if(ok(IMG.ulik)){vecSkok('ulomok',x0+dz+164,93,()=>g.drawImage(IMG.ulik,x0+dz+146,75,36,36));g.font='700 22px "EB Garamond",serif';g.textAlign='left';g.fillStyle='#dfe8ff';g.fillText(k+' / 6',x0+dz+188,101)}}
  drawBatoh();
  {const b=S.act&&S.act.cur&&S.act.cur.blk||0;if(b>0){g.fillStyle='rgba(3,4,12,'+b+')';g.fillRect(0,0,VW,VH+70)}}
  {const x0=VW-268,n=glaN();if(ok(IMG.vitraz)){g.fillStyle='rgba(10,8,20,.62)';g.beginPath();g.roundRect(x0+128,122,128,46,23);g.fill();vecSkok('sklo',x0+164,145,()=>ikonaMoz(x0+151,126.5));g.font='700 22px "EB Garamond",serif';g.textAlign='left';g.fillStyle='#dfe8ff';g.fillText(n+' / 6',x0+192,153)}}
  g.restore();g.restore();
  if(S.msg){const a=clamp(Math.min(S.msg.a*4,(S.msg.d-S.msg.a)*3),0,1),L=TEL?140:84,mw=(VW-268*UI-16-L)/UI,T=S.msg.t;g.save();g.globalAlpha=a;g.font='600 22px "EB Garamond",serif';g.textAlign='center';let R=[T],tw=g.measureText(T).width;
    if(TEL&&tw+40>mw){const m=T.split(' ');let k=1;while(k<m.length-1&&m.slice(0,k).join(' ').length<T.length/2)k++;R=[m.slice(0,k).join(' '),m.slice(k).join(' ')];tw=Math.max(...R.map(r=>g.measureText(r).width))} // na telefóne radšej dva riadky než stlačené písmo
    const w=Math.min(mw,tw+40),mx=clamp(VW/2,L+w*UI/2,L+(mw-w/2)*UI);g.translate(mx,14);g.scale(UI,UI);g.fillStyle='rgba(10,8,22,.78)';g.beginPath();g.roundRect(-w/2,0,w,18+26*R.length,22);g.fill();g.fillStyle='#f3e9d2';R.forEach((r,q)=>g.fillText(r,0,29+26*q,w-28));g.restore()}
  if(S.pz)drawPz();if(S.sk)drawSk();if(S.kon>0){if(FILM&&FILM.koniec)drawKon();else drawFilm()}
  if(S.flash>0){const a=Math.min(1.4-S.flash,S.flash)/.58;g.fillStyle='rgba(6,12,26,'+ease(clamp(a,0,1))+')';g.fillRect(0,0,VW,VH)}
}
// čistý obraz domu bez Tora a ukazovateľov ani nábytku (predlohy pre videá od Groka)
function obraz(w){const c=document.createElement('canvas'),k=[g,VW,S.Z,S.cam,S.camY];c.width=w;c.height=w*9/16;g=c.getContext('2d');g.imageSmoothingQuality='high';VW=w;S.Z=w/W;S.cam=S.camY=0;g.scale(S.Z,S.Z);g.drawImage(hc(),0,0);drawLamps();[g,VW,S.Z,S.cam,S.camY]=k;return c}
window.LUMI2={skCesta,skKlik,skRada,skZadanie,skHotovo,otvorSk,SKX,skM,SVI,podoba,cold,IMG,S,B,HL,PAC,DRV,MIESTA,CEN,BAN,SKU,RAS,zamrz,obraz,P,SHARDS,NB,GLA,VID,film:()=>FILM,pzCiel,arrive,LAMPS,MES:FMOON,near:()=>near(S.p),update,render,light,tp(f,x){S.p.f=f;S.p.x=x;S.p.y=FY(f);S.p.mode='walk';S.camSnap=1}};
if(POS.obnov())say('Pokračujem tam, kde som skončil.',4);else say('Všetko je tu z ľadu… Aspoň tie staré lampy by mohli hriať.',5.5);
let last=performance.now();
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;if(!window.LUMI2.stop){update(dt);render()}requestAnimationFrame(loop)}
requestAnimationFrame(loop);
})();
