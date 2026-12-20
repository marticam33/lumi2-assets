// LUMI 2 – Dom 9: Výroba hračiek
// Továreň na hračky. Hračkár zašíva všetko stratené a jeho zašívaní medvedíci strážia dielňu, keď svieti svetlo.
// Nová schopnosť: hra potme. Vypínačmi Tor zhasne celú továreň: medvedíci zaspia, natiahnutá myš zastane
// a objaví sa svetielkujúca farba (rebrík a tajné dvere). Potme ale nevidno pasce.
// Úloha: vrátiť Hračkárovi tri utečené hračky (myš na kľúčik, gombíkové oko, škatuľu s pajácom).
// Hračkár potom ušije Ele cestu domov, ale za cenu: Torove oči → spomienka.
{
const FY=[1200,960,720,480];
const MIRROR=140,TOYMAKER=2650,SW=[[1,700],[1,2100],[0,1500],[2,1300],[3,900],[3,2440]];
const TRAPS=[1050,1300,1550],POPS=[2150,2380],SPRING=190,THREAD=190;
const H={
  floorStyle:'wood',fgHouse:[['medvedik',0,190],['ozubene',0,210],['pas',0,160]],house:{k:'rez',fy:[980,762,508,265],x:[0,3072],sky:'#0b1226'},n:9,name:'Výroba hračiek',next:10,W:3000,FY,
  SEGS:[[[80,2800]],[[80,2900]],[[300,2700]],[[600,2650]]],
  ROOMS:[[0,80,330,'Lakovňa'],[0,330,2800,'Sklad hračiek'],[1,80,2900,'Dielňa'],[2,300,2700,'Šijacia linka'],[3,600,1980,'Vysoká polica'],[3,1980,2650,'Tajná komôrka']],
  LADDERS:[{x:450,from:0,to:1},{x:2300,from:1,to:2},{id:'glow',x:1800,from:2,to:3,hide:true,off:E=>!E.S.h.dark}],
  PASS:[{id:'glowdoor',a:{f:2,x:2500},b:{f:3,x:2560},la:'↓ prejsť svetielkujúcimi dverami',lb:'↓ späť svetielkujúcimi dverami',msg:'Dvere namaľované svetielkujúcou farbou! Vidno ich len potme.',lock:E=>!E.S.h.dark,lockMsg:'Iba stena. Ale je na nej zvláštna farba…'}],
  start:{f:1,x:240},
  items:[{id:'eye',x:700,f:3},{id:'jack',x:2250,f:3}],
  toys:[{f:0,x:2650,k:'doll',msg:'Elina handrová bábika! Hračkár ju zašil.'},{f:2,x:600,k:'bear',msg:'Elin malý medvedík! Mal jedno ucho.'},{f:1,x:1500,k:'top',msg:'Elin vĺčik! Krútil sa, až spieval.'}],
  names:{thread:'zlatá niť',mouse:'myš na kľúčik',eye:'gombíkové oko',jack:'škatuľa s pajácom'},
  pickMsg:{eye:'Gombíkové oko! Niektorému medvedíkovi chýba.',jack:'Škatuľa s pajácom! Hlavne neotvárať…'},
  images:{rez:'img/dom9/rez-domu.webp','bg_komorka':'img/dom9/dom9-komorka.webp','vypinac':'img/dom9/vypinac.webp','pasca':'img/dom9/pasca.webp','skatula-pajac':'img/dom9/skatula-pajac.webp','hrackar-sije':'img/dom9/hrackar-sije.webp','mys':'img/dom9/mys.webp','mys-spi':'img/dom9/mys-spi.webp','medvedik-spi':'img/dom9/medvedik-spi.webp','gombikove-oko':'img/dom9/gombikove-oko.webp','medvedik-1':'img/dom9/medvedik-1.webp','medvedik-2':'img/dom9/medvedik-2.webp','medvedik-3':'img/dom9/medvedik-3.webp','medvedik-4':'img/dom9/medvedik-4.webp',bg_dielna:'img/dom9/dom9-dielna.webp',memory:'img/dom9/spomienka-oci.webp'},
  intro:[[0,'Za zrkadlom bola továreň na hračky.'],[1.4,'Pásy stáli, stroje spali. Iba šijací stroj Hračkára hrkotal.'],[2.8,'Hračkár zašíva všetko stratené.'],[4.2,'A jeho zašívaní medvedíci strážia dielňu, kým svieti svetlo.']],
  memory:{wait:8,lines:[[1.2,80,'„Cestu domov pre tvoju sestru ti ušijem. Ale za cenu.“','700 24px "Cinzel Decorative",serif'],[3.6,540,'Dal som mu svoje oči. Modré, sklenené.','600 28px "EB Garamond"'],[5.6,580,'Hračkár ich prišil starému plyšovému vlkovi. Volal sa Guľkoš.','600 28px "EB Garamond"'],[7.4,630,'Ale modré svetlo v nich si vziať nevedel. To ostalo mne.','600 28px "EB Garamond"']],draw(E,m){memScene(E,m)}},
  dark:(E,f)=>E.S.h.dark?'rgba(1,1,4,.97)':'rgba(20,14,10,.38)'
};
H.init=E=>({dark:false,given:{mouse:false,eye:false,jack:false,thread:false},thread:false,done:false,noEyes:false,
  bears:[{f:1,x:1300,face:1,lo:900,hi:1950,st:0,state:'walk'},{f:2,x:1400,face:-1,lo:900,hi:2100,st:0,state:'walk'},{f:0,x:1000,face:-1,lo:700,hi:1300,st:0,state:'walk'}],
  mouse:{x:1800,vx:0,caught:false},pop:0});
H.onStart=E=>{setTimeout(()=>E.say('Továreň na hračky… Všetko tu je zašité.',3),400);
  setTimeout(()=>E.npcSay('Kostlivec v mojej továrni? Utiekli mi tri hračky a stratila sa zlatá niť. Prines ich a niečo ti ušijem.',TOYMAKER,1,4,'#f0e4c8'),3400)};
H.goals=E=>{const g=E.S.h.given;return{title:'Štyri veci pre Hračkára',list:[[g.mouse,'myš na kľúčik'],[g.eye,'gombíkové oko'],[g.jack,'škatuľa s pajácom'],[g.thread,'zlatá niť z lakovne']]}};

H.interact=(E,near)=>{const S=E.S,h=S.h,p=S.p,c=p.carry;
  for(const [f,x] of SW)if(p.f===f&&Math.abs(p.x-x)<50)return{label:h.dark?'↓ rozsvietiť':'↓ zhasnúť svetlo',act:()=>{h.dark=!h.dark;E.sfx.lever();
    if(h.dark&&!S.seen.dark1){S.seen.dark1=1;E.say('Tma! Ale niečo svieti… farba na stenách!',2.6);setTimeout(()=>E.hint('darkh','Hra potme: medvedíci zaspia, myš zastane a objaví sa svetielkujúca farba. Pasce však nevidno.',9),2700)}}};
  if(p.f===1&&Math.abs(p.x-TOYMAKER)<80&&!h.done){
    if(c&&h.given[c]===false)return{label:'↓ dať Hračkárovi: '+H.names[c],act:()=>{h.given[c]=true;p.carry=null;E.sfx.place();const n=Object.values(h.given).filter(Boolean).length;
      E.npcSay(['Hm, dobre. Ešte tri.','Dobre. Ešte dve.','Šikovný kostlivec. Ešte jedna.','Všetko mám! Teraz sa porozprávame.'][n-1],TOYMAKER,1,3,'#f0e4c8');if(n===4)setTimeout(()=>E.mini(()=>finale(E)),2600)}};
    return{label:'↓ Hračkár',act:()=>E.npcSay(h.dark?'Kto zhasol? Ja šijem aj potme, ale medvedíci spia!':'Myš uteká, keď svieti. Oko je na vysokej polici a pajác sa schoval za stenu. A zlatá niť visí v lakovni na žeriave, vysoko. Potme vidno viac, než si myslíš.',TOYMAKER,1,4.4,'#f0e4c8')}}
  if(p.f===1&&Math.abs(p.x-MIRROR)<60)return{label:'↓ zrkadlo',act:()=>E.say('Zrkadlo, ktorým som prišiel. Ela je ďalej.',2.4)};
  return null};
function finale(E){const S=E.S,h=S.h;h.done=true;S.cut=1;h.dark=false;E.warp(1,TOYMAKER-140);S.p.face='R';
  setTimeout(()=>E.npcSay('Môžem ušiť cestu domov aj pre tvoju sestru. Ale nič nie je zadarmo.',TOYMAKER,1,3.6,'#f0e4c8'),300);
  setTimeout(()=>E.npcSay('Chcem tvoje oči. Tie modré, sklenené.',TOYMAKER,1,3,'#f0e4c8'),4000);
  setTimeout(()=>E.say('Ak to Elu dostane domov… vezmi si ich.',3),7200);
  setTimeout(()=>{h.noEyes=true;E.sfx.memory()},10200);
  setTimeout(()=>E.say('Oči si vzal… ale modré svetlo v nich mi ostalo.',3.2),11000);
  setTimeout(()=>{S.fade=1.2;setTimeout(()=>E.finish(),900)},14800)}

H.jumpV=E=>{const p=E.S.p;return p.f===0&&Math.abs(p.x-SPRING)<36?900:null};
H.update=(E,dt)=>{const S=E.S,h=S.h,p=S.p;h.pop+=dt;if(h.done)return;
  for(const b of h.bears)updBear(E,b,dt);updMouse(E,dt);
  // pasce na myši na polici
  for(const tx of TRAPS)if(p.f===3&&!p.air&&!E.hidden()&&Math.abs(p.x-tx)<22&&p.mode!=='climb')E.hurt('Cvak! Pasca na myši!',tx);
  // pajáci v tajnej komôrke
  for(const px of POPS)if(p.f===3&&popUp(h,px)&&!E.hidden()&&Math.abs(p.x-px)<34){if(E.hurt('Bŕŕŕ! Vyskočil pajác!',px))E.sfx.jack&&E.sfx.jack(0.5);}
  // lakovňa: zlatá niť na žeriave, dočiahne sa len z pružiny
  if(!h.thread&&p.f===0&&Math.abs(p.x-THREAD)<44&&p.y<FY[0]-170){if(p.carry){if(!S.seen.thfull){S.seen.thfull=1;E.say('Niť by som chytil, ale mám plné ruky.',2.4)}}else{h.thread=true;p.carry='thread';E.sfx.pick();E.say('Zlatá niť! Hračkár ňou šije cesty.',2.6)}}
  if(S.cut)return;
  if(p.f===0&&p.x<330)E.hint('spring','Niť visí príliš vysoko. Skús skočiť z pružiny.',8);
  if(!h.dark&&p.f===1&&p.x>800&&p.x<2050)E.hint('bear','Zašívaní medvedíci ťa vidia, keď svieti. Vypínač je pri stene.',8);
  if(p.f===0)E.hint('mouse','Myš na kľúčik uteká, keď svieti svetlo.',7);
  if(p.f===3&&p.x<1980&&!h.dark)E.hint('traps','Na polici sú pasce na myši. Preskoč ich!',7);
  if(p.f===3&&p.x>1980)E.hint('pops','Pajáci vyskakujú zo škatúľ. Prebehni, keď sú dnu.',7)};
const popUp=(h,px)=>((h.pop+px/400)%2.4)<.8;
function updBear(E,b,dt){const S=E.S,p=S.p,h=S.h;b.st+=dt;if(h.dark){b.state='sleep';return}if(b.state==='sleep'){b.state='walk';b.st=0}
  const same=p.f===b.f&&p.mode!=='climb';let sp=0;
  if(b.state==='walk'){sp=60;if(same&&!E.hidden()&&Math.abs(p.x-b.x)<320&&Math.sign(p.x-b.x)===b.face){b.state='chase';b.st=0;E.sfx.wrong();E.npcSay(['Stratená vec! Treba ju zašiť!','Ihlu, niť a gombík!'][Math.floor(Math.random()*2)],b.x,b.f,2,'#f0e4c8')}}
  else if(b.state==='chase'){sp=150;b.face=Math.sign(p.x-b.x)||b.face;if(!same||E.hidden()||b.st>4){b.state='walk';b.st=0}}
  if(sp){let nx=b.x+b.face*sp*dt;if(nx>b.hi){nx=b.hi;b.face=-1}if(nx<b.lo){nx=b.lo;b.face=1}b.x=nx}
  if(same&&!E.hidden()&&Math.abs(p.x-b.x)<40&&p.y>FY[b.f]-110)E.hurt('Medvedík ma pichol ihlou!',b.x)}
function updMouse(E,dt){const S=E.S,h=S.h,m=h.mouse,p=S.p;if(m.caught||S.items.some(i=>i.id==='mouse')||p.carry==='mouse'||h.given.mouse)return;
  if(h.dark){m.vx=0}else{if(p.f===0&&Math.abs(p.x-m.x)<260)m.vx=Math.sign(m.x-p.x)*320;else m.vx=Math.sin(S.time*.7)*90}
  m.x+=m.vx*dt;if(m.x>2760){m.x=2760;m.vx=-Math.abs(m.vx)}if(m.x<340){m.x=340;m.vx=Math.abs(m.vx)}
  if(p.f===0&&Math.abs(p.x-m.x)<30&&E.canTouch()){if(p.carry){if(!S.seen.mfull){S.seen.mfull=1;E.say('Mám plné ruky.',2)}}else{m.caught=true;p.carry='mouse';E.sfx.pick();E.say(h.dark?'Mám ťa! Potme si zaspala.':'Mám ťa, myška!',2.4)}}}

// ---------- kreslenie ----------
const BGM={'Lakovňa':'bg_dielna','Tajná komôrka':'bg_komorka','Sklad hračiek':'bg_dielna','Dielňa':'bg_dielna','Šijacia linka':'bg_dielna','Vysoká polica':'bg_dielna'};
H.buildBG=(E,b)=>{const W=3000,TAU=E.TAU,rnd=E.rnd;b.fillStyle='#0c0806';b.fillRect(0,0,W,1230);
  const WALL={'Lakovňa':'#2e1e24','Sklad hračiek':'#2a2018','Dielňa':'#3a2a1e','Šijacia linka':'#34261e','Vysoká polica':'#2a2018','Tajná komôrka':'#221a24'};
  for(const r of H.ROOMS){const [f,a,c,name]=r,top=FY[f]-216;b.fillStyle=WALL[name];b.fillRect(a,top,c-a,216);if(E.roomImg(b,r,BGM))continue;
    b.fillStyle='rgba(255,220,160,.05)';for(let x=a;x<c;x+=80)b.fillRect(x,top,40,216)}
  // police s hračkami
  for(const [f,a,c] of [[0,350,2750],[2,350,2650]]){for(let x=a;x<c;x+=260){b.fillStyle='#5a3a24';b.fillRect(x,FY[f]-150,200,8);b.fillRect(x,FY[f]-80,200,8);
    for(let i=0;i<5;i++){const col=['#c84a4a','#4a7ac8','#e8c040','#6ac87a','#c87ae0'][(x/260+i|0)%5];b.fillStyle=col;if(i%2){b.beginPath();b.arc(x+20+i*38,FY[f]-166,14,0,TAU);b.fill()}else b.fillRect(x+8+i*38,FY[f]-178,26,28);
      b.fillStyle=['#e8c040','#c84a4a','#4a7ac8'][(x/260+i|0)%3];b.fillRect(x+10+i*38,FY[f]-104,24,24)}}}
  // dielňa: pracovné stoly, pás
  b.fillStyle='#4a4a50';b.fillRect(800,FY[1]-50,1200,14);for(let x=820;x<2000;x+=40){b.fillStyle='#2a2a30';b.beginPath();b.arc(x,FY[1]-43,6,0,TAU);b.fill()}
  for(let x=900;x<2000;x+=220){b.fillStyle=['#c84a4a','#4a7ac8','#e8c040'][(x/220|0)%3];b.fillRect(x,FY[1]-76,30,26)}
  // obrovské nožnice a cievky na stene
  b.strokeStyle='#8a8a90';b.lineWidth=8;b.beginPath();b.moveTo(2400,FY[1]-200);b.lineTo(2520,FY[1]-110);b.moveTo(2520,FY[1]-200);b.lineTo(2400,FY[1]-110);b.stroke();
  // podlahy
  for(let f=0;f<4;f++)for(const [a,c] of H.SEGS[f]){const y=FY[f];b.fillStyle='#4a3424';b.fillRect(a-20,y,c-a+40,24);b.fillStyle='#6a4a34';b.fillRect(a-20,y,c-a+40,4)}
  for(let f=0;f<4;f++){const ss=H.SEGS[f],a=ss[0][0],c=ss[ss.length-1][1],top=FY[f]-216;b.fillStyle='#0e0a08';b.fillRect(a-40,top,40,240);b.fillRect(c,top,40,240)}
  b.fillStyle='#0e0a08';b.fillRect(1966,FY[3]-216,28,216);
  for(const l of H.LADDERS){b.fillStyle='#050406';b.fillRect(l.x-34,FY[l.to],68,24)}};
H.blocks=[{f:3,x:1980,open:()=>false,msg:'Stena. Za ňou niečo cvaká a hrkoce.'}];
H.drawBack=E=>{const g=E.g,S=E.S,h=S.h,TAU=E.TAU,dk=h.dark;
  // lakovňa: pružina a žeriav so zlatou niťou
  {const bot=FY[0];g.fillStyle='#5a4a3a';g.fillRect(SPRING-30,bot-8,60,8);g.strokeStyle='#d8d8e0';g.lineWidth=4;g.beginPath();for(let k=0;k<4;k++){g.lineTo(SPRING-14,bot-8-k*5);g.lineTo(SPRING+14,bot-10-k*5)}g.stroke();g.fillStyle='#a03040';g.fillRect(SPRING-26,bot-30,52,8);
    g.fillStyle='#4a3a30';g.fillRect(90,bot-236,250,10);g.fillRect(96,bot-236,10,236);g.strokeStyle='#8a7a5a';g.lineWidth=2;g.beginPath();g.moveTo(THREAD,bot-226);g.lineTo(THREAD,bot-212);g.stroke();
    if(!h.thread)H.drawItem(E,'thread',THREAD,bot-196,1.2);
    for(const [x,c] of [[130,'#e05050'],[270,'#4a8ae0'],[300,'#60b060']]){g.fillStyle=c;g.fillRect(x-12,bot-26,24,26);g.fillStyle='#ccc';g.fillRect(x-13,bot-28,26,4)}}
  {const x=MIRROR,bot=FY[1];if(!E.pic('_zrkadlo',x,bot+2,200)){g.fillStyle='#b88a3a';g.beginPath();g.ellipse(x,bot-100,40,80,0,0,TAU);g.fill();const gr=g.createRadialGradient(x,bot-100,4,x,bot-100,74);gr.addColorStop(0,'#cfe0ff');gr.addColorStop(1,'#3a3f9a');g.fillStyle=gr;g.beginPath();g.ellipse(x,bot-100,31,70,0,0,TAU);g.fill()}}
  // vypínače
  for(const [f,x] of SW){if(E.IMG.vypinac){E.pic('vypinac',x,FY[f]-92,40);if(dk){g.fillStyle='rgba(140,255,170,.9)';g.beginPath();g.arc(x,FY[f]-140,4,0,TAU);g.fill()}continue}g.fillStyle='#e8e0d0';g.fillRect(x-12,FY[f]-130,24,36);g.fillStyle=dk?'#4a4a4a':'#e8c25a';g.fillRect(x-4,FY[f]-124+(dk?16:0),8,10);if(dk){g.fillStyle='rgba(140,255,170,.9)';g.beginPath();g.arc(x,FY[f]-140,4,0,TAU);g.fill()}}
  // lampy
  if(!dk)for(let x=300;x<2900;x+=400)for(const f of [0,1,2,3]){if(!H.SEGS[f].some(([a,c])=>x>a&&x<c))continue;g.fillStyle='#3a3a40';g.fillRect(x-2,FY[f]-216,4,24);g.fillStyle='#ffe8a0';g.beginPath();g.arc(x,FY[f]-188,10,0,Math.PI);g.fill()}
  // svetielkujúca farba
  if(dk){g.save();g.shadowColor='#8fffb0';g.shadowBlur=18;g.strokeStyle='rgba(140,255,170,.9)';g.lineWidth=5;
    const l=H.LADDERS[2];g.beginPath();g.moveTo(l.x-20,FY[l.to]);g.lineTo(l.x-20,FY[l.from]);g.moveTo(l.x+20,FY[l.to]);g.lineTo(l.x+20,FY[l.from]);for(let y=FY[l.to]+14;y<FY[l.from];y+=26){g.moveTo(l.x-20,y);g.lineTo(l.x+20,y)}g.stroke();
    g.strokeRect(2470,FY[2]-180,60,180);g.beginPath();g.arc(2518,FY[2]-90,4,0,TAU);g.stroke();
    g.font='600 24px "EB Garamond"';g.fillStyle='rgba(140,255,170,.9)';g.textAlign='center';g.fillText('→',2300,FY[2]-150);g.fillText('↑',1800,FY[2]-230);g.fillText('Ela',1200,FY[0]-170);g.restore()}
  // pasce
  for(const tx of TRAPS){g.save();g.globalAlpha=dk?.12:1;if(E.pic('pasca',tx,FY[3]+2,34)){g.restore();continue}g.fillStyle='#8a6a3a';g.fillRect(tx-20,FY[3]-6,40,6);g.strokeStyle='#c0c0c8';g.lineWidth=2;g.strokeRect(tx-16,FY[3]-14,32,8);g.fillStyle='#e8d040';g.fillRect(tx+4,FY[3]-10,8,5);g.restore()}
  // pajáci
  for(const px of POPS){const up=popUp(h,px);if(E.IMG['skatula-pajac']){g.save();if(!up){g.beginPath();g.rect(px-60,FY[3]-46,120,48);g.clip()}E.pic('skatula-pajac',px,FY[3]+2+(up?0:0),up?120:100);g.restore();continue}g.fillStyle='#c84a4a';g.fillRect(px-20,FY[3]-34,40,34);g.fillStyle='#e8c040';g.fillRect(px-20,FY[3]-34,40,6);
    if(up){g.strokeStyle='#888';g.lineWidth=3;g.beginPath();for(let i=0;i<6;i++)g.lineTo(px+(i%2?8:-8),FY[3]-34-i*12);g.stroke();g.fillStyle='#f0e0d0';g.beginPath();g.arc(px,FY[3]-112,16,0,TAU);g.fill();g.fillStyle='#c84a4a';g.beginPath();g.arc(px,FY[3]-108,4,0,TAU);g.fill();
      g.fillStyle='#4a7ac8';g.beginPath();g.moveTo(px-16,FY[3]-122);g.lineTo(px,FY[3]-146);g.lineTo(px+16,FY[3]-122);g.fill()}}
  // Hračkár
  {const x=TOYMAKER,y=FY[1];if(E.pic('hrackar-sije',x+30,y+2,175)){}else{g.fillStyle='#5a3a24';g.fillRect(x+30,y-70,90,10);g.fillRect(x+40,y-60,8,60);g.fillRect(x+104,y-60,8,60);g.fillStyle='#2a2a30';g.beginPath();g.roundRect(x+50,y-110,60,40,8);g.fill();g.fillStyle='#ccc';g.fillRect(x+66,y-74,4,10+Math.abs(Math.sin(S.time*14))*8);
    g.fillStyle='#4a3a5a';g.beginPath();g.moveTo(x-30,y);g.lineTo(x-22,y-120);g.lineTo(x+22,y-120);g.lineTo(x+30,y);g.fill();g.fillStyle='#8a6a4a';g.fillRect(x-24,y-90,48,60);
    g.fillStyle='#e8d0b8';g.beginPath();g.arc(x,y-140,22,0,TAU);g.fill();g.fillStyle='#ddd';g.beginPath();g.ellipse(x,y-124,18,10,0,0,Math.PI);g.fill();
    g.strokeStyle='#2a2028';g.lineWidth=2;g.beginPath();g.arc(x-8,y-144,6,0,TAU);g.arc(x+8,y-144,6,0,TAU);g.stroke();g.fillStyle='#2a2028';g.fillRect(x-22,y-170,44,8);g.fillRect(x-14,y-186,28,18);
    g.strokeStyle='#e8d0b8';g.lineWidth=5;g.beginPath();g.moveTo(x+18,y-100);g.lineTo(x+52,y-80+Math.sin(S.time*14)*4);g.stroke()}}
  // myš
  {const m=h.mouse;if(!m.caught&&!h.given.mouse&&S.p.carry!=='mouse'&&!S.items.some(i=>i.id==='mouse')){if(!E.pic(dk?'mys-spi':'mys',m.x,FY[0]+2,dk?34:40,m.vx<0))mouseDraw(g,m.x,FY[0],m.vx>=0?1:-1,dk,S.time)}}
};
function mouseDraw(g,x,y,face,sleep,t){g.save();g.translate(x,y);g.scale(face,1);g.fillStyle='#9a9aa4';g.beginPath();g.ellipse(0,-14,22,13,0,0,Math.PI*2);g.fill();g.beginPath();g.arc(20,-18,9,0,Math.PI*2);g.fill();g.fillStyle='#e8a0b0';g.beginPath();g.arc(16,-28,6,0,Math.PI*2);g.fill();
  g.fillStyle='#2a2028';g.beginPath();g.arc(28,-18,2.5,0,Math.PI*2);g.fill();if(!sleep){g.beginPath();g.arc(22,-21,2,0,Math.PI*2);g.fill()}else g.fillRect(19,-21,5,1.5);
  g.strokeStyle='#e8a0b0';g.lineWidth=2;g.beginPath();g.moveTo(-22,-12);g.quadraticCurveTo(-36,-24,-44,-10);g.stroke();
  g.save();g.translate(-4,-28);g.rotate(sleep?0:t*10);g.fillStyle='#c0a050';g.fillRect(-2,-8,4,8);g.fillRect(-8,-12,16,4);g.restore();
  if(sleep){g.fillStyle='#e9dcc0';g.font='600 19px "EB Garamond"';g.textAlign='center';g.fillText('z',8,-44)}g.restore()}
H.drawActors=(E,layer)=>{const g=E.g,S=E.S,h=S.h,p=S.p,TAU=E.TAU;
  if(layer==='back'){for(const b of h.bears)bearDraw(E,b);return}
  // Torove modré oči potme
  if(!h.noEyes&&(h.dark||S.cut)&&['stand','walk','jump'].includes(p.mode)){const fx=p.face==='R'?1:-1,hx=p.x+fx*8,hy=p.y-124;g.save();g.shadowColor='#7ab8ff';g.shadowBlur=12;g.fillStyle='#9fd0ff';g.beginPath();g.arc(hx-6+fx*2,hy,3,0,TAU);g.arc(hx+6+fx*2,hy,3,0,TAU);g.fill();g.restore()}};
function bearDraw(E,b){const g=E.g,S=E.S,TAU=E.TAU,x=b.x,y=FY[b.f],sl=b.state==='sleep';
  if(E.IMG['medvedik-1']){const k=sl?'medvedik-spi':'medvedik-'+(1+Math.floor(S.time*(b.state==='chase'?10:5))%4);E.pic(k,x,y+2,sl?120:150,b.face<0);
    if(sl){g.fillStyle='rgba(233,220,192,.8)';g.font='600 21px "EB Garamond"';g.textAlign='center';const k2=(S.time*.7)%1;g.globalAlpha=1-k2;g.fillText('Z',x+20+k2*14,y-140-k2*30);g.globalAlpha=1}
    else if(b.state==='chase'){g.fillStyle='#ffe08a';g.font='600 26px "EB Garamond"';g.textAlign='center';g.fillText('!',x,y-170)}return}
  g.save();g.translate(x,y);if(b.face<0)g.scale(-1,1);const bob=sl?0:Math.abs(Math.sin(S.time*(b.state==='chase'?12:6)))*4;g.translate(0,-bob);
  g.fillStyle='#a06a3a';g.beginPath();g.ellipse(0,-50,32,44,0,0,TAU);g.fill();g.beginPath();g.arc(0,-112,28,0,TAU);g.fill();g.beginPath();g.arc(-20,-134,10,0,TAU);g.arc(20,-134,10,0,TAU);g.fill();
  g.fillStyle='#d8b088';g.beginPath();g.ellipse(0,-44,18,26,0,0,TAU);g.fill();g.beginPath();g.ellipse(8,-104,12,9,0,0,TAU);g.fill();
  g.strokeStyle='#2a1a12';g.lineWidth=2;g.beginPath();for(let i=0;i<5;i++){g.moveTo(-4,-88+i*10);g.lineTo(4,-84+i*10)}g.stroke();
  g.fillStyle='#2a2028';if(sl){g.fillRect(-10,-118,10,2);g.fillRect(6,-118,10,2)}else{g.beginPath();g.arc(-6,-118,6,0,TAU);g.fill();g.fillStyle='#e8c040';g.beginPath();g.arc(12,-118,6,0,TAU);g.fill();g.fillStyle='#2a2028';for(const [a,c] of [[10,-120],[14,-120],[10,-116],[14,-116]]){g.fillRect(a,c,1.5,1.5)}}
  g.fillStyle='#ccc';g.fillRect(26,-80,4,30);
  g.restore();if(sl){g.fillStyle='rgba(233,220,192,.8)';g.font='600 21px "EB Garamond"';g.textAlign='center';const k=(S.time*.7)%1;g.globalAlpha=1-k;g.fillText('Z',x+20+k*14,y-160-k*30);g.globalAlpha=1}
  else if(b.state==='chase'){g.fillStyle='#ffe08a';g.font='600 26px "EB Garamond"';g.textAlign='center';g.fillText('!',x,y-170)}}
H.drawItem=(E,id,x,y,s=1)=>{const g=E.g,TAU=E.TAU;g.save();g.translate(x,y);g.scale(s,s);
  if(id==='thread'){g.fillStyle='#c8a070';g.fillRect(-12,-16,24,5);g.fillRect(-12,11,24,5);g.fillStyle='#f0c840';g.shadowColor='#ffe080';g.shadowBlur=12;g.fillRect(-9,-11,18,22);g.restore();return}
  {const ik={eye:'gombikove-oko',jack:'skatula-pajac'}[id]||'mys-spi';if(E.pic(ik,0,15,id==='eye'?28:32)){g.restore();return}}
  if(id==='eye'){g.fillStyle='#2a2028';g.beginPath();g.arc(0,0,12,0,TAU);g.fill();g.fillStyle='#e8c040';g.beginPath();g.arc(0,0,9,0,TAU);g.fill();g.fillStyle='#2a2028';for(const [a,c] of [[-3,-3],[3,-3],[-3,3],[3,3]]){g.beginPath();g.arc(a,c,1.6,0,TAU);g.fill()}}
  else if(id==='jack'){g.fillStyle='#c84a4a';g.fillRect(-14,-14,28,28);g.fillStyle='#e8c040';g.fillRect(-14,-14,28,5);g.fillStyle='#4a7ac8';g.beginPath();g.arc(0,2,6,0,TAU);g.fill();g.fillStyle='#ccc';g.fillRect(14,-2,8,3)}
  else{g.scale(.7,.7);mouseDraw(g,0,16,1,true,0)}
  g.restore()};
H.drawToy=(E,t,x,y)=>{const g=E.g,TAU=E.TAU;g.save();g.translate(x,y);g.shadowColor='#ffd6f0';g.shadowBlur=16;
  if(t.k==='doll'){g.fillStyle='#e05a8a';g.beginPath();g.moveTo(-10,12);g.lineTo(0,-4);g.lineTo(10,12);g.fill();g.fillStyle='#f2d4b8';g.beginPath();g.arc(0,-8,7,0,TAU);g.fill();g.fillStyle='#8a4a2a';g.fillRect(-8,-15,16,4)}
  else if(t.k==='bear'){g.fillStyle='#c8905a';g.beginPath();g.arc(0,2,9,0,TAU);g.fill();g.beginPath();g.arc(0,-10,7,0,TAU);g.fill();g.beginPath();g.arc(-6,-16,3,0,TAU);g.fill()}
  else{g.fillStyle='#4a7ac8';g.beginPath();g.moveTo(-14,-4);g.lineTo(14,-4);g.lineTo(0,14);g.fill();g.fillStyle='#e8c040';g.fillRect(-2,-14,4,10)}
  g.restore()};
H.lights=(E,hole)=>{const h=E.S.h,dk=h.dark;hole(THREAD,FY[0]-150,140,.6);hole(MIRROR,FY[1]-100,150,.7);hole(TOYMAKER,FY[1]-120,180,.6);
  for(const [f,x] of SW)hole(x,FY[f]-120,dk?50:90,.5);
  if(dk){hole(1800,(FY[2]+FY[3])/2,200,.7);hole(2500,FY[2]-90,110,.7);hole(2300,FY[2]-150,40,.6);hole(1800,FY[2]-230,40,.6);hole(1200,FY[0]-170,50,.6)}
  else{for(const b of h.bears)hole(b.x,FY[b.f]-80,110,.45);hole(h.mouse.x,FY[0]-20,80,.5)}};
H.drawTitle=E=>{const g=E.g,VW=E.VW,VH=E.VH,TAU=E.TAU,t=E.S.time;const rg=g.createRadialGradient(VW/2,VH*.5,10,VW/2,VH*.5,560);rg.addColorStop(0,'#4a3420');rg.addColorStop(1,'#07050a');g.fillStyle=rg;g.fillRect(0,0,VW,VH);
  g.save();g.translate(0,-FY[0]+VH*.82);bearDraw({g,S:{time:t+1},TAU,IMG:E.IMG,pic:E.pic},{x:VW/2,f:0,face:1,state:'walk'});bearDraw({g,S:{time:t},TAU,IMG:E.IMG,pic:E.pic},{x:VW/2+120,f:0,face:-1,state:'sleep'});g.restore();
  E.sp('b:idle-L-'+(Math.floor(t*4)%4),VW/2+360,VH-70,1.1)};
function memScene(E,m){const g=E.g,VW=E.VW,TAU=E.TAU,cx=VW/2,cy=330;const gr=g.createRadialGradient(cx,cy,20,cx,cy,380);gr.addColorStop(0,'#ffe8c8');gr.addColorStop(.6,'#6a4a3a');gr.addColorStop(1,'rgba(30,20,20,0)');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,380,0,TAU);g.fill();
  // plyšový vlk Guľkoš s modrými očami
  g.fillStyle='#7a7a86';g.beginPath();g.ellipse(cx,cy+110,90,70,0,0,TAU);g.fill();g.beginPath();g.arc(cx,cy,64,0,TAU);g.fill();g.beginPath();g.moveTo(cx-56,cy-30);g.lineTo(cx-40,cy-100);g.lineTo(cx-14,cy-50);g.fill();g.beginPath();g.moveTo(cx+56,cy-30);g.lineTo(cx+40,cy-100);g.lineTo(cx+14,cy-50);g.fill();
  g.fillStyle='#b8b8c4';g.beginPath();g.ellipse(cx,cy+26,30,22,0,0,TAU);g.fill();g.fillStyle='#2a2028';g.beginPath();g.arc(cx,cy+16,8,0,TAU);g.fill();
  g.strokeStyle='#3a2a2a';g.lineWidth=2;g.beginPath();for(let i=0;i<4;i++){g.moveTo(cx-6,cy+50+i*14);g.lineTo(cx+6,cy+56+i*14)}g.stroke();
  const k=Math.min(1,m/3);g.save();g.shadowColor='#7ab8ff';g.shadowBlur=20*k;g.fillStyle='#5a9aff';g.beginPath();g.arc(cx-24,cy-14,11,0,TAU);g.arc(cx+24,cy-14,11,0,TAU);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(cx-21,cy-17,3,0,TAU);g.arc(cx+27,cy-17,3,0,TAU);g.fill();g.restore()}
LUMI2E.run(H);
}
