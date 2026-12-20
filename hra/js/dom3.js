// LUMI 2 – Dom 3: Škola po zvonení
// V zrkadlovej škole ožíva všetko, čo sa nakreslí kriedou. Chodbami kĺže Kriedový tieň učiteľa.
// Nová schopnosť: hodená ruka (↓ pri vzdialenej veci). Úloha: nájsť tri kriedy (bielu, červenú, modrú),
// nakresliť na veľkú tabuľu v hale dvere a nimi prejsť do Elinej triedy.
{
const FY=[1200,960,720,480];
const BOARD=1150,HOOK={f:1,x:300,h:210},DOOR={f:2,x:2000},HOOP={f:1,x:2620,h:200},VITRINA={f:3,x:1300},BELL={f:3,x:2050},MIRROR=140;
const SWITCHES=[{f:1,x:900},{f:1,x:1500},{f:2,x:1050},{f:2,x:1700}];
const H={
  floorStyle:'wood',fgHouse:[['globus',0,240],['lampa',1,170],['lavica',0,200]],house:{k:'rez',fy:[980,762,508,265],x:[0,3072],sky:'#0b1226'},n:3,name:'Škola po zvonení',next:4,W:3000,FY,
  SEGS:[[[1700,2900]],[[70,2930]],[[70,2930]],[[900,2300]]],
  ROOMS:[[0,1700,2900,'Kotolňa'],[1,70,650,'Šatňa'],[1,650,1650,'Hala s tabuľou'],[1,1650,2200,'Jedáleň'],[1,2200,2930,'Telocvičňa'],
    [2,70,800,'Trieda 1.A'],[2,800,2000,'Chodba'],[2,2000,2500,'Zborovňa'],[2,2500,2930,'Knižnica'],[3,900,1600,'Kabinet prírodopisu'],[3,1600,2300,'Zvonica']],
  LADDERS:[{x:600,from:1,to:2},{x:1880,from:1,to:2},{x:1000,from:2,to:3},{x:2240,from:2,to:3},{x:1780,from:0,to:1}],
  PASS:[
    {id:'vytah',a:{f:1,x:2120},b:{f:2,x:2120},la:'↓ vliezť do kuchynského výťahu',lb:'↓ výťahom dolu do jedálne',msg:'Kuchynský výťah! Vyviezol ma rovno do zborovne.'},
    {id:'mapa',a:{f:2,x:420},b:{f:3,x:960},la:'↓ odhrnúť mapu sveta',lb:'↓ späť za mapu',msg:'Za mapou sveta je tajný rebríček do kabinetu!'},
    {id:'vetranie',a:{f:1,x:2880},b:{f:0,x:2860},la:'↓ vliezť do vetracej mriežky',lb:'↓ vetračkou hore do telocvične',msg:'Vetracia šachta. Fuj, prach! Som v kotolni.'},
    {id:'kos',a:{f:1,x:430},b:{f:0,x:1740},la:'↓ vliezť do koša so stratenými vecami',lb:'↓ šmykľavkou späť do šatne',msg:'Kôš so stratenými vecami nemá dno! Zošmykol som sa do kotolne.'}],
  blocks:[{f:2,x:DOOR.x,open:E=>E.S.h.door,msg:E=>E.S.p.carry==='kluc'?'Mám kľúč! Stlačím ↓ pri dverách.':'Dvere do zborovne sú zamknuté. Kľúč visí niekde v šatni…'}],
  start:{f:1,x:240},
  items:[{id:'vkluc',x:2420,f:0}],
  toys:[{f:2,x:180,k:'pencil',msg:'Elina ceruzka! Schovám ju pre ňu.'},{f:3,x:2200,k:'bow',msg:'Elina mašľa! Ela tu bola.'},{f:0,x:2750,k:'book',msg:'Elin šlabikár! Schovám ho pre ňu.'}],
  names:{kluc:'kľúč od zborovne',vkluc:'kľúčik od vitríny'},
  pickMsg:{kluc:'Kľúč od zborovne! Zborovňa je hore na konci chodby.',vkluc:'Malý kľúčik so štítkom VITRÍNA.'},
  images:{rez:'img/dom3/rez-domu.webp','bg_zvonica':'img/dom3/dom3-zvonica.webp','bg_trieda':'img/dom3/dom3-trieda.webp',ruka:'img/kost/ruka.webp','krieda-biela':'img/dom3/krieda-biela.webp','krieda-cervena':'img/dom3/krieda-cervena.webp','krieda-modra':'img/dom3/krieda-modra.webp','lampa':'img/dom3/lampa.webp','vitrina':'img/dom3/vitrina.webp','vypinac':'img/dom3/vypinac.webp','zvon':'img/dom3/zvon.webp','tien-svetlo':'img/dom3/tien-svetlo.webp','tien-chodi-1':'img/dom3/tien-chodi-1.webp','tien-chodi-2':'img/dom3/tien-chodi-2.webp','tien-chodi-3':'img/dom3/tien-chodi-3.webp','tien-chodi-4':'img/dom3/tien-chodi-4.webp','tien-chodi-5':'img/dom3/tien-chodi-5.webp','tien-chodi-6':'img/dom3/tien-chodi-6.webp','tien-nahana-1':'img/dom3/tien-nahana-1.webp','tien-nahana-2':'img/dom3/tien-nahana-2.webp','tien-nahana-3':'img/dom3/tien-nahana-3.webp','tien-nahana-4':'img/dom3/tien-nahana-4.webp',bg_chodba:'img/dom3/dom3-chodba.webp',bg_hala:'img/dom3/dom3-hala.webp',bg_kabinet:'img/dom3/dom3-kabinet.webp',bg_kotolna:'img/dom3/dom3-kotolna.webp',bg_telocvicna:'img/dom3/dom3-telocvicna.webp',memory:'img/dom3/spomienka-ela-lavica.webp'},
  intro:[[0,'Za zrkadlom bola škola.'],[1.4,'Prázdne chodby, tikajúce hodiny a vôňa kriedy.'],[2.8,'Všetko, čo sa tu nakreslí kriedou, ožije.'],[4.2,'Aj tieň starého učiteľa, ktorý ešte stále stráži chodby.']],
  memory:{wait:7,lines:[[1.2,80,'Ela sedela v tretej lavici pri okne.','700 30px "Cinzel Decorative",serif'],[3.4,560,'Tor si pamätá jej mašľu aj jej smiech… ale jej tvár nie.','600 28px "EB Garamond"'],[5.4,600,'Mesiac mu ju vzal. Zatiaľ.','600 31px "EB Garamond"']],
    draw(E,m){memScene(E,m)}},
  dark:(E,f)=>f===0?'rgba(4,3,8,.9)':'rgba(6,6,16,.78)'
};
H.init=E=>({door:false,hand:null,learned:false,lights:SWITCHES.map(()=>0),bell:0,chalk:{w:false,r:false,b:false},hoopDone:false,vitrina:false,drawn:false,drawT:0,
  chalks:[{c:'w',f:2,x:2350,on:true},{c:'r',f:1,x:HOOP.x,y:HOOP.h,on:true,up:true},{c:'b',f:3,x:VITRINA.x,on:true,locked:true}],
  shadow:{f:1,x:1300,face:1,state:'walk',st:0,lo:700,hi:2150,fl:0,swapT:0},
  balls:[{x:2350,y:FY[1]-200,vx:160,vy:0},{x:2700,y:FY[1]-120,vx:-200,vy:0}],steam:[2100,2300,2600].map((x,i)=>({x,ph:i*1.3})),books:[],bookT:2});
H.onStart=E=>{setTimeout(()=>E.say('Kosti… aspoň ruku môžem poslať tam, kam nedočiahnem.',3.2),400);setTimeout(()=>E.say('Škola? V noci? Ela sem chodila do prvej triedy…',3.2),3900);
  setTimeout(()=>E.hint('goal','Nájdi tri kriedy a nakresli na tabuľu v hale dvere do Eliny triedy.',8),7400)};
H.goals=E=>{const c=E.S.h.chalk;return{title:'Tri kriedy na tabuľu',list:[[c.w,'biela krieda'],[c.r,'červená krieda'],[c.b,'modrá krieda'],[E.S.h.drawn,'nakresliť dvere']]}};

// ---------- hodená ruka ----------
function throwHand(E,tx,ty,f,done){const S=E.S,h=S.h,p=S.p;if(h.hand)return;h.hand={sx:p.x,sy:p.y-90,tx,ty,f,t:0,phase:'out',done};p.face=tx>p.x?'R':'L';E.sfx.rattle();E.tone(500,.2,'triangle',.08,300)}
function canThrow(E,o,h){const p=E.S.p;return E.S.h.learned&&p.f===o.f&&Math.abs(p.x-o.x)<340&&Math.abs(p.x-o.x)>30&&!E.S.h.hand}
H.interact=(E,near)=>{const S=E.S,h=S.h,p=S.p,c=p.carry;
  // kľúč na vysokom háčiku v šatni
  if(!S.seen.keyGot&&p.f===1&&p.x>190&&p.x<390){
    if(!h.learned)return{label:'↓ kľúč visí vysoko',act:()=>{h.learned=true;E.say('Hop… nedočiahnem. Ale počkať – moja ruka drží len na jednom kĺbe! Čo keby som ju hodil?',4);E.hint('hand','Nová schopnosť: pri vzdialenej veci stlač ↓ – Tor hodí ruku a tá sa vráti.',9)}};
    if(canThrow(E,HOOK))return{label:'↓ hodiť ruku po kľúč',act:()=>throwHand(E,HOOK.x,FY[1]-HOOK.h,1,()=>{S.seen.keyGot=1;S.items.push({id:'kluc',x:HOOK.x,f:1});E.sfx.pick();E.say('Ruka zhodila kľúč! Šikovná ruka.',2.6)})}}
  if(p.f===2&&Math.abs(p.x-DOOR.x)<60&&!h.door&&c==='kluc')return{label:'↓ odomknúť zborovňu',act:()=>{h.door=true;p.carry=null;E.sfx.place();E.sfx.secret();E.say('Cvak! Zborovňa je otvorená.',2.4)}};
  // basketbalový kôš
  if(!h.hoopDone&&p.f===1&&Math.abs(p.x-HOOP.x)<220){
    if(!h.learned)return{label:'↓ kôš',act:()=>E.say('V koši sa niečo červené leskne. Je to strašne vysoko.',3)};
    if(canThrow(E,HOOP))return{label:'↓ hodiť ruku do koša',act:()=>throwHand(E,HOOP.x,FY[1]-HOOP.h,1,()=>{h.hoopDone=true;const ch=h.chalks[1];ch.up=false;ch.fall=FY[1]-HOOP.h;E.sfx.place();E.say('Kôš! Dva body! A vypadla červená krieda.',2.8)})}}
  // vitrína v kabinete
  if(p.f===3&&Math.abs(p.x-VITRINA.x)<70&&!h.vitrina){
    if(c==='vkluc')return{label:'↓ odomknúť vitrínu',act:()=>{h.vitrina=true;p.carry=null;h.chalks[2].locked=false;E.sfx.place();E.say('Vitrína je otvorená. Modrá krieda!',2.6)}};
    return{label:'↓ vitrína',act:()=>E.say('Za sklom je modrá krieda. Vitrína je zamknutá, kľúčik má školník… v kotolni?',3.4)}}
  // zvon
  if(p.f===3&&Math.abs(p.x-BELL.x)<80&&h.bell<=0)return{label:'↓ zazvoniť na zvon',act:()=>ringBell(E)};
  if(h.learned&&h.bell<=0&&p.f===3&&Math.abs(p.x-BELL.x)<340&&Math.abs(p.x-BELL.x)>=80&&!h.hand)return{label:'↓ hodiť ruku na lano zvona',act:()=>throwHand(E,BELL.x,FY[3]-150,3,()=>ringBell(E))};
  // tabuľa
  if(p.f===1&&Math.abs(p.x-BOARD)<130){
    if(h.drawn)return{label:'↓ vojsť nakreslenými dverami',act:()=>{S.cut=1;E.sfx.secret();S.fade=1.2;setTimeout(()=>E.finish(),900)}};
    const n=['w','r','b'].filter(k=>h.chalk[k]).length;
    if(n===3)return{label:'↓ nakresliť dvere',act:()=>E.mini(()=>drawDoor(E))};
    return{label:'↓ tabuľa',act:()=>E.say(n?'Mám '+n+' z troch kried. S jednou farbou by dvere neožili.':'Veľká tabuľa. Je na nej napísané: „Dvere sa kreslia tromi farbami.“',3.4)}}
  if(p.f===1&&Math.abs(p.x-MIRROR)<60)return{label:'↓ zrkadlo',act:()=>E.say('Zrkadlo, ktorým som prišiel. Ela musí byť ďalej.',2.6)};
  // vypínače svetla
  for(let i=0;i<SWITCHES.length;i++){const sw=SWITCHES[i];if(h.lights[i]>0)continue;
    if(near(sw,45))return{label:'↓ rozsvietiť',act:()=>light(E,i)};
    if(canThrow(E,sw)&&Math.abs(p.x-sw.x)<260)return{label:'↓ hodiť ruku na vypínač',act:()=>throwHand(E,sw.x,FY[sw.f]-110,sw.f,()=>light(E,i))}}
  return null};
function light(E,i){const h=E.S.h;h.lights[i]=14;E.sfx.lever();E.tone(1200,.08,'square',.04);if(!E.S.seen.light1){E.S.seen.light1=1;E.say('Svetlo! Tieň sa svetla bojí.',2.6)}}
function ringBell(E){const h=E.S.h,sh=h.shadow;h.bell=25;E.sfx.bell&&E.sfx.bell(0.6);for(let i=0;i<4;i++){E.tone(392,1.4,'sine',.16,0,i*.5);E.tone(784,1,'sine',.05,0,i*.5)}
  sh.state='gone';sh.st=0;E.npcSay('Zvoní! Všetci do tried!',sh.x,sh.f,2.4,'#e8eef4');E.say('Bim-bam! Tieň učiteľa odišiel na hodinu. Mám chvíľu pokoj.',3.2)}
function drawDoor(E){const S=E.S,h=S.h;S.cut=1;h.drawT=0.01;E.sfx.memory();E.say('Biela na rám, červená na dvere, modrá na kľučku…',3.2);
  setTimeout(()=>{h.drawn=true;S.cut=0;E.sfx.secret();E.say('Dvere ožili! Za nimi je Elina trieda.',3);S.hint='Stlač ↓ pri tabuli a vojdi dverami.';S.hintT=8},3600)}

// ---------- update ----------
H.update=(E,dt)=>{const S=E.S,h=S.h,p=S.p;
  for(let i=0;i<h.lights.length;i++)if(h.lights[i]>0)h.lights[i]-=dt;if(h.bell>0)h.bell-=dt;if(h.drawT>0)h.drawT+=dt;
  // ruka v letu
  if(h.hand){const a=h.hand;a.t+=dt;if(a.phase==='out'){if(a.t>=.45){a.phase='back';a.t=0;a.done&&a.done()}}else if(a.t>=.45)h.hand=null}
  // kriedy
  for(const ch of h.chalks){if(!ch.on)continue;if(ch.fall!=null){ch.fall+=420*dt;if(ch.fall>=FY[ch.f]-22){ch.fall=null;E.sfx.land()}}
    if(!ch.up&&!ch.locked&&ch.fall==null&&ch.f===p.f&&Math.abs(p.x-ch.x)<36&&E.canTouch()){ch.on=false;h.chalk[ch.c]=true;E.sfx.toy();
      E.say({w:'Biela krieda!',r:'Červená krieda!',b:'Modrá krieda!'}[ch.c]+' ('+['w','r','b'].filter(k=>h.chalk[k]).length+'/3)',2.6)}}
  updShadow(E,dt);updBalls(E,dt);updSteam(E,dt);updBooks(E,dt);
  if(S.cut)return;
  if(p.f===1&&p.x>650&&p.x<1650)E.hint('board','Veľká tabuľa! Všetko nakreslené tu ožíva.',6);
  if(p.f===2&&p.x>800&&p.x<2000)E.hint('shadow','Kriedový tieň! Svetla sa bojí a kôpku kostí považuje za školský model kostry.',9);
  if(p.f===1&&p.x>2200)E.hint('balls','Telocvičňa – lopty skáču samy! Uhýbaj, alebo sa rozpadni.',7);
  if(p.f===0)E.hint('kot','Kotolňa. Pozor na paru z rúr!',6);
  if(p.f===2&&p.x>2500)E.hint('lib','Knižnica. Knihy padajú z políc – keď sa polica zatrasie, uskoč.',7);
  if(p.f===3&&p.x>1600)E.hint('bell','Školský zvon. Keď zazvoní, tieň odíde na hodinu.',6);
};
function lit(E,f,x){const h=E.S.h;return SWITCHES.some((s,i)=>h.lights[i]>0&&s.f===f&&Math.abs(s.x-x)<230)}
function updShadow(E,dt){const S=E.S,sh=S.h.shadow,p=S.p;sh.st+=dt;sh.fl+=dt;
  if(sh.state==='gone'){if(S.h.bell<=0){sh.state='walk';sh.st=0;sh.f=1;sh.x=1300}return}
  const same=p.f===sh.f&&p.mode!=='climb';let sp=0;
  if(sh.state==='walk'){sp=70;sh.swapT+=dt;if(sh.swapT>22){sh.swapT=0;sh.state='fadeout';sh.st=0}
    if(same&&!E.hidden()&&Math.abs(p.x-sh.x)<340&&Math.sign(p.x-sh.x)===sh.face&&!lit(E,p.f,p.x)){sh.state='chase';sh.st=0;E.sfx.wrong();E.npcSay(['Kto behá po chodbe?!','Ty! Do lavice!','Kde máš žiacku knižku?'][Math.floor(Math.random()*3)],sh.x,sh.f,2,'#e8eef4')}}
  else if(sh.state==='chase'){sp=165;sh.face=Math.sign(p.x-sh.x)||sh.face;if(!same||E.hidden()||sh.st>4||lit(E,p.f,p.x)){sh.state='walk';sh.st=0;if(E.hidden()&&same)E.npcSay('Zase niekto rozhádzal model kostry z kabinetu…',sh.x,sh.f,2.6,'#e8eef4')}}
  else if(sh.state==='fadeout'){if(sh.st>1){sh.f=sh.f===1?2:1;sh.lo=sh.f===1?700:820;sh.hi=sh.f===1?2150:1980;sh.x=1880;sh.state='fadein';sh.st=0}}
  else if(sh.state==='fadein'){if(sh.st>1){sh.state='walk';sh.st=0}}
  if(sp){let nx=sh.x+sh.face*sp*dt;if(nx>sh.hi){nx=sh.hi;sh.face=-1}if(nx<sh.lo){nx=sh.lo;sh.face=1}
    if(lit(E,sh.f,nx)){sh.face*=-1;nx=sh.x;if(same&&!S.seen.shlit){S.seen.shlit=1;E.npcSay('Au, svetlo! Neznášam svetlo.',sh.x,sh.f,2,'#e8eef4')}}sh.x=nx}
  if(same&&!E.hidden()&&['walk','chase'].includes(sh.state)&&Math.abs(p.x-sh.x)<50&&p.y>FY[p.f]-110){if(E.hurt('Kriedový tieň ma šľahol ukazovátkom!',sh.x))E.npcSay('Poznámka do žiackej!',sh.x,sh.f,1.8,'#e8eef4')}}
function updBalls(E,dt){const S=E.S,p=S.p;for(const b of S.h.balls){b.vy+=1300*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.y>FY[1]-22){b.y=FY[1]-22;b.vy=-760}if(b.x<2240){b.x=2240;b.vx*=-1}if(b.x>2900){b.x=2900;b.vx*=-1}
  if(p.f===1&&!E.hidden()&&p.mode!=='climb'&&Math.hypot(p.x-b.x,p.y-70-b.y)<60)E.hurt('Bum! Lopta!',b.x)}}
function steamOn(s,t){return ((t*.6+s.ph)%3)<1.1}
function updSteam(E,dt){const S=E.S,p=S.p;if(p.f!==0)return;for(const s of S.h.steam){if(steamOn(s,S.time)){if(!s.snd){s.snd=1;E.noise(1,.12,800)}if(!E.hidden()&&Math.abs(p.x-s.x)<34&&p.mode!=='climb')E.hurt('Au! Horúca para!',s.x)}else s.snd=0}}
function updBooks(E,dt){const S=E.S,h=S.h,p=S.p;if(p.f===2&&p.x>2520){h.bookT-=dt;if(h.bookT<=0){h.bookT=1.6;h.books.push({x:p.x+E.rnd(-40,60),y:FY[2]-200,warn:.7,vy:0});E.tone(160,.3,'square',.04)}}
  for(const b of h.books){if(b.warn>0){b.warn-=dt;continue}b.vy+=1500*dt;b.y+=b.vy*dt;if(b.y>=FY[2]-10){b.done=true;E.noise(.12,.25,600);if(p.f===2&&!E.hidden()&&Math.abs(p.x-b.x)<34)E.hurt('Bác! Kniha na hlavu!',b.x)}}
  h.books=h.books.filter(b=>!b.done)}

// ---------- kreslenie ----------
const BGM={'Kotolňa':'bg_kotolna','Šatňa':'bg_chodba','Hala s tabuľou':'bg_hala','Jedáleň':'bg_chodba','Telocvičňa':'bg_telocvicna','Trieda 1.A':'bg_trieda','Zvonica':'bg_zvonica','Chodba':'bg_chodba','Zborovňa':'bg_kabinet','Knižnica':'bg_kabinet','Kabinet prírodopisu':'bg_kabinet'};
H.buildBG=(E,b)=>{const W=3000,TAU=E.TAU,rnd=E.rnd;
  b.fillStyle='#0c0a14';b.fillRect(0,0,W,1230);
  const sky=b.createLinearGradient(0,0,0,FY[3]-216);sky.addColorStop(0,'#090b24');sky.addColorStop(1,'#1c2048');b.fillStyle=sky;b.fillRect(0,0,W,FY[2]-216);
  b.fillStyle='#fff6d8';for(let i=0;i<150;i++){b.globalAlpha=rnd(.2,.8);b.fillRect(rnd(0,W),rnd(0,FY[3]-240),2,2)}b.globalAlpha=1;
  b.fillStyle='#f4ecc8';b.beginPath();b.arc(2700,120,40,0,TAU);b.fill();
  // strecha školy
  b.fillStyle='#2a1a22';b.beginPath();b.moveTo(820,FY[3]-216);b.lineTo(1600,FY[3]-330);b.lineTo(2380,FY[3]-216);b.fill();
  b.fillStyle='#3a2a32';b.fillRect(40,FY[2]-226,2920,14);
  // vežička so zvonom
  b.fillStyle='#2a1a22';b.beginPath();b.moveTo(1950,FY[3]-260);b.lineTo(2050,FY[3]-380);b.lineTo(2150,FY[3]-260);b.fill();
  const WALL={'Kotolňa':'#26201e','Šatňa':'#2a3038','Hala s tabuľou':'#2f2a3a','Jedáleň':'#2e2a26','Telocvičňa':'#30281e','Trieda 1.A':'#2a3530','Chodba':'#2c2840','Zborovňa':'#33282a','Knižnica':'#2a2220','Kabinet prírodopisu':'#24302a','Zvonica':'#2a2630'};
  for(const r of H.ROOMS){const [f,a,c,name]=r,top=FY[f]-216,bot=FY[f];b.fillStyle=WALL[name];b.fillRect(a,top,c-a,bot-top);if(E.roomImg(b,r,BGM))continue;
    if(f===1||f===2){b.fillStyle='rgba(0,0,0,.18)';b.fillRect(a,bot-80,c-a,80);b.fillStyle='rgba(255,255,255,.05)';b.fillRect(a,bot-82,c-a,4)}
    if(name==='Kotolňa'){b.fillStyle='rgba(0,0,0,.25)';for(let y=top;y<bot;y+=28)for(let x=a+((y/28)%2?0:30);x<c;x+=60)b.fillRect(x,y,56,24)}
    if(name==='Telocvičňa'){b.strokeStyle='rgba(255,230,180,.12)';b.lineWidth=3;for(let x=a+20;x<c;x+=40){b.beginPath();b.moveTo(x,top+30);b.lineTo(x,bot-90);b.stroke()}for(let y=top+40;y<bot-90;y+=30){b.beginPath();b.moveTo(a+20,y);b.lineTo(a+340,y);b.stroke()}}
    if(name==='Knižnica'){for(let y=top+20;y<bot-20;y+=48){b.fillStyle='#3a2414';b.fillRect(a+10,y+40,c-a-20,6);for(let x=a+14;x<c-20;x+=12){b.fillStyle=['#7a2a2a','#2a4a7a','#3a6a3a','#8a6a2a','#5a3a6a'][(x*7+y)%5];b.fillRect(x,y+40-rnd(26,38),10,rnd(26,38))}}}
    if(a>80){b.fillStyle='#14101a';b.fillRect(a-8,top,16,46)}}
  // okná
  for(const [x,f] of [[350,1],[1650,1],[2500,1],[700,2],[1400,2],[2250,2],[2700,2],[1250,3],[1800,3]]){const bot=FY[f]-90,top=bot-100;b.fillStyle='#14102a';b.fillRect(x-36,top-6,72,112);const gr=b.createLinearGradient(0,top,0,bot);gr.addColorStop(0,'#2f3f78');gr.addColorStop(1,'#1a2148');b.fillStyle=gr;b.fillRect(x-30,top,60,100);b.fillStyle='#3a2e3e';b.fillRect(x-2,top,4,100);b.fillRect(x-30,top+48,60,4)}
  // šatňa: vešiaky, kabáty
  for(let x=120;x<560;x+=70){b.fillStyle='#5a4a3a';b.fillRect(x,FY[1]-170,6,20);b.fillStyle=['#4a6a8a','#8a4a4a','#6a8a4a','#8a7a4a'][(x/70|0)%4];b.beginPath();b.roundRect(x-16,FY[1]-152,38,70,8);b.fill()}
  b.fillStyle='#3a3a40';b.fillRect(80,FY[1]-60,500,8);
  // trieda 1.A: lavice, malá tabuľa
  b.fillStyle='#1e2a22';b.fillRect(140,FY[2]-180,240,100);b.strokeStyle='#8a6a3a';b.lineWidth=6;b.strokeRect(140,FY[2]-180,240,100);b.fillStyle='rgba(255,255,255,.6)';b.font='22px Georgia';b.textAlign='left';b.fillText('A  B  C',170,FY[2]-130);
  for(const x of [520,640]){b.fillStyle='#6a4a2a';b.fillRect(x-40,FY[2]-50,80,10);b.fillRect(x-34,FY[2]-40,6,40);b.fillRect(x+28,FY[2]-40,6,40)}
  // jedáleň: stoly a okienko výťahu
  for(const x of [1760,1960]){b.fillStyle='#6a5040';b.fillRect(x-60,FY[1]-60,120,10);b.fillRect(x-54,FY[1]-50,6,50);b.fillRect(x+48,FY[1]-50,6,50)}
  for(const f of [1,2]){b.fillStyle='#3a3a42';b.fillRect(2090,FY[f]-110,60,70);b.fillStyle='#0c0a10';b.fillRect(2096,FY[f]-104,48,58)}
  // zborovňa: stôl, skriňa
  b.fillStyle='#5a3a2a';b.fillRect(2280,FY[2]-60,140,12);b.fillRect(2288,FY[2]-48,8,48);b.fillRect(2404,FY[2]-48,8,48);
  // kabinet: kostra-model, mapy
  b.fillStyle='#3a2a1a';b.fillRect(1180,FY[3]-180,240,180);b.fillStyle='rgba(170,210,230,.18)';b.fillRect(1192,FY[3]-170,216,120);b.strokeStyle='#6a5030';b.lineWidth=4;b.strokeRect(1192,FY[3]-170,216,120);
  // kotolňa: kotol a rúry
  b.fillStyle='#4a3a32';b.beginPath();b.roundRect(1880,FY[0]-170,150,170,20);b.fill();b.fillStyle='#ff8a3a';b.globalAlpha=.6;b.fillRect(1920,FY[0]-70,70,30);b.globalAlpha=1;
  b.strokeStyle='#5a5a62';b.lineWidth=14;b.beginPath();b.moveTo(2030,FY[0]-140);b.lineTo(2900,FY[0]-140);b.stroke();for(const x of [2100,2300,2600]){b.beginPath();b.moveTo(x,FY[0]-140);b.lineTo(x,FY[0]-40);b.stroke()}
  // podlahy
  for(let f=0;f<4;f++)for(const [a,c] of H.SEGS[f]){const y=FY[f];b.fillStyle=f===0?'#3a3430':'#4a3a30';b.fillRect(a-30,y,c-a+60,24);b.fillStyle=f===0?'#4a443e':'#6a5040';b.fillRect(a-30,y,c-a+60,5);b.fillStyle='#2e2018';for(let x=a;x<c;x+=60)b.fillRect(x,y+6,2,18)}
  for(let f=0;f<4;f++){const ss=H.SEGS[f],a=ss[0][0],c=ss[ss.length-1][1],top=FY[f]-216;b.fillStyle='#120e16';b.fillRect(a-40,top,40,240);b.fillRect(c,top,40,240)}
  for(const l of H.LADDERS){b.fillStyle='#0a0608';b.fillRect(l.x-34,FY[l.to],68,24)}
};
H.drawBack=E=>{const g=E.g,S=E.S,h=S.h,TAU=E.TAU;
  // zrkadlo
  {const x=MIRROR,bot=FY[1];if(!E.pic('_zrkadlo',x,bot+2,200)){g.fillStyle='#b88a3a';g.beginPath();g.ellipse(x,bot-100,44,84,0,0,TAU);g.fill();const gr=g.createRadialGradient(x,bot-100,4,x,bot-100,80);gr.addColorStop(0,'#cfe0ff');gr.addColorStop(1,'#3a3f9a');g.fillStyle=gr;g.beginPath();g.ellipse(x,bot-100,34,74,0,0,TAU);g.fill()}}
  // háčik s kľúčom
  {g.fillStyle='#888';g.fillRect(HOOK.x-2,FY[1]-HOOK.h-14,4,12);if(!S.seen.keyGot){g.save();g.shadowColor='#ffe3a3';g.shadowBlur=14;H.drawItem(E,'kluc',HOOK.x,FY[1]-HOOK.h+6,1);g.restore()}}
  // veľká tabuľa
  {const x=BOARD,bot=FY[1],w=420,hh=170,top=bot-90-hh;g.fillStyle='#6a4a2a';g.fillRect(x-w/2-10,top-10,w+20,hh+20);g.fillStyle='#1c2a24';g.fillRect(x-w/2,top,w,hh);
    g.fillStyle='rgba(240,240,230,.55)';g.font='22px Georgia';g.textAlign='center';if(!h.drawT)g.fillText('Dvere sa kreslia tromi farbami.',x,top+40);
    if(h.drawT>0){const k=Math.min(1,h.drawT/3.2),dx=x-50,dy=top+10;g.lineWidth=5;g.lineCap='round';
      const seg=(col,pts,k0,k1)=>{const kk=Math.max(0,Math.min(1,(k-k0)/(k1-k0)));if(!kk)return;g.strokeStyle=col;g.beginPath();const n=Math.max(2,Math.floor(pts.length*kk));pts.slice(0,n).forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.stroke()};
      seg('#f2f2ea',[[dx,dy+150],[dx,dy+10],[dx+100,dy+10],[dx+100,dy+150]],0,.4);
      if(k>.4){g.fillStyle='rgba(220,70,70,'+Math.min(.8,(k-.4)*2)+')';g.fillRect(dx+6,dy+16,88,134)}
      if(k>.8){g.fillStyle='#5aa0f0';g.beginPath();g.arc(dx+80,dy+86,7,0,TAU);g.fill()}
      if(h.drawn){g.fillStyle='rgba(255,230,160,'+(.25+.2*Math.sin(S.time*3))+')';g.fillRect(dx+6,dy+16,88,134)}g.lineCap='butt'}}
  // dvere do zborovne
  {const x=DOOR.x,bot=FY[2];if(!h.door){g.fillStyle='#5a3a24';g.fillRect(x-14,bot-170,28,170);g.fillStyle='#d9ad45';g.beginPath();g.arc(x-6,bot-80,4,0,TAU);g.fill()}else{g.fillStyle='#3a2414';g.fillRect(x-14,bot-170,6,170)}}
  // basketbalový kôš
  {const x=HOOP.x,y=FY[1]-HOOP.h;g.fillStyle='#e8e8e8';g.fillRect(x+30,y-70,10,90);g.fillStyle='#d8d0c0';g.fillRect(x+24,y-60,8,70);g.strokeStyle='#e0602a';g.lineWidth=4;g.beginPath();g.ellipse(x,y,30,7,0,0,TAU);g.stroke();g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=1.5;for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(x+i*9,y+4);g.lineTo(x+i*6,y+40);g.stroke()}}
  // vitrína
  {const x=VITRINA.x,bot=FY[3];if(E.pic('vitrina',x,bot+2,160)){if(h.vitrina){g.fillStyle='rgba(10,8,6,.45)';g.fillRect(x-30,bot-130,60,90)}}else{g.fillStyle='#4a3a2a';g.fillRect(x-60,bot-150,120,150);g.fillStyle=h.vitrina?'rgba(170,210,230,.08)':'rgba(170,210,230,.25)';g.fillRect(x-52,bot-142,104,90);g.fillStyle='#3a2a1a';g.fillRect(x-52,bot-50,104,6);if(!h.vitrina){g.fillStyle='#d9ad45';g.fillRect(x+40,bot-100,6,10)}}}
  // kostra-model v kabinete (vtip)
  E.sp('b:idle-L-0',1080,FY[3],.7);{g.fillStyle='#3a3a3a';g.fillRect(1074,FY[3]-4,12,4)}
  // zvon
  {const x=BELL.x,y=FY[3]-180,sw=h.bell>20?Math.sin(S.time*10)*.4:0;if(E.IMG.zvon){g.save();g.translate(x,y-20);g.rotate(sw);E.pic('zvon',0,110,110);g.restore()}else{g.save();g.translate(x,y);g.rotate(sw);g.fillStyle='#b88a3a';g.beginPath();g.moveTo(-34,60);g.quadraticCurveTo(-30,0,0,0);g.quadraticCurveTo(30,0,34,60);g.fill();g.fillStyle='#8a6420';g.beginPath();g.arc(0,62,6,0,TAU);g.fill();g.restore();g.strokeStyle='#a88a5a';g.lineWidth=3;g.beginPath();g.moveTo(x,y+60);g.lineTo(x+10,FY[3]-60);g.stroke()}}
  // vypínače a svetlá
  SWITCHES.forEach((s,i)=>{const on=h.lights[i]>0;if(E.IMG.vypinac&&E.IMG.lampa){E.pic('vypinac',s.x,FY[s.f]-98,26);g.save();if(on){g.shadowColor='#fff2c0';g.shadowBlur=36}E.pic('lampa',s.x,FY[s.f]-158,62);g.restore();
      if(!on||(h.lights[i]<3&&Math.sin(S.time*20)>0)){g.fillStyle='rgba(0,0,0,.55)';g.beginPath();g.arc(s.x,FY[s.f]-168,9,0,TAU);g.fill()}return}
    g.fillStyle='#d8d0c0';g.fillRect(s.x-8,FY[s.f]-124,16,24);g.fillStyle=on?'#4a8a4a':'#8a3a3a';g.fillRect(s.x-3,FY[s.f]-120+(on?0:10),6,8);
    g.fillStyle='#333';g.fillRect(s.x-1,FY[s.f]-216,2,20);g.fillStyle=on?'#fff2c0':'#4a4a4a';if(on){g.shadowColor='#fff2c0';g.shadowBlur=30}g.beginPath();g.arc(s.x,FY[s.f]-190,12,0,TAU);g.fill();g.shadowBlur=0;
    if(on&&h.lights[i]<3&&Math.sin(S.time*20)>0){g.fillStyle='rgba(0,0,0,.5)';g.beginPath();g.arc(s.x,FY[s.f]-190,12,0,TAU);g.fill()}});
  // kriedy
  for(const ch of h.chalks){if(!ch.on)continue;const y=ch.up?FY[ch.f]-ch.y-6:ch.fall!=null?ch.fall:FY[ch.f]-22;g.save();g.shadowColor='#fff';g.shadowBlur=ch.locked?6:16;H.drawItem(E,'k'+ch.c,ch.x,y+(ch.up||ch.fall!=null?0:Math.sin(S.time*3+ch.x)*3),1.2);g.restore()}
  // para
  if(S.p.f===0||Math.abs(S.camY-FY[0])<400)for(const s of h.steam){const on=steamOn(s,S.time);g.fillStyle='rgba(230,230,240,'+(on?.55:.08)+')';for(let i=0;i<5;i++){const yy=FY[0]-40-i*22-(S.time*60%22);g.beginPath();g.arc(s.x+Math.sin(S.time*3+i)*6,yy,on?14+i*3:5,0,TAU);g.fill()}}
  // lopty a knihy
  for(const b of h.balls){g.fillStyle='#d8602a';g.beginPath();g.arc(b.x,b.y,20,0,TAU);g.fill();g.strokeStyle='#5a2a10';g.lineWidth=2;g.beginPath();g.moveTo(b.x-20,b.y);g.lineTo(b.x+20,b.y);g.moveTo(b.x,b.y-20);g.lineTo(b.x,b.y+20);g.stroke()}
  for(const b of h.books){if(b.warn>0){g.fillStyle='rgba(255,220,120,.7)';g.font='600 26px "EB Garamond"';g.textAlign='center';g.fillText('!',b.x,FY[2]-210);continue}g.fillStyle='#7a2a2a';g.fillRect(b.x-14,b.y-20,28,20);g.fillStyle='#e8dcc0';g.fillRect(b.x-12,b.y-18,24,3)}
};
H.drawActors=(E,layer)=>{const g=E.g,S=E.S,h=S.h;
  if(layer==='back'){const sh=h.shadow;if(sh.state==='gone')return;let a=sh.state==='fadeout'?1-sh.st:sh.state==='fadein'?sh.st:1;a=E.clamp(a,0,1);
    const x=sh.x,y=FY[sh.f];
    if(E.IMG['tien-chodi-1']){const k=sh.state==='fadeout'||lit(E,sh.f,sh.x)?'tien-svetlo':sh.state==='chase'?'tien-nahana-'+(1+Math.floor(sh.fl*10)%4):'tien-chodi-'+(1+Math.floor(sh.fl*7)%6);
      g.save();g.globalAlpha=a*(.85+.1*Math.sin(sh.fl*3));g.shadowColor='#c8d0ff';g.shadowBlur=14;E.pic(k,x,y+2,sh.state==='fadeout'?205:195,sh.face<0);g.restore();
      if(sh.state==='chase'){g.fillStyle='#ffe08a';g.font='600 26px "EB Garamond"';g.textAlign='center';g.fillText('!',x,y-220)}return}
    g.save();g.globalAlpha=a*(.75+.15*Math.sin(sh.fl*3));g.translate(x,y);if(sh.face<0)g.scale(-1,1);
    g.strokeStyle='#f0f0ea';g.lineWidth=4;g.lineCap='round';g.lineJoin='round';g.fillStyle='rgba(20,24,40,.55)';
    const sw=sh.state==='chase'?Math.sin(sh.fl*12)*.5:Math.sin(sh.fl*5)*.3;
    g.beginPath();g.moveTo(-26,-60);g.lineTo(-20,-150);g.lineTo(22,-150);g.lineTo(28,-60);g.closePath();g.fill();g.stroke();
    g.beginPath();g.moveTo(-10,-60);g.lineTo(-10+sw*20,0);g.moveTo(12,-60);g.lineTo(12-sw*20,0);g.stroke();
    g.beginPath();g.arc(0,-176,24,0,E.TAU);g.fill();g.stroke();
    g.beginPath();g.arc(-8,-178,7,0,E.TAU);g.arc(10,-178,7,0,E.TAU);g.stroke();g.beginPath();g.moveTo(-1,-178);g.lineTo(3,-178);g.stroke();
    g.beginPath();g.moveTo(-14,-160);g.quadraticCurveTo(0,-152,14,-160);g.stroke();
    g.save();g.translate(20,-140);g.rotate(sh.state==='chase'?-1.4+Math.sin(sh.fl*10)*.4:.3);g.beginPath();g.moveTo(0,0);g.lineTo(0,50);g.stroke();g.strokeStyle='#e8c25a';g.beginPath();g.moveTo(0,46);g.lineTo(0,110);g.stroke();g.restore();
    g.restore();
    if(sh.state==='chase'){g.fillStyle='#ffe08a';g.font='600 26px "EB Garamond"';g.textAlign='center';g.fillText('!',x,y-220)}return}
  // letiaca ruka
  if(h.hand){const a=h.hand,p=S.p,k=a.phase==='out'?a.t/.45:1-a.t/.45,sx=p.x,sy=p.y-90,x=sx+(a.tx-sx)*k,y=sy+(a.ty-sy)*k-Math.sin(k*Math.PI)*60;
    g.save();g.translate(x,y);g.rotate(S.time*16);if(E.IMG.ruka){const i=E.IMG.ruka,hh=30,ww=i.naturalWidth/i.naturalHeight*hh;g.drawImage(i,-ww/2,-hh/2,ww,hh);g.restore();return}g.fillStyle='#efe4c8';g.fillRect(-10,-4,20,8);for(let i=0;i<4;i++)g.fillRect(6,-8+i*4,12,2.5);g.restore()}};
H.drawItem=(E,id,x,y,s=1)=>{const g=E.g,TAU=E.TAU;g.save();g.translate(x,y);g.scale(s,s);
  if(id==='kluc'){g.strokeStyle='#d9ad45';g.fillStyle='#d9ad45';g.lineWidth=4;g.beginPath();g.arc(-10,0,7,0,TAU);g.stroke();g.fillRect(-3,-2,22,4);g.fillRect(13,0,4,8);g.fillRect(7,0,4,6)}
  else if(id==='vkluc'){g.strokeStyle='#c0c0c8';g.fillStyle='#c0c0c8';g.lineWidth=3;g.beginPath();g.arc(-8,0,5,0,TAU);g.stroke();g.fillRect(-3,-1.5,16,3);g.fillRect(9,0,3,6);g.fillStyle='#e8dcc0';g.fillRect(-20,4,10,8)}
  else if(id[0]==='k'&&E.IMG['krieda-biela']){g.rotate(.35);E.pic({w:'krieda-biela',r:'krieda-cervena',b:'krieda-modra'}[id[1]],0,14,30)}
  else if(id[0]==='k'){const col={w:'#f4f2ea',r:'#e0504a',b:'#4a8ae0'}[id[1]];g.rotate(-.4);g.fillStyle=col;g.beginPath();g.roundRect(-14,-5,28,10,3);g.fill()}
  g.restore()};
H.drawToy=(E,t,x,y)=>{const g=E.g,TAU=E.TAU;g.save();g.translate(x,y);g.shadowColor='#ffd6f0';g.shadowBlur=16;
  if(t.k==='pencil'){g.rotate(-.6);g.fillStyle='#e8c23a';g.fillRect(-16,-4,28,8);g.fillStyle='#e8b8a0';g.beginPath();g.moveTo(12,-4);g.lineTo(20,0);g.lineTo(12,4);g.fill();g.fillStyle='#e05a8a';g.fillRect(-20,-4,4,8)}
  else if(t.k==='bow'){g.fillStyle='#e05a8a';g.beginPath();g.moveTo(0,0);g.lineTo(-16,-10);g.lineTo(-16,10);g.fill();g.beginPath();g.moveTo(0,0);g.lineTo(16,-10);g.lineTo(16,10);g.fill()}
  else{g.fillStyle='#3a6ab0';g.fillRect(-14,-10,28,22);g.fillStyle='#f4ecd6';g.fillRect(-12,-8,4,18);g.fillStyle='#f4e04a';g.font='bold 600 14px "EB Garamond"';g.fillText('A',0,6)}
  g.restore()};
H.lights=(E,hole)=>{const h=E.S.h;hole(MIRROR,FY[1]-100,150,.7);hole(BOARD,FY[1]-170,260,.5);hole(HOOK.x,FY[1]-HOOK.h,90,.5);hole(HOOP.x,FY[1]-HOOP.h,110,.5);hole(VITRINA.x,FY[3]-90,140,.5);hole(BELL.x,FY[3]-150,120,.45);hole(1960,FY[0]-60,200,.5);
  SWITCHES.forEach((s,i)=>{hole(s.x,FY[s.f]-120,50,.4);if(h.lights[i]>0)hole(s.x,FY[s.f]-120,300,.9)});
  for(const [x,f] of [[350,1],[1650,1],[2500,1],[700,2],[1400,2],[2250,2],[2700,2],[1250,3],[1800,3]])hole(x,FY[f]-140,130,.45);
  const sh=h.shadow;if(sh.state!=='gone')hole(sh.x,FY[sh.f]-120,130,.5);for(const ch of h.chalks)if(ch.on)hole(ch.x,FY[ch.f]-30,80,.5)};
H.drawTitle=E=>{const g=E.g,VW=E.VW,VH=E.VH;const rg=g.createRadialGradient(VW/2,VH*.5,10,VW/2,VH*.5,560);rg.addColorStop(0,'#24303a');rg.addColorStop(1,'#07050c');g.fillStyle=rg;g.fillRect(0,0,VW,VH);
  g.fillStyle='#6a4a2a';g.fillRect(VW/2-330,230,660,330);g.fillStyle='#1c2a24';g.fillRect(VW/2-310,250,620,290);
  g.strokeStyle='#f2f2ea';g.lineWidth=4;g.lineCap='round';g.beginPath();g.arc(VW/2-150,350,40,0,E.TAU);g.moveTo(VW/2-150,390);g.lineTo(VW/2-150,480);g.moveTo(VW/2-190,420);g.lineTo(VW/2-110,420);g.moveTo(VW/2-150,480);g.lineTo(VW/2-180,520);g.moveTo(VW/2-150,480);g.lineTo(VW/2-120,520);g.stroke();
  g.fillStyle='rgba(242,242,234,.8)';g.font='30px Georgia';g.textAlign='center';g.fillText('Domáca úloha: nájdi Elu',VW/2+90,400);g.lineCap='butt';
  E.sp('b:idle-L-'+(Math.floor(E.S.time*4)%4),VW/2+380,VH-70,1.1)};
function memScene(E,m){const g=E.g,VW=E.VW,TAU=E.TAU,cx=VW/2,cy=330;
  const gr=g.createRadialGradient(cx,cy,20,cx,cy,380);gr.addColorStop(0,'#f0e6c8');gr.addColorStop(.6,'#8a7a5a');gr.addColorStop(1,'rgba(30,30,40,0)');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,380,0,TAU);g.fill();
  g.fillStyle='#6a4a2a';g.fillRect(cx-150,cy+80,300,16);g.fillRect(cx-140,cy+96,10,90);g.fillRect(cx+130,cy+96,10,90);
  g.fillStyle='rgba(60,40,30,.85)';g.beginPath();g.roundRect(cx-40,cy-10,80,95,20);g.fill();
  g.fillStyle='#f4ecd6';g.beginPath();g.ellipse(cx,cy-50,30,36,0,0,TAU);g.fill(); // tvár bez čŕt
  g.fillStyle='#5a3a22';g.beginPath();g.arc(cx,cy-62,32,Math.PI,0);g.fill();g.beginPath();g.arc(cx-30,cy-40,10,0,TAU);g.arc(cx+30,cy-40,10,0,TAU);g.fill();
  g.fillStyle='#e05a8a';g.beginPath();g.moveTo(cx+28,cy-80);g.lineTo(cx+48,cy-92);g.lineTo(cx+48,cy-68);g.fill();g.beginPath();g.moveTo(cx+28,cy-80);g.lineTo(cx+8,cy-92);g.lineTo(cx+8,cy-68);g.fill();
  g.globalAlpha=.6+.3*Math.sin(m*2);g.fillStyle='#fff';g.font='italic 22px Georgia';g.textAlign='center';g.fillText('ELA',cx+90,cy+75);g.globalAlpha=1}
LUMI2E.run(H);
}
