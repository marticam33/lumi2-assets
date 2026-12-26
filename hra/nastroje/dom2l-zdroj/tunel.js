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
