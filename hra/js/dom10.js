// LUMI 2 – Dom 10: Mesačná veža
// Posledný dom. Hrá sa za Tora-chlapca a jeho sestru Elu (ducha) spolu. ↓ (keď nič iné nie je blízko) prepína medzi nimi.
// Tor je živý a ťažký: nosí ťažké veci, ťahá páky, stojí na tlačidlách. Mesiacov pohľad ho pošle späť do tieňa.
// Ela je duch: prejde mrežami, vyvezie sa mesačným lúčom, dotkne sa mesačných kryštálov a mesačného piesku. Mesiac ju nevidí.
// Úloha: poskladať čarovné hodiny (stojan, sklenená banka, mesačný piesok). Piesku je len pre jedného → celá pravda.
{
const FY=[1200,960,720,480];
const LEVER=700,URN=1400,GRATE=1900,CRYSTAL=2250,STAND=2500,DOOR=1200,PLATE=1300,ALTAR=1500;
const SCOPE=720,PEND=330;
const BEAMS=[{f:1,c:1300,w:380,sp:.55},{f:2,c:2250,w:250,sp:.7}];
const H={
  fgHouse:[['dalekohlad',0,260],['hviezdy',1,190],['mriezka',0,200]],house:{k:'rez',fy:[980,762,508,265],x:[0,3072],sky:'#0b1226'},n:10,name:'Mesačná veža',next:0,W:3000,FY,
  SEGS:[[[250,2800]],[[200,2800]],[[200,2800]],[[200,2100]]],
  ROOMS:[[0,250,2800,'Mesačná záhrada'],[1,200,GRATE,'Sieň zastavených hodín'],[1,GRATE,2800,'Za mrežou'],[2,200,DOOR,'Komnata banky'],[2,DOOR,2800,'Schodisková galéria'],[3,200,900,'Hvezdáreň'],[3,900,2100,'Vrchol veže']],
  LADDERS:[{x:420,from:0,to:1},{x:1750,from:1,to:2},{x:2550,from:2,to:3},{x:560,from:2,to:3}],
  PASS:[{id:'luc',a:{f:0,x:2150},b:{f:2,x:2700},la:'↓ vyviezť sa mesačným lúčom',lb:'↓ zniesť sa mesačným lúčom',msg:'Mesačný lúč ma vyniesol hore ako pierko.',lock:E=>E.S.h.who!=='ela',lockMsg:'Mesačný lúč unesie len ducha. Ela by sa ním vyviezla.'}],
  start:{f:0,x:380},
  items:[{id:'stand',x:STAND,f:1},{id:'bulb',x:420,f:2}],
  toys:[],
  names:{pend:'strieborné kyvadlo',stand:'stojan hodín',bulb:'sklenená banka',sand:'mesačný piesok'},
  pickMsg:{stand:'Stojan čarovných hodín. Je ťažký!',bulb:'Sklenená banka! Opatrne…',sand:'Mesačný piesok! Studený a ligotavý.'},
  images:{rez:'img/dom10/rez-domu.webp','dom10-sien':'img/dom10/dom10-sien.webp','banka':'img/dom10/banka.webp','carovne-hodiny':'img/dom10/carovne-hodiny.webp','dom10-veza':'img/dom10/dom10-veza.webp','dom10-vrchol':'img/dom10/dom10-vrchol.webp','ela-duch-leti-1':'img/dom10/ela-duch-leti-1.webp','ela-duch-leti-2':'img/dom10/ela-duch-leti-2.webp','ela-duch-leti-3':'img/dom10/ela-duch-leti-3.webp','ela-duch-leti-4':'img/dom10/ela-duch-leti-4.webp','ela-duch-mava':'img/dom10/ela-duch-mava.webp','ela-duch-nesie':'img/dom10/ela-duch-nesie.webp','mesacny-krystal':'img/dom10/mesacny-krystal.webp','mesacny-piesok':'img/dom10/mesacny-piesok.webp','mesiac':'img/dom10/mesiac.webp','mreza':'img/dom10/mreza.webp','stojan':'img/dom10/stojan.webp','urna':'img/dom10/urna.webp',memory:'img/dom10/spomienka-pravda.webp'},
  intro:[[0,'Tor si spomenul na všetko.'],[1.4,'Na noc, keď skočil do zrkadla za Elou.'],[2.8,'Na Mesačnú vežu, kde boli zasa spolu.'],[4.2,'Brat a sestra. Chlapec a duch.']],
  memory:{wait:8,lines:[[1.2,80,'Spolu sme poskladali čarovné hodiny. Piesku bolo len pre jedného.','700 24px "Cinzel Decorative",serif'],[3.6,540,'Poslal som Elu domov. Ja som ostal do úsvitu.','600 28px "EB Garamond"'],[5.6,580,'Teplo zo mňa znova vyprchalo. Ostali kosti a motýlik.','600 28px "EB Garamond"'],[7.4,630,'Ale Ela je doma. A to stačí.','600 31px "EB Garamond"']],draw(E,m){memScene(E,m)}},
  dark:(E,f)=>f===0?'rgba(10,14,34,.55)':'rgba(8,10,26,.7)'
};
H.init=E=>({who:'tor',other:{f:0,x:470,face:'L',carry:null,who:'ela'},placed:{stand:false,bulb:false,sand:false,pend:false},scope:false,pendGot:false,done:false,
  grateOpen:false,sandT:0,sandSpawn:0,beamT:0,end:0,lastHint:0});
H.onStart=E=>{setTimeout(()=>E.npcSay('Tor! Konečne si tu!',470,0,2.4,'#dfefff'),300);
  setTimeout(()=>E.say('Ela! Neboj sa, dostanem ťa domov.',2.6),2800);
  setTimeout(()=>E.say('Mesačný piesok ma zohrial… zase som chlapec! Aspoň na chvíľu.',3.2),5600);
  setTimeout(()=>E.hint('switch','↓ (keď nič iné nie je blízko) prepína medzi Torom a Elou. Druhý počká na mieste.',9),9200);
  setTimeout(()=>E.hint('goal','Hore na vrchole veže treba poskladať čarovné hodiny: stojan, banku a mesačný piesok.',8),15000)};
H.goals=E=>{drawPair(E);const g=E.S.h.placed;return{title:'Čarovné hodiny',list:[[g.stand,'stojan hodín'],[g.bulb,'sklenená banka'],[g.sand,'mesačný piesok'],[g.pend,'strieborné kyvadlo']]}};
H.jumpV=E=>E.S.h.who==='ela'?780:640;
H.speed=E=>E.S.h.who==='ela'?235:215;
const isEla=E=>E.S.h.who==='ela';
const torPos=E=>isEla(E)?E.S.h.other:E.S.p;
const plateOn=E=>{const t=torPos(E);return t.f===2&&Math.abs(t.x-PLATE)<36};
H.blocks=[{f:1,x:GRATE,open:E=>isEla(E)||E.S.h.grateOpen,msg:'Mreža. Tor sa cez ňu nepretlačí, ale duch by prešiel.'},
  {f:2,x:DOOR,open:E=>plateOn(E)||E.S.h.done,msg:'Ťažké dvere. Otvoria sa, len keď niekto ťažký stojí na tlačidle.'}];
H.noPick=E=>{const S=E.S,p=S.p,it=S.items.find(i=>i.f===p.f&&Math.abs(p.x-i.x)<34);if(!it)return false;
  if(it.id==='sand'&&!isEla(E)){if(S.time-S.h.lastHint>3){S.h.lastHint=S.time;E.say('Au, mesačný piesok páli živé ruky! Ela ho zoberie.',2.6)}return true}
  if(it.id==='stand'&&isEla(E)){if(S.time-S.h.lastHint>3){S.h.lastHint=S.time;E.npcSay('Je priťažký, ruky mi cezeň prechádzajú. Tor ho unesie.',p.x,p.f,2.6,'#dfefff')}return true}
  return false};

function swap(E){const S=E.S,h=S.h,p=S.p,o=h.other;const cur={f:p.f,x:p.x,face:p.face,carry:p.carry,who:h.who};
  E.warp(o.f,o.x);p.face=o.face;p.carry=o.carry;h.who=o.who;h.other=cur;S.fade=.25;E.tone(h.who==='ela'?880:520,.25,'sine',.08,h.who==='ela'?200:-100);S.cp={f:p.f,x:p.x}}
H.interact=(E,near)=>{const S=E.S,h=S.h,p=S.p,c=p.carry,ela=isEla(E),o=h.other;
  if(p.f===0&&Math.abs(p.x-LEVER)<50&&!(h.sandT>0&&!ela))return{label:'↓ páka mesačnej urny',act:()=>{if(ela){E.npcSay('Páka je priťažká, prechádzam cez ňu. Musí to byť Tor.',p.x,0,2.6,'#dfefff');return}
    if(h.sandT>0){E.say('Urna sa ešte vracia.',1.6);return}E.sfx.lever();h.sandT=7;h.sandSpawn=.6;E.say('Urna sa nakláňa… piesok padá! Rýchlo, Ela ho musí chytiť!',3)}};
  if(p.f===1&&Math.abs(p.x-CRYSTAL)<50&&!h.grateOpen)return{label:'↓ mesačný kryštál',act:()=>{if(!ela){E.say('Kryštál je studený ako ľad. Moja ruka sa ho nemôže dotknúť.',2.6);return}h.grateOpen=true;E.sfx.secret();E.npcSay('Kryštál sa rozsvietil… a mreža sa zdvihla!',p.x,1,2.6,'#dfefff')}};
  if(p.f===3&&Math.abs(p.x-ALTAR)<90&&!h.done){if(c&&h.placed[c]===false)return{label:'↓ vložiť: '+H.names[c],act:()=>{h.placed[c]=true;p.carry=null;E.sfx.place();const n=Object.values(h.placed).filter(Boolean).length;
      E.say(['Jedna časť je na mieste.','Ešte dve!','Ešte jedna!','Hodiny sú celé…'][n-1],2.2);if(n===4)setTimeout(()=>E.mini(()=>finale(E)),1400)}};
    return{label:'↓ oltár hodín',act:()=>E.say('Tu poskladáme čarovné hodiny: stojan, banka a mesačný piesok.',2.6)}}
  if(p.f===3&&Math.abs(p.x-SCOPE)<50&&!h.scope)return{label:'↓ otočiť ďalekohľad',act:()=>{if(ela){E.npcSay('Kľuka je priťažká. Tor ju otočí.',p.x,3,2.4,'#dfefff');return}
    h.scope=true;E.sfx.lever();E.say('Ďalekohľad sa otočil k Mesiacu… a hviezdne svetlo ukázalo kyvadlo pod stropom!',3.4);setTimeout(()=>E.hint('pend','Kyvadlo visí vysoko. Ela skáče vyššie ako Tor.',8),3600)}};
  // prepnutie postáv
  if(!S.cut&&p.mode!=='climb'){const ps=E.H.PASS.some(q=>[q.a,q.b].some(e=>e.f===p.f&&Math.abs(p.x-e.x)<30)),it=S.items.some(i=>i.f===p.f&&Math.abs(p.x-i.x)<36);
    if(!ps&&!(it&&c))return{label:ela?'↓ prepnúť na Tora':'↓ prepnúť na Elu',act:()=>swap(E)}}
  return null};
function finale(E){const S=E.S,h=S.h,p=S.p;h.done=true;S.cut=1;
  // obaja k oltáru
  if(isEla(E))swap(E);E.warp(3,ALTAR+110);p.face='L';h.other={f:3,x:ALTAR-110,face:'R',carry:null,who:'ela'};
  setTimeout(()=>{E.sfx.secret();E.say('Hodiny bežia… ale piesku je len trochu.',2.6)},600);
  setTimeout(()=>E.npcSay('Tor… ten piesok stačí len pre jedného.',ALTAR-110,3,3,'#dfefff'),3600);
  setTimeout(()=>E.say('Tak pôjdeš ty, Ela. Mama a otec na teba čakajú.',3.2),7000);
  setTimeout(()=>{E.npcSay('A ty? Tor! Tor!',ALTAR-110,3,2.6,'#dfefff');h.end=0.01},10600);
  setTimeout(()=>{E.say('Ja počkám do úsvitu. Neboj sa.',2.6);E.sfx.memory()},13600);
  setTimeout(()=>{S.fade=1.2;setTimeout(()=>E.finish(),900)},16600)}

H.update=(E,dt)=>{const S=E.S,h=S.h,p=S.p;h.beamT+=dt;if(h.end>0)h.end+=dt;if(h.done)return;
  // hvezdáreň: kyvadlo pod stropom, vidno ho až po otočení ďalekohľadu, dočiahne len Ela
  if(h.scope&&!h.pendGot&&p.f===3&&Math.abs(p.x-PEND)<44&&p.y<FY[3]-150){if(p.carry){if(!S.seen.pfull){S.seen.pfull=1;E.say('Mám plné ruky.',2)}}else{h.pendGot=true;p.carry='pend';E.sfx.pick();E.npcSay('Mám ho! Strieborné kyvadlo!',p.x,3,2.4,'#dfefff')}}
  if(!S.cut&&p.f===3&&p.x<900&&!h.scope)E.hint('scope','Hvezdáreň. Veľký ďalekohľad sa dá otočiť kľukou.',7);
  // urna a piesok
  if(h.sandT>0){h.sandT-=dt;if(h.sandSpawn>0){h.sandSpawn-=dt;if(h.sandSpawn<=0&&!h.placed.sand&&p.carry!=='sand'&&h.other.carry!=='sand')S.items.push({id:'sand',x:URN,f:0})}
    if(h.sandT<=0){const i=S.items.findIndex(i=>i.id==='sand');if(i>=0){S.items.splice(i,1);E.say('Piesok sa rozsypal a zmizol. Skúsime znova.',2.4)}}}
  // Mesiacov pohľad
  for(const b of BEAMS){const x=beamX(h,b);if(!isEla(E)&&p.f===b.f&&Math.abs(p.x-x)<70&&p.mode!=='climb'&&!S.cut&&!(p.inv>0)){S.fade=.6;p.inv=1;E.sfx.wrong();
    const back=b.f===1?{f:1,x:700}:{f:2,x:2700};E.warp(back.f,back.x);S.cp=back;E.say('Mesiac ma zbadal! Musím počkať v tieni, kým sa pozrie inam.',3);break}}
  if(S.cut)return;
  if(p.f===1&&!isEla(E)&&p.x>800&&p.x<1800)E.hint('beam','Mesiacov pohľad! Tora vidí, Elu nie. Prebehni, keď lúč odíde.',8);
  if(p.f===2&&p.x>DOOR&&p.x<1500)E.hint('plate','Dvere sa otvoria, keď Tor stojí na tlačidle. Potom prepni na Elu.',8);
  if(p.f===0&&Math.abs(p.x-LEVER)<300)E.hint('urn','Tor potiahne páku urny, piesok padne na zem – Ela ho musí zobrať skôr, než zmizne.',9)};
const beamX=(h,b)=>b.c+Math.sin(h.beamT*b.sp)*b.w;

// ---------- kreslenie ----------
H.buildBG=(E,b)=>{const W=3000,TAU=E.TAU,rnd=E.rnd;b.fillStyle='#070818';b.fillRect(0,0,W,1230);
  const sky=b.createLinearGradient(0,0,0,1230);sky.addColorStop(0,'#0a0c30');sky.addColorStop(1,'#1c1c4a');b.fillStyle=sky;b.fillRect(0,0,W,1230);
  b.fillStyle='#fff';for(let i=0;i<300;i++){b.globalAlpha=rnd(.2,.9);b.fillRect(rnd(0,W),rnd(0,1230),2,2)}b.globalAlpha=1;
  const WALL={'Hvezdáreň':'#1c2046','Mesačná záhrada':null,'Sieň zastavených hodín':'#22264a','Za mrežou':'#1e2244','Komnata banky':'#262a52','Schodisková galéria':'#22264a','Vrchol veže':'#2a2e5a'};
  if(E.IMG['dom10-veza']){const hh=380;for(let i=0;i<3;i++)E.cover(b,E.IMG['dom10-veza'],250+i*850,FY[0]-hh,850,hh,.7,i===1);b.fillStyle='rgba(8,10,30,.35)';b.fillRect(250,FY[0]-hh,2550,hh)}
  for(const r of H.ROOMS){const [f,a,c,name]=r,top=FY[f]-216;if(!WALL[name])continue;b.fillStyle=WALL[name];b.fillRect(a,top,c-a,216);if(E.roomImg(b,r,{'Vrchol veže':'dom10-vrchol','Sieň zastavených hodín':'dom10-sien','Za mrežou':'dom10-sien'},.25))continue;
    b.fillStyle='rgba(220,230,255,.05)';for(let x=a+40;x<c;x+=120){b.beginPath();b.arc(x,top+60,18,0,TAU);b.fill()}}
  // záhrada: mesačné kvety
  for(let x=300;x<2800;x+=70){const h2=rnd(30,80);b.strokeStyle='#2a4a5a';b.lineWidth=3;b.beginPath();b.moveTo(x,FY[0]);b.lineTo(x+rnd(-8,8),FY[0]-h2);b.stroke();b.fillStyle='rgba(200,230,255,.8)';b.beginPath();b.arc(x,FY[0]-h2,6,0,TAU);b.fill()}
  // sieň hodín: zastavené hodiny na stene
  for(let x=300;x<2800;x+=180){const y=FY[1]-150;b.fillStyle='#3a3460';b.beginPath();b.arc(x,y,26,0,TAU);b.fill();b.fillStyle='#d8d8e8';b.beginPath();b.arc(x,y,21,0,TAU);b.fill();b.strokeStyle='#2a2040';b.lineWidth=3;b.beginPath();b.moveTo(x,y);b.lineTo(x,y-16);b.moveTo(x,y);b.lineTo(x+10,y+2);b.stroke()}
  // vrchol: veľké okno s Mesiacom
  if(!E.IMG['dom10-vrchol']){const x=1500,y=FY[3]-140;b.fillStyle='#14163a';b.beginPath();b.arc(x,y,92,0,TAU);b.fill();b.fillStyle='#f6f0d8';b.beginPath();b.arc(x,y,78,0,TAU);b.fill();b.fillStyle='rgba(200,190,160,.5)';for(const [dx,dy,r] of [[-24,-18,14],[20,10,10],[-6,30,8],[30,-30,7]]){b.beginPath();b.arc(x+dx,y+dy,r,0,TAU);b.fill()}}
  // podlahy
  for(let f=0;f<4;f++)for(const [a,c] of H.SEGS[f]){const y=FY[f];b.fillStyle=f===0?'#1e3040':'#3a3a60';b.fillRect(a-20,y,c-a+40,24);b.fillStyle=f===0?'#3a5a6a':'#5a5a8a';b.fillRect(a-20,y,c-a+40,4)}
  for(let f=1;f<4;f++){const ss=H.SEGS[f],a=ss[0][0],c=ss[ss.length-1][1],top=FY[f]-216;b.fillStyle='#0c0c22';b.fillRect(a-40,top,40,240);b.fillRect(c,top,40,240)}
  for(const l of H.LADDERS){b.fillStyle='#05060e';b.fillRect(l.x-34,FY[l.to],68,24)}};
let IM={};
function elaDraw(g,x,y,face,t,a=1,p=null){const k=p?(p.carry?'ela-duch-nesie':(p.mode==='walk'||p.mode==='jump')?'ela-duch-leti-'+(1+Math.floor(t*6)%4):'ela-duch-leti-1'):'ela-duch-mava',i=IM[k];
  if(!i){elaDraw2(g,p,x,y,face,t,a);return}const hh=150,ww=i.naturalWidth/i.naturalHeight*hh;g.save();g.translate(x,y+4-Math.sin(t*3)*4);if(face==='L')g.scale(-1,1);g.globalAlpha*=a*.95;g.shadowColor='#9fd0ff';g.shadowBlur=18;g.drawImage(i,-ww/2,-hh,ww,hh);g.restore()}
function boyDraw(E,p,x,y,face){const g=E.g;let k='tor-stoji-'+(1+Math.floor(E.S.time*4)%nfr('boy','tor-stoji-'));
  if(p){if(p.mode==='climb'){const n=nfr('boy','tor-rebrik-'),ph=p.anim*9;k='tor-rebrik-'+(1+Math.floor(ph)%n);SPRB.f=ph%1;SPRB.n=n}else if(p.mode==='jump')k='tor-skok-'+(p.vy<-300?2:p.vy<0?3:p.vy<300?4:5);
    else if(p.mode==='walk'){const b=p.carry?'tor-nesenie-':'tor-chodza-',n=nfr('boy',b),ph=(p.wd||0)/16*n/8;k=b+(1+Math.floor(ph)%n);SPRB.f=ph%1;SPRB.n=n}else if(p.inv>.5)k='tor-strach-1'}
  if(!sprDraw(g,'boy',k,x,y+2,face==='L'))E.sp('b:idle-'+face+'-0',x,y)}
H.drawPlayer=E=>{const S=E.S,h=S.h,p=S.p,g=E.g;g.save();if(p.inv>0)g.globalAlpha=.5+.4*Math.sin(S.time*30);
  if(h.who==='ela')elaDraw(g,p.x,p.y,p.face,S.time,1,p);else boyDraw(E,p,p.x,p.y,p.face);g.restore();
  if(p.carry&&p.mode!=='climb'){const x=p.x+(p.face==='R'?22:-22),y=p.y-(h.who==='ela'?84:80);g.save();g.shadowColor='#ffe3a3';g.shadowBlur=14;H.drawItem(E,p.carry,x,y,1.1);g.restore()}
  // šípka nad ovládanou postavou
  g.fillStyle='rgba(255,230,160,.8)';g.beginPath();const ay=p.y-(h.who==='ela'?150:170)-Math.sin(S.time*4)*3;g.moveTo(p.x-7,ay);g.lineTo(p.x+7,ay);g.lineTo(p.x,ay+9);g.fill();
  return true};
H.drawBack=E=>{const g=E.g,S=E.S,h=S.h,TAU=E.TAU;IM=E.IMG;
  // hvezdáreň: ďalekohľad, kupola s hviezdami, kyvadlo
  {const bot=FY[3];for(let k=0;k<26;k++){g.fillStyle='rgba(255,250,220,'+(.25+.3*Math.abs(Math.sin(k*3.1+S.time)))+')';g.fillRect(230+(k*173)%640,bot-205+(k*61)%90,2,2)}
    g.save();g.translate(SCOPE,bot-70);g.fillStyle='#5a4a3a';g.fillRect(-6,0,12,70);g.fillRect(-30,62,60,8);g.rotate(h.scope?-1.0:-.35);g.fillStyle='#b8a060';g.fillRect(-20,-12,110,24);g.fillStyle='#8a7440';g.fillRect(80,-15,16,30);g.restore();
    g.fillStyle='#8a7440';g.beginPath();g.arc(SCOPE-24,bot-50,9,0,TAU);g.fill();
    if(h.scope){g.save();g.globalAlpha=.25;g.fillStyle='#cfe0ff';g.beginPath();g.moveTo(SCOPE+40,bot-140);g.lineTo(PEND-30,bot-215);g.lineTo(PEND+30,bot-215);g.fill();g.restore()}
    if(!h.pendGot){g.save();g.globalAlpha=h.scope?1:.12;const sw=Math.sin(S.time*2)*.25;g.translate(PEND,bot-214);g.rotate(sw);g.strokeStyle='#d8dce8';g.lineWidth=2;g.beginPath();g.moveTo(0,0);g.lineTo(0,40);g.stroke();H.drawItem(E,'pend',0,48,1.3);g.restore()}}
  // páka a urna
  {g.fillStyle='#3a3a5a';g.fillRect(LEVER-16,FY[0]-40,32,40);g.save();g.translate(LEVER,FY[0]-36);g.rotate(h.sandT>0?.7:-.5);g.fillStyle='#8a8aa8';g.fillRect(-3,-44,6,44);g.fillStyle='#c0c0e0';g.beginPath();g.arc(0,-46,7,0,TAU);g.fill();g.restore();
    const ux=URN,uy=FY[0]-200;g.strokeStyle='#5a5a8a';g.lineWidth=4;g.beginPath();g.moveTo(ux,FY[0]-260+40);g.lineTo(ux,uy-40);g.stroke();g.save();g.translate(ux,uy);g.rotate(h.sandT>5?1.2:h.sandT>0?.4:0);if(E.IMG.urna){E.pic('urna',0,40,100);g.restore()}else{g.fillStyle='#4a4a7a';g.beginPath();g.moveTo(-26,-30);g.lineTo(26,-30);g.lineTo(18,20);g.lineTo(-18,20);g.fill();g.fillStyle='#cfe8ff';g.fillRect(-20,-30,40,8);g.restore()}
    if(h.sandT>5.6){g.fillStyle='rgba(220,240,255,.8)';for(let i=0;i<10;i++)g.fillRect(ux+20+Math.sin(i*3)*6,uy+(i*17+S.time*300)%180,3,6)}}
  // mesačný lúč (výťah pre Elu)
  {const x=2150;const gr=g.createLinearGradient(x-40,0,x+40,0);gr.addColorStop(0,'rgba(200,220,255,0)');gr.addColorStop(.5,'rgba(200,220,255,.35)');gr.addColorStop(1,'rgba(200,220,255,0)');g.fillStyle=gr;g.fillRect(x-40,FY[2],80,FY[0]-FY[2]);
    for(let i=0;i<8;i++){g.fillStyle='rgba(255,255,255,.7)';g.fillRect(x-20+((i*29)%40),FY[0]-((i*90+S.time*120)%480),3,3)}
    g.fillStyle=gr;g.fillRect(2660,FY[2]-216,80,216)}
  // mreža
  if(E.IMG.mreza){g.save();if(h.grateOpen){g.beginPath();g.rect(GRATE-80,FY[1]-216,160,40);g.clip();E.pic('mreza',GRATE,FY[1]-176,215)}else E.pic('mreza',GRATE,FY[1]+2,215);g.restore()}
  else if(!h.grateOpen){g.fillStyle='#6a6a90';for(let i=-2;i<=2;i++)g.fillRect(GRATE+i*10-2,FY[1]-210,4,210);g.fillRect(GRATE-24,FY[1]-210,48,6);g.fillRect(GRATE-24,FY[1]-110,48,5)}
  else{g.fillStyle='#6a6a90';for(let i=-2;i<=2;i++)g.fillRect(GRATE+i*10-2,FY[1]-216,4,24)}
  // kryštál
  {const x=CRYSTAL,y=FY[1]-40;if(E.IMG['mesacny-krystal']){g.save();g.shadowColor='#9fd0ff';g.shadowBlur=h.grateOpen?34:10;if(!h.grateOpen)g.filter='brightness(.75)';E.pic('mesacny-krystal',x,FY[1]+2,72);g.restore()}else{g.save();g.shadowColor='#9fd0ff';g.shadowBlur=h.grateOpen?30:12;g.fillStyle=h.grateOpen?'#e8f6ff':'#8ab0e8';g.beginPath();g.moveTo(x,y-40);g.lineTo(x+16,y);g.lineTo(x,y+30);g.lineTo(x-16,y);g.fill();g.restore();g.fillStyle='#3a3a5a';g.fillRect(x-20,FY[1]-10,40,10)}}
  // dvere a tlačidlo
  {const op=plateOn(E)||h.done;g.fillStyle='#4a4a7a';g.fillRect(DOOR-14,FY[2]-200,28,200);if(!op){g.fillStyle='#6a6aa0';g.fillRect(DOOR-12,FY[2]-196,24,196)}else{g.fillStyle='#0a0a18';g.fillRect(DOOR-12,FY[2]-196,24,196)}
    g.fillStyle=op?'#8fe08f':'#c8c8e8';g.fillRect(PLATE-28,FY[2]-(op?3:7),56,op?3:7)}
  // oltár a čarovné hodiny
  {const x=ALTAR,bot=FY[3],pl=h.placed;g.fillStyle='#4a4a7a';g.fillRect(x-50,bot-40,100,40);g.fillStyle='#6a6aa0';g.fillRect(x-56,bot-46,112,8);
    if(E.IMG.stojan&&pl.stand){if(pl.bulb&&pl.sand&&E.IMG['carovne-hodiny']){g.save();g.shadowColor='#fff6c0';g.shadowBlur=h.end>0?40:20;E.pic('carovne-hodiny',x,bot-44,112);g.restore()}else{E.pic('stojan',x,bot-44,112);if(pl.bulb)E.pic('banka',x,bot-54,88)}}
    else if(pl.stand){g.fillStyle='#c8a050';g.fillRect(x-30,bot-50,60,6);g.fillRect(x-30,bot-140,60,6);g.fillRect(x-28,bot-140,5,92);g.fillRect(x+23,bot-140,5,92)}
    if(pl.bulb&&!E.IMG.stojan){g.fillStyle='rgba(200,230,255,.5)';g.beginPath();g.moveTo(x-18,bot-134);g.lineTo(x+18,bot-134);g.lineTo(x+3,bot-95);g.lineTo(x+18,bot-56);g.lineTo(x-18,bot-56);g.lineTo(x-3,bot-95);g.fill()}
    if(pl.sand&&!E.IMG['carovne-hodiny']){const k=h.end>0?Math.max(0,1-h.end/5):1;g.fillStyle='#fff6c0';g.beginPath();g.moveTo(x-12*k,bot-128);g.lineTo(x+12*k,bot-128);g.lineTo(x,bot-100);g.fill();g.beginPath();g.moveTo(x-14,bot-58);g.lineTo(x+14,bot-58);g.lineTo(x,bot-58-20*(1-k));g.fill();if(h.end>0&&k>0)g.fillRect(x-1,bot-100,2,40)}}
  // Mesiacov pohľad
  for(const b of BEAMS){const x=beamX(h,b),top=FY[b.f]-216;g.fillStyle='rgba(240,240,200,.18)';g.beginPath();g.moveTo(x-14,top);g.lineTo(x+14,top);g.lineTo(x+70,FY[b.f]);g.lineTo(x-70,FY[b.f]);g.fill();if(!E.pic('mesiac',x,top+30,40)){g.fillStyle='#f6f0d8';g.beginPath();g.arc(x,top+10,10,0,TAU);g.fill();g.fillStyle='#2a2a40';g.beginPath();g.arc(x,top+12,4,0,TAU);g.fill()}}
};
H.drawActors=(E,layer)=>{const S=E.S,h=S.h,o=h.other,g=E.g;if(layer!=='back')return;
  if(h.end>0&&o.who==='ela'){const a=Math.max(0,1-h.end/3);if(a>0){elaDraw(g,o.x,FY[o.f]-h.end*40,o.face,S.time,a)}return}
  if(o.who==='ela')elaDraw(g,o.x,FY[o.f],o.face,S.time,.8);else{g.save();g.globalAlpha=.9;boyDraw(E,null,o.x,FY[o.f],o.face);g.restore()}
  if(o.carry){H.drawItem(E,o.carry,o.x+(o.face==='R'?22:-22),FY[o.f]-82,1)}};
function drawPair(E){const g=E.g,h=E.S.h;g.fillStyle='#120c1c';g.beginPath();g.roundRect(16,14,286,52,16);g.fill();
  g.font='600 20px "EB Garamond"';g.textAlign='left';g.fillStyle=h.who==='tor'?'#ffe3a3':'#8a8098';g.fillText('Tor',38,46);g.fillStyle='#8a8098';g.fillText('⇄',82,46);g.fillStyle=h.who==='ela'?'#cfe8ff':'#8a8098';g.fillText('Ela',112,46);
  g.font='600 17px "EB Garamond"';g.fillStyle='#a99bb8';g.fillText('↓ prepnúť',180,45)}
H.drawItem=(E,id,x,y,s=1)=>{const g=E.g,TAU=E.TAU;g.save();g.translate(x,y);g.scale(s,s);
  if(id==='pend'){g.strokeStyle='#d8dce8';g.lineWidth=3;g.beginPath();g.moveTo(0,-20);g.lineTo(0,8);g.stroke();g.fillStyle='#e8ecf8';g.shadowColor='#cfe0ff';g.shadowBlur=12;g.beginPath();g.arc(0,12,8,0,TAU);g.fill();g.restore();return}
  {const ik={stand:'stojan',bulb:'banka',sand:'mesacny-piesok'}[id];if(ik&&E.pic(ik,0,id==='sand'?10:18,id==='sand'?22:36)){g.restore();return}}
  if(id==='stand'){g.fillStyle='#c8a050';g.fillRect(-16,10,32,4);g.fillRect(-16,-16,32,4);g.fillRect(-15,-16,3,30);g.fillRect(12,-16,3,30)}
  else if(id==='bulb'){g.fillStyle='rgba(200,230,255,.8)';g.beginPath();g.moveTo(-10,-14);g.lineTo(10,-14);g.lineTo(2,0);g.lineTo(10,14);g.lineTo(-10,14);g.lineTo(-2,0);g.fill()}
  else{g.shadowColor='#fff6c0';g.shadowBlur=14;g.fillStyle='#fff6c0';g.beginPath();g.ellipse(0,6,14,7,0,0,TAU);g.fill();for(let i=0;i<5;i++){g.fillRect(-8+i*4,-4-((i*7)%8),2,2)}}
  g.restore()};
H.lights=(E,hole)=>{const h=E.S.h,o=h.other;hole(SCOPE,FY[3]-80,120,.5);if(h.scope)hole(PEND,FY[3]-160,140,.6);hole(ALTAR,FY[3]-120,320,.7);hole(CRYSTAL,FY[1]-50,140,.6);hole(2150,FY[1],220,.5);hole(URN,FY[0]-160,160,.5);
  for(const b of BEAMS)hole(beamX(h,b),FY[b.f]-60,120,.6);hole(o.x,FY[o.f]-80,o.who==='ela'?200:150,.6)};
H.drawTitle=E=>{IM=E.IMG;const g=E.g,VW=E.VW,VH=E.VH,TAU=E.TAU,t=E.S.time;const rg=g.createRadialGradient(VW/2,VH*.4,10,VW/2,VH*.4,600);rg.addColorStop(0,'#2a2e60');rg.addColorStop(1,'#04050c');g.fillStyle=rg;g.fillRect(0,0,VW,VH);
  g.fillStyle='#f6f0d8';g.beginPath();g.arc(VW/2,VH*.42,120,0,TAU);g.fill();g.fillStyle='rgba(200,190,160,.5)';for(const [dx,dy,r] of [[-40,-30,22],[30,20,16],[-10,50,12]]){g.beginPath();g.arc(VW/2+dx,VH*.42+dy,r,0,TAU);g.fill()}
  g.fillStyle='#14163a';g.fillRect(VW/2-60,VH*.62,120,VH*.38);g.beginPath();g.moveTo(VW/2-80,VH*.62);g.lineTo(VW/2,VH*.5);g.lineTo(VW/2+80,VH*.62);g.fill();
  if(!sprDraw(g,'boy','tor-stoji-'+(1+Math.floor(t*4)%nfr('boy','tor-stoji-')),VW/2+300,VH-60,true,1.2))E.sp('b:idle-L-0',VW/2+300,VH-60,1.1);elaDraw(g,VW/2+390,VH-60,'L',t)};
function memScene(E,m){const g=E.g,VW=E.VW,TAU=E.TAU,cx=VW/2,cy=330;const gr=g.createRadialGradient(cx,cy,20,cx,cy,400);gr.addColorStop(0,'#fff0d8');gr.addColorStop(.5,'#6a6aa0');gr.addColorStop(1,'rgba(10,10,30,0)');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,400,0,TAU);g.fill();
  // svitanie: kôpka kostí s motýlikom a Ela odchádzajúca domov
  const k=Math.min(1,m/6);{const dg=g.createRadialGradient(cx,cy+170,10,cx,cy+170,360);dg.addColorStop(0,'rgba(255,200,140,'+(.45*k)+')');dg.addColorStop(1,'rgba(255,200,140,0)');g.fillStyle=dg;g.fillRect(cx-400,cy+40,800,240)}
  E.sp('b:pile',cx-40,cy+170,1.2);g.fillStyle='#22336e';g.save();g.translate(cx-40,cy+120);g.beginPath();g.moveTo(0,0);g.lineTo(-14,-8);g.lineTo(-14,8);g.fill();g.beginPath();g.moveTo(0,0);g.lineTo(14,-8);g.lineTo(14,8);g.fill();g.restore();
  elaDraw(g,cx+150+m*12,cy+150-m*16,'R',m,Math.max(0,1-m/8))}
LUMI2E.run(H);
}
