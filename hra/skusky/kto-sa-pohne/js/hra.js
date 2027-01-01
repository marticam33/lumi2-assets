// Tor Tales – skúška školy „Kto sa pohne“: učiteľ počíta pomôcky, Tor pred ním stojí ako kostra. Mimo živej hry.
(()=>{
const cv=document.getElementById('c'),g=cv.getContext('2d'),VH=720;let VW=1280;
function fit(){VW=Math.round(Math.max(900,Math.min(1800,VH*innerWidth/innerHeight)));cv.width=VW;cv.height=VH;const s=Math.min(innerWidth/VW,innerHeight/VH);cv.style.width=Math.round(VW*s)+'px';cv.style.height=Math.round(VH*s)+'px'}
addEventListener('resize',fit);fit();
const MOB=matchMedia('(pointer:coarse)').matches,TEL=MOB&&Math.min(innerWidth,innerHeight)<600,ZK=TEL?.72:.58,UI=TEL?1.3:1,W=2880,H=2590,TOP=-900;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u,ease=u=>u*u*(3-2*u),rnd=(a,b)=>a+Math.random()*(b-a),cyk=(d,c,n)=>((d/c*n)%n+n)%n;
const IMG={},OBR=['skola','pomocky','nabytok','tor','ucitel','fifo','veci','zivot','tien','kresby','koniec1','koniec2','koniec3','koniec4','koniec5'];let nacit=0;for(const k of OBR){const i=IMG[k]=new Image();i.onload=()=>nacit++;i.src='img/'+k+'.webp?v=3'}
// ===== ovládanie a zvuk =====
const keys={},pressed={},MAP={ArrowLeft:'L',KeyA:'L',ArrowRight:'R',KeyD:'R',ArrowUp:'U',KeyW:'U',Space:'U',ArrowDown:'D',KeyS:'D',KeyE:'D',Enter:'D'};
let started=false,mute=false,hlas=null;const AU={},SFX={};
function audio(){if(started)return;started=true;for(const [k,n] of [['mus','hudba-dom3-skola'],['chase','hudba-dom3-ucitel'],['kluce','ucitel-kluce'],['srd','srdce'],['ka','hudba-skola-koniec-a'],['kb','hudba-skola-koniec-b']]){const a=AU[k]=new Audio('snd/'+n+'.mp3');a.loop=true;a.volume=0;a.play().catch(()=>{})}}
function sfx(n,v=.4,r=1){if(!started||mute)return;const a=SFX[n]||(SFX[n]=new Audio('snd/'+n+'.mp3')),c=a.cloneNode();c.volume=clamp(v,0,1);c.playbackRate=r;c.play().catch(()=>{});return c}
// reč: vždy znie len jeden hlas
function rec(n,v=.9){if(hlas)hlas.pause();hlas=sfx(n,v)||null}
const kd=k=>{if(!keys[k])pressed[k]=true;keys[k]=true;audio()},ku=k=>{keys[k]=false};
const pusti=()=>{for(const k in keys)keys[k]=false};
const zaostri=()=>{try{window.focus();cv.focus({preventScroll:true})}catch(x){}};cv.tabIndex=0;zaostri();addEventListener('load',zaostri);document.addEventListener('pointerenter',()=>{if(!document.hasFocus())zaostri()},true);document.addEventListener('pointerdown',()=>setTimeout(zaostri,0),true);document.addEventListener('visibilitychange',()=>{pusti();if(!document.hidden)zaostri()});
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey){pusti();return}const k=MAP[e.code];if(k){if(e.code==='Space'&&!keys.U)pressed.J=true;kd(k);e.preventDefault()}});addEventListener('keyup',e=>{const k=MAP[e.code];if(k)ku(k);else if(e.key==='Meta'||e.key==='Control'||e.key==='Alt')pusti()});addEventListener('blur',pusti);
for(const b of document.querySelectorAll('[data-k]')){const k=b.dataset.k;b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(x){}b.classList.add('on');kd(k)});for(const v of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(v,()=>{b.classList.remove('on');ku(k)})}
cv.addEventListener('pointerdown',e=>{audio();if(S.pz){const r=cv.getBoundingClientRect();tukPz((e.clientX-r.left)*VW/r.width,(e.clientY-r.top)*VH/r.height);return}if(S.kon>1.2)start0();else if(S.uv||S.fin||S.fl||S.kres)S.klik=1});
document.getElementById('znova').onclick=e=>{e.currentTarget.blur();start0()};document.getElementById('finale').onclick=e=>{e.currentTarget.blur();audio();finale()};document.getElementById('zvuk').onclick=e=>{mute=!mute;if(mute&&hlas)hlas.pause();audio();e.currentTarget.style.opacity=mute?.4:1;e.currentTarget.blur()};
// ovládač: ✕ skok, □ činnosť
const PAD={};function pad(){const G=(navigator.getGamepads?[...navigator.getGamepads()]:[]).find(x=>x);if(!G){for(const k in PAD){if(PAD[k]&&k!=='J')ku(k);PAD[k]=false}return}const b=i=>G.buttons[i]&&G.buttons[i].pressed,x=G.axes[0]||0,y=G.axes[1]||0,N={L:b(14)||x<-.4,R:b(15)||x>.4,U:b(12)||y<-.6||b(0),D:b(13)||y>.6||b(2)};if(b(0)&&!PAD.J)pressed.J=true;PAD.J=b(0);for(const k in N){if(N[k]&&!PAD[k])kd(k);if(!N[k]&&PAD[k])ku(k);PAD[k]=N[k]}}
// ===== svet: f −1 pivnica, 0 kabinet a chodba, 1 trieda, 2 zvonica (len v závere) =====
const FL={'-1':{y:2440,x0:700,x1:2110},0:{y:1662,x0:110,x1:2740},1:{y:836,x0:110,x1:2740},2:{y:-92,x0:240,x1:850}};
const SCH={a:0,b:1,pts:[[2530,1662],[2462,1536],[1970,974],[1800,782],[1716,836]],gap:[768,932]},PX=2105,REB={a:-1,b:0,reb:1,pts:[[PX,2440],[PX,1700],[PX,1662]],gap:[1640,1806]},BELL={x:640,y:-660};
// pomôcky, ktoré učiteľ počíta
const POM=[{n:'sova',t:'sova',f:0,x:1915},{n:'motyle',t:'motýle',f:0,x:1535},{n:'globus',t:'glóbus',f:0,x:840},{n:'dvojnik',t:'kostra',f:0,x:250},{n:'planety',t:'planéty',f:1,x:1255},{n:'velryba',t:'veľryba',f:1,x:520}];
const zad=f=>f?806:1608,POD=[{f:0,x:1745},{f:1,x:890},{f:1,x:2110}],STO={f:0,x:600,sto:1},SKR={f:1,x:2490};
const PODY=p=>p.sto?zad(0)-34:zad(p.f)-54;
// úlomky sú priamo na pomôckach; h = ako sa po ne siaha
const ULO=[{f:0,x:1917,y:1334},{f:0,x:1535,y:1446},{f:0,x:840,y:1452},{f:0,x:283,y:1484},{f:1,x:372,y:652},{f:1,x:2498,y:640}];
// skrýše: skrinky na chodbe a v kabinete, skriňa v triede, papuľa veľryby
const HID=[{t:'s',f:0,x:420,n:'skrinky'},{t:'s',f:0,x:2665,n:'skrinky'},{t:'r',f:1,x:2490,n:'skrine'},{t:'v',f:1,x:375,n:'papule veľryby'}],LAV=2300,KRX=[1085,LAV,1620],KRT=['„Na sochy! Kto sa pohne, prehrá!“','„Tor, ty si bocian. A nesmieš sa smiať!“','„Keby sme sa stratili, sprav bociana. Podľa toho ťa vždy spoznám.“'],DEB=1925,DEY=1600;
const DOS=[{f:0,x:2335,y:1664,n:'doska0'},{f:1,x:1545,y:838,n:'doska1'}];
const KLX=1330,LANO=960,KLUCX=1330;
const POZY=[['hod',9],['hod',11],['hak',1],['hak',5],['hak',7],['beh',7],['tichy',9],['nasadi',7]];
const S={t:0,kon:0};let U,FI;
function start0(){if(hlas)hlas.pause();Object.assign(S,{t:0,kon:0,lives:3,zv:0,zvoni:0,klik:0,cam:0,camY:H,Z:ZK,snap:1,safeT:0,flash:0,msg:null,death:null,hv:[],vid:{},fin:null,uv:.01,ul:0,pz:null,mes:0,kl:0,pok:0,poz:0,clona:null,nes:null,skr:0,glo:0,vol:0,kr:[0,0,0],kres:null,mk:0,mo:0,gl:null,ruk:0,kab:0,tma:0,tmA:0,zh:0,dych:1,rach:0,deb:2425,dok:0,fl:null,p:{hid:null,hu:0,tl:0,f:0,x:1258,y:1588,face:1,vx:0,wd:0,jh:0,jv:0,mv:false,pod:null,pz:null,tr:null}});for(const u of ULO)u.z=0;for(const d of DOS)d.v=0;for(const q of HID)q.o=0;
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
function near(){const p=S.p;if(!volny()||!hraj()||p.tr||p.jh||p.pod||p.ber||S.pz||S.kres||p.hid)return null;if(S.gl)return {lab:'▼ zastaviť, keď je úlomok vpredu',D:()=>{}};if(p.tl)return {lab:'◀ ▶ tlačiť · ▼ pustiť',D:()=>{}};const bl=(a,r)=>Math.abs(p.x-a)<r,honi=U.on&&U.st==='honi'&&U.f===p.f;
  const pod=[...POD,STO].find(q=>q.f===p.f&&bl(q.x,75));
  if(p.f===-1){if(!S.vol&&bl(KLX,110))return {lab:'▼ otvoriť klietku',D:()=>{p.face=p.x<KLX?1:-1;akcia(.8,'zdvih2',()=>{S.vol=.01;sfx('door',.5,1.3);sfx('bark',.6);rec('t-fifo')})}};if(bl(LANO,90))return S.vol>=1?{lab:'▼ zazvoniť spolu s Fifom',D:()=>{S.fin={t:0};p.vx=0;p.mv=false}}:{lab:'Lano od zvona. Sám ho neutiahnem.'};return null}
  const sk=HID.find(q=>q.f===p.f&&bl(q.x,q.t==='v'?85:62));
  if(honi&&sk)return {lab:'▼ schovať sa do '+sk.n,D:()=>skry(sk)};if(honi&&pod&&Math.abs(U.x-p.x)>DZ)return {lab:'▼ zamrznúť na podstavci',D:()=>naPod(pod)};
  const z=i=>!ULO[i].z;
  if(p.f===0){if(!S.kr[0]&&bl(KRX[0],60))return {lab:'▼ zdvihnúť kresbu',D:()=>akcia(.7,'zdvihne',()=>kresba(0))};
    if(S.ruk&&bl(300,70))return {lab:'▼ nasadiť ruku',D:()=>{p.face=-1;akcia(.8,'zdvihne',()=>{S.ruk=0;sfx('kosti',.5,1.3);say('Drží! Učiteľ si nič nevšimne.',2.6)})}};
    if(z(3)&&bl(283,62))return {lab:'▼ vziať úlomok z ruky',D:()=>{p.face=-1;akcia(.8,'zdvih2',()=>{vezmi(3);S.ruk=.01;sfx('rattle',.5,1.2);say('Hups! Aj s rukou. Rýchlo ju vrátim.',3)})}};
    if(z(2)&&bl(840,72))return {lab:'▼ roztočiť glóbus',D:()=>{S.gl={t:0,ph:0};p.vx=0;p.mv=false;p.pz=null;sfx('squeak',.4,.8);raz('glo','Úlomok je vzadu. Zastavím ho, keď príde dopredu.',3)}};
    if(z(0)&&S.dok&&bl(DEB,75))return {lab:'▼ vyliezť na debnu po úlomok',D:()=>{p.x=DEB;akcia(1.5,'zdvih2',()=>vezmi(0));p.ber.up=186}};
    if(!S.dok&&Math.abs(p.x-S.deb)<112)return {lab:'▼ chytiť debnu',D:()=>{p.tl=p.x<S.deb?-1:1;p.face=-p.tl;p.vx=0;sfx('s-place',.3,.8)}};
    if(z(0)&&!S.dok&&bl(1915,62))return {lab:'Úlomok je privysoko. Pri schodoch je debna.'};
    if(z(1)&&bl(1535,95))return S.mk?{lab:'▼ odomknúť vitrínu',D:()=>akcia(1,'zdvihne',()=>{S.mo=.01;sfx('door',.4,1.5);vezmi(1);say('Leťte! Ste voľné.',2.6)})}:{lab:'Vitrína je zamknutá. Kľúčik bude v triede.'}}
  if(p.f===1&&!S.mk&&bl(LAV,75))return {lab:'▼ hľadať v lavici',D:()=>akcia(1,'zdvihne',()=>{S.mk=1;kresba(1)})};
  if(p.f===1&&S.mes>2.2&&!S.kl&&bl(KLUCX,95))return {lab:'▼ vziať kľúč od pivnice',D:()=>akcia(.9,'zdvihne',()=>{S.kl=1;S.klT=S.t;sfx('rattle',.6,1.2);velka()})};
  if(p.f===1&&!S.mes&&bl(1255,150))return S.ul===6?{lab:'▼ poskladať Mesiac',D:pzStart}:{lab:'Chýba tu Mesiac. Úlomky: '+S.ul+' zo 6'};
  if(p.f===0&&bl(PX,95)){if(S.pok)return {lab:'▼ dole do pivnice',D:dole};return S.kl?{lab:'▼ odomknúť poklop',D:()=>akcia(.8,'zdvihne',()=>{S.pok=1;sfx('door',.6,.8);dole()})}:{lab:S.ul||S.t>12?'Pivnica je zamknutá. Kľúč musí byť v škole.':'Fifo je dole! Poklop je zamknutý.'}}
  if(sk)return {lab:'▼ '+(sk.t==='v'?'vliezť veľrybe do papule':sk.t==='r'?'vliezť do skrine':'schovať sa do skrinky'),D:()=>skry(sk)};
  if(pod)return {lab:pod.sto?'▼ zavesiť sa na stojan':'▼ postaviť sa na podstavec',D:()=>naPod(pod)};
  if(p.f===0&&bl(2530,85))return {lab:'▲ hore schodmi',U:()=>start(p,true)};if(p.f===1&&bl(1716,85))return {lab:'▼ dole schodmi',D:()=>start(p,false)};return null}
function vezmi(i){const u=ULO[i];u.z=1;u.t0=S.t;S.ul++;sfx('shard',.4,1.1+S.ul*.05);if(S.ul===3)S.zh=1.6;else if(S.ul===5){prehliadka();say('Niekto ide! Rýchlo sa schovať.',3)}else if(S.ul===6)say('Mám všetkých šesť! Modelu planét chýba Mesiac.',4);else raz('ulo','Úlomok Mesiaca! Vypadol Tieňu.',2.8)}
// Elina kresba: hra stojí, kým ju Tor drží
function kresba(i){S.kres={i,t:0};S.kr[i]=1;S.p.vx=0;S.p.mv=false;sfx('mirror',.2,1.5);rec(['e-sochy','e-bocian','e-strat'][i])}
function updKres(dt){const k=S.kres;k.t+=dt;if(k.zav){k.zav+=dt;if(k.zav>.35){S.kres=null;if(k.i===0){rec('t-sochy');say('Kto sa pohne, prehrá. Tak sme sa s Elou hrávali.',4.4)}else if(k.i===1)say('Pod kresbou bol kľúčik od vitríny!',3.2)}}else if(k.t>1.2&&(pressed.D||pressed.U||S.klik)||k.t>9)k.zav=.01;S.klik=0}
// skrýša: kto je v nej, drží ▼, aby kosti nehrkotali
function skry(q){const p=S.p;p.hid=q;p.hu=0;p.px=p.x;p.vx=0;p.jh=0;p.pz=null;p.face=q.t==='v'?1:-1;p.vt=0;p.hdal=!(U.on&&U.st==='honi'&&U.f===p.f&&Math.abs(U.x-p.x)<300);q.o=1;sfx(q.t==='v'?'squeak':'door',.35,1.35);raz('skr','Keď bude počúvať, podržím ▼, nech kosti nehrkocú.',3.6)}
function von(){const p=S.p,q=p.hid;p.hid=null;q.o=1;p.mv=true;S.rach=0;sfx(q.t==='v'?'squeak':'door',.3,1.5)}
function nasiel(){const q=S.p.hid;if(q){q.o=1;S.p.hid=null}S.rach=0;sfx('door',.6,1.1);say('Našiel ma!',2);S.safeT=0;chyt()}
function zhasni(){S.tma=.01;sfx('door',.7,.5);rec('t-zhaslo');say('Zhaslo svetlo. Teraz ma už nepočíta, teraz ma hľadá.',4.2);prehliadka()}
// učiteľ ide rovno k skrýšam pri Torovi: treba sa schovať a zatajiť dych
function prehliadka(){const p=S.p;if(!U.on||p.f<0||['honi','chyti','nesie','zavesil','klope'].includes(U.st)||S.nes||S.clona||S.death)return;const h=p.hid||HID.filter(q=>q.f===p.f).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0],k=['skry',h];k.dyn=1;U.plan=[k];U.krok=null;U.at=0;if(U.st!=='preh')U.st='plan';U.zk=null;U.ob=9}
function dole(){const p=S.p;p.x=PX;start(p,false,REB);p.auto=1}
// rozbeh učiteľa po skladačke: pribehne dverami triedy
function velka(){Object.assign(U,{on:1,st:'honi',f:1,x:2700,y:836,dir:-1,tr:null,zp:1.3,vel:1,krok:null,plan:[],los:0,al:1,nas:0,vf:1,vx:S.p.x});S.poz=0;rec('u-stat');sfx('ucitel-aha',.5);say('Počul to! Rýchlo k poklopu!',3)}
const VAR=.9;
// pred každým otočením si odkašle a lampáš mu zabliká
function kasel(){const p=S.p,d=Math.abs(U.x-p.x);sfx('ucitel-kasel',p.f===U.f?clamp(.95-d/2600,.35,.9):.14)}
function otoc(nd){if(U.tr||U.dir===nd)return false;U.st='obzor';U.ot=0;U.oh=0;U.od=nd;U.dlho=-.1;U.mv0=0;kasel();return true}
const varuje=()=>U.on&&U.st==='obzor'&&U.ot<VAR&&U.od===-U.dir,blik=()=>varuje()?(Math.sin(U.ot*41)>0?1:.12):1;
// kým hráč číta titulok, učiteľ ho nechytí
const cita=()=>!!S.msg&&S.msg.a<S.msg.d;
function hluk(f,x){if(!U.on||U.f!==f||U.tr||U.st!=='plan'||U.al<1)return;U.st='obzor';U.ot=0;U.oa=x;U.od=Math.sign(x-U.x)||1;U.dlho=2.2;if(U.od===U.dir){U.ot=VAR;rec('u-hm',.7)}else kasel()}
function updTor(dt){const p=S.p;p.mv=false;if(p.ber){const b=p.ber;b.t+=dt/b.d;if(b.up)p.jh=b.up*ease(clamp(Math.min(b.t,1-b.t)*4.5,0,1));if(b.t>=.55&&!b.h){b.h=1;b.fn()}if(b.t>=1){p.ber=null;if(b.up){p.jh=0;sfx('s-land',.25)}}return}
  if(S.gl){const q=S.gl;q.t+=dt;q.ph+=dt*.6;if(pressed.D&&q.t>.3){if(Math.abs(q.ph%1-.5)<.15){S.gl=null;S.glo=.01;vezmi(2)}else{sfx('squeak',.6,.6);say('Vedľa! A poriadne to zaškrípalo.',2);hluk(0,840)}}else if(pressed.L||pressed.R||pressed.U)S.gl=null;return}
  if(p.tl){if(pressed.D||pressed.U){p.tl=0;return}const a=(keys.R?1:0)-(keys.L?1:0),o=S.deb;S.deb=clamp(S.deb+a*150*dt,DEB,2440);const v=Math.abs(S.deb-o);p.x=S.deb+p.tl*92;p.y=FL[0].y;p.mv=v>0;p.wd+=v;if(v&&Math.floor(o/80)!==Math.floor(S.deb/80))sfx('squeak',.13,.5);for(const d of DOS)if(d.f===0&&v&&Math.abs(S.deb-d.x)<30&&S.t-(d.v||-9)>2.2){d.v=S.t;sfx('squeak',.55,.62);hluk(0,d.x)}if(S.deb<=DEB+1){S.deb=DEB;S.dok=1;p.tl=0;sfx('s-place',.5,.7);say('Teraz na ňu môžem vyliezť.',2.4)}return}
  if(p.hid){const q=p.hid;p.hu=Math.min(1,p.hu+dt/.42);p.x=lerp(p.px,q.x,ease(p.hu));p.y=FL[p.f].y;if(p.hu<1){p.mv=true;p.wd+=dt*200;return}p.tich=!!keys.D&&S.dych>0;S.dych=clamp(S.dych+(keys.D?-dt/3.5:dt/1.7),0,1);
    if(q.t==='v'&&!ULO[4].z&&(p.vt+=dt)>.9)vezmi(4);if(q.t==='r'&&!ULO[5].z&&pressed.U){S.kab++;S.kaT=S.t;sfx('s-place',.35,.8+S.kab*.15);if(S.kab>=4)vezmi(5)}else if(pressed.L||pressed.R)von();return}
  if(p.f===-1&&!S.kr[2]&&!p.tr&&Math.abs(p.x-KRX[2])<26){kresba(2);return}const ax=(keys.R?1:0)-(keys.L?1:0);
  if(p.pod){p.pu=Math.min(1,p.pu+dt/.22);const q=p.pod;p.x=lerp(p.px,q.x,ease(p.pu));p.y=lerp(FL[p.f].y,PODY(q),ease(p.pu));if(p.pu<1){p.mv=true;return}
    if(S.kol){if(pressed.D){S.kol.ok=1;sfx('s-place',.3,1.8)}if(S.kol.ok)pressed.D=false;else return pressed.L||pressed.R||pressed.U?zlez():0}
    if(U.st==='preh'&&U.krok&&U.krok[1]==='pod'){if(pressed.L||pressed.R||pressed.U)zlez();return}
    if(pressed.D||pressed.U||pressed.L||pressed.R)zlez();return}
  if(p.tr){const d=p.auto?(p.tr.hore?1:-1):(keys.U?1:0)-(keys.D?1:0)||(p.tr.L.reb?0:-ax),k=d?(d>0)===p.tr.hore?1:-1:0;if(k){p.mv=true;p.wd+=370*dt;const T=p.tr;krokTr(p,k*370*dt);if(!T.L.reb)p.face=T.sm*k;if(!p.tr){p.auto=0;if(p.f===-1)dolu()}}return}
  const n=near();if(n){if(pressed.D&&n.D){n.D();return}if(pressed.U&&n.U&&!pressed.J&&!ax){n.U();return}}
  if(pressed.U&&!p.jh){p.jv=570;p.jh=.01;p.sk=Math.abs(p.vx)>120;sfx('s-jump',.3)}
  if(ax)p.face=ax;p.vx+=clamp(ax*385-p.vx,-dt*3850,dt*3850);if(Math.abs(p.vx)>20){p.mv=true;const o=p.wd,x=clamp(p.x+p.vx*dt,FL[p.f].x0,FL[p.f].x1);p.wd+=Math.abs(x-p.x);if(Math.abs(x-p.x)<.2){p.mv=false;p.vx=0}p.x=x;if(!p.jh&&Math.floor(o/125)!==Math.floor(p.wd/125))sfx('kosti',.14,rnd(.92,1.1))}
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
  if(!prvy&&S.ul){for(let i=S.tma?2:1;i--;){const h=S.p.hid&&Math.random()<.5?S.p.hid:HID[Math.random()*HID.length|0],j=U.plan.findIndex(k=>k[1].f===h.f);U.plan.splice(j<0?U.plan.length:j+(Math.random()<.5?1:0),0,['skry',h])}}if(U.n>=6)U.n=0;U.ob=rnd(3.5,6)}
const vZornom=()=>{const p=S.p;if(!U.on||U.al<.9||p.f!==U.f||p.tr||U.tr||S.safeT>0||p.hid&&p.hu>=1)return false;const d=p.x-U.x,a=Math.abs(d);return a<74||Math.sign(d)===U.dir&&a<740};
const hybe=()=>{const p=S.p;return p.mv||p.jh>0||!!p.ber};
function vsim(dt){const p=S.p;if(!volny()||['honi','chyti','nesie','klope','preh'].includes(U.st)||U.st==='obzor'&&U.ot<VAR||cita()){S.poz=Math.max(0,S.poz-dt);return}
  if(vZornom()&&hybe()){const a=Math.abs(p.x-U.x);S.poz+=dt/(a<260?.6:1.05)}else S.poz=Math.max(0,S.poz-dt*.8);
  if(S.poz>=1)zbad()}
function zbad(){S.poz=0;S.gl=null;S.p.tl=0;S.kol=null;U.st='honi';U.zp=.7;U.los=0;U.nas=0;U.krok=null;U.vf=S.p.f;U.vx=S.p.x;U.dir=Math.sign(S.p.x-U.x)||U.dir;sfx('ucitel-aha',.6);rec('u-stat');raz('honi','Pohol som sa! Preč, alebo na podstavec!',2.8)}
function chyt(){const p=S.p;if(S.death||S.safeT>0)return;S.death={t:0};p.hid=null;p.tl=0;S.gl=null;p.jh=0;p.tr=null;p.pod=null;p.ber=null;p.y=FL[p.f].y;U.st='chyti';U.ch=0;U.dir=Math.sign(p.x-U.x)||U.dir;sfx('kosti',.6,.8)}
// stojaceho Tora mimo radu učiteľ vezme na hák a odnesie naspäť do kabinetu
function odnes(){const p=S.p;S.nes={t:0};p.tl=0;S.gl=null;p.vx=0;p.jh=0;p.mv=false;p.tr=null;U.st='nesie';U.ch=0;U.dir=Math.sign(p.x-U.x)||U.dir;S.poz=0;rec(S.vid.zase?'u-zase':'u-kostra');S.vid.zase=1}
const clona=(fn,d=.9)=>{S.clona={t:0,d,fn}};
function zaves(t=2.3){const p=S.p;S.nes=null;Object.assign(p,{hid:null,tl:0,f:0,x:STO.x,y:PODY(STO),pod:STO,px:STO.x,pu:1,mv:false,tr:null,ber:null,pz:null,face:1,jh:0,vx:0,pdal:1,auto:0,al:1});Object.assign(U,{on:1,f:0,x:STO.x+118,y:1662,dir:-1,tr:null,st:'zavesil',ch:0,chd:t,al:1,nas:0});S.snap=1;S.poz=0;sfx('rattle',.4)}
// cieľ je za chrbtom: najprv varovanie, až potom sa otočí
function celom(tf,tx){if(U.tr)return false;const d=(tf===U.f?tx:(tf>U.f?SCH.pts[0]:SCH.pts[4])[0])-U.x;return Math.abs(d)>6&&otoc(Math.sign(d))}
function updUcitel(dt){const p=S.p;U.mv=false;if(S.kon||S.fin||!U.on)return;
  if(U.st==='chyti'){U.ch+=dt;if(U.ch>2.8)novyPlan();return}
  if(U.st==='nesie'){U.ch+=dt;if(S.nes)S.nes.t=U.ch;if(U.ch>1.45&&!S.clona){if(!U.oto){U.oto=1;U.dir=-1}U.x-=230*dt;U.wd+=230*dt;U.mv=true;if(U.ch>2.5)clona(()=>{U.oto=0;zaves()})}return}
  if(U.st==='zavesil'){U.ch+=dt;if(U.ch>U.chd)novyPlan();return}
  if(U.st==='klope'){U.t+=dt;if(U.tr||U.f!==0||Math.abs(U.x-PX-130)>6)chod(U,0,PX+130,300,dt);else{U.dir=-1;U.mv=false}return}
  // počúva pri skrýši
  if(U.st==='nacuva'){U.nt+=dt;const q=U.krok&&U.krok[1],tu=!!q&&p.hid===q&&p.hu>=1;if(tu&&U.nt>.9&&U.nt<3.1&&!p.tich&&!cita()){S.rach+=dt/.8;if((S.rk=(S.rk||0)-dt)<0){S.rk=.14;sfx('kosti',.32,rnd(1.2,1.6))}if(S.rach>=1){nasiel();return}}else S.rach=Math.max(0,S.rach-dt);if(U.nt>3.9){U.st='plan';U.krok=null;U.at=0;U.vel=0;S.rach=0;if(tu)raz('odis','Odchádza. Ani kosť sa nepohla.',2.6)}else{vsim(dt);return}}
  vsim(dt);if(U.st==='honi'){if(U.zp>0){U.zp-=dt;U.dir=Math.sign(p.x-U.x)||U.dir;return}
    // dobehol k Torovi, ktorý stihol zamrznúť na podstavci: uverí mu
    if(p.pod&&p.pu>=1&&p.pdal&&!p.tr){const s=U.x<p.pod.x?-1:1;if(chod(U,p.f,p.pod.x+s*135,310,dt)){U.dir=-s;U.st='preh';U.krok=['preh','zmat'];U.at=0;U.vel=0;rec('u-hm')}return}
    if(p.hid&&p.hu>=1&&!p.tr){const q=p.hid,s=U.f!==p.f?1:U.x<q.x?-1:1,sm=q.x>2600?-1:s;if(chod(U,p.f,q.x+sm*112,320,dt)){U.dir=-sm;if(!p.hdal)nasiel();else{U.krok=['skry',q];U.st='nacuva';U.nt=0;U.vel=0;rec('u-hm')}}return}
    const vid=p.f===U.f&&!p.tr;U.los=vid?0:U.los+dt;if(U.los>3&&!U.vel){novyPlan();return}if(vid){U.vf=p.f;U.vx=p.x}else{U.vf=clamp(p.tr?(p.tr.hore?p.tr.L.b:p.tr.L.a):p.f,0,1);U.vx=p.x}
    if(vid&&!U.tr&&Math.abs(p.x-U.x)<108&&p.jh<70&&!cita()){chyt();return}chod(U,U.vf,clamp(U.vx,130,2720),U.tr?270:U.vel?335:cita()?190:325,dt);return}
  if(U.st==='obzor'){U.ot+=dt;if(U.ot>=VAR&&!U.oh){U.oh=1;U.dir=U.od}if(U.ot>VAR+.35+U.dlho){U.oh=0;U.st='plan';U.ob=rnd(4,7.5)}return}
  if(U.st==='preh'){U.at+=dt;const d=U.krok[1]==='zmat'?2.6:3.4;
    if(U.krok[1]==='pod'){if(U.at>.9&&!U.kb&&!p.pod.sto){U.kb=1;S.kol={t:0,d:S.vid.kol?1.25:2.4};sfx('kosti',.5,1.3);S.vid.kol=1}if(S.kol){const k=S.kol;if(!k.ok){k.t+=dt;if((k.z=(k.z||0)-dt)<0){k.z=.16;sfx('kosti',.3,rnd(1.2,1.6))}if(k.t>k.d){zbad();U.zp=1.1;p.pdal=0;return}}}}
    if(!p.pod){S.kol=null;zbad();return}
    if(U.at>d&&!(S.kol&&!S.kol.ok)){S.kol=null;U.kb=0;U.pz=p.pod;U.st='plan';U.krok=null;if(U.zk){U.krok=U.zk;U.zk=null}U.ob=rnd(3,5)}return}
  // obchôdzka
  if(!U.krok&&!U.plan.length)novyPlan();const K=U.krok||(U.krok=U.plan.shift()),q=K[1];
  // v ceste stojí kostra
  if(!U.tr&&U.f===p.f&&!p.tr&&volny()&&S.safeT<=0){const d=p.x-U.x,a=Math.abs(d);
    if(p.hid);else if(!p.pod){if(a<128&&Math.sign(d)===U.dir&&!hybe()&&!cita()){odnes();return}}
    else if(p.pu>=1&&a<140&&a>60&&Math.sign(d)===U.dir&&U.pz!==p.pod&&(U.mv0||U.at)){U.zk=U.krok;U.krok=['preh','pod'];U.st='preh';U.at=0;U.kb=0;const sed=U.n>=5;if(p.pod.sto){rec('u'+clamp(U.n||1,1,6))}else if(sed){rec('u7');say('„Sedem? Veď ich má byť šesť!“',2.8)}else rec('u-hm',.8);return}}
  if(U.pz&&(!p.pod||Math.abs(p.x-U.x)>420))U.pz=null;
  if(K[0]==='skry'){if(K.dyn&&p.hid&&K[1]!==p.hid){K[1]=p.hid;K.s=0;return}const s=K.s||(K.s=U.f===q.f?(U.x<q.x?-1:1):q.x>2600?-1:1),sm=q.x>2600?-1:s;if(celom(q.f,q.x+sm*112))return;if(chod(U,q.f,q.x+sm*112,S.tma?225:190,dt)){if(otoc(-sm))return;U.st='nacuva';U.nt=0;if(U.f===p.f)rec('u-hm',.7);raz('pocu',p.hid===q?'Počúva! Podrž ▼!':'Prezerá skrýše. Pozor, kam sa schovám.',2.8)}U.mv0=U.mv;return}
  if(!U.at){const s=K.s||(K.s=U.f===q.f?(U.x<q.x?-1:1):q.f?1:1);if(!U.tr&&U.f===q.f&&(U.ob-=dt)<0&&Math.abs(q.x-U.x)>260){U.st='obzor';U.ot=0;U.od=-U.dir;U.dlho=rnd(1.3,2.1);U.mv0=0;kasel();return}
    if(celom(q.f,q.x+s*(q.n==='velryba'||q.n==='planety'?250:150)))return;
    if(chod(U,q.f,q.x+s*(q.n==='velryba'?250:q.n==='planety'?250:150),S.tma?225:185,dt)){if(q.n==='dvojnik'&&S.ruk){S.ruk=0;U.krok=null;U.dir=-s;U.st='obzor';U.od=-s;U.ot=VAR;U.oh=1;U.dlho=3.2;sfx('ucitel-aha',.4);say('Našiel dvojníkovu ruku! Teraz sa obzerá.',3);return}if(otoc(-s))return;U.at=.01;U.n=U.n%6+1;U.nap=U.n+'';if(U.f===p.f)rec('u'+U.n,.8)}U.mv0=U.mv}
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
function svet(x,y){let b=0;for(const [a,c,r,s] of SV)b=Math.max(b,(1-Math.hypot(x-a,(y-c)*.8)/r)*s*(s>.5&&c<1500?1-.9*S.tma:1));if(LAMPA)b=Math.max(b,1.05-Math.hypot(x-LAMPA[0],(y-LAMPA[1])*.6)/430);return clamp(b,0,1)}
const RC=document.createElement('canvas');RC.width=700;RC.height=520;const rg=RC.getContext('2d'),OBV=[[-2.6,0],[2.6,0],[0,-2.8],[0,2.2],[-1.9,-2],[1.9,-2],[-1.9,1.6],[1.9,1.6]];
// studený mesačný obrys, aby sa Tor nikdy neplietol s výstavnou kostrou
function obrys(x,y,al,q,fl,k){const X=Math.max(0,Math.floor(350+(fl?-q[4]-q[2]:q[4])*k)-5),Y=Math.max(0,Math.floor(470+q[5]*k)-5),w=Math.min(700-X,Math.ceil(q[2]*k)+10),h=Math.min(520-Y,Math.ceil(q[3]*k)+10);if(w<2||h<2)return;rg.globalCompositeOperation='source-over';rg.clearRect(X,Y,w,h);for(const [a,b] of OBV)rg.drawImage(TC,X,Y,w,h,X+a,Y+b,w,h);rg.globalCompositeOperation='source-in';const l=rg.createLinearGradient(0,230,0,480);l.addColorStop(0,'#7db8ff');l.addColorStop(1,'#3f78d6');rg.fillStyle=l;rg.fillRect(X,Y,w,h);g.globalAlpha=.72*al;g.drawImage(RC,X,Y,w,h,x-350+X,y-470+Y,w,h);g.globalAlpha=1}
function lit(s,a,i,x,y,fl,k=1,tma=0,al=1){tg.globalCompositeOperation='source-over';tg.clearRect(0,0,700,520);spr(tg,s,a,i,350,470,fl,k);const b=svet(x,y-110),dole=y>950||y<0;tg.globalCompositeOperation='source-atop';tg.fillStyle=(dole?'rgba(8,20,32,':'rgba(18,11,14,')+clamp((.52-.44*b)*(s==='tor'?.45:1)+tma,0,.9)+')';tg.fillRect(0,0,700,520);if(b>.1){tg.fillStyle='rgba(255,170,80,'+.12*b+')';tg.fillRect(0,0,700,520)}if(s==='tor'&&!S.fl){const A=ATL[s][a];obrys(x,y,al,A[clamp(Math.floor(i),0,A.length-1)],fl,k)}g.globalAlpha=al;g.drawImage(TC,x-350,y-470);g.globalAlpha=1}
let BEZT=0;function tien(x,y,r,a=.5){if(BEZT)return;g.save();g.translate(x,y);g.scale(1,.17);const q=g.createRadialGradient(0,0,0,0,0,r);q.addColorStop(0,'rgba(0,0,0,'+a+')');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(-r,-r,2*r,2*r);g.restore()}
function svetlo(x,y,r,c,a){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba('+c+','+a+')');q.addColorStop(.45,'rgba('+c+','+a*.36+')');q.addColorStop(1,'rgba('+c+',0)');g.save();g.globalCompositeOperation='lighter';g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r);g.restore()}
const nab=(n,x,y,fl)=>{const q=NAT[n];g.save();g.translate(x,y);if(fl)g.scale(-1,1);g.drawImage(IMG.nabytok,q[0],q[1],q[2],q[3],-q[2]/2,-q[3],q[2],q[3]);g.restore()};
const pomk=(n,x,y,k=1,a=1)=>{const q=PAT[n];g.save();g.globalAlpha*=a;g.drawImage(IMG.pomocky,q[0],q[1],q[2],q[3],x-q[2]*k/2,y-q[3]*k,q[2]*k,q[3]*k);g.restore()};
const clipTr=o=>{const q=o.tr.L.gap;g.beginPath();g.rect(0,TOP,W,q[0]-TOP);g.rect(0,q[1],W,H);g.clip()};
const kat=(n,x,y,k=1,a=1)=>{const q=KAT[n];g.save();g.globalAlpha*=a;g.drawImage(IMG.kresby,q[0],q[1],q[2],q[3],x-q[2]*k/2,y-q[3]*k/2,q[2]*k,q[3]*k);g.restore()};
function drawUlomok(u,i){let x=u.x,y0=u.y,j=1;const e=u.z?(S.t-u.t0)/.7:0;if(e>1)return;
  if(!u.z){if(i===5){if(S.p.hid&&S.p.hid.t==='r')return;return svetlo(x-2,y0+70,60,'150,190,255',.22+.1*Math.sin(S.t*3))}
    if(i===2){if(!S.gl)return svetlo(x,y0-8,105,'150,190,255',.16+.06*Math.sin(S.t*3));const th=(S.gl.ph%1-.5)*6.283;if(Math.cos(th)<.1)return;x+=Math.sin(th)*66;j=.7+.3*Math.cos(th);if(Math.cos(th)>.59)svetlo(x,y0-12,95,'255,225,150',.6)}}
  const q=TAT['ulomok'+(i%3+1)],y=y0-e*120+Math.sin(S.t*2+i)*1.5;svetlo(x,y-20,74,'150,190,255',(.5+.14*Math.sin(S.t*3+i))*(1-e));g.globalAlpha=1-e;g.drawImage(IMG.tien,q[0],q[1],q[2],q[3],x-q[2]*j/2,y-q[3],q[2]*j,q[3]);g.globalAlpha=1}
// glóbus sa točí vo svojom ráme
function drawGlobus(x,y){const q=PAT.globus;pomk('globus',x,y);if(!S.gl)return;const X=x-q[2]/2,Y=y-q[3],cx=X+111,cy=Y+118,R=80;g.save();g.beginPath();g.arc(cx,cy,R,0,7);g.clip();const z=ATL.veci.globus[Math.floor(S.gl.ph*16)%16];g.drawImage(IMG.veci,z[0],z[1],z[2],z[3],cx-R-1,cy-R-1,2*R+2,2*R+2);g.fillStyle='rgba(20,24,20,.42)';g.fillRect(cx-R,cy-R,2*R,2*R);g.restore();g.drawImage(IMG.pomocky,q[0],q[1]+119,q[2],25,X,Y+119,q[2],25)}
function drawDvojnik(x,y){const q=PAT.dvojnik,X=x-q[2]/2,Y=y-q[3];if(!S.ruk)return pomk('dvojnik',x,y);g.save();g.beginPath();g.rect(X,Y,q[2],67);g.rect(X,Y+67,64.5,q[3]);g.rect(X,Y+168,q[2],q[3]-168);g.clip();pomk('dvojnik',x,y);g.restore();g.save();g.translate(318,FL[0].y-10);g.rotate(1.45);g.drawImage(IMG.pomocky,q[0]+65,q[1]+66,15,102,-8,-51,15,102);g.restore()}
const MOT=[[130,94,0],[129,43,1],[129,144,2],[213,40,3]];
function drawMotyle(x,y){if(!S.mo)return pomk('motyle',x,y);const q=PAT.motyle;kat('motyle-volne',x,y-q[3]/2);for(const [a,b,i] of MOT){const t=S.mo-.15*i,u=clamp(t/5,0,1);if(u>=1)continue;const w=t<.3?1:Math.abs(Math.cos(t*13+i))*.85+.15,X=x-q[2]/2+a+Math.sin(t*1.7+i*2)*90*u*2+(i%2?1:-1)*170*u,Y=y-q[3]+b-150*ease(u)*(1+.3*i)+Math.sin(t*4+i)*16*Math.min(1,t);if(Y<960)continue;svetlo(X,Y,40,'190,220,255',.18*(1-u));g.save();g.translate(X,Y);g.scale(w,1);g.rotate(Math.sin(t*2+i)*.3);kat('mot'+i,0,0,1,clamp((1-u)*4,0,1));g.restore()}}
// skrýše: dvere sú pootvorené a v škáre je Tor
const cast=(n,sx,sy,sw,sh,x,y,w,h,fl)=>{const q=NAT[n];g.save();g.translate(x,y);if(fl){g.translate(w,0);g.scale(-1,1)}g.drawImage(IMG.nabytok,q[0]+sx,q[1]+sy,sw,sh,0,0,w,h);g.restore()};
const jeV=q=>S.p.hid===q&&S.p.hu>=1,trs=q=>jeV(q)&&S.rach>0?Math.sin(S.t*60)*2.6*Math.min(1,S.rach*2):0;
function torV(x,y){const k=S.p.tich?0:Math.sin(S.t*2.2)*1.5;lit('tor','stojan',S.t%4<.14?9:8,x+k+(S.rach>0?Math.sin(S.t*57)*2:0),y-12,false,1,.1)}
function drawSkrys(q){const x=q.x,y=zad(q.f)+4,o=q.o>0,v=jeV(q),d=trs(q);if(q.t==='v'){if(v){const X=520-217,Y=zad(1)+4-247;g.save();g.beginPath();g.moveTo(X+14,Y+18);g.lineTo(X+92,Y+30);g.lineTo(X+110,Y+74);g.lineTo(X+30,Y+88);g.closePath();g.clip();g.fillStyle='rgba(5,5,10,.6)';g.fillRect(X,Y,130,100);lit('tor','stojan',S.t%4<.14?9:8,X+66+d,Y+212,false,.9,.05);g.restore()}return}
  tien(x,y,q.t==='s'?70:120,.45);
  if(q.t==='s'){if(o){const z=NAT['skrinka-otv'];g.drawImage(IMG.nabytok,z[0],z[1],z[2],z[3],x-80,y-z[3],z[2],z[3]);if(v)torV(x+6,y);return}nab('skrinka',x+d,y,true);if(v){const w=27,x0=x-36,x1=x+36,y0=y-291,h=272;g.save();g.beginPath();g.rect(x1-w,y0,w,h);g.clip();g.fillStyle='#05070b';g.fillRect(x1-w,y0,w,h);torV(x+22,y);g.restore();cast('skrinka',13,64,72,272,x0+d,y0,72-w,h,true);g.fillStyle='rgba(0,0,0,.55)';g.fillRect(x1-w-2,y0,5,h)}return}
  if(o)return nab('skrina-otv',x,y);const ka=S.t-(S.kaT||-9)<.3?Math.sin(S.t*50)*3:0;nab('skrina',x+d+ka,y);if(v){const w=36,x0=x-68,y0=y-321;g.save();g.beginPath();g.rect(x0+66-w,y0,w,295);g.clip();g.fillStyle='#070405';g.fillRect(x0,y0,66,295);torV(x-22,y);g.restore();cast('skrina',19,27,66,295,x0+d,y0,66-w,295);g.fillStyle='rgba(0,0,0,.5)';g.fillRect(x0+66-w-1,y0,4,295);if(!ULO[5].z)svetlo(x-20,y-60,60,'150,190,255',.2+.1*S.kab)}}
function drawDebna(){const x=S.deb,y=DEY;tien(x,y,88,.5);nab('bedna',x,y)}
const kresNa=(i,x,y)=>{if(S.kr[i])return;svetlo(x,y-14,85,'255,215,150',.3+.1*Math.sin(S.t*2.5+i));g.save();g.translate(x,y);g.scale(1,.34);g.rotate(-.12);kat('kres'+i,0,0,.2);g.restore()};
function drawPomocky(){for(const d of DOS){const q=PAT[d.n],v=S.t-(d.v||-9);g.save();g.translate(d.x,d.y-(v<.35?0:5));g.rotate(v<.35?.012:-.035);g.fillStyle='rgba(0,0,0,.5)';g.fillRect(-74,-16,150,27);g.drawImage(IMG.pomocky,q[0],q[1],q[2],q[3],-75,-20,150,26);g.restore()}
  for(const q of POD){tien(q.x,zad(q.f)+4,120,.45);pomk('podstavec',q.x,zad(q.f)+6)}
  tien(STO.x,zad(0)+4,70,.45);nab('stojan',STO.x-14,zad(0)+4);
  tien(LAV,zad(1)+4,120,.45);nab('lavica2',LAV,zad(1)+4);if(!S.mk)svetlo(LAV+30,zad(1)-150,80,'255,215,150',.22+.08*Math.sin(S.t*2.5));
  for(const q of HID)if(q.t!=='v')drawSkrys(q);
  for(const q of POM){const y=zad(q.f)+4;tien(q.x,y,q.n==='velryba'||q.n==='planety'?180:110,.45);const nech=q.n==='dvojnik'&&S.t%7<.5&&!U.tr?Math.sin(S.t*40)*1.2:0;
    if(q.n==='globus'&&!(S.glo>0&&S.glo<1))drawGlobus(q.x,y);else if(q.n==='motyle')drawMotyle(q.x,y);else if(q.n==='dvojnik')drawDvojnik(q.x+nech,y);else if(q.n==='globus')pomk(q.n,q.x+Math.sin(S.glo*50)*2*(1-S.glo),y);else pomk(q.n,q.x+nech,y,1)}
  drawSkrys(HID[3]);ULO.forEach(drawUlomok);drawModel();kresNa(0,KRX[0],1650);drawDebna()}
function drawModel(){const m=S.mes;if(!m)return;const u=clamp(m/.9,0,1),x=1255+172,y=zad(1)+4-294;svetlo(1255,y+14,330,'255,205,110',(.3+.08*Math.sin(S.t*4))*u);const q=PAT.mesiac,r=23*u+2;svetlo(x,y,110,'170,200,255',.7*u);g.drawImage(IMG.pomocky,q[0],q[1],q[2],q[3],x-r,y-r,2*r,2*r);
  for(let i=0;i<5;i++){const a=S.t*1.1+i*1.256,X=1255+Math.cos(a)*175,Y=y+20+Math.sin(a)*26;svetlo(X,Y,24,'255,230,160',.5*u)}
  if(m>1.1&&!(S.kl&&S.t-S.klT>.05)){const v=clamp((m-1.1)/.7,0,1),yy=lerp(zad(1)-150,830,v*v)-Math.abs(Math.sin(v*9))*14*(1-v);svetlo(KLUCX,yy-20,80,'255,215,130',.45+.15*Math.sin(S.t*4));g.save();g.translate(KLUCX,yy-14);g.rotate(1.35*v);const k=PAT.kluc;g.drawImage(IMG.pomocky,k[0],k[1],k[2],k[3],-16,-40,32,79);g.restore()}}
function drawPoklop(){const y=1664,o=S.pok===1||S.uvp>0;tien(PX,y,140,.4);pomk(o?'poklop-otv':'poklop',PX,y)}
function drawPivnica(){kresNa(2,KRX[2],2428);const q=NAT.rebrik;g.save();g.beginPath();g.rect(PX-60,1806,120,660);g.clip();for(const y of [2452,2452-q[3]+12])g.drawImage(IMG.nabytok,q[0],q[1],q[2],q[3],PX-50,y-q[3],q[2],q[3]);g.restore();
  // lano od zvona
  const z=ATL.tor.zvoni[8],tah=S.fin&&S.fin.t>.9&&S.fin.t<6,kon=tah?2100:2262;if(!tah)for(let y=1806;y<kon;y+=84)g.drawImage(IMG.tor,z[0]+22,z[1],12,Math.min(84,kon-y),LANO-6,y,12,Math.min(84,kon-y));
  // klietka a v nej Fifo za mrežami
  const y=2408;tien(KLX,y+3,130,.5);if(S.vol)pomk('klietka-otv',KLX+14,y+4);else{pomk('klietka',KLX,y);if(FI.f===-1){const q=PAT.klietka,l=KLX-88,h=y-160;g.save();g.beginPath();g.rect(l+38,h+38,98,98);g.clip();const n=N('fifo','sedi'),v=S.t*7%(2*n-2);lit('fifo',S.t%6<1.4?'steka':'sedi',S.t%6<1.4?S.t*13%12:v<n?v:2*n-2-v,KLX,y-26,S.p.x<KLX,.8,.05);g.restore();for(const x of [52,68,85.5,103,120])g.drawImage(IMG.pomocky,q[0]+x-3,q[1]+36,6,102,l+x-3,h+36,6,102)}}}
function poza(){const p=S.p;if(p.pz)return p.pz;return p.pz=POZY[Math.random()*POZY.length|0]}
// niektoré pózy majú chodidlá vyššie, preto ich posadiť na zem
const noha=([a,i])=>{const q=ATL.tor[a][i];return -(q[5]+q[3])};
function drawTor(back){const p=S.p;if(S.flash>.65)return;if(S.death||S.nes){if(!back)drawHak();return}if(back!==(!!p.tr||!!p.pod))return;if(p.hid&&p.hu>=1)return;const al=(p.al??1)*(S.safeT>0?.8+.2*Math.cos(S.safeT*7):1);
  if(S.fin&&S.fin.t<6&&S.fin.t>.9){const t=S.fin.t-.9;tien(LANO,p.y+2,50);lit('tor','zvoni',((t*4.7/6.283)%1)*15.9,LANO-6,p.y+2,false,1.25);{const z=ATL.tor.zvoni[8];for(let y=1806;y<2066;y+=84)g.drawImage(IMG.tor,z[0]+22,z[1],12,Math.min(84,2068-y),LANO+7,y,12,Math.min(84,2068-y))}return}
  if(p.tr){g.save();if(p.tr.clip)clipTr(p);if(p.tr.L.reb)lit('tor','rebrik',p.wd/42%6,p.x,p.y+4,false);else lit('tor',p.mv?'chodza':'stojan',p.mv?cyk(p.wd,200,24):0,p.x,p.y+4,p.face<0);g.restore();return}
  const bliz=U.on&&U.f===p.f&&Math.abs(U.x-p.x)<1000&&U.st!=='honi'&&hraj()||S.uvm;
  if(p.hid){const u=ease(p.hu),v=p.hid.t==='v';lit('tor',v?'plazi':'chodza',v?p.hu*12:cyk(p.wd,200,24),p.x,p.y+4-(v?150*u:18*u),p.face<0,1-.06*u,0,1-clamp((u-.75)*4,0,1));return}
  if(p.pod){if(p.pod.sto){const v=p.pu>=1&&!bliz?Math.sin(S.t*1.4)*2:0;lit('tor',p.pu<1?'chodza':'stojan',p.pu<1?p.pu*20:S.t%4<.14?9:8,p.x+2*p.pu+v,p.y,false,1,0,al);return}
    const k=S.kol&&!S.kol.ok?Math.sin(S.t*55)*2.4:0;if(p.pu<1){lit('tor','tichy',p.pu*12,p.x,p.y,p.face<0);return}const z=poza();lit('tor',z[0],z[1],p.x+k,p.y+noha(z),p.face<0,1);return}
  tien(p.x,p.y+2,56*(1-Math.min(.5,p.jh/300)),.5*al);let a='stojan',i=0;
  if(p.ber){const b=p.ber,u=b.t<.5?b.t*2:2-b.t*2;if(b.an==='zdvih2'){a='zdvihne';i=u<.3?0:12+u*3.9}else{a='zdvihne';i=u*9}}
  else if(p.jh){const u=clamp((570-p.jv)/1140,0,.999);a=p.sk?'beh':'hak';i=p.sk?4+u*5:1}else if(p.mv){const b=Math.abs(p.vx)>230;a=b?'beh':'chodza';i=b?cyk(p.wd,270,16):cyk(p.wd,200,24)}
  else if(bliz&&Math.abs(p.vx)<20&&!p.tl){[a,i]=poza();lit('tor',a,i,p.x,p.y+4+noha(p.pz),p.face<0,1,0,al);return}
  if(p.mv||p.jh||p.ber||!bliz)p.pz=null;lit('tor',a,i,p.x,p.y+4-p.jh,p.face<0,1,0,al)}
const HK=[[55,355],[70,360],[135,340],[175,265],[185,180],[138,120],[120,100],[120,100],[142,107],[190,165],[185,250],[172,330],[142,355],[128,360],[115,360],[102,360]];
// Tor na háku: pri chytení aj pri odnášaní
function drawHak(){const d=S.death||S.nes,p=S.p;if(S.death&&d.t>1.8)return;if(S.nes&&d.t>=1.45){const [a,i]=ucSn(),h=HAK[a][i];lit('tor','hak',S.t*9%12,U.x+U.dir*h[0],U.y+5+h[1]+253,U.dir>0);return}
  const f=clamp(d.t*11,0,15),i=Math.min(14,f|0),h=[lerp(HK[i][0],HK[i+1][0],f-i),lerp(HK[i][1],HK[i+1][1],f-i)],e=ease(clamp((f-5)/3,0,1));d.x=lerp(p.x,U.x+U.dir*h[0],e);d.y=f<8?p.y+4:Math.min(p.y+4,U.y-h[1]+253);if(f<8){const z=poza();lit('tor',z[0],z[1],d.x,p.y+4+noha(z),p.face<0)}else lit('tor','hak',d.t*13%12,d.x,d.y,U.dir>0)}
function ucSn(){let a='pocuva',i=0;if(U.uc)return [U.uc[0],Math.floor(clamp(U.uc[1],0,N('ucitel',U.uc[0])-1))];if(U.st==='chyti'||U.st==='nesie'&&U.ch<1.45){a='chyti';i=U.ch*11}else if(U.st==='honi'){a=U.zp>0?'pocuva':'nahana';i=U.zp>0?0:cyk(U.wd,430,16)}else if(U.st==='zavesil'){a='spokojny';i=clamp(U.ch/U.chd,0,.99)*17}else if(U.st==='obzor'){const t=U.ot;if(t<VAR)a='pocuva',i=t/VAR*6;else if(t<VAR+.35&&U.od)a='pocuva',i=6;else a='pocuva',i=6+Math.sin(S.t*3)*1.5}else if(U.st==='preh'){a='hlada';i=Math.min(1,U.at/1.1)*13+Math.sin(S.t*4)}else if(U.st==='nacuva'){a='hlada';i=Math.min(1,U.nt/.9)*13+Math.sin(S.t*4)-Math.max(0,U.nt-3.2)*15}else if(U.st==='klope'&&!U.mv){a='hlada';i=14+Math.sin(S.t*3)*3}else if(U.mv){a='chodi';i=cyk(U.wd,215,24)}else if(U.at){a='pes';i=U.at<.45?U.at*26:12+Math.sin(S.t*3)*1.4;if(U.at>1.5)i=12*(1.9-U.at)/.4}return [a,Math.floor(clamp(i,0,N('ucitel',a)-1))]}
function lampas(){LAMPA=null;if(!U.on||U.al<=0)return;const [a,i]=ucSn(),h=HAK[a][i];if(a==='nahana'||a==='chyti'||S.nes||U.fif){LAMPA=[U.x+U.dir*70,U.y-190,.8];return}const x=U.x+U.dir*h[0],y=U.y+5+h[1];LAMPA=[x,y+48,U.al,1,y]}
function drawUcitel(back){if(!U.on||back!==!!U.tr)return;const [a,i]=ucSn(),fl=U.dir<0;
  // svetlo lampáša ukazuje, kam sa pozerá
  if(U.al>.5&&hraj()&&!S.nes&&!S.death){const d=U.dir,x0=U.x+d*40,y0=U.y-310,hon=U.st==='honi',c=hon?'255,110,60':'255,190,100',bl=blik(),q=g.createLinearGradient(x0,0,x0+d*740,0);q.addColorStop(0,'rgba('+c+',0)');q.addColorStop(.1,'rgba('+c+','+.17*bl+')');q.addColorStop(1,'rgba('+c+',0)');g.save();g.globalCompositeOperation='lighter';g.fillStyle=q;g.beginPath();g.moveTo(x0,y0);g.lineTo(x0+d*740,U.y-400);g.lineTo(x0+d*740,U.y+6);g.lineTo(x0,U.y+6);g.closePath();g.fill();g.restore()}
  g.save();if(!U.tr)tien(U.x,U.y+2,90,.5*U.al);lit('ucitel',a,i,U.x,U.y+5,fl,1,0,U.al);
  if(LAMPA&&LAMPA[3]){g.globalAlpha=U.al;g.save();g.translate(LAMPA[0],LAMPA[4]+2);g.rotate(Math.sin(U.wd/34+S.t*1.5)*.09);nab('lampas',0,72);g.restore();g.globalAlpha=1}g.restore();
  if(LAMPA)svetlo(LAMPA[0],LAMPA[1],430,'255,160,70',.42*blik()*LAMPA[2]*(1+.05*Math.sin(S.t*11)))}
function bublina(t,x,y,c,v=70){g.save();g.translate(x,y);g.font='700 '+v+'px "EB Garamond",serif';g.textAlign='center';g.fillStyle=c;g.shadowColor='#000';g.shadowBlur=14;g.fillText(t,0,0);g.restore()}
function drawNadUcitelom(){if(!U.on||U.tr||U.al<1||S.fin)return;const y=U.y-398;if(varuje())bublina('…!',U.x,y,'#ffd27a',78);else if(U.st==='honi'&&U.zp>0||U.vyk)bublina('!',U.x,y,'#ff9c4c',82);else if(U.st==='obzor'||U.st==='preh'||U.st==='nacuva')bublina('?',U.x,y,'#f3e9d2',74);else if(U.st==='plan'&&U.at){bublina(U.n+'',U.x,y-8,'#ffe3a3',74);if(U.krok)bublina(U.krok[1].t,U.x,y+24,'#f3e9d2',32)}
  if(S.poz>.05&&!S.uv){const r=26;g.save();g.translate(U.x,y-96);g.lineWidth=9;g.strokeStyle='rgba(10,8,20,.7)';g.beginPath();g.arc(0,0,r,0,7);g.stroke();g.strokeStyle=S.poz>.6?'#ff7a45':'#ffd27a';g.beginPath();g.arc(0,0,r,-Math.PI/2,-Math.PI/2+S.poz*Math.PI*2);g.stroke();g.restore()}}
function drawFifo(){const o=FI;if(!o.on||o.f===-1&&!S.vol)return;let i=0;const a=o.an;if(a==='beh')i=cyk(o.wd,205,N('fifo','beh'));else if(a==='sedi'){const n=N('fifo','sedi'),v=S.t*7%(2*n-2);i=v<n?v:2*n-2-v}else i=S.t*14%N('fifo',a);if(a==='hak'){return}g.save();if(o.clip){g.beginPath();g.rect(0,TOP,W,o.clip-TOP);g.clip()}else if(!o.vis)tien(o.x,o.y+2,46);if(o.vis){g.translate(o.x,o.y);g.rotate(Math.sin(S.t*9)*.13);lit0('fifo','beh',S.t*18%N('fifo','beh'),o.dir<0)}else lit('fifo',a,i,o.x,o.y+4,o.dir<0);g.restore()}
// visiaci Fifo: hák ho drží za obojok
function lit0(s,a,i,fl){tg.globalCompositeOperation='source-over';tg.clearRect(0,0,700,520);spr(tg,s,a,i,350,260,fl);tg.globalCompositeOperation='source-atop';tg.fillStyle='rgba(8,20,32,.2)';tg.fillRect(0,0,700,520);g.drawImage(TC,-350,-260+96)}
function kamera(dt){const p=S.p,skr=p.hid&&p.hu>=1,bz=p.f===-1?(TEL?1.15:.91):skr?1.5:p.pod&&!p.pod.sto&&U.f===p.f&&Math.abs(U.x-p.x)<520?1.22:S.tma?1.1:1,Z=S.Z=lerp(S.Z,ZK*(TEL?1+(bz-1)*.6:bz),S.snap?1:1-Math.exp(-dt*(bz>1.2?2:1.6))),w=VW/Z,h=VH/Z,tx=w>=W?(W-w)/2:clamp(p.x+p.face*70-w/2,0,W-w);
  let ty=(p.pod?FL[p.f].y:p.y)-(TEL?300:330)*ZK/Z-h/2+(p.f===1?0:60)*ZK/Z;
  // na prízemí neukazovať nohy učiteľa z poschodia; z pivnice ho vidno celého
  if(p.f===0&&!p.tr&&h<1330)ty=Math.max(ty,852);if(p.f===-1&&TEL&&!p.tr)ty=H;
  if(skr)ty-=65;
  // učiteľ na schodoch: záber sa posunie tak, aby bol celý aj s lampášom
  if(U.on&&U.tr&&!skr&&!p.tr&&p.f>=0&&hraj()&&Math.abs(U.x-p.x)<w*.7){const pr=U.tr.hore?-170:0,po=U.tr.hore?0:170;ty=Math.max(Math.min(ty,U.y-450+pr,p.y-330),p.y+50-h);if(p.f===1)ty=Math.max(ty,Math.min(U.y+40+po-h,p.y-330))}
  ty=clamp(ty,TOP,H-h);const k=S.snap?1:1-Math.exp(-dt*4.2),k2=k;S.snap=0;S.cam=lerp(S.cam,tx,k);S.cam=w>=W?(W-w)/2:clamp(clamp(S.cam,p.x+130-w,p.x-130),0,W-w);S.camY=clamp(clamp(lerp(S.camY,ty,k2),p.y+30-h,p.y-p.jh-225),TOP,H-h)}
// ===== zvonica, Tieň, úvod a záver =====
const STU={x:726,y:-214},TIE=()=>{const f=S.fin;return f&&f.t>14.2?.02+.1*ease(clamp((f.t-14.2)/2.6,0,1)):0};
const DC=document.createElement('canvas');DC.width=700;DC.height=650;const dg=DC.getContext('2d');
function dymTiena(m){dg.clearRect(0,0,700,650);for(const [n,a,ox,oy] of [['tien1',1,30,30],['tien2',m,24,56]]){const z=TAT[n];dg.globalAlpha=a;for(let i=0;i<330;i+=8){const w=i>321?330-i:8,b=1-i/330;dg.drawImage(IMG.tien,z[0]+i,z[1],w,z[3],ox+i,oy+Math.sin(S.t*3.4+i*.022)*24*b*b,w,z[3])}dg.drawImage(IMG.tien,z[0]+330,z[1],z[2]-330,z[3],ox+330,oy,z[2]-330,z[3])}dg.globalAlpha=1}
function drawTien(){const f=S.fin;if(!(f&&f.t>13.2||S.zvoni))return;const o=S.zvoni?1:clamp((f.t-13.2)/2,0,1),q=TAT.kolotoc,kx=1960,ky=-352;g.save();g.beginPath();g.rect(0,TOP,W,-374-TOP);g.clip();g.globalAlpha=o;svetlo(kx,ky-90,260,'255,170,80',.4*o*(1+.05*Math.sin(S.t*7)));g.drawImage(IMG.tien,q[0],q[1],q[2],q[3],kx-q[2]*.4,ky-q[3]*.8,q[2]*.8,q[3]*.8);g.restore();
  const u=TIE();if(!u||u>=1)return;const e=u*u*(1.6-.6*u),x=lerp(930,1900,e),y=lerp(-470,-560,Math.sin(u*Math.PI))+Math.sin(S.t*2.2)*12*(1-u),k=lerp(1,.24,e),al=clamp(u*8,0,1)*clamp((1-u)*7,0,1),m=.5+.5*Math.sin(S.t*2.1);dymTiena(m);const d=TAT.dym;for(let i=0;i<14;i++){const f=(S.t*.42+i/14)%1,r=(46+120*f)*k,v=i*2.4;g.save();g.translate(x+(-150-430*f)*k+Math.sin(v)*60*k,y+(120+110*f)*k+Math.cos(v*1.7)*70*k+Math.sin(S.t*2+v)*14*k);g.rotate(v+S.t*(i%2?.5:-.5));g.globalAlpha=al*.6*Math.min(1,f*5)*(1-f);g.drawImage(IMG.tien,d[0],d[1],d[2],d[3],-r,-r,2*r,2*r);g.restore()}{g.globalAlpha=al;g.drawImage(DC,x-(435+30)*k,y-(236+30)*k,DC.width*k,DC.height*k)}g.globalAlpha=1;svetlo(x,y,170*k,'255,225,185',.07*al)}
function drawStopa(){for(const [x,y,n,k] of [[1600,1640,1,1],[2330,1642,2,-1],[1990,822,1,-1],[1040,824,2,-1]]){const q=TAT['stopa'+n];svetlo(x,y-6,190,'70,100,255',.1+.03*Math.sin(S.t*1.7+x));g.save();g.translate(x,y);g.scale(k,.36);g.globalAlpha=.9;g.drawImage(IMG.tien,q[0],q[1],q[2],q[3],-q[2]/2,-q[3]/2,q[2],q[3]);g.restore()}}
function drawZvonica(){const z=NAT.zvon,a=S.zv||0;g.save();g.translate(BELL.x,BELL.y+18);g.rotate(a);g.drawImage(IMG.nabytok,z[0],z[1],z[2],z[3],-z[2]/2,-18,z[2],z[3]);const h=z[3];g.save();g.beginPath();g.rect(-60,h-34,120,90);g.clip();spr(g,'veci','zvon-srdce',0,Math.sin(a)*-26,h+22,false,.75);g.restore();g.restore()}
// tma: učiteľov lampáš, okná a úlomky sú v nej diery
const TM=document.createElement('canvas'),tm=TM.getContext('2d'),DI=document.createElement('canvas');DI.width=DI.height=128;{const d=DI.getContext('2d'),q=d.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'#000');q.addColorStop(.45,'rgba(0,0,0,.72)');q.addColorStop(1,'rgba(0,0,0,0)');d.fillStyle=q;d.fillRect(0,0,128,128)}
function drawTma(){const a=S.tmA;if(a<.02)return;const w=Math.ceil(VW/4),h=180;if(TM.width!==w){TM.width=w;TM.height=h}tm.globalCompositeOperation='source-over';tm.globalAlpha=1;tm.clearRect(0,0,w,h);tm.fillStyle='rgba(4,6,17,'+a+')';tm.fillRect(0,0,w,h);tm.globalCompositeOperation='destination-out';
  const k=S.Z/4,d=(x,y,rx,ry,v)=>{const X=(x-S.cam)*k,Y=(y-S.camY)*k;if(v<=0||X+rx*k<0||X-rx*k>w||Y+ry*k<0||Y-ry*k>h)return;tm.globalAlpha=clamp(v,0,1);tm.drawImage(DI,X-rx*k,Y-ry*k,2*rx*k,2*ry*k)},z=1-S.tma,p=S.p;
  d(1258,1400,330,420,.62);d(1258,1670,300,110,.5);d(190,430,330,420,.55);d(330,820,420,120,.5);d(480,1150,620,520,z);d(2290,600,760,560,z);d(1000,520,900,420,.55*z);d(1422,2060,620,520,.95);d(980,2240,420,380,.7);
  d(p.x,p.y-(p.hid?150:105),p.hid?170:250,p.hid?210:230,p.hid?.5:.62);
  if(LAMPA){d(LAMPA[0],LAMPA[1]+30,380,400,.95*U.al*(.55+.45*blik()));if(!S.nes&&!S.death&&U.al>.5)for(let i=0;i<4;i++)d(U.x+U.dir*(190+i*165),U.y-170,190,230+i*14,.72-i*.1)}
  for(const u of ULO)if(!u.z)d(u.x,u.y-15,95,95,.75);for(let i=0;i<3;i++)if(!S.kr[i])d(KRX[i],[1645,690,2425][i],110,80,.6);if(!S.dok)d(S.deb,1600,130,120,.35);if(S.mes)d(1255,660,520,420,clamp(S.mes,0,1));d(PX,1630,170,110,.3);for(const q of HID)d(q.x,FL[q.f].y-190,130,220,.3);
  g.globalAlpha=1;g.drawImage(TM,0,0,w,h,0,0,w*4,h*4)}
const smer=(o,Z,tx,ty,dt,v=2.2)=>{const w=VW/Z,h=VH/Z,k=S.snap?1:1-Math.exp(-dt*v),cx=S.cam+VW/S.Z/2,cy=S.camY+VH/S.Z/2,nx=lerp(cx,w>=W?W/2:clamp(tx,w/2,W-w/2),k),ny=lerp(cy,clamp(ty,TOP+h/2,H-h/2),k);S.Z=S.snap?Z:lerp(S.Z,Z,k);S.cam=nx-VW/S.Z/2;S.camY=ny-VH/S.Z/2;S.snap=0};
const ZC=()=>Math.min(VH/(H-TOP),VW/W);
const UVT=[[.5,3.1,'Tieň niesol Elu cez starú školu.'],[3.3,6.4,'Fifo ho zacítil prvý a vbehol dnu bezo mňa.'],[8.3,10.6,'„Psy do školy nepatria!“'],[15.6,18.2,'„A kostra patrí do kabinetu.“'],[20.2,23.8,'Zamkol Fifa v pivnici! Musím ho dostať von.']];
const FNT=[[8.2,11.6,'„Zvoní? Tak teda, koniec vyučovania.“'],[15.2,17.2,'„Pusti ma!“']];
const raz2=(k,t,fn)=>{const o=S.uv?S.uv:S.fin.t;if(o>=t&&!S.vid[k]){S.vid[k]=1;fn()}};
// skratka na skúšanie: Tor je už v pivnici pri Fifovi
function finale(){start0();S.uv=0;S.tma=1;S.kr=[1,1,0];S.mk=1;S.mo=9;S.dok=1;S.deb=DEB;S.uvp=0;S.klik=0;S.ul=6;for(const u of ULO){u.z=1;u.t0=-9}S.mes=9;S.kl=1;S.klT=-9;S.pok=2;S.skr=1;const p=S.p;Object.assign(p,{f:-1,x:1750,y:2440,face:-1,al:1});Object.assign(FI,{f:-1,x:KLX,y:2440});Object.assign(U,{on:1,st:'klope',t:0,x:PX+130,uc:null});S.snap=1;say('Fifo je v klietke. Pusti ho.',3.5)}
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
    else{if(!f.d){f.d=1;S.snap=1;U.on=0;S.pok=1;sfx('tien',.75);Object.assign(p,{f:2,y:FL[2].y,x:770,face:1});Object.assign(FI,{f:2,y:FL[2].y,x:620,dir:1,an:'steka'})}raz2('f3',15.1,()=>rec('e-pusti',1));raz2('f4',14.9,()=>sfx('bark',.5));smer(0,ZK*lerp(1,1.35,ease(clamp((t-14.2)/3,0,1))),900,-360,dt,2.5);if(t>17.3){S.fin=null;S.fl={k:0,t:0,h:0,zn:{}}}}}
  if(S.fin&&t>1&&(pressed.D||pressed.U||S.klik)){S.klik=0;const n=[6,14.2,17.2].find(q=>q>t+.4);if(n){f.t=n;S.snap=0;if(hlas)hlas.pause()}}}
// ===== príbehový koniec: päť obrazov, v druhom hráč sám urobí bociana =====
const FS=[
 {o:1,d:14.8,a:[.56,.42,1.0],b:[.6,.34,1.3],z:[[.9,'t-ela'],[3.8,'e-nie'],[7,'t-nespoz'],[9.2,'e-strat']],x:[[.8,3.4,'„Ela! To som ja, Tor!“'],[3.7,6.3,'„Nie! Ty nie si Tor!“'],[6.9,8.9,'Nespoznáva ma.'],[9.1,14.3,KRT[2]]]},
 {o:1,d:1e9,a:[.6,.34,1.3],b:[.6,.34,1.3],z:[],x:[]},
 {o:2,d:4.4,a:[.5,.45,1.12],b:[.36,.42,1.3],z:[[1.5,'e-bocian2']],x:[[1.4,3.8,'„Bocian?“']]},
 {o:3,d:13.6,a:[.42,.42,1.35],b:[.44,.48,1.04],z:[[.6,'e-tor'],[3.7,'e-urobil'],[5.9,'t-nic'],[10.5,'e-slub'],[12,'t-slubujem']],x:[[.5,3,'„Tor! Si to ty!“'],[3.6,5.6,'„Čo ti to urobil?“'],[5.8,10.1,'„To nič. Nájdem ťa. Nech ťa nesie kamkoľvek.“'],[10.4,11.8,'„Sľubuješ?“'],[11.9,13.4,'„Sľubujem.“']]},
 {o:4,d:7.6,a:[.42,.4,1.28],b:[.58,.46,1.06],z:[[.1,'*tien'],[1.9,'e-najdi'],[4.6,'*bark']],x:[[1.8,4.4,'„Tor! Nájdi ma!“']]},
 {o:5,d:13.2,a:[.36,.44,1.38],b:[.52,.5,1.02],z:[[1.6,'t-tvar'],[9.9,'t-drz']],x:[[1.5,5.1,'Mesiac mi vzal telo. Vzal mi tvár.'],[5.3,8.9,'A ona ma aj tak spoznala.'],[9.8,12.6,'Drž sa, Ela. Ideme.']]}];
function dalsi(){const f=S.fl;f.zn={};if(hlas&&f.k!==1)hlas.pause();if(f.k===5){S.kon=.01;f.kon=1;return}f.k++;f.t=0;if(f.k===2&&AU.kb){AU.kb.currentTime=0;AU.kb.play().catch(()=>{})}}
function updFilm(dt){const f=S.fl,F=FS[f.k];f.t+=dt;f.T=(f.T||0)+dt;if(f.kon)return;
  for(const [t,n] of F.z)if(f.t>t&&!f.zn[n]){f.zn[n]=1;if(n[0]==='*')sfx(n.slice(1),.6);else rec(n,1)}
  if(f.k===1){const d=keys.D;f.h=clamp(f.h+(d?dt/3.1:-dt/5),0,1);if(d&&(f.ko=(f.ko||0)-dt)<0&&f.h<.8){f.ko=.5;sfx('kosti',.1,1.4)}if(f.h>=1){sfx('mirror',.3,1.2);dalsi()}return}
  if(f.t>1&&(pressed.D||pressed.U||S.klik)||f.t>F.d){S.klik=0;dalsi()}S.klik=0}
// obraz vyplní plátno, [cx, cy, priblíženie]; vráti prevod súradníc obrazu na plátno
function obraz(k,t,al){const F=FS[k],I=IMG['koniec'+F.o],u=ease(clamp(t/Math.min(F.d,60),0,1)),z=lerp(F.a[2],F.b[2],u)+.004*Math.sin(S.t*.9),m=Math.max(VW/I.width,VH/I.height)*z,w=I.width*m,h=I.height*m,x=clamp(VW/2-lerp(F.a[0],F.b[0],u)*w,VW-w,0),y=clamp(VH/2-lerp(F.a[1],F.b[1],u)*h,VH-h,0);g.globalAlpha=al;g.drawImage(I,x,y,w,h);g.globalAlpha=1;return (a,b)=>[x+a*w,y+b*h,w]}
const DYM={0:[.7,.42,.2,.3],1:[.7,.42,.2,.3],3:[.82,.82,.22,.14],4:[.76,.28,.2,.2]};
function dymF(k,P,al){const D=DYM[k];if(!D)return;const q=TAT.dym;for(let i=0;i<12;i++){const f=(S.t*(k===4?.34:.16)+i/12)%1,v=i*2.4,[x,y,w]=P(D[0]+Math.cos(v+S.t*.2)*D[2]*(.5+.5*f)-(k===4?.1*f:0),D[1]+Math.sin(v*1.7+S.t*.15)*D[3]*(.5+.5*f)),r=w*(.05+.07*f);g.save();g.translate(x,y);g.rotate(v+S.t*(i%2?.3:-.3));g.globalAlpha=al*.34*Math.min(1,f*4)*(1-f);g.drawImage(IMG.tien,q[0],q[1],q[2],q[3],-r,-r,2*r,2*r);g.restore()}}
function sneh(n,v){g.fillStyle='#e8f0ff';for(let i=0;i<n;i++){const a=(i*.618)%1,b=(i*.377)%1,s=.4+.6*b,x=((a*VW+S.t*(v*s)+Math.sin(S.t*.8+i)*24)%(VW+40)+VW+40)%(VW+40)-20,y=((b*7%1)*VH+S.t*(34+46*s))%(VH+20)-10;g.globalAlpha=.16+.4*s;g.beginPath();g.arc(x,y,1+2.2*s*(i%9===0?1.9:1),0,7);g.fill()}g.globalAlpha=1}
function drawFilm(){const f=S.fl,F=FS[f.k],u=clamp(f.t/(f.k===4?.3:.9),0,1);g.save();if(f.k===4&&f.t<1)g.translate(Math.sin(S.t*60)*9*(1-f.t),Math.cos(S.t*47)*6*(1-f.t));let P;
  if(f.k===1){P=obraz(1,0,1);dymF(1,P,1-f.h);const h=ease(clamp((f.h-.3)/.7,0,1));g.fillStyle='rgba(4,6,20,'+(.45+.55*clamp(f.h/.45,0,1))*clamp(f.t,0,1)+')';g.fillRect(-20,-20,VW+40,VH+40);if(h>0)obraz(2,0,h)}
  else{if(f.k&&f.k!==2&&u<1)dymF(f.k-1,obraz(f.k-1,FS[f.k-1].d,1),1-u);P=obraz(f.k,f.t,f.k===2?1:u);dymF(f.k,P,u)}
  sneh(f.k===2?26:70,f.k===4?190:f.k===3?30:-46);g.restore();
  const v=g.createRadialGradient(VW/2,VH/2,VH*.5,VW/2,VH/2,VW*.64);v.addColorStop(0,'rgba(3,3,10,0)');v.addColorStop(1,'rgba(3,3,10,.6)');g.fillStyle=v;g.fillRect(0,0,VW,VH);
  // Elina kresba ako spomienka: takto ho spozná
  const s=f.k===0?ease(clamp((f.t-8.8)/1,0,1)):f.k===1?1-ease(clamp(f.h*1.6,0,1)):0;if(s>0){const k=.62,x=Math.max(190,VW*.17),y=VH*.48+Math.sin(S.t)*5;g.save();g.globalAlpha=s;svetlo(x,y,300,'255,210,140',.22*s);g.translate(x,y);g.rotate(-.06+Math.sin(S.t*.7)*.01);g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=26;kat('kres2',0,0,k*(.94+.06*s));g.restore()}
  if(f.k===1){const a=clamp(f.t*1.5,0,1);g.save();g.globalAlpha=a*(1-.5*ease(f.h));g.translate(VW/2,VH-64);g.scale(UI,UI);pil(MOB?'Podrž ▼ a sprav bociana':'▼ podržať: sprav bociana',0,0,'600 27px "EB Garamond",serif','#ffe9b8');g.fillStyle='rgba(10,8,20,.7)';g.beginPath();g.roundRect(-110,20,220,12,6);g.fill();g.fillStyle='#ffe3a3';if(f.h>0){g.beginPath();g.roundRect(-107,23,214*f.h,6,3);g.fill()}g.restore()}
  if(!f.kon)for(const [a,b,x] of F.x)if(f.t>a&&f.t<b){g.save();g.globalAlpha=clamp(Math.min((f.t-a)*2.5,(b-f.t)*2.5),0,1);g.translate(VW/2,VH-46);g.scale(UI,UI);pil(x,0,0,'600 27px "EB Garamond",serif','#f6ecd6');g.restore()}
  if(f.k===0&&f.t<1){g.fillStyle='rgba(5,6,14,'+(1-f.t)+')';g.fillRect(0,0,VW,VH)}}
// Elina kresba zblízka
function drawKres(){const k=S.kres,a=clamp(k.t*3,0,1)*(k.zav?clamp(1-k.zav*3,0,1):1),u=ease(clamp(k.t*2.2,0,1));g.save();g.globalAlpha=a;g.fillStyle='rgba(6,6,18,.78)';g.fillRect(0,0,VW,VH);svetlo(VW/2,320,430,'255,210,140',.26*a);g.save();g.translate(VW/2,lerp(420,318,u));g.rotate(lerp(-.22,-.03,u)+Math.sin(S.t*.8)*.008);g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=30;kat('kres'+k.i,0,0,lerp(.6,1,u));g.restore();g.translate(VW/2,VH-84);g.scale(UI,UI);pil(KRT[k.i],0,0,'600 26px "EB Garamond",serif','#ffe9b8');if(k.t>1.2)pil('▼ ďalej',0,46,'600 20px "EB Garamond",serif','#d9d3e6');g.restore()}
function titul(){const t=S.uv||S.fin.t,T=S.uv?UVT:FNT;for(const [a,b,x] of T)if(t>a&&t<b){g.save();g.globalAlpha=clamp(Math.min((t-a)*2.5,(b-t)*2.5),0,1);g.translate(VW/2,VH-46);g.scale(UI,UI);pil(x,0,0,'600 25px "EB Garamond",serif','#f3e9d2');g.restore()}}
function pil(t,x,y,f,c){g.font=f;g.textAlign='center';const w=g.measureText(t).width+34;g.fillStyle='rgba(10,8,22,.8)';g.beginPath();g.roundRect(x-w/2,y-25,w,36,18);g.fill();g.fillStyle=c;g.fillText(t,x,y)}
function nad0(x,y,t,c){g.save();g.translate(x,y);g.scale(UI,UI);pil(t,0,0,'600 21px "EB Garamond",serif',c);g.restore()}
// miesto pre nápovedu: stred podľa x, spodok nad výškou vrch; ak by zakryla pomôcku alebo učiteľa, ide nad ne
function miesto(t,wx,vrch,pod=0){const Z=S.Z,p=S.p;g.font='600 21px "EB Garamond",serif';const w=(g.measureText(t).width+34)*UI/2,x=clamp((wx-S.cam)*Z,w+8,VW-w-8),sy=v=>(v-S.camY)*Z-(15+pod)*UI;let v=vrch;const P=POM.filter(q=>q.f===p.f).map(q=>[q.x,PAT[q.n][2]/2,zad(q.f)+4-PAT[q.n][3]]);if(U.on&&U.al>.3&&(U.tr||U.f===p.f))P.push([U.x,95,U.y-(U.tr?405:['obzor','preh','nacuva'].includes(U.st)||U.at||S.poz>.05?480:405)]);
  for(let i=0;i<3;i++)for(const [a,b,c] of P)if(v>c&&Math.abs((a-S.cam)*Z-x)<w+b*Z)v=c;let y=sy(v);if(y<92*UI)y=TEL?92*UI:(p.y+22-S.camY)*Z+27*UI;return [y<(132+pod)*UI?Math.min(x,VW-122*UI-w):x,y]}
function hud(){const n=3;g.save();g.translate(VW,0);g.scale(UI,UI);g.fillStyle='rgba(10,8,20,.62)';g.beginPath();g.roundRect(-n*36-22,12,n*36+14,48,24);g.fill();const I=IMG.zivot,k=I.naturalWidth/2;for(let i=0;i<n;i++)g.drawImage(I,i<S.lives?0:k,0,k,I.naturalHeight,-14-n*36+i*36,16,38,38);
  const ma=S.kl;g.fillStyle='rgba(10,8,20,.62)';g.beginPath();g.roundRect(-108,68,86+(ma?0:0),46,23);g.fill();if(S.ul<6||!S.mes){const u=TAT.ulomok2;g.drawImage(IMG.tien,u[0],u[1],u[2],u[3],-98,72,u[2]*38/u[3],38);g.font='600 22px "EB Garamond",serif';g.textAlign='left';g.fillStyle='#e6ecff';g.fillText(S.ul+'/6',-66,99);if(S.mk&&!S.mo){const z=ATL.veci['kluc-katedra'][0];g.fillStyle='rgba(10,8,20,.62)';g.beginPath();g.roundRect(-160,68,46,46,23);g.fill();g.drawImage(IMG.veci,z[0],z[1],z[2],z[3],-144,73,14,36)}}else{const q=PAT.kluc;g.globalAlpha=ma?1:.3;g.save();g.translate(-65,91);g.rotate(1.57);g.drawImage(IMG.pomocky,q[0],q[1],q[2],q[3],-14,-34,28,68);g.restore();g.globalAlpha=1}g.restore();
  const m=near(),p=S.p,nad=(t,c)=>{const [x,y]=miesto(t,p.x,p.y-p.jh-212);nad0(x,y,t,c)};
  if(p.hid&&p.hu>=1){const q=p.hid,K=U.krok,poc=U.st==='nacuva'&&K&&K[1]===q,bar=S.dych<1||poc,[t,c]=poc&&U.nt<3.1?(p.tich?['Ticho…','#bfe0ff']:['▼ podržať! Počúva.','#ffb35c']):[q.t==='r'&&!ULO[5].z?'▲ prehrabať kabáty  '+S.kab+'/4':'◀ ▶ vyliezť · ▼ zatajiť dych','#ffe9b8'],[x,y]=miesto(t,q.x,q.t==='v'?p.y-290:zad(q.f)-352,bar?26:0);nad0(x,y,t,c);if(bar){g.save();g.translate(x,y+22*UI);g.scale(UI,UI);g.fillStyle='rgba(10,8,20,.75)';g.beginPath();g.roundRect(-72,-4,144,13,7);g.fill();g.fillStyle=S.dych>.3?'#9fd0ff':'#ff8a55';g.beginPath();g.roundRect(-69,-1,138*S.dych,7,4);g.fill();g.restore()}}
  else if(S.kol&&!S.kol.ok){nad('▼ podržať koleno!','#ffb35c')}else if(m)nad(m.lab,m.D||m.U?'#ffe9b8':'#d9d3e6');
  const q=S.msg;if(q){g.save();g.globalAlpha=clamp(Math.min(q.a*5,(q.d-q.a)*4),0,1);g.translate(VW/2,p.f===-1?VH-30:44);g.scale(UI,UI);pil(q.t,0,0,'600 23px "EB Garamond",serif','#f3e9d2');g.restore()}}
function render(){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#07050c';g.fillRect(0,0,VW,VH);if(nacit<OBR.length)return;if(S.fl){drawFilm();if(S.kon)koniec();return}lampas();g.save();g.scale(S.Z,S.Z);const ot=S.otras>0?Math.sin(S.t*70)*14*S.otras:0;g.translate(-S.cam,-S.camY+ot);g.drawImage(IMG.skola,0,TOP);drawStopa();drawTien();drawZvonica();drawPivnica();
  drawPomocky();drawPoklop();drawUcitel(true);drawTor(true);
  const uv=S.uv&&S.uv<6.9;if(uv)drawTor(false);drawUcitel(false);drawFifo();if(!uv)drawTor(false);if(hraj()){g.restore();drawTma();g.save();g.scale(S.Z,S.Z);g.translate(-S.cam,-S.camY+ot);BEZT=1;drawTor(true);drawTor(false);BEZT=0;if(LAMPA)svetlo(LAMPA[0],LAMPA[1],300,'255,160,70',.16*LAMPA[2]*S.tma)}drawNadUcitelom();
  for(const q of S.hv){const a=1-q.t/q.l,r=q.r*(.6+.4*Math.sin(q.t*20));g.save();g.translate(q.x,q.y);g.rotate(q.t*4);g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,220,130,'+a+')';g.beginPath();for(let i=0;i<8;i++){const u=i*Math.PI/4,R=i%2?r*.38:r*1.5;g.lineTo(Math.cos(u)*R,Math.sin(u)*R)}g.fill();g.restore()}
  g.restore();const v=g.createRadialGradient(VW/2,VH/2,VH*.45,VW/2,VH/2,VW*.62);v.addColorStop(0,'rgba(3,3,8,0)');const sv=S.p.hid&&S.p.hu>=1?1:0;S.vin=lerp(S.vin||0,sv,.06);v.addColorStop(1,'rgba(3,3,8,'+(.55+.4*S.vin)+')');g.fillStyle=v;g.fillRect(0,0,VW,VH);
  if(S.clona){const u=S.clona.t;g.fillStyle='rgba(6,6,14,'+clamp(Math.sin(u*Math.PI)*1.6,0,1)+')';g.fillRect(0,0,VW,VH)}
  if(S.pz)drawPz();else if(S.kres)drawKres();else if(S.uv||S.fin)titul();else if(!S.kon)hud();
  if(S.flash>0){g.fillStyle='rgba(6,8,20,'+ease(clamp(Math.min(1.3-S.flash,S.flash)/.5,0,1))+')';g.fillRect(0,0,VW,VH)}
}
function koniec(){const a=clamp(S.kon/1.6,0,1),q=g.createLinearGradient(0,0,0,VH);q.addColorStop(0,'rgba(5,6,16,'+.82*a+')');q.addColorStop(.45,'rgba(5,6,16,'+.45*a+')');q.addColorStop(1,'rgba(5,6,16,'+.25*a+')');g.fillStyle=q;g.fillRect(0,0,VW,VH);g.save();g.globalAlpha=a;g.textAlign='center';g.shadowColor='#000';g.shadowBlur=16;g.fillStyle='#ffe3a3';g.font='700 54px "EB Garamond",serif';g.fillText('Spoznala ho',VW*.73,190);g.fillStyle='#f3e9d2';g.font='500 28px "EB Garamond",serif';g.fillText('Tor a Fifo idú za svetlami kolotoča.',VW*.73,240);g.shadowBlur=0;if(S.kon>1.8)pil('▼ hrať znova',VW/2,VH-50,'600 25px "EB Garamond",serif','#ffe9b8');g.restore()}
function hudba(dt){if(!started)return;const k=1-Math.exp(-dt*3),to=(a,v)=>{a.volume=clamp(a.volume+((mute?0:v)-a.volume)*k,0,1)},ho=U.on&&U.st==='honi'||S.death,p=S.p,d=U.on?Math.abs(U.x-p.x)+(U.f!==p.f?900:0):9999,bl=U.on?clamp(1-d/2200,0,1):0,rc=hlas&&!hlas.paused&&!hlas.ended?.5:1;const fl=S.fl,hi=p.hid||p.pod;to(AU.mus,fl||S.fin&&S.fin.t>13.5?0:(ho?.03:(.3-.15*bl)*(hi?.35:1)*(1-.45*S.tma))*rc);to(AU.ka,(fl&&fl.k<2||!fl&&S.fin&&S.fin.t>14.5?.6:0)*rc);to(AU.kb,fl&&fl.k>=2?.62*(rc<1?.62:1):0);{const b=S.fin||fl||S.uv||S.pz||S.kres||!U.on||U.f!==p.f?0:clamp(1.15-Math.abs(U.x-p.x)/950,0,1);to(AU.srd,b*(hi?.95:.4));AU.srd.playbackRate=1+.45*b};to(AU.chase,ho&&!S.pz?.4*rc:0);to(AU.kluce,U.on&&U.mv&&U.st!=='honi'&&!S.pz?.1+.45*bl:0)}
function updFifo(dt){if(!S.vol||S.fin)return;const p=S.p;FI.f=-1;FI.y=2440;if(S.vol<1){S.vol=Math.min(1,S.vol+dt/.9);FI.an='beh';FI.dir=p.x<KLX?-1:1;FI.x=lerp(KLX,KLX+FI.dir*80,S.vol);FI.wd+=dt*200;if(S.vol>=1){FI.an='steka';FI.st=1.4}return}if(FI.st>0){FI.st-=dt;FI.an='steka';return}
  const d=p.x-FI.x,a=Math.abs(d);if(a>150||FI.go&&a>105){FI.go=1;FI.an='beh';FI.dir=Math.sign(d);const v=clamp(a*2.2,170,470)*dt;FI.x+=FI.dir*v;FI.wd+=v}else{FI.go=0;FI.an='sedi';if(a>25)FI.dir=Math.sign(d)}}
function update(dt){S.t+=dt;pad();S.otras=Math.max(0,(S.otras||0)-dt);
  if(S.kon){S.kon+=dt;if(S.fl)updFilm(dt);if(S.kon>1.8&&(pressed.D||pressed.U))start0()}else if(S.fl)updFilm(dt);else if(S.kres)updKres(dt);else if(S.pz)updPz(dt);else if(S.uv)updUvod(dt);else if(S.fin)updFin(dt);else{if(S.death)updSmrt(dt);else if(!S.nes&&!S.clona)updTor(dt);if(!S.pz){updUcitel(dt);updFifo(dt);if(S.mes)S.mes+=dt;if(S.mo)S.mo+=dt;if(S.zh&&(S.zh-=dt)<=0){S.zh=0;zhasni()}if(S.tma)S.tma=Math.min(1,S.tma+dt/1.1);S.tmA+=((S.p.f===-1?.5:lerp(.34,.82,S.tma))-S.tmA)*(1-Math.exp(-dt*3));for(const q of HID)q.o=Math.max(0,q.o-dt*2);if(S.skr)S.skr=Math.min(1,S.skr+dt);if(S.glo)S.glo=Math.min(1,S.glo+dt);if(!S.fin)kamera(dt)}}
  if(S.clona){const c=S.clona;c.t+=dt/c.d;if(c.t>=.5&&!c.h){c.h=1;c.fn()}if(c.t>=1)S.clona=null}
  S.safeT=Math.max(0,S.safeT-dt);S.flash=Math.max(0,S.flash-dt);if(S.msg&&!S.pz&&!S.kres&&(S.msg.a+=dt)>S.msg.d)S.msg=null;for(const q of S.hv){q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=60*dt}S.hv=S.hv.filter(q=>q.t<q.l);hudba(dt);for(const k in pressed)pressed[k]=false}
start0();let last=0;const L=window.SKOLA={S,HID,FS,keys,pressed,update,render,near,finale,start0,POD,ULO,DOS,hybe,vZornom,get U(){return U},get FI(){return FI},stop:false};
requestAnimationFrame(function loop(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;if(!L.stop&&nacit>=OBR.length){update(dt);render()}requestAnimationFrame(loop)});
})();
