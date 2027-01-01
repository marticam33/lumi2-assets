// Dom 4 – skúška haly kolotoča: skrývanie pred dreveným kohútom. Mimo živej hry.
// Základ (ovládanie, zvuk, kreslenie Tora) je zo skúšky školy.
(()=>{
const cv=document.getElementById('c'),g=cv.getContext('2d'),VH=900;let VW=1600;
function fit(){VW=Math.round(Math.max(700,Math.min(2100,VH*innerWidth/innerHeight)));cv.width=VW;cv.height=VH;const s=Math.min(innerWidth/VW,innerHeight/VH);cv.style.width=Math.round(VW*s)+'px';cv.style.height=Math.round(VH*s)+'px'}
addEventListener('resize',fit);fit();
const MOB=matchMedia('(pointer:coarse)').matches,TEL=MOB&&Math.min(innerWidth,innerHeight)<600,ZK=TEL?1.12:.94,UI=TEL?1.55:1.15,W=1320,HI=1280,H=1362;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u,ease=u=>u*u*(3-2*u),rnd=(a,b)=>a+Math.random()*(b-a),cyk=(d,c,n)=>((d/c*n)%n+n)%n,PI2=Math.PI*2,uh=a=>((a+Math.PI)%PI2+PI2)%PI2-Math.PI;
const IMG={},OBR=['hala','rekvizity','kohut','tor','tien','zivot','rebrik','stlp'];let nacit=0;for(const k of OBR){const i=IMG[k]=new Image();i.onload=()=>nacit++;i.src='img/'+k+'.webp?v=2'}
// ===== ovládanie a zvuk =====
const keys={},pressed={},MAP={ArrowLeft:'L',KeyA:'L',ArrowRight:'R',KeyD:'R',ArrowUp:'U',KeyW:'U',Space:'U',ArrowDown:'D',KeyS:'D',KeyE:'D',Enter:'D'};
let started=false,mute=false;const AU={},SFX={};
function audio(){if(started)return;started=true;for(const [k,n] of [['mus','hudba-dom3-skola'],['chase','hudba-dom3-ucitel'],['paz','pazury']]){const a=AU[k]=new Audio('snd/'+n+'.mp3');a.loop=true;a.volume=0;a.play().catch(()=>{})}}
function sfx(n,v=.4,r=1){if(!started||mute)return;const a=SFX[n]||(SFX[n]=new Audio('snd/'+n+'.mp3')),c=a.cloneNode();c.volume=clamp(v,0,1);c.playbackRate=r;c.play().catch(()=>{})}
const kd=k=>{if(!keys[k])pressed[k]=true;keys[k]=true;audio()},ku=k=>{keys[k]=false};
addEventListener('keydown',e=>{const k=MAP[e.code];if(k){if(e.code==='Space'&&!keys.U)pressed.J=true;kd(k);e.preventDefault()}});addEventListener('keyup',e=>{const k=MAP[e.code];if(k)ku(k)});addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
for(const b of document.querySelectorAll('[data-k]')){const k=b.dataset.k;b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(x){}b.classList.add('on');kd(k)});for(const v of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(v,()=>{b.classList.remove('on');ku(k)})}
cv.addEventListener('pointerdown',()=>{audio();if(S.kon>1.2)start0();else if(S.uv)S.uv=0});
document.getElementById('znova').onclick=e=>{e.currentTarget.blur();start0()};document.getElementById('zvuk').onclick=e=>{mute=!mute;audio();e.currentTarget.style.opacity=mute?.4:1;e.currentTarget.blur()};
// ovládač: ✕ skok, □ činnosť
const PAD={};function pad(){const G=(navigator.getGamepads?[...navigator.getGamepads()]:[]).find(x=>x);if(!G)return;const b=i=>G.buttons[i]&&G.buttons[i].pressed,x=G.axes[0]||0,y=G.axes[1]||0,N={L:b(14)||x<-.4,R:b(15)||x>.4,U:b(12)||y<-.6||b(0),D:b(13)||y>.6||b(2)};if(b(0)&&!PAD.J)pressed.J=true;PAD.J=b(0);for(const k in N){if(N[k]&&!PAD[k])kd(k);if(!N[k]&&PAD[k])ku(k);PAD[k]=N[k]}}
// ===== svet: f 0 podlaha, f 1 lávka, f 2 na kolotoči =====
const FL=[{y:1246,x0:120,x1:1205},{y:724,x0:130,x1:1190}],REB={x:1140,y0:1246,y1:724},PAKA={x:1232,y:1146};
const KOL={x:660,r:375,y:1158,ry:18},POM=[0,1];
const DVE=[{x:110,tx:205},{x:1210,tx:1115}];// ľavé a pravé dvere, rovnaké hore aj dole
// úkryty: y = spodná hrana, w = dosah
const HID=[{t:'kufor',f:0,x:248,y:1241,k:.72,w:95,n:'za kufor'},{t:'organ',f:0,x:1005,y:1241,k:.62,w:95,n:'za organ'},{t:'debna',f:1,x:560,y:722,k:.72,w:115,n:'za debnu'}];
// figúrky na kolotoči, a = uhol (0 je vpredu)
const FIG=[{t:'kon',a:0,k:.66},{t:'labut',a:Math.PI/2,k:.68},{t:'kon',a:Math.PI,k:.66},{t:'sed',a:-Math.PI/2,k:1}],SED=FIG[3];
const VECI=[{id:'hlava',f:1,x:180},{id:'motyl',f:2,a:Math.PI/2+.62}];
const ULO=[{f:1,x:800},{f:0,x:560},{f:0,x:1060},{f:1,x:1010},{f:2,a:.75},{f:2,a:Math.PI-.7}];
const S={t:0,kon:0};let K;const kx=a=>KOL.x+KOL.r*Math.sin(a),kz=a=>Math.cos(a),ky=a=>KOL.y+KOL.ry*Math.cos(a),ks=a=>.9+.1*Math.cos(a);
function start0(){Object.assign(S,{t:0,kon:0,lives:3,hlava:0,motyl:0,navnada:0,rot:-.6,om:.4,brz:0,fin:0,cam:0,camY:0,Z:ZK,snap:1,safeT:0,flash:0,msg:null,death:null,hv:[],vid:{},ul:0,uv:.01,stopa:[],p:{f:0,x:190,y:1246,face:1,vx:0,wd:0,jh:0,jv:0,mv:false,hide:null,hk:0}});for(const u of [...ULO,...VECI])u.z=0;K={st:'prec',t:14,f:0,x:110,y:1246,dir:1,wd:0,al:0,see:0,kr:0}}
const say=(t,d=3.2)=>{S.msg={t,d,a:0}},raz=(k,t,d)=>{if(!S.vid[k]){S.vid[k]=1;say(t,d);return true}};
// ===== Tor =====
const volny=()=>!S.death&&!(S.flash>.5)&&!S.kon&&!S.fin;
const torUhol=()=>S.p.a+S.rot;
// skrytý je v úkryte, za figúrkou na kolotoči alebo na jeho zadnej strane
const skryty=()=>{const p=S.p;return !!p.hide&&p.hk>.7||p.f===2&&!p.sk2&&kz(torUhol())<.12};
const rez=()=>{const q=S.stopa;if(q.length&&!q[q.length-1].cut)q.push({cut:1,f:S.p.f,x:S.p.x,t:S.t})};
function near(){const p=S.p;if(!volny()||p.jh||p.hide||p.ber||p.reb||p.sk2)return null;const bl=(x,r)=>Math.abs(p.x-x)<r;
  if(p.f===2){const u=p.a,f=FIG.find(q=>q.t!=='sed'&&Math.abs(uh(q.a-u))<.42),m=VECI[1];if(!m.z&&Math.abs(uh(m.a-u))<.3)return {lab:'▼ vziať motýlik',D:()=>vezmi(m)};
    if(Math.abs(uh(SED.a-u))<.45&&S.hlava&&S.motyl&&!S.navnada)return {lab:'▼ dokončiť drevenú figúrku',D:()=>{p.ber=.01;p.co=()=>{S.navnada=1;sfx('secret',.5);sfx('s-place',.5,.7);say('Ako ja, len z dreva. Teraz sa skryť a počkať na kohúta.',4.2);if(K.st==='prec')K.t=Math.min(K.t,5)}}};
    if(f)return {lab:'▼ schovať sa za '+(f.t==='kon'?'koníka':'labuť'),D:()=>schovaj({t:'fig',q:f})};if(Math.abs(uh(SED.a-u))<.45&&!S.navnada)return {lab:'Figúrke chýba '+(S.hlava?'motýlik':S.motyl?'hlava':'hlava a motýlik')};return null}
  if(p.f===1&&!VECI[0].z&&bl(VECI[0].x,62))return {lab:'▼ vziať drevenú hlavu',D:()=>vezmi(VECI[0])};
  if(p.f===0&&p.x>1165)return {lab:'▼ zabrzdiť',D:brzda};
  if(bl(REB.x,42))return p.f?{lab:'▼ dole rebríkom',D:()=>naReb(-1)}:{lab:'▲ hore rebríkom',U:()=>naReb(1)};
  for(const h of HID)if(h.f===p.f&&bl(h.x,h.w))return {lab:'▼ schovať sa '+h.n,D:()=>schovaj(h)};
  if(p.f===0&&bl(KOL.x,KOL.r*.72)&&!S.vid.nask)return {lab:'▲ naskočiť na kolotoč'};return null}
function vezmi(v){const p=S.p;p.ber=.01;p.vx=0;p.co=()=>{v.z=1;S[v.id]=1;sfx('secret',.45);say(v.id==='hlava'?'Drevená hlava. Vyzerá ako ja!':'Motýlik! Presne ako môj.',3);if(S.hlava&&S.motyl)S.pov=3}}
function naReb(s){const p=S.p;rez();p.reb=s;p.x=REB.x;p.vx=0}
function schovaj(h){const p=S.p;p.videl=['honi','zbada'].includes(K.st)&&K.f===Math.min(p.f,1)%2&&Math.abs(K.x-p.x)<150;p.hide=h;p.hk=0;p.hx0=p.x;p.vx=0;p.mv=false;p.von=0;sfx('s-place',.25,1.4)}
function brzda(){const p=S.p;p.ber=.01;p.face=1;p.paka=1;p.co=()=>{p.paka=0;if(K.st==='uviaz'&&K.ut>1){S.fin=.01;return}S.brz=1.6;sfx('squeak',.8,.45);say(S.navnada?'Strašne vŕzga! Najprv nech sa kohút chytí.':'Strašne vŕzga! Kohút to počuje. Najprv ho treba chytiť.',3.6);if(K.st==='prec')K.t=Math.min(K.t,.3)}}
function updTor(dt){const p=S.p;p.mv=false;const ax=(keys.R?1:0)-(keys.L?1:0);
  if(p.f===2&&!p.sk2){p.x=kx(torUhol());p.y=ky(torUhol())}
  if(p.ber){const o=p.ber;p.ber+=dt/.9;if(o<.55&&p.ber>=.55&&p.co){p.co();p.co=null}if(p.ber>1)p.ber=0;return}
  if(p.sk2){p.sk2+=dt/.42;const u=clamp(p.sk2,0,1),na=p.ska;if(na){p.x=lerp(p.sx,kx(torUhol()),u);p.y=lerp(FL[0].y,ky(torUhol()),u)-Math.sin(u*Math.PI)*90}else{p.x=lerp(p.sx,p.tx,u);p.y=lerp(p.sy,FL[0].y,u)-Math.sin(u*Math.PI)*60}if(u>=1){p.sk2=0;sfx('s-land',.25);if(!na){p.f=0;p.y=FL[0].y}}return}
  if(p.hide){const h=p.hide;if(h.t==='fig'){p.a+=uh(h.q.a-.06-p.a)*Math.min(1,dt*9)}
    if(p.von){p.hk-=dt/.22;if(p.hk<=0){p.hide=null;p.von=0;p.vyl=S.t}return}p.hk=Math.min(1,p.hk+dt/.28);if(h.t!=='fig')p.x=lerp(p.hx0,h.x,ease(p.hk));if(p.hk>=1&&(pressed.D||pressed.U||pressed.L||pressed.R))p.von=1;return}
  if(p.reb){const v=(keys.U?1:0)-(keys.D?1:0);if(v){p.mv=true;p.y-=v*330*dt;p.wd+=330*dt}if(p.y<=REB.y1){p.reb=0;p.f=1;p.y=FL[1].y}else if(p.y>=REB.y0){p.reb=0;p.f=0;p.y=FL[0].y}return}
  const n=near();if(n){if(pressed.D&&n.D){n.D();return}if(pressed.U&&n.U&&!pressed.J&&!ax){n.U();return}}
  if(p.f===2){if(ax){p.face=ax;p.mv=true;const z=kz(torUhol())>=0?1:-1;p.a+=ax*z*330/KOL.r*dt;p.wd+=330*dt}
    if(pressed.U){const a=torUhol();if(kz(a)>.25){p.sk2=.01;p.ska=0;p.sx=p.x;p.sy=p.y;p.tx=clamp(p.x+ax*70,FL[0].x0,FL[0].x1);sfx('s-jump',.3)}else say('Odtiaľto sa nedá zoskočiť. Počkať, kým sa otočí dopredu.',2)}
    for(const u of ULO)if(!u.z&&u.f===2&&Math.abs(uh(u.a-p.a))<.14)ulomok(u);return}
  if(pressed.U&&!p.jh){if(p.f===0&&Math.abs(p.x-KOL.x)<KOL.r*.9&&(!HID.some(h=>h.f===0&&Math.abs(h.x-p.x)<h.w*.6))){rez();S.vid.nask=1;const s=clamp((p.x+ax*50+S.om*KOL.r*.3-KOL.x)/KOL.r,-.94,.94);p.f=2;p.a=Math.asin(s)-S.rot;p.sk2=.01;p.ska=1;p.sx=p.x;p.vx=0;sfx('s-jump',.3);raz('nakol','Na kolotoči kohút stratí stopu.',3);return}
    p.jv=570;p.jh=.01;p.sk=Math.abs(p.vx)>120;sfx('s-jump',.3)}
  if(ax)p.face=ax;p.vx+=clamp(ax*385-p.vx,-dt*3850,dt*3850);if(Math.abs(p.vx)>20){p.mv=true;const o=p.wd,x=clamp(p.x+p.vx*dt,FL[p.f].x0,FL[p.f].x1);p.wd+=Math.abs(x-p.x);if(x===p.x){p.mv=false;p.vx=0}p.x=x;if(!p.jh&&Math.floor(o/125)!==Math.floor(p.wd/125))sfx('kosti',.14,rnd(.92,1.1))}
  if(p.jh){p.jv-=1700*dt;p.jh=Math.max(0,p.jh+p.jv*dt);if(!p.jh)sfx('s-land',.25)}p.y=FL[p.f].y;
  const q=S.stopa,z=q[q.length-1];if(!z||z.cut||z.f!==p.f||Math.abs(z.x-p.x)>26)q.push({f:p.f,x:p.x,t:S.t,s:p.face});
  for(const u of ULO)if(!u.z&&u.f===p.f&&Math.abs(u.x-p.x)<46&&p.jh<60)ulomok(u)}
function ulomok(u){u.z=1;u.t=S.t;u.px=S.p.x;u.py=S.p.y;S.ul++;sfx('shard',.3,1.15+S.ul*.05)}
// ===== kohút: príde dverami, ide po stope, oňuchá jej koniec a odíde =====
const kF=()=>S.p.f===1||S.p.reb&&S.p.y<980?1:0;
function useky(f){const q=S.stopa;let i=q.length-1;while(i>=0&&(q[i].cut||q[i].f!==f))i--;const e=i;while(i>=0&&!q[i].cut&&q[i].f===f&&S.t-q[i].t<15)i--;return e>=0?q.slice(i+1,e+1):[]}
function prid(f,d){Object.assign(K,{st:'pri',t:2.8,f,d,x:DVE[d].x,y:FL[f].y-70,dir:d?-1:1,al:0,see:0});raz('pri','Klopkajú pazúry. Rýchlo sa schovať!',2.8)}
function vidi(){const p=S.p;if(!volny()||skryty()||S.safeT>0||p.reb||p.vyl&&S.t-p.vyl<.5)return false;if((p.f===2?0:p.f)!==K.f)return false;const d=p.x-K.x,a=Math.abs(d);return a<105||a<500&&Math.sign(d)===K.dir}
const navnadaVidno=()=>S.navnada&&K.f===0&&kz(SED.a+S.rot)>.25&&(kx(SED.a+S.rot)-K.x)*K.dir>-60;
function idz(x,v,dt){const d=x-K.x;K.mv=true;if(Math.abs(d)<=v*dt+1){K.x=x;return true}K.dir=Math.sign(d);K.x+=K.dir*v*dt;K.wd+=v*dt;return false}
const odid=()=>{K.st='odid';K.d=K.x<KOL.x?0:1};
function chyt(){const p=S.p;if(S.death)return;S.death={t:0,sx:p.x,sy:p.y};p.hide=null;p.jh=0;p.reb=0;K.st='chytil';K.t=0;K.dir=Math.sign(p.x-K.x)||K.dir;sfx('kosti',.6,.7)}
function updKohut(dt){const p=S.p;K.mv=false;K.kr=Math.max(0,K.kr-dt);if(S.kon)return;
  if(K.st==='uviaz'){K.ut+=dt;if(!S.fin&&K.ut>1&&Math.floor(K.ut/1.3)!==Math.floor((K.ut-dt)/1.3))sfx('rattle',.25,.8);return}
  if(S.fin)return;
  if(K.st==='prec'){K.al=0;K.t-=dt;if(K.t<=0&&!S.death&&S.safeT<=0){const f=S.navnada&&p.f!==1?0:Math.random()<.82?kF():1-kF();prid(f,K.okr?0:p.x>KOL.x?0:1);K.okr=0}return}
  if(K.st==='pri'){K.t-=dt;if(K.t<=0){K.st='vojde';K.t=0;sfx('squeak',.3,.6)}return}
  if(K.st==='vojde'){K.t+=dt/.8;const u=ease(clamp(K.t,0,1));K.al=clamp(K.t*2.4,0,1);K.x=lerp(DVE[K.d].x,DVE[K.d].tx,u);K.y=lerp(FL[K.f].y-(K.f?0:70),FL[K.f].y,u);K.wd+=dt*120;K.mv=true;if(K.t>=1){K.y=FL[K.f].y;K.st='stopa';K.U=null}return}
  if(K.st==='odid'){if(K.al<1){K.t+=dt/.8;const u=ease(clamp(K.t,0,1));K.al=Math.max(.001,clamp(2.2-K.t*2.2,0,1)-.002);K.x=lerp(DVE[K.d].tx,DVE[K.d].x,u);K.y=lerp(FL[K.f].y,FL[K.f].y-(K.f?0:70),u);K.wd+=dt*120;K.mv=true;if(K.t>=1){K.al=0;if(K.okr){prid(1-K.f,0);K.okr=0}else{K.st='prec';K.t=S.navnada?rnd(4,6):rnd(9,14)}}return}
    if(idz(DVE[K.d].tx,270,dt)){K.t=0;K.al=.998;K.dir=K.d?1:-1;return}}
  if(K.st==='chytil'){K.t+=dt;return}
  // zbadá Tora alebo návnadu
  if(!['zbada','honi','navn'].includes(K.st)){const v=vidi();if(K.st==='spoz'){K.t+=dt;K.see=v?K.see+dt:Math.max(0,K.see-dt*1.5);if(K.t>1.55&&K.see<=.6){K.st='stopa';K.U=null;K.see=0;return}if(K.t<1.55)return}else if(v){K.st='spoz';K.t=0;K.see=0;K.dir=Math.sign(p.x-K.x)||K.dir;sfx('squeak',.55,1.15);raz('spoz','Spozornel! Rýchlo sa skryť!',2.2);return}if(K.st==='spoz'){K.st='zbada';K.t=0;K.cie=0;K.dir=Math.sign(p.x-K.x)||K.dir;sfx('kikiriki',.8);raz('kik','Zbadal ma! Preč!',1.8);return}
    if(!v&&navnadaVidno()&&K.al>=.99){K.st='zbada';K.t=0;K.cie=1;K.dir=Math.sign(kx(SED.a+S.rot)-K.x)||1;sfx('kikiriki',.8,.95);return}}
  if(K.st==='zbada'){K.t+=dt;if(K.t>(K.cie?1.05:1.35)){K.st=K.cie?'navn':'honi';K.los=0;K.cx=p.x}return}
  if(K.st==='navn'){const a=SED.a+S.rot,x=kx(a);if(kz(a)<.05){if(idz(clamp(x,230,1090),200,dt))K.dir=1;return}if(idz(x-K.dir*60,370,dt)||Math.abs(x-K.x)<80){K.st='uviaz';K.ut=0;K.sx=K.x;K.al=1;sfx('s-jump',.5,.7);setTimeout(()=>{sfx('mirror',.3,.6);sfx('s-place',.8,.5)},420);S.pov=0;say('Chytil sa! Teraz rýchlo k páke a zabrzdiť.',4)}return}
  if(K.st==='honi'){const tf=p.f===2?0:p.f;
    if(p.hide&&p.videl&&p.hk>.5&&p.hide.t!=='fig'){if(idz(p.x-K.dir*90,360,dt)||Math.abs(p.x-K.x)<100)chyt();return}
    const v=!skryty()&&!p.reb&&tf===K.f;if(v){K.los=0;K.cx=p.x}else K.los+=dt;
    if(v&&Math.abs(p.x-K.x)<84&&p.jh<85&&!(p.f===2&&kz(torUhol())<.3)){chyt();return}
    if(idz(clamp(K.cx,150,1170),p.f===2?270:295,dt)||K.los>1.6){if(!v){K.st='vetri';K.t=0;K.str=!p.hide}}return}
  if(K.st==='stopa'){const q=useky(K.f);if(!K.U){if(!q.length){if(idz(KOL.x+(K.d?-160:160),165,dt)){K.st='vetri';K.t=0;K.str=1}return}K.i=q.reduce((m,z,i)=>Math.abs(z.x-K.x)<Math.abs(q[m].x-K.x)?i:m,0);K.U=q[K.i].t}
    let c=q.find(z=>z.t>=K.U);if(!c){K.st='vetri';K.t=0;K.str=!p.hide;return}if(idz(c.x,235,dt)){K.U=c.t+.001;if(c===q[q.length-1]){K.st='vetri';K.t=0;K.str=!(p.hide&&p.hide.f===K.f&&Math.abs(p.hide.x-K.x)<220)}}return}
  if(K.st==='vetri'){const o=K.t;K.t+=dt;if(!K.str&&o<.3&&K.t>=.3){raz('ticho','Ani sa nepohnúť. Odíde sám.',2.6)}if(o<.9&&K.t>=.9)sfx('squeak',.18,.8);if(K.t>(K.str?1.5:2.2)){if(K.str&&!S.vid['str'+Math.floor(S.t/30)]){S.vid['str'+Math.floor(S.t/30)]=1;if(kF()!==K.f&&Math.random()<.6)K.okr=1}S.stopa=S.stopa.filter(z=>z.f!==K.f||S.t-z.t<.8);odid();if(K.okr)K.d=0}return}}
// ===== smrť: kohút Tora zoberie do zobáka, kosti mu zdrevenejú a rozplynie sa =====
function hviezdy(x,y,n=34){for(let i=0;i<n;i++){const a=rnd(0,6.28),v=rnd(40,240);S.hv.push({x:x+rnd(-28,28),y:y-rnd(0,160),vx:Math.cos(a)*v,vy:Math.sin(a)*v-70,t:0,l:rnd(.7,1.5),r:rnd(3,8)})}}
function updSmrt(dt){const d=S.death,p=S.p;d.t+=dt;if(d.t>2&&!d.h){d.h=1;hviezdy(d.x,d.y+90);sfx('shard',.5,.8)}if(d.t>3.1){S.death=null;S.lives--;S.flash=1.3;sfx('mirror',.35);if(S.lives<=0){S.lives=3;say('Skúsim to ešte raz.',2.6)}else say('Ešte to nevzdám.',2.2);Object.assign(p,{f:0,x:190,y:FL[0].y,face:1,hide:null,jh:0,vx:0,von:0,hk:0,reb:0,ber:0,co:null,sk2:0,paka:0});S.stopa=[];S.safeT=6;S.snap=1;Object.assign(K,{st:'prec',t:11,al:0,okr:0})}}
// ===== finále: kolotoč zastane, Tieň vytiahne Elu svetlíkom =====
function updFin(dt){const o=S.fin;S.fin+=dt;const t=S.fin,raz2=(x,f)=>{if(o<x&&t>=x)f()};raz2(.05,()=>{sfx('squeak',.9,.4)});raz2(2.1,()=>{sfx('s-place',.8,.5);say('Stojí! Ela?',2)});raz2(3.4,()=>{sfx('tien',.7);say('Ela! Pusti ju!',3)});raz2(7.6,()=>{S.kon=.01})}
// ===== kreslenie =====
const TC=document.createElement('canvas');TC.width=700;TC.height=520;const tg=TC.getContext('2d');
function spr(c,a,i,x,y,fl,k=1){const A=ATL.tor[a],q=A[clamp(Math.floor(i),0,A.length-1)];c.save();c.translate(x,y);c.scale(fl?-k:k,k);c.drawImage(IMG.tor,q[0],q[1],q[2],q[3],q[4],q[5],q[2],q[3]);c.restore()}
const SV=[[270,545,430,1],[660,1180,420,.55],[700,400,420,.4]];
function svet(x,y){let b=0;for(const [a,c,r,s] of SV)b=Math.max(b,(1-Math.hypot(x-a,(y-c)*.8)/r)*s);return clamp(b,0,1)}
// Tor v tme haly; drevo = zdrevenenie 0..1
function lit(a,i,x,y,fl,k=1,tma=0,al=1,drevo=0,cast){tg.globalCompositeOperation='source-over';tg.globalAlpha=1;tg.clearRect(0,0,700,520);if(cast)cast();else spr(tg,a,i,350,470,fl,k);const b=svet(x,y-110);tg.globalCompositeOperation='source-atop';if(drevo){tg.globalCompositeOperation='color';tg.globalAlpha=drevo;tg.fillStyle='#8a5326';tg.fillRect(0,0,700,520);tg.globalCompositeOperation='multiply';tg.globalAlpha=drevo*.75;tg.fillStyle='#b98a5c';tg.fillRect(0,0,700,520);tg.globalAlpha=1;tg.globalCompositeOperation='destination-in';if(cast)cast();else spr(tg,a,i,350,470,fl,k);tg.globalCompositeOperation='source-atop'}
  tg.fillStyle='rgba(18,9,12,'+clamp(.42-.36*b+tma,0,.9)+')';tg.fillRect(0,0,700,520);if(b>.1){tg.fillStyle='rgba(255,170,80,'+.12*b+')';tg.fillRect(0,0,700,520)}g.globalAlpha=al;g.drawImage(TC,x-350,y-470);g.globalAlpha=1}
// svetlý obrys Tora cez všetko, čo ho zakrýva (kolotoč a úkryty)
const OC=document.createElement('canvas');OC.width=700;OC.height=520;const og=OC.getContext('2d');
function obrys(a,i,x,y,fl,k=1,al=1){tg.globalCompositeOperation='source-over';tg.globalAlpha=1;tg.clearRect(0,0,700,520);spr(tg,a,i,350,470,fl,k);tg.globalCompositeOperation='source-in';tg.fillStyle='#cfe4ff';tg.fillRect(0,0,700,520);og.globalCompositeOperation='source-over';og.clearRect(0,0,700,520);for(let n=0;n<12;n++){const u=n/12*PI2;og.drawImage(TC,Math.cos(u)*3.2,Math.sin(u)*3.2)}og.globalCompositeOperation='destination-out';og.drawImage(TC,0,0);og.globalCompositeOperation='source-over';og.globalAlpha=.2;og.drawImage(TC,0,0);og.globalAlpha=1;g.globalAlpha=al;g.drawImage(OC,x-350,y-470);g.globalAlpha=1}
function drawObrys(){const p=S.p;if(S.death||S.flash>.5||S.kon)return;const al=.62+.1*Math.sin(S.t*3);if(p.f===2){const a=torUhol(),k=p.sk2?1:ks(a);svetlo(p.x,p.y-90,150,'150,190,255',.16);if(p.hide&&p.hk>.3)obrys('plazi',4,p.x-14,p.y,false,k,al);else{const [n,i]=torAnim();obrys(n,i,p.x,p.y+3,p.face<0,k,al)}}else if(p.hide&&p.hk>.6){const h=p.hide;obrys('plazi',4,p.x+(p.face<0?18:-18),h.y-(A4.rekvizity[h.t][3]*h.k-126),p.face<0,1,al*.75)}}
function tien(x,y,r,a=.5){g.save();g.translate(x,y);g.scale(1,.15);const q=g.createRadialGradient(0,0,0,0,0,r);q.addColorStop(0,'rgba(0,0,0,'+a+')');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(-r,-r,2*r,2*r);g.restore()}
function svetlo(x,y,r,c,a){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba('+c+','+a+')');q.addColorStop(.45,'rgba('+c+','+a*.36+')');q.addColorStop(1,'rgba('+c+',0)');g.save();g.globalCompositeOperation='lighter';g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r);g.restore()}
// obrázok z atlasu rekvizít s tmou
const RC=document.createElement('canvas');RC.width=480;RC.height=380;const rg=RC.getContext('2d');
function rek(n,x,y,k=1,sx=1,tma=0,rot=0){const q=A4.rekvizity[n];if(!tma){g.save();g.translate(x,y);g.rotate(rot);g.scale(k*sx,k);g.drawImage(IMG.rekvizity,q[0],q[1],q[2],q[3],q[4],q[5],q[2],q[3]);g.restore();return}
  rg.globalCompositeOperation='source-over';rg.clearRect(0,0,480,380);rg.drawImage(IMG.rekvizity,q[0],q[1],q[2],q[3],0,0,q[2],q[3]);rg.globalCompositeOperation='source-atop';rg.fillStyle='rgba(20,9,12,'+tma+')';rg.fillRect(0,0,480,380);g.save();g.translate(x,y);g.rotate(rot);g.scale(k*sx,k);g.drawImage(RC,0,0,q[2],q[3],q[4],q[5],q[2],q[3]);g.restore()}
// kohút z troch kusov: telo a dve nohy, ktoré sa kývu v kĺboch
const KK=.74;
function kohut(x,y,dir,poza,o={}){const A=A4.kohut,k=(o.k||1)*KK,c=o.c||g,kl=A4.koleno[poza],f=o.faza||0,am=o.am||0,cas=(n,px,py,r)=>{const q=A[n];c.save();c.translate(px,py);c.rotate(r);c.drawImage(IMG.kohut,q[0],q[1],q[2],q[3],q[4],q[5],q[2],q[3]);c.restore()};
  c.save();c.globalAlpha=o.al??1;c.translate(x,y);c.scale(dir*k,k);const bob=-Math.abs(Math.cos(f))*am*16;
  if(poza==='f')cas('f-telo',0,0,(o.nak||0));else{const noha=(n,i,u)=>{const s=Math.sin(u)*am,zd=Math.max(0,Math.cos(u))*am*20;cas(poza+'-'+n,kl[i][0],kl[i][1]-zd+bob*.5,-s*.62)};noha('n2',1,f+Math.PI);noha('n1',0,f);c.translate(0,bob);c.rotate(o.nak||0);c.scale(1,o.vys||1);cas(poza+'-telo',0,0,0)}c.restore()}
const LC=document.createElement('canvas');LC.width=760;LC.height=620;const lg=LC.getContext('2d');
function kohutLit(x,y,dir,poza,o,tma){lg.globalCompositeOperation='source-over';lg.clearRect(0,0,760,620);kohut(380,560,dir,poza,{...o,c:lg,al:1});const b=svet(x,y-150);lg.globalCompositeOperation='source-atop';lg.fillStyle='rgba(16,8,12,'+clamp(.4-.34*b+(tma||0),0,.92)+')';lg.fillRect(0,0,760,620);if(b>.1){lg.fillStyle='rgba(255,165,80,'+.1*b+')';lg.fillRect(0,0,760,620)}g.globalAlpha=o.al??1;g.drawImage(LC,x-380,y-560);g.globalAlpha=1}
// oči kohúta v tme: x,y voči kotve podľa pózy
const OCI={a:[[238,-176]],b:[[92,-362]],f:[[-30,-334],[14,-358]]};
function oci(x,y,dir,poza,a,k=1,n=0){for(const [u0,v0] of OCI[poza]){const u=u0*Math.cos(n)-v0*Math.sin(n),v=u0*Math.sin(n)+v0*Math.cos(n);const X=x+dir*u*KK*k,Y=y+v*KK*k;svetlo(X,Y,30,'255,205,80',.75*a);svetlo(X,Y,95,'255,170,50',.22*a)}}
function drawKohut(){if(K.st==='prec'||K.st==='uviaz')return;const t=S.t;
  if(K.st==='pri'){const u=clamp((2.8-K.t)*2,0,1),bl=t%2.1<.12?0:1,X=DVE[K.d].x+(K.d?-2:2),Y=FL[K.f].y-(K.f?190:250);for(const s of [-11,11]){svetlo(X+s,Y+Math.sin(t*3)*3,12,'255,225,120',u*bl);svetlo(X+s,Y+Math.sin(t*3)*3,34,'255,180,60',.5*u*bl)}return}
  const al=K.al>=.99?1:K.al;let poza='a',o={faza:K.wd/46,am:K.mv?1:0,al};if(K.st==='zbada'){const u=clamp(K.t/.28,0,1);poza='b';o={al,vys:1+.16*ease(u)+Math.sin(t*38)*.012,nak:-.1*ease(u)+Math.sin(t*30)*.012,am:0}}else if(K.st==='honi'||K.st==='navn'){poza='b';o.faza=K.wd/40;o.am=1.35;o.nak=.16}else if(K.st==='spoz'){poza='f';o={al,nak:Math.sin(Math.min(1,K.t*3)*1.57)*.17,am:0}}else if(K.st==='vetri'){const u=K.t;if(K.str){poza='f';o.nak=Math.sin(u*3.4)*.1}else if(u<1.5){o.nak=.05+Math.sin(u*16)*.022}else{poza='f';o.nak=Math.sin((u-1.5)*5)*.13}}else if(K.st==='chytil'){poza='b';o={al,nak:-.06+Math.sin(t*9)*.03,am:0}}
  tien(K.x,K.y+3,150,.5*al);kohutLit(K.x,K.y+4,K.dir,poza,o);oci(K.x,K.y+4,K.dir,poza,(K.st==='spoz'?.75+.25*Math.sin(S.t*14):.42)*al,1,o.nak||0)}
// Tor a jeho stopa
function drawStopa(){for(const q of S.stopa){if(q.cut)continue;const a=clamp(1-(S.t-q.t)/15,0,1)*.5;if(a<=0)continue;g.save();g.translate(q.x,FL[q.f].y+4);g.scale(1,.3);g.fillStyle='rgba(150,190,255,'+a+')';g.beginPath();g.ellipse(-4*q.s,0,8,5,0,0,7);g.ellipse(6*q.s,0,4,4,0,0,7);g.fill();g.restore()}}
function torAnim(){const p=S.p;if(p.ber){const u=(p.ber<.5?p.ber*2:2-p.ber*2);return p.paka?['hak',u*8]:['zdvihne',u*9]}if(p.sk2)return ['beh',4+clamp(p.sk2,0,.99)*5];if(p.jh){const u=clamp((570-p.jv)/1140,0,.999);return p.sk?['beh',4+u*5]:['hak',1]}if(p.mv){const b=p.f===2||Math.abs(p.vx)>230;return b?['beh',cyk(p.wd,270,16)]:['chodza',cyk(p.wd,200,24)]}return ['stojan',S.t%4<.14?9:0]}
function drawTorVolny(){const p=S.p;if(S.flash>.65||S.death||p.f===2||p.hide&&p.hk>.45&&!p.von)return;const bl=S.safeT>0?.8+.2*Math.cos(S.safeT*7):1;if(p.reb){lit('rebrik',p.wd/42%6,p.x,p.y+4,false);return}if(p.hide&&p.hk>.45)return;const [a,i]=torAnim();tien(p.x,p.y+2,56*(1-Math.min(.5,p.jh/300)));lit(a,i,p.x,p.y+4-p.jh,p.face<0,1,0,bl)}
function drawUkryt(h){const p=S.p;tien(h.x,h.y-2,170,.45);if(p.hide===h&&p.hk>.45&&!S.death){const u=ease(clamp((p.hk-.45)/.55,0,1));lit('plazi',4,p.x+(p.face<0?18:-18),h.y-(A4.rekvizity[h.t][3]*h.k-126),p.face<0,1,.05)}rek(h.t,h.x,h.y,h.k,1,.16)}
// drevená figúrka s Torovou podobou, hlava a motýlik pribudnú
const FC={};function figurka(x,y,k,tma,hl,mo){const q=ATL.tor.stojan[0],id=(hl?1:0)+(mo?2:0);let c=FC[id];if(!c){c=FC[id]=document.createElement('canvas');c.width=q[2];c.height=q[3];const m=c.getContext('2d'),cast=(x,y,w,h)=>m.drawImage(IMG.tor,q[0]+x,q[1]+y,w,h,x,y,w,h);cast(0,64,q[2],q[3]-64);cast(0,52,25,12);cast(46,52,9,12);if(mo)cast(25,52,21,12);if(hl)cast(0,0,q[2],52)}
  lit(0,0,x,y,false,k,tma,1,1,()=>tg.drawImage(c,350+q[4]*k,470+q[5]*k,q[2]*k,q[3]*k))}
function hlava(x,y,k){const q=ATL.tor.stojan[0];lit(0,0,x,y,false,k,-.1,1,1,()=>tg.drawImage(IMG.tor,q[0],q[1],q[2],52,350-q[2]*k/2,470-52*k,q[2]*k,52*k))}
let MO;function motyl(x,y,k,c=g){if(!MO){const q=ATL.tor.stojan[0];MO=document.createElement('canvas');MO.width=23;MO.height=14;const m=MO.getContext('2d');m.drawImage(IMG.tor,q[0]+24,q[1]+51,23,14,0,0,23,14);const d=m.getImageData(0,0,23,14);for(let i=0;i<d.data.length;i+=4)if(d.data[i+2]<d.data[i]+6)d.data[i+3]=0;m.putImageData(d,0,0)}c.drawImage(MO,x-11.5*k,y-7*k,23*k,14*k)}
// ===== kolotoč: všetko sa otáča okolo stĺpa, zadné kusy sú tmavšie =====
function drawPas(n,sy,sh,cx,per,pocet,R,y,ry,k,rot){// pás po obvode: každý zvislý prúžok berie kúsok vzoru podľa uhla
  const q=A4.rekvizity[n],N=120,ux=PI2/pocet;for(let i=0;i<N;i++){const x0=-1+2*i/N,x1=-1+2*(i+1)/N,a=Math.asin((x0+x1)/2),u=(((a-rot)/ux)%1+1)%1,w=Math.max(1,per*Math.min(1,(Math.asin(x1)-Math.asin(x0))/ux)),sx=clamp(cx-per/2+u*per-w/2,cx-per/2,cx+per/2-w);g.drawImage(IMG.rekvizity,q[0]+sx,q[1]+sy,w,sh,KOL.x+x0*R,y+ry*Math.cos(a),(x1-x0)*R+.7,sh*k);const t=(1-Math.cos(a))*.6;if(t>.03){g.fillStyle='rgba(14,6,9,'+t+')';g.globalCompositeOperation='source-atop';g.globalCompositeOperation='source-over'}}}
function tyc(x,y0,y1,k,tma){const q=A4.rekvizity.kon;g.save();g.beginPath();g.rect(x-10,y0,20,y1-y0);g.clip();for(let y=y1;y>y0;y-=100*k)g.drawImage(IMG.rekvizity,q[0]+194,q[1]+22,20,100,x-9*k,y-100*k,18*k,100*k+.6);g.fillStyle='rgba(18,8,12,'+tma+')';g.fillRect(x-9*k,y0,18*k,y1-y0);g.restore()}
const YS=868;// spodný okraj striešky
function drawKolotoc(){const k=930/1244,ps=A4.rekvizity.plosina;tien(KOL.x,1236,560,.6);
  g.drawImage(IMG.rekvizity,ps[0],ps[1],ps[2],ps[3],KOL.x-465,1142,930,ps[3]*k);drawPas('plosina',54,68,622,258,15,465,1163,19,k,S.rot);
  const V=FIG.map(f=>({z:kz(f.a+S.rot),d:()=>drawFig(f)}));const p=S.p;if(p.f===2&&!S.death){const a=torUhol(),h=p.hide;V.push({z:p.sk2?1.2:h&&p.hk>.3?kz(h.q.a+S.rot)-.02:kz(a)+.001,d:drawTorKol})}
  if(K.st==='uviaz')V.push({z:kz(SED.a+S.rot)+(kz(SED.a+S.rot)>0?.03:-.03),d:drawUviaz});
  for(const u of ULO)if(u.f===2&&!u.z)V.push({z:kz(u.a+S.rot)+.01,d:()=>{const a=u.a+S.rot;drawUl(u,kx(a),ky(a),ks(a),kz(a)<0?.5:0)}});const m=VECI[1];if(!m.z)V.push({z:kz(m.a+S.rot)+.01,d:()=>{const a=m.a+S.rot,x=kx(a),y=ky(a)-120*ks(a)+Math.sin(S.t*2)*3;tyc(x,YS,ky(a),ks(a)*.7,.35-.2*kz(a));svetlo(x,y,70,'120,160,255',(.4+.1*Math.sin(S.t*3))*(kz(a)>0?1:.4));motyl(x,y,2)}});
  V.sort((a,b)=>a.z-b.z);let st=0;const stlp=()=>{const w=86;g.drawImage(IMG.stlp,0,0,80,290,KOL.x-w/2,YS-10,w,1162-YS+10);const l=g.createLinearGradient(KOL.x-w/2,0,KOL.x+w/2,0);l.addColorStop(0,'rgba(8,3,6,.85)');l.addColorStop(.45,'rgba(40,14,10,.15)');l.addColorStop(1,'rgba(8,3,6,.9)');g.fillStyle=l;g.fillRect(KOL.x-w/2,YS-10,w,1162-YS+10)};
  for(const v of V){if(!st&&v.z>=0){stlp();st=1}v.d()}if(!st)stlp();
  // strieška: maľovaný kužeľ a otáčajúci sa volán
  const s=A4.rekvizity.strecha,K2=.76;g.save();g.beginPath();g.rect(KOL.x-470,560,940,YS-45-560);g.clip();g.drawImage(IMG.rekvizity,s[0]+20,s[1],s[2]-40,s[3],KOL.x-470,YS-s[3]*K2+12,940,s[3]*K2);g.restore();drawPas('strecha',186,93,631,392,10,472,YS-74,14,K2,S.rot);
  const o=g.createLinearGradient(0,650,0,YS+20);o.addColorStop(0,'rgba(10,5,10,.1)');o.addColorStop(1,'rgba(10,5,10,0)')}
function drawFig(f){const a=f.a+S.rot,z=kz(a),x=kx(a),y=ky(a),k=ks(a),t=clamp(.42-.3*z,.08,.7),vp=z>=0?1:-1,sx=vp*Math.max(.38,Math.sqrt(Math.abs(z)));tyc(x,YS,y,k,t);if(f.t==='sed'){if(K.st!=='uviaz'||K.ut<.35)figurka(x,y-2,k*.94,clamp(t-.25,0,.5),S.navnada,S.navnada);else if(K.ut<1.2||1)figurka(x-12,y-2,k*.94,clamp(t-.25,0,.5),S.navnada,S.navnada);return}
  rek(f.t,x,y-(f.t==='kon'?(14+10*Math.sin(S.rot*3+f.a)):0),f.k*k,sx,t)}
function drawTorKol(){const p=S.p,a=torUhol(),z=kz(a),k=p.sk2?1:ks(a),t=p.sk2?0:clamp(.08-.16*z,0,.25);if(p.hide&&p.hk>.3){lit('plazi',4,p.x-14,p.y,false,k,t+.1);return}const [n,i]=torAnim();lit(n,i,p.x,p.y+3,p.face<0,k,t)}
function drawUviaz(){const a=SED.a+S.rot,u=clamp(K.ut/.5,0,1),z=kz(a),tx=kx(a)+34*Math.sign(z||1),ty=ky(a)+2,x=lerp(K.sx,tx,ease(u)),y=lerp(FL[0].y,ty,u)-Math.sin(u*Math.PI)*110,sm=S.fin>2,wob=u>=1&&!sm?Math.sin(S.t*24)*.035*(Math.sin(S.t*2.6)>0?1:.15):0,d=z>=0?-1:1;if(u>=1)tyc(x+(d<0?0:0),YS,y-150,ks(a),.2);kohutLit(x,y,d,'b',{nak:wob,am:u<1?1:0,faza:2,k:.86},clamp(.15-.25*z,0,.5)+(sm?.15:0));if(!sm)oci(x,y,d,'b',.4*(z>0?1:.3),.86)}
function drawUl(u,x,y,k=1,t=0){const i=ULO.indexOf(u),q=TAT['ulomok'+(i%3+1)];y+=-4+Math.sin(S.t*2+i)*2;svetlo(x,y-24,70,'150,190,255',(.42+.12*Math.sin(S.t*3+i))*(1-t));g.globalAlpha=1-t;g.drawImage(IMG.tien,q[0],q[1],q[2],q[3],x-q[2]/2*k,y-q[3]*k,q[2]*k,q[3]*k);g.globalAlpha=1}
function drawTien(){if(!(S.fin>3.2))return;const t=(S.fin-3.2)/4.2,u=clamp(t,0,1),e=u*u*(3-2*u),x=lerp(700,660,e)+Math.sin(S.t*2)*16,y=lerp(1020,150,e),k=lerp(.72,.34,e),al=clamp(u*6,0,1)*clamp((1-u)*6,0,1),d=TAT.dym;for(let i=0;i<16;i++){const f=(S.t*.5+i/16)%1,r=(50+120*f)*k,v=i*2.4;g.save();g.translate(x+Math.sin(v)*70*k-60*f*k,y+(60+300*f)*k);g.rotate(v+S.t*(i%2?.5:-.5));g.globalAlpha=al*.65*Math.min(1,f*5)*(1-f);g.drawImage(IMG.tien,d[0],d[1],d[2],d[3],-r,-r,2*r,2*r);g.restore()}const q=TAT.tien1;g.save();g.globalAlpha=al;g.translate(x,y);g.rotate(-.35+Math.sin(S.t*1.8)*.05);g.scale(k,k);for(let i=0;i<q[2];i+=8){const w=Math.min(8,q[2]-i),b=Math.max(0,1-i/330);g.drawImage(IMG.tien,q[0]+i,q[1],w,q[3],i-405,Math.sin(S.t*3.4+i*.022)*22*b*b-206,w+.5,q[3])}g.restore();g.globalAlpha=1;svetlo(x,y,190*k,'185,215,255',.28*al)}
function drawSmrt(){const d=S.death;if(!d||d.t>2)return;const u=ease(clamp(d.t/.45,0,1)),bx=K.x+K.dir*136*KK,by=K.y-330*KK;d.x=lerp(d.sx,bx,u);d.y=lerp(d.sy-210,by,u);const dr=clamp((d.t-.5)/.9,0,1);lit('hak',d.t*13%12,d.x,d.y+230,K.dir>0,.94,0,1,dr)}
function pil(t,x,y,f,c){g.font=f;g.textAlign='center';const w=g.measureText(t).width+34;g.fillStyle='rgba(10,8,20,.78)';g.beginPath();g.roundRect(x-w/2,y-25,w,38,19);g.fill();g.fillStyle=c;g.fillText(t,x,y+1)}
function hud(){const n=3;g.save();g.translate(VW,0);g.scale(UI,UI);g.fillStyle='rgba(10,8,20,.62)';g.beginPath();g.roundRect(-n*36-22,12,n*36+14,48,24);g.fill();const I=IMG.zivot,k=I.naturalWidth/2;for(let i=0;i<n;i++)g.drawImage(I,i<S.lives?0:k,0,k,I.naturalHeight,-14-n*36+i*36,16,38,38);
  g.fillStyle='rgba(10,8,20,.62)';g.beginPath();g.roundRect(-130,68,122,54,27);g.fill();const a=S.navnada?1:0;g.globalAlpha=S.hlava?1:.28;{const q=ATL.tor.stojan[0];g.drawImage(IMG.tor,q[0],q[1],q[2],52,-118,74,44,42)}g.globalAlpha=S.motyl?1:.28;motyl(-38,95,2.1);g.globalAlpha=1;if(a){g.fillStyle='#ffe3a3';g.font='700 22px "EB Garamond",serif';g.textAlign='center';g.fillText('✓',-68,102)}
  const u=TAT.ulomok2;g.fillStyle='rgba(10,8,20,.62)';g.beginPath();g.roundRect(-94,130,86,46,23);g.fill();g.drawImage(IMG.tien,u[0],u[1],u[2],u[3],-84,134,u[2]*38/u[3],38);g.font='600 22px "EB Garamond",serif';g.textAlign='left';g.fillStyle='#e6ecff';g.fillText(S.ul+'/6',-52,161);g.restore();
  const m=near();if(m){const x=clamp((S.p.x-S.cam)*S.Z,190,VW-190),y=Math.max(130,(S.p.y-S.p.jh-S.camY)*S.Z-235*S.Z);g.save();g.translate(x,y);g.scale(UI,UI);pil(m.lab,0,0,'600 21px "EB Garamond",serif','#ffe9b8');g.restore()}
  const q=S.msg;if(q){g.save();g.globalAlpha=clamp(Math.min(q.a*5,(q.d-q.a)*4),0,1);g.font='600 24px "EB Garamond",serif';const k=Math.min(UI,VW*.94/(g.measureText(q.t).width+40));g.translate(VW/2,VW<1150?330:58);g.scale(k,k);pil(q.t,0,0,'600 24px "EB Garamond",serif','#f3e9d2');g.restore()}}
function kamera(dt){const p=S.p;if(S.fin>3.4)S.Z=lerp(ZK,Math.min(ZK,VH/H),ease(clamp((S.fin-3.4)/3,0,1)));const vw=VW/S.Z,vh=VH/S.Z,tx=vw>=W?(W-vw)/2:clamp(p.x-vw/2,0,W-vw);const y=p.f===1&&!(K.f===0&&K.st!=='prec')?p.y-vh*.62:H;const ty=clamp(y,0,H-vh),k=S.snap?1:1-Math.exp(-dt*(S.fin?3:4.5));S.cam+=(tx-S.cam)*k;S.camY+=(ty-S.camY)*k;S.snap=0}
function render(){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#07050c';g.fillRect(0,0,VW,VH);if(nacit<OBR.length){g.fillStyle='#f3e9d2';g.font='600 30px "EB Garamond",serif';g.textAlign='center';g.fillText('Načítava sa '+Math.round(nacit/OBR.length*100)+' %',VW/2,VH/2);return}
  g.save();g.scale(S.Z,S.Z);g.translate(-S.cam,-S.camY);
  // susedné izby ešte nie sú, naznačí ich tmavý odraz haly
  for(const s of [-1,1]){g.save();g.translate(s<0?0:2*W,0);g.scale(-1,1);g.drawImage(IMG.hala,0,0);g.restore();const x0=s<0?0:W,l=g.createLinearGradient(x0,0,x0+s*420,0);l.addColorStop(0,'rgba(7,5,12,.55)');l.addColorStop(.5,'rgba(7,5,12,.93)');l.addColorStop(1,'rgba(7,5,12,1)');g.fillStyle=l;g.fillRect(s<0?-W:W,0,W,H)}
  g.drawImage(IMG.hala,0,0);g.drawImage(IMG.hala,68,716,1184,62,-30,HI-2,W+60,H-HI+6);{const l=g.createLinearGradient(0,HI-2,0,H);l.addColorStop(0,'rgba(8,4,8,.25)');l.addColorStop(1,'rgba(8,4,8,.85)');g.fillStyle=l;g.fillRect(-30,HI-2,W+60,H-HI+6)}svetlo(283,540,300,'255,160,70',.16*(1+.08*Math.sin(S.t*9)+.05*Math.sin(S.t*23)));
  const vp=S.p.paka?Math.sin(clamp(S.p.ber,0,1)*Math.PI):0;drawKolotoc();g.drawImage(IMG.hala,68,716,1184,66,68,716,1184,66);
  // zadné dvere zakryjú kohúta, kým nevojde
  rek('paka',PAKA.x,PAKA.y,.52,1,.12,S.fin?.55:-.1+vp*.6);{const r=IMG.rebrik;g.drawImage(r,0,40,100,560,REB.x-44,702,88,548)}
  drawStopa();for(const u of ULO){if(u.f!==2&&!u.z)drawUl(u,u.x,FL[u.f].y);else if(u.z){const e=(S.t-u.t)/.7;if(e<1)drawUl(u,u.px,u.py-e*150,1,e)}}
  const h=VECI[0];if(!h.z){svetlo(h.x,FL[1].y-34,80,'255,200,120',.34+.08*Math.sin(S.t*3));tien(h.x,FL[1].y+1,40,.5);hlava(h.x,FL[1].y+2,1)}
  const zad=K.al<.99;if(zad)drawKohut();for(const q of HID)drawUkryt(q);drawTorVolny();if(!zad)drawKohut();drawObrys();drawSmrt();drawTien();
  for(const q of S.hv){const a=1-q.t/q.l,r=q.r*(.6+.4*Math.sin(q.t*20));g.save();g.translate(q.x,q.y);g.rotate(q.t*4);g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,220,130,'+a+')';g.beginPath();for(let i=0;i<8;i++){const u=i*Math.PI/4,R=i%2?r*.38:r*1.5;g.lineTo(Math.cos(u)*R,Math.sin(u)*R)}g.fill();g.restore()}
  g.restore();const v=g.createRadialGradient(VW/2,VH/2,VH*.5,VW/2,VH/2,VW*.66);v.addColorStop(0,'rgba(3,3,8,0)');v.addColorStop(1,'rgba(3,3,8,.5)');g.fillStyle=v;g.fillRect(0,0,VW,VH);
  {const n=K.st==='spoz'?.55:K.st==='zbada'&&!K.cie||K.st==='honi'?.75:K.st==='pri'?.3:0;S.var=(S.var||0)+(n-(S.var||0))*.12;if(S.var>.01){const a=S.var*(.75+.25*Math.sin(S.t*8)),q=g.createRadialGradient(VW/2,VH/2,VH*.42,VW/2,VH/2,VW*.62);q.addColorStop(0,'rgba(255,120,30,0)');q.addColorStop(1,'rgba(255,120,30,'+a*.55+')');g.fillStyle=q;g.fillRect(0,0,VW,VH)}}
  if(S.uv){titul()}else if(!S.kon)hud();
  if(S.flash>0){g.fillStyle='rgba(6,8,20,'+ease(clamp(Math.min(1.3-S.flash,S.flash)/.5,0,1))+')';g.fillRect(0,0,VW,VH)}
  if(S.kon){const a=clamp(S.kon,0,1);g.fillStyle='rgba(6,6,14,'+.84*a+')';g.fillRect(0,0,VW,VH);g.globalAlpha=a;napis('Kolotoč stojí',['Tieň odniesol Elu ďalej, ku krajčírskemu domu.','Úlomky Mesiaca: '+S.ul+' zo 6'],S.kon>1.2?'▼ hrať znova':'');g.globalAlpha=1}}
function napis(h,R,d){const k=Math.min(UI,VW/760);g.save();g.translate(VW/2,VH/2);g.scale(k,k);g.textAlign='center';g.fillStyle='#ffe3a3';g.font='700 58px "EB Garamond",serif';g.fillText(h,0,-70);g.fillStyle='#f3e9d2';g.font='500 28px "EB Garamond",serif';R.forEach((t,i)=>g.fillText(t,0,-18+i*38));if(d)pil(d,0,-18+R.length*38+34,'600 25px "EB Garamond",serif','#ffe9b8');g.restore()}
function titul(){const a=clamp(S.uv*1.5,0,1);g.fillStyle='rgba(6,5,12,'+.76*a+')';g.fillRect(0,0,VW,VH);g.globalAlpha=a;napis('Kolotoč',['Koho chytí drevený kohút, ten zdrevenie.','Dokonči figúrku a nalákaj ho na kolotoč. Potom zabrzdi.'],MOB?'ťuknúť a začať':'▼ začať');g.globalAlpha=1}
function hudba(dt){if(!started)return;const k=1-Math.exp(-dt*3),to=(a,v)=>{a.volume=clamp(a.volume+((mute?0:v)-a.volume)*k,0,1)},ho=['honi','zbada','navn'].includes(K.st)||S.death;to(AU.mus,S.fin?.12:ho?.03:.26);to(AU.chase,ho&&!S.fin?.42:0);const d=Math.abs(K.x-S.p.x)+(K.f!==kF()?500:0);to(AU.paz,K.st==='pri'||K.mv&&K.al>0?clamp(.85-d/1500,.15,.8):0);AU.paz.playbackRate=ho?1.7:1}
function update(dt){S.t+=dt;pad();if(S.uv){S.uv+=dt;if(S.uv>.4&&(pressed.D||pressed.U)){S.uv=0;say('Kolotoč sa nezastaví, kým je kohút voľný.',4)}}else if(S.kon){S.kon+=dt;if(S.kon>1.2&&(pressed.D||pressed.U))start0()}
  else{if(S.fin){updFin(dt)}else if(S.death)updSmrt(dt);else updTor(dt);updKohut(dt);if(S.pov&&(S.pov-=dt)<=0&&!S.navnada)say('Mám hlavu aj motýlik. Teraz k figúrke na kolotoči.',3.6)}
  S.brz=Math.max(0,S.brz-dt);const co=S.fin?0:S.brz?.15:.4;S.om+=(co-S.om)*(1-Math.exp(-dt*(S.fin?1.6:2.4)));if(S.om<.004)S.om=0;S.rot+=S.om*dt;const p=S.p;if(p.f===2&&!p.sk2){p.x=kx(torUhol());p.y=ky(torUhol())}
  kamera(dt);S.safeT=Math.max(0,S.safeT-dt);S.flash=Math.max(0,S.flash-dt);if(S.msg&&(S.msg.a+=dt)>S.msg.d)S.msg=null;while(S.stopa.length&&S.t-S.stopa[0].t>15)S.stopa.shift();for(const q of S.hv){q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=60*dt}S.hv=S.hv.filter(q=>q.t<q.l);hudba(dt);for(const k in pressed)pressed[k]=false}
start0();let last=0;const L=window.HALA={S,keys,pressed,update,render,skryty,HID,VECI,SED,FIG,kx,kz,near,torUhol,uh,get K(){return K},VH:()=>VH,stop:false};
requestAnimationFrame(function loop(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;if(!L.stop){if(nacit>=OBR.length)update(dt);render()}requestAnimationFrame(loop)});
})();
