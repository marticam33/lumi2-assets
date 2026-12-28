// ===== minihra Poskladaj zvon: najprv diely v správnom poradí, potom lano cez kladky =====
const ZX=5,ZY=3,DIELY=[['zvon-cap','čap'],['zvon-srdce','srdce'],['zvon-lano','lano']];
// dielik lana: k 0 = rovný, 1 = ohyb; r = otočenie po 90°. Vývody: 0 hore, 1 vpravo, 2 dole, 3 vľavo
const vyvod=d=>d.k?[d.r%4,(d.r+1)%4]:[d.r%4,(d.r+2)%4];
function zvonPole(){const cesta=[],bol=new Set();let x=2,y=0;const start=[x,y];
  const ist=(x,y)=>{cesta.push([x,y]);bol.add(x+','+y);if(y===ZY-1&&cesta.length>=9)return true;for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]].sort(()=>Math.random()-.5)){const X=x+a,Y=y+b;if(X<0||Y<0||X>=ZX||Y>=ZY||bol.has(X+','+Y))continue;if(ist(X,Y))return true}cesta.pop();bol.delete(x+','+y);return false};
  if(!ist(...start))return zvonPole();const P=[];for(let j=0;j<ZY;j++)for(let i=0;i<ZX;i++)P.push({k:Math.random()<.6?1:0,r:Math.random()*4|0});
  const sm=(a,b)=>b[0]>a[0]?1:b[0]<a[0]?3:b[1]>a[1]?2:0;cesta.forEach((c,i)=>{const od=i?sm(c,cesta[i-1]):0,kam=i<cesta.length-1?sm(c,cesta[i+1]):2,d=P[c[1]*ZX+c[0]];d.k=(od+kam)%2?1:0;let r=0;for(;r<4;r++){const v=vyvod({k:d.k,r});if(v.includes(od)&&v.includes(kam))break}d.spr=r;d.r=(r+1+(Math.random()*3|0))%4});
  return {P,vx:cesta[cesta.length-1][0]}}
function otvorZvon(){const p=zvonPole();S.mini={k:'zvon',f:0,t:0,mam:[],sel:0,cur:[2,0],P:p.P,vx:p.vx,tah:0,zle:0,a:p.P.map(q=>q.r)};sfx('s-place',.4)}
// kam až je lano napojené zhora
function lanoVedie(m){const on=new Set();let x=2,y=0,od=0;for(let n=0;n<ZX*ZY;n++){const i=y*ZX+x,v=vyvod(m.P[i]);if(!v.includes(od))return {on,ok:false};on.add(i);const k=v[0]===od?v[1]:v[0];if(k===2&&y===ZY-1)return {on,ok:x===m.vx};x+=k===1?1:k===3?-1:0;y+=k===2?1:k===0?-1:0;if(x<0||y<0||x>=ZX||y>=ZY||on.has(y*ZX+x))return {on,ok:false};od=(k+2)%4}return {on,ok:false}}
const zdX=i=>VW/2-300+i*300,ZDY=560,PZ=112,pzX=i=>VW/2+(i-ZX/2+.5)*PZ,pzY=j=>270+j*PZ;
function vlozDiel(i){const m=S.mini;if(m.mam.includes(i))return;if(i===m.mam.length){m.mam.push(i);sfx('lever',.4,1+.1*i);if(m.mam.length===3){m.f=1;m.t=0;sfx('squeak',.3)}}else{m.zle=.5;m.zi=i;sfx('s-wrong',.4)}}
function otocLano(i,j){const m=S.mini,d=m.P[j*ZX+i];d.r=(d.r+1)%4;m.tah++;sfx('s-place',.25,1.5);if(lanoVedie(m).ok){m.f=2;m.t=0;sfx('secret',.5)}}
function updZvon(dt){const m=S.mini;m.t+=dt;m.zle=Math.max(0,m.zle-dt);m.P.forEach((d,i)=>{let r=d.r;while(r<m.a[i]-.01)r+=4;m.a[i]=Math.min(r,m.a[i]+dt*9)});if(pressed.X&&m.f<2){S.mini=null;return}
  if(m.f===0){if(pressed.R)m.sel=(m.sel+1)%3;if(pressed.L)m.sel=(m.sel+2)%3;if(pressed.D&&m.t>.3)vlozDiel(m.sel);if(KLIK)for(let i=0;i<3;i++)if(Math.abs(KLIK[0]-zdX(i))<115&&Math.abs(KLIK[1]-ZDY)<95){m.sel=i;vlozDiel(i);break}}
  else if(m.f===1){const c=m.cur;if(pressed.R)c[0]=(c[0]+1)%ZX;if(pressed.L)c[0]=(c[0]+ZX-1)%ZX;if(pressed.U)c[1]=(c[1]+ZY-1)%ZY;if(pressed.J)otocLano(...c);else if(pressed.D&&m.t>.3)otocLano(...c);
    if(KLIK){const i=Math.round((KLIK[0]-VW/2)/PZ+ZX/2-.5),j=Math.round((KLIK[1]-270)/PZ);if(i>=0&&j>=0&&i<ZX&&j<ZY){m.cur=[i,j];otocLano(i,j)}}}
  else if(m.t>1.5){olejDaj('zv',m.tah<=16?3:m.tah<=30?2:1);S.mini=null;zazvon()}}
function pozadie(a){g.fillStyle='rgba(8,7,16,'+.9*a+')';g.fillRect(0,0,VW,VH);const q=g.createRadialGradient(VW/2,340,60,VW/2,340,620);q.addColorStop(0,'rgba(120,78,36,'+.4*a+')');q.addColorStop(1,'rgba(20,12,20,0)');g.fillStyle=q;g.fillRect(0,0,VW,VH)}
function pilulka(t,x,y,f='600 24px',c='#f3e9d2',mw=VW-40){g.save();g.font=f+' "EB Garamond",serif';g.textAlign='center';const w=Math.min(mw,g.measureText(t).width+44);g.fillStyle='rgba(10,8,22,.8)';g.beginPath();g.roundRect(x-w/2,y-24,w,46,23);g.fill();g.fillStyle=c;g.fillText(t,x,y+7,w-28);g.restore()}
function lanoCiara(p,w){g.lineCap='round';g.lineJoin='round';for(const [c,l,d] of [['rgba(0,0,0,.5)',w+6],['#8a5f2c',w],['#c79a55',w*.55],['rgba(70,42,14,.7)',w*.7,[4,9]]]){g.strokeStyle=c;g.lineWidth=l;g.setLineDash(d||[]);g.stroke(p)}g.setLineDash([])}
function doska(x,y,s,on){g.save();g.translate(x,y);const q=g.createLinearGradient(-s,-s,s,s);q.addColorStop(0,on?'#6b4a2a':'#4a3422');q.addColorStop(1,on?'#472e19':'#2e2016');g.fillStyle=q;g.beginPath();g.roundRect(-s,-s,2*s,2*s,10);g.fill();g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=2;for(const u of [-.45,0,.45]){g.beginPath();g.moveTo(-s+6,u*s);g.quadraticCurveTo(0,u*s+5,s-6,u*s-2);g.stroke()}g.strokeStyle=on?'rgba(255,205,120,.6)':'rgba(0,0,0,.5)';g.beginPath();g.roundRect(-s,-s,2*s,2*s,10);g.stroke();g.restore()}
function drawZvon(){const m=S.mini,a=clamp(m.t*4,0,1);if(m.f===0){pozadie(1);const I=IMG.zvon;g.save();g.translate(VW/2,96);g.rotate(Math.sin(m.zle*30)*m.zle*.06);if(ok(I))g.drawImage(I,-135,0,270,309);m.mam.forEach(i=>{if(i===0)vec('zvon-cap',0,52,.7);if(i===1)vec('zvon-srdce',0,348,1.1)});g.restore();
    DIELY.forEach(([k,n],i)=>{if(m.mam.includes(i))return;const x=zdX(i)+(m.zle&&m.zi===i?Math.sin(m.zle*50)*9:0);doska(x,ZDY,84,m.sel===i);vec(k,x,ZDY+52,1.05);g.font='600 22px "EB Garamond",serif';g.textAlign='center';g.fillStyle='#f3e9d2';g.fillText(n,x,ZDY+76)});pilulka('Čo drží zvon? Čo doň udiera? Čím sa ťahá?',VW/2,34);pilulka(MOB?'Ťukni na diel.':'◀ ▶ vybrať   ▼ vložiť',VW/2,VH-30,'600 21px');return}
  pozadie(1);const v=lanoVedie(m);const c=new Path2D();c.moveTo(pzX(2),110);c.lineTo(pzX(2),270-PZ/2);lanoCiara(c,14);const I=IMG.zvon;if(ok(I))g.drawImage(I,pzX(2)-58,8,116,133);
  const d=new Path2D();d.moveTo(pzX(m.vx),270+PZ*(ZY-.5));d.lineTo(pzX(m.vx),VH-66);lanoCiara(d,14);vec('ruka',pzX(m.vx),VH-52,.8);
  for(let j=0;j<ZY;j++)for(let i=0;i<ZX;i++){const n=j*ZX+i,q=m.P[n],x=pzX(i),y=pzY(j),on=v.on.has(n),h=PZ/2;doska(x,y,h-3,on);g.save();g.translate(x,y);g.rotate(m.a[n]*Math.PI/2);if(!on)g.globalAlpha=.72;const p=new Path2D();if(q.k){p.moveTo(0,-h+3);p.quadraticCurveTo(0,0,h-3,0)}else{p.moveTo(0,-h+3);p.lineTo(0,h-3)}lanoCiara(p,14);
      if(q.k){g.globalAlpha=1;g.fillStyle='#20160e';g.beginPath();g.arc(17,-17,15,0,7);g.fill();g.fillStyle='#a57b38';g.beginPath();g.arc(17,-17,11,0,7);g.fill();g.fillStyle='#3a2612';g.beginPath();g.arc(17,-17,4,0,7);g.fill()}g.restore();
      if(!MOB&&m.cur[0]===i&&m.cur[1]===j&&m.f===1){g.strokeStyle='#ffe3a3';g.lineWidth=4;g.beginPath();g.roundRect(x-h+3,y-h+3,PZ-6,PZ-6,10);g.stroke()}}
  if(m.f===1)pilulka(MOB?'Ťukni na kladku a otočí sa. Doveď lano dole.':'Doveď lano dole.   Šípky ◀ ▶ ▲ vybrať   ▼ otočiť',VW/2,VH-26,'600 21px');else pilulka('Drží!',VW/2,VH-26,'700 26px','#ffdf9a')}
// ===== puzzle po dome: roztrhaná triedna fotografia =====
const FX=4,FY_=3,FW=704,FH=396,CW=FW/FX,CH=FH/FY_;
function trh(ax,ay,bx,by,s){const P=[];let h=s*9301+7;const r=()=>(h=(h*1103515245+12345)&0x7fffffff)/0x7fffffff;for(let i=1;i<9;i++){const u=i/9;P.push([lerp(ax,bx,u)+(ax===bx?(r()-.5)*15:0),lerp(ay,by,u)+(ay===by?(r()-.5)*15:0)])}return P}
function kusok(i,j){const x=i*CW,y=j*CH,p=new Path2D(),h=(a,b,c,d,s,o)=>{const T=o?[]:trh(a,b,c,d,s);return T},H=(i,j)=>h(i*CW,j*CH,(i+1)*CW,j*CH,100+j*10+i,j===0||j===FY_),V=(i,j)=>h(i*CW,j*CH,i*CW,(j+1)*CH,200+j*10+i,i===0||i===FX);
  p.moveTo(x,y);H(i,j).forEach(q=>p.lineTo(...q));p.lineTo(x+CW,y);V(i+1,j).forEach(q=>p.lineTo(...q));p.lineTo(x+CW,y+CH);H(i,j+1).reverse().forEach(q=>p.lineTo(...q));p.lineTo(x,y+CH);V(i,j).reverse().forEach(q=>p.lineTo(...q));p.closePath();return p}
const KUSY=[];for(let j=0;j<FY_;j++)for(let i=0;i<FX;i++)KUSY.push({i,j,p:kusok(i,j)});
const f0x=()=>VW/2-FW/2,f0y=()=>96;
function otvorFoto(){S.mini={k:'foto',t:0,drz:-1,kur:[0,0],sel:0,hot:0,tah:0,K:KUSY.map((q,n)=>({n,x:0,y:0,r:rnd(-.35,.35),in:0}))};const m=S.mini,o=[...m.K.keys()].sort(()=>Math.random()-.5),kr=(VW-FW)/2;
  // roztrúsené okolo rámu: na úzkej obrazovke aj pod ním
  o.forEach((n,z)=>{const k=m.K[n],s=z%2?1:-1,u=z>>1;if(kr>150){k.x=VW/2+s*(FW/2+Math.min(kr*.5,118)+(u%2?16:-16));k.y=130+u*88}else{k.x=70+z*(VW-140)/11;k.y=VH-120+(z%2?34:-24)}});cv.style.touchAction='none'}
let TAH=null;const bod=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width*VW,(e.clientY-r.top)/r.height*VH]};
cv.addEventListener('pointerdown',e=>{const m=S.mini;if(!m||m.k!=='foto'||m.hot)return;const [x,y]=bod(e);let b=-1,d=95;m.K.forEach((k,n)=>{if(k.in)return;const q=Math.hypot(k.x-x,(k.y-y)*1.2);if(q<d){d=q;b=n}});if(b>=0){TAH={n:b,dx:m.K[b].x-x,dy:m.K[b].y-y};m.sel=b;m.drz=-1;m.K[b].r=0;sfx('s-place',.2,1.6);try{cv.setPointerCapture(e.pointerId)}catch(x){}}});
cv.addEventListener('pointermove',e=>{const m=S.mini;if(!TAH||!m||m.k!=='foto')return;const [x,y]=bod(e);m.K[TAH.n].x=x+TAH.dx;m.K[TAH.n].y=y+TAH.dy});
for(const ev of ['pointerup','pointercancel'])cv.addEventListener(ev,()=>{const m=S.mini;if(!TAH||!m||m.k!=='foto'){TAH=null;return}const k=m.K[TAH.n];TAH=null;pust(k)});
const ciK=k=>[f0x()+(KUSY[k.n].i+.5)*CW,f0y()+(KUSY[k.n].j+.5)*CH];
function pust(k){const m=S.mini,[cx,cy]=ciK(k);m.tah++;if(Math.hypot(k.x-cx,k.y-cy)<54){k.x=cx;k.y=cy;k.r=0;k.in=1;sfx('pick',.5,1.1);if(m.K.every(q=>q.in)){m.hot=.01;sfx('memory',.6);olejDaj('fo',(m.tah<=16?2:1)+(S.q.fo.length===6?1:0))}}else if(k.x>f0x()&&k.x<f0x()+FW&&k.y>f0y()&&k.y<f0y()+FH)sfx('s-wrong',.25);const z=m.K.find(q=>!q.in);if(z&&m.K[m.sel].in)m.sel=z.n}
function updFoto(dt){const m=S.mini;m.t+=dt;if(m.hot){m.hot+=dt;if(m.hot>3&&(pressed.D||pressed.U||KLIK)||m.hot>9){S.mini=null;S.kon=.01;LUMI2HUB.done(3);POS.hotovo()}return}if(pressed.X){m.K.forEach(k=>{[k.x,k.y]=ciK(k);k.r=0;k.in=1});m.hot=.01;return}
  // klávesnica: ◀ ▶ vyberie kúsok, ▼ ho zdvihne, šípky posúvajú po okienkach, ▼ položí
  if(m.drz<0){const v=m.K.filter(k=>!k.in).map(k=>k.n),n=v.indexOf(m.sel);if(pressed.R)m.sel=v[(n+1)%v.length];if(pressed.L)m.sel=v[(n+v.length-1)%v.length];if(pressed.D&&m.t>.4){m.drz=m.sel;m.K[m.drz].r=0;m.dx=[m.K[m.drz].x,m.K[m.drz].y]}}
  else{const c=m.kur,k=m.K[m.drz];if(pressed.R)c[0]=(c[0]+1)%FX;if(pressed.L)c[0]=(c[0]+FX-1)%FX;if(pressed.U)c[1]=(c[1]+FY_-1)%FY_;const tx=f0x()+(c[0]+.5)*CW,ty=f0y()+(c[1]+.5)*CH-10;k.x=lerp(k.x,tx,1-Math.exp(-dt*16));k.y=lerp(k.y,ty,1-Math.exp(-dt*16));if(pressed.D){k.x=tx;k.y=ty+10;m.drz=-1;pust(k);if(!k.in)[k.x,k.y]=m.dx}}}
function drawFoto(){const m=S.mini;pozadie(1);const x0=f0x(),y0=f0y(),I=IMG.foto;g.save();g.translate(x0,y0);g.fillStyle='rgba(20,13,9,.75)';g.fillRect(-10,-10,FW+20,FH+20);g.strokeStyle='#5b3d22';g.lineWidth=12;g.strokeRect(-10,-10,FW+20,FH+20);g.strokeStyle='rgba(243,233,210,.12)';g.lineWidth=2;for(const q of KUSY)g.stroke(q.p);g.restore();
  const v=[...m.K].sort((a,b)=>b.in-a.in||(a.n===m.sel)-(b.n===m.sel));for(const k of v){const q=KUSY[k.n];g.save();g.translate(k.x,k.y);g.rotate(k.r);const s=k.in||k.n===m.drz||TAH&&TAH.n===k.n?1:.8;g.scale(s,s);g.translate(-(q.i+.5)*CW,-(q.j+.5)*CH);if(!k.in){g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=14;g.shadowOffsetY=6;g.fillStyle='#e9dcc0';g.fill(q.p);g.shadowColor='transparent'}g.save();g.clip(q.p);if(ok(I))g.drawImage(I,0,0,FW,FH);g.restore();if(!m.hot){g.strokeStyle=!k.in&&k.n===m.sel&&!MOB?'#ffe3a3':'rgba(240,226,196,.75)';g.lineWidth=!k.in&&k.n===m.sel&&!MOB?4:1.5;g.stroke(q.p)}g.restore()}
  if(m.hot){const x=x0+FW*.4795,y=y0+FH*.505,a=clamp(m.hot-.4,0,1);svetlo(x,y,90+8*Math.sin(m.hot*3),'160,205,255',.5*a);g.globalAlpha=clamp(m.hot-.8,0,1);pilulka('Ela tu tvár nemá. Niekto ju z fotky vypálil.',VW/2,VH-150,'600 28px');pilulka(olejText(S.olFo||1),VW/2,VH-92,'700 24px','#ffdf9a');g.globalAlpha=1}
  else pilulka(MOB?'Zlož roztrhanú fotografiu.':'Potiahni kúsky na miesto.   Alebo ◀ ▶ vybrať, ▼ zdvihnúť a položiť',VW/2,44,'600 22px')}
// ===== olej do lampy: každý dom si drží najlepší výsledok =====
const olejText=n=>'+'+n+(n===1?' kvapka':n<5?' kvapky':' kvapiek')+' oleja do lampy';
const olC=()=>{try{const o=JSON.parse(localStorage.getItem('lumi2.olej'));return o&&typeof o==='object'?o:{}}catch(e){return {}}};
function olejDaj(k,n){if(k==='zv'){S.q.olZ=n;say(olejText(n),3)}else S.olFo=n;const o=olC();o.dom3=Math.max(+o.dom3||0,(S.q.olZ||0)+(S.olFo||0));try{localStorage.setItem('lumi2.olej',JSON.stringify(o))}catch(e){}}
