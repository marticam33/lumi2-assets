// LUMI 2 – minihry (krátke 15–30 s hry v kľúčovom momente domu)
// Použitie: LUMI2MINI.start(typ, nastavenia, poVyhre, zvuk) · update(dt, vstup) · draw(g) · active()
// Ovládanie len šípkami (← → ↑ ↓) a medzerníkom/Enterom, aby to šlo aj na dotykovom displeji.
window.LUMI2MINI=(function(){
const TAU=Math.PI*2,VW=1280,VH=720,clamp=(v,a,b)=>v<a?a:v>b?b:v,rnd=(a,b)=>a+Math.random()*(b-a);
let M=null;
const ok=i=>i.tap('J')||i.tap('E')||i.tap('D');           // potvrdenie
const held=i=>i.keys.J||i.keys.E||i.keys.D;
function rr(g,x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r)}
function txt(g,s,x,y,f,c,al='center'){g.font=f;g.fillStyle=c;g.textAlign=al;g.fillText(s,x,y)}
function snd(n,v,r){M&&M.ctx.play&&M.ctx.play(n,v,r)}
function tone(f,d,t,v,s,dl){M&&M.ctx.tone&&M.ctx.tone(f,d,t,v,s,dl)}

// obrázky od Groka (img/minihry); kým sa nenačítajú, kreslí sa kódom
const MI={};for(const k of ['koliesko','siska','tabula','nota-cervena','nota-zlta','nota-modra','cifernik','zrkadielko','okno-mesiac','gombik','cievka','klucik','pruzina','skatula','pas']){const im=new Image();im.src='img/minihry/'+k+'.webp';MI[k]=im}
// pohyblivé časti miniher od Groka (PRIORITA 15 E): img/minihry/anim.webp, 8 snímok na vec, zjednotený výrez
const MA={"m1-koliesko":{"w":215,"h":220,"f":[[0,0],[217,0],[434,0],[651,0],[868,0],[1085,0],[1302,0],[1519,0]]},"m10-piesok":{"w":124,"h":220,"f":[[1736,0],[1862,0],[0,222],[126,222],[252,222],[378,222],[504,222],[630,222]]},"m2-burka-chyta":{"w":211,"h":220,"f":[[756,222],[969,222],[1182,222],[1395,222],[1608,222],[1821,222],[0,444],[213,444]]},"m2-kost-let":{"w":220,"h":217,"f":[[426,444],[648,444],[870,444],[1092,444],[1314,444],[1536,444],[1758,444],[0,666]]},"m3-kriedove-dvere":{"w":153,"h":220,"f":[[222,666],[377,666],[532,666],[687,666],[842,666],[997,666],[1152,666],[1307,666]]},"m4-flasinet":{"w":200,"h":220,"f":[[1462,666],[1664,666],[0,888],[202,888],[404,888],[606,888],[808,888],[1010,888]]},"m5-ihla":{"w":202,"h":220,"f":[[1212,888],[1416,888],[1620,888],[1824,888],[0,1110],[204,1110],[408,1110],[612,1110]]},"m6-stanicne-hodiny":{"w":180,"h":220,"f":[[816,1110],[998,1110],[1180,1110],[1362,1110],[1544,1110],[1726,1110],[0,1332],[182,1332]]},"m7-maska-otocka":{"w":192,"h":220,"f":[[364,1332],[558,1332],[752,1332],[946,1332],[1140,1332],[1334,1332],[1528,1332],[1722,1332]]},"m8-zrkadlo-otocka":{"w":106,"h":220,"f":[[1916,1332],[0,1554],[108,1554],[216,1554],[324,1554],[432,1554],[540,1554],[648,1554]]},"m9-pas":{"w":220,"h":132,"f":[[756,1554],[978,1554],[1200,1554],[1422,1554],[1644,1554],[0,1776],[222,1776],[444,1776]]}},MAI=new Image();MAI.src='img/minihry/anim.webp?v=2101w';
function anim(g,k,i,x,y,h,flip,w){const d=MA[k];if(!d||!MAI.complete||!MAI.naturalWidth)return false;i=((i|0)%d.f.length+d.f.length)%d.f.length;w=w||h*d.w/d.h;const [sx,sy]=d.f[i];g.save();g.translate(x,y);if(flip)g.scale(-1,1);g.drawImage(MAI,sx,sy,d.w,d.h,-w/2,-h/2,w,h);g.restore();return true}
function pic(g,k,x,y,h,rot,w){const im=MI[k];if(!im||!im.complete||!im.naturalWidth)return false;w=w||im.naturalWidth/im.naturalHeight*h;g.save();g.translate(x,y);if(rot)g.rotate(rot);g.drawImage(im,-w/2,-h/2,w,h);g.restore();return true}
// ---------------- typy miniher ----------------
const T={};

// Dom 1: ozubené kolieska – otoč každé koliesko tak, aby šípka ukazovala na susedné
T.gears={
  init(st){st.n=4;st.sel=0;st.rot=[1,3,2,1];st.need=[0,2,0,2];st.spin=0;st.win=0},
  help:'← → vyber koliesko · ↑ alebo medzerník ho otočí. Všetky šípky musia ukazovať na ďalšie koliesko.',
  update(st,dt,i){if(st.win){st.spin+=dt*3;return st.spin>4?'win':null}
    if(i.tap('L'))st.sel=(st.sel+st.n-1)%st.n;if(i.tap('R'))st.sel=(st.sel+1)%st.n;
    if(i.tap('U')||ok(i)){st.rot[st.sel]=(st.rot[st.sel]+1)%4;tone(300+st.sel*80,.12,'square',.05);tone(1800,.03,'square',.03)}
    if(st.rot.every((r,k)=>r===st.need[k])){st.win=1;snd('gong',.5)}return null},
  draw(g,st){const cx=[330,540,750,960],cy=[400,330,400,330];
    g.fillStyle='#2a1c14';rr(g,170,170,940,400,30);g.fill();
    for(let k=0;k<4;k++){const x=cx[k],y=cy[k],a=st.rot[k]*TAU/4+(st.win?(k%2?-1:1)*st.spin:0);
      g.save();g.translate(x,y);g.rotate(a);g.fillStyle=st.sel===k&&!st.win?'#e8c070':'#b08840';
      if(pic(g,'koliesko',0,0,212)){g.fillStyle='rgba(40,24,10,.72)';g.beginPath();g.arc(0,0,52,0,TAU);g.fill()}else{g.beginPath();for(let t=0;t<16;t++){const b=t*TAU/16;g.lineTo(Math.cos(b)*96,Math.sin(b)*96);g.lineTo(Math.cos(b+.12)*96,Math.sin(b+.12)*96);g.lineTo(Math.cos(b+.2)*78,Math.sin(b+.2)*78);g.lineTo(Math.cos(b+.38)*78,Math.sin(b+.38)*78)}g.fill();
      g.fillStyle='#5a3a1c';g.beginPath();g.arc(0,0,58,0,TAU);g.fill()}
      // šípka (0 = doprava)
      const good=st.rot[k]===st.need[k];g.fillStyle=good?'#9fe0a0':'#fff0c8';g.beginPath();g.moveTo(54,0);g.lineTo(18,-18);g.lineTo(18,-7);g.lineTo(-30,-7);g.lineTo(-30,7);g.lineTo(18,7);g.lineTo(18,18);g.fill();g.restore();
      if(st.sel===k&&!st.win){g.strokeStyle='#ffe3a3';g.lineWidth=4;g.beginPath();g.arc(x,y,112,0,TAU);g.stroke()}}
    // kam má ukazovať
    for(let k=0;k<4;k++){const x=cx[k],y=cy[k],a=st.need[k]*TAU/4;g.fillStyle='rgba(159,224,160,.5)';g.beginPath();g.arc(x+Math.cos(a)*126,y+Math.sin(a)*126,8,0,TAU);g.fill()}}
};

// Dom 2: Búrka chytá kosti, šišky nie
T.catch={
  init(st){st.x=640;st.items=[];st.t=0;st.got=0;st.next=.4;st.face=1;st.anim=0;st.bad=0},
  help:'← → behaj s Búrkou. Chyť 8 kostí za 35 sekúnd, šišky nechaj tak!',
  update(st,dt,i){st.t+=dt;st.anim+=dt;const d=(i.keys.R?1:0)-(i.keys.L?1:0);if(d)st.face=d;st.x=clamp(st.x+d*560*dt,220,1060);
    if((st.next-=dt)<=0){st.next=rnd(.35,.7)*(st.t>15?.8:1);st.items.push({x:rnd(240,1040),y:150,v:rnd(220,320)+st.t*6,bad:Math.random()<.28,r:rnd(-3,3)})}
    for(const it of st.items){it.y+=it.v*dt;it.r+=dt*3;
      if(!it.gone&&it.y>520&&it.y<600&&Math.abs(it.x-st.x)<80){it.gone=1;if(it.bad){st.got=Math.max(0,st.got-1);st.bad=.5;snd('bonk',.5)}else{st.got++;snd('pick',.5,1.1+st.got*.03)}}
      if(it.y>640)it.gone=1}
    st.items=st.items.filter(i=>!i.gone);if(st.bad>0)st.bad-=dt;
    if(st.got>=8){snd('bark',.6);return 'win'}if(st.t>35+(M.fails||0)*8)return 'fail';return null},
  draw(g,st){const gr=g.createLinearGradient(0,140,0,620);gr.addColorStop(0,'#14203a');gr.addColorStop(1,'#2c3a24');g.fillStyle=gr;rr(g,180,140,920,480,24);g.fill();
    g.fillStyle='#3a4a2a';g.fillRect(180,580,920,40);
    for(const it of st.items){g.save();g.translate(it.x,it.y);g.rotate(it.r);if(it.bad){if(!pic(g,'siska',0,0,54)){g.fillStyle='#7a5230';g.beginPath();g.ellipse(0,0,14,22,0,0,TAU);g.fill();g.strokeStyle='#4a2e18';g.lineWidth=2;for(let k=-2;k<3;k++){g.beginPath();g.moveTo(-14,k*8);g.lineTo(14,k*8+4);g.stroke()}}}
      else if(g.rotate(-it.r),anim(g,'m2-kost-let',it.r*2.6,0,0,52)){}else{g.fillStyle='#f2e8cc';g.fillRect(-18,-5,36,10);for(const [a,b] of [[-19,-6],[-19,6],[19,-6],[19,6]]){g.beginPath();g.arc(a,b,7,0,TAU);g.fill()}}g.restore()}
    const y=590,k=st.bad>0?'burka-sedi':'burka-bezi-'+(1+Math.floor(st.anim*12)%8);
    if(anim(g,'m2-burka-chyta',st.bad>0?0:Math.floor(st.anim*11),st.x,y-68,140,st.face<0)){}else if(window.sprReady&&sprReady('burka'))sprDraw(g,'burka',k,st.x,y,st.face<0,.55);
    else{g.fillStyle='#8a5a34';g.beginPath();g.ellipse(st.x,y-40,60,34,0,0,TAU);g.fill();g.beginPath();g.arc(st.x+st.face*50,y-74,30,0,TAU);g.fill()}
    txt(g,'🦴 '+st.got+' / 8',220,186,'600 31px "EB Garamond"','#ffe3a3','left');txt(g,Math.max(0,Math.ceil(35+(M.fails||0)*8-st.t))+' s',1060,186,'600 31px "EB Garamond"','#e9dcc0','right')}
};

// Dom 3: nakresli kriedou dvere podľa bodiek
T.trace={
  init(st){const P=[];const W='#f4f4ee',R='#e86a5a',B='#6ab0f0';
    for(const p of [[520,570],[520,320],[536,262],[574,222],[640,204],[706,222],[744,262],[760,320],[760,570]])P.push([...p,W]);
    for(const p of [[566,552],[566,340],[714,340],[714,552],[566,552]])P.push([...p,R]);
    for(let k=0;k<=6;k++){const a=k/6*TAU;P.push([686+Math.cos(a)*14,446+Math.sin(a)*14,B])}
    st.P=P;st.i=1;st.x=P[0][0];st.y=P[0][1];st.t=0;st.trail=[]},
  help:'Šípkami veď kriedu k ďalšej svietiacej bodke. Najprv rám, potom dvere a nakoniec kľučka. Máš 60 sekúnd.',
  update(st,dt,i){st.t+=dt;const dx=(i.keys.R?1:0)-(i.keys.L?1:0),dy=(i.keys.D?1:0)-(i.keys.U?1:0),l=Math.hypot(dx,dy)||1;
    st.x=clamp(st.x+dx/l*300*dt,200,1080);st.y=clamp(st.y+dy/l*300*dt,170,600);if(dx||dy){st.trail.push([st.x,st.y]);if(st.trail.length>40)st.trail.shift();if(Math.random()<dt*8)snd('chalk',.15,rnd(1.2,1.6))}
    const n=st.P[st.i];if(Math.hypot(st.x-n[0],st.y-n[1])<24){st.i++;tone(900+st.i*20,.06,'triangle',.06);if(st.i>=st.P.length){snd('secret',.4);return 'win'}}
    if(st.t>60+(M.fails||0)*15)return 'fail';return null},
  draw(g,st){if(!pic(g,'tabula',640,392,520,0,960)){g.fillStyle='#1f3a2c';rr(g,190,150,900,470,18);g.fill();g.strokeStyle='#6b4628';g.lineWidth=14;g.stroke()}
    anim(g,'m3-kriedove-dvere',Math.min(7,Math.floor((st.i-1)/(st.P.length-1)*8)),960,420,230);
    g.lineCap='round';g.lineJoin='round';
    for(let k=1;k<st.i;k++){const a=st.P[k-1],b=st.P[k];if(a[2]!==b[2]&&k!==1&&st.P[k-1][2]!==b[2]){}g.strokeStyle=b[2];g.lineWidth=7;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}
    g.strokeStyle='rgba(255,255,255,.15)';g.lineWidth=3;g.beginPath();st.trail.forEach((p,k)=>k?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();
    for(let k=st.i;k<st.P.length;k++){const p=st.P[k],nx=k===st.i;g.fillStyle=nx?p[2]:'rgba(255,255,255,.22)';g.beginPath();g.arc(p[0],p[1],nx?9+3*Math.sin(st.t*8):4,0,TAU);g.fill()}
    g.save();g.translate(st.x,st.y);g.rotate(-.6);const c=(st.P[st.i]||st.P[st.P.length-1])[2];g.fillStyle=c;g.fillRect(-6,-34,12,34);g.fillStyle='#fff';g.fillRect(-6,-4,12,4);g.restore();g.lineCap='butt';
    txt(g,Math.max(0,Math.ceil(60+(M.fails||0)*15-st.t))+' s',1060,190,'600 28px "EB Garamond"','#e9dcc0','right')}
};

// Dom 4: rytmus na flašinete – stláčaj šípky, keď nota príde na čiaru
T.rhythm={
  init(st,o){const mel=o.mel||[392,440,494,523,494,440,392,330,349,392,440,392,349,330,294,262,294,330,392,523];
    st.notes=mel.map((f,k)=>({t:1.6+k*.55+(k>9?(k-9)*.06:0),lane:[0,1,2,1,0,2,1,0,2,1,0,1,2,0,2,1,0,2,1,1][k%20],f,hit:0,miss:0}));st.t=0;st.hits=0;st.miss=0;st.need=Math.max(8,(o.need||12)-(M.fails||0)*2);st.flash=[0,0,0]},
  help:'Noty padajú do troch stĺpcov. Keď sa nota dotkne čiary, stlač ← ↑ alebo →. Treba trafiť aspoň 12 z 20.',
  update(st,dt,i){st.t+=dt;const k=[i.tap('L'),i.tap('U')||i.tap('J')||i.tap('D')||i.tap('E'),i.tap('R')];
    for(let l=0;l<3;l++){if(st.flash[l]>0)st.flash[l]-=dt;if(!k[l])continue;st.flash[l]=.15;
      const n=st.notes.find(n=>!n.hit&&!n.miss&&n.lane===l&&Math.abs(n.t-st.t)<.2);
      if(n){n.hit=1;st.hits++;tone(n.f,.35,'square',.05);tone(n.f*2,.3,'triangle',.04)}else tone(110,.08,'sawtooth',.03)}
    for(const n of st.notes)if(!n.hit&&!n.miss&&st.t-n.t>.22){n.miss=1;st.miss++}
    if(st.miss>st.notes.length-st.need)return 'fail';
    if(st.notes.every(n=>n.hit||n.miss))return st.hits>=st.need?'win':'fail';return null},
  draw(g,st){g.fillStyle='#3a1e2a';rr(g,340,140,600,480,24);g.fill();anim(g,'m4-flasinet',Math.floor(st.t*9),1080,470,210);const X=[480,640,800],Y=560,sp=280;
    for(let l=0;l<3;l++){g.fillStyle='rgba(255,255,255,.05)';g.fillRect(X[l]-50,160,100,440);g.fillStyle=st.flash[l]>0?'#ffe3a3':'#8a6a7a';g.beginPath();g.arc(X[l],Y,40,0,TAU);g.fill();
      txt(g,['←','↑','→'][l],X[l],Y+12,'700 40px "EB Garamond"','#1b1020')}
    g.strokeStyle='#ffe3a3';g.lineWidth=3;g.beginPath();g.moveTo(400,Y);g.lineTo(880,Y);g.stroke();
    for(const n of st.notes){if(n.hit)continue;const y=Y-(n.t-st.t)*sp;if(y<150||y>640)continue;g.globalAlpha=n.miss?.25:1;if(pic(g,['nota-cervena','nota-zlta','nota-modra'][n.lane],X[n.lane],y,62)){g.globalAlpha=1;continue}g.fillStyle=['#f08aa0','#ffd27a','#8ad0f0'][n.lane];g.beginPath();g.arc(X[n.lane],y,26,0,TAU);g.fill();g.fillStyle='#1b1020';g.beginPath();g.ellipse(X[n.lane]-4,y+4,9,7,-.4,0,TAU);g.fill();g.fillRect(X[n.lane]+3,y-22,4,26);g.globalAlpha=1}
    txt(g,'♪ '+st.hits+' / '+st.need,360,186,'600 28px "EB Garamond"','#ffe3a3','left')}
};

// Dom 5 a 9: načasovanie – stlač, keď je cieľ presne v strede
T.timing={
  init(st,o){st.t=0;st.ph=0;st.ok=0;st.bad=0;st.need=o.need||5;st.flash=0;st.msg=''},
  update(st,dt,i,o){st.t+=dt;st.ph+=dt*(1.4+st.ok*.25)*Math.max(.6,1-(M.fails||0)*.15);if(st.flash>0)st.flash-=dt;
    if(ok(i)||i.tap('U')){const d=Math.abs(Math.sin(st.ph)-(o.tgt?o.tgt(st):0));if(d<(o.tol||.15)*(1+(M.fails||0)*.3)){st.ok++;st.flash=.4;st.msg='ok';snd(o.goodSnd||'pick',.5)}else{st.bad++;st.flash=.4;st.msg='bad';snd('bonk',.35)}}
    if(st.ok>=st.need)return 'win';if(st.bad>=3)return 'fail';return null},
  draw(g,st,o){const off=Math.sin(st.ph);g.fillStyle=o.bg||'#2a1e30';rr(g,240,150,800,460,24);g.fill();g.save();rr(g,240,150,800,460,24);g.clip();o.drawT(g,st,off);g.restore();if(o===NEEDLE||o.title==='Navleč niť do ihly')anim(g,'m5-ihla',Math.min(7,Math.floor(st.ok/st.need*8)),1110,380,220);
    for(let k=0;k<st.need;k++){g.fillStyle=k<st.ok?'#9fe0a0':'rgba(255,255,255,.18)';g.beginPath();g.arc(560+k*40,190,12,0,TAU);g.fill()}
    for(let k=0;k<3;k++){g.fillStyle=k<st.bad?'#e86a5a':'rgba(255,255,255,.12)';g.beginPath();g.arc(990-k*30,190,9,0,TAU);g.fill()}
    if(st.flash>0)txt(g,st.msg==='ok'?'Presne!':'Vedľa…',640,570,'600 35px "EB Garamond"',st.msg==='ok'?'#9fe0a0':'#f0a090')}
};
const NEEDLE={help:'Ihla sa hojdá hore-dole. Keď je ucho ihly presne pri nitke, stlač medzerník alebo ↓. Treba 5-krát, smieš sa pomýliť dvakrát.',goodSnd:'sewing',bg:'#3a2430',
  drawT(g,st,off){const y=420+off*130;g.strokeStyle='#e8d0a0';g.lineWidth=3;g.beginPath();g.moveTo(260,380);for(let x=260;x<600;x+=20)g.lineTo(x,380+Math.sin(x/30+st.t*3)*4);g.stroke();
    g.strokeStyle='#d02a3a';g.lineWidth=5;g.beginPath();g.moveTo(300,380);g.lineTo(610,380);g.stroke();
    g.fillStyle='#d8dde4';g.beginPath();g.moveTo(640,y-80);g.lineTo(650,y-70);g.lineTo(648,y+150);g.lineTo(640,y+180);g.lineTo(632,y+150);g.lineTo(630,y-70);g.fill();
    g.fillStyle='#3a2430';g.beginPath();g.ellipse(640,y-40,5,15,0,0,TAU);g.fill();
    // cieľ je ucho (y-110) na úrovni nitky (380) → posun -110
    g.strokeStyle='rgba(159,224,160,.6)';g.setLineDash([6,6]);g.beginPath();g.moveTo(600,380);g.lineTo(700,380);g.stroke();g.setLineDash([])}};
NEEDLE.update=(st,dt,i,o)=>T.timing.update(st,dt,i,o);
const EYES={help:'Gombík sa kýve nad vlkom Guľkošom. Keď je presne nad zelenou čiarkou, stlač medzerník alebo ↓. Najprv ľavé oko, potom pravé a nakoniec nos.',goodSnd:'squeak',bg:'#2a2230',tol:.11,
  tgt:st=>[-60,60,0][Math.min(st.ok,2)]/260,
  drawT(g,st,off){const x=640+off*260,hx=640;g.fillStyle='#7a6a5a';g.beginPath();g.ellipse(640,470,190,120,0,0,TAU);g.fill();
    g.beginPath();g.moveTo(480,420);g.lineTo(450,300);g.lineTo(540,380);g.fill();g.beginPath();g.moveTo(800,420);g.lineTo(830,300);g.lineTo(740,380);g.fill();
    g.fillStyle='#4a3a30';g.beginPath();g.ellipse(640,520,40,26,0,0,TAU);g.fill();
    for(let e=0;e<2;e++){g.fillStyle='#2a2030';g.beginPath();g.arc(hx+(e?60:-60),440,20,0,TAU);g.fill();if(st.ok>e){g.fillStyle='#3a6ad0';g.beginPath();g.arc(hx+(e?60:-60),440,18,0,TAU);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(hx+(e?60:-60)-5,435,4,0,TAU);g.fill()}}
    if(st.ok>2){g.fillStyle='#3a6ad0';g.beginPath();g.ellipse(640,520,34,22,0,0,TAU);g.fill()}
    const tx=640+[-60,60,0][Math.min(st.ok,2)];
    g.strokeStyle='#ccc';g.lineWidth=2;g.beginPath();g.moveTo(640,220);g.lineTo(x,330);g.stroke();
    g.fillStyle='#3a6ad0';g.beginPath();g.arc(x,346,22,0,TAU);g.fill();g.fillStyle='#fff';for(const [a,b] of [[-6,-6],[6,-6],[-6,6],[6,6]]){g.beginPath();g.arc(x+a,346+b,3,0,TAU);g.fill()}
    g.strokeStyle='rgba(159,224,160,.8)';g.lineWidth=3;g.setLineDash([6,6]);g.beginPath();g.moveTo(tx,300);g.lineTo(tx,400);g.stroke();g.setLineDash([])}};

// Dom 6: nastav ručičky staničných hodín podľa vreckových hodiniek
T.clock={
  init(st,o){st.rounds=o.rounds||[[3,0],[7,30],[12,0]];st.r=0;st.h=9;st.m=45;st.sel=1;st.err=0;st.flash=0;st.good=0},
  help:'↑ ↓ vyber ručičku (malá = hodiny, veľká = minúty) · ← → ju otáčaj · medzerník alebo ↓ potvrdí. Nastav čas z vreckových hodiniek.',
  update(st,dt,i){if(st.flash>0)st.flash-=dt;if(st.good>0){st.good-=dt;if(st.good<=0){st.r++;if(st.r>=st.rounds.length)return 'win';st.h=(st.h+5)%12||12;st.m=(st.m+25)%60}return null}
    if(i.tap('U'))st.sel=1-st.sel;const d=(i.tap('R')?1:0)-(i.tap('L')?1:0);
    if(d){if(st.sel)st.m=(st.m+d*5+60)%60;else st.h=((st.h-1+d+12)%12)+1;tone(1400,.03,'square',.04);snd('lever',.15,2)}
    if(i.tap('J')||i.tap('E')||i.tap('D')){const [th,tm]=st.rounds[st.r];if(st.h===th&&st.m===tm){st.good=1;snd('gong',.45)}else{st.err++;st.flash=.5;snd('fail',.4);if(st.err>=3)return 'fail'}}return null},
  draw(g,st){const cx=560,cy=390,R=190,[th,tm]=st.rounds[Math.min(st.r,st.rounds.length-1)];
    g.fillStyle='#1c2a3a';rr(g,200,150,880,470,24);g.fill();
    if(!pic(g,'cifernik',cx,cy+12,440)){g.fillStyle='#f4ecd8';g.beginPath();g.arc(cx,cy,R,0,TAU);g.fill();g.strokeStyle='#3a2a1a';g.lineWidth=12;g.stroke();
    for(let k=1;k<=12;k++){const a=k/12*TAU-Math.PI/2;txt(g,''+k,cx+Math.cos(a)*(R-34),cy+Math.sin(a)*(R-34)+10,'600 33px "EB Garamond"','#2a1a10')}}
    const hand=(a,l,w,c,on)=>{g.save();g.translate(cx,cy);g.rotate(a);g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';if(on){g.shadowColor='#ffd27a';g.shadowBlur=16}g.beginPath();g.moveTo(0,16);g.lineTo(0,-l);g.stroke();g.restore()};
    hand((st.h%12+st.m/60)/12*TAU,R*.5,14,st.sel===0?'#c0602a':'#2a1a10',st.sel===0);hand(st.m/60*TAU,R*.8,8,st.sel===1?'#c0602a':'#2a1a10',st.sel===1);
    g.fillStyle='#2a1a10';g.beginPath();g.arc(cx,cy,12,0,TAU);g.fill();g.lineCap='butt';
    // vreckové hodinky s cieľom
    const px=900,py=330;g.fillStyle='#c8a040';g.beginPath();g.arc(px,py,92,0,TAU);g.fill();g.fillStyle='#f8f0e0';g.beginPath();g.arc(px,py,78,0,TAU);g.fill();g.fillStyle='#c8a040';g.fillRect(px-8,py-112,16,22);
    const ph=(a,l,w)=>{g.save();g.translate(px,py);g.rotate(a);g.strokeStyle='#1a1010';g.lineWidth=w;g.beginPath();g.moveTo(0,0);g.lineTo(0,-l);g.stroke();g.restore()};
    ph((th%12+tm/60)/12*TAU,40,7);ph(tm/60*TAU,62,4);
    txt(g,(th)+':'+String(tm).padStart(2,'0'),px,py+130,'600 35px "EB Garamond"','#ffe3a3');
    txt(g,'Kolo '+(Math.min(st.r,st.rounds.length-1)+1)+' / '+st.rounds.length,px,py+172,'600 24px "EB Garamond"','#cdb9e6');
    for(let k=0;k<3;k++){g.fillStyle=k<st.err?'#e86a5a':'rgba(255,255,255,.15)';g.beginPath();g.arc(870+k*30,560,9,0,TAU);g.fill()}
    if(st.flash>0)txt(g,'Ešte nie…',cx,cy+R+40,'600 31px "EB Garamond"','#f0a090');if(st.good>0)txt(g,'Sedí!',cx,cy+R+40,'600 33px "EB Garamond"','#9fe0a0')}
};

// Dom 7 a 8: zapamätaj si poradie (masky / zrkadlá)
T.simon={
  init(st,o){st.len=o.lens||[3,4,5];st.r=0;st.seq=[];for(let k=0;k<7;k++)st.seq.push(Math.floor(Math.random()*3));st.mode='show';st.k=0;st.t=0;st.lit=-1;st.press=[0,0,0]},
  update(st,dt,i,o){st.t+=dt;for(let l=0;l<3;l++)if(st.press[l]>0)st.press[l]-=dt;const L=st.len[st.r];
    if(st.mode==='show'){const step=.75,k=Math.floor((st.t-.6)/step),inn=(st.t-.6)%step<.5;st.lit=k>=0&&k<L&&inn?st.seq[k]:-1;
      if(k>=0&&k<L&&inn&&st.lastShow!==k){st.lastShow=k;o.beep(st.seq[k])}
      if(k>=L){st.mode='input';st.k=0;st.lit=-1}return null}
    if(st.mode==='pause'){if(st.t>1){st.r++;if(st.r>=st.len.length)return 'win';st.mode='show';st.t=0;st.lastShow=-1}return null}
    const key=[i.tap('L'),i.tap('U')||i.tap('D')||i.tap('J')||i.tap('E'),i.tap('R')];
    for(let l=0;l<3;l++)if(key[l]){st.press[l]=.3;if(l===st.seq[st.k]){o.beep(l);st.k++;if(st.k>=L){st.mode='pause';st.t=0;snd(o.roundSnd||'win',.35)}}else return 'fail'}return null},
  draw(g,st,o){o.drawS(g,st);const L=st.len[Math.min(st.r,st.len.length-1)];
    txt(g,st.mode==='show'?'Dávaj pozor…':st.mode==='input'?'Teraz ty! ('+st.k+' / '+L+')':'Výborne!',640,200,'600 31px "EB Garamond"','#ffe3a3');
    txt(g,'Kolo '+(Math.min(st.r,st.len.length-1)+1)+' / '+st.len.length,1040,200,'600 24px "EB Garamond"','#cdb9e6','right')}
};
const MASKS={help:'Na javisku sa rozsvietia masky v poradí. Zapamätaj si ho a zopakuj šípkami: ← kráľ, ↑ šašo, → duch.',roundSnd:'applause',
  beep(l){tone([392,523,659][l],.35,'triangle',.08);tone([196,262,330][l],.4,'sine',.05)},
  drawS(g,st){g.fillStyle='#3a0e14';rr(g,200,150,880,470,24);g.fill();g.fillStyle='#5a1a20';for(let x=200;x<1080;x+=44)g.fillRect(x,150,22,60);
    g.fillStyle='#6b4628';g.fillRect(220,520,840,80);const X=[400,640,880];
    for(let l=0;l<3;l++){const on=st.lit===l||st.press[l]>0;if(on){const gr=g.createRadialGradient(X[l],380,10,X[l],380,170);gr.addColorStop(0,'rgba(255,240,190,.7)');gr.addColorStop(1,'rgba(255,240,190,0)');g.fillStyle=gr;g.fillRect(X[l]-170,200,340,330)}
      const im=st.imgs&&st.imgs[l];g.globalAlpha=on?1:.55;
      if(im&&im.complete&&im.naturalWidth){const h=200,w=im.naturalWidth/im.naturalHeight*h;g.drawImage(im,X[l]-w/2,290,w,h)}
      else{g.fillStyle=['#e8c040','#e86aa0','#dde4f0'][l];g.beginPath();g.ellipse(X[l],390,70,86,0,0,TAU);g.fill();g.fillStyle='#1b1020';g.beginPath();g.ellipse(X[l]-26,370,14,10,0,0,TAU);g.ellipse(X[l]+26,370,14,10,0,0,TAU);g.fill();
        if(l===0){g.fillStyle='#e8c040';g.beginPath();g.moveTo(X[l]-60,310);g.lineTo(X[l]-40,270);g.lineTo(X[l]-15,300);g.lineTo(X[l],260);g.lineTo(X[l]+15,300);g.lineTo(X[l]+40,270);g.lineTo(X[l]+60,310);g.fill()}
        if(l===1){g.fillStyle='#8a3ad0';g.beginPath();g.moveTo(X[l]-70,330);g.lineTo(X[l]-100,270);g.lineTo(X[l],310);g.lineTo(X[l]+100,270);g.lineTo(X[l]+70,330);g.fill()}}
      g.globalAlpha=1;txt(g,['←','↑','→'][l],X[l],570,'700 35px "EB Garamond"','#ffe3a3')}}};
const MIRRORS={help:'Ela sa objaví v zrkadlách v poradí. Zopakuj ho šípkami: ← ľavé, ↑ stredné, → pravé zrkadlo.',roundSnd:'mirror',
  beep(l){tone([523,659,784][l],.5,'sine',.08);tone([1046,1318,1568][l],.3,'sine',.03)},
  drawS(g,st){g.fillStyle='#141a2e';rr(g,200,150,880,470,24);g.fill();const X=[400,640,880];
    for(let l=0;l<3;l++){const on=st.lit===l||st.press[l]>0;g.fillStyle='#8a7a5a';rr(g,X[l]-90,250,180,290,90);g.fill();
      const gr=g.createLinearGradient(0,260,0,530);gr.addColorStop(0,on?'#cfe8ff':'#3a4a6a');gr.addColorStop(1,on?'#8ab0e0':'#1a2236');g.fillStyle=gr;rr(g,X[l]-76,264,152,262,76);g.fill();
      if(on){if(window.elaDraw2)elaDraw2(g,{},X[l],520,'R',st.t,.9);else{g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.arc(X[l],360,30,0,TAU);g.fill()}}
      txt(g,['←','↑','→'][l],X[l],580,'700 35px "EB Garamond"','#ffe3a3')}}};

// Dom 10: Ela presýpa mesačný piesok – drž a pusti presne v pásme
T.pour={
  init(st){st.v=0;st.k=0;st.fill=[0,0,0];st.band=[[.55,.68],[.36,.47],[.74,.84]];st.flow=0;st.state='idle';st.t=0;st.msg=0},
  help:'Drž medzerník alebo ↓ a Ela sype mesačný piesok. Pusti, keď je piesok v zlatom pásme. Tri banky, nič nevysyp!',
  update(st,dt,i){st.t+=dt;if(st.msg>0){st.msg-=dt;if(st.msg<=0){st.k++;if(st.k>=3)return 'win'}return null}
    const b=st.band[st.k];if(held(i)){st.flow=Math.min(1,st.flow+dt*1.2);st.fill[st.k]+=dt*(.12+st.flow*.22);st.pouring=1;if(Math.random()<dt*6)snd('sand',.12,rnd(.9,1.2))}
    else{if(st.pouring&&st.fill[st.k]>.02){st.pouring=0;st.flow=0;if(st.fill[st.k]>=b[0]&&st.fill[st.k]<=b[1]){st.msg=1;snd('shard',.5)}else if(st.fill[st.k]<b[0]){tone(300,.1,'sine',.04)}}st.flow=0}
    if(st.fill[st.k]>b[1]){snd('fail',.4);return 'fail'}return null},
  draw(g,st){g.fillStyle='#14143a';rr(g,200,150,880,470,24);g.fill();for(let k=0;k<40;k++){g.fillStyle='rgba(255,250,220,'+(.2+.3*Math.abs(Math.sin(k*7.3+st.t)))+')';g.fillRect(220+(k*197)%840,170+(k*89)%160,2,2)}
    const X=[420,640,860];
    for(let k=0;k<3;k++){const x=X[k],top=300,h=240,b=st.band[k];
      g.fillStyle='rgba(200,220,255,.12)';rr(g,x-60,top,120,h,30);g.fill();g.strokeStyle=k===st.k?'#cfe0ff':'rgba(200,220,255,.4)';g.lineWidth=4;g.stroke();
      g.fillStyle='rgba(255,210,100,.25)';g.fillRect(x-60,top+h-b[1]*h,120,(b[1]-b[0])*h);g.strokeStyle='#ffd27a';g.lineWidth=2;g.strokeRect(x-60,top+h-b[1]*h,120,(b[1]-b[0])*h);
      const f=clamp(st.fill[k],0,1);const gr=g.createLinearGradient(0,top+h-f*h,0,top+h);gr.addColorStop(0,'#f4f0ff');gr.addColorStop(1,'#a8b8f0');g.fillStyle=gr;g.save();rr(g,x-60,top,120,h,30);g.clip();g.fillRect(x-60,top+h-f*h,120,f*h);g.restore();
      if(k<st.k||(k===st.k&&st.msg>0))txt(g,'✓',x,top-20,'700 40px "EB Garamond"','#9fe0a0')}
    anim(g,'m10-piesok',Math.min(7,Math.floor((st.fill[0]+st.fill[1]+st.fill[2])/3*8)),1010,430,200);
    const x=X[Math.min(st.k,2)];if(window.elaDraw2)elaDraw2(g,{carry:1},x-40,280,'R',st.t,.95);
    if(st.pouring){g.fillStyle='#e8ecff';for(let k=0;k<8;k++)g.fillRect(x-2+Math.sin(st.t*30+k)*2,240+k*8+(st.t*200%8),3,5)}}
};

// Dom 8: mesačný lúč – otáčaj zrkadlá, aby lúč trafil veľké zrkadlo s Elou
T.beam={
  init(st){st.c=7;st.r=4;st.m=[{x:1,y:3,s:1,ok:0},{x:1,y:0,s:1,ok:0},{x:4,y:0,s:0,ok:1},{x:4,y:2,s:0,ok:1},{x:3,y:1,s:0,ok:-1},{x:6,y:0,s:1,ok:-1}];
    st.sel=0;st.t=0;st.hit=0;st.lock=0;st.tg=2},
  help:'← → vyber zrkadlo · ↑ alebo medzerník ho otočí. Priveď mesačný lúč do veľkého zrkadla, kde čaká Ela.',
  path(st){const pts=[[-1,3]];let x=-1,y=3,dx=1,dy=0;for(let n=0;n<40;n++){x+=dx;y+=dy;
      if(x<0||y<0||y>=st.r||x>=st.c){pts.push([x,y]);return{pts,hit:x>=st.c&&y===st.tg}}
      const mm=st.m.find(q=>q.x===x&&q.y===y);if(mm){pts.push([x,y]);if(mm.s===0){[dx,dy]=[-dy,-dx]}else{[dx,dy]=[dy,dx]}}}
    return{pts,hit:false}},
  update(st,dt,i){st.t+=dt;const p=T.beam.path(st);if(p.hit){st.hit+=dt;if(st.hit>1.6)return 'win';return null}
    if(i.tap('L'))st.sel=(st.sel+st.m.length-1)%st.m.length;if(i.tap('R'))st.sel=(st.sel+1)%st.m.length;
    if(i.tap('U')||ok(i)){const mm=st.m[st.sel];if(mm.locked){tone(200,.1,'sine',.04)}else{mm.s^=1;snd('mirror',.25,1.3+st.sel*.05);if(T.beam.path(st).hit)snd('shard',.6)}}
    if(st.t>25+st.lock*12){const w=st.m.find(q=>q.ok>=0&&!q.locked&&q.s!==q.ok)||st.m.find(q=>q.ok>=0&&!q.locked);if(w){w.s=w.ok;w.locked=1;w.blink=1.2;st.lock++;tone(880,.3,'sine',.05)}}
    for(const q of st.m)if(q.blink>0)q.blink-=dt;return null},
  draw(g,st){const X0=300,Y0=210,S=100,cx=x=>X0+x*S+S/2,cy=y=>Y0+y*S+S/2;
    g.fillStyle='#10142a';rr(g,200,150,880,470,24);g.fill();
    g.strokeStyle='rgba(160,180,230,.12)';g.lineWidth=1;for(let x=0;x<=st.c;x++){g.beginPath();g.moveTo(X0+x*S,Y0);g.lineTo(X0+x*S,Y0+st.r*S);g.stroke()}for(let y=0;y<=st.r;y++){g.beginPath();g.moveTo(X0,Y0+y*S);g.lineTo(X0+st.c*S,Y0+y*S);g.stroke()}
    // okno s mesiacom vľavo
    if(!pic(g,'okno-mesiac',249,cy(3),104)){g.fillStyle='#24305a';rr(g,214,cy(3)-44,70,88,30);g.fill();g.fillStyle='#fff6d8';g.beginPath();g.arc(249,cy(3)-6,18,0,TAU);g.fill()}
    // veľké zrkadlo vpravo
    const tx=X0+st.c*S+30,ty=cy(st.tg);g.fillStyle='#8a7a5a';rr(g,tx-34,ty-70,68,140,34);g.fill();const on=st.hit>0;
    const gr=g.createLinearGradient(0,ty-60,0,ty+60);gr.addColorStop(0,on?'#e6f2ff':'#3a4a6a');gr.addColorStop(1,on?'#9ac0f0':'#1a2236');g.fillStyle=gr;rr(g,tx-26,ty-62,52,124,26);g.fill();
    if(on&&window.elaDraw2){g.save();g.globalAlpha=Math.min(1,st.hit*1.5);elaDraw2(g,{},tx,ty+58,'L',st.t,.42);g.restore()}
    // lúč
    const p=T.beam.path(st);g.save();g.strokeStyle='rgba(200,225,255,.9)';g.shadowColor='#bcd8ff';g.shadowBlur=18;g.lineWidth=6;g.lineCap='round';g.beginPath();
    p.pts.forEach(([x,y],k)=>{let px=cx(x),py=cy(y);if(k===0)px=270;if(k===p.pts.length-1&&k>0){px=clamp(px,X0-6,X0+st.c*S+6);py=clamp(py,Y0-6,Y0+st.r*S+6);if(p.hit)px=tx-26}k?g.lineTo(px,py):g.moveTo(px,py)});g.stroke();g.restore();
    // zrkadlá
    st.m.forEach((q,k)=>{const x=cx(q.x),y=cy(q.y);if(k===st.sel&&!st.hit){g.strokeStyle='#ffe3a3';g.lineWidth=3;g.beginPath();g.arc(x,y,44,0,TAU);g.stroke()}
      g.save();g.translate(x,y);g.rotate(q.s===0?-Math.PI/4:Math.PI/4);if(pic(g,'zrkadielko',0,0,18,0,90)){if(q.locked||q.blink>0){g.fillStyle=q.blink>0&&Math.sin(q.blink*20)>0?'rgba(255,244,192,.8)':'rgba(232,192,112,.5)';g.fillRect(-42,-6,84,12)}g.restore();return}g.fillStyle=q.locked?'#e8c070':'#9a8a6a';g.fillRect(-38,-7,76,14);g.fillStyle=q.blink>0&&Math.sin(q.blink*20)>0?'#fff4c0':'#cfe4ff';g.fillRect(-34,-4,68,6);g.restore()});
    if(st.hit)txt(g,'Ela!',tx-8,ty-86,'700 31px "EB Garamond"','#e6f2ff')}
};

// Dom 9: pás hračiek – roztrieď stratené veci do škatúľ, pasce nechaj prejsť
T.sort={
  init(st){st.items=[];st.t=0;st.next=.2;st.got=0;st.bad=0;st.v=150;st.fly=[];st.flash=0;st.n=0},
  help:'Po páse idú stratené veci. Keď je vec v zlatom okienku, pošli ju do škatule: ← gombíky, ↑ nite, → kľúčiky. Pružinu nechaj prejsť (↓). Treba 8.',
  update(st,dt,i){st.t+=dt;st.v=150+st.t*3;if(st.flash>0)st.flash-=dt;
    if((st.next-=dt)<=0){st.next=1.5-Math.min(.5,st.t*.012);st.n++;const kinds=['btn','thr','key','btn','thr','key','trap'];let k=kinds[Math.floor(Math.random()*kinds.length)];if(st.n<3&&k==='trap')k='btn';st.items.push({x:220,k,c:Math.floor(rnd(0,4))})}
    for(const it of st.items)if(!it.done)it.x+=st.v*dt;
    const act=st.items.find(it=>!it.done&&it.x>575&&it.x<705);
    const want={btn:0,thr:1,key:2,trap:3};
    const pick=i.tap('L')?0:i.tap('U')?1:i.tap('R')?2:(i.tap('D')||i.tap('J')||i.tap('E'))?3:-1;
    const err=()=>{st.bad++;st.flash=.4;snd('bonk',.5);if(st.bad>=5)return 1};
    if(pick>=0&&act){act.done=1;if(pick===want[act.k]){if(pick<3){st.got++;st.fly.push({it:act,b:pick,t:0});snd('pick',.5,1+st.got*.04)}else{act.pass=1;act.done=0;act.ok=1;tone(500,.1,'sine',.04)}}
      else{if(pick===3){act.done=0;act.pass=1}if(err())return 'fail'}}
    for(const it of st.items)if(!it.done&&!it.pass&&it.x>=705){it.pass=1;if(it.k!=='trap'&&err())return 'fail'}
    for(const f of st.fly)f.t+=dt*2.2;st.fly=st.fly.filter(f=>f.t<1);st.items=st.items.filter(it=>it.x<1100&&!(it.done&&!st.fly.some(f=>f.it===it)));
    if(st.got>=8){snd('squeak',.6);return 'win'}return null},
  item(g,k,c,x,y,s){g.save();g.translate(x,y);g.scale(s,s);
    {const ik={btn:'gombik',thr:'cievka',key:'klucik',trap:'pruzina'}[k],hh={btn:44,thr:40,key:26,trap:72}[k];if(k==='btn'&&c)g.filter='hue-rotate('+[0,200,50,110][c]+'deg)';if(pic(g,ik,0,k==='trap'?-18:0,hh)){g.restore();return}g.filter='none'}
    if(k==='btn'){g.fillStyle=['#e05050','#4a8ae0','#e8c040','#60b060'][c];g.beginPath();g.arc(0,0,22,0,TAU);g.fill();g.fillStyle='rgba(0,0,0,.35)';for(const [a,b] of [[-6,-6],[6,-6],[-6,6],[6,6]]){g.beginPath();g.arc(a,b,3.5,0,TAU);g.fill()}}
    else if(k==='thr'){g.fillStyle='#c8a070';g.fillRect(-18,-24,36,8);g.fillRect(-18,16,36,8);g.fillStyle=['#e05050','#4a8ae0','#e8c040','#b060d0'][c];g.fillRect(-14,-16,28,32);g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=1.5;for(let y=-12;y<16;y+=5){g.beginPath();g.moveTo(-14,y);g.lineTo(14,y+2);g.stroke()}}
    else if(k==='key'){g.strokeStyle='#e8c040';g.fillStyle='#e8c040';g.lineWidth=6;g.beginPath();g.arc(-12,0,11,0,TAU);g.stroke();g.fillRect(-2,-3,30,6);g.fillRect(18,0,5,11);g.fillRect(26,0,4,8)}
    else{g.fillStyle='#a03040';g.fillRect(-22,-4,44,26);g.strokeStyle='#d8d8e0';g.lineWidth=4;g.beginPath();for(let k=0;k<5;k++){g.lineTo(-12,-6-k*7);g.lineTo(12,-9-k*7)}g.stroke();g.fillStyle='#f0e0c0';g.beginPath();g.arc(0,-44,10,0,TAU);g.fill()}
    g.restore()},
  draw(g,st){g.fillStyle='#2a1e1a';rr(g,200,150,880,470,24);g.fill();if(st.flash>0){g.fillStyle='rgba(200,60,60,'+st.flash*.4+')';rr(g,200,150,880,470,24);g.fill()}
    // pás
    if(MAI.complete&&MAI.naturalWidth){const d=MA['m9-pas'],w=64*d.w/d.h,fi=Math.floor(st.t*st.v/25);g.save();g.beginPath();g.rect(210,300,860,110);g.clip();for(let x=210;x<1070+w;x+=w-2)anim(g,'m9-pas',fi,x+w/2,352,64);g.restore()}else if(!pic(g,'pas',640,352,64,0,870)){g.fillStyle='#3a3a44';g.fillRect(210,330,860,40);g.fillStyle='#55556a';for(let x=210-(st.t*st.v%40);x<1070;x+=40)g.fillRect(Math.max(210,x),334,20,32)}
    g.strokeStyle='#ffd27a';g.lineWidth=4;rr(g,575,250,130,130,14);g.stroke();
    for(const it of st.items){if(st.fly.some(f=>f.it===it))continue;T.sort.item(g,it.k,it.c,it.x,312,1.3)}
    // škatule
    const BX=[420,640,860],lab=['←','↑','→'],kk=['btn','thr','key'];
    for(let b=0;b<3;b++){if(!pic(g,'skatula',BX[b],530,110,0,190)){g.fillStyle='#8a6038';g.fillRect(BX[b]-80,470,160,110);g.fillStyle='#6a4628';g.fillRect(BX[b]-86,462,172,18)}T.sort.item(g,kk[b],0,BX[b],525,1);txt(g,lab[b],BX[b],608,'700 31px "EB Garamond"','#ffe3a3')}
    txt(g,'↓ pustiť',985,300,'600 24px "EB Garamond"','#cdb9e6');
    for(const f of st.fly){const a=f.t,x=f.it.x+(BX[f.b]-f.it.x)*a,y=312+(500-312)*a-Math.sin(a*Math.PI)*90;T.sort.item(g,f.it.k,f.it.c,x,y,1.3-.3*a)}
    txt(g,'✓ '+st.got+' / 8',230,196,'600 31px "EB Garamond"','#ffe3a3','left');txt(g,'✗ '+st.bad+' / 5',1050,196,'600 26px "EB Garamond"','#f0b0a0','right')}
};

// ---------------- rámec ----------------
function start(type,opt,onWin,ctx){const t=T[type];M={type,t,opt:opt||{},onWin,ctx:ctx||{},phase:'intro',pt:0,fails:0,st:{}};
  if(opt&&opt.imgs)M.st.imgs=opt.imgs;t.init(M.st,M.opt);if(opt&&opt.imgs)M.st.imgs=opt.imgs;snd('door',.25,1.4)}
function update(dt,inp){if(!M)return;M.pt+=dt;const any=()=>['E','J','U','D','L','R'].some(k=>inp.tap(k));
  if(M.phase==='intro'){if(M.pt>.6&&any()){M.phase='play';M.pt=0}return}
  if(M.phase==='win'){if(M.pt>1.8){const f=M.onWin;M=null;f&&f()}return}
  if(M.phase==='fail'){if(M.pt>1.2&&any()){M.phase='play';M.pt=0;M.st={};if(M.opt.imgs)M.st.imgs=M.opt.imgs;M.t.init(M.st,M.opt)}else if(M.fails>=2&&M.pt>.5&&inp.tap('X')){M.phase='win';M.pt=0}return}
  if(M.fails>=3&&inp.tap('X')){M.phase='win';M.pt=0;return}
  const r=(M.opt.update||M.t.update)(M.st,dt,inp,M.opt);
  if(r==='win'){M.phase='win';M.pt=0;snd('win',.6)}else if(r==='fail'){M.phase='fail';M.pt=0;M.fails++;snd('fail',.5)}}
function draw(g){if(!M)return;g.save();g.fillStyle='rgba(6,4,12,.86)';g.fillRect(0,0,VW,VH);
  txt(g,M.opt.title||'Minihra',VW/2,104,'700 40px "Cinzel Decorative",serif','#f0e2bf');
  g.save();(M.opt.draw||M.t.draw)(g,M.st,M.opt);g.restore();
  const help=M.opt.help||M.t.help||'';
  if(M.phase==='intro'){g.fillStyle='rgba(12,8,20,.9)';rr(g,VW/2-430,VH/2-90,860,180,28);g.fill();wrap(g,help,VW/2,VH/2-38,780,'600 27px "EB Garamond"','#f3e9d2');
    g.globalAlpha=.6+.4*Math.sin(M.pt*5);txt(g,'Ťukni, stlač šípku alebo medzerník a začni',VW/2,VH/2+66,'600 25px "EB Garamond"','#ffe3a3');g.globalAlpha=1}
  else txt(g,help.length>90?help.slice(0,help.indexOf('.')+1):help,VW/2,664,'600 22px "EB Garamond"','#cdb9e6');
  if(M.phase==='win'){g.fillStyle='rgba(12,30,16,.85)';rr(g,VW/2-220,VH/2-50,440,100,30);g.fill();txt(g,'Výborne!',VW/2,VH/2+16,'700 54px "EB Garamond"','#9fe0a0')}
  if(M.phase==='fail'){g.fillStyle='rgba(40,12,12,.9)';rr(g,VW/2-300,VH/2-70,600,140,30);g.fill();txt(g,'Skús to znova',VW/2,VH/2,'700 47px "EB Garamond"','#f0b0a0');
    txt(g,M.fails>=2?'Šípka = znova · Esc alebo ❚❚ = preskočiť':'Stlač šípku a skús znova',VW/2,VH/2+44,'600 24px "EB Garamond"','#e9dcc0')}
  g.restore()}
function wrap(g,s,x,y,w,f,c){g.font=f;const words=s.split(' '),lines=[];let cur='';for(const wd of words){const t=cur?cur+' '+wd:wd;if(g.measureText(t).width>w&&cur){lines.push(cur);cur=wd}else cur=t}lines.push(cur);lines.forEach((l,k)=>txt(g,l,x,y+k*32,f,c))}
// hotové minihry pre jednotlivé domy
const HOUSE={
  1:['gears',{title:'Rozbehni koliesko po koliesku'}],
  2:['catch',{title:'Búrka chytá kosti'}],
  3:['trace',{title:'Nakresli dvere kriedou'}],
  4:['rhythm',{title:'Zahraj na flašinete'}],
  5:['timing',{title:'Navleč niť do ihly',...NEEDLE,need:5}],
  6:['clock',{title:'Nastav staničné hodiny'}],
  7:['simon',{title:'Predstavenie masiek',...MASKS}],
  8:['beam',{title:'Mesačný lúč pre Elu'}],
  9:['sort',{title:'Pás stratených vecí'}],
  10:['pour',{title:'Mesačný piesok'}]};
return{start,update,draw,_m:()=>M,active:()=>!!M,house(n,onWin,ctx,extra){const [t,o]=HOUSE[n];start(t,{...o,...(extra||{})},onWin,ctx)},cheat(){if(M){M.phase='win';M.pt=9}}};
})();
