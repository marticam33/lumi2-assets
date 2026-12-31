// nastavenia z hlavného menu (hlasitosť hudby a efektov, titulky)
const LSET=(()=>{const d={mus:1,sfx:1,sub:true};try{return Object.assign(d,JSON.parse(localStorage.getItem('lumi2.set'))||{})}catch(e){return d}})();
const TOR={"b:idle-R-0":[0,1,100,164],"n:idle-R-0":[114,1,100,164],"b:idle-R-1":[228,1,100,164],"n:idle-R-1":[342,1,100,164],"b:idle-R-2":[456,1,100,164],"n:idle-R-2":[570,1,100,164],"b:idle-R-3":[684,1,100,164],"n:idle-R-3":[798,1,100,164],"b:walk-R-0":[912,1,100,164],"n:walk-R-0":[1026,1,100,164],"b:walk-R-1":[1140,1,100,164],"n:walk-R-1":[0,166,100,164],"b:walk-R-2":[114,166,100,164],"n:walk-R-2":[228,166,100,164],"b:walk-R-3":[342,166,100,164],"n:walk-R-3":[456,166,100,164],"b:walk-R-4":[570,166,100,164],"n:walk-R-4":[684,166,100,164],"b:walk-R-5":[798,166,100,164],"n:walk-R-5":[912,166,100,164],"b:walk-R-6":[1026,166,100,164],"n:walk-R-6":[1140,166,100,164],"b:walk-R-7":[0,331,100,164],"n:walk-R-7":[114,331,100,164],"b:idle-L-0":[228,331,100,164],"n:idle-L-0":[342,331,100,164],"b:idle-L-1":[456,331,100,164],"n:idle-L-1":[570,331,100,164],"b:idle-L-2":[684,331,100,164],"n:idle-L-2":[798,331,100,164],"b:idle-L-3":[912,331,100,164],"n:idle-L-3":[1026,331,100,164],"b:walk-L-0":[1140,331,100,164],"n:walk-L-0":[0,496,100,164],"b:walk-L-1":[114,496,100,164],"n:walk-L-1":[228,496,100,164],"b:walk-L-2":[342,496,100,164],"n:walk-L-2":[456,496,100,164],"b:walk-L-3":[570,496,100,164],"n:walk-L-3":[684,496,100,164],"b:walk-L-4":[798,496,100,164],"n:walk-L-4":[912,496,100,164],"b:walk-L-5":[1026,496,100,164],"n:walk-L-5":[1140,496,100,164],"b:walk-L-6":[0,661,100,164],"n:walk-L-6":[114,661,100,164],"b:walk-L-7":[228,661,100,164],"n:walk-L-7":[342,661,100,164],"b:turn-0":[456,661,100,164],"n:turn-0":[570,661,100,164],"b:turn-1":[684,661,100,164],"n:turn-1":[798,661,100,164],"b:turn-2":[912,661,100,164],"n:turn-2":[1026,661,100,164],"climb-0":[1140,660,110,165],"climb-1":[0,825,110,165],"climb-2":[114,825,110,165],"climb-3":[228,825,110,165],"climb-4":[342,825,110,165],"climb-5":[456,825,110,165],"b:pile":[570,850,114,140],"n:pile":[684,850,114,140]};
const PROPS={"workbench-clockmaker":[0,0,106,110],"p-grandfather-case":[108,0,89,171],"p-cuckoo-cabinet":[199,0,105,166],"p-gear-crate":[306,0,90,96],"nclock":[398,0,37,112],"crates-clock-parts":[437,0,112,90],"bookshelf":[551,0,85,102],"gear":[638,0,118,128],"part-D3-pendulum":[758,0,19,64],"bowtie-tor":[779,0,71,48],"chest-closed-lg":[852,0,90,78],"trunk-attic":[0,173,82,75],"lamp-warm":[84,173,50,54],"photo-family":[136,173,55,52],"toy-rocking-horse":[193,173,90,73],"wardrobe-family":[285,173,85,115],"desk-study":[372,173,95,95],"part-D1-gear":[469,173,47,48]};
// kreslenie spritov od Groka z atlasov v SPR (js/sprites.js); vráti false, kým sa obrázok nenačíta
const SPRI={};
function sprReady(set){if(typeof SPR==='undefined'||!SPR[set])return false;let i=SPRI[set];if(!i){i=SPRI[set]=new Image();i.src=SPR[set].img}return i.complete&&i.naturalWidth>0}
// postavy v hernom svete sú o niečo menšie, aby dom pôsobil väčší (ako v LUMI 1); k≠1 = scény na obrazovke
const CHAR_K=.52;
function sprDraw(g,set,key,x,y,flip=false,k=1){if(!sprReady(set))return false;const S_=SPR[set],f=S_.fr[key];if(!f)return false;const s=S_.s*(k===1?CHAR_K:k);
  g.save();g.translate(x,y);if(flip)g.scale(-1,1);g.drawImage(SPRI[set],f[0]+1,f[1]+1,f[2]-2,f[3]-2,(f[4]+1)*s,(f[5]+1)*s,(f[2]-2)*s,(f[3]-2)*s);
  // prelínanie do ďalšej snímky (SPRB={f:0..1,n:počet}) – chôdza nepôsobí sekane
  if(SPRB.f>0.02){const m=/^(.*-)(\d+)$/.exec(key),f2=m&&S_.fr[m[1]+(+m[2]%SPRB.n+1)];if(f2){g.globalAlpha*=SPRB.f;g.drawImage(SPRI[set],f2[0]+1,f2[1]+1,f2[2]-2,f2[3]-2,(f2[4]+1)*s,(f2[5]+1)*s,(f2[2]-2)*s,(f2[3]-2)*s)}}
  SPRB.f=0;g.restore();return true}
const SPRB={f:0,n:8};const NFR={};
// počet snímok animácie podľa atlasu (napr. nfr('boy','tor-chodza-') → 8 alebo 16), aby nové dlhšie sheety fungovali samy
function nfr(set,base){const k=set+'|'+base;if(NFR[k])return NFR[k];if(!sprReady(set))return 1;let n=0;while(SPR[set].fr[base+(n+1)])n++;return NFR[k]=Math.max(1,n)}
// Ela (hrateľná sestra): sprity od Groka, ak už sú (SPR.ela); vracia false, keď nie sú a treba kresliť kódom
function elaKey(p,t){let k='ela-stoji-'+(1+Math.floor(t*4)%nfr('ela','ela-stoji-'));if(!p)return k;
  if(p.mode==='climb')k='ela-rebrik-'+(1+Math.floor(p.anim*8)%6);else if(p.mode==='jump')k='ela-skok-'+(p.vy<-300?2:p.vy<0?3:p.vy<300?4:5);
  else if(p.mode==='walk'){const b=p.carry?'ela-nesenie-':'ela-chodza-',n=nfr('ela',b),ph=(p.wd!=null?p.wd/15:p.anim*10)*n/8;k=b+(1+Math.floor(ph)%n);SPRB.f=ph%1;SPRB.n=n}else if(p.inv>.5)k='ela-strach-1';
  else if(p.carry)k='ela-nesenie-1';return k}
function elaSprite(g,p,x,y,face,t,a=1,ghost=true){if(typeof SPR==='undefined'||!SPR.ela||!sprReady('ela'))return false;
  let k=elaKey(p,t);if(!SPR.ela.fr[k])k='ela-stoji-1';if(!SPR.ela.fr[k])return false;
  g.save();g.globalAlpha*=a;if(ghost){g.shadowColor='#9fd0ff';g.shadowBlur=20}const ok=sprDraw(g,'ela',k,x,y+2,face==='L');g.restore();return ok}
// Ela kreslená kódom (kým nie sú sprity): žiariaci duch s chvostíkmi a ružovou mašľou
function elaCode(g,x,y,face,t,a=1){g.save();g.translate(x,y-8-Math.sin(t*3)*5);if(face==='L')g.scale(-1,1);g.globalAlpha=a*.88;g.shadowColor='#9fd0ff';g.shadowBlur=22;
  g.fillStyle='rgba(190,225,255,.9)';g.beginPath();g.moveTo(-24,0);g.quadraticCurveTo(-20,-50,-14,-80);g.lineTo(14,-80);g.quadraticCurveTo(20,-50,24,0);g.quadraticCurveTo(12,-8,0,0);g.quadraticCurveTo(-12,-8,-24,0);g.fill();
  g.beginPath();g.arc(0,-98,20,0,Math.PI*2);g.fill();g.fillStyle='rgba(120,150,220,.95)';g.beginPath();g.arc(-20,-100,8,0,Math.PI*2);g.arc(20,-100,8,0,Math.PI*2);g.fill();g.beginPath();g.ellipse(0,-112,20,10,0,Math.PI,0);g.fill();
  g.fillStyle='rgba(255,170,210,.95)';g.beginPath();g.moveTo(8,-118);g.lineTo(20,-126);g.lineTo(20,-110);g.fill();g.beginPath();g.moveTo(8,-118);g.lineTo(-2,-128);g.lineTo(-2,-110);g.fill();
  g.shadowBlur=0;g.fillStyle='#2a3a70';g.beginPath();g.arc(6,-98,2.5,0,Math.PI*2);g.arc(-6,-98,2.5,0,Math.PI*2);g.fill();g.strokeStyle='#2a3a70';g.lineWidth=1.5;g.beginPath();g.arc(0,-92,5,.3,Math.PI-.3);g.stroke();g.restore()}
function elaDraw2(g,p,x,y,face,t,a=1){if(!elaSprite(g,p,x,y,face,t,a*.92))elaCode(g,x,y,face,t,a)}
// atmosféra (spoločná pre všetky domy): teplý odlesk okolo hráča, poletujúci prach vo svetle, vinetácia okrajov
const ATM={motes:null,vig:null};
function atmos(g,px,py,cam,camY,t,VW,VH,warm){
  if(!ATM.motes){ATM.motes=[];for(let i=0;i<46;i++)ATM.motes.push({x:Math.random()*VW*1.6,y:Math.random()*VH,z:.4+Math.random()*.8,r:.8+Math.random()*1.8,ph:Math.random()*6.3})}
  g.save();g.globalCompositeOperation='lighter';
  if(warm!==false){const gr=g.createRadialGradient(px,py,10,px,py,260);gr.addColorStop(0,'rgba(255,190,110,.10)');gr.addColorStop(1,'rgba(255,190,110,0)');g.fillStyle=gr;g.fillRect(px-260,py-260,520,520)}
  for(const m of ATM.motes){const W2=VW*1.6;let x=((m.x-cam*m.z*1.42+Math.sin(t*.3+m.ph)*30)%W2+W2)%W2-VW*.3,y=((m.y-camY*m.z*.6+t*6*m.z)%VH+VH)%VH;
    const d=Math.hypot(x-px,y-py),a=Math.max(0,1-d/420)*.55*(.6+.4*Math.sin(t*1.7+m.ph));if(a<.02)continue;g.fillStyle='rgba(255,236,200,'+a+')';g.beginPath();g.arc(x,y,m.r*m.z,0,6.283);g.fill()}
  g.restore();
  if(!ATM.vig){const c=document.createElement('canvas');c.width=VW/4;c.height=VH/4;const v=c.getContext('2d'),gr=v.createRadialGradient(c.width/2,c.height/2,c.height*.45,c.width/2,c.height/2,c.width*.62);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.55)');v.fillStyle=gr;v.fillRect(0,0,c.width,c.height);ATM.vig=c}
  g.drawImage(ATM.vig,0,0,VW,VH)}
// popredie (Grokove tmavé siluety z prostredie/fg-*): bližšie ku kamere, posúva sa rýchlejšie ako dom → hĺbka 2.5D
const FGI={};function fgLoad(k,src,dark){const i=obr(src);
  i.onload=()=>{const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;const x=c.getContext('2d');x.drawImage(i,0,0);x.globalCompositeOperation='source-atop';x.fillStyle=dark||(k==='pavucina'?'rgba(14,10,20,.45)':'rgba(10,7,12,.78)');x.fillRect(0,0,c.width,c.height);c.naturalWidth=c.width;c.naturalHeight=c.height;FGI[k]=c}}
for(const k of ['kreslo','pavucina','retaze','stlp','tram','zarubna'])fgLoad(k,'img/prostredie/fg-'+k+'.webp');
function fgAuto(rooms,FY,set){const L=[],hsh=n=>{n=Math.sin(n*12.9898)*43758.5453;return n-Math.floor(n)};set=set||['kreslo','pavucina','retaze','stlp','zarubna'];
  rooms.forEach((r,i)=>{const [f,a,c]=r,w=c-a,top=FY[f]-216,u=hsh(i+f*7+a*.01);
    if(set.includes('stlp')&&i%2===0)L.push({k:'stlp',x:a,y:FY[f]+44,h:290});
    if(set.includes('pavucina')&&u<.55)L.push({k:'pavucina',x:u<.3?a+52:c-52,y:top-8,h:120,top:1,flip:u>=.3});
    if(set.includes('retaze')&&u>.6&&w>500)L.push({k:'retaze',x:a+w*(.3+u*.4),y:top-20,h:170,top:1});
    if(set.includes('kreslo')&&u>.4&&u<.6&&w>600)L.push({k:'kreslo',x:a+w*.7,y:FY[f]+30,h:190,flip:u>.5});
    if(set.includes('zarubna')&&u>.8)L.push({k:'zarubna',x:c-20,y:FY[f]+30,h:290,flip:1})});return L}
// popredie podľa domu (Grokove siluety domN/fg-*): {n, items:[[meno,visí?,výška]]}
function fgHouse(n,items){for(const [k] of items)fgLoad('d'+n+k,'img/dom'+n+'/fg-'+k+'.webp','rgba(8,6,14,.55)')}
function fgAuto2(rooms,FY,n,items){const L=[];let j=0;rooms.forEach((r,i)=>{const [f,a,c]=r,w=c-a;if(w<380)return;
  const cnt=w>1100?2:1;for(let q=0;q<cnt;q++){const [k,top,h]=items[j++%items.length],x=a+w*(cnt===1?(i%2?.78:.22):(q?.82:.18));
    L.push(top?{k:'d'+n+k,x,y:FY[f]-250,h:h||170,top:1,flip:(i+q)%2}:{k:'d'+n+k,x,y:FY[f]+40,h:h||250,flip:(i+q)%2})}});return L}
function fgLayer(g,L,cam,camY,Z,VW,VH){if(!L)return;const cx=cam+VW/Z/2,cy=camY+VH/Z/2,P=1.25;
  g.save();g.globalAlpha=.92;for(const e of L){const im=FGI[e.k];if(!im)continue;const h=e.h*P*Z,w=im.naturalWidth/im.naturalHeight*h,sx=((e.x-cx)*P+VW/Z/2)*Z,sy=((e.y-cy)*P+VH/Z/2)*Z;
    if(sx<-w||sx>VW+w)continue;const y0=e.top?sy:sy-h;if(y0>VH||y0+h<0)continue;g.save();g.translate(sx,0);if(e.flip)g.scale(-1,1);g.drawImage(im,-w/2,y0,w,h);g.restore()}g.restore()}
// Efekty od Groka (img/efekty/*.webp, snímky 128×128 v rade na čiernom – kreslia sa sčítaním svetla)
const FXI={},FXN={iskry:8,prach:6,ulomok:8,zrkadlo:8},FXL=[];
for(const k in FXN){const im=new Image();im.src='img/efekty/'+k+'.webp';FXI[k]=im}
function fxReady(k){const im=FXI[k];return im&&im.complete&&im.naturalWidth>0}
// k: druh, x,y: stred, o: {s:veľkosť vo svete, L:trvanie s, vx,vy, a:priehľadnosť, loop}
function fx(k,x,y,o={}){if(!fxReady(k))return;FXL.push({k,x,y,t:0,s:o.s||90,L:o.L||.5,vx:o.vx||0,vy:o.vy||0,a:o.a==null?1:o.a,rot:o.rot||0})}
function fxDraw(g,dt){if(!FXL.length)return;g.save();g.globalCompositeOperation='lighter';
  for(let i=FXL.length-1;i>=0;i--){const e=FXL[i];e.t+=dt;if(e.t>=e.L){FXL.splice(i,1);continue}e.x+=e.vx*dt;e.y+=e.vy*dt;
    const n=FXN[e.k],f=Math.min(n-1,Math.floor(e.t/e.L*n));g.globalAlpha=e.a*(e.k==='prach'?.55:1);
    g.save();g.translate(e.x,e.y);if(e.rot)g.rotate(e.rot);g.drawImage(FXI[e.k],f*128,0,128,128,-e.s/2,-e.s/2,e.s,e.s);g.restore()}
  g.restore()}
// jedna snímka efektu na mieste (napr. točiaci sa úlomok)
function fxFrame(g,k,x,y,s,t,a=1){if(!fxReady(k))return false;const n=FXN[k],f=Math.floor(t)%n;g.save();g.globalCompositeOperation='lighter';g.globalAlpha=a;g.drawImage(FXI[k],f*128,0,128,128,x-s/2,y-s/2,s,s);g.restore();return true}
// ===== Úvodná karta domu (spoločná pre Dom 1–10) =====
const HCARD_LINE=['','Otcove hodiny stoja. A čierny tieň odvliekol Elu do zrkadla.','Za zrkadlom je zima. Čierna stopa vedie do zamrznutého domu.','Lavice sú prázdne, ale krieda na tabuli sa ešte hýbe.','Koníky sa točia samy. Hrá flašinet, ktorý nikto nepočuje.','Pradiarka pradie nite z mesačného svetla.','Vlak stojí v ľade. Ručičkár kradne minúty.','Predstavenie sa začne, keď si niekto nasadí správnu masku.','V každom zrkadle je iný Tor. A v jednom je Ela.','Hračkár šije hračky, ktoré nespia.','Hore na veži čaká Mesiac. A s ním celá pravda.'];
const HCARD_IMG={},HCARD_ST=[];for(let i=0;i<70;i++)HCARD_ST.push([Math.random(),Math.random()*.62,Math.random()*1.6+.4,Math.random()*6]);
function houseCard(g,n,name,t){const W=1280,H=720,cx=W/2;
  let im=HCARD_IMG[n];if(!im){im=HCARD_IMG[n]=new Image();im.src='img/hub/dom'+n+'.webp?v=2012m'}
  const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#0b0a1e');bg.addColorStop(.6,'#151030');bg.addColorStop(1,'#07050c');g.fillStyle=bg;g.fillRect(0,0,W,H);
  for(const [x,y,r,p] of HCARD_ST){g.globalAlpha=.35+.35*Math.sin(t*1.3+p);g.fillStyle='#f3ead2';g.beginPath();g.arc(x*W,y*H,r,0,6.283);g.fill()}g.globalAlpha=1;
  const mx=cx+300,my=150;let gr=g.createRadialGradient(mx,my,10,mx,my,330);gr.addColorStop(0,'rgba(255,240,200,.32)');gr.addColorStop(.25,'rgba(200,190,255,.12)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);
  g.fillStyle='#f6edd2';g.shadowColor='rgba(255,240,200,.8)';g.shadowBlur=40;g.beginPath();g.arc(mx,my,34,0,6.283);g.fill();g.shadowBlur=0;
  gr=g.createRadialGradient(cx,410,20,cx,410,300);gr.addColorStop(0,'rgba(190,170,255,.22)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);
  const by=Math.sin(t*1.1)*5;
  if(im.complete&&im.naturalWidth){const s=Math.min(400/im.naturalWidth,330/im.naturalHeight),w=im.naturalWidth*s,h=im.naturalHeight*s;
    g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.ellipse(cx,560,w*.42,16,0,0,6.283);g.fill();g.drawImage(im,cx-w/2,555-h+by,w,h)}
  const vg=g.createRadialGradient(cx,H/2,240,cx,H/2,780);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(4,2,10,.92)');g.fillStyle=vg;g.fillRect(0,0,W,H);
  g.textAlign='center';g.fillStyle='#f0e2bf';g.font='700 34px "Cinzel Decorative",serif';g.fillText('Tor Tales',cx,62);
  g.font='600 46px "EB Garamond"';g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=12;g.fillStyle='#f4e6c4';g.fillText('Dom '+n+' · '+name,cx,128);
  g.font='italic 500 26px "EB Garamond"';g.fillStyle='#cdb9e6';g.globalAlpha=Math.min(1,t*.8);g.fillText(HCARD_LINE[n]||'',cx,170);g.globalAlpha=1;g.shadowBlur=0;
  const p=.75+.25*Math.sin(t*3);g.fillStyle='rgba(18,10,32,.82)';g.strokeStyle='rgba(233,200,130,'+(.5+.4*p)+')';g.lineWidth=2;g.beginPath();g.roundRect(cx-140,600,280,54,27);g.fill();g.stroke();
  g.font='600 28px "EB Garamond"';g.fillStyle='#ffe3a3';g.globalAlpha=p;g.fillText('Pokračovať',cx,636);g.globalAlpha=1;
  g.font='500 17px "EB Garamond"';g.fillStyle='#8f82a3';g.fillText('Klikni alebo stlač medzerník  ·  Esc = Mapa domov',cx,690)}
// ===== Maľované zábery od Groka (PRIORITA 12): načíta sa, ak existuje, inak kódová záloha =====
const ZAB={};function zab(path){let z=ZAB[path];if(!z){z=ZAB[path]={ok:false,im:new Image()};z.im.onload=()=>{z.ok=true};z.im.src=path+'?v=2012p'}return z.ok?z.im:null}
function zabCover(g,im,a=1,W=1280,H=720){const s=Math.max(W/im.naturalWidth,H/im.naturalHeight),w=im.naturalWidth*s,h=im.naturalHeight*s;g.save();g.globalAlpha=a;g.drawImage(im,(W-w)/2,(H-h)/2,w,h);g.restore()}
