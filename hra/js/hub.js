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
const load=src=>new Promise((ok,err)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=err;document.body.appendChild(s)});
const m=/^#dom(\d+)$/.exec(location.hash),h=m&&HOUSES.find(x=>x.n===+m[1]&&x.ready);
const hideLoad=()=>{const l=document.getElementById('load');if(l)l.remove()};
if(h){
  (async()=>{try{await load('js/atlas.js');await load('js/sprites.js');await load('js/mini.js');if(h.n===1)await load('js/dom1.js');else{await load('js/engine.js');await load('js/dom'+h.n+'.js')}}catch(e){document.getElementById('load').textContent='Dom sa nepodarilo načítať.';return}hideLoad()})();
}else{hideLoad();mapScreen()}

function mapScreen(){{const t2=document.getElementById('touch2');if(t2)t2.style.visibility='hidden'}
  const cv=document.getElementById('c'),g=cv.getContext('2d'),VW=1280,VH=720,TAU=Math.PI*2;
  // hudba mapy (spustí sa po prvom dotyku / klávese, prehliadač inak nedovolí)
  const MUS=new Audio('snd/hudba-mapa.mp3');MUS.loop=true;MUS.volume=.32;let muted=false;const startMus=()=>{if(!muted)MUS.play().catch(()=>{})};
  addEventListener('keydown',startMus,{once:true});cv.addEventListener('pointerdown',startMus,{once:true});
  // galéria spomienok
  let gal=false,gsel=0,big=false;const GIMG=HOUSES.map(h=>{const i=new Image();i.src=h.mem;return i});
  const done=n=>LUMI2HUB.isDone(n);
  const fit=()=>{const s=Math.min(innerWidth/VW,innerHeight/VH);cv.style.width=VW*s+'px';cv.style.height=VH*s+'px'};addEventListener('resize',fit);fit();
  // domy pozdĺž kľukatej cesty k Mesačnej veži
  const P=HOUSES.map((h,i)=>{const t=i/9;return{x:120+t*1040,y:560-Math.sin(t*Math.PI*1.5)*120-t*230}});
  let sel=Math.max(0,HOUSES.findIndex(h=>h.ready&&!LUMI2HUB.isDone(h.n)));if(sel<0)sel=0;
  const stars=Array.from({length:140},()=>[Math.random()*VW,Math.random()*VH*.7,Math.random()]);
  const pick=()=>{const h=HOUSES[sel];if(h.ready)LUMI2HUB.go(h.n);else msg=performance.now()};
  let msg=-1e9;
  addEventListener('keydown',e=>{if(e.code==='KeyM'){muted=!muted;MUS.muted=muted;if(!muted)startMus()}
    if(e.code==='KeyG'||(gal&&e.code==='Escape')){gal=!gal;big=false;e.preventDefault();return}
    if(gal){if(e.code==='ArrowRight')gsel=Math.min(9,gsel+1);if(e.code==='ArrowLeft')gsel=Math.max(0,gsel-1);if(e.code==='ArrowDown')gsel=Math.min(9,gsel+5);if(e.code==='ArrowUp'){if(big)big=false;else if(gsel<5)gal=false;else gsel-=5}
      if(e.code==='Enter'||e.code==='Space'){if(done(HOUSES[gsel].n))big=!big}e.preventDefault();return}
    if(e.code==='ArrowRight'||e.code==='KeyD'){sel=Math.min(9,sel+1);e.preventDefault()}if(e.code==='ArrowLeft'||e.code==='KeyA'){sel=Math.max(0,sel-1);e.preventDefault()}
    if(e.code==='Enter'||e.code==='Space'||e.code==='ArrowDown'||e.code==='ArrowUp'){pick();e.preventDefault()}});
  cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*VW,y=(e.clientY-r.top)/r.height*VH;
    if(x>VW-250&&y<70){gal=!gal;big=false;return}
    if(gal){if(big){big=false;return}const i=GPOS.findIndex(p=>x>p[0]&&x<p[0]+200&&y>p[1]&&y<p[1]+150);if(i>=0){gsel=i;if(done(HOUSES[i].n))big=true}else gal=false;return}
    const i=P.findIndex(p=>Math.hypot(p.x-x,p.y-30-y)<60);if(i>=0){if(i===sel)pick();else sel=i}});
  for(const b of document.querySelectorAll('#touch button'))b.addEventListener('pointerdown',e=>{e.preventDefault();const k=b.dataset.k;startMus();
    if(gal){if(k==='ArrowLeft')gsel=Math.max(0,gsel-1);else if(k==='ArrowRight')gsel=Math.min(9,gsel+1);else if(k==='ArrowUp'){if(big)big=false;else gal=false}else if(done(HOUSES[gsel].n))big=!big;return}if(k==='ArrowLeft')sel=Math.max(0,sel-1);else if(k==='ArrowRight')sel=Math.min(9,sel+1);else pick()});
  function house(i,x,y,t){const h=HOUSES[i],on=i===sel,done=LUMI2HUB.isDone(h.n);
    g.save();g.translate(x,y);const s=on?1.18:1;g.scale(s,s);
    if(on){g.shadowColor='#ffe3a3';g.shadowBlur=30}
    g.fillStyle=h.ready?'#3a2a4a':'#241c2e';g.fillRect(-34,-50,68,50);
    g.fillStyle=h.ready?'#5a2f2a':'#2e2228';g.beginPath();g.moveTo(-44,-48);g.lineTo(0,-88);g.lineTo(44,-48);g.fill();g.shadowBlur=0;
    g.fillStyle=h.ready?'#ffd27a':'#3a3348';g.fillRect(-22,-38,14,14);g.fillRect(8,-38,14,14);g.fillStyle='#1a1222';g.fillRect(-7,-24,14,24);
    if(i===9){g.fillStyle='#2a2238';g.fillRect(-14,-150,28,100);g.fillStyle='#f4ecc8';g.beginPath();g.arc(0,-150,16,0,TAU);g.fill()}
    g.restore();
    g.textAlign='center';g.font='600 20px Fredoka';g.fillStyle=h.ready?'#ffe3a3':'#7d7090';g.fillText(h.n,x,y+26);
    if(done){g.fillStyle='#9fe0a0';g.font='600 18px Fredoka';g.fillText('✓',x+30,y-60)}
    const k=LUMI2HUB.shards(h.n);for(let j=0;j<3;j++){g.fillStyle=j<k?'#bfe0ff':'rgba(191,224,255,.18)';g.save();g.translate(x-16+j*16,y+44);g.rotate(Math.PI/4);g.fillRect(-4,-4,8,8);g.restore()}}
  const GPOS=HOUSES.map((h,i)=>[110+(i%5)*220,170+Math.floor(i/5)*240]);
  function gallery(t){g.fillStyle='rgba(6,4,14,.94)';g.fillRect(0,0,VW,VH);g.textAlign='center';g.fillStyle='#f0e2bf';g.font='700 40px "Cinzel Decorative",serif';g.fillText('Galéria spomienok',VW/2,90);
    const nd=HOUSES.filter(h=>done(h.n)).length;g.font='500 20px Fredoka';g.fillStyle='#cdb9e6';g.fillText('Odomknuté spomienky '+nd+'/10 · mesačné úlomky '+LUMI2HUB.shards()+'/30',VW/2,126);
    HOUSES.forEach((h,i)=>{const [x,y]=GPOS[i],on=done(h.n),im=GIMG[i];g.save();g.beginPath();g.roundRect(x,y,200,150,14);g.clip();
      if(on&&im.complete&&im.naturalWidth){const s=Math.max(200/im.naturalWidth,150/im.naturalHeight);g.drawImage(im,x+100-im.naturalWidth*s/2,y+75-im.naturalHeight*s/2,im.naturalWidth*s,im.naturalHeight*s)}
      else{g.fillStyle='#1d1630';g.fillRect(x,y,200,150);g.fillStyle='#5a4a78';g.font='600 50px Fredoka';g.fillText('?',x+100,y+92)}g.restore();
      g.strokeStyle=i===gsel?'#ffe3a3':'rgba(255,255,255,.15)';g.lineWidth=i===gsel?4:2;g.beginPath();g.roundRect(x,y,200,150,14);g.stroke();
      g.font='500 16px Fredoka';g.fillStyle=on?'#ffe3a3':'#7d7090';g.fillText(h.n+' · '+h.name,x+100,y+176)});
    g.font='16px Fredoka';g.fillStyle='#a99bb8';g.fillText('Šípky = vybrať · Enter = zväčšiť · G alebo Esc = späť na mapu',VW/2,VH-30);
    if(big){const i=gsel,im=GIMG[i];g.fillStyle='rgba(4,2,10,.96)';g.fillRect(0,0,VW,VH);if(im.complete&&im.naturalWidth){const s=Math.min(1100/im.naturalWidth,560/im.naturalHeight);g.drawImage(im,VW/2-im.naturalWidth*s/2,40,im.naturalWidth*s,im.naturalHeight*s)}
      g.fillStyle='rgba(12,8,20,.85)';g.beginPath();g.roundRect(VW/2-480,622,960,64,32);g.fill();g.font='600 24px Fredoka';g.fillStyle='#fff4dc';g.fillText(HOUSES[i].cap,VW/2,663)}}
  function draw(t){
    const sky=g.createLinearGradient(0,0,0,VH);sky.addColorStop(0,'#090b22');sky.addColorStop(1,'#1d1738');g.fillStyle=sky;g.fillRect(0,0,VW,VH);
    for(const [x,y,a] of stars){g.globalAlpha=.3+.5*Math.abs(Math.sin(t/900+a*9));g.fillStyle='#fff6d8';g.fillRect(x,y,2,2)}g.globalAlpha=1;
    g.fillStyle='#f4ecc8';g.shadowColor='#f4ecc8';g.shadowBlur=40;g.beginPath();g.arc(1150,110,46,0,TAU);g.fill();g.shadowBlur=0;
    g.fillStyle='#120e1e';g.beginPath();g.moveTo(0,VH);for(let x=0;x<=VW;x+=40)g.lineTo(x,600-Math.sin(x/170)*30-Math.sin(x/53)*8);g.lineTo(VW,VH);g.fill();
    g.strokeStyle='rgba(233,210,160,.35)';g.lineWidth=10;g.setLineDash([2,18]);g.lineCap='round';g.beginPath();P.forEach((p,i)=>i?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y));g.stroke();g.setLineDash([]);g.lineCap='butt';
    P.forEach((p,i)=>house(i,p.x,p.y,t));
    g.textAlign='center';g.fillStyle='#f0e2bf';g.font='700 56px "Cinzel Decorative",serif';g.fillText('LUMI 2',VW/2,84);
    g.font='500 22px Fredoka';g.fillStyle='#cdb9e6';g.fillText('Tor hľadá Elu · vyber dom',VW/2,120);
    g.fillStyle='rgba(12,8,20,.8)';g.beginPath();g.roundRect(VW-240,14,224,48,24);g.fill();g.font='600 18px Fredoka';g.fillStyle='#ffe3a3';g.fillText('🖼 Galéria (G)',VW-128,44);
    g.textAlign='left';g.fillStyle='#bfe0ff';g.font='600 18px Fredoka';g.fillText('◆ '+LUMI2HUB.shards()+'/30 mesačných úlomkov',24,44);g.textAlign='center';
    const h=HOUSES[sel];g.fillStyle='rgba(12,8,20,.8)';g.beginPath();g.roundRect(VW/2-300,VH-92,600,64,32);g.fill();
    g.font='600 26px Fredoka';g.fillStyle='#ffe3a3';g.fillText('Dom '+h.n+' · '+h.name,VW/2,VH-54);
    g.font='16px Fredoka';g.fillStyle=h.ready?'#9fe0a0':'#a99bb8';
    g.fillText(t-msg<1800?'Tento dom sa ešte stavia.':h.ready?'Enter alebo ťukni = hrať · ← → vybrať':'čoskoro',VW/2,VH-34);
    if(gal)gallery(t);
    requestAnimationFrame(draw)}
  requestAnimationFrame(draw);
}
}
