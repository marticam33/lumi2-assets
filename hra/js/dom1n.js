// LUMI 2 – Dom 1 nanovo: dom v reze, každá izba má hĺbku (maľba ElevenLabs), oživené predmety, Tik hliadkuje
(()=>{
const cv=document.getElementById('c'),VH=720;let g=cv.getContext('2d');let VW=1280;
// na celú obrazovku: šírka plátna podľa pomeru strán displeja (bez čiernych pásov a bez deformácie)
function fit(){const a=innerWidth/innerHeight;VW=Math.round(Math.max(900,Math.min(1800,VH*a)));if(cv.width!==VW)cv.width=VW;cv.height=VH;
  const s=Math.min(innerWidth/VW,innerHeight/VH);cv.style.width=Math.round(VW*s)+'px';cv.style.height=Math.round(VH*s)+'px'}
addEventListener('resize',fit);fit();
function goFull(){const d=document;if(d.fullscreenElement||d.webkitFullscreenElement)return;const el=d.documentElement;try{const r=(el.requestFullscreen||el.webkitRequestFullscreen).call(el);if(r&&r.then)r.then(()=>{try{screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}).catch(()=>{})}catch(e){}}
const MOB=matchMedia('(pointer:coarse)').matches;
const T2=document.getElementById('touch2');if(T2)T2.style.visibility='visible';
const V='?v=2302v';
const IMG={};for(const k of ['dom','kyvadlo','konik','kyv-hodiny','kyv-stena','lampa-vyp','occ-postel','occ-kreslo','occ-sudy','occ-ozubene','occ-truhla','occ-skrina','occ-truhla3a','occ-truhla3b','truhla-otv','poklop-otv','poklop-zatv','schody-hore','zaber-truhla','zivot-on','zivot-off','paka','tor-chrbat','lampas','vedro'])
  {IMG[k]=new Image();IMG[k].src='img/dom1n/'+k+'.webp'+V}
IMG.ohen=new Image();IMG.ohen.src='img/dom1/krb-ohen.webp?v=2102f';
IMG.rebrik=new Image();IMG.rebrik.src='img/prostredie/rebrik-drevo.webp';
for(const k of ['klucik','kyvadlo','rucicka','zavazie','zosit']){IMG['ik-'+k]=new Image();IMG['ik-'+k].src='img/dom1/ikona-'+k+'.webp?v=2101t'}
IMG.ulomok=new Image();IMG.ulomok.src='img/efekty/ulomok.webp'+V+'';IMG.ulik=new Image();IMG.ulik.src='img/efekty/ulomok-ikona.webp'+V+'';
const ok=i=>i&&i.complete&&i.naturalWidth>0;
if(typeof SPR!=='undefined')SPR.tik2={img:'img/tik2.webp?v=2102d',s:.5,fr:{"tik2-chodza-1":[0,0,280,400,-130,-398],"tik2-chodza-2":[282,0,235,398,-108,-396],"tik2-chodza-3":[519,0,229,403,-100,-401],"tik2-chodza-4":[750,0,200,404,-76,-402],"tik2-chodza-5":[952,0,231,401,-102,-399],"tik2-chodza-6":[1185,0,273,398,-120,-396],"tik2-chodza-7":[1460,0,278,397,-119,-395],"tik2-chodza-8":[1740,0,305,396,-128,-395],"tik2-chodza-9":[0,406,280,400,-130,-398],"tik2-chodza-10":[282,406,235,401,-107,-399],"tik2-chodza-11":[519,406,223,408,-95,-406],"tik2-chodza-12":[744,406,201,405,-76,-403],"tik2-chodza-13":[947,406,234,402,-100,-400],"tik2-chodza-14":[1183,406,272,397,-119,-395],"tik2-chodza-15":[1457,406,282,394,-119,-392],"tik2-chodza-16":[1741,406,303,395,-127,-393],"tik2-otocka-1":[0,816,126,410,-63,-409],"tik2-otocka-2":[128,816,169,413,-84,-412],"tik2-otocka-3":[299,816,165,414,-82,-413],"tik2-otocka-4":[466,816,168,407,-84,-406],"tik2-otocka-5":[636,816,165,410,-82,-409],"tik2-otocka-6":[803,816,121,405,-60,-404],"tik2-hlada-1":[926,816,166,411,-82,-410],"tik2-hlada-2":[1094,816,210,410,-105,-409],"tik2-hlada-3":[1306,816,225,410,-112,-409],"tik2-hlada-4":[1533,816,235,408,-118,-408],"tik2-hlada-5":[1770,816,242,406,-121,-405],"tik2-hlada-6":[0,1232,182,397,-90,-396],"tik2-hlada-7":[184,1232,153,406,-77,-405],"tik2-hlada-8":[339,1232,157,413,-78,-412],"tik2-hlada-9":[498,1232,156,412,-78,-412],"tik2-hlada-10":[656,1232,157,410,-78,-409],"tik2-nahana-1":[815,1232,390,391,-229,-389],"tik2-nahana-2":[1207,1232,385,387,-229,-385],"tik2-nahana-3":[1594,1232,309,395,-160,-394],"tik2-nahana-4":[0,1647,369,385,-225,-383],"tik2-nahana-5":[371,1647,395,383,-228,-381],"tik2-nahana-6":[768,1647,380,386,-229,-385],"tik2-nahana-7":[1150,1647,391,393,-229,-391],"tik2-nahana-8":[1543,1647,384,389,-229,-387],"tik2-nahana-9":[0,2042,296,396,-151,-395],"tik2-nahana-10":[298,2042,369,387,-223,-385],"tik2-nahana-11":[669,2042,394,386,-229,-385],"tik2-nahana-12":[1065,2042,379,387,-229,-385],"tik2-rebrik-1":[1446,2042,146,407,-72,-406],"tik2-rebrik-2":[1594,2042,144,407,-72,-406],"tik2-rebrik-3":[1740,2042,144,395,-71,-395],"tik2-rebrik-4":[1886,2042,144,406,-72,-405],"tik2-rebrik-5":[0,2451,144,413,-72,-412],"tik2-rebrik-6":[146,2451,141,413,-70,-412],"tik2-rebrik-7":[289,2451,143,413,-71,-412],"tik2-rebrik-8":[434,2451,140,413,-69,-412],"tik2-oprava-1":[576,2451,204,412,-102,-411],"tik2-oprava-2":[782,2451,203,412,-101,-411],"tik2-oprava-3":[987,2451,204,412,-102,-411],"tik2-oprava-4":[1193,2451,202,412,-101,-411],"tik2-oprava-5":[1397,2451,199,408,-99,-407],"tik2-oprava-6":[1598,2451,199,407,-99,-406],"tik2-oprava-7":[1799,2451,198,406,-98,-406],"tik2-oprava-8":[0,2866,200,407,-99,-406],"tik2-chyta-1":[202,2866,290,410,-145,-409],"tik2-chyta-2":[494,2866,312,410,-156,-410],"tik2-chyta-3":[808,2866,389,409,-194,-408],"tik2-chyta-4":[1199,2866,390,409,-195,-408],"tik2-chyta-5":[1591,2866,343,418,-171,-418],"tik2-chyta-6":[0,3286,332,408,-169,-407]}};
if(typeof SPR!=='undefined'){SPR.tor21={img:'img/tor21.webp?v=2302p',s:.5,fr:{"tor-krci-1":[0,0,101,345,-51,-344],"tor-krci-2":[103,0,101,344,-51,-343],"tor-krci-3":[206,0,129,303,-65,-302],"tor-krci-4":[337,0,153,248,-77,-247],"tor-krci-5":[492,0,159,216,-80,-215],"tor-krci-6":[653,0,162,195,-82,-194],"tor-krci-7":[817,0,157,185,-79,-184],"tor-krci-8":[976,0,155,180,-78,-179],"tor-skryty-1":[1133,0,154,179,-78,-178],"tor-skryty-2":[1289,0,156,177,-79,-176],"tor-skryty-3":[1447,0,154,178,-78,-177],"tor-skryty-4":[1603,0,158,195,-80,-194],"tor-skryty-5":[1763,0,150,200,-76,-199],"tor-skryty-6":[1915,0,145,204,-73,-203],"tor-skryty-7":[2062,0,144,204,-73,-203],"tor-skryty-8":[2208,0,156,191,-79,-190],"tor-vlieza-1":[2366,0,101,346,-51,-345],"tor-vlieza-2":[2469,0,160,302,-81,-301],"tor-vlieza-3":[2631,0,121,255,-61,-254],"tor-vlieza-4":[2754,0,119,261,-60,-260],"tor-vlieza-5":[2875,0,121,261,-61,-260],"tor-vlieza-6":[2998,0,135,262,-68,-261],"tor-vlieza-7":[3135,0,213,224,-107,-223],"tor-vlieza-8":[3350,0,291,183,-146,-182],"tor-vlieza-9":[3643,0,314,177,-158,-176],"tor-vlieza-10":[0,348,287,167,-144,-166],"tor-vlieza-11":[289,348,266,124,-134,-123],"tor-vlieza-12":[557,348,256,100,-129,-99],"tor-vylieza-1":[815,348,258,102,-130,-101],"tor-vylieza-2":[1075,348,265,124,-133,-123],"tor-vylieza-3":[1342,348,257,158,-129,-157],"tor-vylieza-4":[1601,348,270,197,-136,-196],"tor-vylieza-5":[1873,348,303,202,-152,-201],"tor-vylieza-6":[2178,348,272,198,-137,-197],"tor-vylieza-7":[2452,348,224,265,-113,-264],"tor-vylieza-8":[2678,348,176,299,-89,-298],"tor-vylieza-9":[2856,348,120,342,-61,-341],"tor-vylieza-10":[2978,348,100,346,-51,-345]}};SPR.tik21={img:'img/tik21.webp?v=2302p',s:.5,fr:{"tik-cupita-1":[0,0,124,403,-62,-401],"tik-cupita-2":[126,0,159,392,-79,-390],"tik-cupita-3":[287,0,151,400,-75,-398],"tik-cupita-4":[440,0,128,404,-64,-402],"tik-cupita-5":[570,0,156,399,-78,-397],"tik-cupita-6":[728,0,130,399,-65,-397],"tik-cupita-7":[860,0,150,394,-75,-392],"tik-cupita-8":[1012,0,150,401,-75,-399],"tik-cupita-9":[1164,0,124,403,-62,-401],"tik-cupita-10":[1290,0,127,403,-63,-401],"tik-cupita-11":[1419,0,166,395,-83,-393],"tik-cupita-12":[1587,0,127,397,-63,-395],"tik-cupita-13":[1716,0,158,392,-79,-390],"tik-cupita-14":[1876,0,128,404,-64,-402],"tik-cupita-15":[2006,0,160,399,-80,-397],"tik-cupita-16":[2168,0,151,396,-75,-394],"tik-rychlo-1":[2321,0,189,399,-94,-397],"tik-rychlo-2":[2512,0,224,390,-112,-388],"tik-rychlo-3":[2738,0,192,388,-96,-386],"tik-rychlo-4":[2932,0,187,397,-93,-395],"tik-rychlo-5":[3121,0,207,392,-103,-390],"tik-rychlo-6":[3330,0,244,383,-122,-381],"tik-rychlo-7":[3576,0,227,386,-113,-384],"tik-rychlo-8":[3805,0,191,397,-95,-395],"tik-rychlo-9":[0,406,191,389,-95,-387],"tik-rychlo-10":[193,406,220,393,-110,-391],"tik-rychlo-11":[415,406,246,387,-123,-385],"tik-rychlo-12":[663,406,223,387,-111,-385]}}}
// Grokove sheety PRIORITY 21 majú vlastné atlasy; snímka sa hľadá najprv v nich
if(typeof SPR!=='undefined'){SPR.tor22={img:'img/tor22.webp?v=2302v',s:.5,fr:{"tor-paka-1":[0,0,100,346,-51,-345],"tor-paka-2":[102,0,119,344,-60,-343],"tor-paka-3":[223,0,154,340,-78,-339],"tor-paka-4":[379,0,234,333,-118,-332],"tor-paka-5":[615,0,232,333,-117,-332],"tor-paka-6":[849,0,192,339,-97,-338],"tor-paka-7":[1043,0,187,320,-94,-319],"tor-paka-8":[1232,0,189,316,-95,-315],"tor-paka-9":[1423,0,185,323,-93,-322],"tor-paka-10":[1610,0,190,314,-96,-313],"tor-ventil-1":[1802,0,171,345,-86,-344],"tor-ventil-2":[1975,0,169,345,-85,-344],"tor-ventil-3":[2146,0,177,346,-89,-345],"tor-ventil-4":[2325,0,155,346,-78,-345],"tor-ventil-5":[2482,0,147,346,-74,-345],"tor-ventil-6":[2631,0,144,341,-73,-340],"tor-ventil-7":[2777,0,161,336,-81,-335],"tor-ventil-8":[2940,0,153,334,-77,-333],"tor-ventil-9":[3095,0,162,335,-82,-334],"tor-ventil-10":[3259,0,140,339,-71,-338],"tor-ventil-11":[3401,0,159,341,-80,-340],"tor-ventil-12":[3562,0,174,342,-88,-341],"tor-studna-1":[3738,0,141,385,-71,-384],"tor-studna-2":[3881,0,145,385,-73,-384],"tor-studna-3":[0,387,161,385,-81,-384],"tor-studna-4":[163,387,187,385,-94,-384],"tor-studna-5":[352,387,175,385,-88,-384],"tor-studna-6":[529,387,162,385,-83,-384],"tor-studna-7":[693,387,157,385,-79,-384],"tor-studna-8":[852,387,141,385,-71,-384],"tor-studna-9":[995,387,154,385,-78,-384],"tor-studna-10":[1151,387,173,385,-87,-384],"tor-studna-11":[1326,387,175,385,-89,-384],"tor-studna-12":[1503,387,160,385,-82,-384],"tor-retiazka-1":[1665,387,100,346,-51,-345],"tor-retiazka-2":[1767,387,180,348,-91,-347],"tor-retiazka-3":[1949,387,112,385,-57,-384],"tor-retiazka-4":[2063,387,109,385,-55,-384],"tor-retiazka-5":[2174,387,111,385,-56,-384],"tor-retiazka-6":[2287,387,145,324,-73,-323],"tor-retiazka-7":[2434,387,112,254,-57,-253],"tor-retiazka-8":[2548,387,116,253,-59,-252],"tor-retiazka-9":[2666,387,107,333,-54,-332],"tor-retiazka-10":[2775,387,101,345,-51,-344],"tor-truhla-1":[2878,387,100,346,-51,-345],"tor-truhla-2":[2980,387,101,340,-51,-339],"tor-truhla-3":[3083,387,195,285,-98,-284],"tor-truhla-4":[3280,387,196,265,-99,-264],"tor-truhla-5":[3478,387,225,261,-113,-260],"tor-truhla-6":[3705,387,223,259,-112,-258],"tor-truhla-7":[0,774,228,285,-115,-284],"tor-truhla-8":[230,774,163,320,-82,-319],"tor-truhla-9":[395,774,203,317,-102,-316],"tor-truhla-10":[600,774,211,315,-106,-314],"tor-dviha-1":[813,774,100,346,-51,-345],"tor-dviha-2":[915,774,113,342,-57,-341],"tor-dviha-3":[1030,774,176,276,-89,-275],"tor-dviha-4":[1208,774,187,247,-94,-246],"tor-dviha-5":[1397,774,171,290,-86,-289],"tor-dviha-6":[1570,774,115,345,-58,-344],"tor-dviha-7":[1687,774,101,347,-51,-346],"tor-dviha-8":[1790,774,98,347,-50,-346],"tor-leze-1":[1890,774,100,346,-51,-346],"tor-leze-2":[1992,774,163,347,-82,-347],"tor-leze-3":[2157,774,192,350,-97,-350],"tor-leze-4":[2351,774,178,336,-90,-336],"tor-leze-5":[2531,774,170,332,-86,-332],"tor-leze-6":[2703,774,183,289,-92,-289],"tor-leze-7":[2888,774,209,218,-105,-218],"tor-leze-8":[3099,774,196,195,-99,-195],"tor-leze-9":[3297,774,174,204,-88,-204],"tor-leze-10":[3473,774,161,217,-81,-217],"tor-zoskok-1":[3636,774,160,218,-81,-218],"tor-zoskok-2":[3798,774,224,334,-113,-334],"tor-zoskok-3":[0,1126,247,301,-124,-301],"tor-zoskok-4":[249,1126,177,291,-89,-291],"tor-zoskok-5":[428,1126,178,213,-90,-213],"tor-zoskok-6":[608,1126,167,294,-84,-294],"tor-zoskok-7":[777,1126,102,349,-51,-349],"tor-zoskok-8":[881,1126,100,346,-51,-346],"tor-chyteny-1":[983,1126,124,311,-63,-310],"tor-chyteny-2":[1109,1126,188,343,-95,-342],"tor-chyteny-3":[1299,1126,128,358,-65,-357],"tor-chyteny-4":[1429,1126,115,373,-58,-372],"tor-chyteny-5":[1546,1126,245,317,-123,-316],"tor-chyteny-6":[1793,1126,197,348,-99,-347],"tor-chyteny-7":[1992,1126,269,363,-135,-362],"tor-chyteny-8":[2263,1126,202,367,-102,-366],"tor-zapostel-1":[2467,1126,101,343,-51,-342],"tor-zapostel-2":[2570,1126,122,316,-62,-315],"tor-zapostel-3":[2694,1126,197,261,-99,-260],"tor-zapostel-4":[2893,1126,230,228,-116,-227],"tor-zapostel-5":[3125,1126,229,218,-115,-217],"tor-zapostel-6":[3356,1126,229,218,-115,-217],"tor-zapostel-7":[3587,1126,229,210,-115,-209],"tor-zapostel-8":[3818,1126,229,200,-115,-199],"tor-zapostel-9":[0,1501,229,194,-115,-193],"tor-zapostel-10":[231,1501,229,194,-115,-193],"tor-plazi-1":[462,1501,314,177,-158,-176],"tor-plazi-2":[778,1501,279,174,-140,-173],"tor-plazi-3":[1059,1501,291,173,-146,-172],"tor-plazi-4":[1352,1501,308,180,-155,-179],"tor-plazi-5":[1662,1501,307,173,-154,-172],"tor-plazi-6":[1971,1501,291,172,-146,-171],"tor-plazi-7":[2264,1501,300,175,-151,-174],"tor-plazi-8":[2566,1501,318,177,-160,-176],"tor-plazi-9":[2886,1501,286,174,-144,-173],"tor-plazi-10":[3174,1501,291,172,-146,-171],"tor-plazi-11":[3467,1501,291,175,-146,-174],"tor-plazi-12":[3760,1501,303,180,-152,-179]}};SPR.tik22={img:'img/tik22.webp?v=2302v',s:.5,fr:{"tik-hlada-1":[0,0,125,403,-62,-401],"tik-hlada-2":[127,0,169,400,-84,-398],"tik-hlada-3":[298,0,221,340,-110,-338],"tik-hlada-4":[521,0,251,302,-125,-300],"tik-hlada-5":[774,0,249,303,-124,-301],"tik-hlada-6":[1025,0,276,305,-138,-303],"tik-hlada-7":[1303,0,288,305,-144,-303],"tik-hlada-8":[1593,0,280,317,-141,-315],"tik-hlada-9":[1875,0,209,375,-104,-373],"tik-hlada-10":[2086,0,172,402,-86,-400],"tik-hlada-11":[2260,0,163,403,-82,-401],"tik-hlada-12":[2425,0,163,403,-81,-401],"tik-pocuva-1":[2590,0,125,403,-62,-401],"tik-pocuva-2":[2717,0,129,414,-64,-412],"tik-pocuva-3":[2848,0,169,409,-84,-407],"tik-pocuva-4":[3019,0,174,421,-87,-419],"tik-pocuva-5":[3195,0,157,439,-78,-437],"tik-pocuva-6":[3354,0,182,439,-91,-437],"tik-pocuva-7":[3538,0,168,439,-84,-437],"tik-pocuva-8":[3708,0,175,439,-87,-437],"tik-hore-1":[3885,0,125,403,-62,-401],"tik-hore-2":[0,441,151,396,-75,-394],"tik-hore-3":[153,441,167,372,-83,-370],"tik-hore-4":[322,441,232,374,-116,-372],"tik-hore-5":[556,441,213,439,-106,-437],"tik-hore-6":[771,441,190,439,-95,-437],"tik-hore-7":[963,441,155,438,-77,-436],"tik-hore-8":[1120,441,155,438,-77,-436],"tik-stahuje-1":[1277,441,125,403,-62,-401],"tik-stahuje-2":[1404,441,273,405,-136,-403],"tik-stahuje-3":[1679,441,234,424,-117,-422],"tik-stahuje-4":[1915,441,226,431,-113,-429],"tik-stahuje-5":[2143,441,225,432,-112,-430],"tik-stahuje-6":[2370,441,185,439,-93,-437],"tik-stahuje-7":[2557,441,274,357,-137,-355],"tik-stahuje-8":[2833,441,199,337,-99,-335],"tik-vzdava-1":[3034,441,125,403,-62,-401],"tik-vzdava-2":[3161,441,147,384,-73,-382],"tik-vzdava-3":[3310,441,159,375,-79,-373],"tik-vzdava-4":[3471,441,150,398,-75,-396],"tik-vzdava-5":[3623,441,185,376,-92,-374],"tik-vzdava-6":[3810,441,145,400,-73,-398],"tik-vzdava-7":[0,882,180,397,-90,-395],"tik-vzdava-8":[182,882,164,399,-82,-397],"tik-vzdava-9":[348,882,200,397,-100,-395],"tik-vzdava-10":[550,882,216,394,-108,-392]}};SPR.drob={img:'img/drobnosti.webp?v=2302v',s:.5,fr:{"kaca-1":[0,0,70,117,-35,-61],"kaca-2":[72,0,71,117,-36,-61],"kaca-3":[145,0,71,118,-36,-61],"kaca-4":[218,0,70,118,-35,-61],"kaca-5":[290,0,70,118,-35,-61],"kaca-6":[362,0,70,118,-35,-61],"kaca-7":[434,0,70,117,-35,-61],"kaca-8":[506,0,70,117,-35,-61],"lopta-1":[578,0,116,114,-58,-57],"lopta-2":[696,0,116,114,-58,-57],"lopta-3":[814,0,116,113,-59,-56],"lopta-4":[932,0,116,113,-59,-56],"lopta-5":[1050,0,116,114,-59,-57],"lopta-6":[1168,0,116,113,-59,-57],"lopta-7":[1286,0,115,113,-58,-57],"lopta-8":[1403,0,116,113,-58,-57],"mys-1":[1521,0,113,86,-55,-29],"mys-2":[1636,0,112,87,-54,-30],"mys-3":[1750,0,110,88,-52,-31],"mys-4":[1862,0,110,88,-53,-31],"mys-5":[1974,0,114,87,-57,-30],"mys-6":[2090,0,117,85,-59,-30],"mys-7":[2209,0,110,87,-53,-31],"mys-8":[2321,0,109,87,-52,-31],"klucik-1":[2432,0,65,118,-31,-59],"klucik-2":[2499,0,55,118,-26,-59],"klucik-3":[2556,0,37,117,-18,-59],"klucik-4":[2595,0,34,117,-18,-59],"klucik-5":[2631,0,36,116,-18,-58],"klucik-6":[2669,0,51,116,-27,-58],"klucik-7":[2722,0,62,116,-32,-58],"klucik-8":[2786,0,67,116,-34,-58],"kvtak-1":[2855,0,98,99,-50,-42],"kvtak-2":[2955,0,118,90,-59,-43],"kvtak-3":[3075,0,117,81,-58,-36],"kvtak-4":[3194,0,115,83,-58,-37],"kvtak-5":[3311,0,115,84,-58,-37],"kvtak-6":[3428,0,116,83,-59,-37],"kvtak-7":[3546,0,113,86,-58,-38],"kvtak-8":[3661,0,101,97,-54,-41]}}}
['tor22','tik22','drob'].forEach(k=>{try{sprReady(k)}catch(e){}});
function setOf(set,key){if(typeof SPR==='undefined')return set;if(set==='boy'&&SPR.tor21&&SPR.tor21.fr[key])return 'tor21';if(set==='boy'&&SPR.tor22&&SPR.tor22.fr[key])return 'tor22';if(set==='tik2'&&SPR.tik22&&SPR.tik22.fr[key])return 'tik22';if(set==='tik2'&&SPR.tik21&&SPR.tik21.fr[key])return 'tik21';return set}
const W=3840,H=2160;
// ===== podlahy (y čiary chôdze v pixeloch obrázka) =====
const FL=[
  {n:'pivnica',y:2080,x0:1760,x1:3080,yf:x=>2080+(x>2560&&x<2940?45*(.5-.5*Math.cos((x-2560)/380*2*Math.PI)):0)},
  {n:'prízemie',y:1605,x0:1092,x1:2860,yf:x=>x<1525?1650:1605},
  {n:'poschodie',y:935,x0:1440,x1:2985},
  {n:'povala',y:416,x0:1520,x1:3020}];
const FY=(f,x)=>FL[f].yf?FL[f].yf(x):FL[f].y;
// schody v hale (prízemie → poschodie), rebrík na povalu, poklop do pivnice
const LINKS=[
  {k:'st',a:{f:1,x:1915},b:{f:2,x:2240},path:[[1915,1605],[1927,1540],[1945,1495],[2285,1214],[2190,1040]]},
  {k:'lad',a:{f:2,x:2985},b:{f:3,x:2985}},
  {k:'lad',a:{f:0,x:1790},b:{f:1,x:1790},trap:true}];
const TORK=1.22;const TOYR={mys:[0,0,269,200],kaca:[273,0,127,200],lopta:[404,0,208,200]};const TORH=172,TIKK=1.3;
const keys={},pressed={};
const MAP={ArrowLeft:'L',KeyA:'L',ArrowRight:'R',KeyD:'R',ArrowUp:'U',KeyW:'U',ArrowDown:'D',KeyS:'D',KeyE:'D',Space:'U',Escape:'X',KeyN:'N'};
let AC=null,started=false;const AU={};
function snd(n,loop,vol){const a=new Audio('snd/'+n+'.mp3');a.loop=!!loop;a.volume=vol||0;return a}
function audio(){if(started)return;started=true;
  AU.mus=snd(MUS_CALM,true,.4*(LSET.mus??1));AU.chase=snd(MUS_CHASE,true,0);AU.ohen=snd('amb-ohen',true,0);AU.tik=snd('tik-strojcek',true,0);
  for(const k of ['mus','chase','ohen','tik'])AU[k].play().catch(()=>{})}
let MUS_CALM=localStorage.getItem('lumi2.dom1n.hudba')==='b'?'hudba-dom1n-temna-b':'hudba-dom1n-temna-a';const MUS_CHASE='hudba-dom1n-nahanacka2';
const kd=k=>{if(!keys[k])pressed[k]=true;keys[k]=true;audio()},ku=k=>{keys[k]=false};
addEventListener('keydown',e=>{if(e.code==='KeyH'){S.dbgD=!S.dbgD;return}if(e.code==='KeyZ'&&S.inv.zosit&&!S.note){openNote();return}const k=MAP[e.code];if(k){kd(k);e.preventDefault()}});
addEventListener('keyup',e=>{const k=MAP[e.code];if(k)ku(k)});
for(const b of document.querySelectorAll('#touch button,#touch2 button')){const k=MAP[b.dataset.k];
  b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);b.classList.add('on');kd(k);if(MOB)goFull()});
  for(const ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,()=>{b.classList.remove('on');ku(k)})}
cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*VW/r.width,y=(e.clientY-r.top)*VH/r.height;
  if(started&&x>VW-345&&x<VW-265&&y<58){const b=MUS_CALM.endsWith('-a');MUS_CALM=b?'hudba-dom1n-temna-b':'hudba-dom1n-temna-a';localStorage.setItem('lumi2.dom1n.hudba',b?'b':'a');AU.mus.pause();AU.mus=snd(MUS_CALM,true,0);AU.mus.play().catch(()=>{});say('Hudba '+(b?'B':'A'),1.5);return}
  if(S.note&&S.note.a>.4){S.note=null;return}if(started&&S.inv.zosit&&x>60&&x<120&&y<70){openNote();return}
  audio();if(MOB)goFull()});
const SFX={};function sfx(n,vol=.4,rate=1){if(!started||LSET.mute)return;let a=SFX[n];if(!a)a=SFX[n]=new Audio('snd/'+n+'.mp3');const c=a.cloneNode();c.volume=Math.min(1,vol*(LSET.sfx??1));c.playbackRate=rate;c.play().catch(()=>{})}

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
// ===== hĺbka namaľovaného obrazu (Depth Anything v2 → img/dom1n/hlbka.webp: 16 bit v R+G, polovičné rozlíšenie, hodnota 2..9 = blízkosť) =====
// Postava má hĺbku miesta, kde stojí. Každý pixel maľby, ktorý je bližšie, sa nakreslí pred ňu (zakryje ju).
let DQ=null,DW=0,DH=0;const DEPS=.03,DSOFT=.06;
let DDBG=null;const DIMG=new Image();{const im=DIMG;im.onload=()=>{const c=document.createElement('canvas');c.width=DW=im.naturalWidth;c.height=DH=im.naturalHeight;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);const d=x.getImageData(0,0,DW,DH).data;const q=new Float32Array(DW*DH);for(let i=0,j=0;j<q.length;i+=4,j++)q[j]=2+7*(((d[i]<<8)|d[i+1])/65535);DQ=q;const id=x.createImageData(DW,DH);for(let j=0;j<q.length;j++){const v=clamp((q[j]-4.4)/2,0,1)*255;id.data[j*4]=v;id.data[j*4+1]=v*.8;id.data[j*4+2]=255-v;id.data[j*4+3]=255}x.putImageData(id,0,0);DDBG=c};im.src='img/dom1n/hlbka.webp?v=2301z'}
function dAt(x,y){if(!DQ)return 0;return DQ[clamp(Math.round(y/2),0,DH-1)*DW+clamp(Math.round(x/2),0,DW-1)]}
function dMax(x,y0,y1){let m=0;for(let y=y0;y<=y1;y+=4)for(let dx=-16;dx<=16;dx+=4)m=Math.max(m,dAt(x+dx,y));return m}
function dFeet(x,y){const a=[];for(let dx=-12;dx<=12;dx+=4)a.push(dAt(x+dx,y-5));a.sort((u,v)=>u-v);return a[a.length>>1]}
let OCV=null;
function drawDepth(Dc,box,fn){if(!DQ||S.dbgNoDepth){fn();return}
  const T=g.getTransform(),W=cv.width,H=cv.height;const oc=OCV||(OCV=document.createElement('canvas'));if(oc.width!==W||oc.height!==H){oc.width=W;oc.height=H}
  const o=oc.getContext('2d',{willReadFrequently:true});
  const sx0=clamp(Math.floor(T.a*box[0]+T.e),0,W),sy0=clamp(Math.floor(T.d*box[1]+T.f),0,H),sx1=clamp(Math.ceil(T.a*box[2]+T.e),0,W),sy1=clamp(Math.ceil(T.d*box[3]+T.f),0,H);
  const w=sx1-sx0,h=sy1-sy0;if(w<=0||h<=0)return;
  o.setTransform(1,0,0,1,0,0);o.clearRect(sx0,sy0,w,h);o.setTransform(T);o.globalAlpha=1;o.filter='none';o.globalCompositeOperation='source-over';
  const g0=g;g=o;try{fn()}finally{g=g0}
  o.setTransform(1,0,0,1,0,0);const id=o.getImageData(sx0,sy0,w,h),px=id.data,ia=1/T.a,ib=1/T.d,thr=Dc+DEPS;
  for(let yy=0;yy<h;yy++){const wy=(sy0+yy+.5-T.f)*ib,row=clamp(Math.round(wy/2),0,DH-1)*DW;let k=yy*w*4+3;
    for(let xx=0;xx<w;xx++,k+=4){if(!px[k])continue;const dd=DQ[row+clamp(Math.round((sx0+xx+.5-T.e)*ia/2),0,DW-1)]-thr;if(dd>0)px[k]=dd>=DSOFT?0:px[k]*(1-dd/DSOFT)}}
  o.putImageData(id,sx0,sy0);g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.drawImage(oc,sx0,sy0,w,h,sx0,sy0,w,h);g.restore()}

const S={t:0,p:{x:1770,y:408,f:3,face:1,wd:0,mv:false,mode:'walk',lk:null,lt:0},cam:1100,camY:500,Z:.95,
  lamp:true,horse:{a:0,v:0},cuck:{t:12,out:0},flash:0,tik:{x:2600,f:1,mode:'walk',alpha:1,face:-1,ph:0,wait:0,st:'patrol',tx:0,tt:0},dust:[],
  inv:{},used:{},lives:3,shards:[],msg:null,hide:null,hs:{t:4,flip:false},trap:false,keyDrop:false,steam:true,placed:{},mid:0,mirror:false,end:0,chase:0};
// hračky ako nástrahy: treba ich preskočiť (▲), dotyk = pokus preč
const TOYS=[
  {k:'mys',f:1,x:2600,x0:2230,x1:2840,sp:210,dir:1,w:70,h:52,lab:'Natahovacia myš ťa zrazila!'},
  {k:'kaca',f:2,x:2500,x0:2100,x1:2900,sp:70,dir:-1,w:44,h:68,lab:'Káča ťa podrazila!'},
  {k:'lopta',f:3,x:2100,x0:2010,x1:2365,sp:200,dir:1,w:44,h:44,lab:'Lopta ťa zvalila!'}];
const FLAMES=[[1530, 341, 31], [2537, 743, 15], [1553, 757, 24], [2178, 1168, 7], [2312, 1325, 38], [950, 1326, 16], [887, 1331, 26], [2272, 1341, 23], [866, 1387, 12], [2973, 1411, 25], [2828, 1418, 5], [2839, 1437, 13], [3034, 1444, 21], [2490, 1915, 24], [2594, 1926, 17], [2378, 394, 12], [2492, 380, 12], [2786, 314, 14], [1566, 372, 12], [2576, 384, 10], [2048, 398, 10]];
let REFC=null;
function drawHid(h,k,x0){const p=S.p,hs=S.hs,inn=!!p.hide,cr=!!h.crawl,sc=TORK;let e=k*k*(3-2*k),key,flip,x;
  if(cr){// pod stôl: kľakne si na mieste, vlezie hlavou napred; von sa vyplazí tiež hlavou napred (otočený na druhú stranu) a postaví sa
    const dist=Math.abs(h.hx-x0);
    if(inn){if(k<.3){e=0;key='tor-vlieza-'+(1+Math.floor(k/.3*5.99))}else{const v=(k-.3)/.7;e=v;key=v<.94?'tor-plazi-'+(1+Math.floor(v*dist/14)%12):'tor-vlieza-12'}flip=h.hx<x0}
    else{const u=1-k;if(u<.72){const v=u/.72;e=1-v;key='tor-vylieza-'+(1+Math.floor(v*dist/34)%6)}else{e=0;key='tor-vylieza-'+(7+Math.floor((u-.72)/.28*3.99))}flip=x0<h.hx}
    if(k>=1&&inn){key='tor-vlieza-12';flip=h.hx<x0;e=1}}
  else{const pk=S.t%7.5,idle='tor-skryty-'+(pk<1.8?1+Math.floor(pk/1.8*7.99):1);key=h.pose&&k>.5?h.pose:k>=1&&inn?idle:h.zp&&inn?'tor-zapostel-'+(1+Math.floor(k*9.99)):'tor-krci-'+(1+Math.floor(k*7.99));flip=k>=1?hs.flip:(h.hx<x0)}
  x=x0+(h.hx-x0)*e;const y0=FY(h.f,x0),y=y0+(h.hy-y0)*e;
  g.save();const br=1-(1-(h.dark?.4:.75))*e;g.filter='brightness('+br+') saturate('+(1-.4*e)+')';const kset=setOf('boy',key);
  let yy=y;if(h.occ!=='skrina'){const fr=SPR[kset]&&SPR[kset].fr[key];if(fr){const hh=-fr[5]*SPR[kset].s*sc;yy=y+(cr?Math.max(0,(h.top-9+hh)-y):(h.top-16+hh)-y)*e}}sprDraw(g,kset,key,x,yy,flip,sc);g.restore()}
function hidD(h,k,x0){const e=k*k*(3-2*k),a=dFeet(x0,FY(h.f,x0)),b=h.d??(dMax(h.dx??h.hx,h.top+12,h.top+60)-.1);return a+(b-a)*e}
const PUPC={chodza:{key:'tik2-chodza-1',cut:350,sx:237,lan:[325,0,512,438],pb:[222,352],pf:[252,352],bb:.30,bf:.30,L:125},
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
  g.rotate(Math.sin(ph)*.035);g.drawImage(P.torso,0,0);g.restore();return true}
function pupToy(x,y,flip,k,ph,RB0,RF0,A){const P=pupBuild('chodza');if(!P)return false;const s=.5*k,sp=Math.sin(ph),rb=RB0+A*sp,rf=RF0-A*sp;
  g.save();g.translate(x,y);if(flip)g.scale(-1,1);g.scale(s,s);g.translate(P.ox,P.oy+TOYLIFT);
  const leg=(cv,pv,r)=>{g.save();g.translate(pv[0],pv[1]);g.rotate(r);g.translate(-pv[0],-pv[1]);g.drawImage(cv,0,0);g.restore()};
  if(sp>0){leg(P.back,P.pb,rb);leg(P.front,P.pf,rf)}else{leg(P.front,P.pf,rf);leg(P.back,P.pb,rb)}
  g.rotate(Math.sin(ph)*.03);g.drawImage(P.torso,0,0);g.restore();return true}
let TOYLIFT=0,TOYP=[-.8,.82,.2];
function pathAt(P,lt){if(!P._l){let c=[0];for(let i=1;i<P.length;i++)c.push(c[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));P._l=c;P._fv=c[P.length-2]/c[P.length-1]}const L=P._l,d=lt*L[L.length-1];let i=0;while(i<P.length-2&&d>L[i+1])i++;const q=(d-L[i])/(L[i+1]-L[i]||1);return [P[i][0]+(P[i+1][0]-P[i][0])*q,P[i][1]+(P[i+1][1]-P[i][1])*q,P._fv]}
const SOLIDS=[];
const LANTS=[{f:1,x:2330},{f:2,x:2700},{f:0,x:2350}];
const SHARDS=[{f:1,x:1135},{f:0,x:3010},{f:3,x:2830}];
function say(t,d=3.6){S.msg={t,d,a:0}}
// ===== animované akcie Tora: vec sa naozaj stane (Tor vylezie, natiahne sa, potiahne), nie len nápis =====
const lerp=(a,b,u)=>a+(b-a)*u,ease=u=>u*u*(3-2*u);
function playAct(steps,done){S.act={steps,i:0,t:0,done,cur:null};S.p.mv=false;S.p.vx=0;const s=steps[0];if(s.on)s.on();S.act.cur=s.f(0)}
function updAct(dt){const a=S.act;if(!a)return false;const s=a.steps[a.i];a.t+=dt;const u=Math.min(1,a.t/s.d);a.cur=s.f(u);const p=S.p;p.x=a.cur.x;
  if(a.t>=s.d){if(s.end)s.end();a.i++;a.t=0;if(a.i>=a.steps.length){S.act=null;if(a.done)a.done();return true}const n=a.steps[a.i];if(n.on)n.on();a.cur=n.f(0)}return true}

// akcia na mieste X: Tor dôjde, potom sa prehrajú časti {ks:[snímky], fps, d, on, tick(u), end}
function actAt(X,fl,parts,done){const p=S.p,x0=p.x,y=FY(p.f,X),f=p.f;const st=[];
  if(Math.abs(x0-X)>3)st.push({d:Math.abs(x0-X)/300,f:u=>({k:'tor-chodza-'+(1+Math.floor(u*Math.abs(x0-X)/22)%16),x:lerp(x0,X,u),y,sc:1,fl:X<x0})});
  for(const q of parts)st.push({d:q.d,on:q.on,end:q.end,f:u=>{if(q.tick)q.tick(u);const n=q.ks.length,i=q.fps?Math.floor(u*q.d*q.fps)%n:Math.min(n-1,Math.floor(u*n));return {k:q.ks[i],x:X,y,sc:1,fl}}});
  playAct(st,()=>{p.y=FY(f,p.x);p.face=fl?-1:1;if(done)done()})}
// páka pri lise: stojí zvislo, Tor chytí koniec rúčky oboma rukami (snímka kluc-2 má päsť 38 px pred pätami a 123 px nad nimi)
const LEVP=[1286,1634],LEVR=100,levAng=e=>1.4-.5*e,levTip=e=>[LEVP[0]-LEVR*Math.cos(levAng(e)),LEVP[1]-LEVR*Math.sin(levAng(e))];
const PAKAF=[0,22,16,40,71,70,58,33,34,32,35];
function actLever(key){const x0=S.p.x,y=FY(1,1200),X=levTip(0)[0]-38;
  const st=[{d:.2+Math.abs(x0-X)/300,f:u=>({k:'tor-chodza-'+(1+Math.floor(u*Math.abs(x0-X)/22)%16),x:lerp(x0,X,u),y,sc:1,fl:X<x0})},
    {d:.45,f:u=>{const i=1+Math.min(3,Math.floor(u*4));return {k:'tor-paka-'+i,x:levTip(0)[0]-Math.max(38,PAKAF[i]),y,sc:1,fl:false}}}];
  if(key)st.push({d:.25,on:()=>{delete S.inv.kluc;S.used.kluc=1;sfx('s-place',.4,1.5)},f:u=>({k:'tor-plizenie-2',x:X,y,sc:1,fl:false})},
    {d:.3,f:u=>({k:'tor-paka-4',x:levTip(0)[0]-PAKAF[4],y,sc:1,fl:false})},
    {d:1.1,on:()=>sfx('lever',.55,.8),f:u=>{const e=ease(u),i=5+Math.min(5,Math.floor(u*6));S.levT=Math.max(.001,e);return {k:'tor-paka-'+i,x:levTip(e)[0]-PAKAF[i],y,sc:1,fl:false}}},
    {d:.45,end:()=>{S.levT=1;S.trap=true;S.trapT=0;sfx('secret',.5);say('Páka cvakla a v hale sa s vŕzganím otvoril poklop do pivnice!',4)},f:u=>({k:'tor-kluc-4',x:levTip(1)[0]-38,y,sc:1,fl:false})});
  else st.push({d:.9,on:()=>{sfx('s-wrong',.35);S.levW=.9},f:u=>{const i=Math.floor(u*7)%2?6:4;return {k:'tor-paka-'+i,x:levTip(0)[0]-PAKAF[i]-(i===6?3:0),y,sc:1,fl:false}}});
  playAct(st,()=>{S.p.y=FY(1,S.p.x);S.p.face=1;if(!key)say('Páka je zaistená malým zámkom. Treba kľúčik.',3)})}
// káča ako skutočný zotrvačník: hrot stojí na podlahe, os je naklonená a pomaly krúži (precesia),
// k tomu drobné chvenie (nutácia) a telo sa rýchlo točí okolo svojej osi (pruhy svetla prebiehajú po povrchu)
const KCV=document.createElement('canvas');KCV.width=64;KCV.height=96;const KCX=KCV.getContext('2d');
function drawKaca(q,r,y){const t=S.t,pr=t*2.6,lean=.17*Math.cos(pr)+.025*Math.sin(t*19),W=q.w,H=q.h;
  KCX.setTransform(1,0,0,1,0,0);KCX.globalCompositeOperation='source-over';KCX.clearRect(0,0,64,96);
  const sw=64*W/H>64?64:64,dw=Math.round(96*W/H),dx=(64-dw)/2;KCX.drawImage(IMG.hracky,r[0],r[1],r[2],r[3],dx,0,dw,96);
  KCX.globalCompositeOperation='source-atop';const ph=(t*7)%1;
  for(const o of [0,.5]){const u=(ph+o)%1,bx=dx+dw*(.5-.5*Math.cos(u*Math.PI*2)),vis=Math.sin(u*Math.PI*2);
    const gr=KCX.createLinearGradient(bx-9,0,bx+9,0),c=vis>0?'255,240,210':'20,10,5',al=.32*Math.abs(vis);
    gr.addColorStop(0,'rgba('+c+',0)');gr.addColorStop(.5,'rgba('+c+','+al+')');gr.addColorStop(1,'rgba('+c+',0)');KCX.fillStyle=gr;KCX.fillRect(bx-9,0,18,96)}
  // tieň na boku odvrátenom od svetla podľa naklonenia
  g.translate(q.x,y+1);g.rotate(lean);g.scale(1+.04*Math.sin(pr),1);g.drawImage(KCV,0,0,64,96,-W*64/dw/2,-H,W*64/dw,H)}
function drob(key,x,y,H,rot,flip){if(!sprReady('drob'))return false;const f=SPR.drob.fr[key];if(!f)return false;const k=H/f[3];g.save();g.translate(x,y);if(rot)g.rotate(rot);if(flip)g.scale(-1,1);g.drawImage(SPRI.drob,f[0],f[1],f[2],f[3],-f[2]*k/2,-f[3]*k/2,f[2]*k,f[3]*k);g.restore();return true}
function drawToy(q){const y=FY(q.f,q.x);shadow(q.x,y+2,q.w*.7,.45);if(sprReady('drob')){
    if(q.k==='lopta'){const n=1+Math.floor(((q.rot%(Math.PI*2))+Math.PI*2)%(Math.PI*2)/(Math.PI*2)*8)%8;drob('lopta-'+n,q.x,y-q.h/2,q.h*1.06,0,false)}
    else if(q.k==='kaca'){const t=S.t,pr=t*2.6,lean=.17*Math.cos(pr)+.025*Math.sin(t*19);g.save();g.translate(q.x,y+1);g.rotate(lean);g.translate(-q.x,-(y+1));drob('kaca-'+(1+Math.floor(t*24)%8),q.x,y+1-q.h*.52,q.h*1.04,0,false);g.restore()}
    else drob('mys-'+(1+Math.floor(Math.abs(q.x)/9)%8),q.x,y-q.h*.5-Math.abs(Math.sin(q.x*.09))*.6,q.h*1.15,0,q.dir<0);return}
  const r=TOYR[q.k];if(!ok(IMG.hracky)||!r)return;g.save();

    if(q.k==='lopta'){g.translate(q.x,y-q.h/2);g.rotate(q.rot)}
    else if(q.k==='kaca'){drawKaca(q,r,y);g.restore();return}
    else{g.translate(q.x,y-q.h/2-Math.abs(Math.sin((q.x)*.09))*1.2);if(q.dir>0)g.scale(-1,1)}
    g.drawImage(IMG.hracky,r[0],r[1],r[2],r[3],-q.w/2,-q.h/2,q.w,q.h);g.restore()}
const DVIHA=['tor-dviha-1','tor-dviha-2','tor-dviha-3','tor-dviha-4','tor-dviha-5','tor-dviha-6','tor-dviha-7','tor-dviha-8'],TRUHLA1=['tor-truhla-1','tor-truhla-2','tor-truhla-3','tor-truhla-4','tor-truhla-5','tor-truhla-6'],TRUHLA2=['tor-truhla-7','tor-truhla-8','tor-truhla-9','tor-truhla-10'],VENTIL=['tor-ventil-1','tor-ventil-2','tor-ventil-3','tor-ventil-4','tor-ventil-5','tor-ventil-6','tor-ventil-7','tor-ventil-8','tor-ventil-9','tor-ventil-10','tor-ventil-11','tor-ventil-12'],STUDNA=['tor-studna-1','tor-studna-2','tor-studna-3','tor-studna-4','tor-studna-5','tor-studna-6','tor-studna-7','tor-studna-8','tor-studna-9','tor-studna-10','tor-studna-11','tor-studna-12'],RET1=['tor-retiazka-1','tor-retiazka-2','tor-retiazka-3'],RET2=['tor-retiazka-3','tor-retiazka-4','tor-retiazka-5'],RET3=['tor-retiazka-6','tor-retiazka-7','tor-retiazka-8','tor-retiazka-9','tor-retiazka-10'];
const PICK=['tor-plizenie-1','tor-plizenie-2'],REACH=['tor-kluc-1'],PULL=['tor-kluc-2','tor-kluc-3'];
const CUCK_BENCH=1372; // horná doska pracovného stola pod kukučkovými hodinami (y v maľbe)
function actCuckoo(){const x0=S.p.x,X=1190,FL1=FY(1,X),BACK=1612;
  playAct([
    {d:.25+Math.abs(x0-X)/300,f:u=>({k:'tor-chodza-'+(1+Math.floor(u*10)%16),x:lerp(x0,X,u),y:FL1,sc:1,fl:X<x0})},
    {d:.45,f:u=>({k:'tor-chodza-'+(1+Math.floor(u*6)%16),x:X,y:lerp(FL1,BACK,ease(u)),sc:lerp(1,.97,u),fl:false,back:1})},
    {d:1.1,on:()=>sfx('s-step',.3,.7),f:u=>{const i=1+Math.min(9,Math.floor(u*10)),v=clamp((u-.3)/.55,0,1);return {k:'tor-leze-'+i,x:X,y:lerp(BACK,CUCK_BENCH,v*v*(3-2*v)),sc:.97,fl:false,back:1}}},
    {d:.35,f:u=>({k:RET1[Math.min(2,Math.floor(u*3))],x:X,y:CUCK_BENCH,sc:.97,fl:false,back:1})},
    {d:.6,on:()=>sfx('rattle',.45,1.2),f:u=>{S.wOff=ease(u)*34;return {k:RET2[Math.min(2,Math.floor(u*3))],x:X,y:CUCK_BENCH,sc:.97,fl:false,back:1}},
     end:()=>{S.cuck.out=2.2;S.cuck.t=20;sfx('cuckoo',.6);if(!S.keyDrop&&!S.inv.kluc&&!S.used.kluc){S.keyF=0.001}else say('Kuku! Tik to určite počul.');lure(1650)}},
    {d:.8,f:u=>{S.wOff=34*(1-ease(u));return {k:RET3[Math.min(4,Math.floor(u*5))],x:X,y:CUCK_BENCH,sc:.97,fl:false,back:1}}},
    {d:.8,f:u=>{const i=1+Math.min(7,Math.floor(u*8)),v=clamp((u-.15)/.4,0,1);return {k:'tor-zoskok-'+i,x:X,y:lerp(CUCK_BENCH,BACK,v*v),sc:.97,fl:false,back:1}}},
    {d:.35,f:u=>({k:'tor-chodza-'+(1+Math.floor(u*5)%16),x:X,y:lerp(BACK,FL1,u),sc:lerp(.97,1,u),fl:false})}
  ],()=>{S.p.y=FY(1,S.p.x);S.p.face=1})}

const NOTE=['Tor, ak toto čítaš, prešiel si za mnou cez zrkadlo.','Tu je náš dom naopak a stráži ho Tik, natiahnutý vojačik.','Keď kukučka zakuká, niečo jej vypadne.','Retiazku kukučkových hodín nájdeš v dielni.','O polnoci ťa zrkadlo pustí ďalej. Ela'];
function openNote(){S.note={a:0};for(const k in pressed)pressed[k]=false}
window.LUMI2={S,caught:w=>caught(w),setToy:(a,b,c,l)=>{TOYP=[a,b,c];TOYLIFT=l||0}};
for(let i=0;i<120;i++)S.dust.push({x:600+Math.random()*2600,y:300+Math.random()*1800,r:.8+Math.random()*1.8,vx:(Math.random()-.5)*5,vy:-2-Math.random()*4,ph:Math.random()*6});

// ===== svetlá v dome (pre žiaru aj farbu postáv) =====
const LIGHTS=[ // x,y,polomer,farba,mihotanie
  [1302,762,260,'255,170,80',1],[2470,700,330,'140,255,120',0,'lamp'],[1390,1350,220,'255,160,70',1],[2070,1270,200,'255,170,80',1],
  [2810,1450,520,'255,130,40',2],[3040,1415,200,'255,170,80',1],[2270,1990,220,'255,170,80',1],[1910,1035,180,'255,170,80',1]];
const MOON=[[1745,690,300],[2920,630,240],[2170,1820,280],[3400,1260,260],[790,1180,260]];
function lightAt(x,y){let w=0,c=[0,0,0];for(const L of LIGHTS){if(L[6]==='lamp'&&!S.lamp)continue;const d=Math.hypot(x-L[0],(y-L[1])*1.3),k=clamp(1-d/(L[2]*2.2),0,1);if(k>0){w+=k;const q=L[3].split(',').map(Number);for(let i=0;i<3;i++)c[i]+=q[i]*k}}
  let m=0;for(const M of MOON){m+=clamp(1-Math.hypot(x-M[0],y-M[1])/(M[2]*2.4),0,1)}return {w:Math.min(1,w),c:w?c.map(v=>v/w):[255,170,80],m:Math.min(1,m)}}

// ===== postavy zafarbené svetlom izby =====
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

function boyKey(p){
  if(p.jh){const n=nfr('boy','tor-skok-');return 'tor-skok-'+(1+Math.min(n-1,Math.floor((p.jv>0?.5-p.jv/1120:.5+(-p.jv)/1120)*n)))}
  if(p.mode==='lad'){const n=nfr('boy','tor-rebrik-');return 'tor-rebrik-'+(1+Math.floor(p.cl*9)%n)}
  if(p.mv){const n=nfr('boy','tor-chodza-');return 'tor-chodza-'+(1+Math.floor(p.wd/22*n/8)%n)}
  const n=nfr('boy','tor-stoji-');return 'tor-stoji-'+(1+Math.floor(S.t*4*n/6)%n)}

// ===== pohyb Tora =====
function linkAt(p,dir){// dir +1 = hore, -1 = dole
  for(const L of LINKS){const e=dir>0?L.a:L.b;if(e.f===p.f&&Math.abs(p.x-e.x)<(L.k==='st'?60:45))return L}return null}
function updTor(dt){const p=S.p;if(S.act){updAct(dt);return}if(S.levT>0&&S.levT<1)S.levT=Math.min(1,S.levT+dt/.6);if(S.levW>0)S.levW-=dt;if(S.trap&&(S.trapT??1)<1)S.trapT=Math.min(1,S.trapT+dt/.8);if(p.hide&&(p.hk??1)<1)p.hk=Math.min(1,p.hk+dt/(p.hide.crawl?1.6:.45));if(p.uk>0){p.uk-=dt/(p.uh&&p.uh.crawl?1.8:.4);p.mv=false;return}
  const ax=(keys.R?1:0)-(keys.L?1:0);
  if(p.mode==='walk'){
    if(p.hide){p.mv=false;if(pressed.U||pressed.D||ax){if(pressed.D)interact();else unhide()}return}
    if(pressed.U&&!p.jh){const L=linkAt(p,1);if(L&&!(L.trap&&!S.trap)){p.mode=L.k;p.lk=L;p.lt=0;p.x=L.a.x;if(L.k==='lad')p.face=1}else{p.jv=560;p.jh=.01;sfx('s-jump',.3)}}
    else if(pressed.D&&!p.jh){const L=linkAt(p,-1);if(L&&!(L.trap&&!S.trap)&&!(L.trap&&near(p)&&near(p).hide)){p.mode=L.k;p.lk=L;p.lt=1;p.x=L.b.x;if(L.path)p.lt=.999}else interact()}
    if(p.mode==='walk'){if(ax)p.face=ax;p.vx=p.vx||0;const tv=ax*300,ac=300/(ax?.1:.09);p.vx+=clamp(tv-p.vx,-ac*dt,ac*dt);p.mv=Math.abs(p.vx)>25;const F=FL[p.f];const ox=p.x;p.x=clamp(p.x+p.vx*dt,F.x0,F.x1);if(p.x===F.x0||p.x===F.x1)p.vx=0;for(const o of SOLIDS){if(o.f!==p.f||(p.jh||0)>o.h)continue;const a=o.x0-34,b=o.x1+34;if(p.x>a&&p.x<b){const c=(o.x0+o.x1)/2;if(Math.abs(p.x-c)<Math.abs(ox-c))p.x=ox}}p.wd+=Math.abs(p.x-ox);p.y=FY(p.f,p.x);
      if(p.mv&&Math.floor((p.wd-Math.abs(p.x-ox))/176)!==Math.floor(p.wd/176))sfx('s-step',.2,.9+Math.random()*.2);if(!p.mv&&!ax)p.wd=0;
      if(p.jh){p.jv-=1700*dt;p.jh=Math.max(0,p.jh+p.jv*dt);if(!p.jh){sfx('s-land',.3);p.jv=0}}}
  }else if(p.mode==='lad'&&ax&&p.lt>.04&&p.lt<.97){const L=p.lk,ya=FY(L.a.f,L.a.x);const h=ya-p.y;if(h<330){p.mode='walk';p.f=L.a.f;p.face=ax;p.x=clamp(p.x+ax*22,FL[p.f].x0,FL[p.f].x1);p.jh=Math.max(.01,h);p.jv=260;p.y=FY(p.f,p.x);sfx('s-jump',.3)}}
  else{const L=p.lk,len=L.k==='st'?1.6:1.4;const dir=(keys.U||keys.R&&L.k==='st'?1:0)-(keys.D||keys.L&&L.k==='st'?1:0);
    p.lt=clamp(p.lt+dir*dt/len,0,1);p.mv=!!dir;if(L.k==='st'&&dir)p.face=dir>0?1:-1;p.cl=(p.cl||0)+(dir?dt:0);
    if(L.path){const r=pathAt(L.path,p.lt);p.x=r[0];p.y=r[1];p.fv=r[2]}else{const ya=FY(L.a.f,L.a.x),yb=FY(L.b.f,L.b.x);p.x=L.a.x+(L.b.x-L.a.x)*p.lt;p.y=ya+(yb-ya)*p.lt}
    if(L.k==='st'&&dir){const o=p.wd;p.wd+=Math.abs(dir)*dt*260;if(Math.floor(o/176)!==Math.floor(p.wd/176))sfx('s-step',.22,.85)}
    p.alpha=L.path?(p.lt<p.fv+.02?1:clamp(1-(p.lt-p.fv-.02)/.15,0,1)):1;if(L.k==='st'&&p.lt>p.fv&&dir)p.face=dir>0?-1:1;
    if(p.lt>=1&&dir>0){p.mode='walk';p.f=L.b.f;p.x=L.b.x;p.y=FY(p.f,p.x);p.alpha=1;p.fadeIn=.35}else if(p.lt<=0&&dir<0){p.mode='walk';p.f=L.a.f;p.y=FY(p.f,p.x);p.alpha=1}}
  if(p.fadeIn>0){p.fadeIn-=dt;p.alpha=clamp(1-p.fadeIn/.35,0,1)}}
// ===== predmety, úlohy, skrýše a falošné odbočky =====
const PARTS=[['kyv','kyvadlo','kyvadielko'],['ruc','rucicka','ručička'],['zav','zavazie','závažie']];
const OBJ=[
  {f:2,x:2440,r:45,lab:()=>S.lamp?'zhasnúť lampu':'rozsvietiť lampu',act(){actAt(S.p.x,S.p.x>2470,[{ks:REACH,d:.35,end:()=>{S.lamp=!S.lamp;sfx('lever',.35,1.4)}},{ks:['tor-stoji-1'],d:.15}])}},
  {f:2,x:1770,r:60,vis:()=>!S.inv.zosit&&!S.used.zosit,lab:()=>'zdvihnúť zošit',act(){actAt(1770,S.p.x>1770,[{ks:DVIHA.slice(0,5),d:.55,end:()=>{S.inv.zosit=1;sfx('pick',.45)}},{ks:DVIHA.slice(5),d:.45}],openNote)}},
  {f:3,x:1665,r:80,lab:()=>S.mirror?'prejsť zrkadlom za Elou':'zrkadlo',act(){if(S.mirror){S.end=0.01;sfx('mirror',.6)}else say('Tadiaľto som prišiel. Ďalej za Elou ma pustí až o polnoci.')}},
  {f:1,x:1150,r:40,lab:()=>'vyliezť na stôl a potiahnuť závažie kukučky',act(){actCuckoo()}},
  {f:1,x:1450,r:40,vis:()=>S.keyDrop,lab:()=>'zdvihnúť kľúčik',act(){actAt(1430,false,[{ks:DVIHA.slice(0,5),d:.55,end:()=>{S.keyDrop=false;S.inv.kluc=1;sfx('pick',.45)}},{ks:DVIHA.slice(5),d:.45}],()=>say('Malý kľúčik. Hodí sa do zámky na páke pri lise?'))}},
  {f:1,x:1790,r:60,vis:()=>!S.trap,lab:()=>'poklop',act(){sfx('s-wrong',.35);say('Poklop sa nedá otvoriť rukou. Na kraji má reťaz, ktorá vedie do dielne k páke.',4)}},
  {f:1,x:1310,r:40,vis:()=>!S.trap,lab:()=>'potiahnuť páku',act(){actLever(!!S.inv.kluc)}},

  {f:0,x:1865,r:45,lab:()=>S.steam?'zatočiť ventilom':'kotol',act(){if(S.steam)actAt(1795,true,[{ks:VENTIL.slice(0,2),d:.3},{ks:VENTIL,fps:8,d:1.5,on:()=>{S.valve=1.8;sfx('lever',.5,.8)}}],()=>{S.steam=false;S.inv.ruc=1;sfx('s-place',.4,.7);say('Para prestala syčať, z kotla vypadla veľká ručička hodín a obrie kyvadlo sa so škrípaním vyťahuje k stropu!',5)});else say('Kotol už len ticho tiká.')}},
  {f:0,x:2810,r:120,lab:()=>S.used.zav||S.inv.zav?'studňa':'vytiahnuť vedro zo studne',act(){if(!S.used.zav&&!S.inv.zav)actAt(2625,false,[{ks:STUDNA.slice(0,2),d:.3},{ks:STUDNA,fps:6,d:2,on:()=>sfx('rattle',.5,.8),tick:u=>{S.wellB=ease(u)}},{ks:DVIHA.slice(2,8),d:.6}],()=>{S.inv.zav=1;sfx('pick',.45);say('Vytiahol si vedro. Na dne bolo ťažké mosadzné závažie!',4)});else say('Vedro si už vytiahol. Studňa je hlboká a tmavá.')}},
  {f:3,x:1950,r:55,lab:()=>S.inv.kyv||S.used.kyv?'truhlica':'otvoriť truhlicu',act(){if(!S.inv.kyv&&!S.used.kyv)actAt(1915,false,[{ks:TRUHLA1,d:.7},{ks:TRUHLA2,d:.7,on:()=>sfx('s-place',.35,.6),end:()=>{S.inv.kyv=1;sfx('secret',.45)}},{ks:TRUHLA1.slice().reverse(),d:.55}],()=>{S.cut={img:'zaber-truhla',t:0};say('V truhlici medzi starými hračkami ležalo kyvadielko!',4)});else say('Prázdna truhlica, len prach a pavučiny.')}},
  {f:1,x:1655,r:100,lab:()=>S.mid?'otcove hodiny':'otcove hodiny',act(){
    const have=PARTS.filter(q=>S.inv[q[0]]);if(S.mid){say('Hodiny bijú polnoc. Rýchlo k zrkadlu!');return}
    if(have.length){for(const q of have){S.placed[q[0]]=1;delete S.inv[q[0]];S.used[q[0]]=1}sfx('s-place',.5)}
    const miss=PARTS.filter(q=>!S.placed[q[0]]).map(q=>q[2]);
    if(!miss.length){midnight()}else say(have.length?'Pasuje! Ešte chýba: '+miss.join(', ')+'.':'Otcove hodiny stoja. Chýba im: '+miss.join(', ')+'.',4)}},
  // falošné odbočky
  {f:2,x:2310,r:40,lab:()=>'domček pre bábiky',act(){sfx('s-toy',.35);say('Malý domček pre bábiky. Vnútri sú len prázdne izbičky.')}},
  {f:2,x:2045,r:60,lab:()=>'hojdací koník',act(){S.horse.v=.7;sfx('konik-vrzanie',.5);say('Hojdá sa a vŕzga… Ela sa na ňom rada hojdala.')}},
  {f:1,x:2090,r:60,lab:()=>'medvedík',act(){sfx('squeak',.35);say('Starý medvedík. Nič v ňom nie je, len piliny.')}},
  {f:2,x:2790,r:90,lab:()=>'knihy',act(){sfx('s-place',.25,1.4);say('Knihy o hodinách. Väčšina strán je prázdna.')}},
  {f:1,x:2830,r:60,lab:()=>'stolík so sviečkou',act(){say('Šálka čaju je ešte teplá. Kto ju tu nechal?')}},
  {f:0,x:2400,r:70,lab:()=>'vedro',act(){sfx('s-place',.25,.8);say('Prázdne vedro.')}}];
// skrýše: Tik nájde Tora, len keď ho vidí vliezť
// hx,hy = kde Tor sedí schovaný (hlbšie v izbe), k = mierka, occ = výrez nábytku z maľby, ktorý sa kreslí pred ním
const OCC={skrina:[1636,559],stolik:[2860,1400],truhla3a:[1820,330],truhla3b:[2380,320],postel:[1380,700],kreslo:[2440,1320],sudy:[2160,1800],lis:[1220,1570],ozubene:[880,1580],truhla:[2060,1440]};
const HIDES=[
  {f:2,x:1772,hx:1665,hy:930,k:.8,occ:'postel',d:5.0,top:820,zp:1,lab:'skrčiť sa za posteľ'},
  {f:2,x:1790,hx:1726,hy:924,k:.9,occ:'skrina',pose:'tor-strach-1',top:900,lab:'do skrine'},
  {f:3,x:1810,hx:1905,hy:400,k:.72,occ:'truhla3a',d:4.955,top:353,lab:'za truhlicu'},
  {f:3,x:2360,hx:2470,hy:402,k:.72,occ:'truhla3b',d:5.55,top:345,lab:'za truhlice'},
  {f:1,x:2560,hx:2575,hy:1600,cb:1548,k:.8,top:1421,occ:'kreslo',d:4.865,lab:'za kreslo'},
  {f:1,x:2140,hx:2130,hy:1558,k:.7,top:1476,occ:'truhla',d:5.14,lab:'za truhlicu pod schodmi'},
  {f:0,x:2240,hx:2245,hy:1985,cb:2080,k:.8,top:1856,occ:'sudy',d:4.77,lab:'za sud'},
  {f:1,x:1120,hx:765,hy:1680,k:.8,top:1534,occ:'ozubene',d:5.68,dark:1,crawl:1,lab:'pod stôl so zverákom'},
  {f:2,x:2545,r:40,hx:2500,hy:905,k:.8,top:782,d:4.7,dark:1,lab:'pod písací stôl'},
  {f:2,x:2850,r:40,hx:2885,hy:905,k:.8,top:786,d:5.12,lab:'za komodu'},
  {f:3,x:2645,r:40,hx:2712,hy:400,k:.72,top:330,d:5.07,lab:'za truhlicu pri sviečke'}];
const FGOCC=['lis','ozubene']; // vždy pred postavami (Tor aj Tik chodia za nimi)
function near(p){if(p.mode!=='walk'||S.act)return null;let best=null,bd=1e9;
  for(const o of OBJ){if(o.f!==p.f||(o.vis&&!o.vis()))continue;const d=Math.abs(p.x-o.x);if(d<o.r&&d<bd){bd=d;best=o}}
  for(const h of HIDES){if(h.f!==p.f)continue;const d=Math.abs(p.x-h.x);if(d<(h.r||45)&&d<bd){bd=d;best={hide:h,lab:()=>'schovať sa '+h.lab}}}
  return best}
function interact(){const p=S.p;if(p.hide){unhide();return}const o=near(p);if(!o)return;if(o.hide){p.hide=o.hide;p.hx0=p.x;p.vx=0;p.hk=0;p.x=o.hide.hx;S.hs={t:3+Math.random()*4,flip:p.face<0,step:0,st:5+Math.random()*5,fr:0,peek:0};sfx('s-place',.2,1.6);
    const t=S.tik;if(t.st==='chase'&&Math.abs(t.x-p.x)<260&&p.f===t.f&&t.mode!=='st'){caught('Tik ťa videl vliezť do skrýše!')}return}o.act()}
function unhide(){const p=S.p;if(p.hide){p.uh=p.hide;p.uk=Math.min(1,p.hk??1);p.x=p.hide.x;p.y=FY(p.f,p.x);sfx('s-place',.18,1.3)}p.hide=null}
function midnight(){S.mid=1;sfx('memory',.6);for(let i=0;i<12;i++)setTimeout(()=>sfx('gong',.4),400+i*520);say('Hodiny sa rozbehli… a bijú polnoc! Zrkadlo na povale sa otvorilo. Ale Tik sa zobudil!',5);
  setTimeout(()=>{S.mirror=true;S.flashK='mir';S.flash=.5},400+12*520)}

// ===== Tik: hliadka, príde za zvukom, naháňa, hľadá =====
function lure(x){const t=S.tik;if(t.st==='chase')return;t.st='lured';t.tx=x;t.tt=9;t.wait=0;sfx('tik-natiahnutie',.4)}
function torVisible(){const p=S.p,t=S.tik;if(t.mode==='st'||p.hide)return false;if(p.mode==='walk')return p.f===t.f;if(p.mode==='st')return t.f===1?p.lt<.3:p.lt>.85;if(p.mode==='lad'&&p.lk)return p.lk.a.f===t.f&&FY(p.lk.a.f,p.lk.a.x)-p.y<300;return false}
const STL=()=>LINKS[0],STX=f=>f===1?STL().a.x:STL().b.x,TB={1:[1640,3080],2:[1450,3000]};
function tikY(t){return t.mode==='st'&&isFinite(t.sy)?t.sy:FY(t.f,t.x)}
function updTik(dt){const t=S.tik,p=S.p,sp={patrol:85,lured:140,search:115,chase:235}[t.st]||95;
  const go=x=>{const d=x-t.x;if(Math.abs(d)<6){return true}t.anim='';const f=Math.sign(d);if(f!==t.face){t.face=f;t.turn=.45;return false}const st_=Math.min(Math.abs(d),sp*dt);t.x+=f*st_;t.dist=(t.dist||0)+st_;t.mvT=.12;t.ph+=dt*sp/95;
    const st=Math.floor((t.dist||0)/(t.st==='chase'?72:72));if(st!==t.lst){t.lst=st;const dd=Math.abs(p.x-t.x)+Math.abs(p.y-tikY(t))*1.4;if(dd<1500)sfx('tik-krok',clamp(.3-dd/4000,.03,.3),.85+Math.random()*.08)}return false};
  // presun po schodoch (Tik chodí po prízemí aj po poschodí)
  if(t.mode==='st'){const L=STL(),P=L.path;t.lt=clamp(t.lt+t.dir*dt/(t.st==='chase'?1.5:2.4),0,1);t.ph+=dt*1.4;
    const r=pathAt(P,t.lt);t.x=r[0];t.sy=r[1];
    t.face=t.lt>r[2]?-t.dir:t.dir;t.alpha=t.lt<r[2]+.02?1:clamp(1-(t.lt-r[2]-.02)/.15,0,1);
    if((t.dir>0&&t.lt>=1)||(t.dir<0&&t.lt<=0)){t.mode='walk';t.f=t.dir>0?2:1;t.x=STX(t.f);t.alpha=1;t.face=t.f===2?1:1}return}
  const goTo=(f,x)=>{if(t.f===f)return go(x);if(go(STX(t.f))){t.mode='st';t.dir=t.f===1?1:-1;t.lt=t.f===1?0:.999;t.sy=FY(t.f,t.x)}return false};
  if(t.grab>0){t.grab-=dt;if(t.grab<=0)caught('Tik ťa chytil!');return}
  if(t.vz>0){t.vz-=dt;if(t.vz<=0){t.face*=-1;t.turn=.45}return}
  if(t.turn>0){t.turn-=dt;return}
  if(t.wait>0){t.wait-=dt;if(t.anim==='hlada'&&t.wait>.8&&Math.random()<dt*.5){t.face*=-1;t.turn=.45}}
  const dx=p.x-t.x,see=torVisible()&&!S.flash&&(Math.sign(dx)===t.face&&Math.abs(dx)<560||Math.abs(dx)<110);if(see){t.lsx=p.x;t.lsf=p.f;t.lost=0}
  if(t.st!=='chase'&&see&&!S.end){t.st='chase';t.anim='';t.face=Math.sign(dx)||1;t.turn=.45;t.tt=5;sfx('h-lak',.55);say('Tik ťa zbadal! Rýchlo sa schovaj!',2.5)}
  if(S.mid&&t.st!=='chase'&&(p.f===1||p.f===2)&&!p.hide){t.st='chase';t.tt=99}
  const B=TB[t.f];
  S.bell=(S.bell??40)-dt;if(S.bell<=0&&!S.end){S.bell=38+Math.random()*20;for(let i=0;i<3;i++)setTimeout(()=>sfx('gong',.35),i*600);if(t.st!=='chase'&&(p.f===1||p.f===2)){t.st='search';t.tf=p.f;t.tx=clamp(p.x+(Math.random()<.5?-1:1)*(p.hide?350+Math.random()*300:Math.random()*350),p.f===1?700:1400,3080);t.tt=4;t.wait=1.6;t.anim='pocuva';sfx('tik-natiahnutie',.5);say('Hodiny odbili… Tik počuje, kde si!',3)}}
  if(t.wait>0&&t.st!=='chase'){}
  else if(t.st==='patrol'){if(t.pf===t.f)t.pf=0;if(t.pf){goTo(t.pf,STX(t.pf))}
    else if(go(t.face>0?B[1]:B[0])){t.wait=2.8;t.anim='hlada';t.face*=-1;t.turn=.45;if(Math.random()<.45)t.pf=t.f===1?2:1}}
  else if(t.st==='lured'){if(goTo(1,t.tx)){t.anim='hlada';t.face=-1;t.tt-=dt;if(t.tt<=0){t.st='patrol';t.anim=''}}}
  else if(t.st==='search'){if(goTo(t.tf,t.tx)){t.anim='hlada';t.tt-=dt;if(t.tt<=0){t.st='patrol';t.anim='';t.face=S.p.x>t.x?1:-1;t.vz=1.6;say('Tik to vzdal a vrátil sa na hliadku.',2.5)}}}
  else if(t.st==='chase'){const pf=(p.mode==='st')?(p.lt<.5?1:2):(p.mode==='lad'&&p.lk)?p.lk.a.f:p.f;
    if(!S.mid&&!see&&(p.hide||(t.lost=(t.lost||0)+dt)>.7||(pf!==1&&pf!==2))){t.st='search';t.tf=(pf===1||pf===2)?pf:(pf===3?2:1);t.tx=clamp(t.lsf===t.tf&&t.lsx!=null?t.lsx+(t.x<t.lsx?-1:1)*(p.hide?220:60):STX(t.tf),t.tf===1?1130:TB[t.tf][0]-50,TB[t.tf][1]);if(pf===0)t.tx=1790;if(pf===3)t.tx=2985;t.tt=p.hide?1.8:3}
    else{if(torVisible())t.tt=Math.max(t.tt,1.5);if(p.mode==='lad'&&p.lk&&p.lk.a.f===t.f&&t.f===pf){const tx=p.x+(t.x<p.x?-55:55);if(go(tx)){t.face=Math.sign(p.x-t.x)||1}}else goTo(pf,p.x);if(p.f===t.f&&p.mode==='walk'&&Math.abs(p.x-t.x)<60&&(p.jh||0)<70){t.grab=.6;t.grabL=0;sfx('h-lak',.5,.8)}else if(p.mode==='lad'&&p.lk&&p.lk.a.f===t.f&&Math.abs(p.x-t.x)<70&&FY(p.lk.a.f,p.lk.a.x)-p.y<190){t.grab=.6;t.grabL=1;p.mode='walk';p.f=p.lk.a.f;p.jh=Math.max(.01,FY(p.f,p.x)-p.y);p.jv=0;p.y=FY(p.f,p.x);sfx('h-lak',.6,.7);say('Tik ťa stiahol z rebríka!',2)}else if(p.mode==='st'&&t.f===1&&p.lt<.3&&Math.abs(p.x-t.x)<80){t.grab=.6;t.grabL=0;p.mode='walk';p.f=1;p.x=STL().a.x;p.y=FY(1,p.x);sfx('h-lak',.6,.7);say('Tik ťa stiahol zo schodov!',2)}}}
  t.x=clamp(t.x,t.f===1?1130:1440,3000)}
function tikKey(t){
  if(t.grab>0&&t.grabL)return 'tik-stahuje-'+(1+Math.min(7,Math.floor((.6-t.grab)/.075)));
  if(t.vz>0)return 'tik-vzdava-'+(1+Math.min(5,Math.floor((1.6-t.vz)/.27)));
  if(t.anim==='pocuva'&&t.wait>0)return 'tik-pocuva-'+(1+Math.min(7,Math.floor((1.6-t.wait)/.2)));
  if(t.grab>0)return 'tik2-chyta-'+(1+Math.min(5,Math.floor((.6-t.grab)/.1)));
  if(t.turn>0)return 'tik2-otocka-'+(1+Math.min(5,Math.floor((.45-t.turn)/.075)));
  if(t.anim==='oprava')return 'tik2-oprava-'+(1+Math.floor(S.t*8)%8);
  if(t.anim==='hlada')return 'tik-hlada-'+(1+Math.floor(S.t*5)%12);
  // naťahovací vojačik: len drobné krôčiky (snímky s malým rozkrokom), pri naháňaní rýchlejšie cupitanie
  if(t.st==='chase')return 'tik-rychlo-'+(1+Math.floor((t.dist||0)/12)%12);
  return 'tik-cupita-'+(1+Math.floor((t.dist||0)/9)%16)}
const TIKSH=[3,4,5,4,11,12,13,12];
// návrat po chytení: nikdy nie priamo do hrozby. Vyberie miesto pri lampáši (alebo pri zrkadle),
// kde nie je Tik, hračka ani hojdajúce sa kyvadlo, Tika pošle preč a dá 3 s ochrany.
function spawnDanger(f,x){const t=S.tik;let d=0;if(t.f===f&&Math.abs(t.x-x)<650)d+=3-Math.abs(t.x-x)/325;
  for(const q of TOYS)if(q.f===f&&Math.abs(q.x-x)<260)d+=1.5;if(f===0&&S.steam&&x>1880&&x<2260)d+=4;return d}
function safeSpawn(){const C0=S.cp!=null?LANTS[S.cp]:{f:3,x:1770},b=FL[C0.f];let best=null;
  for(const C of [C0,...LANTS.filter(q=>q!==C0),{f:3,x:1770}])for(const o of [40,-60,160,-180,300,-320]){const x=clamp(C.x+o,b.x0+30,b.x1-30),z=spawnDanger(C.f,x)+(C===C0?0:.8)+Math.abs(o)/600;if(!best||z<best.z)best={f:C.f,x,z}}
  const t=S.tik;if(t.f===best.f&&Math.abs(t.x-best.x)<900){t.st='search';t.grab=0;t.tf=t.f;t.tx=clamp(best.x+(t.x<best.x?-1:1)*1100,t.f===1?1130:1440,3000)}
  S.safeT=3;return best}
function caught(why){if(S.flash>0||S.end)return;if(S.safeT>0){S.tik.grab=0;return}S.act=null;S.wOff=0;S.flash=1.4;S.flashK='dark';S.lives--;sfx('s-crash',.5);
  const t=S.tik;t.st='patrol';t.f=1;t.mode='walk';t.alpha=1;t.pf=0;t.x=2900;t.wait=1;t.grab=0;t.turn=0;t.anim='';S.p.hide=null;S.p.jy=0;
  setTimeout(()=>{sfx('mirror',.5);if(S.lives<=0){S.lives=3;say('Zrkadlo ťa znova vypľulo do snového domu. Máš nové pokusy.',4)}else say((why||'Au!')+' Zrkadlo ťa vypľulo späť.',3.5)},700)}

function update(dt){if(S.note){S.note.a+=dt;if(S.note.a>.4&&Object.keys(pressed).some(k=>pressed[k]))S.note=null;for(const k in pressed)pressed[k]=false;return}S.t+=dt;if(pressed.X){location.hash='';location.reload();return}
  if(S.safeT>0&&!(S.flash>0))S.safeT-=dt;if(S.flash>0){const o=S.flash;S.flash=Math.max(0,S.flash-dt);if(o>.7&&S.flash<=.7){const p=S.p;p.mode='walk';{const C=safeSpawn();p.f=C.f;p.x=C.x;p.vx=0;S.camSnap=1}p.y=FY(p.f,p.x);p.face=1;p.hide=null;p.jh=0}}
  if(S.end>0){S.end+=dt;if(S.end>3.5&&!S.endDone){S.endDone=1;try{LUMI2HUB.done&&LUMI2HUB.done(1)}catch(e){}}if(S.end>3.5&&(pressed.D||pressed.U||pressed.X)){location.hash='';location.reload()}for(const k in pressed)pressed[k]=false;return}
  if(S.valve>0)S.valve-=dt;
  if(S.cut){S.cut.t+=dt;if(S.cut.t>1&&(pressed.D||pressed.U||pressed.X)||S.cut.t>4.5){S.cut=null}for(const k in pressed)pressed[k]=false;return}
  updTor(dt);updTik(dt);
  for(const q of TOYS){const lp=q.k==='lopta'?(q.dir>0?(q.x-q.x0):(q.x1-q.x))/(q.x1-q.x0):0;q.x+=q.k==='kaca'?(q.dir*30+Math.cos(S.t*2.6)*55)*dt:q.dir*q.sp*dt*(q.k==='lopta'?(.12+.88*lp*lp):1);if(q.x<q.x0){q.x=q.x0;q.dir=1;if(q.k==='lopta')sfx('s-land',.2,1.4)}if(q.x>q.x1){q.x=q.x1;q.dir=-1;if(q.k==='lopta')sfx('s-land',.2,1.4)}q.rot=(q.rot||0)+q.dir*q.sp*dt/(q.w/2);
    const P=S.p,d=Math.abs(P.x-q.x);if(P.f===q.f&&P.mode==='walk'&&!P.hide&&d<q.w*.45+18&&(P.jh||0)<q.h*.8)caught(q.lab);
    q.sn=(q.sn||0)-dt;if(P.f===q.f&&d<700&&q.sn<=0){q.sn=q.k==='kaca'?2.9:q.k==='mys'?1.9:9;sfx(q.k==='kaca'?'hr-kaca':q.k==='mys'?'hr-mys':'s-land',clamp(.35-d/2200,.03,.35),q.k==='lopta'?1.4:1)}}
  // obrie kyvadlo v pivnici zraní
  {if(!S.steam){S.kyvA=Math.max(0,(S.kyvA??.42)-dt*.12);S.kyvL=Math.min(160,(S.kyvL||0)+dt*45)}const ka=kyvAng(),bx=2070+Math.sin(ka)*260,bb=1690-(S.kyvL||0)+317*Math.cos(ka);if(S.p.f===0&&S.p.mode==='walk'&&!S.p.hide&&Math.abs(S.p.x-bx)<62&&bb>FY(0,S.p.x)-205-(S.p.jh||0))caught('Obrie kyvadlo ťa zrazilo! Guľa visí vo výške hrude, tú nepreskočíš ani nepodlezieš.');
   if(S.p.f===0&&!S.kyvTip&&Math.abs(S.p.x-2070)<330){S.kyvTip=1;say('Obrie kyvadlo hojdá para z kotla. Kým para syčí, neprejdeš. Skús kotol vľavo.',5)}}
  // úlomky Mesiaca
  S.lit=S.lit||[];for(let i=0;i<LANTS.length;i++){const q=LANTS[i];if(S.p.f===q.f&&Math.abs(S.p.x-q.x)<60&&S.p.mode==='walk'&&!S.p.hide&&S.cp!==i){if(!S.lit.includes(i))S.lit.push(i);S.cp=i;sfx('pick',.4,.7);say('Lampáš sa rozsvietil. Keď ťa chytia, vrátiš sa sem.',3)}}
  for(let i=0;i<SHARDS.length;i++){const q=SHARDS[i];if(!S.shards.includes(i)&&S.p.f===q.f&&Math.abs(S.p.x-q.x)<55&&S.p.mode==='walk'){S.shards.push(i);sfx('shard',.6);say('Úlomok Mesiaca! ('+S.shards.length+'/3)',2.5)}}
  if(S.msg){S.msg.a+=dt;if(S.msg.a>S.msg.d)S.msg=null}
  // skrytý Tor sa občas pohne a otočí
  if(S.p.hide){const h=S.hs;h.t-=dt;h.st-=dt;if(h.t<=0){h.flip=!h.flip;h.t=6+Math.random()*7}if(h.st<=0){h.fr=(h.fr+1+Math.floor(Math.random()*2))%8;h.st=3+Math.random()*4;h.peek=.8}h.peek=Math.max(0,h.peek-dt)}
  // hudba: pokojná ↔ naháňačka
  {const want=S.tik.st==='chase'?1:0;S.chase+=(want-S.chase)*Math.min(1,dt*(want?3:.6));if(started){const mv=LSET.mus??1;AU.mus.volume=clamp(.4*(1-S.chase),0,1)*mv;AU.chase.volume=clamp(.5*S.chase,0,1)*mv}}
  // koník sa rozhojdá, keď okolo neho Tor prejde
  const h=S.horse,p=S.p;if(p.f===2&&p.mode==='walk'&&p.mv&&Math.abs(p.x-2045)<70&&Math.abs(h.v)<.3&&Math.abs(h.a)<.03){h.v=(p.face>0?1:-1)*.55;sfx('konik-vrzanie',.4)}
  h.v+=(-h.a*9-h.v*.55)*dt;h.a+=h.v*dt;
  // kukučka
  if(S.keyF>0){S.keyF+=dt/1.8;if(S.keyF>=1){S.keyF=0;S.keyDrop=true;S.keyGl=.7;sfx('s-place',.4,1.6);say('Kľúčik cinkol o zem… Tik to počul!',2.5)}}
  const c=S.cuck;c.t-=dt;if(c.t<=0){c.out=2.2;c.t=18+Math.random()*10;const d=Math.hypot(p.x-1205,p.y-1500);sfx('cuckoo',clamp(.55-d/3000,.05,.55))}if(c.out>0)c.out-=dt;
  // kamera
  const vw=VW/S.Z,vh=VH/S.Z;S.la=(S.la??0)+((p.mv||p.mode!=='walk'?p.face:p.face*.5)*vw*.09-(S.la??0))*Math.min(1,dt*1.6);const tx=clamp(p.x-vw/2+S.la,0,W-vw),ty=clamp(p.y-vh*.78,0,H-vh);
  if(S.camSnap){S.camSnap=0;S.cam=tx;S.camY=ty;S.cvx=S.cvy=0}
  {const w=4.2,k=Math.min(dt,.05);for(const [a,v,tg] of [['cam','cvx',tx],['camY','cvy',ty]]){const x=S[a]-tg,vv=S[v]||0,tmp=(vv+w*x)*k;S[v]=(vv-w*tmp)*Math.exp(-w*k);S[a]=tg+(x+tmp)*Math.exp(-w*k)}}
  // zvuk okolia: praskanie ohňa pri krbe
  if(started){const df=Math.hypot(p.x-2810,(p.y-1500)*1.5);AU.ohen.volume=clamp(.6-df/1400,0,.6)*(LSET.sfx??1);const dt2=Math.abs(p.x-S.tik.x)+Math.abs(p.y-tikY(S.tik))*1.4;AU.tik.volume=clamp(.32-dt2/2600,0,.32)*(LSET.sfx??1);
}
  for(const q of S.dust){q.x+=q.vx*dt+Math.sin(S.t*.7+q.ph)*3*dt;q.y+=q.vy*dt;if(q.y<250){q.y=2100;q.x=600+Math.random()*2600}}
  for(const k in pressed)pressed[k]=false}

// ===== kreslenie =====
function kyvAng(){return Math.sin(S.t*Math.PI/2.2)*(S.kyvA??.42)}
function swing(img,px,py,ox,oy,ang,clip){if(!ok(img))return;g.save();if(clip){g.beginPath();g.rect(...clip);g.clip()}g.translate(px,py);g.rotate(ang);g.drawImage(img,-ox,-oy);g.restore()}
function render(){const Z=S.Z,cx=S.cam,cy=S.camY,t=S.t,p=S.p;
  g.setTransform(1,0,0,1,0,0);g.fillStyle='#05040a';g.fillRect(0,0,VW,VH);
  g.setTransform(Z,0,0,Z,-cx*Z,-cy*Z);
  if(ok(IMG.dom))g.drawImage(IMG.dom,0,0);
  if(S.dbgD&&DDBG){g.save();g.globalAlpha=.7;g.drawImage(DDBG,0,0,3840,2160);g.restore()}
  // kyvadlá hodín
  swing(IMG['kyv-hodiny'],1713,1277,28,1,Math.sin(t*Math.PI/1.1)*.07,[1686,1278,62,158]);
  swing(IMG['kyv-stena'],1542,1194,14,2,Math.sin(t*Math.PI/.8+1)*.12);
  // obrie kyvadlo v pivnici
  const ka=kyvAng(),kl=S.kyvL||0;
  swing(IMG.kyvadlo,2070,1690-kl,105,20,ka,[1880,1690,380,420]);
  // lampa vypnutá
  if(!S.lamp&&ok(IMG['lampa-vyp']))g.drawImage(IMG['lampa-vyp'],2380,600);
  // oheň v krbe
  if(ok(IMG.ohen)){const fr=Math.floor(t*10)%8,fw=183,fh=200;g.globalCompositeOperation='lighter';g.globalAlpha=.85;g.drawImage(IMG.ohen,fr*fw,0,fw,fh,2752,1338,112,124);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  if(S.wOff>0&&ok(IMG.dom)){g.drawImage(IMG.dom,1179,1196,24,92,1179,1196+S.wOff,24,92)}
  if(S.keyF>0&&ok(IMG['ik-klucik'])){const u=S.keyF,v=Math.min(1,u/.45),w=Math.max(0,(u-.45)/.55),x=u<.45?lerp(1205,1243,v):lerp(1243,1450,1-(1-w)*(1-w)),y=u<.45?lerp(1110,1626,v*v):1626,b=u<.45?0:Math.abs(Math.sin(w*3*Math.PI))*26*(1-w)*(1-w);g.save();if(!drob('klucik-'+(1+Math.floor(u*28)%8),x+12,y+18-b,38,u<.45?u*6:w*3*(1-w),false)){g.translate(x+12,y+18-b);g.rotate(u<.45?u*20:9+w*14);g.drawImage(IMG['ik-klucik'],-12,-18,24,36)}g.restore()}
  if(S.wellB>0&&ok(IMG.vedro)){const yt=lerp(1965,1832,S.wellB)+Math.sin(S.t*2.3)*1.5,sw=Math.sin(S.t*1.7)*.04;g.save();g.beginPath();g.rect(2600,1700,300,246);g.clip();g.strokeStyle='#7a5c38';g.lineWidth=2.5;g.beginPath();g.moveTo(2697,1760);g.lineTo(2722,yt+3);g.stroke();g.translate(2722,yt);g.rotate(sw);g.drawImage(IMG.vedro,-36,0,72,102);g.restore()}
  // kukučka vyletí z dvierok
  if(S.cuck.out>0){const u=S.cuck.out,o=Math.min(1,Math.min(2.2-u,u)*4);g.save();g.beginPath();g.rect(1100,1060,180,80);g.clip();drob('kvtak-'+(o<1?1:2+Math.floor(S.t*10)%6),1202-o*30,1106,54,0,true);g.restore()}
  // predmety na zemi
  if(S.keyDrop&&!drob('klucik-'+(S.keyGl>0?1+Math.floor(S.t*12)%8:8),1450,1648,38,Math.PI/2*.92,false)&&ok(IMG['ik-klucik']))g.drawImage(IMG['ik-klucik'],1438,1626,24,36);if(S.keyGl>0){S.keyGl-=1/60;const k=S.keyGl/.7,r=8+26*(1-k);g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba(255,230,160,'+k+')';g.lineWidth=2;g.translate(1450,1640);for(let i=0;i<4;i++){g.rotate(Math.PI/4);g.beginPath();g.moveTo(-r,0);g.lineTo(r,0);g.stroke()}g.restore()}
  if(!S.inv.zosit&&!S.used.zosit&&ok(IMG['ik-zosit'])){g.save();g.globalAlpha=.85+.15*Math.sin(t*3);g.drawImage(IMG['ik-zosit'],1700,900,40,40);g.restore()}
  if(ok(IMG.lampas))for(let i=0;i<LANTS.length;i++){const q=LANTS[i],fy=FY(q.f,q.x),im=IMG.lampas,w=im.naturalWidth*.5,h=im.naturalHeight*.5,on=(S.lit||[]).includes(i);shadow(q.x,fy+1,40,.4);g.drawImage(im,q.x-w/2,fy-h+2,w,h);
    if(on){const fx=q.x,fyy=fy-h*.37,fl=.8+.15*Math.sin(t*9+i)+.08*Math.sin(t*23+i*3);g.save();g.globalCompositeOperation='lighter';let gr=g.createRadialGradient(fx,fyy,0,fx,fyy,90*fl);gr.addColorStop(0,'rgba(255,190,90,'+(.45*fl)+')');gr.addColorStop(1,'rgba(255,140,50,0)');g.fillStyle=gr;g.fillRect(fx-95,fyy-95,190,190);g.fillStyle='rgba(255,230,160,'+(.8*fl)+')';g.beginPath();g.ellipse(fx+Math.sin(t*8+i),fyy-4,2.6,6*fl,0,0,7);g.fill();g.restore()}
    else if(S.p.f===q.f&&Math.abs(S.p.x-q.x)<400){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.12+.08*Math.sin(t*3);g.drawImage(im,q.x-w/2,fy-h+2,w,h);g.restore()}}
  if(ok(IMG.ulomok))for(let i=0;i<SHARDS.length;i++){if(S.shards.includes(i))continue;const q=SHARDS[i],y=FY(q.f,q.x)-70+Math.sin(t*2+i)*8,fr=Math.floor(t*8+i)%8;
    g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(q.x,y,0,q.x,y,70);gr.addColorStop(0,'rgba(170,200,255,.45)');gr.addColorStop(1,'rgba(170,200,255,0)');g.fillStyle=gr;g.fillRect(q.x-70,y-70,140,140);g.globalCompositeOperation='source-over';
    g.drawImage(IMG.ulomok,fr*256,0,256,256,q.x-30,y-30,60,60)}
  // zrkadlo po polnoci svieti
  if(S.mirror){g.globalCompositeOperation='lighter';const r=180+20*Math.sin(t*3),gr=g.createRadialGradient(1665,300,0,1665,300,r);gr.addColorStop(0,'rgba(190,215,255,.55)');gr.addColorStop(1,'rgba(190,215,255,0)');g.fillStyle=gr;g.fillRect(1665-r,300-r,r*2,r*2);g.globalCompositeOperation='source-over'}
  // otvor so schodmi v podlahe poschodia
  if(ok(IMG['schody-hore']))g.drawImage(IMG['schody-hore'],2152,928-77);
  // rebríky (za postavami)
  if(ok(IMG.rebrik)){for(const L of LINKS)if(L.k==='lad'&&!L.trap){const y0=FY(L.b.f,L.b.x)-40,y1=FY(L.a.f,L.a.x)+6;g.drawImage(IMG.rebrik,L.a.x-38,y0,76,y1-y0)}}
  // poklop: zatvorený je vidieť na podlahe, otvorený má zdvihnuté veko
  if(!S.trap&&ok(IMG['poklop-zatv'])){g.save();g.filter='brightness(.25)';g.drawImage(IMG['poklop-zatv'],1734,1590,112,28);g.restore();g.drawImage(IMG['poklop-zatv'],1737,1591,106,25);if(S.p.f===1&&Math.abs(S.p.x-1790)<300){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.2+.12*Math.sin(t*3);g.drawImage(IMG['poklop-zatv'],1737,1591,106,25);g.restore()}}
  if(S.trap){const k=S.trapT??1,e=k*k*(3-2*k);g.save();g.beginPath();g.moveTo(1754,1592);g.lineTo(1843,1592);g.lineTo(1826,1616);g.lineTo(1737,1616);g.closePath();const hg=g.createLinearGradient(0,1592,0,1616);hg.addColorStop(0,'#020104');hg.addColorStop(1,'#120c0a');g.fillStyle=hg;g.fill();g.clip();
    if(ok(IMG.rebrik))g.drawImage(IMG.rebrik,1790-38,1600,76,FY(0,1790)+6-1600);g.restore();
    if(ok(IMG.rebrik)){g.save();g.beginPath();g.rect(1740,1655,100,600);g.clip();g.drawImage(IMG.rebrik,1790-38,1600,76,FY(0,1790)+6-1600);g.restore()}
    if(ok(IMG.dom))g.drawImage(IMG.dom,1730,1617,120,60,1730,1617,120,60);
    if(ok(IMG['poklop-zatv'])&&e<1){g.save();g.translate(1790,1592);g.scale(1,1-e*1.9);g.drawImage(IMG['poklop-zatv'],-53,-1,106,25);g.restore()}
    if(ok(IMG['poklop-otv'])&&e>.45){g.globalAlpha=clamp((e-.45)/.3,0,1);g.drawImage(IMG['poklop-otv'],1752,1600-80,80,88);g.globalAlpha=1}}
  // truhlica na povale otvorená
  if((S.inv.kyv||S.used.kyv)&&ok(IMG['truhla-otv']))g.drawImage(IMG['truhla-otv'],1845,300);
  // ventil na kotle sa otáča
  if(ok(IMG.dom)&&S.valve>0){const k=Math.cos(S.t*14);g.save();g.translate(1758,1912);g.scale(k,1);g.drawImage(IMG.dom,1745,1890,27,45,-13,-22,27,45);g.restore()}
  // odraz Tora v zrkadle na povale
  if(p.f===3&&p.mode==='walk'&&!p.hide&&Math.abs(p.x-1676)<230&&!(S.flash>.7)){g.save();g.translate(1676,250);g.rotate(.1);g.beginPath();g.ellipse(0,0,52,120,0,0,7);g.restore();g.save();g.translate(1676,250);g.rotate(.1);g.translate(-1676,-250);g.beginPath();g.ellipse(1676,250,52,120,0,0,7);g.clip();
    const oc=REFC||(REFC=document.createElement('canvas'));oc.width=220;oc.height=420;const o=oc.getContext('2d');const toM=Math.sign(1676-p.x)===p.face;if(toM){sprDraw(o,'boy',boyKey(p),110,400,!(p.face<0),TORK*.66)}else{const ib=IMG['tor-chrbat'];if(ok(ib)){const sc=SPR.boy.s*TORK*.66,w=ib.naturalWidth*sc,h=ib.naturalHeight*sc,bob=p.mv?Math.abs(Math.sin(p.wd/176*Math.PI))*3:0;o.drawImage(ib,110-w/2,400-h-bob,w,h)}}
    o.globalCompositeOperation='source-atop';o.fillStyle='rgba(30,50,105,.5)';o.fillRect(0,0,220,420);o.globalCompositeOperation='destination-out';let fg=o.createLinearGradient(0,300,0,400);fg.addColorStop(0,'rgba(0,0,0,0)');fg.addColorStop(1,'rgba(0,0,0,1)');o.fillStyle=fg;o.fillRect(0,300,220,100);
    g.globalAlpha=.85*clamp(1.15-Math.abs(p.x-1676)/260,0,1);g.filter='blur(.7px) brightness(.8) contrast(.9)';g.drawImage(oc,1676-(p.x-1676)*.22-110,372-400-(p.jh||0)*.6);g.filter='none';g.globalAlpha=1;
    g.globalCompositeOperation='lighter';const gr=g.createLinearGradient(1620,130,1730,370);gr.addColorStop(0,'rgba(170,200,255,.18)');gr.addColorStop(.5,'rgba(170,200,255,0)');gr.addColorStop(1,'rgba(170,200,255,.1)');g.fillStyle=gr;g.fillRect(1600,120,160,270);g.restore()}
  // postavy
  const t2=S.tik,tk=TIKK,ty2=tikY(t2);const DT=()=>{t2.mvT=(t2.mvT||0)-1/60;const LU=p.mode==='lad'&&p.lk&&p.lk.a.f===t2.f&&t2.mode==='walk'&&!(t2.grab>0)&&Math.abs(p.x-t2.x)<240;t2.lu=LU;t2.luT=LU?(t2.luT||0)+1/60:0;if(LU){const u=t2.luT,i=u<.9?1+Math.floor(u/.9*5.99):6+Math.floor(u*4)%3;litSprite('tik2','tik-hore-'+i,t2.x,ty2+4,p.x<t2.x,tk);return}
  const tkey=tikKey(t2);g.globalAlpha=t2.alpha??1;const wph=(t2.dist||0)/52*Math.PI,mv=t2.mvT>0&&t2.mode==='walk';g.save();if(mv){g.translate(t2.x,ty2+4);g.rotate(Math.sin(wph)*.025);g.translate(-t2.x,-(ty2+4))}litSprite('tik2',tkey,t2.x,ty2+4-(mv?Math.abs(Math.sin(wph))*3:0),t2.face<0,tk);g.restore();g.globalAlpha=1;};
  const DP=()=>{if(!(S.flash>.7)){if(p.hide)drawHid(p.hide,p.hk??1,p.hx0??p.hide.x);else if(p.uk>0)drawHid(p.uh,p.uk,p.uh.x);
    else if(S.act&&S.act.cur){const c=S.act.cur;litSprite('boy',c.k,c.x,c.y+4,c.fl,TORK*c.sc)}
    else if(S.tik.grab>0&&p.mode==='walk'){litSprite('boy','tor-chyteny-'+(1+Math.min(7,Math.floor((.6-S.tik.grab)/.075))),p.x,p.y+4,S.tik.x<p.x,TORK)}
    else{g.globalAlpha=p.alpha??1;litSprite('boy',boyKey(p),p.x,p.y+4-(p.jh||0),p.mode==='lad'?false:p.face<0,TORK);g.globalAlpha=1}}};
  // hĺbka postáv podľa miesta, kde stoja (podlaha, schod, rebrík, skrýša)
  const pD=S.act&&S.act.cur?dFeet(S.act.cur.x,S.act.cur.y+(S.act.cur.back?2:20)):p.hide?hidD(p.hide,p.hk??1,p.hx0??p.hide.x):p.uk>0?hidD(p.uh,p.uk,p.uh.x):p.mode==='lad'&&p.lk?99:p.mode==='walk'?dFeet(p.x,FY(p.f,p.x)+20):dFeet(p.x,p.y);
  const tD=t2.mode==='walk'?dFeet(t2.x,FY(t2.f,t2.x)+20):dFeet(t2.x,ty2);S.pD=pD;S.tD=tD;
  if(t2.mode!=='st')shadow(t2.x,ty2+2,90,.5);
  if(S.act&&S.act.cur)shadow(S.act.cur.x,S.act.cur.y+2,50,.45);else if(!(S.flash>.7)&&!p.hide&&!(p.uk>0)&&p.mode==='walk')shadow(p.x,p.y+2,60*(1-Math.min(.5,(p.jh||0)/300)),.55);
  const hidTop=p.hide||p.uk>0,bp=S.act&&S.act.cur?[S.act.cur.x-170,S.act.cur.y-480,S.act.cur.x+170,S.act.cur.y+40]:hidTop?[p.x-400,p.y-650,p.x+400,p.y+250]:[p.x-170,p.y-480-(p.jh||0),p.x+170,p.y+40],bt=[t2.x-230,ty2-600,t2.x+230,ty2+40];
  const DPa=()=>{const ga=g.globalAlpha;if(S.safeT>0)g.globalAlpha=.5+.5*Math.abs(Math.sin(S.t*10));DP();g.globalAlpha=ga},RP=()=>drawDepth(pD,bp,DPa),RT=()=>drawDepth(tD,bt,DT);
  // všetko, čo stojí na podlahe, sa kreslí podľa hĺbky miesta, kde to stojí (vzdialenejšie skôr)
  const RH=()=>{if(ok(IMG.konik)){g.save();g.translate(2045,898);g.rotate(S.horse.a);g.drawImage(IMG.konik,-100,-153);g.restore()}};
  [[p.hide||p.uk>0?-9:pD,RP],[tD,RT],[dFeet(2045,926),RH],...TOYS.map(q=>[dFeet(q.x,FY(q.f,q.x)+12),()=>drawToy(q)])].sort((a,b)=>a[0]-b[0]).forEach(z=>z[1]());

  if(ok(IMG.paka)){const e=(S.levT??0)<=0?0:(S.trap?1:S.levT),w=S.levW>0?Math.sin(S.levW*40)*.04:0;const ang=levAng(e)+w;g.save();g.translate(1286,1634);g.rotate(ang);g.drawImage(IMG.paka,-110,-38);g.restore()}
  // zábradlie pred tým, kto je na schodoch; 
  // svetlá: mihotanie sviečok, krb, lampa, lampáš Tika
  g.globalCompositeOperation='lighter';
  for(let i=0;i<FLAMES.length;i++){const [fx,fy,fs0]=FLAMES[i],fs=Math.min(fs0,20),fl=.75+.18*Math.sin(t*(7+i%5)+i*1.7)+.1*Math.sin(t*(17+i%7)+i);const rr=(22+fs*1.6)*fl;
    let gr=g.createRadialGradient(fx,fy,0,fx,fy,rr);gr.addColorStop(0,'rgba(255,200,110,'+(.38*fl)+')');gr.addColorStop(.35,'rgba(255,150,60,'+(.18*fl)+')');gr.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=gr;g.fillRect(fx-rr,fy-rr,rr*2,rr*2);
    const sw=Math.sin(t*9+i)*1.2,h=fs*.55*(0.85+.2*fl);g.fillStyle='rgba(255,235,170,'+(.5*fl)+')';g.beginPath();g.ellipse(fx+sw*.5,fy-h*.15,Math.max(1.5,fs*.16),h*.5,sw*.06,0,7);g.fill()}
  for(const L of LIGHTS){if(L[6]==='lamp'&&!S.lamp)continue;const fl=L[4]===2?.85+.15*Math.sin(t*9)+.08*Math.sin(t*23):L[4]?.9+.1*Math.sin(t*11+L[0]):1;const r=L[2]*fl;
    const gr=g.createRadialGradient(L[0],L[1],0,L[0],L[1],r);gr.addColorStop(0,'rgba('+L[3]+','+(L[4]===2?.22:.14)+')');gr.addColorStop(1,'rgba('+L[3]+',0)');g.fillStyle=gr;g.fillRect(L[0]-r,L[1]-r,r*2,r*2)}
  {const lx=t2.x+t2.face*.21*172*tk*1.4,ly=ty2-.36*172*tk*1.4;const gr=g.createRadialGradient(lx,ly,0,lx,ly,300);gr.addColorStop(0,'rgba(255,190,90,.3)');gr.addColorStop(1,'rgba(255,150,60,0)');g.fillStyle=gr;g.fillRect(lx-300,ly-300,600,600)}
  for(const q of S.dust){const a=.18*(0.5+0.5*Math.sin(t*1.3+q.ph));g.fillStyle='rgba(220,225,255,'+a+')';g.beginPath();g.arc(q.x,q.y,q.r,0,7);g.fill()}
  g.globalCompositeOperation='source-over';
  // stmavenie, keď je lampa vypnutá
  if(!S.lamp){const gr=g.createRadialGradient(2470,720,40,2470,720,520);gr.addColorStop(0,'rgba(4,6,18,.45)');gr.addColorStop(1,'rgba(4,6,18,0)');g.fillStyle=gr;g.fillRect(1950,200,1040,1040)}
  // ===== obrazovka =====
  g.setTransform(1,0,0,1,0,0);{const T=S.tik,dd=Math.abs(T.x-p.x)+(T.f===p.f?0:900),th=clamp((T.st==='chase'?1:.35)*(1-dd/900),0,1)*(p.hide?.6:1);if(th>.02){const pul=.75+.25*Math.sin(t*6.3);const vg=g.createRadialGradient(VW/2,VH/2,VH*.35,VW/2,VH/2,VH*.95);vg.addColorStop(0,'rgba(40,0,0,0)');vg.addColorStop(1,'rgba(70,0,8,'+(.55*th*pul)+')');g.fillStyle=vg;g.fillRect(0,0,VW,VH)}}
  const gr=g.createRadialGradient(VW/2,VH*.55,VH*.4,VW/2,VH*.55,VH);gr.addColorStop(0,'rgba(3,2,10,0)');gr.addColorStop(1,'rgba(3,2,10,.6)');g.fillStyle=gr;g.fillRect(0,0,VW,VH);
  // nápoveda pri predmetoch
  let hint='';const nb=near(p);if(p.hide)hint='▼ vyliezť zo skrýše';else if(p.mode==='walk'&&!p.jh){if(linkAt(p,1)&&!(linkAt(p,1).trap&&!S.trap))hint=linkAt(p,1).k==='st'?'▲ hore po schodoch':'▲ vyliezť';else if(nb&&!(linkAt(p,-1)&&!(linkAt(p,-1).trap&&!S.trap)))hint='▼ '+nb.lab();else if(linkAt(p,-1)&&!(linkAt(p,-1).trap&&!S.trap))hint=linkAt(p,-1).k==='st'?'▼ dole po schodoch':'▼ zliezť dole';else if(p.f===2&&Math.abs(p.x-2470)<130)hint=S.lamp?'▼ zhasnúť lampu':'▼ rozsvietiť lampu'}
  if(hint){const sx=(p.x-cx)*Z,sy=(p.y-200-cy)*Z;g.font='600 20px "EB Garamond",serif';g.textAlign='center';g.fillStyle='rgba(10,8,20,.6)';const w=g.measureText(hint).width+24;g.fillRect(sx-w/2,sy-22,w,30);g.fillStyle='#f3e9d2';g.fillText(hint,sx,sy)}
  // HUD: pokusy (mesiačiky), úlomky, vrecko
  for(let i=0;i<3;i++){const x=VW-62-i*50,on=i<S.lives,im=IMG[on?'zivot-on':'zivot-off'];if(!ok(im))continue;const fl=on?1+.03*Math.sin(t*9+i*2):1;g.save();if(on){g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(x+18,20,0,x+18,20,26);gr.addColorStop(0,'rgba(255,180,90,'+(.28+.06*Math.sin(t*7+i))+')');gr.addColorStop(1,'rgba(255,150,60,0)');g.fillStyle=gr;g.fillRect(x-10,-6,56,52);g.globalCompositeOperation='source-over'}g.drawImage(im,x,8,50*fl,50);g.restore()}
  if(ok(IMG.ulik)){g.drawImage(IMG.ulik,VW-250,16,36,36);g.font='700 22px "EB Garamond",serif';g.textAlign='left';g.fillStyle='#dfe8ff';g.fillText(S.shards.length+'/3',VW-210,42)}
  {g.font='700 20px "EB Garamond",serif';g.textAlign='center';g.fillStyle='rgba(10,8,20,.55)';g.fillRect(VW-340,16,70,36);g.fillStyle='#dfe8ff';g.fillText('♪ '+(MUS_CALM.endsWith('-b')?'B':'A'),VW-305,41)}
  {let x=90;for(const [k,ik] of [['zosit','zosit'],['kluc','klucik'],['kyv','kyvadlo'],['ruc','rucicka'],['zav','zavazie']]){if(!S.inv[k])continue;const im=IMG['ik-'+ik];if(ok(im)){const h=44,w=im.naturalWidth/im.naturalHeight*h;g.fillStyle='rgba(10,8,20,.5)';g.beginPath();g.arc(x+22,38,28,0,7);g.fill();g.drawImage(im,x+22-w/2,16,w,h)}x+=62}}
  if(S.msg){const a=Math.min(1,S.msg.a*4,(S.msg.d-S.msg.a)*3);g.save();g.globalAlpha=a;g.font='600 22px "EB Garamond",serif';g.textAlign='center';const w=Math.min(VW-80,g.measureText(S.msg.t).width+40);g.fillStyle='rgba(10,8,22,.78)';g.fillRect(VW/2-w/2,VH-118,w,44);g.fillStyle='#f3e9d2';g.fillText(S.msg.t,VW/2,VH-89,VW-100);g.restore()}
  if(S.note){const a=Math.min(1,S.note.a*4);g.save();g.globalAlpha=a*.7;g.fillStyle='#05030a';g.fillRect(0,0,VW,VH);g.globalAlpha=a;const W2=Math.min(700,VW-60),H2=400,x0=(VW-W2)/2,y0=(VH-H2)/2;
    const pg=g.createLinearGradient(x0,y0,x0,y0+H2);pg.addColorStop(0,'#e9dcb8');pg.addColorStop(1,'#cdb98a');g.fillStyle=pg;g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=30;g.fillRect(x0,y0,W2,H2);g.shadowBlur=0;g.strokeStyle='rgba(90,60,30,.5)';g.lineWidth=2;g.strokeRect(x0+10,y0+10,W2-20,H2-20);
    const ic=IMG['ik-zosit'];if(ok(ic))g.drawImage(ic,x0+26,y0+24,64,64*ic.naturalHeight/ic.naturalWidth);
    g.fillStyle='#3a2414';g.textAlign='left';g.font='700 30px "EB Garamond",serif';g.fillText('Elin zošit',x0+110,y0+64);g.font='italic 23px "EB Garamond",serif';
    NOTE.forEach((l,i)=>g.fillText(l,x0+40,y0+130+i*44));g.font='16px "EB Garamond",serif';g.fillStyle='rgba(58,36,20,.7)';g.textAlign='center';g.fillText('stlač kláves alebo ťukni · znova otvoríš klávesom Z alebo ťuknutím na zošit hore',VW/2,y0+H2-22);g.restore()}
  if(S.cut&&ok(IMG[S.cut.img])){const c=S.cut,a=Math.min(1,c.t*3,(4.5-c.t)*3),im=IMG[c.img];g.save();g.globalAlpha=a*.7;g.fillStyle='#03020a';g.fillRect(0,0,VW,VH);g.globalAlpha=a;
    const w=Math.min(VW*.78,VH*.78*16/9),h=w*9/16,x=(VW-w)/2,y=(VH-h)/2-20,z=1+c.t*.03;g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.drawImage(im,x-(z-1)*w/2,y-(z-1)*h/2,w*z,h*z);g.restore();
    g.strokeStyle='rgba(220,200,160,.8)';g.lineWidth=3;g.strokeRect(x,y,w,h);g.restore()}
  if(S.end>0){const a=Math.min(1,S.end/1.5);g.fillStyle='rgba(230,238,255,'+a+')';g.fillRect(0,0,VW,VH);if(S.end>1.5){g.fillStyle='rgba(20,16,40,'+Math.min(1,(S.end-1.5))+')';g.textAlign='center';g.font='700 40px "Cinzel Decorative",serif';g.fillText('Koniec Domu 1',VW/2,VH/2-30);g.font='600 24px "EB Garamond",serif';g.fillText('Tor prešiel zrkadlom za Elou. Úlomky Mesiaca: '+S.shards.length+'/3',VW/2,VH/2+20);if(S.end>3.5)g.fillText('▼ späť do menu',VW/2,VH/2+70)}}
  if(S.flash>0){const a=S.flash>.7?(1.4-S.flash)/.7:S.flash/.7,e=a*a*(3-2*a);g.fillStyle=S.flashK!=='dark'?'rgba(150,175,230,'+e*.6+')':'rgba(4,6,14,'+e+')';g.fillRect(0,0,VW,VH)}
  if(t<9){g.globalAlpha=Math.min(1,(9-t)/2);g.font='600 19px "EB Garamond",serif';g.textAlign='center';g.fillStyle='#d8cdee';g.fillText('Oprav otcove hodiny, aby odbili polnoc a pustili ťa zrkadlom za Elou. ▼ použiť / schovať sa, ▲ hore',VW/2,VH-20);g.globalAlpha=1}
}
let last=performance.now();
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;update(dt);render();requestAnimationFrame(loop)}
requestAnimationFrame(loop);
})();
