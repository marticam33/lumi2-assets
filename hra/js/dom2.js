// LUMI 2 – Dom 2: Búdny dvor
// Tor prišiel zrkadlom na starý dvor – ešte ako živý chlapec. Stráži ho obrovské šteňa Búrka.
// Na konci ho Búrka dovedie k studni: Tor dá Mesiacu svoje teplo, aby Ela nezamrzla, a stane sa kostlivcom (LUMI2-PRIBEH-ARC).
// Úlohy (ľubovoľné poradie): píšťalka z truhly v senníku (kľúčik je na dne studne),
// veľká kosť zo strechy holubníka do misky, stará deka zo starého pelechu do Búrkovej búdy.
{
const FY=[1200,960,720,480];
const YARD=[1480,2400],BUDA=1900,BOWL=2080,WELL=1150,CHEST=700,GATE=3080,RAKE=520,HLAD=2500,MIRROR=120;
const H={
  fgHouse:[['plot',0,260],['konar',1,200],['trava',0,140]],n:2,name:'Búdny dvor',next:3,W:3200,FY,
  SEGS:[[[950,1800],[2300,2900]],[[60,3140]],[[80,880],[2450,2800]],[[2050,2800]]],
  ROOMS:[[0,950,1800,'Krtie chodby'],[0,2300,2900,'Starý pelech'],
    [1,60,900,'Stodola'],[1,900,1480,'Záhrada so studňou'],[1,1480,2400,'Psí dvor'],[1,2400,2850,'Pri holubníku'],[1,2850,3140,'Brána'],
    [2,80,880,'Senník'],[2,2450,2800,'Holubník'],[3,2050,2300,'Domček na strome'],[3,2300,2450,'Lanový most'],[3,2450,2800,'Strecha holubníka']],
  LADDERS:[{x:250,from:1,to:2},{x:2780,from:1,to:2},{x:2110,from:1,to:3,col:'#5a3a22',col2:'#7a5030'},
    {x:HLAD,from:2,to:3,off:E=>!E.S.h.ladderFixed}],
  PASS:[
    {id:'well',a:{f:1,x:WELL},b:{f:0,x:WELL},la:'↓ spustiť sa po lane do studne',lb:'↓ vyliezť po lane hore',msg:'Dno studne je suché. A vedie odtiaľto chodba!'},
    {id:'buda',a:{f:1,x:1620},b:{f:0,x:1620},la:'↓ vliezť do malej búdy',lb:'↓ hore do malej búdy',msg:'Malá búda nemá dno! Krtie chodby…'},
    {id:'drevo',a:{f:1,x:2420},b:{f:0,x:2360},la:'↓ preliezť za drevo',lb:'↓ von za drevárku',msg:'Za drevom je diera do zeme!'},
    {id:'seno',a:{f:2,x:850},b:{f:1,x:960},la:'↓ skĺznuť oknom do sena',lb:'↓ vyliezť po sene do senníka',msg:'Hups! Rovno do kopy sena.'}],
  start:{f:1,x:340},
  items:[{id:'kluc',x:1060,f:0},{id:'latka',x:330,f:2},{id:'kost',x:2740,f:3},{id:'deka',x:2830,f:0}],
  toys:[{f:0,x:1000,k:'ball',msg:'Elina loptička! Schovám ju pre ňu.'},{f:2,x:2650,k:'ribbon',msg:'Elina stužka! Ela tadiaľto naozaj prešla.'},{f:3,x:2140,k:'doll',msg:'Elina handrová bábika! Schovám ju pre ňu.'}],
  names:{kluc:'hrdzavý kľúčik',latka:'latka',kost:'veľká kosť',deka:'stará deka'},
  pickMsg:{kluc:'Hrdzavý kľúčik. Od nejakej truhly?',latka:'Pevná latka. Hodila by sa na rebrík.',kost:'Veľká kosť! Búrka by bol šťastný.',deka:'Stará deka. Voňia ako pes… a trochu ako domov.'},
  WH:1262,fgSet:['pavucina','retaze'],house:{k:'rez',fy:[965,760,495,268],x:[0,3072],sky:'#0b1226'},
  images:{memory:'img/dom2/spomienka-teplo.webp',rez:'img/dom2/rez-domu.webp',dvor:'img/dom2/dom2-dvor.webp',stodola:'img/dom2/dom2-stodola.webp',podzemie:'img/dom2/dom2-podzemie.webp',domcek:'img/dom2/dom2-domcek-na-strome.webp',
    budaV:'img/dom2/buda-velka.webp',budaM:'img/dom2/buda-mala.webp',studna:'img/dom2/studna.webp',truhla:'img/dom2/truhla-senik.webp',truhlaO:'img/dom2/truhla-senik-otvorena.webp',misa:'img/dom2/misa.webp',
    hrable:'img/dom2/hrable.webp',brana:'img/dom2/brana.webp',branaO:'img/dom2/brana-otvorena.webp',sud:'img/dom2/sud.webp',kost:'img/dom2/velka-kost.webp',deka:'img/dom2/deka.webp',
    vrana1:'img/dom2/vrana-1.webp',vrana2:'img/dom2/vrana-2.webp',vrana3:'img/dom2/vrana-3.webp'},
  intro:[[0,'Tor skočil do zrkadla – ešte ako živý chlapec.'],[1.4,'Na druhej strane bola zima, noc a starý dvor plný psích búd.'],[2.8,'Z najväčšej búdy sa ozvalo: HAF!'],[4.2,'A na plote viala Elina stužka…']],
  memory:{wait:7,lines:[[1.2,80,'Búrka… si to naozaj ty?','700 32px "Cinzel Decorative",serif'],[3.4,560,'Zrkadlový svet živým berie teplo.','600 28px "EB Garamond"'],[5.4,600,'Tor mu to svoje dal sám – aby Ela nezamrzla.','600 31px "EB Garamond"']],
    draw(E,m){drawMemoryScene(E,m)}},
  dark:(E,f)=>f===0?'rgba(4,3,8,.9)':f===2?'rgba(6,4,14,.74)':'rgba(8,10,30,.5)'
};

H.boy=E=>!E.S.h.skel;
H.init=E=>({skel:false,well:null,trans:null,crank:false,chest:false,whistle:false,bowl:false,blanket:false,ladderFixed:false,friend:false,gate:false,stash:0,rake:0,
  burka:{x:1850,face:-1,state:'roam',st:0,timer:0,ph:0,wag:0,carry:false,bone:null,sitT:0},
  barrels:[],barrelT:2,crows:[{a:0,state:'circle',x:2600,y:330,t:0},{a:Math.PI,state:'circle',x:2600,y:330,t:1.5}]});

H.onStart=E=>{setTimeout(()=>E.say('Kde to som? Je tu zima… Ela tadiaľto určite prešla.',3),400);
  setTimeout(()=>E.hint('goal','Nájdi cestu cez dvor. Bránu stráži obrovské šteňa Búrka.',8),3800);
  setTimeout(()=>E.hint('ctrl','← → chôdza · medzerník skok · ↑ ↓ rebrík · ↓ pri veciach = použiť, inde = prikrčiť sa',8),12500)};

H.goals=E=>{const h=E.S.h;
  if(!h.friend)return{title:'Upokoj šteňa Búrku',list:[[h.whistle,'píšťalka'],[h.bowl,'veľká kosť do misky'],[h.blanket,'deka do búdy']]};
  if(!h.skel)return{title:'Choď za Búrkom',list:[[h.gate,'kľúč od brány'],[false,'studňa']]};
  return{title:'Prejdi bránou',list:[[h.gate,'kľúč od brány'],[true,'studňa']]}};

// ---------- interakcie ----------
H.interact=(E,near)=>{const S=E.S,h=S.h,p=S.p,c=p.carry,bk=h.burka;
  if(near({f:2,x:CHEST},60)&&!h.chest){
    if(c==='kluc')return{label:'↓ odomknúť truhlu',act:()=>{h.chest=true;p.carry=null;h.whistle=true;E.sfx.place();E.sfx.whistle();E.say('V truhle je strieborná píšťalka na psa! Na šnúrke… ako tá moja kedysi.',3.6);E.hint('wh','S píšťalkou: pri Búrkovi stlač ↓ a zapískaj. Sadne si a chvíľu počúva.',9);check(E)}};
    return{label:'↓ truhla',act:()=>E.say('Truhla je zamknutá. Hrdzavý zámok potrebuje hrdzavý kľúčik.',3)}}
  if(near({f:1,x:WELL},40)&&!h.crank)return{label:'↓ točiť rumpálom',act:()=>{h.crank=true;E.sfx.lever();for(let i=0;i<8;i++)E.tone(500+i*30,.05,'square',.03,0,i*.1);E.say('Vedro je dole. Po lane sa dá spustiť do studne!',3)}};
  if(near({f:2,x:HLAD},40)&&!h.ladderFixed){
    if(c==='latka')return{label:'↓ opraviť rebrík latkou',act:()=>{h.ladderFixed=true;p.carry=null;E.sfx.place();E.say('Hotovo! Rebrík na strechu drží.',2.6)}};
    return{label:'↓ rebrík',act:()=>E.say('Rebríku chýbajú priečky. Keby som mal pevnú latku…',3)}}
  if(p.f===1&&Math.abs(p.x-BOWL)<55&&!h.bowl){
    if(c==='kost')return{label:'↓ dať kosť do misky',act:()=>{h.bowl=true;p.carry=null;E.sfx.place();E.sfx.bark();bk.state='toBowl';bk.st=0;E.npcSay('HAF! HAF!',bk.x,1,1.6,'#f0e6d2');E.say('Dobrú chuť, Búrka!',2.4);check(E)}};
    return{label:'↓ miska',act:()=>E.say('Obrovská prázdna miska. Búrka je asi strašne hladný.',2.8)}}
  if(p.f===1&&Math.abs(p.x-BUDA)<70){
    const calm=['sit','nap','eat','friend'].includes(bk.state)||Math.abs(bk.x-BUDA)>300;
    if(c==='deka'&&!h.blanket)return{label:'↓ dať deku do búdy',act:()=>{if(!calm){E.sfx.woof();E.say('Búrka by mi ju vytrhol a roztrhal! Najprv ho treba upokojiť alebo odlákať.',3.4);return}
      h.blanket=true;p.carry=null;E.sfx.place();E.say('Mäkká deka do búdy. Teraz sa Búrka dobre vyspí.',3);check(E)}};
    if(h.stash>0)return{label:'↓ vziať si kosti späť',act:()=>{if(!calm){E.sfx.woof();E.npcSay('Grrr… haf!',bk.x,1,1.6,'#f0e6d2');E.say('Búrka si svoje kosti stráži! Musím počkať, kým zaspí alebo odbehne.',3.2);return}
      const n=Math.min(h.stash,5-S.bones);if(n<=0){E.say('Mám všetkých päť kostí. Tie ostatné nech si Búrka nechá.',2.6);return}h.stash-=n;S.bones+=n;E.sfx.bone();E.say('Moje kosti! Pekne späť na miesto.',2.4)}};
  }
  if(h.whistle&&p.f===1&&Math.abs(p.x-bk.x)<460&&['roam','run','sniff','fetch','carry'].includes(bk.state))
    return{label:'↓ zapískať na Búrku',act:()=>whistle(E)};
  if(p.f===1&&Math.abs(p.x-GATE)<70&&!h.gate)return{label:'↓ brána',act:()=>E.say(h.friend?'Brána sa otvára…':'Brána je zamknutá na veľkú visiacu zámku. Kľúč visí… na Búrkovom obojku!',3.4)};
  if(p.f===1&&Math.abs(p.x-MIRROR)<60)return{label:'↓ zrkadlo',act:()=>E.say('Zrkadlo, ktorým som prišiel. Späť sa nevrátim, kým nenájdem Elu.',3)};
  return null};
function whistle(E){const bk=E.S.h.burka;E.sfx.whistle();E.S.p.pose={k:'kost-piska',t:.9};if(bk.carry){dropBone(E,bk)}bk.state='sit';bk.st=0;bk.face=Math.sign(E.S.p.x-bk.x)||1;
  E.npcSay('Haf?',bk.x,1,1.4,'#f0e6d2');if(!E.S.seen.sit1){E.S.seen.sit1=1;E.say('Sadni, Búrka! …On ma počúva!',2.6)}}
function check(E){const h=E.S.h;if(h.whistle&&h.bowl&&h.blanket&&!h.friend)setTimeout(()=>E.mini(()=>finale(E)),1800)}
function finale(E){const S=E.S,h=S.h,bk=h.burka,p=S.p;h.friend=true;S.cut=1;E.hint('x','',0.01);
  const T=(ms,f)=>setTimeout(f,ms);
  E.sfx.whistle();p.pose={k:'kost-piska',t:1.2};bk.state='come';bk.st=0;E.say('Búrka! Poď sem, chlapče!',2.6);
  T(2600,()=>{bk.state='sit';bk.st=0;bk.face=Math.sign(p.x-bk.x)||1;E.sfx.bark();E.npcSay('HAF!',bk.x,1,1.6,'#f0e6d2')});
  T(4200,()=>{E.say('Na obojku má mosadznú známku… je na nej napísané BÚRKA. Tú známku som vyrezal ja!',4)});
  T(8400,()=>{E.sfx.memory();E.say('Búrka bol môj pes! Ja si spomínam!',3.2)});
  T(11800,()=>{E.say('A na obojku visí kľúč od brány. Ďakujem, kamarát.',3.2);h.gate=true;E.sfx.pick();E.sfx.secret()});
  T(14500,()=>{S.cut=0;bk.state='toWell';bk.st=0;E.npcSay('Haf! Haf!',bk.x,1,1.6,'#f0e6d2');S.hint='Búrka niekam beží… k studni! Choď za ním.';S.hintT=8})}
// scéna pri studni: obeta tepla a premena na kostlivca
function wellScene(E){const S=E.S,h=S.h,bk=h.burka,p=S.p;S.cut=1;h.well={t:0};p.face=p.x<WELL?'R':'L';const T=(ms,f)=>setTimeout(f,ms);
  E.say('Búrka kňučí pri studni… Na dne niečo svieti.',3);
  T(3200,()=>{E.sfx.memory();E.say('Ela! Je tam dole v mesačnom odraze… mrzne a bledne!',3.6)});
  T(7200,()=>{h.well.moon=1;E.noise&&E.noise(1,.2,300);E.npcSay('Ktože to chce za sestrou? Živý tu nevydrží. Dám ti cestu… ale tvoje teplo si nechám ja!',WELL,1,7.2,'#cfe0ff')});
  T(14800,()=>{E.say('Vezmi si ho. Len nech Ela nezamrzne.',3)});
  T(17600,()=>{h.trans={t:0};h.well.beam=1});
  T(21600,()=>{h.skel=true;h.trans=null;h.well.beam=0;S.bones=5;E.sfx.crash&&E.sfx.crash();h.flash=1});
  T(22800,()=>{E.say('Moje ruky… sú to kosti! …To nič. Ela, idem po teba.',3.8)});
  T(27600,()=>{h.well.warm=1;bk.state='sitW';bk.face=Math.sign(p.x-bk.x)||1;E.npcSay('Hafí…',bk.x,1,1.6,'#f0e6d2');E.say('Ela sa na mňa pozrela. Už nemrzne. A Búrka si ku mne ľahol – kosti predsa miluje.',4)});
  T(32400,()=>{S.cut=0;h.well=null;bk.state='follow';bk.st=0;S.hint='Brána je otvorená! Choď doprava cez bránu. Búrka ide s tebou.';S.hintT=8})}
function dropBone(E,bk){if(!bk.bone)return;const b=bk.bone;b.held=false;b.land=false;b.vy=-200;b.vx=bk.face*-80;b.y=E.FY[1]-80;b.x=bk.x;bk.bone=null;bk.carry=false}
H.onBoneLost=(E,b)=>{const bk=E.S.h.burka;if(E.S.p.f===1&&b.x>YARD[0]-200&&b.x<YARD[1]+200&&['roam','run','sniff'].includes(bk.state)){bk.state='fetch';bk.st=0;bk.bone=b}};

// ---------- update ----------
H.update=(E,dt)=>{const S=E.S,h=S.h,p=S.p;if(h.well)h.well.t+=dt;if(h.trans)h.trans.t+=dt;if(h.flash>0)h.flash-=dt*1.5;
  if(h.gate&&!h.skel&&!h.well&&!S.cut&&p.f===1&&Math.abs(p.x-WELL)<110&&p.mode!=='climb')wellScene(E);
  updBurka(E,dt);updBarrels(E,dt);updCrows(E,dt);
  if(h.rake>0)h.rake-=dt;
  if(p.f===1&&!p.air&&Math.abs(p.x-RAKE)<16&&h.rake<=0&&E.canTouch()&&p.mode!=='climb'){h.rake=2;E.sfx.crash();E.hurt('Bum! Hrable!',RAKE-30*(p.face==='R'?1:-1))}
  if(h.gate&&h.skel&&!S.cut&&p.f===1&&p.x>GATE+20){S.cut=1;E.sfx.bark();setTimeout(()=>E.finish(),900)}
  if(S.cut)return;
  if(p.f===1&&p.x>YARD[0]-60&&p.x<YARD[1])E.hint('burka','Šteňa Búrka! Je malé, ale divoké a chce sa hrať. Keď spí, dá sa prešmyknúť.',9);
  if(p.f===1&&h.burka.state==='nap'&&Math.abs(p.x-h.burka.x)<600)E.hint('nap','Búrka zaspal! Teraz rýchlo okolo neho.',6);
  if(p.f===2&&p.x<900)E.hint('barrel','Sudy sa kotúľajú! Preskoč ich, alebo sa prikrč (↓) do jamy v podlahe.',9);
  if(p.f===3&&p.x>2300)E.hint('crow','Vrany! Keď sa prikrčíš (↓) a nehýbeš, nevšimnú si ťa.',8);
  if(p.f===0)E.hint('cellar','Krtie chodby. Tma, korene… a niečo sa tu leskne.',6);
  if(p.f===1&&Math.abs(p.x-WELL)<200&&!h.crank)E.hint('well','Stará studňa. Rumpálom sa dá spustiť vedro.',6);
  if(p.f===1&&Math.abs(p.x-RAKE)<260)E.hint('rake','Pozor, hrable na zemi! Preskoč ich.',5);
  if(p.f===2&&p.x>2440)E.hint('hlad','Rebrík na strechu je zlomený.',5);
};
function updBurka(E,dt){const S=E.S,h=S.h,bk=h.burka,p=S.p;bk.st+=dt;bk.wag+=dt*(['run','fetch','come','follow','eat'].includes(bk.state)?18:8);
  let sp=0,target=null;const onYard=p.f===1&&p.mode!=='climb';const free=['follow','toWell','sitW'].includes(bk.state),lo=free?60:YARD[0],hi=free?3140:YARD[1];
  const see=onYard&&!E.hidden()&&p.x>YARD[0]-100&&p.x<YARD[1]+100&&Math.abs(p.x-bk.x)<380&&p.inv<=0;
  switch(bk.state){
    case 'roam':sp=80;bk.timer+=dt;if(Math.random()<dt*.3)bk.face*=-1;if(bk.timer>14){bk.state='nap';bk.st=0;bk.timer=0}
      if(see&&Math.sign(p.x-bk.x)===bk.face){bk.state='run';bk.st=0;E.sfx.bark();E.npcSay(['HAF! Kto si?','HAF HAF! Hráme sa?','Hafí! Nový kamarát?'][Math.floor(Math.random()*3)],bk.x,1,1.8,'#f0e6d2')}
      if(onYard&&E.hidden()&&Math.abs(p.x-bk.x)<420&&p.x>YARD[0]-60&&p.x<YARD[1]+60&&S.bones>0){bk.state='sniff';bk.st=0;E.npcSay('Ňuch-ňuch… kto je tu?',bk.x,1,1.8,'#f0e6d2')}break;
    case 'nap':if(bk.st>7||(onYard&&Math.abs(p.x-bk.x)<70&&!E.hidden())){bk.state=bk.st>7?'roam':'run';bk.st=0;if(bk.state==='run'){E.sfx.bark();E.npcSay('Hm? HAF!',bk.x,1,1.4,'#f0e6d2')}}break;
    case 'run':target=p.x;sp=Math.min(300,180+bk.st*80);if(!see&&bk.st>.6||bk.st>4){bk.state='roam';bk.st=0}
      if(onYard&&E.hidden()&&Math.abs(p.x-bk.x)<420){bk.state='sniff';bk.st=0}break;
    case 'sniff':target=p.x;sp=220;if(!E.hidden()){bk.state='roam';bk.st=0}
      else if(Math.abs(p.x-bk.x)<50&&!h.skel){bk.state='sit';bk.st=2.5;E.sfx.woof();E.npcSay('Ňuch… voniaš povedome.',bk.x,1,1.8,'#f0e6d2');if(!S.seen.smell){S.seen.smell=1;E.say('Búrka ma ovoňal. Akoby si na niečo spomínal…',3.2)}}
      else if(Math.abs(p.x-bk.x)<50&&S.bones>0){S.bones--;const b={x:bk.x,y:E.FY[1]-80,f:1,vx:0,vy:0,t:0,held:true};S.fly.push(b);bk.bone=b;bk.carry=true;bk.state='carry';bk.st=0;E.sfx.woof();
        E.npcSay('Mňam! Kostička!',bk.x,1,1.6,'#f0e6d2');E.say('Hej! To je moja kosť! Na Búrku rozpad nefunguje – on kosti miluje!',3.6);E.assemble()}break;
    case 'fetch':{const b=bk.bone;if(!b||b.gone){bk.state='roam';bk.bone=null;break}target=b.x;sp=260;if(b.x<lo-20||b.x>hi+20){bk.state='roam';bk.bone=null;break}
      if(Math.abs(b.x-bk.x)<40&&b.land){b.held=true;bk.carry=true;bk.state='carry';bk.st=0;E.sfx.woof()}break}
    case 'carry':target=BUDA;sp=200;if(Math.abs(bk.x-BUDA)<20){if(bk.bone){bk.bone.gone=true;bk.bone=null}bk.carry=false;h.stash++;bk.state='roam';bk.st=0;bk.timer=8;E.npcSay('Do búdy s ňou!',bk.x,1,1.6,'#f0e6d2')}break;
    case 'sit':if(bk.st>6){bk.state='roam';bk.st=0}break;
    case 'toWell':target=WELL+120;sp=230;if(Math.abs(bk.x-target)<10){bk.state='sitW';bk.st=0;bk.face=-1}break;
    case 'sitW':break;
    case 'toBowl':target=BOWL+40;sp=240;if(Math.abs(bk.x-target)<10){bk.state='eat';bk.st=0;bk.face=-1}break;
    case 'eat':if(bk.st>10){bk.state='nap';bk.st=0;bk.timer=0}break;
    case 'come':target=p.x-90*(p.face==='R'?-1:1);sp=220;if(Math.abs(bk.x-target)<10)bk.face=Math.sign(p.x-bk.x)||1;break;
    case 'follow':target=p.x-130*(p.face==='R'?1:-1);sp=Math.abs(bk.x-target)>200?260:Math.abs(bk.x-target)>20?150:0;if(sp===0)bk.face=Math.sign(p.x-bk.x)||bk.face;break;
  }
  if(target!=null&&Math.abs(target-bk.x)>4)bk.face=Math.sign(target-bk.x);
  if(sp){let nx=bk.x+bk.face*sp*dt;if(target!=null&&Math.abs(target-bk.x)<sp*dt)nx=target;
    if(nx<lo+60){nx=lo+60;if(bk.state==='roam')bk.face=1}if(nx>hi-60){nx=hi-60;if(bk.state==='roam')bk.face=-1}bk.x=nx;bk.ph+=dt*sp/26}
  if(bk.bone&&bk.carry){bk.bone.x=bk.x+bk.face*70;bk.bone.y=E.FY[1]-70}
  // dotyk: Búrka skočí a olizne – kosť odletí
  if(onYard&&['run','roam'].includes(bk.state)&&!E.hidden()&&Math.abs(p.x-bk.x)<70&&p.y>E.FY[1]-90&&p.inv<=0){
    if(E.hurt('Búrka ma zvalil a olizol!',bk.x)){E.sfx.bark();E.npcSay('Hafí! Hráme sa!',bk.x,1,1.6,'#f0e6d2')}}
}
function updBarrels(E,dt){const S=E.S,h=S.h,p=S.p;
  if(p.f===2&&p.x<900){h.barrelT-=dt;if(h.barrelT<=0){h.barrelT=4.2;h.barrels.push({x:860,r:0});E.sfx.roll()}}
  for(const b of h.barrels){b.x-=220*dt;b.r-=220*dt/26;
    if(p.f===2&&!E.hidden()&&p.mode!=='climb'&&Math.abs(p.x-b.x)<34&&p.y>E.FY[2]-40)E.hurt('Bum! Sud ma zvalil!',b.x+40)}
  h.barrels=h.barrels.filter(b=>b.x>100)}
function updCrows(E,dt){const S=E.S,h=S.h,p=S.p;const onRoof=p.f===3&&p.x>2300&&p.mode!=='climb';
  for(const c of h.crows){c.t+=dt;
    if(c.state==='circle'){c.a+=dt*1.4;c.x=2625+Math.cos(c.a)*150;c.y=300+Math.sin(c.a*2)*30;
      if(onRoof&&c.t>3.2&&!E.hidden()){c.state='dive';c.t=0;c.sx=c.x;c.sy=c.y;c.tx=p.x;c.ty=p.y-70;E.sfx.caw()}}
    else if(c.state==='dive'){const k=Math.min(1,c.t/.8);c.x=c.sx+(c.tx-c.sx)*k;c.y=c.sy+(c.ty-c.sy)*k*k;
      if(onRoof&&!E.hidden()&&Math.hypot(p.x-c.x,p.y-70-c.y)<44){E.hurt('Krá! Vrana ma klofla!',c.x);c.state='up';c.t=0}
      if(k>=1){c.state='up';c.t=0;if(E.hidden()&&onRoof&&!S.seen.crowpile){S.seen.crowpile=1;E.npcSay('Krá? Kam sa stratil?',c.x,3,1.8,'#d8d8e8')}}}
    else if(c.state==='up'){c.y-=200*dt;c.x+=(2625-c.x)*dt;if(c.t>1){c.state='circle';c.t=-rndDelay()}}}}
const rndDelay=()=>Math.random()*2;

// ---------- kreslenie ----------
H.buildBG=(E,b)=>{const W=3200,TAU=E.TAU,rnd=E.rnd;
  const sky=b.createLinearGradient(0,0,0,FY[1]);sky.addColorStop(0,'#070a24');sky.addColorStop(1,'#1f2350');b.fillStyle=sky;b.fillRect(0,0,W,FY[1]+24);
  b.fillStyle='#fff6d8';for(let i=0;i<220;i++){b.globalAlpha=rnd(.2,.85);b.fillRect(rnd(0,W),rnd(0,FY[1]-160),2,2)}b.globalAlpha=1;
  b.fillStyle='#f4ecc8';b.shadowColor='#f4ecc8';b.shadowBlur=50;b.beginPath();b.arc(1300,140,44,0,TAU);b.fill();b.shadowBlur=0;
  // vzdialené kopce a dom
  b.fillStyle='#141633';b.beginPath();b.moveTo(0,FY[1]);for(let x=0;x<=W;x+=50)b.lineTo(x,FY[1]-150-Math.sin(x/260)*50-Math.sin(x/90)*12);b.lineTo(W,FY[1]);b.fill();
  b.fillStyle='#0f1028';b.beginPath();b.moveTo(1150,FY[1]-110);b.lineTo(1150,FY[1]-230);b.lineTo(1250,FY[1]-300);b.lineTo(1350,FY[1]-230);b.lineTo(1350,FY[1]-110);b.fill();
  b.fillStyle='#ffd27a';b.globalAlpha=.6;b.fillRect(1180,FY[1]-210,18,18);b.globalAlpha=1;
  if(E.IMG.dvor){const im=E.IMG.dvor,h2=FY[1]+30,w2=im.naturalWidth/im.naturalHeight*h2;for(let x=880,i=0;x<W;x+=w2,i++){b.save();if(i%2){b.translate(x+w2,0);b.scale(-1,1);b.drawImage(im,0,0,w2,h2)}else b.drawImage(im,x,0,w2,h2);b.restore()}b.fillStyle='rgba(6,8,24,.35)';b.fillRect(880,0,W-880,h2)}
  // zem a krtie chodby
  b.fillStyle='#22170f';b.fillRect(0,FY[1]+10,W,1230-FY[1]);
  b.fillStyle='rgba(255,220,170,.04)';for(let i=0;i<300;i++)b.fillRect(rnd(0,W),rnd(FY[1]+30,1230),rnd(4,14),3);
  for(const [a,c] of H.SEGS[0]){b.fillStyle='#0e0a07';b.beginPath();b.roundRect(a-40,FY[0]-200,c-a+80,200+24,60);b.fill();if(E.IMG.podzemie){b.save();b.clip();cover(b,E.IMG.podzemie,a-40,FY[0]-200,c-a+80,224,.8);b.fillStyle='rgba(0,0,0,.2)';b.fillRect(a-40,FY[0]-200,c-a+80,224);b.restore()}
    b.strokeStyle='#3a2a1a';b.lineWidth=3;for(let x=a;x<c;x+=70){b.beginPath();b.moveTo(x,FY[0]-196);b.quadraticCurveTo(x+10,FY[0]-150,x-6,FY[0]-110-((x*7)%40));b.stroke()}
    for(let i=0;i<10;i++){const x=a+rnd(0,c-a),y=FY[0]-rnd(10,30);b.fillStyle='#7fd0c0';b.globalAlpha=.5;b.beginPath();b.arc(x,y,5,Math.PI,0);b.fill();b.globalAlpha=1}}
  // šachta studne a búdy dolu
  b.fillStyle='#0e0a07';b.fillRect(WELL-34,FY[1],68,FY[0]-FY[1]-180);b.fillStyle='#3a342e';for(let y=FY[1];y<FY[0]-190;y+=24){b.fillRect(WELL-40,y,8,20);b.fillRect(WELL+32,y,8,20)}
  b.fillStyle='#0e0a07';b.fillRect(1600,FY[1],40,FY[0]-FY[1]-180);b.fillRect(2345,FY[1],40,FY[0]-FY[1]-180);
  // starý pelech: slamený pelech
  b.fillStyle='#8a6a2a';b.beginPath();b.ellipse(2800,FY[0]-6,90,18,0,0,TAU);b.fill();b.fillStyle='#a8843a';for(let i=0;i<30;i++){b.fillRect(2720+rnd(0,160),FY[0]-16+rnd(0,12),rnd(8,20),2)}
  // stodola
  {const a=60,c=900,top=FY[2]-216;b.fillStyle='#3a1c16';b.fillRect(a,top,c-a,FY[1]-top);const SI=E.IMG.stodola;if(SI){cover(b,SI,a,top,c-a,FY[1]-top,.7);b.fillStyle='rgba(10,5,3,.3)';b.fillRect(a,top,c-a,FY[1]-top)}else{b.fillStyle='rgba(0,0,0,.18)';for(let x=a;x<c;x+=34)b.fillRect(x,top,3,FY[1]-top);
    }b.fillStyle='#2a120e';b.beginPath();b.moveTo(a-40,top+4);b.lineTo((a+c)/2,top-150);b.lineTo(c+40,top+4);b.fill();
    b.fillStyle='#160806';b.beginPath();b.moveTo(a,top);b.lineTo((a+c)/2,top-120);b.lineTo(c,top);b.fill();
    b.strokeStyle='#4a2a1a';b.lineWidth=12;b.beginPath();b.moveTo(a,top);b.lineTo((a+c)/2,top-120);b.lineTo(c,top);b.stroke();
    // okno senníka
    b.fillStyle='#1f2a5a';b.fillRect(800,FY[2]-160,60,80);b.strokeStyle='#4a2a1a';b.lineWidth=5;b.strokeRect(800,FY[2]-160,60,80);
    // balíky sena
    if(!SI)for(const [x,f,w] of [[420,1,90],[520,1,70],[460,2,110],[600,2,80],[230,2,70],[760,1,80]]){b.fillStyle='#b08a3a';b.fillRect(x-w/2,FY[f]-56,w,56);b.fillStyle='#8a6a2a';for(let y=FY[f]-50;y<FY[f];y+=10)b.fillRect(x-w/2,y,w,2);b.fillStyle='#6a4a1a';b.fillRect(x-w/2+10,FY[f]-56,4,56);b.fillRect(x+w/2-14,FY[f]-56,4,56)}
    // náradie na stene
    if(!SI){b.strokeStyle='#888';b.lineWidth=4;b.beginPath();b.moveTo(650,FY[1]-180);b.lineTo(650,FY[1]-90);b.moveTo(700,FY[1]-180);b.lineTo(700,FY[1]-80);b.stroke()}
    // kopa sena pred stodolou
    b.fillStyle='#b08a3a';b.beginPath();b.ellipse(960,FY[1],70,40,0,Math.PI,0);b.fill()}
  // záhrada
  for(let x=1260;x<1460;x+=40){b.fillStyle='#2a3a1a';b.beginPath();b.ellipse(x,FY[1]-8,16,10,0,0,TAU);b.fill()}
  if(E.IMG.studna)E.pic('studna',WELL,FY[1]+6,230,false,b);else{const x=WELL,bot=FY[1];b.fillStyle='#5a544e';b.beginPath();b.roundRect(x-60,bot-70,120,70,8);b.fill();b.fillStyle='#6a645e';for(let y=bot-66;y<bot;y+=16)for(let i=0;i<5;i++)b.fillRect(x-56+i*24+((y/16)%2?0:10),y,20,12);
    b.fillStyle='#4a2c18';b.fillRect(x-56,bot-190,8,120);b.fillRect(x+48,bot-190,8,120);b.fillStyle='#3a1c10';b.beginPath();b.moveTo(x-80,bot-180);b.lineTo(x,bot-230);b.lineTo(x+80,bot-180);b.fill();
    b.fillStyle='#6b4628';b.fillRect(x-48,bot-150,96,10)}
  // nízky plot psieho dvora
  b.fillStyle='#4a3424';for(let x=1440;x<2430;x+=30){b.fillRect(x,FY[1]-70,10,70)}b.fillRect(1440,FY[1]-60,990,6);b.fillRect(1440,FY[1]-30,990,6);
  b.fillStyle='#4a3424';for(let x=2860;x<3150;x+=30)b.fillRect(x,FY[1]-110,12,110);b.fillRect(2850,FY[1]-96,300,8);b.fillRect(2850,FY[1]-46,300,8);
  // malé búdy
  if(E.IMG.budaM){E.pic('budaM',1620,FY[1]+4,130,false,b);E.pic('budaM',2290,FY[1]+4,120,true,b)}else for(const [x,col] of [[1620,'#6a6a70'],[2290,'#5a4a3a']]){const bot=FY[1];b.fillStyle=col;b.fillRect(x-45,bot-70,90,70);b.fillStyle='#2a1a12';b.beginPath();b.moveTo(x-58,bot-66);b.lineTo(x,bot-110);b.lineTo(x+58,bot-66);b.fill();b.fillStyle='#0c0806';b.beginPath();b.arc(x,bot-26,20,Math.PI,0);b.fillRect(x-20,bot-26,40,26);b.fill()}
  // veľká Búrkova búda
  if(E.IMG.budaV){const x=BUDA,bot=FY[1];E.pic('budaV',x,bot+6,270,false,b);b.fillStyle='#d9b070';b.fillRect(x-44,bot-200,88,26);b.fillStyle='#3a1610';b.font='700 21px "EB Garamond"';b.textAlign='center';b.fillText('BÚRKA',x,bot-181)}else{const x=BUDA,bot=FY[1];b.fillStyle='#8a2a22';b.fillRect(x-110,bot-150,220,150);b.fillStyle='rgba(0,0,0,.18)';for(let xx=x-110;xx<x+110;xx+=22)b.fillRect(xx,bot-150,3,150);
    b.fillStyle='#3a1610';b.beginPath();b.moveTo(x-135,bot-140);b.lineTo(x,bot-230);b.lineTo(x+135,bot-140);b.fill();
    b.fillStyle='#0c0806';b.beginPath();b.arc(x,bot-64,46,Math.PI,0);b.fill();b.fillRect(x-46,bot-64,92,64);
    b.fillStyle='#d9b070';b.fillRect(x-44,bot-200,88,26);b.fillStyle='#3a1610';b.font='700 21px "EB Garamond"';b.textAlign='center';b.fillText('BÚRKA',x,bot-181)}
  // strom a domček na strome
  {const x=2130;b.fillStyle='#2e1e12';b.beginPath();b.moveTo(x-40,FY[1]);b.lineTo(x-26,FY[3]-40);b.lineTo(x+26,FY[3]-40);b.lineTo(x+40,FY[1]);b.fill();
    b.fillStyle='#122014';for(const [dx,dy,r] of [[0,-300,170],[-140,-250,120],[150,-260,130],[-60,-380,130],[90,-390,120]]){b.beginPath();b.arc(x+dx,FY[3]+dy+120,r,0,TAU);b.fill()}
    b.fillStyle='#4a3020';b.fillRect(2050,FY[3]-170,250,170);if(E.IMG.domcek){cover(b,E.IMG.domcek,2050,FY[3]-170,250,170,.6);b.fillStyle='rgba(10,6,4,.25)';b.fillRect(2050,FY[3]-170,250,170)}b.fillStyle='rgba(0,0,0,.2)';for(let xx=2050;xx<2300;xx+=25)b.fillRect(xx,FY[3]-170,3,170);
    b.fillStyle='#2a1810';b.beginPath();b.moveTo(2030,FY[3]-160);b.lineTo(2175,FY[3]-250);b.lineTo(2320,FY[3]-160);b.fill();
    if(!E.IMG.domcek){b.fillStyle='#1f2a5a';b.beginPath();b.arc(2240,FY[3]-110,22,0,TAU);b.fill();
    b.fillStyle='#e8dcc0';b.fillRect(2080,FY[3]-130,30,24);b.fillRect(2120,FY[3]-120,24,30)}}
  // lanový most
  {b.strokeStyle='#a88a5a';b.lineWidth=3;b.beginPath();b.moveTo(2300,FY[3]-60);b.quadraticCurveTo(2375,FY[3]-30,2450,FY[3]-60);b.stroke()}
  // holubník
  {const a=2450,c=2800;b.fillStyle='#4a3a2a';b.fillRect(a,FY[3],c-a,FY[1]-FY[3]);b.fillStyle='rgba(0,0,0,.2)';for(let x=a;x<c;x+=28)b.fillRect(x,FY[3],3,FY[1]-FY[3]);
    for(let i=0;i<5;i++){b.fillStyle='#0c0806';b.beginPath();b.arc(a+40+i*65,FY[2]-150,12,Math.PI,0);b.fill();b.fillRect(a+28+i*65,FY[2]-150,24,12);b.fillStyle='#6a5a4a';b.fillRect(a+24+i*65,FY[2]-138,32,4)}
    b.fillStyle='#e8e4dc';for(let i=0;i<6;i++){b.beginPath();b.ellipse(a+60+i*48,FY[2]-60-((i*37)%30),9,6,0,0,TAU);b.fill()}
    b.fillStyle='#3a2a1a';b.fillRect(a-10,FY[3]-30,c-a+20,8);for(let x=a;x<c;x+=30)b.fillRect(x,FY[3]-30,5,30);
    b.fillStyle='#5a4030';b.fillRect(2580,FY[3]-120,80,90);b.fillStyle='#2a1810';b.beginPath();b.moveTo(2565,FY[3]-115);b.lineTo(2620,FY[3]-160);b.lineTo(2675,FY[3]-115);b.fill()}
  // drevárka
  {const x=2420,bot=FY[1];b.fillStyle='#5a3a22';for(let r=0;r<4;r++)for(let i=0;i<4-r;i++){b.beginPath();b.arc(x-45+i*28+r*14,bot-14-r*26,13,0,TAU);b.fill();b.fillStyle='#8a6040';b.beginPath();b.arc(x-45+i*28+r*14,bot-14-r*26,7,0,TAU);b.fill();b.fillStyle='#5a3a22'}}
  // podlahy
  for(let f=0;f<4;f++)for(const [a,c] of H.SEGS[f]){const y=FY[f];
    if(f===1){b.fillStyle='#2a3a1e';b.fillRect(a-60,y,c-a+120,14);b.fillStyle='#3a5a2a';for(let x=a;x<c;x+=7)b.fillRect(x,y-4-((x*13)%6),2,6);continue}
    b.fillStyle=f===0?'#3a2a1a':'#5b3c27';b.fillRect(a-20,y,c-a+40,f===0?16:SLAB_);if(f!==0){b.fillStyle='#6b4a30';b.fillRect(a-20,y,c-a+40,5)}}
  b.fillStyle='#160806';b.fillRect(40,FY[2]-216,20,FY[1]-FY[2]+216)};
const SLAB_=24;
function cover(b,im,x,y,w,h,ay=.5){const s=Math.max(w/im.naturalWidth,h/im.naturalHeight),sw=w/s,sh=h/s;b.drawImage(im,(im.naturalWidth-sw)/2,(im.naturalHeight-sh)*ay,sw,sh,x,y,w,h)}
function burkaDraw(E,bk){const g=E.g,TAU=E.TAU,x=bk.x,y=E.FY[1],st=bk.state;
  const moving=['roam','run','sniff','fetch','carry','toBowl','come','follow','toWell'].includes(st)&&!(st==='follow'&&Math.abs(E.S.p.x-130*(E.S.p.face==='R'?1:-1)-x)<20);
  const sw=moving?Math.sin(bk.ph):0,bob=moving?-Math.abs(Math.sin(bk.ph))*5:0;
  g.save();g.translate(x,y);if(bk.face<0)g.scale(-1,1);
  if(E.pic('burka',0,0,95)){g.restore();return}
  {let k;const fast=['run','fetch','carry'].includes(st);
    if(st==='nap')k='burka-spi-'+(1+Math.floor(E.S.time*.8)%2);else if(st==='eat')k='burka-kost';else if(st==='sit'||st==='friend'||st==='sitW')k='burka-sedi';
    else if(st==='sniff')k='burka-ovoniava';else if(st==='run'&&bk.st<.35)k='burka-skok';
    else if(moving)k=(fast?'burka-bezi-':'burka-chodi-')+(1+Math.floor(bk.ph/(2*Math.PI)*8)%8);else k='burka-chodi-1';
    if(sprDraw(g,'burka',k,0,0,false,CHAR_K*.55)){if(bk.carry)E.drawBone(fast?51:47,fast?-48:-53,.6,false);g.restore();
      if(st==='nap'){g.fillStyle='#e9dcc0';g.font='600 26px "EB Garamond"';g.textAlign='center';const q=(E.S.time*.7)%1;g.globalAlpha=1-q;g.fillText('z',x+(bk.face>0?60:-60)+q*20,y-90-q*40);g.fillText('Z',x+(bk.face>0?80:-80)+q*30,y-120-q*50);g.globalAlpha=1}
      if(st==='eat'){g.fillStyle='#e9dcc0';g.font='600 21px "EB Garamond"';g.textAlign='center';g.fillText('mňam mňam',x,y-130)}
      if(st==='sit'){g.fillStyle='#ffe08a';g.font='600 26px "EB Garamond"';g.textAlign='center';g.fillText('♪',x+(bk.face>0?40:-40),y-220-Math.sin(E.S.time*5)*4)}
      return}}
  const fur='#c8c8cc',fur2='#a8a8b0',white='#f2f0ea';
  if(st==='nap'){ // leží stočený
    g.fillStyle=fur2;g.beginPath();g.ellipse(0,-34,95,36,0,0,TAU);g.fill();g.fillStyle=fur;g.beginPath();g.ellipse(-10,-40,85,30,0,0,TAU);g.fill();
    g.fillStyle=fur;g.beginPath();g.arc(70,-34,30,0,TAU);g.fill();g.fillStyle=fur2;g.beginPath();g.ellipse(60,-58,12,22,-.6,0,TAU);g.fill();
    g.fillStyle='#222';g.fillRect(78,-40,12,2);g.beginPath();g.arc(98,-30,6,0,TAU);g.fill();
    g.fillStyle='#c0392b';g.fillRect(40,-50,10,30);
    g.restore();g.fillStyle='#e9dcc0';g.font='600 26px "EB Garamond"';g.textAlign='center';const k=(E.S.time*.7)%1;g.globalAlpha=1-k;g.fillText('z',x+(bk.face>0?60:-60)+k*20,y-90-k*40);g.fillText('Z',x+(bk.face>0?80:-80)+k*30,y-120-k*50);g.globalAlpha=1;return}
  g.translate(0,bob);
  const sit=st==='sit'||st==='friend'||(st==='come'&&false);
  // chvost
  g.save();g.translate(-80,sit?-40:-92);g.rotate(-.6+Math.sin(bk.wag)*.5);g.fillStyle=fur;g.beginPath();g.ellipse(-20,-10,30,12,-.5,0,TAU);g.fill();g.restore();
  // nohy
  const leg=(lx,a,c)=>{g.save();g.translate(lx,-60);g.rotate(a);g.fillStyle=c;g.beginPath();g.roundRect(-11,0,22,52,8);g.fill();g.fillStyle=white;g.beginPath();g.ellipse(2,54,16,9,0,0,TAU);g.fill();g.restore()};
  if(sit){leg(-50,0,fur2);leg(40,0,fur);leg(56,0,fur)}else{leg(-58,sw*.5,fur2);leg(-38,-sw*.5,fur);leg(42,-sw*.5,fur2);leg(62,sw*.5,fur)}
  // telo
  g.fillStyle=fur;g.beginPath();if(sit){g.ellipse(-10,-80,62,52,-.5,0,TAU)}else g.ellipse(0,-92,90,46,0,0,TAU);g.fill();
  g.fillStyle=white;g.beginPath();if(sit)g.ellipse(18,-84,30,40,-.3,0,TAU);else g.ellipse(20,-74,56,22,0,0,TAU);g.fill();
  g.fillStyle=fur2;for(let i=0;i<7;i++){g.beginPath();g.arc(-60+i*18,(sit?-120:-130)+Math.sin(i)*4,10,0,TAU);g.fill()}
  // hlava
  const down=st==='sniff'||st==='eat'||(st==='fetch'&&bk.st>.2&&Math.abs((bk.bone?bk.bone.x:0)-x)<90);
  const hx=sit?48:78,hy=sit?-150:down?-70:-130;
  g.fillStyle='#c0392b';g.save();g.translate(hx-20,hy+26);g.rotate(sit?.3:0);g.fillRect(-10,-6,26,12);g.restore();
  g.fillStyle='#e8c25a';g.beginPath();g.arc(hx-8,hy+40,7,0,TAU);g.fill();
  g.fillStyle=fur;g.beginPath();g.arc(hx,hy,36,0,TAU);g.fill();
  g.fillStyle=white;g.beginPath();g.ellipse(hx+26,hy+10,22,16,0,0,TAU);g.fill();
  g.fillStyle='#1a1a1a';g.beginPath();g.ellipse(hx+44,hy+4,9,7,0,0,TAU);g.fill();
  g.fillStyle='#2a1a12';g.beginPath();g.arc(hx+14,hy-8,5,0,TAU);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(hx+16,hy-10,1.8,0,TAU);g.fill();
  if(['run','fetch','come','follow','sit'].includes(st)&&!bk.carry){g.fillStyle='#e8708a';g.beginPath();g.ellipse(hx+30,hy+28,7,12,.2,0,TAU);g.fill()}
  g.fillStyle=fur2;g.beginPath();g.ellipse(hx-18,hy-22,11,24,-.9+Math.sin(bk.wag*.5)*.1,0,TAU);g.fill(); // ovisnuté ucho
  g.beginPath();g.moveTo(hx+2,hy-28);g.lineTo(hx+10,hy-62);g.lineTo(hx+22,hy-26);g.fill(); // stojace ucho
  g.restore();
  if(st==='eat'){g.fillStyle='#e9dcc0';g.font='600 21px "EB Garamond"';g.textAlign='center';g.fillText('mňam mňam',x,y-150)}
  if(st==='sit'){g.fillStyle='#ffe08a';g.font='600 26px "EB Garamond"';g.textAlign='center';g.fillText('♪',x+(bk.face>0?40:-40),y-200-Math.sin(E.S.time*5)*4)}}
H.drawBack=E=>{const g=E.g,S=E.S,h=S.h,TAU=E.TAU;
  // zrkadlo v stodole
  {const x=MIRROR,bot=FY[1];if(!E.pic('_zrkadlo',x,bot+2,200)){g.fillStyle='#b88a3a';g.beginPath();g.ellipse(x,bot-100,46,86,0,0,TAU);g.fill();const gr=g.createRadialGradient(x,bot-100,4,x,bot-100,80);gr.addColorStop(0,'#cfe0ff');gr.addColorStop(1,'#3a3f9a');g.fillStyle=gr;g.beginPath();g.ellipse(x,bot-100,36,76,0,0,TAU);g.fill();
    g.save();g.translate(x,bot-100);g.rotate(S.time*.6);g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=2;g.beginPath();g.ellipse(0,0,24,52,0,0,4);g.stroke();g.restore()}}
  // truhla
  {if(E.pic(h.chest?'truhlaO':'truhla',CHEST,FY[2]+4,h.chest?120:105)){}else{const r=E.PI&&PROPS[h.chest?'trunk-attic':'chest-closed-lg'];if(r)E.prop(h.chest?'trunk-attic':'chest-closed-lg',CHEST,2,1.1)}}
  // rumpál a vedro
  if(!E.IMG.rez||h.crank){const x=WELL,bot=FY[1];g.save();g.translate(x+56,bot-145);g.rotate(h.crank?1.2:0);g.fillStyle='#888';g.fillRect(-3,-3,30,6);g.fillRect(24,-3,6,20);g.restore();
    g.strokeStyle='#a88a5a';g.lineWidth=2;g.beginPath();g.moveTo(x,bot-145);g.lineTo(x,h.crank?bot-20:bot-110);g.stroke();if(!h.crank){g.fillStyle='#6b4628';g.fillRect(x-12,bot-110,24,22)}}
  // hrable
  {const x=RAKE,y=FY[1];g.save();g.translate(x,y-4);if(h.rake>1.4){g.rotate(-1.2)}if(E.IMG.hrable){const im=E.IMG.hrable,w=90,hh=im.naturalHeight/im.naturalWidth*w;g.drawImage(im,-50,-hh+8,w,hh)}else{g.fillStyle='#7a5030';g.fillRect(-50,-3,70,5);g.fillStyle='#999';g.fillRect(20,-10,6,16);for(let i=0;i<5;i++)g.fillRect(20,-12+i*5,12,2)}g.restore()}
  // miska
  {const x=BOWL,y=FY[1];if(E.pic('misa',x,y+4,46)){}else{g.fillStyle='#8a8a92';g.beginPath();g.ellipse(x,y-14,40,14,0,0,TAU);g.fill();g.fillStyle='#6a6a72';g.fillRect(x-40,y-14,80,12);g.beginPath();g.ellipse(x,y-2,40,8,0,0,TAU);g.fill()}
    if(h.bowl&&h.burka.state!=='nap'||h.bowl&&h.burka.st<4)E.drawBone(x,y-26,1.2,false)}
  // deka v búde a ukradnuté kosti
  if(h.blanket){g.fillStyle='#c86a3a';g.beginPath();g.ellipse(BUDA,FY[1]-8,44,10,0,0,TAU);g.fill();g.fillStyle='#e8b04a';g.fillRect(BUDA-30,FY[1]-14,16,8);g.fillRect(BUDA+4,FY[1]-12,16,6)}
  for(let i=0;i<h.stash;i++)E.drawBone(BUDA-60+i*14,FY[1]-12-((i%2)*8),.7,false);
  // brána
  if(E.IMG.brana){E.pic(h.gate?'branaO':'brana',GATE,FY[1]+4,170);if(h.gate){g.fillStyle='rgba(255,230,160,.15)';g.fillRect(GATE-56,FY[1]-150,100,150)}}else{const x=GATE,bot=FY[1];g.fillStyle='#5a3a22';g.fillRect(x-70,bot-150,14,150);g.fillRect(x+56,bot-150,14,150);
    if(!h.gate){g.fillStyle='#6b4628';for(let i=0;i<5;i++)g.fillRect(x-56+i*24,bot-130,18,130);g.fillRect(x-56,bot-110,112,10);g.fillRect(x-56,bot-40,112,10);g.fillStyle='#d9ad45';g.beginPath();g.roundRect(x-12,bot-84,24,22,4);g.fill();g.strokeStyle='#d9ad45';g.lineWidth=4;g.beginPath();g.arc(x,bot-84,8,Math.PI,0);g.stroke()}
    else{g.fillStyle='#6b4628';g.save();g.translate(x+56,bot);g.scale(.25,1);for(let i=0;i<5;i++)g.fillRect(-112+i*24,-130,18,130);g.restore();g.fillStyle='rgba(255,230,160,.2)';g.fillRect(x-56,bot-150,100,150)}}
  // sudy v senníku
  for(const b of h.barrels){g.save();g.translate(b.x,FY[2]-26);g.rotate(b.r);if(E.IMG.sud){g.drawImage(E.IMG.sud,-32,-27,64,54)}else{g.fillStyle='#7a4a24';g.beginPath();g.arc(0,0,26,0,TAU);g.fill();g.strokeStyle='#3a2414';g.lineWidth=4;g.beginPath();g.arc(0,0,20,0,TAU);g.stroke();g.beginPath();g.moveTo(-20,0);g.lineTo(20,0);g.stroke()}g.restore()}
};
// Tor ako živý chlapec (do premeny pri studni), potom kostlivec z enginu
function boyDraw(E,p,x,y,face){const g=E.g;let k='tor-stoji-'+(1+Math.floor(E.S.time*4*nfr('boy','tor-stoji-')/6)%nfr('boy','tor-stoji-'));
  if(p.mode==='climb'){const n=nfr('boy','tor-rebrik-'),ph=p.anim*9;k='tor-rebrik-'+(1+Math.floor(ph)%n);SPRB.f=ph%1;SPRB.n=n}else if(p.mode==='jump')k='tor-skok-'+(p.vy<-300?2:p.vy<0?3:p.vy<300?4:5);
  else if(p.mode==='walk'){const b=p.carry?'tor-nesenie-':'tor-chodza-',n=nfr('boy',b),ph=(p.wd||0)/16*n/8;k=b+(1+Math.floor(ph)%n);SPRB.f=ph%1;SPRB.n=n}else if(p.mode==='pile')k='tor-plizenie-1';
  else if(p.mode==='dead')k='tor-zasah-3';else if(p.inv>.5)k='tor-zasah-1';else if(E.S.h.well&&!E.S.h.skel&&E.S.h.well.moon)k='tor-strach-1';
  if(!sprDraw(g,'boy',k,x,y+2,face==='L'))E.sp('b:idle-'+face+'-0',x,y)}
H.drawPlayer=E=>{const S=E.S,h=S.h,p=S.p,g=E.g;if(h.skel)return false;
  if(h.trans&&sprReady('premena')){const i=Math.min(7,Math.floor(h.trans.t/.5));g.save();if(i>=2&&i<=5){g.shadowColor='#bcd4ff';g.shadowBlur=40}sprDraw(g,'premena','tor-premena-'+(i+1),p.x,p.y,p.face==='L');g.restore();return true}
  g.save();if(p.inv>0)g.globalAlpha=.5+.4*Math.sin(S.time*30);boyDraw(E,p,p.x,p.y,p.face);g.restore();
  if(p.carry&&p.mode!=='climb'&&H.drawItem){g.save();g.shadowColor='#ffe3a3';g.shadowBlur=14;H.drawItem(E,p.carry,p.x+(p.face==='R'?22:-22),p.y-80,1.1);g.restore()}
  return true};
// studňa pri obete: Ela v odraze, mesačný lúč, záblesk
function drawWell(E){const g=E.g,S=E.S,h=S.h,w=h.well;if(!w&&!(h.flash>0))return;const x=WELL,bot=FY[1],TAU=E.TAU;
  if(w){const a=Math.min(1,w.t/2);g.save();g.globalAlpha=a*.9;const gr=g.createRadialGradient(x,bot-210,6,x,bot-210,90);gr.addColorStop(0,w.warm?'#ffe6b0':'#dfeaff');gr.addColorStop(1,'rgba(120,150,220,0)');g.fillStyle=gr;g.beginPath();g.arc(x,bot-210,90,0,TAU);g.fill();
    g.strokeStyle=w.warm?'rgba(255,220,150,.8)':'rgba(200,220,255,.8)';g.lineWidth=3;g.beginPath();g.ellipse(x,bot-210,46,58,0,0,TAU);g.stroke();g.beginPath();g.ellipse(x,bot-210,46,58,0,0,TAU);g.clip();
    const shiver=w.warm?0:Math.sin(S.time*40)*1.5;if(typeof elaDraw2==='function')elaDraw2(g,null,x+shiver,bot-150,'R',S.time,w.warm?.95:.6);
    if(!w.warm){g.fillStyle='rgba(220,235,255,.35)';g.fillRect(x-50,bot-270,100,120)}g.restore();
    if(w.beam){g.save();g.globalAlpha=.35+.2*Math.sin(S.time*8);g.fillStyle='#cfe0ff';g.beginPath();g.moveTo(1300,0);g.lineTo(S.p.x-40,S.p.y);g.lineTo(S.p.x+40,S.p.y);g.fill();g.restore()}}
  if(h.flash>0){g.save();g.globalAlpha=Math.min(1,h.flash);g.fillStyle='#eef4ff';g.fillRect((S.cam||0)-50,(S.camY||0)-50,4000,3000);g.restore()}}
H.drawActors=(E,layer)=>{if(layer==='back')burkaDraw(E,E.S.h.burka);else for(const c of E.S.h.crows)crowDraw(E,c)};
function crowDraw(E,c){const g=E.g;g.save();g.translate(c.x,c.y);const dir=c.state==='dive'?Math.sign(c.tx-c.sx)||1:Math.cos(c.a+Math.PI/2)>0?1:-1;g.scale(dir,1);
  {const fr=c.state==='dive'?'vrana2':['vrana1','vrana3','vrana2','vrana3'][Math.floor(E.S.time*10+c.x)%4],im=E.IMG[fr];if(im){const w=70,hh=im.naturalHeight/im.naturalWidth*w;g.drawImage(im,-w/2,-hh/2,w,hh);g.restore();return}}
  const fl=Math.sin(E.S.time*(c.state==='dive'?6:14))*.8;g.fillStyle='#14141c';g.beginPath();g.ellipse(0,0,18,10,0,0,E.TAU);g.fill();g.beginPath();g.arc(16,-6,8,0,E.TAU);g.fill();
  g.fillStyle='#e8a030';g.beginPath();g.moveTo(22,-8);g.lineTo(32,-5);g.lineTo(22,-3);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(18,-8,2,0,E.TAU);g.fill();
  g.fillStyle='#22222c';g.save();g.rotate(-fl);g.beginPath();g.moveTo(-4,-2);g.lineTo(-24,-22);g.lineTo(6,-4);g.fill();g.restore();g.restore()}
H.drawItem=(E,id,x,y,s=1)=>{const g=E.g,TAU=E.TAU;g.save();g.translate(x,y);g.scale(s,s);
  if(id==='kluc'){g.strokeStyle='#a0602a';g.fillStyle='#a0602a';g.lineWidth=4;g.beginPath();g.arc(-10,0,7,0,TAU);g.stroke();g.fillRect(-3,-2,22,4);g.fillRect(13,0,4,8);g.fillRect(7,0,4,6)}
  else if(id==='latka'){g.rotate(-.3);g.fillStyle='#b8844a';g.fillRect(-26,-4,52,8);g.fillStyle='#8a5a2a';g.fillRect(-26,-4,52,2)}
  else if(id==='kost'&&E.IMG.kost){const im=E.IMG.kost;g.rotate(-.2);g.drawImage(im,-30,-17,60,35)}
  else if(id==='deka'&&E.IMG.deka){const im=E.IMG.deka;g.drawImage(im,-26,-22,52,43)}
  else if(id==='kost'){g.rotate(-.3);g.fillStyle='#f4ecd6';g.fillRect(-22,-6,44,12);for(const [a,b] of [[-24,-7],[-24,7],[24,-7],[24,7]]){g.beginPath();g.arc(a,b,9,0,TAU);g.fill()}}
  else if(id==='deka'){g.fillStyle='#c86a3a';g.beginPath();g.roundRect(-22,-14,44,28,5);g.fill();g.fillStyle='#e8b04a';g.fillRect(-22,-4,44,6);g.fillStyle='#6a8a4a';g.fillRect(-8,-14,6,28)}
  g.restore()};
H.drawToy=(E,t,x,y)=>{const g=E.g,TAU=E.TAU;g.save();g.translate(x,y);g.shadowColor='#ffd6f0';g.shadowBlur=16;
  if(t.k==='ball'){g.fillStyle='#3a7ad2';g.beginPath();g.arc(0,6,13,0,TAU);g.fill();g.fillStyle='#f4e04a';g.fillRect(-13,3,26,5)}
  else if(t.k==='ribbon'){g.fillStyle='#e05a8a';g.beginPath();g.moveTo(0,0);g.lineTo(-16,-10);g.lineTo(-16,10);g.fill();g.beginPath();g.moveTo(0,0);g.lineTo(16,-10);g.lineTo(16,10);g.fill();g.fillRect(-3,0,6,20)}
  else{g.fillStyle='#e8c8a8';g.beginPath();g.arc(0,-8,9,0,TAU);g.fill();g.fillStyle='#c84a5a';g.beginPath();g.moveTo(-12,18);g.lineTo(0,0);g.lineTo(12,18);g.fill();g.fillStyle='#8a4a2a';g.fillRect(-9,-16,18,5)}
  g.restore()};
H.lights=(E,hole)=>{const h=E.S.h;hole(MIRROR,FY[1]-100,160,.7);hole(300,FY[1]-170,180,.55);hole(650,FY[2]-170,180,.55);hole(WELL,FY[1]-80,140,.4);hole(BUDA,FY[1]-90,200,.45);hole(BOWL,FY[1]-20,90,.4);
  hole(h.burka.x,FY[1]-90,170,.5);hole(GATE,FY[1]-90,150,.45);hole(2175,FY[3]-90,160,.5);hole(2625,FY[2]-100,170,.45);hole(2800,FY[0]-40,120,.4);hole(CHEST,FY[2]-40,100,.4);hole(RAKE,FY[1]-10,90,.5);
  for(const c of h.crows)hole(c.x,c.y,70,.4)};
H.drawFront=E=>{const g=E.g;drawWell(E);// lampáše v stodole (len bez namaľovaného rezu)
  if(!E.IMG.rez)for(const [x,f] of [[300,1],[650,2]]){const y=FY[f]-190;g.strokeStyle='#333';g.lineWidth=2;g.beginPath();g.moveTo(x,FY[f]-216);g.lineTo(x,y);g.stroke();g.fillStyle='#ffd27a';g.shadowColor='#ffb84a';g.shadowBlur=24;g.fillRect(x-8,y,16,20);g.shadowBlur=0}};
H.drawTitle=E=>{const g=E.g,VW=E.VW,VH=E.VH,TAU=E.TAU;const rg=g.createRadialGradient(VW/2,VH*.5,10,VW/2,VH*.5,560);rg.addColorStop(0,'#2a2a4a');rg.addColorStop(1,'#07050c');g.fillStyle=rg;g.fillRect(0,0,VW,VH);
  g.fillStyle='#f4ecc8';g.beginPath();g.arc(VW-200,150,40,0,TAU);g.fill();
  g.save();g.translate(VW/2-40,VH*.78);g.scale(1.3,1.3);g.fillStyle='#8a2a22';g.fillRect(-110,-150,220,150);g.fillStyle='#3a1610';g.beginPath();g.moveTo(-135,-140);g.lineTo(0,-230);g.lineTo(135,-140);g.fill();g.fillStyle='#0c0806';g.beginPath();g.arc(0,-64,46,Math.PI,0);g.fill();g.fillRect(-46,-64,92,64);
  g.fillStyle='#c8c8cc';g.beginPath();g.arc(0,-40,26,0,TAU);g.fill();g.fillStyle='#1a1a1a';g.beginPath();g.ellipse(0,-30,8,6,0,0,TAU);g.fill();g.fillStyle='#2a1a12';g.beginPath();g.arc(-10,-46,4,0,TAU);g.arc(10,-46,4,0,TAU);g.fill();g.restore();
  E.sp('b:idle-L-'+(Math.floor(E.S.time*4)%4),VW/2+260,VH*.78,1.1)};
function drawMemoryScene(E,m){const g=E.g,VW=E.VW,TAU=E.TAU;const cx=VW/2,cy=330;
  const gr=g.createRadialGradient(cx,cy,20,cx,cy,380);gr.addColorStop(0,'#ffe2a0');gr.addColorStop(.6,'#b07a3a');gr.addColorStop(1,'rgba(40,20,20,0)');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,380,0,TAU);g.fill();
  // malá červená búda
  g.fillStyle='#8a2a22';g.fillRect(cx+60,cy+20,150,110);g.fillStyle='#3a1610';g.beginPath();g.moveTo(cx+45,cy+28);g.lineTo(cx+135,cy-40);g.lineTo(cx+225,cy+28);g.fill();
  // chlapec (silueta) a šteniatko
  g.fillStyle='rgba(60,36,18,.9)';g.beginPath();g.arc(cx-60,cy-30,30,0,TAU);g.fill();g.beginPath();g.roundRect(cx-95,cy+2,70,120,24);g.fill();
  g.fillStyle='#22336e';g.beginPath();g.moveTo(cx-60,cy+8);g.lineTo(cx-74,cy);g.lineTo(cx-74,cy+16);g.fill();g.beginPath();g.moveTo(cx-60,cy+8);g.lineTo(cx-46,cy);g.lineTo(cx-46,cy+16);g.fill();
  const b=Math.sin(m*6)*3;g.fillStyle='#d8d8dc';g.beginPath();g.ellipse(cx-10,cy+70+b,34,24,0,0,TAU);g.fill();g.beginPath();g.arc(cx+14,cy+44+b,20,0,TAU);g.fill();
  g.fillStyle='#b8b8c0';g.beginPath();g.ellipse(cx+2,cy+34+b,7,14,-.6,0,TAU);g.fill();g.fillStyle='#1a1a1a';g.beginPath();g.arc(cx+32,cy+46+b,5,0,TAU);g.fill();g.fillStyle='#c0392b';g.fillRect(cx-2,cy+58+b,16,6)}
LUMI2E.run(H);
}
