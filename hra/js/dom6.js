// LUMI 2 – Dom 6: Zamrznutý vlak
// Vlak stojí na zasneženej stanici. Ručičkár ukradol staničným hodinám ručičky a s nimi aj čas.
// Nová schopnosť: zastavenie času (vreckové hodinky od zamrznutého sprievodcu, ↓ keď nič iné nie je blízko).
// Úloha: vrátiť staničným hodinám minútovú ručičku (má ju Ručičkár), hodinovú ručičku (v poštovom vozni pod cencúľmi)
// a naťahovací kľúčik (na semafore nad lávkou). Potom sa vlak pohne a príde spomienka: noc, keď hodiny stáli.
{
const FY=[1200,960,720,480];
const MIRROR=130,COND=420,DOOR=1610,LADR=1500,SIGNAL=2100,CLOCK=2700,DRIVER=2800;
const VENTS=[900,1400,2000],ICE=[1830,1900,1970,2050,2120];
const H={
  fgHouse:[['kufre',0,140],['cencule',1,130],['lampa',0,280]],house:{k:'rez',fy:[980,762,508,265],x:[0,3072],sky:'#0b1226'},n:6,name:'Zamrznutý vlak',next:7,W:3200,FY,
  SEGS:[[[300,3000]],[[80,3100]],[[200,3000]],[[1900,3000]]],
  ROOMS:[[0,300,3000,'Pod vlakom'],[1,80,800,'Osobný vozeň'],[1,800,DOOR,'Jedálny vozeň'],[1,DOOR,2420,'Poštový vozeň'],[1,2420,3100,'Rušeň'],[2,200,3000,'Strechy vozňov'],[3,1900,3000,'Lávka so staničnými hodinami']],
  LADDERS:[{x:560,from:0,to:1},{x:2950,from:0,to:1},{x:LADR,from:1,to:2},{x:2300,from:2,to:3}],
  PASS:[{id:'kachle',a:{f:1,x:700},b:{f:2,x:700},la:'↓ vyliezť komínom kachlí',lb:'↓ zliezť komínom do vozňa',msg:'Kachle sú studené a komín vedie rovno na strechu!'},
    {id:'batozina',a:{f:1,x:2260},b:{f:0,x:2260},la:'↓ skĺznuť rúrou na batožinu',lb:'↓ vyliezť rúrou do poštového vozňa',msg:'Šuuu! Rúra na batožinu ma zviezla pod vlak.'}],
  start:{f:1,x:230},
  items:[{id:'hour',x:1985,f:1}],
  toys:[{f:0,x:1700,k:'train',msg:'Elin drevený vláčik! Vozila ho po celej dielni.'},{f:2,x:1050,k:'mitten',msg:'Elina rukavička! Vždy jednu stratila.'},{f:3,x:2930,k:'ticket',msg:'Lístok na vlak s Eliným menom!'}],
  names:{minute:'minútová ručička',hour:'hodinová ručička',key:'naťahovací kľúčik'},
  pickMsg:{hour:'Hodinová ručička! Krátka a ťažká.'},
  images:{rez:'img/dom6/rez-domu.webp','bg_strechy':'img/dom6/dom6-strechy.webp','bg_podvlakom':'img/dom6/dom6-podvlakom.webp','cencul':'img/dom6/cencul.webp','hodinova-rucicka':'img/dom6/hodinova-rucicka.webp','minutova-rucicka':'img/dom6/minutova-rucicka.webp','natahovaci-klucik':'img/dom6/natahovaci-klucik.webp','semafor-stlp':'img/dom6/semafor-stlp.webp','semafor-rameno':'img/dom6/semafor-rameno.webp','sprievodca':'img/dom6/sprievodca.webp','strojvodca':'img/dom6/strojvodca.webp','stanicne-hodiny':'img/dom6/stanicne-hodiny.webp','ruckar-nahana':'img/dom6/ruckar-nahana.webp','ruckar-zamrznuty':'img/dom6/ruckar-zamrznuty.webp','ruckar-chodi-1':'img/dom6/ruckar-chodi-1.webp','ruckar-chodi-2':'img/dom6/ruckar-chodi-2.webp','ruckar-chodi-3':'img/dom6/ruckar-chodi-3.webp','ruckar-chodi-4':'img/dom6/ruckar-chodi-4.webp',bg_vozen:'img/dom6/dom6-vozen.webp',memory:'img/dom6/spomienka-hodiny.webp'},
  intro:[[0,'Za zrkadlom bola zasnežená stanica.'],[1.4,'Na koľajach stál vlak a nehýbal sa. Ani sneh nepadal.'],[2.8,'Staničné hodiny nemali ručičky.'],[4.2,'Niekto ukradol čas. Hovorili mu Ručičkár.']],
  memory:{wait:7,lines:[[1.2,80,'Tú noc, keď Ela zmizla, sa zastavili všetky otcove hodiny.','700 26px "Cinzel Decorative",serif'],[3.6,560,'Otec sedel v dielni do rána a nevedel ich rozbehnúť.','600 28px "EB Garamond"'],[5.6,600,'„Kým ju nenájdeme, Tor, čas nepôjde ďalej.“','600 31px "EB Garamond"']],draw(E,m){memScene(E,m)}},
  dark:(E,f)=>f===1?'rgba(6,8,18,.74)':f===0?'rgba(3,4,10,.86)':'rgba(10,14,34,.5)'
};
H.init=E=>({watch:false,stop:0,cool:0,clk:0,placed:{minute:false,hour:false,key:false},done:false,depart:0,
  ruc:{x:1300,face:-1,state:'walk',st:0,hand:true,lo:860,hi:1570},
  ice:ICE.map((x,i)=>({x,y:0,t:-i*.45,state:'hang'})),
  wind:0,gust:0,snow:Array.from({length:140},()=>({x:Math.random()*3200,y:Math.random()*760,v:40+Math.random()*50}))});
H.onStart=E=>{setTimeout(()=>E.say('Je tu strašná zima… a strašné ticho.',3),400);
  setTimeout(()=>E.hint('goal','Staničné hodiny nad lávkou nemajú ručičky. Nájdi ich a kľúčik na natiahnutie.',8),3800)};
H.goals=E=>{drawWatch(E);const g=E.S.h.placed;return{title:'Rozbehni staničné hodiny',list:[[g.minute,'minútová ručička'],[g.hour,'hodinová ručička'],[g.key,'naťahovací kľúčik']]}};
const frozen=E=>E.S.h.stop>0;
const doorOpen=E=>{const c=(E.S.h.clk%4.2);return c<1.1};
const sigDown=E=>{const c=(E.S.h.clk%3.4);return c<.45};
H.blocks=[{f:1,x:DOOR,open:E=>doorOpen(E)||E.S.h.done,msg:'Bum! Dvere medzi vozňami sa zabuchli. Otvárajú sa len na chvíľku…'}];

H.interact=(E,near)=>{const S=E.S,h=S.h,p=S.p,c=p.carry;
  if(p.f===1&&Math.abs(p.x-COND)<60){if(!h.watch)return{label:'↓ vziať vreckové hodinky',act:()=>{h.watch=true;E.sfx.secret();E.say('Sprievodca zamrzol aj s hodinkami v ruke. Požičiam si ich.',3);
      setTimeout(()=>E.hint('watch','Nová schopnosť: ↓ (keď nič iné nie je blízko) zastaví čas na 5 sekúnd. Hodinky sa potom nabíjajú.',9),3200)}};
    return{label:'↓ sprievodca',act:()=>E.say('Stojí ako socha. Čaká na vlak, ktorý nepríde.',2.4)}}
  if(p.f===1&&Math.abs(p.x-h.ruc.x)<70&&h.ruc.hand&&frozen(E))return{label:'↓ vziať minútovú ručičku',act:()=>{if(c){E.say('Mám plné ruky. Najprv musím odniesť, čo nesiem.',2.4);return}h.ruc.hand=false;p.carry='minute';E.sfx.pick();E.say('Mám ju! Ani sa nepohol.',2.4)}};
  if(p.f===3&&Math.abs(p.x-SIGNAL)<70&&!h.keyTaken){if(sigDown(E))return{label:'↓ vziať kľúčik zo semafora',act:()=>{if(c){E.say('Mám plné ruky. Najprv musím odniesť, čo nesiem.',2.4);return}h.keyTaken=true;p.carry='key';E.sfx.pick();E.say('Naťahovací kľúčik! Visel na ramene semafora.',2.6)}};
    return{label:'↓ semafor',act:()=>E.say('Kľúčik visí na ramene semafora. Rameno je dole iba na chvíľku…',2.8)}}
  if(p.f===3&&Math.abs(p.x-CLOCK)<80&&!h.done){if(c&&h.placed[c]===false)return{label:'↓ vložiť: '+H.names[c],act:()=>{h.placed[c]=true;p.carry=null;E.sfx.place();const n=Object.values(h.placed).filter(Boolean).length;
      E.say(['Jedna vec je na mieste.','Ešte jedna a hodiny pôjdu!','Všetko je na mieste…'][n-1],2.4);if(n===3)setTimeout(()=>E.mini(()=>finale(E)),1400)}};
    return{label:'↓ staničné hodiny',act:()=>E.say('Hodiny bez ručičiek. Treba minútovú, hodinovú a kľúčik na natiahnutie.',3)}}
  if(p.f===1&&Math.abs(p.x-DRIVER)<70)return{label:'↓ strojvodca',act:()=>E.npcSay(h.done?'Ideme!':'(zamrznutý strojvodca drží páku a pozerá na staničné hodiny)',DRIVER,1,3,'#dfe8ff')};
  if(p.f===1&&Math.abs(p.x-MIRROR)<60)return{label:'↓ zrkadlo',act:()=>E.say('Zrkadlo, ktorým som prišiel. Ela je ďalej.',2.4)};
  // zastavenie času: keď nič iné nie je blízko
  if(h.watch&&h.stop<=0&&h.cool<=0&&!S.cut){const ps=E.H.PASS.some(q=>[q.a,q.b].some(e=>e.f===p.f&&Math.abs(p.x-e.x)<30)),it=S.items.some(i=>i.f===p.f&&Math.abs(p.x-i.x)<36);
    if(!ps&&!it)return{label:'↓ zastaviť čas',act:()=>stopTime(E)}}
  return null};
function stopTime(E){const h=E.S.h;h.stop=5;E.sfx.lever();E.tone(880,.6,'sine',.08,-600);E.say('Stoj, čas!',1.4)}
function finale(E){const S=E.S,h=S.h;h.done=true;S.cut=1;h.stop=0;E.sfx.secret();setTimeout(()=>{E.sfx.train&&E.sfx.train(0.6);},1500);
  E.say('Tik… tak… Hodiny idú!',2.6);
  setTimeout(()=>{E.npcSay('Nieee! Moje minúty!',h.ruc.x,1,2.4,'#e8e0ff');h.ruc.flee=true},2400);
  setTimeout(()=>{h.depart=0.01;E.tone(520,1.2,'square',.06,0);E.tone(660,1.2,'square',.05,0,.1);E.say('Vlak sa pohol! A sneh zasa padá.',3)},5000);
  setTimeout(()=>{E.say('Tie hodiny… Otcove hodiny sa raz tiež zastavili.',3);E.sfx.memory()},8400);
  setTimeout(()=>{S.fade=1.2;setTimeout(()=>E.finish(),900)},11400)}

H.update=(E,dt)=>{const S=E.S,h=S.h,p=S.p;
  if(h.stop>0){h.stop-=dt;if(h.stop<=0){h.cool=6;E.tone(440,.4,'sine',.06,300);E.say('Čas zasa beží.',1.4)}}else if(h.cool>0)h.cool-=dt;
  if(h.depart>0)h.depart+=dt;
  if(!frozen(E)){h.clk+=dt;for(const s of h.snow){s.y+=s.v*dt;s.x-=(20+h.wind*.3)*dt;if(s.y>760){s.y=-10;s.x=Math.random()*3200}if(s.x<0)s.x+=3200}}
  if(h.done){if(h.ruc.flee)h.ruc.x-=260*dt;return}
  if(frozen(E))return;
  updRuc(E,dt);updIce(E,dt);updWind(E,dt);
  // para pod vlakom
  for(const vx of VENTS)if(p.f===0&&ventOn(h,vx)&&!E.hidden()&&Math.abs(p.x-vx)<30&&p.mode!=='climb')E.hurt('Au! Horúca para!',vx);
  if(S.cut)return;
  if(p.f===1&&p.x>820&&p.x<DOOR)E.hint('ruc','Ručičkár kradne minúty. Ak ťa chytí, vezme ti kosť. Na chrbte nesie minútovú ručičku!',9);
  if(p.f===1&&Math.abs(p.x-DOOR)<160)E.hint('door','Dvere sa otvárajú len na chvíľku. Zastav čas, keď sú otvorené!',7);
  if(p.f===1&&p.x>DOOR&&p.x<2250)E.hint('ice','Padajúce cencúle! V zastavenom čase nepadajú.',7);
  if(p.f===2)E.hint('wind','Na streche fúka. Keď príde poryv, zastav čas alebo sa drž pevne.',7);
  if(p.f===3&&Math.abs(p.x-SIGNAL)<200)E.hint('sig','Kľúčik je dosiahnuteľný, len keď je rameno semafora dole.',7);
  if(p.f===0)E.hint('vent','Pod vlakom syčí para. Prebehni, keď prestane.',6)};
const ventOn=(h,vx)=>((h.clk+vx/500)%3)<1;
function updRuc(E,dt){const S=E.S,r=S.h.ruc,p=S.p;r.st+=dt;const same=p.f===1&&p.mode!=='climb';let sp=0;
  if(r.state==='walk'){sp=70;if(same&&!E.hidden()&&Math.abs(p.x-r.x)<340&&Math.sign(p.x-r.x)===r.face){r.state='chase';r.st=0;E.sfx.wrong();E.npcSay(['Aha, voľné minúty!','Daj mi svoj čas, kostlivček!','Tik-tak, mám ťa!'][Math.floor(Math.random()*3)],r.x,1,2,'#e8e0ff')}}
  else if(r.state==='chase'){sp=165;r.face=Math.sign(p.x-r.x)||r.face;if(!same||E.hidden()||r.st>4.5){r.state='walk';r.st=0;if(E.hidden()&&same)E.npcSay('Kopa starých kostí. Tie nemajú žiadny čas.',r.x,1,2.2,'#e8e0ff')}}
  if(sp){let nx=r.x+r.face*sp*dt;if(nx>r.hi){nx=r.hi;r.face=-1}if(nx<r.lo){nx=r.lo;r.face=1}r.x=nx}
  if(same&&!E.hidden()&&Math.abs(p.x-r.x)<44&&p.y>FY[1]-120){if(E.hurt('Ručičkár mi ukradol minútu… a kosť!',r.x))E.npcSay('Chi-chi! Ďalšia minúta do zbierky!',r.x,1,2,'#e8e0ff')}}
function updIce(E,dt){const S=E.S,p=S.p;for(const c of S.h.ice){c.t+=dt;
  if(c.state==='hang'&&c.t>2.4){c.state='fall';c.t=0}
  if(c.state==='fall'){c.y+=900*dt;if(c.y>=200){c.y=200;c.state='broke';c.t=0;E.noise(.08,.12,4000)}}
  if(c.state==='broke'&&c.t>.5){c.state='hang';c.y=0;c.t=0}
  const iy=FY[1]-210+c.y;if(c.state==='fall'&&p.f===1&&!E.hidden()&&Math.abs(p.x-c.x)<22&&iy>p.y-140&&iy<p.y)E.hurt('Au! Cencúľ!',c.x)}}
function updWind(E,dt){const S=E.S,h=S.h,p=S.p;h.gust+=dt;const on=(h.gust%6)>3.8;h.wind+=((on?-260:0)-h.wind)*Math.min(1,dt*3);
  if(p.f===2&&p.mode!=='climb'&&!E.hidden()){const sg=E.segOf(2,p.x);p.x=E.clamp(p.x+h.wind*dt*(p.air?1.4:1),sg[0],sg[1])}
  if(p.f===2&&on&&!S.seen.gust1){S.seen.gust1=1;E.say('Fíha, to fúka! Odfúkne ma to!',2)}}

// ---------- kreslenie ----------
const BGM={'Strechy vozňov':'bg_strechy','Pod vlakom':'bg_podvlakom','Osobný vozeň':'bg_vozen','Jedálny vozeň':'bg_vozen','Poštový vozeň':'bg_vozen'};
H.buildBG=(E,b)=>{const W=3200,TAU=E.TAU,rnd=E.rnd;b.fillStyle='#070a14';b.fillRect(0,0,W,1230);
  const sky=b.createLinearGradient(0,0,0,760);sky.addColorStop(0,'#0a1030');sky.addColorStop(1,'#243058');b.fillStyle=sky;b.fillRect(0,0,W,760);
  b.fillStyle='#fff';for(let i=0;i<160;i++){b.globalAlpha=rnd(.2,.8);b.fillRect(rnd(0,W),rnd(0,420),2,2)}b.globalAlpha=1;
  b.fillStyle='#f4f0dc';b.beginPath();b.arc(500,140,46,0,TAU);b.fill();
  // zasnežené kopce a jedle
  b.fillStyle='#1c2648';b.beginPath();b.moveTo(0,700);for(let x=0;x<=W;x+=200)b.lineTo(x,560+Math.sin(x/340)*60);b.lineTo(W,760);b.lineTo(0,760);b.fill();
  for(let i=0;i<40;i++){const x=rnd(0,W),y=rnd(600,700),s=rnd(.6,1.2);b.fillStyle='#101a34';b.beginPath();b.moveTo(x,y-90*s);b.lineTo(x-30*s,y);b.lineTo(x+30*s,y);b.fill();b.fillStyle='#dfe8f4';b.beginPath();b.moveTo(x,y-90*s);b.lineTo(x-10*s,y-60*s);b.lineTo(x+10*s,y-60*s);b.fill()}
  for(const r of H.ROOMS)if(r[0]===2)E.roomImg(b,r,BGM,.42);
  // lávka a stanica
  b.fillStyle='#2a2430';b.fillRect(1880,FY[3],1140,24);b.fillStyle='#e8eef6';b.fillRect(1880,FY[3]-4,1140,6);
  for(let x=1900;x<3000;x+=40){b.fillStyle='#3a3440';b.fillRect(x,FY[3]-50,4,50)}b.fillRect(1880,FY[3]-54,1140,5);
  for(const x of [1950,2950]){b.fillStyle='#2a2430';b.fillRect(x-10,FY[3],20,FY[2]-FY[3]-30)}
  // vozne
  const CARS=[[80,800,'#5a2a2a'],[800,DOOR,'#2a4a3a'],[DOOR,2420,'#2a3a5a'],[2420,3100,'#222']];
  for(const [a,c,col] of CARS){const top=FY[1]-230;b.fillStyle=col;b.beginPath();b.roundRect(a+6,top,c-a-12,250,18);b.fill();
    b.fillStyle='#e8eef6';b.beginPath();b.roundRect(a+2,top-12,c-a-4,22,10);b.fill();
    b.fillStyle='#1a1418';b.fillRect(a+14,top+16,c-a-28,FY[1]-top-16)}
  // interiér
  const WALL={'Osobný vozeň':'#3a2a2e','Jedálny vozeň':'#2e3a30','Poštový vozeň':'#2a3040','Rušeň':'#2a2624'};
  for(const r of H.ROOMS){const [f,a,c,name]=r;if(f!==1)continue;const top=FY[1]-214;b.fillStyle=WALL[name];b.fillRect(a+14,top,c-a-28,214);if(E.roomImg(b,r,BGM))continue;
    b.fillStyle='rgba(255,255,255,.04)';for(let x=a+30;x<c-20;x+=24)b.fillRect(x,top,2,214)}
  // okná vozňov s mrazom
  for(let x=160;x<2400;x+=170){if(Math.abs(x-DOOR)<60||Math.abs(x-800)<60)continue;const y=FY[1]-180;b.fillStyle='#0e1426';b.fillRect(x-40,y,80,70);const gr=b.createLinearGradient(0,y,0,y+70);gr.addColorStop(0,'#3a4a80');gr.addColorStop(1,'#1c2448');b.fillStyle=gr;b.fillRect(x-36,y+4,72,62);
    b.strokeStyle='rgba(230,240,255,.5)';b.lineWidth=1.5;for(let k=0;k<5;k++){b.beginPath();b.moveTo(x-36,y+66-k*6);b.quadraticCurveTo(x-20+k*6,y+50,x-36+k*14,y+4+k*4);b.stroke()}}
  // lavice osobného vozňa
  for(let x=260;x<780;x+=150){b.fillStyle='#6a3a30';b.fillRect(x,FY[1]-60,70,14);b.fillRect(x+58,FY[1]-110,12,64);b.fillStyle='#4a2a24';b.fillRect(x+6,FY[1]-46,8,46)}
  // jedálny vozeň: stoly so zamrznutým jedlom
  for(let x=900;x<1500;x+=180){b.fillStyle='#e8e0d0';b.fillRect(x,FY[1]-64,90,8);b.fillStyle='#5a4a3a';b.fillRect(x+40,FY[1]-56,10,56);b.fillStyle='#cfd8e8';b.beginPath();b.arc(x+30,FY[1]-70,8,Math.PI,0);b.fill();b.fillStyle='#a0c0e0';b.fillRect(x+60,FY[1]-82,8,18)}
  // poštový vozeň: vrecia a balíky
  for(let x=1660;x<2400;x+=90){if(x>1800&&x<2160)continue;b.fillStyle=['#8a6a3a','#6a5a3a','#9a7a4a'][(x/90|0)%3];b.beginPath();b.roundRect(x,FY[1]-50-((x/90|0)%2)*30,60,50+((x/90|0)%2)*30,6);b.fill()}
  // rušeň: kotol, páky
  b.fillStyle='#1a1414';b.beginPath();b.roundRect(2460,FY[1]-170,220,170,12);b.fill();b.fillStyle='#3a1a10';b.fillRect(2520,FY[1]-90,80,60);b.fillStyle='#5a5a60';for(let i=0;i<4;i++){b.beginPath();b.arc(2730+i*50,FY[1]-150,14,0,TAU);b.fill()}
  // podlahy vozňov a strechy
  b.fillStyle='#3a3238';b.fillRect(60,FY[1],3060,24);b.fillStyle='#5a4a50';b.fillRect(60,FY[1],3060,4);
  b.fillStyle='#e8eef6';b.fillRect(190,FY[2]-6,2820,10);b.fillStyle='#3a3848';b.fillRect(190,FY[2]+4,2820,20);
  // pod vlakom: koľaje, kolesá, sneh
  b.fillStyle='#0c1018';b.fillRect(280,FY[1]+24,2740,FY[0]-FY[1]-24);E.roomImg(b,H.ROOMS[0],BGM,.45,FY[0]-FY[1]-24);
  for(let x=300;x<3000;x+=40){b.fillStyle='#2a2018';b.fillRect(x,FY[0]-10,26,10)}b.fillStyle='#6a6a70';b.fillRect(280,FY[0]-14,2740,5);
  for(let x=200;x<3100;x+=260){b.fillStyle='#1a1a20';b.beginPath();b.arc(x,FY[1]+60,34,0,TAU);b.fill();b.fillStyle='#3a3a44';b.beginPath();b.arc(x,FY[1]+60,10,0,TAU);b.fill()}
  b.fillStyle='#dfe8f4';b.fillRect(280,FY[0],2740,24);
  for(const l of H.LADDERS){b.fillStyle='#05060a';b.fillRect(l.x-34,FY[l.to],68,24)}
  b.fillStyle='#0a0c14';b.fillRect(40,FY[1]-260,40,284);b.fillRect(3100,FY[1]-260,60,284)};
H.drawBack=E=>{const g=E.g,S=E.S,h=S.h,TAU=E.TAU,fz=frozen(E);
  {const x=MIRROR,bot=FY[1];if(!E.pic('_zrkadlo',x,bot+2,200)){g.fillStyle='#b88a3a';g.beginPath();g.ellipse(x,bot-100,40,80,0,0,TAU);g.fill();const gr=g.createRadialGradient(x,bot-100,4,x,bot-100,74);gr.addColorStop(0,'#cfe0ff');gr.addColorStop(1,'#3a3f9a');g.fillStyle=gr;g.beginPath();g.ellipse(x,bot-100,31,70,0,0,TAU);g.fill()}}
  // sprievodca (zamrznutý)
  if(!E.pic('sprievodca',COND,FY[1]+2,200,true))person(g,COND,FY[1],'#2a3a6a',true,!h.watch);
  // strojvodca
  if(!E.pic('strojvodca',DRIVER,FY[1]+2,195,true))person(g,DRIVER,FY[1],'#3a3a3a',!h.done,false);
  // kachle
  g.fillStyle='#2a2a2e';g.fillRect(670,FY[1]-110,60,110);g.fillRect(690,FY[1]-214,20,104);g.fillStyle='#4a2a1a';g.fillRect(684,FY[1]-60,32,24);
  // komín na streche
  g.fillStyle='#2a2a2e';g.fillRect(686,FY[2]-60,28,60);
  // rúra na batožinu
  g.fillStyle='#5a5a62';g.fillRect(2236,FY[1]-120,48,120);g.fillStyle='#1a1a20';g.fillRect(2242,FY[1]-110,36,30);
  // dvere medzi vozňami
  {const op=doorOpen(E)||h.done,k=op?1:0;g.fillStyle='#4a3a2a';g.fillRect(DOOR-14,FY[1]-200,28,200);g.fillStyle='#6a5a40';g.fillRect(DOOR-12-(op?30:0),FY[1]-196,24,196);if(op){g.fillStyle='#0a0a12';g.fillRect(DOOR-12,FY[1]-196,24,196)}
    g.fillStyle=op?'#8fe08f':'#e06a5a';g.beginPath();g.arc(DOOR,FY[1]-212,6,0,TAU);g.fill()}
  // para
  for(const vx of VENTS){g.fillStyle='#3a3a44';g.fillRect(vx-16,FY[0]-6,32,6);if(ventOn(h,vx)||(fz&&ventOn(h,vx))){for(let i=0;i<6;i++){const yy=FY[0]-20-i*22-(fz?0:(S.time*60)%22);g.fillStyle='rgba(230,235,245,'+(.5-i*.07)+')';g.beginPath();g.arc(vx+Math.sin(i*1.7+(fz?0:S.time*3))*8,yy,14+i*3,0,TAU);g.fill()}}}
  // cencúle
  for(const c of h.ice){const y=FY[1]-210+c.y;g.fillStyle='#cfe4ff';if(c.state!=='broke'&&E.IMG.cencul){E.pic('cencul',c.x,y+10,48);continue}if(c.state==='broke'){for(let i=-2;i<=2;i++)g.fillRect(c.x+i*9,FY[1]-6-Math.abs(i)*2,6,6)}else{g.beginPath();g.moveTo(c.x-9,y-24);g.lineTo(c.x+9,y-24);g.lineTo(c.x,y+8);g.fill()}
    g.fillStyle='rgba(200,230,255,.5)';g.fillRect(c.x-12,FY[1]-216,24,6)}
  // semafor
  {const x=SIGNAL,bot=FY[3],down=sigDown(E),a=down?.1:-1.0+Math.sin(h.clk*1.85)*.25;const SP=E.IMG['semafor-stlp'],SA=E.IMG['semafor-rameno'];if(SP)g.drawImage(SP,x-55-91,bot-270,161*.844,270);else{g.fillStyle='#3a3a40';g.fillRect(x-60,bot-240,10,240)}g.save();g.translate(x-55,bot-230);g.rotate(Math.PI/2-(down?.05:.9)+(down?0:Math.sin(h.clk*2)*.1));
    if(SA){g.save();g.rotate(-Math.PI/2);g.drawImage(SA,-112,-25,112,59);g.restore()}else{g.fillStyle='#c03a2a';g.fillRect(-6,0,12,110);g.fillStyle='#fff';g.fillRect(-6,40,12,14)}
    if(!h.keyTaken&&E.pic('natahovaci-klucik',0,150,34)){}else if(!h.keyTaken){g.translate(0,116);g.fillStyle='#e8c25a';g.beginPath();g.arc(0,8,8,0,TAU);g.fill();g.fillRect(-2,14,4,20);g.fillRect(-2,30,10,4)}g.restore()}
  // staničné hodiny
  {const x=CLOCK,y=FY[3]-150;g.fillStyle='#3a3440';g.fillRect(x-6,y+60,12,90);if(!E.pic('stanicne-hodiny',x,y+78,156)){g.fillStyle='#1a1620';g.beginPath();g.arc(x,y,64,0,TAU);g.fill();g.fillStyle='#f0ead8';g.beginPath();g.arc(x,y,56,0,TAU);g.fill();
    g.fillStyle='#2a2028';for(let i=0;i<12;i++){g.save();g.translate(x,y);g.rotate(i*TAU/12);g.fillRect(-2,-52,4,i%3?7:12);g.restore()}}
    const t=h.done?S.time*.6:0,pl=h.placed;g.lineCap='round';
    if(pl.hour){g.strokeStyle='#2a2028';g.lineWidth=7;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.sin(t/12)*28,y-Math.cos(t/12)*28);g.stroke()}
    if(pl.minute){g.strokeStyle='#2a2028';g.lineWidth=4;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.sin(t)*44,y-Math.cos(t)*44);g.stroke()}
    g.lineCap='butt';g.fillStyle='#c03a2a';g.beginPath();g.arc(x,y,5,0,TAU);g.fill();if(pl.key){g.fillStyle='#e8c25a';g.fillRect(x+30,y+20,10,4)}}
};
function person(g,x,y,col,frost,hold){g.save();g.translate(x,y);g.fillStyle='#1a1a22';g.fillRect(-14,-60,10,60);g.fillRect(4,-60,10,60);g.fillStyle=col;g.beginPath();g.roundRect(-22,-140,44,84,8);g.fill();
  g.fillStyle='#e8d0b8';g.beginPath();g.arc(0,-158,18,0,Math.PI*2);g.fill();g.fillStyle=col;g.fillRect(-20,-182,40,12);g.fillRect(-14,-196,28,16);g.fillStyle='#e8c25a';g.fillRect(-4,-190,8,6);
  g.fillStyle='#e8d0b8';g.fillRect(18,-120,24,8);if(hold){g.fillStyle='#e8c25a';g.beginPath();g.arc(46,-116,9,0,Math.PI*2);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(46,-116,6,0,Math.PI*2);g.fill()}
  if(frost){g.fillStyle='rgba(200,230,255,.35)';g.beginPath();g.roundRect(-30,-206,80,206,14);g.fill();g.strokeStyle='rgba(230,245,255,.7)';g.lineWidth=1.5;g.beginPath();g.moveTo(-20,-200);g.lineTo(-10,-150);g.lineTo(-24,-100);g.stroke()}g.restore()}
H.drawActors=(E,layer)=>{const g=E.g,S=E.S,h=S.h,TAU=E.TAU,fz=frozen(E);
  if(layer!=='back')return;const r=h.ruc;if(r.x<-100)return;const x=r.x,y=FY[1],t=fz?0:S.time;
  if(E.IMG['ruckar-chodi-1']){const k=fz?'ruckar-zamrznuty':r.state==='chase'?'ruckar-nahana':'ruckar-chodi-'+(1+Math.floor(t*6)%4),bob=r.state==='chase'&&!fz?Math.abs(Math.sin(t*12))*6:0;
    E.pic(k,x,y+2-bob,fz?235:240,r.face<0);if(!r.hand&&!fz){}if(r.state==='chase'&&!fz){g.fillStyle='#ffe08a';g.font='600 26px "EB Garamond"';g.textAlign='center';g.fillText('!',x,y-262)}return}
  g.save();g.translate(x,y);if(r.face<0)g.scale(-1,1);
  const bob=r.state==='chase'?Math.abs(Math.sin(t*12))*6:Math.abs(Math.sin(t*5))*3;g.translate(0,-bob);
  // nohy ako ručičky
  g.strokeStyle='#1a1620';g.lineWidth=6;const sw=Math.sin(t*(r.state==='chase'?12:6))*.4;for(const s of [sw,-sw]){g.save();g.translate(0,-80);g.rotate(s);g.beginPath();g.moveTo(0,0);g.lineTo(0,78);g.stroke();g.restore()}
  // kabát
  g.fillStyle='#2a1e3a';g.beginPath();g.moveTo(-26,-80);g.lineTo(-18,-170);g.lineTo(18,-170);g.lineTo(26,-80);g.fill();g.fillStyle='#e8c25a';for(let i=0;i<3;i++){g.beginPath();g.arc(0,-150+i*22,3,0,TAU);g.fill()}
  // vrecko s minútami
  g.fillStyle='#5a4a7a';g.beginPath();g.arc(26,-96,16,0,TAU);g.fill();g.fillStyle='rgba(255,230,140,.8)';for(let i=0;i<4;i++){g.beginPath();g.arc(20+i*4,-104+Math.sin(t*3+i)*3,2.5,0,TAU);g.fill()}
  // minútová ručička na chrbte
  if(r.hand){g.save();g.translate(-22,-150);g.rotate(-.3);g.fillStyle='#e8c25a';g.shadowColor='#ffe08a';g.shadowBlur=fz?18:8;g.beginPath();g.moveTo(-4,40);g.lineTo(0,-50);g.lineTo(4,40);g.fill();g.restore()}
  // ruky ako ručičky
  g.strokeStyle='#e8c25a';g.lineWidth=4;g.save();g.translate(10,-150);g.rotate(r.state==='chase'?-1.2+Math.sin(t*10)*.3:.6+Math.sin(t*2)*.1);g.beginPath();g.moveTo(0,0);g.lineTo(0,56);g.stroke();g.restore();
  // hlava – ciferník
  g.fillStyle='#f0ead8';g.beginPath();g.arc(0,-196,26,0,TAU);g.fill();g.strokeStyle='#1a1620';g.lineWidth=3;g.stroke();g.fillStyle='#1a1620';
  g.beginPath();g.arc(-8,-200,3,0,TAU);g.arc(9,-200,3,0,TAU);g.fill();g.beginPath();g.arc(0,-188,8,.2,Math.PI-.2);g.stroke();
  g.fillStyle='#1a1620';g.fillRect(-20,-232,40,10);g.fillRect(-13,-262,26,32);
  if(r.state==='chase'&&!fz){g.fillStyle='#ffe08a';g.font='600 26px "EB Garamond"';g.textAlign='center';g.fillText('!',0,-276)}
  g.restore()};
H.drawFront=E=>{const g=E.g,S=E.S,h=S.h,fz=frozen(E);
  // sneh vonku
  g.fillStyle='rgba(240,246,255,.85)';for(const s of h.snow){if(s.x<S.cam-20||s.x>S.cam+E.VW/E.Z+20)continue;g.fillRect(s.x,s.y,3,3)}
  if(h.wind<-80){g.strokeStyle='rgba(230,240,255,.35)';g.lineWidth=2;for(let i=0;i<14;i++){const x=S.cam+((i*173+S.time*600)%(E.VW/E.Z)),y=FY[2]-40-((i*37)%160);if(fz)break;g.beginPath();g.moveTo(x,y);g.lineTo(x+60,y);g.stroke()}}
  if(h.depart>0){g.fillStyle='rgba(255,255,255,'+Math.min(.5,h.depart*.1)+')';for(let i=0;i<8;i++){g.beginPath();g.arc(2560+i*40,FY[1]-260-i*30-h.depart*20,30+i*6,0,E.TAU);g.fill()}}
  if(fz){g.fillStyle='rgba(120,160,230,.16)';g.fillRect(S.cam,S.camY,E.VW/E.Z,E.VH/E.Z)}};
function drawWatch(E){const g=E.g,h=E.S.h;if(!h.watch||E.S.scene!=='play')return;const x=E.VW-70,y=130;g.fillStyle='rgba(12,8,20,.72)';g.beginPath();g.arc(x,y,40,0,E.TAU);g.fill();
  g.fillStyle='#e8c25a';g.beginPath();g.arc(x,y,30,0,E.TAU);g.fill();g.fillStyle='#f6f0e0';g.beginPath();g.arc(x,y,25,0,E.TAU);g.fill();
  const k=h.stop>0?h.stop/5:h.cool>0?1-h.cool/6:1;g.fillStyle=h.stop>0?'rgba(120,170,255,.8)':h.cool>0?'rgba(160,160,170,.6)':'rgba(140,220,140,.7)';g.beginPath();g.moveTo(x,y);g.arc(x,y,25,-Math.PI/2,-Math.PI/2+k*E.TAU);g.fill();
  g.strokeStyle='#2a2028';g.lineWidth=3;g.beginPath();g.moveTo(x,y);g.lineTo(x,y-18);g.stroke();
  g.font='600 17px "EB Garamond"';g.textAlign='center';g.fillStyle='#e9dcc0';g.fillText(h.stop>0?'čas stojí':h.cool>0?'nabíja sa':'↓ zastaví čas',x,y+58)};
H.drawItem=(E,id,x,y,s=1)=>{const g=E.g;g.save();g.translate(x,y);g.scale(s,s);
  if(E.IMG['natahovaci-klucik']){if(id==='key')E.pic('natahovaci-klucik',0,16,32);else{g.rotate(Math.PI/2);E.pic(id==='minute'?'minutova-rucicka':'hodinova-rucicka',0,id==='minute'?28:20,id==='minute'?56:40)}g.restore();return}
  if(id==='key'){g.fillStyle='#e8c25a';g.beginPath();g.arc(-8,0,9,0,E.TAU);g.fill();g.fillStyle='#3a2a1a';g.beginPath();g.arc(-8,0,4,0,E.TAU);g.fill();g.fillStyle='#e8c25a';g.fillRect(0,-3,22,6);g.fillRect(16,0,4,10);g.fillRect(10,0,4,7)}
  else{const L=id==='minute'?26:17;g.fillStyle='#e8c25a';g.beginPath();g.moveTo(-L,-4);g.lineTo(L,0);g.lineTo(-L,4);g.fill();g.beginPath();g.arc(-L+4,0,6,0,E.TAU);g.fill()}
  g.restore()};
H.drawToy=(E,t,x,y)=>{const g=E.g,TAU=E.TAU;g.save();g.translate(x,y);g.shadowColor='#ffd6f0';g.shadowBlur=16;
  if(t.k==='train'){g.fillStyle='#c84a4a';g.fillRect(-16,-10,24,14);g.fillRect(4,-18,10,10);g.fillStyle='#2a2a2a';g.beginPath();g.arc(-10,6,5,0,TAU);g.arc(4,6,5,0,TAU);g.fill()}
  else if(t.k==='mitten'){g.fillStyle='#e05a8a';g.beginPath();g.roundRect(-10,-14,20,26,8);g.fill();g.beginPath();g.ellipse(-12,-2,5,8,-.5,0,TAU);g.fill();g.fillStyle='#fff';g.fillRect(-10,8,20,4)}
  else{g.fillStyle='#f0e0b0';g.fillRect(-16,-10,32,20);g.fillStyle='#c84a4a';g.fillRect(-16,-10,8,20);g.fillStyle='#5a4a3a';g.fillRect(-4,-4,16,2);g.fillRect(-4,2,12,2)}
  g.restore()};
H.lights=(E,hole)=>{const h=E.S.h;hole(MIRROR,FY[1]-100,150,.7);hole(COND,FY[1]-120,120,.45);hole(h.ruc.x,FY[1]-150,130,.5);hole(CLOCK,FY[3]-150,220,.6);hole(SIGNAL-55,FY[3]-200,150,.5);hole(DOOR,FY[1]-120,110,.45);
  for(const c of h.ice)hole(c.x,FY[1]-180,60,.35);for(const v of VENTS)hole(v,FY[0]-60,90,.4);hole(2560,FY[1]-60,140,.5);
  for(let x=160;x<2400;x+=170)hole(x,FY[1]-150,110,.35)};
H.drawTitle=E=>{const g=E.g,VW=E.VW,VH=E.VH,TAU=E.TAU,t=E.S.time;const rg=g.createRadialGradient(VW/2,VH*.5,10,VW/2,VH*.5,560);rg.addColorStop(0,'#24305a');rg.addColorStop(1,'#05060c');g.fillStyle=rg;g.fillRect(0,0,VW,VH);
  g.fillStyle='rgba(240,246,255,.8)';for(let i=0;i<80;i++)g.fillRect((i*157)%VW,(i*97)%VH,3,3);
  const x=VW/2,y=VH*.56;g.fillStyle='#1a1620';g.beginPath();g.arc(x,y,120,0,TAU);g.fill();g.fillStyle='#f0ead8';g.beginPath();g.arc(x,y,108,0,TAU);g.fill();g.fillStyle='#2a2028';for(let i=0;i<12;i++){g.save();g.translate(x,y);g.rotate(i*TAU/12);g.fillRect(-3,-100,6,i%3?12:22);g.restore()}
  g.fillStyle='#c03a2a';g.beginPath();g.arc(x,y,8,0,TAU);g.fill();g.fillStyle='rgba(42,32,40,.5)';g.font='600 26px "EB Garamond"';g.textAlign='center';g.fillText('?',x,y-30+Math.sin(t*2)*4);
  E.sp('b:idle-L-'+(Math.floor(t*4)%4),VW/2+360,VH-70,1.1)};
function memScene(E,m){const g=E.g,VW=E.VW,TAU=E.TAU,cx=VW/2,cy=330;const gr=g.createRadialGradient(cx,cy,20,cx,cy,380);gr.addColorStop(0,'#e8dcc8');gr.addColorStop(.6,'#6a5a70');gr.addColorStop(1,'rgba(20,20,40,0)');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,380,0,TAU);g.fill();
  for(let i=0;i<5;i++){const x=cx-200+i*100,y=cy-90+(i%2)*30;g.fillStyle='rgba(60,40,30,.8)';g.beginPath();g.arc(x,y,30,0,TAU);g.fill();g.fillStyle='rgba(240,230,210,.9)';g.beginPath();g.arc(x,y,24,0,TAU);g.fill();g.strokeStyle='#2a2028';g.lineWidth=3;g.beginPath();g.moveTo(x,y);g.lineTo(x,y-18);g.moveTo(x,y);g.lineTo(x+12,y);g.stroke()}
  g.fillStyle='rgba(50,30,30,.85)';g.beginPath();g.arc(cx,cy+40,26,0,TAU);g.fill();g.beginPath();g.moveTo(cx-50,cy+170);g.lineTo(cx-34,cy+66);g.lineTo(cx+34,cy+66);g.lineTo(cx+50,cy+170);g.fill();
  g.fillStyle='rgba(50,30,30,.85)';g.beginPath();g.arc(cx+110,cy+90,16,0,TAU);g.fill();g.fillRect(cx+96,cy+106,28,60)}
LUMI2E.run(H);
}
