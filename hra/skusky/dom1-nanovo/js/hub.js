if(location.hash==='#dom1')history.replaceState(null,'','#dom1n');
// herný ovládač (Gamepad API): tlačidlá sa prekladajú na klávesy, ktoré už hra pozná
(()=>{if(window.__lumiPad||!navigator.getGamepads)return;window.__lumiPad=1;const st={};
const send=(code,down)=>{if(!!st[code]===down)return;st[code]=down;try{dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code,key:code,bubbles:true}))}catch(e){}};
const toast=t=>{const d=document.createElement('div');d.textContent=t;d.style.cssText='position:fixed;left:50%;top:14px;transform:translateX(-50%);background:rgba(10,8,20,.82);color:#f3e9d2;font:600 18px Georgia,serif;padding:8px 18px;border-radius:10px;z-index:99999;pointer-events:none';document.body.append(d);setTimeout(()=>d.remove(),2600)};
addEventListener('gamepadconnected',e=>toast('🎮 Ovládač pripojený'));addEventListener('gamepaddisconnected',()=>toast('Ovládač odpojený'));
const loop=()=>{let ps=[];try{ps=navigator.getGamepads()||[]}catch(e){}const want={};
for(const g of ps){if(!g)continue;const b=i=>!!(g.buttons[i]&&g.buttons[i].pressed),ax=g.axes||[];
 if(b(14)||ax[0]<-.5)want.ArrowLeft=1;if(b(15)||ax[0]>.5)want.ArrowRight=1;if(b(12)||ax[1]<-.6)want.ArrowUp=1;if(b(13)||ax[1]>.6)want.ArrowDown=1;
 if(b(0)){want.KeyE=1;want.Enter=1}if(b(1)||b(9))want.Escape=1;if(b(2)||b(3))want.Space=1;if(b(8))want.KeyZ=1}
for(const c of ['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','KeyE','Enter','Escape','Space','KeyZ'])send(c,!!want[c]);requestAnimationFrame(loop)};requestAnimationFrame(loop)})();
// LUMI 2 – mapa domov a nahrávanie jednotlivých domov
{
const HOUSES=[
  {n:1,name:'Stará hodináreň',ready:true,mem:'img/dom1/mesiac-kliatba.webp',cap:'Tor skočil do zrkadla za Elou. Mesiac mu vzal svetlo.'},
  {n:2,name:'Búdny dvor',ready:true,mem:'img/dom2/spomienka-burka.webp',cap:'Búrka bol Torov pes. A ešte stále ho má rád.'},
  {n:3,name:'Škola po zvonení',ready:true,mem:'img/dom3/spomienka-ela-lavica.webp',cap:'Ela v lavici bez tváre. Mesiac mu ju vzal. Zatiaľ.'},
  {n:4,name:'Kolotoč',ready:true,mem:'img/dom4/spomienka-smiech.webp',cap:'Tor si Elin smiech pamätá. Je ako svetlo.'},
  {n:5,name:'Krajčírsky dom',ready:true,mem:'img/dom5/spomienka-mama.webp',cap:'Motýlik nebol od otca. Ušila mu ho mama.'},
  {n:6,name:'Zamrznutý vlak',ready:true,mem:'img/dom6/spomienka-hodiny.webp',cap:'„Kým ju nenájdeme, Tor, čas nepôjde ďalej.“'},
  {n:7,name:'Divadlo masiek',ready:true,mem:'img/dom7/spomienka-tvar.webp',cap:'Mama vravela, že mám otcov úsmev.'},
  {n:8,name:'Dom zrkadiel',ready:true,mem:'img/dom8/spomienka-duch.webp',cap:'Svietil som na modro a nemal som tieň.'},
  {n:9,name:'Výroba hračiek',ready:true,mem:'img/dom9/spomienka-oci.webp',cap:'Hračkár prišil Torove oči plyšovému vlkovi Guľkošovi.'},
  {n:10,name:'Mesačná veža',ready:true,mem:'img/dom10/spomienka-pravda.webp',cap:'Celá pravda. Ale Ela je doma. A to stačí.'}];
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
window.LUMI2HUB={
  houses:HOUSES,
  go(n){if(n)store.set('lumi2.last',n);location.hash=n?(n===1?'dom1n':'dom'+n):'mapa';location.reload()},
  done(n){const d=store.get('lumi2.done')||[];if(!d.includes(n)){d.push(n);store.set('lumi2.done',d)}},
  isDone(n){return (store.get('lumi2.done')||[]).includes(n)},
  shards(n){const a=store.get('lumi2.shards')||{};return n?(a[n]||[]).length:Object.values(a).reduce((s,x)=>s+x.length,0)}
};
const VER=(document.currentScript&&document.currentScript.src.split('v=')[1])||'0';const load=src=>new Promise((ok,err)=>{const s=document.createElement('script');s.src=src+'?v='+VER;s.onload=ok;s.onerror=err;document.body.appendChild(s)});
const m=/^#dom(\d+)$/.exec(location.hash),h=m&&HOUSES.find(x=>x.n===+m[1]&&x.ready);
const hideLoad=()=>{const l=document.getElementById('load');if(l)l.remove()};
if(location.hash==='#izba'||location.hash==='#dom1n'){(async()=>{try{await load('js/atlas.js');await load('js/sprites.js');await load(location.hash==='#izba'?'js/izba.js':'js/dom1n.js')}catch(e){document.getElementById('load').textContent='Izba sa nepodarilo načítať.';return}hideLoad()})()}
else if(h){
  (async()=>{try{await load('js/atlas.js');await load('js/sprites.js');await load('js/mini.js');if(h.n===1)await load('js/dom1.js');else{await load('js/engine.js');await load('js/dom'+h.n+'.js')}}catch(e){document.getElementById('load').textContent='Dom sa nepodarilo načítať.';return}hideLoad()})();
}else{hideLoad();mapScreen()}

function mapScreen(){{const t2=document.getElementById('touch2');if(t2)t2.style.visibility='hidden'}
  const cv=document.getElementById('c'),g=cv.getContext('2d'),VW=1280,VH=720,TAU=Math.PI*2;
  // hudba mapy (spustí sa po prvom dotyku / klávese, prehliadač inak nedovolí)
  const SET=Object.assign({mus:1,sfx:1,sub:true},store.get('lumi2.set')||{});const MUS=new Audio('snd/hudba-mapa.mp3?v=2012f');MUS.loop=true;MUS.volume=.32*SET.mus;const MUSM=new Audio('snd/hudba-menu.mp3?v=2012k');MUSM.loop=true;MUSM.volume=.4*SET.mus;let muted=!!SET.mute;MUS.muted=MUSM.muted=muted;
  const startMus=()=>{if(muted)return;(title&&!fade?MUSM:MUS).play().catch(()=>{})};
  const setMute=m=>{muted=m;SET.mute=m;store.set('lumi2.set',SET);MUS.muted=MUSM.muted=m;if(!m)startMus()};
  addEventListener('keydown',startMus,{once:true});cv.addEventListener('pointerdown',startMus,{once:true});
  // galéria spomienok
  let gal=false,gsel=0,big=false;const GIMG=HOUSES.map(h=>{const i=new Image();i.src=h.mem;return i});
  const done=n=>LUMI2HUB.isDone(n);
  const fit=()=>{const s=Math.min(innerWidth/VW,innerHeight/VH);cv.style.width=VW*s+'px';cv.style.height=VH*s+'px'};addEventListener('resize',fit);fit();
  // domy pozdĺž kľukatej cesty k Mesačnej veži
  // poloha domov na namaľovanej mape (img/mapa.webp, 1280×720)
  const P=[[100,540],[305,500],[510,455],[640,405],[785,370],[1015,345],[625,240],[800,185],[1020,170],[1215,120]].map(([x,y])=>({x,y}));
  const MAPI=new Image();MAPI.src='img/mapa.webp';const MENUI=new Image();MENUI.src='img/menu.webp?v=2012i';
  let title=location.hash!=='#mapa',titleT=0,fade=0;
  const flies=Array.from({length:40},()=>({p:Math.random()*9,o:Math.random()*6.28,s:.02+Math.random()*.04}));
  let sel=Math.max(0,HOUSES.findIndex(h=>h.ready&&!LUMI2HUB.isDone(h.n)));if(sel<0)sel=0;
  const stars=Array.from({length:140},()=>[Math.random()*VW,Math.random()*VH*.7,Math.random()]);
  const pick=()=>{const h=HOUSES[sel];if(h.ready)LUMI2HUB.go(h.n);else msg=performance.now()};
  let msg=-1e9;
  const leaveTitle=()=>{if(title&&!fade){fade=performance.now()}};
  // hlavné menu na úvodnej obrazovke
  const M={sel:0,hover:-1,modal:null,ss:0,cs:1};
  const hasSave=()=>(store.get('lumi2.done')||[]).length>0||!!store.get('lumi2.last');
  const items=()=>{const a=[];if(hasSave())a.push(['Pokračovať','cont']);a.push(['Nová hra','new'],['Výber domu','map'],['Nastavenia','set']);return a};
  const BX=VW-350,BW=300,BH=54,BY=()=>VH-40-items().length*(BH+12);
  const btnRect=i=>[BX,BY()+i*(BH+12),BW,BH];
  const nextHouse=()=>{const l=store.get('lumi2.last');if(l&&!LUMI2HUB.isDone(l))return l;const h=HOUSES.find(h=>h.ready&&!LUMI2HUB.isDone(h.n));return h?h.n:1};
    // Úvodné video: ak existuje video/intro.mp4, Nová hra ho prehrá a potom ide rovno do Domu 1
    function playIntro(){const done=()=>LUMI2HUB.go(1);
      fetch('video/intro.mp4?v=2101e',{method:'HEAD'}).then(r=>{if(!r.ok)return done();
        try{MUSM&&MUSM.pause&&MUSM.pause();MUS&&MUS.pause&&MUS.pause()}catch(e){}
        const w=document.createElement('div');w.style.cssText='position:fixed;inset:0;background:#000;z-index:99;display:flex;align-items:center;justify-content:center';
        const v=document.createElement('video');v.src='video/intro.mp4?v=2101e';v.playsInline=true;v.style.cssText='width:100%;height:100%;object-fit:contain';
        const sk=document.createElement('div');sk.textContent='Preskočiť ›';sk.style.cssText='position:absolute;right:24px;bottom:20px;color:#ffe3a3;font:600 22px "EB Garamond",serif;opacity:.75';
        w.append(v,sk);document.body.append(w);let end=0;const fin=()=>{if(end)return;end=1;removeEventListener('keydown',fin,true);w.remove();done()};
        v.onended=fin;v.onerror=fin;w.addEventListener('pointerdown',fin);setTimeout(()=>addEventListener('keydown',fin,true),300);
        v.play().catch(()=>{v.muted=true;v.play().catch(fin)})}).catch(done)}
    function act(k){if(k==='cont')LUMI2HUB.go(nextHouse());else if(k==='new'){if(hasSave()){M.modal='confirm';M.cs=1}else playIntro()}else if(k==='map')leaveTitle();else if(k==='izba'){location.hash='#dom1n';location.reload()}else if(k==='set'){M.modal='set';M.ss=0}}
  const saveSet=()=>{store.set('lumi2.set',SET);MUS.volume=.32*SET.mus;MUSM.volume=.4*SET.mus};
  const SROWS=[['Hudba','mus'],['Efekty','sfx'],['Titulky','sub'],['Úsporný režim (TV)','lite'],['Zavrieť','close']];
  function setChange(r,d){const k=SROWS[r][1];if(k==='mus'||k==='sfx'){SET[k]=Math.round(Math.min(1,Math.max(0,SET[k]+d*.1))*10)/10;saveSet()}else if(k==='sub'){SET.sub=!SET.sub;saveSet()}else if(k==='lite'){SET.lite=!SET.lite;saveSet()}else if(k==='close'&&d===0)M.modal=null}
  function menuKey(c){
    if(M.modal==='confirm'){if(c==='ArrowLeft'||c==='ArrowRight')M.cs=1-M.cs;else if(c==='Escape')M.modal=null;else if(c==='Enter'||c==='Space'){if(M.cs===0){for(const k of ['lumi2.done','lumi2.shards','lumi2.last'])try{localStorage.removeItem(k)}catch(e){}playIntro()}else M.modal=null}return}
    if(M.modal==='set'){if(c==='ArrowUp')M.ss=(M.ss+SROWS.length-1)%SROWS.length;else if(c==='ArrowDown')M.ss=(M.ss+1)%SROWS.length;else if(c==='ArrowLeft')setChange(M.ss,-1);else if(c==='ArrowRight')setChange(M.ss,1);else if(c==='Escape')M.modal=null;else if(c==='Enter'||c==='Space')setChange(M.ss,0);return}
    const n=items().length;if(c==='ArrowUp'||c==='KeyW')M.sel=(M.sel+n-1)%n;else if(c==='ArrowDown'||c==='KeyS')M.sel=(M.sel+1)%n;else if(c==='Enter'||c==='Space'||c==='ArrowRight')act(items()[M.sel][1])}
  const inR=(x,y,r)=>x>r[0]&&x<r[0]+r[2]&&y>r[1]&&y<r[1]+r[3];
  // horná lišta ako v LUMI 1: zvuk, celá obrazovka, nastavenia
  const TOP=()=>{const x0=title?VW-200:VW-430;const L=[['snd',x0],['full',x0+62],['set',x0+124]].map(([k,x])=>({k,r:[x,14,52,48]}));if(!title)L.push({k:'menu',r:[18,14,150,48]});return L};
  let topHover=-1;
  function topAct(k){if(k==='snd')setMute(!muted);else if(k==='full'){const d=document;if(d.fullscreenElement)d.exitFullscreen&&d.exitFullscreen();else{const el=d.documentElement;(el.requestFullscreen||el.webkitRequestFullscreen||(()=>{})).call(el)}}else if(k==='izba'){location.hash='#dom1n';location.reload()}else if(k==='set'){M.modal='set';M.ss=0}else if(k==='menu')toTitle()}
  function toTitle(){gal=false;big=false;title=true;fade=0;MUS.pause();if(!muted)MUSM.play().catch(()=>{});if(location.hash==='#mapa')history.replaceState(null,'',location.pathname+location.search)}
  function topDraw(){TOP().forEach((b,i)=>{const [x,y,w,h]=b.r,on=i===topHover;panel(x,y,w,h,on);g.save();g.translate(x+w/2,y+h/2);g.strokeStyle=g.fillStyle=on?'#ffe3a3':'#e9dcc0';g.lineWidth=2.4;g.lineCap='round';
    if(b.k==='snd'){g.beginPath();g.moveTo(-12,-5);g.lineTo(-6,-5);g.lineTo(1,-12);g.lineTo(1,12);g.lineTo(-6,5);g.lineTo(-12,5);g.closePath();g.fill();
      if(muted){g.beginPath();g.moveTo(6,-6);g.lineTo(15,6);g.moveTo(15,-6);g.lineTo(6,6);g.stroke()}else{g.beginPath();g.arc(3,0,8,-.8,.8);g.stroke();g.beginPath();g.arc(3,0,14,-.8,.8);g.stroke()}}
    else if(b.k==='menu'){g.beginPath();g.moveTo(-50,0);g.lineTo(-40,-9);g.moveTo(-50,0);g.lineTo(-40,9);g.moveTo(-50,0);g.lineTo(-30,0);g.stroke();g.font='600 22px "EB Garamond"';g.textAlign='left';g.textBaseline='middle';g.fillText('Menu',-20,1)}
    else if(b.k==='full'){for(const [sx,sy] of [[-1,-1],[1,-1],[1,1],[-1,1]]){g.beginPath();g.moveTo(sx*12,sy*5);g.lineTo(sx*12,sy*12);g.lineTo(sx*5,sy*12);g.stroke()}}
    else{g.beginPath();g.arc(0,0,6,0,TAU);g.stroke();for(let a=0;a<8;a++){g.beginPath();g.moveTo(Math.cos(a*TAU/8)*9,Math.sin(a*TAU/8)*9);g.lineTo(Math.cos(a*TAU/8)*13,Math.sin(a*TAU/8)*13);g.stroke()}}
    g.restore()})}
  const SX=VW/2-300,SY=150;const srow=i=>[SX+30,SY+84+i*66,540,56];
  function menuPtr(x,y,down){if(!M.modal){const ti=TOP().findIndex(b=>inR(x,y,b.r));topHover=ti;if(ti>=0){if(down)topAct(TOP()[ti].k);return}}
    if(M.modal==='confirm'){const r0=[VW/2-200,VH/2+10,180,54],r1=[VW/2+20,VH/2+10,180,54];if(inR(x,y,r0)){M.cs=0;if(down)menuKey('Enter')}else if(inR(x,y,r1)){M.cs=1;if(down)menuKey('Enter')}return}
    if(M.modal==='set'){for(let i=0;i<SROWS.length;i++){const r=srow(i);if(inR(x,y,r)){M.ss=i;if(down){if(i<2){setChange(i,x<r[0]+r[2]-145?-1:1)}else setChange(i,0)}}}if(down&&!inR(x,y,[SX,SY,600,440]))M.modal=null;return}
    let h=-1;items().forEach((it,i)=>{if(inR(x,y,btnRect(i)))h=i});M.hover=h;if(h>=0){M.sel=h;if(down)act(items()[h][1])}else if(down)klipTap(x,y)}
  cv.addEventListener('pointermove',e=>{L.ptr=e.pointerType==='mouse';{const r=cv.getBoundingClientRect();PX=(e.clientX-r.left)/r.width*VW;PY=(e.clientY-r.top)/r.height*VH;if(!title)topHover=TOP().findIndex(b=>inR(PX,PY,b.r))}if(!title||fade)return;const r=cv.getBoundingClientRect();menuPtr((e.clientX-r.left)/r.width*VW,(e.clientY-r.top)/r.height*VH,false)});
  function panel(x,y,w,h,on){g.save();g.fillStyle=on?'rgba(40,26,18,.82)':'rgba(14,10,24,.72)';if(on){g.shadowColor='#ffcf7a';g.shadowBlur=22}g.beginPath();g.roundRect(x,y,w,h,14);g.fill();g.shadowBlur=0;
    g.strokeStyle=on?'#f0c878':'rgba(201,162,74,.65)';g.lineWidth=on?2.5:1.5;g.stroke();g.strokeStyle='rgba(255,230,170,.12)';g.lineWidth=1;g.beginPath();g.roundRect(x+4,y+4,w-8,h-8,11);g.stroke();g.restore()}
  function menuDraw(t){const it=items();if(M.sel>=it.length)M.sel=0;
    if(title)it.forEach(([lab],i)=>{const [x,y,w,h]=btnRect(i),on=i===M.sel;panel(x,y,w,h,on);g.textAlign='center';g.font=(on?'700 ':'600 ')+'30px "EB Garamond"';g.fillStyle=on?'#ffe3a3':'#e9dcc0';g.fillText(lab,x+w/2,y+36);
      if(on){g.fillStyle='#ffd27a';g.font='700 22px "EB Garamond"';g.fillText('❧',x+26,y+35);g.save();g.translate(x+w-26,y+35);g.scale(-1,1);g.fillText('❧',0,0);g.restore()}});
    if(M.modal==='set'){g.fillStyle='rgba(4,3,10,.6)';g.fillRect(0,0,VW,VH);panel(SX,SY,600,440,false);g.textAlign='center';g.fillStyle='#f0e2bf';g.font='700 34px "Cinzel Decorative",serif';g.fillText('Nastavenia',VW/2,SY+58);
      SROWS.forEach(([lab,k],i)=>{const [x,y,w,h]=srow(i),on=i===M.ss;panel(x,y,w,h,on);g.textAlign='left';g.font='600 27px "EB Garamond"';g.fillStyle=on?'#ffe3a3':'#e9dcc0';
        if(k==='close'){g.textAlign='center';g.fillText('Zavrieť',x+w/2,y+40);return}g.fillText(lab,x+24,y+40);g.textAlign='right';
        if(k==='sub'||k==='lite')g.fillText(SET[k]?'zapnuté':'vypnuté',x+w-24,y+38);
        else{const bx=x+w-260,v=SET[k];g.fillStyle='rgba(255,255,255,.15)';g.fillRect(bx+40,y+27,150,6);g.fillStyle='#f0c878';g.fillRect(bx+40,y+27,150*v,6);g.beginPath();g.arc(bx+40+150*v,y+30,9,0,Math.PI*2);g.fill();
          g.font='700 30px "EB Garamond"';g.textAlign='center';g.fillStyle='#ffe3a3';g.fillText('−',bx+16,y+41);g.fillText('+',bx+214,y+41);g.font='600 20px "EB Garamond"';g.fillText(Math.round(v*100)+' %',bx+115,y+56)}});
      g.textAlign='center';g.font='600 19px "EB Garamond"';g.fillStyle='#bfb0d6';g.fillText('Ovládanie: ← → chôdza · ↑ skok / rebrík · ↓ použiť, plaziť sa, schovať sa · M zvuk · Esc pauza',VW/2,SY+422)}
    if(M.modal==='confirm'){g.fillStyle='rgba(4,3,10,.6)';g.fillRect(0,0,VW,VH);panel(VW/2-260,VH/2-110,520,210,false);g.textAlign='center';g.fillStyle='#f0e2bf';g.font='600 30px "EB Garamond"';g.fillText('Začať novú hru?',VW/2,VH/2-55);
      g.font='600 21px "EB Garamond"';g.fillStyle='#cdb9e6';g.fillText('Doterajší postup a úlomky sa vymažú.',VW/2,VH/2-20);
      [['Áno',VW/2-200],['Nie',VW/2+20]].forEach(([l,x],i)=>{panel(x,VH/2+10,180,54,M.cs===i);g.font='700 27px "EB Garamond"';g.fillStyle=M.cs===i?'#ffe3a3':'#e9dcc0';g.fillText(l,x+90,VH/2+46)})}}
  addEventListener('keydown',e=>{if(e.code==='KeyM'&&title){setMute(!muted);return}if(title){if(!fade)menuKey(e.code==='KeyW'?'ArrowUp':e.code==='KeyS'?'ArrowDown':e.code==='NumpadEnter'?'Enter':e.code);e.preventDefault();return}if(e.code==='KeyM'){setMute(!muted)}
    if(M.modal){menuKey(e.code);e.preventDefault();return}if(e.code==='KeyG'||(gal&&e.code==='Escape')){gal=!gal;big=false;e.preventDefault();return}if(e.code==='Escape'||e.code==='Backspace'){toTitle();e.preventDefault();return}
    if(gal){if(e.code==='ArrowRight')gsel=Math.min(9,gsel+1);if(e.code==='ArrowLeft')gsel=Math.max(0,gsel-1);if(e.code==='ArrowDown')gsel=Math.min(9,gsel+5);if(e.code==='ArrowUp'){if(big)big=false;else if(gsel<5)gal=false;else gsel-=5}
      if(e.code==='Enter'||e.code==='Space'){if(done(HOUSES[gsel].n))big=!big}e.preventDefault();return}
    if(e.code==='ArrowRight'||e.code==='KeyD'){sel=Math.min(9,sel+1);e.preventDefault()}if(e.code==='ArrowLeft'||e.code==='KeyA'){sel=Math.max(0,sel-1);e.preventDefault()}
    if(e.code==='Enter'||e.code==='Space'||e.code==='ArrowDown'||e.code==='ArrowUp'){pick();e.preventDefault()}});
  cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*VW,y=(e.clientY-r.top)/r.height*VH;if(title){if(!fade)menuPtr(x,y,true);return}if(M.modal){menuPtr(x,y,true);return}{const ti=TOP().findIndex(b=>inR(x,y,b.r));if(ti>=0){topAct(TOP()[ti].k);return}}
    if(x>VW-250&&y<70){gal=!gal;big=false;return}
    if(gal){if(big){big=false;return}const i=GPOS.findIndex(p=>x>p[0]&&x<p[0]+200&&y>p[1]&&y<p[1]+150);if(i>=0){gsel=i;if(done(HOUSES[i].n))big=true}else gal=false;return}
    const i=P.findIndex(p=>Math.hypot(p.x-x,p.y-30-y)<60);if(i>=0){if(i===sel)pick();else sel=i}});
  for(const b of document.querySelectorAll('#touch button'))b.addEventListener('pointerdown',e=>{e.preventDefault();const k=b.dataset.k;startMus();if(title){if(!fade)menuKey(k==='ArrowUp'||k==='ArrowDown'||k==='ArrowLeft'||k==='ArrowRight'?k:'Enter');return}
    if(gal){if(k==='ArrowLeft')gsel=Math.max(0,gsel-1);else if(k==='ArrowRight')gsel=Math.min(9,gsel+1);else if(k==='ArrowUp'){if(big)big=false;else gal=false}else if(done(HOUSES[gsel].n))big=!big;return}if(k==='ArrowLeft')sel=Math.max(0,sel-1);else if(k==='ArrowRight')sel=Math.min(9,sel+1);else pick()});
  function house(i,x,y,t){const h=HOUSES[i],on=i===sel,done=LUMI2HUB.isDone(h.n);
    if(on){const r=54+Math.sin(t/260)*5;const gr=g.createRadialGradient(x,y-20,10,x,y-20,r+30);gr.addColorStop(0,'rgba(255,226,150,.38)');gr.addColorStop(1,'rgba(255,226,150,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y-20,r+30,0,TAU);g.fill();
      g.strokeStyle='rgba(255,232,170,.9)';g.lineWidth=3;g.beginPath();g.ellipse(x,y+8,r,r*.32,0,0,TAU);g.stroke();
      const by=y-92+Math.sin(t/300)*5;g.fillStyle='#ffe3a3';g.beginPath();g.moveTo(x-10,by-14);g.lineTo(x+10,by-14);g.lineTo(x,by);g.fill()}
    g.fillStyle=on?'#ffe3a3':'rgba(18,12,30,.82)';g.beginPath();g.arc(x,y+30,15,0,TAU);g.fill();g.strokeStyle='#ffe3a3';g.lineWidth=2;g.stroke();
    g.textAlign='center';g.font='600 20px "EB Garamond"';g.fillStyle=on?'#2a1a10':'#ffe3a3';g.fillText(h.n,x,y+36);
    if(done){g.fillStyle='#9fe0a0';g.beginPath();g.arc(x+20,y+16,10,0,TAU);g.fill();g.fillStyle='#14321a';g.font='700 17px "EB Garamond"';g.fillText('✓',x+20,y+21)}
    const k=LUMI2HUB.shards(h.n);for(let j=0;j<3;j++){g.fillStyle=j<k?'#bfe0ff':'rgba(191,224,255,.25)';g.save();g.translate(x-14+j*14,y+56);g.rotate(Math.PI/4);g.fillRect(-4,-4,8,8);g.restore()}}
  const GPOS=HOUSES.map((h,i)=>[110+(i%5)*220,170+Math.floor(i/5)*240]);
  function gallery(t){g.fillStyle='rgba(6,4,14,.94)';g.fillRect(0,0,VW,VH);g.textAlign='center';g.fillStyle='#f0e2bf';g.font='700 40px "Cinzel Decorative",serif';g.fillText('Galéria spomienok',VW/2,90);
    const nd=HOUSES.filter(h=>done(h.n)).length;g.font='600 24px "EB Garamond"';g.fillStyle='#cdb9e6';g.fillText('Odomknuté spomienky '+nd+'/10 · mesačné úlomky '+LUMI2HUB.shards()+'/30',VW/2,126);
    HOUSES.forEach((h,i)=>{const [x,y]=GPOS[i],on=done(h.n),im=GIMG[i];g.save();g.beginPath();g.roundRect(x,y,200,150,14);g.clip();
      if(on&&im.complete&&im.naturalWidth){const s=Math.max(200/im.naturalWidth,150/im.naturalHeight);g.drawImage(im,x+100-im.naturalWidth*s/2,y+75-im.naturalHeight*s/2,im.naturalWidth*s,im.naturalHeight*s)}
      else{g.fillStyle='#1d1630';g.fillRect(x,y,200,150);g.fillStyle='#5a4a78';g.font='600 59px "EB Garamond"';g.fillText('?',x+100,y+92)}g.restore();
      g.strokeStyle=i===gsel?'#ffe3a3':'rgba(255,255,255,.15)';g.lineWidth=i===gsel?4:2;g.beginPath();g.roundRect(x,y,200,150,14);g.stroke();
      g.font='600 19px "EB Garamond"';g.fillStyle=on?'#ffe3a3':'#7d7090';g.fillText(h.n+' · '+h.name,x+100,y+176)});
    g.font='600 19px "EB Garamond"';g.fillStyle='#a99bb8';g.fillText('Šípky = vybrať · Enter = zväčšiť · G alebo Esc = späť na mapu',VW/2,VH-30);
    if(big){const i=gsel,im=GIMG[i];g.fillStyle='rgba(4,2,10,.96)';g.fillRect(0,0,VW,VH);if(im.complete&&im.naturalWidth){const s=Math.min(1100/im.naturalWidth,560/im.naturalHeight);g.drawImage(im,VW/2-im.naturalWidth*s/2,40,im.naturalWidth*s,im.naturalHeight*s)}
      g.fillStyle='rgba(12,8,20,.85)';g.beginPath();g.roundRect(VW/2-480,622,960,64,32);g.fill();g.font='600 28px "EB Garamond"';g.fillStyle='#fff4dc';g.fillText(HOUSES[i].cap,VW/2,663)}}
  let PX=VW/2,PY=VH/2,shoot=null;const ZRI=new Image();ZRI.src='img/efekty/zrkadlo.webp';
  function glow(x,y,r,col,a){const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,col.replace('A',a));gr.addColorStop(1,col.replace('A',0));g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}

  // Živé menu z Grokových klipov hub/ (marti 21. 12.): ostrý základ menu-zaklad + 4 nemé videá, každé na vlastnom náhodnom časovači.
  // Videá sa kreslia do toho istého plátna 1280×720 (rovnaký 16:9 súradnicový systém, menu a nápisy ostávajú nad nimi),
  // okraj videa splýva so základom cez eliptickú masku. Keď klip nehrá, vidno len ostrý základ.
  const LV='?v=2101s',ZAK=new Image();ZAK.src='img/hub/menu-zaklad.webp'+LV;
  const KL={ // [left,top,width,height] v % → px, prvé spustenie (ms), interval (ms)
    pes:{r:[57.188,54.167,21.562,38.333],first:3000,iv:[11000,18000]},
    ela:{r:[43.906,45.833,14.062,44.444],first:7000,iv:[13000,21000]},
    mesiac:{r:[69.688,1.944,21.875,38.889],first:10000,iv:[18000,28000]},
    tor:{r:[22.344,23.333,22.500,71.111],first:16000,iv:[22000,34000]}};
  const rnd=(a,b)=>a+Math.random()*(b-a);
  const vbox=document.createElement('div');vbox.style.cssText='position:fixed;left:0;top:0;width:2px;height:2px;overflow:hidden;opacity:0;pointer-events:none';document.body.appendChild(vbox);
  // skúšobná zostava nemá videá klip-*.mp4 (boli by 404): živé menu ostane len na ostrom základe
  const KLON=false;for(const n in KL){if(!KLON){delete KL[n];continue}const c=KL[n],v=document.createElement('video');v.muted=true;v.defaultMuted=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');v.preload='auto';v.loop=false;v.src='img/hub/klip-'+n+'.mp4'+LV;vbox.appendChild(v);
    c.v=v;c.on=false;c.next=0;c.x=c.r[0]/100*VW;c.y=c.r[1]/100*VH;c.w=c.r[2]/100*VW;c.h=c.r[3]/100*VH;
    c.cv=document.createElement('canvas');c.cv.width=Math.round(c.w);c.cv.height=Math.round(c.h);c.cg=c.cv.getContext('2d');
    // maska: mäkký okraj ~30 px po obvode (elipsa 92 % odhaľovala pri vysokom klipe Tora vlasy zo základu)
    c.mask=document.createElement('canvas');c.mask.width=c.cv.width;c.mask.height=c.cv.height;{const q=c.mask.getContext('2d'),W=c.mask.width,H=c.mask.height,F=30;
      let gr=q.createLinearGradient(0,0,W,0);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(F/W,'#000');gr.addColorStop(1-F/W,'#000');gr.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=gr;q.fillRect(0,0,W,H);
      q.globalCompositeOperation='destination-in';gr=q.createLinearGradient(0,0,0,H);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(F/H,'#000');gr.addColorStop(1-F/H,'#000');gr.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=gr;q.fillRect(0,0,W,H)}
    v.addEventListener('ended',()=>{c.on=false;c.next=performance.now()+rnd(...c.iv)});
    v.addEventListener('playing',()=>{c.on=true})}
  function klipPlay(n){const c=KL[n];if(!c||c.on)return;const v=c.v;try{v.currentTime=0}catch(e){}c.next=1e15;v.play().catch(()=>{c.next=performance.now()+3000})}
  let L0=0;const L={ptr:false};
  function liveMenu(t,k,ox,oy){if(!(ZAK.complete&&ZAK.naturalWidth))return false;
    if(!L0){L0=t;for(const n in KL)KL[n].next=t+KL[n].first}
    g.drawImage(ZAK,0,0,VW,VH);
    for(const n in KL){const c=KL[n],v=c.v;
      if(!c.on&&t>=c.next)klipPlay(n);
      if(c.on&&v.readyState>=2&&!v.ended){const q=c.cg,W=c.cv.width,H=c.cv.height;q.globalCompositeOperation='copy';q.drawImage(v,0,0,W,H);q.globalCompositeOperation='destination-in';q.drawImage(c.mask,0,0);g.drawImage(c.cv,c.x,c.y,c.w,c.h)}}
    return true}
  function klipTap(x,y){if(!(ZAK.complete&&ZAK.naturalWidth))return false;for(const n of ['mesiac','ela','pes','tor']){const c=KL[n];if(c&&inR(x,y,[c.x,c.y,c.w,c.h])){klipPlay(n);return true}}return false}
  function titleDraw(t){titleT=t;const k=1.05+Math.sin(t/7000)*.02,ox=(PX-VW/2)/VW*-14,oy=(PY-VH/2)/VH*-8;
    const P_=(x,y)=>[VW/2+(x-VW/2)*k+ox,VH/2+(y-VH/2)*k+oy];
    if(!liveMenu(t,1,0,0)){
    if(MENUI.complete&&MENUI.naturalWidth){g.save();g.translate(VW/2+ox,VH/2+oy);g.scale(k,k);g.drawImage(MENUI,-VW/2,-VH/2,VW,VH);g.restore()}else{g.fillStyle='#0b0d24';g.fillRect(0,0,VW,VH)}
    g.save();g.globalCompositeOperation='lighter';
    {const [x,y]=P_(950,312);glow(x,y,170*k,'rgba(190,210,255,A)',.16+.07*Math.sin(t/900))}
    {const [x,y]=P_(318,465);glow(x,y,120*k,'rgba(150,190,255,A)',.18+.12*Math.sin(t/600));
     if(ZRI.complete&&ZRI.naturalWidth){const f=Math.floor(t/140)%8;g.globalAlpha=.16+.08*Math.sin(t/500);g.drawImage(ZRI,f*128,0,128,128,x-55*k,y-110*k,110*k,220*k);g.globalAlpha=1}
     const sy=(t/14)%420;g.fillStyle='rgba(220,235,255,.10)';g.save();g.beginPath();g.ellipse(x,y,40*k,140*k,0,0,TAU);g.clip();g.translate(x,y-210*k+sy*k);g.rotate(-.5);g.fillRect(-80,-8,160,16);g.restore()}
    {const [x,y]=P_(655,585);glow(x,y,95*k,'rgba(160,200,255,A)',.16+.12*Math.sin(t/700))}
    {const [x,y]=P_(709,298);glow(x,y,40*k,'rgba(255,200,110,A)',.25+.15*Math.sin(t/180)*Math.sin(t/430))}
    {const [x,y]=P_(712,404);glow(x,y,48*k,'rgba(255,220,150,A)',.12+.08*Math.sin(t/1100))}
    g.restore();
    }
    if(!shoot&&Math.random()<.004)shoot={x:200+Math.random()*700,y:40+Math.random()*120,t};if(shoot){const u=(t-shoot.t)/900;if(u>1)shoot=null;else{const x=shoot.x+u*260,y=shoot.y+u*90;const gr=g.createLinearGradient(x-90,y-31,x,y);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(255,255,255,'+(.8*(1-u))+')');g.strokeStyle=gr;g.lineWidth=2;g.beginPath();g.moveTo(x-90,y-31);g.lineTo(x,y);g.stroke()}}
    for(const f of flies){const x=(f.o*210+t*f.s*2.2)%VW,y=VH*.62+Math.sin(t/1300+f.o*3)*VH*.18;const a=.25+.5*Math.max(0,Math.sin(t/380+f.p*7));g.fillStyle='rgba(255,236,160,'+a+')';g.beginPath();g.arc(x,y,2.2,0,TAU);g.fill();glow(x,y,9,'rgba(255,220,120,A)',a*.4)}
    const vg=g.createLinearGradient(0,0,0,220);vg.addColorStop(0,'rgba(5,6,20,.75)');vg.addColorStop(1,'rgba(5,6,20,0)');g.fillStyle=vg;g.fillRect(0,0,VW,220);
    g.textAlign='center';g.shadowColor='#bcd4ff';g.shadowBlur=30;g.fillStyle='#f6ecd6';g.font='700 92px "Cinzel Decorative",serif';g.fillText('LUMI 2',VW/2,120);g.shadowBlur=0;
    g.font='600 31px "EB Garamond"';g.fillStyle='#e7dcff';g.fillText('Torovo dobrodružstvo',VW/2,162);
    menuDraw(t);topDraw()}
  function draw(t){
    if(title){titleDraw(t);if(fade){const a=Math.min(1,(t-fade)/600);g.fillStyle='rgba(4,3,10,'+a+')';g.fillRect(0,0,VW,VH);if(a>=1){title=false;fade=t;MUSM.pause();if(!muted)MUS.play().catch(()=>{})}}requestAnimationFrame(draw);return}
    if(MAPI.complete&&MAPI.naturalWidth)g.drawImage(MAPI,0,0,VW,VH);else{g.fillStyle='#0b0d24';g.fillRect(0,0,VW,VH)}
    for(const f of flies){const u=(f.p+t*f.s/1000)%9,i=Math.floor(u),fr=u-i,a=P[i],b=P[Math.min(9,i+1)],x=a.x+(b.x-a.x)*fr+Math.sin(t/700+f.o)*14,y=a.y+(b.y-a.y)*fr+18+Math.cos(t/900+f.o)*10;g.globalAlpha=.35+.35*Math.sin(t/400+f.o);g.fillStyle='#ffe9b0';g.beginPath();g.arc(x,y,2,0,TAU);g.fill()}g.globalAlpha=1;
    const tg=g.createLinearGradient(0,0,0,150);tg.addColorStop(0,'rgba(5,6,20,.7)');tg.addColorStop(1,'rgba(5,6,20,0)');g.fillStyle=tg;g.fillRect(0,0,VW,150);
    P.forEach((p,i)=>house(i,p.x,p.y,t));
    g.textAlign='center';g.fillStyle='#f0e2bf';g.shadowColor='#bcd4ff';g.shadowBlur=20;g.font='700 52px "Cinzel Decorative",serif';g.fillText('LUMI 2',VW/2,70);g.shadowBlur=0;
    g.font='600 26px "EB Garamond"';g.fillStyle='#cdb9e6';g.fillText('vyber dom',VW/2,100);
    g.fillStyle='rgba(12,8,20,.8)';g.beginPath();g.roundRect(VW-240,14,224,48,24);g.fill();g.font='600 21px "EB Garamond"';g.fillStyle='#ffe3a3';g.fillText('🖼 Galéria (G)',VW-128,44);
    g.textAlign='left';g.fillStyle='#bfe0ff';g.font='600 21px "EB Garamond"';g.fillText('◆ '+LUMI2HUB.shards()+'/30 mesačných úlomkov',184,44);g.textAlign='center';
    const h=HOUSES[sel];g.fillStyle='rgba(12,8,20,.8)';g.beginPath();g.roundRect(VW/2-300,VH-92,600,64,32);g.fill();
    g.font='600 31px "EB Garamond"';g.fillStyle='#ffe3a3';g.fillText('Dom '+h.n+' · '+h.name,VW/2,VH-54);
    g.font='600 19px "EB Garamond"';g.fillStyle=h.ready?'#9fe0a0':'#a99bb8';
    g.fillText(t-msg<1800?'Tento dom sa ešte stavia.':h.ready?'Enter alebo ťukni = hrať · ← → vybrať':'čoskoro',VW/2,VH-34);
    if(gal)gallery(t);if(!gal){topDraw();menuDraw(t)}
    if(fade){const a=1-Math.min(1,(t-fade)/600);if(a>0){g.fillStyle='rgba(4,3,10,'+a+')';g.fillRect(0,0,VW,VH)}}
    requestAnimationFrame(draw)}
  requestAnimationFrame(draw);
}
}
