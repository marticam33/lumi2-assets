// LUMI 2 – úvodné menu: Tor, Ela a Fifo sa hrajú na lúke pri mesačnom svite.
// Hra je krátky príbeh s pevným poradím scénok (PLAN), ktorý sa dookola opakuje. Medzi scénkami stojí každý na svojom mieste (HOME).
// Každá postava má v scénke svoj zoznam krokov (go/pose/wait/…), pohyb medzi nimi je plynulý.
// Mesiac je obyčajný; keď sa otočí tvárou, usmeje sa a zasvieti, premení Tora na kostlivca. Tor sa zľakne, potom sa hrajú ďalej.
// Ťuknutie: Mesiac = otočí sa, Tor zamáva, Ela vyskočí od radosti, Fifo sa hrá.
{
const VW=1280,VH=720,TAU=Math.PI*2,V='?v=2612k',R=Math.random;
const img=n=>{const i=new Image();i.src='img/menu/'+n+'.webp'+V;return i};
const ok=i=>i.complete&&i.naturalWidth>0,clamp=(v,a,b)=>v<a?a:v>b?b:v,ease=u=>u*u*(3-2*u);
const BG=img('luka'),MIR=img('zrkadlo'),MIRX=910,MIRY=120,FG=img('trava');
// Hárky sú mriežky z Grokových videí (nastroje/menu-animacie.py): n = počet snímok, c = stĺpcov, step = dráha na snímku behu, b = päty nad spodkom, m = mierka
const S=(n,step)=>({n,c:12,step,b:12,m:1/1.1});
const SH={'tor-beh':S(60,2.7),'tor-lak':S(73),'tor-smiech':S(73),'kost-beh':S(60,2.7),'kost-lak':S(121),'ela-beh':S(69,1.9),'ela-smiech':S(113),'burka-beh':S(72,2.9),'burka-hra':S(121)};
for(const n in SH)SH[n].i=img(n);
const snd={};let vol=0;function play(n,v){if(!v)return;const a=snd[n]||(snd[n]=new Audio('snd/'+n+'.mp3?v=2612t'));a.volume=Math.min(1,v);try{a.currentTime=0}catch(e){}a.play().catch(()=>{})}
function glow(g,x,y,r,c,a){if(a<=0)return;const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba('+c+','+a+')');q.addColorStop(1,'rgba('+c+',0)');g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}

/* ---------- lúka ako plocha s hĺbkou: x doprava, z k divákovi (0 = kopec, DZ = popredie) ---------- */
const DZ=330,XA=425,XB=1215,KY=z=>508+180*z/DZ,KK=z=>.62+.38*z/DZ,MX=1035,MZ=82,MR=118;
const act=(x,z,v,h)=>({x,z,vx:0,vz:0,v,h,s:0,f:1,turn:-1e9,pose:null,mv:0,stT:-1e9,pv:null,fr:null,ft:0,lift:0,idle:0,q:[],w:0,sv:0});
const A={tor:act(645,175,150,190),ela:act(462,185,140,134),burka:act(828,190,172,104)};
const ids=Object.keys(A);let kost=0,morph=-1e9,last=0,parts=[];
// pohyby: zoznam [hárok, [od,do], trvanie]; postava pri nich stojí na mieste. F() počíta trvanie podľa 24 snímok za sekundu
const F=(sh,a,b,r=1)=>[sh,[a,b],Math.max(60,Math.abs(b-a)/24*1000/r)];
const seq={};function pose(id,list,t){seq[id]={list,i:-1,next:t};stepPose(id,t)}
function stepPose(id,t){const q=seq[id];while(q&&t>=q.next){q.i++;const p=q.list[q.i];if(!p){delete seq[id];A[id].pose=null;A[id].stT=t-9e3;return}A[id].pose=p;A[id].pt=q.next;q.next+=p[2]}}
// Tor zamáva a smeje sa; Ela sa chichoce do dlane a len raz za čas vyskočí od radosti; Fifo sa prikrčí k hre, vrtí chvostom a sadne si
const wave=()=>[F('tor-smiech',71,63,1.2),F('tor-smiech',24,60,1.1),F('tor-smiech',62,71,1.2)];
const bones=()=>[F('kost-lak',18,36,1.1),F('kost-lak',36,42,.5),F('kost-lak',36,18,1.1)];
const giggles=()=>[F('ela-smiech',13,25,1.3),F('ela-smiech',33,51,1.1),F('ela-smiech',51,36,1.1),F('ela-smiech',25,13,1.3)];
const hopEla=()=>{return[F('ela-smiech',13,25,1.3),F('ela-smiech',57,98,1.05)]};
const bow=()=>[F('burka-hra',14,64,1.15),F('burka-hra',28,12,1.2)],sit=()=>[F('burka-hra',92,120),F('burka-hra',120,106)];
const torJoy=()=>kost?bones():wave();
const TAP={tor:torJoy,ela:hopEla,burka:bow};
const giggle=(id,k)=>{if(id==='burka')bark(k);else play(id==='tor'&&kost?'rattle':'h-chichot',vol*(k||.2))};
// Fifo zabreše dvakrát za sebou, ale nie príliš často; Ela šepká
let barkT=-1e9,sayT=-1e9;const bark=k=>{if(last-barkT<3500)return;barkT=last;play('bark',vol*(k||.2))};
// hlasy sa neprekrývajú a tá istá veta sa neopakuje často
const said={};const say=(n,gap=16000)=>{if(gap&&(last-sayT<3200||last-(said[n]||-1e9)<gap))return;sayT=said[n]=last;play(n,vol*(n[0]==='t'?.6:.55))};
function face(id,dx,t){const a=A[id],d=dx<0?-1:1;if(d!==a.f&&t-a.turn>560){a.f=d;a.turn=t}}
/* ---------- scénky ---------- */
// kroky: ['go',x,z,rýchlosť] (x,z môžu byť funkcie), ['do',pózy], ['wait',ms], ['face',kam], ['sync'], ['run',fn]
const others=id=>ids.filter(i=>i!==id),val=v=>typeof v==='function'?v():v;
let beat=null,synced={};
const star=(x,z)=>{for(let i=0;i<9;i++)parts.push({x:x+(R()-.5)*50,y:KY(z)-(60+R()*80)*KK(z),vx:(R()-.5)*.08,vy:-.03-R()*.05,t:last,l:600+R()*500,r:1.4+R()*1.6,c:'255,226,140'})};
// svoje miesta: Ela vľavo, Tor v strede, Fifo vpravo; okolo nich vedie jedna trasa, zadnou stranou doprava a prednou doľava
const HOME={ela:[462,185],tor:[645,175],burka:[828,190]},BACK=38,FRONT=316,XL=440,XR=905;
const home=(i,v=.8)=>['go',HOME[i][0],HOME[i][1],v];
// každá scénka začína tým, že sú všetci na svojom mieste
const all=f=>Object.fromEntries(ids.map(i=>[i,[home(i),['face',i==='burka'?0:VW],['sync'],...f[i],['sync2']]]));
const BEATS={
  // 1. a 5. naháňačka: beží Ela, za ňou Tor (alebo kostlivec), posledný Fifo; jedno kolo a na konci Tor Elu chytí
  chyt(){return all({
    ela:[['run',()=>say('ela-chyt-ma',0)],['do',giggles],['go',560,BACK,1.1],['go',745,BACK,1.1],['mark','tor'],['go',XR-20,BACK+25,1.1],['go',XR,170,1.1],['go',XR-60,FRONT-10,1.1],['go',640,FRONT,1.1],['go',520,FRONT-40,1],home('ela',.9),['face',VW],['mark','stoji'],['until','chyteny'],['do',giggles]],
    tor:[['wait',900],['face',0],['until','tor'],['face',VW],['run',()=>kost?play('rattle',vol*.3):say('tor-ela',0)],['go',730,BACK+20,1.02],['go',XR-20,BACK+30,1.02],['go',XR,170,1.02],['go',XR-60,FRONT-10,1.02],['go',745,FRONT,1.02],['mark','burka'],['go',680,FRONT,1.02],['until','stoji'],['go',595,215,.9],['face',0],['run',()=>{star(A.ela.x+40,A.ela.z);giggle('ela')}],['mark','chyteny'],['do',torJoy],home('tor',.6),['face',VW]],
    burka:[['until','burka'],['run',()=>bark(.2)],['face',VW],['go',XR-20,235,.9],['go',XR-70,FRONT-10,.9],['go',735,FRONT-5,.85],['face',0],['until','chyteny'],['do',bow],home('burka',.7),['face',0]]})},
  // 2. schovávačka: Ela sa schová, Tor čaká otočený, potom ju volá; Ela zašepká a Tor ju nájde
  schovka(){return all({
    ela:[['go',560,BACK,1.1],['go',MX-150,BACK,1.1],['go',MX-6,12,1],['face',0],['mark','skryta'],['until','vola'],['wait',2300],['run',()=>say('ela-tu-som',0)],['wait',2700],['mark','ozvala'],['until','hlada'],['go',MX-128,20,.75],['face',0],['run',()=>giggle('ela')],['mark','nasiel'],['wait',900],['go',700,BACK,1],['mark','domov'],home('ela',1),['face',VW]],
    tor:[['face',0],['until','skryta'],['wait',500],['face',VW],['wait',400],['run',()=>say('tor-ela',0)],['mark','vola'],['wait',1300],['face',0],['wait',900],['face',VW],['until','ozvala'],['go',790,95,.95],['mark','hlada'],['until','nasiel'],['do',torJoy],['until','domov'],home('tor'),['face',VW]],
    burka:[['do',sit],['until','ozvala'],['run',()=>bark(.2)],['until','domov'],['face',0]]})},
  // 3. Fifo je na rade: obehne Tora a uteká doprava, za ňou Tor a posledná Ela; Tor ho dobehne pred zrkadlom
  burka(){return all({
    burka:[['run',()=>bark(.2)],['do',bow],['go',740,FRONT-5,.95],['go',600,FRONT-10,.95],['go',553,175,.95],['go',600,BACK+5,.95],['go',720,BACK,.95],['mark','tor'],['go',XR-20,BACK+40,.95],['go',XR,200,.95],['go',XR-50,FRONT-30,.9],['face',0],['mark','stoji'],['until','chyteny'],['do',sit],home('burka',.6),['face',0]],
    tor:[['wait',2600],['face',0],['wait',1500],['face',VW],['until','tor'],['run',()=>say('tor-burka',0)],['wait',250],['go',735,70,1],['mark','ela'],['go',790,150,1],['until','stoji'],['go',735,240,.9],['face',VW],['run',()=>{star(A.burka.x-40,A.burka.z);bark(.2)}],['mark','chyteny'],['do',torJoy],home('tor',.8),['face',VW]],
    ela:[['until','ela'],['run',()=>giggle('ela')],['go',540,BACK+50,1],['go',600,150,.9],['face',VW],['until','chyteny'],['do',giggles],home('ela',.8),['face',VW]]})},
  // 4. všetci pozerajú na Mesiac, ten sa otočí, usmeje a premení Tora
  mesiac(){const w=()=>[['face',VW],['run',()=>{if(!kost)moon.want=true}],['wait',kost?300:6500]];return all({ela:w(),tor:w(),burka:[['wait',kost?300:6500]]})},
  // 6. Mesiac sa odvráti, kostlivec je zase Tor a všetci sa tešia
  spat(){const k=kost;return all({ela:[['run',()=>{if(kost)moon.want=true}],['wait',k?3300:300],['do',hopEla]],tor:[['wait',k?6200:300]],burka:[['wait',k?3500:300],['do',bow]]})}};
const PLAN=['chyt','schovka','burka','mesiac','chyt','spat'];let plan=0;
function start(name,t){beat=name;synced={};const q=BEATS[name]();for(const i of ids){A[i].q=q[i]||[];A[i].w=0;A[i].st=t}}
function stop(){beat=null;for(const i of ids){A[i].q=[];A[i].w=0;delete seq[i];A[i].pose=null}}
const crowd=(id,d)=>others(id).find(o=>Math.abs(A[id].x-A[o].x)<d&&Math.abs(A[id].z-A[o].z)<130);
// poodíde od druhého na tú stranu, kde je viac miesta
const leave=(id,o)=>{const a=A[id],b=A[o];if(!a.away)a.away=(a.x<b.x?a.x>XA+90:a.x>XB-90)?-1:1;return[clamp(a.x+a.away*120,XA,XB),clamp(a.z+(a.z<b.z?-40:40),0,DZ),a.v*.8]};
// vykoná okamžité kroky a vráti cieľ pohybu [x,z,rýchlosť], alebo null keď postava stojí
function step(id,t){const a=A[id];for(let guard=0;guard<12;guard++){const c=a.q[0];if(!c||a.pose)return null;const next=()=>{a.q.shift();a.w=0;a.st=t},k=c[0];if(!a.w){a.w=1;a.st=t}
    if(k==='go'){const x=clamp(val(c[1]),XA,XB),z=clamp(val(c[2]),0,DZ),d=Math.hypot(x-a.x,z-a.z),more=a.q[1]&&a.q[1][0]==='go';if(d<(more?46:13)||t-a.st>9000){next();continue}
      return[x,z,a.v*c[3]*(more?1:clamp(d/80,.45,1))]}
    if(k==='do'&&t-a.turn<420)return null;
    if(k==='do'){next();pose(id,c[1](),t);return null}
    if(k==='face'){face(id,(val(c[1])-a.x)||a.f,t);next();continue}
    if(k==='wait'){if(t-a.st<c[1])return null;next();continue}
    if(k==='mark'){synced[c[1]]=1;next();continue}
    if(k==='until'){if(!synced[c[1]]&&t-a.st<16000){return null}next();continue}
    if(k==='run'){c[1]();next();continue}
    if(k==='sync'||k==='sync2'){if(a.w===1){a.w=2;synced[k]=(synced[k]||0)+1}if(synced[k]<3&&t-a.st<16000)return null;next();continue}
    next()}return null}
function sim(t,dt){const ds=dt/1000;
  if(!shock&&ids.every(i=>!A[i].q.length&&!A[i].pose))start(PLAN[plan++%PLAN.length],t);
  for(const id of ids){if(seq[id])stepPose(id,t);const a=A[id];let wx=0,wz=0,sp=0;let g=shock?null:step(id,t);
    // keď sa Mesiac usmeje, Ela a Fifo od Tora cúvnu, aby bola premena dobre viditeľná
    if(id!=='tor'&&!kost&&!a.pose&&!(a.z<50&&Math.abs(a.x-MX)<150)&&(moon.ph==='calm'||moon.ph==='smile'||moon.ph==='shine')&&Math.abs(a.x-A.tor.x)<130)g=leave(id,'tor');
    if(!g)a.away=0;
    if(g){const dx=g[0]-a.x,dz=g[1]-a.z,d=Math.hypot(dx,dz)||1;wx=dx/d;wz=dz/d;sp=g[2];
      // jemné rozostupy, aby sa nezrážali
      for(const o of ids)if(o!==id){const ex=a.x-A[o].x,ez=(a.z-A[o].z)*1.2,e=Math.hypot(ex,ez)||1;if(e<95&&d>60){wx+=ex/e*(1-e/95)*.6;wz+=ez/e*(1-e/95)*.6}}
      // cez zrkadlo sa neprechádza, obieha sa vpredu alebo vzadu
      if(a.z<MZ+34!==g[1]<MZ+34||Math.abs(a.z-MZ)<34)if(Math.abs(a.x-MX)<MR+26&&Math.abs(g[0]-MX)<MR+90){const back=a.z<MZ;wz=back?-.6:.6;wx=Math.sign(a.x-MX||1)*.9}
      const w=Math.hypot(wx,wz)||1;wx/=w;wz/=w}
    const k=1-Math.exp(-dt/(sp?240:130));a.vx+=(wx*sp-a.vx)*k;a.vz+=(wz*sp-a.vz)*k;
    const K=KK(a.z),oz=a.z;a.x=clamp(a.x+a.vx*K*ds,XA,XB);a.z=clamp(a.z+a.vz*ds,0,DZ);
    // päta zrkadla je pevná
    if(Math.abs(a.x-MX)<MR&&Math.abs(a.z-MZ)<30)a.z=oz<=MZ?MZ-30:MZ+30;
    a.sv=Math.hypot(a.vx,a.vz);a.s+=a.sv*ds;if(g&&Math.abs(a.vx)>40)face(id,a.vx,t)}
  if(shock&&t>shock.t+500)for(const id of['ela','burka'])if(!A[id].pose)face(id,A.tor.x-A[id].x,t)}

/* ---------- Mesiac: guľa s textúrou, otáča sa plynulo ---------- */
const moon={x:822,y:146,r:88,ph:'plain',t:0,a:180,sm:0,sh:0,want:false},TX=[img('mesiac-tvar'),img('mesiac-usmev')];let TD=null,TW=0,TH=0,shock=null;
const mc=document.createElement('canvas'),MS=196;mc.width=mc.height=MS;const mg=mc.getContext('2d'),MI=mg.createImageData(MS,MS);const TINT=[1.12,1.15,1.25];let LAT=null,key='';
function moonTex(){if(TD||!ok(TX[0])||!ok(TX[1]))return!!TD;TW=TX[0].naturalWidth;TH=TX[0].naturalHeight;TD=TX.map(i=>{const c=document.createElement('canvas');c.width=TW;c.height=TH;const q=c.getContext('2d',{willReadFrequently:true});q.drawImage(i,0,0);return q.getImageData(0,0,TW,TH).data});
  LAT=[];const r=MS/2-1;for(let y=0;y<MS;y++)for(let x=0;x<MS;x++){const X=(x+.5-MS/2)/r,Y=(y+.5-MS/2)/r,d=Math.hypot(X,Y);if(d>1.012)continue;const q=Math.min(1,d),Z=Math.sqrt(Math.max(0,1-q*q));
    LAT.push([(y*MS+x)*4,Math.atan2(X,Math.max(Z,1e-4))/TAU*TW,(Math.asin(clamp(Y,-1,1))/Math.PI+.5)*TH-.5,.60+.46*Math.pow(Z,.45),clamp((1.004-d)*r*.9,0,1)*255])}return true}
function moonPaint(){const k=moon.a.toFixed(2)+'|'+moon.sm.toFixed(3);if(k===key)return;key=k;const D=MI.data,A0=TD[0],A1=TD[1],off=TW/2*0+((moon.a/360)*TW),m=moon.sm;
  for(let j=0;j<LAT.length;j++){const l=LAT[j];let u=(l[1]+off)%TW;if(u<0)u+=TW;const v=clamp(l[2],0,TH-1.001),x0=u|0,y0=v|0,fx=u-x0,fy=v-y0,x1=(x0+1)%TW,a=(y0*TW+x0)*4,b=(y0*TW+x1)*4,c=a+TW*4,d=b+TW*4,w0=(1-fx)*(1-fy),w1=fx*(1-fy),w2=(1-fx)*fy,w3=fx*fy,o=l[0];
    for(let q=0;q<3;q++){let p=A0[a+q]*w0+A0[b+q]*w1+A0[c+q]*w2+A0[d+q]*w3;if(m>0)p+=(A1[a+q]*w0+A1[b+q]*w1+A1[c+q]*w2+A1[d+q]*w3-p)*m;D[o+q]=p*l[3]*TINT[q]}D[o+3]=l[4]}
  mg.putImageData(MI,0,0)}
// fázy: obyčajný → otáča sa → pokojná tvár → úsmev → svieti a premení Tora → drží → vážna tvár → odvráti sa
const PH={plain:20000,in:3200,calm:500,smile:900,shine:1500,hold:24000,sober:700,out:3200},NX={plain:'in',in:'calm',calm:'smile',smile:'shine',shine:'hold',hold:'sober',sober:'out',out:'plain'};
function moonStep(t,dt){if(!moon.t){moon.t=t;moon.len=16000}
  const el=t-moon.t,L=moon.len||PH[moon.ph],u=clamp(el/L,0,1),p=moon.ph;
  if(p==='in')moon.a=180+180*ease(u);else if(p==='out')moon.a=360+180*ease(u);else if(p==='plain')moon.a=180;
  if(p==='smile')moon.sm=ease(u);if(p==='sober')moon.sm=1-ease(u);
  moon.sh=p==='shine'?Math.sin(Math.PI*u):0;
  if(p==='shine'&&u>.12&&!shock&&!kost){stop();shock={t,done:false};pose('tor',[F('tor-lak',34,56,1.1),F('tor-lak',56,72,.6)],t)}
  if(p==='shine'&&u>.52&&shock&&!shock.done){shock.done=true;change(1,t);
    // zľakne sa sám seba: pozrie si na ruky, zosmutnie a skloní hlavu, nesmeje sa (marti 31. 12.); Ela si zakryje ústa
    pose('tor',[F('kost-lak',18,42),F('kost-lak',45,54,.7),F('kost-lak',69,84,.6),F('kost-lak',84,72,.6),F('kost-lak',24,18,.5)],t);pose('ela',[F('ela-smiech',13,25,1.3),F('ela-smiech',33,48),F('ela-smiech',48,54,.25),F('ela-smiech',54,36),F('ela-smiech',25,13)],t);pose('burka',[F('burka-hra',92,120),F('burka-hra',120,106,.6)],t);bark(.2);play('rattle',vol*.4)}
  if(shock&&shock.done&&t-shock.t>5300){shock=null}
  if(p==='out'&&u>.62&&kost&&!(crowd('tor',120)&&u<.98)){change(0,t);pose('tor',wave(),t);giggle('ela',.25)}
  // v pokoji ho otáča príbeh alebo ťuknutie, nie časovač
  if((el>=L&&p!=='plain'&&p!=='hold')||(moon.want&&(p==='plain'||p==='hold')&&!shock)){moon.want=false;moon.ph=NX[p];moon.t=t;moon.len=0;if(moon.ph==='in'||moon.ph==='out')play('mirror',vol*.3)}}
function change(k,t){kost=k;morph=t;const p=A.tor,y=KY(p.z)-100*KK(p.z);for(let i=0;i<30;i++){const a=R()*TAU,v=.02+R()*.1;parts.push({x:p.x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-.03,t,l:700+R()*700,r:1.5+R()*2.4,c:'205,225,255'})}}
function drawMoon(g,t){const f=.2+.03*Math.sin(t/900)+moon.sh*.35;g.save();g.globalCompositeOperation='lighter';glow(g,moon.x,moon.y,250+moon.sh*90,'150,180,255',f);g.restore();
  if(moonTex()){moonPaint();g.save();g.imageSmoothingQuality='high';g.drawImage(mc,moon.x-moon.r,moon.y-moon.r,moon.r*2,moon.r*2);g.restore();if(moon.sh){g.save();g.globalCompositeOperation='lighter';glow(g,moon.x,moon.y,moon.r*1.25,'190,212,255',moon.sh*.42);g.restore()}}}
const bc=document.createElement('canvas');bc.width=320;bc.height=180;const bg=bc.getContext('2d');
function beam(g){if(moon.sh<=.01)return;const p=A.tor,k=KK(p.z),y=KY(p.z)-92*k,q=.25;
  // lúč sa kreslí zmenšený a rozmazaný zväčšením, takže má mäkké okraje
  bg.globalCompositeOperation='copy';bg.fillStyle='rgba(0,0,0,0)';bg.fillRect(0,0,320,180);bg.globalCompositeOperation='lighter';const n=Math.atan2(y-moon.y,p.x-moon.x)+Math.PI/2,c=Math.cos(n),s=Math.sin(n);
  for(let i=1;i<=10;i++){const m=(4+i*7)*q,r=(16+i*11)*k*q,gr=bg.createLinearGradient(moon.x*q,moon.y*q,p.x*q,(y+95*k)*q);gr.addColorStop(0,'rgba(200,220,255,0)');gr.addColorStop(.3,'rgba(200,220,255,'+moon.sh*.05+')');gr.addColorStop(.85,'rgba(200,220,255,'+moon.sh*.045+')');gr.addColorStop(1,'rgba(200,220,255,0)');bg.fillStyle=gr;
    const ex=(p.x+(p.x-moon.x)*.2)*q,ey=(y+(y-moon.y)*.2)*q;bg.beginPath();bg.moveTo(moon.x*q+c*m,moon.y*q+s*m);bg.lineTo(ex+c*r,ey+s*r);bg.lineTo(ex-c*r,ey-s*r);bg.lineTo(moon.x*q-c*m,moon.y*q-s*m);bg.fill()}
  g.save();g.globalCompositeOperation='lighter';g.imageSmoothingQuality='high';g.drawImage(bc,0,0,VW,VH);g.restore()}

/* ---------- kreslenie postáv ---------- */
// pás trávy, ktorý prekryje chodidlá: steblá vystrihnuté priamo z maľby lúky
const blade=document.createElement('canvas');blade.width=200;blade.height=34;{const q=blade.getContext('2d');q.fillStyle='#000';for(let i=0;i<120;i++){const x=12+R()*176,e=1-Math.pow(Math.abs(x-100)/100,3),h=(8+R()*15)*e,l=(R()-.5)*9;q.beginPath();q.moveTo(x-2,34);q.quadraticCurveTo(x,34-h*.6,x+l,34-h);q.quadraticCurveTo(x+1.5,34-h*.5,x+2.5,34);q.fill()}}
const tuft=document.createElement('canvas');tuft.width=200;tuft.height=34;const tg=tuft.getContext('2d');
function grass(g,x,y,k){const w=200*k,h=34*k,sx=x-w/2,sy=Math.min(VH-h,y-h+9*k),a=Math.max(0,sx),b=Math.min(VW,sx+w);if(b-a<4)return;
  tg.globalCompositeOperation='copy';const B=BG.naturalWidth/VW;tg.drawImage(BG,a*B,sy*B,(b-a)*B,h*B,(a-sx)/k,0,(b-a)/k,34);tg.globalCompositeOperation='destination-in';tg.drawImage(blade,0,0);g.drawImage(tuft,sx,sy,w,h)}
function spr(g,name,f,x,y,k,d,alpha){const q=SH[name];if(!ok(q.i)||alpha<=0)return;const w=q.i.naturalWidth/q.c,h=q.i.naturalHeight/Math.ceil(q.n/q.c);f=clamp(f,0,q.n-1);g.save();g.globalAlpha=alpha;g.translate(x,y);k*=q.m;g.scale(d*k,k);g.drawImage(q.i,f%q.c*w,(f/q.c|0)*h,w,h,-w/2,-h+q.b,w,h);g.restore()}
const run=(name,s)=>{const q=SH[name];return Math.floor(s/q.step)%q.n},pong=(t,a,b,ms)=>{const n=b-a,u=Math.floor(t/ms)%(2*n);return a+(u<n?u:2*n-u)};
// st = státie (od, do, ms na snímku), stop = zabrzdenie z behu, turn = otočka cez pohľad na nás
// kostlivec v pokoji: snímky 99–120 majú otvorenú čeľusť a vyzerajú ako smiech, preto stojí v 16–20
const ANI={tor:{beh:'tor-beh',st:['tor-lak',20,33,85],stop:['tor-lak',4,20],turn:['tor-smiech',70,63]},kost:{beh:'kost-beh',st:['kost-lak',16,20,220],stop:['kost-lak',3,16],turn:['kost-lak',12,20]},
  ela:{beh:'ela-beh',st:['ela-smiech',12,16,150],stop:['ela-smiech',1,12],turn:['ela-smiech',14,25]},burka:{beh:'burka-beh',st:['burka-hra',107,120,60],stop:['burka-hra',94,107],turn:['burka-hra',95,90]}};
// vyberie [hárok, snímka, smer] pre túto chvíľu
function frame(id,t,kst){const a=A[id],w=ANI[id==='tor'&&kst?'kost':id];
  const tu=(t-a.turn)/420;if(tu<1){const [sh,p,q]=w.turn,u=1-Math.abs(tu*2-1);return[sh,Math.round(p+(q-p)*u),tu<.5?-a.f:a.f]}
  if(a.pose){let [sh,f,d]=a.pose;if(id==='tor'&&(sh[0]==='k')!==!!kst)return kst?['kost-lak',18,a.f]:['tor-lak',72,a.f];const u=clamp((t-a.pt)/d,0,1);return[sh,Math.round(f[0]+(f[1]-f[0])*u),a.f]}
  const mv=a.sv>=(a.mv?26:40);if(mv!==!!a.mv){a.mv=mv;a.stT=t}
  if(!mv){const [sh,p,q]=w.stop,u=(t-(a.stT||0))/(Math.abs(q-p)/24*1000);if(u<1)return[sh,Math.round(p+(q-p)*u),a.f];return[w.st[0],pong(t,w.st[1],w.st[2],w.st[3]),a.f]}
  return[w.beh,run(w.beh,a.s),a.f]}
// keď sa pohyb zmení skokom, predošlá snímka sa krátko rozplynie do novej
function body(g,id,t,x,y,k,kst,al){const a=A[id],c=frame(id,t,kst),p=a.pv;
  if(al>=1){if(p&&(p[0]!==c[0]||(Math.abs(p[1]-c[1])>6&&!c[0].endsWith('beh')))&&!(a.fr&&t-a.ft<60)){a.fr=p;a.ft=t}a.pv=c}else a.fr=a.pv=null;
  spr(g,c[0],c[1],x,y,k,c[2],al);
  if(a.fr){const u=(t-a.ft)/(a.fr[0].startsWith('kost')?60:130);if(u<1)spr(g,a.fr[0],a.fr[1],x,y,k,a.fr[2],1-ease(u));else a.fr=null}}
function actor(g,id,t){const a=A[id],k=KK(a.z),x=a.x,y=KY(a.z);
  a.lift=0;const w=(id==='tor'?46:id==='ela'?34:48)*k;
  g.fillStyle='rgba(2,4,14,.42)';g.beginPath();g.ellipse(x,y+1,w,8*k,0,0,TAU);g.fill();
  if(id==='ela'){g.save();g.globalCompositeOperation='lighter';glow(g,x,y-a.lift-68*k,105*k,'110,165,255',.3+.05*Math.sin(t/500));g.restore()}
  if(id==='tor'){const m=clamp((t-morph)/650,0,1);body(g,id,t,x,y-a.lift,k,kost,m);if(m<1)body(g,id,t,x,y-a.lift,k,!kost,1-m);
    const fl=Math.max(m<1?Math.sin(Math.PI*Math.min(1,.3+m*.7)):0,moon.sh*.45);if(fl>0){g.save();g.globalCompositeOperation='lighter';glow(g,x,y-100*k-a.lift,112*k,'185,215,255',.8*fl);g.restore()}}
  else body(g,id,t,x,y-a.lift,k,0,1);
  if(a.lift<14*k)grass(g,x,y+6*k,k)}
const flies=Array.from({length:26},()=>({x:R()*VW,y:470+R()*220,p:R()*9,s:.4+R()*.8}));
window.LUKA={
  ticho(){for(const k in snd)snd[k].pause()},
  draw(g,t,lite,v){vol=v||0;const dt=last?Math.min(50,t-last):0;last=t;
    moonStep(t,dt);sim(t,dt);
    if(ok(BG))g.drawImage(BG,0,0,VW,VH);else{g.fillStyle='#0b0d24';g.fillRect(0,0,VW,VH)}
    drawMoon(g,t);
    let m=false;const mir=()=>{m=true;if(ok(MIR))g.drawImage(MIR,MIRX,MIRY,250,455)};
    for(const id of ids.slice().sort((a,b)=>A[a].z-A[b].z)){if(!m&&A[id].z>MZ)mir();actor(g,id,t)}if(!m)mir();
    beam(g);if(ok(FG))g.drawImage(FG,Math.sin(t/2600)*4-8,VH-92,VW+16,144);
    g.save();g.globalCompositeOperation='lighter';
    parts=parts.filter(p=>t-p.t<p.l);for(const p of parts){const e=t-p.t;glow(g,p.x+p.vx*e,p.y+p.vy*e+e*e*.00004,p.r*4,p.c,(1-e/p.l)*.9)}
    if(!lite)for(const f of flies){const x=(f.x+Math.sin(t/2300*f.s+f.p)*40+VW)%VW,y=f.y+Math.sin(t/1500*f.s+f.p*2)*18,a=.2+.6*Math.max(0,Math.sin(t/500+f.p*5));glow(g,x,y,8,'255,225,130',a)}
    g.restore()},
  tap(x,y){const t=last;if(Math.hypot(x-moon.x,y-moon.y)<moon.r+8){moon.want=true;return true}
    for(const id of ids.slice().sort((a,b)=>A[b].z-A[a].z)){const a=A[id],k=KK(a.z),py=KY(a.z);
      if(Math.abs(x-a.x)<Math.max(32,55*k)&&y>py-a.h*k-14&&y<py+16){if(!a.pose&&!shock){pose(id,TAP[id](),t);play(id==='burka'?'bark':id==='ela'?'h-chichot':kost?'rattle':'h-chichot',vol*.5)}return true}}
    return false},
  state:()=>({kost,beat,plan,ph:moon.ph,shock:!!shock,a:moon.a,p:Object.fromEntries(ids.map(i=>[i,{x:A[i].x,y:KY(A[i].z),z:A[i].z,k:KK(A[i].z),v:A[i].sv,pose:A[i].pose&&A[i].pose.join()}]))})
};
}
