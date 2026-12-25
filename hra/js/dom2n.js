// LUMI 2 – Dom 2: Dom Mrazivej panej (rez domu s hĺbkou, maľba ElevenLabs)
// Systém: Tor nesie v lampáši chladnúci uhlík. Tri ohne rozmrazia dom, šteňa Búrka prelezie, kam Tor nemôže.
// Mrazivá pani chodí na návštevy, cíti teplo a bojí sa ohňa. Skrýše, okolo ktorých prejde, zamrznú.
(()=>{
const cv=document.getElementById('c'),VH=720;let g=cv.getContext('2d');let VW=1280;
// na celú obrazovku: šírka plátna podľa pomeru strán displeja (bez čiernych pásov a bez deformácie)
function fit(){const a=innerWidth/innerHeight;VW=Math.round(Math.max(900,Math.min(1800,VH*a)));if(cv.width!==VW)cv.width=VW;cv.height=VH;
  const s=Math.min(innerWidth/VW,innerHeight/VH);cv.style.width=Math.round(VW*s)+'px';cv.style.height=Math.round(VH*s)+'px'}
addEventListener('resize',fit);fit();
function goFull(){const d=document;if(d.fullscreenElement||d.webkitFullscreenElement)return;const el=d.documentElement;try{const r=(el.requestFullscreen||el.webkitRequestFullscreen).call(el);if(r&&r.then)r.then(()=>{try{screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}).catch(()=>{})}catch(e){}}
const MOB=matchMedia('(pointer:coarse)').matches;
const T2=document.getElementById('touch2');if(T2)T2.style.visibility='visible';
const V='?v=2501b';
const IMG={};const im=(k,s)=>{IMG[k]=new Image();IMG[k].src=s+V};
for(const k of ['dom','mraz','pani','veci','truhla'])im(k,'img/dom2n/'+k+'.webp');
for(const k of ['zivot-on','zivot-off'])im(k,'img/dom1n/'+k+'.webp');im('zosit','img/dom2n/zosit.webp');
im('rebrik','img/prostredie/rebrik-drevo.webp');im('ulomok','img/efekty/ulomok.webp');im('ulik','img/efekty/ulomok-ikona.webp');
im('ik-zosit','img/dom1/ikona-zosit.webp');
im('ohen','img/dom1/krb-ohen.webp');im('kost','img/dom2/velka-kost.webp');im('sp-burka','img/dom2/spomienka-burka.webp');im('sp-teplo','img/dom2/spomienka-teplo.webp');
const ok=i=>i&&i.complete&&i.naturalWidth>0;
if(typeof SPR!=='undefined'){SPR.tor21={img:'img/tor21.webp?v=2302p',s:.5,fr:{"tor-krci-1":[0,0,101,345,-51,-344],"tor-krci-2":[103,0,101,344,-51,-343],"tor-krci-3":[206,0,129,303,-65,-302],"tor-krci-4":[337,0,153,248,-77,-247],"tor-krci-5":[492,0,159,216,-80,-215],"tor-krci-6":[653,0,162,195,-82,-194],"tor-krci-7":[817,0,157,185,-79,-184],"tor-krci-8":[976,0,155,180,-78,-179],"tor-skryty-1":[1133,0,154,179,-78,-178],"tor-skryty-2":[1289,0,156,177,-79,-176],"tor-skryty-3":[1447,0,154,178,-78,-177],"tor-skryty-4":[1603,0,158,195,-80,-194],"tor-skryty-5":[1763,0,150,200,-76,-199],"tor-skryty-6":[1915,0,145,204,-73,-203],"tor-skryty-7":[2062,0,144,204,-73,-203],"tor-skryty-8":[2208,0,156,191,-79,-190],"tor-vlieza-1":[2366,0,101,346,-51,-345],"tor-vlieza-2":[2469,0,160,302,-81,-301],"tor-vlieza-3":[2631,0,121,255,-61,-254],"tor-vlieza-4":[2754,0,119,261,-60,-260],"tor-vlieza-5":[2875,0,121,261,-61,-260],"tor-vlieza-6":[2998,0,135,262,-68,-261],"tor-vlieza-7":[3135,0,213,224,-107,-223],"tor-vlieza-8":[3350,0,291,183,-146,-182],"tor-vlieza-9":[3643,0,314,177,-158,-176],"tor-vlieza-10":[0,348,287,167,-144,-166],"tor-vlieza-11":[289,348,266,124,-134,-123],"tor-vlieza-12":[557,348,256,100,-129,-99],"tor-vylieza-1":[815,348,258,102,-130,-101],"tor-vylieza-2":[1075,348,265,124,-133,-123],"tor-vylieza-3":[1342,348,257,158,-129,-157],"tor-vylieza-4":[1601,348,270,197,-136,-196],"tor-vylieza-5":[1873,348,303,202,-152,-201],"tor-vylieza-6":[2178,348,272,198,-137,-197],"tor-vylieza-7":[2452,348,224,265,-113,-264],"tor-vylieza-8":[2678,348,176,299,-89,-298],"tor-vylieza-9":[2856,348,120,342,-61,-341],"tor-vylieza-10":[2978,348,100,346,-51,-345]}};SPR.tik21={img:'img/tik21.webp?v=2302p',s:.5,fr:{"tik-cupita-1":[0,0,124,403,-62,-401],"tik-cupita-2":[126,0,159,392,-79,-390],"tik-cupita-3":[287,0,151,400,-75,-398],"tik-cupita-4":[440,0,128,404,-64,-402],"tik-cupita-5":[570,0,156,399,-78,-397],"tik-cupita-6":[728,0,130,399,-65,-397],"tik-cupita-7":[860,0,150,394,-75,-392],"tik-cupita-8":[1012,0,150,401,-75,-399],"tik-cupita-9":[1164,0,124,403,-62,-401],"tik-cupita-10":[1290,0,127,403,-63,-401],"tik-cupita-11":[1419,0,166,395,-83,-393],"tik-cupita-12":[1587,0,127,397,-63,-395],"tik-cupita-13":[1716,0,158,392,-79,-390],"tik-cupita-14":[1876,0,128,404,-64,-402],"tik-cupita-15":[2006,0,160,399,-80,-397],"tik-cupita-16":[2168,0,151,396,-75,-394],"tik-rychlo-1":[2321,0,189,399,-94,-397],"tik-rychlo-2":[2512,0,224,390,-112,-388],"tik-rychlo-3":[2738,0,192,388,-96,-386],"tik-rychlo-4":[2932,0,187,397,-93,-395],"tik-rychlo-5":[3121,0,207,392,-103,-390],"tik-rychlo-6":[3330,0,244,383,-122,-381],"tik-rychlo-7":[3576,0,227,386,-113,-384],"tik-rychlo-8":[3805,0,191,397,-95,-395],"tik-rychlo-9":[0,406,191,389,-95,-387],"tik-rychlo-10":[193,406,220,393,-110,-391],"tik-rychlo-11":[415,406,246,387,-123,-385],"tik-rychlo-12":[663,406,223,387,-111,-385]}}}
if(typeof SPR!=='undefined'){SPR.tor22={img:'img/tor22.webp?v=2302y',s:.5,fr:{"tor-paka-1":[0,0,100,346,-51,-345],"tor-paka-2":[102,0,119,344,-60,-343],"tor-paka-3":[223,0,154,340,-78,-339],"tor-paka-4":[379,0,234,333,-118,-332],"tor-paka-5":[615,0,232,333,-117,-332],"tor-paka-6":[849,0,192,339,-97,-338],"tor-paka-7":[1043,0,187,320,-94,-319],"tor-paka-8":[1232,0,189,316,-95,-315],"tor-paka-9":[1423,0,185,323,-93,-322],"tor-paka-10":[1610,0,190,314,-96,-313],"tor-ventil-1":[1802,0,171,345,-86,-344],"tor-ventil-2":[1975,0,169,345,-85,-344],"tor-ventil-3":[2146,0,177,346,-89,-345],"tor-ventil-4":[2325,0,155,346,-78,-345],"tor-ventil-5":[2482,0,147,346,-74,-345],"tor-ventil-6":[2631,0,144,341,-73,-340],"tor-ventil-7":[2777,0,161,336,-81,-335],"tor-ventil-8":[2940,0,153,334,-77,-333],"tor-ventil-9":[3095,0,162,335,-82,-334],"tor-ventil-10":[3259,0,140,339,-71,-338],"tor-ventil-11":[3401,0,159,341,-80,-340],"tor-ventil-12":[3562,0,174,342,-88,-341],"tor-studna-1":[3738,0,141,385,-71,-384],"tor-studna-2":[3881,0,145,385,-73,-384],"tor-studna-3":[0,387,161,385,-81,-384],"tor-studna-4":[163,387,187,385,-94,-384],"tor-studna-5":[352,387,175,385,-88,-384],"tor-studna-6":[529,387,162,385,-83,-384],"tor-studna-7":[693,387,157,385,-79,-384],"tor-studna-8":[852,387,141,385,-71,-384],"tor-studna-9":[995,387,154,385,-78,-384],"tor-studna-10":[1151,387,173,385,-87,-384],"tor-studna-11":[1326,387,175,385,-89,-384],"tor-studna-12":[1503,387,160,385,-82,-384],"tor-retiazka-1":[1665,387,100,346,-51,-345],"tor-retiazka-2":[1767,387,180,348,-91,-347],"tor-retiazka-3":[1949,387,112,385,-57,-384],"tor-retiazka-4":[2063,387,109,385,-55,-384],"tor-retiazka-5":[2174,387,111,385,-56,-384],"tor-retiazka-6":[2287,387,145,324,-73,-323],"tor-retiazka-7":[2434,387,112,254,-57,-253],"tor-retiazka-8":[2548,387,116,253,-59,-252],"tor-retiazka-9":[2666,387,107,333,-54,-332],"tor-retiazka-10":[2775,387,101,345,-51,-344],"tor-truhla-1":[2878,387,100,346,-51,-345],"tor-truhla-2":[2980,387,101,340,-51,-339],"tor-truhla-3":[3083,387,195,285,-98,-284],"tor-truhla-4":[3280,387,196,265,-99,-264],"tor-truhla-5":[3478,387,225,261,-113,-260],"tor-truhla-6":[3705,387,223,259,-112,-258],"tor-truhla-7":[0,774,228,285,-115,-284],"tor-truhla-8":[230,774,163,320,-82,-319],"tor-truhla-9":[395,774,203,317,-102,-316],"tor-truhla-10":[600,774,211,315,-106,-314],"tor-dviha-1":[813,774,100,346,-51,-345],"tor-dviha-2":[915,774,113,342,-57,-341],"tor-dviha-3":[1030,774,176,276,-89,-275],"tor-dviha-4":[1208,774,187,247,-94,-246],"tor-dviha-5":[1397,774,171,290,-86,-289],"tor-dviha-6":[1570,774,115,345,-58,-344],"tor-dviha-7":[1687,774,101,347,-51,-346],"tor-dviha-8":[1790,774,98,347,-50,-346],"tor-leze-1":[1890,774,100,346,-51,-346],"tor-leze-2":[1992,774,163,347,-82,-347],"tor-leze-3":[2157,774,192,350,-97,-350],"tor-leze-4":[2351,774,178,336,-90,-336],"tor-leze-5":[2531,774,170,332,-86,-332],"tor-leze-6":[2703,774,183,289,-92,-289],"tor-leze-7":[2888,774,209,218,-105,-218],"tor-leze-8":[3099,774,196,195,-99,-195],"tor-leze-9":[3297,774,174,204,-88,-204],"tor-leze-10":[3473,774,161,217,-81,-217],"tor-zoskok-1":[3636,774,160,218,-81,-218],"tor-zoskok-2":[3798,774,224,334,-113,-334],"tor-zoskok-3":[0,1126,247,301,-124,-301],"tor-zoskok-4":[249,1126,177,291,-89,-291],"tor-zoskok-5":[428,1126,178,213,-90,-213],"tor-zoskok-6":[608,1126,167,294,-84,-294],"tor-zoskok-7":[777,1126,102,349,-51,-349],"tor-zoskok-8":[881,1126,100,346,-51,-346],"tor-chyteny-1":[983,1126,124,311,-63,-310],"tor-chyteny-2":[1109,1126,188,343,-95,-342],"tor-chyteny-3":[1299,1126,128,358,-65,-357],"tor-chyteny-4":[1429,1126,115,373,-58,-372],"tor-chyteny-5":[1546,1126,245,317,-123,-316],"tor-chyteny-6":[1793,1126,197,348,-99,-347],"tor-chyteny-7":[1992,1126,269,363,-135,-362],"tor-chyteny-8":[2263,1126,202,367,-102,-366],"tor-zapostel-1":[2467,1126,101,343,-51,-342],"tor-zapostel-2":[2570,1126,122,316,-62,-315],"tor-zapostel-3":[2694,1126,197,261,-99,-260],"tor-zapostel-4":[2893,1126,230,228,-116,-227],"tor-zapostel-5":[3125,1126,229,218,-115,-217],"tor-zapostel-6":[3356,1126,229,218,-115,-217],"tor-zapostel-7":[3587,1126,229,210,-115,-209],"tor-zapostel-8":[3818,1126,229,200,-115,-199],"tor-zapostel-9":[0,1501,229,194,-115,-193],"tor-zapostel-10":[231,1501,229,194,-115,-193],"tor-plazi-1":[462,1501,314,177,-158,-176],"tor-plazi-2":[778,1501,279,174,-140,-173],"tor-plazi-3":[1059,1501,291,173,-146,-172],"tor-plazi-4":[1352,1501,308,180,-155,-179],"tor-plazi-5":[1662,1501,307,173,-154,-172],"tor-plazi-6":[1971,1501,291,172,-146,-171],"tor-plazi-7":[2264,1501,300,175,-151,-174],"tor-plazi-8":[2566,1501,318,177,-160,-176],"tor-plazi-9":[2886,1501,286,174,-144,-173],"tor-plazi-10":[3174,1501,291,172,-146,-171],"tor-plazi-11":[3467,1501,291,175,-146,-174],"tor-plazi-12":[3760,1501,303,180,-152,-179]}};SPR.tik22={img:'img/tik22.webp?v=2302v',s:.5,fr:{"tik-hlada-1":[0,0,125,403,-62,-401],"tik-hlada-2":[127,0,169,400,-84,-398],"tik-hlada-3":[298,0,221,340,-110,-338],"tik-hlada-4":[521,0,251,302,-125,-300],"tik-hlada-5":[774,0,249,303,-124,-301],"tik-hlada-6":[1025,0,276,305,-138,-303],"tik-hlada-7":[1303,0,288,305,-144,-303],"tik-hlada-8":[1593,0,280,317,-141,-315],"tik-hlada-9":[1875,0,209,375,-104,-373],"tik-hlada-10":[2086,0,172,402,-86,-400],"tik-hlada-11":[2260,0,163,403,-82,-401],"tik-hlada-12":[2425,0,163,403,-81,-401],"tik-pocuva-1":[2590,0,125,403,-62,-401],"tik-pocuva-2":[2717,0,129,414,-64,-412],"tik-pocuva-3":[2848,0,169,409,-84,-407],"tik-pocuva-4":[3019,0,174,421,-87,-419],"tik-pocuva-5":[3195,0,157,439,-78,-437],"tik-pocuva-6":[3354,0,182,439,-91,-437],"tik-pocuva-7":[3538,0,168,439,-84,-437],"tik-pocuva-8":[3708,0,175,439,-87,-437],"tik-hore-1":[3885,0,125,403,-62,-401],"tik-hore-2":[0,441,151,396,-75,-394],"tik-hore-3":[153,441,167,372,-83,-370],"tik-hore-4":[322,441,232,374,-116,-372],"tik-hore-5":[556,441,213,439,-106,-437],"tik-hore-6":[771,441,190,439,-95,-437],"tik-hore-7":[963,441,155,438,-77,-436],"tik-hore-8":[1120,441,155,438,-77,-436],"tik-stahuje-1":[1277,441,125,403,-62,-401],"tik-stahuje-2":[1404,441,273,405,-136,-403],"tik-stahuje-3":[1679,441,234,424,-117,-422],"tik-stahuje-4":[1915,441,226,431,-113,-429],"tik-stahuje-5":[2143,441,225,432,-112,-430],"tik-stahuje-6":[2370,441,185,439,-93,-437],"tik-stahuje-7":[2557,441,274,357,-137,-355],"tik-stahuje-8":[2833,441,199,337,-99,-335],"tik-vzdava-1":[3034,441,125,403,-62,-401],"tik-vzdava-2":[3161,441,147,384,-73,-382],"tik-vzdava-3":[3310,441,159,375,-79,-373],"tik-vzdava-4":[3471,441,150,398,-75,-396],"tik-vzdava-5":[3623,441,185,376,-92,-374],"tik-vzdava-6":[3810,441,145,400,-73,-398],"tik-vzdava-7":[0,882,180,397,-90,-395],"tik-vzdava-8":[182,882,164,399,-82,-397],"tik-vzdava-9":[348,882,200,397,-100,-395],"tik-vzdava-10":[550,882,216,394,-108,-392]}};SPR.drob={img:'img/drobnosti.webp?v=2302v',s:.5,fr:{"kaca-1":[0,0,70,117,-35,-61],"kaca-2":[72,0,71,117,-36,-61],"kaca-3":[145,0,71,118,-36,-61],"kaca-4":[218,0,70,118,-35,-61],"kaca-5":[290,0,70,118,-35,-61],"kaca-6":[362,0,70,118,-35,-61],"kaca-7":[434,0,70,117,-35,-61],"kaca-8":[506,0,70,117,-35,-61],"lopta-1":[578,0,116,114,-58,-57],"lopta-2":[696,0,116,114,-58,-57],"lopta-3":[814,0,116,113,-59,-56],"lopta-4":[932,0,116,113,-59,-56],"lopta-5":[1050,0,116,114,-59,-57],"lopta-6":[1168,0,116,113,-59,-57],"lopta-7":[1286,0,115,113,-58,-57],"lopta-8":[1403,0,116,113,-58,-57],"mys-1":[1521,0,113,86,-55,-29],"mys-2":[1636,0,112,87,-54,-30],"mys-3":[1750,0,110,88,-52,-31],"mys-4":[1862,0,110,88,-53,-31],"mys-5":[1974,0,114,87,-57,-30],"mys-6":[2090,0,117,85,-59,-30],"mys-7":[2209,0,110,87,-53,-31],"mys-8":[2321,0,109,87,-52,-31],"klucik-1":[2432,0,65,118,-31,-59],"klucik-2":[2499,0,55,118,-26,-59],"klucik-3":[2556,0,37,117,-18,-59],"klucik-4":[2595,0,34,117,-18,-59],"klucik-5":[2631,0,36,116,-18,-58],"klucik-6":[2669,0,51,116,-27,-58],"klucik-7":[2722,0,62,116,-32,-58],"klucik-8":[2786,0,67,116,-34,-58],"kvtak-1":[2855,0,98,99,-50,-42],"kvtak-2":[2955,0,118,90,-59,-43],"kvtak-3":[3075,0,117,81,-58,-36],"kvtak-4":[3194,0,115,83,-58,-37],"kvtak-5":[3311,0,115,84,-58,-37],"kvtak-6":[3428,0,116,83,-59,-37],"kvtak-7":[3546,0,113,86,-58,-38],"kvtak-8":[3661,0,101,97,-54,-41]}}}
function setOf(set,key){if(typeof SPR==='undefined')return set;if(set==='boy'&&SPR.tor21&&SPR.tor21.fr[key])return 'tor21';if(set==='boy'&&SPR.tor22&&SPR.tor22.fr[key])return 'tor22';if(set==='tik2'&&SPR.tik22&&SPR.tik22.fr[key])return 'tik22';if(set==='tik2'&&SPR.tik21&&SPR.tik21.fr[key])return 'tik21';return set}
for(const q of ['boy','tor21','tor22','kost','premena','burka'])if(typeof SPR!=='undefined'&&SPR[q])sprReady(q); // nech sú snímky pripravené skôr, než ich treba
const W=3840,H=2160;
// ===== podlahy (y čiary chôdze v pixeloch maľby) =====
const FL=[{n:'podzemie',y:2012,x0:1592,x1:2232},{n:'prízemie',y:1588,x0:620,x1:3220},{n:'poschodie',y:972,x0:1390,x1:3220},{n:'holubník',y:456,x0:1420,x1:2980}];
const FY=(f,x)=>FL[f].y;
const LINKS=[
  {k:'lad',a:{f:1,x:1640},b:{f:2,x:1800}},   // dvor so studňou → senník
  {k:'lad',a:{f:1,x:2850},b:{f:2,x:2890}},   // psia sála → izba psiara
  {k:'lad',a:{f:2,x:1930},b:{f:3,x:2060}}];  // senník → holubník
const TORK=1.22,TORH=172;
const keys={},pressed={};
const MAP={ArrowLeft:'L',KeyA:'L',ArrowRight:'R',KeyD:'R',ArrowUp:'U',KeyW:'U',ArrowDown:'D',KeyS:'D',KeyE:'D',Space:'U',Escape:'X'};
let AC=null,started=false;const AU={};
function snd(n,loop,vol){const a=new Audio('snd/'+n+'.mp3');a.loop=!!loop;a.volume=vol||0;return a}
const MUS_CALM='hudba-dom1n-temna-b',MUS_CHASE='hudba-dom1n-nahanacka2';
function audio(){if(started)return;started=true;AU.mus=snd(MUS_CALM,true,.4*(LSET.mus??1));AU.chase=snd(MUS_CHASE,true,0);AU.fire=snd('amb-ohen',true,0);for(const k in AU)AU[k].play().catch(()=>{})}
const kd=k=>{if(!keys[k])pressed[k]=true;keys[k]=true;audio()},ku=k=>{keys[k]=false};
addEventListener('keydown',e=>{if(e.code==='KeyZ'&&!S.note&&!S.cut){openNote();return}const k=MAP[e.code];if(k){kd(k);e.preventDefault()}});
addEventListener('keyup',e=>{const k=MAP[e.code];if(k)ku(k)});
for(const b of document.querySelectorAll('#touch button,#touch2 button')){const k=MAP[b.dataset.k];
  b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);b.classList.add('on');kd(k);if(MOB)goFull()});
  for(const ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,()=>{b.classList.remove('on');ku(k)})}
cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*VW/r.width,y=(e.clientY-r.top)*VH/r.height;
  audio();if(MOB)goFull();if(S.note){if(S.note.a>.4)S.note=null;return}if(S.cut){pressed.D=true;return}if(x>60+hudX()&&x<125+hudX()&&y<72)openNote()});
const SFX={};function sfxSeg(n,t0,dur,vol=.4,rate=1){if(!started||LSET.mute)return;let a=SFX[n];if(!a)a=SFX[n]=new Audio('snd/'+n+'.mp3');const c=a.cloneNode();c.volume=Math.min(1,vol*(LSET.sfx??1));c.playbackRate=rate;try{c.currentTime=t0}catch(e){}c.play().catch(()=>{});setTimeout(()=>{c.pause()},dur*1000/rate)}
function sfx(n,vol=.4,rate=1){if(!started||LSET.mute)return;let a=SFX[n];if(!a)a=SFX[n]=new Audio('snd/'+n+'.mp3');const c=a.cloneNode();c.volume=Math.min(1,vol*(LSET.sfx??1));c.playbackRate=rate;c.play().catch(()=>{})}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u,ease=u=>u*u*(3-2*u);

const S={t:0,p:{x:1790,y:456,f:3,face:1,wd:0,mv:false,mode:'walk',lk:null,lt:0},cam:900,camY:0,Z:.95,flash:0,dust:[],lives:3,shards:[],thaw:[],msg:null,hs:{t:4,flip:false},end:0,chase:0,
  hold:null,seen:{},heat:78,cold:0,fire:[0,0,0],melts:[],well:0,chest:0,got:{},fin:0,skel:false,gate:0,fog:[],ctl:null,look:null,hurt:0,cp:null,frost:0};
const SHARDS=[{f:0,x:1120},{f:2,x:2330},{f:3,x:2940}]; // prvý zoberie Búrka v jaskyni, dva sú zamrznuté v ľade
function say(t,d=3.6){S.msg={t,d,a:0}}
const once=(k,t,d)=>{if(!S.seen[k]){S.seen[k]=1;say(t,d);return true}return false};
const lit=i=>S.fire[i]>0,litN=()=>S.fire.filter(q=>q>0).length;

// ===== atlas namaľovaných vecí (nastroje/dom2n-pani.py), 1,5 px atlasu = 1 px domu =====
const VE={"pec2":[0,0,372,958],"pec2-z":[376,0,372,958],"pec1":[752,0,278,852],"pec1-z":[1034,0,278,852],"kotol":[1316,0,400,438],"kotol-z":[0,962,400,438],"lad":[404,962,215,190],"cencul":[623,962,41,120],"lampa":[668,962,66,112],"sneh":[738,962,209,110],"seno":[951,962,87,96],"uhlie":[1042,962,90,96],"hv0":[1136,962,80,80],"hv1":[1220,962,80,80],"hv2":[1304,962,80,80],"hv3":[1388,962,80,80],"poleno":[1472,962,107,72]};
function vec(n,x,y,h,o={}){const q=VE[n],i=IMG.veci;if(!ok(i))return;const w=(o.w??q[2]/q[3]*h);g.save();g.globalAlpha*=o.a??1;g.translate(x,y);if(o.r)g.rotate(o.r);if(o.fl)g.scale(-1,1);g.drawImage(i,q[0],q[1],q[2],q[3],-w*(o.ax??.5),-h*(o.ay??1),w,h);g.restore()}
const ITEMS={seno:{n:'suché seno',h:58,info:'Suché seno! Tým sa rozhorí pec u psiara, tu vpravo.'},poleno:{n:'brezové poleno',h:42,info:'Búrka priniesol poleno! Patrí do zelenej pece v psej sále.'},uhlie:{n:'vedierko uhlia',h:52,info:'Búrka dotiahol uhlie! Teraz zapáliť kotol.'}};

// ===== tri ohne: každý rozmrazí svoju časť domu =====
// op = otvor ohniska v atlase, ceil = strop izby (rúra ide doň)
const STOVES=[{k:'pec1',f:2,x:3060,b:952,ceil:546,need:'seno',op:[106,190,662,750],n:'pec psiara'},{k:'pec2',f:1,x:2975,b:1500,ceil:1054,need:'poleno',op:[74,170,776,868],n:'zelená pec'},{k:'kotol',f:0,x:1700,b:1988,ceil:1690,need:'uhlie',op:[62,132,200,268],n:'kotol'}];
const GATEP=[[3076,1112],[3270,1180],[3270,1592],[3076,1520]];
const REG=[
  [[[1296,520],[3344,520],[3344,1012],[1296,1012]],[[1330,478],[1960,0],[2420,0],[3240,478]]],
  [[[470,1036],[1514,1036],[1514,1650],[470,1650]],[[2272,1036],[3330,1036],[3330,1650],[2272,1650]],GATEP],
  [[[1514,1036],[2272,1036],[2272,1650],[1514,1650]],[[590,1662],[3230,1662],[3230,2062],[590,2062]]],
  [GATEP],
  [[[1770,1250],[2020,1250],[2060,1372],[2034,1384],[2032,1480],[1980,1506],[1900,1516],[1812,1506],[1766,1472],[1758,1384],[1746,1330]]]];
const regPath=i=>{const P=new Path2D();for(const q of REG[i]){q.forEach((v,j)=>P[j?'lineTo':'moveTo'](v[0],v[1]));P.closePath()}return P};
let HC=null;const hc=()=>{if(!HC&&ok(IMG.mraz)){HC=document.createElement('canvas');HC.width=W;HC.height=H;HC.getContext('2d').drawImage(IMG.mraz,0,0)}return HC};
function melt(i,x,y,d=3.4){S.melts.push({i,x,y,t:0,d})}
function bake(m){const c=hc();if(!c||!ok(IMG.dom))return;const P=REG[m.i],xs=P.flat().map(v=>v[0]),ys=P.flat().map(v=>v[1]),x=Math.max(0,Math.min(...xs)-20),y=Math.max(0,Math.min(...ys)-20),w=Math.min(W,Math.max(...xs)+20)-x,h=Math.min(H,Math.max(...ys)+20)-y;
  const t=document.createElement('canvas');t.width=w;t.height=h;const o=t.getContext('2d');o.translate(-x,-y);o.filter='blur(16px)';o.fill(regPath(m.i),'evenodd');o.filter='none';o.globalCompositeOperation='source-in';o.drawImage(IMG.dom,0,0);c.getContext('2d').drawImage(t,x,y);for(const k in PATCH)delete PATCH[k]}
function updMelt(dt){for(const m of S.melts){m.t+=dt;if(Math.random()<dt*26){const a=Math.random()*6.3,r=m.t/m.d*900;S.fog.push({x:m.x+Math.cos(a)*r,y:m.y+Math.sin(a)*r*.4,vx:0,vy:-30,r:30+Math.random()*40,t:0,l:1.2,c:1})}if(m.t>=m.d){bake(m);m.done=1}}S.melts=S.melts.filter(m=>!m.done)}
function drawHouse(){const c=hc();if(!c)return;const Z=S.Z,x=Math.max(0,S.cam-4),y=Math.max(0,S.camY-4),w=Math.min(W-x,VW/Z+8),h=Math.min(H-y,VH/Z+8);g.drawImage(c,x,y,w,h,x,y,w,h);
  for(const m of S.melts){const r=ease(clamp(m.t/m.d,0,1))*2100,P=regPath(m.i);for(const [d,a] of [[0,.4],[70,.6],[140,1]]){if(r-d<=0)continue;g.save();g.beginPath();g.arc(m.x,m.y,r-d,0,7);g.clip();g.clip(P,'evenodd');g.globalAlpha=a;g.drawImage(IMG.dom,x,y,w,h,x,y,w,h);g.restore()}}}
const stoveSafe=(f,x,r=230)=>STOVES.some((q,i)=>lit(i)&&q.f===f&&Math.abs(q.x-x)<r);
function drawStove(q,i){const on=lit(i),a=VE[q.k],w=a[2]/1.5,h0=a[3]/1.5,top=Math.max(q.ceil,q.b-h0),cut=(top-(q.b-h0))*1.5,x=q.x-w/2;if(!ok(IMG.veci))return;shadow(q.x,q.b-4,w*.62,.55);
  const dr=n=>{const v=VE[n];g.drawImage(IMG.veci,v[0],v[1]+cut,v[2],v[3]-cut,x,top,w,q.b-top)};
  const u=on?clamp(S.fire[i]/2.6,0,1):0;if(u<1)dr(q.k+'-z');if(u>0){g.save();g.globalAlpha=u;dr(q.k);g.restore()}
  fuel(q,i,x,h0);
  if(on){const o=q.op,ox=x+o[0]/1.5,oy=q.b-h0+o[2]/1.5,ow=(o[1]-o[0])/1.5,oh=(o[3]-o[2])/1.5,fl=.85+.1*Math.sin(S.t*11+i)+.05*Math.sin(S.t*27),k=ease(clamp(S.fire[i]/1.2,0,1));
    if(ok(IMG.ohen)){g.save();g.beginPath();g.roundRect(ox,oy,ow,oh,[ow*.45,ow*.45,3,3]);g.clip();const bg=g.createRadialGradient(ox+ow/2,oy+oh,2,ox+ow/2,oy+oh,oh*1.2);bg.addColorStop(0,'rgba(255,120,30,'+.95*k*fl+')');bg.addColorStop(.5,'rgba(170,45,10,'+.85*k+')');bg.addColorStop(1,'rgba(40,10,6,'+.8*k+')');g.fillStyle=bg;g.fillRect(ox,oy,ow,oh);g.globalAlpha=k;for(const [d,m,z] of [[0,-.24,.86],[3,.24,.8],[5,0,1.1]]){const n=(Math.floor(S.t*10)+d)%8,hh=oh*1.05*z*k,ww=ow*.95*z;g.drawImage(IMG.ohen,n*183+38,14,130,172,ox+ow*(.5+m)-ww/2,oy+oh-hh+3,ww,hh)}g.restore()}
    g.save();g.globalCompositeOperation='lighter';const cx=ox+ow/2,cy=oy+oh/2,R=270*fl*k,gr=g.createRadialGradient(cx,cy,0,cx,cy,R);gr.addColorStop(0,'rgba(255,165,70,.34)');gr.addColorStop(.35,'rgba(255,130,45,.15)');gr.addColorStop(1,'rgba(255,110,30,0)');g.fillStyle=gr;g.fillRect(cx-R,cy-R,R*2,R*2);g.restore();
    if(Math.random()<.10)S.fog.push({x:ox+Math.random()*ow,y:oy+oh*.4,vx:(Math.random()-.5)*26,vy:-50-Math.random()*40,r:2,t:0,l:.9,c:2})}}

// palivo leží v ohnisku, kým ho plamene nepohltia; S.put je tá istá vec na ceste z Torových rúk
const FUEL=[null,null,null];
function fuel(q,i,x,h0){if(!FUEL[i])return;const o=q.op,w=(o[1]-o[0])/1.5,h=(o[3]-o[2])/1.5,a=1-clamp((S.fire[i]-.9)/1.4,0,1);if(a<=0)return;g.save();g.beginPath();g.roundRect(x+o[0]/1.5,q.b-h0+o[2]/1.5,w,h,[w*.45,w*.45,3,3]);g.clip();g.filter='brightness(.72)';vec(FUEL[i],x+(o[0]+o[1])/3,q.b-h0+o[3]/1.5+2,h*FK[FUEL[i]],{a});g.restore()}
const FK={seno:.74,poleno:.5,uhlie:.66};
function drawPut(){const v=S.put;if(!v)return;const q=STOVES[v.i],a=VE[q.k],o=q.op,x=q.x-a[2]/3+(o[0]+o[1])/3,y=q.b-a[3]/1.5+o[3]/1.5,h=(o[3]-o[2])/1.5*FK[v.k],k=ease(v.u);vec(v.k,lerp(v.x+44,x,k),lerp(FY(q.f)-58,y,k)-Math.sin(k*Math.PI)*14,lerp(ITEMS[v.k].h,h,k))}

// ===== teplo v lampáši =====
function useHeat(n){if(S.heat<n+3){sfx('s-wrong',.35);say(litN()?'Uhlík v lampáši je slabý. Najprv sa zohrejem pri peci.':'Uhlík v lampáši už skoro vyhasol!',3);return false}return true}
const spend=n=>{S.heat=Math.max(0,S.heat-n);S.pulse=1};
function updHeat(dt){const p=S.p;S.pulse=Math.max(0,(S.pulse||0)-dt*1.4);if(S.skel||S.death||S.flash>0)return;const c=S.act&&S.act.cur;
  if(stoveSafe(pFloor(),p.x,170)&&!c){S.heat=Math.min(100,S.heat+36*dt);S.cold=Math.max(0,S.cold-dt*4)}
  else{let r=1.05;if(p.hide)r=B.joined?1.2:2;if(P.a>.5&&P.f===pFloor()&&Math.abs(P.x-p.x)<480)r+=p.hide?.35:1.1;if(p.f===0)r=.8;if(S.ctl)r=.35;S.heat=Math.max(0,S.heat-r*dt)}
  if(S.heat<25&&!S.seen.low&&S.t>5){S.seen.low=1;say(litN()?'Lampáš chladne! Rýchlo k peci.':'Lampáš chladne! Musím zapáliť pec, kým uhlík nevyhasne.',3.5)}
  if(S.heat<=0){if(!S.cold)say('Lampáš vyhasol… mrznem!',3);S.cold+=dt;if(S.cold>9)die('mraz')}else S.cold=Math.max(0,S.cold-dt*2)}

// ===== animované akcie Tora =====
function playAct(steps,done){S.act={steps,i:0,t:0,done,cur:null};S.p.mv=false;S.p.vx=0;const s=steps[0];if(s.on)s.on();S.act.cur=s.f(0)}
function updAct(dt){const a=S.act;if(!a)return false;const s=a.steps[a.i];a.t+=dt;const u=Math.min(1,a.t/s.d);a.cur=s.f(u);const p=S.p;p.x=a.cur.x;
  if(a.t>=s.d){if(s.end)s.end();a.i++;a.t=0;if(a.i>=a.steps.length){S.act=null;if(a.done)a.done();return true}const n=a.steps[a.i];if(n.on)n.on();a.cur=n.f(0)}return true}
function actAt(X,fl,parts,done){const p=S.p,x0=p.x,y=FY(p.f,X),f=p.f;const st=[];
  if(Math.abs(x0-X)>3)st.push({d:Math.abs(x0-X)/300,f:u=>({k:'tor-chodza-'+(1+Math.floor(u*Math.abs(x0-X)/22)%16),x:lerp(x0,X,u),y,sc:1,fl:X<x0})});
  for(const q of parts)st.push({d:q.d,on:q.on,end:q.end,f:u=>{if(q.tick)q.tick(u);const n=q.ks.length,i=q.fps?Math.floor(u*q.d*q.fps)%n:Math.min(n-1,Math.floor(u*n));return {k:q.ks[i],x:X,y,sc:1,fl}}});
  playAct(st,()=>{p.y=FY(f,p.x);p.face=fl?-1:1;if(done)done()})}
const DVIHA=[1,2,3,4,5,6,7,8].map(i=>'tor-dviha-'+i),TRUHLA1=[1,2,3,4,5,6].map(i=>'tor-truhla-'+i),TRUHLA2=[7,8,9,10].map(i=>'tor-truhla-'+i),REACH=['tor-retiazka-1','tor-retiazka-2','tor-retiazka-3','tor-retiazka-4'],BACKR=['tor-retiazka-6','tor-retiazka-7','tor-retiazka-8','tor-retiazka-9'];
const bend=(X,fl,mid,done)=>actAt(X,fl,[{ks:DVIHA.slice(0,5),d:.5,end:mid},{ks:DVIHA.slice(5),d:.4}],done);
const WX=1903,RIM=1392;
function wellDown(){const y1=FY(1),y0=FY(0);sfx('s-step',.3,.7);actAt(WX,false,[{ks:['tor-stoji-1'],d:.05}],()=>{playAct([
  {d:.9,f:u=>({k:'tor-leze-'+(1+Math.min(9,Math.floor(u*10))),x:WX,y:lerp(y1,RIM,ease(u)),fl:false})},
  {d:1,on:()=>sfx('rattle',.35),f:u=>({k:'tor-rebrik-'+(1+Math.floor(u*12)%12),x:WX,y:lerp(RIM,RIM+215,u),fl:false,clip:'well'})},
  {d:1.2,on:()=>{S.p.f=0},f:u=>({k:'tor-rebrik-'+(1+Math.floor(u*14)%12),x:WX,y:lerp(1690,y0-40,u),fl:false,clip:'dole'})},
  {d:.3,end:()=>sfx('s-land',.35),f:u=>({k:'tor-zoskok-'+(5+Math.min(3,Math.floor(u*4))),x:WX,y:lerp(y0-40,y0,u*u),fl:false})}],()=>{S.p.f=0;S.p.y=y0;once('dno','Dolu stojí obrovský kotol. Búrka vetrí niečo v popolníku pod ním.',3)})})}
function wellUp(){const y1=FY(1),y0=FY(0);actAt(WX,false,[{ks:['tor-stoji-1'],d:.05}],()=>{playAct([
  {d:1.4,on:()=>sfx('rattle',.35),f:u=>({k:'tor-rebrik-'+(1+Math.floor(u*16)%12),x:WX,y:lerp(y0,1690,u),fl:false,clip:'dole'})},
  {d:1,on:()=>{S.p.f=1},f:u=>({k:'tor-rebrik-'+(1+Math.floor(u*12)%12),x:WX,y:lerp(RIM+215,RIM,u),fl:false,clip:'well'})},
  {d:.7,end:()=>sfx('s-land',.35),f:u=>({k:'tor-zoskok-'+(1+Math.min(7,Math.floor(u*8))),x:WX,y:lerp(RIM,y1,u*u),fl:false})}],()=>{S.p.f=1;S.p.y=y1})})}

// ===== Búrka: šteňa, ktoré Tor nájde hneď v senníku a ktoré s ním spolupracuje =====
const B={x:1548,f:2,dir:1,st:'zima',ph:0,mv:0,a:1,jh:0,jv:0,joined:false,carry:null,stun:0,vr:0,hop:0};
const KX=2352,ASH=1644;
function joinBurka(){if(!useHeat(12))return;const p=S.p;actAt(1612,true,[{ks:DVIHA.slice(0,4),d:.5},{ks:['tor-dviha-4'],d:1.7,on:()=>sfx('s-whine',.4,1.35),tick:u=>{B.warm=u}},{ks:DVIHA.slice(4),d:.5,on:()=>{spend(12);sfx('bark',.5,1.35)}}],()=>{
  B.st='follow';B.joined=true;B.hop=1.6;P.nv=Math.min(P.nv,30);S.cut={img:'sp-burka',t:0,L:[[.4,'Búrka! Môj maličký! Skočil si za mnou až sem?'],[3,'Poď, držme sa pri sebe. Spolu nám bude teplejšie.']],d:6.5,done(){say('Búrka ide s tebou. Keď zavrčí, blíži sa niečo studené.',4.5)}}})}
// Búrka v diere: hráč na chvíľu ovláda jeho
const ZON={pelech:{x0:2330,x1:3110,in:2420,item:'poleno',tip:'Teraz si Búrka! Poleno je zahrabané niekde v pelechu. ▼ hrabať'},koren:{x0:700,x1:1490,in:1470,item:'uhlie',tip:'Teraz si Búrka! Uhlie je na konci jaskyne. Pozor na cencúle!'}};
const DIG=[{x:2610},{x:2800},{x:2985}];{const a=Math.floor(Math.random()*3);DIG[a].it='poleno';DIG[(a+1+Math.floor(Math.random()*2))%3].it='kost';DIG.forEach(o=>{o.u=0;o.log=o.it==='poleno'})}
function sendBurka(z){const Z=ZON[z],hx=z==='pelech'?KX:ASH;if(S.hold){say('Najprv odnesiem, čo mám v ruke.',2.5);return}
  const p=S.p;p.vx=0;p.mv=false;p.face=Math.sign(hx-p.x)||1;S.ctl={z,Z,hx,s:'in',t:0,f0:p.f,x0:B.x};B.st='ctl';sfx('bark',.35,1.4);say(Z.tip,5)}
function updCtl(dt){const c=S.ctl,Z=c.Z;c.t+=dt;B.mv=0;
  if(c.s==='in'){const u=clamp(c.t/.7,0,1);B.f=c.f0;B.x=lerp(c.x0,c.hx,u);B.dir=Math.sign(c.hx-c.x0)||1;B.mv=u<1;B.ph+=dt*16;if(c.t>1.3){c.s='run';c.t=0;B.f=0;B.x=Z.in;B.jh=z0(c)?150:20;B.jv=0;B.dir=c.z==='koren'?-1:1;sfx('s-place',.3,1.5)}return}
  if(c.s==='out'){if(c.t>.55&&!c.sw){c.sw=1;B.f=c.f0;B.x=c.hx;B.dir=Math.sign(S.p.x-c.hx)||1}if(c.t>1.1){S.ctl=null;B.st='follow';if(B.carry){const it=B.carry;B.carry=null;S.got[it]=1;S.hold=it;sfx('pick',.5);say(ITEMS[it].info,4.5);B.hop=1.4}}return}
  if(B.stun>0){B.stun-=dt;return}
  if(c.dig){c.dig.t+=dt;if(Math.random()<dt*30)S.fog.push({x:c.dig.o.x+(Math.random()-.5)*50,y:FY(0)-10,vx:(Math.random()-.5)*150,vy:-90-Math.random()*70,r:9+Math.random()*9,t:0,l:.7,c:3});c.dig.o.u=ease(clamp(c.dig.t/1.2,0,1));if(c.dig.t>1.25){const o=c.dig.o;c.dig=null;o.done=1;o.u=1;if(o.log){o.took=S.t;B.carry='poleno';sfx('pick',.5);say('Brezové poleno! Späť k diere v búde (▼).',4)}else{sfx('s-whine',.3,1.5);say(o.it==='kost'?'Len stará kosť. Mňam! Ale oheň z nej nebude.':'Len studená slama. Hrab inde!',2.8)}}return}
  const ax=(keys.R?1:0)-(keys.L?1:0),v=B.carry==='uhlie'?190:290;if(ax){B.dir=ax;B.mv=1;B.ph+=dt*v/17;B.x=clamp(B.x+ax*v*dt,Z.x0,Z.x1);B.sn=(B.sn||0)-dt;if(B.sn<0){B.sn=.24;sfx('s-step',.09,1.8)}}
  if(pressed.U&&!B.jh){B.jv=470;B.jh=.01;sfx('s-jump',.2,1.5)}if(B.jh){B.jv-=1500*dt;B.jh=Math.max(0,B.jh+B.jv*dt)}
  if(!S.shards.includes(0)&&c.z==='koren'&&Math.abs(B.x-SHARDS[0].x)<44){S.shards.push(0);sfx('shard',.6);say('Búrka našiel úlomok Mesiaca! ('+S.shards.length+'/3)',2.5)}
  if(pressed.D&&!B.jh){const o=ctlNear();if(o)o.act()}}
const z0=c=>c.z==='pelech';
function ctlNear(){const c=S.ctl;if(!c||c.s!=='run'||c.dig)return null;const Z=c.Z;if(Math.abs(B.x-Z.in)<48&&B.carry)return {x:Z.in,lab:'vrátiť sa k Torovi',act(){c.s='out';c.t=0;B.jh=0;sfx('s-place',.3,1.5)}};
  if(z0(c)&&!B.carry)for(const o of DIG)if(!o.done&&Math.abs(B.x-o.x)<52)return {x:o.x,lab:'hrabať',act(){c.dig={o,t:0};B.dir=1}};
  if(!z0(c)&&!B.carry&&Math.abs(B.x-800)<60)return {x:800,lab:'chytiť vedierko do zubov',act(){B.carry='uhlie';sfx('rattle',.35,1.3);say('Ťaháme uhlie späť! (▶)',3)}};
  if(Math.abs(B.x-Z.in)<40&&!B.carry)return {x:Z.in,lab:'vrátiť sa k Torovi',act(){c.s='out';c.t=0}};return null}
function updBurka(dt){const b=B,p=S.p;if(b.vr>0)b.vr-=dt;if(b.hop>0)b.hop-=dt;if(b.st==='ctl')return;b.mv=0;if(b.st!=='follow')return;
  if(p.mode==='lad'||S.act&&S.act.cur&&/rebrik|leze|zoskok/.test(S.act.cur.k)){b.ride=Math.min(1,(b.ride||0)+dt*5);b.f=p.f;b.x=p.x;return}b.ride=0;
  if(b.f!==p.f){b.f=p.f;b.x=p.x-p.face*30}
  let tx=S.fin&&S.wellBark?2060:p.x-p.face*(p.hide?0:92);if(p.f===0)tx=clamp(tx,1590,2230);const d=tx-b.x;if(Math.abs(d)>(b.run?10:44)){b.run=1;b.dir=Math.sign(d);const s=Math.min(Math.abs(d),(Math.abs(d)>240?345:250)*dt);b.x+=b.dir*s;b.ph+=s/17;b.mv=1}else{b.run=0;if(b.vr<=0)b.dir=Math.sign(p.x-b.x)||b.dir}
  b.a=clamp((b.a??1)+(p.hide?-1:1)*dt*3,0,1)}
function drawBurka(){const b=B,p=S.p,y=FY(b.f)+5;if(b.a<=0||b.st==='ctl'&&S.ctl.s==='out'&&!S.ctl.sw&&S.ctl.t>.3)return;
  if(b.st==='zima'){const w=b.warm||0;shadow(b.x,y,50,.4);FROST=.5*(1-w);litSprite('burka','burka-spi-'+(1+Math.floor(S.t*2)%2),b.x+Math.sin(S.t*41)*1.1*(1-w),y,false,.56);FROST=0;if(w<1)vec('sneh',b.x+4,y+8,40,{a:.92*(1-w)});return}
  if(b.ride>.2){const c=S.act?S.act.cur:null,x=c?c.x:p.x,yy=(c?c.y:p.y)-72;litSprite('burka','burka-sedi',x-10,yy,false,.42);return}
  let k=b.mv?'burka-bezi-'+(1+Math.floor(b.ph)%8):'burka-sedi',sc=.56,yy=y-(b.jh||0),clip=null;const c=S.ctl;
  if(b.hop>0&&!b.mv)yy-=Math.abs(Math.sin(b.hop*9))*20;if(b.vr>0&&!b.mv)yy+=Math.sin(S.t*60)*.9;
  if(c&&b.st==='ctl'){const u=c.s==='in'?clamp((c.t-.7)/.55,0,1):c.s==='out'&&c.sw?1-clamp((c.t-.55)/.5,0,1):0;if(u>0){sc=lerp(.56,.3,u);yy=lerp(y,c.z==='pelech'?1424:FY(0)-34,Math.min(1,u*1.6));clip=u>.55;b.mv||(k='burka-bezi-'+(1+Math.floor(S.t*14)%8))}
    if(c.dig)k='burka-ovoniava';if(b.stun>0)k='burka-spi-1'}
  if(!(SPR.burka&&SPR.burka.fr[k]))k='burka-sedi';
  g.save();g.globalAlpha=b.a;if(clip){g.globalAlpha=b.a*clamp(1-(clip?((c.s==='in'?(c.t-1)/.28:1-(c.t-.55)/.3)):0),0,1)}else shadow(b.x,y-3,44,.4);
  if(b.carry==='uhlie'&&b.st==='ctl')vec('uhlie',b.x-b.dir*52,y+2,46,{r:b.mv?Math.sin(S.t*14)*.05:0});
  litSprite('burka',k,b.x,yy,b.dir<0,sc);if(b.carry==='poleno'){const o=DIG.find(q=>q.log),k=c&&c.s==='run'?ease(clamp((S.t-o.took)/.3,0,1)):1;vec('poleno',lerp(o.x+4,b.x+b.dir*34,k),lerp(FY(0)-16,yy-34,k),lerp(34,24,k),{ay:.5})}g.restore()}

// ===== cencúle: zatrasú sa a spadnú, keď niekto príde pod ne =====
const ICIC=[{f:2,x:2440,y:548,z:0},{f:1,x:2520,y:1056,z:1},{f:1,x:1235,y:1052,z:1},{f:0,x:1010,y:1712,z:2,b:1},{f:0,x:1255,y:1712,z:2,b:1}].map(q=>({...q,s:'visi',t:0,dy:0,g:1}));
function updIce(dt){for(const c of ICIC){if(lit(c.z)){c.s='prec';continue}c.t+=dt;const X=c.b?(S.ctl&&S.ctl.s==='run'?B.x:-1e4):(S.p.f===c.f&&!S.p.hide?S.p.x:-1e4),L=FY(c.f)-c.y-92;
  if(c.s==='visi'){c.g=Math.min(1,c.g+dt*.5);if(c.g>=1&&Math.abs(X-c.x)<105){c.s='trasie';c.t=0;sfx('ice',.18,1.7)}}
  else if(c.s==='trasie'){if(c.t>.62){c.s='pada';c.v=0}}
  else if(c.s==='pada'){c.v+=1900*dt;c.dy+=c.v*dt;if(Math.abs(X-c.x)<36&&c.dy>L-(c.b?60:120)&&!S.death){hitIce(c);brk(c)}else if(c.dy>=L)brk(c)}
  else if(c.s==='rozbity'&&c.t>5){c.s='visi';c.g=0;c.dy=0}}}
function brk(c){c.s='rozbity';c.t=0;sfx('ice',S.p.f===c.f||c.b?.35:.05,1.2);for(let i=0;i<10;i++)S.fog.push({x:c.x+(Math.random()-.5)*40,y:FY(c.f)-10,vx:(Math.random()-.5)*160,vy:-60-Math.random()*80,r:8+Math.random()*10,t:0,l:.7})}
function hitIce(c){if(c.b){B.stun=1.1;sfx('s-whine',.5,1.4);if(B.carry==='uhlie')B.x=Math.max(ZON.koren.x0,B.x-30)}else{if(S.skel)return;S.heat=Math.max(0,S.heat-18);S.hurt=.6;S.pulse=1;say('Au! Ľad mi takmer zahasil lampáš.',2.4)}}
function drawIce(){for(const c of ICIC){if(c.s==='prec'||c.s==='rozbity')continue;const sh=c.s==='trasie'?Math.sin(S.t*70)*3:0;vec('cencul',c.x+sh,c.y+c.dy,92*c.g,{ay:0,a:.95});if(c.s==='visi'){vec('cencul',c.x-22,c.y,46*c.g,{ay:0,a:.9});vec('cencul',c.x+19,c.y,56*c.g,{ay:0,a:.9})}}}

// ===== veci, ktoré sa dajú použiť =====
const has=id=>S.hold===id;
function lightStove(i){const q=STOVES[i];if(lit(i)){say(litN()<3?'Príjemne hreje. Lampáš sa zas rozžeravil.':'Dom sa prebúdza.',2.6);return}
  if(!has(q.need)){sfx('s-wrong',.3);say(['Pec je ľadová. Treba niečo suché na podpal.','Zelená pec. Toto chce poriadne poleno.','Obrovský kotol! Hreje celý dom až po bránu. Treba doň uhlie.'][i],3.6);return}
  if(!useHeat(14))return;const X=q.x-(i===2?95:78);
  actAt(X,false,[{ks:DVIHA.slice(0,5),d:.45},{ks:['tor-dviha-5'],d:.35,on:()=>{S.put={i,k:S.hold,u:0,x:X};S.hold=null},tick:u=>{S.put.u=u},end:()=>{FUEL[i]=S.put.k;S.put=null;sfx('s-place',.45)}},{ks:DVIHA.slice(4),d:.35},{ks:REACH.slice(0,2),d:.5,end:()=>{spend(14);S.fire[i]=.01;S.cp=i;sfx('pec-zapalenie',.7);melt(i,q.x,q.b-60)}},{ks:['tor-stoji-1','tor-stoji-2','tor-stoji-3'],d:1.3}],()=>{S.heat=Math.max(S.heat,60);const n=litN();
    if(n===3){S.msg=null;S.look={x:3130,y:1560,t:0,d:4.6,at:1.1,go(){melt(3,3170,1400,2.6);sfx('pec-zapalenie',.6);sfx('ice',.6,.7)},done(){say('Teplo došlo až k bráne! Ľad je preč. Búrka však ťahá k studni…',5)}}}
    else say(['','Prvý oheň horí! V jeho kruhu ma zima nedostane. Ešte dva.','Druhý oheň! Ešte jeden a brána sa roztopí.'][n],4.5);
    P.nv=Math.min(P.nv,n<3?11:1e9);if(n===3){P.nv=1e9;if(P.st!=='away')leave()}})}
const all=()=>litN()===3;
const OBJ=[
  {f:3,x:1705,r:60,lab:()=>'zrkadlo',act(){say('Tadiaľto som prišiel. Sklo zamrzlo, cesta späť nie je. Ela musí byť niekde tu.',4)}},
  {f:2,x:1580,r:75,hint:[1552,905],vis:()=>B.st==='zima',lab:()=>'zohriať Búrku lampášom',act:joinBurka},
  {f:2,x:2095,r:62,hint:[2110,858],vis:()=>!S.chest,lab:()=>'otvoriť truhlicu',act(){if(S.hold)return;actAt(2060,false,[{ks:TRUHLA1,d:.6,on:()=>sfx('s-place',.4,1.5)},{ks:TRUHLA2,d:1.15,on:()=>sfx('door',.35,1.5),tick:u=>{S.lid=ease(u)},end:()=>{S.chest=1;S.lid=1;sfx('secret',.5)}},{ks:DVIHA.slice(1,5),d:.35},{ks:DVIHA.slice(4),d:.6,on:()=>sfx('pick',.4),tick:u=>{S.pick=ease(u)}}],()=>{S.pick=0;S.hay=1;S.hold='seno';say(ITEMS.seno.info,4)})}},
  {f:2,x:2640,r:60,lab:()=>'obrázky psov',act(){say('Psy z obrázkov dávno odišli. Odkedy prišla ona, nikto tu nezakúril.',4)}},
  {f:1,x:KX,r:46,hint:[KX,1405],vis:()=>!S.got.poleno,lab:()=>B.joined?'poslať Búrku do diery v búde':'malá búda',act(){if(B.joined)sendBurka('pelech');else say('Búda nemá dno, vedie niekam dole. Zmestilo by sa sem len šteňa.',3.5)}},
  {f:0,x:1655,r:44,hint:[ASH,1968],vis:()=>B.joined&&!S.got.uhlie,lab:()=>'poslať Búrku popolníkom do jaskyne',act(){sendBurka('koren')}},
  {f:1,x:WX,r:70,hint:[WX,1345],vis:()=>!(S.skel),lab:()=>!S.well?'rozmraziť ľad na studni':all()?'pozrieť sa do studne':'spustiť sa do studne',act(){
    if(!S.well){if(S.hold){say('S plnými rukami to nepôjde.',2.5);return}if(S.heat<55){sfx('s-wrong',.35);say('Ľad je príliš hrubý. Musím sem dobehnúť rovno od pece, s plným lampášom.',4);return}
      actAt(WX-52,false,[{ks:DVIHA.slice(0,4),d:.5},{ks:['tor-dviha-4'],d:1.8,on:()=>{sfx('pec-zapalenie',.45);melt(4,WX,1370,1.9)},end:()=>{spend(40);S.well=1;sfx('ice',.6,.8)}},{ks:DVIHA.slice(4),d:.4}],()=>say('Ľad povolil! Dole vedie lano.',3.2));return}
    if(all())wellScene();else wellDown()}},
  {f:0,x:WX,r:55,lab:()=>'vyliezť po lane hore',act(){wellUp()}},
  ...[1,2].map(i=>({f:SHARDS[i].f,x:SHARDS[i].x,r:52,hint:[SHARDS[i].x,FY(SHARDS[i].f)-60],vis:()=>!S.thaw[i]&&!S.skel,lab:()=>'rozmraziť úlomok (stojí teplo)',act(){if(!useHeat(20))return;const X=SHARDS[i].x;actAt(X-60,false,[{ks:DVIHA.slice(0,4),d:.4},{ks:['tor-dviha-4'],d:1.2,on:()=>sfx('ice',.3,1.4),tick:u=>{S.thw={i,u}},end:()=>{spend(20);S.thaw[i]=1;S.shards.push(i);sfx('shard',.6);say('Úlomok Mesiaca! ('+S.shards.length+'/3)',2.5)}},{ks:DVIHA.slice(4),d:.4}])}})),
  ...STOVES.map((q,i)=>({f:q.f,x:q.x-(i===2?0:30),r:i===2?78:72,hint:[q.x-(i===0?0:i===1?44:62),q.b-(i===2?130:66)],vis:()=>!lit(i),lab:()=>has(q.need)?'naložiť a zapáliť':q.n,act:()=>lightStove(i)})),
  {f:1,x:3160,r:60,lab:()=>!all()?'zamrznutá brána':S.gate===1?'prejsť bránou':'otvoriť bránu',act(){
    if(!all()){sfx('ice',.25,.8);say('Ľad je hrubý ako stena. Roztopí ho len teplo celého domu: tri ohne. ('+litN()+'/3)',4.5);return}
    if(!S.skel){say('Bez Ely nejdem. Búrka šteká pri studni!',3.5);return}if(S.fin<4)return;
    if(!S.gate){actAt(3120,false,[{ks:REACH,d:.6,end:()=>sfx('door',.6)},{ks:BACKR.slice(0,2),d:1.3,tick:u=>{S.gate=ease(u)*.999+.001},end:()=>{S.gate=1}},{ks:BACKR.slice(2),d:.3}],()=>say('Otvorené. Drž sa pri mne, Búrka.',3));return}S.end=.01;sfx('door',.5)}}];
// ===== skrýše: pani v nich Tora nenájde, ak nevidela, kam vliezol. Kadiaľ prejde, tam nábytok zamrzne. =====
const HIDES=[
  {f:2,x:1720,hx:1668,top:822,bot:893,lab:'do sena',P:[[1600,838],[1612,818],[1640,812],[1660,824],[1690,822],[1722,830],[1735,870],[1742,893],[1700,902],[1640,935],[1600,912]]},
  {f:2,x:2700,hx:2700,top:848,bot:948,lab:'za posteľ',P:[[2588,842],[2640,846],[2760,850],[2880,840],[2882,948],[2590,952]]},
  {f:1,x:2647,hx:2647,top:1322,bot:1445,lab:'do veľkej búdy',arch:1,dark:1},
  {f:1,x:647,hx:647,top:1424,bot:1572,lab:'za sud',P:[[592,1440],[610,1426],[647,1420],[690,1426],[703,1442],[706,1500],[701,1560],[680,1576],[612,1572],[592,1545],[588,1490]]},
  {f:1,x:1410,hx:1410,top:1345,bot:1527,lab:'za ohradu',P:[[1328,1342],[1350,1342],[1492,1346],[1492,1526],[1345,1532],[1330,1524]]},
  {f:3,x:1500,hx:1500,top:368,bot:455,lab:'za debnu',P:[[1408,378],[1480,362],[1592,378],[1594,448],[1535,462],[1410,440]]},
  {f:3,x:2830,hx:2875,top:366,bot:452,lab:'za debnu',P:[[2783,364],[2880,362],[2986,370],[2986,446],[2882,460],[2785,450]]}];
const PATCH={};function patch(k,P,fe=2){if(PATCH[k])return PATCH[k];const src=hc();if(!src)return null;const xs=P.map(q=>q[0]),ys=P.map(q=>q[1]),x=Math.min(...xs)-6,y=Math.min(...ys)-6,w=Math.max(...xs)-x+6,h=Math.max(...ys)-y+6;
  const c=document.createElement('canvas');c.width=w;c.height=h;const o=c.getContext('2d');o.filter='blur('+fe+'px)';o.beginPath();P.forEach((q,i)=>o[i?'lineTo':'moveTo'](q[0]-x,q[1]-y));o.fill();o.filter='none';o.globalCompositeOperation='source-in';o.drawImage(src,-x,-y);return PATCH[k]={c,x,y}}
const drawPatch=(k,P)=>{const q=patch(k,P);if(q)g.drawImage(q.c,q.x,q.y)};
const RING=[[1760,1384],[1790,1380],[1832,1400],[1900,1408],[1968,1400],[2008,1380],[2034,1384],[2032,1480],[1980,1506],[1900,1516],[1812,1506],[1766,1472]];
function near(p){if(p.mode!=='walk'||S.act||S.ctl)return null;let best=null,bd=1e9;
  const L=(q,r,o)=>{const d=Math.abs(p.x-q);if(d<r&&d<bd){bd=d;best=o}};
  for(const o of OBJ)if(o.f===p.f&&!(o.vis&&!o.vis()))L(o.x,o.r,o);
  if(!S.fin)for(const h of HIDES)if(h.f===p.f)L(h.x,46,h.ice>0?{lab:()=>'rozmraziť skrýšu',act(){if(!useHeat(8))return;actAt(h.x,p.face<0,[{ks:REACH.slice(0,3),d:.4},{ks:REACH.slice(2),d:.7,on:()=>sfx('ice',.35,1.3),end:()=>{h.ice=0;spend(8)}},{ks:BACKR.slice(2),d:.2}])}}:{hide:h,lab:()=>'schovať sa '+h.lab});
  return best}
function interact(){const p=S.p;if(p.hide){unhide();return}const o=near(p);if(!o)return;
  if(o.hide){p.saw=P.st==='chase'&&P.f===p.f&&Math.abs(P.x-p.x)<300&&!(P.wait>0);p.hide=o.hide;p.hx0=p.x;p.vx=0;p.hk=0;p.x=o.hide.hx;S.hs={flip:p.face<0};sfx('s-place',.2,1.6);
    once('hide',B.joined?'Búrka sa k tebe pritúlil. Tu chladneš pomalšie. Pani ťa nenájde, ak nevidela, kam ideš.':'Tu ma neuvidí. Ale zima lezie aj sem.',4.5);return}o.act()}
function unhide(){const p=S.p;if(p.hide){p.uh=p.hide;p.uk=Math.min(1,p.hk??1);p.x=p.hide.x;p.y=FY(p.f);sfx('s-place',.18,1.3)}p.hide=null}
const NOTE=['Za zrkadlom je zima. Tento svet živým berie teplo.','V dome býva Mrazivá pani. Nie je zlá, len jej je večne zima. Ide za každým teplom, ktoré zacíti.','Ohňa sa bojí. Kde horí pec, tam nevkročí.','V dome sú tri: pec u psiara, zelená pec v psej sále a kotol pod studňou. Keby horeli všetky, roztopí sa aj brána.','Malé diery vedú pod dom. Ja sa do nich nezmestím. Šteňa áno.'];
function openNote(){S.note={a:0};for(const k in pressed)pressed[k]=false}

// ===== svetlá v dome (lampy svietia len v rozmrazených izbách) =====
const LIGHTS=[[1427,1240,280,'255,175,85',1,1],[2990,1185,280,'255,165,80',1,1],[2662,540,260,'255,190,110',0,0],[1300,1870,240,'110,190,255',2],[1390,1900,150,'110,190,255',2],...STOVES.map((q,i)=>[q.x-20,q.b-90,330,'255,160,75',1,i])];
const Lon=L=>L[5]==null||S.fire[L[5]]>1.5;
const MOON=[[1840,680,300],[1900,1180,330],[2190,90,300],[1905,1800,220],[720,1190,200]];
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
function drawTor(x,y,face){const p=S.p,set=S.skel?'kost':'boy',key=boyKey(p),sw=p.mv?Math.sin(p.wd/88*Math.PI)*.22:Math.sin(S.t*1.6)*.05;FROST=clamp(S.cold/9,0,1)*.7+(S.hurt>0?.35:0);
  if(p.mode==='lad'){litSprite(set,key,x,y,false,TORK);drawLamp(x+30,y-92,.12,.85);FROST=0;return}
  if(S.hold&&!p.jh){const wy=y-100,bob=p.mv?Math.abs(Math.sin(p.wd/88*Math.PI))*2.5:0;g.save();g.beginPath();g.rect(x-120,wy,240,130);g.clip();litSprite('boy',key,x,y,face<0,TORK);g.restore();
    g.save();g.beginPath();g.rect(x-120,y-260,240,160.5);g.clip();litSprite('boy','tor-nesenie-1',x,y,face<0,TORK);g.restore();drawLamp(x+face*16,y-92+bob,sw,.8);const q=ITEMS[S.hold];vec(S.hold,x+face*38,y-88+bob,q.h)}
  else{litSprite(set,key,x,y,face<0,TORK);drawLamp(x+face*26,y-84,-face*sw)}FROST=0}

function linkAt(p,dir){for(const L of LINKS){const e=dir>0?L.a:L.b;if(e.f===p.f&&Math.abs(p.x-e.x)<42)return L}return null}
function updTor(dt){const p=S.p;if(S.act){updAct(dt);return}if(p.hide&&(p.hk??1)<1)p.hk=Math.min(1,p.hk+dt/.45);if(p.uk>0){p.uk-=dt/.4;p.mv=false;return}
  const ax=(keys.R?1:0)-(keys.L?1:0);
  if(p.mode==='walk'){
    if(p.hide){p.mv=false;if(pressed.U||pressed.D||ax)unhide();return}
    if(pressed.U&&!p.jh){const L=linkAt(p,1);if(L){p.mode='lad';p.lk=L;p.lt=0;p.x=L.a.x;p.vx=0}else{p.jv=560;p.jh=.01;sfx('s-jump',.3)}}
    else if(pressed.D&&!p.jh){const o=near(p),L=linkAt(p,-1);if(L&&!o){p.mode='lad';p.lk=L;p.lt=1;p.x=L.b.x;p.vx=0}else{interact();if(S.act||p.hide)return}}
    if(p.mode==='walk'){if(ax)p.face=ax;p.vx=p.vx||0;const tv=ax*300,ac=300/(ax?.1:.09);p.vx+=clamp(tv-p.vx,-ac*dt,ac*dt);p.mv=Math.abs(p.vx)>25;const F=FL[p.f],ox=p.x;p.x=clamp(p.x+p.vx*dt,F.x0,F.x1);if(p.x===F.x0||p.x===F.x1)p.vx=0;const o=p.wd;p.wd+=Math.abs(p.x-ox);p.y=FY(p.f);
      if(p.mv&&Math.floor(o/176)!==Math.floor(p.wd/176))sfx('s-step',.2,.9+Math.random()*.2);if(!p.mv&&!ax)p.wd=0;
      if(p.jh){p.jv-=1700*dt;p.jh=Math.max(0,p.jh+p.jv*dt);if(!p.jh){sfx('s-land',.3);p.jv=0}}}
  }else{const L=p.lk,ya=FY(L.a.f),yb=FY(L.b.f);
    if(ax&&ya-p.y<330&&p.lt>.04){const h=ya-p.y;p.mode='walk';p.f=L.a.f;p.face=ax;p.x=clamp(p.x+ax*22,FL[p.f].x0,FL[p.f].x1);p.jh=Math.max(.01,h);p.jv=260;p.y=ya;sfx('s-jump',.3);return}
    const dir=(keys.U?1:0)-(keys.D?1:0);p.lt=clamp(p.lt+dir*dt/((ya-yb)/330),0,1);p.mv=!!dir;p.cl=(p.cl||0)+(dir?dt:0);p.x=lerp(L.a.x,L.b.x,p.lt);p.y=lerp(ya,yb,p.lt);
    if(p.lt>=1&&dir>0){p.mode='walk';p.f=L.b.f;p.y=yb}else if(p.lt<=0&&dir<0){p.mode='walk';p.f=L.a.f;p.y=ya}}}
const pFloor=()=>{const p=S.p;return p.mode==='lad'&&p.lk?(FY(p.lk.a.f)-p.y<200?p.lk.a.f:p.lk.b.f):p.f};

// ===== MRAZIVÁ PANI: príde na návštevu, cíti teplo, bojí sa ohňa, na konci už nemá čo vziať =====
const P={st:'away',f:1,x:2000,dir:-1,a:0,nv:1e9,t:0,pose:'plavi',old:'plavi',pk:1,tx:0,wait:0,hunt:0,lost:0,fol:0,v:0,hov:0};
const PR=f=>[FL[f].x0+70,FL[f].x1-70];
const pose=n=>{if(P.pose!==n){P.old=P.pose;P.pose=n;P.pk=0}};
const vol=(m=1)=>pFloor()===P.f?clamp(1-Math.abs(S.p.x-P.x)/1500,.12,1)*m:.12*m;
const senseR=()=>320+3*S.heat;
function arrive(t0=0){const p=S.p,f=pFloor(),[a,b]=PR(f);let x=p.x>(a+b)/2?a+40:b-40;if(stoveSafe(f,x,260)||Math.abs(x-p.x)<560){const y=x===a+40?b-40:a+40;if(!stoveSafe(f,y,260)&&Math.abs(y-p.x)>420)x=y}for(let i=0;i<9&&stoveSafe(f,x,260);i++)x+=x>(a+b)/2?-70:70;
  P.f=f;P.x=x;P.st='warn';P.t=t0;P.a=0;P.dir=Math.sign(p.x-x)||1;pose('plavi');P.pk=1;if(!t0){sfx('pani-dych',.55);if(B.joined&&B.st==='follow'){B.vr=2.4;B.dir=Math.sign(x-B.x)||1;setTimeout(()=>sfx('burka-vrci',.6),500);once('vrci','Búrka vrčí… ide sem! Schovaj sa, alebo bež k ohňu.',4)}else once('dych','Okná zamŕzajú. Niečo sem ide!',3.5)}}
function leave(){P.st='odchod';P.t=0}
function sees(){const p=S.p;return P.a>.8&&!p.hide&&!(p.uk>0)&&!S.flash&&!S.death&&!(S.safeT>0)&&pFloor()===P.f&&Math.abs(p.x-P.x)<senseR()&&!stoveSafe(P.f,p.x,200)}
function updPani(dt){const p=S.p,pf=pFloor();P.v=0;for(const h of HIDES)if(h.ice>0){h.ice-=dt;if(lit(h.f===1?1:0)&&h.f)h.ice-=dt*2}
  if(S.fin){finPani(dt);return}
  if(P.st==='away'){P.a=0;if(pf===0||S.ctl||S.look||S.safeT>0)return;P.nv-=dt;if(P.nv<=0)arrive();return}
  if(P.st==='odchod'){P.a=Math.max(0,P.a-dt*.9);snow(P.x,FY(P.f),dt,40);if(P.a<=0){P.st='away';P.nv=24+Math.random()*16}return}
  if(P.st==='presun'){P.a=Math.max(0,P.a-dt*1.4);snow(P.x,FY(P.f),dt,50);if(P.a<=0){if(pf===0)leave();else arrive(2.4)}return}
  if(P.st==='warn'){P.t+=dt;snow(P.x,FY(P.f),dt,16+P.t*8);if(pf!==P.f){if(pf===0){leave();return}P.f=pf;const t=P.t;arrive(Math.min(t,3))}if(P.t>4.6){P.st='hunt';P.hunt=26+Math.random()*8;P.tx=p.x;P.wait=.5;P.fol=0;P.hov=0}return}
  if(P.a<1){P.a=Math.min(1,P.a+dt*1.1);snow(P.x,FY(P.f),dt,40);return}
  P.hunt-=dt*(p.hide&&!p.saw?1.5:1);P.sn=(P.sn??3)-dt;if(P.sn<0){P.sn=6.5;sfx('pani-dych',.4*vol())}
  if(P.wait>0)P.wait-=dt;const [a,b]=PR(P.f);
  const go=(x,sp)=>{x=clamp(x,a,b);const d=x-P.x;if(Math.abs(d)<7)return true;P.dir=Math.sign(d);let nx=P.x+P.dir*Math.min(Math.abs(d),sp*dt);for(const [i,q] of STOVES.entries())if(lit(i)&&q.f===P.f&&Math.abs(nx-q.x)<235){nx=q.x+(P.x<q.x?-235:235);P.x=nx;P.block=1;return true}P.x=nx;P.v=sp;return false};P.block=0;
  // kadiaľ prejde, tam zamrzne skrýša
  for(const h of HIDES)if(h.f===P.f&&!(h.ice>0)&&Math.abs(h.hx-P.x)<46&&p.hide!==h&&P.st!=='chase'&&!stoveSafe(h.f,h.hx)){h.ice=34;sfx('ice',.3*vol(),1.3);once('ladskrysa','Kadiaľ prejde, tam všetko zamrzne. Aj skrýše!',3.5)}
  if(sees()&&P.st!=='chase'){P.st='chase';P.wait=.6;P.lost=0;P.bark=0;P.hov=0;pose('utoci');P.dir=Math.sign(p.x-P.x)||1;sfx('pani-krik',.6);once('zbadala','Zacítila teplo lampáša! Uteč k ohňu, na iné poschodie, alebo sa jej strať z očí.',4)}
  if(P.st==='chase'){pose('utoci');if(P.wait>0)return;
    if(p.hide){if(p.saw){if(go(p.hide.hx-P.dir*70,240)||Math.abs(P.x-p.hide.hx)<92){P.grab=(P.grab||0)+dt;if(P.grab>.6){P.grab=0;p.hide=null;p.uk=0;p.y=FY(p.f);die('pani')}}}else{P.st='hunt';P.tx=p.hide.hx+(Math.random()<.5?-1:1)*170;P.wait=1;P.hunt=Math.min(P.hunt,13);pose('hlada')}return}
    if(pf!==P.f){P.fol+=dt;go(P.lx??P.x,250);if(P.fol>1.6){P.fol=0;P.st='presun'}return}P.lx=p.x;P.fol=0;
    if(stoveSafe(P.f,p.x,200)){go(p.x,240);pose('stoji');P.dir=Math.sign(p.x-P.x)||1;P.hov+=dt;once('ohen','K ohňu nevkročí. Tu ma nedostane!',3.2);if(P.hov>4)leave();return}
    const d=Math.abs(p.x-P.x);if(B.joined&&B.st==='follow'&&d<300&&!P.bark&&!S.act){P.bark=1;P.wait=1.7;B.vr=1.6;B.dir=Math.sign(P.x-B.x)||1;sfx('burka-vrci',.7,1.1);once('stek','Búrka na ňu zavrčal! Zaváhala, utekaj!',3);return}
    if(d<82&&(p.mode==='walk'&&(p.jh||0)<80||p.mode==='lad'&&FY(P.f)-p.y<150)&&!(S.act&&S.act.cur.clip)){die('pani');return}
    if(d>senseR()+260){P.lost+=dt;if(P.lost>.8){P.st='hunt';P.wait=.8}}else P.lost=0;go(p.x,252);return}
  // hľadanie: pláva po poschodí za teplom, zastavuje a skláňa sa
  if(pf!==P.f){P.fol+=dt;if(P.fol>4){P.fol=0;if(P.hunt>7&&pf!==0)P.st='presun';else leave();return}}else P.fol=0;
  if(P.hunt<=0){leave();return}
  if(P.wait>0){pose('hlada');return}pose('plavi');
  if(go(P.tx,p.hide&&Math.abs(P.x-p.hide.hx)<260?70:112)){P.wait=1.1+Math.random()*1.3;sfx('pani-dych',.3*vol(),1.1);const r=(Math.random()-.5);P.tx=Math.random()<.7&&pf===P.f?p.x+r*900:a+Math.random()*(b-a);if(P.block)P.tx=P.x+(P.dir>0?-1:1)*(300+Math.random()*300)}}
function snow(x,y,dt,n){if(Math.random()<n*dt)S.fog.push({x:x+(Math.random()-.5)*150,y:y-Math.random()*270,vx:(Math.random()-.5)*90,vy:-12-Math.random()*30,r:26+Math.random()*44,t:0,l:1.1+Math.random()})}
// kreslenie: maľba po pásikoch, vlasy a šaty sa vlnia, spodok je vír snehu
const PA={plavi:[0,0,207,486,104],hlada:[213,0,309,412,128],utoci:[528,0,310,421,128],stoji:[844,0,237,467,118]},PK=.73;
const PCV=document.createElement('canvas');PCV.width=420;PCV.height=520;const pg=PCV.getContext('2d');
function pani1(n,al){const q=PA[n],t=S.t,H1=q[3];if(al<=0||!ok(IMG.pani))return;pg.setTransform(1,0,0,1,0,0);pg.globalCompositeOperation='source-over';pg.clearRect(0,0,420,520);
  const drag=P.v>200?1:P.v>0?.45:.12;for(let y=0;y<H1;y+=6){const u=y/H1,lo=clamp((u-.45)/.55,0,1),hi=clamp((.42-u)/.42,0,1);const dx=Math.sin(u*9-t*3.1)*(2+7*drag)*lo*lo+Math.sin(u*14-t*2.3)*1.6*hi-drag*12*lo*lo;pg.drawImage(IMG.pani,q[0],q[1]+y,q[2],Math.min(6,H1-y),210-q[4]+dx,516-H1+y,q[2],Math.min(6.6,H1-y))}
  const L=lightAt(P.x,FY(P.f)-160);pg.globalCompositeOperation='source-atop';pg.fillStyle='rgba(18,26,58,'+(.2-.06*L.w)+')';pg.fillRect(0,0,420,520);if(L.w>.05){pg.fillStyle='rgba(255,150,70,'+.05*L.w+')';pg.fillRect(0,0,420,520)}
  const y=FY(P.f)+10+Math.sin(t*1.7)*3,s=PK*(P.f===0?.9:1);g.save();g.globalAlpha=al*P.a*P.a;if(P.a<1)g.filter='blur('+((1-P.a)*7).toFixed(1)+'px)';g.translate(P.x,y);g.rotate(P.dir*(P.v>200?.05:P.v>0?.02:0));g.scale(P.dir*s*(1+(1-P.a)*.2),s*(1+Math.sin(t*2.1)*.008));g.drawImage(PCV,-210,-516);g.restore()}
function drawPani(){if(P.a<=0)return;const e=ease(P.pk);shadow(P.x,FY(P.f)+4,110,.35*P.a);g.save();g.globalCompositeOperation='lighter';const cy=FY(P.f)-150,gr=g.createRadialGradient(P.x,cy,0,P.x,cy,260);gr.addColorStop(0,'rgba(90,150,255,'+.13*P.a+')');gr.addColorStop(1,'rgba(90,150,255,0)');g.fillStyle=gr;g.fillRect(P.x-260,cy-260,520,520);g.restore();
  if(e<1)pani1(P.old,1-e);pani1(P.pose,e<1?Math.min(1,e*1.5):1);if(Math.random()<.14)S.fog.push({x:P.x-P.dir*(Math.random()*90-20),y:FY(P.f)-6-Math.random()*30,vx:-P.dir*(10+P.v*.15),vy:-5-Math.random()*9,r:18+Math.random()*24,t:0,l:1})}
let PUF=null;
function updFog(dt){for(const q of S.fog){q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.c===3)q.vy+=420*dt}S.fog=S.fog.filter(q=>q.t<q.l);
  const p=S.p;if(!S.skel&&!p.hide&&!S.death){S.br=(S.br??2)-dt*(P.st!=='away'&&P.f===pFloor()?2:1);if(S.br<0&&!stoveSafe(pFloor(),p.x,260)){S.br=2.2;for(let i=0;i<3;i++)S.fog.push({x:p.x+p.face*(22+i*5),y:p.y-146-(p.jh||0),vx:p.face*(24+i*8),vy:-8,r:7+i*3,t:0,l:1})}}}
const VS=['rgba(165,195,225,.5)','rgba(255,240,220,.4)','rgba(255,180,80,1)','rgba(190,160,100,.8)'];
function drawFog(){if(!PUF){PUF=VS.map(c=>{const k=document.createElement('canvas');k.width=k.height=64;const o=k.getContext('2d'),q=o.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,c);q.addColorStop(1,c.replace(/[\d.]+\)$/,'0)'));o.fillStyle=q;o.fillRect(0,0,64,64);return k})}
  g.save();for(const q of S.fog){const u=q.t/q.l,r=q.r*(1+u*.8)*(q.c===2?1.6:1);g.globalAlpha=(q.c===2?1:.62)*Math.sin(Math.PI*Math.min(1,u*1.05+.02));g.drawImage(PUF[q.c||0],q.x-r,q.y-r*.7,r*2,r*1.4)}g.restore()}

// ===== smrť: Tor zamrzne do ľadu, ľad praskne a Tor sa rozplynie na hviezdičky =====
function die(kind){if(S.death||S.flash>0||S.end||S.safeT>0)return;S.act=null;S.p.vx=0;S.p.jh=0;S.p.hide=null;S.p.uk=0;if(S.p.mode==='lad'){S.p.mode='walk';S.p.f=pFloor();S.p.y=FY(S.p.f)}S.death={t:0,kind};if(kind==='pani'){P.dir=Math.sign(S.p.x-P.x)||1;P.st='chyta';pose('utoci');sfx('pani-krik',.6,.8)}sfx('ice',.5,.8)}
function drawDeath(){const p=S.p,d=S.death,t=d.t,x=p.x,y=p.y+4,fl=d.kind==='pani'?P.dir>0:p.face<0,u=clamp(t/1.2,0,1),T0=1.75,fa=clamp(1-(t-T0-.15)/.5,0,1);
  if(fa>0){g.save();g.globalAlpha=fa;FROST=t<T0?u*.75:.3;GOLD=clamp((t-T0+.1)/.3,0,1);const k=d.kind==='pani'?'tor-chyteny-'+(1+Math.min(3,Math.floor(t/.2))):'tor-krci-'+(1+Math.min(5,Math.floor(t/.22)));litSprite('boy',k,x,y,fl,TORK);FROST=GOLD=0;g.restore()}
  const ia=clamp((t-.45)/.6,0,1)*clamp((T0+.12-t)/.12,0,1);if(ia>0)vec('lad',x,y+14,lerp(150,236,ease(clamp((t-.45)/.6,0,1))),{w:190,a:.6*ia});if(ia>0){g.save();g.globalAlpha=.62*ia;FROST=.45;litSprite('boy',d.kind==='pani'?'tor-chyteny-4':'tor-krci-6',x,y,fl,TORK);FROST=0;g.restore()}
  if(t>T0&&!d.cr){d.cr=1;sfx('ice',.6,1.2);sfx('shard',.5,.8)}stars(x,y,t-T0)}
function stars(x,y,tt){if(tt<=0)return;const r=(i,k)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5;return v-Math.floor(v)};g.save();g.globalCompositeOperation='lighter';for(let i=0;i<36;i++){const u=clamp((tt-r(i,1)*.3)/(.7+r(i,2)*.6),0,1);if(u<=0||u>=1)continue;const px=x+(r(i,3)-.5)*90+(r(i,5)-.5)*110*u,py=y-8-r(i,4)*190-(50+r(i,6)*150)*u,sz=(24+r(i,7)*34)*Math.sin(u*Math.PI);vec('hv'+Math.floor(r(i,8)*4),px,py,sz,{ay:.5,r:tt*(r(i,9)-.5)*4})}g.restore()}
function caught(){S.flash=1.4;S.lives--;S.death=null;setTimeout(()=>{sfx('mirror',.4);if(S.lives<=0){S.lives=3;say('Úplne som skrehol… ale oheň ma prebral. Skúsim to znova.',4)}else say(S.cp!=null?'Oheň v peci ma zohrial. Ešte to nevzdám.':'Zrkadlo ma vrátilo. Uhlík v lampáši zas tleje.',3.5)},700)}
function respawn(){const p=S.p,C=S.cp!=null?{f:STOVES[S.cp].f,x:STOVES[S.cp].x-60}:{f:3,x:1790};p.mode='walk';p.f=C.f;p.x=C.x;p.y=FY(C.f);p.vx=0;p.face=1;p.hide=null;p.uk=0;p.jh=0;p.mv=false;S.camSnap=1;S.safeT=3;S.heat=Math.max(S.heat,S.cp!=null?90:72);S.cold=0;P.st='away';P.a=0;P.nv=26;P.wait=0;P.grab=0;if(B.joined){B.f=p.f;B.x=p.x-60;B.st='follow';B.a=1}}

// ===== záver: studňa → Tor dá svoje teplo Mesiacu → pani už nemá čo vziať =====
function wellScene(){const p=S.p;p.vx=0;p.face=-1;sfx('memory',.5);S.cut={img:'sp-teplo',t:0,L:[[.4,'Na dne studne sa zaligotalo. Je tam Ela! Mrzne a bledne v mesačnom svetle.'],[4.4,'Mesiac: „Živý tu nevydrží. Dám ti cestu k nej… ale tvoje teplo si nechám ja!“'],[9.4,'Tor: „Vezmi si ho. Len nech Ela nezamrzne.“']],d:13,done(){S.trans=.01;sfx('ice',.5,.7)}}}
function finPani(dt){const p=S.p;S.finT=(S.finT||0)+dt;
  if(S.fin===1){P.a=0;P.st='away';if(p.f===1&&p.x>2540&&p.mode==='walk'){S.fin=2;S.finT=0;P.f=1;P.x=3020;P.dir=-1;pose('utoci');P.pk=1;sfx('pani-krik',.6);B.vr=3;sfx('burka-vrci',.6);say('Mrazivá pani ide až k ohňu: „Daj mi svoje teplo!“',4)}return}
  if(S.fin===2){P.a=Math.min(1,P.a+dt*.9);P.x-=0;const d=P.x-p.x;p.x=Math.min(p.x,P.x-96);if(d<250&&S.finT>1.6){S.fin=3;S.finT=0;S.fl=0}return}
  if(S.fin===3){p.x=Math.min(p.x,P.x-96);const T=[[.2,()=>{say('Siaha po ňom… ale jej prsty nič nenájdu.',2.8);sfx('ice',.3,1.4)}],[3,()=>{pose('stoji');say('Mrazivá pani: „Kde je tvoje teplo?“',3)}],[6.2,()=>say('Tor: „Už žiadne nemám. Dal som ho za Elu.“',3.2)],[9.6,()=>{say('Mrazivá pani: „Tak… teba už zima nebolí. Choď.“',3.6);sfx('pani-dych',.5,.85)}]];
    if(S.fl<T.length&&S.finT>T[S.fl][0]){T[S.fl][1]();S.fl++}if(S.finT>11.4){P.a=Math.max(0,P.a-dt*.32);snow(P.x,FY(1),dt,70);S.heap=1-P.a;if(P.a<=0){S.fin=4;say('Rozplynula sa na sneh. Cesta k bráne je voľná.',4)}}}}
// ===== pohyblivé časti nábytku: img/dom2n/truhla.webp (nástroj nastroje/dom2n-truhla.py), usadené 1:1 na maľbu =====
const TR={zad:[0,0,230,70,1985,822],zadT:[0,74,230,70,1985,822],seno:[0,148,230,70,1985,822],veko:[234,0,180,120,2050,752],vekoT:[234,124,180,120,2050,752],otvor:[418,0,320,510,2950,1080],kridlo:[0,350,240,540]};
const trd=(k,x,y)=>{const q=TR[k];g.drawImage(IMG.truhla,q[0],q[1],q[2],q[3],x??q[4],y??q[5],q[2],q[3])};
// truhlica: os pántov B→B+LW, predok veka je pri zatvorenej o LD, pri otvorenej o LU od pántov
const LB=[2067,851],LW=[138,15],LD=[-72,15.5],LU=[-3,-83],LA=1.62;
const LCAP=[[2132,861],[2150,852],[2190,844],[2206,849],[2208,866],[2133,884]];
// bočnica veka: drží sa pravého pántu, predný roh ide za predkom veka
function drawCap(V,co,si){const q=patch('vekoB',LCAP,.8),X=LB[0]+LW[0],Y=LB[1]+LW[1],ux=.2*si,uy=Math.max(.1,co),m21=-ux,m22=uy,m11=(V[0]-LD[1]*m21)/LD[0],m12=(V[1]-LD[1]*m22)/LD[0];g.save();g.transform(m11,m12,m21,m22,X-m11*X-m21*Y,Y-m12*X-m22*Y);g.drawImage(q.c,q.x,q.y);g.restore()}
const LTOP=[[1992,846],[1999,839],[2060,831],[2075,833],[2150,841],[2190,844],[2206,849],[2208,866],[2135,883],[2134,861],[2100,857],[2022,850]],LFR=[[1994,845],[2022,849],[2100,856],[2134,860],[2134,883],[1994,868]];
// zobrazenie, ktoré drží pánty na mieste a vektor v0 (v maľbe) prenesie na v1
function hinge(v0,v1){const [a,b]=LW,[c,d]=v0,D=a*d-b*c,m11=(a*d-v1[0]*b)/D,m21=(v1[0]*a-c*a)/D,m12=(b*d-v1[1]*b)/D,m22=(a*v1[1]-c*b)/D;g.transform(m11,m12,m21,m22,LB[0]-m11*LB[0]-m21*LB[1],LB[1]-m12*LB[0]-m22*LB[1])}
function drawChest(){if(!(S.lid>0)||!ok(IMG.truhla))return;const top=patch('vekoH',LTOP,.8),fr=patch('vekoP',LFR,.8),wm=clamp(S.fire[0]/3.4,0,1),an=S.lid*LA,co=Math.cos(an),si=Math.sin(an),V=[LD[0]*co+LU[0]*si,LD[1]*co+LU[1]*si];
  trd('zad');if(wm>0){g.save();g.globalAlpha=wm;trd('zadT');g.restore()}
  const heap=()=>{const k=clamp((S.lid-.12)/.4,0,1)*(1-.3*(S.pick||S.hay||0));if(k<=0)return;g.save();g.beginPath();g.rect(1980,780,235,120);g.clip();g.translate(0,882);g.scale(1,lerp(.55,1,k));g.translate(0,-882);trd('seno');g.restore()};
  const open=an>.27;if(co>.3)drawCap(V,co,si);if(open){g.save();hinge([LD[0]*Math.cos(LA)+LU[0]*Math.sin(LA),LD[1]*Math.cos(LA)+LU[1]*Math.sin(LA)],V);trd('veko');if(wm>0){g.globalAlpha=wm;trd('vekoT')}g.restore()}
  heap();if(!open){g.save();hinge(LD,V);g.drawImage(top.c,top.x,top.y);g.restore()}
  if(co>.05&&S.lid<1){const dx=V[0]-LD[0],dy=V[1]-LD[1];g.save();g.translate(LB[0]+LD[0]+dx,LB[1]+LD[1]+dy);g.transform(1,0,-.2*si,Math.max(.04,co),0,0);g.translate(-(LB[0]+LD[0]),-(LB[1]+LD[1]));g.drawImage(fr.c,fr.x,fr.y);g.restore()}}
// brána: mrežové krídlo sa točí na pántoch vľavo smerom do izby
const GA=[[3098,1149],[3236,1203],[3212,1561],[3088,1485]],GB=[[3128,1156],[2970,1164],[2958,1512],[3104,1494]];
function drawGate(){if(!S.gate||!ok(IMG.truhla))return;const u=S.gate,q=TR.kridlo;g.save();g.globalAlpha=clamp(u*7,0,1);trd('otvor');
  const an=u*2.2,k=(Math.cos(an)-Math.cos(2.2))/(1-Math.cos(2.2)),fw=Math.sin(an)/Math.sin(2.2)*(1-u)*1.1,L=(a,b,n)=>[lerp(GB[a][0],GA[a][0],n),lerp(GB[a][1],GA[a][1],n)],ht=L(0,0,1-u),hb=L(3,0,1-u),lt=L(1,0,k),lb=L(2,0,k);lt[1]-=fw*16;lb[1]+=fw*58;
  const N=48,H0=hb[1]-ht[1],H1=lb[1]-lt[1],gw=q[2]/N;for(let i=0;i<N;i++){const a=i/N,b=(i+1)/N,pr=v=>v*H0/(H1+(H0-H1)*v),A=pr(a),C=pr(b),xt=lerp(ht[0],lt[0],A),xb=lerp(hb[0],lb[0],A),yt=lerp(ht[1],lt[1],A),yb=lerp(hb[1],lb[1],A),xt2=lerp(ht[0],lt[0],C),yt2=lerp(ht[1],lt[1],C),dx=xt2-xt;
    g.save();g.transform(dx/gw,(yt2-yt)/gw,(xb-xt)/q[3],(yb-yt)/q[3],xt,yt);g.drawImage(IMG.truhla,q[0]+i*gw,q[1],gw,q[3],0,0,gw+(i<N-1?Math.min(2,.6*gw/Math.max(.5,Math.abs(dx))):0),q[3]);g.restore()}
  g.restore()}
// kopy slamy v pelechu: pod nimi od začiatku leží poleno, kosť alebo nič
function drawDig(){const y=FY(0)+2,q=TR.seno;if(!ok(IMG.truhla))return;for(const o of DIG){const u=o.u||0,c=S.ctl&&S.ctl.dig&&S.ctl.dig.o===o?Math.sin(S.t*38)*1.6:0;shadow(o.x,y,62,.42);
    if(o.it&&!(o.log&&(B.carry==='poleno'||S.got.poleno))){const X=o.x+lerp(27,4,u),Y=y-lerp(4,2,u)-Math.sin(u*Math.PI)*12;if(u<.5)it(o,X,Y);pile(o,u,c,y,q);if(u>=.5)it(o,X,Y)}else pile(o,u,c,y,q)}}
function it(o,x,y){g.save();g.filter='brightness(.8)';if(o.log)vec('poleno',x,y,34);else if(ok(IMG.kost))g.drawImage(IMG.kost,x-24,y-28,48,28);g.restore()}
function pile(o,u,c,y,q){const w=lerp(104,128,u),h=lerp(47,24,u);g.save();g.filter=lit(2)?'brightness(.72)':'brightness(.5) saturate(.55)';g.beginPath();g.rect(o.x-90,y-70,180,71);g.clip();g.drawImage(IMG.truhla,q[0]+14,q[1]+2,186,52,o.x-w/2+c,y-h+4,w,h);g.restore()}

function update(dt){const p=S.p,clr=()=>{for(const k in pressed)pressed[k]=false};
  if(S.note){S.note.a+=dt;if(S.note.a>.4&&Object.keys(pressed).some(k=>pressed[k]))S.note=null;clr();return}
  if(pressed.X){location.hash='';location.reload();return}S.t+=dt;
  if(S.cut){const c=S.cut;c.t+=dt;if(pressed.D||pressed.U){const n=c.L.find(l=>l[0]>c.t);if(n)c.t=n[0];else if(c.t>c.L[c.L.length-1][0]+1.2)c.t=c.d}if(c.t>=c.d){S.cut=null;c.done&&c.done()}clr();return}
  for(let i=0;i<3;i++)if(S.fire[i]>0)S.fire[i]+=dt;updMelt(dt);if(S.hurt>0)S.hurt-=dt;
  if(S.end>0){S.end+=dt;if(S.end>3&&!S.endDone){S.endDone=1;try{LUMI2HUB.done(2)}catch(e){}}if(S.end>3.5&&(pressed.D||pressed.U)){location.hash='';location.reload()}clr();return}
  if(S.trans>0){S.trans+=dt;if(S.trans>4.2){S.trans=0;S.skel=true;S.hold=null;S.flash=.5;S.flashK='mes';S.wellBark=0;S.fin=1;S.finT=0;say('Moje ruky… sú to kosti! …To nič. Ela, idem po teba.',5);setTimeout(()=>{if(S.fin===1)say('Búrka si ku mne ľahol. Kosti predsa miluje. K bráne, doprava!',5)},5600)}updFog(dt);clr();return}
  if(S.look){const q=S.look;q.t+=dt;if(q.t>q.at&&!q.w){q.w=1;q.go()}if(q.t>q.d){S.look=null;q.done()}updFog(dt);updBurka(dt);camera(dt);clr();return}
  if(S.safeT>0&&!(S.flash>0))S.safeT-=dt;
  if(S.flash>0){const o=S.flash;S.flash=Math.max(0,S.flash-dt);if(o>.7&&S.flash<=.7&&S.flashK!=='mes')respawn()}
  else if(S.death){S.death.t+=dt;if(S.death.t>3)caught()}
  else if(S.ctl)updCtl(dt);else updTor(dt);
  if(!S.death&&!(S.flash>.7)){updPani(dt);updHeat(dt)}P.pk=Math.min(1,P.pk+dt*3.4);updIce(dt);updFog(dt);updBurka(dt);
  // Búrka kňučí v senníku, kým ho Tor nenájde; po treťom ohni šteká pri studni
  if(B.st==='zima'&&p.f>=2&&!S.death){S.whT=(S.whT??1.2)-dt;if(S.whT<=0){S.whT=7+Math.random()*4;sfx('s-whine',p.f===2?.4:.22,1.35)}}
  if(all()&&!S.skel&&p.f===1&&!S.wellBark&&!S.act){S.wellBark=1;S.finB=1}
  if(S.wellBark&&!S.skel&&p.f===1){S.whT=(S.whT??0)-dt;if(S.whT<=0){S.whT=3.4;sfx('bark',.4,1.4);B.hop=.7}once('elab','Búrka šteká do studne. Niečo sa tam ligoce!',4)}
  if(S.msg){S.msg.a+=dt;if(S.msg.a>S.msg.d)S.msg=null}
  {const want=P.st==='chase'||S.death?1:P.st==='hunt'?.45:0;S.chase+=(want-S.chase)*Math.min(1,dt*(want?3:.6));if(started){const mv=LSET.mute?0:(LSET.mus??1);AU.mus.volume=clamp(.4*(1-S.chase),0,1)*mv;AU.chase.volume=clamp(.5*S.chase,0,1)*mv;
    let fv=0;STOVES.forEach((q,i)=>{if(lit(i)&&q.f===pFloor())fv=Math.max(fv,clamp(1-Math.abs(q.x-p.x)/900,0,1))});AU.fire.volume=fv*.45*(LSET.mute?0:(LSET.sfx??1))}}
  {const same=P.f===pFloor()&&!S.ctl,w=P.st==='warn'?clamp(P.t/3,0,1)*.75:P.a>.2&&same?clamp(1-Math.abs(P.x-p.x)/950,0,1)*(P.st==='chase'?1:.6):0,c=S.skel?0:Math.max(clamp(1-S.heat/22,0,1)*.7,clamp(S.cold/6,0,1));S.frost+=(Math.max(w,c)-S.frost)*Math.min(1,dt*2.2)}
  camera(dt);for(const q of S.dust){q.x+=q.vx*dt+Math.sin(S.t*.7+q.ph)*4*dt;q.y+=q.vy*dt;if(q.y>2100){q.y=60;q.x=300+Math.random()*3200}}clr()}

function camera(dt){const p=S.p,c=S.act&&S.act.cur,q=S.look,dg=S.ctl&&(S.ctl.s==='run'||S.ctl.s==='in'&&S.ctl.t>1),px=q?q.x:dg?B.x:c?c.x:p.x,py=q?q.y:dg?FY(0)-(B.jh||0)*.3:c?c.y:p.y,vw=VW/S.Z,vh=VH/S.Z,fc=dg?B.dir:p.face;S.la=(S.la??0)+((q?0:p.mv||dg&&B.mv?fc:fc*.5)*vw*.09-(S.la??0))*Math.min(1,dt*1.6);const tx=clamp(px-vw/2+S.la,0,W-vw),ty=clamp(py-vh*.78,0,H-vh);
  if(S.camSnap||S.t<.1){S.camSnap=0;S.cam=tx;S.camY=ty;S.cvx=S.cvy=0}
  const w=4.2,k=Math.min(dt,.05);for(const [a,v,tg] of [['cam','cvx',tx],['camY','cvy',ty]]){const x=S[a]-tg,vv=S[v]||0,tmp=(vv+w*x)*k;S[v]=(vv-w*tmp)*Math.exp(-w*k);S[a]=tg+(x+tmp)*Math.exp(-w*k)}}
for(let i=0;i<130;i++)S.dust.push({x:300+Math.random()*3200,y:Math.random()*2100,r:.8+Math.random()*1.8,vx:(Math.random()-.5)*7,vy:6+Math.random()*12,ph:Math.random()*6}); // jemné vločky

// ===== kreslenie =====
function ladder(L){if(!ok(IMG.rebrik))return;const x0=L.a.x,y0=FY(L.a.f)+6,x1=L.b.x,y1=FY(L.b.f)-46,len=Math.hypot(x1-x0,y1-y0),im=IMG.rebrik;g.save();g.translate(x0,y0);g.rotate(Math.atan2(x1-x0,y0-y1));g.drawImage(im,-38,-len,76,len);g.restore()}
const lean=L=>Math.atan2(L.b.x-L.a.x,FY(L.a.f)-FY(L.b.f));
function drawHidden(){const p=S.p,inn=!!p.hide,h=p.hide||p.uh,k=clamp(inn?p.hk??1:p.uk,0,1),e=ease(k),x0=inn?p.hx0??h.x:h.x,pk=S.t%8,pu=k>=1&&inn&&pk<2.6?pk/2.6:-1;
  const key=k>=1&&inn?'tor-skryty-'+(pu>=0?1+Math.floor(pu*7.99):1):'tor-krci-'+(1+Math.floor(k*7.99)),set=setOf('boy',key),fr=SPR[set]&&SPR[set].fr[key];if(!fr||!sprReady(set))return;
  const sc=TORK*(h.arch?lerp(1,.86,e):1),hh=-fr[5]*SPR[set].s*sc,y0=FY(h.f),peek=pu>=0?22*Math.sin(Math.PI*Math.min(1,pu*1.6))*(pu<.62?1:Math.max(0,1-(pu-.62)/.38)):0,x=lerp(x0,h.hx,e),y=lerp(y0,h.top-(h.arch?0:30)+hh,e)-(h.arch?0:peek);
  g.save();if(k>.55){g.beginPath();if(h.arch){g.moveTo(2597,1446);g.lineTo(2597,1352);g.bezierCurveTo(2600,1284,2694,1284,2697,1352);g.lineTo(2697,1446)}else g.rect(h.hx-200,0,400,h.bot);g.clip()}
  g.filter='brightness('+(1-(h.dark?.62:.28)*e)+') saturate('+(1-.35*e)+')';sprDraw(g,set,key,x,y,k>=1?S.hs.flip:h.hx<x0,sc);g.restore();
  if(k>.35){if(h.P)drawPatch('h'+h.hx+h.f,h.P);if(h.arch)drawPatch('slama',[[2597,1412],[2620,1400],[2650,1404],[2680,1398],[2697,1414],[2697,1450],[2597,1450]])}
  // slabé svetlo lampáša presvitá aj zo skrýše: podľa neho hráč vidí, koľko má tepla
  const l=S.heat/100*.35*e;g.save();g.globalCompositeOperation='lighter';const y2=h.top+20,gr=g.createRadialGradient(h.hx,y2,0,h.hx,y2,120);gr.addColorStop(0,'rgba(255,165,75,'+l+')');gr.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=gr;g.fillRect(h.hx-120,y2-120,240,240);g.restore()}
function drawActor(){const p=S.p,c=S.act&&S.act.cur;if(S.flash>.7&&S.flashK!=='mes')return;
  if(S.trans>0){const i=1+Math.min(7,Math.floor(S.trans/.52));g.save();g.shadowColor='#bcd4ff';g.shadowBlur=30*Math.sin(Math.min(1,S.trans/4.2)*Math.PI);sprDraw(g,'premena','tor-premena-'+i,p.x,p.y+4,false,TORK);g.restore();return}
  if(p.hide||p.uk>0){drawHidden();return}if(S.death){drawDeath();return}
  if(c){g.save();if(c.clip){g.beginPath();if(c.clip==='well')g.rect(WX-200,900,400,590);else g.rect(1000,1668,1900,420);g.clip()}
    let k=c.k;if(S.skel)k=k.startsWith('tor-rebrik')?'kost-rebrik-'+(1+(+k.slice(11)-1)%nfr('kost','kost-rebrik-')):k.startsWith('tor-chodza')?k.replace('tor','kost'):'kost-stoji-1';if(!SPR[S.skel?'kost':setOf('boy',k)].fr[k])k=S.skel?'kost-stoji-1':'tor-stoji-1';
    litSprite(S.skel?'kost':'boy',k,c.x,c.y+4,c.fl,TORK*(c.sc||1));const f=c.fl?-1:1,low=/dviha-[3-5]|truhla/.test(k),up=/retiazka-[2-5]/.test(k),rb=/rebrik|leze|zoskok/.test(k);drawLamp(c.x+(rb?30:f*(low?58:up?20:26)),c.y+(rb?-92:low?-74:up?-150:-84),Math.sin(S.t*4)*.08,rb?.85:1);
    g.restore();if(c.clip==='well')drawPatch('ring',RING);return}
  g.save();if(S.safeT>0)g.globalAlpha=.5+.5*Math.abs(Math.sin(S.t*10));if(p.mode==='lad'){g.translate(p.x,p.y+4);g.rotate(lean(p.lk));g.translate(-p.x,-p.y-4)}drawTor(p.x,p.y+4-(p.jh||0),p.face);g.restore()}
function drawHints(){const L=[];if(S.ctl){if(S.ctl.z==='pelech'&&!B.carry)for(const o of DIG)if(!o.done)L.push([o.x,FY(0)-34]);if(S.ctl.z==='koren'&&!B.carry)L.push([800,FY(0)-50]);if(B.carry)L.push([S.ctl.Z.in,FY(0)-70])}else for(const o of OBJ)if(o.hint&&!(o.vis&&!o.vis()))L.push(o.hint);
  g.save();g.globalCompositeOperation='lighter';L.forEach(([x,y],i)=>{const u=.5+.5*Math.sin(S.t*3.1+i*1.7),r=4+5*u,gr=g.createRadialGradient(x,y,0,x,y,r*2.6);gr.addColorStop(0,'rgba(255,236,170,'+(.55+.4*u)+')');gr.addColorStop(1,'rgba(255,200,90,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r*2.6,0,7);g.fill();
    g.strokeStyle='rgba(255,245,210,'+(.35+.5*u)+')';g.lineWidth=1.3;g.beginPath();g.moveTo(x-r*1.8,y);g.lineTo(x+r*1.8,y);g.moveTo(x,y-r*1.8);g.lineTo(x,y+r*1.8);g.stroke()});g.restore()}
const hudX=()=>MOB?Math.max(0,74*VH/(cv.clientHeight||VH)-64):0; // na mobile je vľavo hore tlačidlo pauzy
function drawFrozen(){for(const h of HIDES)if(h.ice>0){const a=clamp(Math.min((34-h.ice)*1.4,h.ice*.8),0,1);if(h.arch)vec('lad',2647,1452,128,{w:112,a:.9*a});else{// nábytok obrastie ľadom: vlastný výrez z maľby zbelie a okolo neho narastú kusy ľadu
    const k='h'+h.hx+h.f,q=patch(k,h.P),ki=k+'i';if(!q)continue;if(!PATCH[ki]){const n=document.createElement('canvas');n.width=q.c.width;n.height=q.c.height;const o=n.getContext('2d');o.drawImage(q.c,0,0);o.globalCompositeOperation='source-atop';const l=o.createLinearGradient(0,0,0,n.height);l.addColorStop(0,'rgba(215,236,255,.6)');l.addColorStop(.5,'rgba(130,190,240,.3)');l.addColorStop(1,'rgba(190,222,250,.5)');o.fillStyle=l;o.fillRect(0,0,n.width,n.height);PATCH[ki]={c:n,x:q.x,y:q.y}}
    const z=PATCH[ki];g.save();g.globalAlpha=a;g.drawImage(z.c,z.x,z.y);g.restore();const xs=h.P.map(v=>v[0]),x0=Math.min(...xs),x1=Math.max(...xs);vec('lad',x0+20,h.bot+14,54*a,{a:.92});vec('lad',x1-24,h.bot+16,70*a,{a:.92,fl:1});vec('sneh',h.hx,h.bot+18,34,{a})}}}
function drawShards(){const t=S.t;if(ok(IMG.ulomok))SHARDS.forEach((q,i)=>{if(S.shards.includes(i))return;const ice=i>0,y=FY(q.f)-(ice?46:28),u=S.thw&&S.thw.i===i&&S.act?S.thw.u:0;g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(q.x,y,0,q.x,y,70);gr.addColorStop(0,'rgba(170,200,255,.45)');gr.addColorStop(1,'rgba(170,200,255,0)');g.fillStyle=gr;g.fillRect(q.x-70,y-70,140,140);g.restore();if(ice)shadow(q.x,FY(q.f)+2,50,.4);
    g.drawImage(IMG.ulomok,ice?0:(Math.floor(t*8+i)%8)*256,0,256,256,q.x-28,y-28,56,56);if(ice)vec('lad',q.x,FY(q.f)+8,92*(1-u*.7),{a:.72*(1-u*.8)})})}
function render(){const Z=S.Z,t=S.t,p=S.p;if(S.note===undefined)S.note=null;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#05040a';g.fillRect(0,0,VW,VH);const cx=S.cam,cy=S.camY;g.setTransform(Z,0,0,Z,-cx*Z,-cy*Z);
  drawHouse();drawGate();drawChest();
  STOVES.forEach(drawStove);for(const L of LINKS)ladder(L);
  if(S.ctl?S.ctl.z==='koren':!S.got.uhlie){if(B.carry!=='uhlie'&&!S.got.uhlie){shadow(800,FY(0)-2,34,.4);vec('uhlie',800,FY(0)+4,48)}}
  if(p.f===0||S.ctl||p.f===1)drawDig();drawShards();drawIce();if(S.heap>0)vec('sneh',P.x,FY(1)+12,90*S.heap,{a:Math.min(1,S.heap*1.5)});if(!(p.hide&&p.hide.ice>0))drawFrozen();drawHints();
  const c=S.act&&S.act.cur,hid=p.hide||p.uk>0;if(!(S.flash>.7)&&!hid&&p.mode==='walk'&&!(c&&c.clip))shadow(c?c.x:p.x,(c?c.y:p.y)+2,56*(1-Math.min(.5,(p.jh||0)/300)),.5);
  if(hid){drawActor();if(p.hide&&p.hide.ice>0)drawFrozen();drawBurka();drawPani();drawFog()}else if(S.death){drawBurka();drawPani();drawActor();drawFog()}else{drawPani();if(!(B.ride>.2))drawBurka();drawActor();if(B.ride>.2)drawBurka();drawFog()}
  drawPut();if(S.pick>0){const k=S.pick;vec('seno',lerp(2112,2098,k),lerp(872,FY(2)-88,k),lerp(48,58,k))}
  g.globalCompositeOperation='lighter';for(const L of LIGHTS){if(!Lon(L))continue;const fl=L[4]===2?.8+.2*Math.sin(t*1.4+L[0]):L[4]?.9+.08*Math.sin(t*11+L[0])+.05*Math.sin(t*23):1,r=L[2]*fl,gr=g.createRadialGradient(L[0],L[1],0,L[0],L[1],r);gr.addColorStop(0,'rgba('+L[3]+',.16)');gr.addColorStop(1,'rgba('+L[3]+',0)');g.fillStyle=gr;g.fillRect(L[0]-r,L[1]-r,r*2,r*2)}
  for(const q of S.dust){g.fillStyle='rgba(220,230,255,'+.25*(.5+.5*Math.sin(t*1.3+q.ph))+')';g.beginPath();g.arc(q.x,q.y,q.r,0,7);g.fill()}
  if(S.trans>0){const a=Math.sin(Math.min(1,S.trans/4.2)*Math.PI),gr=g.createLinearGradient(0,p.y-700,0,p.y);gr.addColorStop(0,'rgba(170,205,255,0)');gr.addColorStop(1,'rgba(190,215,255,'+.55*a+')');g.fillStyle=gr;g.beginPath();g.moveTo(p.x-30,p.y-620);g.lineTo(p.x+30,p.y-620);g.lineTo(p.x+95,p.y+6);g.lineTo(p.x-95,p.y+6);g.fill()}
  g.globalCompositeOperation='source-over';
  // ===== obrazovka =====
  g.setTransform(1,0,0,1,0,0);if(S.frost>.02){const th=S.frost,vg=g.createRadialGradient(VW/2,VH/2,VH*(.62-.3*th),VW/2,VH/2,VH*1.02);vg.addColorStop(0,'rgba(150,195,240,0)');vg.addColorStop(1,'rgba(185,218,250,'+(.72*th*(.88+.12*Math.sin(t*5)))+')');g.fillStyle=vg;g.fillRect(0,0,VW,VH)}
  {const gr=g.createRadialGradient(VW/2,VH*.55,VH*.4,VW/2,VH*.55,VH);gr.addColorStop(0,'rgba(3,2,10,0)');gr.addColorStop(1,'rgba(3,2,10,.5)');g.fillStyle=gr;g.fillRect(0,0,VW,VH)}
  let hint='',hx=p.x,hy=p.hide?p.hide.top-(p.hide.arch?52:62):p.y-215;if(S.ctl){const o=ctlNear();if(o){hint='▼ '+o.lab;hx=B.x;hy=FY(0)-130}}else if(p.hide)hint='▼ vyliezť zo skrýše';else if(p.mode==='walk'&&!p.jh&&!S.act&&!S.death){const n=near(p);if(n)hint='▼ '+n.lab();else if(linkAt(p,1))hint='▲ vyliezť';else if(linkAt(p,-1))hint='▼ zliezť dole';if(n&&linkAt(p,1))hint+=' · ▲ vyliezť'}
  if(hint&&!S.cut&&!S.trans&&!S.look){const sx=clamp((hx-cx)*Z,150,VW-150),sy=Math.max(100,(hy-cy)*Z);g.font='600 20px "EB Garamond",serif';g.textAlign='center';const w=g.measureText(hint).width+24;g.fillStyle='rgba(10,8,20,.65)';g.fillRect(sx-w/2,sy-22,w,30);g.fillStyle='#f3e9d2';g.fillText(hint,sx,sy)}
  for(let i=0;i<3;i++){const x=VW-62-i*50,on=i<S.lives,i2=IMG[on?'zivot-on':'zivot-off'];if(ok(i2))g.drawImage(i2,x,8,50*(on?1+.03*Math.sin(t*9+i*2):1),50)}
  if(ok(IMG.ulik)){g.drawImage(IMG.ulik,VW-250,16,36,36);g.font='700 22px "EB Garamond",serif';g.textAlign='left';g.fillStyle='#dfe8ff';g.fillText(S.shards.length+'/3',VW-210,42)}
  const HX=hudX();g.save();g.translate(HX,0);
  if(ok(IMG['ik-zosit'])){g.fillStyle='rgba(10,8,20,.5)';g.beginPath();g.arc(92,38,28,0,7);g.fill();g.drawImage(IMG['ik-zosit'],72,18,40,40)}
  if(!S.skel){// lampáš s teplom, tri ohne a vec v ruke
    const h=S.heat/100,low=S.heat<25&&Math.sin(t*9)>0;g.fillStyle='rgba(10,8,20,.62)';g.beginPath();g.roundRect(134,8,S.hold?410:262,60,30);g.fill();g.lineWidth=5;g.strokeStyle='rgba(120,150,190,.35)';g.beginPath();g.arc(166,38,24,0,7);g.stroke();g.strokeStyle=low?'#fff':h>.5?'#ffb648':h>.25?'#ff8a3a':'#ff5a3a';g.beginPath();g.arc(166,38,24+(S.pulse||0)*3,-Math.PI/2,-Math.PI/2+Math.PI*2*h);g.stroke();g.save();if(h<=0)g.filter='saturate(.2)';vec('lampa',166,57,38);g.restore();
    for(let i=0;i<3;i++){const x=222+i*56,on=lit(i);g.fillStyle=on?'rgba(255,150,50,.25)':'rgba(120,150,190,.14)';g.beginPath();g.arc(x,38,22,0,7);g.fill();if(ok(IMG.ohen)){g.save();if(!on){g.globalAlpha=.3;g.filter='saturate(0)'}g.drawImage(IMG.ohen,(on?Math.floor(t*10+i*3)%8:0)*183+38,14,130,172,x-16,16,32,42);g.restore()}}
    if(S.hold){const q=ITEMS[S.hold];vec(S.hold,400,60,40);g.font='600 18px "EB Garamond",serif';g.textAlign='left';g.fillStyle='#f3e9d2';g.fillText(q.n,426,44)}}g.restore();
  if(S.msg&&!S.cut){const a=clamp(Math.min(S.msg.a*4,(S.msg.d-S.msg.a)*3),0,1);g.save();g.globalAlpha=a;g.font='600 22px "EB Garamond",serif';g.textAlign='center';const w=Math.min(VW-80,g.measureText(S.msg.t).width+40);g.fillStyle='rgba(10,8,22,.78)';g.fillRect(VW/2-w/2,VH-118,w,44);g.fillStyle='#f3e9d2';g.fillText(S.msg.t,VW/2,VH-89,w-20);g.restore()}
  if(S.note){const a=Math.min(1,S.note.a*3);g.save();g.globalAlpha=a*.75;g.fillStyle='#05030a';g.fillRect(0,0,VW,VH);g.globalAlpha=a;
    // otvorený Elin zošit: vľavo jej kresbičky, vpravo jej vlastné zápisky (nie návod)
    const zi=IMG.zosit,R=1600/1067,w=Math.min(VW*.94,(VH-40)*R),h=w/R,x0=(VW-w)/2,y0=(VH-h)/2-8+(1-a)*30;
    if(ok(zi))g.drawImage(zi,x0,y0,w,h);
    const px=x0+w*.545,py=y0+h*.13,lw=w*.35,lh=h*.047;g.save();g.translate(px,py);g.rotate(-.012);g.fillStyle='rgba(38,30,60,.86)';g.textAlign='left';
    let fs=Math.max(10,Math.round(lh*.6));g.font='italic '+fs+'px "EB Garamond",serif';let row=0;
    for(const para of NOTE){const ws=para.split(' ');let line='';for(const wd of ws){const t=line?line+' '+wd:wd;if(g.measureText(t).width>lw&&line){g.fillText(line,0,row*lh);row++;line=wd}else line=t}g.fillText(line,0,row*lh);row+=1.25}
    g.restore();g.font=Math.max(11,Math.round(h*.022))+'px "EB Garamond",serif';g.fillStyle='rgba(230,215,180,.75)';g.textAlign='center';g.fillText('stlač kláves alebo ťukni · znova otvoríš klávesom Z alebo ťuknutím na zošit hore',VW/2,Math.min(VH-8,y0+h+18));g.restore()}
  if(S.cut){const c=S.cut,a=clamp(Math.min(c.t*2,(c.d-c.t)*2),0,1),i2=IMG[c.img];g.save();g.fillStyle='rgba(3,2,10,'+a+')';g.fillRect(0,0,VW,VH);g.globalAlpha=a;if(ok(i2)){const z=1+c.t*.008,sc=Math.max(VW/i2.naturalWidth,VH/i2.naturalHeight)*z,w=i2.naturalWidth*sc,h=i2.naturalHeight*sc;g.drawImage(i2,(VW-w)/2,(VH-h)/2,w,h)}
    const gr=g.createLinearGradient(0,VH*.62,0,VH);gr.addColorStop(0,'rgba(4,3,12,0)');gr.addColorStop(1,'rgba(4,3,12,.92)');g.fillStyle=gr;g.fillRect(0,0,VW,VH);let l=null;for(const q of c.L)if(c.t>q[0])l=q;if(l){g.globalAlpha=a*clamp((c.t-l[0])*2.5,0,1);g.font='600 28px "EB Garamond",serif';g.textAlign='center';g.fillStyle='#f6ecd6';g.fillText(l[1],VW/2,VH-60,VW-80)}g.restore()}
  if(S.end>0){const a=Math.min(1,S.end/1.5);g.fillStyle='rgba(230,238,255,'+a+')';g.fillRect(0,0,VW,VH);if(S.end>1.5){g.fillStyle='rgba(20,16,40,'+Math.min(1,S.end-1.5)+')';g.textAlign='center';g.font='700 40px "Cinzel Decorative",serif';g.fillText('Koniec Domu 2',VW/2,VH/2-30);g.font='600 24px "EB Garamond",serif';g.fillText('Tor dal Mesiacu svoje teplo, aby Ela nezamrzla. Úlomky Mesiaca: '+S.shards.length+'/3',VW/2,VH/2+20);if(S.end>3.5)g.fillText('▼ späť',VW/2,VH/2+70)}}
  if(S.flash>0){const a=S.flash>.7?(1.4-S.flash)/.7:S.flash/.7,e=ease(clamp(a,0,1));g.fillStyle=S.flashK==='mes'?'rgba(200,220,255,'+e+')':'rgba(6,12,26,'+e+')';g.fillRect(0,0,VW,VH);if(S.flash<=.02)S.flashK=null}
  if(t<9&&!S.note){g.globalAlpha=Math.min(1,(9-t)/2);g.font='600 19px "EB Garamond",serif';g.textAlign='center';g.fillStyle='#d8cdee';g.fillText('Drž lampáš teplý a zapáľ tri ohne. ▼ použiť alebo schovať sa, ▲ hore a skok, '+(MOB?'zošit hore':'Z')+' = Elin zošit',VW/2,VH-20,VW-40);g.globalAlpha=1}}
window.LUMI2={S,P,B,OBJ,HIDES,STOVES,DIG,ICIC,near:()=>near(S.p),update,render,arrive,melt,tp(f,x){S.p.f=f;S.p.x=x;S.p.y=FY(f);S.p.mode='walk';S.p.hide=null;S.camSnap=1}};
say('Au… kde to som? Všetko je tu z ľadu. A dole niekto kňučí… to je predsa Búrka!',5);
let last=performance.now();
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;if(!window.LUMI2.stop){update(dt);render()}requestAnimationFrame(loop)}
requestAnimationFrame(loop);
})();
