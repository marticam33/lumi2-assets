// LUMI 2 – mapa domov a nahrávanie jednotlivých domov
{
const HOUSES=[
  {n:1,name:'Stará hodináreň',ready:true},
  {n:2,name:'Búdny dvor',ready:true},
  {n:3,name:'Škola po zvonení',ready:true},
  {n:4,name:'Kolotoč',ready:true},
  {n:5,name:'Krajčírsky dom',ready:true},
  {n:6,name:'Zamrznutý vlak',ready:true},
  {n:7,name:'Divadlo masiek',ready:true},
  {n:8,name:'Dom zrkadiel',ready:true},
  {n:9,name:'Výroba hračiek',ready:true},
  {n:10,name:'Mesačná veža',ready:true}];
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
window.LUMI2HUB={
  houses:HOUSES,
  go(n){location.hash=n?'dom'+n:'mapa';location.reload()},
  done(n){const d=store.get('lumi2.done')||[];if(!d.includes(n)){d.push(n);store.set('lumi2.done',d)}},
  isDone(n){return (store.get('lumi2.done')||[]).includes(n)}
};
const load=src=>new Promise((ok,err)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=err;document.body.appendChild(s)});
const m=/^#dom(\d+)$/.exec(location.hash),h=m&&HOUSES.find(x=>x.n===+m[1]&&x.ready);
const hideLoad=()=>{const l=document.getElementById('load');if(l)l.remove()};
if(h){
  (async()=>{try{await load('js/atlas.js');await load('js/sprites.js');if(h.n===1)await load('js/dom1.js');else{await load('js/engine.js');await load('js/dom'+h.n+'.js')}}catch(e){document.getElementById('load').textContent='Dom sa nepodarilo načítať.';return}hideLoad()})();
}else{hideLoad();mapScreen()}

function mapScreen(){
  const cv=document.getElementById('c'),g=cv.getContext('2d'),VW=1280,VH=720,TAU=Math.PI*2;
  const fit=()=>{const s=Math.min(innerWidth/VW,innerHeight/VH);cv.style.width=VW*s+'px';cv.style.height=VH*s+'px'};addEventListener('resize',fit);fit();
  // domy pozdĺž kľukatej cesty k Mesačnej veži
  const P=HOUSES.map((h,i)=>{const t=i/9;return{x:120+t*1040,y:560-Math.sin(t*Math.PI*1.5)*120-t*230}});
  let sel=Math.max(0,HOUSES.findIndex(h=>h.ready&&!LUMI2HUB.isDone(h.n)));if(sel<0)sel=0;
  const stars=Array.from({length:140},()=>[Math.random()*VW,Math.random()*VH*.7,Math.random()]);
  const pick=()=>{const h=HOUSES[sel];if(h.ready)LUMI2HUB.go(h.n);else msg=performance.now()};
  let msg=-1e9;
  addEventListener('keydown',e=>{if(e.code==='ArrowRight'||e.code==='KeyD'){sel=Math.min(9,sel+1);e.preventDefault()}if(e.code==='ArrowLeft'||e.code==='KeyA'){sel=Math.max(0,sel-1);e.preventDefault()}
    if(e.code==='Enter'||e.code==='Space'||e.code==='ArrowDown'||e.code==='ArrowUp'){pick();e.preventDefault()}});
  cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*VW,y=(e.clientY-r.top)/r.height*VH;
    const i=P.findIndex(p=>Math.hypot(p.x-x,p.y-30-y)<60);if(i>=0){if(i===sel)pick();else sel=i}});
  for(const b of document.querySelectorAll('#touch button'))b.addEventListener('pointerdown',e=>{e.preventDefault();const k=b.dataset.k;if(k==='ArrowLeft')sel=Math.max(0,sel-1);else if(k==='ArrowRight')sel=Math.min(9,sel+1);else pick()});
  function house(i,x,y,t){const h=HOUSES[i],on=i===sel,done=LUMI2HUB.isDone(h.n);
    g.save();g.translate(x,y);const s=on?1.18:1;g.scale(s,s);
    if(on){g.shadowColor='#ffe3a3';g.shadowBlur=30}
    g.fillStyle=h.ready?'#3a2a4a':'#241c2e';g.fillRect(-34,-50,68,50);
    g.fillStyle=h.ready?'#5a2f2a':'#2e2228';g.beginPath();g.moveTo(-44,-48);g.lineTo(0,-88);g.lineTo(44,-48);g.fill();g.shadowBlur=0;
    g.fillStyle=h.ready?'#ffd27a':'#3a3348';g.fillRect(-22,-38,14,14);g.fillRect(8,-38,14,14);g.fillStyle='#1a1222';g.fillRect(-7,-24,14,24);
    if(i===9){g.fillStyle='#2a2238';g.fillRect(-14,-150,28,100);g.fillStyle='#f4ecc8';g.beginPath();g.arc(0,-150,16,0,TAU);g.fill()}
    g.restore();
    g.textAlign='center';g.font='600 20px Fredoka';g.fillStyle=h.ready?'#ffe3a3':'#7d7090';g.fillText(h.n,x,y+26);
    if(done){g.fillStyle='#9fe0a0';g.font='600 18px Fredoka';g.fillText('✓',x+30,y-60)}}
  function draw(t){
    const sky=g.createLinearGradient(0,0,0,VH);sky.addColorStop(0,'#090b22');sky.addColorStop(1,'#1d1738');g.fillStyle=sky;g.fillRect(0,0,VW,VH);
    for(const [x,y,a] of stars){g.globalAlpha=.3+.5*Math.abs(Math.sin(t/900+a*9));g.fillStyle='#fff6d8';g.fillRect(x,y,2,2)}g.globalAlpha=1;
    g.fillStyle='#f4ecc8';g.shadowColor='#f4ecc8';g.shadowBlur=40;g.beginPath();g.arc(1150,110,46,0,TAU);g.fill();g.shadowBlur=0;
    g.fillStyle='#120e1e';g.beginPath();g.moveTo(0,VH);for(let x=0;x<=VW;x+=40)g.lineTo(x,600-Math.sin(x/170)*30-Math.sin(x/53)*8);g.lineTo(VW,VH);g.fill();
    g.strokeStyle='rgba(233,210,160,.35)';g.lineWidth=10;g.setLineDash([2,18]);g.lineCap='round';g.beginPath();P.forEach((p,i)=>i?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y));g.stroke();g.setLineDash([]);g.lineCap='butt';
    P.forEach((p,i)=>house(i,p.x,p.y,t));
    g.textAlign='center';g.fillStyle='#f0e2bf';g.font='700 56px "Cinzel Decorative",serif';g.fillText('LUMI 2',VW/2,84);
    g.font='500 22px Fredoka';g.fillStyle='#cdb9e6';g.fillText('Tor hľadá Elu · vyber dom',VW/2,120);
    const h=HOUSES[sel];g.fillStyle='rgba(12,8,20,.8)';g.beginPath();g.roundRect(VW/2-300,VH-92,600,64,32);g.fill();
    g.font='600 26px Fredoka';g.fillStyle='#ffe3a3';g.fillText('Dom '+h.n+' · '+h.name,VW/2,VH-54);
    g.font='16px Fredoka';g.fillStyle=h.ready?'#9fe0a0':'#a99bb8';
    g.fillText(t-msg<1800?'Tento dom sa ešte stavia.':h.ready?'Enter alebo ťukni = hrať · ← → vybrať':'čoskoro',VW/2,VH-34);
    requestAnimationFrame(draw)}
  requestAnimationFrame(draw);
}
}
