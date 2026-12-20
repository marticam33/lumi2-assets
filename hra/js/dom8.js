// LUMI 2 – Dom 8: Dom zrkadiel
// Dom plný zrkadiel. V zrkadlových stenách je Ela (duch) a hrá sa s Torom na zrkadlo: robí všetko naopak.
// Nová schopnosť: ↓ v zrkadlovej miestnosti prepne, za koho sa hrá. Kto nie je ovládaný, hýbe sa zrkadlovo.
// Ela vie vziať veci zo zrkadla a stúpiť na zrkadlové tlačidlá. Zasekne sa o veci v zrkadle, tak sa dá posunúť.
// V pivnici ozvien chodí ozvena: ide presne Torovými krokmi o dve sekundy neskôr.
// Úloha: tri črepy veľkého zrkadla vo veži → spomienka „Aj ja som bol duch“.
{
const FY=[1200,960,720,480];
const MIRROR=140,BIG=1500;
// zrkadlové miestnosti: f, a, c (okraje), zarážky odrazu v zrkadle
const ROOMA={f:1,a:700,c:1500,stops:[]},ROOMB={f:2,a:1300,c:2300,stops:[1650]};
const SHARD_M=950,PLATE_R=1900,PLATE_M=1560,DOOR=1150;
const H={
  floorStyle:'wood',fgHouse:[['crepy',0,180],['ram',0,260],['svietnik',0,260]],house:{k:'rez',fy:[980,762,508,265],x:[0,3072],sky:'#0b1226'},n:8,name:'Dom zrkadiel',next:9,W:3000,FY,
  SEGS:[[[300,2800]],[[80,2900]],[[300,2700]],[[300,2100]]],
  ROOMS:[[0,300,2800,'Pivnica ozvien'],[1,80,700,'Vstupná hala'],[1,700,1500,'Zrkadlová galéria'],[1,1500,2900,'Chodba'],[2,300,DOOR,'Komnata za dverami'],[2,DOOR,2700,'Sála dvojníkov'],[3,300,900,'Bludisko zrkadiel'],[3,900,2100,'Veža s veľkým zrkadlom']],
  LADDERS:[{x:420,from:0,to:1},{x:2600,from:1,to:2},{x:2250,from:2,to:3},{x:380,from:2,to:3}],
  PASS:[{id:'zrkdvere',a:{f:0,x:2720},b:{f:1,x:2800},la:'↓ prejsť zrkadlovými dverami',lb:'↓ prejsť zrkadlovými dverami do pivnice',msg:'Zrkadlové dvere! Vyšiel som v chodbe.'},
    {id:'mz1',a:{f:3,x:470},b:{f:0,x:2000},la:'↓ vstúpiť do zrkadla',lb:'↓ zrkadlo späť do bludiska',msg:'Brr, pivnica ozvien! Toto bolo zlé zrkadlo.'},
    {id:'mz2',a:{f:3,x:580},b:{f:3,x:780},la:'↓ vstúpiť do zrkadla',lb:'↓ zrkadlo späť',msg:'Mesiac v zrkadle ukázal správnu cestu!'},
    {id:'mz3',a:{f:3,x:660},b:{f:1,x:360},la:'↓ vstúpiť do zrkadla',lb:'↓ zrkadlo do bludiska',msg:'Vstupná hala… Zase na začiatku!'}],
  start:{f:1,x:240},
  items:[{id:'s2',x:620,f:2},{id:'s3',x:2600,f:0},{id:'lamp',x:860,f:3}],
  toys:[{f:1,x:2200,k:'ribbon',msg:'Elina mašľa! Strácala ich všade.'},{f:2,x:450,k:'comb',msg:'Elin hrebienok s hviezdičkou.'},{f:0,x:1600,k:'marble',msg:'Elina sklenená guľôčka! Žiari ako mesiac.'}],
  names:{lamp:'mesačná lampa',s1:'črep zrkadla',s2:'črep zrkadla',s3:'črep zrkadla'},
  pickMsg:{lamp:'Mesačná lampa! Svieti studeným strieborným svetlom.',s2:'Druhý črep! Je v ňom kúsok hviezdy.',s3:'Tretí črep! Studený ako ľad.'},
  images:{rez:'img/dom8/rez-domu.webp','bg_pivnica':'img/dom8/dom8-pivnica.webp','crep':'img/dom8/crep.webp','duch-chlapec':'img/dom8/duch-chlapec.webp','velke-zrkadlo':'img/dom8/velke-zrkadlo.webp','ozvena':'img/dom8/ozvena.webp',bg_galeria:'img/dom8/dom8-galeria.webp',bg_veza:'img/dom8/dom8-veza.webp',memory:'img/dom8/spomienka-duch.webp'},
  intro:[[0,'Za zrkadlom bol dom plný zrkadiel.'],[1.4,'A v zrkadlách… Ela! Žiarila modro ako duch.'],[2.8,'Von nemohla. Ale mohla sa s Torom hrať na zrkadlo.'],[4.2,'Robila všetko naopak. A niekedy viedla ona.']],
  memory:{wait:7,lines:[[1.2,80,'Ela sa so mnou hrala na zrkadlo, ako kedysi doma.','700 24px "Cinzel Decorative",serif'],[3.6,560,'Bola priesvitná, svietila na modro a nemala tieň.','600 28px "EB Garamond"'],[5.6,600,'Aj ja som už bol trochu duch. Ale spolu nájdeme cestu domov.','600 30px "EB Garamond"']],draw(E,m){memScene(E,m)}},
  dark:(E,f)=>f===0?'rgba(3,4,10,.88)':'rgba(6,8,18,.72)'
};
H.init=E=>({placed:0,lamp:false,done:false,s1:false,door:false,
  ctrl:'tor',rA:{x:ROOMA.c,face:-1,walk:0,in:false,anim:0},rB:{x:ROOMB.c,face:-1,walk:0,in:false,anim:0},
  echo:{on:false,trail:[],x:0,lost:0,t:0},lastX:240,shine:0});
H.onStart=E=>{setTimeout(()=>E.say('Všade zrkadlá… a v každom som ja.',3),400);
  setTimeout(()=>E.hint('goal','Hore vo veži je rozbité veľké zrkadlo. Nájdi tri črepy.',8),3800)};
H.goals=E=>{const n=E.S.h.placed;return{title:'Tri črepy veľkého zrkadla',list:[[n>0,'prvý črep'],[n>1,'druhý črep'],[n>2,'tretí črep'],[E.S.h.lamp,'mesačná lampa do veže']]}};
H.blocks=[{f:3,x:700,open:()=>false,msg:'Stena zo zrkadiel. Prejsť sa dá len cez zrkadlo.'},{f:3,x:900,open:()=>false,msg:'Stena zo zrkadiel. Späť sa dá len zrkadlom.'},{f:2,x:DOOR,open:E=>E.S.h.door,msg:'Zamknuté dvere. Na tlačidlá treba stúpiť naraz: ja tu a Ela v zrkadle.'}];
const inRoom=(R,p)=>p.f===R.f&&p.x>=R.a&&p.x<=R.c;

H.interact=(E,near)=>{const S=E.S,h=S.h,p=S.p,c=p.carry;
  if(p.f===3&&Math.abs(p.x-BIG)<90&&!h.done){if(c==='lamp')return{label:'↓ zavesiť mesačnú lampu',act:()=>{p.carry=null;h.lamp=true;E.sfx.place();h.shine=1;E.say(h.placed<3?'Lampa svieti na zrkadlo. Ešte črepy!':'Svetlo dopadlo na celé zrkadlo…',2.4);if(h.placed===3)setTimeout(()=>E.mini(()=>finale(E)),1400)}};
    if(c&&c[0]==='s')return{label:'↓ vložiť črep do zrkadla',act:()=>{p.carry=null;h.placed++;E.sfx.place();h.shine=1;
      E.say(['Prvý črep sedí!','Druhý! Zrkadlo sa začína ligotať.',h.lamp?'Posledný…':'Zrkadlo je celé, ale tmavé. Potrebuje mesačné svetlo.'][h.placed-1],2.8);if(h.placed===3&&h.lamp)setTimeout(()=>E.mini(()=>finale(E)),1400);if(h.placed===3&&!h.lamp)setTimeout(()=>E.hint('lamp','Niekde v bludisku zrkadiel nad komnatou za dverami je mesačná lampa.',8),3000)}};
    return{label:'↓ veľké zrkadlo',act:()=>E.say('Veľké zrkadlo je rozbité. Chýbajú mu tri črepy.',2.6)}}
  if(p.f===1&&Math.abs(p.x-MIRROR)<60)return{label:'↓ zrkadlo',act:()=>E.say('Zrkadlo, ktorým som prišiel. Ela je ďalej.',2.4)};
  if(p.f===2&&Math.abs(p.x-PLATE_R)<40&&!h.door&&h.ctrl==='tor')return{label:'↓ tlačidlo',act:()=>E.say('Tlačidlo cvaká, ale samo nestačí. V zrkadle je druhé – pre Elu.',2.8)};
  if((inRoom(ROOMA,p)||inRoom(ROOMB,p))&&!S.cut&&!h.done)return{label:h.ctrl==='tor'?'↓ hrať sa za Elu':'↓ späť za Tora',act:()=>{h.ctrl=h.ctrl==='tor'?'ela':'tor';E.sfx.mirror&&E.sfx.mirror(0.3);E.tone(h.ctrl==='ela'?880:520,.25,'sine',.08,h.ctrl==='ela'?200:-100);
    if(h.ctrl==='ela'&&!S.seen.elaCtrl){S.seen.elaCtrl=1;const R=inRoom(ROOMA,p)?ROOMA:ROOMB,r=R===ROOMA?h.rA:h.rB;E.npcSay('Teraz vediem ja! Ty robíš všetko naopak.',r.x,R.f,2.6,'#cfe8ff')}}};
  return null};
function finale(E){const S=E.S,h=S.h;h.done=true;S.cut=1;S.p.x=BIG+130;S.p.face='L';E.sfx.secret();
  E.say('Zrkadlo je celé…',2);
  setTimeout(()=>{h.boy=1;E.say('Môj odraz… to nie je kostlivec. Je to chlapec. Modrý, žiariaci.',3.2)},2400);
  setTimeout(()=>{E.say('Ja som bol duch. Ako Ela.',2.6);E.sfx.memory()},6200);
  setTimeout(()=>{S.fade=1.2;setTimeout(()=>E.finish(),900)},9200)}

function updRefl(E,R,r,dx,dt){const S=E.S,p=S.p,h=S.h;const inside=inRoom(R,p);
  if(inside&&!r.in){r.x=E.clamp(R.a+R.c-p.x,R.a,R.c);for(const s of R.stops)if((r.x-s)*((R.a+R.c-p.x)-s)<0)r.x=s}
  r.in=inside;if(!inside){r.walk=0;return}
  const ela=h.ctrl==='ela';if(ela){p.x=E.clamp(p.x-2*dx,R.a+10,R.c-10);if(dx)p.face=dx>0?'L':'R';dx=-dx}
  let nx=r.x-dx;for(const s of R.stops){if(r.x<=s&&nx>s-16)nx=Math.min(nx,s-16);if(r.x>=s&&nx<s+16)nx=Math.max(nx,s+16)}
  nx=E.clamp(nx,R.a+10,R.c-10);r.walk=Math.abs(nx-r.x)>.5?1:0;if(r.walk)r.anim+=dt;if(dx)r.face=dx>0?-1:1;r.x=nx}
H.update=(E,dt)=>{const S=E.S,h=S.h,p=S.p;const dx=p.mode==='climb'?0:p.x-h.lastX;h.lastX=p.x;if(h.shine>0)h.shine-=dt*.5;
  updRefl(E,ROOMA,h.rA,Math.abs(dx)>40?0:dx,dt);updRefl(E,ROOMB,h.rB,Math.abs(dx)>40?0:dx,dt);if(!h.rA.in&&!h.rB.in)h.ctrl='tor';h.lastX=p.x;
  // galéria: odraz vezme črep zo zrkadla
  if(!h.s1&&h.rA.in&&Math.abs(h.rA.x-SHARD_M)<26&&!S.cut){if(p.carry){if(!S.seen.s1full){S.seen.s1full=1;E.say('Ela drží črep, ale ja mám plné ruky.',2.4)}}
    else{h.s1=true;p.carry='s1';E.sfx.toy();E.say('Ela vzala črep v zrkadle… a podala mi ho cez sklo!',3)}}
  // sála: obe tlačidlá naraz
  if(!h.door&&p.f===2&&Math.abs(p.x-PLATE_R)<36&&h.rB.in&&Math.abs(h.rB.x-PLATE_M)<36&&!p.air){h.door=true;E.sfx.secret();E.say('Cvak-cvak! Obe tlačidlá naraz. Dvere sa otvorili!',3)}
  updEcho(E,dt);
  if(S.cut)return;
  if(inRoom(ROOMA,p))E.hint('refl','Ela v zrkadle robí všetko naopak. V zrkadle leží črep – priveď k nemu Elu. Šípkou ↓ môžeš hrať aj za ňu.',10);
  if(inRoom(ROOMB,p))E.hint('plates','Stúp na tlačidlo a dostaň Elu na tlačidlo v zrkadle. Ela sa zasekáva o stoličku v zrkadle.',10);
  if(p.f===3&&p.x<700)E.hint('maze','Tri zrkadlá. Ela šepká: „Choď do toho, v ktorom sa odráža mesiac.“',8);
  if(p.f===0)E.hint('echo','Ozvena ide presne mojimi krokmi o chvíľu neskôr. Nezastavuj sa!',8)};
function updEcho(E,dt){const S=E.S,h=S.h,e=h.echo,p=S.p;
  if(p.f!==0||h.done){e.on=false;e.trail=[];return}
  if(!e.on){e.on=true;e.trail=[];e.t=0;e.lost=0;e.x=null}
  e.t+=dt;if(!E.hidden())e.trail.push({x:p.x,y:p.y,t:e.t});
  if(e.lost>0){e.lost-=dt;if(e.lost<=0){e.trail=[];e.t=0;e.x=null}return}
  const target=e.t-2;let pt=null;while(e.trail.length&&e.trail[0].t<=target)pt=e.trail.shift();if(pt){e.x=pt.x;e.y=pt.y}
  if(e.x==null)return;
  if(E.hidden()&&Math.abs(e.x-p.x)<60){e.lost=2.5;E.npcSay('(ozvena stratila stopu a rozplynula sa)',e.x,0,2,'#cfe0ff');return}
  if(!E.hidden()&&Math.abs(e.x-p.x)<30&&Math.abs((e.y||p.y)-p.y)<60){if(E.hurt('Brr! Ozvena ma dobehla!',e.x)){e.lost=2;}}}

// ---------- kreslenie ----------
const BGM={'Bludisko zrkadiel':'bg_galeria','Pivnica ozvien':'bg_pivnica','Vstupná hala':'bg_galeria','Zrkadlová galéria':'bg_galeria','Chodba':'bg_galeria','Komnata za dverami':'bg_galeria','Sála dvojníkov':'bg_galeria','Veža s veľkým zrkadlom':'bg_veza'};
H.buildBG=(E,b)=>{const W=3000,TAU=E.TAU,rnd=E.rnd;b.fillStyle='#06070c';b.fillRect(0,0,W,1230);
  const WALL={'Bludisko zrkadiel':'#1a1e34','Pivnica ozvien':'#141820','Vstupná hala':'#2a2438','Zrkadlová galéria':'#1e2234','Chodba':'#2a2438','Komnata za dverami':'#262a40','Sála dvojníkov':'#1e2234','Veža s veľkým zrkadlom':'#20243a'};
  for(const r of H.ROOMS){const [f,a,c,name]=r,top=FY[f]-216;b.fillStyle=WALL[name];b.fillRect(a,top,c-a,216);if(E.roomImg(b,r,BGM))continue;
    b.fillStyle='rgba(200,220,255,.04)';for(let x=a+30;x<c;x+=60){b.beginPath();b.moveTo(x,top+20);b.lineTo(x+12,top+40);b.lineTo(x,top+60);b.lineTo(x-12,top+40);b.fill()}}
  // zrkadlové steny
  for(const R of [ROOMA,ROOMB]){const top=FY[R.f]-206;const gr=b.createLinearGradient(0,top,0,FY[R.f]);gr.addColorStop(0,'rgba(170,200,255,.22)');gr.addColorStop(1,'rgba(90,120,200,.12)');b.fillStyle=gr;b.fillRect(R.a,top,R.c-R.a,200);
    b.strokeStyle='rgba(220,235,255,.25)';b.lineWidth=2;for(let x=R.a+80;x<R.c;x+=160){b.beginPath();b.moveTo(x,top);b.lineTo(x,FY[R.f]-6);b.stroke()}
    b.strokeStyle='rgba(255,255,255,.12)';b.lineWidth=10;for(let x=R.a+40;x<R.c;x+=220){b.beginPath();b.moveTo(x,top+20);b.lineTo(x+60,top+100);b.stroke()}
    b.fillStyle='#b88a3a';b.fillRect(R.a,top-8,R.c-R.a,8)}
  // pivnica: kvapľové zrkadlá
  for(let x=360;x<2780;x+=140){b.fillStyle='rgba(140,170,230,.12)';b.beginPath();b.moveTo(x,FY[0]-216);b.lineTo(x+30,FY[0]-216);b.lineTo(x+15,FY[0]-140-((x/140|0)%3)*20);b.fill()}
  // veža: okná s mesiacom
  for(const x of [1050,1950]){b.fillStyle='#0e1226';b.beginPath();b.arc(x,FY[3]-130,40,0,TAU);b.fill();b.fillStyle='#2a3a78';b.beginPath();b.arc(x,FY[3]-130,34,0,TAU);b.fill()}
  // podlahy
  for(let f=0;f<4;f++)for(const [a,c] of H.SEGS[f]){const y=FY[f];b.fillStyle='#3a3448';b.fillRect(a-20,y,c-a+40,24);b.fillStyle='#5a5470';b.fillRect(a-20,y,c-a+40,4);
    for(let x=a;x<c;x+=48){b.fillStyle=((x/48|0)%2)?'#2a2638':'#4a4460';b.fillRect(x,y+4,48,8)}}
  for(let f=0;f<4;f++){const ss=H.SEGS[f],a=ss[0][0],c=ss[ss.length-1][1],top=FY[f]-216;b.fillStyle='#0a0a12';b.fillRect(a-40,top,40,240);b.fillRect(c,top,40,240)}
  for(const l of H.LADDERS){b.fillStyle='#05060a';b.fillRect(l.x-34,FY[l.to],68,24)}};
function reflDraw(E,R,r){const g=E.g,S=E.S;if(!r.in)return;const t=S.time,y=FY[R.f]-4;
  g.save();g.globalAlpha=.2;g.fillStyle='#9fc8ff';g.beginPath();g.ellipse(r.x,y-60,34,70,0,0,E.TAU);g.fill();g.restore();
  elaDraw2(g,{mode:r.walk?'walk':'stand',anim:r.anim,carry:null,vy:0,inv:0},r.x,y,r.face>0?'R':'L',t,.95);
  if(S.h.ctrl==='ela'){g.fillStyle='rgba(207,232,255,.85)';const ay=y-150-Math.sin(t*4)*3;g.beginPath();g.moveTo(r.x-7,ay);g.lineTo(r.x+7,ay);g.lineTo(r.x,ay+9);g.fill()}}
let IM={};
H.drawBack=E=>{const g=E.g,S=E.S,h=S.h,TAU=E.TAU;IM=E.IMG;
  {const x=MIRROR,bot=FY[1];if(!E.pic('_zrkadlo',x,bot+2,200)){g.fillStyle='#b88a3a';g.beginPath();g.ellipse(x,bot-100,40,80,0,0,TAU);g.fill();const gr=g.createRadialGradient(x,bot-100,4,x,bot-100,74);gr.addColorStop(0,'#cfe0ff');gr.addColorStop(1,'#3a3f9a');g.fillStyle=gr;g.beginPath();g.ellipse(x,bot-100,31,70,0,0,TAU);g.fill()}}
  // črep v zrkadle galérie
  if(!h.s1){g.save();g.globalAlpha=.75;shard(g,SHARD_M,FY[1]-30+Math.sin(S.time*2)*3,1.1);g.restore();g.fillStyle='rgba(200,230,255,.5)';g.font='600 17px "EB Garamond"';g.textAlign='center';g.fillText('(v zrkadle)',SHARD_M,FY[1]-60)}
  // stolička v zrkadle sály
  for(const s of ROOMB.stops){g.save();g.globalAlpha=.6;g.fillStyle='#6a7ab8';g.fillRect(s-18,FY[2]-50,36,8);g.fillRect(s-18,FY[2]-42,6,42);g.fillRect(s+12,FY[2]-42,6,42);g.fillRect(s+12,FY[2]-100,6,52);g.restore()}
  // tlačidlá
  {const on=h.door;g.fillStyle=on?'#8fe08f':'#c84a4a';g.fillRect(PLATE_R-26,FY[2]-6,52,6);g.save();g.globalAlpha=.6;g.fillStyle=on?'#8fe08f':'#6a8ae8';g.fillRect(PLATE_M-26,FY[2]-6,52,6);g.restore();
    g.fillStyle='rgba(200,230,255,.6)';g.font='600 15px "EB Garamond"';g.textAlign='center';g.fillText('(v zrkadle)',PLATE_M,FY[2]-14)}
  // dvere
  {const x=DOOR,bot=FY[2];g.fillStyle='#4a3a5a';g.fillRect(x-14,bot-200,28,200);if(!h.door){g.fillStyle='#6a5a8a';g.fillRect(x-12,bot-196,24,196);g.fillStyle='#d9ad45';g.beginPath();g.arc(x-6,bot-100,4,0,TAU);g.fill()}else{g.fillStyle='#0a0a12';g.fillRect(x-12,bot-196,24,196)}}
  // zrkadlové dvere v pivnici a chodbe
  for(const [x,f] of [[2720,0],[2800,1]]){g.fillStyle='#b88a3a';g.fillRect(x-30,FY[f]-170,60,170);g.fillStyle='rgba(170,200,255,.5)';g.fillRect(x-24,FY[f]-164,48,164)}
  // veľké zrkadlo
  {const x=BIG,bot=FY[3];if(E.IMG['velke-zrkadlo']){g.save();if(!h.done)g.filter='brightness(.8)';E.pic('velke-zrkadlo',x,bot+4,236);g.restore()}else{g.fillStyle='#b88a3a';g.beginPath();g.ellipse(x,bot-110,70,104,0,0,TAU);g.fill();const gr=g.createRadialGradient(x,bot-110,6,x,bot-110,100);gr.addColorStop(0,h.done?'#e8f4ff':'#9ab0e0');gr.addColorStop(1,'#2a3070');g.fillStyle=gr;g.beginPath();g.ellipse(x,bot-110,60,94,0,0,TAU);g.fill()}
    // chýbajúce črepy
    g.fillStyle='#0a0a18';const holes=[[-26,-150,0],[22,-110,1],[-8,-60,2]];for(const [dx,dy,i] of holes){if(i<h.placed)continue;g.beginPath();g.moveTo(x+dx,bot+dy-18);g.lineTo(x+dx+18,bot+dy+6);g.lineTo(x+dx-14,bot+dy+14);g.fill()}
    if(h.shine>0){g.fillStyle='rgba(255,255,255,'+h.shine*.5+')';g.beginPath();g.ellipse(x,bot-110,60,94,0,0,TAU);g.fill()}
    if(h.boy){g.save();g.globalAlpha=.85;ghostBoy(g,x,bot-28,.82+Math.sin(S.time*2)*.02,S.time);g.restore()}}
  // bludisko: tri zrkadlá, v správnom sa odráža mesiac; steny zo zrkadiel
  for(const x of [470,580,660,780]){g.fillStyle='#b88a3a';g.fillRect(x-30,FY[3]-170,60,170);g.fillStyle='rgba(170,200,255,.5)';g.fillRect(x-24,FY[3]-164,48,164);
    if(x===580||x===780){g.fillStyle='rgba(255,250,220,'+(.6+.3*Math.sin(S.time*2))+')';g.beginPath();g.arc(x,FY[3]-120,11,0,TAU);g.fill();g.fillStyle='rgba(170,200,255,.9)';g.beginPath();g.arc(x+5,FY[3]-124,9,0,TAU);g.fill()}}
  for(const x of [700,900]){g.fillStyle='#8a9ac8';g.fillRect(x-10,FY[3]-216,20,216);g.fillStyle='rgba(220,235,255,.5)';g.fillRect(x-6,FY[3]-210,6,206)}
  if(h.lamp){g.save();g.shadowColor='#e8f0ff';g.shadowBlur=30;lamp(g,BIG-150,FY[3]-190,1);g.restore()}
  reflDraw(E,ROOMA,h.rA);reflDraw(E,ROOMB,h.rB);
  // ozvena
  {const e=h.echo;if(e.on&&e.x!=null&&e.lost<=0&&E.IMG.ozvena){g.save();g.globalAlpha=.75+Math.sin(S.time*8)*.1;E.pic('ozvena',e.x,(e.y||FY[0])+4,175,S.p.x<e.x);g.restore()}else if(e.on&&e.x!=null&&e.lost<=0){g.save();g.globalAlpha=.5+Math.sin(S.time*8)*.1;g.filter='hue-rotate(200deg) brightness(1.4)';E.sp('b:idle-L-'+(Math.floor(S.time*4)%4),e.x,e.y||FY[0],1);g.restore();
    g.save();g.globalAlpha=.3;g.fillStyle='#8fb8ff';g.beginPath();g.ellipse(e.x,(e.y||FY[0])-70,40,84,0,0,TAU);g.fill();g.restore()}}
};
function shard(g,x,y,s){g.save();g.translate(x,y);g.scale(s,s);if(IM.crep){const i=IM.crep,hh=30,ww=i.naturalWidth/i.naturalHeight*hh;g.drawImage(i,-ww/2,-hh/2,ww,hh);g.restore();return}g.fillStyle='#cfe4ff';g.beginPath();g.moveTo(-10,-14);g.lineTo(12,-6);g.lineTo(4,14);g.lineTo(-12,8);g.closePath();g.fill();g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.moveTo(-6,-8);g.lineTo(2,-6);g.lineTo(-4,2);g.fill();g.restore()}
function ghostBoy(g,x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);if(IM['duch-chlapec']){const i=IM['duch-chlapec'],hh=175,ww=i.naturalWidth/i.naturalHeight*hh;g.shadowColor='#9fd0ff';g.shadowBlur=24;g.drawImage(i,-ww/2,-hh,ww,hh);g.restore();return}g.shadowColor='#9fd0ff';g.shadowBlur=24;g.fillStyle='rgba(160,210,255,.85)';
  g.fillRect(-14,-60,10,56);g.fillRect(4,-60,10,56);g.beginPath();g.roundRect(-22,-130,44,76,10);g.fill();g.beginPath();g.arc(0,-150,22,0,Math.PI*2);g.fill();
  g.fillStyle='rgba(100,150,230,.9)';for(let i=-2;i<=2;i++){g.beginPath();g.ellipse(i*8,-168,7,9,i*.3,0,Math.PI*2);g.fill()}
  g.fillStyle='#22336e';g.beginPath();g.moveTo(0,-124);g.lineTo(-12,-130);g.lineTo(-12,-118);g.fill();g.beginPath();g.moveTo(0,-124);g.lineTo(12,-130);g.lineTo(12,-118);g.fill();
  g.fillStyle='#fff';g.beginPath();g.arc(-7,-152,3,0,Math.PI*2);g.arc(7,-152,3,0,Math.PI*2);g.fill();g.restore()}
function lamp(g,x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle='#c8b070';g.lineWidth=3;g.beginPath();g.arc(0,-22,8,Math.PI,0);g.stroke();g.fillStyle='#8a7440';g.fillRect(-12,-16,24,5);g.fillRect(-12,14,24,5);
  const gr=g.createRadialGradient(0,0,2,0,0,16);gr.addColorStop(0,'#fff');gr.addColorStop(1,'#9ab8f0');g.fillStyle=gr;g.fillRect(-10,-11,20,25);g.fillStyle='#fffbe0';g.beginPath();g.arc(-2,2,5,0,Math.PI*2);g.fill();g.restore()}
H.drawItem=(E,id,x,y,s=1)=>id==='lamp'?lamp(E.g,x,y,s):shard(E.g,x,y,s*1.1);
H.drawToy=(E,t,x,y)=>{const g=E.g,TAU=E.TAU;g.save();g.translate(x,y);g.shadowColor='#ffd6f0';g.shadowBlur=16;
  if(t.k==='ribbon'){g.fillStyle='#e05a8a';g.beginPath();g.moveTo(0,0);g.lineTo(-16,-10);g.lineTo(-16,10);g.fill();g.beginPath();g.moveTo(0,0);g.lineTo(16,-10);g.lineTo(16,10);g.fill();g.beginPath();g.arc(0,0,4,0,TAU);g.fill()}
  else if(t.k==='comb'){g.fillStyle='#c8a0e0';g.fillRect(-16,-6,32,6);for(let i=0;i<8;i++)g.fillRect(-15+i*4,0,2,10);g.fillStyle='#ffe08a';g.beginPath();g.arc(0,-10,4,0,TAU);g.fill()}
  else{const gr=g.createRadialGradient(-3,-3,1,0,0,10);gr.addColorStop(0,'#fff');gr.addColorStop(1,'#7ab0ff');g.fillStyle=gr;g.beginPath();g.arc(0,0,9,0,TAU);g.fill()}
  g.restore()};
H.lights=(E,hole)=>{const h=E.S.h;hole(MIRROR,FY[1]-100,150,.7);hole(BIG,FY[3]-110,260,.7);hole(DOOR,FY[2]-100,110,.45);hole(PLATE_R,FY[2]-30,90,.5);hole(PLATE_M,FY[2]-30,90,.5);
  for(const R of [ROOMA,ROOMB])for(let x=R.a+100;x<R.c;x+=200)hole(x,FY[R.f]-110,150,.35);if(h.rA.in)hole(h.rA.x,FY[1]-70,110,.5);if(h.rB.in)hole(h.rB.x,FY[2]-70,110,.5);
  if(!h.s1)hole(SHARD_M,FY[1]-30,80,.6);const e=h.echo;if(e.on&&e.x!=null)hole(e.x,(e.y||FY[0])-70,130,.6);for(const [x,f] of [[2720,0],[2800,1],[470,3],[580,3],[660,3],[780,3]])hole(x,FY[f]-90,100,.45);if(h.lamp)hole(BIG-150,FY[3]-190,160,.7)};
H.drawTitle=E=>{const g=E.g,VW=E.VW,VH=E.VH,TAU=E.TAU,t=E.S.time;const rg=g.createRadialGradient(VW/2,VH*.5,10,VW/2,VH*.5,560);rg.addColorStop(0,'#2a3460');rg.addColorStop(1,'#05060c');g.fillStyle=rg;g.fillRect(0,0,VW,VH);
  g.fillStyle='#b88a3a';g.beginPath();g.ellipse(VW/2,VH*.56,150,210,0,0,TAU);g.fill();const gr=g.createRadialGradient(VW/2,VH*.56,10,VW/2,VH*.56,200);gr.addColorStop(0,'#cfe0ff');gr.addColorStop(1,'#3a3f9a');g.fillStyle=gr;g.beginPath();g.ellipse(VW/2,VH*.56,134,194,0,0,TAU);g.fill();
  g.save();g.globalAlpha=.6;g.filter='hue-rotate(180deg) brightness(1.2)';E.sp('b:idle-R-'+(Math.floor(t*4)%4),VW/2,VH*.56+150,1.2);g.restore();
  E.sp('b:idle-L-'+(Math.floor(t*4)%4),VW/2+360,VH-70,1.1)};
function memScene(E,m){const g=E.g,VW=E.VW,TAU=E.TAU,cx=VW/2,cy=330;const gr=g.createRadialGradient(cx,cy,20,cx,cy,380);gr.addColorStop(0,'#dfefff');gr.addColorStop(.6,'#4a5a9a');gr.addColorStop(1,'rgba(20,20,50,0)');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,380,0,TAU);g.fill();
  ghostBoy(g,cx-60,cy+150,1.5,m);g.save();g.translate(cx+70,cy+150);g.scale(1.1,1.1);g.shadowColor='#9fd0ff';g.shadowBlur=24;g.fillStyle='rgba(180,220,255,.8)';g.beginPath();g.moveTo(-26,0);g.lineTo(-18,-100);g.lineTo(18,-100);g.lineTo(26,0);g.fill();g.beginPath();g.arc(0,-118,18,0,TAU);g.fill();
  g.fillStyle='rgba(120,90,160,.9)';g.beginPath();g.arc(-16,-126,7,0,TAU);g.arc(16,-126,7,0,TAU);g.fill();g.restore()}
LUMI2E.run(H);
}
