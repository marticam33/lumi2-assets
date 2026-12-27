// telefón: kamera je bližšie a písmo väčšie, na počítači a tablete ostáva pohľad z diaľky
const TEL=MOB&&Math.min(innerWidth,innerHeight)<600,ZK=TEL?.64:.48,UI=TEL?1.3:1;
const S={t:0,p:{x:2560,y:1556,f:1,face:-1,wd:0,mv:false,mode:'walk',lk:null,lt:0},cam:900,camY:0,Z:ZK,dust:[],thaw:[],msg:null,heat:78,cold:0,fire:[0,0,0,0,0,0],melts:[],lid:0,fog:[],seen:{},lives:3,flash:0,safeT:0,cp:null,hurt:0};
function say(t,d=3.6){S.msg={t,d,a:0}}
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
