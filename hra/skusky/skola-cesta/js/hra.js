// Tor Tales – škola, lineárna cesta: izby zľava doprava, zbieranie, skrývanie, skladanie kľúča. Mimo živej hry.
(()=>{
const cv=document.getElementById('c'),g=cv.getContext('2d'),VW=1280,VH=720;let RS=1;
function fit(){const po=innerHeight>innerWidth,s=Math.min(innerWidth/VW,(innerHeight-(po?64:0))/VH);RS=Math.max(1,Math.min(1.5,Math.ceil(s*Math.min(2,devicePixelRatio||1)*4)/4));cv.width=VW*RS;cv.height=VH*RS;cv.style.width=Math.round(VW*s)+'px';cv.style.height=Math.round(VH*s)+'px'}
addEventListener('resize',fit);fit();
const TEL=matchMedia('(pointer:coarse)').matches&&Math.min(innerWidth,innerHeight)<600,UI=TEL?1.35:1,PY=620;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u,ease=u=>u*u*(3-2*u),rnd=(a,b)=>a+Math.random()*(b-a),cyk=(d,c,n)=>((d/c*n)%n+n)%n,F=(v,w=600)=>w+' '+v+'px Cinzel,Georgia,serif';
const IMG={},OBR=['r1','r2','r3','r4','r5','r6','r7','r8','r9','rekv','stol','tor','ucitel','fifo','tien','nabytok','pomocky'];let nacit=0;for(const k of OBR){const i=IMG[k]=new Image();i.onload=()=>nacit++;i.src='img/'+k+'.webp?v=4'}
// ===== ovládanie a zvuk =====
const keys={},pressed={},MAP={ArrowLeft:'L',KeyA:'L',ArrowRight:'R',KeyD:'R',ArrowUp:'U',KeyW:'U',Space:'U',ArrowDown:'D',KeyS:'D',KeyE:'D',Enter:'D'};
let started=false,mute=false,hlas=null;const AU={},SFX={};
function audio(){if(started)return;started=true;for(const [k,n] of [['mus','hudba-dom3-skola'],['chase','hudba-dom3-ucitel'],['krok','kroky'],['tik','tikot'],['srd','srdce'],['kon','hudba-skola-koniec-b']]){const a=AU[k]=new Audio('snd/'+n+'.mp3');a.loop=true;a.volume=0;a.play().catch(()=>{})}}
function sfx(n,v=.4,r=1){if(!started||mute)return;const a=SFX[n]||(SFX[n]=new Audio('snd/'+n+'.mp3')),c=a.cloneNode();c.volume=clamp(v,0,1);c.playbackRate=r;c.play().catch(()=>{});return c}
function rec(n,v=.95){if(hlas)hlas.pause();hlas=sfx(n,v)||null}
const kd=k=>{if(!keys[k])pressed[k]=true;keys[k]=true;audio()},ku=k=>{keys[k]=false},pusti=()=>{for(const k in keys)keys[k]=false};
const zaostri=()=>{try{window.focus();cv.focus({preventScroll:true})}catch(x){}};cv.tabIndex=0;zaostri();addEventListener('load',zaostri);document.addEventListener('pointerenter',()=>{if(!document.hasFocus())zaostri()},true);document.addEventListener('pointerdown',()=>setTimeout(zaostri,0),true);document.addEventListener('visibilitychange',()=>{pusti();for(const k in AU)document.hidden?AU[k].pause():AU[k].play().catch(()=>{});if(!document.hidden)zaostri()});
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey){pusti();return}const k=MAP[e.code];if(k){kd(k);e.preventDefault()}});addEventListener('keyup',e=>{const k=MAP[e.code];if(k)ku(k);else if(['Meta','Control','Alt'].includes(e.key))pusti()});addEventListener('blur',pusti);
for(const b of document.querySelectorAll('[data-k]')){const k=b.dataset.k;b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(x){}b.classList.add('on');kd(k)});for(const v of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(v,()=>{b.classList.remove('on');ku(k)})}
const bod=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*VW/r.width,(e.clientY-r.top)*VH/r.height]};
cv.addEventListener('pointerdown',e=>{audio();if(S.pz){try{cv.setPointerCapture(e.pointerId)}catch(x){}pzChyt(...bod(e));return}S.klik=1});
cv.addEventListener('pointermove',e=>{if(S.pz&&S.pz.drz)pzTah(...bod(e))});for(const v of ['pointerup','pointercancel'])cv.addEventListener(v,()=>{if(S.pz)pzPusti()});
document.getElementById('znova').onclick=e=>{e.currentTarget.blur();start0()};document.getElementById('finale').onclick=e=>{e.currentTarget.blur();audio();finale()};document.getElementById('zvuk').onclick=e=>{mute=!mute;if(mute&&hlas)hlas.pause();audio();e.currentTarget.style.opacity=mute?.4:1;e.currentTarget.blur()};
// ovládač: ✕ skok, □ činnosť
const PAD={};function pad(){const G=(navigator.getGamepads?[...navigator.getGamepads()]:[]).find(x=>x);if(!G){for(const k in PAD){if(PAD[k])ku(k);PAD[k]=false}return}const b=i=>G.buttons[i]&&G.buttons[i].pressed,x=G.axes[0]||0,y=G.axes[1]||0,N={L:b(14)||x<-.4,R:b(15)||x>.4,U:b(12)||y<-.6||b(0),D:b(13)||y>.6||b(2)};for(const k in N){if(N[k]&&!PAD[k])kd(k);if(!N[k]&&PAD[k])ku(k);PAD[k]=N[k]}}
// ===== izby =====
// skr: skrýše (s skriňa, z záves, l lavica), pr: predmety (u úlomok, k časť kľúča, g lepidlo), P: vpravo sú dvere, kadiaľ môže prísť učiteľ
const IZ=[
 {n:'Chodba',o:'r1',P:1,tik:1,skr:[{t:'s',x:1026,h:432,y:545}],pr:[{t:'u',x:585}]},
 {n:'Trieda',o:'r2',P:1,tik:.5,skr:[{t:'l',x:440},{t:'l',x:820}],pr:[{t:'g',x:820,y:504},{t:'u',x:1040}]},
 {n:'Kabinet',o:'r3',P:1,skr:[{t:'z',x:472,h:405,y:548}],ko:[[238,0],[850,1],[1085,2]],pr:[{t:'u',x:640},{t:'k',i:0,x:965}]},
 {n:'Knižnica',o:'r4',P:0,skr:[{t:'z',x:425,h:405,y:548}],pr:[{t:'u',x:290},{t:'k',i:1,x:740}]},
 {n:'Povala',o:'r5',P:1,skr:[{t:'s',x:930,h:345,y:545}],pr:[{t:'u',x:400},{t:'k',i:2,x:690}]},
 {n:'Zadná chodba',o:'r6',P:0,skr:[{t:'s',x:505,h:440,y:545}],pr:[{t:'u',x:290}],kat:790},
 {n:'Pivnica',o:'r7'},{n:'Tajná chodba',o:'r8',w:3840},{n:'Vonku',o:'r9'}];
const KL=790,DVX=1066;
const S={t:0,kon:0};let U,FI;
function start0(){if(hlas)hlas.pause();for(const r of IZ){for(const q of r.pr||[])q.z=0;for(const q of r.skr||[])q.o=0}
  Object.assign(S,{t:0,kon:0,r:0,cam:0,ul:0,ca:[0,0,0],gl:0,kluc:0,dv:0,pz:null,uv:.001,klik:0,msg:null,prech:null,chy:null,zn:{},raz:{},ti:null,tiT:6,vr:9,z:1,zx:640,zy:400,nap:0,vin:0,kl:0,hug:null,ute:0,fin:null,stret:0,ob:0,
    p:{x:90,y:545,k:.84,al:0,face:1,vx:0,wd:0,jh:0,jv:0,mv:false,hid:null,hu:0,ber:null,an:null}});
  U={st:'nic',T:0,x:0,y:612,dir:1,al:0,k:1,wd:0,mv:false,uc:null,vid:0};FI={on:1,x:330,y:PY+4,dir:1,an:'hrabe',wd:0,al:1}}
const say=(t,d=3)=>{S.msg={t,d,a:0}},raz=(k,fn)=>{if(!S.raz[k]){S.raz[k]=1;fn();return true}};
const izba=()=>IZ[S.r],hotovo=()=>(izba().pr||[]).every(q=>q.z);
// ===== prechody: dverami do tmy a z tmy =====
function prechod(fn,d=1){S.prech={t:0,d,fn}}
function vstup(r){S.r=r;const p=S.p,R=izba();Object.assign(p,{x:90,y:545,k:.84,al:0,face:1,vx:0,jh:0,hid:null,ber:null,mv:false,an:null,ces:null});S.cam=0;S.chy=null;FI.on=0;FI.vis=0;S.nap=2.6;S.ti=null;S.tiT=rnd(3,6);
  Object.assign(U,{st:'ticho',T:rnd(.9,1.9),al:0,prv:1,uc:null,vid:0,mv:false});
  if(r===6){U.st='nic';p.ces={P:[[190,228],[404,448],[455,600],[500,PY]],s:0,v:235,f0:1};p.k=1}
  else if(r===7){Object.assign(p,{x:480,y:PY,k:1,al:1});Object.assign(FI,{on:1,x:600,y:PY+4,dir:1,an:'beh',al:1});Object.assign(U,{st:'beh',x:150,al:0,dir:1,k:1,T:0});S.nap=0}
  else if(r===8){S.nap=0;zacVonku()}
  else p.ces={P:[[90,545],[170,PY]],s:0,v:190,k0:.84,f0:1}}
// pohyb po vopred danej čiare (dvere, schody); f0 objavenie, f1 zmiznutie
function updCesta(dt){const p=S.p,c=p.ces;if(!c.L){c.L=[0];for(let i=1;i<c.P.length;i++)c.L.push(c.L[i-1]+Math.hypot(c.P[i][0]-c.P[i-1][0],c.P[i][1]-c.P[i-1][1]))}
  const D=c.L[c.L.length-1];c.s=Math.min(D,c.s+c.v*dt);let i=1;while(i<c.L.length-1&&c.s>c.L[i])i++;const u=(c.s-c.L[i-1])/(c.L[i]-c.L[i-1]),x=lerp(c.P[i-1][0],c.P[i][0],u);p.face=Math.sign(c.P[i][0]-c.P[i-1][0])||p.face;p.y=lerp(c.P[i-1][1],c.P[i][1],u);p.x=x;p.wd+=c.v*dt*1.05;p.mv=true;p.vx=100;const e=c.s/D;
  p.k=c.k0?lerp(c.k0,1,e):c.k1?lerp(1,c.k1,e):1;p.al=c.f0?clamp(c.s/55,0,1):c.f1?clamp((D-c.s)/70,0,1):1;if(c.s>=D){p.ces=null;p.mv=false;p.vx=0;if(c.fn)c.fn()}}
function dalej(){const p=S.p,r=S.r;p.vx=0;p.jh=0;
  if(r===3)p.ces={P:[[p.x,PY],[905,600],[938,512],[995,440],[1190,262]],s:0,v:250,f1:1,fn:()=>prechod(()=>vstup(4))};
  else if(r===5)p.ces={P:[[p.x,PY],[DVX,520]],s:0,v:170,k1:.86,f1:1,fn:()=>prechod(()=>vstup(6))};
  else p.ces={P:[[p.x,PY],[1205,545]],s:0,v:220,k1:.84,f1:1,fn:()=>prechod(()=>vstup(r+1))}}
// ===== čo je nablízku =====
function near(){const p=S.p;if(S.uv||S.pz||S.prech||S.chy||p.ces||p.ber||p.jh||S.kon||S.hug)return null;if(p.hid)return p.hu>=1?{lab:U.st==='ticho'||U.st==='nic'?'▼ vyliezť':'Ticho…',D:von,x:p.hid.x,tich:U.st!=='ticho'}:null;
  const R=izba(),bl=(x,r)=>Math.abs(p.x-x)<r,hro=U.st==='blizi'||U.st==='ide',q=(R.pr||[]).find(q=>!q.z&&q.t!=='u'&&bl(q.x,62)),h=(R.skr||[]).find(q=>bl(q.x,q.t==='l'?95:80));
  const H=h&&{lab:h.t==='s'?'▼ do skrine':h.t==='z'?'▼ za záves':'▼ pod lavicu',D:()=>skry(h),x:h.x};if(hro&&h)return H;
  if(q)return {lab:q.t==='g'?'▼ vziať lepidlo':'▼ vziať časť kľúča',x:q.x,D:()=>{p.face=q.x<p.x?-1:1;p.ber={t:0,d:.75,fn:()=>vezmi(q)};p.vx=0}};
  if(R.kat&&!S.kluc&&bl(R.kat,105))return {lab:'▼ poskladať kľúč',x:R.kat,D:pzStart};
  if(S.r===5&&bl(DVX,80))return S.kluc?{lab:'▼ odomknúť pivnicu',x:DVX,D:()=>{if(!hotovo())return say('Ešte tu niečo svieti.',2);p.ber={t:0,d:.9,fn:()=>{sfx('rattle',.6,1.2);S.dv=.01;sfx('door',.7,.7);U.st='nic';U.al=0}};p.vx=0}}:{lab:'Zamknuté. Kľúč zlepím pri katedre.',x:DVX};
  if(S.r===6&&!S.kl&&bl(KL,125))return {lab:'▼ otvoriť klietku',x:KL,D:()=>{p.face=p.x<KL?1:-1;p.ber={t:0,d:.8,fn:()=>{S.kl=.01;sfx('door',.5,1.4);rec('t-stekli');sfx('radost',.8)}};p.vx=0}};
  return H||null}
function vezmi(q){if(q.z)return;q.z=1;q.t0=S.t;if(q.t==='u'){S.ul++;sfx('shard',.45,1+S.ul*.06);raz('ul',()=>say('Úlomok Mesiaca! Vypadol Tieňu.',2.6))}
  else if(q.t==='g'){S.gl=1;sfx('secret',.4,1.2);say('Lepidlo! To sa zíde.',2.4)}
  else{S.ca[q.i]=1;const n=S.ca[0]+S.ca[1]+S.ca[2];sfx('rattle',.5,1.1);sfx('secret',.3);if(n===1){rec('t-kluc');say('Kľúč od pivnice je zlomený. Nájdem všetky tri kusy.',4.4)}else say(n===2?'Druhý kus kľúča. Ešte jeden.':'Mám celý kľúč! Zlepím ho pri katedre.',3)}}
function skry(q){const p=S.p;p.hid=q;p.hu=0;p.px=p.x;p.vx=0;p.jh=0;q.o=1;p.face=q.x<p.x?-1:1;sfx(q.t==='s'?'door':'s-place',.3,1.4)}
function von(){const p=S.p,q=p.hid;if(!q)return;p.hid=null;q.o=1;p.y=PY;sfx(q.t==='s'?'door':'s-place',.25,1.6)}
function updTor(dt){const p=S.p;p.mv=false;if(p.ces)return updCesta(dt);if(S.prech&&S.prech.t<.5)return;p.k=1;p.al=1;
  if(p.ber){const b=p.ber;b.t+=dt/b.d;if(b.t>=.5&&!b.h){b.h=1;b.fn()}if(b.t>=1)p.ber=null;return}
  if(p.hid){const q=p.hid;p.hu=Math.min(1,p.hu+dt/.38);p.x=lerp(p.px,q.x,ease(p.hu));if(p.hu<1){p.mv=true;p.wd+=dt*220}else if(pressed.D||pressed.L||pressed.R||pressed.U)von();return}
  const n=near();if(n&&n.D&&pressed.D){n.D();return}
  const ax=(keys.R?1:0)-(keys.L?1:0),R=izba(),x0=S.r===6?440:118,x1=S.r===6?1195:S.r===3?935:S.r===5?1165:1165;
  if(pressed.U&&!p.jh){p.jv=600;p.jh=.01;p.sk=Math.abs(p.vx)>120;sfx('s-jump',.3)}
  if(ax)p.face=ax;p.vx+=clamp(ax*350-p.vx,-dt*3600,dt*3600);if(Math.abs(p.vx)>20){const o=p.wd,x=clamp(p.x+p.vx*dt,x0,x1);p.wd+=Math.abs(x-p.x);p.mv=Math.abs(x-p.x)>.2;p.x=x;if(!p.jh&&Math.floor(o/125)!==Math.floor(p.wd/125))sfx('kosti',.14,rnd(.92,1.1))}
  if(p.jh){p.jv-=1750*dt;p.jh=Math.max(0,p.jh+p.jv*dt);if(!p.jh)sfx('s-land',.25);p.mv=true}p.y=PY;
  for(const q of R.pr||[])if(q.t==='u'&&!q.z&&Math.abs(p.x-q.x)<48)vezmi(q);
  // odchod doprava
  if(p.x>=x1-1&&ax>0&&!p.jh&&S.r<5&&!S.prech){if(!hotovo()){if(!S.msg)say('Ešte tu niečo svieti.',2)}else if(R.P&&(U.st==='blizi'||U.st==='ide')&&(U.st==='blizi'?U.dir<0:U.dir<0&&U.x>560)){if(!S.msg)say('Tam je učiteľ! Schovám sa.',2)}else dalej()}}
// ===== učiteľ: kroky, svetlo, príchod, prechod, odchod =====
const US=170;
function ucOd(sm){Object.assign(U,{st:'ide',dir:sm,x:sm>0?95:1185,T:0,al:0,vid:0,zas:[rnd(430,850)],cak:0,spat:0,uc:null,nah:0});U.zas=[sm>0?rnd(420,800):rnd(480,860)]}
function updUcitel(dt){const p=S.p,R=izba();U.mv=false;if(U.st==='nic'||S.r>5)return;
  if(U.st==='ticho'){if(p.ces||S.pz)return;U.T-=dt;if(U.T<=0){U.st='blizi';S.stret++;U.T=U.T0=S.stret===1?6:3.4;U.dir=!R.P?1:U.prv?-1:p.x>760?1:p.x<560?-1:Math.random()<.5?-1:1;U.prv=0;if(S.stret===1)rec('t-ide');say(S.stret===1?'Ide učiteľ! Rýchlo sa schovať!':'Kroky… Ide učiteľ.',S.stret===1?4.5:2.6)}return}
  if(U.st==='blizi'){U.T-=dt;if(U.T<=0)ucOd(U.dir);return}
  if(S.chy)return;
  // príchod z tmy dverí a odchod do nej
  const kraj=U.dir>0?U.x:VW-U.x,von1=U.spat||U.T>2?clamp(((U.dir>0?1185-U.x:U.x-95))/90,0,1):1;
  U.T+=dt;
  if(U.cak>0){U.cak-=dt;U.uc=['hlada',Math.min(13,(U.cakD-U.cak)*12)*clamp(U.cak*3,0,1)+Math.sin(S.t*4)*.6]}
  else{U.uc=null;U.mv=true;const o=U.x;U.x+=U.dir*US*dt;U.wd+=US*dt;if(U.zas.length&&(U.x-U.zas[0])*(o-U.zas[0])<=0){U.zas=[];U.cak=U.cakD=2.1;const bli=p.hid&&Math.abs(p.hid.x-U.x)<260;if(bli||S.stret%2)rec(bli?'u-zdalo':'u-ktoje',.8);else sfx('ucitel-kasel',.7)}
    // izba bez pravých dverí: obzrie sa a vráti sa
    if(!R.P&&!U.spat&&U.x>940){U.spat=1;U.dir=-1;U.x=940}}
  const l=U.spat||U.dir<0?U.x-95:1185-U.x,konc=(U.dir>0?1185-U.x:U.x-95),zac=U.T*1.6;U.al=clamp(Math.min(zac,konc/70),0,1);const e=clamp(Math.min(zac/1.2,konc/110),0,1);U.k=lerp(.82,1,ease(e));U.y=lerp(540,612,ease(e));
  if(konc<=2&&U.T>2){U.st='ticho';U.al=0;U.T=rnd(9,14);return}
  // jediné pravidlo: kto nie je schovaný, toho uvidí
  const d=(p.x-U.x)*U.dir,vid=!p.hid&&!p.ces&&!p.ber&&U.al>.3&&d>-170&&d<640;U.vid=clamp(U.vid+(vid?dt/.5:-dt*1.5),0,1);if(U.vid>=1)chyt()}
function chyt(){S.chy={t:0};const p=S.p;p.vx=0;p.jh=0;p.ber=null;p.face=U.x<p.x?-1:1;U.dir=p.x<U.x?-1:1;sfx('ucitel-aha',.5);rec('u-mam');S.raz.chyt=1}
function updChyt(dt){const c=S.chy;c.t+=dt;U.uc=['chyti',Math.min(12,c.t*9)];if(!S.r||S.r<6){const d=(S.p.x-U.x)*U.dir;if(d>190){U.x+=U.dir*420*dt;U.wd+=420*dt;if(c.t<1)U.uc=['nahana',cyk(U.wd,430,16)]}}
  if(c.t>1.15&&!S.prech)prechod(()=>{S.chy=null;const r=S.r;if(r===7)vstup(7);else if(r===6){Object.assign(S.p,{x:650,y:PY,al:1,k:1,ces:null});zacUtek()}else{const n=S.nap;vstup(r);S.nap=0;U.T=rnd(5,7);say('Späť pri dverách. Nabudúce sa schovám.',2.6)}},.9)}
// ===== skladanie kľúča =====
const KS=1.38,PZX=646,PZY=372,ciel=i=>[PZX+KUS[i][0]*KS,PZY+KUS[i][1]*KS],ODL=[[850,520],[430,535],[415,225]];
function pzStart(){const n=S.ca[0]+S.ca[1]+S.ca[2];if(n<3||!S.gl)return say('Ešte mi niečo chýba.',2);S.p.vx=0;S.p.mv=false;U.st='ticho';U.al=0;U.T=6;S.pz={t:0,sel:0,hot:0,drz:null,k:[0,1,2].map(i=>({i,x:ODL[i][0],y:ODL[i][1],z:0,let:0}))};sfx('s-place',.4)}
const volne=()=>S.pz.k.filter(k=>!k.z);
function pzChyt(x,y){const P=S.pz;if(P.hot||P.t<.3)return;const k=volne().map(k=>[Math.hypot(x-k.x,(y-k.y)*1.2),k]).sort((a,b)=>a[0]-b[0])[0];if(k&&k[0]<150){P.drz=k[1];P.dx=k[1].x-x;P.dy=k[1].y-y;P.sel=k[1].i;sfx('s-place',.2,1.6)}}
function pzTah(x,y){const P=S.pz,k=P.drz;k.x=clamp(x+P.dx,80,1200);k.y=clamp(y+P.dy,60,660);const c=ciel(k.i);if(Math.hypot(k.x-c[0],k.y-c[1])<30)sadne(k)}
function pzPusti(){const P=S.pz,k=P.drz;P.drz=null;if(!k||k.z)return;const c=ciel(k.i);if(Math.hypot(k.x-c[0],k.y-c[1])<85)sadne(k)}
function sadne(k){const P=S.pz;k.z=1;k.let=.001;k.ox=k.x;k.oy=k.y;P.drz=null;sfx('shard',.45,.9+.12*P.k.filter(q=>q.z).length);sfx('s-place',.4);const v=volne();if(v.length)P.sel=v[0].i;else P.hot=.01}
function updPz(dt){const P=S.pz;P.t+=dt;for(const k of P.k)if(k.z&&k.let<1){k.let=Math.min(1,k.let+dt/.22);const c=ciel(k.i);k.x=lerp(k.ox,c[0],ease(k.let));k.y=lerp(k.oy,c[1],ease(k.let))}
  if(P.hot){P.hot+=dt;if(P.hot>.7&&!P.h1){P.h1=1;sfx('secret',.5);rec('t-drzi')}if(P.hot>2.9){S.pz=null;S.kluc=1;S.klucT=S.t;say('Drží! Teraz po Fifa!',2.6)}return}
  if(P.t<.35||P.drz)return;const v=volne();let j=v.findIndex(k=>k.i===P.sel);if(pressed.R)j=(j+1)%v.length;if(pressed.L)j=(j+v.length-1)%v.length;if(j<0)j=0;P.sel=v[j].i;if(pressed.D||pressed.U)sadne(v[j])}
function drawPz(){const P=S.pz,a=clamp(P.t*3.5,0,1)*(P.hot?clamp((2.9-P.hot)*3,0,1):1);g.save();g.globalAlpha=a;g.drawImage(IMG.stol,0,0,VW,VH);g.globalAlpha=a*.2;rk('kluc',PZX,PZY,KS,1);g.globalAlpha=a;
  const le=RK.lepidlo;rk('lepidlo',1172,450-Math.sin(clamp(P.hot*1.3,0,1)*Math.PI)*40,.62,1);
  for(const k of [...P.k].sort((a,b)=>(b.z-a.z)||((a===P.drz)-(b===P.drz)))){const s=!k.z&&P.sel===k.i;if(!k.z)svetlo(k.x,k.y,150,'255,205,120',(s?.34+.08*Math.sin(S.t*5):.14)*a);g.globalAlpha=a;if(!k.z){g.save();g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=18;g.shadowOffsetY=(P.drz===k?22:9)*RS;rk('kus'+k.i,k.x,k.y,KS*(P.drz===k?1.05:1),1);g.restore()}else rk('kus'+k.i,k.x,k.y,KS,1)}
  if(P.hot){const u=clamp(P.hot/.9,0,1);for(const f of [.47,.70]){svetlo(PZX+(f-.5)*486*KS,PZY-2,70+60*Math.sin(u*Math.PI),'255,190,80',(.7*Math.sin(u*Math.PI)+.12)*a)}svetlo(PZX,PZY,420,'150,195,255',.3*Math.sin(clamp(P.hot/2,0,1)*Math.PI)*a)}
  g.globalAlpha=a;pilU(P.hot>.7?'Drží!':P.hot?'':TEL||matchMedia('(pointer:coarse)').matches?'Potiahni kusy na svoje miesto':'Potiahni kusy na miesto myšou, alebo ◀ ▶ vybrať, ▼ položiť',VW/2,VH-38,22,'#ffe9b8');g.restore()}
// ===== pivnica, útek, vonku =====
function updPivnica(dt){const p=S.p;if(S.kl&&!S.hug&&!S.ute){S.kl+=dt;if(S.kl>.55&&S.kl<9){S.hug={t:0};S.kl=9}}
  if(S.hug){const h=S.hug;h.t+=dt;p.mv=false;p.vx=0;if(h.t>.9)raz('ras',()=>sfx('bark',.5));if(h.t>3.6)raz('svl',()=>{sfx('bark',.7);rec('u-ktopustil');say('„Kto pustil toho psa?!“',2.6)});if(h.t>5)zacUtek()}
  if(S.ute&&S.r===6&&!S.chy){S.ute+=dt;const t=S.ute;if(t>.3){U.al=clamp((t-.3)*2,0,1);const o=U.x;if(U.x<470){const u=clamp((t-.3)/2.6,0,1);U.x=lerp(296,480,u);U.y=u<.62?lerp(338,452,u/.62):lerp(452,612,(u-.62)/.38);U.k=lerp(.82,1,u)}else{U.x+=215*dt;U.y=612;U.k=1}U.wd+=Math.abs(U.x-o)*1.1;U.dir=1;U.mv=true;U.uc=['chodi',cyk(U.wd,215,24)];if(U.x>p.x-95&&!p.ces&&!S.prech)chyt()}
    fifoZa(dt,1);if(p.x>1185&&!p.ces&&!S.prech&&keys.R)p.ces={P:[[p.x,PY],[1212,540]],s:0,v:260,k1:.86,f1:1,fn:()=>prechod(()=>vstup(7),.8)};if(p.ces)FI.al=Math.max(0,FI.al-dt*3)}}
function zacUtek(){const h=S.hug;S.hug=null;S.ute=.001;const p=S.p;if(h)p.x=HX()+30;p.face=1;p.y=PY;Object.assign(FI,{on:1,x:p.x+120,y:PY+4,dir:1,an:'steka',al:1});Object.assign(U,{st:'dole',x:296,y:338,al:0,k:.82,dir:1,uc:null,vid:0});raz('bez',()=>setTimeout(()=>{if(S.ute&&S.r===6)rec('t-bez')},1700));say('Bež doprava!',2.6)}
const HX=()=>clamp(S.p.x,560,660);
function fifoZa(dt,vp){const p=S.p,c=p.x+vp*120,d=c-FI.x,a=Math.abs(d);FI.y=PY+4;if(a>14&&(Math.abs(p.vx)>40||a>60)){const v=clamp(a*5,120,520)*dt;FI.x+=Math.sign(d)*Math.min(a,v);FI.wd+=v;FI.dir=Math.sign(d);FI.an='beh'}else{FI.an=S.t%3<1.2?'steka':'sedi';FI.dir=1}if(S.r===6)FI.x=Math.min(FI.x,1215)}
const W8=3840;
function updUtek(dt){const p=S.p;if(p.ces)updCesta(dt);else if(!S.chy&&!(S.prech&&S.prech.t<.5)){p.al=1;p.k=1;const ax=(keys.R?1:0)-(keys.L?1:0);p.mv=false;if(pressed.U&&!p.jh){p.jv=600;p.jh=.01;p.sk=1;sfx('s-jump',.3)}if(ax)p.face=ax;p.vx+=clamp(ax*390-p.vx,-dt*3600,dt*3600);if(Math.abs(p.vx)>20){const o=p.wd;p.x=clamp(p.x+p.vx*dt,S.cam+300,W8-95);p.wd+=Math.abs(p.vx)*dt;p.mv=true;if(Math.floor(o/125)!==Math.floor(p.wd/125))sfx('kosti',.16,rnd(.92,1.1))}if(p.jh){p.jv-=1750*dt;p.jh=Math.max(0,p.jh+p.jv*dt);if(!p.jh)sfx('s-land',.25)}p.y=PY}
  fifoZa(dt,1);FI.al=p.al;S.cam=Math.max(S.cam,clamp(p.x-560,0,W8-VW));
  if(S.chy)return;U.T+=dt;U.al=clamp(U.T-.4,0,1);const o=U.x,d=p.x-U.x;U.x=Math.max(U.x+(d>420?400:300)*dt,S.cam+150);if(U.T<.9)U.x=o;U.wd+=Math.max(0,U.x-o);U.y=612;U.k=1;U.dir=1;U.mv=true;U.uc=['nahana',cyk(U.wd,430,16)];
  if(p.ces||S.prech)U.x=Math.min(U.x,Math.max(o,p.x-240));if(U.x>p.x-105&&U.al>.9&&!p.ces&&!S.prech)return chyt();
  if(p.x>=W8-100&&!p.ces&&!S.prech)p.ces={P:[[p.x,PY],[W8-66,540]],s:0,v:240,k1:.86,f1:1,fn:()=>prechod(()=>vstup(8),.9)}}
function zacVonku(){Object.assign(S.p,{x:95,y:600,k:.92,al:0,face:1});S.fin={t:0};S.cam=0;Object.assign(U,{st:'nic',al:0});Object.assign(FI,{on:1,x:110,y:604,dir:1,an:'beh',al:0});sfx('door',.6,.8)}
function updVonku(dt){const f=S.fin,p=S.p,t=f.t+=dt;const e=clamp(t/2.3,0,1),x=lerp(95,400,ease(e)),x2=lerp(120,560,ease(clamp(t/2.1,0,1)));p.al=clamp(t*2.5,0,1);p.k=lerp(.9,1,clamp(t,0,1));p.y=lerp(600,640,clamp(t,0,1));p.mv=e<1;p.vx=300;p.wd+=x-p.x;p.x=x;p.jh=0;FI.al=p.al;FI.y=p.y+4;FI.wd+=x2-FI.x;FI.x=x2;FI.an=t<2.1?'beh':t<3.2||t>4.4&&t<5.4?'steka':'sedi';
  if(t>1.2)raz('v1',()=>sfx('tienok',.9));if(t>2.3)raz('v2',()=>sfx('bark',.6));if(t>2.9)raz('v3',()=>rec('e-pusti',.9));if(t>7.2)raz('v4',()=>rec('t-drz'));if(t>10.4&&!S.kon)S.kon=.01}
// Tieň s Elou vonku: od Mesiaca k svetlám kolotoča
function tienVonku(){const u=clamp((S.fin.t-1)/6.6,0,1);if(u<=0||u>=1)return;const e=u*u*(1.7-.7*u),k=lerp(.62,.07,Math.pow(e,.72)),x=lerp(560,1052,e),y=lerp(235,500,e)+Math.sin(S.t*2)*10*(1-u)-Math.sin(u*Math.PI)*40;drawDym(x,y,k,clamp(u*9,0,1)*clamp((1-u)*9,0,1))}
// ===== úvod: zblízka, rovno na chodbe =====
const UVT=[[.6,3.2,'Tieň niesol Elu cez starú školu.'],[3.4,6.5,'Fifo ho zacítil a vbehol dnu bezo mňa.'],[7.6,9.6,'„Psy do školy nepatria!“'],[13.2,16.4,'Zamkol Fifa v pivnici! Musím ho dostať von.']];
const HK=[[55,355],[70,360],[135,340],[175,265],[185,180],[138,120],[120,100],[120,100],[142,107],[190,165],[185,250],[172,330],[142,355],[128,360],[115,360],[102,360]];
function hakPoz(){const [a,i]=ucSn();if(a==='chyti'){const f=clamp(i,0,14)|0;return [U.x+U.dir*HK[f][0]*U.k,U.y-HK[f][1]*U.k]}const h=HAK[a][i];return [U.x+U.dir*h[0]*U.k,U.y+(5+h[1])*U.k]}
function updUvod(dt){const t=S.uv+=dt,p=S.p,z=(k,T,fn)=>{if(t>=T&&!S.zn[k]){S.zn[k]=1;fn()}};p.mv=false;U.mv=false;S.z=lerp(1.32,1,ease(clamp((t-1)/4.5,0,1)));S.zx=lerp(520,640,clamp(t/5,0,1));S.zy=430;
  z('a',.35,()=>rec('t-uvod'));z('b',1,()=>{S.ti={t:0,d:5.2,s:1};sfx('tienok',.7)});
  if(t<3.2){FI.an='hrabe';FI.x=330+t*22}else if(t<4.9){const x=lerp(400,690,(t-3.2)/1.7);FI.an='beh';FI.wd+=x-FI.x;FI.x=x}else if(t<9.3)FI.an='steka';z('c',5,()=>sfx('bark',.5));z('d',6.6,()=>sfx('bark',.5,1.1));
  if(t>6&&t<13){p.al=clamp((t-6)*2,0,1);p.x=92;p.y=548;p.k=.85;p.face=1;p.an=['stojan',0]}
  if(t>4.6&&t<5.8){U.st='blizi';U.dir=-1;U.T0=1.2;U.T=5.8-t}
  if(t>=5.8&&t<12.9){U.st='uvod';if(t<8){const u=(t-5.8)/2.2,x=lerp(1185,910,u);U.wd+=U.x?Math.abs(U.x-x):0;U.x=x;U.dir=-1;const e=clamp(u*2.5,0,1);U.k=lerp(.82,1,ease(e));U.y=lerp(540,612,ease(e));U.al=clamp(u*4,0,1);U.mv=true;U.uc=['chodi',cyk(U.wd,215,24)]}
    else if(t<9.2)U.uc=['pes',t<8.6?(t-8)*18:11+Math.sin(t*5)*1.3];else if(t<10.5){U.uc=['chyti',(t-9.2)*11]}else{U.dir=1;const u=clamp((t-10.6)/2.1,0,1),x=lerp(910,1185,u);U.wd+=Math.abs(x-U.x);U.x=x;const e=clamp((1-u)*2.5,0,1);U.k=lerp(.82,1,ease(e));U.y=lerp(540,612,ease(e));U.al=clamp((1-u)*5,0,1);U.mv=true;U.uc=['chodi',cyk(U.wd,215,24)]}}
  z('e',7.5,()=>rec('u-psy'));z('f',9.4,()=>sfx('ucitel-aha',.3,1.2));z('g',12.9,()=>{sfx('door',.8,.6);S.otr=.3});z('h',13.3,()=>sfx('bark',.22,.9));z('i',13.2,()=>rec('t-zamkol'));
  FI.vis=0;if(t>9.65){FI.vis=1;const h=hakPoz(),e=clamp((t-9.65)/.15,0,1);FI.x=lerp(690,h[0]+U.dir*12*U.k,e);FI.y=lerp(PY-70,h[1]+26,e);FI.dir=U.dir;FI.al=U.al}
  if(t>1&&(pressed.D||pressed.U||pressed.L||pressed.R||S.klik)||t>13.3)konUvod(t)}
function konUvod(t){S.klik=0;S.z=1;S.uv=0;if(t<13){if(hlas)hlas.pause();rec('t-zamkol');S.zn.i=1}S.ut={t:0};FI.on=0;FI.vis=0;S.p.an=null;const ti=S.ti;vstup(0);S.ti=ti;U.T=4.6}
function finale(){start0();if(hlas)hlas.pause();S.uv=0;S.ul=6;S.ca=[1,1,1];S.gl=S.kluc=S.dv=1;FI.vis=0;for(const r of IZ)for(const q of r.pr||[]){q.z=1;q.t0=-9}vstup(6)}
// ===== kreslenie =====
const N=(s,a)=>ATL[s][a].length;
function spr(c,s,a,i,x,y,fl,k=1){const I=IMG[s],A=ATL[s][a],q=A[clamp(Math.floor(i),0,A.length-1)];c.save();c.translate(x,y);c.scale(fl?-k:k,k);c.drawImage(I,q[0],q[1],q[2],q[3],q[4],q[5],q[2],q[3]);c.restore()}
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return [c,c.getContext('2d')]};
const [TC,tg]=mk(700,520),[RC,rg]=mk(700,520),[DC,dg]=mk(700,650),[OC,og]=mk(260,330),[TM,tm]=mk(320,180),[DI,dd]=mk(128,128);{const q=dd.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'#000');q.addColorStop(.45,'rgba(0,0,0,.72)');q.addColorStop(1,'rgba(0,0,0,0)');dd.fillStyle=q;dd.fillRect(0,0,128,128)}
const OBV=[[-2.6,0],[2.6,0],[0,-2.8],[0,2.2],[-1.9,-2],[1.9,-2],[-1.9,1.6],[1.9,1.6]];let LAMPA=null;
function svet(x,y){let b=0;if(LAMPA)b=1.05-Math.hypot(x-LAMPA[0],(y-LAMPA[1])*.6)/430;return clamp(b*(LAMPA?LAMPA[2]:0),0,1)}
// jemný modrý mesačný obrys Tora
function obrys(x,y,al,q,fl,k){const X=Math.max(0,Math.floor(350+(fl?-q[4]-q[2]:q[4])*k)-5),Y=Math.max(0,Math.floor(470+q[5]*k)-5),w=Math.min(700-X,Math.ceil(q[2]*k)+10),h=Math.min(520-Y,Math.ceil(q[3]*k)+10);if(w<2||h<2)return;rg.globalCompositeOperation='source-over';rg.clearRect(X,Y,w,h);for(const [a,b] of OBV)rg.drawImage(TC,X,Y,w,h,X+a,Y+b,w,h);rg.globalCompositeOperation='source-in';const l=rg.createLinearGradient(0,230,0,480);l.addColorStop(0,'#7db8ff');l.addColorStop(1,'#3f78d6');rg.fillStyle=l;rg.fillRect(X,Y,w,h);g.globalAlpha=.66*al;g.drawImage(RC,X,Y,w,h,x-350+X,y-470+Y,w,h);g.globalAlpha=1}
function lit(s,a,i,x,y,fl,k=1,tma=0,al=1){if(al<=0)return;tg.globalCompositeOperation='source-over';tg.clearRect(0,0,700,520);spr(tg,s,a,i,350,470,fl,k);const b=S.r===8?.7:svet(x,y-110);tg.globalCompositeOperation='source-atop';tg.fillStyle='rgba(9,16,36,'+clamp((.46-.42*b)*(s==='tor'?.3:1)+tma,0,.9)+')';tg.fillRect(0,0,700,520);if(b>.1&&S.r!==8){tg.fillStyle='rgba(255,170,80,'+.13*b+')';tg.fillRect(0,0,700,520)}if(s==='tor'){const A=ATL[s][a];obrys(x,y,al,A[clamp(Math.floor(i),0,A.length-1)],fl,k)}g.globalAlpha=al;g.drawImage(TC,x-350,y-470);g.globalAlpha=1}
function tien(x,y,r,a=.5){g.save();g.translate(x,y);g.scale(1,.17);const q=g.createRadialGradient(0,0,0,0,0,r);q.addColorStop(0,'rgba(0,0,0,'+a+')');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(-r,-r,2*r,2*r);g.restore()}
function svetlo(x,y,r,c,a){if(a<=0)return;const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba('+c+','+a+')');q.addColorStop(.45,'rgba('+c+','+a*.36+')');q.addColorStop(1,'rgba('+c+',0)');g.save();g.globalAlpha=1;g.globalCompositeOperation='lighter';g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r);g.restore()}
// rekvizita: st=0 na podlahe (x stred, y spodok), st=1 stred
const rk=(n,x,y,k=1,st=0)=>{const q=RK[n];g.drawImage(IMG.rekv,q[0],q[1],q[2],q[3],x-q[2]*k/2,y-q[3]*k*(st?.5:1),q[2]*k,q[3]*k)};
const pomk=(n,x,y,k=1)=>{const q=PAT[n];g.drawImage(IMG.pomocky,q[0],q[1],q[2],q[3],x-q[2]*k/2,y-q[3]*k,q[2]*k,q[3]*k)};
function dymTiena(m){dg.clearRect(0,0,700,650);for(const [n,a,ox,oy] of [['tien1',1,30,30],['tien2',m,24,56]]){const z=TAT[n];dg.globalAlpha=a;for(let i=0;i<330;i+=8){const w=i>321?330-i:8,b=1-i/330;dg.drawImage(IMG.tien,z[0]+i,z[1],w,z[3],ox+i,oy+Math.sin(S.t*3.4+i*.022)*24*b*b,w,z[3])}dg.drawImage(IMG.tien,z[0]+330,z[1],z[2]-330,z[3],ox+330,oy,z[2]-330,z[3])}dg.globalAlpha=1}
function drawDym(x,y,k,al){dymTiena(.5+.5*Math.sin(S.t*2.1));const d=TAT.dym;for(let i=0;i<12;i++){const f=(S.t*.42+i/12)%1,r=(46+120*f)*k,v=i*2.4;g.save();g.translate(x+(-150-430*f)*k+Math.sin(v)*60*k,y+(120+60*f)*k+Math.cos(v*1.7)*70*k);g.rotate(v+S.t*(i%2?.5:-.5));g.globalAlpha=al*.6*Math.min(1,f*5)*(1-f);g.drawImage(IMG.tien,d[0],d[1],d[2],d[3],-r,-r,2*r,2*r);g.restore()}g.globalAlpha=al;g.drawImage(DC,x-465*k,y-266*k,700*k,650*k);g.globalAlpha=1}
// Tieň prejde za oknami: vidno ho len cez sklá
function drawTienOkno(){const T=S.ti;if(!T||!OKN[S.r+1])return;const u=T.t/T.d,x=T.s>0?lerp(20,900,u):lerp(900,20,u),y=200+Math.sin(S.t*2)*12,k=.29;dymTiena(.5+.5*Math.sin(S.t*2));OKN[S.r+1].forEach(([a,b,w,h],n)=>{if(x+320*k<a-60||x-480*k>a+w+120)return;og.globalCompositeOperation='source-over';og.clearRect(0,0,260,330);og.save();og.translate(x-a,y-b);if(T.s<0)og.scale(-1,1);const d=TAT.dym;for(let i=0;i<7;i++){const f=(S.t*.5+i/7)%1,r=(60+120*f)*k;og.globalAlpha=.7*(1-f);og.drawImage(IMG.tien,d[0],d[1],d[2],d[3],(-170-420*f)*k-r,(90+Math.sin(i*2.4)*60)*k-r,2*r,2*r)}og.globalAlpha=1;og.drawImage(DC,-465*k,-266*k,700*k,650*k);og.restore();og.globalCompositeOperation='destination-in';const q=RK['okno'+(S.r+1)+n];og.drawImage(IMG.rekv,q[0],q[1],q[2],q[3],0,0,q[2],q[3]);g.drawImage(OC,0,0,w,h,a,b,w,h)})}
function drawSkrys(q){const p=S.p,v=p.hid===q,ote=q.o>0||v&&p.hu<1,nab=U.st==='blizi'||U.st==='ide'&&!p.hid;if(nab&&!p.hid)svetlo(q.x,q.t==='l'?560:380,210,'120,170,255',.13+.07*Math.sin(S.t*5));
  if(q.t==='s'){const k=q.h/417;tien(q.x,q.y+2,135*k,.6);rk(ote?'skrina-otv':'skrina',q.x+(v&&!ote&&U.st==='ide'&&Math.abs(U.x-q.x)<200?Math.sin(S.t*38)*.7:0),q.y,k);if(v&&ote&&p.hu>.35){g.save();g.beginPath();g.rect(q.x-72*k,q.y-400*k,144*k,400*k);g.clip();lit('tor','stojan',0,q.x,q.y-24*k,false,.95,.15,clamp((p.hu-.35)*3,0,1));g.restore()}}
  else if(q.t==='z'){const k=q.h/425,w=v?1+.03*Math.sin(S.t*3):1;if(v&&p.hu>.5)lit('tor','stojan',0,q.x,q.y+7,false,.95,.1);tien(q.x,q.y+2,110,.5);g.save();g.translate(q.x,0);g.scale((ote?.86:1)*w,1);g.translate(-q.x,0);rk('zaves',q.x,q.y,k);g.restore()}}
function drawLavica(q){const p=S.p,v=p.hid===q;tien(q.x,646,160,.55);if(v)lit('tor','plazi',p.hu*6,q.x-16,634,false,.94,.1,clamp(p.hu*2,0,1));g.drawImage(LAVC,q.x-LAVC.width/2,646-LAVC.height)}
let LAVC=null;function lavc(){const q=RK.lavica,k=1.12,[c,x]=mk(Math.ceil(q[2]*k),Math.ceil(q[3]*k));x.drawImage(IMG.rekv,q[0],q[1],q[2],q[3],0,0,c.width,c.height);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(9,14,32,.34)';x.fillRect(0,0,c.width,c.height);LAVC=c}
function drawKostry(){const p=S.p;for(const [x,i] of izba().ko||[]){const q=RK['kostra'+i],k=.5,bl=clamp(1-Math.abs(p.x-x)/230,0,1),a=Math.sin(S.t*.9+i*2)*.012+Math.sin(S.t*7+i)*.01*bl;if(bl>.6)raz('ko'+i,()=>sfx('kosti',.35,.6));tien(x,548,95,.55);g.save();g.translate(x,546-q[3]*k);g.rotate(a);g.scale(p.x<x===(i!==2)?1:-1,1);g.drawImage(IMG.rekv,q[0],q[1],q[2],q[3],-q[2]*k/2,0,q[2]*k,q[3]*k);g.restore()}}
function drawPredmety(){(izba().pr||[]).forEach((q,i)=>{const e=q.z?(S.t-q.t0)/.6:0;if(e>=1)return;const a=1-e,pu=.5+.5*Math.sin(S.t*2.6+i);if(q.t==='u'){const n=TAT['ulomok'+((S.r+i)%3+1)],y=505-e*110+Math.sin(S.t*2+i)*6,k=1.05;svetlo(q.x,y,105,'150,190,255',(.5+.18*pu)*a);g.globalAlpha=a;g.drawImage(IMG.tien,n[0],n[1],n[2],n[3],q.x-n[2]*k/2,y-n[3]*k/2,n[2]*k,n[3]*k);g.globalAlpha=1}
    else if(q.t==='k'){const y=590-e*120;tien(q.x,606,46,.5);svetlo(q.x,y,100,'255,205,120',(.42+.18*pu)*a);g.save();g.globalAlpha=a;g.translate(q.x,y);g.rotate([-.3,.2,-.15][q.i]);rk('kus'+q.i,0,0,[.36,.62,.5][q.i],1);g.restore()}
    else{const y=q.y-e*100;svetlo(q.x,y-30,95,'255,190,90',(.42+.18*pu)*a);g.globalAlpha=a;rk('lepidlo',q.x,y,.24);g.globalAlpha=1}})}
function drawTor(){const p=S.p;if(S.hug||p.al<=0||p.hid&&(p.hu>.45||p.hid.t==='l'))return;const y=p.y+4-p.jh,fl=p.face<0;tien(p.x,p.y+2,56*p.k*(1-Math.min(.5,p.jh/300)),.5*p.al);let a='stojan',i=S.t%4<.14?1:0;
  if(S.chy){a='hak';i=1+Math.sin(S.t*30)*.5;return lit('tor','tichy',S.t*16%4,p.x+Math.sin(S.t*50)*1.6,y,fl,p.k,0,p.al)}
  if(p.an)[a,i]=p.an;else if(p.ber){a='zdvihne';const t=p.ber.t;i=(t<.5?t*2:2-t*2)*9}else if(p.jh){const u=clamp((600-p.jv)/1200,0,.999);a=p.sk?'beh':'hak';i=p.sk?4+u*5:1}else if(p.mv){const b=Math.abs(p.vx)>220;a=b?'beh':'chodza';i=b?cyk(p.wd,270,16):cyk(p.wd,200,24)}
  lit('tor',a,i,p.x,y,fl,p.k,0,p.al*(p.hid?1-p.hu:1))}
function ucSn(){let a='pocuva',i=0;if(U.uc)[a,i]=U.uc;else if(U.mv){a='chodi';i=cyk(U.wd,215,24)}return [a,Math.floor(clamp(i,0,N('ucitel',a)-1))]}
function lampas(){LAMPA=null;if(U.al<=0)return;const [a,i]=ucSn(),h=HAK[a]&&HAK[a][i],k=U.k;if(!h||a==='nahana'||a==='chyti'||FI.vis){LAMPA=[U.x+U.dir*70*k,U.y-190*k,.85*U.al];return}const y=U.y+(5+h[1])*k;LAMPA=[U.x+U.dir*h[0]*k,y+48*k,U.al,1,y]}
function drawUcitel(){if(U.al<=0)return;const [a,i]=ucSn(),fl=U.dir<0,k=U.k;
  if(!S.chy&&S.r<7){const d=U.dir,x0=U.x+d*40,y0=U.y-310*k,c=U.vid>.3?'255,130,70':'255,190,100',q=g.createLinearGradient(x0,0,x0+d*600,0);q.addColorStop(0,'rgba('+c+',0)');q.addColorStop(.1,'rgba('+c+','+.15*U.al+')');q.addColorStop(1,'rgba('+c+',0)');g.save();g.globalCompositeOperation='lighter';g.fillStyle=q;g.beginPath();g.moveTo(x0,y0);g.lineTo(x0+d*600,U.y-400);g.lineTo(x0+d*600,U.y+40);g.lineTo(x0,U.y+6);g.fill();g.restore()}
  tien(U.x,U.y+2,95*k,.5*U.al);lit('ucitel',a,i,U.x,U.y+5,fl,k,0,U.al);
  if(LAMPA&&LAMPA[3]){const q=NAT.lampas;g.save();g.globalAlpha=U.al;g.translate(LAMPA[0],LAMPA[4]+2);g.rotate(Math.sin(U.wd/34+S.t*1.5)*.09);g.scale(k,k);g.drawImage(IMG.nabytok,q[0],q[1],q[2],q[3],-q[2]/2,-2,q[2],q[3]);g.restore()}
  if(LAMPA)svetlo(LAMPA[0],LAMPA[1],430,'255,160,70',.42*LAMPA[2]*(1+.05*Math.sin(S.t*11)));
  if(U.vid>.1||S.chy){g.save();g.globalAlpha=S.chy?1:U.vid;g.font=F(70,700);g.textAlign='center';g.fillStyle='#ffb35c';g.shadowColor='#000';g.shadowBlur=14;g.fillText('!',U.x+U.dir*10,U.y-392*k);g.restore()}}
function drawFifo(){const o=FI;if(!o.on||o.al<=0||S.hug)return;if(o.vis){tg.globalCompositeOperation='source-over';tg.clearRect(0,0,700,520);spr(tg,'fifo','beh',S.t*18%N('fifo','beh'),350,260,o.dir<0);g.save();g.globalAlpha=o.al;g.translate(o.x,o.y);g.rotate(Math.sin(S.t*9)*.13);g.scale(U.k,U.k);g.drawImage(TC,-350,-164);g.restore();return}
  const a=o.an;let i;if(a==='beh')i=cyk(o.wd,205,N('fifo','beh'));else if(a==='sedi'){const n=N('fifo','sedi'),v=S.t*7%(2*n-2);i=v<n?v:2*n-2-v}else i=S.t*14%N('fifo',a);tien(o.x,o.y,46,.45*o.al);lit('fifo',a,i,o.x,o.y,o.dir<0,1.06,-.1,o.al)}
function drawKlietka(){const k=1.3,y=560,o=S.kl>.2;tien(KL,y+2,150,.6);svetlo(KL,y-90,190,'255,190,110',.16+.05*Math.sin(S.t*2));const q=PAT[o?'klietka-otv':'klietka'],x=KL-88*k+(S.kl?0:Math.sin(S.t*14)*(S.t%2.4<.5?1.6:0)),Y=y-q[3]*k;g.drawImage(IMG.pomocky,q[0],q[1],q[2],q[3],x,Y,q[2]*k,q[3]*k);
  if(!S.hug&&!S.ute&&(!S.kl||S.kl<.55)){g.save();g.beginPath();g.rect(x+33*k,Y+38*k,105*k,98*k);g.clip();lit('fifo','steka',S.t*13%N('fifo','steka'),x+86*k,Y+132*k,S.p.x<KL,.95,-.1);g.restore();if(!o)for(const b of [51.5,68.5,85.7,103,120])g.drawImage(IMG.pomocky,q[0]+b-2.5,q[1]+38,5,99,x+(b-2.5)*k,Y+38*k,5*k,99*k)}}
function drawHug(){const t=S.hug.t,x=HX(),s=t<.35?0:t<1?1:t<1.45?2:t<1.9?1:t<2.35?2:t<2.8?1:3,q=RK['objatie'+s],k=.64,sk=s===1||s===2?Math.abs(Math.sin(t*9))*3:0;tien(x+20,PY+4,95,.5);svetlo(x+10,PY-90,230,'255,205,140',.22);g.drawImage(IMG.rekv,q[0],q[1],q[2],q[3],x-95,PY+6-q[3]*k-sk,q[2]*k,q[3]*k)}
// zábradlie v knižnici ide pred Torom
const ZAB=(()=>{const a=[[[1418,435],[1476,435],[1476,770],[1418,770]],[[1462,470],[1920,62],[1920,104],[1462,512]],[[1475,668],[1920,262],[1920,800],[1475,800]]];for(const x of [1522,1584,1647,1704,1766,1827,1887]){const u=(x-1462)/458;a.push([[x-13,500-408*u],[x+13,500-408*u],[x+13,690-400*u],[x-13,690-400*u]])}return a})();
function drawZab(){if(S.r!==3||!S.p.ces)return;g.save();g.beginPath();for(const P of ZAB){P.forEach(([x,y],i)=>i?g.lineTo(x/1.5,y/1.5):g.moveTo(x/1.5,y/1.5));g.closePath()}g.clip();g.drawImage(IMG.r4,0,0,VW,VH);g.fillStyle='rgba(4,7,20,.3)';g.fillRect(900,0,380,VH);g.restore()}
function drawDvere(){if(S.r!==5||!S.dv)return;const u=ease(clamp(S.dv,0,1)),x=975.3,y=208,w=183.3,h=296.7,q=RK.pdvere;g.save();g.beginPath();g.moveTo(x,y+h);g.lineTo(x,y+w*.46);g.ellipse(x+w/2,y+w*.46,w/2,w*.46,0,Math.PI,2*Math.PI);g.lineTo(x+w,y+h);g.clip();const l=g.createLinearGradient(0,y,0,y+h);l.addColorStop(0,'#04050c');l.addColorStop(1,'#122038');g.fillStyle=l;g.fillRect(x,y,w,h);g.drawImage(IMG.rekv,q[0],q[1],q[2],q[3],x,y,w*lerp(1,.2,u),h);g.fillStyle='rgba(0,0,0,'+.45*u+')';g.fillRect(x,y,w*lerp(1,.2,u),h);g.restore()}
// tma s dierami: okná, Tor, predmety, lampáš
function drawTma(al){const a=al;tm.globalCompositeOperation='source-over';tm.globalAlpha=1;tm.clearRect(0,0,320,180);tm.fillStyle='rgba(3,6,18,'+a+')';tm.fillRect(0,0,320,180);tm.globalCompositeOperation='destination-out';const d=(x,y,rx,ry,v)=>{if(v<=0)return;tm.globalAlpha=clamp(v,0,1);tm.drawImage(DI,(x-S.cam-rx)/4,(y-ry)/4,rx/2,ry/2)},p=S.p;
  for(const [x,y,w,h] of OKN[S.r+1]||[]){d(x+w/2,y+h/2,w*1.5,h*.85,.9);d(x+w/2+40,600,300,130,.6)}if(S.r===6){d(660,140,200,200,.9);d(690,420,240,420,.6);d(KL,480,260,220,.7)}if(S.r===7)for(let i=0;i<7;i++)d(330+i*595,400,300,420,.6);
  d(p.x,p.y-105,270,260,p.hid?.45:.8*p.al);if(LAMPA){d(LAMPA[0],LAMPA[1]+30,400,420,LAMPA[2]);for(let i=0;i<3;i++)d(U.x+U.dir*(190+i*165),U.y-170,200,250,(.7-i*.15)*U.al)}for(const q of izba().pr||[])if(!q.z)d(q.x,q.t==='u'?505:570,120,120,.85);if(izba().kat)d(izba().kat-60,400,190,190,.7);
  g.globalAlpha=1;g.drawImage(TM,0,0,320,180,S.cam,0,VW,VH)}
// svetlo lampáša sa vo dverách objaví skôr než učiteľ
function drawZiara(){if(U.st!=='blizi')return;const u=clamp(1-U.T/U.T0,0,1),x=U.dir>0?48:VW-48,f=1+.1*Math.sin(S.t*9)+.06*Math.sin(S.t*23);svetlo(x,400,lerp(120,400,u),'255,165,75',(.12+.55*u)*f);g.save();g.globalCompositeOperation='lighter';g.translate(x,590);g.scale(1,.24);const R=lerp(160,560,u),q=g.createRadialGradient(0,0,0,0,0,R);q.addColorStop(0,'rgba(255,170,80,'+(.12+.5*u)*f+')');q.addColorStop(.5,'rgba(255,170,80,'+(.05+.2*u)*f+')');q.addColorStop(1,'rgba(255,170,80,0)');g.fillStyle=q;g.fillRect(-R,-R,2*R,2*R);g.restore()}
function pilU(t,x,y,v,c){if(!t)return;g.save();g.translate(x,y);g.scale(UI,UI);g.font=F(v);g.textAlign='center';const w=g.measureText(t).width+38;if(w*UI>VW-20)g.scale((VW-20)/(w*UI),(VW-20)/(w*UI));g.fillStyle='rgba(8,8,22,.8)';g.beginPath();g.roundRect(-w/2,-v*1.15,w,v*1.75,v*.88);g.fill();g.fillStyle=c;g.fillText(t,0,0);g.restore()}
function hud(){g.save();g.translate(VW-16,16);g.scale(UI,UI);const n=S.ca[0]+S.ca[1]+S.ca[2],w=S.kluc?232:250+(S.gl?38:0);g.fillStyle='rgba(8,8,22,.66)';g.beginPath();g.roundRect(-w,0,w,50,25);g.fill();const u=TAT.ulomok2;g.drawImage(IMG.tien,u[0],u[1],u[2],u[3],-w+18,7,24,36);g.font=F(22);g.fillStyle='#e6ecff';g.textAlign='left';g.fillText(S.ul+'/6',-w+50,33);let x=-w+112;
  if(S.kluc)rk('kluc',x+48,25,.2,1);else{for(let i=0;i<3;i++){const q=RK['kus'+i],k=.19,X=x+48+KUS[i][0]*.21;g.globalAlpha=S.ca[i]?1:.22;g.drawImage(IMG.rekv,q[0],q[1],q[2],q[3],X-q[2]*k/2,25+KUS[i][1]*k-q[3]*k/2,q[2]*k,q[3]*k)}g.globalAlpha=1;g.fillText('',0,0);if(S.gl)rk('lepidlo',x+122,44,.13)}g.restore();
  const m=near(),p=S.p;if(m&&m.lab){const t=m.lab;g.font=F(20);const w=(g.measureText(t).width+38)*UI/2;let y=p.hid?(p.hid.t==='l'?430:p.hid.y-p.hid.h-8):p.y-p.jh-232;if(U.al>.4&&Math.abs(U.x-p.x)<w+90)y=Math.min(y,U.y-405*U.k);y=Math.max(y,96*UI);pilU(t,clamp(m.x??p.x,w+10,VW-w-10),y,20,m.D&&!m.tich?'#ffe9b8':'#bcd4ff')}
  const q=S.msg;if(q){g.save();g.globalAlpha=clamp(Math.min(q.a*5,(q.d-q.a)*4),0,1);pilU(q.t,VW/2,VH-34,22,'#f3e9d2');g.restore()}
  if(S.nap>0&&!S.uv){g.save();g.globalAlpha=clamp(Math.min((2.6-S.nap)*2.5,S.nap*1.6),0,1);g.font=F(38);g.textAlign='center';g.fillStyle='#dfe8ff';g.shadowColor='#000';g.shadowBlur=18;g.fillText(izba().n,VW/2,112);g.restore()}}
function titulky(){const t=S.uv;for(const [a,b,x] of UVT)if(t>a&&t<b){g.save();g.globalAlpha=clamp(Math.min((t-a)*2.5,(b-t)*2.5),0,1);pilU(x,VW/2,VH-38,23,'#f3e9d2');g.restore()}
  if(t<4.2){g.save();g.globalAlpha=clamp(Math.min(t*1.6,(4.2-t)*1.4),0,1);g.textAlign='center';g.shadowColor='#000';g.shadowBlur=22;g.fillStyle='#dfe8ff';g.font=F(24);g.fillText('Dom 3',VW/2,92);g.font=F(64,700);g.fillText('Škola',VW/2,154);g.restore()}
  if(t>1.4)pilU('▼ preskočiť',VW-96*UI,44*UI,15,'#bdbad0')}
function scena(){const R=izba(),I=IMG[R.o];
  if(S.r===7){for(let i=0;i<3;i++){const x=i*VW;if(x+VW<S.cam||x>S.cam+VW)continue;g.save();g.translate(x+(i%2?VW:0),0);if(i%2)g.scale(-1,1);g.drawImage(I,0,0,VW,VH);g.restore()}if(OBL)g.drawImage(OBL,W8-OBL.width,0);svetlo(W8-66,420,230,'120,165,255',.5)}else g.drawImage(I,0,0,VW,VH);
  if(S.r<6)drawTienOkno();drawDvere();if(S.fin)tienVonku();if(S.r===8)return postavy();
  for(const q of R.skr||[])if(q.t!=='l')drawSkrys(q);drawKostry();if(R.kat){tien(R.kat,550,170,.6);rk('katedra',R.kat,548,.98);svetlo(R.kat-62,385,170,'120,255,170',.2);svetlo(R.kat-62,415,120,'255,220,150',.22);if(!S.kluc&&hotovo())svetlo(R.kat,400,180,'255,205,120',.12+.08*Math.sin(S.t*3))}if(S.r===6)drawKlietka();
  const ute=S.ute||S.r===7;drawTma(S.r===7?.36:.4);drawZiara();R.pr&&drawPredmety();postavy()}
function postavy(){const R=izba();drawUcitel();drawFifo();if(S.hug)drawHug();drawTor();drawZab();for(const q of R.skr||[])if(q.t==='l')drawLavica(q);if(S.r===1)for(const q of R.pr)if(q.t==='g'&&!q.z){const e=.5+.5*Math.sin(S.t*2.6);svetlo(q.x,q.y-30,95,'255,190,90',.3+.15*e);rk('lepidlo',q.x,q.y,.24)}}
let OBL=null;function obl(){const [c,x]=mk(230,720);x.drawImage(IMG.r7,1920-345,0,345,1080,0,0,230,720);x.globalCompositeOperation='destination-in';const l=x.createLinearGradient(0,0,70,0);l.addColorStop(0,'rgba(0,0,0,0)');l.addColorStop(1,'#000');x.fillStyle=l;x.fillRect(0,0,230,720);OBL=c}
function render(){g.setTransform(RS,0,0,RS,0,0);g.globalAlpha=1;g.fillStyle='#04040a';g.fillRect(0,0,VW,VH);g.imageSmoothingQuality='high';if(nacit<OBR.length){g.fillStyle='#dfe8ff';g.font=F(26);g.textAlign='center';g.fillText('Škola sa otvára…',VW/2,VH/2);return}if(!LAVC){lavc();obl()}
  if(S.pz&&S.pz.t>.3&&!S.pz.hot){drawPz();return}
  lampas();g.save();g.translate(VW/2,VH/2);g.scale(S.z,S.z);const ox=clamp(S.zx,VW/2/S.z,VW-VW/2/S.z),oy=clamp(S.zy,VH/2/S.z,VH-VH/2/S.z);g.translate(-ox-S.cam,-oy+(S.otr>0?Math.sin(S.t*70)*12*S.otr:0));scena();g.restore();
  const v=g.createRadialGradient(VW/2,VH/2,VH*.48,VW/2,VH/2,VW*.63);v.addColorStop(0,'rgba(2,3,10,0)');S.vin=lerp(S.vin,S.p.hid?1:0,.07);v.addColorStop(1,'rgba(2,3,10,'+((S.r===8?.2:.5)+.4*S.vin)+')');g.fillStyle=v;g.fillRect(0,0,VW,VH);
  if(S.pz)drawPz();else if(S.uv)titulky();else if(!S.fin)hud();
  if(S.ut&&S.ut.t<3.4){g.save();g.globalAlpha=clamp(Math.min(S.ut.t*4,(3.4-S.ut.t)*3),0,1);pilU(UVT[3][2],VW/2,VH-34,22,'#f3e9d2');g.restore()}
  if(S.fin)zaver();if(S.prech){g.fillStyle='rgba(3,3,9,'+clamp(Math.sin(S.prech.t*Math.PI)*1.7,0,1)+')';g.fillRect(0,0,VW,VH)}}
function zaver(){const t=S.fin.t,a=clamp((t-7)*1.2,0,1);if(a>0){g.save();g.globalAlpha=a;g.textAlign='center';g.shadowColor='#000';g.shadowBlur=24;g.fillStyle='#f6f0dd';g.font=F(50,700);g.fillText('Drž sa, Ela. Ideme.',VW/2,330);g.restore()}
  if(S.kon){const b=clamp(S.kon/1.4,0,1);g.fillStyle='rgba(4,5,14,'+.5*b+')';g.fillRect(0,0,VW,VH);g.save();g.globalAlpha=b;g.textAlign='center';g.shadowColor='#000';g.shadowBlur=20;g.fillStyle='#f6f0dd';g.font=F(50,700);g.fillText('Drž sa, Ela. Ideme.',VW/2,330);g.fillStyle='#ffd58a';g.font=F(26);g.fillText('Pokračovanie: Dom 4, Kolotoč',VW/2,384);g.restore();if(S.kon>1.6)pilU('▼ hrať znova',VW/2,VH-50,20,'#ffe9b8')}}
function hudba(dt){if(!started)return;const k=1-Math.exp(-dt*3.5),to=(a,v)=>{const n=clamp(a.volume+((mute?0:v)-a.volume)*k,0,1);if(Math.abs(n-a.volume)>.002)a.volume=n},rc=hlas&&!hlas.paused&&!hlas.ended?.5:1,p=S.p,uv=S.uv,hro=U.st==='blizi'||U.st==='ide'||uv&&U.al>0,ute=S.ute&&S.r<8,d=Math.abs(U.x-p.x);
  to(AU.mus,S.fin||ute?0:(hro?.07:.24)*rc);to(AU.chase,ute?.42*rc:0);to(AU.kon,S.fin?.5*rc:0);to(AU.tik,S.fin||ute||S.pz?0:(izba().tik||.18)*.4*rc);
  to(AU.krok,U.st==='blizi'?lerp(.06,.6,clamp(1-U.T/U.T0,0,1)):U.al>0&&U.mv&&S.r<7?clamp(1-d/1500,.35,.95):0);AU.krok.playbackRate=ute?1.5:1;
  to(AU.srd,hro&&!uv?(p.hid?clamp(1.1-d/700,.25,.9):.3):0)}
function update(dt){S.t+=dt;pad();S.otr=Math.max(0,(S.otr||0)-dt);const ho=S.chy||S.kon;
  if(S.kon){S.kon+=dt;updVonku(dt);if(S.kon>1.8&&(pressed.D||pressed.U||S.klik)){start0()}}else if(S.uv)updUvod(dt);else if(S.pz)updPz(dt);else if(S.fin)updVonku(dt);
  else{if(S.r===7){if(S.chy)updChyt(dt);updUtek(dt)}else{if(S.chy)updChyt(dt);else if(!S.hug)updTor(dt);if(!S.chy)updUcitel(dt);if(S.r===6)updPivnica(dt)}
    for(const q of izba().skr||[])q.o=Math.max(0,q.o-dt*3);if(S.dv&&S.dv<1){S.dv=Math.min(1,S.dv+dt/.9);if(S.dv>=1)dalej()}
    if(!S.ti&&OKN[S.r+1]&&(S.tiT-=dt)<=0&&U.st==='ticho'){S.ti={t:0,d:4.6,s:Math.random()<.5?-1:1};S.tiT=rnd(14,22);sfx('tienok',.5,rnd(.85,1))}
    if((S.vr-=dt)<=0){S.vr=rnd(9,17);if(!S.ute)sfx(Math.random()<.5?'squeak':'door',.1,rnd(.4,.55))}}
  S.klik=0;if(S.ut)S.ut.t+=dt;if(S.ti&&(S.ti.t+=dt)>S.ti.d)S.ti=null;if(S.nap>0)S.nap-=dt;if(S.msg&&!S.pz&&(S.msg.a+=dt)>S.msg.d)S.msg=null;
  if(S.prech){const c=S.prech;c.t+=dt/c.d;if(c.t>=.5&&!c.h){c.h=1;c.fn()}if(c.t>=1)S.prech=null}hudba(dt);for(const k in pressed)pressed[k]=false}
start0();let last=0;const L=window.SKOLA={S,IZ,keys,pressed,update,render,near,finale,start0,vstup,konUvod,pzStart,get U(){return U},get FI(){return FI},stop:false,hotove:()=>nacit>=OBR.length};
requestAnimationFrame(function loop(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;if(!L.stop){if(nacit>=OBR.length)update(dt);render()}requestAnimationFrame(loop)});
})();
