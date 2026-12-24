// LUMI 2 – Dom 2 nanovo: Psí dom za zrkadlom (rez domu s hĺbkou, maľba ElevenLabs), naháňa Hmlový pes
// Systém vecí: Tor nesie v ruke vždy len jednu vec a podľa nej vonia. Pes ide po pachu, nie po zraku.
(()=>{
const cv=document.getElementById('c'),VH=720;let g=cv.getContext('2d');let VW=1280;
// na celú obrazovku: šírka plátna podľa pomeru strán displeja (bez čiernych pásov a bez deformácie)
function fit(){const a=innerWidth/innerHeight;VW=Math.round(Math.max(900,Math.min(1800,VH*a)));if(cv.width!==VW)cv.width=VW;cv.height=VH;
  const s=Math.min(innerWidth/VW,innerHeight/VH);cv.style.width=Math.round(VW*s)+'px';cv.style.height=Math.round(VH*s)+'px'}
addEventListener('resize',fit);fit();
function goFull(){const d=document;if(d.fullscreenElement||d.webkitFullscreenElement)return;const el=d.documentElement;try{const r=(el.requestFullscreen||el.webkitRequestFullscreen).call(el);if(r&&r.then)r.then(()=>{try{screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}).catch(()=>{})}catch(e){}}
const MOB=matchMedia('(pointer:coarse)').matches;
const T2=document.getElementById('touch2');if(T2)T2.style.visibility='visible';
const V='?v=2402b';
const IMG={};const im=(k,s)=>{IMG[k]=new Image();IMG[k].src=s+V};
for(const k of ['dom','pes','stavy'])im(k,'img/dom2n/'+k+'.webp');
for(const k of ['zivot-on','zivot-off','lampas'])im(k,'img/dom1n/'+k+'.webp');im('zosit','img/dom2n/zosit.webp');
im('rebrik','img/prostredie/rebrik-drevo.webp');im('ulomok','img/efekty/ulomok.webp');im('ulik','img/efekty/ulomok-ikona.webp');
im('ik-klucik','img/dom1/ikona-klucik.webp');im('ik-zosit','img/dom1/ikona-zosit.webp');
im('kost','img/dom2/velka-kost.webp');im('piscalka','img/dom2/piscalka.webp');im('vrana1','img/dom2/vrana-1.webp');im('vrana3','img/dom2/vrana-3.webp');
im('sp-burka','img/dom2/spomienka-burka.webp');im('sp-teplo','img/dom2/spomienka-teplo.webp');
const ok=i=>i&&i.complete&&i.naturalWidth>0;
if(typeof SPR!=='undefined'){SPR.tor21={img:'img/tor21.webp?v=2302p',s:.5,fr:{"tor-krci-1":[0,0,101,345,-51,-344],"tor-krci-2":[103,0,101,344,-51,-343],"tor-krci-3":[206,0,129,303,-65,-302],"tor-krci-4":[337,0,153,248,-77,-247],"tor-krci-5":[492,0,159,216,-80,-215],"tor-krci-6":[653,0,162,195,-82,-194],"tor-krci-7":[817,0,157,185,-79,-184],"tor-krci-8":[976,0,155,180,-78,-179],"tor-skryty-1":[1133,0,154,179,-78,-178],"tor-skryty-2":[1289,0,156,177,-79,-176],"tor-skryty-3":[1447,0,154,178,-78,-177],"tor-skryty-4":[1603,0,158,195,-80,-194],"tor-skryty-5":[1763,0,150,200,-76,-199],"tor-skryty-6":[1915,0,145,204,-73,-203],"tor-skryty-7":[2062,0,144,204,-73,-203],"tor-skryty-8":[2208,0,156,191,-79,-190],"tor-vlieza-1":[2366,0,101,346,-51,-345],"tor-vlieza-2":[2469,0,160,302,-81,-301],"tor-vlieza-3":[2631,0,121,255,-61,-254],"tor-vlieza-4":[2754,0,119,261,-60,-260],"tor-vlieza-5":[2875,0,121,261,-61,-260],"tor-vlieza-6":[2998,0,135,262,-68,-261],"tor-vlieza-7":[3135,0,213,224,-107,-223],"tor-vlieza-8":[3350,0,291,183,-146,-182],"tor-vlieza-9":[3643,0,314,177,-158,-176],"tor-vlieza-10":[0,348,287,167,-144,-166],"tor-vlieza-11":[289,348,266,124,-134,-123],"tor-vlieza-12":[557,348,256,100,-129,-99],"tor-vylieza-1":[815,348,258,102,-130,-101],"tor-vylieza-2":[1075,348,265,124,-133,-123],"tor-vylieza-3":[1342,348,257,158,-129,-157],"tor-vylieza-4":[1601,348,270,197,-136,-196],"tor-vylieza-5":[1873,348,303,202,-152,-201],"tor-vylieza-6":[2178,348,272,198,-137,-197],"tor-vylieza-7":[2452,348,224,265,-113,-264],"tor-vylieza-8":[2678,348,176,299,-89,-298],"tor-vylieza-9":[2856,348,120,342,-61,-341],"tor-vylieza-10":[2978,348,100,346,-51,-345]}};SPR.tik21={img:'img/tik21.webp?v=2302p',s:.5,fr:{"tik-cupita-1":[0,0,124,403,-62,-401],"tik-cupita-2":[126,0,159,392,-79,-390],"tik-cupita-3":[287,0,151,400,-75,-398],"tik-cupita-4":[440,0,128,404,-64,-402],"tik-cupita-5":[570,0,156,399,-78,-397],"tik-cupita-6":[728,0,130,399,-65,-397],"tik-cupita-7":[860,0,150,394,-75,-392],"tik-cupita-8":[1012,0,150,401,-75,-399],"tik-cupita-9":[1164,0,124,403,-62,-401],"tik-cupita-10":[1290,0,127,403,-63,-401],"tik-cupita-11":[1419,0,166,395,-83,-393],"tik-cupita-12":[1587,0,127,397,-63,-395],"tik-cupita-13":[1716,0,158,392,-79,-390],"tik-cupita-14":[1876,0,128,404,-64,-402],"tik-cupita-15":[2006,0,160,399,-80,-397],"tik-cupita-16":[2168,0,151,396,-75,-394],"tik-rychlo-1":[2321,0,189,399,-94,-397],"tik-rychlo-2":[2512,0,224,390,-112,-388],"tik-rychlo-3":[2738,0,192,388,-96,-386],"tik-rychlo-4":[2932,0,187,397,-93,-395],"tik-rychlo-5":[3121,0,207,392,-103,-390],"tik-rychlo-6":[3330,0,244,383,-122,-381],"tik-rychlo-7":[3576,0,227,386,-113,-384],"tik-rychlo-8":[3805,0,191,397,-95,-395],"tik-rychlo-9":[0,406,191,389,-95,-387],"tik-rychlo-10":[193,406,220,393,-110,-391],"tik-rychlo-11":[415,406,246,387,-123,-385],"tik-rychlo-12":[663,406,223,387,-111,-385]}}}
if(typeof SPR!=='undefined'){SPR.tor22={img:'img/tor22.webp?v=2302y',s:.5,fr:{"tor-paka-1":[0,0,100,346,-51,-345],"tor-paka-2":[102,0,119,344,-60,-343],"tor-paka-3":[223,0,154,340,-78,-339],"tor-paka-4":[379,0,234,333,-118,-332],"tor-paka-5":[615,0,232,333,-117,-332],"tor-paka-6":[849,0,192,339,-97,-338],"tor-paka-7":[1043,0,187,320,-94,-319],"tor-paka-8":[1232,0,189,316,-95,-315],"tor-paka-9":[1423,0,185,323,-93,-322],"tor-paka-10":[1610,0,190,314,-96,-313],"tor-ventil-1":[1802,0,171,345,-86,-344],"tor-ventil-2":[1975,0,169,345,-85,-344],"tor-ventil-3":[2146,0,177,346,-89,-345],"tor-ventil-4":[2325,0,155,346,-78,-345],"tor-ventil-5":[2482,0,147,346,-74,-345],"tor-ventil-6":[2631,0,144,341,-73,-340],"tor-ventil-7":[2777,0,161,336,-81,-335],"tor-ventil-8":[2940,0,153,334,-77,-333],"tor-ventil-9":[3095,0,162,335,-82,-334],"tor-ventil-10":[3259,0,140,339,-71,-338],"tor-ventil-11":[3401,0,159,341,-80,-340],"tor-ventil-12":[3562,0,174,342,-88,-341],"tor-studna-1":[3738,0,141,385,-71,-384],"tor-studna-2":[3881,0,145,385,-73,-384],"tor-studna-3":[0,387,161,385,-81,-384],"tor-studna-4":[163,387,187,385,-94,-384],"tor-studna-5":[352,387,175,385,-88,-384],"tor-studna-6":[529,387,162,385,-83,-384],"tor-studna-7":[693,387,157,385,-79,-384],"tor-studna-8":[852,387,141,385,-71,-384],"tor-studna-9":[995,387,154,385,-78,-384],"tor-studna-10":[1151,387,173,385,-87,-384],"tor-studna-11":[1326,387,175,385,-89,-384],"tor-studna-12":[1503,387,160,385,-82,-384],"tor-retiazka-1":[1665,387,100,346,-51,-345],"tor-retiazka-2":[1767,387,180,348,-91,-347],"tor-retiazka-3":[1949,387,112,385,-57,-384],"tor-retiazka-4":[2063,387,109,385,-55,-384],"tor-retiazka-5":[2174,387,111,385,-56,-384],"tor-retiazka-6":[2287,387,145,324,-73,-323],"tor-retiazka-7":[2434,387,112,254,-57,-253],"tor-retiazka-8":[2548,387,116,253,-59,-252],"tor-retiazka-9":[2666,387,107,333,-54,-332],"tor-retiazka-10":[2775,387,101,345,-51,-344],"tor-truhla-1":[2878,387,100,346,-51,-345],"tor-truhla-2":[2980,387,101,340,-51,-339],"tor-truhla-3":[3083,387,195,285,-98,-284],"tor-truhla-4":[3280,387,196,265,-99,-264],"tor-truhla-5":[3478,387,225,261,-113,-260],"tor-truhla-6":[3705,387,223,259,-112,-258],"tor-truhla-7":[0,774,228,285,-115,-284],"tor-truhla-8":[230,774,163,320,-82,-319],"tor-truhla-9":[395,774,203,317,-102,-316],"tor-truhla-10":[600,774,211,315,-106,-314],"tor-dviha-1":[813,774,100,346,-51,-345],"tor-dviha-2":[915,774,113,342,-57,-341],"tor-dviha-3":[1030,774,176,276,-89,-275],"tor-dviha-4":[1208,774,187,247,-94,-246],"tor-dviha-5":[1397,774,171,290,-86,-289],"tor-dviha-6":[1570,774,115,345,-58,-344],"tor-dviha-7":[1687,774,101,347,-51,-346],"tor-dviha-8":[1790,774,98,347,-50,-346],"tor-leze-1":[1890,774,100,346,-51,-346],"tor-leze-2":[1992,774,163,347,-82,-347],"tor-leze-3":[2157,774,192,350,-97,-350],"tor-leze-4":[2351,774,178,336,-90,-336],"tor-leze-5":[2531,774,170,332,-86,-332],"tor-leze-6":[2703,774,183,289,-92,-289],"tor-leze-7":[2888,774,209,218,-105,-218],"tor-leze-8":[3099,774,196,195,-99,-195],"tor-leze-9":[3297,774,174,204,-88,-204],"tor-leze-10":[3473,774,161,217,-81,-217],"tor-zoskok-1":[3636,774,160,218,-81,-218],"tor-zoskok-2":[3798,774,224,334,-113,-334],"tor-zoskok-3":[0,1126,247,301,-124,-301],"tor-zoskok-4":[249,1126,177,291,-89,-291],"tor-zoskok-5":[428,1126,178,213,-90,-213],"tor-zoskok-6":[608,1126,167,294,-84,-294],"tor-zoskok-7":[777,1126,102,349,-51,-349],"tor-zoskok-8":[881,1126,100,346,-51,-346],"tor-chyteny-1":[983,1126,124,311,-63,-310],"tor-chyteny-2":[1109,1126,188,343,-95,-342],"tor-chyteny-3":[1299,1126,128,358,-65,-357],"tor-chyteny-4":[1429,1126,115,373,-58,-372],"tor-chyteny-5":[1546,1126,245,317,-123,-316],"tor-chyteny-6":[1793,1126,197,348,-99,-347],"tor-chyteny-7":[1992,1126,269,363,-135,-362],"tor-chyteny-8":[2263,1126,202,367,-102,-366],"tor-zapostel-1":[2467,1126,101,343,-51,-342],"tor-zapostel-2":[2570,1126,122,316,-62,-315],"tor-zapostel-3":[2694,1126,197,261,-99,-260],"tor-zapostel-4":[2893,1126,230,228,-116,-227],"tor-zapostel-5":[3125,1126,229,218,-115,-217],"tor-zapostel-6":[3356,1126,229,218,-115,-217],"tor-zapostel-7":[3587,1126,229,210,-115,-209],"tor-zapostel-8":[3818,1126,229,200,-115,-199],"tor-zapostel-9":[0,1501,229,194,-115,-193],"tor-zapostel-10":[231,1501,229,194,-115,-193],"tor-plazi-1":[462,1501,314,177,-158,-176],"tor-plazi-2":[778,1501,279,174,-140,-173],"tor-plazi-3":[1059,1501,291,173,-146,-172],"tor-plazi-4":[1352,1501,308,180,-155,-179],"tor-plazi-5":[1662,1501,307,173,-154,-172],"tor-plazi-6":[1971,1501,291,172,-146,-171],"tor-plazi-7":[2264,1501,300,175,-151,-174],"tor-plazi-8":[2566,1501,318,177,-160,-176],"tor-plazi-9":[2886,1501,286,174,-144,-173],"tor-plazi-10":[3174,1501,291,172,-146,-171],"tor-plazi-11":[3467,1501,291,175,-146,-174],"tor-plazi-12":[3760,1501,303,180,-152,-179]}};SPR.tik22={img:'img/tik22.webp?v=2302v',s:.5,fr:{"tik-hlada-1":[0,0,125,403,-62,-401],"tik-hlada-2":[127,0,169,400,-84,-398],"tik-hlada-3":[298,0,221,340,-110,-338],"tik-hlada-4":[521,0,251,302,-125,-300],"tik-hlada-5":[774,0,249,303,-124,-301],"tik-hlada-6":[1025,0,276,305,-138,-303],"tik-hlada-7":[1303,0,288,305,-144,-303],"tik-hlada-8":[1593,0,280,317,-141,-315],"tik-hlada-9":[1875,0,209,375,-104,-373],"tik-hlada-10":[2086,0,172,402,-86,-400],"tik-hlada-11":[2260,0,163,403,-82,-401],"tik-hlada-12":[2425,0,163,403,-81,-401],"tik-pocuva-1":[2590,0,125,403,-62,-401],"tik-pocuva-2":[2717,0,129,414,-64,-412],"tik-pocuva-3":[2848,0,169,409,-84,-407],"tik-pocuva-4":[3019,0,174,421,-87,-419],"tik-pocuva-5":[3195,0,157,439,-78,-437],"tik-pocuva-6":[3354,0,182,439,-91,-437],"tik-pocuva-7":[3538,0,168,439,-84,-437],"tik-pocuva-8":[3708,0,175,439,-87,-437],"tik-hore-1":[3885,0,125,403,-62,-401],"tik-hore-2":[0,441,151,396,-75,-394],"tik-hore-3":[153,441,167,372,-83,-370],"tik-hore-4":[322,441,232,374,-116,-372],"tik-hore-5":[556,441,213,439,-106,-437],"tik-hore-6":[771,441,190,439,-95,-437],"tik-hore-7":[963,441,155,438,-77,-436],"tik-hore-8":[1120,441,155,438,-77,-436],"tik-stahuje-1":[1277,441,125,403,-62,-401],"tik-stahuje-2":[1404,441,273,405,-136,-403],"tik-stahuje-3":[1679,441,234,424,-117,-422],"tik-stahuje-4":[1915,441,226,431,-113,-429],"tik-stahuje-5":[2143,441,225,432,-112,-430],"tik-stahuje-6":[2370,441,185,439,-93,-437],"tik-stahuje-7":[2557,441,274,357,-137,-355],"tik-stahuje-8":[2833,441,199,337,-99,-335],"tik-vzdava-1":[3034,441,125,403,-62,-401],"tik-vzdava-2":[3161,441,147,384,-73,-382],"tik-vzdava-3":[3310,441,159,375,-79,-373],"tik-vzdava-4":[3471,441,150,398,-75,-396],"tik-vzdava-5":[3623,441,185,376,-92,-374],"tik-vzdava-6":[3810,441,145,400,-73,-398],"tik-vzdava-7":[0,882,180,397,-90,-395],"tik-vzdava-8":[182,882,164,399,-82,-397],"tik-vzdava-9":[348,882,200,397,-100,-395],"tik-vzdava-10":[550,882,216,394,-108,-392]}};SPR.drob={img:'img/drobnosti.webp?v=2302v',s:.5,fr:{"kaca-1":[0,0,70,117,-35,-61],"kaca-2":[72,0,71,117,-36,-61],"kaca-3":[145,0,71,118,-36,-61],"kaca-4":[218,0,70,118,-35,-61],"kaca-5":[290,0,70,118,-35,-61],"kaca-6":[362,0,70,118,-35,-61],"kaca-7":[434,0,70,117,-35,-61],"kaca-8":[506,0,70,117,-35,-61],"lopta-1":[578,0,116,114,-58,-57],"lopta-2":[696,0,116,114,-58,-57],"lopta-3":[814,0,116,113,-59,-56],"lopta-4":[932,0,116,113,-59,-56],"lopta-5":[1050,0,116,114,-59,-57],"lopta-6":[1168,0,116,113,-59,-57],"lopta-7":[1286,0,115,113,-58,-57],"lopta-8":[1403,0,116,113,-58,-57],"mys-1":[1521,0,113,86,-55,-29],"mys-2":[1636,0,112,87,-54,-30],"mys-3":[1750,0,110,88,-52,-31],"mys-4":[1862,0,110,88,-53,-31],"mys-5":[1974,0,114,87,-57,-30],"mys-6":[2090,0,117,85,-59,-30],"mys-7":[2209,0,110,87,-53,-31],"mys-8":[2321,0,109,87,-52,-31],"klucik-1":[2432,0,65,118,-31,-59],"klucik-2":[2499,0,55,118,-26,-59],"klucik-3":[2556,0,37,117,-18,-59],"klucik-4":[2595,0,34,117,-18,-59],"klucik-5":[2631,0,36,116,-18,-58],"klucik-6":[2669,0,51,116,-27,-58],"klucik-7":[2722,0,62,116,-32,-58],"klucik-8":[2786,0,67,116,-34,-58],"kvtak-1":[2855,0,98,99,-50,-42],"kvtak-2":[2955,0,118,90,-59,-43],"kvtak-3":[3075,0,117,81,-58,-36],"kvtak-4":[3194,0,115,83,-58,-37],"kvtak-5":[3311,0,115,84,-58,-37],"kvtak-6":[3428,0,116,83,-59,-37],"kvtak-7":[3546,0,113,86,-58,-38],"kvtak-8":[3661,0,101,97,-54,-41]}}}
function setOf(set,key){if(typeof SPR==='undefined')return set;if(set==='boy'&&SPR.tor21&&SPR.tor21.fr[key])return 'tor21';if(set==='boy'&&SPR.tor22&&SPR.tor22.fr[key])return 'tor22';if(set==='tik2'&&SPR.tik22&&SPR.tik22.fr[key])return 'tik22';if(set==='tik2'&&SPR.tik21&&SPR.tik21.fr[key])return 'tik21';return set}
for(const q of ['boy','tor21','tor22','kost','premena','burka'])if(typeof SPR!=='undefined'&&SPR[q])sprReady(q); // nech sú snímky pripravené skôr, než ich treba
const W=3840,H=2160;
// ===== podlahy (y čiary chôdze v pixeloch maľby) =====
const FL=[{n:'podzemie',y:2012,x0:690,x1:3130},{n:'prízemie',y:1588,x0:620,x1:3220},{n:'poschodie',y:972,x0:1390,x1:3220},{n:'holubník',y:456,x0:1420,x1:2980}];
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
function audio(){if(started)return;started=true;AU.mus=snd(MUS_CALM,true,.4*(LSET.mus??1));AU.chase=snd(MUS_CHASE,true,0);for(const k in AU)AU[k].play().catch(()=>{})}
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

const S={t:0,p:{x:1790,y:456,f:3,face:1,wd:0,mv:false,mode:'walk',lk:null,lt:0},cam:900,camY:0,Z:.95,flash:0,dust:[],lives:3,shards:[],msg:null,hs:{t:4,flip:false},end:0,chase:0,
  hold:null,put:{},used:{},trail:[],trT:0,seen:{},fin:0,skel:false,gate:false,burka:null,fog:[],crow:{x:2420,f:3,s:'sit',t:0,cd:0}};
const LANTS=[{f:1,x:2230},{f:2,x:2330},{f:0,x:1700}];
const SHARDS=[{f:0,x:900},{f:2,x:3190},{f:3,x:2940}];
function say(t,d=3.6){S.msg={t,d,a:0}}
const once=(k,t,d)=>{if(!S.seen[k]){S.seen[k]=1;say(t,d);return true}return false};

// ===== veci: Tor má v ruke vždy len jednu, každá inak vonia =====
// smell: 'teplo' = chlapec, 'silny' = pes ju cíti z celého domu, 'nic' = prekryje pach
const THINGS={
  mata:{n:'mäta',info:'Mäta prekryje tvoj pach. Pes ťa necíti, len vidí.'},
  kost:{n:'veľká kosť',info:'Kosť pes cíti cez celý dom. Polož ju (▼) a odlákaš ho.'},
  deka:{n:'stará deka',info:'Deka vonia domovom. Pes pri nej na chvíľu zaváha.'},
  piscalka:{n:'píšťalka',info:'Zapískaj (▼) a pes pribehne presne sem. Potom uteč!'},
  kluc:{n:'hrdzavý kľúčik',info:'Malý hrdzavý kľúčik. Od nejakej truhly?'},
  kbrana:{n:'kľúč od brány',info:'Kľúč od brány! Búrka, vydrž, už idem!'}};
const LOOSE=[{id:'kost',f:3,x:2640}]; // veci položené na zemi
function dropHeld(){if(!S.hold)return;const p=S.p;if(S.hold!=='mata')LOOSE.push({id:S.hold,f:p.f,x:clamp(p.x+p.face*34,FL[p.f].x0,FL[p.f].x1)});const h=S.hold;S.hold=null;return h}
function takeThing(id){dropHeld();S.hold=id;sfx('pick',.45);say(THINGS[id].info,4)}
function whistle(){if(S.fin){say('Strážny pes konečne spí. Nebudem ho budiť.',3);return}const p=S.p;playAct([{d:.5,f:u=>({k:'tor-nesenie-1',x:p.x,y:FY(p.f,p.x),fl:p.face<0})}],()=>{});sfx('s-whistle',.6);
  if(p.f===1&&p.x>2200&&p.x<3000&&S.put.kost&&S.put.deka){finale();return}
  lure({f:p.f,x:p.x,k:'pisk'});say(S.put.kost||S.put.deka?'Fííí! Pes to počul. Pri jeho búde by možno prišiel ako priateľ…':'Fííí! Pes to počul a beží sem. Rýchlo preč!',3)}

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
// studňa: Tor vylezie na okraj, spustí sa dnu (predná obruba ho zakryje) a po lane zlezie na dno
const WX=1903,RIM=1392;
function wellDown(){const y1=FY(1),y0=FY(0);sfx('s-step',.3,.7);actAt(WX,false,[{ks:['tor-stoji-1'],d:.05}],()=>{playAct([
  {d:.9,f:u=>({k:'tor-leze-'+(1+Math.min(9,Math.floor(u*10))),x:WX,y:lerp(y1,RIM,ease(u)),fl:false})},
  {d:1,on:()=>sfx('rattle',.35),f:u=>({k:'tor-rebrik-'+(1+Math.floor(u*12)%12),x:WX,y:lerp(RIM,RIM+215,u),fl:false,clip:'well'})},
  {d:1.2,on:()=>{S.p.f=0},f:u=>({k:'tor-rebrik-'+(1+Math.floor(u*14)%12),x:WX,y:lerp(1690,y0-40,u),fl:false,clip:'dole'})},
  {d:.3,end:()=>sfx('s-land',.35),f:u=>({k:'tor-zoskok-'+(5+Math.min(3,Math.floor(u*4))),x:WX,y:lerp(y0-40,y0,u*u),fl:false})}],()=>{S.p.f=0;S.p.y=y0;once('dno','Dno studne je suché. A vedú odtiaľto chodby!',3)})})}
function wellUp(){const y1=FY(1),y0=FY(0);actAt(WX,false,[{ks:['tor-stoji-1'],d:.05}],()=>{playAct([
  {d:1.4,on:()=>sfx('rattle',.35),f:u=>({k:'tor-rebrik-'+(1+Math.floor(u*16)%12),x:WX,y:lerp(y0,1690,u),fl:false,clip:'dole'})},
  {d:1,on:()=>{S.p.f=1},f:u=>({k:'tor-rebrik-'+(1+Math.floor(u*12)%12),x:WX,y:lerp(RIM+215,RIM,u),fl:false,clip:'well'})},
  {d:.7,end:()=>sfx('s-land',.35),f:u=>({k:'tor-zoskok-'+(1+Math.min(7,Math.floor(u*8))),x:WX,y:lerp(RIM,y1,u*u),fl:false})}],()=>{S.p.f=1;S.p.y=y1})})}
// malá búda nemá dno: Tor vlezie dnu a vypadne v pelechu pod domom (len dole, je to rýchly únik)
const KX=2352;
function kennelDrop(){const y1=FY(1),y0=FY(0);playAct([
  {d:.2+Math.abs(S.p.x-KX)/300,f:(x0=>u=>({k:'tor-chodza-'+(1+Math.floor(u*8)%16),x:lerp(x0,KX,u),y:y1,fl:KX<x0}))(S.p.x)},
  {d:.6,f:u=>({k:'tor-chodza-'+(1+Math.floor(u*7)%16),x:KX,y:lerp(y1,1450,u),sc:lerp(1,.72,u),fl:false})},
  {d:.45,on:()=>sfx('s-place',.3,.7),f:u=>({k:'tor-krci-'+(1+Math.min(7,Math.floor(u*8))),x:KX,y:lerp(1450,1424,u),sc:lerp(.72,.6,u),fl:false,clip:u>.5?'mbuda':null})},
  {d:.5,on:()=>sfx('s-jump',.3,.7),f:u=>({k:'tor-krci-8',x:KX,y:lerp(1424,1560,u*u),sc:.6,fl:false,clip:'mbuda'})},
  {d:.55,on:()=>{S.p.f=0;S.fog.push({x:2420,y:1720,vx:0,vy:60,r:60,t:0,l:1.2,c:'120,90,60'})},f:u=>({k:'tor-zoskok-'+(1+Math.min(5,Math.floor(u*6))),x:2420,y:lerp(1720,y0,u*u),fl:false,clip:'dole'})},
  {d:.3,on:()=>sfx('s-land',.5),f:u=>({k:'tor-zoskok-'+(6+Math.min(2,Math.floor(u*3))),x:2420,y:y0,fl:false})}],()=>{S.p.f=0;S.p.y=y0;once('mbuda','Malá búda nemá dno! Tadiaľto sa dá rýchlo zmiznúť.',3)})}

const has=id=>S.hold===id,gone=id=>S.put[id]||S.used[id];
const OBJ=[
  {f:3,x:1705,r:60,lab:()=>'zrkadlo',act(){say('Tadiaľto som prišiel. Sklo zamrzlo, cesta späť nie je. Ela musí byť niekde tu.',4)}},
  {f:2,x:2095,r:62,hint:[2110,858],vis:()=>!S.used.kluc,lab:()=>has('kluc')?'odomknúť truhlicu kľúčikom':'truhlica',act(){
    if(!has('kluc')){actAt(2060,false,[{ks:TRUHLA1.slice(0,4),d:.45,end:()=>sfx('s-wrong',.35)},{ks:TRUHLA1.slice(0,4).reverse(),d:.3}],()=>say('Truhlica je zamknutá. Zámok je celý hrdzavý.',3));return}
    actAt(2060,false,[{ks:TRUHLA1,d:.7,on:()=>sfx('s-place',.4,1.5)},{ks:TRUHLA2,d:.8,tick:u=>{S.lid=ease(u)},end:()=>{S.hold=null;S.used.kluc=1;S.lid=1;sfx('secret',.5)}},{ks:TRUHLA1.slice().reverse(),d:.5}],()=>{takeThing('piscalka');say('V truhlici je píšťalka na psa. Psiar ňou volal svojho strážneho psa. Zapískaj ▼ a pribehne.',5)})}},
  {f:2,x:3040,r:55,hint:[3040,640],vis:()=>!has('mata'),lab:()=>'odtrhnúť vetvičku mäty',act(){actAt(3012,false,[{ks:REACH,d:.55,end:()=>takeThing('mata')},{ks:BACKR,d:.4}])}},
  {f:2,x:2480,r:45,hint:[2508,640],vis:()=>!has('mata'),lab:()=>'odtrhnúť vetvičku mäty',act(){actAt(2480,false,[{ks:REACH,d:.55,end:()=>takeThing('mata')},{ks:BACKR,d:.4}])}},
  {f:2,x:2640,r:70,lab:()=>'obrázky psov',act(){say('Na každom obrázku je iný pes. Pod najväčším je napísané: STRÁŽCA. Asi stále čaká na svojho pána.',4.5)}},
  {f:1,x:1240,r:60,lab:()=>'obojky na stene',act(){say('Jeden háčik je prázdny. Strážny pes má svoj obojok stále na krku a cinká na ňom kľúč.',4)}},
  {f:1,x:WX,r:70,lab:()=>S.gate&&!S.skel?'pozrieť sa do studne':'spustiť sa do studne',act(){if(S.gate&&!S.skel)wellScene();else wellDown()}},
  {f:0,x:WX,r:55,lab:()=>'vyliezť po lane hore',act:wellUp},
  {f:0,x:2118,r:50,hint:[2118,1788],vis:()=>!S.bucket,lab:()=>'siahnuť do vedra',act(){bend(2085,false,()=>{S.bucket=1},()=>takeThing('kluc'))}},
  {f:0,x:2790,r:110,hint:[2780,1880],vis:()=>!S.nest,lab:()=>'vziať starú deku',act(){bend(2790,S.p.x>2790,()=>{S.nest=1;takeThing('deka')})}},
  {f:1,x:KX,r:38,lab:()=>'vliezť do malej búdy',act:kennelDrop},
  {f:1,x:2440,r:48,hint:[2390,1480],vis:()=>has('kost')&&!S.put.kost,lab:()=>'položiť kosť do misky',act(){bend(2425,true,()=>{S.hold=null;S.put.kost=1;sfx('s-place',.5)},()=>progress('Kosť je v miske.'))}},
  {f:1,x:2647,r:85,hint:[2650,1420],vis:()=>has('deka')&&!S.put.deka,lab:()=>'ustlať dekou veľkú búdu',act(){bend(2647,false,()=>{S.hold=null;S.put.deka=1;sfx('s-place',.4,.7)},()=>progress('Búda je zas ako domov.'))}},
  {f:1,x:3150,r:70,lab:()=>S.gate?'prejsť bránou':has('kbrana')?'odomknúť bránu':'brána',act(){
    if(S.gate){if(S.skel){S.end=.01;sfx('door',.5)}else{sfx('s-wrong',.35);say('Bez Ely nejdem. Búrka niečo zacítil v studni.',4)}return}
    if(!has('kbrana')){sfx('s-whine',.5,1.35);say(S.fin>=3?'Vydrž, Búrka! Kľúč leží niekde na zemi.':'Búrka! Skočil za nami a ostal v mraze. Kľúč od brány má strážny pes na obojku.',4.5);return}
    actAt(3130,false,[{ks:REACH,d:.6,end:()=>{sfx('door',.5);S.hold=null;S.gate=1;S.burka={x:3165,dir:-1,a:1,st:'sit',ph:0}}},{ks:BACKR,d:.45}],burkaFree)}}];
function progress(t){const m=[];if(!S.put.kost)m.push('kosť do misky');if(!S.put.deka)m.push('deka do búdy');
  say(m.length?t+' Ešte chýba: '+m.join(', ')+'.':t+' Teraz tu zapískaj na píšťalke!',4.5)}
// ===== skrýše: seno a búda voňajú silno, tam pes Tora necíti. Inde ho nájde, ak ide po čerstvej stope =====
const HIDES=[
  {f:2,x:1668,hx:1668,top:822,bot:893,safe:1,lab:'do sena',P:[[1600,838],[1612,818],[1640,812],[1660,824],[1690,822],[1722,830],[1735,870],[1742,893],[1700,902],[1640,935],[1600,912]]},
  {f:1,x:2647,hx:2647,top:1322,bot:1445,safe:1,lab:'do veľkej búdy',vis:()=>!(has('deka')&&!S.put.deka),arch:1,dark:1},
  {f:1,x:647,hx:647,top:1424,bot:1572,lab:'za sud',P:[[592,1440],[610,1426],[647,1420],[690,1426],[703,1442],[706,1500],[701,1560],[680,1576],[612,1572],[592,1545],[588,1490]]},
  {f:1,x:1410,hx:1410,top:1345,bot:1527,lab:'za ohradu',P:[[1328,1342],[1350,1342],[1492,1346],[1492,1526],[1345,1532],[1330,1524]]},
  {f:0,x:2118,hx:2118,top:1788,bot:1888,lab:'za vedro',vis:()=>S.bucket,P:[[2066,1778],[2078,1782],[2118,1776],[2160,1782],[2170,1778],[2170,1800],[2162,1885],[2120,1897],[2075,1888],[2068,1800]]},
  {f:3,x:1500,hx:1500,top:368,bot:455,lab:'za debnu',P:[[1408,378],[1480,362],[1592,378],[1594,448],[1535,462],[1410,440]]},
  {f:3,x:2875,hx:2875,top:366,bot:452,lab:'za debnu',P:[[2783,364],[2880,362],[2986,370],[2986,446],[2882,460],[2785,450]]}];
const PATCH={};function patch(k,P,fe=2){if(PATCH[k])return PATCH[k];if(!ok(IMG.dom))return null;const xs=P.map(q=>q[0]),ys=P.map(q=>q[1]),x=Math.min(...xs)-6,y=Math.min(...ys)-6,w=Math.max(...xs)-x+6,h=Math.max(...ys)-y+6;
  const c=document.createElement('canvas');c.width=w;c.height=h;const o=c.getContext('2d');o.filter='blur('+fe+'px)';o.beginPath();P.forEach((q,i)=>o[i?'lineTo':'moveTo'](q[0]-x,q[1]-y));o.fill();o.filter='none';o.globalCompositeOperation='source-in';o.drawImage(IMG.dom,-x,-y);return PATCH[k]={c,x,y}}
const drawPatch=(k,P)=>{const q=patch(k,P);if(q)g.drawImage(q.c,q.x,q.y)};
const RING=[[1760,1384],[1790,1380],[1832,1400],[1900,1408],[1968,1400],[2008,1380],[2034,1384],[2032,1480],[1980,1506],[1900,1516],[1812,1506],[1766,1472]];
function near(p){if(p.mode!=='walk'||S.act)return null;let best=null,bd=1e9;
  const L=(q,r,o)=>{const d=Math.abs(p.x-q);if(d<r&&d<bd){bd=d;best=o}};
  for(const o of LOOSE)if(o.f===p.f)L(o.x,42,{lab:()=>'zdvihnúť: '+THINGS[o.id].n,act(){bend(clamp(o.x-20,FL[p.f].x0,FL[p.f].x1),false,()=>{LOOSE.splice(LOOSE.indexOf(o),1);takeThing(o.id)})}});
  if(best)return best;
  for(const o of OBJ)if(o.f===p.f&&!(o.vis&&!o.vis()))L(o.x,o.r,o);
  if(!S.fin)for(const h of HIDES)if(h.f===p.f&&!(h.vis&&!h.vis()))L(h.x,46,{hide:h,lab:()=>'schovať sa '+h.lab});
  return best}
function interact(){const p=S.p;if(p.hide){unhide();return}const o=near(p);
  if(!o){if(!S.hold)return;if(S.hold==='piscalka'){whistle();return}const id=S.hold;bend(p.x,p.face<0,()=>{dropHeld();sfx('s-place',.35);if(id==='kost'&&!S.fin)lure({f:p.f,x:clamp(p.x+p.face*34,FL[p.f].x0,FL[p.f].x1),k:'kost'})},()=>{if(id==='kost')say('Kosť leží na zemi. Pes ju už cíti!',3)});return}
  if(o.hide){p.hide=o.hide;p.hx0=p.x;p.vx=0;p.hk=0;p.x=o.hide.hx;S.hs={flip:p.face<0};sfx('s-place',.2,1.6);
    once('hide'+(o.hide.safe?1:0),o.hide.safe?'Tu to silno vonia. Tu ma pes nezacíti.':'Pes ma tu nevidí, ale ak ide po čerstvej stope, vyňuchá ma!',4);return}o.act()}
function unhide(){const p=S.p;if(p.hide){p.uh=p.hide;p.uk=Math.min(1,p.hk??1);p.x=p.hide.x;p.y=FY(p.f);sfx('s-place',.18,1.3)}p.hide=null}
const NOTE=['Za zrkadlom je zima. Tento svet živým berie teplo.','Dom stráži pes z hmly. Zle vidí, ale má dobrý nos. Ide presne tam, kade som išla ja.','V sene ma nenašiel. A s mätou v ruke prešiel rovno okolo mňa!','Kľúč od brány nosí na obojku a nikomu ho nedá.','Kedysi mal svoju deku, plnú misku a pána, ktorý naňho pískal. Keby to všetko zase mal, možno by konečne zaspal…'];
function openNote(){S.note={a:0};for(const k in pressed)pressed[k]=false}

// ===== svetlá v dome =====
const LIGHTS=[[1427,1240,280,'255,175,85',1],[2990,1185,280,'255,165,80',1],[2662,540,260,'255,190,110',0],[1300,1870,240,'110,190,255',2],[1390,1900,150,'110,190,255',2]];
const MOON=[[1840,680,300],[1900,1180,330],[2190,90,300],[1905,1800,220],[720,1190,200]];
function lightAt(x,y){let w=0,c=[0,0,0];for(const L of LIGHTS){if(L[6]==='lamp'&&!S.lamp)continue;const d=Math.hypot(x-L[0],(y-L[1])*1.3),k=clamp(1-d/(L[2]*2.2),0,1);if(k>0){w+=k;const q=L[3].split(',').map(Number);for(let i=0;i<3;i++)c[i]+=q[i]*k}}
  let m=0;for(const M of MOON){m+=clamp(1-Math.hypot(x-M[0],y-M[1])/(M[2]*2.4),0,1)}return {w:Math.min(1,w),c:w?c.map(v=>v/w):[255,170,80],m:Math.min(1,m)}}
const TC=document.createElement('canvas');TC.width=600;TC.height=600;const tg=TC.getContext('2d');tg.imageSmoothingQuality='high';g.imageSmoothingQuality='high';
function litSprite(set,key,x,y,flip,k){set=setOf(set,key);if(!sprReady(set))return;const f=SPR[set].fr[key];if(!f)return;const s=SPR[set].s*k;
  tg.setTransform(1,0,0,1,0,0);tg.globalCompositeOperation='source-over';tg.clearRect(0,0,600,600);
  const ox=300,oy=580;tg.save();tg.translate(ox,oy);if(flip)tg.scale(-1,1);tg.drawImage(SPRI[set],f[0],f[1],f[2],f[3],f[4]*s,f[5]*s,f[2]*s,f[3]*s);tg.restore();
  const L=lightAt(x,y-80);tg.globalCompositeOperation='source-atop';
  tg.fillStyle='rgba(10,12,28,'+Math.max(0,0.3-0.24*L.w-0.06*L.m)+')';tg.fillRect(0,0,600,600);
  if(L.w>0.05){const gr=tg.createLinearGradient(0,0,600,0);const c='rgba('+L.c.map(Math.round).join(',')+',';gr.addColorStop(0,c+(.16*L.w)+')');gr.addColorStop(1,c+(.04*L.w)+')');tg.fillStyle=gr;tg.fillRect(0,0,600,600)}
  tg.fillStyle='rgba(120,160,255,'+(0.02+0.05*L.m)+')';tg.fillRect(0,0,600,600);
  g.drawImage(TC,x-ox,y-oy)}
function shadow(x,y,w,a){const gr=g.createRadialGradient(x,y,0,x,y,w);gr.addColorStop(0,'rgba(0,0,6,'+a+')');gr.addColorStop(1,'rgba(0,0,6,0)');g.save();g.translate(x,y);g.scale(1,.25);g.translate(-x,-y);g.fillStyle=gr;g.fillRect(x-w,y-w,w*2,w*2);g.restore()}


function boyKey(p){const st=S.skel?'kost-':'tor-',set=S.skel?'kost':'boy';
  if(p.jh){const n=nfr(set,st+'skok-');return st+'skok-'+(1+Math.min(n-1,Math.floor((p.jv>0?.5-p.jv/1120:.5+(-p.jv)/1120)*n)))}
  if(p.mode==='lad'){const n=nfr(set,st+'rebrik-');return st+'rebrik-'+(1+Math.floor((p.cl||0)*9)%n)}
  if(p.mv){const n=nfr(set,st+'chodza-');return st+'chodza-'+(1+Math.floor(p.wd/22*n/8)%n)}
  const n=nfr(set,st+'stoji-');return st+'stoji-'+(1+Math.floor(S.t*4*n/6)%n)}
// Tor s vecou v ruke: nohy idú z chôdze, trup a ruky zo snímky nesenia
function drawThing(id,x,y,k=1,rot=0){const q=ST[id];g.save();g.translate(x,y);g.rotate(rot);g.scale(k,k);if(q){if(ok(IMG.stavy))g.drawImage(IMG.stavy,q[0],q[1],q[2],q[3],-q[2]*.21,-q[3]*(id==='mata'?.36:.21),q[2]*.42,q[3]*.42)}
  else{const i=IMG[id==='kluc'||id==='kbrana'?'ik-klucik':id],h={kost:34,piscalka:40,kluc:34,kbrana:40}[id];if(ok(i)){const w=i.naturalWidth/i.naturalHeight*h;g.drawImage(i,-w/2,-h/2,w,h)}}g.restore()}
function drawTor(x,y,face){const p=S.p,set=S.skel?'kost':'boy',key=boyKey(p);if(S.skel||!S.hold||p.mode==='lad'||p.jh){litSprite(set,key,x,y,p.mode==='lad'?false:face<0,TORK);if(S.hold&&p.mode==='lad')drawThing(S.hold,x+26,y-70,.7,.4);else if(S.hold)drawThing(S.hold,x+face*40,y-100,.9);return}
  const wy=y-100,bob=p.mv?Math.abs(Math.sin(p.wd/88*Math.PI))*2.5:0;g.save();g.beginPath();g.rect(x-120,wy,240,130);g.clip();litSprite('boy',key,x,y,face<0,TORK);g.restore();
  g.save();g.beginPath();g.rect(x-120,y-260,240,160.5);g.clip();litSprite('boy','tor-nesenie-1',x,y,face<0,TORK);g.restore();drawThing(S.hold,x+face*38,y-(S.hold==='deka'?112:122)+bob,.95,S.hold==='mata'?face*.35:0)}

// ===== pohyb Tora =====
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
// pachová stopa: každý krok nechá na chvíľu teplú stopu. Mäta v ruke ju prekryje.
const LIFE=()=>S.hold==='kost'?14:9;
function updTrail(dt){const p=S.p;for(const q of S.trail)q.a+=dt;while(S.trail.length&&S.trail[0].a>S.trail[0].l)S.trail.shift();if(S.fin||p.hide||S.flash||S.death)return;
  S.trT-=dt;if(S.trT<=0){S.trT=.22;if(S.hold!=='mata')S.trail.push({f:pFloor(),x:p.x,y:p.mode==='lad'?p.y:FY(p.f),a:0,l:LIFE(),n:++S.trN||(S.trN=1)})}}

// ===== HMLOVÝ PES: ide po pachu, medzi poschodiami sa rozplynie na hmlu a zhmotní sa inde =====
const D={f:1,x:2900,dir:-1,st:'roam',tx:2300,wait:0,form:1,goF:null,goX:0,gone:0,ph:0,next:14,sniff:0,look:0,lost:0,lure:null,det:0,hes:0,hesCd:0,v:0,snd:0,run:0};
const DB=f=>[FL[f].x0+235,FL[f].x1-235];
function travel(f,x){if(D.goF!=null)return;const [a,b]=DB(f);D.goF=f;D.goX=clamp(x,a,b)}
function lure(q){D.lure=q;D.st='lure';D.wait=0;D.chew=0;D.det=0;if(q.f!==D.f){const p=S.p,[a,b]=DB(q.f);let s=pFloor()===q.f&&Math.abs(p.x-q.x)>30?(p.x>q.x?-1:1):q.x>2000?-1:1;if(q.x+s*300<a||q.x+s*300>b)s=-s;travel(q.f,q.x+s*420)}}
const vol=(m=1)=>pFloor()===D.f?clamp(1-Math.abs(S.p.x-D.x)/1500,.1,1)*m:.12*m;
function dSees(){const p=S.p;if(D.form<1||p.hide||S.flash||S.death||S.safeT>0||pFloor()!==D.f||S.act&&S.act.cur.clip)return false;const dx=p.x-D.x;return Math.sign(dx)===D.dir&&Math.abs(dx)<560||Math.abs(dx)<170}
function updDog(dt){const p=S.p;if(D.st==='calm')return;D.v=0;
  if(D.goF!=null){// rozplynie sa → chvíľu je len hmla na cieľovom mieste (varovanie) → zhmotní sa
    if(D.gone>0){D.gone-=dt;mist(D.goX,FY(D.goF),dt,26);if(D.gone<=0){D.f=D.goF;D.x=D.goX;D.goF=null;D.gone=0;D.dir=Math.sign(p.x-D.x)||1;if(D.f===pFloor())sfx('ghost',.4)}}
    else{D.form=Math.max(0,D.form-dt*1.3);mist(D.x,FY(D.f),dt,40);if(D.form<=0){D.gone=1.7;if(D.goF===pFloor())once('hmla','Zo stropu tečie studená hmla… pes prichádza sem!',3)}}return}
  if(D.form<1&&S.fin!==2){D.form=Math.min(1,D.form+dt*1.25);mist(D.x,FY(D.f),dt,30);return}
  if(S.fin){finDog(dt);return}
  D.hesCd-=dt;if(D.hes>0){D.hes-=dt;D.look=Math.min(1,D.look+dt*2);return}
  if(D.wait>0){D.wait-=dt;D.sniff=Math.min(1,D.sniff+dt*3)}else D.sniff=Math.max(0,D.sniff-dt*2);
  D.look=Math.max(0,D.look-dt*2);const [a,b]=DB(D.f),pf=pFloor();
  const go=(x,sp)=>{x=clamp(x,a,b);const d=x-D.x;if(Math.abs(d)<8)return true;D.dir=Math.sign(d);const s=Math.min(Math.abs(d),sp*dt);D.x+=D.dir*s;D.ph+=s/(sp>200?92:62);D.v=sp;D.snd-=s;if(D.snd<0){D.snd=130;sfx('tik-krok',.1*vol(),.55)}return false};
  if(dSees()){D.lost=0;D.lsx=p.x;if(D.st!=='chase'&&!(D.st==='lure'&&D.lure.k==='kost'&&Math.abs(p.x-D.x)>150)){D.st='chase';D.wait=0;D.look=1;D.hes=.45;D.hesCd=0;sfx('bark',.55,.55);once('zbadal','Pes ťa zbadal! Uteč a schovaj sa do sena alebo do búdy!',3)}}
  if(D.st==='chase'){if(!dSees()){D.lost+=dt;if(D.lost>1.1){D.st='trail';D.wait=.5}}
    // deka vonia domovom: pes na chvíľu zaváha
    if(S.hold==='deka'&&D.hesCd<=0&&Math.abs(p.x-D.x)<300&&pf===D.f){D.hes=2.4;D.hesCd=6;sfx('s-whine',.5,.7);once('zavahal','Zaváhal! Tá deka mu niečo pripomína…',3);return}
    if(pf===D.f&&p.mode==='walk'&&!p.hide&&!S.act&&(p.jh||0)<70&&(p.x-D.x)*D.dir>-40&&(p.x-D.x)*D.dir<245){die();return}
    if(pf===D.f&&!p.hide)go(p.x-D.dir*90,D.run=262);else go(D.lsx??D.x,240);return}
  if(D.st==='lure'){const q=D.lure;if(D.f!==q.f){travel(q.f,q.x);return}
    if(go(q.x-Math.sign(q.x-D.x||1)*150,230)||Math.abs(D.x-q.x)<165){D.dir=Math.sign(q.x-D.x)||D.dir;D.chew+=dt;D.sniff=1;D.eat=q.k==='kost';if(D.eat&&!LOOSE.some(o=>o.id==='kost'&&o.f===q.f)){D.eat=0;D.st='roam';D.lure=null;return}
      if(D.chew>(q.k==='kost'?13:3)){D.eat=0;D.st='roam';D.lure=null;D.wait=.6;D.next=7}}return}
  // stopa: najčerstvejší bod na tomto poschodí, potom ďalej za Torom
  const here=S.trail.filter(q=>q.f===D.f),top=S.trail[S.trail.length-1];
  if(here.length&&(D.st==='trail'||here.some(q=>Math.abs(q.x-D.x)<420))){
    if(D.st!=='trail'){D.st='trail';D.wait=.7;D.n=0;sfx('s-rattleup',.0001);once('stopa','Pes zachytil tvoju stopu. Ide presne tam, kade si išiel!',3.5)}
    if(D.wait>0)return;const next=here.find(q=>q.n>D.n&&Math.abs(q.x-D.x)>40)||here[here.length-1];if(go(next.x,165))D.n=next.n;
    if(p.hide&&p.f===D.f&&Math.abs(D.x-p.hide.hx)<175)sniffHide(dt);
    else if(next===here[here.length-1]&&Math.abs(D.x-next.x)<60&&top.f!==D.f)travel(top.f,top.x+(top.x>2000?-380:380));return}
  if(p.hide&&p.f===D.f&&D.det>0&&Math.abs(D.x-p.hide.hx)<190){sniffHide(dt);return}
  if(D.st==='trail'){D.st='roam';D.wait=1.4;D.next=5+Math.random()*4}
  D.det=0;if(D.wait>0)return;
  if(go(D.tx,92)){D.tx=a+Math.random()*(b-a);D.wait=1.2+Math.random()*1.4;sfxSeg('prisera-zvuky',6,2,.14*vol(),2.1)}
  D.next-=dt;if(D.next<=0){D.next=15+Math.random()*9;const o=[0,1,2,3].filter(f=>f!==D.f),f=pf!==D.f&&Math.random()<.6?pf:o[Math.floor(Math.random()*3)];const [c,d]=DB(f);let x=c+Math.random()*(d-c);if(f===pf&&Math.abs(x-p.x)<650)x=p.x>(c+d)/2?c+60:d-60;travel(f,x)}}
function sniffHide(dt){const h=S.p.hide;D.dir=Math.sign(h.hx-D.x)||D.dir;D.sniff=1;if(!D.det)sfxSeg('prisera-zvuky',6,2.4,.35,2.1);D.det+=dt;
  if(h.safe){if(D.det>2.2){D.det=0;S.trail.length=0;D.st='roam';D.wait=.3;D.tx=h.hx+(h.hx>2100?-900:900);D.next=4;once('necitil','Ňuchal priamo pri mne… a necítil nič.',3)}return}
  if(D.det>.5)once('cititt','Cíti ťa! Vybehni von (◀ ▶), kým je čas!',2);if(D.det>2.3){D.det=0;S.p.hide=null;S.p.uk=0;die(1)}}
// kreslenie psa: maľba rozrezaná na trup, hlavu a nohy (nastroje/dom2n-pes.py), nohy sa otáčajú v bedrách
const DP={zd:[426,414,160,243,359,371,460,430],pd:[588,414,242,206,761,431,835,470],trup:[0,0,704,412,163,44,560,400],zb:[0,414,208,293,133,311,320,385],pb:[210,414,214,281,586,341,672,395],hlava:[706,0,254,337,958,193,990,330]},DK=.40;
function part(k,rot,dy=0,dx=0){const q=DP[k];g.save();g.translate(q[6]+dx,q[7]+dy);g.rotate(rot);g.drawImage(IMG.pes,q[0],q[1],q[2],q[3],q[4]-q[6],q[5]-q[7],q[2]/.75,q[3]/.75);g.restore()}
function drawDog(){if(D.form<=0||!ok(IMG.pes)||D.st==='calm')return;const y=FY(D.f)+8,run=D.v>200?1:0,mv=D.v>0?1:0,A=mv*(run?.36:.21),ph=D.ph*Math.PI,s=Math.sin,br=s(S.t*2.1)*3;
  const lt=lightAt(D.x,y-120),a=D.form;g.save();g.globalAlpha=a*a;g.filter='brightness('+(.72+.3*lt.w+.1*lt.m)+')'+(a<1?' blur('+((1-a)*9).toFixed(1)+'px)':'');g.translate(D.x,y);g.scale(D.dir*DK*(1+(1-a)*.25),DK*(1-(1-a)*.3));g.translate(-620,-712);
  const lift=o=>mv?-Math.max(0,Math.cos(ph+o))*(run?46:24):0,sw=o=>s(ph+o)*A,bob=mv?Math.abs(s(ph))*(run?-22:-7):br;
  const O=run?[.5,3.3,0,2.8]:[Math.PI,Math.PI*1.5,0,Math.PI*.5];
  part('zd',sw(O[0]),lift(O[0])*.8);part('pd',sw(O[1]),lift(O[1])*.8);
  part('trup',run?s(ph)*.035:s(S.t*1.3)*.006,bob);
  part('zb',sw(O[2]),lift(O[2]));part('pb',sw(O[3]),lift(O[3]));
  const sn=D.sniff*Math.pow(Math.abs(s(S.t*11)),2),hr=(D.eat?.12+s(S.t*9)*.05:D.sniff*.10+sn*.07)-D.look*.42-run*.28+s(S.t*1.7)*.02;part('hlava',hr,bob+sn*6,sn*5);
  g.filter='none';g.restore();
  // oči a dych
  const hx=D.x+D.dir*DK*(1100-620),hy=y+DK*(445-712)+(bob*DK)-D.look*36-run*22,u=(.6+.25*s(S.t*5)+D.look*.5)*a;g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(hx,hy,0,hx,hy,44);gr.addColorStop(0,'rgba(255,205,120,'+.55*u+')');gr.addColorStop(1,'rgba(255,160,60,0)');g.fillStyle=gr;g.fillRect(hx-44,hy-44,88,88);g.restore()}
function mist(x,y,dt,n){if(Math.random()<n*dt)S.fog.push({x:x+(Math.random()-.5)*300,y:y-20-Math.random()*190,vx:(Math.random()-.5)*50,vy:-8-Math.random()*22,r:40+Math.random()*60,t:0,l:1.4+Math.random()*1.4})}
function updFog(dt){if(D.form>.3&&D.goF==null&&D.st!=='calm'&&Math.random()<dt*17)S.fog.push({x:D.x-D.dir*(Math.random()*210-60),y:FY(D.f)-4-Math.random()*55,vx:-D.dir*(12+D.v*.12),vy:-6-Math.random()*9,r:28+Math.random()*38,t:0,l:1.3+Math.random()});
  if(D.gone>0&&Math.random()<dt*24)S.fog.push({x:D.goX+(Math.random()-.5)*220,y:FY(D.goF)-300+Math.random()*60,vx:0,vy:70+Math.random()*60,r:34+Math.random()*30,t:0,l:1.8});
  for(const q of S.fog){q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt}S.fog=S.fog.filter(q=>q.t<q.l)}
let PUF=null;function drawFog(){if(!PUF){PUF=document.createElement('canvas');PUF.width=PUF.height=64;const o=PUF.getContext('2d'),q=o.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(165,195,225,.5)');q.addColorStop(.5,'rgba(130,165,205,.2)');q.addColorStop(1,'rgba(120,150,200,0)');o.fillStyle=q;o.fillRect(0,0,64,64)}
  g.save();for(const q of S.fog){const u=q.t/q.l,r=q.r*(1+u*.8);g.globalAlpha=.62*Math.sin(Math.PI*Math.min(1,u*1.05+.02));g.drawImage(PUF,q.x-r,q.y-r*.7,r*2,r*1.4)}g.restore()}

// ===== chytenie: pes Torovi vezme teplo (zamodrie, zahalí ho hmla), nie krvavá smrť =====
function die(pull){if(S.death||S.flash>0||S.end||S.safeT>0)return;S.act=null;S.p.vx=0;S.p.jh=0;S.death={t:0,pull};D.look=0;sfx('bark',.6,.5);sfx('ice',.5)}
function drawDeath(){const p=S.p,t=S.death.t,x=p.x,y=p.y+4,fl=D.x<x,u=clamp(t/1.4,0,1);const i=1+Math.min(7,Math.floor(t/.17));for(let n=0;n<2&&t<2;n++)if(Math.random()<.4)S.fog.push({x:x+(Math.random()-.5)*90,y:y-Math.random()*150,vx:(D.x-x)*.35,vy:-8,r:34,t:0,l:1.2});
  g.save();g.filter='saturate('+(1-u*.85)+') brightness('+(1+u*.25)+') hue-rotate('+(u*160)+'deg)';litSprite('boy','tor-chyteny-'+i,x,y,!fl,TORK);g.restore()}
function caught(){S.flash=1.4;S.lives--;S.death=null;dropHeld();setTimeout(()=>{sfx('mirror',.4);if(S.lives<=0){S.lives=3;say('Úplne som skrehol… ale lampáš ma zohrial. Skúsim to znova.',4)}else say('Pes mi vzal teplo. Pri lampáši sa zohrejem.',3.5)},700)}
function respawn(){const p=S.p,C=S.cp!=null?LANTS[S.cp]:{f:3,x:1790};p.mode='walk';p.f=C.f;p.x=C.x;p.y=FY(C.f);p.vx=0;p.face=1;p.hide=null;p.uk=0;p.jh=0;S.camSnap=1;S.safeT=3;S.trail.length=0;D.st='roam';D.goF=null;D.gone=0;D.form=1;D.lure=null;D.eat=0;D.det=0;D.wait=0;D.f=C.f===1?2:C.f===0?2:0;const [a,b]=DB(D.f);D.x=(a+b)/2;D.tx=a;D.next=16}

// ===== záver: pes spozná svoju deku, misku a píšťalku → Búrka → studňa → Tor dá svoje teplo =====
function finale(){const p=S.p;S.finX=p.x<2650?p.x+250:p.x-250;p.face=Math.sign(S.finX-p.x);p.vx=0;p.mv=false;S.fin=1;S.finT=0;S.trail.length=0;say('Fííí! …Strážca, poď domov.',4);D.st='fin';D.lure=null;D.eat=0;D.hes=0;D.wait=0;if(D.f!==1||Math.abs(D.x-2900)>500||D.goF!=null){D.goF=null;D.gone=0;travel(1,2990)}}
// strážny pes má zas misku, deku aj pána, čo naňho zapískal: vojde ako hmla do búdy, zaspí a z obojka mu spadne kľúč
function finDog(dt){const p=S.p;S.finT+=dt;
  if(S.fin===1){const d=S.finX-D.x;if(Math.abs(d)>8){D.dir=Math.sign(d);const s=Math.min(Math.abs(d),85*dt);D.x+=D.dir*s;D.ph+=s/62;D.v=85;S.finT=0;return}
    D.dir=Math.sign(p.x-D.x);D.v=0;D.sniff=1;if(S.finT>1.6&&!S.seen.f1){S.seen.f1=1;sfx('s-whine',.5,.6);say('Ňuchá deku… misku… Nevrčí na mňa.',3.5)}if(S.finT>4.6){S.fin=2;S.finT=0;sfx('memory',.6)}return}
  if(S.fin===2){D.form=Math.max(.02,1-S.finT/2.6);if(Math.random()<dt*70){const x=D.x+(Math.random()-.5)*320,y=FY(1)-20-Math.random()*190,l=1.5;S.fog.push({x,y,vx:(2647-x)/l*.8,vy:(1395-y)/l*.8,r:34+Math.random()*50,t:0,l})}
    if(S.finT>3.4){D.st='calm';D.form=0;S.fin=3;S.sleepT=0;sfx('pick',.5,.8);LOOSE.push({id:'kbrana',f:1,x:clamp(D.x,2470,2560)});say('Zaspal vo svojej búde. A z obojka mu spadol kľúč!',4.5)}}}
function burkaFree(){sfx('bark',.5,1.3);S.cut={img:'sp-burka',t:0,L:[[.4,'Búrka! Môj Búrka!'],[2.8,'Skočil za nami do zrkadla, taký maličký. Už ťa nikdy nestratím.']],d:7,done(){S.burka.st='well';say('Búrka niečo zacítil! Beží k studni.',4.5)}}}
// Búrka za mrežou: stojí vonku v snehu, mreže namaľovanej brány ho zakrývajú
const MR=[[3141,1380,3147,3133,1510,3140],[3160,1380,3167,3149,1522,3156],[3175.5,1390,3182,3166,1530,3173],[3195,1395,3203,3184,1545,3191],[3212,1405,3223,3202,1555,3214],[3125,1380,3130,3116,1500,3122]];
let BMC=null;function drawBurkaGate(){if(S.gate||!sprReady('burka'))return;const c=BMC||(BMC=document.createElement('canvas'));c.width=170;c.height=220;const o=c.getContext('2d'),G=g;o.setTransform(1,0,0,1,-3070,-1360);
  o.save();o.beginPath();o.moveTo(3098,1380);o.lineTo(3222,1400);o.lineTo(3212,1549);o.lineTo(3090,1478);o.closePath();o.clip();o.filter='brightness(.85) saturate(.85)';
  const near_=S.p.f===1&&Math.abs(S.p.x-3170)<620,hop=near_?Math.max(0,Math.sin(S.t*5))*3:0;sprDraw(o,'burka','burka-sedi',3172+Math.sin(S.t*31)*.7,1521-hop,S.p.x<3172,.5);o.restore();
  o.globalCompositeOperation='destination-out';o.fillStyle='#000';const P=q=>{o.beginPath();q.forEach((v,i)=>o[i?'lineTo':'moveTo'](v[0],v[1]));o.fill()};
  for(const [a,y,b,d,z,e] of MR)P([[a,y],[b,y],[e,z],[d,z]]);P([[3090,1437],[3216,1512],[3216,1526],[3090,1451]]);o.globalCompositeOperation='source-over';
  g.drawImage(c,3070,1360)}
function drawSleep(){if(S.fin<3)return;const u=S.sleepT,a=clamp(1.2-u/5,0,1)*(.75+.25*Math.sin(u*2));if(a<=0)return;g.save();g.globalCompositeOperation='lighter';for(const x of [2634,2660]){const gr=g.createRadialGradient(x,1372,0,x,1372,13);gr.addColorStop(0,'rgba(255,200,110,'+.9*a+')');gr.addColorStop(1,'rgba(255,150,60,0)');g.fillStyle=gr;g.fillRect(x-13,1359,26,26)}g.restore()}
function updBurka(dt){const b=S.burka;if(!b)return;b.a=Math.min(1,b.a+dt*.7);let tx=null;if(b.st==='well')tx=2060;else if(b.st==='follow')tx=S.p.x-S.p.face*120;b.mv=0;if(tx!=null&&S.p.f===1){const d=tx-b.x;if(Math.abs(d)>(b.mv?10:40)){b.dir=Math.sign(d);const s=Math.min(Math.abs(d),(Math.abs(d)>400?330:240)*dt);b.x+=b.dir*s;b.ph+=s/17;b.mv=1}else b.dir=Math.sign((b.st==='well'?WX:S.p.x)-b.x)||b.dir}}
function drawBurka(){const b=S.burka;if(!b)return;const k=b.mv?'burka-bezi-'+(1+Math.floor(b.ph)%8):'burka-sedi';g.save();g.globalAlpha=b.a;shadow(b.x,FY(1)+2,46,.4);litSprite('burka',k,b.x,FY(1)+5,b.dir<0,.56);g.restore()}
function wellScene(){const p=S.p;p.vx=0;p.face=-1;sfx('memory',.5);S.cut={img:'sp-teplo',t:0,L:[[.4,'Na dne studne sa zaligotalo. Je tam Ela! Mrzne a bledne v mesačnom svetle.'],[4.4,'Mesiac: „Živý tu nevydrží. Dám ti cestu k nej… ale tvoje teplo si nechám ja!“'],[9.4,'Tor: „Vezmi si ho. Len nech Ela nezamrzne.“']],d:13,done(){S.trans=.01;sfx('ice',.5,.7)}}}
const LIDP=[[1996,838],[2200,836],[2208,872],[2120,880],[1998,866]];

function update(dt){const p=S.p,clr=()=>{for(const k in pressed)pressed[k]=false};
  if(S.note){S.note.a+=dt;if(S.note.a>.4&&Object.keys(pressed).some(k=>pressed[k]))S.note=null;clr();return}
  if(pressed.X){location.hash='';location.reload();return}S.t+=dt;
  if(S.cut){const c=S.cut;c.t+=dt;if(pressed.D||pressed.U){const n=c.L.find(l=>l[0]>c.t);if(n)c.t=n[0];else if(c.t>c.L[c.L.length-1][0]+1.2)c.t=c.d}if(c.t>=c.d){S.cut=null;c.done&&c.done()}clr();return}
  if(S.end>0){S.end+=dt;if(S.end>3&&!S.endDone){S.endDone=1;try{LUMI2HUB.done(2)}catch(e){}}if(S.end>3.5&&(pressed.D||pressed.U)){location.hash='';location.reload()}clr();return}
  if(S.trans>0){S.trans+=dt;if(S.trans>4.2){S.trans=0;S.skel=true;S.hold=null;S.flash=.5;S.flashK='mes';S.burka.st='follow';say('Moje ruky… sú to kosti! …To nič. Ela, idem po teba.',5);setTimeout(()=>say('Búrka si ku mne ľahol. Kosti predsa miluje. Brána vpravo je otvorená!',5),5600)}clr();return}
  if(S.safeT>0&&!(S.flash>0))S.safeT-=dt;
  if(S.flash>0){const o=S.flash;S.flash=Math.max(0,S.flash-dt);if(o>.7&&S.flash<=.7)respawn()}
  else if(S.death){S.death.t+=dt;if(S.death.t>1.7)caught()}
  else{if(S.fin===1||S.fin===2)updAct(dt);else updTor(dt);updTrail(dt)}
  if(!S.death&&!(S.flash>.7))updDog(dt);updFog(dt);updBurka(dt);
  if(S.fin>=3){S.sleepT+=dt;if(Math.random()<dt*1.6)S.fog.push({x:2647+(Math.random()-.5)*40,y:1410,vx:(Math.random()-.5)*12,vy:-7,r:22+Math.random()*18,t:0,l:2})}
  if(!S.gate&&p.f===1&&!S.death){S.whT=(S.whT??1)-dt;if(p.x>2300&&S.whT<=0){S.whT=9+Math.random()*6;sfx('s-whine',clamp(.5-(3170-p.x)/2200,.1,.45),1.35)}if(p.x>2720&&p.mode==='walk')once('burka','Búrka! Skočil za nami do zrkadla a ostal vonku v mraze. Musím mu otvoriť!',4.5)}
  // vrana v holubníku: keď okolo nej bežíš, zakráka a privolá psa
  {const c=S.crow;c.t+=dt;c.cd-=dt;if(c.s==='sit'&&!S.fin&&p.f===3&&p.mode==='walk'&&p.mv&&Math.abs(p.x-c.x)<190&&!S.death){c.s='fly';c.t=0;c.dir=p.x<c.x?1:-1;sfx('s-caw',.6);if(D.st!=='chase'&&D.goF==null){lure({f:3,x:c.x,k:'pisk'})}say('Vrana zakrákala! Pes to počul.',2.5)}
   if(c.s==='fly'&&c.t>14){c.s='sit';c.t=0}}
  S.lit=S.lit||[];LANTS.forEach((q,i)=>{if(p.f===q.f&&Math.abs(p.x-q.x)<60&&p.mode==='walk'&&!p.hide&&!S.act&&S.cp!==i&&!S.skel){if(!S.lit.includes(i))S.lit.push(i);S.cp=i;sfx('pick',.4,.7);once('lamp','Lampáš hreje. Keď ťa pes chytí, zohreješ sa tu.',3)}});
  SHARDS.forEach((q,i)=>{if(!S.shards.includes(i)&&p.f===q.f&&Math.abs(p.x-q.x)<55&&p.mode==='walk'){S.shards.push(i);sfx('shard',.6);say('Úlomok Mesiaca! ('+S.shards.length+'/3)',2.5)}});
  if(S.msg){S.msg.a+=dt;if(S.msg.a>S.msg.d)S.msg=null}
  {const want=D.st==='chase'||S.death?1:0;S.chase+=(want-S.chase)*Math.min(1,dt*(want?3:.6));if(started){const mv=LSET.mute?0:(LSET.mus??1);AU.mus.volume=clamp(.4*(1-S.chase),0,1)*mv;AU.chase.volume=clamp(.5*S.chase,0,1)*mv}}
  camera(dt);for(const q of S.dust){q.x+=q.vx*dt+Math.sin(S.t*.7+q.ph)*4*dt;q.y+=q.vy*dt;if(q.y>2100){q.y=60;q.x=300+Math.random()*3200}}clr()}
function camera(dt){const p=S.p,c=S.act&&S.act.cur,px=c?c.x:p.x,py=c?c.y:p.y,vw=VW/S.Z,vh=VH/S.Z;S.la=(S.la??0)+((p.mv?p.face:p.face*.5)*vw*.09-(S.la??0))*Math.min(1,dt*1.6);const tx=clamp(px-vw/2+S.la,0,W-vw),ty=clamp(py-vh*.78,0,H-vh);
  if(S.camSnap||S.t<.1){S.camSnap=0;S.cam=tx;S.camY=ty;S.cvx=S.cvy=0}
  const w=4.2,k=Math.min(dt,.05);for(const [a,v,tg] of [['cam','cvx',tx],['camY','cvy',ty]]){const x=S[a]-tg,vv=S[v]||0,tmp=(vv+w*x)*k;S[v]=(vv-w*tmp)*Math.exp(-w*k);S[a]=tg+(x+tmp)*Math.exp(-w*k)}}
for(let i=0;i<130;i++)S.dust.push({x:300+Math.random()*3200,y:Math.random()*2100,r:.8+Math.random()*1.8,vx:(Math.random()-.5)*7,vy:6+Math.random()*12,ph:Math.random()*6}); // jemné vločky

// ===== kreslenie =====
const ST={hniezdo:[0,0,600,280,2480,1740],brana:[602,0,320,510,2950,1080],buda:[0,512,167,119,2584,1369],deka:[169,512,182,89],mata:[353,512,66,142]};
const stav=k=>{const q=ST[k];if(ok(IMG.stavy))g.drawImage(IMG.stavy,q[0],q[1],q[2],q[3],q[4],q[5],q[2],q[3])};
function ladder(L){if(!ok(IMG.rebrik))return;const x0=L.a.x,y0=FY(L.a.f)+6,x1=L.b.x,y1=FY(L.b.f)-46,len=Math.hypot(x1-x0,y1-y0),im=IMG.rebrik;g.save();g.translate(x0,y0);g.rotate(Math.atan2(x1-x0,y0-y1));g.drawImage(im,-38,-len,76,len);g.restore()}
const lean=L=>Math.atan2(L.b.x-L.a.x,FY(L.a.f)-FY(L.b.f));
function drawHidden(){const p=S.p,inn=!!p.hide,h=p.hide||p.uh,k=clamp(inn?p.hk??1:p.uk,0,1),e=ease(k),x0=inn?p.hx0??h.x:h.x,pk=S.t%8,pu=k>=1&&inn&&pk<2.6?pk/2.6:-1;
  const key=k>=1&&inn?'tor-skryty-'+(pu>=0?1+Math.floor(pu*7.99):1):'tor-krci-'+(1+Math.floor(k*7.99)),set=setOf('boy',key),fr=SPR[set]&&SPR[set].fr[key];if(!fr||!sprReady(set))return;
  const sc=TORK*(h.arch?lerp(1,.86,e):1),hh=-fr[5]*SPR[set].s*sc,y0=FY(h.f),peek=pu>=0?22*Math.sin(Math.PI*Math.min(1,pu*1.6))*(pu<.62?1:Math.max(0,1-(pu-.62)/.38)):0,x=lerp(x0,h.hx,e),y=lerp(y0,h.top-(h.arch?0:30)+hh,e)-(h.arch?0:peek);
  g.save();if(k>.55){g.beginPath();if(h.arch){g.moveTo(2597,1446);g.lineTo(2597,1352);g.bezierCurveTo(2600,1284,2694,1284,2697,1352);g.lineTo(2697,1446)}else g.rect(h.hx-200,0,400,h.bot);g.clip()}
  g.filter='brightness('+(1-(h.dark?.62:.28)*e)+') saturate('+(1-.35*e)+')';sprDraw(g,set,key,x,y,k>=1?S.hs.flip:h.hx<x0,sc);g.restore();
  if(k>.35){if(h.P)drawPatch('h'+h.hx+h.f,h.P);if(h.arch){drawPatch('slama',[[2597,1412],[2620,1400],[2650,1404],[2680,1398],[2697,1414],[2697,1450],[2597,1450]]);if(S.put.deka)stav('buda')}}}
function drawActor(){const p=S.p,c=S.act&&S.act.cur;if(S.flash>.7)return;
  if(S.trans>0){const i=1+Math.min(7,Math.floor(S.trans/.52));g.save();g.shadowColor='#bcd4ff';g.shadowBlur=30*Math.sin(Math.min(1,S.trans/4.2)*Math.PI);sprDraw(g,'premena','tor-premena-'+i,p.x,p.y+4,false,TORK);g.restore();return}
  if(p.hide||p.uk>0){drawHidden();return}if(S.death){drawDeath();return}
  if(c){g.save();if(c.clip){g.beginPath();if(c.clip==='well')g.rect(WX-200,900,400,590);else if(c.clip==='dole')g.rect(1000,1668,1900,420);else g.ellipse(KX,1424,31,80,0,Math.PI,0),g.lineTo(KX+31,1424),g.lineTo(KX-31,1424);g.clip()}
    let k=c.k;if(S.skel)k=k.startsWith('tor-rebrik')?'kost-rebrik-'+(1+(+k.slice(11)-1)%nfr('kost','kost-rebrik-')):k.startsWith('tor-chodza')?k.replace('tor','kost'):'kost-stoji-1';if(!SPR[S.skel?'kost':setOf('boy',k)].fr[k])k=S.skel?'kost-stoji-1':'tor-stoji-1';
    litSprite(S.skel?'kost':'boy',k,c.x,c.y+4,c.fl,TORK*(c.sc||1));g.restore();if(c.clip==='well')drawPatch('ring',RING);return}
  g.save();if(S.safeT>0)g.globalAlpha=.5+.5*Math.abs(Math.sin(S.t*10));if(p.mode==='lad'){g.translate(p.x,p.y+4);g.rotate(lean(p.lk));g.translate(-p.x,-p.y-4)}drawTor(p.x,p.y+4-(p.jh||0),p.face);g.restore()}
function drawTrail(){g.save();g.globalCompositeOperation='lighter';for(const q of S.trail){const u=1-q.a/q.l,w=Math.sin(S.t*2.4+q.n)*5,y=q.y-10-q.a*3+w*.4,r=17+q.a*1.5;const gr=g.createRadialGradient(q.x+w,y,0,q.x+w,y,r);gr.addColorStop(0,'rgba(255,190,95,'+.2*u*Math.min(1,.15+q.a/1.4)+')');gr.addColorStop(1,'rgba(255,150,60,0)');g.fillStyle=gr;g.fillRect(q.x+w-r,y-r,r*2,r*2)}g.restore()}
function drawHints(){const L=[];for(const o of OBJ)if(o.hint&&!(o.vis&&!o.vis()))L.push(o.hint);for(const o of LOOSE)L.push([o.x,FY(o.f)-30]);
  g.save();g.globalCompositeOperation='lighter';L.forEach(([x,y],i)=>{const u=.5+.5*Math.sin(S.t*3.1+i*1.7),r=4+5*u,gr=g.createRadialGradient(x,y,0,x,y,r*2.6);gr.addColorStop(0,'rgba(255,236,170,'+(.55+.4*u)+')');gr.addColorStop(1,'rgba(255,200,90,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r*2.6,0,7);g.fill();
    g.strokeStyle='rgba(255,245,210,'+(.35+.5*u)+')';g.lineWidth=1.3;g.beginPath();g.moveTo(x-r*1.8,y);g.lineTo(x+r*1.8,y);g.moveTo(x,y-r*1.8);g.lineTo(x,y+r*1.8);g.stroke()});g.restore()}
const hudX=()=>MOB?Math.max(0,74*VH/(cv.clientHeight||VH)-64):0; // na mobile je vľavo hore tlačidlo pauzy
function render(){const Z=S.Z,t=S.t,p=S.p,cx=S.cam,cy=S.camY;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#05040a';g.fillRect(0,0,VW,VH);g.setTransform(Z,0,0,Z,-cx*Z,-cy*Z);
  if(ok(IMG.dom))g.drawImage(IMG.dom,0,0);
  if(S.nest)stav('hniezdo');if(S.put.deka)stav('buda');if(S.gate)stav('brana');else drawBurkaGate();drawSleep();
  if(S.lid>0){g.fillStyle='#0a0608';g.beginPath();g.moveTo(2004,866);g.lineTo(2022,842);g.lineTo(2190,840);g.lineTo(2200,872);g.lineTo(2120,878);g.closePath();g.fill();const q=patch('veko',LIDP,1);if(q){g.save();g.translate(q.x,840-S.lid*30);g.scale(1,1-S.lid*.25);g.drawImage(q.c,0,-6);g.restore()}}
  if(S.put.kost)drawThing('kost',2390,1476,1.35,-.12);
  for(const L of LINKS)ladder(L);
  if(ok(IMG.lampas))LANTS.forEach((q,i)=>{const fy=FY(q.f),i2=IMG.lampas,w=i2.naturalWidth*.5,h=i2.naturalHeight*.5,on=(S.lit||[]).includes(i);shadow(q.x,fy+1,40,.4);g.drawImage(i2,q.x-w/2,fy-h+2,w,h);if(on){const fl=.8+.15*Math.sin(t*9+i)+.08*Math.sin(t*23+i*3),y=fy-h*.37;g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(q.x,y,0,q.x,y,110*fl);gr.addColorStop(0,'rgba(255,190,90,'+.5*fl+')');gr.addColorStop(1,'rgba(255,140,50,0)');g.fillStyle=gr;g.fillRect(q.x-110,y-110,220,220);g.fillStyle='rgba(255,230,160,'+.8*fl+')';g.beginPath();g.ellipse(q.x+Math.sin(t*8+i),y-4,2.6,6*fl,0,0,7);g.fill();g.restore()}});
  if(ok(IMG.ulomok))SHARDS.forEach((q,i)=>{if(S.shards.includes(i))return;const y=FY(q.f)-70+Math.sin(t*2+i)*8;g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(q.x,y,0,q.x,y,70);gr.addColorStop(0,'rgba(170,200,255,.45)');gr.addColorStop(1,'rgba(170,200,255,0)');g.fillStyle=gr;g.fillRect(q.x-70,y-70,140,140);g.globalCompositeOperation='source-over';g.drawImage(IMG.ulomok,(Math.floor(t*8+i)%8)*256,0,256,256,q.x-30,y-30,60,60)});
  {const c=S.crow,fly=c.s==='fly',i2=IMG[fly?(Math.floor(t*9)%2?'vrana1':'vrana3'):'vrana3'],y=FY(3)-8;if(ok(i2)&&(!fly||c.t<2.4)){const x=c.x+(fly?c.dir*c.t*330:0),yy=fly?y-60-c.t*190:y-26+Math.sin(t*2)*1.5,h=(fly?62:44);const w=i2.naturalWidth/i2.naturalHeight*h;if(!fly)shadow(x,y+6,34,.4);g.save();g.translate(x,yy);if(!fly?p.x<x:c.dir<0)g.scale(-1,1);g.filter='brightness(.75)';g.drawImage(i2,-w/2,-h/2,w,h);g.restore()}}
  for(const o of LOOSE){shadow(o.x,FY(o.f)+2,36,.4);drawThing(o.id,o.x,FY(o.f)-(o.id==='deka'?10:14),1.1,o.id==='mata'?1.4:.1)}
  drawHints();if(!S.fin)drawTrail();
  // hĺbka: skrytý Tor je za nábytkom a pes ide pred ním; inak je Tor vpredu
  if(D.form>.2&&D.st!=='calm')shadow(D.x,FY(D.f)+4,230,.55*D.form);
  if(!(S.flash>.7)&&!p.hide&&!(p.uk>0)&&p.mode==='walk'){const c=S.act&&S.act.cur;if(!(c&&c.clip))shadow(c?c.x:p.x,(c?c.y:p.y)+2,56*(1-Math.min(.5,(p.jh||0)/300)),.5)}
  if(p.hide||p.uk>0){drawActor();drawDog();drawFog();drawBurka()}else{drawDog();drawBurka();drawActor();drawFog()}
  g.globalCompositeOperation='lighter';for(const L of LIGHTS){const fl=L[4]===2?.8+.2*Math.sin(t*1.4+L[0]):L[4]?.9+.08*Math.sin(t*11+L[0])+.05*Math.sin(t*23):1,r=L[2]*fl,gr=g.createRadialGradient(L[0],L[1],0,L[0],L[1],r);gr.addColorStop(0,'rgba('+L[3]+',.16)');gr.addColorStop(1,'rgba('+L[3]+',0)');g.fillStyle=gr;g.fillRect(L[0]-r,L[1]-r,r*2,r*2)}
  for(const q of S.dust){g.fillStyle='rgba(220,230,255,'+.2*(.5+.5*Math.sin(t*1.3+q.ph))+')';g.beginPath();g.arc(q.x,q.y,q.r,0,7);g.fill()}
  if(S.trans>0){const a=Math.sin(Math.min(1,S.trans/4.2)*Math.PI),gr=g.createLinearGradient(0,p.y-700,0,p.y);gr.addColorStop(0,'rgba(170,205,255,0)');gr.addColorStop(1,'rgba(190,215,255,'+.55*a+')');g.fillStyle=gr;g.beginPath();g.moveTo(p.x-30,p.y-620);g.lineTo(p.x+30,p.y-620);g.lineTo(p.x+95,p.y+6);g.lineTo(p.x-95,p.y+6);g.fill()}
  g.globalCompositeOperation='source-over';
  // ===== obrazovka =====
  g.setTransform(1,0,0,1,0,0);{const near_=D.st!=='calm'&&!S.fin&&pFloor()===D.f&&D.form>.3?clamp(1-Math.abs(D.x-p.x)/900,0,1):0,th=near_*(D.st==='chase'?1:.45);if(th>.02){const vg=g.createRadialGradient(VW/2,VH/2,VH*.35,VW/2,VH/2,VH*.95);vg.addColorStop(0,'rgba(120,170,230,0)');vg.addColorStop(1,'rgba(150,195,245,'+(.42*th*(.8+.2*Math.sin(t*6)))+')');g.fillStyle=vg;g.fillRect(0,0,VW,VH)}}
  {const gr=g.createRadialGradient(VW/2,VH*.55,VH*.4,VW/2,VH*.55,VH);gr.addColorStop(0,'rgba(3,2,10,0)');gr.addColorStop(1,'rgba(3,2,10,.6)');g.fillStyle=gr;g.fillRect(0,0,VW,VH)}
  let hint='';if(p.hide)hint='▼ vyliezť zo skrýše';else if(p.mode==='walk'&&!p.jh&&!S.act&&!S.death){const n=near(p);if(n)hint='▼ '+n.lab();else if(linkAt(p,1))hint='▲ vyliezť';else if(linkAt(p,-1))hint='▼ zliezť dole';if(n&&linkAt(p,1))hint+=' · ▲ vyliezť'}
  if(hint&&!S.cut&&!S.trans){const sx=clamp((p.x-cx)*Z,150,VW-150),sy=Math.max(100,((p.hide?p.hide.top-(p.hide.arch?52:62):p.y-205)-cy)*Z);g.font='600 20px "EB Garamond",serif';g.textAlign='center';const w=g.measureText(hint).width+24;g.fillStyle='rgba(10,8,20,.65)';g.fillRect(sx-w/2,sy-22,w,30);g.fillStyle='#f3e9d2';g.fillText(hint,sx,sy)}
  for(let i=0;i<3;i++){const x=VW-62-i*50,on=i<S.lives,i2=IMG[on?'zivot-on':'zivot-off'];if(ok(i2))g.drawImage(i2,x,8,50*(on?1+.03*Math.sin(t*9+i*2):1),50)}
  if(ok(IMG.ulik)){g.drawImage(IMG.ulik,VW-250,16,36,36);g.font='700 22px "EB Garamond",serif';g.textAlign='left';g.fillStyle='#dfe8ff';g.fillText(S.shards.length+'/3',VW-210,42)}
  const HX=hudX();g.save();g.translate(HX,0);
  if(ok(IMG['ik-zosit'])){g.fillStyle='rgba(10,8,20,.5)';g.beginPath();g.arc(92,38,28,0,7);g.fill();g.drawImage(IMG['ik-zosit'],72,18,40,40)}
  if(!S.skel){g.fillStyle='rgba(10,8,20,.6)';g.beginPath();g.roundRect(134,10,S.hold?236:170,56,28);g.fill();g.textAlign='left';g.font='600 18px "EB Garamond",serif';g.fillStyle='#f3e9d2';if(S.hold){drawThing(S.hold,166,38,S.hold==='mata'?.72:.9);g.fillText(THINGS[S.hold].n,200,34);const sm={mata:'nevoniaš',kost:'cítiť ťa všade!',deka:'voniaš domovom'}[S.hold]||'necháš stopu';g.font='15px "EB Garamond",serif';g.fillStyle=S.hold==='mata'?'#a9e2b0':S.hold==='kost'?'#ffb38a':'#ffd99a';g.fillText(sm,200,53)}else{g.fillText('prázdne ruky',156,34);g.font='15px "EB Garamond",serif';g.fillStyle='#ffd99a';g.fillText('necháš teplú stopu',156,53)}}g.restore();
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
  if(t<9&&!S.note){g.globalAlpha=Math.min(1,(9-t)/2);g.font='600 19px "EB Garamond",serif';g.textAlign='center';g.fillStyle='#d8cdee';g.fillText('Zachráň Búrku a nájdi cestu za Elou. V ruke unesieš len jednu vec. ▼ použiť / položiť / schovať sa, ▲ hore a skok, '+(MOB?'zošit hore':'Z')+' = Elin zošit',VW/2,VH-20,VW-40);g.globalAlpha=1}}
window.LUMI2={S,D,LOOSE,THINGS,OBJ,HIDES,near:()=>near(S.p),update,render,tp(f,x){S.p.f=f;S.p.x=x;S.p.y=FY(f);S.p.mode='walk';S.p.hide=null;S.camSnap=1},hold(k){S.hold=k},travel,lure};
say('Au… kde to som? Je tu zima. A dole niekto kňučí… to je predsa Búrka!',5);
let last=performance.now();
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;if(!window.LUMI2.stop){update(dt);render()}requestAnimationFrame(loop)}
requestAnimationFrame(loop);
})();
