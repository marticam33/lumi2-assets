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
  go(n){location.hash=n?'dom'+n:'mapa';location.reload()},
  done(n){const d=store.get('lumi2.done')||[];if(!d.includes(n)){d.push(n);store.set('lumi2.done',d)}},
  isDone(n){return (store.get('lumi2.done')||[]).includes(n)},
  shards(n){const a=store.get('lumi2.shards')||{};return n?(a[n]||[]).length:Object.values(a).reduce((s,x)=>s+x.length,0)}
};
const VER=(document.currentScript&&document.currentScript.src.split('v=')[1])||'0';const load=src=>new Promise((ok,err)=>{const s=document.createElement('script');s.src=src+'?v='+VER;s.onload=ok;s.onerror=err;document.body.appendChild(s)});
const m=/^#dom(\d+)$/.exec(location.hash),h=m&&HOUSES.find(x=>x.n===+m[1]&&x.ready);
const hideLoad=()=>{const l=document.getElementById('load');if(l)l.remove()};
if(h){
  (async()=>{try{await load('js/atlas.js');await load('js/sprites.js');await load('js/mini.js');if(h.n===1)await load('js/dom1.js');else{await load('js/engine.js');await load('js/dom'+h.n+'.js')}}catch(e){document.getElementById('load').textContent='Dom sa nepodarilo načítať.';return}hideLoad()})();
}else{hideLoad();mapScreen()}

function mapScreen(){{const t2=document.getElementById('touch2');if(t2)t2.style.visibility='hidden'}
  const cv=document.getElementById('c'),g=cv.getContext('2d'),VW=1280,VH=720,TAU=Math.PI*2;
  // hudba mapy (spustí sa po prvom dotyku / klávese, prehliadač inak nedovolí)
  const MUS=new Audio('snd/hudba-mapa.mp3?v=2012f');MUS.loop=true;MUS.volume=.32;let muted=false;const startMus=()=>{if(!muted)MUS.play().catch(()=>{})};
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
  addEventListener('keydown',e=>{if(title){leaveTitle();e.preventDefault();return}if(e.code==='KeyM'){muted=!muted;MUS.muted=muted;if(!muted)startMus()}
    if(e.code==='KeyG'||(gal&&e.code==='Escape')){gal=!gal;big=false;e.preventDefault();return}
    if(gal){if(e.code==='ArrowRight')gsel=Math.min(9,gsel+1);if(e.code==='ArrowLeft')gsel=Math.max(0,gsel-1);if(e.code==='ArrowDown')gsel=Math.min(9,gsel+5);if(e.code==='ArrowUp'){if(big)big=false;else if(gsel<5)gal=false;else gsel-=5}
      if(e.code==='Enter'||e.code==='Space'){if(done(HOUSES[gsel].n))big=!big}e.preventDefault();return}
    if(e.code==='ArrowRight'||e.code==='KeyD'){sel=Math.min(9,sel+1);e.preventDefault()}if(e.code==='ArrowLeft'||e.code==='KeyA'){sel=Math.max(0,sel-1);e.preventDefault()}
    if(e.code==='Enter'||e.code==='Space'||e.code==='ArrowDown'||e.code==='ArrowUp'){pick();e.preventDefault()}});
  cv.addEventListener('pointerdown',e=>{if(title){leaveTitle();return}const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*VW,y=(e.clientY-r.top)/r.height*VH;
    if(x>VW-250&&y<70){gal=!gal;big=false;return}
    if(gal){if(big){big=false;return}const i=GPOS.findIndex(p=>x>p[0]&&x<p[0]+200&&y>p[1]&&y<p[1]+150);if(i>=0){gsel=i;if(done(HOUSES[i].n))big=true}else gal=false;return}
    const i=P.findIndex(p=>Math.hypot(p.x-x,p.y-30-y)<60);if(i>=0){if(i===sel)pick();else sel=i}});
  for(const b of document.querySelectorAll('#touch button'))b.addEventListener('pointerdown',e=>{e.preventDefault();const k=b.dataset.k;startMus();if(title){leaveTitle();return}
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
  function titleDraw(t){titleT=t;const k=1.04+Math.sin(t/7000)*.03;
    if(MENUI.complete&&MENUI.naturalWidth){g.save();g.translate(VW/2,VH/2);g.scale(k,k);g.drawImage(MENUI,-VW/2,-VH/2,VW,VH);g.restore()}else{g.fillStyle='#0b0d24';g.fillRect(0,0,VW,VH)}
    for(const f of flies){const x=(f.o*200+t*f.s*3)%VW,y=VH*.3+Math.sin(t/1400+f.o*3)*VH*.25;g.globalAlpha=.3+.4*Math.sin(t/500+f.p);g.fillStyle='#fff2c8';g.beginPath();g.arc(x,y,1.8,0,TAU);g.fill()}g.globalAlpha=1;
    const vg=g.createLinearGradient(0,0,0,220);vg.addColorStop(0,'rgba(5,6,20,.75)');vg.addColorStop(1,'rgba(5,6,20,0)');g.fillStyle=vg;g.fillRect(0,0,VW,220);
    g.textAlign='center';g.shadowColor='#bcd4ff';g.shadowBlur=30;g.fillStyle='#f6ecd6';g.font='700 92px "Cinzel Decorative",serif';g.fillText('LUMI 2',VW/2,120);g.shadowBlur=0;
    g.font='600 31px "EB Garamond"';g.fillStyle='#e7dcff';g.fillText('Tor hľadá Elu za zrkadlom',VW/2,162);
    g.fillStyle='rgba(12,8,20,.78)';g.beginPath();g.roundRect(VW/2-190,VH*.3,380,52,26);g.fill();g.globalAlpha=.6+.4*Math.sin(t/420);g.font='600 26px "EB Garamond"';g.fillStyle='#ffe3a3';g.fillText('Ťukni alebo stlač Enter',VW/2,VH*.3+34);g.globalAlpha=1}
  function draw(t){
    if(title){titleDraw(t);if(fade){const a=Math.min(1,(t-fade)/600);g.fillStyle='rgba(4,3,10,'+a+')';g.fillRect(0,0,VW,VH);if(a>=1){title=false;fade=t}}requestAnimationFrame(draw);return}
    if(MAPI.complete&&MAPI.naturalWidth)g.drawImage(MAPI,0,0,VW,VH);else{g.fillStyle='#0b0d24';g.fillRect(0,0,VW,VH)}
    for(const f of flies){const u=(f.p+t*f.s/1000)%9,i=Math.floor(u),fr=u-i,a=P[i],b=P[Math.min(9,i+1)],x=a.x+(b.x-a.x)*fr+Math.sin(t/700+f.o)*14,y=a.y+(b.y-a.y)*fr+18+Math.cos(t/900+f.o)*10;g.globalAlpha=.35+.35*Math.sin(t/400+f.o);g.fillStyle='#ffe9b0';g.beginPath();g.arc(x,y,2,0,TAU);g.fill()}g.globalAlpha=1;
    const tg=g.createLinearGradient(0,0,0,150);tg.addColorStop(0,'rgba(5,6,20,.7)');tg.addColorStop(1,'rgba(5,6,20,0)');g.fillStyle=tg;g.fillRect(0,0,VW,150);
    P.forEach((p,i)=>house(i,p.x,p.y,t));
    g.textAlign='center';g.fillStyle='#f0e2bf';g.shadowColor='#bcd4ff';g.shadowBlur=20;g.font='700 52px "Cinzel Decorative",serif';g.fillText('LUMI 2',VW/2,70);g.shadowBlur=0;
    g.font='600 26px "EB Garamond"';g.fillStyle='#cdb9e6';g.fillText('vyber dom',VW/2,100);
    g.fillStyle='rgba(12,8,20,.8)';g.beginPath();g.roundRect(VW-240,14,224,48,24);g.fill();g.font='600 21px "EB Garamond"';g.fillStyle='#ffe3a3';g.fillText('🖼 Galéria (G)',VW-128,44);
    g.textAlign='left';g.fillStyle='#bfe0ff';g.font='600 21px "EB Garamond"';g.fillText('◆ '+LUMI2HUB.shards()+'/30 mesačných úlomkov',24,44);g.textAlign='center';
    const h=HOUSES[sel];g.fillStyle='rgba(12,8,20,.8)';g.beginPath();g.roundRect(VW/2-300,VH-92,600,64,32);g.fill();
    g.font='600 31px "EB Garamond"';g.fillStyle='#ffe3a3';g.fillText('Dom '+h.n+' · '+h.name,VW/2,VH-54);
    g.font='600 19px "EB Garamond"';g.fillStyle=h.ready?'#9fe0a0':'#a99bb8';
    g.fillText(t-msg<1800?'Tento dom sa ešte stavia.':h.ready?'Enter alebo ťukni = hrať · ← → vybrať':'čoskoro',VW/2,VH-34);
    if(gal)gallery(t);
    if(fade){const a=1-Math.min(1,(t-fade)/600);if(a>0){g.fillStyle='rgba(4,3,10,'+a+')';g.fillRect(0,0,VW,VH)}}
    requestAnimationFrame(draw)}
  requestAnimationFrame(draw);
}
}
