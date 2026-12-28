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
// farebné svetlo Mesiaca cez hotové okno na Tora
// svetlo z filmu: zvrchu dopadá modrý lúč, na dlážke leží farebný odraz mozaiky a okolo Tora sa točí stuha svetla
const ODR=document.createElement('canvas');ODR.width=132;ODR.height=210;let odrOk=0;
function drawLuc(){if(!(S.luc>0))return;const a=Math.min(1,S.luc/2)*(.88+.08*Math.sin(S.t*2)),I=IMG.vitraz;if(!ok(I))return;
  if(!odrOk){const c=ODR.getContext('2d');c.filter='blur(3px) saturate(1.5) brightness(1.25)';c.drawImage(I,0,0,132,210);odrOk=1}
  g.save();g.globalCompositeOperation='lighter';
  g.globalAlpha=.3*a;const w=VIT.h*IMG.ram.naturalWidth/IMG.ram.naturalHeight,gx=VIT.x-w/2+RO[0]*w,gy=VIT.y-VIT.h+RO[1]*VIT.h,gw=(RO[2]-RO[0])*w;g.drawImage(I,gx,gy,gw,gw*AS);
  g.globalAlpha=.62*a;g.save();g.transform(1,0,.9,.105,VIT.x-gw/2+70,FY(3)-3);g.drawImage(ODR,0,0,gw,gw*AS*.62);g.restore();
  {const x0=gx+gw*.97,y0=gy+gw*.62,gr=g.createLinearGradient(x0,y0,LUCX,FY(3));gr.addColorStop(0,'rgba(170,200,255,.3)');gr.addColorStop(1,'rgba(150,140,255,.05)');g.globalAlpha=a;g.fillStyle=gr;for(let i=0;i<3;i++){g.beginPath();g.moveTo(x0,y0-52+i*34);g.lineTo(x0,y0-24+i*34);g.lineTo(LUCX-52+i*44,FY(3)+6);g.lineTo(LUCX-84+i*44,FY(3)+6);g.fill()}}
  g.restore();lucM(.95*a)}
// stuha: zadná polovica závitov ide za Tora, predná pred neho
function stuha(x,y,sv,pred){if(sv<=.02)return;const t=S.t,N=60,Z=3.1;g.save();g.globalCompositeOperation='lighter';g.lineCap='round';for(const [dw,al,o] of [[15,.16,0],[7,.38,0],[2.4,.9,0],[4,.3,.5]])for(let i=0;i<N;i++){const u=i/N,f=q=>{const A=q*Z*6.283-t*4.2+o,r=(84+14*Math.sin(q*5+t))*(.8+.2*sv);return [x+Math.cos(A)*r,y-8-q*222+Math.sin(A)*27,Math.sin(A)]},p=f(u),n=f(u+1.15/N);if(p[2]>0!==pred)continue;const k=Math.sin(u*Math.PI)**.6*sv*(.75+.25*Math.sin(u*20-t*6));g.globalAlpha=al*k;g.strokeStyle='hsl('+(205+75*(.5+.5*Math.sin(u*9+t*1.5)))+',95%,72%)';g.lineWidth=dw*(.5+.5*Math.sin(u*Math.PI))*(pred?1:.75);g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(n[0],n[1]);g.stroke()}g.restore()}
// mesačný lúč cez sklenenú strechu: za Torom silný, pred ním len jemný závoj
function lucM(a){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=a;g.translate(LUCX,FY(3)+12);pohyb(g,'luc','luc',S.t*9%12,PMR.luc);g.restore()}
const LUCX=1776;
function kOknu(){const n=glaN();const K=sn.bind(0,'spic'),ide=n>=6&&lit(PEC)&&B.st!=='lad';actAt(VIT.x+4,false,PP(ide?[{ks:K(1,2,3,4),d:.6},{ks:K(5,6,7),d:.35},{ks:K(8,9,10,10),d:.8,on:()=>sfx('mirror',.25,1.4)},{ks:K(11,12),d:.35}]:[{ks:K(1,11,11,11,12),d:1}]),()=>{if(n<6){say(n?'Ešte '+(n>1?'chýbajú nejaké':'jedno nestačí, chýbajú aj ďalšie')+' sklíčka. Niekde sa zakotúľali…':'Rám bez skla. Sklíčka sa museli rozkotúľať po celom dome…',4.5);return}if(lit(PEC)&&B.st==='lad'){say('Počkaj… Najprv k Fifovi, je ešte v ľade. Teraz by to už šlo.',4.5);return}if(!lit(PEC)){say('Rám je celý primrznutý. Kým bude v dome zima, nič do neho nevložím.',4.5);return}otvorPz()})}

// ===== obrazovka skladania: ťuk = otočiť, potiahnuť = vložiť; klávesy ◀ ▶ vybrať, ▲ otočiť, ▼ vložiť =====
const PQ=350,TOU=v=>{for(const i of ['touch','touch2'])document.getElementById(i).style.display=v};
function otvorPz(){pripravFilm();const r=[1,2,3,3,1,2],o=[4,0,5,2,3,1];S.pz={t:0,sel:0,done:0,zle:0,g:null,k:o.map((i,j)=>({i,r:r[i],a:r[i],home:j,in:0,w:0,s:.66}))};S.msg=null;TOU('none');for(const q of S.pz.k){[q.x,q.y]=pzHome(q)}sfx('memory',.35)}
function zavriPz(){S.pz=null;TOU('')}
const pzO=()=>{const I=IMG.ram,h=PQ*AS/(RO[3]-RO[1]),w=h*I.naturalWidth/I.naturalHeight;return {h,w,x:VW/2-PQ/2,y:12+RO[1]*h,W:(RO[2]-RO[0])*w}};
const pzHome=q=>{const j=q.home,L=j<3,d=Math.min(VW/2-120,PQ/2+215);return [VW/2+(L?-d:d),150+(j%3)*212]},pzCiel=q=>{const o=pzO();return [o.x+VC[q.i][0]*PQ,o.y+VC[q.i][1]*PQ]};
function pzOtoc(q){if(q.in)return;q.r=(q.r+1)%4;sfx('s-place',.25,1.5)}
function pzVloz(q){if(q.in)return;if(q.r!==0){q.w=.45;S.pz.zle++;sfx('s-wrong',.22);return}q.in=1;sfx('mirror',.35,1.25);const z=S.pz;if(z.k.every(v=>v.in)){z.done=.01;z.olej=3+(z.zle===0?2:z.zle<3?1:0);olejDaj(z.olej+(S.olS||0));sfx('secret',.5)}else z.sel=z.k.findIndex(v=>!v.in)}
function updPz(dt){const z=S.pz;z.t+=dt;if(pressed.X){zavriPz();return}const zv=z.k.map((q,i)=>i).filter(i=>!z.k[i].in);if(zv.length&&!z.g){const n=zv.indexOf(z.sel);if(pressed.R)z.sel=zv[(n+1)%zv.length];if(pressed.L)z.sel=zv[(n+zv.length-1)%zv.length];if(pressed.U)pzOtoc(z.k[z.sel]);if(pressed.D)pzVloz(z.k[z.sel])}
  for(const q of z.k){let d=((q.r-q.a)%4+6)%4-2;q.a+=d*Math.min(1,dt*13);q.w=Math.max(0,q.w-dt);const T=q.in?pzCiel(q):z.g&&z.g.q===q?[z.g.x,z.g.y]:pzHome(q),k=Math.min(1,dt*(z.g&&z.g.q===q?30:10));q.x+=(T[0]-q.x)*k;q.y+=(T[1]-q.y)*k;q.s+=((q.in||z.g&&z.g.q===q&&z.g.m?1:.66)-q.s)*k}
  if(z.done){z.done+=dt;if(z.done>3.2){zavriPz();hotovoVitraz()}}}
function hotovoVitraz(){S.vitr=1;S.luc=.01;S.p.face=1;sfx('memory',.5);const p=S.p,x0=p.x,y=FY(3),D=Math.abs(LUCX-x0),st=(d,k,o={})=>({d,f:()=>({k,x:LUCX,y,sc:1,fl:true}),...o});
  playAct([{d:3,on:()=>say('Posledné sklíčko… Ela, vidím ťa!',3.4),f:()=>({k:'tor-stoji-1',x:x0,y,sc:1,fl:false})},{d:D/260,f:u=>({k:'tor-chodza-'+(1+Math.floor(u*D/22)%16),x:lerp(x0,LUCX,u),y,sc:1,fl:false})},st(2.6,'tor-stoji-1',{on:()=>say('To svetlo… je také krásne.',4.5)}),{d:4.6,on:()=>sfx('ice',.4,.7),f:u=>({k:'premena',n:1+Math.floor(u*31.99),x:LUCX,y,sc:1,fl:false,sv:Math.sin(u*Math.PI)})},{d:4,on:()=>say('Moje ruky… Mesiac ma začaroval!',3.8),f:()=>({k:'premena',n:32,x:LUCX,y,sc:1,fl:false,sv:0})},{d:5,on:()=>say('Vzal mi moje telo. Ale Elu mu nenechám.',4.6),f:u=>({k:'premena',n:32,x:LUCX,y,sc:1,fl:false,sv:0,blk:clamp((u-.72)/.28,0,1)})}],()=>{S.kon=.01});S.act.pribeh=1}
{const xy=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width*VW,(e.clientY-r.top)/r.height*VH]},hit=(x,y)=>{const z=S.pz;let b=null,bd=1e9;for(const q of z.k){if(q.in)continue;const d=Math.hypot(q.x-x,q.y-y);if(d<PQ*.27&&d<bd){b=q;bd=d}}return b};
  cv.addEventListener('pointerdown',e=>{if(S.kon>0){if(FILM&&!FILM.koniec){if(FILM.t>1.2&&filmPreskoc(...xy(e)))koniecFilmu()}else if(S.kon>2.5)LUMI2HUB.go(3);return}const z=S.pz;if(!z||z.done)return;const [x,y]=xy(e);if(Math.hypot(x-46,y-46)<38){zavriPz();return}const q=hit(x,y);if(!q)return;z.sel=z.k.indexOf(q);z.g={q,x:q.x,y:q.y,dx:q.x-x,dy:q.y-y,sx:x,sy:y,m:0};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
  cv.addEventListener('pointermove',e=>{const z=S.pz;if(!z||!z.g)return;const [x,y]=xy(e),G=z.g;if(!G.m&&Math.hypot(x-G.sx,y-G.sy)>12)G.m=1;if(G.m){G.x=x+G.dx;G.y=y+G.dy}});
  const up=()=>{const z=S.pz;if(!z||!z.g)return;const G=z.g;z.g=null;if(!G.m){pzOtoc(G.q);return}const c=pzCiel(G.q);if(Math.hypot(G.x-c[0],G.y-c[1])<85)pzVloz(G.q)};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',()=>{if(S.pz)S.pz.g=null})}
function drawPz(){const z=S.pz,o=pzO(),t=z.t,a=ease(clamp(t/.5,0,1));g.save();g.globalAlpha=a;g.fillStyle='rgba(6,8,20,.86)';g.fillRect(0,0,VW,VH);const D=clamp(z.done/1.2,0,1);
  {const R=PQ*(1.05+.25*D),gr=g.createRadialGradient(VW/2,VH/2,0,VW/2,VH/2,R);gr.addColorStop(0,'rgba(150,185,255,'+(.2+.35*D)+')');gr.addColorStop(1,'rgba(120,160,255,0)');g.fillStyle=gr;g.fillRect(0,0,VW,VH)}
  g.fillStyle='rgba(120,150,220,.16)';cesta(OBLUK,o.x,o.y,PQ);g.fill();g.lineJoin='round';g.strokeStyle='rgba(20,16,26,.95)';g.lineWidth=5;for(const P of VB){cesta(P,o.x,o.y,PQ);g.stroke()}
  for(const q of z.k)if(q.in)sklo(q.i,q.x,q.y,PQ*q.s,q.a*Math.PI/2);
  g.drawImage(IMG.ram,o.x-RO[0]*o.w,o.y-RO[1]*o.h,o.w,o.h);
  if(D>0){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=a*.35*D*(.8+.2*Math.sin(t*3));g.drawImage(IMG.vitraz,o.x,o.y,PQ,PQ*AS);g.restore()}
  z.k.forEach((q,i)=>{if(q.in||z.g&&z.g.q===q)return;const s=i===z.sel;if(s){const gr=g.createRadialGradient(q.x,q.y,20,q.x,q.y,125);gr.addColorStop(0,'rgba(255,205,110,.42)');gr.addColorStop(1,'rgba(255,190,90,0)');g.fillStyle=gr;g.fillRect(q.x-125,q.y-125,250,250)}sklo(q.i,q.x+(q.w>0?Math.sin(q.w*42)*9:0),q.y,PQ*q.s,q.a*Math.PI/2)});
  if(z.g)sklo(z.g.q.i,z.g.q.x,z.g.q.y,PQ*z.g.q.s,z.g.q.a*Math.PI/2);
  g.textAlign='center';g.fillStyle='rgba(243,233,210,.9)';g.font='600 21px "EB Garamond",serif';if(!z.done)g.fillText(MOB?'Ťukni a sklíčko sa otočí. Potiahni ho do okna.':'◀ ▶ vybrať   ▲ otočiť   ▼ vložiť   alebo myšou: klik otočí, potiahnutie vloží',VW/2,VH-16);else{const T=olejText(z.olej);g.save();g.globalAlpha=a*clamp((z.done-.5)*3,0,1);g.font='700 26px "EB Garamond",serif';const w=g.measureText(T).width+84;g.fillStyle='rgba(10,8,20,.82)';g.beginPath();g.roundRect(VW/2-w/2,VH-68,w,54,27);g.fill();vec('lampa',VW/2-w/2+34,VH-20,44);g.fillStyle='#ffdf9a';g.fillText(T,VW/2+22,VH-33);g.restore()}
  g.fillStyle='rgba(10,8,20,.7)';g.beginPath();g.arc(46,46,26,0,7);g.fill();g.fillStyle='#f3e9d2';g.font='600 26px "EB Garamond",serif';g.fillText('✕',46,55);g.restore()}
function drawKon(){const a=clamp(S.kon/1.2,0,1);g.fillStyle='#03040c';g.fillRect(0,0,VW,VH);g.save();g.globalAlpha=a;const h=370,R=IMG.ram,w=h*R.naturalWidth/R.naturalHeight,X=VW/2-w/2,Y=62;g.drawImage(IMG.vitraz,X+RO[0]*w,Y+RO[1]*h,(RO[2]-RO[0])*w,(RO[3]-RO[1])*h);g.drawImage(R,X,Y,w,h);g.textAlign='center';g.fillStyle='#f3e9d2';g.font='600 34px "EB Garamond",serif';g.fillText('Dom lekárnika je opäť teplý.',VW/2,476);g.font='600 22px "EB Garamond",serif';g.fillStyle='rgba(243,233,210,.75)';g.fillText(SHARDS.filter(q=>q.got).length+' / 6 úlomkov Mesiaca'+(S.kon>2.5?'   ·   ▼ ďalej do školy':''),VW/2,524);g.restore()}
