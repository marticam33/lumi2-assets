// LUMI 2 – úvodné menu: Tor, Ela a Búrka sa hrajú na lúke pri mesačnom svite.
// Hra sa skladá z krátkych scénok (BEATS): dráždenie s úhybom, schovka za zrkadlom, spoločný beh, Búrkino kolečko, chytenie.
// Každá postava má v scénke svoj zoznam krokov (go/pose/wait/…), pohyb medzi nimi je plynulý.
// Mesiac je obyčajný; keď sa otočí tvárou, usmeje sa a zasvieti, premení Tora na kostlivca. Tor sa zľakne, potom sa hrajú ďalej.
// Ťuknutie: Mesiac = otočí sa, Tor/Ela/Búrka = vyskočí.
{
const VW=1280,VH=720,TAU=Math.PI*2,V='?v=2612h',R=Math.random;
const img=n=>{const i=new Image();i.src='img/menu/'+n+'.webp'+V;return i};
const ok=i=>i.complete&&i.naturalWidth>0,clamp=(v,a,b)=>v<a?a:v>b?b:v,ease=u=>u*u*(3-2*u);
const BG=img('luka'),MIR=img('zrkadlo'),MIRX=910,MIRY=120,FG=img('trava');
// n = počet snímok, step = koľko px dráhy (pri mierke 1) je jedna snímka behu, b = päty nad spodkom pásu
const SH={'tor-beh':{n:48,step:5.6,b:5},'tor-stoj':{n:32,b:5},'tor-lak':{n:10,b:5},'tor-skok':{n:21,b:5,m:1.22},'kost-beh':{n:32,step:5.6,b:5},'kost-stoj':{n:18,b:5,m:.95},'kost-skok':{n:21,b:5},
  'ela-beh':{n:32,step:4.3,b:3.5},'ela-stoj':{n:24,b:3.5},'ela-skok':{n:21,b:3.5},'ela-poz':{n:9,b:5},'burka-beh':{n:32,step:7.6,b:3},'burka-poz':{n:2,b:5}};
for(const n in SH)SH[n].i=img(n);
const snd={};let vol=0;function play(n,v){if(!v)return;const a=snd[n]||(snd[n]=new Audio('snd/'+n+'.mp3'));a.volume=Math.min(1,v);try{a.currentTime=0}catch(e){}a.play().catch(()=>{})}
function glow(g,x,y,r,c,a){if(a<=0)return;const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba('+c+','+a+')');q.addColorStop(1,'rgba('+c+',0)');g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}

/* ---------- lúka ako plocha s hĺbkou: x doprava, z k divákovi (0 = kopec, DZ = popredie) ---------- */
const DZ=330,XA=425,XB=1215,KY=z=>508+180*z/DZ,KK=z=>.62+.38*z/DZ,MX=1035,MZ=82,MR=118;
const act=(x,z,v,h)=>({x,z,vx:0,vz:0,v,h,s:0,f:1,turn:-1e9,pose:null,hop:-1e9,hh:0,lift:0,idle:0,q:[],w:0,sv:0});
const A={tor:act(560,250,150,190),ela:act(700,190,140,134),burka:act(470,170,172,104)};
const ids=Object.keys(A);let it='tor',kost=0,morph=-1e9,last=0,parts=[];
// pohyby: zoznam [hárok, snímka alebo [od,do], trvanie, výška poskoku]; postava pri nich stojí na mieste
const seq={};function pose(id,list,t){seq[id]={list,i:-1,next:t};stepPose(id,t)}
function stepPose(id,t){const q=seq[id];while(q&&t>=q.next){q.i++;const p=q.list[q.i];if(!p){delete seq[id];A[id].pose=null;return}A[id].pose=p;A[id].pt=q.next;if(p[3]){A[id].hop=q.next+p[2]*.3;A[id].hh=p[3];A[id].hd=p[2]*.42}q.next+=p[2]}}
const SK={tor:()=>kost?['kost-skok',[0,20],900]:['tor-skok',[0,20],860,34],ela:()=>['ela-skok',[3,13],430],ela2:()=>['ela-skok',[13,3],400]};
// Tor sa pred poskokom plynulo prikrčí a po ňom sa zase vystrie (m v SH drží rovnakú veľkosť hlavy)
const TJ=n=>{const s=Array.from({length:n},SK.tor);return kost?s:[['tor-lak',[0,8],240],...s,['tor-lak',[8,0],280]]};
const JOY={tor:()=>TJ(2),ela:()=>[SK.ela(),SK.ela2(),['ela-poz',3,420],SK.ela(),SK.ela2()],burka:()=>[['burka-poz',1,1100]]};
// mávanie a dráždenie „chyť ma“
const TEASE={tor:()=>TJ(1),ela:()=>[['ela-poz',8,520],['ela-poz',3,380],['ela-poz',8,520]],burka:()=>[['burka-poz',0,900],['burka-poz',1,500]]};
const CAUGHT={tor:()=>TJ(1),ela:()=>[['ela-poz',3,520],SK.ela(),SK.ela2()],burka:()=>[['burka-poz',1,1000]]};
let laugh=0;const giggle=(id,k)=>{if(id==='burka')bark(k);else play(id==='tor'&&kost?'rattle':'h-chichot',vol*(k||.2))};
// Búrka zabreše dvakrát za sebou, ale nie príliš často; Ela šepká
let barkT=-1e9,sayT=-1e9;const bark=k=>{if(last-barkT<3500)return;barkT=last;play('bark',vol*(k||.2))};
const say=n=>{if(last-sayT<9000)return;sayT=last;play(n,vol*.55)};
function face(id,dx,t){const a=A[id],d=dx<0?-1:1;if(d!==a.f&&t-a.turn>460){a.f=d;a.turn=t}}
/* ---------- scénky ---------- */
// kroky: ['go',x,z,rýchlosť] (x,z môžu byť funkcie), ['do',pózy], ['wait',ms], ['face',kam], ['sync'], ['run',fn]
const rnd=(a,b)=>a+R()*(b-a),others=id=>ids.filter(i=>i!==id),val=v=>typeof v==='function'?v():v;
let beat=null,deck=[],synced={};
const star=(x,z)=>{for(let i=0;i<9;i++)parts.push({x:x+(R()-.5)*50,y:KY(z)-(60+R()*80)*KK(z),vx:(R()-.5)*.08,vy:-.03-R()*.05,t:last,l:600+R()*500,r:1.4+R()*1.6,c:'255,226,140'})};
const BEATS={
  // bežia spolu vedľa seba a na konci naraz vyskočia
  spolu(){const L=A.tor.x<(XA+XB)/2-40,x=L?rnd(870,930):rnd(520,580),x2=L?rnd(620,690):rnd(800,860),z=rnd(190,235),q={};
    [['tor',0,0],['ela',L?70:-70,-62],['burka',L?-80:80,64]].forEach(([i,dx,dz])=>{q[i]=[['go',x+dx,clamp(z+dz,20,DZ-20),1],['go',x2-dx*.7,clamp(z+dz*.8+30,20,DZ-20),.9],['face',()=>i==='tor'?A.ela.x:A.tor.x],['sync'],['do',()=>JOY[i]()],['wait',300]]});q.ela.splice(4,0,['run',()=>giggle('ela')]);return q},
  // ten, koho naháňajú, zastane a dráždi; keď je chytač blízko, uhne okolo neho a obaja sa smejú
  drazdi(){const c=it,[r,o]=R()<.5?others(c):others(c).reverse(),L=A[c].x<(XA+XB)/2,sx=L?rnd(850,910):rnd(530,590),sz=rnd(170,240),q={};
    const side=R()<.5?-1:1,ex=()=>clamp(A[c].x+(L?-190:190),XA+40,XB-60);
    q[r]=[['go',sx,sz,1.05],['face',()=>A[c].x],['run',()=>r==='ela'?say('ela-chyt-ma'):giggle(r)],['do',()=>TEASE[r]()],['near',c,165],['go',()=>(A[c].x+A[r].x)/2,()=>clamp(A[c].z+side*105,20,DZ-15),1.35],['go',ex,()=>clamp(sz-side*30,30,DZ-20),1.2],['face',()=>A[c].x],['sync'],['run',()=>giggle(r)],['do',()=>JOY[r]()]];
    q[c]=[['wait',350],['go',()=>A[r].x+(L?-250:250),sz,.85],['face',()=>A[r].x],['wait',650],['go',()=>A[r].x+(L?-70:70),()=>A[r].z,.8],['wait',260],['face',()=>A[r].x],['wait',240],['face',()=>A[r].x],['sync'],['do',()=>CAUGHT[c]()]];
    q[o]=[['go',(sx+(L?-120:120)),clamp(sz>200?40:290,30,DZ-20),.7],['face',()=>A[r].x],['do',()=>JOY[o]()],['wait',500],['face',()=>A[r].x],['sync'],['do',()=>JOY[o]()]];return q},
  // schovka za zrkadlom: vykukne, potom vybehne a prekvapí hľadača
  schovka(){const c=it,[r,o]=R()<.5?others(c):others(c).reverse(),q={},fx=rnd(640,720);
    q[r]=[['go',MX-140,70,1.15],['go',MX-15,14,1],['mark','skryty'],['wait',900],['until','kde'],['run',()=>r==='ela'?say('ela-tu-som'):r==='burka'&&bark(.14)],['go',MX-102,18,.5],['face',()=>A[c].x],['wait',750],['go',MX-15,14,.6],['mark','vykukol'],['until','hlada'],['go',MX-150,70,1.1],['go',fx,170,1.15],['face',()=>A[c].x],['run',()=>giggle(r)],['do',()=>JOY[r]()],['sync'],['wait',250]];
    q[c]=[['wait',500],['go',MX-235,175,.95],['mark','kde'],['face',MX],['wait',560],['face',0],['wait',700],['face',MX],['until','vykukol'],['go',MX+10,195,.95],['mark','hlada'],['go',MX+105,150,.8],['wait',380],['face',0],['do',()=>CAUGHT[c]()],['go',()=>A[r].x+95,()=>A[r].z+25,1],['face',()=>A[r].x],['sync'],['do',()=>JOY[c]()]];
    q[o]=[['go',rnd(560,620),rnd(230,280),.8],['face',MX],['do',()=>TEASE[o]()],['go',rnd(700,760),rnd(215,290),.6],['face',MX],['until','hlada'],['go',rnd(560,610),rnd(235,290),.85],['face',MX],['do',()=>JOY[o]()],['sync'],['do',()=>JOY[o]()]];return q},
  // Búrka od radosti obehne Tora a Elu, tí sa za ňou otáčajú a smejú sa
  kolecko(){const cx=rnd(640,780),cz=170,q={tor:[['go',cx-52,cz,.8],['until','bezi']],ela:[['go',cx+52,cz+12,.8],['until','bezi']],burka:[['go',cx-190,cz+70,1],['mark','bezi']]};
    [[150,120],[200,-10],[40,-115],[-170,-60],[-190,60],[20,140],[190,60]].forEach(([x,z])=>q.burka.push(['go',cx+x,clamp(cz+z,15,DZ-15),1.12]));q.burka.push(['face',cx],['run',()=>giggle('burka')],['sync'],['do',()=>JOY.burka()]);
    for(const i of['tor','ela'])q[i].push(['look','burka',i==='tor'?1500:1100],['do',()=>JOY[i]()],['look','burka',1700],['run',()=>i==='ela'&&giggle('ela')],['sync'],['do',()=>JOY[i]()]);return q},
  // chytenie: krátka naháňačka v oblúku, potom sa zasmejú a chytá ten druhý
  chyt(){const c=it,[r,o]=R()<.4?others(c).reverse():others(c),L=A[r].x<(XA+XB)/2,q={},a=L?rnd(860,930):rnd(500,560),b=L?rnd(560,640):rnd(820,900);
    q[r]=[['go',a,rnd(70,120),.95],['go',(a+b)/2,rnd(255,300),.9],['go',b,rnd(170,220),.72],['sync']];
    q[c]=[['wait',420],['catch',r]];
    q[o]=[['go',()=>(A[r].x+A[c].x)/2+60,rnd(270,310),.7],['face',()=>A[r].x],['do',()=>JOY[o]()],['look',r,900],['sync'],['do',()=>JOY[o]()]];return q}};
const PLAN=['spolu','drazdi','chyt','schovka','kolecko','chyt','spolu','drazdi','chyt','schovka'];let plan=0;
function start(name,t){beat=name;synced={};const q=BEATS[name]();for(const i of ids){A[i].q=q[i]||[];A[i].w=0;A[i].st=t}}
function stop(){beat=null;for(const i of ids){A[i].q=[];A[i].w=0;delete seq[i];A[i].pose=null}}
function caught(a,b,t){face(a,A[b].x-A[a].x,t);face(b,A[a].x-A[b].x,t);it=b;synced.n=9;A[a].q=[['do',()=>JOY[a]()],['wait',300]];A[b].q=[['do',()=>CAUGHT[b]()],['wait',200]];star(A[b].x,A[b].z);giggle(laugh++%2?a:b,.22)}
const near=(a,b)=>Math.hypot(A[a].x-A[b].x,(A[a].z-A[b].z)*1.3);
// vykoná okamžité kroky a vráti cieľ pohybu [x,z,rýchlosť], alebo null keď postava stojí
function step(id,t){const a=A[id];for(let guard=0;guard<12;guard++){const c=a.q[0];if(!c||a.pose)return null;const next=()=>{a.q.shift();a.w=0;a.st=t},k=c[0];if(!a.w){a.w=1;a.st=t}
    if(k==='go'){const x=clamp(val(c[1]),XA,XB),z=clamp(val(c[2]),0,DZ),d=Math.hypot(x-a.x,z-a.z),more=a.q[1]&&a.q[1][0]==='go';if(d<(more?46:13)||t-a.st>9000){next();continue}
      return[x,z,a.v*c[3]*(more?1:clamp(d/80,.45,1))]}
    if(k==='catch'){const r=c[1],d=near(id,r),e=t-a.st;if(d<58){caught(id,r,t);return null}return[A[r].x+A[r].vx*.2,A[r].z+A[r].vz*.2,a.v*Math.min(1.35,.9+e/11000)]}
    if(k==='do'){next();pose(id,c[1](),t);return null}
    if(k==='face'){face(id,(val(c[1])-a.x)||a.f,t);next();continue}
    if(k==='look'){face(id,A[c[1]].x-a.x,t);if(t-a.st<c[2])return null;next();continue}
    if(k==='wait'){if(t-a.st<c[1])return null;next();continue}
    if(k==='near'){face(id,A[c[1]].x-a.x,t);if(near(id,c[1])>c[2]&&t-a.st<6000)return null;next();continue}
    if(k==='mark'){synced[c[1]]=1;next();continue}
    if(k==='until'){if(!synced[c[1]]&&t-a.st<9000){return null}next();continue}
    if(k==='run'){c[1]();next();continue}
    if(k==='sync'){if(a.w===1){a.w=2;synced.n=(synced.n||0)+1}if(synced.n<3&&t-a.st<7000)return null;next();continue}
    next()}return null}
function sim(t,dt){const ds=dt/1000;
  if(!shock&&ids.every(i=>!A[i].q.length&&!A[i].pose))start(PLAN[plan++%PLAN.length],t);
  for(const id of ids){if(seq[id])stepPose(id,t);const a=A[id];let wx=0,wz=0,sp=0;const g=shock?null:step(id,t);
    // kto práve čaká, ten sa vrtí a poskakuje, nestojí ako socha
    if(g||a.pose)a.idle=t+700+R()*500;else if(!shock&&t>a.idle){a.idle=t+1600+R()*1800;if(!(a.z<40&&Math.abs(a.x-MX)<130)){if(id==='burka'){if(R()<.5)bark(.13);pose(id,[['burka-poz',R()<.35?0:1,1300]],t)}else if(R()<.3)pose(id,id==='ela'?[['ela-poz',3,460]]:TJ(1),t)}}
    if(g){const dx=g[0]-a.x,dz=g[1]-a.z,d=Math.hypot(dx,dz)||1;wx=dx/d;wz=dz/d;sp=g[2];
      // jemné rozostupy, aby sa nezrážali
      for(const o of ids)if(o!==id&&!(a.q[0]&&a.q[0][0]==='catch')){const ex=a.x-A[o].x,ez=(a.z-A[o].z)*1.2,e=Math.hypot(ex,ez)||1;if(e<92&&d>70){wx+=ex/e*(1-e/92)*.9;wz+=ez/e*(1-e/92)*.9}}
      // cez zrkadlo sa neprechádza, obieha sa vpredu alebo vzadu
      if(a.z<MZ+34!==g[1]<MZ+34||Math.abs(a.z-MZ)<34)if(Math.abs(a.x-MX)<MR+26&&Math.abs(g[0]-MX)<MR+90){const back=a.z<MZ;wz=back?-.6:.6;wx=Math.sign(a.x-MX||1)*.9}
      const w=Math.hypot(wx,wz)||1;wx/=w;wz/=w}
    const k=1-Math.exp(-dt/(sp?240:130));a.vx+=(wx*sp-a.vx)*k;a.vz+=(wz*sp-a.vz)*k;
    const K=KK(a.z),oz=a.z;a.x=clamp(a.x+a.vx*K*ds,XA,XB);a.z=clamp(a.z+a.vz*ds,0,DZ);
    // päta zrkadla je pevná
    if(Math.abs(a.x-MX)<MR&&Math.abs(a.z-MZ)<30)a.z=oz<=MZ?MZ-30:MZ+30;
    a.sv=Math.hypot(a.vx,a.vz);a.s+=a.sv*ds;if(g&&Math.abs(a.vx)>26)face(id,a.vx,t)}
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
  if(p==='shine'&&u>.12&&!shock&&!kost){stop();shock={t,done:false};pose('tor',[['tor-lak',9,900,12]],t)}
  if(p==='shine'&&u>.52&&shock&&!shock.done){shock.done=true;change(1,t);
    // zľakne sa sám seba, pozerá si na ruky, poskočí; Ela si zakryje ústa a potom sa rozosmeje
    pose('tor',[['kost-skok',[0,20],780],['kost-stoj',[0,9],620],['kost-skok',[0,20],900]],t);pose('ela',[['ela-poz',6,700],['ela-poz',7,650],['ela-poz',3,420],SK.ela(),SK.ela2()],t);pose('burka',[['burka-poz',1,2300]],t);bark(.2);play('rattle',vol*.4)}
  if(shock&&shock.done&&t-shock.t>3300){shock=null;it='tor'}
  if(p==='out'&&u>.62&&kost){change(0,t);pose('tor',JOY.tor(),t);giggle('ela',.25)}
  if(el>=L||(moon.want&&(p==='plain'||p==='hold')&&!shock)){moon.want=false;moon.ph=NX[p];moon.t=t;moon.len=0;if(moon.ph==='in'||moon.ph==='out')play('mirror',vol*.3)}}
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
function spr(g,name,f,x,y,k,d,alpha,rot,sx){const q=SH[name];if(!ok(q.i)||alpha<=0)return;const w=q.i.naturalWidth/q.n,h=q.i.naturalHeight;g.save();g.globalAlpha=alpha;g.translate(x,y);k*=q.m||1;g.scale(d*k*(sx||1),k);if(rot)g.rotate(rot);g.drawImage(q.i,f*w,0,w,h,-w/2,-h+q.b,w,h);g.restore()}
const run=(name,s)=>{const q=SH[name];return Math.floor(s/q.step)%q.n};
// pri otočke sa postava prikrčí a v polovici sa zvrtne, takže nikdy nie je plochá
const TURN={tor:'tor-skok',kost:'kost-skok'};
function body(g,id,t,x,y,k,kst,al){const a=A[id],who=id==='tor'&&kst?'kost':id;
  if(a.pose){let [sh,f,d]=a.pose;if(id==='tor'&&(sh[0]==='k')!==!!kst)[sh,f]=kst?['kost-skok',0]:['tor-lak',9];
    if(f.length){const u=clamp((t-a.pt)/d,0,1);f=Math.round(f[0]+(f[1]-f[0])*u)}spr(g,sh,f,x,y,k,a.f,al);return}
  const tu=(t-a.turn)/280;
  if(tu<1&&who==='ela'){const o=a.f>0?[2,1,0]:[0,1,2];spr(g,'ela-poz',o[Math.min(2,Math.floor(tu*3))],x,y,k,1,al);return}
  if(tu<1){const d=tu<.5?-a.f:a.f;if(who==='burka')spr(g,'burka-beh',tu<.5?11+Math.floor(tu*6):14+Math.floor((tu-.5)*8),x,y,k,d,al);else spr(g,TURN[who],Math.round(4*Math.abs(tu*2-1)),x,y,k,d,al);return}
  if(a.sv<22){if(who==='burka')spr(g,'burka-poz',1,x,y,k,a.f,al,0,1+.01*Math.sin(t/300));else{const n=who+'-stoj';spr(g,n,Math.floor(t/85)%SH[n].n,x,y,k,a.f,al)}return}
  spr(g,who+'-beh',run(who+'-beh',a.s),x,y,k,a.f,al)}
function actor(g,id,t){const a=A[id],k=KK(a.z),x=a.x,y=KY(a.z);let l=0;
  const u=(t-a.hop)/(a.hd||460);if(u>=0&&u<1)l=4*u*(1-u)*a.hh;else if(!a.pose&&a.sv>60)l=0;
  a.lift=l*k;const w=(id==='tor'?46:id==='ela'?34:48)*k*(1-l/160);
  g.fillStyle='rgba(2,4,14,.42)';g.beginPath();g.ellipse(x,y+1,w,8*k,0,0,TAU);g.fill();
  if(id==='ela'){g.save();g.globalCompositeOperation='lighter';glow(g,x,y-a.lift-68*k,105*k,'110,165,255',.3+.05*Math.sin(t/500));g.restore()}
  if(id==='tor'){const m=clamp((t-morph)/650,0,1);body(g,id,t,x,y-a.lift,k,kost,m);if(m<1)body(g,id,t,x,y-a.lift,k,!kost,1-m);
    const fl=Math.max(m<1?Math.sin(Math.PI*Math.min(1,.3+m*.7)):0,moon.sh*.45);if(fl>0){g.save();g.globalCompositeOperation='lighter';glow(g,x,y-100*k-a.lift,112*k,'185,215,255',.8*fl);g.restore()}}
  else body(g,id,t,x,y-a.lift,k,0,1);
  if(a.lift<14*k)grass(g,x,y+6*k,k)}
const flies=Array.from({length:26},()=>({x:R()*VW,y:470+R()*220,p:R()*9,s:.4+R()*.8}));
window.LUKA={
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
      if(Math.abs(x-a.x)<Math.max(32,55*k)&&y>py-a.h*k-14&&y<py+16){if(!a.pose&&!shock){pose(id,JOY[id](),t);play(id==='burka'?'bark':id==='ela'?'h-chichot':kost?'rattle':'s-jump',vol*.5)}return true}}
    return false},
  state:()=>({kost,it,beat,plan,ph:moon.ph,shock:!!shock,a:moon.a,p:Object.fromEntries(ids.map(i=>[i,{x:A[i].x,y:KY(A[i].z),z:A[i].z,k:KK(A[i].z),v:A[i].sv,pose:A[i].pose&&A[i].pose.join()}]))})
};
}
