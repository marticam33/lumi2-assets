// Tor Tales – skúška školy „Kto sa pohne“: učiteľ počíta pomôcky, Tor pred ním stojí ako kostra. Mimo živej hry.
(()=>{
const cv=document.getElementById('c'),g=cv.getContext('2d'),VH=720;let VW=1280;
function fit(){VW=Math.round(Math.max(900,Math.min(1800,VH*innerWidth/innerHeight)));cv.width=VW;cv.height=VH;const s=Math.min(innerWidth/VW,innerHeight/VH);cv.style.width=Math.round(VW*s)+'px';cv.style.height=Math.round(VH*s)+'px'}
addEventListener('resize',fit);fit();
const MOB=matchMedia('(pointer:coarse)').matches,TEL=MOB&&Math.min(innerWidth,innerHeight)<600,ZK=TEL?.72:.58,UI=TEL?1.3:1,W=2880,H=2590,TOP=-900;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u,ease=u=>u*u*(3-2*u),rnd=(a,b)=>a+Math.random()*(b-a),cyk=(d,c,n)=>((d/c*n)%n+n)%n;
const IMG={},OBR=['skola','pomocky','nabytok','tor','ucitel','fifo','veci','zivot','tien'];let nacit=0;for(const k of OBR){const i=IMG[k]=new Image();i.onload=()=>nacit++;i.src='img/'+k+'.webp?v=1'}
// ===== ovládanie a zvuk =====
const keys={},pressed={},MAP={ArrowLeft:'L',KeyA:'L',ArrowRight:'R',KeyD:'R',ArrowUp:'U',KeyW:'U',Space:'U',ArrowDown:'D',KeyS:'D',KeyE:'D',Enter:'D'};
let started=false,mute=false,hlas=null;const AU={},SFX={};
function audio(){if(started)return;started=true;for(const [k,n] of [['mus','hudba-dom3-skola'],['chase','hudba-dom3-ucitel'],['kluce','ucitel-kluce']]){const a=AU[k]=new Audio('snd/'+n+'.mp3');a.loop=true;a.volume=0;a.play().catch(()=>{})}}
function sfx(n,v=.4,r=1){if(!started||mute)return;const a=SFX[n]||(SFX[n]=new Audio('snd/'+n+'.mp3')),c=a.cloneNode();c.volume=clamp(v,0,1);c.playbackRate=r;c.play().catch(()=>{});return c}
// reč: vždy znie len jeden hlas
function rec(n,v=.9){if(hlas)hlas.pause();hlas=sfx(n,v)||null}
const kd=k=>{if(!keys[k])pressed[k]=true;keys[k]=true;audio()},ku=k=>{keys[k]=false};
addEventListener('keydown',e=>{const k=MAP[e.code];if(k){if(e.code==='Space'&&!keys.U)pressed.J=true;kd(k);e.preventDefault()}});addEventListener('keyup',e=>{const k=MAP[e.code];if(k)ku(k)});addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
for(const b of document.querySelectorAll('[data-k]')){const k=b.dataset.k;b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(x){}b.classList.add('on');kd(k)});for(const v of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(v,()=>{b.classList.remove('on');ku(k)})}
cv.addEventListener('pointerdown',e=>{audio();if(S.pz){const r=cv.getBoundingClientRect();tukPz((e.clientX-r.left)*VW/r.width,(e.clientY-r.top)*VH/r.height);return}if(S.kon>1.2)start0();else if(S.uv||S.fin)S.klik=1});
document.getElementById('znova').onclick=e=>{e.currentTarget.blur();start0()};document.getElementById('finale').onclick=e=>{e.currentTarget.blur();audio();finale()};document.getElementById('zvuk').onclick=e=>{mute=!mute;if(mute&&hlas)hlas.pause();audio();e.currentTarget.style.opacity=mute?.4:1;e.currentTarget.blur()};
// ovládač: ✕ skok, □ činnosť
const PAD={};function pad(){const G=(navigator.getGamepads?[...navigator.getGamepads()]:[]).find(x=>x);if(!G)return;const b=i=>G.buttons[i]&&G.buttons[i].pressed,x=G.axes[0]||0,y=G.axes[1]||0,N={L:b(14)||x<-.4,R:b(15)||x>.4,U:b(12)||y<-.6||b(0),D:b(13)||y>.6||b(2)};if(b(0)&&!PAD.J)pressed.J=true;PAD.J=b(0);for(const k in N){if(N[k]&&!PAD[k])kd(k);if(!N[k]&&PAD[k])ku(k);PAD[k]=N[k]}}
// ===== svet: f −1 pivnica, 0 kabinet a chodba, 1 trieda, 2 zvonica (len v závere) =====
const FL={'-1':{y:2440,x0:700,x1:2110},0:{y:1662,x0:110,x1:2740},1:{y:836,x0:110,x1:2740},2:{y:-92,x0:240,x1:850}};
const SCH={a:0,b:1,pts:[[2530,1662],[2462,1536],[1970,974],[1800,782],[1716,836]],gap:[768,932]},PX=2105,REB={a:-1,b:0,reb:1,pts:[[PX,2440],[PX,1700],[PX,1662]],gap:[1640,1806]},BELL={x:640,y:-660};
// pomôcky, ktoré učiteľ počíta
const POM=[{n:'sova',t:'sova',f:0,x:1915},{n:'motyle',t:'motýle',f:0,x:1535},{n:'globus',t:'glóbus',f:0,x:840},{n:'dvojnik',t:'kostra',f:0,x:250},{n:'planety',t:'planéty',f:1,x:1255},{n:'velryba',t:'veľryba',f:1,x:520}];
const zad=f=>f?806:1608,POD=[{f:0,x:1745},{f:1,x:890},{f:1,x:2200}],STO={f:0,x:600,sto:1},SKR={f:1,x:2490};
const PODY=p=>p.sto?zad(0)-34:zad(p.f)-54;
// úlomky sú priamo na pomôckach; h = ako sa po ne siaha
const ULO=[{f:0,x:1950,y:1462,d:20,t:'zo sovy'},{f:0,x:1628,y:1500,d:16,t:'od motýľov'},{f:0,x:840,y:1492,d:24,t:'z glóbusu',zv:1},{f:0,x:283,y:1484,d:40,t:'z ruky dvojníka'},{f:1,x:352,y:684,d:30,t:'z papule veľryby'},{f:1,x:2498,y:640,d:20,t:'zo skrine',zv:1,sk:1}];
const DOS=[{f:0,x:2335,y:1664,n:'doska0'},{f:1,x:1545,y:838,n:'doska1'}];
const KLX=1330,LANO=960,KLUCX=1330;
const POZY=[['hod',9],['hod',11],['hak',1],['hak',5],['hak',7],['beh',7],['tichy',9],['nasadi',7]];
const S={t:0,kon:0};let U,FI;
function start0(){if(hlas)hlas.pause();Object.assign(S,{t:0,kon:0,lives:3,zv:0,zvoni:0,klik:0,cam:0,camY:H,Z:ZK,snap:1,safeT:0,flash:0,msg:null,death:null,hv:[],vid:{},fin:null,uv:.01,ul:0,pz:null,mes:0,kl:0,pok:0,poz:0,clona:null,nes:null,skr:0,glo:0,vol:0,p:{f:0,x:1258,y:1588,face:1,vx:0,wd:0,jh:0,jv:0,mv:false,pod:null,pz:null,tr:null}});for(const u of ULO)u.z=0;for(const d of DOS)d.v=0;
  U={on:0,st:'plan',f:0,x:2520,y:1662,dir:-1,wd:0,al:1,n:0,plan:[],krok:null,tr:null};FI={on:1,f:0,x:1330,y:1662,dir:1,wd:0,an:'sedi',t:0,tr:null};S.p.al=0}
const say=(t,d=3.2)=>{S.msg={t,d,a:0}},raz=(k,t,d)=>{if(!S.vid[k]){S.vid[k]=1;say(t,d);return true}};
function start(o,hore,L=SCH){const P=hore?L.pts:[...L.pts].reverse(),d=[];let s=0;for(let i=1;i<P.length;i++){s+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);d.push(s)}o.tr={P,d,s:0,hore,L};o.vx=0}
function krokTr(o,ds){const T=o.tr,n=T.d.length-1;T.s=clamp(T.s+ds,0,T.d[n]);let i=0;while(i<n&&T.s>T.d[i])i++;const a=i?T.d[i-1]:0,u=(T.s-a)/(T.d[i]-a),A=T.P[i],B=T.P[i+1];o.x=lerp(A[0],B[0],u);o.y=lerp(A[1],B[1],u);T.clip=T.L.reb||(T.hore?i<n:i>0);T.sm=T.hore?-1:1;const kon=v=>{o.f=v?T.L.b:T.L.a;o.y=FL[o.f].y;o.tr=null;return true};if(T.s>=T.d[n])return kon(T.hore);if(T.s<=0)return kon(!T.hore);return false}
function chod(o,tf,tx,sp,dt){o.mv=true;if(o.tr){o.dir=o.tr.sm||o.dir;krokTr(o,sp*dt);o.wd+=sp*dt;return false}const hore=tf>o.f,ine=tf!==o.f,cx=ine?(hore?SCH.pts[0]:SCH.pts[4])[0]:tx,d=cx-o.x;if(Math.abs(d)<=sp*dt+1){o.x=cx;if(ine){start(o,hore);return false}o.mv=false;return true}o.dir=Math.sign(d);o.x+=o.dir*sp*dt;o.wd+=sp*dt;o.y=FL[o.f].y;return false}
// ===== Tor =====
const volny=()=>!S.death&&!S.nes&&!S.clona&&!(S.flash>.5)&&!S.kon;
const hraj=()=>!S.uv&&!S.fin;
const DZ=240;// od koľkých pixelov sa už nestihne postaviť na podstavec
function naPod(q){const p=S.p;p.pod=q;p.px=p.x;p.pu=0;p.vx=0;p.jh=0;p.mv=false;p.pdal=!(U.on&&U.st==='honi'&&U.f===p.f&&Math.abs(U.x-p.x)<DZ);p.pz=null;S.poz2=0;sfx('s-place',.3,1.3)}
const akcia=(t,an,fn)=>{const p=S.p;p.ber={t:0,d:t,an,fn};p.vx=0;p.mv=false;p.pz=null};
function near(){const p=S.p;if(!volny()||!hraj()||p.tr||p.jh||p.pod||p.ber||S.pz)return null;const bl=(a,r)=>Math.abs(p.x-a)<r,honi=U.on&&U.st==='honi'&&U.f===p.f;
  const pod=[...POD,STO].find(q=>q.f===p.f&&bl(q.x,75));
  if(p.f===-1){if(!S.vol&&bl(KLX,110))return {lab:'▼ otvoriť klietku',D:()=>{p.face=p.x<KLX?1:-1;akcia(.8,'zdvih2',()=>{S.vol=.01;sfx('door',.5,1.3);sfx('bark',.6);rec('t-fifo')})}};if(bl(LANO,90))return S.vol>=1?{lab:'▼ zazvoniť spolu s Fifom',D:()=>{S.fin={t:0};p.vx=0;p.mv=false}}:{lab:'Lano od zvona. Sám ho neutiahnem.'};return null}
  if(honi&&pod&&Math.abs(U.x-p.x)>DZ)return {lab:'▼ zamrznúť na podstavci',D:()=>naPod(pod)};
  for(const u of ULO)if(!u.z&&u.f===p.f&&bl(u.x,62))return {lab:'▼ vziať úlomok '+u.t,D:()=>{p.face=u.x<p.x-4?-1:1;if(u.sk){S.skr=.01;sfx('door',.45,1.1)}if(u.zv&&!u.sk){S.glo=.01;sfx('squeak',.5,.7)}akcia(u.sk?1:.75,'zdvih2',()=>{u.z=1;u.t0=S.t;S.ul++;sfx('shard',.4,1.1+S.ul*.05);if(u.zv)hluk(u.f,u.x);if(S.ul===6)say('Mám všetkých šesť! Modelu planét chýba Mesiac.',4);else raz('ulo','Úlomok Mesiaca! Vypadol Tieňu.',2.8)})}};
  if(p.f===1&&S.mes>2.2&&!S.kl&&bl(KLUCX,95))return {lab:'▼ vziať kľúč od pivnice',D:()=>akcia(.9,'zdvihne',()=>{S.kl=1;S.klT=S.t;sfx('rattle',.6,1.2);velka()})};
  if(p.f===1&&!S.mes&&bl(1255,150))return S.ul===6?{lab:'▼ poskladať Mesiac',D:pzStart}:{lab:'Chýba tu Mesiac. Úlomky: '+S.ul+' zo 6'};
  if(p.f===0&&bl(PX,95)){if(S.pok)return {lab:'▼ dole do pivnice',D:dole};return S.kl?{lab:'▼ odomknúť poklop',D:()=>akcia(.8,'zdvihne',()=>{S.pok=1;sfx('door',.6,.8);dole()})}:{lab:S.ul||S.t>12?'Pivnica je zamknutá. Kľúč musí byť v škole.':'Fifo je dole! Poklop je zamknutý.'}}
  if(pod)return {lab:pod.sto?'▼ zavesiť sa na stojan':'▼ postaviť sa na podstavec',D:()=>naPod(pod)};
  if(p.f===0&&bl(2530,85))return {lab:'▲ hore schodmi',U:()=>start(p,true)};if(p.f===1&&bl(1716,85))return {lab:'▼ dole schodmi',D:()=>start(p,false)};return null}
function dole(){const p=S.p;p.x=PX;start(p,false,REB);p.auto=1}
// rozbeh učiteľa po skladačke: pribehne dverami triedy
function velka(){Object.assign(U,{on:1,st:'honi',f:1,x:2700,y:836,dir:-1,tr:null,zp:1.3,vel:1,krok:null,plan:[],los:0,al:1,nas:0,vf:1,vx:S.p.x});S.poz=0;rec('u-stat');sfx('ucitel-aha',.5);say('Počul to! Rýchlo k poklopu!',3)}
function hluk(f,x){if(!U.on||U.f!==f||U.tr||U.st!=='plan'||U.al<1)return;U.st='obzor';U.ot=0;U.oa=x;U.od=Math.sign(x-U.x)||1;U.dlho=2.2;if(U.od===U.dir)U.ot=.5;rec('u-hm',.7)}
function updTor(dt){const p=S.p;p.mv=false;if(p.ber){const b=p.ber;b.t+=dt/b.d;if(b.t>=.55&&!b.h){b.h=1;b.fn()}if(b.t>=1)p.ber=null;return}const ax=(keys.R?1:0)-(keys.L?1:0);
  if(p.pod){p.pu=Math.min(1,p.pu+dt/.22);const q=p.pod;p.x=lerp(p.px,q.x,ease(p.pu));p.y=lerp(FL[p.f].y,PODY(q),ease(p.pu));if(p.pu<1){p.mv=true;return}
    if(S.kol){if(pressed.D){S.kol.ok=1;sfx('s-place',.3,1.8)}if(S.kol.ok)pressed.D=false;else return pressed.L||pressed.R||pressed.U?zlez():0}
    if(U.st==='preh'&&U.krok&&U.krok[1]==='pod'){if(pressed.L||pressed.R||pressed.U)zlez();return}
    if(pressed.D||pressed.U||pressed.L||pressed.R)zlez();return}
  if(p.tr){const d=p.auto?(p.tr.hore?1:-1):(keys.U?1:0)-(keys.D?1:0)||(p.tr.L.reb?0:-ax),k=d?(d>0)===p.tr.hore?1:-1:0;if(k){p.mv=true;p.wd+=370*dt;const T=p.tr;krokTr(p,k*370*dt);if(!T.L.reb)p.face=T.sm*k;if(!p.tr){p.auto=0;if(p.f===-1)dolu()}}return}
  const n=near();if(n){if(pressed.D&&n.D){n.D();return}if(pressed.U&&n.U&&!pressed.J&&!ax){n.U();return}}
  if(pressed.U&&!p.jh){p.jv=570;p.jh=.01;p.sk=Math.abs(p.vx)>120;sfx('s-jump',.3)}
  if(ax)p.face=ax;p.vx+=clamp(ax*385-p.vx,-dt*3850,dt*3850);if(Math.abs(p.vx)>20){p.mv=true;const o=p.wd,x=clamp(p.x+p.vx*dt,FL[p.f].x0,FL[p.f].x1);p.wd+=Math.abs(x-p.x);if(x===p.x){p.mv=false;p.vx=0}p.x=x;if(!p.jh&&Math.floor(o/125)!==Math.floor(p.wd/125))sfx('kosti',.14,rnd(.92,1.1))}
  if(p.jh){p.jv-=1700*dt;p.jh=Math.max(0,p.jh+p.jv*dt);if(!p.jh)sfx('s-land',.25);p.mv=true}p.y=FL[p.f].y;
  for(const d of DOS)if(d.f===p.f&&!p.jh&&p.mv&&Math.abs(p.x-d.x)<58&&S.t-(d.v||-9)>2.2){d.v=S.t;sfx('squeak',.55,.62);raz('dos','Doska vŕzga! Radšej ju preskočím.',2.6);hluk(d.f,d.x)}}
function zlez(){const p=S.p;p.pod=null;S.kol=null;p.x=clamp(p.x,FL[p.f].x0,FL[p.f].x1);p.y=FL[p.f].y;p.mv=true;sfx('kosti',.25,.9)}
// Tor je dole: poklop nad ním zapadne a učiteľ ostane hore
function dolu(){if(S.pok===1){S.pok=2;sfx('door',.7,.65);U.st='klope';U.vel=0;U.t=0;S.poz=0}raz('piv','Sem za mnou nepôjde. Fifo?',2.8);setTimeout(()=>sfx('bark',.5),900)}
// ===== učiteľ =====
const TR0=['sova','motyle','globus','dvojnik'],TR1=['planety','velryba'],pom=n=>POM.find(q=>q.n===n);
function novyPlan(){U.plan=[];U.krok=null;U.st='plan';U.nas=0;U.vel=0;U.los=0;const prvy=!U.bol;U.bol=1;
  if(prvy)for(const n of ['motyle','sova','planety','velryba'])U.plan.push(['pocit',pom(n)]);
  else{const P=U.f?[...TR1]:U.x>1400?[...TR0]:[...TR0].reverse();for(const n of P)U.plan.push(['pocit',pom(n)]);const Q=U.f?TR0:TR1;if(Math.random()<.8||S.p.f!==U.f)for(const n of Q)U.plan.push(['pocit',pom(n)])}
  if(U.n>=6)U.n=0;U.ob=rnd(3.5,6)}
const vZornom=()=>{const p=S.p;if(!U.on||U.al<.9||p.f!==U.f||p.tr||U.tr||S.safeT>0)return false;const d=p.x-U.x,a=Math.abs(d);return a<74||Math.sign(d)===U.dir&&a<740};
const hybe=()=>{const p=S.p;return p.mv||p.jh>0||!!p.ber};
function vsim(dt){const p=S.p;if(!volny()||['honi','chyti','nesie','klope','preh'].includes(U.st)||U.st==='obzor'&&U.ot<.5){S.poz=Math.max(0,S.poz-dt);return}
  if(vZornom()&&hybe()){const a=Math.abs(p.x-U.x);S.poz+=dt/(a<260?.3:.5)}else S.poz=Math.max(0,S.poz-dt*.8);
  if(S.poz>=1)zbad()}
function zbad(){S.poz=0;S.kol=null;U.st='honi';U.zp=.7;U.los=0;U.nas=0;U.krok=null;U.vf=S.p.f;U.vx=S.p.x;U.dir=Math.sign(S.p.x-U.x)||U.dir;sfx('ucitel-aha',.6);rec('u-stat');raz('honi','Pohol som sa! Preč, alebo na podstavec!',2.8)}
function chyt(){const p=S.p;if(S.death||S.safeT>0)return;S.death={t:0};p.jh=0;p.tr=null;p.pod=null;p.ber=null;p.y=FL[p.f].y;U.st='chyti';U.ch=0;U.dir=Math.sign(p.x-U.x)||U.dir;sfx('kosti',.6,.8)}
// stojaceho Tora mimo radu učiteľ vezme na hák a odnesie naspäť do kabinetu
function odnes(){const p=S.p;S.nes={t:0};p.vx=0;p.jh=0;p.mv=false;p.tr=null;U.st='nesie';U.ch=0;U.dir=Math.sign(p.x-U.x)||U.dir;S.poz=0;rec(S.vid.zase?'u-zase':'u-kostra');S.vid.zase=1}
const clona=(fn,d=.9)=>{S.clona={t:0,d,fn}};
function zaves(t=2.3){const p=S.p;S.nes=null;Object.assign(p,{f:0,x:STO.x,y:PODY(STO),pod:STO,px:STO.x,pu:1,mv:false,tr:null,ber:null,pz:null,face:1,jh:0,vx:0,pdal:1,auto:0,al:1});Object.assign(U,{on:1,f:0,x:STO.x+118,y:1662,dir:-1,tr:null,st:'zavesil',ch:0,chd:t,al:1,nas:0});S.snap=1;S.poz=0;sfx('rattle',.4)}
function updUcitel(dt){const p=S.p;U.mv=false;if(S.kon||S.fin||!U.on)return;
  if(U.st==='chyti'){U.ch+=dt;if(U.ch>2.8)novyPlan();return}
  if(U.st==='nesie'){U.ch+=dt;if(S.nes)S.nes.t=U.ch;if(U.ch>1.45&&!S.clona){if(!U.oto){U.oto=1;U.dir=-1}U.x-=230*dt;U.wd+=230*dt;U.mv=true;if(U.ch>2.5)clona(()=>{U.oto=0;zaves()})}return}
  if(U.st==='zavesil'){U.ch+=dt;if(U.ch>U.chd)novyPlan();return}
  if(U.st==='klope'){U.t+=dt;if(U.tr||U.f!==0||Math.abs(U.x-PX-130)>6)chod(U,0,PX+130,300,dt);else{U.dir=-1;U.mv=false}return}
  vsim(dt);if(U.st==='honi'){if(U.zp>0){U.zp-=dt;U.dir=Math.sign(p.x-U.x)||U.dir;return}
    // dobehol k Torovi, ktorý stihol zamrznúť na podstavci: uverí mu
    if(p.pod&&p.pu>=1&&p.pdal&&!p.tr){const s=U.x<p.pod.x?-1:1;if(chod(U,p.f,p.pod.x+s*135,310,dt)){U.dir=-s;U.st='preh';U.krok=['preh','zmat'];U.at=0;U.vel=0;rec('u-hm')}return}
    const vid=p.f===U.f&&!p.tr;U.los=vid?0:U.los+dt;if(U.los>3&&!U.vel){novyPlan();return}if(vid){U.vf=p.f;U.vx=p.x}else{U.vf=clamp(p.tr?(p.tr.hore?p.tr.L.b:p.tr.L.a):p.f,0,1);U.vx=p.x}
    if(vid&&!U.tr&&Math.abs(p.x-U.x)<108&&p.jh<70){chyt();return}chod(U,U.vf,clamp(U.vx,130,2720),U.tr?270:U.vel?335:325,dt);return}
  if(U.st==='obzor'){U.ot+=dt;if(U.ot>=.5&&!U.oh){U.oh=1;U.dir=U.od}if(U.ot>.85+U.dlho){U.oh=0;U.st='plan';U.ob=rnd(4,7.5)}return}
  if(U.st==='preh'){U.at+=dt;const d=U.krok[1]==='zmat'?2.6:3.4;
    if(U.krok[1]==='pod'){if(U.at>.9&&!U.kb&&!p.pod.sto){U.kb=1;S.kol={t:0,d:S.vid.kol?1.25:2.4};sfx('kosti',.5,1.3);S.vid.kol=1}if(S.kol){const k=S.kol;if(!k.ok){k.t+=dt;if((k.z=(k.z||0)-dt)<0){k.z=.16;sfx('kosti',.3,rnd(1.2,1.6))}if(k.t>k.d){zbad();U.zp=1.1;p.pdal=0;return}}}}
    if(!p.pod){S.kol=null;zbad();return}
    if(U.at>d&&!(S.kol&&!S.kol.ok)){S.kol=null;U.kb=0;U.pz=p.pod;U.st='plan';U.krok=null;if(U.zk){U.krok=U.zk;U.zk=null}U.ob=rnd(3,5)}return}
  // obchôdzka
  if(!U.krok&&!U.plan.length)novyPlan();const K=U.krok||(U.krok=U.plan.shift()),q=K[1];
  // v ceste stojí kostra
  if(!U.tr&&U.f===p.f&&!p.tr&&volny()&&S.safeT<=0){const d=p.x-U.x,a=Math.abs(d);
    if(!p.pod){if(a<128&&Math.sign(d)===U.dir&&!hybe()){odnes();return}}
    else if(p.pu>=1&&a<140&&a>60&&Math.sign(d)===U.dir&&U.pz!==p.pod&&(U.mv0||U.at)){U.zk=U.krok;U.krok=['preh','pod'];U.st='preh';U.at=0;U.kb=0;const sed=U.n>=5;if(p.pod.sto){rec('u'+clamp(U.n||1,1,6))}else if(sed){rec('u7');say('„Sedem? Veď ich má byť šesť!“',2.8)}else rec('u-hm',.8);return}}
  if(U.pz&&(!p.pod||Math.abs(p.x-U.x)>420))U.pz=null;
  if(!U.at){const s=K.s||(K.s=U.f===q.f?(U.x<q.x?-1:1):q.f?1:1);if(!U.tr&&U.f===q.f&&(U.ob-=dt)<0&&Math.abs(q.x-U.x)>260){U.st='obzor';U.ot=0;U.od=-U.dir;U.dlho=rnd(1.3,2.1);U.mv0=0;if(p.f===U.f){sfx('kosti',.12,.6)}return}
    if(chod(U,q.f,q.x+s*(q.n==='velryba'?250:q.n==='planety'?250:150),185,dt)){U.at=.01;U.dir=-s;U.n=U.n%6+1;U.nap=U.n+'';if(U.f===p.f)rec('u'+U.n,.8)}U.mv0=U.mv}
  else{U.at+=dt;if(U.at>1.9){U.at=0;U.krok=null}}}
// ===== skladanie Mesiaca: hra stojí =====
const MR=158,MST=[.07,-.06],KR=[-95,-38,22,80,142,203].map(a=>a*Math.PI/180),ZUB=[[.5,.07],[.55,-.08],[.48,.09],[.52,-.06],[.5,.08],[.55,-.07]];
const okraj=i=>{const a=KR[(i+6)%6];return [Math.cos(a)*1.01,Math.sin(a)*1.01]},zub=i=>{const k=(i+6)%6,o=okraj(k),[u,v]=ZUB[k],dx=o[0]-MST[0],dy=o[1]-MST[1];return [MST[0]+dx*u-dy*v,MST[1]+dy*u+dx*v]};
function cesta(c,i){const a=KR[i],b=i===5?KR[0]+2*Math.PI:KR[i+1],z=zub(i),o=okraj(i),z2=zub(i+1);c.beginPath();c.moveTo(MST[0]*MR,MST[1]*MR);c.lineTo(z[0]*MR,z[1]*MR);c.lineTo(o[0]*MR,o[1]*MR);c.arc(0,0,1.01*MR,a,b);c.lineTo(z2[0]*MR,z2[1]*MR);c.closePath()}
const TAZ=[...Array(6)].map((_,i)=>{const a=(KR[i]+(i===5?KR[0]+2*Math.PI:KR[i+1]))/2;return [Math.cos(a)*.56*MR,Math.sin(a)*.56*MR]});
function pzStart(){const por=[0,1,2,3,4,5].sort(()=>Math.random()-.5);S.pz={t:0,sel:0,k:por.map((i,j)=>({i,j,r:1+Math.random()*3|0,ru:0,z:0})),chy:0,hot:0};S.p.vx=0;S.p.mv=false;sfx('secret',.35)}
const pzM=()=>({x:VW/2,y:330}),pzT=k=>{const M=pzM(),l=k.j<3?-1:1;return [M.x+l*Math.min(345,VW*.36),155+(k.j%3)*172]};
function pzOtoc(k){k.r=(k.r+1)%4;k.ru-=1;sfx('s-place',.25,1.6)}
function pzPoloz(k){const P=S.pz;if(k.z)return;if(k.r===0){k.z=.01;k.od=pzT(k);sfx('shard',.45,1+.07*P.k.filter(q=>q.z).length);const d=P.k.findIndex(q=>!q.z);if(d<0)P.hot=.01;else if(P.k[P.sel].z)P.sel=d}else{P.chy=.4;P.ch=k;sfx('kosti',.35,.7)}}
function pzVyber(s){const P=S.pz;if(P.hot)return;let i=P.sel;for(let n=0;n<6;n++){i=(i+s+6)%6;if(!P.k[i].z){P.sel=i;break}}sfx('s-place',.15,2)}
function tukPz(x,y){const P=S.pz;if(P.hot||P.t<.4)return;for(const k of P.k)if(!k.z){const [a,b]=pzT(k);if(Math.hypot(x-a,y-b)<88){if(P.sel===P.k.indexOf(k))pzOtoc(k);else P.sel=P.k.indexOf(k);return}}const M=pzM();if(Math.hypot(x-M.x,y-M.y)<MR*1.1)pzPoloz(P.k[P.sel])}
function updPz(dt){const P=S.pz;P.t+=dt;P.chy=Math.max(0,P.chy-dt);for(const k of P.k){k.ru*=Math.exp(-dt*14);if(k.z)k.z=Math.min(1,k.z+dt/.35)}
  if(P.hot){P.hot+=dt;if(P.hot>1.9){S.pz=null;S.mes=.01;sfx('secret',.5);sfx('mirror',.35,1.3);Object.assign(U,{f:0,x:520,y:1662,tr:null,st:'plan',plan:[],krok:null,at:0,dir:1});S.poz=0}return}
  if(P.t<.3)return;const k=P.k[P.sel];if(pressed.L)pzVyber(-1);else if(pressed.R)pzVyber(1);else if(pressed.U)pzOtoc(k);else if(pressed.D)pzPoloz(k)}
function kusM(k,x,y,r,sc,jas){const q=PAT.mesiac;g.save();g.translate(x,y);g.rotate(r);g.scale(sc,sc);g.translate(-TAZ[k.i][0]*(1-k.zz),-TAZ[k.i][1]*(1-k.zz));cesta(g,k.i);g.save();g.clip();g.drawImage(IMG.pomocky,q[0],q[1],q[2],q[3],-MR*1.01,-MR*1.01,MR*2.02,MR*2.02);g.restore();if(jas){g.lineJoin='round';g.lineWidth=jas>1?5:2;g.strokeStyle=jas>1?'rgba(255,226,150,.95)':'rgba(190,215,255,.55)';g.stroke()}g.restore()}
function drawPz(){const P=S.pz,a=clamp(P.t*3,0,1)*(P.hot?clamp((1.9-P.hot)*3,0,1):1),M=pzM();g.save();g.globalAlpha=a;g.fillStyle='rgba(6,6,18,.84)';g.fillRect(0,0,VW,VH);svetlo(M.x,M.y,330,'130,165,255',(P.hot?.55:.2)*a);
  {const q=PAT.mesiac;g.save();g.beginPath();g.arc(M.x,M.y,MR,0,7);g.clip();g.fillStyle='#0b0d1e';g.fillRect(M.x-MR,M.y-MR,2*MR,2*MR);g.globalAlpha=.16*a;g.drawImage(IMG.pomocky,q[0],q[1],q[2],q[3],M.x-MR,M.y-MR,2*MR,2*MR);g.restore();g.globalAlpha=a;g.strokeStyle='#b98a3e';g.lineWidth=9;g.beginPath();g.arc(M.x,M.y,MR+7,0,7);g.stroke();g.strokeStyle='#5c3f18';g.lineWidth=2;g.beginPath();g.arc(M.x,M.y,MR+12,0,7);g.stroke()}
  g.save();g.translate(M.x,M.y);for(const k of P.k)if(!k.z){cesta(g,k.i);g.strokeStyle='rgba(170,195,255,.3)';g.lineWidth=1.6;g.stroke()}g.restore();
  for(const k of P.k){const sel=P.k[P.sel]===k&&!P.hot;if(k.z){const e=ease(k.z);k.zz=e;kusM(k,lerp(k.od[0],M.x,e),lerp(k.od[1],M.y,e),0,lerp(.82,1,e),P.hot?0:1)}else{k.zz=0;const [x,y]=pzT(k),ch=P.chy&&P.ch===k?Math.sin(P.chy*50)*7:0;if(sel)svetlo(x,y,120,'255,205,120',.28*a);kusM(k,x+ch,y+(sel?Math.sin(S.pz.t*3)*3:0),(k.r+k.ru*-1)*Math.PI/2*1,sel?.92:.8,sel?2:1)}}
  g.translate(VW/2,VH-62);g.scale(UI,UI);if(!P.hot)pil(MOB?'Ťukni na kúsok a otoč ho. Potom ťukni na Mesiac.':'◀ ▶ vybrať · ▲ otočiť · ▼ vložiť',0,0,'600 24px "EB Garamond",serif','#ffe9b8');else pil('Mesiac je celý!',0,0,'600 27px "EB Garamond",serif','#ffe9b8');g.restore()}
// ===== smrť a návrat =====
function hviezdy(x,y){for(let i=0;i<34;i++){const a=rnd(0,6.28),v=rnd(40,240);S.hv.push({x:x+rnd(-28,28),y:y-rnd(0,200),vx:Math.cos(a)*v,vy:Math.sin(a)*v-70,t:0,l:rnd(.7,1.5),r:rnd(3,8)})}}
function updSmrt(dt){const d=S.death,p=S.p;d.t+=dt;if(d.t>1.8&&!d.h){d.h=1;hviezdy(d.x??p.x,d.y??p.y);sfx('shard',.5,.8)}if(d.t>3){S.death=null;S.lives--;S.flash=1.3;sfx('mirror',.35);if(S.lives<=0){S.lives=3;say('Skúsim to ešte raz.',2.6)}else say('Ešte to nevzdám.',2.2);S.kol=null;const k=U;zaves(0);Object.assign(k,{x:1500,dir:1,st:'plan',plan:[],krok:null,at:0});novyPlan();S.safeT=4}}
// ===== kreslenie =====
const N=(s,a)=>ATL[s][a].length;
function spr(c,s,a,i,x,y,fl,k=1){const I=IMG[s],A=ATL[s][a],q=A[clamp(Math.floor(i),0,A.length-1)];c.save();c.translate(x,y);c.scale(fl?-k:k,k);c.drawImage(I,q[0],q[1],q[2],q[3],q[4],q[5],q[2],q[3]);c.restore()}
const TC=document.createElement('canvas');TC.width=700;TC.height=520;const tg=TC.getContext('2d',{willReadFrequently:false});
let LAMPA=null;const SV=[[2290,560,620,1],[1258,1300,430,.35],[230,560,420,.35],[480,1130,620,.95],[540,-420,520,.45],[1422,2060,620,.8],[1060,2330,360,.45]];
function svet(x,y){let b=0;for(const [a,c,r,s] of SV)b=Math.max(b,(1-Math.hypot(x-a,(y-c)*.8)/r)*s);if(LAMPA)b=Math.max(b,1.05-Math.hypot(x-LAMPA[0],(y-LAMPA[1])*.6)/430);return clamp(b,0,1)}
function lit(s,a,i,x,y,fl,k=1,tma=0,al=1){tg.globalCompositeOperation='source-over';tg.clearRect(0,0,700,520);spr(tg,s,a,i,350,470,fl,k);const b=svet(x,y-110),dole=y>950||y<0;tg.globalCompositeOperation='source-atop';tg.fillStyle=(dole?'rgba(8,20,32,':'rgba(18,11,14,')+clamp(.52-.44*b+tma,0,.9)+')';tg.fillRect(0,0,700,520);if(b>.1){tg.fillStyle='rgba(255,170,80,'+.12*b+')';tg.fillRect(0,0,700,520)}g.globalAlpha=al;g.drawImage(TC,x-350,y-470);g.globalAlpha=1}
function tien(x,y,r,a=.5){g.save();g.translate(x,y);g.scale(1,.17);const q=g.createRadialGradient(0,0,0,0,0,r);q.addColorStop(0,'rgba(0,0,0,'+a+')');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(-r,-r,2*r,2*r);g.restore()}
function svetlo(x,y,r,c,a){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba('+c+','+a+')');q.addColorStop(.45,'rgba('+c+','+a*.36+')');q.addColorStop(1,'rgba('+c+',0)');g.save();g.globalCompositeOperation='lighter';g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r);g.restore()}
const nab=(n,x,y,fl)=>{const q=NAT[n];g.save();g.translate(x,y);if(fl)g.scale(-1,1);g.drawImage(IMG.nabytok,q[0],q[1],q[2],q[3],-q[2]/2,-q[3],q[2],q[3]);g.restore()};
const pomk=(n,x,y,k=1,a=1)=>{const q=PAT[n];g.save();g.globalAlpha*=a;g.drawImage(IMG.pomocky,q[0],q[1],q[2],q[3],x-q[2]*k/2,y-q[3]*k,q[2]*k,q[3]*k);g.restore()};
const clipTr=o=>{const q=o.tr.L.gap;g.beginPath();g.rect(0,TOP,W,q[0]-TOP);g.rect(0,q[1],W,H);g.clip()};
function drawUlomok(u,i){if(u.sk&&!S.skr)return svetlo(u.x-2,u.y+70,60,'150,190,255',.22+.1*Math.sin(S.t*3));const e=u.z?(S.t-u.t0)/.7:0;if(e>1)return;const q=TAT['ulomok'+(i%3+1)],y=u.y-e*120+Math.sin(S.t*2+i)*1.5;svetlo(u.x,y-20,74,'150,190,255',(.5+.14*Math.sin(S.t*3+i))*(1-e));g.globalAlpha=1-e;g.drawImage(IMG.tien,q[0],q[1],q[2],q[3],u.x-q[2]/2,y-q[3],q[2],q[3]);g.globalAlpha=1}
function drawPomocky(){for(const d of DOS){const q=PAT[d.n],v=S.t-(d.v||-9);g.save();g.translate(d.x,d.y-(v<.35?0:5));g.rotate(v<.35?.012:-.035);g.fillStyle='rgba(0,0,0,.5)';g.fillRect(-74,-16,150,27);g.drawImage(IMG.pomocky,q[0],q[1],q[2],q[3],-75,-20,150,26);g.restore()}
  for(const q of POD){tien(q.x,zad(q.f)+4,120,.45);pomk('podstavec',q.x,zad(q.f)+6)}
  tien(STO.x,zad(0)+4,70,.45);nab('stojan',STO.x-14,zad(0)+4);
  {const o=S.skr>0;tien(SKR.x,zad(1)+3,120,.45);nab(o?'skrina-otv':'skrina',SKR.x,zad(1)+2)}
  for(const q of POM){const y=zad(q.f)+4;tien(q.x,y,q.n==='velryba'||q.n==='planety'?180:110,.45);const nech=q.n==='dvojnik'&&S.t%7<.5&&!U.tr?Math.sin(S.t*40)*1.2:0;
    if(q.n==='globus'&&S.glo>0&&S.glo<1)pomk(q.n,q.x+Math.sin(S.glo*50)*2*(1-S.glo),y);else pomk(q.n,q.x+nech,y,1)}
  ULO.forEach(drawUlomok);drawModel()}
function drawModel(){const m=S.mes;if(!m)return;const u=clamp(m/.9,0,1),x=1255+172,y=zad(1)+4-294;svetlo(1255,y+14,330,'255,205,110',(.3+.08*Math.sin(S.t*4))*u);const q=PAT.mesiac,r=23*u+2;svetlo(x,y,110,'170,200,255',.7*u);g.drawImage(IMG.pomocky,q[0],q[1],q[2],q[3],x-r,y-r,2*r,2*r);
  for(let i=0;i<5;i++){const a=S.t*1.1+i*1.256,X=1255+Math.cos(a)*175,Y=y+20+Math.sin(a)*26;svetlo(X,Y,24,'255,230,160',.5*u)}
  if(m>1.1&&!(S.kl&&S.t-S.klT>.05)){const v=clamp((m-1.1)/.7,0,1),yy=lerp(zad(1)-150,830,v*v)-Math.abs(Math.sin(v*9))*14*(1-v);svetlo(KLUCX,yy-20,80,'255,215,130',.45+.15*Math.sin(S.t*4));g.save();g.translate(KLUCX,yy-14);g.rotate(1.35*v);const k=PAT.kluc;g.drawImage(IMG.pomocky,k[0],k[1],k[2],k[3],-16,-40,32,79);g.restore()}}
function drawPoklop(){const y=1664,o=S.pok===1||S.uvp>0;tien(PX,y,140,.4);pomk(o?'poklop-otv':'poklop',PX,y)}
function drawPivnica(){const q=NAT.rebrik;g.save();g.beginPath();g.rect(PX-60,1806,120,660);g.clip();for(const y of [2452,2452-q[3]+12])g.drawImage(IMG.nabytok,q[0],q[1],q[2],q[3],PX-50,y-q[3],q[2],q[3]);g.restore();
  // lano od zvona
  const z=ATL.tor.zvoni[8],tah=S.fin&&S.fin.t>.9&&S.fin.t<6,kon=tah?2100:2262;if(!tah)for(let y=1806;y<kon;y+=84)g.drawImage(IMG.tor,z[0]+22,z[1],12,Math.min(84,kon-y),LANO-6,y,12,Math.min(84,kon-y));
  // klietka a v nej Fifo za mrežami
  const y=2408;tien(KLX,y+3,130,.5);if(S.vol)pomk('klietka-otv',KLX+14,y+4);else{pomk('klietka',KLX,y);if(FI.f===-1){const q=PAT.klietka,l=KLX-88,h=y-160;g.save();g.beginPath();g.rect(l+38,h+38,98,98);g.clip();const n=N('fifo','sedi'),v=S.t*7%(2*n-2);lit('fifo',S.t%6<1.4?'steka':'sedi',S.t%6<1.4?S.t*13%12:v<n?v:2*n-2-v,KLX,y-26,S.p.x<KLX,.8,.05);g.restore();for(const x of [52,68,85.5,103,120])g.drawImage(IMG.pomocky,q[0]+x-3,q[1]+36,6,102,l+x-3,h+36,6,102)}}}
function poza(){const p=S.p;if(p.pz)return p.pz;return p.pz=POZY[Math.random()*POZY.length|0]}
// niektoré pózy majú chodidlá vyššie, preto ich posadiť na zem
const noha=([a,i])=>{const q=ATL.tor[a][i];return -(q[5]+q[3])};
function drawTor(back){const p=S.p;if(S.flash>.65)return;if(S.death||S.nes){if(!back)drawHak();return}if(back!==(!!p.tr||!!p.pod))return;const al=(p.al??1)*(S.safeT>0?.8+.2*Math.cos(S.safeT*7):1);
  if(S.fin&&S.fin.t<6&&S.fin.t>.9){const t=S.fin.t-.9;tien(LANO,p.y+2,50);lit('tor','zvoni',((t*4.7/6.283)%1)*15.9,LANO-6,p.y+2,false,1.25);{const z=ATL.tor.zvoni[8];for(let y=1806;y<2066;y+=84)g.drawImage(IMG.tor,z[0]+22,z[1],12,Math.min(84,2068-y),LANO+7,y,12,Math.min(84,2068-y))}return}
  if(p.tr){g.save();if(p.tr.clip)clipTr(p);if(p.tr.L.reb)lit('tor','rebrik',p.wd/42%6,p.x,p.y+4,false);else lit('tor',p.mv?'chodza':'stojan',p.mv?cyk(p.wd,200,24):0,p.x,p.y+4,p.face<0);g.restore();return}
  const bliz=U.on&&U.f===p.f&&Math.abs(U.x-p.x)<1000&&U.st!=='honi'&&hraj()||S.uvm;
  if(p.pod){if(p.pod.sto){const v=p.pu>=1&&!bliz?Math.sin(S.t*1.4)*2:0;lit('tor',p.pu<1?'chodza':'stojan',p.pu<1?p.pu*20:S.t%4<.14?9:8,p.x+2*p.pu+v,p.y,false,1,0,al);return}
    const k=S.kol&&!S.kol.ok?Math.sin(S.t*55)*2.4:0;if(p.pu<1){lit('tor','tichy',p.pu*12,p.x,p.y,p.face<0);return}const z=poza();lit('tor',z[0],z[1],p.x+k,p.y+noha(z),p.face<0,1);return}
  tien(p.x,p.y+2,56*(1-Math.min(.5,p.jh/300)),.5*al);let a='stojan',i=0;
  if(p.ber){const b=p.ber,u=b.t<.5?b.t*2:2-b.t*2;if(b.an==='zdvih2'){a='zdvihne';i=u<.3?0:12+u*3.9}else{a='zdvihne';i=u*9}}
  else if(p.jh){const u=clamp((570-p.jv)/1140,0,.999);a=p.sk?'beh':'hak';i=p.sk?4+u*5:1}else if(p.mv){const b=Math.abs(p.vx)>230;a=b?'beh':'chodza';i=b?cyk(p.wd,270,16):cyk(p.wd,200,24)}
  else if(bliz&&Math.abs(p.vx)<20){[a,i]=poza();lit('tor',a,i,p.x,p.y+4+noha(p.pz),p.face<0,1,0,al);return}
  if(p.mv||p.jh||p.ber||!bliz)p.pz=null;lit('tor',a,i,p.x,p.y+4-p.jh,p.face<0,1,0,al)}
const HK=[[55,355],[70,360],[135,340],[175,265],[185,180],[138,120],[120,100],[120,100],[142,107],[190,165],[185,250],[172,330],[142,355],[128,360],[115,360],[102,360]];
// Tor na háku: pri chytení aj pri odnášaní
function drawHak(){const d=S.death||S.nes,p=S.p;if(S.death&&d.t>1.8)return;if(S.nes&&d.t>=1.45){const [a,i]=ucSn(),h=HAK[a][i];lit('tor','hak',S.t*9%12,U.x+U.dir*h[0],U.y+5+h[1]+253,U.dir>0);return}
  const f=clamp(d.t*11,0,15),i=Math.min(14,f|0),h=[lerp(HK[i][0],HK[i+1][0],f-i),lerp(HK[i][1],HK[i+1][1],f-i)],e=ease(clamp((f-5)/3,0,1));d.x=lerp(p.x,U.x+U.dir*h[0],e);d.y=f<8?p.y+4:Math.min(p.y+4,U.y-h[1]+253);if(f<8){const z=poza();lit('tor',z[0],z[1],d.x,p.y+4+noha(z),p.face<0)}else lit('tor','hak',d.t*13%12,d.x,d.y,U.dir>0)}
function ucSn(){let a='pocuva',i=0;if(U.uc)return [U.uc[0],Math.floor(clamp(U.uc[1],0,N('ucitel',U.uc[0])-1))];if(U.st==='chyti'||U.st==='nesie'&&U.ch<1.45){a='chyti';i=U.ch*11}else if(U.st==='honi'){a=U.zp>0?'pocuva':'nahana';i=U.zp>0?0:cyk(U.wd,430,16)}else if(U.st==='zavesil'){a='spokojny';i=clamp(U.ch/U.chd,0,.99)*17}else if(U.st==='obzor'){const t=U.ot;if(t<.5)a='pocuva',i=t*12;else if(t<.85&&U.od)a='pocuva',i=6;else a='pocuva',i=6+Math.sin(S.t*3)*1.5}else if(U.st==='preh'){a='hlada';i=Math.min(1,U.at/1.1)*13+Math.sin(S.t*4)}else if(U.st==='klope'&&!U.mv){a='hlada';i=14+Math.sin(S.t*3)*3}else if(U.mv){a='chodi';i=cyk(U.wd,215,24)}else if(U.at){a='pes';i=U.at<.45?U.at*26:12+Math.sin(S.t*3)*1.4;if(U.at>1.5)i=12*(1.9-U.at)/.4}return [a,Math.floor(clamp(i,0,N('ucitel',a)-1))]}
function lampas(){LAMPA=null;if(!U.on||U.al<=0)return;const [a,i]=ucSn(),h=HAK[a][i];if(a==='nahana'||a==='chyti'||S.nes||U.fif){LAMPA=[U.x+U.dir*70,U.y-190,.8];return}const x=U.x+U.dir*h[0],y=U.y+5+h[1];LAMPA=[x,y+48,U.al,1,y]}
function drawUcitel(back){if(!U.on||back!==!!U.tr)return;const [a,i]=ucSn(),fl=U.dir<0;
  // svetlo lampáša ukazuje, kam sa pozerá
  if(U.al>.5&&!U.tr&&hraj()&&!S.nes&&!S.death){const d=U.dir,x0=U.x+d*40,y0=U.y-310,hon=U.st==='honi',c=hon?'255,110,60':'255,190,100',q=g.createLinearGradient(x0,0,x0+d*740,0);q.addColorStop(0,'rgba('+c+',0)');q.addColorStop(.1,'rgba('+c+',.17)');q.addColorStop(1,'rgba('+c+',0)');g.save();g.globalCompositeOperation='lighter';g.fillStyle=q;g.beginPath();g.moveTo(x0,y0);g.lineTo(x0+d*740,U.y-400);g.lineTo(x0+d*740,U.y+6);g.lineTo(x0,U.y+6);g.closePath();g.fill();g.restore()}
  g.save();if(U.tr&&U.tr.clip)clipTr(U);else tien(U.x,U.y+2,90,.5*U.al);lit('ucitel',a,i,U.x,U.y+5,fl,1,0,U.al);
  if(LAMPA&&LAMPA[3]){g.globalAlpha=U.al;g.save();g.translate(LAMPA[0],LAMPA[4]+2);g.rotate(Math.sin(U.wd/34+S.t*1.5)*.09);nab('lampas',0,72);g.restore();g.globalAlpha=1}g.restore();
  if(LAMPA)svetlo(LAMPA[0],LAMPA[1],430,'255,160,70',.42*LAMPA[2]*(1+.05*Math.sin(S.t*11)))}
function bublina(t,x,y,c,v=70){g.save();g.translate(x,y);g.font='700 '+v+'px "EB Garamond",serif';g.textAlign='center';g.fillStyle=c;g.shadowColor='#000';g.shadowBlur=14;g.fillText(t,0,0);g.restore()}
function drawNadUcitelom(){if(!U.on||U.tr||U.al<1||S.fin)return;const y=U.y-398;if(U.st==='honi'&&U.zp>0||U.vyk)bublina('!',U.x,y,'#ff9c4c',82);else if(U.st==='obzor'||U.st==='preh')bublina('?',U.x,y,'#f3e9d2',74);else if(U.st==='plan'&&U.at){bublina(U.n+'',U.x,y-8,'#ffe3a3',74);if(U.krok)bublina(U.krok[1].t,U.x,y+24,'#f3e9d2',32)}
  if(S.poz>.05&&!S.uv){const r=26;g.save();g.translate(U.x,y-96);g.lineWidth=9;g.strokeStyle='rgba(10,8,20,.7)';g.beginPath();g.arc(0,0,r,0,7);g.stroke();g.strokeStyle=S.poz>.6?'#ff7a45':'#ffd27a';g.beginPath();g.arc(0,0,r,-Math.PI/2,-Math.PI/2+S.poz*Math.PI*2);g.stroke();g.restore()}}
function drawFifo(){const o=FI;if(!o.on||o.f===-1&&!S.vol)return;let i=0;const a=o.an;if(a==='beh')i=cyk(o.wd,205,N('fifo','beh'));else if(a==='sedi'){const n=N('fifo','sedi'),v=S.t*7%(2*n-2);i=v<n?v:2*n-2-v}else i=S.t*14%N('fifo',a);if(a==='hak'){return}g.save();if(o.clip){g.beginPath();g.rect(0,TOP,W,o.clip-TOP);g.clip()}else if(!o.vis)tien(o.x,o.y+2,46);if(o.vis){g.translate(o.x,o.y);g.rotate(Math.sin(S.t*9)*.13);lit0('fifo','beh',S.t*18%N('fifo','beh'),o.dir<0)}else lit('fifo',a,i,o.x,o.y+4,o.dir<0);g.restore()}
// visiaci Fifo: hák ho drží za obojok
function lit0(s,a,i,fl){tg.globalCompositeOperation='source-over';tg.clearRect(0,0,700,520);spr(tg,s,a,i,350,260,fl);tg.globalCompositeOperation='source-atop';tg.fillStyle='rgba(8,20,32,.2)';tg.fillRect(0,0,700,520);g.drawImage(TC,-350,-260+96)}
function kamera(dt){const p=S.p,Z=S.Z=lerp(S.Z,ZK,S.snap?1:1-Math.exp(-dt*3)),w=VW/Z,h=VH/Z,tx=w>=W?(W-w)/2:clamp(p.x+p.face*70-w/2,0,W-w),ty=clamp((p.pod?FL[p.f].y:p.y)-(TEL?300:330)-h/2+(p.f===1?0:60),TOP,H-h);if(S.snap){S.cam=tx;S.camY=ty;S.snap=0;return}const k=1-Math.exp(-dt*3.4);S.cam+=(tx-S.cam)*k;S.camY+=(ty-S.camY)*k}
// ===== zvonica, Tieň, úvod a záver =====
const STU={x:726,y:-214},TIE=()=>{const f=S.fin;return f&&f.t>14.6?clamp((f.t-14.6)/7.4,0,1):0};
const DC=document.createElement('canvas');DC.width=700;DC.height=650;const dg=DC.getContext('2d');
function dymTiena(m){dg.clearRect(0,0,700,650);for(const [n,a,ox,oy] of [['tien1',1,30,30],['tien2',m,24,56]]){const z=TAT[n];dg.globalAlpha=a;for(let i=0;i<330;i+=8){const w=i>321?330-i:8,b=1-i/330;dg.drawImage(IMG.tien,z[0]+i,z[1],w,z[3],ox+i,oy+Math.sin(S.t*3.4+i*.022)*24*b*b,w,z[3])}dg.drawImage(IMG.tien,z[0]+330,z[1],z[2]-330,z[3],ox+330,oy,z[2]-330,z[3])}dg.globalAlpha=1}
function drawTien(){const f=S.fin;if(!(f&&f.t>13.2||S.zvoni))return;const o=S.zvoni?1:clamp((f.t-13.2)/2,0,1),q=TAT.kolotoc,kx=1960,ky=-352;g.save();g.beginPath();g.rect(0,TOP,W,-374-TOP);g.clip();g.globalAlpha=o;svetlo(kx,ky-90,260,'255,170,80',.4*o*(1+.05*Math.sin(S.t*7)));g.drawImage(IMG.tien,q[0],q[1],q[2],q[3],kx-q[2]*.4,ky-q[3]*.8,q[2]*.8,q[3]*.8);g.restore();
  const u=TIE();if(!u||u>=1)return;const e=u*u*(1.6-.6*u),x=lerp(930,1900,e),y=lerp(-470,-560,Math.sin(u*Math.PI))+Math.sin(S.t*2.2)*12*(1-u),k=lerp(1,.24,e),al=clamp(u*8,0,1)*clamp((1-u)*7,0,1),m=.5+.5*Math.sin(S.t*2.1);dymTiena(m);const d=TAT.dym;for(let i=0;i<14;i++){const f=(S.t*.42+i/14)%1,r=(46+120*f)*k,v=i*2.4;g.save();g.translate(x+(-150-430*f)*k+Math.sin(v)*60*k,y+(120+110*f)*k+Math.cos(v*1.7)*70*k+Math.sin(S.t*2+v)*14*k);g.rotate(v+S.t*(i%2?.5:-.5));g.globalAlpha=al*.6*Math.min(1,f*5)*(1-f);g.drawImage(IMG.tien,d[0],d[1],d[2],d[3],-r,-r,2*r,2*r);g.restore()}{g.globalAlpha=al;g.drawImage(DC,x-(435+30)*k,y-(236+30)*k,DC.width*k,DC.height*k)}g.globalAlpha=1;svetlo(x,y,170*k,'255,225,185',.07*al)}
function drawStopa(){for(const [x,y,n,k] of [[1600,1640,1,1],[2330,1642,2,-1],[1990,822,1,-1],[1040,824,2,-1]]){const q=TAT['stopa'+n];svetlo(x,y-6,190,'70,100,255',.1+.03*Math.sin(S.t*1.7+x));g.save();g.translate(x,y);g.scale(k,.36);g.globalAlpha=.9;g.drawImage(IMG.tien,q[0],q[1],q[2],q[3],-q[2]/2,-q[3]/2,q[2],q[3]);g.restore()}}
function drawZvonica(){svetlo(STU.x,STU.y-10,80,'255,190,190',.2+.06*Math.sin(S.t*2.6));spr(g,'veci','stuha',0,STU.x,STU.y+22,false,.62);const z=NAT.zvon,a=S.zv||0;g.save();g.translate(BELL.x,BELL.y+18);g.rotate(a);g.drawImage(IMG.nabytok,z[0],z[1],z[2],z[3],-z[2]/2,-18,z[2],z[3]);const h=z[3];g.save();g.beginPath();g.rect(-60,h-34,120,90);g.clip();spr(g,'veci','zvon-srdce',0,Math.sin(a)*-26,h+22,false,.75);g.restore();g.restore()}
const smer=(o,Z,tx,ty,dt,v=2.2)=>{const w=VW/Z,h=VH/Z,k=S.snap?1:1-Math.exp(-dt*v),cx=S.cam+VW/S.Z/2,cy=S.camY+VH/S.Z/2,nx=lerp(cx,w>=W?W/2:clamp(tx,w/2,W-w/2),k),ny=lerp(cy,clamp(ty,TOP+h/2,H-h/2),k);S.Z=S.snap?Z:lerp(S.Z,Z,k);S.cam=nx-VW/S.Z/2;S.camY=ny-VH/S.Z/2;S.snap=0};
const ZC=()=>Math.min(VH/(H-TOP),VW/W);
const UVT=[[.5,3.1,'Tieň niesol Elu cez starú školu.'],[3.3,6.4,'Fifo ho zacítil prvý a vbehol dnu bezo mňa.'],[8.3,10.6,'„Psy do školy nepatria!“'],[15.6,18.2,'„A kostra patrí do kabinetu.“'],[20.2,23.8,'Zamkol Fifa v pivnici! Musím ho dostať von.']];
const FNT=[[8.2,11.6,'„Zvoní? Tak teda, koniec vyučovania.“'],[16,18.9,'Tam je! Nesie Elu ku kolotoču.'],[23.2,26,'Jej stuha! Fifo, ideme!']];
const raz2=(k,t,fn)=>{const o=S.uv?S.uv:S.fin.t;if(o>=t&&!S.vid[k]){S.vid[k]=1;fn()}};
// skratka na skúšanie: Tor je už v pivnici pri Fifovi
function finale(){start0();S.uv=0;S.uvp=0;S.klik=0;S.ul=6;for(const u of ULO){u.z=1;u.t0=-9}S.mes=9;S.kl=1;S.klT=-9;S.pok=2;S.skr=1;const p=S.p;Object.assign(p,{f:-1,x:1750,y:2440,face:-1,al:1});Object.assign(FI,{f:-1,x:KLX,y:2440});Object.assign(U,{on:1,st:'klope',t:0,x:PX+130,uc:null});S.snap=1;say('Fifo je v klietke. Pusti ho.',3.5)}
function hakPoz(){const [a,i]=ucSn();if(a==='chyti'){const f=clamp(i,0,14.9),j=f|0;return [U.x+U.dir*HK[j][0],U.y-HK[j][1]]}const h=HAK[a][i];return [U.x+U.dir*h[0],U.y+5+h[1]]}
function updUvod(dt){const t=S.uv+=dt,p=S.p;p.mv=false;U.mv=false;S.uvp=0;S.uvm=0;U.fif=0;U.vyk=0;
  if(t<2.6)smer(0,ZC(),W/2,0,dt);else if(t<14)smer(0,ZK*1.02,1720,1380,dt,2);else if(t<18.2)smer(0,ZK*1.02,1560,1380,dt,2);else smer(0,ZK,STO.x+120,1380,dt,3);
  raz2('u1',.3,()=>rec('t-uvod'));
  // Fifo beží po stope, učiteľ príde z druhej strany a zajme ho
  if(t<4.4){FI.an='hrabe';FI.x=lerp(1330,1480,clamp((t-2.4)/2,0,1));FI.wd+=dt*70}else if(t<6.2){FI.an='beh';const x=lerp(1480,1800,(t-4.4)/1.8);FI.wd+=x-FI.x;FI.x=x}else if(t<9.9)FI.an=t<7.4?'hrabe':t<8.4?'sedi':'steka';
  if(t>6.2&&t<16){p.al=clamp((t-6.2)*2,0,1);p.y=lerp(1588,1662,ease(clamp(t-6.2,0,1)));p.x=1258;p.face=1;if(t<7.2){p.mv=true;p.wd+=dt*120;p.vx=100}else{p.vx=0;if(t>7.9)S.uvm=1}}
  if(t>4.6){U.on=1;if(t<8){const x=lerp(2540,1950,(t-4.6)/3.4);U.wd+=U.x-x;U.x=x;U.dir=-1;U.mv=true;U.uc=['chodi',cyk(U.wd,215,24)]}else if(t<10.3){U.uc=['pes',t<9?(t-8)*14:12.5+Math.sin(t*5)*1.4];U.x=1950}
    else if(t<11.75){U.uc=['chyti',(t-10.3)*11]}else if(t<12.2){U.dir=1;U.uc=['chodi',0]}else if(t<14){U.dir=1;U.uc=['spokojny',t<12.6?0:6+Math.sin(t*4)]}
    else if(t<14.6){U.dir=-1;U.uc=['pocuva',6];U.vyk=1}else if(t<16.1){U.uc=null;U.st='x';const x=lerp(1950,1392,(t-14.6)/1.5);U.wd+=U.x-x;U.x=x;U.dir=-1;U.uc=['chodi',cyk(U.wd,215,24)]}}
  raz2('u2',8.2,()=>rec('u-psy'));raz2('u3',8.6,()=>sfx('bark',.5));raz2('u4',10.4,()=>sfx('ucitel-aha',.3,1.2));raz2('u5',14.1,()=>sfx('ucitel-aha',.45));raz2('u6',15.5,()=>rec('u-kostra'));
  if(t>10.75&&t<12.9){FI.vis=1;U.fif=1;const h=hakPoz(),e=clamp((t-10.75)/.15,0,1);FI.x=lerp(1800,h[0],e);FI.y=lerp(1566,h[1]+8,e);FI.dir=U.dir}
  if(t>11.4&&t<13.3)S.uvp=1;
  if(t>=12.2&&t<13){FI.vis=1;const u=ease((t-12.2)/.8);FI.x=lerp(U.x+66,PX-6,Math.min(1,u*1.5));FI.y=lerp(1310,1660,u*u);FI.clip=1628}
  if(t>=13){FI.on=0;FI.vis=0;FI.clip=0}raz2('u7',11.4,()=>sfx('door',.4,1.1));raz2('u8',13.25,()=>{sfx('door',.8,.6);S.otras=.35});raz2('u9',13.9,()=>sfx('bark',.25,.9));
  if(t>16.1&&!S.vid.u10){S.vid.u10=1;U.uc=null;S.nes={t:0};U.st='nesie';U.ch=0}
  if(S.nes&&t<18){U.ch+=dt;S.nes.t=U.ch;if(U.ch>1.45){U.x-=220*dt;U.wd+=220*dt;U.mv=true}}
  raz2('u11',17.75,()=>clona(()=>{S.nes=null;zaves(2.4);S.p.al=1}));
  if(S.vid.u11&&!S.clona){if(U.st==='zavesil'&&(U.ch+=dt)>2.3){U.st='plan';U.x0=U.x}if(U.st==='plan'){U.dir=1;U.x+=185*dt;U.wd+=185*dt;U.mv=true}}
  raz2('u12',20.1,()=>rec('t-zamkol'));
  if(t>1&&(pressed.D||pressed.U||pressed.L||pressed.R||S.klik)||t>23.9){S.klik=0;if(hlas&&t<23)hlas.pause();S.uv=0;S.uvp=0;S.uvm=0;S.clona=null;for(let i=1;i<13;i++)S.vid['u'+i]=1;S.vid.zase=1;const x=t>20?U.x:STO.x+190;zaves(0);S.snap=t<19;Object.assign(U,{uc:null,x,dir:1,vyk:0,fif:0,oto:0,at:0});Object.assign(FI,{on:1,vis:0,clip:0,f:-1,x:KLX,y:2440});p.al=1;novyPlan();S.t=0;say('Keď sa učiteľ pozerá, nesmiem sa ani pohnúť.',4.5);rec('t-pozera')}}
function updFin(dt){const f=S.fin,p=S.p,t=f.t+=dt;p.mv=false;U.mv=false;
  if(t<6){if(t<.9){p.x+=(LANO-p.x)*Math.min(1,dt*6);FI.dir=1;FI.x+=(LANO-150-FI.x)*Math.min(1,dt*5);FI.an='beh';FI.wd+=dt*300}else{raz2('f1',.95,()=>{sfx('zvon-veza',.95)});FI.an='taha';FI.x=LANO-118+Math.sin(t*4.7)*12;FI.dir=1}S.zv=t>1?Math.sin((t-1)*4.7)*.34*Math.min(1,(t-1)*2):0;if(t<3.4)smer(0,ZK*1.15,LANO+60,2180,dt,3);else{if(!f.a){f.a=1;S.snap=1}smer(0,ZK*1.15,BELL.x,-400,dt,3)}}
  else{S.zv=(S.zv||0)*Math.exp(-dt*.8);
    if(!f.b){f.b=1;Object.assign(U,{on:1,al:1,f:0,x:1720,y:1662,dir:-1,tr:null,st:'fin'});S.snap=1}
    raz2('f2',8.1,()=>rec('u-koniec'));
    if(t<10.4){U.uc=['koniec',(t-6)/4.3*23.9];smer(0,ZK*1.2,1600,1400,dt,3)}
    else if(t<13){const o=U.x;U.x=Math.max(1262,U.x-190*dt);U.wd+=o-U.x;U.uc=['chodi',cyk(U.wd,215,24)];smer(0,ZK*1.2,1480,1400,dt,3)}
    else if(t<14.2){if(!f.c){f.c=1;sfx('door',.6)}U.al=clamp(1-(t-13)*1.1,0,1);U.y=lerp(1662,1588,clamp(t-13,0,1));U.wd+=90*dt;U.uc=['chodi',cyk(U.wd,215,24)]}
    else if(t<22.6){if(!f.d){f.d=1;S.snap=1;U.on=0;S.pok=1;sfx('tien',.75);Object.assign(p,{f:2,y:FL[2].y,x:770,face:1});Object.assign(FI,{f:2,y:FL[2].y,x:620,dir:1,an:'sedi'})}raz2('f3',15.9,()=>rec('t-tamje'));smer(0,ZK*.92,lerp(1050,1500,ease(TIE())),-430,dt,2.5)}
    else if(t<26.6){if(!f.e){f.e=1;S.snap=1;p.face=-1;FI.an='steka';sfx('bark',.5)}if(t>24)FI.an='sedi';raz2('f4',23.1,()=>rec('t-stuha'));smer(0,ZK*1.7,690,-250,dt,3)}
    else{smer(0,ZC(),W/2,0,dt,1.6);if(t>29){S.zvoni=1;S.fin=null;S.kon=.01;U.uc=null}}}
  if(S.fin&&t>1&&(pressed.D||pressed.U||S.klik)){S.klik=0;const n=[6,14.2,22.6,26.6].find(q=>q>t+.4);if(n){f.t=n;S.snap=0;if(hlas)hlas.pause()}}}
function titul(){const t=S.uv||S.fin.t,T=S.uv?UVT:FNT;for(const [a,b,x] of T)if(t>a&&t<b){g.save();g.globalAlpha=clamp(Math.min((t-a)*2.5,(b-t)*2.5),0,1);g.translate(VW/2,VH-46);g.scale(UI,UI);pil(x,0,0,'600 25px "EB Garamond",serif','#f3e9d2');g.restore()}}
function pil(t,x,y,f,c){g.font=f;g.textAlign='center';const w=g.measureText(t).width+34;g.fillStyle='rgba(10,8,22,.8)';g.beginPath();g.roundRect(x-w/2,y-25,w,36,18);g.fill();g.fillStyle=c;g.fillText(t,x,y)}
function hud(){const n=3;g.save();g.translate(VW,0);g.scale(UI,UI);g.fillStyle='rgba(10,8,20,.62)';g.beginPath();g.roundRect(-n*36-22,12,n*36+14,48,24);g.fill();const I=IMG.zivot,k=I.naturalWidth/2;for(let i=0;i<n;i++)g.drawImage(I,i<S.lives?0:k,0,k,I.naturalHeight,-14-n*36+i*36,16,38,38);
  const ma=S.kl;g.fillStyle='rgba(10,8,20,.62)';g.beginPath();g.roundRect(-108,68,86+(ma?0:0),46,23);g.fill();if(S.ul<6||!S.mes){const u=TAT.ulomok2;g.drawImage(IMG.tien,u[0],u[1],u[2],u[3],-98,72,u[2]*38/u[3],38);g.font='600 22px "EB Garamond",serif';g.textAlign='left';g.fillStyle='#e6ecff';g.fillText(S.ul+'/6',-66,99)}else{const q=PAT.kluc;g.globalAlpha=ma?1:.3;g.save();g.translate(-65,91);g.rotate(1.57);g.drawImage(IMG.pomocky,q[0],q[1],q[2],q[3],-14,-34,28,68);g.restore();g.globalAlpha=1}g.restore();
  const m=near(),p=S.p,nad=(t,c)=>{const x=clamp((p.x-S.cam)*S.Z,190,VW-190),y=Math.max(110,(p.y-p.jh-S.camY)*S.Z-(TEL?178:156));g.save();g.translate(x,y);g.scale(UI,UI);pil(t,0,0,'600 21px "EB Garamond",serif',c);g.restore()};
  if(S.kol&&!S.kol.ok){nad('▼ podržať koleno!','#ffb35c')}else if(m)nad(m.lab,m.D||m.U?'#ffe9b8':'#d9d3e6');
  const q=S.msg;if(q){g.save();g.globalAlpha=clamp(Math.min(q.a*5,(q.d-q.a)*4),0,1);g.translate(VW/2,44);g.scale(UI,UI);pil(q.t,0,0,'600 23px "EB Garamond",serif','#f3e9d2');g.restore()}}
function render(){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#07050c';g.fillRect(0,0,VW,VH);if(nacit<OBR.length)return;lampas();g.save();g.scale(S.Z,S.Z);const ot=S.otras>0?Math.sin(S.t*70)*14*S.otras:0;g.translate(-S.cam,-S.camY+ot);g.drawImage(IMG.skola,0,TOP);drawStopa();drawTien();drawZvonica();drawPivnica();
  drawUcitel(true);drawPomocky();drawPoklop();drawTor(true);
  const uv=S.uv&&S.uv<6.9;if(uv)drawTor(false);drawUcitel(false);drawFifo();if(!uv)drawTor(false);drawNadUcitelom();
  for(const q of S.hv){const a=1-q.t/q.l,r=q.r*(.6+.4*Math.sin(q.t*20));g.save();g.translate(q.x,q.y);g.rotate(q.t*4);g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,220,130,'+a+')';g.beginPath();for(let i=0;i<8;i++){const u=i*Math.PI/4,R=i%2?r*.38:r*1.5;g.lineTo(Math.cos(u)*R,Math.sin(u)*R)}g.fill();g.restore()}
  g.restore();const v=g.createRadialGradient(VW/2,VH/2,VH*.45,VW/2,VH/2,VW*.62);v.addColorStop(0,'rgba(3,3,8,0)');v.addColorStop(1,'rgba(3,3,8,.55)');g.fillStyle=v;g.fillRect(0,0,VW,VH);
  if(S.clona){const u=S.clona.t;g.fillStyle='rgba(6,6,14,'+clamp(Math.sin(u*Math.PI)*1.6,0,1)+')';g.fillRect(0,0,VW,VH)}
  if(S.pz)drawPz();else if(S.uv||S.fin)titul();else if(!S.kon)hud();
  if(S.flash>0){g.fillStyle='rgba(6,8,20,'+ease(clamp(Math.min(1.3-S.flash,S.flash)/.5,0,1))+')';g.fillRect(0,0,VW,VH)}
  if(S.kon){const a=clamp(S.kon,0,1);g.fillStyle='rgba(6,6,14,'+.86*a+')';g.fillRect(0,0,VW,VH);g.globalAlpha=a;g.textAlign='center';g.fillStyle='#ffe3a3';g.font='700 52px "EB Garamond",serif';g.fillText('Vyučovanie sa skončilo',VW/2,300);g.fillStyle='#f3e9d2';g.font='500 27px "EB Garamond",serif';g.fillText('Fifo je späť. Tieň odniesol Elu ku kolotoču.',VW/2,352);if(S.kon>1.2)pil('▼ hrať znova',VW/2,430,'600 25px "EB Garamond",serif','#ffe9b8');g.globalAlpha=1}}
function hudba(dt){if(!started)return;const k=1-Math.exp(-dt*3),to=(a,v)=>{a.volume=clamp(a.volume+((mute?0:v)-a.volume)*k,0,1)},ho=U.on&&U.st==='honi'||S.death,p=S.p,d=U.on?Math.abs(U.x-p.x)+(U.f!==p.f?900:0):9999,bl=U.on?clamp(1-d/2200,0,1):0,rc=hlas&&!hlas.paused&&!hlas.ended?.5:1;to(AU.mus,(ho?.03:.3-.15*bl)*rc);to(AU.chase,ho&&!S.pz?.4*rc:0);to(AU.kluce,U.on&&U.mv&&U.st!=='honi'&&!S.pz?.1+.45*bl:0)}
function updFifo(dt){if(!S.vol||S.fin)return;const p=S.p;FI.f=-1;FI.y=2440;if(S.vol<1){S.vol=Math.min(1,S.vol+dt/.9);FI.an='beh';FI.dir=p.x<KLX?-1:1;FI.x=lerp(KLX,KLX+FI.dir*80,S.vol);FI.wd+=dt*200;if(S.vol>=1){FI.an='steka';FI.st=1.4}return}if(FI.st>0){FI.st-=dt;FI.an='steka';return}
  const d=p.x-FI.x,a=Math.abs(d);if(a>150||FI.go&&a>105){FI.go=1;FI.an='beh';FI.dir=Math.sign(d);const v=clamp(a*2.2,170,470)*dt;FI.x+=FI.dir*v;FI.wd+=v}else{FI.go=0;FI.an='sedi';if(a>25)FI.dir=Math.sign(d)}}
function update(dt){S.t+=dt;pad();S.otras=Math.max(0,(S.otras||0)-dt);
  if(S.kon){S.kon+=dt;if(S.kon>1.2&&(pressed.D||pressed.U))start0()}else if(S.pz)updPz(dt);else if(S.uv)updUvod(dt);else if(S.fin)updFin(dt);else{if(S.death)updSmrt(dt);else if(!S.nes&&!S.clona)updTor(dt);if(!S.pz){updUcitel(dt);updFifo(dt);if(S.mes)S.mes+=dt;if(S.skr)S.skr=Math.min(1,S.skr+dt);if(S.glo)S.glo=Math.min(1,S.glo+dt);if(!S.fin)kamera(dt)}}
  if(S.clona){const c=S.clona;c.t+=dt/c.d;if(c.t>=.5&&!c.h){c.h=1;c.fn()}if(c.t>=1)S.clona=null}
  S.safeT=Math.max(0,S.safeT-dt);S.flash=Math.max(0,S.flash-dt);if(S.msg&&!S.pz&&(S.msg.a+=dt)>S.msg.d)S.msg=null;for(const q of S.hv){q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=60*dt}S.hv=S.hv.filter(q=>q.t<q.l);hudba(dt);for(const k in pressed)pressed[k]=false}
start0();let last=0;const L=window.SKOLA={S,keys,pressed,update,render,near,finale,start0,POD,ULO,DOS,hybe,vZornom,get U(){return U},get FI(){return FI},stop:false};
requestAnimationFrame(function loop(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;if(!L.stop&&nacit>=OBR.length){update(dt);render()}requestAnimationFrame(loop)});
})();
