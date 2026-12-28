// LUMI 2 – Dom 7: Divadlo masiek
// Staré divadlo, kde sa masky naučili lietať a kradnú cudzie tváre. Predstavenie nemôže začať.
// Nová schopnosť: prevlek. Na stojanoch s maskami si Tor nasadí masku (kráľ, šašo, duch).
// Masky s rovnakou tvárou ho berú ako svojho, ostatné ho naháňajú.
// Úloha: priniesť režisérovi šošovku reflektora (povrazisko), kľuku opony (podjavisko) a scenár (má ho šašo).
// Potom sa hrá predstavenie a jedna maska má Torovu starú tvár → spomienka: ako Tor kedysi vyzeral.
{
const FY=[1200,960,720,480];
const MIRROR=140,RACK1=330,RACK2=2700,DIRECTOR=900,LIFT=1500,CRANK=2350,LENS=720;
const BAGS=[1250,1650,2050];
const MASKS={kral:{n:'kráľa',col:'#e8c25a'},sasko:{n:'šaša',col:'#d84a4a'},duch:{n:'ducha',col:'#e8e8f0'}};
const H={
  floorStyle:'wood',fgHouse:[['maska',0,240],['opona',0,250],['reflektor',0,260]],house:{k:'rez',fy:[980,762,508,265],x:[0,3072],sky:'#0b1226'},n:7,name:'Divadlo masiek',next:8,W:3000,FY,
  SEGS:[[[400,2800]],[[80,2920]],[[200,2850]],[[600,2650]]],
  ROOMS:[[0,400,2800,'Podjavisko'],[1,80,700,'Šatňa'],[1,700,1100,'Za oponou'],[1,1100,2300,'Javisko'],[1,2300,2920,'Bočná scéna'],[2,200,2850,'Balkón'],[3,600,2650,'Povrazisko']],
  LADDERS:[{x:520,from:0,to:1},{x:2820,from:1,to:2},{x:2560,from:2,to:3}],
  PASS:[{id:'prepadlo',a:{f:1,x:LIFT},b:{f:0,x:LIFT},la:'↓ prepadlo do podjaviska',lb:'↓ vyviezť sa prepadlom na javisko',msg:'Prepadlo! Javisková plošina ma zviezla dolu.'},
    {id:'lano',a:{f:3,x:900},b:{f:1,x:1150},la:'↓ zlaniť po lane opony',lb:'↓ vyšplhať po lane na povrazisko',msg:'Šuch! Po lane opony až na javisko.'}],
  start:{f:1,x:230},
  items:[{id:'lens',x:LENS,f:3}],
  toys:[{f:0,x:1000,k:'puppet',msg:'Elina bábka na nitkách! Hrali sme s ňou divadlo.'},{f:2,x:1400,k:'fan',msg:'Elin vejár! Ovievala sa ním ako princezná.'},{f:3,x:2000,k:'crown',msg:'Elina papierová korunka!'}],
  names:{lens:'šošovka reflektora',crank:'kľuka opony',script:'scenár'},
  pickMsg:{lens:'Šošovka reflektora! Ťažká a ligotavá.'},
  images:{rez:'img/dom7/rez-domu.webp','bg_balkon':'img/dom7/dom7-balkon.webp','bg_podjavisko':'img/dom7/dom7-podjavisko.webp','bg_povrazisko':'img/dom7/dom7-povrazisko.webp','kluka':'img/dom7/kluka.webp','maska-duch-leti':'img/dom7/maska-duch-leti.webp','maska-duch':'img/dom7/maska-duch.webp','maska-kral-leti':'img/dom7/maska-kral-leti.webp','maska-kral':'img/dom7/maska-kral.webp','maska-sasko':'img/dom7/maska-sasko.webp','reflektor':'img/dom7/reflektor.webp','reziser':'img/dom7/reziser.webp','sasko-1':'img/dom7/sasko-1.webp','sasko-2':'img/dom7/sasko-2.webp','scenar':'img/dom7/scenar.webp','sosovka':'img/dom7/sosovka.webp','tor-maska-kral':'img/kost/tor-maska-kral.webp','tor-maska-sasko':'img/kost/tor-maska-sasko.webp','tor-maska-duch':'img/kost/tor-maska-duch.webp',bg_javisko:'img/dom7/dom7-javisko.webp',bg_satna:'img/dom7/dom7-satna.webp',memory:'img/dom7/spomienka-tvar.webp'},
  intro:[[0,'Za zrkadlom bolo staré divadlo.'],[1.4,'Hľadisko prázdne, opona zatiahnutá.'],[2.8,'Po divadle lietali masky s cudzími tvárami.'],[4.2,'Hovorí sa, že každá jednu tvár niekomu ukradla.']],
  memory:{wait:7,lines:[[1.2,80,'Gaštanové strapaté vlasy. Pehy. Modré oči.','700 28px "Cinzel Decorative",serif'],[3.4,560,'Tak som kedysi vyzeral. Tak ma videla Ela.','600 28px "EB Garamond"'],[5.4,600,'Mama vravela, že mám otcov úsmev.','600 31px "EB Garamond"']],draw(E,m){memScene(E,m)}},
  dark:(E,f)=>f===0?'rgba(4,3,8,.86)':f===3?'rgba(6,4,10,.8)':'rgba(8,4,12,.7)'
};
H.init=E=>({mask:null,given:{lens:false,crank:false,script:false},done:false,show:0,crankTaken:false,scriptTaken:false,
  kings:[{f:2,x:900,face:1,lo:300,hi:1500,st:0,state:'walk'},{f:2,x:2100,face:-1,lo:1500,hi:2750,st:0,state:'walk'}],
  ghosts:[{f:0,x:1100,face:1,lo:600,hi:1700,st:0,state:'walk'},{f:0,x:2200,face:-1,lo:1700,hi:2650,st:0,state:'walk'}],
  jester:{x:1700,y:180,t:0},bagT:0});
H.onStart=E=>{setTimeout(()=>E.say('Divadlo… a nikde žiadni herci. Len masky.',3),400);
  setTimeout(()=>E.npcSay('Ty! Kostlivec! Potrebujem pomoc, inak predstavenie nezačne!',DIRECTOR,1,3.6,'#f0e0c8'),3400);
  setTimeout(()=>E.hint('goal','Choď za režisérom za oponu (vpravo od šatne).',7),7200)};
H.goals=E=>{const g=E.S.h.given;return{title:'Predstavenie môže začať',list:[[g.lens,'šošovka reflektora'],[g.crank,'kľuka opony'],[g.script,'scenár']]}};

H.interact=(E,near)=>{const S=E.S,h=S.h,p=S.p,c=p.carry;
  for(const [rx,rf] of [[RACK1,1],[RACK2,0]])if(p.f===rf&&Math.abs(p.x-rx)<70){
    const order=[null,'kral','sasko','duch'],nx=order[(order.indexOf(h.mask)+1)%4];
    return{label:nx?'↓ nasadiť masku '+MASKS[nx].n:'↓ zložiť masku',act:()=>{h.mask=nx;E.sfx.pick();E.say(nx?{kral:'Teraz som kráľ! Klaňajte sa!',sasko:'Hop-hop, som šašo!',duch:'Búúú, som duch!'}[nx]:'Bez masky. Zasa len ja, kostlivec.',2.2);
      if(!S.seen.maskh){S.seen.maskh=1;setTimeout(()=>E.hint('maskh','Prevlek: masky s rovnakou tvárou ťa nechajú na pokoji. Ďalším ↓ masku vymeníš.',9),2300)}}}}
  if(p.f===1&&Math.abs(p.x-DIRECTOR)<70&&!h.done){
    if(c&&h.given[c]===false)return{label:'↓ dať režisérovi: '+H.names[c],act:()=>{h.given[c]=true;p.carry=null;E.sfx.place();const n=Object.values(h.given).filter(Boolean).length;
      E.npcSay(['Výborne! Ešte dve veci.','Skvelé! Už len jedna!','Všetko máme! Na miesta, predstavenie začína!'][n-1],DIRECTOR,1,3,'#f0e0c8');if(n===3)setTimeout(()=>E.mini(()=>finale(E),{imgs:['maska-kral','maska-sasko','maska-duch'].map(k=>{const i=new Image();i.src='img/dom7/'+k+'.webp';return i})}),2600)}};
    return{label:'↓ režisér',act:()=>{E.npcSay('Masky ukradli, čo treba. Šošovka reflektora je hore na povrazisku, kľuka opony v podjavisku a scenár drží ten nezbedný šašo.',DIRECTOR,1,5,'#f0e0c8');
      setTimeout(()=>E.hint('dir','Na balkóne strážia masky kráľov, v podjavisku duchovia. Masky si nasadíš v šatni.',8),5200)}}}
  if(p.f===0&&Math.abs(p.x-CRANK)<60&&!h.crankTaken)return{label:'↓ odmontovať kľuku opony',act:()=>{if(c){E.say('Mám plné ruky. Najprv musím odniesť, čo nesiem.',2.4);return}h.crankTaken=true;p.carry='crank';E.sfx.lever();E.say('Kľuka opony! Bola priskrutkovaná k stroju.',2.6)}};
  if(p.f===1&&!h.scriptTaken&&Math.abs(p.x-h.jester.x)<110&&p.x>1190&&p.x<2300&&Math.abs(p.x-LIFT)>40){
    if(h.mask==='sasko')return{label:'↓ zažartovať so šašom',act:()=>{if(c){E.say('Mám plné ruky. Najprv musím odniesť, čo nesiem.',2.4);return}h.scriptTaken=true;p.carry='script';E.sfx.toy();E.npcSay('Cha-cha! Kolega šašo! Tu máš, aj tak to čítať neviem!',h.jester.x,1,3,'#ffd0d0')}};
    return{label:'↓ šašo',act:()=>E.npcSay(h.mask?'Ty nie si šašo! Ja sa hrám len so šašami!':'Chi-chi! Scenár je môj! Dám ho len inému šašovi!',h.jester.x,1,3,'#ffd0d0')}}
  if(p.f===1&&Math.abs(p.x-MIRROR)<60)return{label:'↓ zrkadlo',act:()=>E.say(h.mask?'V zrkadle je maska. A pod ňou… nič, iba lebka.':'Zrkadlo, ktorým som prišiel. Ela je ďalej.',2.6)};
  return null};
function finale(E){const S=E.S,h=S.h;h.done=true;S.cut=1;setTimeout(()=>{E.sfx.applause&&E.sfx.applause(0.5);},1200);h.show=0.01;h.mask=null;E.warp(1,1500);S.p.face='R';
  setTimeout(()=>{E.sfx.secret();E.say('Opona sa otvára…',2)},600);
  setTimeout(()=>E.npcSay('Masky, na javisko! Ukážte svoje tváre!',DIRECTOR,1,3,'#f0e0c8'),2800);
  setTimeout(()=>E.say('Tá maska… má tvár chlapca s motýlikom. To som ja!',3.2),6600);
  setTimeout(()=>{h.wear=1;E.sfx.memory()},9600);
  setTimeout(()=>{S.fade=1.2;setTimeout(()=>E.finish(),900)},12000)}

H.update=(E,dt)=>{const S=E.S,h=S.h,p=S.p;h.jester.t+=dt;h.bagT+=dt;if(h.show>0)h.show+=dt;
  h.jester.x=1700+Math.sin(h.jester.t*.5)*480;h.jester.y=170+Math.sin(h.jester.t*1.7)*30;
  if(h.done)return;
  for(const m of h.kings)updMask(E,m,dt,'kral');for(const m of h.ghosts)updMask(E,m,dt,'duch');
  for(const bx of BAGS){const x=bagX(h,bx);if(p.f===3&&!E.hidden()&&p.mode!=='climb'&&Math.abs(p.x-x)<30&&p.y>FY[3]-90)E.hurt('Bum! Vrece s pieskom!',x)}
  if(S.cut)return;
  if(p.f===2)E.hint('kings',h.mask==='kral'?'Masky kráľov ťa považujú za svojho.':'Masky kráľov! Bez kráľovskej masky ťa budú naháňať.',7);
  if(p.f===0)E.hint('ghosts',h.mask==='duch'?'Duchovia si myslia, že si jeden z nich.':'Masky duchov! S maskou ducha by si prešiel pokojne.',7);
  if(p.f===3)E.hint('bags','Vrecia s pieskom sa hojdajú. Prebehni, keď sú na druhej strane.',7);
  if(p.f===1&&p.x>1150&&p.x<2250&&!h.scriptTaken)E.hint('jest','Šašo so scenárom lieta nad javiskom.',6)};
const bagX=(h,bx)=>bx+Math.sin(h.bagT*1.6+bx)*110;
function updMask(E,m,dt,kind){const S=E.S,p=S.p;m.st+=dt;const same=p.f===m.f&&p.mode!=='climb',friend=S.h.mask===kind;let sp=0;
  if(m.state==='walk'){sp=70;if(same&&!E.hidden()&&!friend&&Math.abs(p.x-m.x)<340){m.state='chase';m.st=0;E.sfx.wrong();E.npcSay(kind==='kral'?['Na kolená pred kráľom!','Tvoja tvár bude moja!'][Math.floor(Math.random()*2)]:['Búúú! Daj mi tvár!','Uuu, nová tvár!'][Math.floor(Math.random()*2)],m.x,m.f,2,'#e8e0f0')}
    if(same&&friend&&Math.abs(p.x-m.x)<120&&!m.greet){m.greet=1;E.npcSay(kind==='kral'?'Vaše veličenstvo! (ukloní sa)':'Búú, zdravím, brat duch.',m.x,m.f,2.2,'#e8e0f0')}}
  else if(m.state==='chase'){sp=170;m.face=Math.sign(p.x-m.x)||m.face;if(!same||E.hidden()||friend||m.st>4.5){m.state='walk';m.st=0;if(E.hidden()&&same)E.npcSay('Len kopa kostí. Bez tváre.',m.x,m.f,2,'#e8e0f0')}}
  if(sp){let nx=m.x+m.face*sp*dt;if(nx>m.hi){nx=m.hi;m.face=-1}if(nx<m.lo){nx=m.lo;m.face=1}m.x=nx}
  if(same&&!friend&&!E.hidden()&&Math.abs(p.x-m.x)<40&&p.y>FY[m.f]-130)E.hurt(kind==='kral'?'Kráľovská maska ma zhodila!':'Duch ma prefúkol!',m.x)}

// ---------- kreslenie ----------
const BGM={'Balkón':'bg_balkon','Podjavisko':'bg_podjavisko','Povrazisko':'bg_povrazisko','Šatňa':'bg_satna','Za oponou':'bg_satna','Javisko':'bg_javisko','Bočná scéna':'bg_satna'};
H.buildBG=(E,b)=>{const W=3000,TAU=E.TAU,rnd=E.rnd;b.fillStyle='#0a060a';b.fillRect(0,0,W,1230);
  const WALL={'Podjavisko':'#1e1816','Šatňa':'#3a2430','Za oponou':'#2a1a20','Javisko':'#1a1014','Bočná scéna':'#2a1a20','Balkón':'#34161e','Povrazisko':'#1a1614'};
  for(const r of H.ROOMS){const [f,a,c,name]=r,top=FY[f]-216;b.fillStyle=WALL[name];b.fillRect(a,top,c-a,216);if(E.roomImg(b,r,BGM))continue;}
  // javisko: zadný horizont s mesiacom a hviezdami (kulisa)
  {const a=1100,c=2300,top=FY[1]-216;const gr=b.createLinearGradient(0,top,0,FY[1]);gr.addColorStop(0,'#1a2050');gr.addColorStop(1,'#3a2a5a');b.fillStyle=gr;b.fillRect(a,top,c-a,216);
    b.fillStyle='#f0e8c0';b.beginPath();b.arc(1900,top+60,30,0,TAU);b.fill();b.fillStyle='#1a2050';b.beginPath();b.arc(1914,top+52,26,0,TAU);b.fill();
    b.fillStyle='#e8d890';for(let i=0;i<20;i++){const x=rnd(a+20,c-20),y=rnd(top+10,top+120);b.beginPath();for(let k=0;k<5;k++){const an=k*TAU/5-Math.PI/2;b.lineTo(x+Math.cos(an)*5,y+Math.sin(an)*5);b.lineTo(x+Math.cos(an+TAU/10)*2,y+Math.sin(an+TAU/10)*2)}b.fill()}
    b.fillStyle='#2a1a3a';b.beginPath();b.moveTo(a,FY[1]);for(let x=a;x<=c;x+=60)b.lineTo(x,FY[1]-50-Math.sin(x/90)*20);b.lineTo(c,FY[1]);b.fill()}
  // šatňa: zrkadlá so žiarovkami, toaletný stolík
  for(const x of [450,600]){b.fillStyle='#4a2a1a';b.fillRect(x-40,FY[1]-170,80,100);b.fillStyle='#8a9ab8';b.fillRect(x-32,FY[1]-162,64,84);b.fillStyle='#ffe8a0';for(let i=0;i<5;i++){b.beginPath();b.arc(x-32+i*16,FY[1]-170,4,0,TAU);b.fill()}b.fillStyle='#5a3a2a';b.fillRect(x-50,FY[1]-70,100,10)}
  // balkón: zábradlie a lóže
  for(let x=220;x<2840;x+=36){b.fillStyle='#8a5a2a';b.fillRect(x,FY[2]-46,8,46)}b.fillStyle='#c89a4a';b.fillRect(200,FY[2]-50,2650,8);
  for(let x=300;x<2800;x+=300){b.fillStyle='#6a1a24';b.beginPath();b.moveTo(x,FY[2]-216);b.quadraticCurveTo(x+40,FY[2]-120,x,FY[2]-60);b.lineTo(x-14,FY[2]-60);b.lineTo(x-14,FY[2]-216);b.fill()}
  // povrazisko: trámy, laná
  b.strokeStyle='#3a2a1a';b.lineWidth=10;for(let x=600;x<2650;x+=250){b.beginPath();b.moveTo(x,FY[3]-216);b.lineTo(x,FY[3]);b.stroke()}
  b.strokeStyle='#8a7a5a';b.lineWidth=2;for(let x=640;x<2650;x+=90){b.beginPath();b.moveTo(x,FY[3]-216);b.lineTo(x,FY[3]-20);b.stroke()}
  // podjavisko: stroje, ozubené kolesá
  for(let x=600;x<2700;x+=380){b.fillStyle='#2a2420';b.beginPath();b.arc(x,FY[0]-100,46,0,TAU);b.fill();b.fillStyle='#1a1410';b.beginPath();b.arc(x,FY[0]-100,14,0,TAU);b.fill();
    b.fillStyle='#2a2420';for(let k=0;k<8;k++){b.save();b.translate(x,FY[0]-100);b.rotate(k*TAU/8);b.fillRect(-7,-56,14,14);b.restore()}}
  // podlahy
  for(let f=0;f<4;f++)for(const [a,c] of H.SEGS[f]){const y=FY[f];b.fillStyle=f===1?'#5a3a24':'#3a2a20';b.fillRect(a-20,y,c-a+40,24);b.fillStyle=f===1?'#7a5a34':'#5a4030';b.fillRect(a-20,y,c-a+40,4)}
  for(let f=0;f<4;f++){const ss=H.SEGS[f],a=ss[0][0],c=ss[ss.length-1][1],top=FY[f]-216;b.fillStyle='#0e080c';b.fillRect(a-40,top,40,240);b.fillRect(c,top,40,240)}
  for(const l of H.LADDERS){b.fillStyle='#06040a';b.fillRect(l.x-34,FY[l.to],68,24)}
  b.fillStyle='#06040a';b.fillRect(LIFT-40,FY[1],80,24)};
let IM={};
H.drawBack=E=>{const g=E.g,S=E.S,h=S.h,TAU=E.TAU;IM=E.IMG;
  {const x=MIRROR,bot=FY[1];if(!E.pic('_zrkadlo',x,bot+2,200)){g.fillStyle='#b88a3a';g.beginPath();g.ellipse(x,bot-100,40,80,0,0,TAU);g.fill();const gr=g.createRadialGradient(x,bot-100,4,x,bot-100,74);gr.addColorStop(0,'#cfe0ff');gr.addColorStop(1,'#3a3f9a');g.fillStyle=gr;g.beginPath();g.ellipse(x,bot-100,31,70,0,0,TAU);g.fill()}}
  // stojany s maskami
  for(const [rx,rf] of [[RACK1,1],[RACK2,0]]){const bot=FY[rf];g.fillStyle='#4a2a1a';g.fillRect(rx-50,bot-170,100,8);g.fillRect(rx-4,bot-170,8,170);g.fillRect(rx-30,bot-6,60,6);
    ['kral','sasko','duch'].forEach((k,i)=>{if(h.mask!==k)drawMask(g,k,rx-34+i*34,bot-140,.7)})}
  // opona
  {const op=h.show>0?Math.min(1,h.show/2):0;for(const side of [-1,1]){const edge=side<0?1100+(-1)*0:2300;g.fillStyle='#8a1a24';g.save();
    const w=600*(1-op);if(side<0){g.fillRect(1100,FY[1]-216,w,216);for(let x=1100;x<1100+w;x+=40){g.fillStyle='rgba(0,0,0,.2)';g.fillRect(x,FY[1]-216,12,216)}}
    else{g.fillRect(2300-w,FY[1]-216,w,216);for(let x=2300-w;x<2300;x+=40){g.fillStyle='rgba(0,0,0,.2)';g.fillRect(x,FY[1]-216,12,216)}}g.restore()}
    g.fillStyle='#6a1018';g.fillRect(1080,FY[1]-226,1240,24);g.fillStyle='#e8c25a';for(let x=1090;x<2320;x+=30)g.fillRect(x,FY[1]-204,14,6)}
  // suflérska búdka
  g.fillStyle='#3a2416';g.beginPath();g.moveTo(1660,FY[1]);g.quadraticCurveTo(1700,FY[1]-50,1740,FY[1]);g.fill();
  // režisér
  {const x=DIRECTOR,y=FY[1];if(E.pic('reziser',x,y+2,185,true)){}else{g.fillStyle='#1a1a22';g.fillRect(x-12,y-60,9,60);g.fillRect(x+3,y-60,9,60);g.fillStyle='#3a2a4a';g.beginPath();g.roundRect(x-20,y-136,40,80,8);g.fill();g.fillStyle='#d84a4a';g.fillRect(x-20,y-110,40,6);
    g.fillStyle='#e8d0b8';g.beginPath();g.arc(x,y-152,17,0,TAU);g.fill();g.fillStyle='#2a1a2a';g.beginPath();g.ellipse(x,y-168,22,7,0,0,TAU);g.fill();g.fillRect(x-12,y-174,24,8);g.fillStyle='#1a1a1a';g.fillRect(x-10,y-156,8,2);g.fillRect(x+2,y-156,8,2);
    g.strokeStyle='#e8d0b8';g.lineWidth=5;g.beginPath();g.moveTo(x+18,y-120);g.lineTo(x+40,y-140+Math.sin(S.time*3)*6);g.stroke();g.fillStyle='#e8e0d0';g.fillRect(x+36,y-160,22,28)}}
  // reflektor na balkóne
  {const x=1500,y=FY[2]-70;if(E.IMG.reflektor){g.save();if(h.given.lens){g.shadowColor='#fff4c0';g.shadowBlur=30}else g.filter='brightness(.6)';E.pic('reflektor',x,y+26,78);g.restore()}else{g.fillStyle='#2a2a30';g.fillRect(x-6,y,12,24);g.save();g.translate(x,y);g.rotate(.5);g.fillStyle='#3a3a44';g.fillRect(-18,-50,36,52);g.fillStyle=h.given.lens?'#fff4c0':'#111';g.beginPath();g.arc(0,-50,14,0,TAU);g.fill();g.restore()}}
  // stroj s kľukou opony
  {const x=CRANK,bot=FY[0];if(E.IMG.kluka){g.save();if(h.crankTaken)g.filter='brightness(.45)';E.pic('kluka',x,bot+2,95);g.restore()}else{g.fillStyle='#3a3430';g.fillRect(x-40,bot-90,80,90);g.fillStyle='#5a5048';g.beginPath();g.arc(x,bot-60,24,0,TAU);g.fill();if(!h.crankTaken){g.fillStyle='#c0c0c8';g.fillRect(x,bot-64,36,8);g.fillStyle='#8a3a2a';g.fillRect(x+30,bot-80,10,24)}}}
  // vrecia s pieskom
  for(const bx of BAGS){const x=bagX(h,bx);g.strokeStyle='#8a7a5a';g.lineWidth=2;g.beginPath();g.moveTo(bx,FY[3]-216);g.lineTo(x,FY[3]-70);g.stroke();g.fillStyle='#8a6a3a';g.beginPath();g.ellipse(x,FY[3]-48,22,28,0,0,TAU);g.fill();g.fillStyle='#6a4a2a';g.fillRect(x-8,FY[3]-78,16,8)}
};
function drawMask(g,k,x,y,s=1){g.save();g.translate(x,y);g.scale(s,s);const mi=IM['maska-'+k];if(mi){const hh=k==='sasko'?54:58,ww=mi.naturalWidth/mi.naturalHeight*hh;g.drawImage(mi,-ww/2,-hh*.6,ww,hh);g.restore();return}const col=MASKS[k].col;g.fillStyle=col;g.beginPath();g.ellipse(0,0,20,24,0,0,Math.PI*2);g.fill();
  g.fillStyle='#1a1014';g.beginPath();g.ellipse(-8,-4,5,4,0,0,Math.PI*2);g.ellipse(8,-4,5,4,0,0,Math.PI*2);g.fill();
  if(k==='kral'){g.fillStyle='#e8c25a';g.beginPath();g.moveTo(-18,-20);g.lineTo(-18,-38);g.lineTo(-9,-28);g.lineTo(0,-42);g.lineTo(9,-28);g.lineTo(18,-38);g.lineTo(18,-20);g.fill();g.fillStyle='#d84a4a';g.beginPath();g.arc(0,-30,3,0,Math.PI*2);g.fill();g.strokeStyle='#1a1014';g.lineWidth=2;g.beginPath();g.moveTo(-8,10);g.lineTo(8,10);g.stroke()}
  else if(k==='sasko'){g.fillStyle='#4a7ac8';g.beginPath();g.moveTo(-18,-14);g.lineTo(-32,-34);g.lineTo(0,-22);g.lineTo(32,-34);g.lineTo(18,-14);g.fill();g.fillStyle='#e8c25a';g.beginPath();g.arc(-32,-34,4,0,Math.PI*2);g.arc(32,-34,4,0,Math.PI*2);g.fill();g.strokeStyle='#1a1014';g.lineWidth=2;g.beginPath();g.arc(0,6,9,.2,Math.PI-.2);g.stroke()}
  else{g.fillStyle='#1a1014';g.beginPath();g.ellipse(0,10,5,7,0,0,Math.PI*2);g.fill()}
  g.restore()}
H.drawActors=(E,layer)=>{const g=E.g,S=E.S,h=S.h,p=S.p,TAU=E.TAU;
  if(layer==='back'){
    for(const m of h.kings)floatMask(E,m,'kral');for(const m of h.ghosts)floatMask(E,m,'duch');
    // šašo so scenárom
    {const j=h.jester,x=j.x,y=FY[1]-j.y;if(E.IMG['sasko-1']){E.pic('sasko-'+(1+Math.floor(S.time*2.5)%2),x,y+64,120)}else{drawMask(g,'sasko',x,y,1.2);g.strokeStyle='#d84a4a';g.lineWidth=3;g.beginPath();g.moveTo(x-10,y+26);g.lineTo(x-24,y+50);g.moveTo(x+10,y+26);g.lineTo(x+24,y+50);g.stroke();
      if(!h.scriptTaken){g.fillStyle='#f0e8d0';g.fillRect(x+16,y+36,22,28);g.fillStyle='#5a4a3a';for(let i=0;i<4;i++)g.fillRect(x+19,y+42+i*5,16,2)}
      for(let i=0;i<3;i++){g.fillStyle=['#e8c25a','#4a7ac8','#d84a4a'][i];g.beginPath();g.arc(x+Math.cos(S.time*4+i*2.1)*30,y-50+Math.sin(S.time*4+i*2.1)*14,5,0,TAU);g.fill()}}}
    // predstavenie: masky na javisku
    if(h.show>2){const k=Math.min(1,(h.show-2)/2);['kral','sasko','duch','kral','duch'].forEach((m,i)=>drawMask(g,m,1250+i*120,FY[1]-120-Math.sin(S.time*2+i)*8,1.1*k));
      if(h.show>5.5&&!h.wear){const x=1500+60*Math.min(1,(h.show-5.5)),y=FY[1]-180;boyFace(g,x,y,1.2);g.fillStyle='rgba(255,240,180,.25)';g.beginPath();g.moveTo(1500,FY[2]-60);g.lineTo(x-60,FY[1]);g.lineTo(x+60,FY[1]);g.fill()}}
    return}
  // maska na Torovi
  if(['stand','walk','jump'].includes(p.mode)&&!(h.mask&&!h.wear&&p.mode==='stand'&&!p.carry&&p.inv<=0&&E.IMG['tor-maska-'+h.mask])){const hx=p.x+(p.face==='R'?8:-8),hy=p.y-122;if(h.wear)boyFace(g,hx,hy,.9);else if(h.mask)drawMask(g,h.mask,hx,hy,.78)}};
function boyFace(g,x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#f2d4b8';g.beginPath();g.ellipse(0,0,20,24,0,0,Math.PI*2);g.fill();g.fillStyle='#6a3a1a';g.beginPath();g.ellipse(0,-18,22,12,0,Math.PI,0);g.fill();for(let i=-2;i<=2;i++){g.beginPath();g.ellipse(i*8,-24,6,8,i*.3,0,Math.PI*2);g.fill()}
  g.fillStyle='#3a6ac8';g.beginPath();g.arc(-7,-2,3.5,0,Math.PI*2);g.arc(7,-2,3.5,0,Math.PI*2);g.fill();g.fillStyle='#c88a6a';for(const [a,b] of [[-11,5],[-8,7],[8,7],[11,5]]){g.beginPath();g.arc(a,b,1.2,0,Math.PI*2);g.fill()}
  g.strokeStyle='#8a4a3a';g.lineWidth=2;g.beginPath();g.arc(0,8,6,.2,Math.PI-.2);g.stroke();g.fillStyle='#22336e';g.beginPath();g.moveTo(0,30);g.lineTo(-12,24);g.lineTo(-12,36);g.fill();g.beginPath();g.moveTo(0,30);g.lineTo(12,24);g.lineTo(12,36);g.fill();g.restore()}
function floatMask(E,m,k){const g=E.g,S=E.S,y=FY[m.f]-120+Math.sin(S.time*2+m.x/80)*10;
  if(E.IMG['maska-'+k+'-leti']){g.save();if(k==='duch')g.globalAlpha=.85;E.pic('maska-'+k+'-leti',m.x,y+90,k==='duch'?125:135,m.dir<0||m.face<0);g.restore();if(m.state==='chase'){g.fillStyle='#ffe08a';g.font='600 26px "EB Garamond"';g.textAlign='center';g.fillText('!',m.x,y-50)}return}
  g.fillStyle=k==='duch'?'rgba(230,230,250,.35)':'rgba(120,20,40,.6)';g.beginPath();g.moveTo(m.x-26,y+10);g.quadraticCurveTo(m.x,y+120+Math.sin(S.time*5)*8,m.x+26,y+10);g.fill();
  drawMask(E.g,k,m.x,y,1.15);if(m.state==='chase'){g.fillStyle='#ffe08a';g.font='600 26px "EB Garamond"';g.textAlign='center';g.fillText('!',m.x,y-50)}}
H.drawPlayer=E=>{const S=E.S,h=S.h,p=S.p;if(!h.mask||h.wear||p.mode!=='stand'||p.carry||p.inv>0)return false;return E.pic('tor-maska-'+h.mask,p.x,p.y+3,150,p.face==='R')};
H.drawItem=(E,id,x,y,s=1)=>{const g=E.g,TAU=E.TAU;g.save();g.translate(x,y);g.scale(s,s);
  {const ik={lens:'sosovka',crank:'kluka',script:'scenar'}[id]||'scenar';if(E.pic(ik,0,16,32)){g.restore();return}}
  if(id==='lens'){g.fillStyle='#8a8a90';g.beginPath();g.arc(0,0,15,0,TAU);g.fill();g.fillStyle='#cfe8ff';g.beginPath();g.arc(0,0,11,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.arc(-4,-4,3,0,TAU);g.fill()}
  else if(id==='crank'){g.fillStyle='#c0c0c8';g.fillRect(-16,-3,30,6);g.fillStyle='#8a3a2a';g.fillRect(10,-14,8,20);g.fillStyle='#5a5048';g.beginPath();g.arc(-16,0,6,0,TAU);g.fill()}
  else{g.fillStyle='#f0e8d0';g.fillRect(-12,-15,24,30);g.fillStyle='#8a1a24';g.fillRect(-12,-15,5,30);g.fillStyle='#5a4a3a';for(let i=0;i<4;i++)g.fillRect(-4,-9+i*6,13,2)}
  g.restore()};
H.drawToy=(E,t,x,y)=>{const g=E.g,TAU=E.TAU;g.save();g.translate(x,y);g.shadowColor='#ffd6f0';g.shadowBlur=16;
  if(t.k==='puppet'){g.strokeStyle='#ccc';g.lineWidth=1;g.beginPath();g.moveTo(-10,-24);g.lineTo(-6,-6);g.moveTo(10,-24);g.lineTo(6,-6);g.stroke();g.fillStyle='#5a3a2a';g.fillRect(-14,-26,28,4);g.fillStyle='#e05a8a';g.fillRect(-6,-4,12,14);g.fillStyle='#f2d4b8';g.beginPath();g.arc(0,-8,5,0,TAU);g.fill()}
  else if(t.k==='fan'){g.fillStyle='#e05a8a';g.beginPath();g.moveTo(0,10);g.arc(0,10,20,-Math.PI*.9,-Math.PI*.1);g.fill();g.strokeStyle='#fff';g.lineWidth=1;for(let i=0;i<6;i++){const a=-Math.PI*.9+i*Math.PI*.16;g.beginPath();g.moveTo(0,10);g.lineTo(Math.cos(a)*20,10+Math.sin(a)*20);g.stroke()}}
  else{g.fillStyle='#e8c25a';g.beginPath();g.moveTo(-14,8);g.lineTo(-14,-6);g.lineTo(-7,2);g.lineTo(0,-10);g.lineTo(7,2);g.lineTo(14,-6);g.lineTo(14,8);g.fill()}
  g.restore()};
H.lights=(E,hole)=>{const h=E.S.h;hole(MIRROR,FY[1]-100,150,.7);hole(RACK1,FY[1]-120,130,.5);hole(RACK2,FY[0]-120,130,.5);hole(DIRECTOR,FY[1]-120,140,.5);hole(h.jester.x,FY[1]-h.jester.y,140,.55);hole(CRANK,FY[0]-60,110,.5);
  for(const m of [...h.kings,...h.ghosts])hole(m.x,FY[m.f]-120,120,.45);for(const x of [450,600])hole(x,FY[1]-130,90,.5);for(const bx of BAGS)hole(bagX(h,bx),FY[3]-50,80,.35);
  if(h.show>0)hole(1700,FY[1]-110,520,.7)};
H.drawTitle=E=>{const g=E.g,VW=E.VW,VH=E.VH,TAU=E.TAU,t=E.S.time;const rg=g.createRadialGradient(VW/2,VH*.5,10,VW/2,VH*.5,560);rg.addColorStop(0,'#4a1a2a');rg.addColorStop(1,'#07040a');g.fillStyle=rg;g.fillRect(0,0,VW,VH);
  g.fillStyle='#8a1a24';g.fillRect(0,0,VW*.22,VH);g.fillRect(VW*.78,0,VW*.22,VH);g.fillStyle='#e8c25a';g.fillRect(0,0,VW,16);
  ['kral','sasko','duch'].forEach((k,i)=>drawMask(g,k,VW/2-160+i*160,VH*.58+Math.sin(t*2+i)*12,2.2));
  E.sp('b:idle-L-'+(Math.floor(t*4)%4),VW/2+360,VH-70,1.1)};
function memScene(E,m){const g=E.g,VW=E.VW,TAU=E.TAU,cx=VW/2,cy=330;const gr=g.createRadialGradient(cx,cy,20,cx,cy,380);gr.addColorStop(0,'#ffe8c8');gr.addColorStop(.6,'#8a5a5a');gr.addColorStop(1,'rgba(40,20,30,0)');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,380,0,TAU);g.fill();
  g.fillStyle='#b88a3a';g.beginPath();g.ellipse(cx,cy+10,120,160,0,0,TAU);g.fill();g.fillStyle='#cfe0ff';g.beginPath();g.ellipse(cx,cy+10,104,144,0,0,TAU);g.fill();
  boyFace(g,cx,cy-10,3.2+Math.min(.3,m*.05))}
LUMI2E.run(H);
}
