// LUMI 2 – skúška ľahšej školy: chodba a trieda ako schovávačka s učiteľom. Mimo živej hry.
(()=>{
const cv=document.getElementById('c'),g=cv.getContext('2d'),VH=720;let VW=1280;
function fit(){VW=Math.round(Math.max(900,Math.min(1800,VH*innerWidth/innerHeight)));cv.width=VW;cv.height=VH;const s=Math.min(innerWidth/VW,innerHeight/VH);cv.style.width=Math.round(VW*s)+'px';cv.style.height=Math.round(VH*s)+'px'}
addEventListener('resize',fit);fit();
const MOB=matchMedia('(pointer:coarse)').matches,TEL=MOB&&Math.min(innerWidth,innerHeight)<600,ZK=TEL?.72:.56,UI=TEL?1.3:1,W=2880,H=1830,TOP=-900;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u,ease=u=>u*u*(3-2*u),rnd=(a,b)=>a+Math.random()*(b-a),cyk=(d,c,n)=>((d/c*n)%n+n)%n;
const IMG={};let nacit=0;for(const k of ['skola','nabytok','tor','ucitel','fifo','veci','zivot','tien']){const i=IMG[k]=new Image();i.onload=()=>nacit++;i.src='img/'+k+'.webp?v=5'}
// ===== ovládanie a zvuk =====
const keys={},pressed={},MAP={ArrowLeft:'L',KeyA:'L',ArrowRight:'R',KeyD:'R',ArrowUp:'U',KeyW:'U',Space:'U',ArrowDown:'D',KeyS:'D',KeyE:'D',Enter:'D',KeyF:'F'};
let started=false,mute=false;const AU={},SFX={};
function audio(){if(started)return;started=true;for(const [k,n] of [['mus','hudba-dom3-skola'],['chase','hudba-dom3-ucitel'],['kluce','ucitel-kluce']]){const a=AU[k]=new Audio('snd/'+n+'.mp3');a.loop=true;a.volume=0;a.play().catch(()=>{})}}
function sfx(n,v=.4,r=1){if(!started||mute)return;const a=SFX[n]||(SFX[n]=new Audio('snd/'+n+'.mp3')),c=a.cloneNode();c.volume=clamp(v,0,1);c.playbackRate=r;c.play().catch(()=>{});return c}
const kd=k=>{if(!keys[k])pressed[k]=true;keys[k]=true;audio()},ku=k=>{keys[k]=false};
addEventListener('keydown',e=>{const k=MAP[e.code];if(k){if(e.code==='Space'&&!keys.U)pressed.J=true;kd(k);e.preventDefault()}});addEventListener('keyup',e=>{const k=MAP[e.code];if(k)ku(k)});addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
for(const b of document.querySelectorAll('[data-k]')){const k=b.dataset.k;b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(x){}b.classList.add('on');kd(k)});for(const v of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(v,()=>{b.classList.remove('on');ku(k)})}
cv.addEventListener('pointerdown',()=>{audio();if(S.kon>1.2)start0();else if(S.uv||S.fin&&S.fin.t>5)S.klik=1});document.getElementById('znova').onclick=()=>start0();document.getElementById('finale').onclick=e=>{e.currentTarget.blur();audio();finale()};document.getElementById('zvuk').onclick=e=>{mute=!mute;audio();e.currentTarget.style.opacity=mute?.4:1};
// ovládač: ✕ skok, □ činnosť, R1 Fifo
const PAD={};function pad(){const G=(navigator.getGamepads?[...navigator.getGamepads()]:[]).find(x=>x);if(!G)return;const b=i=>G.buttons[i]&&G.buttons[i].pressed,x=G.axes[0]||0,y=G.axes[1]||0,N={L:b(14)||x<-.4,R:b(15)||x>.4,U:b(12)||y<-.6||b(0),D:b(13)||y>.6||b(2),F:b(5)};if(b(0)&&!PAD.J)pressed.J=true;PAD.J=b(0);for(const k in N){if(N[k]&&!PAD[k])kd(k);if(!N[k]&&PAD[k])ku(k);PAD[k]=N[k]}}
// ===== svet: f 0 kabinet a chodba, f 1 trieda, f 2 zvonica =====
const FL=[{y:1662,x0:110,x1:2740},{y:836,x0:110,x1:2740},{y:-92,x0:240,x1:850}];
const SCH={a:0,b:1,pts:[[2530,1662],[2462,1536],[1970,974],[1800,782],[1716,836]],gap:[768,932]},REB={a:1,b:2,reb:1,pts:[[440,836],[440,745],[440,-92]],gap:[-108,134]},BELL={x:640,y:-660};
const DV=[{f:0,x:1258,y0:1588},{f:1,x:2712,y0:770}];// dvere, ktorými chodí učiteľ
// úkryty: typ s = skrinka, l = lavica, k = kabáty, r = skriňa, t = katedra; y = spodná hrana
const U5=[1500,1622,1744,1866],HID=[...U5.map((x,i)=>({t:'s',f:0,x,y:1606,i,n:'do skrinky',w:52})),{t:'k',f:0,x:2062,y:1608,n:'medzi kabáty',w:120},
 {t:'r',f:0,x:850,y:1606,n:'do skrine',w:80},...[760,1090,1420].map((x,i)=>({t:'l',f:1,x,y:806,i,n:'za lavicu',w:105})),{t:'t',f:1,x:2230,y:748,n:'za katedru',w:140},{t:'j',f:0,x:600,y:1612,n:'na stojan',w:70}];
const STO=HID[HID.length-1],TRU={x:385,y:1608};
// kam sa schová Fifo
const PES=[{f:0,x:2090,y:1604,d:0},{f:0,x:385,y:1604,d:0},{f:1,x:760,y:800,d:0},{f:1,x:1090,y:800,d:0},{f:1,x:1420,y:800,d:0},{f:1,x:2190,y:744,d:-70}];
let SRD;const SRDM=[{f:0,x:185,y:1494,ty:1662,n:'v kabinete'},{f:0,x:2655,y:1622},{f:1,x:2480,y:772}];
const S={t:0,kon:0};let U,FI;const krieda=[];
function start0(){Object.assign(S,{t:0,kon:0,lives:3,mam:0,zv:0,zvoni:0,klik:0,cam:0,camY:H,Z:ZK,snap:1,safeT:0,flash:0,msg:null,death:null,hv:[],vid:{},fin:null,uv:0,ul:0,kre:0,p:{f:0,x:1310,y:1662,face:1,vx:0,wd:0,jh:0,jv:0,mv:false,hide:null,hk:0,tr:null}});krieda.length=0;globus0();{const m=SRDM.filter(q=>q!==SRD);SRD=m[Math.random()*m.length|0]}for(const u of ULO)u.z=0;
  U={on:0,st:'prec',t:9,f:0,x:1258,y:1662,dir:1,wd:0,al:0,prvy:1};FI={vn:0,sp:null,f:0,x:1200,y:1662,dir:1,wd:0,st:'za',an:'sedi',t:0,hv:0,tr:null};S.uv=.01}
const say=(t,d=3.2)=>{S.msg={t,d,a:0}},raz=(k,t,d)=>{if(!S.vid[k]){S.vid[k]=1;say(t,d);return true}};
function start(o,hore,L=SCH){const P=hore?L.pts:[...L.pts].reverse(),d=[];let s=0;for(let i=1;i<P.length;i++){s+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);d.push(s)}o.tr={P,d,s:0,hore,L};o.vx=0}
function krokTr(o,ds){const T=o.tr;n=T.d.length-1;T.s=clamp(T.s+ds,0,T.d[n]);let i=0;while(i<n&&T.s>T.d[i])i++;const a=i?T.d[i-1]:0,u=(T.s-a)/(T.d[i]-a),A=T.P[i],B=T.P[i+1];o.x=lerp(A[0],B[0],u);o.y=lerp(A[1],B[1],u);T.clip=T.L.reb||(T.hore?i<n:i>0);T.sm=T.hore?-1:1;const kon=v=>{o.f=v?T.L.b:T.L.a;o.y=FL[o.f].y;o.tr=null;return true};if(T.s>=T.d[n])return kon(T.hore);if(T.s<=0)return kon(!T.hore);return false}
function chod(o,tf,tx,sp,dt){o.mv=true;if(o.tr){o.dir=o.tr.sm;krokTr(o,sp*dt);o.wd+=sp*dt;return false}const hore=tf>o.f,ine=tf!==o.f,cx=ine?(hore?SCH.pts[0]:SCH.pts[4])[0]:tx,d=cx-o.x;if(Math.abs(d)<=sp*dt+1){o.x=cx;if(ine){start(o,hore);return false}o.mv=false;return true}o.dir=Math.sign(d);o.x+=o.dir*sp*dt;o.wd+=sp*dt;o.y=FL[o.f].y;return false}
// ===== Tor =====
const volny=()=>!S.death&&!(S.flash>.5)&&!S.kon;
const lavice=HID.filter(h=>h.t==='l'),skrinky=HID.filter(h=>h.t==='s');
const zaLavicou=x=>lavice.find(h=>Math.abs(h.x-x)<62);
// Tora nevidno: v úkryte, pri plazení len presne za lavicou
const skryty=()=>{const p=S.p;return !!p.hide&&p.hk>.7&&(p.hide.t!=='l'||!!zaLavicou(p.x))};
function schovaj(h){const p=S.p;p.videl=U.on&&U.st==='honi'&&U.f===p.f&&Math.abs(U.x-p.x)<230;p.hide=h;p.hk=0;p.hx0=p.x;p.von=0;p.vx=0;p.mv=false;p.pre=null;sfx(h.t==='s'||h.t==='r'?'door':'s-place',.22,1.5)}
function near(){const p=S.p;if(!volny()||p.tr||p.jh||p.hide)return null;const bl=(a,r)=>Math.abs(p.x-a)<r,neb=U.on&&U.f===p.f;let b=null;for(const h of HID)if(h.f===p.f&&bl(h.x,h.w)&&(!b||Math.abs(h.x-p.x)<Math.abs(b.x-p.x)))b=h;const sk=b&&{lab:'▼ schovať sa '+b.n,D:()=>schovaj(b)};
  if(neb&&sk)return sk;if(p.f===SRD.f&&!S.mam&&bl(SRD.x,70))return {lab:'▼ vziať srdce zvona',D:()=>{S.mam=1;p.ber=.01;p.vx=0;p.face=SRD.x<p.x?-1:1;sfx('secret',.5);sfx('rattle',.5,1.2);if(U.st==='prec'){U.t=Math.min(U.t,.9);U.hl=1}say('Cinklo! Mám srdce, teraz hore do zvonice.',3.6)}};if(p.f===2&&S.mam&&bl(BELL.x,110))return {lab:'▼ zavesiť srdce a zazvoniť',D:()=>{S.fin={t:0};p.vx=0;p.mv=false}};if(p.f===2&&bl(440,75))return {lab:'▼ dole rebríkom',D:()=>start(p,false,REB)};
  if(p.f===0&&bl(2530,85))return {lab:'▲ hore schodmi',U:()=>start(p,true)};if(p.f===1&&bl(1716,85))return {lab:'▼ dole schodmi',D:()=>start(p,false)};if(p.f===1&&bl(440,75))return {lab:'▲ hore do zvonice',U:()=>start(p,true,REB)};return sk}
function updTor(dt){const p=S.p;p.mv=false;if(p.ber){p.ber+=dt/.8;if(p.ber>1)p.ber=0;return}const ax=(keys.R?1:0)-(keys.L?1:0);
  if(p.hide){const h=p.hide;
    if(p.von){p.hk-=dt/.24;if(p.hk<=0){p.hide=null;p.von=0;p.vyl=S.t}return}
    if(p.pre){p.pre.t+=dt/.34;p.x=lerp(p.pre.a,p.pre.b.x,ease(clamp(p.pre.t,0,1)));if(p.pre.t>=1){p.hide=p.pre.b;p.x=p.hide.x;p.pre=null}return}
    p.hk=Math.min(1,p.hk+dt/.28);if(p.hk<1)return;if(TEL&&h.t==='l')raz('tl','◀ ▶ plaziť sa za lavicami',3);if(TEL&&h.t==='s')raz('ts','◀ ▶ preliezť do vedľajšej skrinky',3);
    if(h.t==='l'){p.x=p.x===undefined?h.x:p.x;if(!p.pl){p.x=h.x;p.pl=1}
      if(pressed.D||pressed.U){p.pl=0;p.von=1;return}
      if(ax){const a=lavice[0].x,b=lavice[2].x;if(p.x<=a&&pressed.L||p.x>=b&&pressed.R){p.pl=0;p.von=1;return}p.face=ax;p.mv=p.x>a&&ax<0||p.x<b&&ax>0;p.x=clamp(p.x+ax*215*dt,a,b);if(p.mv)p.wd+=215*dt;p.hide=lavice.reduce((m,q)=>Math.abs(q.x-p.x)<Math.abs(m.x-p.x)?q:m)}return}
    p.x=h.x;if(h.t==='s'){const s=(pressed.R?1:0)-(pressed.L?1:0),b=s&&skrinky[h.i+s];if(b){p.pre={a:h.x,b,t:0};sfx('s-place',.2,1.7);return}}
    if(pressed.D||pressed.U||pressed.L||pressed.R)p.von=1;return}
  if(p.tr){const d=(keys.U?1:0)-(keys.D?1:0)||(p.tr.L.reb?0:-ax),k=d?(d>0)===p.tr.hore?1:-1:0;if(k){p.mv=true;p.wd+=370*dt;const T=p.tr;krokTr(p,k*370*dt);if(!T.L.reb)p.face=T.sm*k}return}
  const n=near();if(n){if(pressed.D&&n.D){n.D();return}if(pressed.U&&n.U&&!pressed.J&&!ax){n.U();return}}
  if(pressed.U&&!p.jh){p.jv=570;p.jh=.01;p.sk=Math.abs(p.vx)>120;sfx('s-jump',.3)}
  if(ax)p.face=ax;p.vx+=clamp(ax*385-p.vx,-dt*3850,dt*3850);if(Math.abs(p.vx)>20){p.mv=true;const o=p.wd,x=clamp(p.x+p.vx*dt,FL[p.f].x0,FL[p.f].x1);p.wd+=Math.abs(x-p.x);if(x===p.x){p.mv=false;p.vx=0}p.x=x;if(!p.jh&&Math.floor(o/125)!==Math.floor(p.wd/125))sfx('kosti',.14,rnd(.92,1.1))}
  if(p.jh){p.jv-=1700*dt;p.jh=Math.max(0,p.jh+p.jv*dt);if(!p.jh)sfx('s-land',.25)}p.y=FL[p.f].y}
// ===== učiteľ: príde dverami, má vlastný plán podľa izby a zase odíde =====
const doPlanu=von=>{U.plan=[];U.st='plan';U.at=0;U.an=0;if(von);else if(U.f===0){const kab=S.p.f===0&&S.p.x<1040||Math.random()<.35;if(kab)U.plan.push(['stojan']);const a=[...skrinky].sort(()=>Math.random()-.5),p=S.p;if(p.hide&&p.hide.t==='s'&&Math.random()<.6){const m=p.hide;a.sort((q,w)=>(w===m)-(q===m))}for(const h of a.slice(0,U.prvy||kab?1:2))U.plan.push(['skrinka',h]);if(!U.prvy&&Math.random()<.5)U.plan.push(['pozri',2260]);}
  else U.plan.push(['tabula',1400],['pozri',560],...(Math.random()<.4?[['tabula',1400]]:[]));U.plan.push(['odid']);U.prvy=0;U.krok=null};
function vidi(){const p=S.p;if(!volny()||skryty()||p.tr||S.safeT>0||p.vyl&&S.t-p.vyl<.6||p.f!==U.f||U.tr||U.al<.9)return false;if(p.hide&&p.hide.t!=='l')return false;const d=p.x-U.x,a=Math.abs(d);if(U.pise)return a<95&&!p.hide;return a<150||a<680&&Math.sign(d)===U.dir}
function chyt(){const p=S.p;if(S.death||S.safeT>0)return;S.death={t:0};p.jh=0;p.tr=null;U.st='chyti';U.ch=0;U.pise=0;U.dir=Math.sign(p.x-U.x)||U.dir;sfx('ucitel-aha',.7)}
function updUcitel(dt){const p=S.p;U.mv=false;U.lk=null;
  if(S.kon||S.fin)return;
  if(U.st==='prec'){U.on=0;U.al=0;U.t-=dt;if(U.t<=0&&!p.tr&&!S.death){const pf=Math.min(1,p.f);U.d=DV[U.hl||Math.random()<.8?pf:1-pf];U.hl=0;U.st='pri';U.t=2.4;U.on=1;U.f=U.d.f;U.x=U.d.x;U.y=U.d.y0;U.dir=-1;if(U.f===p.f)raz('pri','Štrngajú kľúče. Rýchlo sa schovať!',2.6)}return}
  if(U.st==='pri'){U.t-=dt;if(U.t<=0){U.st='vojde';U.at=0;sfx('door',.5,.85)}return}
  if(U.st==='vojde'){U.at+=dt/.9;U.al=clamp(U.at*2,0,1);U.y=lerp(U.d.y0,FL[U.f].y,ease(clamp(U.at,0,1)));U.wd+=dt*90;U.mv=true;if(U.at>=1){U.y=FL[U.f].y;doPlanu()}return}
  if(U.st==='odide'){U.at+=dt/.9;U.al=clamp(2-U.at*2,0,1);U.y=lerp(FL[U.f].y,U.d.y0,ease(clamp(U.at,0,1)));U.wd+=dt*90;U.mv=true;if(U.at>=1){U.st='prec';U.on=0;U.al=0;U.t=rnd(6,10)}return}
  if(U.st==='chyti'){U.ch+=dt;if(U.ch>2.8)doPlanu(1);return}
  if(U.st!=='honi'&&vidi()){U.st='honi';U.nas=0;U.zp=.5;U.los=0;U.pise=0;for(const h of skrinky)h.o=0;sfx('ucitel-aha',.75);raz('honi','Myslí si, že som jeho učebná kostra!',2.8)}
  if(U.st==='honi'){if(U.zp>0){U.zp-=dt;U.dir=Math.sign(p.x-U.x)||U.dir;return}
    if(p.hide){if(p.videl&&p.hk>.6){if(chod(U,U.f,p.x-U.dir*100,320,dt)||Math.abs(U.x-p.x)<112){p.hide=null;p.pre=null;p.pl=0;p.y=FL[p.f].y;chyt()}return}if(skryty()){U.st='pozri';U.tf=p.f;U.tx=clamp(p.x+(U.x<p.x?-190:190),160,2700);U.an=0;U.pes=0;return}}
    const vid=vidi()||p.f===U.f&&!p.tr;U.los=vid?0:U.los+dt;if(U.los>3){doPlanu(1);return}if(vid){U.vf=p.f;U.vx=p.x}else if(p.f!==U.f||p.tr){U.vf=Math.min(1,p.tr?(p.tr.hore?p.tr.L.b:p.tr.L.a):p.f);U.vx=p.x}
    if(p.f===U.f&&!p.tr&&!U.tr&&Math.abs(p.x-U.x)<108&&p.jh<70){p.hide=null;p.pl=0;p.y=FL[p.f].y;chyt();return}chod(U,U.vf??p.f,clamp(U.vx??p.x,130,2720),U.tr?270:325,dt);return}
  if(U.st==='pozri'){if(!U.an){if(chod(U,U.tf,U.tx,250,dt)){U.an='hlada';U.at=0;if(U.pes){FI.st='za';sfx('ucitel-aha',.35,.85);raz('kdeje','Štekalo to tu? A nikde nič!',2.4)}}}else{U.at+=dt;if(U.at>2.6)doPlanu(1)}return}
  // plán
  const K=U.krok||(U.krok=U.plan.shift()||['odid']),dalej=()=>{U.krok=null;U.at=0;U.pise=0};
  if(K[0]==='odid'){if(U.tr||U.f!==(U.d?U.d.f:U.f)){U.d=DV[U.f]}if(chod(U,U.f,DV[U.f].x>2700?2700:DV[U.f].x,205,dt)){U.d=DV[U.f];U.st='odide';U.at=0}return}
  if(K[0]==='pozri'){if(!U.at){if(chod(U,U.f,K[1],175,dt))U.at=.01}else{U.at+=dt;if(U.at>2.4)dalej()}return}
  if(K[0]==='stojan'){if(!U.at){if(chod(U,0,STO.x+118,185,dt)){U.at=.01;U.dir=-1;U.vs=p.hide===STO&&p.hk>.6}}else{U.at+=dt;U.dir=-1;U.nas=U.vs?'spokojny':'hlada';if(U.vs&&U.at>.5)raz('vis','Nedýchať. Vlastne… ani nemám čím.',3);if(U.vs&&p.hide!==STO){U.nas=0;U.krok=null;U.at=0;return}if(U.at>(U.vs?3.4:2.2)){U.nas=0;dalej()}}return}
  if(K[0]==='tabula'){if(!U.at){if(chod(U,U.f,K[1],205,dt)){U.at=.01;U.dir=-1;U.pise=1;U.zv=0}}else{U.at+=dt;U.dir=-1;U.pise=1;if(U.zv<=0){U.zv=3.9;sfx('krieda',.45)}U.zv-=dt;if(krieda.length<90&&Math.random()<dt*22)znacka();if(U.at>5.2)dalej()}return}
  if(K[0]==='skrinka'){const h=K[1];if(!U.at){const tx=h.x+92;if(chod(U,0,tx,170,dt)){U.at=.01;U.dir=-1;U.og=0;sfx('squeak',.16,.7)}}else{U.at+=dt;U.dir=-1;U.lk=h;U.pise=0;if(U.at<1.7){h.tras=1}else{h.tras=0;if(!U.og){U.og=1;sfx('door',.45,1.1)}h.o=clamp((U.at-1.7)/.25,0,1);if(U.at>3){h.o=clamp(1-(U.at-3)/.3,0,1);if(U.at>3.3){h.o=0;dalej()}}
      if(h.o>.7&&p.hide&&p.hk>.3&&(p.pre?Math.abs(p.x-h.x)<46:p.hide===h)&&U.at<3){p.hide=null;p.pre=null;p.x=h.x;p.y=FL[0].y;h.o=0;chyt()}}}}}
function znacka(){const n=krieda.length,r=Math.floor(n/15),c=n%15;krieda.push([1070+c*17+rnd(-3,3),310+r*40+rnd(-4,4),rnd(7,14),rnd(-14,14),rnd(-10,10)])}
// ===== Fifo =====
function updFifo(dt){if(S.fin&&S.fin.t>13.2){FI.an='sedi';FI.mv=false;return}const p=S.p;FI.mv=false;FI.t+=dt;FI.hv=Math.max(0,FI.hv-dt);
  // keď príde učiteľ alebo sa Tor skryje, schová sa aj Fifo; keď je pokoj, vylezie
  const nebez=U.on&&U.f===FI.f||p.hide&&p.f===FI.f;
  if(FI.st==='za'&&nebez&&!FI.tr&&!S.fin){const vol=q=>q.f===FI.f&&!(p.hide&&Math.abs(q.x-p.x)<130&&p.f===q.f);if(!FI.sp||FI.sp.f!==FI.f||!FI.vn&&!vol(FI.sp))FI.sp=PES.filter(vol).sort((a,b)=>Math.abs(a.x-FI.x)-Math.abs(b.x-FI.x))[0];
    if(FI.vn||chod(FI,FI.f,FI.sp.x,540,dt)){FI.vn=Math.min(1,FI.vn+dt/.25);FI.an='sedi';FI.x=FI.sp.x;if(U.on)FI.dir=Math.sign(U.x-FI.x)||1}else FI.an='beh';return}
  if(FI.vn>0){FI.vn=Math.max(0,FI.vn-dt/.2);FI.an='sedi';return}FI.sp=null;
  if(FI.st==='steka'){FI.an='steka';if((FI.sk=(FI.sk||0)+dt)>.75){FI.sk=0;sfx('bark',.45,rnd(1,1.15))}if(FI.t>2.8||FI.t>.7&&U.on&&U.f===FI.f&&Math.abs(U.x-FI.x)<330){FI.st='za';FI.t=0}return}
  if(FI.st==='caka'){FI.an='sedi';if(FI.t>5||Math.abs(p.x-FI.x)<170&&p.f===FI.f)FI.st='za';return}
  if(FI.st==='odbehne'){FI.an='beh';if(chod(FI,FI.f,FI.cx,500,dt)){FI.st='steka';FI.t=0;FI.sk=1;if(U.on&&['plan','pozri'].includes(U.st)){for(const h of skrinky)h.o=h.tras=0;U.pise=0;U.krok=null;U.st='pozri';U.pes=1;U.an=0;U.tf=FI.f;U.tx=clamp(FI.x-FI.dir*130,140,2720)}}return}
  const f=Math.min(1,p.tr?(p.tr.hore?p.tr.L.b:p.tr.L.a):p.f),d=p.x-FI.x,ad=Math.abs(d);if(FI.tr||f!==FI.f){FI.an='beh';chod(FI,f,p.x,460,dt);return}
  if(ad>170||FI.go&&ad>110){FI.go=1;FI.an='beh';const x=clamp(p.x-Math.sign(d)*100,80,2760);if(Math.abs(x-FI.x)<4){FI.go=0;FI.an='sedi';return}chod(FI,f,x,clamp(ad*2.2,170,470),dt);return}FI.go=0;FI.an='sedi';if(ad>25)FI.dir=Math.sign(d)}
function labka(){if(!volny()||FI.tr||!['za','caka'].includes(FI.st)||S.p.tr)return;if(FI.hv>0){say('Fifo si ešte oddýchne.',1.5);return}const p=S.p,s=U.on&&U.f===FI.f?Math.sign(U.x-p.x)||1:p.face;let x=p.x+s*900;if(U.on&&U.f===FI.f)x=U.x+s*420;if(x<150||x>2700)x=p.x-s*900;FI.cx=clamp(x,150,2700);FI.st='odbehne';FI.t=0;FI.hv=9;raz('hav','Fifo, odlákaj ho a schovaj sa!',2.4)}
// ===== glóbus: skotúľa sa po triede, zrazí Tora a rachotom privolá učiteľa =====
const GL={x:2590,st:'stoji',t:3,s:-1,o:0,v:0,h:0};
function globus0(){Object.assign(GL,{x:2590,st:'stoji',t:3,s:-1,o:0,v:0,h:0,vh:0})}
const STO1=[[0,1330,1640,1,1],[0,790,1644,2,-1],[0,1840,1642,2,1],[0,2350,1640,1,1],[1,1990,822,1,-1],[1,1240,824,2,-1],[1,640,822,1,-1],[2,610,-100,1,1]];
const ULO=[{f:0,x:480},{f:0,x:1395},{f:0,x:2330},{f:1,x:1255},{f:1,x:930},{f:2,x:320}],KRE={f:1,x:985},STU={x:726,y:-214};
function stopy(){const p=S.p;if(!volny()||p.hide||p.tr)return;for(const u of ULO)if(!u.z&&u.f===p.f&&Math.abs(u.x-p.x)<48&&p.jh<60){u.z=1;u.t=S.t;S.ul++;sfx('shard',.3,1.15+S.ul*.05);if(!(U.on&&U.f===p.f)&&(p.f!==1||u.x!==930))raz('ulo','Úlomok Mesiaca! Vypadol Tieňu.',2.8)}
  if(!S.kre&&p.f===1&&Math.abs(KRE.x-p.x)<48&&p.jh<60){S.kre=S.t;sfx('secret',.35);say('Elina kresba! Cestou ju pustila.',3.6)}}
function drawStopa(){for(const [f,x,y,n,k] of STO1){const q=TAT['stopa'+n];svetlo(x,y-6,190,'70,100,255',.1+.03*Math.sin(S.t*1.7+x));g.save();g.translate(x,y);g.scale(k,.36);g.globalAlpha=.95;g.drawImage(IMG.tien,q[0],q[1],q[2],q[3],-q[2]/2,-q[3]/2,q[2],q[3]);g.restore()}}
function drawUlomky(){for(let i=0;i<6;i++){const u=ULO[i],e=u.z?(S.t-u.t)/.7:0;if(e>1)continue;const q=TAT['ulomok'+(i%3+1)],y=FL[u.f].y-4-e*130+Math.sin(S.t*2+i)*2;svetlo(u.x,y-24,70,'150,190,255',(.42+.12*Math.sin(S.t*3+i))*(1-e));tien(u.x,FL[u.f].y,26,.4*(1-e));g.globalAlpha=1-e;g.drawImage(IMG.tien,q[0],q[1],q[2],q[3],u.x-q[2]/2,y-q[3],q[2],q[3]);g.globalAlpha=1}
  if(!S.kre||S.t-S.kre<3.4){const q=ATL.veci.kresba[0],e=S.kre?ease(clamp((S.t-S.kre)/.5,0,1)):0,o=S.kre?clamp((3.4-S.t+S.kre)/.5,0,1):1,k=lerp(.17,.62,e);g.save();g.globalAlpha=o;g.translate(KRE.x+4,lerp(FL[1].y-6,FL[1].y-330,e));g.scale(k,k*lerp(.55,1,e));g.rotate(lerp(-.12,-.03,e));g.drawImage(IMG.veci,q[0],q[1],q[2],q[3],-q[2]/2,-q[3]/2,q[2],q[3]);g.fillStyle='rgba(20,10,12,'+lerp(.38,.1,e)+')';g.fillRect(-q[2]/2,-q[3]/2,q[2],q[3]);g.restore()}}
// Tieň letí ponad strechu ku kolotoču
const TIE=()=>{const f=S.fin;return f&&f.t>13.6?clamp((f.t-13.6)/7.4,0,1):0};
// Tieň je len dym: chvost sa vlní po pásoch, druhá podoba sa prelína okolo Ely (Ela je len v tien1)
const DC=document.createElement('canvas');DC.width=700;DC.height=650;const dg=DC.getContext('2d');
function dymTiena(m){dg.clearRect(0,0,700,650);for(const [n,a,ox,oy] of [['tien1',1,30,30],['tien2',m,24,56]]){const z=TAT[n];dg.globalAlpha=a;for(let i=0;i<330;i+=8){const w=i>321?330-i:8,b=1-i/330;dg.drawImage(IMG.tien,z[0]+i,z[1],w,z[3],ox+i,oy+Math.sin(S.t*3.4+i*.022)*24*b*b,w,z[3])}dg.drawImage(IMG.tien,z[0]+330,z[1],z[2]-330,z[3],ox+330,oy,z[2]-330,z[3])}dg.globalAlpha=1}
function drawTien(){const f=S.fin;if(!(f&&f.t>13.2||S.zvoni))return;const o=S.zvoni?1:clamp((f.t-13.2)/2,0,1),q=TAT.kolotoc,kx=1960,ky=-352;g.save();g.beginPath();g.rect(0,TOP,W,-374-TOP);g.clip();g.globalAlpha=o;svetlo(kx,ky-90,260,'255,170,80',.4*o*(1+.05*Math.sin(S.t*7)));g.drawImage(IMG.tien,q[0],q[1],q[2],q[3],kx-q[2]*.4,ky-q[3]*.8,q[2]*.8,q[3]*.8);g.restore();
  const u=TIE();if(!u||u>=1)return;const e=u*u*(1.6-.6*u),x=lerp(930,1900,e),y=lerp(-470,-560,Math.sin(u*Math.PI))+Math.sin(S.t*2.2)*12*(1-u),k=lerp(1,.24,e),al=clamp(u*8,0,1)*clamp((1-u)*7,0,1),m=.5+.5*Math.sin(S.t*2.1);dymTiena(m);const d=TAT.dym;for(let i=0;i<14;i++){const f=(S.t*.42+i/14)%1,r=(46+120*f)*k,v=i*2.4;g.save();g.translate(x+(-150-430*f)*k+Math.sin(v)*60*k,y+(120+110*f)*k+Math.cos(v*1.7)*70*k+Math.sin(S.t*2+v)*14*k);g.rotate(v+S.t*(i%2?.5:-.5));g.globalAlpha=al*.6*Math.min(1,f*5)*(1-f);g.drawImage(IMG.tien,d[0],d[1],d[2],d[3],-r,-r,2*r,2*r);g.restore()}{g.globalAlpha=al;g.drawImage(DC,x-(435+30)*k,y-(236+30)*k,DC.width*k,DC.height*k)}g.globalAlpha=1;svetlo(x,y,200*k,'185,215,255',(.3+.06*Math.sin(S.t*3))*al)}
function updGlobus(dt){stopy();const p=S.p,tu=p.f===1&&!p.tr;if(GL.st==='stoji'){GL.v=0;if(tu&&!S.death){if(S.mam&&!S.vid.gl1){S.vid.gl1=1;GL.t=Math.min(GL.t,.8)}GL.t-=dt}if(GL.t<=0){GL.st='kyve';GL.t=1.15;sfx('squeak',.3,.75)}return}
  if(GL.st==='kyve'){GL.t-=dt;GL.k=Math.sin(S.t*17)*5;if(GL.t<=0){GL.k=0;GL.st='ide';GL.rz=0;raz('glo','Glóbus! Preskočiť!',1.8)}return}
  GL.v=Math.min(330,GL.v+dt*420);GL.x+=GL.s*GL.v*dt;GL.o+=GL.s*GL.v*dt;GL.vh=(GL.vh||0)-900*dt;GL.h+=GL.vh*dt;if(GL.h<=0){GL.h=0;GL.vh=Math.random()<.5?rnd(60,130):0;if((GL.rz-=dt)<=0){GL.rz=.09;sfx('s-land',tu?.16:.05,rnd(.7,.95))}}
  if(tu&&!p.hide&&!p.ber&&volny()&&S.safeT<=0&&Math.abs(p.x-GL.x)<46&&p.jh<50){S.death={t:.6,typ:'g'};p.jh=0;p.vx=0;p.mv=false;p.face=GL.s<0?1:-1;sfx('kosti',.7,.7);sfx('rattle',.5)}
  const kon=GL.s<0?165:2590;if((GL.x-kon)*GL.s>=0){GL.x=kon;GL.s*=-1;GL.st='stoji';GL.t=rnd(5,9);GL.h=0;sfx('rattle',tu?.55:.15,.8);if(tu){if(U.st==='prec'){U.t=Math.min(U.t,1.4);U.hl=1}else if(U.on&&U.f===1&&U.st==='plan'&&!U.tr){U.st='pozri';U.pes=0;U.an=0;U.pise=0;U.krok=null;U.tf=1;U.tx=clamp(kon+(kon<900?170:-170),160,2640)}}}}
function drawGlobus(){const k=.66,q=ATL.veci.globus[0],r=q[2]*k/2,y=FL[1].y+3;tien(GL.x,y,44);const b=svet(GL.x,y-40),c=70;tg.globalCompositeOperation='source-over';tg.clearRect(0,0,140,140);tg.save();tg.translate(c,c);tg.rotate(GL.o/r+(GL.k||0)*.03);tg.drawImage(IMG.veci,q[0],q[1],q[2],q[3],-r,-r,2*r,2*r);tg.restore();tg.globalCompositeOperation='source-atop';const l=tg.createRadialGradient(c+10,c-14,4,c,c,r);l.addColorStop(0,'rgba(18,11,14,'+(.3-.25*b)+')');l.addColorStop(1,'rgba(12,8,12,'+(.75-.3*b)+')');tg.fillStyle=l;tg.fillRect(0,0,140,140);g.drawImage(TC,0,0,140,140,GL.x+(GL.k||0)-c,y-r-GL.h-c,140,140)}
// ===== smrť a návrat =====
function hviezdy(x,y){for(let i=0;i<34;i++){const a=rnd(0,6.28),v=rnd(40,240);S.hv.push({x:x+rnd(-28,28),y:y-rnd(0,200),vx:Math.cos(a)*v,vy:Math.sin(a)*v-70,t:0,l:rnd(.7,1.5),r:rnd(3,8)})}}
function updSmrt(dt){const d=S.death,p=S.p;d.t+=dt;if(d.t>1.8&&!d.h){d.h=1;hviezdy(d.x??p.x,d.y??p.y);sfx('shard',.5,.8)}if(d.t>3){S.death=null;S.lives--;S.flash=1.3;sfx('mirror',.35);if(S.lives<=0){S.lives=3;say('Skúsim to ešte raz.',2.6)}else say('Ešte to nevzdám.',2.2);const x=p.f?1716:1310;Object.assign(p,{ber:0,x,y:FL[p.f].y,face:p.f?-1:1,hide:null,pre:null,pl:0,tr:null,jh:0,vx:0,von:0,hk:0});Object.assign(FI,{vn:0,sp:null,f:p.f,x:x-p.face*100,y:p.y,tr:null,st:'za'});S.safeT=5;S.snap=1;Object.assign(U,{st:'prec',on:0,al:0,t:6,tr:null,pise:0,an:0});for(const h of skrinky)h.o=h.tras=0}}
// ===== kreslenie =====
const N=(s,a)=>ATL[s][a].length;
function spr(c,s,a,i,x,y,fl,k=1){const I=IMG[s],A=ATL[s][a],q=A[clamp(Math.floor(i),0,A.length-1)];c.save();c.translate(x,y);c.scale(fl?-k:k,k);c.drawImage(I,q[0],q[1],q[2],q[3],q[4],q[5],q[2],q[3]);c.restore()}
const TC=document.createElement('canvas');TC.width=700;TC.height=520;const tg=TC.getContext('2d',{willReadFrequently:false});
let LAMPA=null;const SV=[[2290,560,620,1],[1258,1300,430,.35],[230,560,420,.35],[480,1130,620,.95],[540,-420,520,.45]];
function svet(x,y){let b=0;for(const [a,c,r,s] of SV)b=Math.max(b,(1-Math.hypot(x-a,(y-c)*.8)/r)*s);if(LAMPA)b=Math.max(b,1.05-Math.hypot(x-LAMPA[0],(y-LAMPA[1])*.6)/430);return clamp(b,0,1)}
function lit(s,a,i,x,y,fl,k=1,tma=0,al=1){tg.globalCompositeOperation='source-over';tg.clearRect(0,0,700,520);spr(tg,s,a,i,350,470,fl,k);const b=svet(x,y-110),dole=y>950||y<0;tg.globalCompositeOperation='source-atop';tg.fillStyle=(dole?'rgba(8,20,32,':'rgba(18,11,14,')+clamp(.52-.44*b+tma,0,.9)+')';tg.fillRect(0,0,700,520);if(b>.1){tg.fillStyle='rgba(255,170,80,'+.12*b+')';tg.fillRect(0,0,700,520)}g.globalAlpha=al;g.drawImage(TC,x-350,y-470);g.globalAlpha=1}
function tien(x,y,r,a=.5){g.save();g.translate(x,y);g.scale(1,.17);const q=g.createRadialGradient(0,0,0,0,0,r);q.addColorStop(0,'rgba(0,0,0,'+a+')');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(-r,-r,2*r,2*r);g.restore()}
function svetlo(x,y,r,c,a){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba('+c+','+a+')');q.addColorStop(.45,'rgba('+c+','+a*.36+')');q.addColorStop(1,'rgba('+c+',0)');g.save();g.globalCompositeOperation='lighter';g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r);g.restore()}
const nab=(n,x,y,fl)=>{const q=NAT[n];g.save();g.translate(x,y);if(fl)g.scale(-1,1);g.drawImage(IMG.nabytok,q[0],q[1],q[2],q[3],-q[2]/2,-q[3],q[2],q[3]);g.restore()};
const cast=(n,sx,sy,sw,sh,x,y,w,h,fl)=>{const q=NAT[n];g.save();g.translate(x,y);if(fl){g.translate(w,0);g.scale(-1,1)}g.drawImage(IMG.nabytok,q[0]+sx,q[1]+sy,sw,sh,0,0,w,h);g.restore()};
const clipTr=o=>{const q=o.tr.L.gap;g.beginPath();g.rect(0,TOP,W,q[0]-TOP);g.rect(0,q[1],W,H);g.clip()};
// skrinka: v nej Tor vykúka úzkou škárou pri dverách
function drawSkrinka(h){const p=S.p,tu=p.hide&&p.hide.t==='s'&&(p.pre?Math.abs(p.x-h.x)<60:p.hide===h),tr=h.tras?Math.sin(S.t*46)*1.6*(Math.sin(S.t*5)>0?1:0):0;tien(h.x,h.y+4,70,.45);
  if(h.o>.05){const q=NAT['skrinka-otv'];g.drawImage(IMG.nabytok,q[0],q[1],q[2],q[3],h.x-80,h.y-q[3],q[2],q[3]);if(tu)torV(h,1);return}
  nab('skrinka',h.x+tr,h.y,true);const e=tu?ease(clamp(p.pre?(p.pre.b===h?p.pre.t:1-p.pre.t):p.hk,0,1)):0;if(e>.02){const w=25*e+(p.hk<1&&!p.pre?Math.sin(p.hk*Math.PI)*34:0),x0=h.x-36,x1=h.x+36,y0=h.y-291,hh=272;g.save();g.beginPath();g.rect(x1-w,y0,w,hh);g.clip();g.fillStyle='#05070b';g.fillRect(x1-w,y0,w,hh);torV(h,e);g.restore();cast('skrinka',13,64,72,272,x0+tr,y0,72-w,hh,true);const s=g.createLinearGradient(x1-w-5,0,x1-w+7,0);s.addColorStop(0,'rgba(150,125,95,.5)');s.addColorStop(.4,'rgba(0,0,0,.75)');s.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=s;g.fillRect(x1-w-5,y0,12,hh)}}
function torV(h,e){const v=S.t%5<2.2?Math.sin(S.t%5/2.2*Math.PI)*7:0;lit('tor','stojan',S.t%4<.14?9:8,h.x+(h.t==='s'?(h.o>.05?6:24-v):h.t==='r'?6-v:0),h.y-12,false,1,h.o>.05?0:.18);if(!(h.o>.05)){const q=g.createLinearGradient(0,h.y-175,0,h.y-95);q.addColorStop(0,'rgba(5,6,10,0)');q.addColorStop(1,'rgba(5,6,10,.93)');g.fillStyle=q;g.fillRect(h.x-60,h.y-175,120,180)}}
function drawSkrina(h){const p=S.p,tu=p.hide===h;tien(h.x,h.y+4,120,.45);nab('skrina',h.x,h.y);if(tu){const e=ease(clamp(p.hk,0,1)),w=34*e+Math.sin(p.hk*Math.PI)*20,x0=h.x-68,y0=h.y-321;g.save();g.beginPath();g.rect(x0+66-w,y0,w,295);g.clip();g.fillStyle='#070405';g.fillRect(x0,y0,66,295);torV({...h,x:h.x-22},e);g.restore();cast('skrina',19,27,66,295,x0,y0,66-w,295);g.fillStyle='rgba(0,0,0,.5)';g.fillRect(x0+66-w-1,y0,4,295)}}
function drawTorVzadu(h){const p=S.p;if(!p.hide||p.hide!==h&&!(h.t==='l'&&p.hide.t==='l'))return;}
function drawKrycie(){const p=S.p,h=p.hide;if(!h||!['l','k','t','j'].includes(h.t))return;const e=ease(clamp(p.hk,0,1)),y0=FL[h.f].y;
  if(h.t==='j'){const v=p.hk>=1&&!(U.on&&U.f===0&&Math.abs(U.x-h.x)<200)?Math.sin(S.t*1.4)*2:0;lit('tor',p.hk<1?'chodza':'stojan',p.hk<1?p.hk*20:S.t%4<.14?9:8,lerp(p.hx0,h.x+2,e)+v,lerp(y0,h.y-34,e),false);return}
  if(h.t==='k'){lit('tor',p.hk<1?'chodza':'stojan',p.hk<1?p.hk*20:S.t%4<.14?9:8,lerp(p.hx0,h.x-24,e)+(S.t%5<2?Math.sin(S.t%5/2*Math.PI)*6:0),lerp(y0,h.y-4,e),false,1,.12);return}
  const x=p.pl&&!p.von?p.x:lerp(p.hx0,p.pl?p.x:h.x,e),d=h.t==='t'?-10:-20,y=lerp(y0,h.y+d,e);if(e<.45){lit('tor','tichy',p.hk*14,x,y,p.face<0);return}
  lit('tor','plazi',p.mv?cyk(p.wd,130,16):4,x-(p.face<0?-18:18),y,p.face<0,1,.06)}
function drawTor(back){const p=S.p;if(S.flash>.65)return;if(S.death){if(!back)drawSmrt();return}if(p.hide||back!==!!p.tr)return;if(S.fin&&S.fin.t<5){const t=S.fin.t;tien(p.x,p.y+2,50);if(t<1){lit('tor','hak',0,p.x,p.y+4,false);return}if(t<5){const i=((t-1)*4.7/6.283%1)*15.9;lit('tor','zvoni',i,p.x,p.y+4,false);return}}const bl=S.safeT>0?.8+.2*Math.cos(S.safeT*7):1;
  if(p.tr){g.save();if(p.tr.clip)clipTr(p);if(p.tr.L.reb)lit('tor','rebrik',p.wd/42%6,p.x,p.y+4,false);else lit('tor',p.mv?'chodza':'stojan',p.mv?cyk(p.wd,200,24):0,p.x,p.y+4,p.face<0);g.restore();return}
  tien(p.x,p.y+2,56*(1-Math.min(.5,p.jh/300)));let a='stojan',i=0;if(p.ber){a='zdvihne';i=(p.ber<.5?p.ber*2:2-p.ber*2)*9}else if(p.jh){const u=clamp((570-p.jv)/1140,0,.999);a=p.sk?'beh':'hak';i=p.sk?4+u*5:1}else if(p.mv){const b=Math.abs(p.vx)>230;a=b?'beh':'chodza';i=b?cyk(p.wd,270,16):cyk(p.wd,200,24)}
  lit('tor',a,i,p.x,p.y+4-p.jh,p.face<0,1,0,bl)}
const HK=[[55,355],[70,360],[135,340],[175,265],[185,180],[138,120],[120,100],[120,100],[142,107],[190,165],[185,250],[172,330],[142,355],[128,360],[115,360],[102,360]];
function drawSmrt(){const d=S.death,p=S.p;if(d.t>1.8)return;if(d.typ==='g'){tien(p.x,p.y+2,60);lit('tor','rozpad',Math.min(3,(d.t-.6)*7),p.x,p.y+4,p.face<0);return}const f=clamp(d.t*11,0,15),i=Math.min(14,f|0),h=[lerp(HK[i][0],HK[i+1][0],f-i),lerp(HK[i][1],HK[i+1][1],f-i)],e=ease(clamp((f-5)/3,0,1));d.x=lerp(p.x,U.x+U.dir*h[0],e);d.y=f<8?p.y+4:Math.min(p.y+4,U.y-h[1]+253);if(f<8)lit('tor','stojan',0,d.x,p.y+4,U.dir>0);else lit('tor','hak',d.t*13%12,d.x,d.y,U.dir>0)}
function ucSn(){let a='pocuva',i=0;if(S.fin&&U.uc)return [U.uc[0],Math.floor(clamp(U.uc[1],0,N('ucitel',U.uc[0])-1))];if(U.st==='chyti'){a='chyti';i=U.ch*11}else if(U.st==='honi'){a=U.zp>0?'pocuva':'nahana';i=U.zp>0?0:cyk(U.wd,430,16)}else if(U.nas&&U.krok&&U.krok[0]==='stojan'){a=U.nas;i=clamp(U.at/(U.vs?3.4:2.2),0,.999)*N('ucitel',a)}else if(U.an){a=U.an;i=U.at/2.6*(N('ucitel',a)-1)}else if(U.mv){a='chodi';i=cyk(U.wd,215,24)}else if(U.pise){a='pes';i=12.5+Math.sin(S.t*9)*1.6+Math.sin(S.t*2.3)}else if(U.krok&&U.krok[0]==='pozri'){a='hlada';i=Math.min(1,U.at/2.4*1.2)*19}else if(U.lk){a=U.at<1.7?'hlada':'pocuva';i=U.at<1.7?clamp(U.at*7,0,8):4}return [a,Math.floor(clamp(i,0,N('ucitel',a)-1))]}
function lampas(){LAMPA=null;if(!U.on||U.st==='pri'||U.al<=0)return;const [a,i]=ucSn(),h=HAK[a][i];if(a==='nahana'||a==='chyti'){LAMPA=[U.x+U.dir*70,U.y-190,.8];return}const x=U.x+U.dir*h[0],y=U.y+5+h[1];LAMPA=[x,y+48,U.al,1,y]}
function drawUcitel(back){if(!U.on||U.st==='pri'||back!==!!U.tr)return;const [a,i]=ucSn(),fl=U.dir<0;g.save();if(U.tr&&U.tr.clip)clipTr(U);else tien(U.x,U.y+2,90,.5*U.al);lit('ucitel',a,i,U.x,U.y+5,fl,1,0,U.al);
  if(LAMPA&&LAMPA[3]){g.globalAlpha=U.al;g.save();g.translate(LAMPA[0],LAMPA[4]+2);g.rotate(Math.sin(U.wd/34+S.t*1.5)*.09);nab('lampas',0,72);g.restore();g.globalAlpha=1}g.restore();
  if(LAMPA)svetlo(LAMPA[0],LAMPA[1],430,'255,160,70',.42*LAMPA[2]*(1+.05*Math.sin(S.t*11)));
  if(U.st==='pozri'&&!U.an||U.st==='honi'&&U.zp>0){g.save();g.font='700 74px "EB Garamond",serif';g.textAlign='center';g.fillStyle=U.st==='honi'?'#ffb35c':'#f3e9d2';g.shadowColor='#000';g.shadowBlur=14;g.fillText(U.st==='honi'?'!':'?',U.x,U.y-400);g.restore()}}
// za sklom dverí sa najprv objaví svetlo a tieň
function drawPrichod(){if(U.st!=='pri')return;const u=clamp((2.4-U.t)/1.6,0,1),bl=.85+.15*Math.sin(S.t*9);if(U.f===0){g.save();g.beginPath();g.moveTo(1170,1385);g.lineTo(1170,1150);g.quadraticCurveTo(1180,1070,1258,1032);g.quadraticCurveTo(1336,1070,1346,1150);g.lineTo(1346,1385);g.clip();svetlo(1290,1290,260,'255,150,60',.75*u*bl);const x=lerp(1390,1262,ease(u));tg.globalCompositeOperation='source-over';tg.clearRect(0,0,700,520);spr(tg,'ucitel','pocuva',6,350,470,true);tg.globalCompositeOperation='source-in';tg.fillStyle='#0a0708';tg.fillRect(0,0,700,520);g.globalAlpha=.88*u;g.drawImage(TC,x-350,1590-470);g.restore();svetlo(1258,1600,300,'255,150,60',.3*u*bl)}
  else{svetlo(2712,640,330,'255,150,60',.6*u*bl);svetlo(2640,800,320,'255,150,60',.25*u*bl)}}
function drawFifo(back,skr){if(back!==!!FI.tr||!!skr!==FI.vn>0)return;let i=0;const a=FI.an;if(a==='beh')i=cyk(FI.wd,205,N('fifo','beh'));else if(a==='sedi'){const n=N('fifo','sedi'),v=FI.t*7%(2*n-2);i=v<n?v:2*n-2-v}else i=FI.t*14%N('fifo',a);g.save();if(FI.tr&&FI.tr.clip)clipTr(FI);else tien(FI.x,FI.y+2,46);const e=ease(FI.vn||0),sp=FI.sp;lit('fifo',a,i,FI.x+(e?sp.d*e:0),e?lerp(FI.y+4,sp.y-18,e):FI.y+4,FI.dir<0,1,.08*e);g.restore()}
function kamera(dt){const p=S.p,Z=S.Z=ZK,w=VW/Z,h=VH/Z,tx=w>=W?(W-w)/2:clamp(p.x+p.face*70-w/2,0,W-w),ty=clamp(p.y-(TEL?300:330)-h/2+(p.f?0:40),TOP,H-h);if(S.snap){S.cam=tx;S.camY=ty;S.snap=0;return}const k=1-Math.exp(-dt*3.4);S.cam+=(tx-S.cam)*k;S.camY+=(ty-S.camY)*k}
// ===== zvonica, úvod a záver =====
function drawZvonica(){svetlo(STU.x,STU.y-10,80,'255,190,190',.2+.06*Math.sin(S.t*2.6));spr(g,'veci','stuha',0,STU.x,STU.y+22,false,.62);const q=NAT.rebrik;g.save();g.beginPath();g.rect(0,134,W,900);g.rect(0,TOP,W,-118-TOP);g.clip();tien(440,746,60,.35);g.drawImage(IMG.nabytok,q[0],q[1],q[2],q[3],390,744-q[3],q[2],q[3]);g.drawImage(IMG.nabytok,q[0],q[1],q[2],120,390,-214,q[2],120);g.restore();
  const z=NAT.zvon,a=S.zv||0;g.save();g.translate(BELL.x,BELL.y+18);g.rotate(a);if(S.fin&&S.fin.t>.9||S.zvoni)spr(g,'veci','zvon-srdce',0,Math.sin(a)*-26,250,false,.75);g.drawImage(IMG.nabytok,z[0],z[1],z[2],z[3],-z[2]/2,-18,z[2],z[3]);if(S.fin&&S.fin.t>.9||S.zvoni){const h=NAT.zvon[3];g.save();g.beginPath();g.rect(-60,h-34,120,90);g.clip();spr(g,'veci','zvon-srdce',0,Math.sin(a)*-26,h+22,false,.75);g.restore()}g.restore()}
const smer=(o,Z,tx,ty,dt,v=2.2)=>{const w=VW/Z,h=VH/Z,k=S.snap?1:1-Math.exp(-dt*v),cx=S.cam+VW/S.Z/2,cy=S.camY+VH/S.Z/2,nx=lerp(cx,w>=W?W/2:clamp(tx,w/2,W-w/2),k),ny=lerp(cy,clamp(ty,TOP+h/2,H-h/2),k);S.Z=S.snap?Z:lerp(S.Z,Z,k);S.cam=nx-VW/S.Z/2;S.camY=ny-VH/S.Z/2;S.snap=0};
const ZC=()=>Math.min(VH/(H-TOP),VW/W);
const UVT=[[.6,4.4,'Tieň Mesiaca vláči Elu z domu do domu.'],[4.9,8.8,'Zvonu zobral srdce. Kým nezazvoní, učiteľ nikoho nepustí.'],[9.3,13.6,'Čierna stopa! Fifo vrčí. Tadiaľto ju niesol.']];
const FNT=[[5.2,8.8,'„Zvoní? Tak teda… koniec vyučovania.“'],[14,17.4,'Zvon ho vyplašil. Tam je! Nesie Elu!'],[17.8,21.6,'Letí ku kolotoču.'],[22.2,25.6,'Na okne ostala jej stuha. Fifo, ideme!']];
// skratka na skúšanie: Tor stojí pri zvone so srdcom, ▼ spustí záver
function finale(){start0();S.uv=0;S.zv=0;S.klik=0;S.t=0;S.mam=1;const p=S.p;p.f=2;p.y=FL[2].y;p.x=BELL.x-20;p.face=1;S.snap=1;say('Stlač ▼ a zazvoň.',4)}
function updUvod(dt){const t=S.uv+=dt;S.zv=Math.sin(t*2.1)*.13*clamp((t-3.5)/1.5,0,1)*clamp((11-t)/2,0,1);if(t<4.3)smer(0,ZC(),W/2,0,dt);else if(t<8.7)smer(0,ZK*1.15,BELL.x,-420,dt,1.8);else smer(0,ZK,S.p.x+70,S.p.y-330,dt,2);
  if(t>8.9){FI.dir=1;const v=t-8.9;if(v<.5){FI.an='beh';FI.x=lerp(1200,1236,v*2);FI.wd+=dt*160}else if(v<3){FI.an='hrabe';FI.t=(v*.55)%1.1}else FI.an='sedi';if(!S.vid.vr&&v>.6){S.vid.vr=1;sfx('vrci',.7)}}
  if(t>.7&&(pressed.D||pressed.U||pressed.L||pressed.R||pressed.F||S.klik)||t>13.8){S.uv=0;S.zv=0;S.snap=t<13;FI.an='sedi';S.klik=0;S.t=0;say('Srdce zvona musel nechať niekde v škole.',3.8)}}
function updFin(dt){const f=S.fin,p=S.p,t=f.t+=dt;p.mv=false;
  if(t<1)smer(0,ZK*1.15,BELL.x,-400,dt,3);
  else if(t<5){if(!f.a){f.a=1;sfx('zvon-veza',.95);p.x=BELL.x+4}S.zv=Math.sin((t-1)*4.7)*.34*Math.min(1,(t-1)*2);smer(0,ZK*1.15,BELL.x,-400,dt,3)}
  else{S.zv=(S.zv||0)*Math.exp(-dt*.8)*1;
    if(!f.b){f.b=1;Object.assign(U,{on:1,al:1,f:0,x:1720,y:1662,dir:-1,tr:null,st:'fin',pise:0,an:0});S.snap=1;for(const h of skrinky)h.o=h.tras=0}
    if(t<9){U.uc=['koniec',(t-5)/3.9*23.9];smer(0,ZK*1.2,1600,1400,dt,3)}
    else if(t<12){const o=U.x;U.x=Math.max(1262,U.x-170*dt);U.wd+=o-U.x;U.uc=['chodi',cyk(U.wd,215,24)];smer(0,ZK*1.2,1480,1400,dt,3)}
    else if(t<13.2){if(!f.c){f.c=1;sfx('door',.6)}U.al=clamp(1-(t-12)*1.1,0,1);U.y=lerp(1662,1588,clamp(t-12,0,1));U.wd+=90*dt;U.uc=['chodi',cyk(U.wd,215,24)]}
    else if(t<21.6){if(!f.d){f.d=1;S.snap=1;U.on=0;sfx('tien',.75);p.x=770;p.face=1}smer(0,ZK*.92,lerp(1050,1500,ease(TIE())),-430,dt,2.5)}
    else if(t<25.8){if(!f.e){f.e=1;S.snap=1;p.face=-1}smer(0,ZK*1.7,690,-250,dt,3)}
    else{smer(0,ZC(),W/2,0,dt,1.6);if(t>28.6){S.zvoni=1;S.fin=null;S.kon=.01}}
    if(pressed.D||pressed.U||S.klik){S.klik=0;const n=[13.2,21.6,25.8].find(q=>q>t+.4);if(n){f.t=n;S.snap=0}}}}
function titul(){const t=S.uv||S.fin.t,T=S.uv?UVT:FNT;for(const [a,b,x] of T)if(t>a&&t<b){g.save();g.globalAlpha=clamp(Math.min((t-a)*2.5,(b-t)*2.5),0,1);g.translate(VW/2,VH-46);g.scale(UI,UI);pil(x,0,0,'600 25px "EB Garamond",serif','#f3e9d2');g.restore()}}
function pil(t,x,y,f,c){g.font=f;g.textAlign='center';const w=g.measureText(t).width+34;g.fillStyle='rgba(10,8,22,.8)';g.beginPath();g.roundRect(x-w/2,y-25,w,36,18);g.fill();g.fillStyle=c;g.fillText(t,x,y)}
function hud(){const n=3;g.save();g.translate(VW,0);g.scale(UI,UI);g.fillStyle='rgba(10,8,20,.62)';g.beginPath();g.roundRect(-n*36-22,12,n*36+14,48,24);g.fill();const I=IMG.zivot,k=I.naturalWidth/2;for(let i=0;i<n;i++)g.drawImage(I,i<S.lives?0:k,0,k,I.naturalHeight,-14-n*36+i*36,16,38,38);{g.fillStyle='rgba(10,8,20,.62)';g.beginPath();g.arc(-46,100,33,0,7);g.fill();const q=NAT.zvon,k=.2;g.drawImage(IMG.nabytok,q[0],q[1],q[2],q[3],-46-q[2]*k/2,76,q[2]*k,q[3]*k);if(!S.mam)g.globalAlpha=.4+.25*Math.sin(S.t*3);if(!S.mam)g.filter='none';spr(g,'veci','zvon-srdce',0,-46,132,false,S.mam?.3:.22);g.globalAlpha=1;const u=TAT.ulomok2;g.fillStyle='rgba(10,8,20,.62)';g.beginPath();g.roundRect(-172,76,86,46,23);g.fill();g.drawImage(IMG.tien,u[0],u[1],u[2],u[3],-162,80,u[2]*38/u[3],38);g.font='600 22px "EB Garamond",serif';g.textAlign='left';g.fillStyle='#e6ecff';g.fillText(S.ul+'/6',-130,107)}g.restore();
  const m=near();if(m){const x=clamp((S.p.x-S.cam)*S.Z,170,VW-170),y=Math.max(110,(S.p.y-S.p.jh-S.camY)*S.Z-(TEL?178:150));g.save();g.translate(x,y);g.scale(UI,UI);pil(m.lab,0,0,'600 21px "EB Garamond",serif','#ffe9b8');g.restore()}
  else if(S.p.hide&&S.p.hk>=1&&S.t-(S.rad||0)<9){const s=S.p.hide.t;if(s==='l'||s==='s'){g.save();g.translate(VW/2,VH-34);g.scale(UI,UI);if(!TEL)pil(s==='l'?'◀ ▶ plaziť sa za lavicami':'◀ ▶ preliezť do vedľajšej skrinky',0,0,'600 21px "EB Garamond",serif','#ffe9b8');g.restore()}}
  const q=S.msg;if(q){g.save();g.globalAlpha=clamp(Math.min(q.a*5,(q.d-q.a)*4),0,1);g.translate(VW/2,44);g.scale(UI,UI);pil(q.t,0,0,'600 23px "EB Garamond",serif','#f3e9d2');g.restore()}}
function render(){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#07050c';g.fillRect(0,0,VW,VH);if(nacit<8)return;lampas();g.save();g.scale(S.Z,S.Z);g.translate(-S.cam,-S.camY);g.drawImage(IMG.skola,0,TOP);drawStopa();drawTien();drawZvonica();
  g.save();g.strokeStyle='rgba(225,222,210,.5)';g.lineWidth=2.4;g.lineCap='round';for(const [x,y,a,b,c] of krieda){g.beginPath();g.moveTo(x-a/2,y-b/2);g.quadraticCurveTo(x+c,y+c*.4,x+a/2,y+b/2);g.stroke()}g.restore();
  drawPrichod();if(!S.mam)svetlo(SRD.x,SRD.y-46,150,'170,200,255',.3+.08*Math.sin(S.t*2.4));
  tien(185,1609,70,.4);nab('podstavec',185,1606);if(!S.mam||S.p.ber&&S.p.ber<.45){if(SRD.x!==185)tien(SRD.x,SRD.y+2,34);spr(g,'veci','zvon-srdce',0,SRD.x,SRD.y,false,1)}drawUlomky();tien(STO.x,STO.y+2,60,.4);nab('stojan',STO.x-14,STO.y);
  // učiteľ aj Tor na schodoch idú pri stene, preto sú za nábytkom
  drawUcitel(true);drawFifo(true);drawTor(true);if(U.on&&(U.st==='vojde'||U.st==='odide'))drawUcitel(false);
  for(const h of HID){if(h.t==='s')drawSkrinka(h);else if(h.t==='r')drawSkrina(h)}
  drawFifo(false,1);tien(TRU.x,TRU.y+3,130,.4);nab('truhla',TRU.x,TRU.y);drawKrycie();for(const h of HID){if(h.t==='k'){tien(h.x,h.y+2,150,.35);nab('kabaty',h.x,h.y)}else if(h.t==='l'){tien(h.x,h.y+2,130,.4);nab(h.i===1?'lavica2':'lavica1',h.x,h.y)}else if(h.t==='t'){tien(h.x,h.y+2,170,.4);nab('katedra',h.x,h.y);const fx=h.x+45,fy=h.y-185;svetlo(fx,fy,38,'255,190,90',.95);svetlo(fx,fy,330,'255,160,70',.26*(1+.05*Math.sin(S.t*8)))}}
  if(!(U.on&&(U.st==='vojde'||U.st==='odide')))drawUcitel(false);drawFifo(false);drawTor(false);drawGlobus();
  for(const q of S.hv){const a=1-q.t/q.l,r=q.r*(.6+.4*Math.sin(q.t*20));g.save();g.translate(q.x,q.y);g.rotate(q.t*4);g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,220,130,'+a+')';g.beginPath();for(let i=0;i<8;i++){const u=i*Math.PI/4,R=i%2?r*.38:r*1.5;g.lineTo(Math.cos(u)*R,Math.sin(u)*R)}g.fill();g.restore()}
  g.restore();const v=g.createRadialGradient(VW/2,VH/2,VH*.45,VW/2,VH/2,VW*.62);v.addColorStop(0,'rgba(3,3,8,0)');v.addColorStop(1,'rgba(3,3,8,.55)');g.fillStyle=v;g.fillRect(0,0,VW,VH);if(S.uv||S.fin)titul();else if(!S.kon)hud();
  if(S.flash>0){g.fillStyle='rgba(6,8,20,'+ease(clamp(Math.min(1.3-S.flash,S.flash)/.5,0,1))+')';g.fillRect(0,0,VW,VH)}
  if(S.kon){const a=clamp(S.kon,0,1);g.fillStyle='rgba(6,6,14,'+.86*a+')';g.fillRect(0,0,VW,VH);g.globalAlpha=a;g.textAlign='center';g.fillStyle='#ffe3a3';g.font='700 52px "EB Garamond",serif';g.fillText('Vyučovanie sa skončilo',VW/2,300);g.fillStyle='#f3e9d2';g.font='500 27px "EB Garamond",serif';g.fillText('Tieň odniesol Elu ku kolotoču. Úlomky Mesiaca: '+S.ul+' zo 6',VW/2,352);if(S.kon>1.2)pil('▼ hrať znova',VW/2,430,'600 25px "EB Garamond",serif','#ffe9b8');g.globalAlpha=1}}
function hudba(dt){if(!started)return;const k=1-Math.exp(-dt*3),to=(a,v)=>{a.volume=clamp(a.volume+((mute?0:v)-a.volume)*k,0,1)},ho=U.on&&U.st==='honi'||S.death,p=S.p,d=U.on?Math.abs(U.x-p.x)+(U.f!==p.f?900:0):9999,bl=U.on?clamp(1-d/2200,0,1):0;to(AU.mus,ho?.03:.32-.2*bl);to(AU.chase,ho?.42:0);to(AU.kluce,U.on&&(U.mv||U.st==='pri')&&U.st!=='honi'?.12+.5*bl:0)}
function update(dt){S.t+=dt;pad();if(S.kon){S.kon+=dt;if(S.kon>1.2&&(pressed.D||pressed.U))start0()}else{if(S.uv){updUvod(dt)}else if(S.fin){updFin(dt);updFifo(dt)}else{if(pressed.F)labka();if(S.death)updSmrt(dt);else updTor(dt);updUcitel(dt);updFifo(dt);updGlobus(dt);if(!S.fin)kamera(dt)}}
  const p=S.p;if(p.hide&&!S.ph)S.rad=S.t;S.ph=!!p.hide;S.safeT=Math.max(0,S.safeT-dt);S.flash=Math.max(0,S.flash-dt);if(S.msg&&(S.msg.a+=dt)>S.msg.d)S.msg=null;for(const q of S.hv){q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=60*dt}S.hv=S.hv.filter(q=>q.t<q.l);hudba(dt);for(const k in pressed)pressed[k]=false}
start0();let last=0;const L=window.SKOLA={S,keys,pressed,update,render,HID,skryty,get U(){return U},get FI(){return FI},chyt,GL,get SRD(){return SRD},stop:false};
requestAnimationFrame(function loop(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;if(!L.stop&&nacit>=8){update(dt);render()}requestAnimationFrame(loop)});
})();
