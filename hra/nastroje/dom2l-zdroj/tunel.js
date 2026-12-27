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
