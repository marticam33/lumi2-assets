// LUMI 2 – Dom 5: Krajčírsky dom
// Mladá Pradiarka nevie prestať priasť, jej ihly lietajú po dome a šijú všetko, čo sa pohne.
// Nová schopnosť: lezenie po nitiach (odvinutá cievka spustí niť, po ktorej sa dá liezť).
// Úloha: vrátiť Pradiarke tri klbká (červené, zlaté, modré). Potom dá Torovi strih motýlika a príde spomienka na mamu.
{
const FY=[1200,960,720,480];
const WHEEL=1700,MIRROR=140,M1=1200,M2=1800;
const SPOOLS=[{id:'s1',f:3,x:1200,rope:'r1',txt:'Niť spadla až dolu do šijacej sály!'},{id:'s2',f:1,x:2550,rope:'r2',txt:'Niť sa spustila dolu do skladu. Cesta späť!'},{id:'s3',f:2,x:900,rope:'r3',txt:'Niť spadla do dielne. Teraz sa dá zliezť dolu.'}];
const H={
  floorStyle:'wood',fgHouse:[['figurina',0,260],['nite',1,200],['nozniky',0,220]],house:{k:'rez',fy:[980,762,508,265],x:[0,3072],sky:'#0b1226'},n:5,name:'Krajčírsky dom',next:6,W:3000,FY,
  SEGS:[[[400,2600]],[[70,2930]],[[70,1400],[1600,2930]],[[900,2900]]],
  ROOMS:[[0,400,2600,'Sklad látok'],[1,70,1500,'Krajčírska dielňa'],[1,1500,2930,'Šijacie stroje'],[2,70,1400,'Izba s gombíkmi'],[2,1600,2930,'Šijacia sála'],[3,900,2900,'Pradiareň na povale']],
  LADDERS:[{x:500,from:0,to:1},{x:2800,from:1,to:2},{x:2000,from:2,to:3},
    {id:'r1',x:1200,from:2,to:3,hide:true,off:E=>!E.S.h.rope.r1},{id:'r2',x:2550,from:0,to:1,hide:true,off:E=>!E.S.h.rope.r2},{id:'r3',x:900,from:1,to:2,hide:true,off:E=>!E.S.h.rope.r3}],
  PASS:[{id:'skrina',a:{f:1,x:320},b:{f:2,x:1680},la:'↓ vliezť do skrine s kabátmi',lb:'↓ späť do skrine',msg:'Skriňa nemá zadnú stenu! Som v šijacej sále.'},
    {id:'pradlo',a:{f:3,x:2850},b:{f:0,x:2560},la:'↓ skočiť do šachty na prádlo',lb:'↓ vyliezť šachtou na povalu',msg:'Hups! Mäkko na kope látok.'}],
  start:{f:1,x:240},
  items:[{id:'red',x:2400,f:0},{id:'gold',x:300,f:2}],
  toys:[{f:0,x:620,k:'buttons',msg:'Elin náramok z gombíkov! Schovám ho.'},{f:2,x:1300,k:'thimble',msg:'Elin náprstok! Hrávala sa s ním na krajčírku.'},{f:3,x:2150,k:'scarf',msg:'Elin šálik! Mama jej ho uplietla.'}],
  names:{red:'červené klbko',gold:'zlaté klbko',blue:'modré klbko'},
  pickMsg:{red:'Červené klbko! Pradiarka ho určite hľadá.',gold:'Zlaté klbko! Ligoce sa ako slnko.',blue:'Mám ťa, ty utekajúce klbko!'},
  images:{rez:'img/dom5/rez-domu.webp','cievka':'img/dom5/cievka.webp','ihla':'img/dom5/ihla.webp','klbko-cervene':'img/dom5/klbko-cervene.webp','klbko-zlate':'img/dom5/klbko-zlate.webp','klbko-modre':'img/dom5/klbko-modre.webp','kolovrat':'img/dom5/kolovrat.webp','sijaci-stroj':'img/dom5/sijaci-stroj.webp','pradiarka-pradie-1':'img/dom5/pradiarka-pradie-1.webp','pradiarka-pradie-2':'img/dom5/pradiarka-pradie-2.webp','pradiarka-usmev':'img/dom5/pradiarka-usmev.webp','figurina-1':'img/dom5/figurina-1.webp','figurina-2':'img/dom5/figurina-2.webp','figurina-3':'img/dom5/figurina-3.webp','figurina-4':'img/dom5/figurina-4.webp',bg_dielna:'img/dom5/dom5-dielna.webp',bg_povala:'img/dom5/dom5-povala.webp',memory:'img/dom5/spomienka-mama.webp'},
  intro:[[0,'Za zrkadlom bol krajčírsky dom.'],[1.4,'Všade látky, nite a tikot šijacích strojov.'],[2.8,'Hore na povale pradie mladá Pradiarka a nevie prestať.'],[4.2,'Jej ihly lietajú po dome a šijú všetko, čo sa pohne.']],
  memory:{wait:7,lines:[[1.2,80,'Mama sedela pri okne a šila.','700 30px "Cinzel Decorative",serif'],[3.4,560,'„Modrý zamat, aby ti ladil s očami, Tor.“','600 28px "EB Garamond"'],[5.4,600,'Motýlik nebol od otca. Ušila mu ho mama.','600 31px "EB Garamond"']],draw(E,m){memScene(E,m)}},
  dark:(E,f)=>f===0?'rgba(4,3,8,.86)':'rgba(8,5,16,.72)'
};
H.init=E=>({rope:{r1:false,r2:false,r3:false},given:{red:false,gold:false,blue:false},done:false,
  blue:{x:2600,f:3,vx:0,caught:false},
  fig:{x:1500,f:1,face:1,state:'walk',st:0,lo:700,hi:2300},
  needles:[{f:2,x:1800,dir:1,lo:1650,hi:2900,y:95,sp:230},{f:2,x:2600,dir:-1,lo:1650,hi:2900,y:60,sp:180},{f:2,x:600,dir:1,lo:100,hi:1380,y:90,sp:210}],
  spools:[],spoolT:2,mach:0});
H.onStart=E=>{setTimeout(()=>E.say('Krajčírsky dom… Tu som už raz bol. S mamou?',3),400);
  setTimeout(()=>E.hint('goal','Vráť Pradiarke na povale tri klbká: červené, zlaté a modré.',8),3800)};
H.goals=E=>{const g=E.S.h.given;return{title:'Tri klbká pre Pradiarku',list:[[g.red,'červené klbko'],[g.gold,'zlaté klbko'],[g.blue,'modré klbko']]}};

H.interact=(E,near)=>{const S=E.S,h=S.h,p=S.p,c=p.carry;
  for(const sp of SPOOLS){if(!h.rope[sp.rope]&&near(sp,50))return{label:'↓ odvinúť cievku',act:()=>{h.rope[sp.rope]=true;E.sfx.secret();E.say(sp.txt,3);if(!S.seen.ropeh){S.seen.ropeh=1;E.hint('ropeh','Nová schopnosť: po niti sa dá liezť ako po rebríku (↑ ↓).',8)}}}}
  if(p.f===3&&Math.abs(p.x-WHEEL)<90&&!h.done){
    if(c&&h.given[c]===false)return{label:'↓ dať Pradiarke '+H.names[c],act:()=>{h.given[c]=true;p.carry=null;E.sfx.toy();const n=Object.values(h.given).filter(Boolean).length;
      E.npcSay(['Moje červené klbko! Ďakujem…','Zlaté! Už sa mi chce menej priasť…','Modré… to posledné. Konečne!'][n-1],WHEEL-90,3,3,'#f4e0f0');if(n===3)setTimeout(()=>E.mini(()=>finale(E)),2600)}};
    return{label:'↓ Pradiarka',act:()=>E.npcSay('Priadem a priadem a neviem prestať… Stratila som tri klbká. Kým ich nemám, kolovrat sa nezastaví.',WHEEL-90,3,4.4,'#f4e0f0')}}
  if(p.f===1&&Math.abs(p.x-MIRROR)<60)return{label:'↓ zrkadlo',act:()=>E.say('Zrkadlo, ktorým som prišiel. Ela je ďalej.',2.4)};
  return null};
function finale(E){const S=E.S,h=S.h;h.done=true;S.cut=1;for(const n of h.needles)n.down=true;
  E.npcSay('Kolovrat stojí! Ihly odpočívajú. Ďakujem, kostlivček.',WHEEL-90,3,3.2,'#f4e0f0');
  setTimeout(()=>E.npcSay('Toto mám pre teba. Strih na motýlik z modrého zamatu. Raz ho tu nechala jedna pani…',WHEEL-90,3,4,'#f4e0f0'),3400);
  setTimeout(()=>{E.say('Ten strih poznám! To je môj motýlik!',3);E.sfx.memory()},7600);
  setTimeout(()=>{S.fade=1.2;setTimeout(()=>E.finish(),900)},10600)}

H.update=(E,dt)=>{const S=E.S,h=S.h,p=S.p;h.mach+=dt;updBlue(E,dt);updFig(E,dt);updNeedles(E,dt);updSpools(E,dt);
  // šijacie stroje: ihla buchá dolu
  for(const mx of [M1,M2])if(p.f===1&&!E.hidden()&&Math.abs(p.x-mx)<26&&machDown(h.mach,mx)&&p.mode!=='climb')E.hurt('Au! Šijací stroj ma prišil!',mx);
  if(S.cut)return;
  if(p.f===1&&p.x>600&&p.x<2400)E.hint('fig','Figurína ožila! Kôpku kostí si mýli s gombíkmi – rozpad (↓) ťa skryje.',9);
  if(p.f===1&&(Math.abs(p.x-M1)<200||Math.abs(p.x-M2)<200))E.hint('mach','Šijací stroj! Prebehni, keď je ihla hore.',6);
  if(p.f===2)E.hint('needle','Lietajúce ihly! Preskoč ich, alebo sa rozpadni – preletia ponad kôpku.',8);
  if(p.f===0)E.hint('spool','Sklad látok. Kotúľajú sa cievky – preskoč ich.',6);
  if(p.f===3&&!S.seen.blueSeen&&Math.abs(p.x-h.blue.x)<500&&!h.blue.caught){S.seen.blueSeen=1;E.say('Modré klbko! …Ono uteká!',2.4)}
};
const machDown=(t,mx)=>((t*1.3+mx/700)%1.6)<.45;
function updBlue(E,dt){const S=E.S,b=S.h.blue,p=S.p;if(b.caught||S.items.some(i=>i.id==='blue')||p.carry==='blue')return;
  if(p.f===3&&Math.abs(p.x-b.x)<220&&!E.hidden()){b.vx=Math.sign(b.x-p.x)*260}else b.vx*=.94;
  b.x+=b.vx*dt;if(b.x>2880){b.x=2880;b.vx=-Math.abs(b.vx)*.3}if(b.x<920){b.x=920;b.vx=Math.abs(b.vx)*.3}
  if(p.f===3&&Math.abs(p.x-b.x)<34&&E.canTouch()&&!p.carry){b.caught=true;p.carry='blue';E.sfx.pick();E.say(H.pickMsg.blue,2.6)}
  else if(p.f===3&&Math.abs(p.x-b.x)<34&&p.carry&&!S.seen.bluefull){S.seen.bluefull=1;E.say('Mám plné ruky. Najprv musím odniesť, čo nesiem.',2.6)}}
function updFig(E,dt){const S=E.S,fg=S.h.fig,p=S.p;fg.st+=dt;const same=p.f===1&&p.mode!=='climb';let sp=0;
  if(S.h.done)return;
  if(fg.state==='walk'){sp=60;if(same&&!E.hidden()&&Math.abs(p.x-fg.x)<320&&Math.sign(p.x-fg.x)===fg.face){fg.state='chase';fg.st=0;E.sfx.wrong();E.npcSay(['Stáť! Treba ťa premerať!','Ach, aké pekné kosti na šaty!','Ihlu a niť, hneď!'][Math.floor(Math.random()*3)],fg.x,1,2,'#f0e0e8')}}
  else if(fg.state==='chase'){sp=150;fg.face=Math.sign(p.x-fg.x)||fg.face;if(!same||E.hidden()||fg.st>4){fg.state='walk';fg.st=0;if(E.hidden()&&same)E.npcSay('Hm, kopa gombíkov. Neskôr ich prišijem.',fg.x,1,2.2,'#f0e0e8')}}
  if(sp){let nx=fg.x+fg.face*sp*dt;if(nx>fg.hi){nx=fg.hi;fg.face=-1}if(nx<fg.lo){nx=fg.lo;fg.face=1}fg.x=nx}
  if(same&&!E.hidden()&&Math.abs(p.x-fg.x)<46&&p.y>FY[1]-110)E.hurt('Figurína ma pichla špendlíkom!',fg.x)}
function updNeedles(E,dt){const S=E.S,p=S.p;for(const n of S.h.needles){if(n.down)continue;n.x+=n.dir*n.sp*dt;if(n.x>n.hi){n.x=n.hi;n.dir=-1}if(n.x<n.lo){n.x=n.lo;n.dir=1}
  if(p.f===n.f&&!E.hidden()&&p.mode!=='climb'&&Math.abs(p.x-n.x)<34&&Math.abs((p.y-n.y)-(FY[n.f]-n.y)+0)<1e9){const top=p.y-140,bot=p.y;const ny=FY[n.f]-n.y;if(ny>top&&ny<bot)E.hurt('Pich! Ihla!',n.x-n.dir*30)}}}
function updSpools(E,dt){const S=E.S,h=S.h,p=S.p;if(p.f===0){h.spoolT-=dt;if(h.spoolT<=0){h.spoolT=4;h.spools.push({x:2550,r:0});E.sfx.roll()}}
  for(const s of h.spools){s.x-=200*dt;s.r-=200*dt/22;if(p.f===0&&!E.hidden()&&p.mode!=='climb'&&Math.abs(p.x-s.x)<30&&p.y>FY[0]-40)E.hurt('Bum! Cievka ma zvalila!',s.x+40)}
  h.spools=h.spools.filter(s=>s.x>420)}

// ---------- kreslenie ----------
const BGM={'Sklad látok':'bg_dielna','Krajčírska dielňa':'bg_dielna','Šijacie stroje':'bg_dielna','Izba s gombíkmi':'bg_povala','Šijacia sála':'bg_dielna','Pradiareň na povale':'bg_povala'};
H.buildBG=(E,b)=>{const W=3000,TAU=E.TAU,rnd=E.rnd;b.fillStyle='#0c0a12';b.fillRect(0,0,W,1230);
  const sky=b.createLinearGradient(0,0,0,FY[3]-216);sky.addColorStop(0,'#0a0a26');sky.addColorStop(1,'#1e1c4a');b.fillStyle=sky;b.fillRect(0,0,W,FY[3]-200);
  b.fillStyle='#fff6d8';for(let i=0;i<120;i++){b.globalAlpha=rnd(.2,.8);b.fillRect(rnd(0,W),rnd(0,FY[3]-230),2,2)}b.globalAlpha=1;
  b.fillStyle='#2a1a2a';b.beginPath();b.moveTo(860,FY[3]-216);b.lineTo(1900,FY[3]-330);b.lineTo(2940,FY[3]-216);b.fill();
  const WALL={'Sklad látok':'#261e24','Krajčírska dielňa':'#3a2630','Šijacie stroje':'#30283a','Izba s gombíkmi':'#2e2a3e','Šijacia sála':'#36283a','Pradiareň na povale':'#2e2228'};
  for(const r of H.ROOMS){const [f,a,c,name]=r,top=FY[f]-216,bot=FY[f];b.fillStyle=WALL[name];b.fillRect(a,top,c-a,bot-top);if(E.roomImg(b,r,BGM))continue;
    // tapety s ornamentom
    b.fillStyle='rgba(255,220,240,.05)';for(let x=a+20;x<c;x+=50)for(let y=top+20;y<bot-60;y+=50){b.beginPath();b.arc(x,y,6,0,TAU);b.fill();b.fillRect(x-1,y+8,2,14)}
    if(a>80){b.fillStyle='#160e14';b.fillRect(a-8,top,16,46)}}
  b.fillStyle='#221a26';b.fillRect(1400,FY[2]-216,200,216);
  // diera v podlahe šijacej sály
  b.fillStyle='#0c0a12';b.fillRect(1400,FY[2],200,24);
  // sklad: role látok
  for(let x=450;x<2600;x+=130){for(let i=0;i<3;i++){b.fillStyle=['#7a3a4a','#3a5a8a','#6a8a3a','#8a6a2a','#5a3a7a'][(x/130+i|0)%5];b.beginPath();b.roundRect(x+i*6,FY[0]-60-i*50,110,44,20);b.fill()}}
  // dielňa: figuríny, stôl, nožnice na stene
  b.fillStyle='#5a3a24';b.fillRect(500,FY[1]-70,320,12);b.fillRect(510,FY[1]-58,8,58);b.fillRect(802,FY[1]-58,8,58);
  for(let i=0;i<6;i++){b.fillStyle=['#c84a4a','#4a7ac8','#e8c040','#6ac87a'][i%4];b.fillRect(520+i*48,FY[1]-90,40,20)}
  // skriňa
  b.fillStyle='#4a2a1a';b.fillRect(260,FY[1]-200,120,200);b.fillStyle='#3a1e12';b.fillRect(266,FY[1]-194,52,188);b.fillRect(322,FY[1]-194,52,188);b.fillStyle='#d9ad45';b.fillRect(314,FY[1]-110,4,14);b.fillRect(324,FY[1]-110,4,14);
  b.fillStyle='#4a2a1a';b.fillRect(1620,FY[2]-200,120,200);b.fillStyle='#0c0806';b.fillRect(1626,FY[2]-194,108,188);
  // okná
  for(const [x,f] of [[1000,1],[2200,1],[600,2],[2300,2],[1400,3],[2400,3]]){const bot=FY[f]-80,top=bot-100;b.fillStyle='#1a1028';b.fillRect(x-36,top-6,72,112);const gr=b.createLinearGradient(0,top,0,bot);gr.addColorStop(0,'#2f3f78');gr.addColorStop(1,'#1a2148');b.fillStyle=gr;b.fillRect(x-30,top,60,100);b.fillStyle='#4a2a3a';b.fillRect(x-2,top,4,100);b.fillRect(x-30,top+48,60,4);
    b.fillStyle='rgba(200,80,120,.5)';b.fillRect(x-44,top-10,18,120);b.fillRect(x+26,top-10,18,120)}
  // izba s gombíkmi: obrovské gombíky na stene
  for(let i=0;i<6;i++){const x=180+i*190,y=FY[2]-150;b.fillStyle=['#c84a4a','#4a7ac8','#e8c040'][i%3];b.beginPath();b.arc(x,y,34,0,TAU);b.fill();b.fillStyle='rgba(0,0,0,.35)';for(const [dx,dy] of [[-9,-9],[9,-9],[-9,9],[9,9]]){b.beginPath();b.arc(x+dx,y+dy,5,0,TAU);b.fill()}}
  // povala: klbká, trámy
  b.strokeStyle='#1a120c';b.lineWidth=16;for(let x=900;x<2900;x+=400){b.beginPath();b.moveTo(x,FY[3]);b.lineTo(x+200,FY[3]-216);b.lineTo(x+400,FY[3]);b.stroke()}
  // podlahy
  for(let f=0;f<4;f++)for(const [a,c] of H.SEGS[f]){const y=FY[f];b.fillStyle=f===0?'#3a3034':'#4a3030';b.fillRect(a-20,y,c-a+40,24);b.fillStyle=f===0?'#4a4044':'#6a4a44';b.fillRect(a-20,y,c-a+40,5)}
  for(let f=0;f<4;f++){const ss=H.SEGS[f],a=ss[0][0],c=ss[ss.length-1][1],top=FY[f]-216;b.fillStyle='#140c12';b.fillRect(a-40,top,40,240);b.fillRect(c,top,40,240)}
  for(const l of H.LADDERS){if(!l.hide){b.fillStyle='#0a0608';b.fillRect(l.x-34,FY[l.to],68,24)}}
};
H.drawBack=E=>{const g=E.g,S=E.S,h=S.h,TAU=E.TAU;
  {const x=MIRROR,bot=FY[1];if(!E.pic('_zrkadlo',x,bot+2,200)){g.fillStyle='#b88a3a';g.beginPath();g.ellipse(x,bot-100,44,84,0,0,TAU);g.fill();const gr=g.createRadialGradient(x,bot-100,4,x,bot-100,80);gr.addColorStop(0,'#cfe0ff');gr.addColorStop(1,'#3a3f9a');g.fillStyle=gr;g.beginPath();g.ellipse(x,bot-100,34,74,0,0,TAU);g.fill()}}
  // cievky a nite
  for(const sp of SPOOLS){const on=h.rope[sp.rope],x=sp.x,y=FY[sp.f]-30;if(E.IMG.cievka){g.save();if(on)g.filter='saturate(.2) brightness(.7)';E.pic('cievka',x,y+24,48);g.restore();continue}g.fillStyle='#8a5a2a';g.fillRect(x-16,y-22,32,6);g.fillRect(x-16,y+16,32,6);g.fillStyle=on?'#7a5a3a':['#e05a6a','#5ab0e0','#e0c05a'][SPOOLS.indexOf(sp)];g.fillRect(x-12,y-16,24,32)}
  for(const l of H.LADDERS){if(!l.hide||(l.off&&l.off(E)))continue;const col={r1:'#e05a6a',r2:'#5ab0e0',r3:'#e0c05a'}[l.id];g.strokeStyle=col;g.lineWidth=4;g.beginPath();g.moveTo(l.x,FY[l.to]-40);for(let y=FY[l.to]-40;y<FY[l.from];y+=20)g.lineTo(l.x+Math.sin(y/30+S.time*2)*3,y);g.stroke();g.fillStyle=col;for(let y=FY[l.to];y<FY[l.from];y+=40){g.beginPath();g.arc(l.x,y,5,0,TAU);g.fill()}}
  // šijacie stroje
  for(const mx of [M1,M2]){const bot=FY[1],down=machDown(h.mach,mx);if(E.IMG['sijaci-stroj']){E.pic('sijaci-stroj',mx+46,bot+2,165);g.fillStyle='#d8dce4';g.fillRect(mx-3,bot-112,6,down?104:40);continue}g.fillStyle='#2a2a30';g.fillRect(mx-70,bot-70,140,12);g.fillRect(mx-60,bot-58,10,58);g.fillRect(mx+50,bot-58,10,58);
    g.fillStyle='#1a1a1e';g.beginPath();g.roundRect(mx-50,bot-160,110,30,10);g.fill();g.fillRect(mx+30,bot-140,30,70);g.fillStyle='#d9ad45';g.fillRect(mx-40,bot-150,60,4);
    g.fillStyle='#ccc';g.fillRect(mx-4,bot-130,8,down?120:50);g.fillStyle='#1a1a1e';g.fillRect(mx-12,bot-136,24,10)}
  // kolovrat a Pradiarka
  {const x=WHEEL,bot=FY[3],spin=h.done?0:S.time*4;if(E.IMG['pradiarka-pradie-1']){if(h.done){E.pic('kolovrat',x+80,bot+2,130);E.pic('pradiarka-usmev',x-70,bot+2,165)}else E.pic('pradiarka-pradie-'+(1+Math.floor(S.time*3)%2),x-20,bot+2,175);
    if(!h.done){g.fillStyle='rgba(255,240,200,.8)';g.font='600 19px "EB Garamond"';g.textAlign='center';g.fillText('pradie, pradie…',x-90,bot-190)}}else{g.save();g.translate(x+70,bot-90);g.rotate(spin);g.strokeStyle='#8a5a2a';g.lineWidth=5;g.beginPath();g.arc(0,0,60,0,TAU);g.stroke();for(let i=0;i<8;i++){g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(i*TAU/8)*60,Math.sin(i*TAU/8)*60);g.stroke()}g.restore();
    g.fillStyle='#6a4a2a';g.fillRect(x+40,bot-30,70,8);g.fillRect(x+66,bot-90,8,60);
    g.strokeStyle='rgba(240,230,255,.7)';g.lineWidth=1.5;g.beginPath();g.moveTo(x+10,bot-120);g.lineTo(x+70,bot-90);g.stroke();
    // Pradiarka (dočasná kresba)
    g.save();g.translate(-90,0);g.fillStyle='#6a3a6a';g.beginPath();g.moveTo(x-40,bot);g.lineTo(x-20,bot-110);g.lineTo(x+20,bot-110);g.lineTo(x+30,bot);g.fill();
    g.fillStyle='#f2d4b8';g.beginPath();g.arc(x,bot-130,20,0,TAU);g.fill();g.fillStyle='#d8b04a';g.beginPath();g.arc(x,bot-138,21,Math.PI,0);g.fill();g.fillRect(x-22,bot-138,8,70);
    g.fillStyle='#2a1a12';if(h.done){g.beginPath();g.arc(x+6,bot-130,2.5,0,TAU);g.arc(x-6,bot-130,2.5,0,TAU);g.fill()}else{g.fillRect(x+2,bot-131,8,2);g.fillRect(x-10,bot-131,8,2)}
    g.fillStyle='#f2d4b8';g.save();g.translate(x+12,bot-100);g.rotate(h.done?.5:-.3+Math.sin(S.time*8)*.3);g.fillRect(0,-3,34,7);g.restore();
    if(!h.done){g.fillStyle='rgba(255,240,200,.8)';g.font='600 19px "EB Garamond"';g.textAlign='center';g.fillText('pradie, pradie…',x,bot-170)}g.restore()}}
  // modré klbko
  {const b=h.blue;if(!b.caught&&!S.items.some(i=>i.id==='blue')&&S.p.carry!=='blue'){g.save();g.translate(b.x,FY[3]-16);g.rotate(b.x/16);g.shadowColor='#fff';g.shadowBlur=14;if(!E.pic('klbko-modre',0,16,32))ball(g,'#4a8ae0',16);g.restore()}}
  // cievky v sklade
  for(const s of h.spools){g.save();g.translate(s.x,FY[0]-22);g.rotate(s.r);if(E.pic('cievka',0,22,44)){g.restore();continue}g.fillStyle='#8a5a2a';g.beginPath();g.arc(0,0,22,0,TAU);g.fill();g.fillStyle='#c84a6a';g.beginPath();g.arc(0,0,15,0,TAU);g.fill();g.fillStyle='#3a2414';g.beginPath();g.arc(0,0,4,0,TAU);g.fill();g.restore()}
};
function ball(g,col,r){g.fillStyle=col;g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.fill();g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=2;for(let i=-1;i<=1;i++){g.beginPath();g.ellipse(0,0,r*.9,r*.4,i*.9,0,Math.PI*2);g.stroke()}}
H.drawActors=(E,layer)=>{const g=E.g,S=E.S,h=S.h,TAU=E.TAU;
  if(layer==='back'){const fg=h.fig,x=fg.x,y=FY[1];if(E.IMG['figurina-1']){const k='figurina-'+(1+Math.floor(fg.st*(fg.state==='chase'?9:4))%4);E.pic(k,x,y+2,185,fg.face<0);if(fg.state==='chase'){g.fillStyle='#ffe08a';g.font='600 26px "EB Garamond"';g.textAlign='center';g.fillText('!',x,y-205)}return}
    g.save();g.translate(x,y);if(fg.face<0)g.scale(-1,1);const sw=fg.state==='chase'?Math.sin(fg.st*14)*.15:Math.sin(fg.st*4)*.06;g.rotate(sw);
    g.fillStyle='#5a3a24';g.fillRect(-3,-60,6,60);g.fillRect(-24,-4,48,6);g.fillStyle='#e8d8c0';g.beginPath();g.moveTo(-28,-160);g.quadraticCurveTo(-36,-110,-24,-60);g.lineTo(24,-60);g.quadraticCurveTo(36,-110,28,-160);g.closePath();g.fill();
    g.fillStyle='#c84a6a';g.fillRect(-28,-120,56,10);for(let i=0;i<4;i++){g.fillStyle='#ccc';g.fillRect(-20+i*12,-150+((i*7)%10),2,12)}
    g.fillStyle='#5a3a24';g.fillRect(-4,-176,8,16);g.fillStyle='#e8d8c0';g.beginPath();g.ellipse(0,-182,12,8,0,0,TAU);g.fill();
    if(fg.state==='chase'){g.fillStyle='#ffe08a';g.font='600 26px "EB Garamond"';g.textAlign='center';g.fillText('!',0,-200)}g.restore();return}
  for(const n of h.needles){if(n.down&&!h.done)continue;const y=n.down?FY[n.f]-6:FY[n.f]-n.y;g.save();g.translate(n.x,y);if(n.dir<0)g.scale(-1,1);if(n.down)g.rotate(0);
    if(E.IMG.ihla){g.save();g.rotate(-2.27);E.pic('ihla',0,40,80);g.restore();g.restore();continue}
    g.fillStyle='#d8dce4';g.beginPath();g.moveTo(34,0);g.lineTo(-30,-3);g.lineTo(-30,3);g.fill();g.strokeStyle='#555';g.lineWidth=1.5;g.beginPath();g.ellipse(-24,0,5,2,0,0,TAU);g.stroke();
    if(!n.down){g.strokeStyle='rgba(220,80,120,.8)';g.lineWidth=2;g.beginPath();g.moveTo(-24,0);for(let i=1;i<6;i++)g.lineTo(-24-i*14,Math.sin(S.time*10+i)*5);g.stroke()}g.restore()}};
H.drawItem=(E,id,x,y,s=1)=>{const g=E.g;g.save();g.translate(x,y);g.scale(s,s);const ik={red:'klbko-cervene',gold:'klbko-zlate',blue:'klbko-modre'}[id];if(ik&&E.pic(ik,0,15,30)){g.restore();return}ball(g,{red:'#d84a4a',gold:'#e8c040',blue:'#4a8ae0'}[id]||'#ccc',14);g.restore()};
H.drawToy=(E,t,x,y)=>{const g=E.g,TAU=E.TAU;g.save();g.translate(x,y);g.shadowColor='#ffd6f0';g.shadowBlur=16;
  if(t.k==='buttons'){for(let i=0;i<5;i++){g.fillStyle=['#d84a4a','#4a8ae0','#e8c040','#6ac87a','#e05a8a'][i];g.beginPath();g.arc(Math.cos(i*1.25)*12,Math.sin(i*1.25)*12,5,0,TAU);g.fill()}}
  else if(t.k==='thimble'){g.fillStyle='#c0c0c8';g.beginPath();g.moveTo(-10,10);g.lineTo(-8,-8);g.quadraticCurveTo(0,-14,8,-8);g.lineTo(10,10);g.fill()}
  else{g.fillStyle='#e05a8a';g.fillRect(-18,-6,36,10);g.fillRect(10,-6,8,24);g.fillStyle='#fff';for(let i=0;i<4;i++)g.fillRect(-16+i*9,-6,3,10)}
  g.restore()};
H.lights=(E,hole)=>{const h=E.S.h;hole(MIRROR,FY[1]-100,150,.7);hole(WHEEL,FY[3]-110,260,.6);hole(M1,FY[1]-100,140,.45);hole(M2,FY[1]-100,140,.45);hole(h.fig.x,FY[1]-110,130,.45);
  for(const sp of SPOOLS)hole(sp.x,FY[sp.f]-30,90,.45);for(const n of h.needles)hole(n.x,FY[n.f]-n.y,70,.4);if(!h.blue.caught)hole(h.blue.x,FY[3]-20,80,.5);
  for(const [x,f] of [[1000,1],[2200,1],[600,2],[2300,2],[1400,3],[2400,3]])hole(x,FY[f]-130,130,.4)};
H.drawTitle=E=>{const g=E.g,VW=E.VW,VH=E.VH,TAU=E.TAU,t=E.S.time;const rg=g.createRadialGradient(VW/2,VH*.5,10,VW/2,VH*.5,560);rg.addColorStop(0,'#3a2440');rg.addColorStop(1,'#07050c');g.fillStyle=rg;g.fillRect(0,0,VW,VH);
  g.save();g.translate(VW/2,VH*.6);g.rotate(t*2);g.strokeStyle='#8a5a2a';g.lineWidth=8;g.beginPath();g.arc(0,0,130,0,TAU);g.stroke();for(let i=0;i<8;i++){g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(i*TAU/8)*130,Math.sin(i*TAU/8)*130);g.stroke()}g.restore();
  g.strokeStyle='rgba(240,200,230,.6)';g.lineWidth=2;g.beginPath();for(let x=0;x<VW;x+=10)g.lineTo(x,VH*.6+Math.sin(x/60+t*3)*20-160);g.stroke();
  E.sp('b:idle-L-'+(Math.floor(t*4)%4),VW/2+360,VH-70,1.1)};
function memScene(E,m){const g=E.g,VW=E.VW,TAU=E.TAU,cx=VW/2,cy=330;const gr=g.createRadialGradient(cx,cy,20,cx,cy,380);gr.addColorStop(0,'#ffe8c8');gr.addColorStop(.6,'#a8705a');gr.addColorStop(1,'rgba(40,20,30,0)');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,380,0,TAU);g.fill();
  g.fillStyle='rgba(70,40,30,.85)';g.beginPath();g.arc(cx-60,cy-60,30,0,TAU);g.fill();g.beginPath();g.moveTo(cx-110,cy+120);g.lineTo(cx-90,cy-30);g.lineTo(cx-30,cy-30);g.lineTo(cx-10,cy+120);g.fill();
  g.fillStyle='#22336e';const k=Math.min(1,m/5);g.save();g.translate(cx+30,cy+10);g.scale(1+k*.3,1+k*.3);g.beginPath();g.moveTo(0,0);g.lineTo(-26,-16);g.lineTo(-26,16);g.fill();g.beginPath();g.moveTo(0,0);g.lineTo(26,-16);g.lineTo(26,16);g.fill();g.beginPath();g.arc(0,0,6,0,TAU);g.fill();g.restore();
  g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=1.5;g.beginPath();g.moveTo(cx-30,cy-10);g.quadraticCurveTo(cx,cy-40-Math.sin(m*4)*10,cx+20,cy+4);g.stroke()}
LUMI2E.run(H);
}
