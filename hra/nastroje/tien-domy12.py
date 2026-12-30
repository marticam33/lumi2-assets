#!/usr/bin/env python3
"""Tieň Mesiaca v Domoch 1 a 2 (marti schválil 30. 12. 2026). Upraví js/dom1n.js, js/dom2l.js, js/atlas.js a js/jazyk.js.
Použitie: tien-domy12.py <priečinok hra>   Dom 2: po zložení cez asm3.py spustiť znova."""
import sys
R=sys.argv[1]+'/js/'
class F:
    def __init__(s,n):s.n=n;s.t=open(R+n).read()
    def v(s,a,b):
        assert s.t.count(a)==1,(s.n,s.t.count(a),a[:80]);s.t=s.t.replace(a,b)
    def w(s):open(R+s.n,'w').write(s.t)
TAT="const TAT={tien1:[0,0,526,528],tien2:[530,0,521,519],stopa1:[0,530,517,119],stopa2:[521,530,303,100],gombik:[0,650,73,64],plast:[90,650,243,110],dlan:[340,650,170,190]};\n"
# ---------- Dom 1
d=F('dom1n.js')
d.v("const V='?v=2307a';","const V='?v=2308a';")
d.v("'keyF','klkTry','cnd'];","'keyF','klkTry','cnd','tst','gomb'];")
d.v("function say(t,d=3.6){S.msg={t,d,a:0}}","""function say(t,d=3.6){S.msg={t,d,a:0}}
// ===== Tieň Mesiaca (marti 30. 12.): čierna stopa od otcových hodín na povalu do zrkadla, gombík z Elinej košieľky, Tieň s Elou v zrkadle =====
"""+TAT+"""IMG.tien=new Image();IMG.tien.src='img/spolu/tien.webp'+V;
const STO=[[3,1420,473,2,-1,.8],[3,2060,473,1,-1,.8],[2,2560,1010,1,-1,.8],[1,2360,1512,2,-1,1],[1,2700,1518,1,-1,1]],GOM={x:2872,y:1506};
function tienKus(n,x,y,w,h,fl){const q=TAT[n];g.save();g.translate(x,y);if(fl)g.scale(-1,1);g.drawImage(IMG.tien,q[0],q[1],q[2],q[3],-w/2,-h/2,w,h);g.restore()}
function stopaKus(n,x,y,k,fl){const q=TAT['stopa'+n],w=q[2]*k,h=q[3]*k*.4;g.save();g.globalCompositeOperation='lighter';g.translate(x,y);g.scale(1,.16);const r=w*.58,gr=g.createRadialGradient(0,0,0,0,0,r);gr.addColorStop(0,'rgba(70,100,255,'+(.3+.07*Math.sin(S.t*1.7+x))+')');gr.addColorStop(1,'rgba(70,100,255,0)');g.fillStyle=gr;g.fillRect(-r,-r,2*r,2*r);g.restore();g.save();g.globalAlpha=.94;tienKus('stopa'+n,x,y,w,h,fl);g.restore()}
function drawStopa(){if(!ok(IMG.tien))return;for(const [f,x,y,n,s,k] of STO)stopaKus(n,x,y,k,s<0);
  if(!S.gomb){g.save();fshadow(GOM.x,GOM.y+3,26);tienKus('gombik',GOM.x,GOM.y-6,27,24);if(S.p.f===1&&Math.abs(S.p.x-GOM.x)<320){g.globalCompositeOperation='lighter';g.globalAlpha=.25+.2*Math.sin(S.t*3);tienKus('gombik',GOM.x,GOM.y-6,27,24)}g.restore()}}
// po polnoci v zrkadle: Tieň sa s Elou vzďaľuje do hĺbky
function drawTienZrk(){const C=S.camF;if(!C||!C.tien||!ok(IMG.tien))return;const u=(C.t-1.2)/3.4;if(u<=0||u>=1)return;const a=Math.min(1,u*6,(1-u)*5),e=ease(u),h=lerp(128,44,e),x=lerp(1128,1158,e)+Math.sin(C.t*2.4)*2,y=lerp(356,322,e)+Math.sin(C.t*3)*3,m=.5+.5*Math.sin(C.t*4);
  g.save();g.beginPath();g.moveTo(1131,432);g.lineTo(1131,312);g.quadraticCurveTo(1133,279,1166,279);g.quadraticCurveTo(1199,279,1201,312);g.lineTo(1201,432);g.closePath();g.clip();const gr=g.createRadialGradient(1166,325,8,1166,345,110);gr.addColorStop(0,'rgba(170,200,255,'+a+')');gr.addColorStop(1,'rgba(50,72,140,'+a+')');g.fillStyle=gr;g.fillRect(1100,190,132,270);
  g.globalAlpha=a;tienKus('tien1',x,y,h,h);g.globalAlpha=a*m;tienKus('tien2',x,y,h,h);g.restore()}""")
d.v("  if(ok(IMG.dom))g.drawImage(IMG.dom,0,0);drawMoon();\n","  if(ok(IMG.dom))g.drawImage(IMG.dom,0,0);drawMoon();drawStopa();\n")
d.v("d:4.2,z0:S.zBack||S.Z}","d:5.6,tien:1,z0:S.zBack||S.Z}")
d.v("S.Z+=(Math.max(C.z0,.8)-S.Z)","S.Z+=(Math.max(C.z0,C.tien?1.25:.8)-S.Z)")
d.v("say('Zrkadlo na povale sa otvorilo! Ale v stenách sa niečo prebudilo…',5),4300)}","say('Zrkadlo na povale sa otvorilo! Ale v stenách sa niečo prebudilo…',5),5700);setTimeout(()=>{sfx('prisera-zvuky',.0);say('Ela! Pusti ju!',3)},1900)}".replace("sfx('prisera-zvuky',.0);",""))
d.v("say('Tadiaľto som prišiel. Ďalej za Elou ma pustí až o polnoci.')","say('Stopa mizne v zrkadle. Pustí ma až o polnoci.')")
d.v("  // úlomky Mesiaca\n  S.lit=","""  if(!S.tst&&S.p.f===3&&S.p.mode==='walk'&&!S.msg&&Math.abs(S.p.x-1760)<480&&!(S.emerge>0)){S.tst=1;say('Čierna stopa… Niečo tadiaľto vlieklo Elu.',4)}
  // úlomky Mesiaca
  S.lit=""")
d.v("  {f:1,x:2985,r:80,ly:1060,","  {f:1,x:GOM.x,r:48,vis:()=>!S.gomb,lab:()=>'zdvihnúť gombík',act(){actAt(GOM.x-46,false,[{ks:DVIHA.slice(0,5),d:.55,end:()=>{S.gomb=1;sfx('pick',.45)}},{ks:DVIHA.slice(5),d:.45}],()=>say('Gombík z Elinej košieľky. Bránila sa.',4))}},\n  {f:1,x:2985,r:80,ly:1060,")
# zo zavretej otcovej truhlice vyteká čierna šmuha
d.v("g.drawImage(C,S.rChest?442:0,0,440,360,cx-220*k,yb-360*k,440*k,360*k);g.restore()}","g.drawImage(C,S.rChest?442:0,0,440,360,cx-220*k,yb-360*k,440*k,360*k);g.restore();if(ok(IMG.tien))stopaKus(1,cx-20,yb+8,.5,true)}")
# svetlo zrkadla a potom Tieň v ňom
d.v("fshadow(h.x,h.fy-2,w*.6)}drawHideSpr(h)}}","fshadow(h.x,h.fy-2,w*.6)}drawHideSpr(h);if(h.img==='g-zrkadlo3')drawTienZrk()}}")
d.w()
# ---------- Dom 2
d=F('dom2l.js')
d.v("function say(t,d=3.6){S.msg={t,d,a:0}}","""function say(t,d=3.6){S.msg={t,d,a:0}}
// ===== Tieň Mesiaca (marti 30. 12.): stopa zamrznutá v ľade vedie z lekárne pod rozbité okno, odtlačok Elinej dlane, kus plášťa pri Fifovi =====
"""+TAT+"""im('tien','img/spolu/tien.webp?n=2615q');
const STO=[[1,2390,1553,1,-1,.8],[2,1880,1022,2,-1,1],[2,1290,1022,1,-1,.8],[3,1330,478,1,1,.7],[3,1590,478,2,1,.9]],DLX=1292,DLY=800,PLX=2590;
function drawStopa(){if(!ok(IMG.tien))return;const t=S.t,kus=(n,x,y,w,h,fl)=>{const q=TAT[n];g.save();g.translate(x,y);if(fl)g.scale(-1,1);g.drawImage(IMG.tien,q[0],q[1],q[2],q[3],-w/2,-h/2,w,h);g.restore()};
  for(const [f,x,y,n,s,k] of STO){const q=TAT['stopa'+n],w=q[2]*k,h=q[3]*k*.38,u=warmAt(f,x);g.save();g.globalCompositeOperation='lighter';g.translate(x,y);g.scale(1,.16);svetlo(0,0,w*.58,'80,110,255',.3+.06*Math.sin(t*1.7+x));g.restore();g.save();g.globalAlpha=.72+.24*u;kus('stopa'+n,x,y,w,h,s<0);g.restore()}
  {const u=1-warmAt(2,DLX);if(u>.03){g.save();g.globalAlpha=.9*u;kus('dlan',DLX,DLY,68,76);g.restore()}}
  g.save();shadow(PLX,480,62,.6);kus('plast',PLX,468,92,42);g.restore()}
function updStopa(){const p=S.p;if(ROOM()||p.mode!=='walk'||S.act||S.msg||p.hide||P.st==='chase'||P.st==='hunt'||S.death||S.flash>0)return;const pri=(k,f,x,r,t,d)=>{if(!S.seen[k]&&p.f===f&&Math.abs(p.x-x)<r){S.seen[k]=1;say(t,d);return 1}};
  pri('tst',1,2390,260,'Tá istá čierna stopa. Tieň tu bol.',3.6)||warmAt(2,DLX)<.5&&pri('tdl',2,DLX,90,'Elina dlaň. Je blízko.',3.6)||pri('tok',3,1590,100,'Tadiaľto s ňou preletel. Preto je okno rozbité.',4)||B.st!=='lad'&&pri('tpl',3,PLX,160,'Fifo mu odtrhol kus plášťa! Bránil Elu.',4)}""")
d.v("drawDom();drawUlohy();","drawDom();drawStopa();drawUlohy();")
d.v("function updShards(dt){updSvi(dt);","function updShards(dt){updSvi(dt);updStopa();")
d.v("Mám všetkých šesť! Mesiac bude zas celý.","Mám všetkých šesť! Bez nich bude Tieň slabší.")
d.v("Musíme nájsť Elu… skôr, než si Mesiac vezme aj ju.","Tam je! Nesie ju k škole. Fifo, ideme!")
assert d.t.count("?v=2615h")>=1;d.t=d.t.replace("'.webm')+'?v=2615h'","'.webm')+'?v=2615q'")
d.w()
KOS='[[0,0,95,212,-46,-212],[99,0,69,214,-42,-214],[172,0,85,213,-45,-213],[261,0,92,215,-46,-215],[357,0,46,218,-25,-218],[407,0,97,211,-51,-211],[508,0,88,216,-46,-216],[600,0,55,217,-26,-217],[659,0,55,215,-31,-215]]'
# ---------- Tor je po prechode zrkadlom duch (marti 30. 12. 03:31): bledší, stále chlapec
DUCH="""// Tor je po prechode zrkadlom duch (marti 30. 12.): bledý, jemne svieti, pri zemi sa stráca
let DUCH=0;function duchFarba(){tg.globalCompositeOperation='source-atop';tg.fillStyle='rgba(188,210,255,.36)';tg.fillRect(0,0,600,600);tg.globalCompositeOperation='destination-out';const q=tg.createLinearGradient(0,530,0,584);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(0,0,0,.42)');tg.fillStyle=q;tg.fillRect(0,530,600,70);tg.globalCompositeOperation='source-over'}
function duchZiara(x,y){const r=135,a=.2+.045*Math.sin(S.t*2.1),q=g.createRadialGradient(x,y-98,8,x,y-98,r);q.addColorStop(0,'rgba(150,188,255,'+a+')');q.addColorStop(1,'rgba(150,188,255,0)');g.save();g.globalCompositeOperation='lighter';g.fillStyle=q;g.fillRect(x-r,y-98-r,2*r,2*r);g.restore()}
"""
d=F('dom1n.js')
d.v("function litSprite(set,key,x,y,flip,k){set=setOf",DUCH+"function litSprite(set,key,x,y,flip,k){DUCH=set==='boy';set=setOf")
d.v("tg.fillRect(rx,ry,RW,RH)}\n  if(WV)","tg.fillRect(rx,ry,RW,RH)}if(DUCH){duchFarba();duchZiara(x,y)}\n  if(WV)")
d.v("g.save();g.__F='brightness(.82)';g.drawImage(ib,c.x-w/2,c.y+4-h-(c.lean||0)*.4,w,h);g.restore()","tg.setTransform(1,0,0,1,0,0);tg.globalCompositeOperation='source-over';tg.clearRect(0,0,600,600);tg.drawImage(ib,300-w/2,580-h,w,h);duchFarba();duchZiara(c.x,c.y);g.drawImage(TC,c.x-300,c.y+4-580-(c.lean||0)*.4)")
d.v("  if(!S.tst&&S.p.f===3","  if(!S.duch&&S.elaSaid&&S.p.f===3&&S.p.mode==='walk'&&!S.msg&&!(S.emerge>0)&&S.t>4){S.duch=1;say('Zrkadlo zo mňa spravilo ducha!',3)}\n  if(!S.tst&&S.p.f===3")
d.v("'tst','gomb'];","'tst','gomb','duch'];")
d.v("say('Vchodové dvere sú zamknuté na ťažkú visiacu zámku a v škárach je námraza. Vonku je len sneh a ticho… Bez Ely odtiaľto neodídem.',5)","say('Som duch, ale tento dom ma drží. Bez Ely neodídem.',4.5)")
d.w()
d=F('dom2l.js')
d.v("function litSprite(set,key,x,y,flip,k){set=setOf",DUCH+"""// v mesačnom svetle (nie v pivnici) Torovi čoraz častejšie preblikne kostra, premena príde až na konci vo filme
im('kost','img/spolu/kost.webp?n=2615q');const KOS="""+KOS+""";
function kostK(){const p=S.p;if(p.f<1||p.hide||S.act||S.death||S.kon>0||ROOM())return 0;const T=S.fire.filter(v=>v>0).length>4?5:Math.max(6,15-1.5*SHARDS.filter(v=>v.got).length),u=S.t%T;if(S.t<20||u>.7)return 0;return Math.sin(u/.7*Math.PI)*(.72+.28*Math.sign(Math.sin(u*38)))}
function kostra(a,x,y,fl,k){if(!ok(IMG.kost))return;const q=KOS[a==='stoji'?8:Math.floor((((S.p.wd/360)%1+1)%1)*8)%8],m=.97;tg.setTransform(1,0,0,1,0,0);tg.globalCompositeOperation='source-over';tg.clearRect(0,0,600,600);tg.save();tg.translate(300,580);if(fl)tg.scale(-1,1);tg.drawImage(IMG.kost,q[0],q[1],q[2],q[3],q[4]*m,q[5]*m,q[2]*m,q[3]*m);tg.restore();duchFarba();const o=g.globalAlpha;g.globalAlpha=o*k;g.drawImage(TC,x-300,y-580);g.globalAlpha=o;if(!S.seen.kos&&k>.6&&!S.msg){S.seen.kos=1;say('Čo to bolo? Videl som svoje kosti!',3)}}
"""+"function litSprite(set,key,x,y,flip,k){DUCH=set==='boy';set=setOf")
d.v("  g.drawImage(TC,x-ox,y-oy)}\nfunction shadow","  if(DUCH){duchFarba();duchZiara(x,y)}g.drawImage(TC,x-ox,y-oy)}\nfunction shadow")
d.v("pohyb(tg,s,a,i,PMR[s]);tg.restore();tonuj(x,y);return true}","pohyb(tg,s,a,i,PMR[s]);tg.restore();DUCH=s==='torl'||s==='torp';const kk=s==='torl'&&/^(chodza|beh|stoji)$/.test(a)?kostK():0,o=g.globalAlpha;if(kk)g.globalAlpha=o*(1-.85*kk);tonuj(x,y);g.globalAlpha=o;if(kk)kostra(a,x,y,fl,kk);return true}")
d.w()
# ---------- úvodné karty domov
d=F('atlas.js')
d.v("Otcove hodiny stoja. A Ela sa stratila v zrkadle.","Otcove hodiny stoja. A čierny tieň odvliekol Elu do zrkadla.")
d.v("Za zrkadlom je zima. Niekde v tme šteká malý pes.","Za zrkadlom je zima. Čierna stopa vedie do zamrznutého domu.")
d.w()
# ---------- slovník
d=F('jazyk.js')
def riadok(stara,sk,en,de):
    i=d.t.index("['"+stara+"'");j=d.t.index('\n',i);assert d.t.count("['"+stara+"'")==1,stara;d.t=d.t[:i]+f"['{sk}','{en}','{de}'],"+d.t[j:]
riadok('Otcove hodiny stoja. A Ela sa stratila v zrkadle.','Otcove hodiny stoja. A čierny tieň odvliekol Elu do zrkadla.','Dad’s clock has stopped. And a black shadow dragged Ela into the mirror.','Papas Uhr steht still. Und ein schwarzer Schatten hat Ela in den Spiegel gezerrt.')
riadok('Za zrkadlom je zima. Niekde v tme šteká malý pes.','Za zrkadlom je zima. Čierna stopa vedie do zamrznutého domu.','It is cold beyond the mirror. A black trail leads to a frozen house.','Hinter dem Spiegel ist es kalt. Eine schwarze Spur führt zu einem gefrorenen Haus.')
riadok('Tadiaľto som prišiel. Ďalej za Elou ma pustí až o polnoci.','Stopa mizne v zrkadle. Pustí ma až o polnoci.','The trail vanishes into the mirror. It won’t let me through until midnight.','Die Spur verschwindet im Spiegel. Er lässt mich erst um Mitternacht durch.')
riadok('Mám všetkých šesť! Mesiac bude zas celý.','Mám všetkých šesť! Bez nich bude Tieň slabší.','I’ve got all six! Without them the Shadow will be weaker.','Ich habe alle sechs! Ohne sie wird der Schatten schwächer.')
riadok('Musíme nájsť Elu… skôr, než si Mesiac vezme aj ju.','Tam je! Nesie ju k škole. Fifo, ideme!','There she is! It’s taking her to the school. Fifo, let’s go!','Da ist sie! Er bringt sie zur Schule. Fifo, los!')
riadok('Vchodové dvere sú zamknuté na ťažkú visiacu zámku a v škárach je námraza. Vonku je len sneh a ticho… Bez Ely odtiaľto neodídem.','Som duch, ale tento dom ma drží. Bez Ely neodídem.','I’m a ghost, but this house holds me. I won’t leave without Ela.','Ich bin ein Geist, aber dieses Haus hält mich fest. Ohne Ela gehe ich nicht.')
N=[('Zrkadlo zo mňa spravilo ducha!','The mirror turned me into a ghost!','Der Spiegel hat mich in einen Geist verwandelt!'),
('Čo to bolo? Videl som svoje kosti!','What was that? I saw my own bones!','Was war das? Ich habe meine Knochen gesehen!'),
('Čierna stopa… Niečo tadiaľto vlieklo Elu.','A black trail… Something dragged Ela this way.','Eine schwarze Spur… Etwas hat Ela hier entlanggezerrt.'),
('zdvihnúť gombík','pick up the button','den Knopf aufheben'),
('Gombík z Elinej košieľky. Bránila sa.','A button from Ela’s nightgown. She fought back.','Ein Knopf von Elas Nachthemd. Sie hat sich gewehrt.'),
('Ela! Pusti ju!','Ela! Let her go!','Ela! Lass sie los!'),
('Tá istá čierna stopa. Tieň tu bol.','The same black trail. The Shadow was here.','Dieselbe schwarze Spur. Der Schatten war hier.'),
('Elina dlaň. Je blízko.','Ela’s hand. She is close.','Elas Hand. Sie ist ganz nah.'),
('Tadiaľto s ňou preletel. Preto je okno rozbité.','It flew through here with her. That’s why the window is broken.','Hier ist er mit ihr hindurchgeflogen. Darum ist das Fenster zerbrochen.'),
('Fifo mu odtrhol kus plášťa! Bránil Elu.','Fifo tore off a piece of its cloak! He was protecting Ela.','Fifo hat ihm ein Stück vom Umhang abgerissen! Er hat Ela beschützt.')]
i=d.t.index("// ===== Dom 1: vety =====")
i=d.t.index('\n',i)+1
d.t=d.t[:i]+'// Tieň Mesiaca, Domy 1 a 2 (30. 12.)\n'+''.join(f"['{a}','{b}','{c}'],\n" for a,b,c in N)+d.t[i:]
d.v("const NAHRANE='j=2615n';","const NAHRANE='j=2615q';")
d.w()
