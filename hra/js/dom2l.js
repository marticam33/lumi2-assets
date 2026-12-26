// LUMI 2 – Dom 2: dom lekárnika a skleník (Grokov prierez PRIORITA 30, časť A)
// Dve maľby tej istej scény: zamrznutá a teplá. Každá z troch lámp rozmrazí svoju časť domu.
// Zatiaľ skúška chôdze po celom dome, nábytok, Mrazivá pani a Búrka pribudnú s časťami B až E.
(()=>{
const cv=document.getElementById('c'),VH=720;let g=cv.getContext('2d');let VW=1280;
// na celú obrazovku: šírka plátna podľa pomeru strán displeja (bez čiernych pásov a bez deformácie)
function fit(){const a=innerWidth/innerHeight;VW=Math.round(Math.max(900,Math.min(1800,VH*a)));if(cv.width!==VW)cv.width=VW;cv.height=VH;
  const s=Math.min(innerWidth/VW,innerHeight/VH);cv.style.width=Math.round(VW*s)+'px';cv.style.height=Math.round(VH*s)+'px'}
addEventListener('resize',fit);fit();
function goFull(){const d=document;if(d.fullscreenElement||d.webkitFullscreenElement)return;const el=d.documentElement;try{const r=(el.requestFullscreen||el.webkitRequestFullscreen).call(el);if(r&&r.then)r.then(()=>{try{screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}).catch(()=>{})}catch(e){}}
const MOB=matchMedia('(pointer:coarse)').matches;
const T2=document.getElementById('touch2');if(T2)T2.style.visibility='visible';
const V='?v=2502a';
const IMG={};const im=(k,s)=>{IMG[k]=new Image();IMG[k].src=s+V};
for(const k of ['teplo','mraz'])im(k,'img/dom2l/'+k+'.webp');im('veci','img/dom2n/veci.webp');im('rebrik','img/prostredie/rebrik-drevo.webp');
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
const MUS_CALM='hudba-dom1n-temna-b';
function audio(){if(started)return;started=true;AU.mus=snd(MUS_CALM,true,.4*(LSET.mus??1));AU.fire=snd('amb-ohen',true,0);for(const k in AU)AU[k].play().catch(()=>{})}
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

const S={t:0,p:{x:2560,y:1556,f:1,face:-1,wd:0,mv:false,mode:'walk',lk:null,lt:0},cam:900,camY:0,Z:.48,dust:[],thaw:[],msg:null,heat:78,cold:0,fire:[0,0,0],melts:[],lid:0,fog:[],seen:{}};
function say(t,d=3.6){S.msg={t,d,a:0}}
const lit=i=>S.fire[i]>0,litN=()=>S.fire.filter(q=>q>0).length;

// ===== tri zlaté lampy: sú namaľované v dome, každá rozmrazí svoju časť =====
const LAMPS=[{f:2,x:2783,ly:830,n:'lampa v knižnici'},{f:1,x:2834,ly:1340,n:'lampa v lekárni'},{f:3,x:2050,ly:285,n:'veľká lampa v skleníku'}];
const REG=[
  [[[700,528],[3010,528],[3010,1040],[700,1040]]],
  [[[700,1060],[3010,1060],[3180,1240],[3180,1640],[700,1640]],[[60,1640],[3260,1640],[3260,2150],[60,2150]]],
  null]; // posledná lampa rozmrazí zvyšok obrazu
const regPath=i=>{const P=new Path2D();if(!REG[i]){P.rect(0,0,W,H);return P}for(const q of REG[i]){q.forEach((v,j)=>P[j?'lineTo':'moveTo'](v[0],v[1]));P.closePath()}return P};
let HC=null;const hc=()=>{if(!HC&&ok(IMG.mraz)){HC=document.createElement('canvas');HC.width=W;HC.height=H;HC.getContext('2d').drawImage(IMG.mraz,0,0,W,H)}return HC};
function bake(i){const c=hc();if(!c)return;const o0=c.getContext('2d');if(!REG[i]){o0.drawImage(IMG.teplo,0,0,W,H);return}
  const P=REG[i],xs=P.flat().map(v=>v[0]),ys=P.flat().map(v=>v[1]),x=Math.max(0,Math.min(...xs)-20),y=Math.max(0,Math.min(...ys)-20),w=Math.min(W,Math.max(...xs)+20)-x,h=Math.min(H,Math.max(...ys)+20)-y;
  const t=document.createElement('canvas');t.width=w;t.height=h;const o=t.getContext('2d');o.translate(-x,-y);o.filter='blur(12px)';o.fill(regPath(i));o.filter='none';o.globalCompositeOperation='source-in';o.drawImage(IMG.teplo,0,0,W,H);o0.drawImage(t,x,y)}
function updMelt(dt){for(const m of S.melts){m.t+=dt;if(Math.random()<dt*26){const a=Math.random()*6.3,r=m.t/m.d*900;S.fog.push({x:m.x+Math.cos(a)*r,y:m.y+Math.sin(a)*r*.4,vx:0,vy:-30,r:30+Math.random()*40,t:0,l:1.2,c:1})}if(m.t>=m.d){bake(m.i);m.done=1}}S.melts=S.melts.filter(m=>!m.done)}
function drawHouse(){const c=hc();if(!c)return;const Z=S.Z,x=Math.max(0,S.cam-4),y=Math.max(0,S.camY-4),w=Math.min(W-x,VW/Z+8),h=Math.min(H-y,VH/Z+8);g.drawImage(c,x,y,w,h,x,y,w,h);
  for(const m of S.melts){const r=ease(clamp(m.t/m.d,0,1))*2900,P=regPath(m.i);for(const [d,a] of [[0,.4],[90,.6],[180,1]]){if(r-d<=0)continue;g.save();g.beginPath();g.arc(m.x,m.y,r-d,0,7);g.clip();g.clip(P);g.globalAlpha=a;g.drawImage(IMG.teplo,x,y,w,h,x,y,w,h);g.restore()}}}
// časti maľby, ktoré stoja PRED Torom: stĺpy v popredí a zábradlie schodov
const poly=q=>{const P=new Path2D();q.forEach((v,j)=>P[j?'lineTo':'moveTo'](v[0],v[1]));P.closePath();return P};
const PIL=[[2,1597,1645],[2,2218,2268],[1,1600,1645],[1,2219,2269]].map(([f,a,b])=>{const t=f===2?700:1230,c=f===2?1000:1540,e=f===2?1030:1580,k=f===2?4:11;return {f,x:(a+b)/2,P:poly([[a,t],[b,t],[b,c],[b+k,c+6],[b+k,e],[a-k,e],[a-k,c+6],[a,c]])}});
const RAIL=(()=>{const P=new Path2D();P.addPath(poly([[1772,1085],[1790,1085],[1976,1288],[1976,1308],[1966,1306]]));P.addPath(poly([[1967,1262],[1986,1262],[1986,1478],[1967,1478]]));
  for(const x of [1788,1823,1858,1893,1929])P.addPath(poly([[x-5,1100+(x-1788)*1.09],[x+5,1108+(x-1788)*1.09],[x+5,1236+(x-1788)*1.09],[x-5,1226+(x-1788)*1.09]]));return P})();
function front(P){g.save();g.clip(P);drawHouse();g.restore()}
const VE={lampa:[668,962,66,112]};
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
    shadow(TR.x,2056,70,.5);g.clip(P);const w=clamp((S.fire[1]-1)/2,0,1),L=[TR.x-40,LADY[0]-16,80,LADY[1]-LADY[0]+16];g.filter='brightness(.62)';if(w>0)g.drawImage(IMG.rebrik,...L);if(w<1&&ladIce()){g.globalAlpha=1-w;g.drawImage(LADC,...L)}g.restore()}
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
function light(i){const q=LAMPS[i],left=S.p.x<q.x,X=q.x+(left?-54:54);actAt(X,!left,[{ks:REACH,d:.7},{ks:['tor-retiazka-4','tor-retiazka-5'],fps:3,d:.8,on:()=>sfx('pec-zapalenie',.5),end:()=>{S.fire[i]=.01;S.melts.push({i,x:q.x,y:q.ly,t:0,d:3.6})}},{ks:BACKR,d:.5}],()=>{
  say(litN()===3?'Celý dom je zas teplý! Mesiac sa na mňa díva cez sklenenú strechu…':['Knižnica sa rozohriala. Ešte lampa v lekárni a v skleníku.','V lekárni sa rozžiarili fľaštičky a do pivnice prešlo teplo.','Skleník sa zobudil!'][i],4.5)})}
function near(p){if(p.mode!=='walk'||S.act||p.jh)return null;for(let i=0;i<3;i++){const q=LAMPS[i];if(!lit(i)&&q.f===p.f&&Math.abs(q.x-p.x)<95)return {lab:'▼ rozsvietiť lampu',D:()=>light(i),x:q.x}}
  if(p.f===1&&p.x>1960&&p.x<2150)return {lab:Math.abs(p.x-TR.stoj)<100?'▲ hore schodmi · ▼ otvoriť poklop':'▲ hore schodmi',U:()=>stairs(1),D:Math.abs(p.x-TR.stoj)<100?trapDown:null};
  if(p.f===1&&p.x>1760&&p.x<2160)return {lab:'▼ otvoriť poklop',D:trapDown};
  if(p.f===2&&p.x>1660&&p.x<1830)return {lab:'▼ dole schodmi',D:()=>stairs(0)};
  if(p.f===0&&Math.abs(p.x-TR.x)<60)return {lab:'▲ hore cez poklop',U:trapUp};
  const L=linkAt(p,1),K=linkAt(p,-1);if(L)return {lab:'▲ vyliezť do skleníka'};if(K)return {lab:'▼ zliezť dole'};return null}
// svetlá: x, y, polomer, farba, plápolá, ktorá lampa ich rozsvieti
const LIGHTS=[[2783,830,330,'255,175,85',1,0],[1960,700,260,'255,170,85',0,0],[1300,900,300,'255,160,80',0,0],[2834,1340,360,'255,175,85',1,1],[1270,1400,330,'255,140,55',1,1],[1935,1180,260,'255,170,85',0,1],[1220,1800,260,'255,165,80',0,1],[1950,1790,280,'255,165,80',0,1],[740,1950,170,'255,160,70',1,1],[2050,285,460,'255,185,95',1,2]];
const Lon=L=>S.fire[L[5]]>1.2;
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
const FMOON={x:400,y:300,r:140,ph:'plain',t:0,len:14,a:180,sm:0},FMI=[new Image(),new Image()];FMI[0].src='img/dom2l/mesiac-tvar.webp'+V;FMI[1].src='img/dom2l/mesiac-usmev.webp'+V;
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
function updTor(dt){const p=S.p;if(S.act){updAct(dt);return}const ax=(keys.R?1:0)-(keys.L?1:0);
  if(p.mode==='walk'){const n=near(p);if(pressed.D&&n&&n.D){n.D();return}if(pressed.U&&n&&n.U){n.U();return}
    const L=linkAt(p,pressed.U?1:-1);if((pressed.U||pressed.D)&&!p.jh&&L){p.mode='lad';p.lk=L;p.lt=pressed.U?0:1;p.x=pressed.U?L.a.x:L.b.x;p.vx=0;return}
    if(pressed.U&&!p.jh){p.jv=560;p.jh=.01;sfx('s-jump',.3)}
    if(ax)p.face=ax;p.vx=p.vx||0;const tv=ax*300,ac=300/(ax?.1:.09);p.vx+=clamp(tv-p.vx,-ac*dt,ac*dt);p.mv=Math.abs(p.vx)>25;const F=FL[p.f],ox=p.x;p.x=clamp(p.x+p.vx*dt,F.x0,F.x1);if(p.x===F.x0||p.x===F.x1)p.vx=0;const o=p.wd;p.wd+=Math.abs(p.x-ox);p.y=FY(p.f);
    if(p.mv&&Math.floor(o/176)!==Math.floor(p.wd/176))sfx('s-step',.2,.9+Math.random()*.2);if(!p.mv&&!ax)p.wd=0;
    if(p.jh){p.jv-=1700*dt;p.jh=Math.max(0,p.jh+p.jv*dt);if(!p.jh){sfx('s-land',.3);p.jv=0}}
  }else{const L=p.lk,ya=FY(L.a.f),yb=FY(L.b.f),dir=(keys.U?1:0)-(keys.D?1:0);p.lt=clamp(p.lt+dir*dt/((ya-yb)/330),0,1);p.mv=!!dir;p.cl=(p.cl||0)+(dir?dt:0);p.x=lerp(L.a.x,L.b.x,p.lt);p.y=lerp(ya,yb,p.lt);
    if(p.lt>=1&&dir>0){p.mode='walk';p.f=L.b.f;p.y=yb}else if(p.lt<=0&&dir<0){p.mode='walk';p.f=L.a.f;p.y=ya}}}
function update(dt){const clr=()=>{for(const k in pressed)pressed[k]=false};if(pressed.X){location.reload();return}S.t+=dt;for(let i=0;i<3;i++)if(S.fire[i]>0)S.fire[i]+=dt;
  updMelt(dt);updTor(dt);updFog(dt);if(S.msg){S.msg.a+=dt;if(S.msg.a>S.msg.d)S.msg=null}
  S.pulse=Math.max(0,(S.pulse||0)-dt*1.4);const p=S.p;S.br=(S.br??2)-dt;const room=p.f===0?1:p.f===1?1:p.f===2?0:2;if(S.br<0){S.br=2.2;if(!lit(room)&&!S.act)for(let i=0;i<3;i++)S.fog.push({x:p.x+p.face*(22+i*5),y:p.y-146-(p.jh||0),vx:p.face*(24+i*8),vy:-8,r:7+i*3,t:0,l:1})}
  if(started)AU.fire.volume=(lit(1)&&p.f===1?clamp(1-Math.abs(1270-p.x)/900,0,1):0)*.4*(LSET.mute?0:(LSET.sfx??1));
  camera(dt);for(const q of S.dust){q.x+=q.vx*dt+Math.sin(S.t*.7+q.ph)*4*dt;q.y+=q.vy*dt;if(q.y>2100){q.y=60;q.x=60+Math.random()*3700}}clr()}
function camera(dt){const p=S.p,c=S.act&&S.act.cur,px=c?c.x:p.x,py=c?c.y:p.y,vw=VW/S.Z,vh=VH/S.Z;S.la=(S.la??0)+((p.mv?p.face:p.face*.4)*vw*.05-(S.la??0))*Math.min(1,dt*1.4);const tx=vw>=W?(W-vw)/2:clamp(px-vw/2+S.la,0,W-vw),ty=clamp(py-vh*.62,0,H-vh);
  if(S.camSnap||S.t<.1){S.camSnap=0;S.cam=tx;S.camY=ty;S.cvx=S.cvy=0}
  const w=3.4,k=Math.min(dt,.05);for(const [a,v,tg] of [['cam','cvx',tx],['camY','cvy',ty]]){const x=S[a]-tg,vv=S[v]||0,tmp=(vv+w*x)*k;S[v]=(vv-w*tmp)*Math.exp(-w*k);S[a]=tg+(x+tmp)*Math.exp(-w*k)}}
for(let i=0;i<150;i++)S.dust.push({x:60+Math.random()*3700,y:Math.random()*2100,r:1.4+Math.random()*2.2,vx:(Math.random()-.5)*7,vy:6+Math.random()*12,ph:Math.random()*6}); // jemné vločky a prach

// ===== kreslenie =====
const lean=L=>Math.atan2(L.b.x-L.a.x,FY(L.a.f)-FY(L.b.f));
const CLIP={strop:()=>g.rect(1400,1086,800,520),dvere:()=>g.rect(1650,560,600,480),nic:()=>g.rect(0,0,0,0),diera:()=>g.rect(1700,1200,520,372),diera2:()=>{g.rect(1700,1200,520,372);g.rect(1700,1637,520,440)},dole:()=>g.rect(1700,1637,520,440)};
function drawActor(){const p=S.p,c=S.act&&S.act.cur;
  if(c){g.save();if(c.clip){g.beginPath();CLIP[c.clip]();g.clip()}let k=c.k;if(!SPR[setOf('boy',k)].fr[k])k='tor-stoji-1';if(!/rebrik/.test(k)&&c.clip!=='strop'&&!c.clip)shadow(c.x,c.y+2,56,.5);
    litSprite('boy',k,c.x,c.y+4,c.fl,TORK);const f=c.fl?-1:1,low=/truhla/.test(k),up=/retiazka-[2-5]/.test(k),rb=/rebrik/.test(k);drawLamp(c.x+(rb?30:f*(low?58:up?20:26)),c.y+(rb?-92:low?-74:up?-150:-84),Math.sin(S.t*4)*.08,rb?.85:1);g.restore();if(c.clip==='strop')front(RAIL)}
  else{g.save();if(p.mode==='lad'){g.translate(p.x,p.y+4);g.rotate(lean(p.lk));g.translate(-p.x,-p.y-4)}else shadow(p.x,p.y+2,56*(1-Math.min(.5,(p.jh||0)/300)),.5);drawTor(p.x,p.y+4-(p.jh||0),p.face);g.restore()}
  const x=c?c.x:p.x;for(const q of PIL)if(q.f===p.f&&Math.abs(q.x-x)<150&&!(c&&c.clip==='strop'))front(q.P)}
function render(){const Z=S.Z,t=S.t,p=S.p;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#05040a';g.fillRect(0,0,VW,VH);const cx=S.cam,cy=S.camY;g.setTransform(Z,0,0,Z,-cx*Z,-cy*Z);
  drawHouse();drawMoon();drawTrap();drawActor();drawFog();
  g.globalCompositeOperation='lighter';for(const L of LIGHTS){if(!Lon(L))continue;const fl=.9+.08*Math.sin(t*(L[4]?11:5)+L[0])+.05*Math.sin(t*23+L[1]),r=L[2]*fl,gr=g.createRadialGradient(L[0],L[1],0,L[0],L[1],r);gr.addColorStop(0,'rgba('+L[3]+',.2)');gr.addColorStop(1,'rgba('+L[3]+',0)');g.fillStyle=gr;g.fillRect(L[0]-r,L[1]-r,r*2,r*2)}
  for(let i=0;i<3;i++)if(!lit(i)){const q=LAMPS[i],u=.5+.5*Math.sin(t*2.6+i*2),r=70+20*u,gr=g.createRadialGradient(q.x,q.ly,0,q.x,q.ly,r);gr.addColorStop(0,'rgba(255,214,120,'+(.16+.16*u)+')');gr.addColorStop(1,'rgba(255,200,90,0)');g.fillStyle=gr;g.fillRect(q.x-r,q.ly-r,r*2,r*2)}
  for(const q of S.dust){g.fillStyle='rgba(220,230,255,'+.25*(.5+.5*Math.sin(t*1.3+q.ph))+')';g.beginPath();g.arc(q.x,q.y,q.r,0,7);g.fill()}
  g.globalCompositeOperation='source-over';g.setTransform(1,0,0,1,0,0);
  {const gr=g.createRadialGradient(VW/2,VH*.55,VH*.45,VW/2,VH*.55,VH*1.1);gr.addColorStop(0,'rgba(3,2,10,0)');gr.addColorStop(1,'rgba(3,2,10,.45)');g.fillStyle=gr;g.fillRect(0,0,VW,VH)}
  const n=near(p),hint=n?n.lab:'';if(hint){const sx=clamp((p.x-cx)*Z,170,VW-170),sy=Math.max(90,(p.y-215-cy)*Z);g.font='600 20px "EB Garamond",serif';g.textAlign='center';const w=g.measureText(hint).width+28;g.fillStyle='rgba(10,8,20,.7)';g.beginPath();g.roundRect(sx-w/2,sy-23,w,32,16);g.fill();g.fillStyle='#f3e9d2';g.fillText(hint,sx,sy)}
  {const x0=VW-186;g.fillStyle='rgba(10,8,20,.62)';g.beginPath();g.roundRect(x0,10,174,54,27);g.fill();for(let i=0;i<3;i++){const x=x0+36+i*51,on=lit(i);g.save();if(on){const gr=g.createRadialGradient(x,38,0,x,38,30);gr.addColorStop(0,'rgba(255,190,90,.6)');gr.addColorStop(1,'rgba(255,170,60,0)');g.fillStyle=gr;g.fillRect(x-30,8,60,60)}else{g.globalAlpha=.45;g.filter='saturate(.1)'}vec('lampa',x,59,44);g.restore()}}
  if(S.msg){const a=clamp(Math.min(S.msg.a*4,(S.msg.d-S.msg.a)*3),0,1);g.save();g.globalAlpha=a;g.font='600 22px "EB Garamond",serif';g.textAlign='center';const w=Math.min(VW-80,g.measureText(S.msg.t).width+40),yy=(p.y-cy)*Z>VH-150?24:VH-(MOB?160:74);g.fillStyle='rgba(10,8,22,.78)';g.beginPath();g.roundRect(VW/2-w/2,yy,w,44,22);g.fill();g.fillStyle='#f3e9d2';g.fillText(S.msg.t,VW/2,yy+29,w-20);g.restore()}
}
window.LUMI2={S,LAMPS,FM:FMOON,near:()=>near(S.p),update,render,light,tp(f,x){S.p.f=f;S.p.x=x;S.p.y=FY(f);S.p.mode='walk';S.camSnap=1}};
say('Všetko je tu z ľadu… Keby som rozsvietil tie tri veľké lampy!',5.5);
let last=performance.now();
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;if(!window.LUMI2.stop){update(dt);render()}requestAnimationFrame(loop)}
requestAnimationFrame(loop);
})();
