// ===== úlohy domu: kľúč od poklopu, páčidlo z tajnej dielne, drevo a zaseknuté dvierka pece =====
im('nabytok2','img/dom2l/nabytok2.webp');im('veci2','img/dom2l/veci2.webp');im('kufrik','img/dom2l/kufrik.webp');
// Grokova taška (P39): podoba 0 je zavretá, 5 úplne otvorená
const kufr=i=>{const c=document.createElement('canvas'),h=i?236:180;c.width=c.naturalWidth=218;c.height=c.naturalHeight=h;c.complete=true;c.getContext('2d').drawImage(IMG.kufrik,i*218,236-h,218,h,0,0,218,h);return c};IMG.kufrik.addEventListener('load',()=>{IMG['nb-kufrik']=kufr(0)});
IMG.nabytok2.addEventListener('load',()=>{for(const k in ATL2){if(k==='kufrik')continue;const [x,y,w,h]=ATL2[k],c=document.createElement('canvas');c.width=c.naturalWidth=w;c.height=c.naturalHeight=h;c.complete=true;c.getContext('2d').drawImage(IMG.nabytok2,x,y,w,h,0,0,w,h);IMG['nb-'+k]=c}});
// výrez z atlasu v danom odtieni sa pripraví raz a potom sa len kreslí (filter v každej snímke brzdí telefón)
const VYR={};function vyrez(i,n,q,f){const k=n+'|'+f;let c=VYR[k];if(!c){c=VYR[k]=document.createElement('canvas');c.width=q[2];c.height=q[3];const o=c.getContext('2d');if(f)o.filter=f;o.drawImage(i,q[0],q[1],q[2],q[3],0,0,q[2],q[3])}return c}
function vec2(n,x,y,h,o={}){const q=VE2[n],i=IMG.veci2;if(!ok(i))return;const w=o.w??q[2]/q[3]*h;g.save();g.globalAlpha*=o.a??1;g.translate(x,y);if(o.r)g.rotate(o.r);if(o.fl)g.scale(-1,1);if(o.sx)g.scale(o.sx,o.sy||1);g.drawImage(vyrez(i,n,q,o.jas?'brightness('+Math.round(o.jas*20)/20+')'+(o.tl?' saturate(.55)':''):''),-w*(o.ax??.5),-h*(o.ay??1),w,h);g.restore()}
// veci v ľade sa dajú uvoľniť dvoma spôsobmi: lampou v izbe, alebo pomaly lampášom zblízka
const lad01=o=>Math.max(o.roz||0,o.f===KOM?0:clamp(warmAt(o.f,o.x)*1.6,0,1)),vLade=o=>o.lad&&lad01(o)<.97;
// nepravidelná kryha s tmavým priehľadným stredom (img/dom2l/lad.webp): 0 nízka, 1 vysoká, 2 stredná; ako sa topí, sadá si a kvapká
im('lad','img/dom2l/lad.webp?n=2615a');
const KRY=[[0,0,386,195],[388,0,257,314],[647,0,266,244]],FLA=[917,0,173,275];
function kryha(i,x,y,h,k){if(k>=.97||!ok(IMG.lad))return;const q=KRY[i],H=h*(1-k*.55),w=q[2]/q[3]*h*(1-k*.18);g.save();g.globalAlpha*=clamp((1-k)*2.6,0,1);g.drawImage(vyrez(IMG.lad,'kry'+i,q,'brightness(.86)'),x-w/2,y-H,w,H);
  if(k>.03){g.fillStyle='rgba(196,226,255,.85)';for(let j=0;j<5;j++){const u=(S.t*(.8+j*.13)+j*.37)%1,X=x+w*(-.36+j*.18),Y0=y-H*(.62-.1*(j%3));g.globalAlpha=(1-u)*.9;g.beginPath();g.ellipse(X,lerp(Y0,y-3,u*u),2.1,2.6+3.4*u,0,0,7);g.fill()}}g.restore()}
function drawLad(o,h,i=0){kryha(i,o.x,(o.y??FY(o.f))+8,h,o.lad?lad01(o):1)}
IMG.veci2.addEventListener('load',()=>{const [x,y,w,h]=VE2.dvere,c=document.createElement('canvas');c.width=c.naturalWidth=w;c.height=c.naturalHeight=h;c.complete=true;c.getContext('2d').drawImage(IMG.veci2,x,y,w,h,0,0,w,h);IMG.dvere2=c});
function rozmraz(o,hot){const p=S.p,l=p.x<=o.x,X=o.x+(l?-66:66),z=lad01(o);S.tep=1;actAt(clamp(X,FL[p.f].x0,FL[p.f].x1),!(clamp(X,FL[p.f].x0,FL[p.f].x1)<o.x),[{ks:sn('hreje',...rad(1,6)),d:.8},{ks:sn('hreje',...rad(7,14)),fps:7,d:2.8,on:()=>sfx('ice',.25,.8),tick:u=>{o.roz=Math.max(z,u)}},{ks:sn('hreje',...rad(15,20)),d:.7,on:()=>{o.roz=1;sfx('ice',.3,1.4)}}],()=>hot&&hot())}
// ---- kľúč: pri každej hre je na inom z troch miest ----
const HL=[{n:DEK.find(d=>d.k==='vaza')},{n:DEK.find(d=>d.k==='kniha')},{n:DEK.find(d=>d.k==='kufrik')}].map(q=>({...q,f:q.n.f,x:q.n.x,y:q.n.y,lad:1}));{const r=Math.random()*3|0;HL.forEach((q,i)=>q.co=['kluc','sviecka','nic'][(i+r)%3])}
// Grokove pohyby P38 (atlas torp); kufrík je na zemi, do vázy a knihy siaha Tor vyššie
const PP=o=>[{ks:sn('tah',1,2,3,2),d:.52,o:1,end:()=>sfx('s-place',.18,1.4)},...o,{ks:sn('tah',2,3,2,1),d:.52,o:2}];
// Podoby prehľadávaných vecí (marti 27. 12. 22:04: Tor má vec naozaj otvoriť a vybrať z nej).
// Všetky vznikajú z toho istého namaľovaného obrázka: váza sa nakloní k Torovi, v knihe sa otočí list. Tašku otvára Grokových 6 snímok.
const POZ={vaza:(o,b,i,l)=>{const a=(l?-1:1)*i*.09,px=l?35:66;o.drawImage(b,0,80,100,b.height-80,0,92,100,b.height-80);o.translate(px,92);o.rotate(a);o.drawImage(b,24,0,54,80,24-px,-81,54,80)},
  kniha:(o,b,i,l)=>{o.drawImage(b,0,12);const u=i/7,c=Math.cos(Math.PI*(l?1-u:u)),r=c>0;o.save();o.translate(90,12-Math.sin(Math.PI*u)*9);o.transform(c,-Math.sin(Math.PI*u)*.16*Math.sign(c),0,1,0,0);if(r)o.drawImage(b,91,0,70,84,0,0,70,84);else{o.scale(-1,1);o.drawImage(b,20,0,70,84,-70,0,70,84)}o.restore()},},POV={vaza:12,kniha:12};
const poza=n=>n.po||(n.k==='kufrik'&&HL[2].hl?podoba('kufrik',5,0):'');
function podoba(k,i,l){if(!i)return '';const z='+'+i+(l?'l':''),b=IMG['nb-'+k];if(!ok(b))return '';if(!IMG['nb-'+k+z]&&k==='kufrik')IMG['nb-'+k+z]=kufr(i);if(!IMG['nb-'+k+z]){const mk=q=>{const c=document.createElement('canvas');c.width=c.naturalWidth=q.width;c.height=c.naturalHeight=q.height+POV[k];c.complete=true;POZ[k](c.getContext('2d'),q,i,l);return c};IMG['nb-'+k+z]=mk(b);NBC[k+z]=mk(cold(k))}return z}
// Tor siahne dnu len raz a vec vyberie (marti 27. 12. 22:37)
function prehladaj(q){const H=sn.bind(0,'hlad'),V=sn.bind(0,'vys'),n=q.n,k=n.k,nizko=k==='kufrik',l=!nizko&&S.p.x<=q.x;/* pri kufríku stojí vľavo stĺp, preto vždy sprava */
  const po=(i,m)=>{n.po=podoba(k,Math.round(i),m)},X=q.x+(l?-1:1)*(nizko?46:k==='vaza'?56:62),ruka=()=>{if(q.co!=='nic'){q.let=S.t;q.rx=X+(l?1:-1)*(nizko?54:58);q.ry=FY(q.f)-(nizko?122:147)}};
  const kroky=k==='vaza'?[{ks:V(1,2,4),d:.45},{ks:V(3),d:.95,on:()=>sfx('s-place',.12,1.9),tick:u=>{po(4*ease(Math.min(1,u*2.2)),l);if(u>.45&&!q.hrk){q.hrk=1;sfx('s-rattleup',.2,1.1)}}},{ks:V(5,6),d:.35},{ks:V(7,8,9),d:1.1,on:ruka,tick:u=>po(4*(1-ease(Math.min(1,u*1.6))),l)}]
    :k==='kniha'?[{ks:V(1,2),d:.3},{ks:V(3),d:.95,on:()=>sfx('s-step',.2,1.9),tick:u=>po(Math.min(7,u*8),!l)},{ks:V(5,6),d:.35,on:()=>po(0)},{ks:V(7,8,9),d:1.1,on:ruka}]
    :[{ks:V(1),d:.12},{ks:V(2),d:.75,on:()=>sfx('lever',.25,1.6),tick:u=>po(5*ease(u))},{ks:H(14),d:.75,on:()=>sfx('s-rattleup',.2,1.1)},{ks:H(15),d:.95,on:ruka}];
  actAt(X,!l,PP([...kroky,{ks:nizko?H(16):V(10,11),d:.3}]),()=>{n.po='';q.hl=1;if(q.co==='kluc'){S.kluc=1;sfx('secret',.45);say('Starý kľúč! Čo asi odomyká?',3.5)}else if(q.co==='sviecka'){S.lives++;say('Náhradná sviečka! Mám o pokus viac.',3.2)}else say(['Len zvädnuté bylinky a prach.','Samé recepty na čaj. Kľúč tu nie je.','Samé fľaštičky s liekmi. Nič viac.'][HL.indexOf(q)],3);if(k==='kniha')S.zap=3.4})}
// prečo Mesiac Tora premení: zápisok lekárnika v knihe a Mesiac, ktorý sa po rozkúrení vážne otočí k domu
function updMesiac(dt){if(S.zap>0&&!S.act&&!S.death){S.zap-=dt;if(S.zap<=0)say('Lekárnikov zápisok: „Mesiac dom uspal. Kto zobudí, čo má spať, draho zaplatí.“',7)}
  if(S.vitr){if(!S.divV){S.divV=1;S.divM=99;Object.assign(FMOON,{ph:'in',t:0,len:3.2,a:180,sm:0})}if(FMOON.ph==='hold')FMOON.t=0;return}// pri premene sa Mesiac pomaly usmeje
  if(!S.divM&&lit(PEC)&&!(S.show>0)&&S.p.f===3&&S.p.mode==='walk'&&!S.act){S.divM=1;Object.assign(FMOON,{ph:'in',t:0,len:3.2,a:180,sm:0});sfx('memory',.25)}if(S.divM&&S.divM<14){const o=S.divM;S.divM+=dt;if(o<3.6&&S.divM>=3.6)say('Prečo sa na mňa Mesiac tak díva?',4.5);if(FMOON.ph==='calm')FMOON.t=0}
  // kým dom spí, Mesiac sa často otočí a zaškerí. Keď ho Tor zobudí, už z neho tvár neodvráti
  if(S.divM>=14){if(FMOON.ph==='out'||FMOON.ph==='plain'||FMOON.ph==='in')Object.assign(FMOON,{ph:'calm',t:0,len:4+Math.random()*4,a:360,sm:0})}else if(FMOON.ph==='plain'&&FMOON.len>11)FMOON.len=S.t<9?5:7+Math.random()*4}
// ---- páčidlo v tajnej dielni ----
const PAC={f:KOM,x:1128,y:806,lad:1};
function vezmi(o,hot){const l=S.p.x<o.x;actAt(o.x+(l?-46:46),!l,[{ks:['tor-dviha-1','tor-dviha-2','tor-dviha-3'],d:.45,end:()=>{o.ruka=.01}},{ks:['tor-dviha-4','tor-dviha-5','tor-dviha-6'],d:.6,on:()=>sfx('s-place',.3,1.2),tick:u=>{o.ruka=Math.max(.01,u)}},{ks:['tor-dviha-7','tor-dviha-8'],d:.4,end:()=>{o.ruka=0;o.got=1}}],hot)}
// ---- tri zväzky dreva ----
const DRV=[{f:1,x:1424,y:1516,lad:1},{f:2,x:2345,y:1017,lad:1},{f:0,x:1540,y:2040,lad:1}],drN=()=>DRV.filter(d=>d.got).length;
// ---- dvierka pece ----
const DV={x:2672,y:1956,w:112,h:108},PX=2600;
function otvorPec(){const K=sn.bind(0,'paci');actAt(2799,true,PP([{ks:K(1,2,3,4,5,6),d:.95},{ks:K(7,8,9),d:.4,end:()=>sfx('s-place',.4,.8)},{ks:K(10,11,12,11,9,10,11,12,11,9,10,11,12),d:2.1,on:()=>sfx('rattle',.4,.7),tick:u=>{S.dt=Math.sin(u*48)*Math.abs(Math.sin(u*9.4))}},{ks:K(13,14),d:.28,on:()=>{sfx('s-crash',.35,.8);sfx('door',.5,.7)},tick:u=>{S.dt=0;S.dv=ease(u)*.7}},{ks:K(15,16),d:.5,tick:u=>{S.dv=.7+.3*ease(u)}},{ks:K(17,18),d:.55}]),()=>{S.dv=1;say(drN()<3?'Povolili! Vnútri je prázdno. Chcelo by to drevo.':'Povolili! A dreva mám dosť.',4)})}
function zakur(){const K=sn.bind(0,'pole'),pol=(n,ks,d)=>({ks,d,end:()=>{S.vlo=n;sfx('s-place',.4,.7+n*.1)}});actAt(2612,false,PP([{ks:K(1,2),d:.35},pol(1,K(3,3,4),.7),{ks:K(5),d:.22},pol(2,K(6,7,4),.65),{ks:K(5),d:.22},pol(3,K(6,7,4),.65),{ks:K(5),d:.2},{ks:K(8),d:.4},{ks:K(9),d:.35,on:()=>sfx('s-place',.25,2.2)},{ks:K(10,11),d:.7,end:()=>{sfx('pec-zapalenie',.8,.8);S.fire[PEC]=.01;startMelt(PEC,LAMPS[PEC].x,LAMPS[PEC].ly);S.show=MD[PEC]+DARO+2.5;hrajVid('dom');sfx('rattle',.4,.6)}},{ks:K(12),d:.3},{ks:K(13),d:.9},{ks:K(14),d:.4}]),()=>{})}
function pozriPec(){actAt(PX,false,PP([{ks:sn('hlad',1,3,4),d:.4},{ks:sn('hlad',14,4,14,4,14),d:.9,on:()=>sfx('rattle',.25,1.3),tick:u=>{S.dt=Math.sin(u*50)*.6}},{ks:sn('hlad',3,16),d:.4}]),()=>{S.dt=0;say(!S.dv?'Dvierka na peci sú zaseknuté. Holými rukami s nimi nepohnem.':'Pec je hladná. Zatiaľ mám dreva len '+drN()+' z 3.',4.5)})}
function drawDvierka(sh=0){const u=S.dv||0,k=clamp((S.fire[PEC]||0)/3,0,1),x0=DV.x-DV.w/2+sh;if(S.vlo&&!lit(PEC))for(let i=0;i<S.vlo;i++)vec2('drevo',DV.x+[-14,16,0][i],DV.y+[34,35,18][i],32,{jas:.55});
  if(!IMG.dvere2)return;const sx=Math.cos(u*2.05)*(1+.012*(S.dt||0));g.save();g.translate(x0,DV.y-DV.h/2);g.scale(Math.abs(sx)<.05?.05*Math.sign(sx||1):sx,1);if(k<1)g.drawImage(cold('dvere',IMG.dvere2,0,'rgb(150,170,215)'),0,0,DV.w,DV.h);if(k>0){g.globalAlpha=k;g.drawImage(IMG.dvere2,0,0,DV.w,DV.h)}g.restore()}
// ---- zamknutý poklop ----
function odomkni(){const K=sn.bind(0,'klac');actAt(2052,true,PP([{ks:K(1,2,3,4,5),d:.7},{ks:K(6,7,8,9),d:.6},{ks:K(10,11),d:.35,end:()=>sfx('s-place',.3,1.6)},{ks:K(12,13,14,13,12,13,14),d:1.3,on:()=>sfx('s-rattleup',.3,.8),end:()=>{S.odom=1;sfx('lever',.45,1.2)}},{ks:K(15,16,17,18),d:.7}]),()=>{S.kluc=0;say('Cvaklo to!',2);trapDown()})}
function zamknute(){const K=sn.bind(0,'tah');actAt(2072,true,PP([{ks:K(1,2,3,4),d:.5},{ks:K(5,6),d:.4,on:()=>sfx('rattle',.3,1.1)},{ks:K(7),d:.25},{ks:K(8,9),d:.45,on:()=>sfx('rattle',.35,1)},{ks:K(10),d:.25},{ks:K(11,12),d:.6}]),()=>say('Zamknuté. Kľúč musí byť niekde v dome.',4))}
// ---- kreslenie vecí ----
function drawUlohy(){for(const o of DRV){if(o.got||o.ruka||(o.f===KOM)!==ROOM())continue;shadow(o.x,o.y-2,50,.55);vec2('drevo',o.x,o.y,52,{jas:.62+.38*warmAt(o.f,o.x)});drawLad(o,82)}for(const q of HL)if(!q.hl)drawLad(q,q.n.k==='kufrik'?86:q.n.k==='vaza'?132:118,q.n.k==='kufrik'?0:1)}
function drawPac(){if(PAC.got||PAC.ruka)return;shadow(PAC.x,PAC.y,54,.5);vec2('pacidlo',PAC.x,PAC.y+2,26,{jas:.85});drawLad(PAC,72);const u=Math.max(0,Math.sin(S.t*1.7))**6;if(u>.02){g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(PAC.x-14,PAC.y-26,0,PAC.x-14,PAC.y-26,32);gr.addColorStop(0,'rgba(190,220,255,'+.5*u+')');gr.addColorStop(1,'rgba(150,190,255,0)');g.fillStyle=gr;g.fillRect(PAC.x-50,PAC.y-60,72,72);g.restore()}}
function drawRuka(){const c=S.act&&S.act.cur;for(const o of [PAC,...DRV,...GLA,...SHARDS,SVI])if(o.ruka&&c){const f=c.fl?-1:1,u=ease(o.ruka);if(o===SVI||SHARDS.includes(o)){const s=lerp(o===SVI?56:68,42,u),X=lerp(o.x,c.x+f*36,u),Y=lerp(FY(o.f)-24,c.y-88,u);if(o===SVI)g.drawImage(IMG.zivot,0,0,128,128,X-s/2,Y-s/2,s,s);else g.drawImage(IMG.ulomok,0,0,256,256,X-s/2,Y-s/2,s,s);continue}if(GLA.includes(o)){sklo(o.i,lerp(o.x,c.x+f*40,u),lerp(FY(o.f)-16,c.y-92,u),lerp(84,64,u),o.r*(1-u),.1);continue}vec2(o===PAC?'pacidlo':'drevo',lerp(o.x,c.x+f*40,u),lerp(o.y??FY(o.f),c.y-86,u),o===PAC?26:48,{fl:c.fl})}
  {const m=c&&/^~pole:(9|10|11)$/.exec(c.k);if(m){const f=c.fl?-1:1,o=m[1]==='9'?[24,57]:m[1]==='10'?[86,94]:[87,96];g.save();g.globalCompositeOperation='lighter';svetlo(c.x+f*o[0],c.y+4-o[1],46+6*Math.sin(S.t*21),'255,190,90',.75);g.restore()}} // zápalka
  for(const q of HL)if(q.let>0){const t=S.t-q.let;const T=1.1/TCIN;if(t>T||t<0){q.let=0;continue}g.save();g.globalAlpha=clamp(t*8,0,1)*clamp((T-t)*8,0,1);if(q.co==='kluc')vec2('kluc',q.rx,q.ry+4,23);else if(ok(IMG.zivot))g.drawImage(IMG.zivot,0,0,128,128,q.rx-22,q.ry-34,44,44);g.restore()}}
// ťuknutie na obrázok zobratej veci povie, čo to je (marti 27. 12. 15:12); stály nápis pri obrázku nie je
// olej do lampy (marti 27. 12.): kvapky za hádanky sa zbierajú cez všetky domy, minú sa až v tmavom finále
// lumi2.olej = {"dom1":n,"dom2":n}; každý dom si nechá najlepší výsledok
const olejCitaj=()=>{try{const o=JSON.parse(localStorage.getItem('lumi2.olej'));return o&&typeof o==='object'?o:{}}catch(e){return {}}},olejSpolu=o=>Object.values(o).reduce((a,n)=>a+(+n||0),0);
let OLEJ=olejSpolu(olejCitaj());
function olejDaj(n){const o=olejCitaj();o.dom2=Math.max(+o.dom2||0,n);try{localStorage.setItem('lumi2.olej',JSON.stringify(o))}catch(e){}OLEJ=olejSpolu(o)}
const olejText=n=>'+'+n+(n===1?' kvapka':n<5?' kvapky':' kvapiek')+' oleja do lampy';
const VEC={olej:()=>'Olej do lampy. Šetrím ho na tmavé miesta.',kluc:()=>'Starý kľúčik. Niečo ním odomknem.',pacidlo:()=>'Páčidlo. Otvorí aj to, čo sa nechce.',drevo:()=>drN()===3?'Suché drevo. To by na oheň mohlo stačiť.':'Suché drevo. Na poriadny oheň ho treba viac.',ulomok:()=>'Kúsky Mesiaca. Sú poschovávané po celom dome.',sklo:()=>'Farebné sklíčka. Patria do rozbitého okna.'};
let VPL=[];const TUK={k:'',t:-9};
function vecPlocha(k,x,y,w,h){const m=g.getTransform();VPL.push({k,x:m.a*x+m.e,y:m.d*y+m.f,w:w*m.a,h:h*m.d})}
function vecSkok(k,x,y,f){const u=(S.t-TUK.t)/.25,s=TUK.k===k&&u>=0&&u<1?1+.18*Math.sin(Math.PI*u):1;g.save();g.translate(x,y);g.scale(s,s);g.translate(-x,-y);f();g.restore()}
function vecPod(x,y){if(S.kon>0||S.pz||S.sk||S.death||S.show>0)return null;const o=TEL?22:6;let b=null,bd=1e9;for(const q of VPL){const dx=Math.max(q.x-x,0,x-q.x-q.w),dy=Math.max(q.y-y,0,y-q.y-q.h),d=Math.hypot(dx,dy);if(d<o&&d<bd){b=q;bd=d}}return b}
{const xy=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width*VW,(e.clientY-r.top)/r.height*VH]};
  cv.addEventListener('pointerdown',e=>{const q=vecPod(...xy(e));if(!q)return;TUK.k=q.k;TUK.t=S.t;say(VEC[q.k](),3);sfx('s-place',.2,1.5)});
  if(!MOB)cv.addEventListener('pointermove',e=>{const c=vecPod(...xy(e))?'pointer':'';if(cv.style.cursor!==c)cv.style.cursor=c})}
function drawBatoh(){let y=70;VPL=[];const box=(k,w,f)=>{const x=VW-276-w-Math.max(0,S.lives-3)*36;/* pri 4 a 5 sviečkach sa panel rozšíri doľava */vecPlocha(k,x,y,w,46);g.fillStyle='rgba(10,8,20,.62)';g.beginPath();g.roundRect(x,y,w,46,23);g.fill();vecSkok(k,x+w/2,y+23,()=>f(x));y+=52};
  if(S.kluc)box('kluc',62,x=>vec2('kluc',x+31,y+34,21));if(PAC.got&&!S.dv)box('pacidlo',62,x=>vec2('pacidlo',x+31,y+33,18));const n=drN();if(n&&!S.vlo)box('drevo',86,x=>{vec2('drevo',x+27,y+36,27);g.font='700 20px "EB Garamond",serif';g.textAlign='left';g.fillStyle='#dfe8ff';g.fillText(n+'/3',x+50,y+30)});
  if(SHARDS.some(q=>q.got))vecPlocha('ulomok',VW-128,70,116,46);if(glaN())vecPlocha('sklo',VW-140,122,128,46);
  if(OLEJ>0){const x=VW-140;vecPlocha('olej',x,174,128,46);g.fillStyle='rgba(10,8,20,.62)';g.beginPath();g.roundRect(x,174,128,46,23);g.fill();vecSkok('olej',x+36,197,()=>vec('lampa',x+36,216,39));g.font='700 22px "EB Garamond",serif';g.textAlign='left';g.fillStyle='#dfe8ff';g.fillText(OLEJ,x+64,205)}}
// čo môže Tor práve teraz použiť
function uloha(p){if(p.f===KOM)return PAC.got||Math.abs(p.x-PAC.x)>95?!S.elix&&!PAC.got&&vLade(PAC)&&Math.abs(p.x-SKB)<100?{lab:'▼ pozrieť skúmavky',D:kStolu}:null:vLade(PAC)?S.elix?{lab:'▼ poliať ľad',D:polejLad}:{lab:'▼ roztopiť ľad',D:skusLad}:{lab:'▼ zobrať páčidlo',D:()=>vezmi(PAC,()=>say('Páčidlo! Tým sa dá otvoriť aj to, čo sa nechce.',4))};
  if(p.f===0&&!lit(PEC)&&Math.abs(p.x-2680)<185)return !S.dv?PAC.got?{lab:'▼ vypáčiť dvierka',D:otvorPec}:{lab:'▼ pozrieť pec',D:pozriPec}:drN()===3?{lab:'▼ zakúriť v peci',D:zakur}:{lab:'▼ pozrieť pec',D:pozriPec};
  for(const o of DRV)if(!o.got&&o.f===p.f&&Math.abs(p.x-o.x)<84)return vLade(o)?{lab:'▼ roztopiť ľad',x:o.x,D:()=>rozmraz(o)}:{lab:'▼ zobrať drevo',x:o.x,D:()=>vezmi(o,()=>say(drN()===3?'Tri zväzky. To by na oheň mohlo stačiť.':'Suché drevo. ('+drN()+'/3)',3))};
  for(const q of HL)if(!q.hl&&q.f===p.f&&Math.abs(p.x-q.x)<84)return vLade(q)?{lab:'▼ roztopiť ľad',x:q.x,D:()=>rozmraz(q)}:{lab:'▼ prehľadať',x:q.x,D:()=>prehladaj(q)};return null}
// víchrica, na ktorú sa Mrazivá pani zmení: namaľované víry letia domom von do zimy
const VICH=[];function drawVich(){if(!ok(IMG.para)||!VICH.length)return;let l=S.t-(VICH.pt??S.t);VICH.pt=S.t;l=clamp(l,0,.05);for(const q of VICH){q.t+=l;q.x+=q.vx*l;q.y+=q.vy*l;const u=q.t/1.15;if(u<1)vir(q.i,q.x,q.y,q.w*(.7+u*.8),q.r+q.t*5,Math.sin(Math.PI*u)*.62)}while(VICH.length&&VICH[0].t>1.15)VICH.shift();if(!VICH.length)delete VICH.pt}
