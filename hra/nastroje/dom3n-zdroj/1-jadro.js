const cv=document.getElementById('c'),VH=720;let g=cv.getContext('2d'),VW=1280;
function fit(){const a=innerWidth/innerHeight;VW=Math.round(Math.max(900,Math.min(1800,VH*a)));if(cv.width!==VW)cv.width=VW;cv.height=VH;const s=Math.min(innerWidth/VW,innerHeight/VH);cv.style.width=Math.round(VW*s)+'px';cv.style.height=Math.round(VH*s)+'px'}
addEventListener('resize',fit);fit();
function goFull(){const d=document;if(d.fullscreenElement||d.webkitFullscreenElement)return;const el=d.documentElement;try{const r=(el.requestFullscreen||el.webkitRequestFullscreen).call(el);if(r&&r.then)r.then(()=>{try{screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}).catch(()=>{})}catch(e){}}
const MOB=matchMedia('(pointer:coarse)').matches,TEL=MOB&&Math.min(innerWidth,innerHeight)<600,ZK=TEL?.64:.48,UI=TEL?1.3:1;
{const t=document.getElementById('touch2');if(t)t.style.visibility='visible'}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u,ease=u=>u*u*(3-2*u),rnd=(a,b)=>a+Math.random()*(b-a);
const IMG={},im=(k,s)=>{IMG[k]=new Image();IMG[k].src=s+(/\?/.test(s)?'':VER3)},ok=i=>i&&i.complete&&i.naturalWidth>0;
im('dom','img/dom3n/skola.webp');for(const k of ['zvon','tor','ucitel','fifo','ela','veci'])im(k,'img/dom3n/'+k+'.webp');im('foto','img/dom3n/foto.webp');
im('zivot','img/dom1n/zivot.webp');im('ulomok','img/efekty/ulomok.webp');im('ulik','img/efekty/ulomok-ikona.webp');im('mes0','img/menu/mesiac-tvar.webp');im('mes1','img/menu/mesiac-usmev.webp');
const W=3840,H=2160;
// ===== ovládanie =====
const keys={},pressed={},MAP={ArrowLeft:'L',KeyA:'L',ArrowRight:'R',KeyD:'R',ArrowUp:'U',KeyW:'U',ArrowDown:'D',KeyS:'D',KeyE:'D',Enter:'D',Space:'U',Escape:'X',KeyF:'F'};
let started=false;const AU={};
const snd=(n,l,v)=>{const a=new Audio('snd/'+n+'.mp3');a.loop=!!l;a.volume=v||0;return a};
function audio(){if(started)return;started=true;AU.mus=snd('hudba-dom3-skola',1);AU.chase=snd('hudba-dom3-ucitel',1);AU.kluce=snd('ucitel-kluce',1);for(const k in AU)AU[k].play().catch(()=>{})}
const kd=k=>{if(!keys[k])pressed[k]=true;keys[k]=true;audio()},ku=k=>{keys[k]=false};
addEventListener('keydown',e=>{const k=MAP[e.code];if(k){if(e.code==='Space'&&!keys.U)pressed.J=true;kd(k);e.preventDefault()}});
addEventListener('keyup',e=>{const k=MAP[e.code];if(k)ku(k)});addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
{const b=document.createElement('button');b.id='labka';b.textContent='🐾';b.dataset.k='KeyF';b.title='Fifo, štekaj! (F)';b.setAttribute('aria-label','Poslať Fifa zaštekať');b.style.cssText='position:fixed;right:'+(MOB?'22px':'14px')+';bottom:'+(MOB?'106px':'14px')+';width:'+(MOB?64:50)+'px;height:'+(MOB?64:50)+'px;border-radius:50%;border:2px solid #f3e9d266;background:#1b1426aa;color:#f3e9d2;font-size:'+(MOB?28:22)+'px;touch-action:none;user-select:none;-webkit-user-select:none;cursor:pointer;display:none';document.body.append(b)}
for(const b of document.querySelectorAll('#touch button,#touch2 button,#labka')){const k=MAP[b.dataset.k];b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(x){}b.classList.add('on');kd(k);if(MOB)goFull()});for(const ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,()=>{b.classList.remove('on');ku(k)})}
let KLIK=null;cv.addEventListener('pointerdown',e=>{audio();if(MOB)goFull();const r=cv.getBoundingClientRect();KLIK=[(e.clientX-r.left)/r.width*VW,(e.clientY-r.top)/r.height*VH]});
const SFX={};function sfx(n,vol=.4,rate=1){if(!started||LSET.mute)return;const a=SFX[n]||(SFX[n]=new Audio('snd/'+n+'.mp3')),c=a.cloneNode();c.volume=clamp(vol*(LSET.sfx??1),0,1);c.playbackRate=rate;c.play().catch(()=>{})}
// ===== stav. S.q je jediné, čo sa ukladá: predmety a vyriešené úlohy =====
const q0=()=>({popl:0,dole:0,kk:0,kat:0,cap:0,kv:0,lano:0,uhl:0,mre:0,lav:0,vez:0,vyt:0,srd:null,zvon:0,von:0,zav:0,ul:[],fo:[],sv:[],vid:{}});
const S={t:0,q:q0(),lives:3,p:{f:4,x:60,y:1545,face:1,vx:0,wd:0,jh:0,jv:0,mv:false,hide:null,hk:0,tr:null},cam:0,camY:700,Z:ZK,safeT:0,flash:0,msg:null,act:null,death:null,cut:null,nes:0,hviezdy:[],prach:[],cas:[],mre:0,lav:0,vez:0,popl:0,seen:{}};
function say(t,d=3.4){S.msg={t,d,a:0}}
const raz=(k,t,d)=>{if(!S.q.vid[k]){S.q.vid[k]=1;if(t)say(t,d);return true}return false};
// ===== podlahy a cesty =====
const FL=[{n:'kotolňa',y:2036,x0:196,x1:2850},{n:'prízemie',y:1536,x0:476,x1:3352},{n:'poschodie',y:1046,x0:476,x1:3352},{n:'podkrovie',y:560,x0:1056,x1:3330},{n:'dvor',y:1545,x0:40,x1:330}];
const DIERA=[2404,2716],MRE=1875,VYT=2095,VEZ=2838;
const xMin=f=>FL[f].x0,xMax=f=>f===1&&S.q.von?3790:FL[f].x1;
// pts od dolného konca po horný; medzi gap[0] a gap[1] postavu zakrýva podlaha a trám
const SCH={k:{a:0,b:1,pts:[[1762,2036],[1756,1922],[1478,1602],[1570,1578],[1570,1468],[1570,1536]],gap:[1470,1602]},t:{a:1,b:2,pts:[[1762,1536],[1744,1436],[1440,1108],[1500,1082],[1500,984],[1490,1046]],gap:[986,1108]},p:{a:2,b:3,pts:[[2492,1046],[2490,968],[2168,622],[2264,596],[2264,486],[2252,560]],gap:[488,620]},
  r:{a:1,b:2,reb:1,pts:[[3247,1536],[3247,1440],[3258,1108],[3262,986],[3262,1046]],gap:[1000,1108]},s:{a:0,b:4,reb:1,sach:1,pts:[[196,2036],[196,2030],[196,1552],[196,1545]],gap:[0,0]}};
const DRAHA=[SCH.k,SCH.t,SCH.p];
function start(o,L,hore){const P=hore?L.pts:[...L.pts].reverse(),d=[];let s=0;for(let i=1;i<P.length;i++){s+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);d.push(s)}o.tr={L,P,d,s:0,hore};o.vx=0}
// posun po schodoch, vráti true, keď je hore alebo dole
function krokTr(o,ds){const T=o.tr;T.s=clamp(T.s+ds,0,T.d[T.d.length-1]);let i=0;while(i<T.d.length-1&&T.s>T.d[i])i++;const a=i?T.d[i-1]:0,u=(T.s-a)/Math.max(1,T.d[i]-a),A=T.P[i],B=T.P[i+1];o.x=lerp(A[0],B[0],u);o.y=lerp(A[1],B[1],u);T.i=i;T.clip=!!T.L.gap[1]&&i>0&&i<T.d.length-1;if(Math.abs(B[0]-A[0])>2)T.sm=Math.sign(B[0]-A[0]);
  if(T.s>=T.d[T.d.length-1]){o.f=T.hore?T.L.b:T.L.a;o.y=FL[o.f].y;o.tr=null;return true}if(T.s<=0){o.f=T.hore?T.L.a:T.L.b;o.y=FL[o.f].y;o.tr=null;return true}return false}
// cesta učiteľa a Fifa na iné poschodie po schodoch
function chod(o,tf,tx,sp,dt){o.mv=true;if(o.tr){if(o.tr.sm)o.dir=o.tr.sm;krokTr(o,sp*dt);o.wd+=sp*dt;return false}if(o.f===4)tf=4;let cx=tx,L=null,hore=tf>o.f;if(tf!==o.f){L=DRAHA[hore?o.f:o.f-1];if(!L)return true;cx=(hore?L.pts[0]:L.pts[L.pts.length-1])[0]}
  const d=cx-o.x;if(Math.abs(d)<=sp*dt+1){o.x=cx;if(L){start(o,L,hore);return false}o.mv=false;return true}o.dir=Math.sign(d);o.x+=o.dir*sp*dt;o.wd+=sp*dt;o.y=FL[o.f].y;return false}
// ===== kreslenie snímok =====
const N=(s,a)=>ATL[s][a].length;
function spr(c,s,a,i,x,y,fl,k=1){const I=IMG[s];if(!ok(I))return;const A=ATL[s][a],q=A[clamp(Math.floor(i),0,A.length-1)];if(fl){c.save();c.translate(x,y);c.scale(-k,k);c.drawImage(I,q[0],q[1],q[2],q[3],q[4],q[5],q[2],q[3]);c.restore()}else c.drawImage(I,q[0],q[1],q[2],q[3],x+q[4]*k,y+q[5]*k,q[2]*k,q[3]*k)}
const TC=document.createElement('canvas');TC.width=900;TC.height=560;const tg=TC.getContext('2d');
const LAMPY=[[654,1194],[1768,1194],[2342,1210],[2908,1210],[1046,726],[1547,726],[2452,712],[2764,712],[1338,262],[2356,268],[1822,1692],[2380,1692],[2650,1860]];
function svet(x,y){let b=0;for(const [a,c] of LAMPY){const d=Math.hypot(x-a,(y-c)*.8);b=Math.max(b,1-d/560)}return clamp(b,0,1)}
// postava v svetle izby: ďaleko od lampy stmavne a zmodrie
function lit(s,a,i,x,y,fl,k=1,tma=0,al=1){tg.setTransform(1,0,0,1,0,0);tg.globalCompositeOperation='source-over';tg.clearRect(0,0,900,560);spr(tg,s,a,i,450,530,fl,k);const b=svet(x,y-90);tg.globalCompositeOperation='source-atop';tg.fillStyle='rgba(10,16,34,'+clamp(.42-.34*b+tma,0,.85)+')';tg.fillRect(0,0,900,560);if(b>.1){tg.fillStyle='rgba(255,176,86,'+.09*b+')';tg.fillRect(0,0,900,560)}g.globalAlpha=al;g.drawImage(TC,x-450,y-530);g.globalAlpha=1}
function tien(x,y,r,a=.5){g.save();g.translate(x,y);g.scale(1,.17);const q=g.createRadialGradient(0,0,0,0,0,r);q.addColorStop(0,'rgba(0,0,0,'+a+')');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.restore()}
function svetlo(x,y,r,c,a){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba('+c+','+a+')');q.addColorStop(1,'rgba('+c+',0)');g.save();g.globalCompositeOperation='lighter';g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r);g.restore()}
const vec=(n,x,y,k=1,i=0,fl=false)=>spr(g,'veci',n,i,x,y,fl,k);
function hviezdy(x,y,n=34){for(let i=0;i<n;i++){const a=rnd(0,6.28),v=rnd(40,240);S.hviezdy.push({x:x+rnd(-28,28),y:y-rnd(0,200),vx:Math.cos(a)*v,vy:Math.sin(a)*v-70,t:0,l:rnd(.7,1.5),r:rnd(3,8)})}}
function drawHviezdy(){for(const q of S.hviezdy){const a=1-q.t/q.l,r=q.r*(.6+.4*Math.sin(q.t*20));g.save();g.translate(q.x,q.y);g.rotate(q.t*4);g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,220,130,'+a+')';g.beginPath();for(let i=0;i<8;i++){const u=i*Math.PI/4,R=i%2?r*.38:r*1.5;g.lineTo(Math.cos(u)*R,Math.sin(u)*R)}g.fill();g.restore()}}
