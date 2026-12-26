// LUMI 2 – úvodné menu: Tor, Ela a Búrka sa v slučke naháňajú po lúke pri mesačnom svite.
// Keď sa Mesiac otočí škodoradostnou tvárou, Tor je kostlivec a naháňa on; keď sa otočí späť, je zas chlapec.
// Ťuknutie: Mesiac = otočí sa, Tor/Ela = vyskočí, Búrka = vyskočí a šteká.
{
const VW=1280,VH=720,TAU=Math.PI*2,V='?v=2612a';
const img=n=>{const i=new Image();i.src='img/menu/'+n+'.webp'+V;return i};
const ok=i=>i.complete&&i.naturalWidth>0;
const BG=img('luka'),MIR=img('zrkadlo'),MOON=[img('mesiac-1'),img('mesiac-2')],MIRX=850,MIRY=290;
// n = počet snímok, step = koľko px dráhy (pri mierke 1) je jedna snímka
const SH={tor:{i:img('tor'),n:16,step:23},kost:{i:img('kost'),n:8,step:34},ela:{i:img('ela'),n:4,step:62},burka:{i:img('burka'),n:8,step:24}};
// Slučka: predná dráha doprava, potom vzdialená dráha po kopci doľava (za zrkadlom). Otáčajú sa mimo obrazu.
const X0=-190,X1=VW+190,W=X1-X0,FAR=.5,L1=W,L2=W/FAR,LOOP=L1+L2,SPEED=330;
const hill=x=>548-46*Math.exp(-Math.pow((x-560)/330,2));
function at(s){s=((s%LOOP)+LOOP)%LOOP;
  if(s<L1){const x=X0+s;return{x,y:676+7*Math.sin(x/170),k:1,d:1}}
  const x=X1-(s-L1)*FAR;return{x,y:hill(x),k:FAR,d:-1}}
// poradie v behu: chlapca Tora naháňa Búrka, kostlivec Tor naháňa ostatných
const GAP={boy:{ela:0,tor:-215,burka:-400},kost:{burka:0,ela:-170,tor:-420}};
const A={ela:{o:GAP.boy.ela,j:-1e9,h:78},tor:{o:GAP.boy.tor,j:-1e9,h:70},burka:{o:GAP.boy.burka,j:-1e9,h:62}};
const moon={x:748,y:150,r:128,side:0,done:true,t0:-1e9,next:0};let kost=0,morph=-1e9,s0=560,last=0,parts=[];
const FLIP=1100,JUMP=620,MORPH=520;
const snd={};function play(n,v){if(!v)return;const a=snd[n]||(snd[n]=new Audio('snd/'+n+'.mp3'));a.volume=Math.min(1,.5*v);try{a.currentTime=0}catch(e){}a.play().catch(()=>{})}
function turn(t){if(t-moon.t0<FLIP)return false;moon.t0=t;moon.done=false;moon.next=t+(moon.side?9000:13000)+Math.random()*4000;return true}
const flies=Array.from({length:26},(_,i)=>({x:Math.random()*VW,y:470+Math.random()*220,p:Math.random()*9,s:.4+Math.random()*.8}));
// pás trávy, ktorý prekryje chodidlá: steblá vystrihnuté priamo z maľby lúky
const blade=document.createElement('canvas');blade.width=260;blade.height=34;{const q=blade.getContext('2d');q.fillStyle='#000';for(let i=0;i<150;i++){const x=12+Math.random()*236,e=1-Math.pow(Math.abs(x-130)/130,3),h=(8+Math.random()*17)*e,l=(Math.random()-.5)*9;q.beginPath();q.moveTo(x-2,34);q.quadraticCurveTo(x,34-h*.6,x+l,34-h);q.quadraticCurveTo(x+1.5,34-h*.5,x+2.5,34);q.fill()}}
const tuft=document.createElement('canvas');tuft.width=260;tuft.height=34;const tg=tuft.getContext('2d');
function grass(g,x,y,k){const w=260*k,h=34*k,sx=x-w/2,sy=Math.min(VH-h,y-h+9*k),a=Math.max(0,sx),b=Math.min(VW,sx+w);if(b-a<4)return;
  tg.globalCompositeOperation='copy';tg.drawImage(BG,a,sy,b-a,h,(a-sx)/k,0,(b-a)/k,34);tg.globalCompositeOperation='destination-in';tg.drawImage(blade,0,0);g.drawImage(tuft,sx,sy,w,h)}
function glow(g,x,y,r,c,a){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba('+c+','+a+')');q.addColorStop(1,'rgba('+c+',0)');g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
function frame(g,name,s,p,lift,alpha,t){const q=SH[name];if(alpha<=0||!ok(q.i))return;const w=q.i.naturalWidth/q.n,h=q.i.naturalHeight,f=Math.floor((((s/q.step)%q.n)+q.n)%q.n);
  g.save();g.globalAlpha=alpha;g.translate(p.x,p.y-lift);g.scale(p.d*p.k,p.k);if(name==='kost')g.rotate(.13);
  if(name==='ela'){g.translate(0,-12+Math.sin(t/260)*5);g.globalAlpha=alpha*.86}
  g.drawImage(q.i,f*w,0,w,h,-w/2,-h+4,w,h);g.restore()}
function actor(g,id,t){const a=A[id],s=s0+a.o,p=at(s);a.p=p;if(p.x<-150||p.x>VW+150)return;
  const u=(t-a.j)/JUMP,lift=u>=0&&u<1?4*u*(1-u)*a.h*p.k:0,sh=1-lift/(a.h*p.k)*.45;
  g.fillStyle='rgba(2,4,14,.42)';g.beginPath();g.ellipse(p.x,p.y+1,62*p.k*sh,10*p.k*sh,0,0,TAU);g.fill();
  if(id==='ela')glow(g,p.x,p.y-95*p.k,135*p.k,'150,195,255',.24);
  if(id==='tor'){const m=Math.min(1,(t-morph)/MORPH),now=kost?'kost':'tor',old=kost?'tor':'kost';
    frame(g,now,s,p,lift,m,t);if(m<1)frame(g,old,s,p,lift,1-m,t);
    if(m<1){g.save();g.globalCompositeOperation='lighter';glow(g,p.x,p.y-118*p.k-lift,128*p.k,'185,215,255',.85*Math.sin(Math.PI*Math.min(1,.25+m*.75)));g.restore()}}
  else frame(g,id,s,p,lift,1,t);
  if(!lift)grass(g,p.x,p.y+6*p.k,p.k)}
function drawMoon(g,t){const u=Math.min(1,(t-moon.t0)/FLIP);
  // v polovici otočky sa vymení tvár a lúč zasiahne Tora
  if(!moon.done&&u>=.5){moon.done=true;moon.side=1-moon.side;kost=moon.side;morph=t;const p=A.tor.p;if(p)for(let i=0;i<26;i++){const a=Math.random()*TAU,v=.03+Math.random()*.12;parts.push({x:p.x,y:p.y-110*p.k,vx:Math.cos(a)*v+p.d*.12*p.k,vy:Math.sin(a)*v-.03,t,l:500+Math.random()*600,r:(1.5+Math.random()*2.5)*p.k})}}
  const w=Math.max(.03,Math.abs(Math.cos(Math.PI*u))),im=MOON[moon.side];
  g.save();g.globalCompositeOperation='lighter';glow(g,moon.x,moon.y,250,'150,180,255',.2+.04*Math.sin(t/900));g.restore();
  if(ok(im)){g.save();g.translate(moon.x,moon.y);g.scale(w,1);g.drawImage(im,-moon.r,-moon.r,moon.r*2,moon.r*2);g.restore()}
  return u}
function beam(g,t,u){const p=A.tor.p;if(!p||u>=1||p.x<-60||p.x>VW+60)return;const a=Math.sin(Math.PI*u)*.075,y=p.y-105*p.k;
  const n=Math.atan2(y-moon.y,p.x-moon.x)+Math.PI/2,c=Math.cos(n),s=Math.sin(n);g.save();g.globalCompositeOperation='lighter';
  // viac vrstiev rôznej šírky = mäkké okraje lúča
  for(let i=1;i<=6;i++){const r=(28+i*15)*p.k,m=6+i*7,q=g.createLinearGradient(moon.x,moon.y,p.x,y+90*p.k);q.addColorStop(0,'rgba(200,220,255,'+a+')');q.addColorStop(.8,'rgba(200,220,255,'+a*.6+')');q.addColorStop(1,'rgba(200,220,255,0)');g.fillStyle=q;
    const ex=p.x+(p.x-moon.x)*.18,ey=y+(y-moon.y)*.18;g.beginPath();g.moveTo(moon.x+c*m,moon.y+s*m);g.lineTo(ex+c*r,ey+s*r);g.lineTo(ex-c*r,ey-s*r);g.lineTo(moon.x-c*m,moon.y-s*m);g.fill()}
  g.restore()}
window.LUKA={
  draw(g,t,lite){const dt=last?Math.min(60,t-last):0;last=t;if(!moon.next)moon.next=t+7000;
    s0+=SPEED*dt/1000;const G=kost?GAP.kost:GAP.boy;
    for(const id in A)A[id].o+=(G[id]-A[id].o)*(1-Math.exp(-dt/1500));
    // sám sa otočí len vtedy, keď je Tor na obrazovke, aby bolo premenu vidieť
    if(t>=moon.next){const p=A.tor.p;if(!p||(p.x>430&&p.x<VW-120))turn(t)}
    if(ok(BG))g.drawImage(BG,0,0,VW,VH);else{g.fillStyle='#0b0d24';g.fillRect(0,0,VW,VH)}
    const u=drawMoon(g,t),ids=Object.keys(A),far=id=>at(s0+A[id].o).k<1;
    for(const id of ids)if(far(id))actor(g,id,t);
    if(ok(MIR))g.drawImage(MIR,MIRX,MIRY);
    for(const id of ids)if(!far(id))actor(g,id,t);
    beam(g,t,u);
    g.save();g.globalCompositeOperation='lighter';
    parts=parts.filter(p=>t-p.t<p.l);for(const p of parts){const e=t-p.t;glow(g,p.x+p.vx*e,p.y+p.vy*e+e*e*.00005,p.r*4,'205,225,255',(1-e/p.l)*.9)}
    if(!lite)for(const f of flies){const x=(f.x+Math.sin(t/2300*f.s+f.p)*40+VW)%VW,y=f.y+Math.sin(t/1500*f.s+f.p*2)*18,a=.2+.6*Math.max(0,Math.sin(t/500+f.p*5));glow(g,x,y,8,'255,225,130',a)}
    g.restore()},
  tap(x,y,v){const t=last;if(Math.hypot(x-moon.x,y-moon.y)<92){if(turn(t))play('mirror',v);return true}
    for(const id of ['burka','ela','tor']){const a=A[id],p=a.p;if(!p)continue;const h=(id==='burka'?140:225)*p.k,w=Math.max(34,85*p.k);
      if(Math.abs(x-p.x)<w&&y>p.y-h-14&&y<p.y+16){if(t-a.j>JUMP){a.j=t;play(id==='burka'?'bark':id==='ela'?'h-chichot':kost?'rattle':'s-jump',v)}return true}}
    return false},
  state:()=>({kost,t:last,p:Object.fromEntries(Object.entries(A).map(([k,a])=>[k,a.p])),jump:Object.fromEntries(Object.entries(A).map(([k,a])=>[k,last-a.j<JUMP]))})
};
}
