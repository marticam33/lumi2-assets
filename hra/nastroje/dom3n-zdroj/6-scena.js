// ===== krátke scény =====
function scena(kroky,koniec){S.cut={kroky,i:0,t:0,koniec};S.p.vx=0;S.p.mv=false;S.p.hide=null;S.msg=null}
function updScena(dt){const c=S.cut;if(!c||!c.kroky)return;const k=c.kroky[c.i];if(!c.t&&k.on)k.on(c);c.t+=dt;if(k.fok)c.fok=k.fok;if(k.z)c.z=k.z;if(k.tik)k.tik(clamp(c.t/k.d,0,1),dt,c);if(c.t>=k.d||pressed.X){if(k.end)k.end(c);c.i++;c.t=0;if(c.i>=c.kroky.length){S.cut=null;c.koniec&&c.koniec()}}}
const EL={v:0,a:'hojdacka',i:0,x:3656,y:1545};
function uvod(){const p=S.p;p.x=40;FI.x=-60;S.snap=1;scena([{d:1.5,tik:(u,dt)=>{p.mv=true;p.vx=200;p.x=lerp(40,190,u);p.wd+=dt*200;FI.an='beh';FI.x=lerp(-60,85,u);FI.wd+=dt*200}},{d:.5,on:()=>{p.mv=false;p.vx=0;FI.an='sedi';FI.x=85}},
  {d:3.4,z:.85,fok:{x:1200,y:1100},on:()=>{EL.v=1;EL.a='silueta';sfx('h-chichot',.45)},tik:u=>{EL.i=u*15.9}},{d:1.4,z:ZK,fok:{x:300,y:1545},on:()=>{EL.v=0}}],()=>{S.q.vid.uvod=1;say('Ela! Je tam vnútri.',3.4)})}
function zazvon(){const p=S.p;S.q.zvon=1;S.q.srd=null;U.on=1;p.x=3110;p.y=FL[3].y;p.face=1;p.f=3;FI.st='za';FI.uloha=null;
  if(U.f===3)Object.assign(U,{f:1,x:2700});if(U.f===0)Object.assign(U,{f:1,x:1300});U.tr=null;U.y=FL[U.f].y;U.st='stoji';U.an=0;U.at=0;U.dl=99;U.dir=1;let w=0;
  scena([{d:4.6,z:.85,fok:{x:3110,y:470},on:()=>sfx('zvon-veza',.95),tik:(u,dt,c)=>{c.tz=(u*3%1)*15.9;S.zv=Math.sin(u*Math.PI*6-.7)*.34*Math.min(1,u*4)}},
   {d:3.6,z:1,fok:U,tik:(u,dt,c)=>{S.zv*=.985;c.uc=['koniec',u*23.9]},on:()=>{S.titul=['Zvoní? Tak teda… koniec vyučovania.',3.4]}},
   {d:3.2,fok:U,tik:(u,dt,c)=>{S.zv*=.985;U.x+=dt*165;w+=dt*165;c.uc=['chodi',cyk(w,215,24)]},end:()=>{S.q.zvon=2;U.on=0}},
   {d:1.8,fok:{x:3300,y:FL[1].y,f:1},on:()=>{sfx('door',.6)},tik:u=>{S.von=u},end:()=>{S.q.von=1}},{d:1.2,z:ZK,fok:p}],()=>{S.zv=0;say('Išiel domov. A nechal otvorené!',3.4)})}
function elaScena(){const p=S.p;S.q.zav=1;EL.v=1;EL.al=1;EL.x=SX;let w=0;FI.uloha=null;FI.st='za';
  scena([{d:3.8,z:1.35,fok:{x:3600,y:1500},on:()=>{sfx('ela-tu-som',.0);sfx('h-chichot',.5);FI.an='sedi'},tik:(u,dt)=>{EL.a='hojdacka';EL.i=S.t*7%16;}},
   {d:1.5,fok:{x:3600,y:1500},tik:(u,dt)=>{EL.a='hojdacka';EL.i=S.t*7%16;FI.an='beh';FI.dir=1;FI.f=1;FI.y=FL[1].y;FI.x=lerp(p.x-60,3585,u);FI.wd+=dt*300},end:()=>{sfx('bark',.5);FI.an='sedi'}},
   {d:3.2,fok:{x:3600,y:1500},tik:(u,dt)=>{EL.a='zlakne';EL.i=u*23.9;if(u<.45){p.mv=true;p.vx=150;p.x=Math.min(3500,p.x+dt*110);p.wd+=dt*110}else{p.mv=false;p.vx=0}},on:()=>{S.titul=['Fifo?… Kostlivec!',2.8]}},
   {d:1.7,fok:{x:3620,y:1500},tik:(u,dt)=>{EL.a='uteka';EL.i=S.t*15%16;EL.x+=dt*230;EL.al=1-ease(clamp(u*1.4-.3,0,1))}},
   {d:3.4,fok:{x:3600,y:1500},on:()=>{EL.v=0;say('Nespoznala ma. Ale viem, kam beží.',3.4)},tik:u=>{S.stopy=u}},{d:1.2,fok:{x:3600,y:1500},tik:u=>{S.tma=u}}],()=>{S.tma=0;S.q.zav=2;otvorFoto()})}
// ===== kreslenie domu =====
const cr=(x,y,w,h,f)=>{g.save();g.beginPath();g.rect(x,y,w,h);g.clip();f();g.restore()};
const LIST=Array.from({length:70},(_,i)=>[rnd(-96,96),rnd(-20,5),rnd(4,9),rnd(0,3),['#8a4a1c','#a8632a','#6e3a18','#b67a34'][i%4]]);
function nabytok(n){tien(n.x,n.y+6,n.w*.62,.5);vec(n.k,n.x,n.y);}
// dvere v bočnej stene vidno zboku, preto sa obrázok zúži a stúpa do diaľky
function dvereBok(x0,x1,yh0,yh1,yd0,yd1,al=1,co='dvere'){const q=ATL.veci[co][0],I=IMG.veci;if(!ok(I))return;const n=Math.abs(Math.round(x1-x0)),s=Math.sign(x1-x0);g.save();g.globalAlpha=al;for(let i=0;i<n;i+=2){const u=i/n,a=lerp(yh0,yh1,u),b=lerp(yd0,yd1,u);g.drawImage(I,q[0]+u*(q[2]-6),q[1],q[2]/n*2,q[3],x0+s*i,a,2.6,b-a)}g.fillStyle=co==='dvere'?'rgba(12,8,14,.6)':'rgba(12,8,14,.35)';g.beginPath();g.moveTo(x0,yh0);g.lineTo(x1,yh1);g.lineTo(x1,yd1);g.lineTo(x0,yd0);g.fill();g.restore()}
function drawDom(){const q=S.q;if(ok(IMG.dom)){g.drawImage(IMG.dom,0,0);if(S.cam<0){g.save();g.scale(-1,1);g.drawImage(IMG.dom,0,0,302,H,-2,0,302,H);g.restore()}}
  // zvon vo veži
  g.save();g.translate(3110,178);g.rotate(S.zv||0);if(ok(IMG.zvon))g.drawImage(IMG.zvon,-90,-8);if(q.zvon){vec('zvon-srdce',0,208,.62)}g.restore();if(q.zvon&&!(S.cut&&S.cut.i===0)){const p=new Path2D();const x=3110+Math.sin(S.zv||0)*-60;p.moveTo(x,372);p.quadraticCurveTo(3110,440,3110,512);lanoCiara(p,6)}
  // dvere na výťahu, dvere do veže, zadné dvere
  if(!q.vez)dvereBok(2836,2770,212,250,590,540);
  const vo=q.von?1:S.von||0;if(vo>0){g.save();g.globalAlpha=vo;const z=g.createLinearGradient(3350,0,3396,0);z.addColorStop(0,'#070c14');z.addColorStop(1,'#131c2a');g.fillStyle=z;g.beginPath();g.moveTo(3352,1242);g.lineTo(3392,1222);g.lineTo(3392,1546);g.lineTo(3352,1452);g.fill();g.restore();svetlo(3372,1400,150,'120,160,220',.1*vo)}
  // veci na stenách
  vec('kabatik',1046,1424);if(!q.kk)vec('kluc-katedra',1022,1236,.42);if(!q.kv)vec('kluc-veza',2620,742,.62);if(!q.srd&&!q.vyt&&!S.nes&&!q.zvon)vec('zvon-srdce',2626,1376,.9);
  if(S.kres>0||q.vid.kres||1)g.save(),g.translate(1370,890),g.rotate(-.04),g.scale(.16,.16),g.globalAlpha=.8,vec('kresba',0,0),g.restore();
  for(const n of NAB)nabytok(n);
  vec(q.mre||S.mre>.5?'paka1':'paka0',1937,1760,.8);vec(q.lav||S.lav>.5?'paka1':'paka0',2755,445,.8);
  // poklop a studňa
  if(S.popl||q.popl){vec('poklop',196,1524,1,Math.min(7,(q.popl===2?1:S.popl||0)*7.9));if(q.popl===2&&!q.vid.dole){vec('stuha',282,1540,.55)}}else{vec('poklop',196,1524,1,0);for(const l of LIST){g.save();g.translate(196+l[0],1520+l[1]);g.rotate(l[3]);g.fillStyle=l[4];g.beginPath();g.ellipse(0,0,l[2],l[2]*.45,0,0,7);g.fill();g.restore()}}
  if(!q.popl){g.save();g.globalAlpha=.55+.2*Math.sin(S.t*2);vec('stopy',250,1552,.42);g.restore()}
  // nástrahy pri zemi
  for(const n of PAS)vec('pasca',n.x,FL[n.f].y+4,.8,n.t>0?Math.min(7,n.t*30):0);
  {const u=KNI.t;if(u<=.01||u>5.5)vec('knihy',KNI.x+100,FL[3].y-10,1,0);else vec('knihy',KNI.x+100,FL[3].y-10,1,u<.75?1+Math.sin(u*50)*.9:Math.min(15,2+(u-.75)*24))}
  vec('kruhy',KRU.x,KRU.y,1,cyk(S.t*2.2,Math.PI*2,16));
  if(GLO.st){tien(GLO.x,FL[2].y+3,50);vec('globus',GLO.x,FL[2].y+5,.95,cyk(GLO.r,370,16),GLO.dir<0)}
  // zbieranie
  const vl=(f,x)=>FL[f].y-34+Math.sin(S.t*2+x)*5;ULO.forEach(([f,x],i)=>{if(q.ul.includes(i)||!ok(IMG.ulomok))return;const y=vl(f,x);svetlo(x,y,64,'150,200,255',.4);const I=IMG.ulomok,k=I.naturalWidth/8;g.drawImage(I,(S.t*8|0)%8*k,0,k,I.naturalHeight,x-28,y-28,56,56)});
  FOT.forEach(([f,x],i)=>{if(q.fo.includes(i)||!ok(IMG.foto))return;const y=vl(f,x)+8;svetlo(x,y,52,'255,215,150',.35);g.save();g.translate(x,y);g.rotate(.25*Math.sin(S.t+i));g.fillStyle='#efe2c4';g.fillRect(-22,-16,44,32);g.drawImage(IMG.foto,120+i*120,150,190,132,-19,-13,38,26);g.restore()});
  SVI.forEach(([f,x],i)=>{if(q.sv.includes(i)||!ok(IMG.zivot))return;const y=vl(f,x)+4;svetlo(x,y-10,80,'255,180,90',.45);const I=IMG.zivot,k=I.naturalWidth/2;g.drawImage(I,0,0,k,I.naturalHeight,x-26,y-30,52,52)});
  if(S.pad)vec(S.pad.n,S.pad.x,S.pad.y,S.pad.t?.9:.5);if(q.srd&&!S.pad){svetlo(q.srd.x,FL[q.srd.f].y-30,70,'255,200,120',.25);vec('zvon-srdce',q.srd.x,FL[q.srd.f].y+2,.9)}
  if(S.vz>0&&q.vyt===1)for(const [y,h] of [[1312,120],[868,120],[318,100]])svetlo(VYT,y,90,'255,200,120',.5*clamp(1-Math.abs(lerp(1345,440,S.vz)-y)/170,0,1));
  // lávka cez dieru
  vec('lavka',DIERA[1]+6,566,1,S.lav*11.9)}
function drawVpredu(){const q=S.q;{const z=ease(S.mre)*370;cr(1700,1606,300,470,()=>dvereBok(MRE-34,MRE+22,1606-z,1640-z,2052-z,1912-z,1,'mreza'))}
  // stĺpy medzi izbami stoja pred postavami
  if(ok(IMG.dom))for(const [x,y,w,h] of [[1896,1105,40,445],[1830,619,40,430],[1832,170,40,380],[2832,110,40,440]])g.drawImage(IMG.dom,x,y,w,h,x,y,w,h);
  if(S.stopy>0){cr(3530,1400,310*S.stopy,300,()=>{g.globalAlpha=.85;vec('stopy',3690,1562,.8);g.globalAlpha=1});svetlo(3530+250*S.stopy,1550,150,'150,200,255',.16)}}
function drawEla(){const a=EL.a;if(!EL.v||a==='silueta')drawSed('uteka');if(!EL.v)return;if(a==='silueta'){const u=EL.i/15.9;lit('ela','silueta',EL.i,1130+u*150,FL[2].y-30,false,1,.55,Math.sin(Math.PI*clamp(u*1.05,0,1)))}else{drawSed(a);lit('ela',a,EL.i,EL.x,a==='uteka'?1545:1512,false,1,0,EL.al??1)}}
// reťaze hojdačky po trám: v obrázkoch siahajú len 194 px nad zem, vyššie ich dokreslí kód od toho istého miesta
const SX=3656,RET={hojdacka:[[-3,51],[-5,49],[-11,45],[-17,38],[-25,32],[-32,26],[-37,21],[-37,21],[-34,24],[-29,29],[-21,35],[-14,41],[-8,47],[-4,50],[-2,52],[-2,52]],zlakne:[[-3,51],[-5,51],[-12,47],[-19,41],[-19,42],[-10,50],[-2,57],[2,60],[1,57],[-3,53],[-8,47],[-9,46],[-6,47],[7,56],[12,61],[16,67],[21,72],[25,75],[27,77],[25,75],[15,66],[3,55],[6,58],[18,69]]};
function drawSed(a){const r=a==='uteka'?[-3,49]:RET[a][Math.floor(EL.i)%RET[a].length];if(a==='uteka')spr(g,'ela','sedadlo',0,SX,1512);for(let i=0;i<2;i++){const p=[SX+r[i],1320],q=[SX+[0,50][i],1124];for(const [c,w,d] of [['#23252c',5,[]],['#6f7480',3,[6,3]]]){g.strokeStyle=c;g.lineWidth=w;g.setLineDash(d);g.beginPath();g.moveTo(...p);g.lineTo(...q);g.stroke()}g.setLineDash([])}}
function drawAim(){const a=S.aim;if(!a)return;const r=rameno(),u=uhol(),vx=Math.cos(u)*a.v,vy=-Math.sin(u)*a.v,c=a.c;let h=1;for(let i=1;i<26;i++){const t=i*.036,x=r.x+vx*t,y=r.y+vy*t+GR*t*t/2;h=Math.min(h,Math.hypot(x-c.tx,y-c.ty)/48);g.fillStyle='rgba(255,236,190,'+(.95-i*.03)+')';g.beginPath();g.arc(x,y,7-i*.16,0,7);g.fill()}
  g.strokeStyle=h<1?'#ffe08a':'rgba(255,236,190,.6)';g.lineWidth=h<1?7:4;g.beginPath();g.arc(c.tx,c.ty,44+4*Math.sin(S.t*6),0,7);g.stroke()}
// ===== obraz =====
function kamera(dt){const p=S.p,c=S.cut&&S.cut.fok,cz=S.cut?S.cut.z||ZK:ZK,Z=S.Z=S.snap?cz:S.Z+(cz-S.Z)*(1-Math.exp(-dt*2.2)),w=VW/Z,h=VH/Z,F=S.aim?{x:(p.x+S.aim.c.tx)/2,y:p.y}:S.ruka&&S.ruka.st==='leti'?{x:S.ruka.x,y:p.y}:c||p,lx=c||S.aim?0:p.face*70;const tx=clamp(F.x+lx-w/2,MOB?-300:0,W-w),ty=clamp(F.y-150-h/2-(TEL?20:60),0,H-h);if(S.snap){S.cam=tx;S.camY=ty;S.snap=0;return}const k=1-Math.exp(-dt*(c?2.6:3.4));S.cam+=(tx-S.cam)*k;S.camY+=(ty-S.camY)*k}
let VPL=[];
const VEC={'kluc-katedra':'Kľúčik od katedry.','kluc-veza':'Ťažký kľúč od veže.','zvon-cap':'Čap. Na ňom zvon visí.','zvon-lano':'Lano od zvona.','zvon-srdce':'Srdce zvona. Bez neho zvon mlčí.'};
function drawHUD(){const q=S.q;g.textAlign='left';VPL=[];const n=Math.max(3,S.lives);g.save();g.translate(VW,0);g.scale(UI,UI);let x=-14-n*36;g.fillStyle='rgba(10,8,20,.62)';g.beginPath();g.roundRect(x-8,12,n*36+14,48,24);g.fill();if(ok(IMG.zivot))for(let i=0;i<n;i++){const I=IMG.zivot,k=I.naturalWidth/2;g.drawImage(I,i<S.lives?0:k,0,k,I.naturalHeight,x+i*36,16,38,38)}
  const po=(t,ik,w)=>{x-=w+14;g.fillStyle='rgba(10,8,20,.62)';g.beginPath();g.roundRect(x-8,12,w,48,24);g.fill();ik(x);g.font='700 21px "EB Garamond",serif';g.fillStyle='#dfe8ff';g.fillText(t,x+38,43)};
  if(q.ul.length)po(q.ul.length+'/6',x=>ok(IMG.ulik)&&g.drawImage(IMG.ulik,x,20,32,32),84);if(q.fo.length)po(q.fo.length+'/6',x=>{g.fillStyle='#efe2c4';g.fillRect(x+2,24,32,23);if(ok(IMG.foto))g.drawImage(IMG.foto,540,310,150,100,x+4,26,28,19)},86);
  const I=[];if(q.kk&&!q.kat)I.push('kluc-katedra');if(q.kv&&!q.vez)I.push('kluc-veza');if(!q.zvon){if(q.cap)I.push('zvon-cap');if(q.lano)I.push('zvon-lano');if(S.nes)I.push('zvon-srdce')}let ix=-60;for(const k of I){g.fillStyle='rgba(10,8,20,.62)';g.beginPath();g.arc(ix+16,92,25,0,7);g.fill();vec(k,ix+16,111,.4);VPL.push([k,VW+(ix+16)*UI,92*UI,30*UI]);ix-=58}g.restore();
  const N0=near();S.hint=N0;if(N0&&!S.cut){const sx=clamp((S.p.x-S.cam)*S.Z,160,VW-160),sy=Math.max(120,(S.p.y-S.p.jh-S.camY)*S.Z-132);g.save();g.translate(sx,sy);g.scale(UI,UI);pilulka(N0.lab,0,0,'600 21px','#ffe9b8',460);g.restore()}
  if(S.nes&&!N0)raz('poloz',MOB?'▼ srdce položí.':'▼ srdce položí na zem.',3);
  const m=S.msg;if(m){const a=clamp(Math.min(m.a*5,(m.d-m.a)*4),0,1);g.save();g.globalAlpha=a;g.font='600 23px "EB Garamond",serif';g.textAlign='center';const L=90,mw=(VW-L-Math.max(300,-x*UI+20))/UI,tw=g.measureText(m.t).width;let R=[m.t];if(tw+40>mw){const s=m.t.split(' ');let k=1;while(k<s.length-1&&s.slice(0,k).join(' ').length<m.t.length/2)k++;R=[s.slice(0,k).join(' '),s.slice(k).join(' ')]}const w=Math.min(mw,Math.max(...R.map(r=>g.measureText(r).width))+40);g.translate(clamp(VW/2,L+w*UI/2,L+(mw-w/2)*UI),14);g.scale(UI,UI);g.fillStyle='rgba(10,8,22,.8)';g.beginPath();g.roundRect(-w/2,0,w,18+26*R.length,22);g.fill();g.fillStyle='#f3e9d2';R.forEach((r,i)=>g.fillText(r,0,29+26*i,w-26));g.restore()}
  const t=S.titul;if(t){pilulka(t[0],VW/2,VH-60,'600 '+Math.round(27*Math.min(1.15,UI))+'px','#ffe3a3')}
  if(S.kres>0){const a=clamp(Math.min((4.6-S.kres)*4,S.kres*3),0,1);g.save();g.globalAlpha=a;g.fillStyle='rgba(5,4,10,.6)';g.fillRect(0,0,VW,VH);g.translate(VW/2,VH/2+190);g.rotate(-.03);g.shadowColor='#000';g.shadowBlur=30;vec('kresba',0,0,1.25);g.restore()}}
function drawKoniec(){const k=S.kon,a=clamp(k*1.4,0,1);g.fillStyle='#070610';g.fillRect(0,0,VW,VH);if(ok(IMG.dom)){g.globalAlpha=.5*a;const s=Math.max(VW/W,VH/H)*1.25;g.drawImage(IMG.dom,VW-W*s,VH-H*s*.93,W*s,H*s);g.globalAlpha=1}const q=g.createLinearGradient(0,0,0,VH);q.addColorStop(0,'rgba(7,6,16,.85)');q.addColorStop(.6,'rgba(7,6,16,.35)');q.addColorStop(1,'rgba(7,6,16,.92)');g.fillStyle=q;g.fillRect(0,0,VW,VH);
  if(ok(IMG.mes0)&&ok(IMG.mes1)){} g.globalAlpha=a;g.textAlign='center';g.fillStyle='#ffe3a3';g.font='700 56px "EB Garamond",serif';g.fillText('Škola po zvonení',VW/2,150);g.font='500 28px "EB Garamond",serif';g.fillStyle='#f3e9d2';g.fillText('Elina stopa svieti cez pole ku kolotoču.',VW/2,204);
  const R=[['ulik',S.q.ul.length+'/6','úlomky Mesiaca'],['foto',S.q.fo.length+'/6','kúsky fotografie']];R.forEach(([i,t,n],z)=>{const x=VW/2+(z?150:-150);if(ok(IMG[i]))i==='foto'?g.drawImage(IMG.foto,x-48,250,96,54):g.drawImage(IMG[i],x-30,246,60,60);g.font='700 32px "EB Garamond",serif';g.fillStyle='#fff';g.fillText(t,x,346);g.font='500 21px "EB Garamond",serif';g.fillStyle='#cdb9e6';g.fillText(n,x,374)});
  tien(VW/2-60,602,60);spr(g,'tor','stojan',0,VW/2-60,604);spr(g,'fifo','sedi',cyk(k,1.4,7),VW/2+50,604,true);if(k>1.6)pilulka('▼ ísť ďalej na kolotoč',VW/2,660,'600 26px','#ffe9b8');g.globalAlpha=1}
function render(){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#07050c';g.fillRect(0,0,VW,VH);if(S.kon>0){drawKoniec();return}if(S.mini){S.mini.k==='zvon'?drawZvon():drawFoto();return}
  g.save();g.scale(S.Z,S.Z);g.translate(-S.cam,-S.camY);drawDom();drawUcitel(true);drawFifo(true);drawTor(true);if(S.p.hide&&S.p.hide.k!=='stojan')vec(S.p.hide.k,S.p.hide.x,S.p.hide.y);drawEla();drawUcitel(false);drawFifo(false);
  if(S.cut&&S.cut.tz!=null&&S.cut.i===0){tien(3110,562,56);lit('tor','zvoni',S.cut.tz,3110,564,false)}else drawTor(false);
  const h=S.ruka;if(h&&h.st!=='nesie'){g.save();g.translate(h.x,h.y);g.rotate(h.st==='leti'?h.r:0);vec('ruka',0,h.st==='leti'?16:8,.85);g.restore()}drawVpredu();drawAim();
  for(const q of S.prach){g.globalAlpha=1-q.t/q.l;g.fillStyle='rgb('+q.c+')';g.beginPath();g.ellipse(q.x,q.y,q.r,q.r*.6,q.t*9,0,7);g.fill()}g.globalAlpha=1;drawHviezdy();
  // hmla na dvore
  if(!S.q.dole||S.q.von)for(let i=0;i<5;i++){const x=S.q.von?3480+i*90:20+i*90;svetlo(x+Math.sin(S.t*.3+i)*30,1470,150,'110,130,170',.1)}
  g.restore();if(!S.cut)drawHUD();else if(S.titul)pilulka(S.titul[0],VW/2,VH-60,'600 '+Math.round(27*Math.min(1.15,UI))+'px','#ffe3a3');else if(S.msg)pilulka(S.msg.t,VW/2,VH-60,'600 '+Math.round(25*Math.min(1.15,UI))+'px');
  if(S.tma>0){g.fillStyle='rgba(6,6,14,'+S.tma+')';g.fillRect(0,0,VW,VH)}if(S.flash>0){const a=clamp(Math.min(1.4-S.flash,S.flash)/.55,0,1);g.fillStyle='rgba(6,8,20,'+ease(a)+')';g.fillRect(0,0,VW,VH)}}
// ===== zvuk =====
function hudba(dt){if(!started)return;const mu=LSET.mute?0:LSET.mus??1,fx=LSET.mute?0:LSET.sfx??1,ho=U.on&&U.st==='honi'&&!S.cut||S.death,k=1-Math.exp(-dt*3),to=(a,v)=>{a.volume=clamp(a.volume+(v-a.volume)*k,0,1)};to(AU.mus,mu*(ho?.03:S.cut&&S.q.zvon===1?.08:.34));to(AU.chase,mu*(ho?.42:0));
  const p=S.p,d=Math.hypot(U.x-p.x,(U.y-p.y)*1.5);to(AU.kluce,U.on&&!S.cut&&!S.mini&&U.mv&&!U.ticho&&U.st!=='honi'?fx*.5*clamp(1-d/1900,0,1):0)}
// ===== pamätanie postupu v lumi2.postup.dom3 =====
const POS=(()=>{const K='lumi2.postup',vs=()=>{try{const o=JSON.parse(localStorage.getItem(K));return o&&typeof o==='object'?o:{}}catch(e){return {}}},pis=d=>{const o=vs();if(d)o.dom3=d;else delete o.dom3;try{localStorage.setItem(K,JSON.stringify(o))}catch(e){}};let n=0,kon=0;
  const uloz=()=>{const p=S.p;if(kon||S.t<3||S.cut||S.mini||S.act||S.death||S.flash>0||p.tr||p.hide||p.jh||p.pad||S.ruka||S.pad||S.nes||FI.uloha||S.lives<1||S.q.zvon===1||S.q.zav)return;pis({v:3,q:S.q,f:p.f,x:Math.round(p.x),l:S.lives,u:U.on})};
  addEventListener('pagehide',uloz);document.addEventListener('visibilitychange',()=>{if(document.hidden)uloz()});
  return {obnov(){const d=vs().dom3;if(!d||d.v!==3||!FL[d.f]||!isFinite(d.x))return false;S.q=Object.assign(q0(),d.q);const p=S.p,q=S.q;p.f=d.f;p.x=clamp(d.x,xMin(d.f),xMax(d.f));p.y=FL[d.f].y;S.lives=clamp(d.l|0,1,5);S.popl=q.popl===2?1:0;S.lav=q.lav;S.mre=q.mre;if(d.u&&!q.zvon){U.on=1;U.f=p.f===1?3:1;U.x=1300;U.y=FL[U.f].y;ciel()}Object.assign(FI,{f:p.f,x:p.x-100,y:p.y});S.safeT=5;S.snap=1;return true},tik(dt){n+=dt;if(n>2){n=0;uloz()}},hotovo(){kon=1;pis(null)}}})();
// ===== hlavná slučka =====
// v minihrách a v scénach šípky na telefóne nezavadzajú, labka je len vtedy, keď Fifo môže štekať
const TL=[document.getElementById('labka'),document.getElementById('touch')];let tlS='';
function tlacidla(){const a=S.q.dole&&!S.cut&&!S.mini&&!S.kon&&S.q.zvon<1?1:0,b=S.mini||S.cut&&S.cut.kroky?0:1,o=FI.hv>0?.45:1,m=TEL&&S.mini?1:0,k=a+'|'+b+'|'+o+'|'+m;if(k===tlS)return;tlS=k;TL[0].style.display=a?'block':'none';TL[0].style.opacity=o;if(TL[1])TL[1].style.visibility=b?'':'hidden';
  // na telefóne ♪ a 🔊 ležia v druhom stĺpci nad útržkami, počas minihry preto zmiznú
  for(const e of document.querySelectorAll('.znova.hudba,.znova.zvuk'))e.style.visibility=m?'hidden':''}
function update(dt){S.t+=dt;tlacidla();const c=()=>{for(const k in pressed)pressed[k]=false;KLIK=null};if(S.kohut){hudba(dt);c();return}
  if(S.kon>0){S.kon+=dt;if(S.kon>1.8&&(pressed.D||pressed.U||KLIK))LUMI2HUB.go(4);else if(pressed.X)LUMI2HUB.go(0);hudba(dt);c();return}
  if(S.mini){S.mini.k==='zvon'?updZvon(dt):updFoto(dt);hudba(dt);c();return}
  if(pressed.X&&!(S.cut&&S.cut.kroky)){LUMI2HUB.go(0);c();return}
  if(S.msg){S.msg.a+=dt;if(S.msg.a>S.msg.d)S.msg=null}if(S.titul){S.titul[1]-=dt;if(S.titul[1]<=0)S.titul=null}if(S.kres>0)S.kres-=dt;S.safeT=Math.max(0,S.safeT-dt);
  if(KLIK){const v=VPL.find(q=>Math.hypot(q[1]-KLIK[0],q[2]-KLIK[1])<q[3]);if(v){say(VEC[v[0]],3)}}
  for(const a of ['hviezdy','prach']){for(const q of S[a]){q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=(a==='prach'?700:90)*dt}S[a]=S[a].filter(q=>q.t<q.l)}
  if(S.flash>0){const o=S.flash;S.flash=Math.max(0,o-dt);if(o>.7&&S.flash<=.7)znova();kamera(dt);hudba(dt);c();return}
  if(S.death){updSmrt(dt);updUcitel(dt);kamera(dt);hudba(dt);c();return}
  const p=S.p;if(S.q.mre)S.mre=Math.min(1,S.mre+dt);if(S.q.lav)S.lav=Math.min(1,S.lav+dt);if(S.cut){updScena(dt);if(FI.uloha)updFifo(dt)}
  else{if(pressed.F)labka();if(S.act)tikAct(dt);else if(S.aim){S.aim.t+=dt;if(pressed.D&&S.aim.t>.25)hod();else if((pressed.L||pressed.R)&&S.aim.t>.3)S.aim=null}else if(S.ruka){p.mv=false;p.vx=0}
    else if(S.auto){keys.D=true;if(p.tr){p.tr.hore?0:0;updTor(dt)}if(!p.tr){S.auto=0;keys.D=false;if(p.f===0&&!S.q.dole){S.q.dole=1;p.x=236;p.face=1;Object.assign(FI,{f:0,x:210,y:FL[0].y});S.snap=0;say('Chodba popod školu. Ideme, Fifo.',3)}}}
    else updTor(dt);
    updUcitel(dt);updFifo(dt);updNastrahy(dt);updZber();if(S.q.von&&!S.q.zav&&p.f===1&&p.x>3440&&!p.jh)elaScena()}
  if(S.ruka)updRuka(dt);updPad(dt);if(S.cas.length){const v=S.cas;S.cas=[];for(const c of v){c.t-=dt;if(c.t<=0)c.fn();else S.cas.push(c)}}POS.tik(dt);kamera(dt);hudba(dt);c()}
window.LUMI2={S,U,FI,SCH,start,krokTr,GLO,KNI,PAS,FL,near,update,render,hod,uhol,lanoVedie,otocLano,otvorFoto,zazvon,elaScena,EL,keys,pressed,cv,schovaj,NAB,tp(f,x){S.p.f=f;S.p.x=x;S.p.y=FL[f].y;S.p.tr=S.p.hide=null;S.snap=1}};
if(POS.obnov())say('Pokračujem tam, kde som skončil.',3.5);else uvod();
let last=performance.now();
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;if(!window.LUMI2.stop){update(dt);render()}requestAnimationFrame(loop)}
requestAnimationFrame(loop);
