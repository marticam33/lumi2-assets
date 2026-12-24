// LUMI 2 – Dom 4: Kolotoč
// Nočná púť v zrkadlovom svete. Keď stíchla hudba flašinetu, drevené koníky zoskočili z kolotoča a cválajú po púti.
// Nová schopnosť: kotúľajúca sa hlava (prejde úzkou dierou). Úloha: opraviť flašinet – kľučka zo strelnice,
// valec s melódiou zo strašidelného vláčika, mech z vrcholu ruského kola.
{
const FY=[1200,960,720,480];
const ORGAN=1330,STAND=850,HOLE=520,SWITCH=1150,GATE=2900,WHEEL={x:2350,cy:720,r:240},SLIDE=2680,MIRROR=120;
const H={
  fgHouse:[['konik',0,260],['girlanda',1,120],['stanok',0,260]],house:{k:'rez',fy:[980,762,508,265],x:[0,3072],sky:'#0b1226'},n:4,name:'Kolotoč',next:5,W:3200,FY,
  SEGS:[[[300,1200],[1800,3000]],[[60,3140]],[[1250,1950]],[[2100,2700]]],
  ROOMS:[[0,300,1200,'Rúry pod pódiom'],[0,1800,3000,'Strašidelný vláčik'],[1,60,600,'Vchod na púť'],[1,600,1100,'Strelnica'],[1,1100,2100,'Kolotoč'],
    [1,2100,2600,'Ruské kolo'],[1,2600,3140,'Pri vláčiku'],[2,1250,1950,'Strecha kolotoča'],[3,2100,2700,'Vrchol ruského kola']],
  LADDERS:[{x:1960,from:1,to:2,off:E=>E.S.p.isHead}],
  PASS:[
    {id:'gate',a:{f:1,x:GATE},b:{f:0,x:2950},la:'↓ vojsť do strašidelného vláčika',lb:'↓ von z vláčika',lock:E=>!E.S.h.gate,lockMsg:'Brána vláčika je zamknutá. Zámok ovláda nejaký vypínač… niekde dolu pod púťou?',msg:'Strašidelný vláčik! Brrr… je to len z papiera. Snáď.'},
    {id:'slide',a:{f:3,x:SLIDE},b:{f:1,x:2640},la:'↓ zošmyknúť sa toboganom',lb:'↓ vyliezť po toboganu hore',msg:'Juchúúú!'}],
  start:{f:1,x:240},
  items:[{id:'valec',x:1880,f:0},{id:'mech',x:2200,f:3}],
  toys:[{f:0,x:900,k:'balloon',msg:'Elin balónik! Ešte stále lieta.'},{f:2,x:1600,k:'ticket',msg:'Elin lístok na kolotoč! Schovám ho.'},{f:0,x:2550,k:'bear',msg:'Elin plyšový macko z púte!'}],
  names:{klucka:'kľučka flašinetu',valec:'valec s melódiou',mech:'mech flašinetu'},
  pickMsg:{valec:'Valec s melódiou! Má na sebe malé kovové hroty.',mech:'Mech flašinetu! Fúka, keď ho stlačím.',klucka:'Kľučka od flašinetu! Výhra zo strelnice.'},
  images:{rez:'img/dom4/rez-domu.webp',ruka:'img/kost/ruka.webp',hlava:'img/kost/hlava-1.webp','flasinet':'img/dom4/flasinet.webp','ruske-kolo':'img/dom4/ruske-kolo.webp','strelnica':'img/dom4/strelnica.webp','kacicka':'img/dom4/kacicka.webp','strasidlo':'img/dom4/strasidlo.webp','konik-hnedy':'img/dom4/konik-hnedy.webp','konik-zlty':'img/dom4/konik-zlty.webp','konik-skok':'img/dom4/konik-skok.webp','konik-cval-1':'img/dom4/konik-cval-1.webp','konik-cval-2':'img/dom4/konik-cval-2.webp','konik-cval-3':'img/dom4/konik-cval-3.webp','konik-cval-4':'img/dom4/konik-cval-4.webp','konik-cval-5':'img/dom4/konik-cval-5.webp','konik-cval-6':'img/dom4/konik-cval-6.webp','dom4-put':'img/dom4/dom4-put.webp','dom4-vlacik':'img/dom4/dom4-vlacik.webp',memory:'img/dom4/spomienka-smiech.webp'},
  intro:[[0,'Za zrkadlom bola púť.'],[1.4,'Svetielka, cukrová vata… a ticho.'],[2.8,'Flašinet prestal hrať a drevené koníky zoskočili z kolotoča.'],[4.2,'Teraz cválajú po púti a nikoho nepustia ďalej.']],
  memory:{wait:7,lines:[[1.2,80,'Púť pri rieke, kedysi dávno.','700 30px "Cinzel Decorative",serif'],[3.4,560,'Ela sedela na bielom koníkovi a smiala sa tak, že sa smial celý kolotoč.','600 27px "EB Garamond"'],[5.4,600,'Tor si ten smiech pamätá. Je ako svetlo.','600 31px "EB Garamond"']],draw(E,m){memScene(E,m)}},
  dark:(E,f)=>f===0?'rgba(4,3,8,.88)':'rgba(10,6,24,.5)'
};
H.init=E=>({gate:false,parts:{klucka:false,valec:false,mech:false},music:false,hits:0,hand:null,head:null,ride:null,
  ducks:[0,1,2].map(i=>({x:700+i*110,dir:1,down:0})),
  horses:[{x:900,base:1450,dir:1,col:'#f4f0e8',ph:0,state:'roam',st:0},{x:1700,base:1600,dir:-1,col:'#e8c070',ph:2,state:'roam',st:0},{x:2400,base:1750,dir:1,col:'#c87a6a',ph:4,state:'roam',st:0}],
  ghosts:[2100,2400,2700].map((x,i)=>({x,ph:i*1.1})),seat:0,spin:0});
H.onStart=E=>{setTimeout(()=>E.say('Púť! Ela vždy chcela ísť na kolotoč…',3),400);
  setTimeout(()=>E.hint('goal','Oprav flašinet pri kolotoči: chýba kľučka, valec s melódiou a mech.',8),3800)};
H.goals=E=>{const q=E.S.h.parts;return{title:'Oprav flašinet',list:[[q.klucka,'kľučka (strelnica)'],[q.valec,'valec s melódiou'],[q.mech,'mech'],[E.S.h.music,'zahrať melódiu']]}};
H.noPick=E=>E.S.p.isHead;
H.jumpV=E=>E.S.p.isHead?430:640;
H.speed=E=>E.S.p.isHead?300:215;

function throwHand(E,tx,ty,done){const S=E.S,h=S.h,p=S.p;if(h.hand)return;h.hand={tx,ty,t:0,phase:'out',done};p.face=tx>p.x?'R':'L';E.sfx.rattle();E.tone(500,.2,'triangle',.08,300)}
function wheelBottom(E){const a=(E.S.time*.35)%(Math.PI*2/8);return a<.12||a>Math.PI*2/8-.12}
H.interact=(E,near)=>{const S=E.S,h=S.h,p=S.p,c=p.carry;
  if(p.isHead){if(p.f===0&&Math.abs(p.x-SWITCH)<50&&!h.gate)return{label:'↓ hlavou stlačiť vypínač',act:()=>{h.gate=true;E.sfx.lever();E.sfx.secret();E.say('Cvak! Niekde hore sa odomkla brána vláčika.',3)}};
    return{label:'↓ vrátiť hlavu k telu',act:()=>headBack(E)}}
  if(p.f===1&&Math.abs(p.x-HOLE)<40)return{label:'↓ odkotúľať hlavu do diery',act:()=>{if(!S.seen.head){S.seen.head=1;E.hint('headh','Nová schopnosť: hlava sa kotúľa úzkymi dierami. ↓ ju vráti k telu.',9)}
    h.head={f:1,x:p.x};E.dropCarry();p.isHead=true;E.sfx.rattle();S.fade=.4;setTimeout(()=>{E.warp(0,330);E.say('Som len hlava! Kotúľam sa… a vidím všetko zdola.',3)},150)}};
  if(p.f===1&&Math.abs(p.x-STAND)<60&&!h.parts.klucka&&!S.items.some(i=>i.id==='klucka'))return{label:'↓ hodiť ruku na terč ('+h.hits+'/3)',act:()=>throwHand(E,STAND,FY[1]-170,()=>{
      const d=h.ducks.filter(k=>!k.down).sort((a,b)=>Math.abs(a.x-STAND)-Math.abs(b.x-STAND))[0];
      if(d&&Math.abs(d.x-STAND)<46){d.down=1;h.hits++;E.sfx.place();E.say(['Zásah!','Druhá kačička!','Tri z troch!'][h.hits-1],1.6);
        if(h.hits>=3)setTimeout(()=>{S.items.push({id:'klucka',x:STAND+40,f:1});E.sfx.toy();E.say('Výhra! Kľučka od flašinetu.',2.6)},600)}
      else{E.sfx.wrong();E.say('Vedľa! Musím hodiť, keď je kačička presne predo mnou.',2.6)}})};
  if(p.f===1&&Math.abs(p.x-ORGAN)<70&&!h.music){
    if(c&&h.parts[c]===false)return{label:'↓ vložiť '+H.names[c],act:()=>{h.parts[c]=true;p.carry=null;E.sfx.place();const n=Object.values(h.parts).filter(Boolean).length;E.say(n<3?'Sedí! Ešte '+(3-n)+'.':'Flašinet je celý! Teraz zatočiť kľučkou.',2.6)}};
    if(Object.values(h.parts).every(Boolean))return{label:'↓ zatočiť kľučkou',act:()=>E.mini(()=>playMusic(E))};
    return{label:'↓ flašinet',act:()=>{const m=Object.entries(h.parts).filter(([k,v])=>!v).map(([k])=>H.names[k]);E.say('Starý flašinet. Chýba: '+m.join(', ')+'.',3.4)}}}
  if(p.f===1&&Math.abs(p.x-WHEEL.x)<60)return{label:'↓ nastúpiť do gondoly',act:()=>{if(!wheelBottom(E)){E.say('Počkám, kým príde gondola dolu…',1.8);h.wantRide=1;return}ride(E,1)}};
  if(p.f===3&&Math.abs(p.x-WHEEL.x)<60)return{label:'↓ nastúpiť do gondoly',act:()=>ride(E,-1)};
  if(p.f===1&&Math.abs(p.x-MIRROR)<60)return{label:'↓ zrkadlo',act:()=>E.say('Zrkadlo, ktorým som prišiel. Ela je ďalej.',2.4)};
  return null};
function headBack(E){const S=E.S,p=S.p,h=S.h;S.fade=.4;E.sfx.rattleUp();setTimeout(()=>{E.warp(h.head.f,h.head.x);p.isHead=false;h.head=null;E.assemble()},150)}
function ride(E,dir){const S=E.S,h=S.h;h.ride={t:0,dir};h.wantRide=0;S.cut=1;E.sfx.secret()}
function playMusic(E){const S=E.S,h=S.h;h.music=true;S.cut=1;E.sfx.organ&&E.sfx.organ(0.5);const mel=[523,659,784,659,523,784,880,784,659,523,587,659];mel.forEach((f,i)=>{E.tone(f,.38,'triangle',.1,0,i*.3);E.tone(f/2,.38,'sine',.06,0,i*.3)});
  E.say('Hrá! Ťa-ra-ra-ra…',2.6);for(const hr of h.horses){hr.state='home';hr.st=0}
  setTimeout(()=>{E.say('Koníky sa vracajú na kolotoč! A kolotoč sa točí…',3.2)},3000);
  setTimeout(()=>{E.say('Ten smiech… počujem Elin smiech!',3);E.sfx.memory()},7000);
  setTimeout(()=>{S.fade=1.2;setTimeout(()=>E.finish(),900)},10500)}

H.update=(E,dt)=>{const S=E.S,h=S.h,p=S.p;
  if(h.music)h.spin+=dt*1.2;
  if(h.hand){const a=h.hand;a.t+=dt;if(a.phase==='out'){if(a.t>=.45){a.phase='back';a.t=0;a.done&&a.done()}}else if(a.t>=.45)h.hand=null}
  for(const d of h.ducks){if(d.down)continue;d.x+=d.dir*100*dt;if(d.x>1010){d.x=1010;d.dir=-1}if(d.x<690){d.x=690;d.dir=1}}
  if(h.wantRide&&wheelBottom(E)&&p.f===1&&Math.abs(p.x-WHEEL.x)<60&&!S.cut)ride(E,1);
  if(h.ride){const r=h.ride;r.t+=dt;{const k=Math.min(1,r.t/3),ang=r.dir>0?k*Math.PI:Math.PI-k*Math.PI;p.x=WHEEL.x+Math.sin(ang)*WHEEL.r;p.y=WHEEL.cy+Math.cos(ang)*WHEEL.r+30}if(r.t>=3){h.ride=null;S.cut=0;E.warp(r.dir>0?3:1,WHEEL.x+(r.dir>0?0:0));S.cp={f:p.f,x:p.x};E.say(r.dir>0?'Hore! Vidím celú púť.':'Dole, pekne pomaly.',2)}}
  updHorses(E,dt);updGhosts(E,dt);updSeat(E,dt);
  if(S.cut)return;
  if(p.f===1&&p.x>600&&p.x<2700&&!h.music)E.hint('horse','Drevené koníky cválajú! Kôpku kostí preskočia – rozpad (↓) ťa ochráni.',9);
  if(p.f===1&&Math.abs(p.x-STAND)<200)E.hint('stand','Strelnica! Hoď ruku (↓), keď je kačička presne pred tebou.',8);
  if(p.f===1&&Math.abs(p.x-HOLE)<160)E.hint('hole','Úzka diera pod stánkom. Celý sa nezmestím… ale hlava áno.',7);
  if(p.f===1&&p.x>2600&&!h.gate)E.hint('gate','Strašidelný vláčik je zamknutý.',5);
  if(p.f===0&&p.x>1700)E.hint('ghost','Strašidlá vyskakujú! Keď sa zachvejú, uskoč alebo sa rozpadni.',7);
  if(p.f===3)E.hint('seat','Reťazový kolotoč! Sedačky sa hojdajú cez plošinu – pri nich sa rozpadni.',8);
};
function updHorses(E,dt){const S=E.S,h=S.h,p=S.p;
  for(const hr of h.horses){hr.st+=dt;hr.ph+=dt*6;
    if(hr.state==='home'){const t=hr.base;hr.dir=Math.sign(t-hr.x)||hr.dir;hr.x+=hr.dir*Math.min(260*dt,Math.abs(t-hr.x));if(Math.abs(t-hr.x)<2)hr.state='ride';continue}
    if(hr.state==='ride')continue;
    const same=p.f===1&&p.mode!=='climb'&&!p.isHead&&!S.cut;let sp=140;
    if(hr.state==='roam'){if(same&&Math.abs(p.x-hr.x)<300&&!E.hidden()&&Math.sign(p.x-hr.x)===hr.dir){hr.state='charge';hr.st=0;E.tone(330,.15,'square',.05);E.npcSay(['Íhaha!','Hijó!','Cval-cval!'][Math.floor(Math.random()*3)],hr.x,1,1.4,'#f4e8d0')}}
    else if(hr.state==='charge'){sp=250;if(hr.st>2.2||!same){hr.state='roam';hr.st=0}}
    hr.x+=hr.dir*sp*dt;if(hr.x>2650){hr.x=2650;hr.dir=-1}if(hr.x<640){hr.x=640;hr.dir=1}
    // pri kôpke koník preskočí, inak zvalí
    if(same&&Math.abs(p.x-hr.x)<55&&p.y>FY[1]-120){if(E.hidden()){if(!hr.jumped){hr.jumped=1;if(!S.seen.hjump){S.seen.hjump=1;E.npcSay('Hop! Iba kopa kostí.',hr.x,1,1.6,'#f4e8d0')}}}else E.hurt('Bum! Koník ma zrazil!',hr.x)}else hr.jumped=0}}
function ghostUp(g,t){const c=(t*.7+g.ph)%2.8;return c<.5?0:c<.9?(c-.5)/.4:c<1.5?1:c<1.8?1-(c-1.5)/.3:0}
function updGhosts(E,dt){const S=E.S,p=S.p;if(p.f!==0||p.x<1700)return;for(const g of S.h.ghosts){const u=ghostUp(g,S.time);if(u>.7&&!E.hidden()&&Math.abs(p.x-g.x)<40){if(E.hurt('Búúú! Strašidlo ma vyľakalo… až mi odletela kosť!',g.x))E.sfx.whine()}}}
function updSeat(E,dt){const S=E.S,h=S.h,p=S.p;h.seat+=dt;if(p.f!==3)return;const x=seatX(E);if(!E.hidden()&&Math.abs(p.x-x)<36&&p.y>FY[3]-90)E.hurt('Bác! Sedačka!',x)}
const seatX=E=>2580+Math.sin(E.S.h.seat*1.6)*110;

// ---------- kreslenie ----------
H.buildBG=(E,b)=>{const W=3200,TAU=E.TAU,rnd=E.rnd;
  const sky=b.createLinearGradient(0,0,0,FY[1]);sky.addColorStop(0,'#0c0626');sky.addColorStop(1,'#2a1848');b.fillStyle=sky;b.fillRect(0,0,W,FY[1]+24);
  b.fillStyle='#fff6d8';for(let i=0;i<220;i++){b.globalAlpha=rnd(.2,.85);b.fillRect(rnd(0,W),rnd(0,FY[1]-180),2,2)}b.globalAlpha=1;
  b.fillStyle='#f4ecc8';b.beginPath();b.arc(700,130,42,0,TAU);b.fill();
  if(E.IMG['dom4-put']){const im=E.IMG['dom4-put'],hh=420;for(let i=0;i<4;i++)E.cover(b,im,i*800,FY[1]-hh,800,hh,.75,i%2===1);const fg=b.createLinearGradient(0,FY[1]-hh,0,FY[1]);fg.addColorStop(0,'rgba(12,6,38,1)');fg.addColorStop(.35,'rgba(12,6,38,.55)');fg.addColorStop(1,'rgba(12,6,38,.5)');b.fillStyle=fg;b.fillRect(0,FY[1]-hh,3200,hh)}
  b.fillStyle='#160e2a';b.beginPath();b.moveTo(0,FY[1]);for(let x=0;x<=W;x+=60)b.lineTo(x,FY[1]-120-Math.sin(x/300)*40);b.lineTo(W,FY[1]);b.fill();
  // girlandy so žiarovkami
  for(let x=0;x<W;x+=400){for(let i=0;i<=10;i++){const xx=x+i*40,yy=FY[1]-260+Math.sin(i/10*Math.PI)*40;b.fillStyle=['#ffd27a','#ff7a8a','#7ad0ff','#a0ff9a'][i%4];b.beginPath();b.arc(xx,yy,4,0,TAU);b.fill()}}
  // zem
  b.fillStyle='#1e140c';b.fillRect(0,FY[1]+14,W,1230-FY[1]);
  for(const [a,c] of H.SEGS[0]){b.fillStyle=a<1500?'#0e0c10':'#140a1a';b.beginPath();b.roundRect(a-40,FY[0]-190,c-a+80,214,a<1500?40:20);b.fill()}
  if(E.IMG['dom4-vlacik']){for(let i=0;i<2;i++)E.cover(b,E.IMG['dom4-vlacik'],1800+i*600,FY[0]-190,600,190,.55,i===1);b.fillStyle='rgba(8,4,16,.35)';b.fillRect(1800,FY[0]-190,1200,190)}
  // rúry pod pódiom
  b.strokeStyle='#4a4a52';b.lineWidth=16;b.beginPath();b.moveTo(300,FY[0]-150);b.lineTo(1200,FY[0]-150);b.stroke();b.lineWidth=10;for(let x=360;x<1200;x+=180){b.beginPath();b.moveTo(x,FY[0]-150);b.lineTo(x,FY[0]-40);b.stroke()}
  b.fillStyle='#0e0c10';b.fillRect(HOLE-14,FY[1],28,FY[0]-FY[1]-190);
  // strašidelný vláčik vo vnútri
  b.fillStyle='rgba(120,40,140,.25)';for(let x=1850;x<3000;x+=120){b.beginPath();b.moveTo(x,FY[0]-190);b.lineTo(x+60,FY[0]-150);b.lineTo(x+120,FY[0]-190);b.fill()}
  b.strokeStyle='#5a4a3a';b.lineWidth=4;b.beginPath();b.moveTo(1800,FY[0]-6);b.lineTo(3000,FY[0]-6);b.stroke();
  // vchod: stánok s cukrovou vatou
  {const x=470,bot=FY[1];b.fillStyle='#e8a0c0';b.fillRect(x-80,bot-120,160,120);b.fillStyle='#fff';for(let i=0;i<8;i++)b.fillRect(x-80+i*20,bot-150,10,30);b.fillStyle='#c84a7a';b.beginPath();b.moveTo(x-95,bot-150);b.lineTo(x,bot-200);b.lineTo(x+95,bot-150);b.fill();b.fillStyle='#0c0a10';b.fillRect(x-60,bot-40,120,40)}
  // strelnica
  {const a=620,c=1080,bot=FY[1];b.fillStyle='#5a2a3a';b.fillRect(a,bot-260,c-a,260);b.fillStyle='#3a1a24';b.fillRect(a+20,bot-230,c-a-40,140);b.fillStyle='#c84a4a';for(let x=a;x<c;x+=40){b.fillStyle=(x/40)%2?'#c84a4a':'#f4e8d0';b.beginPath();b.moveTo(x,bot-260);b.lineTo(x+40,bot-260);b.lineTo(x+20,bot-230);b.fill()}
    b.fillStyle='#8a5a2a';b.fillRect(a+10,bot-70,c-a-20,14);b.fillStyle='#ffd27a';b.font='700 26px "EB Garamond"';b.textAlign='center';b.fillText('STRELNICA',(a+c)/2,bot-268);
    b.strokeStyle='#888';b.lineWidth=3;b.beginPath();b.moveTo(a+40,bot-150);b.lineTo(c-40,bot-150);b.stroke()}
  // ruské kolo – konštrukcia
  {const {x,cy,r}=WHEEL;b.strokeStyle='#6a5a7a';b.lineWidth=10;b.beginPath();b.moveTo(x-120,FY[1]);b.lineTo(x,cy);b.lineTo(x+120,FY[1]);b.stroke()}
  // vláčik – vstupná brána
  {const x=GATE,bot=FY[1];b.fillStyle='#2a1a3a';b.fillRect(x-150,bot-230,300,230);b.fillStyle='#4a2a5a';b.beginPath();b.moveTo(x-170,bot-230);b.lineTo(x,bot-320);b.lineTo(x+170,bot-230);b.fill();
    b.fillStyle='#f4ecc8';b.beginPath();b.arc(x,bot-260,26,0,TAU);b.fill();b.fillStyle='#2a1a3a';b.beginPath();b.arc(x-9,bot-264,6,0,TAU);b.arc(x+9,bot-264,6,0,TAU);b.fill();b.fillRect(x-10,bot-250,20,4);
    b.fillStyle='#a0ff9a';b.font='700 24px "EB Garamond"';b.textAlign='center';b.fillText('STRAŠIDELNÝ VLÁČIK',x,bot-195)}
  // tobogan
  {b.strokeStyle='#d8a040';b.lineWidth=18;b.beginPath();b.moveTo(SLIDE,FY[3]);b.quadraticCurveTo(2780,FY[2],2640,FY[1]-6);b.stroke();b.strokeStyle='#a86a20';b.lineWidth=4;b.stroke()}
  // podlahy
  for(let f=0;f<4;f++)for(const [a,c] of H.SEGS[f]){const y=FY[f];if(f===1){b.fillStyle='#3a2a1a';b.fillRect(a-60,y,c-a+120,16);b.fillStyle='#5a4028';b.fillRect(a-60,y,c-a+120,4);continue}
    b.fillStyle=f===0?'#2a2028':'#5b3c47';b.fillRect(a-20,y,c-a+40,f===0?16:20);if(f>1){b.fillStyle='#8a5a6a';b.fillRect(a-20,y,c-a+40,4)}}
  // plošina na vrchu kolesa: zábradlie
  b.fillStyle='#4a3a5a';for(let x=2100;x<=2700;x+=40)b.fillRect(x,FY[3]-30,5,30);b.fillRect(2090,FY[3]-32,620,6)};
H.drawBack=E=>{const g=E.g,S=E.S,h=S.h,TAU=E.TAU;
  // zrkadlo
  {const x=MIRROR,bot=FY[1];if(!E.pic('_zrkadlo',x,bot+2,200)){g.fillStyle='#b88a3a';g.beginPath();g.ellipse(x,bot-100,44,84,0,0,TAU);g.fill();const gr=g.createRadialGradient(x,bot-100,4,x,bot-100,80);gr.addColorStop(0,'#cfe0ff');gr.addColorStop(1,'#3a3f9a');g.fillStyle=gr;g.beginPath();g.ellipse(x,bot-100,34,74,0,0,TAU);g.fill()}}
  // ruské kolo
  {const {x,cy,r}=WHEEL,RK=E.IMG['ruske-kolo'];if(RK){const sc=(r+30)/133;g.save();g.beginPath();g.rect(x-400,cy-400,800,FY[1]-cy+404);g.clip();g.drawImage(RK,x-135*sc,cy-128*sc,271*sc,320*sc);g.restore()}}
  if(!E.IMG['ruske-kolo']){const {x,cy,r}=WHEEL,a0=S.time*.35;g.strokeStyle='#8a7aa0';g.lineWidth=6;g.beginPath();g.arc(x,cy,r,0,TAU);g.stroke();g.lineWidth=3;for(let i=0;i<8;i++){const a=a0+i*TAU/8;g.beginPath();g.moveTo(x,cy);g.lineTo(x+Math.sin(a)*r,cy+Math.cos(a)*r);g.stroke()}
    for(let i=0;i<8;i++){const a=a0+i*TAU/8,gx=x+Math.sin(a)*r,gy=cy+Math.cos(a)*r;g.fillStyle=['#e05a6a','#5ab0e0','#e0c05a','#6ae08a'][i%4];g.beginPath();g.roundRect(gx-26,gy-6,52,40,8);g.fill();g.fillStyle='rgba(0,0,0,.3)';g.fillRect(gx-20,gy,40,14)}
    g.fillStyle='#ffd27a';g.beginPath();g.arc(x,cy,14,0,TAU);g.fill();
    if(h.ride){const r_=h.ride,k=Math.min(1,r_.t/3),ang=r_.dir>0?k*Math.PI:Math.PI-k*Math.PI,gx=x+Math.sin(ang)*r,gy=cy+Math.cos(ang)*r;g.fillStyle='#ffe08a';g.beginPath();g.roundRect(gx-30,gy-10,60,48,8);g.fill();E.sp('b:idle-R-0',gx,gy+20,.4)}}
  // kolotoč
  {const x=1600,bot=FY[1],sp=h.spin;g.fillStyle='#7a2a4a';g.fillRect(x-330,bot-24,660,24);g.fillStyle='#f4e8d0';g.fillRect(x-330,bot-28,660,6);
    g.fillStyle='#d8a040';g.fillRect(x-8,bot-230,16,206);
    g.fillStyle='#c84a6a';g.beginPath();g.moveTo(x-360,FY[2]+60);g.lineTo(x-310,FY[2]+4);g.lineTo(x+310,FY[2]+4);g.lineTo(x+360,FY[2]+60);g.fill();
    for(let i=0;i<14;i++){g.fillStyle=i%2?'#f4e8d0':'#c84a6a';g.beginPath();g.moveTo(x-350+i*50,FY[2]+60);g.lineTo(x-300+i*50,FY[2]+60);g.lineTo(x-325+i*50,FY[2]+82);g.fill()}
    for(let i=0;i<14;i++){g.fillStyle=['#ffd27a','#ff7a8a','#7ad0ff'][(i+Math.floor(S.time*4))%3];g.beginPath();g.arc(x-325+i*50,FY[2]+86,4,0,TAU);g.fill()}
    for(const px of [-250,-150,0,150,250]){const xx=x+px+(h.music?Math.sin(sp+px)*10:0);g.fillStyle='#d8a040';g.fillRect(xx-3,FY[2]+86,6,bot-28-FY[2]-86)}}
  // flašinet
  {const x=ORGAN,bot=FY[1];if(E.IMG.flasinet){g.save();if(!h.music)g.filter='grayscale(.7) brightness(.8)';E.pic('flasinet',x,bot+2,112);g.restore();const q=h.parts,n=(q.klucka?1:0)+(q.valec?1:0)+(q.mech?1:0);
    if(!h.music){g.fillStyle='rgba(255,230,160,.85)';g.font='600 17px "EB Garamond"';g.textAlign='center';g.fillText(n+'/3',x,bot-120)}
    if(h.music){g.fillStyle='#ffe08a';g.font='600 26px "EB Garamond"';g.textAlign='center';for(let i=0;i<3;i++){const t=(S.time*.8+i/3)%1;g.globalAlpha=1-t;g.fillText('♪',x-20+i*20+Math.sin(t*6)*8,bot-120-t*60)}g.globalAlpha=1}}
  else{g.fillStyle='#6a3a1a';g.beginPath();g.roundRect(x-40,bot-100,80,76,8);g.fill();g.fillStyle='#d8a040';for(let i=0;i<5;i++)g.fillRect(x-30+i*14,bot-94,8,30);
    g.fillStyle='#3a2414';g.fillRect(x-30,bot-24,8,24);g.fillRect(x+22,bot-24,8,24);
    const q=h.parts;if(q.klucka){g.save();g.translate(x+44,bot-60);g.rotate(h.music?S.time*6:0);g.fillStyle='#aaa';g.fillRect(-3,-3,22,6);g.fillStyle='#6a3a1a';g.fillRect(16,-3,6,14);g.restore()}
    if(q.valec){g.fillStyle='#c0c0c8';g.fillRect(x-24,bot-60,48,14)}if(q.mech){g.fillStyle='#8a4a3a';g.fillRect(x-44,bot-50,10,26)}
    if(h.music){g.fillStyle='#ffe08a';g.font='600 26px "EB Garamond"';g.textAlign='center';for(let i=0;i<3;i++){const t=(S.time*.8+i/3)%1;g.globalAlpha=1-t;g.fillText('♪',x-20+i*20+Math.sin(t*6)*8,bot-110-t*60)}g.globalAlpha=1}}}
  // kačičky na strelnici
  for(const d of h.ducks){const y=FY[1]-170;g.save();g.translate(d.x,y);if(d.down){g.scale(1,.25)}if(E.pic('kacicka',0,14,40)){g.restore();continue}g.fillStyle='#f4d03a';g.beginPath();g.ellipse(0,0,20,13,0,0,TAU);g.fill();g.beginPath();g.arc(12,-12,9,0,TAU);g.fill();g.fillStyle='#e07a2a';g.beginPath();g.moveTo(20,-12);g.lineTo(30,-9);g.lineTo(20,-6);g.fill();g.fillStyle='#111';g.beginPath();g.arc(14,-14,2,0,TAU);g.fill();g.restore()}
  {g.fillStyle='rgba(255,230,150,.5)';g.fillRect(STAND-2,FY[1]-200,4,14)}
  // vypínač v rúrach
  {const x=SWITCH,y=FY[0]-50;g.fillStyle='#3a3a42';g.fillRect(x-16,y-30,32,40);g.fillStyle=h.gate?'#4ae07a':'#e04a4a';g.fillRect(x-6,y-24+(h.gate?0:12),12,12)}
  // brána vláčika
  if(!h.gate){g.fillStyle='#5a4a3a';for(let i=0;i<6;i++)g.fillRect(GATE-60+i*22,FY[1]-140,8,140);g.fillRect(GATE-64,FY[1]-120,130,8);g.fillStyle='#d9ad45';g.fillRect(GATE-8,FY[1]-90,16,16)}
  // strašidlá
  for(const gh of h.ghosts){const u=ghostUp(gh,S.time);if(u<=0&&Math.abs(S.p.x-gh.x)>600)continue;const y=FY[0]-10-u*110;if(E.IMG.strasidlo){g.save();g.beginPath();g.rect(gh.x-60,FY[0]-260,120,262);g.clip();E.pic('strasidlo',gh.x,FY[0]+2+(1-u)*70,120);g.restore();
      if(u>0&&u<.7&&Math.abs(S.p.x-gh.x)<300){g.fillStyle='#ffe08a';g.font='600 24px "EB Garamond"';g.textAlign='center';g.fillText('!',gh.x,FY[0]-170)}continue}
    g.save();g.globalAlpha=.3+.7*u;g.fillStyle='#f0f0f8';g.beginPath();g.arc(gh.x,y-40,24,Math.PI,0);g.lineTo(gh.x+24,y);for(let i=0;i<4;i++)g.lineTo(gh.x+24-i*16-8,y-(i%2?0:10));g.lineTo(gh.x-24,y);g.fill();g.fillStyle='#222';g.beginPath();g.arc(gh.x-8,y-44,4,0,TAU);g.arc(gh.x+8,y-44,4,0,TAU);g.fill();g.beginPath();g.ellipse(gh.x,y-30,5,7,0,0,TAU);g.fill();g.restore();
    if(u>0&&u<.7&&Math.abs(S.p.x-gh.x)<300){g.fillStyle='#ffe08a';g.font='600 24px "EB Garamond"';g.textAlign='center';g.fillText('!',gh.x,FY[0]-170)}}
  // hojdajúca sa sedačka
  {const x=seatX(E),y=FY[3]-60;g.strokeStyle='#aaa';g.lineWidth=2;g.beginPath();g.moveTo(2580,FY[3]-240);g.lineTo(x,y);g.stroke();g.fillStyle='#5ab0e0';g.beginPath();g.roundRect(x-22,y,44,26,6);g.fill()}
  // telo bez hlavy, keď sa kotúľa hlava
  if(h.head){g.save();g.globalAlpha=.9;E.sp('b:pile',h.head.x,FY[h.head.f]+4,.9);g.restore()}
};
function drawHorse(E,hr){const g=E.g,TAU=E.TAU,ride=hr.state==='ride',bob=ride?Math.sin(E.S.h.spin*2+hr.base)*14:-Math.abs(Math.sin(hr.ph))*16,x=ride?hr.x+Math.sin(E.S.h.spin+hr.base)*12:hr.x,y=FY[1]-(ride?60:0)+bob;
  if(E.IMG['konik-cval-1']){const white=hr.col==='#f4f0e8',k=white?(hr.jumped?'konik-skok':ride?'konik-cval-2':'konik-cval-'+(1+Math.floor(hr.ph/1.2)%6)):(hr.col==='#e8c070'?'konik-zlty':'konik-hnedy');
    g.save();g.translate(x,y+(white?0:4));if(!white&&!ride)g.rotate(Math.sin(hr.ph)*.06*hr.dir);E.pic(k,0,0,white?130:140,hr.dir<0);g.restore();
    if(hr.state==='charge'){g.fillStyle='#ffe08a';g.font='600 26px "EB Garamond"';g.textAlign='center';g.fillText('!',x,y-150)}return}
  g.save();g.translate(x,y);if(hr.dir<0)g.scale(-1,1);const lg=ride?.3:Math.sin(hr.ph)*.6;
  g.fillStyle=hr.col;for(const [lx,a] of [[-30,lg],[-18,-lg],[26,-lg],[38,lg]]){g.save();g.translate(lx,-46);g.rotate(a);g.fillRect(-5,0,10,44);g.fillStyle='#3a2414';g.fillRect(-6,40,12,8);g.restore()}
  g.fillStyle=hr.col;g.beginPath();g.ellipse(4,-62,50,24,0,0,TAU);g.fill();
  g.save();g.translate(44,-78);g.rotate(-.6);g.fillRect(-10,-30,22,40);g.restore();g.beginPath();g.ellipse(64,-108,22,13,.3,0,TAU);g.fill();
  g.fillStyle='#c84a6a';g.beginPath();g.ellipse(0,-84,22,8,0,0,TAU);g.fill();g.fillStyle='#d8a040';g.fillRect(-14,-92,28,6);
  g.fillStyle='#6a3a1a';for(let i=0;i<5;i++){g.beginPath();g.ellipse(36+i*5,-100+i*8,6,10,.6,0,TAU);g.fill()}g.beginPath();g.ellipse(-50,-60,8,22,.5,0,TAU);g.fill();
  g.fillStyle='#111';g.beginPath();g.arc(70,-112,3,0,TAU);g.fill();g.restore();
  
  if(hr.state==='charge'){g.fillStyle='#ffe08a';g.font='600 26px "EB Garamond"';g.textAlign='center';g.fillText('!',x,y-140)}}
H.drawActors=(E,layer)=>{const g=E.g,h=E.S.h;if(layer==='back'){for(const hr of h.horses)drawHorse(E,hr);return}
  if(h.hand){const a=h.hand,p=E.S.p,k=a.phase==='out'?a.t/.45:1-a.t/.45,sx=p.x,sy=p.y-90,x=sx+(a.tx-sx)*k,y=sy+(a.ty-sy)*k-Math.sin(k*Math.PI)*60;g.save();g.translate(x,y);g.rotate(E.S.time*16);if(E.IMG.ruka){const i=E.IMG.ruka,hh=30,ww=i.naturalWidth/i.naturalHeight*hh;g.drawImage(i,-ww/2,-hh/2,ww,hh);g.restore();return}g.fillStyle='#efe4c8';g.fillRect(-10,-4,20,8);for(let i=0;i<4;i++)g.fillRect(6,-8+i*4,12,2.5);g.restore()}};
H.drawPlayer=E=>{const S=E.S,p=S.p,g=E.g;if(S.h.ride)return true;if(!p.isHead)return false;
  if(E.IMG.hlava){g.save();g.translate(p.x,p.y-22);g.rotate(p.x/22);const i=E.IMG.hlava,hh=50,ww=i.naturalWidth/i.naturalHeight*hh;g.drawImage(i,-ww/2,-hh/2,ww,hh);g.restore();return true}
  const fr=TOR['b:idle-R-0'];g.save();g.translate(p.x,p.y-22);g.rotate(p.x/22);g.beginPath();g.arc(0,0,22,0,E.TAU);g.clip();g.drawImage(E.TI,fr[0]+28,fr[1]+2,46,46,-24,-24,48,48);g.restore();return true};
H.drawItem=(E,id,x,y,s=1)=>{const g=E.g,TAU=E.TAU;g.save();g.translate(x,y);g.scale(s,s);
  if(id==='klucka'){g.fillStyle='#aaa';g.fillRect(-16,-3,28,6);g.fillStyle='#6a3a1a';g.fillRect(10,-3,8,18)}
  else if(id==='valec'){g.fillStyle='#c0c0c8';g.fillRect(-20,-10,40,20);g.fillStyle='#8a8a92';for(let i=0;i<8;i++)g.fillRect(-18+i*5,-10+((i*7)%14),2,3);g.fillStyle='#d8a040';g.fillRect(-24,-4,4,8);g.fillRect(20,-4,4,8)}
  else if(id==='mech'){g.fillStyle='#8a4a3a';g.beginPath();g.moveTo(-18,-14);g.lineTo(18,-6);g.lineTo(18,6);g.lineTo(-18,14);g.fill();g.fillStyle='#6a3a1a';for(let i=0;i<4;i++)g.fillRect(-12+i*8,-10+i*2,2,20-i*4)}
  g.restore()};
H.drawToy=(E,t,x,y)=>{const g=E.g,TAU=E.TAU;g.save();g.translate(x,y);g.shadowColor='#ffd6f0';g.shadowBlur=16;
  if(t.k==='balloon'){g.fillStyle='#e05a8a';g.beginPath();g.ellipse(0,-10,13,16,0,0,TAU);g.fill();g.strokeStyle='#eee';g.lineWidth=1;g.beginPath();g.moveTo(0,6);g.lineTo(2,22);g.stroke()}
  else if(t.k==='ticket'){g.rotate(-.2);g.fillStyle='#f4d03a';g.fillRect(-16,-9,32,18);g.fillStyle='#c84a4a';g.font='bold 600 12px "EB Garamond"';g.textAlign='center';g.fillText('JAZDA',0,4)}
  else{g.fillStyle='#a8743c';g.beginPath();g.arc(0,-6,11,0,TAU);g.fill();g.beginPath();g.arc(0,12,13,0,TAU);g.fill();g.beginPath();g.arc(-8,-14,5,0,TAU);g.arc(8,-14,5,0,TAU);g.fill()}
  g.restore()};
H.lights=(E,hole)=>{const h=E.S.h;hole(MIRROR,FY[1]-100,150,.7);hole(470,FY[1]-120,180,.5);hole(850,FY[1]-160,260,.6);hole(1600,FY[1]-140,400,.6);hole(WHEEL.x,WHEEL.cy,330,.5);hole(GATE,FY[1]-200,200,.55);hole(SWITCH,FY[0]-60,90,.5);
  for(const hr of h.horses)hole(hr.x,FY[1]-70,110,.4);for(const g of h.ghosts)hole(g.x,FY[0]-60,90,.4);hole(seatX(E),FY[3]-50,90,.4)};
H.drawTitle=E=>{const g=E.g,VW=E.VW,VH=E.VH,TAU=E.TAU,t=E.S.time;const rg=g.createRadialGradient(VW/2,VH*.5,10,VW/2,VH*.5,560);rg.addColorStop(0,'#3a1a4a');rg.addColorStop(1,'#07050c');g.fillStyle=rg;g.fillRect(0,0,VW,VH);
  const x=VW/2,bot=VH-80;g.fillStyle='#c84a6a';g.beginPath();g.moveTo(x-300,bot-300);g.lineTo(x,bot-400);g.lineTo(x+300,bot-300);g.fill();g.fillStyle='#7a2a4a';g.fillRect(x-300,bot-20,600,20);
  for(let i=0;i<12;i++){g.fillStyle=['#ffd27a','#ff7a8a','#7ad0ff'][(i+Math.floor(t*4))%3];g.beginPath();g.arc(x-275+i*50,bot-290,5,0,TAU);g.fill()}
  for(const px of [-200,0,200]){g.fillStyle='#d8a040';g.fillRect(x+px-3,bot-290,6,270)}
  E.sp('b:idle-L-'+(Math.floor(t*4)%4),x+380,bot,1.1)};
function memScene(E,m){const g=E.g,VW=E.VW,TAU=E.TAU,cx=VW/2,cy=330;const gr=g.createRadialGradient(cx,cy,20,cx,cy,380);gr.addColorStop(0,'#ffe8b0');gr.addColorStop(.6,'#c86a5a');gr.addColorStop(1,'rgba(40,20,40,0)');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,380,0,TAU);g.fill();
  const a=m*1.2;for(let i=0;i<5;i++){const ang=a+i*TAU/5,x=cx+Math.sin(ang)*200,y=cy+60+Math.cos(ang)*30,s=.7+.3*Math.cos(ang);g.fillStyle='rgba(255,250,240,'+(.4+.4*s)+')';g.beginPath();g.ellipse(x,y,40*s,18*s,0,0,TAU);g.fill()}
  g.fillStyle='rgba(60,36,18,.85)';g.beginPath();g.arc(cx,cy-30,24,0,TAU);g.fill();g.beginPath();g.roundRect(cx-24,cy-6,48,70,14);g.fill();g.fillStyle='#e05a8a';g.beginPath();g.moveTo(cx+20,cy-50);g.lineTo(cx+36,cy-60);g.lineTo(cx+36,cy-40);g.fill();
  g.globalAlpha=.6+.4*Math.sin(m*5);g.fillStyle='#fff';g.font='600 28px "EB Garamond"';g.textAlign='center';g.fillText('hi-hi-hi!',cx+90,cy-60);g.globalAlpha=1}
LUMI2E.run(H);
}
