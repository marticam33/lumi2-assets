if(location.hash==='#dom1')history.replaceState(null,'','#dom1n');
// herný ovládač (Gamepad API): tlačidlá sa prekladajú na klávesy, ktoré už hra pozná
(()=>{if(window.__lumiPad||!navigator.getGamepads)return;window.__lumiPad=1;const st={};
const send=(code,down)=>{if(!!st[code]===down)return;st[code]=down;try{dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code,key:code,bubbles:true}))}catch(e){}};
const toast=t=>{const d=document.createElement('div');d.textContent=t;d.style.cssText='position:fixed;left:50%;top:14px;transform:translateX(-50%);background:rgba(10,8,20,.82);color:#f3e9d2;font:600 18px Georgia,serif;padding:8px 18px;border-radius:10px;z-index:99999;pointer-events:none';document.body.append(d);setTimeout(()=>d.remove(),4500)};
addEventListener('gamepadconnected',e=>{const ps=/054c|sony|dualsense|dualshock|playstation|^wireless controller/i.test(e.gamepad.id);window.LUMIPAD=ps?'✕':'A';toast(ps?'🎮 ✕ skok · □ použiť, schovať sa · ○ späť':'🎮 A skok · X použiť, schovať sa · B späť')});addEventListener('gamepaddisconnected',()=>{window.LUMIPAD='';toast('Ovládač odpojený')});
// marti 28. 12.: ✕ (na Xboxe A) je v dome skok, □ (X) je použiť a schovať sa. V menu, v knihe, vo filme a v minihrách ✕ potvrdzuje ako doteraz.
// O význame ✕ sa rozhodne pri stlačení a drží sa až do pustenia, aby sa pri otvorení knihy nezmenil v polovici.
const okno=()=>{let S=null;try{S=window.LUMI2&&LUMI2.S}catch(e){}return !S||!!(S.note||S.letter||S.dial||S.pz||S.sk||S.mini||S.film||S.cut||S.aim||S.paused||S.over||S.end>0||S.kon>0||S.ui||S.mem>0||window.LUMI2MINI&&LUMI2MINI.active&&LUMI2MINI.active()||document.querySelector('.koniec'))};let krizik=0;
const loop=()=>{let ps=[],dole=0;try{ps=navigator.getGamepads()||[]}catch(e){}const want={};
for(const g of ps){if(!g)continue;const b=i=>!!(g.buttons[i]&&g.buttons[i].pressed),ax=g.axes||[];
 // páčka pustí smer až pod .3, aby sa na hranici neklikalo viackrát; v menu a minihrách platí len silnejší smer, šikmá páčka nepotvrdí omylom
 const w=okno(),X=w&&Math.abs(ax[1]||0)>Math.abs(ax[0]||0)?0:ax[0]||0,Y=w&&Math.abs(ax[0]||0)>=Math.abs(ax[1]||0)?0:ax[1]||0,pr=(k,m)=>st[k]?.3:m;
 if(b(14)||X<-pr('ArrowLeft',.5))want.ArrowLeft=1;if(b(15)||X>pr('ArrowRight',.5))want.ArrowRight=1;if(b(12)||Y<-pr('ArrowUp',.6))want.ArrowUp=1;if(b(13)||Y>pr('ArrowDown',.6))want.ArrowDown=1;
 if(b(0))dole=1;if(b(2)){want.KeyE=1;want.Enter=1}if(b(1)||b(9))want.Escape=1;if(b(3))want.Space=1;if(b(8))want.KeyZ=1;/* R1 = štekot Fifa v Dome 3 */if(b(5)&&location.hash==='#dom3')want.KeyF=1;/* L1, R1 = odznova a poradiť pri skúmavkách v Dome 2 */if(location.hash==='#dom2'){if(b(4))want.KeyQ=1;if(b(5))want.KeyF=1}}
 krizik=dole?krizik||(okno()?1:2):0;if(krizik===1){want.KeyE=1;want.Enter=1}else if(krizik===2)want.Space=1;
for(const c of ['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','KeyE','Enter','Escape','Space','KeyZ','KeyF','KeyQ'])send(c,!!want[c]);requestAnimationFrame(loop)};requestAnimationFrame(loop)})();
// LUMI 2 – mapa domov a nahrávanie jednotlivých domov
{
const HOUSES=[
  {n:1,name:'Stará hodináreň',ready:true,mem:'img/dom1/mesiac-kliatba.webp',cap:'Tor skočil do zrkadla za Elou. Mesiac mu vzal svetlo.'},
  {n:2,name:'Dom lekárnika',ready:true,mem:'img/dom2l/vitraz.webp',cap:'Ela a Fifo pod Mesiacom. Takto si ich pamätám.'},
  {n:3,name:'Škola po zvonení',ready:true,mem:'img/dom3/spomienka-ela-lavica.webp',cap:'Ela v lavici bez tváre. Mesiac mu ju vzal. Zatiaľ.'},
  {n:4,name:'Kolotoč',ready:true,mem:'img/dom4/spomienka-smiech.webp',cap:'Tor si Elin smiech pamätá. Je ako svetlo.'},
  {n:5,name:'Krajčírsky dom',ready:true,mem:'img/dom5/spomienka-mama.webp',cap:'Motýlik nebol od otca. Ušila mu ho mama.'},
  {n:6,name:'Zamrznutý vlak',ready:true,mem:'img/dom6/spomienka-hodiny.webp',cap:'„Kým ju nenájdeme, Tor, čas nepôjde ďalej.“'},
  {n:7,name:'Divadlo masiek',ready:true,mem:'img/dom7/spomienka-tvar.webp',cap:'Mama vravela, že mám otcov úsmev.'},
  {n:8,name:'Dom zrkadiel',ready:true,mem:'img/dom8/spomienka-duch.webp',cap:'Svietil som na modro a nemal som tieň.'},
  {n:9,name:'Výroba hračiek',ready:true,mem:'img/dom9/spomienka-oci.webp',cap:'Hračkár prišil Torove oči plyšovému vlkovi Guľkošovi.'},
  {n:10,name:'Mesačná veža',ready:true,mem:'img/dom10/spomienka-pravda.webp',cap:'Celá pravda. Ale Ela je doma. A to stačí.'}];
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
// ===== koniec hry (marti 27. 12. 22:07) =====
// Rovnaká obrazovka pre všetky domy: LUMI2HUB.koniec(n). Dohorí posledná sviečka, Mesiac sa zaškerí
// a dom n sa začne odznova. Uložený postup domu zmaže rovnaká značka ako pri tlačidle ↻.
function koniecHry(n){if(document.querySelector('.koniec'))return;store.set('lumi2.odznova','dom'+n);
  const el=(t,c,x)=>{const e=document.createElement(t);e.className=c;if(x)e.textContent=x;return e},o=el('div','koniec'),q=el('div','scena'),m=el('canvas','luna'),d=el('canvas','dym'),b=el('div','volby');
  const kos=(x,y,a,b)=>`M${x} ${y-b}L${x+a} ${y}L${x} ${y+b}L${x-a} ${y}Z`,TV='M13 0H279L284 5L292 33L284 61L279 66H13L8 61L0 33L8 5Z',TV2='M15.5 5.5H276.5L280 9L286.5 33L280 57L276.5 60.5H15.5L12 57L5.5 33L12 9Z';
  const tl=(t,ano)=>{const e=el('button',ano?'ano':'',t);e.insertAdjacentHTML('afterbegin',`<svg viewBox="0 0 292 66" aria-hidden="true"><defs><linearGradient id="kg${+ano}" x2="0" y2="1">${ano?'<stop stop-color="#e2bd74"/><stop offset=".5" stop-color="#c79c50"/><stop offset="1" stop-color="#94702f"/>':'<stop stop-color="#1d2740"/><stop offset="1" stop-color="#0b1122"/>'}</linearGradient></defs><path d="${TV}" fill="url(#kg${+ano})" stroke="${ano?'#ecca86':'#a98448'}" stroke-width="2"/><path d="${TV2}" fill="none" stroke="${ano?'#f3d9a0':'#a98448'}" stroke-opacity=".5"/><path d="${kos(29,33,4.5,5.5)+kos(263,33,4.5,5.5)}" fill="${ano?'#f1d79c':'#b08b50'}"/></svg>`);return e},znova=tl('Skúsiť znova',true),mapa=tl('Na mapu',false);
  document.querySelector('.otazka')?.remove();b.append(znova,mapa);q.append(el('div','poz'),el('div','ziara'),m);[40.4,50,59.6].forEach((x,i)=>{const e=el('i',i<2?'tma':'posl');e.style.left=x+'%';q.append(e)});q.append(d,el('h1','','Koniec hry'));
  q.insertAdjacentHTML('beforeend',`<svg class="linka" viewBox="-340 -20 680 40" aria-hidden="true"><defs><linearGradient id="kl"><stop stop-color="#c79c50" stop-opacity="0"/><stop offset=".5" stop-color="#c79c50"/><stop offset="1" stop-color="#c79c50" stop-opacity="0"/></linearGradient></defs><path d="M-310-.6H-32V.6H-310ZM32-.6H310V.6H32Z" fill="url(#kl)"/><path d="${kos(-76,0,3,3.5)+kos(76,0,3,3.5)+kos(-17,0,4,5)+kos(17,0,4,5)}" fill="#b98d44"/><path d="${kos(0,0,8,11)+kos(0,0,3.5,5)}" fill="#e3bd74" fill-rule="evenodd"/><path d="M-20-6C-30-6-34-1-31 2.5C-29 5-25 3-26.5.5M20-6C30-6 34-1 31 2.5C29 5 25 3 26.5.5" fill="none" stroke="#b98d44" stroke-width="1.2"/></svg>`);
  q.append(el('p','','Všetky sviečky dohoreli.'),b);o.append(q);document.body.append(o);
  // Mesiac je guľa s textúrou: privráti sa tvárou a potom sa len jemne pokyvuje. Dym je tenká stužka nad každým knôtom, nad poslednou až keď dohorí
  const T0=performance.now(),N=Math.min(560,Math.max(300,Math.round(m.clientWidth*(devicePixelRatio||1)))),pokoj=matchMedia('(prefers-reduced-motion:reduce)').matches;m.width=m.height=N;const g=m.getContext('2d'),I=new Image();let T=null,D,px,L,mes=0;
  I.onload=()=>{const c=document.createElement('canvas');c.width=I.width;c.height=I.height;const k=c.getContext('2d');k.drawImage(I,0,0);T=k.getImageData(0,0,c.width,c.height);D=g.createImageData(N,N);L=[];const h=N/2;
    for(let y=0;y<N;y++)for(let x=0;x<N;x++){const X=(x+.5-h)/(h-1),Y=(y+.5-h)/(h-1),r=X*X+Y*Y;if(r>1)continue;const Z=Math.sqrt(1-r),j=(y*N+x)*4;L.push(j,((.5+Math.asin(Y)/Math.PI)*(T.height-1)|0)*T.width,(Math.atan2(X,Z)/(2*Math.PI)+1)*T.width,.3+.78*Z);D.data[j+3]=Math.min(1,(1-Math.sqrt(r))*h*.7)*255}L=Float32Array.from(L);px=T.data;mes=0};I.src='img/menu/mesiac-usmev.webp';
  const gula=t=>{const W=T.width,u=clampK((t-1.5)/1.9),r=(1-u*u*(3-2*u))*.3-(pokoj?0:Math.sin((t-3.4)*.5)*.011*u),A=D.data,o=r*W+W;for(let i=0;i<L.length;i+=4){const a=L[i],k=(L[i+1]+(L[i+2]+o|0)%W)*4,l=L[i+3];A[a]=px[k]*l;A[a+1]=px[k+1]*l;A[a+2]=Math.min(255,px[k+2]*l*1.08)}g.putImageData(D,0,0)},clampK=v=>v<0?0:v>1?1:v;
  const DS=1.5;d.width=640*DS;d.height=180*DS;const h=d.getContext('2d');h.lineCap='round';
  const dym=t=>{h.setTransform(DS,0,0,DS,0,0);h.clearRect(0,0,640,180);[40.4,50,59.6].forEach((x,i)=>{const od=i<2?.3:1.5,z=clampK((t-od)/2.5);if(z<=0)return;const X=x*19.2-640-13.5,H=(86+14*Math.sin(t*.35+i*2))*z,B=k=>[X+Math.sin(k*5.2-t*.85+i*2.1)*k*13+Math.sin(k*2.3-t*.4+i)*k*9,170-k*H];
      for(const [w,a] of [[5,.1],[2.6,.2],[1.2,.26]])for(let s=0;s<34;s++){const k=s/34,p=B(k),e=B((s+1.15)/34);h.strokeStyle=`rgba(205,218,242,${a*Math.min(1,k*9)*Math.pow(1-k,1.15)})`;h.lineWidth=w*(.6+k*1.5);h.beginPath();h.moveTo(p[0],p[1]);h.lineTo(e[0],e[1]);h.stroke()}})};
  (function krok(){if(!o.isConnected)return;requestAnimationFrame(krok);const t=(performance.now()-T0)/1000;if(t-mes>.045){mes=t;if(T&&(!pokoj||t<4))gula(t);dym(pokoj?6:t)}})();
  const smie=()=>performance.now()-T0>2600,hraj=()=>{if(smie())location.reload()},von=()=>{if(smie()){location.hash='#mapa';location.reload()}};
  znova.onclick=hraj;mapa.onclick=von;
  addEventListener('keydown',e=>{e.stopImmediatePropagation();if(e.repeat)return;if(e.code==='Escape')von();else if(['Enter','Space','ArrowDown'].includes(e.code)&&document.activeElement!==mapa){e.preventDefault();hraj()}},true)}
// obrázky konca hry sa načítajú dopredu, aby scéna neprišla po častiach
if(/^#dom\d/.test(location.hash))setTimeout(()=>['koniec','koniec-sviecka','mesiac-usmev'].forEach(k=>{new Image().src='img/menu/'+k+'.webp'}),6000);
// ===== film Domu 1 pred Domom 2 (marti 31. 12. 00:47: po kliknutí na Dom 2 ide film sám) =====
window.FILM1TIT=[[1.5,"Počuješ to ticho?…"],[3.1,"V našom dome… je to zlé znamenie."],[5.9,"Kým hodiny tikajú, červ v stenách spí."],[9.7,"Lenže tej noci… zastali."],[12.8,"A on… otvoril oči."],[15.3,"Nehýb sa…"],[16.4,"Nedýchaj…"],[17.9,"Lenže moje srdce búšilo!"],[20.2,"Tik… tak."],[21.5,"Ako hodiny."],[22.8,"Počul ma!"],[24.3,"Musel som rozbehnúť otcove hodiny!"],[26.5,"Skôr, než ma chytí!"],[29.8,"Prehľadal som celý dom…"],[31.5,"Ela nikde."],[33.5,"A potom… sa zrkadlo rozsvietilo."],[36.2,"Ela?…"],[37.35,"Čierny tieň ju ťahal preč…"],[40.0,"Mesiac sa uškrnul."],[41.8,"Myslel si, že sa budem báť."],[43.9,"A mal pravdu…"],[45.1,"Ale skočil som."],[49.3,"Idem po teba… sestrička."]];
let ticho=()=>{},filmIde=0;
// film príde po dokončení Domu 1 a vždy, keď sa Dom 2 začína od začiatku; rozohraný Dom 2 pokračuje bez neho
const filmTreba=()=>store.get('lumi2.film1')===1||!(store.get('lumi2.postup')||{}).dom2;
function film1(hotovo){if(filmIde)return;filmIde=1;ticho();const set=store.get('lumi2.set')||{},tr=t=>window.JAZYK&&JAZYK.t?JAZYK.t(t):t,el=(css,t)=>{const e=document.createElement('div');e.style.cssText=css;e.textContent=t||'';return e};
  const w=el('position:fixed;inset:0;background:#000;z-index:99;display:grid;place-items:center;touch-action:none'),v=document.createElement('video'),nac=el("position:absolute;color:#f3e9d2;font:600 22px 'EB Garamond',Georgia,serif",tr('Načítavam film…')),
    ti=el("position:absolute;left:50%;bottom:7%;transform:translateX(-50%);max-width:88vw;padding:.15em .8em;background:#0000008c;color:#f3e9d2;font:600 clamp(18px,4.2vh,34px)/1.45 'EB Garamond',Georgia,serif;text-align:center;visibility:hidden"),
    sk=el("position:absolute;right:24px;bottom:16px;color:#f3e9d2;opacity:.6;font:600 18px 'EB Garamond',Georgia,serif;visibility:hidden",tr('Preskočiť ›')),zv=el('position:absolute;left:50%;top:16px;transform:translateX(-50%);padding:8px 18px;border-radius:12px;background:#1b1426ee;font-size:26px;visibility:hidden','🔇');
  v.playsInline=true;v.preload='auto';v.src=(v.canPlayType('video/mp4; codecs="avc1.4D401F"')?'video/dom1-film.mp4':'video/dom1-film.webm')+'?v=2615s';v.volume=set.mute?0:Math.min(1,set.sfx??1);
  v.style.cssText='width:100%;height:100%;object-fit:'+(matchMedia('(pointer:coarse)').matches&&innerWidth>innerHeight?'cover':'contain');w.append(v,ti,sk,zv,nac);document.body.append(w);
  let end=0,bezi=0,nemy=0;const fin=()=>{if(end)return;end=1;try{v.pause()}catch(e){}store.set('lumi2.film1',2);hotovo()};
  const zvuk=()=>{if(nemy){nemy=0;v.muted=false;zv.style.visibility='hidden';v.play().catch(()=>{});return true}},preskoc=()=>{if(zvuk())return;if(bezi&&performance.now()-bezi>1200)fin()};
  v.onplaying=()=>{if(!bezi)bezi=performance.now();nac.remove();sk.style.visibility='visible'};v.onended=fin;v.onerror=fin;setTimeout(()=>{if(!bezi){sk.style.visibility='visible';bezi=1}},12000);
  w.addEventListener('pointerdown',preskoc);addEventListener('keydown',e=>{e.stopImmediatePropagation();e.preventDefault();if(!e.repeat&&['Escape','ArrowDown','Enter','Space','KeyE'].includes(e.code))preskoc()},true);
  const krok=()=>{if(end)return;const t=v.currentTime,T=FILM1TIT;let x='';for(let i=0;i<T.length;i++)if(t>=T[i][0]&&t<(i+1<T.length?T[i+1][0]:51.5)){x=T[i][1];break}x=x&&set.sub!==false?tr(x):'';if(ti.textContent!==x){ti.textContent=x;ti.style.visibility=x?'visible':'hidden'}requestAnimationFrame(krok)};krok();
  // na telefóne platí ťuknutie až pri pustení prsta: skúsi to hneď, potom pri pustení, a ak nič nepríde (ovládač), pustí film aspoň bez zvuku
  v.play().catch(()=>{let c=0;const znova=()=>{if(c||end)return;c=1;removeEventListener('pointerup',znova,true);removeEventListener('click',znova,true);v.play().catch(nemo)},nemo=()=>{c=1;if(end)return;v.muted=true;nemy=1;zv.style.visibility='visible';v.play().catch(fin)};
    addEventListener('pointerup',()=>setTimeout(znova,0),{capture:true,once:true});addEventListener('click',znova,true);setTimeout(()=>{if(!c)nemo()},900)})}
window.LUMI2HUB={koniec:koniecHry,
  houses:HOUSES,
  go(n){if(n)store.set('lumi2.last',n);if(n===2&&location.hash!=='#dom1n-film'&&filmTreba()){film1(()=>{location.hash='dom2';location.reload()});return}location.hash=n?(n===1?'dom1n':'dom'+n):'mapa';location.reload()},
  done(n){const d=store.get('lumi2.done')||[];if(!d.includes(n)){d.push(n);store.set('lumi2.done',d)}},
  isDone(n){return (store.get('lumi2.done')||[]).includes(n)},
  shards(n){const a=store.get('lumi2.shards')||{};return n?(a[n]||[]).length:Object.values(a).reduce((s,x)=>s+x.length,0)}
};
const VER=(document.currentScript&&document.currentScript.src.split('v=')[1])||'0';
// Čas nahratia je v index.html pri hub.js: data-cas="<verzia> <dátum a čas>". Ukáže sa, len keď sedí s číslom vo v=.
const CAS=((document.currentScript&&document.currentScript.dataset.cas)||'').split(' '),VERT='Verzia '+VER+(CAS[0]===VER?' · '+CAS.slice(1).join(' '):'');
// logo hry (marti 31. 12. 18:29, rozhýbané 18:31): LOGO(g, stred x, horný okraj y, výška v kresby bez žiary, čas t od ukázania).
// Zlaté konáriky vyrastú z motýlika, mašľa sa občas zatrepe, po mesiaci a písmenách prejde mesačný lesk. Hárok img/logo-pohyb.webp robí nastroje/nazov-hry/anim.py.
// Pri nastavení „lite“ alebo obmedzenom pohybe v systéme logo stojí. Kým sa nenačíta, vypíše sa názov písmom.
const LOGOI=new Image();LOGOI.src='img/logo-pohyb.webp?v=2616d';
const LOGOM=(()=>{try{return matchMedia('(prefers-reduced-motion: reduce)')}catch(e){return{}}})(),LGN=14,LGY=656+LGN*180;let logoT0=0,logoT1=-1e9,logoC=null;
const LGT=[[61,594],[63,624],[142,623],[164,634],[575,602],[571,630],[473,624],[526,625]];// špičky konárikov, kde sa zablysne
window.LOGO=(g,x,y,v,t)=>{const now=performance.now(),nap=t!==undefined;if(now-logoT1>400)logoT0=now;logoT1=now;
  if(!(LOGOI.complete&&LOGOI.naturalWidth)){logoT0=now;g.save();g.textAlign='center';g.fillStyle='#f0e2bf';g.font='700 '+Math.round(v*.17)+'px "Cinzel Decorative",serif';g.fillText('Tor Tales',x,y+v/2);g.restore();return}
  const stoji=!nap&&(LOGOM.matches||(store.get('lumi2.set')||{}).lite);if(!nap)t=(now-logoT0)/1000;if(stoji)t=3;
  const s=v/679,cl=u=>Math.max(0,Math.min(1,u)),ea=u=>1-Math.pow(1-cl(u),3),pr=ea(t/.6),I=LOGOI;
  g.save();g.shadowBlur=0;g.imageSmoothingQuality='high';g.globalAlpha*=pr;const A=g.globalAlpha;
  g.translate(x,y+v/2+(stoji?0:Math.sin(t*1.1)*2.2*v/300));const z=s*(.94+.06*pr);g.scale(z,z);g.translate(-308.5,-379.5);
  // konáriky (za motýlikom), každá strana sa jemne kýve okolo svojho začiatku
  const r=cl((t-.4)/1.15),f=r*r*(3-2*r)*LGN-1,k=Math.floor(f),u=f-k;
  if(f>-1)for(const L of [1,0]){const px=L?228:414,w=L?308:309,sx=L?0:308;g.save();g.translate(px,671);g.rotate(stoji?0:(L?1:-1)*Math.sin(t*.9+(L?0:.7))*.016*r);g.translate(-px,-671);
    if(k>=0){g.globalAlpha=A;g.drawImage(I,sx,656+k*180,w,180,sx,579,w,180)}
    if(u>0&&k<LGN-1){g.globalAlpha=A*u;g.drawImage(I,sx,656+(k+1)*180,w,180,sx,579,w,180)}g.restore()}
  g.globalAlpha=A;g.drawImage(I,0,0,617,656,0,0,617,656);
  // mašľa: krídla sa stiahnu a pružne vrátia, uzol stojí
  const tb=t<5.5?t-.3:(t-5.5)%6.5,tr=stoji||tb<0?0:Math.exp(-tb*2.1)*Math.sin(tb*11);
  for(const L of [1,0]){g.save();g.translate(320,672);g.rotate((L?1:-1)*tr*.05);g.scale(1-Math.abs(tr)*.035+(stoji?0:Math.sin(t*1.7)*.006),1+tr*.05);g.translate(-320,-672);g.drawImage(I,L?0:120,LGY,120,140,L?200:320,600,120,140);g.restore()}
  g.drawImage(I,103,LGY+43,34,43,303,643,34,43);
  if(!stoji){
    // mesačný lesk
    const tl=t<7?t-1.35:(t-7)%7.5,q=tl/1.15;if(q>0&&q<1){const hc=nap?1:.5;if(!logoC)logoC=document.createElement('canvas');if(logoC.height!==656*hc){logoC.width=617*hc;logoC.height=656*hc}const c=logoC.getContext('2d'),X=-260+q*1240;
      c.setTransform(hc,0,0,hc,0,0);c.globalCompositeOperation='source-over';c.clearRect(0,0,617,656);const G=c.createLinearGradient(X-85,0,X+85,60);G.addColorStop(0,'rgba(200,225,255,0)');G.addColorStop(.5,'rgba(235,245,255,.62)');G.addColorStop(1,'rgba(200,225,255,0)');
      c.fillStyle=G;c.fillRect(0,0,617,656);c.globalCompositeOperation='destination-in';c.drawImage(I,0,0,617,656,0,0,617,656);g.globalCompositeOperation='lighter';g.drawImage(logoC,0,0,617,656)}
    // zlaté záblesky na špičkách
    g.globalCompositeOperation='lighter';if(t>1.4){const n=Math.floor((t-1.4)/1.3),h=((t-1.4)/1.3-n)/.55,[a,b]=LGT[(n*3)%8];if(h<1){const m=Math.sin(h*Math.PI),R=20*m;g.globalAlpha=A*m;g.fillStyle='#ffe9b0';g.translate(a,b);g.rotate(h*.6);g.beginPath();for(let i=0;i<8;i++){const e=i%2?R*.16:R;g.lineTo(Math.cos(i*Math.PI/4)*e,Math.sin(i*Math.PI/4)*e)}g.fill()}}}
  g.restore()};
const load=src=>new Promise((ok,err)=>{const s=document.createElement('script');s.src=src+'?v='+VER;s.onload=ok;s.onerror=err;document.body.appendChild(s)});
const m=/^#dom(\d+)$/.exec(location.hash),h=m&&HOUSES.find(x=>x.n===+m[1]&&x.ready);
const hideLoad=()=>{const l=document.getElementById('load');if(l)l.remove()};
// ↻ začať dom odznova (marti 27. 12. 21:56). Tlačidlo je mimo plátna, preto funguje, aj keď sa hra v dome zasekne.
// Postup sa maže až po načítaní, lebo dom si ho pri odchode zo stránky ešte raz uloží.
{const Z='lumi2.odznova',z=store.get(Z);if(z){try{localStorage.removeItem(Z)}catch(e){}const p=store.get('lumi2.postup');if(p&&p[z]){delete p[z];store.set('lumi2.postup',p)}}
  const n=location.hash==='#dom1n'?1:h?h.n:0;if(n){const el=(t,c,x)=>{const e=document.createElement(t);e.className=c;if(x)e.textContent=x;return e},b=el('button','znova','↻');b.title='Začať dom odznova';b.setAttribute('aria-label',b.title);document.body.append(b);
    const t2=document.getElementById('touch2');if(t2)t2.classList.add('vdome');
    // ♪ hudba a 🔊 zvuky sa vypínajú zvlášť v každom dome (marti 27. 12. 22:37). Spoločné nastavenie lumi2.set {mus,sfx}: menu ho číta cez SET, domy cez LSET (atlas.js). Hlasy patria k zvukom.
    {const gL=()=>typeof LSET!=='undefined'?LSET:null,cur=k=>{const LS=gL();return ((LS?LS[k]:(store.get('lumi2.set')||{})[k])??1)>0},put=(k,on)=>{const v=on?1:0,o=store.get('lumi2.set')||{},LS=gL();o[k]=v;if(on)o.mute=false;if(LS){LS[k]=v;if(on)LS.mute=false}store.set('lumi2.set',o)};
      const tip=x=>{document.querySelector('.celatip')?.remove();const q=el('div','celatip',x);document.body.append(q);setTimeout(()=>q.remove(),1800)};
      const mk=(k,cls,on,off,lab)=>{const b=el('button','znova '+cls);const upd=()=>{const o=cur(k);b.textContent=o?on:off;b.classList.toggle('vyp',!o);b.title=lab+(o?' – vypnúť':' – zapnúť');b.setAttribute('aria-label',b.title)};upd();
        b.addEventListener('click',()=>{b.blur();const o=!cur(k);put(k,o);upd();tip(lab+(k==='sfx'?(o?' zapnuté':' vypnuté'):(o?' zapnutá':' vypnutá')));try{window.dispatchEvent(new CustomEvent('lumi2set',{detail:{k,on:o}}))}catch(e){}});document.body.append(b)};
      mk('mus','hudba','♪','♪','Hudba');mk('sfx','zvuk','🔊','🔇','Zvuky')}
    // ⛶ celá obrazovka aj v dome (marti 27. 12. 22:31). Ak to prehliadač alebo okno artefaktu nedovolí, povie to nápisom.
    {const d=document,f=el('button','znova cela','⛶');f.title='Celá obrazovka';f.setAttribute('aria-label',f.title);document.body.append(f);
      const tip=x=>{const q=el('div','celatip',x);document.body.append(q);setTimeout(()=>q.remove(),3800)};
      const upd=()=>{f.textContent=(d.fullscreenElement||d.webkitFullscreenElement)?'🗗':'⛶'};d.addEventListener('fullscreenchange',upd);d.addEventListener('webkitfullscreenchange',upd);
      f.addEventListener('click',()=>{f.blur();if(d.fullscreenElement||d.webkitFullscreenElement){(d.exitFullscreen||d.webkitExitFullscreen).call(d);return}
        const e=d.documentElement,rq=e.requestFullscreen||e.webkitRequestFullscreen;if(!rq||d.fullscreenEnabled===false){tip('Tu sa celá obrazovka nedá zapnúť. Otvor hru v prehliadači cez odkaz alebo ju na telefóne pridaj na plochu.');return}
        try{const r=rq.call(e);if(r&&r.then)r.then(()=>{try{screen.orientation.lock('landscape').catch(()=>{})}catch(x){}}).catch(()=>tip('Prehliadač celú obrazovku nepovolil.'))}catch(x){tip('Prehliadač celú obrazovku nepovolil.')}})}
    b.addEventListener('click',()=>{b.blur();if(document.querySelector('.otazka'))return;const o=el('div','otazka'),k=el('div','ram'),a=el('button','ano','Áno, odznova'),r=el('button','','Nie, hrať ďalej');k.append(el('p','','Začať tento dom odznova?'),a,r);o.append(k);document.body.append(o);
      const zavri=()=>{o.remove();removeEventListener('keydown',kl,true)},ano=()=>{store.set(Z,'dom'+n);location.reload()},kl=e=>{e.stopImmediatePropagation();if(e.code==='Escape')zavri()};addEventListener('keydown',kl,true);a.onclick=ano;r.onclick=zavri})}}
if(location.hash==='#izba'||location.hash==='#dom1n'||location.hash==='#dom1n-film'){(async()=>{try{await load('js/balik.js');await load('js/atlas.js');await load('js/sprites.js');await load(location.hash==='#izba'?'js/izba.js':'js/dom1n.js')}catch(e){document.getElementById('load').textContent='Izba sa nepodarilo načítať.';return}hideLoad()})()}
else if(h){
  (async()=>{try{await load('js/balik.js');await load('js/atlas.js');await load('js/sprites.js');await load('js/mini.js');if(h.n===1)await load('js/dom1n.js');else if(h.n===2)await load('js/dom2l.js');else if(h.n===3)await load('js/dom3n.js');else{await load('js/engine.js');await load('js/dom'+h.n+'.js')}}catch(e){document.getElementById('load').textContent='Dom sa nepodarilo načítať.';return}hideLoad()})();
}else{hideLoad();mapScreen()}

function mapScreen(){{const t2=document.getElementById('touch2');if(t2)t2.style.visibility='hidden'}
  const cv=document.getElementById('c'),g=cv.getContext('2d'),VW=1280,VH=720,TAU=Math.PI*2;
  // hudba mapy (spustí sa po prvom dotyku / klávese, prehliadač inak nedovolí)
  const SET=Object.assign({mus:1,sfx:1,sub:true},store.get('lumi2.set')||{});const MUS=new Audio('snd/hudba-mapa.mp3?v=2012f');MUS.loop=true;MUS.volume=.32*SET.mus;const MUSM=new Audio('snd/hudba-menu.mp3?v=2615k');MUSM.loop=true;MUSM.volume=.4*SET.mus;let muted=!!SET.mute;MUS.muted=MUSM.muted=muted;
  let INTRO=false;/* hrá úvodný film: menu pod ním stojí a mlčí (marti 28. 12. 00:26) */
  const startMus=()=>{if(muted||INTRO)return;(title&&!fade?MUSM:MUS).play().catch(()=>{})};
  const setMute=m=>{muted=m;SET.mute=m;store.set('lumi2.set',SET);MUS.muted=MUSM.muted=m;if(!m)startMus()};
  addEventListener('keydown',startMus,{once:true});cv.addEventListener('pointerdown',startMus,{once:true});
  // galéria spomienok
  let gal=false,gsel=0,big=false;const GIMG=HOUSES.map(h=>{const i=new Image();i.src=h.mem;return i});
  const done=n=>LUMI2HUB.isDone(n);
  const fit=()=>{const s=Math.min(innerWidth/VW,innerHeight/VH);cv.style.width=VW*s+'px';cv.style.height=VH*s+'px'};addEventListener('resize',fit);fit();
  // domy pozdĺž kľukatej cesty k Mesačnej veži
  // poloha domov na namaľovanej mape (img/mapa.webp, 1280×720)
  const P=[[100,540],[305,500],[510,455],[640,405],[785,370],[1015,345],[625,240],[800,185],[1020,170],[1215,120]].map(([x,y])=>({x,y}));
  const MAPI=new Image();MAPI.src='img/mapa.webp?v=2614v';
  ticho=()=>{MUS.pause();MUSM.pause();MUS.play=MUSM.play=()=>Promise.resolve();if(window.LUKA)LUKA.ticho()};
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
  const BX=56,BW=300,BH=54,BY=()=>VH-98-items().length*(BH+12);
  // vlajky jazykov pod tlačidlami ako v LUMI 1 (marti 27. 12. 23:51), prepína ich aj kláves L a riadok Jazyk v Nastaveniach
  const FW=46,flagR=i=>[BX+BW/2+(i-1)*72-34,VH-106,68,54];let fHover=-1;
  const btnRect=i=>[BX,BY()+i*(BH+12),BW,BH];
  const nextHouse=()=>{const l=store.get('lumi2.last');if(l&&!LUMI2HUB.isDone(l))return l;const h=HOUSES.find(h=>h.ready&&!LUMI2HUB.isDone(h.n));return h?h.n:1};
    // Úvodné video: ak existuje video/intro.mp4, Nová hra ho prehrá a potom ide rovno do Domu 1
    function playIntro(){if(INTRO)return;INTRO=true;MUSM.pause();MUS.pause();if(window.LUKA)LUKA.ticho();const done=()=>LUMI2HUB.go(1);
      fetch('video/intro.mp4?v=2616d',{method:'HEAD'}).then(r=>{if(!r.ok)return done();
        try{MUSM&&MUSM.pause&&MUSM.pause();MUS&&MUS.pause&&MUS.pause()}catch(e){}
        const w=document.createElement('div');w.style.cssText='position:fixed;inset:0;background:#000;z-index:99;display:flex;align-items:center;justify-content:center';
        const v=document.createElement('video');v.src='video/intro.mp4?v=2616d';v.playsInline=true;v.style.cssText='width:100%;height:100%;object-fit:contain';
        const sk=document.createElement('div');sk.textContent='Preskočiť ›';sk.style.cssText='position:absolute;right:24px;bottom:20px;color:#ffe3a3;font:600 22px "EB Garamond",serif;opacity:.75';
        w.append(v,sk);document.body.append(w);let end=0;const fin=()=>{if(end)return;end=1;removeEventListener('keydown',fin,true);w.remove();done()};
        v.onended=fin;v.onerror=fin;w.addEventListener('pointerdown',fin);setTimeout(()=>addEventListener('keydown',fin,true),300);
        v.play().catch(()=>{v.muted=true;v.play().catch(fin)})}).catch(done)}
    function act(k){if(k==='cont')LUMI2HUB.go(nextHouse());else if(k==='new'){if(hasSave()){M.modal='confirm';M.cs=1}else playIntro()}else if(k==='map')leaveTitle();else if(k==='izba'){location.hash='#dom1n';location.reload()}else if(k==='set'){M.modal='set';M.ss=0}}
  const saveSet=()=>{store.set('lumi2.set',SET);MUS.volume=.32*SET.mus;MUSM.volume=.4*SET.mus};
  const SROWS=[['Hudba','mus'],['Efekty','sfx'],['Titulky','sub'],['Jazyk','lang'],['Úsporný režim (TV)','lite'],['Zavrieť','close']];
  function setChange(r,d){const k=SROWS[r][1];if(k==='mus'||k==='sfx'){SET[k]=Math.round(Math.min(1,Math.max(0,SET[k]+d*.1))*10)/10;saveSet()}else if(k==='sub'){SET.sub=!SET.sub;saveSet()}else if(k==='lang')JAZYK.dalsi(d||1);else if(k==='lite'){SET.lite=!SET.lite;saveSet()}else if(k==='close'&&d===0)M.modal=null}
  function menuKey(c){
    if(M.modal==='confirm'){if(c==='ArrowLeft'||c==='ArrowRight')M.cs=1-M.cs;else if(c==='Escape')M.modal=null;else if(c==='Enter'||c==='Space'){if(M.cs===0){for(const k of ['lumi2.done','lumi2.shards','lumi2.last','lumi2.film1','lumi2.olej','lumi2.postup'])try{localStorage.removeItem(k)}catch(e){}playIntro()}else M.modal=null}return}
    if(M.modal==='set'){if(c==='ArrowUp')M.ss=(M.ss+SROWS.length-1)%SROWS.length;else if(c==='ArrowDown')M.ss=(M.ss+1)%SROWS.length;else if(c==='ArrowLeft')setChange(M.ss,-1);else if(c==='ArrowRight')setChange(M.ss,1);else if(c==='Escape')M.modal=null;else if(c==='Enter'||c==='Space')setChange(M.ss,0);return}
    const n=items().length;if(c==='ArrowUp'||c==='KeyW')M.sel=(M.sel+n-1)%n;else if(c==='ArrowDown'||c==='KeyS')M.sel=(M.sel+1)%n;else if(c==='Enter'||c==='Space'||c==='ArrowRight')act(items()[M.sel][1])}
  const inR=(x,y,r)=>x>r[0]&&x<r[0]+r[2]&&y>r[1]&&y<r[1]+r[3];
  // horná lišta ako v LUMI 1: zvuk, celá obrazovka, nastavenia
  const TOP=()=>{const x0=title?VW-200:VW-430;const L=[['snd',x0],['full',x0+62],['set',x0+124]].map(([k,x])=>({k,r:[x,14,52,48]}));if(!title)L.push({k:'menu',r:[18,14,150,48]});return L};
  let topHover=-1;
  function topAct(k){if(k==='snd')setMute(!muted);else if(k==='full'){const d=document;if(d.fullscreenElement)d.exitFullscreen&&d.exitFullscreen();else{const el=d.documentElement;(el.requestFullscreen||el.webkitRequestFullscreen||(()=>{})).call(el)}}else if(k==='izba'){location.hash='#dom1n';location.reload()}else if(k==='set'){M.modal='set';M.ss=0}else if(k==='menu')toTitle()}
  function toTitle(){if(!window.LUKA)load('js/menu-luka.js').catch(()=>{});gal=false;big=false;title=true;fade=0;MUS.pause();if(!muted)MUSM.play().catch(()=>{});if(location.hash==='#mapa')history.replaceState(null,'',location.pathname+location.search)}
  function topDraw(){TOP().forEach((b,i)=>{const [x,y,w,h]=b.r,on=i===topHover;panel(x,y,w,h,on);g.save();g.translate(x+w/2,y+h/2);g.strokeStyle=g.fillStyle=on?'#ffe3a3':'#e9dcc0';g.lineWidth=2.4;g.lineCap='round';
    if(b.k==='snd'){g.beginPath();g.moveTo(-12,-5);g.lineTo(-6,-5);g.lineTo(1,-12);g.lineTo(1,12);g.lineTo(-6,5);g.lineTo(-12,5);g.closePath();g.fill();
      if(muted){g.beginPath();g.moveTo(6,-6);g.lineTo(15,6);g.moveTo(15,-6);g.lineTo(6,6);g.stroke()}else{g.beginPath();g.arc(3,0,8,-.8,.8);g.stroke();g.beginPath();g.arc(3,0,14,-.8,.8);g.stroke()}}
    else if(b.k==='menu'){g.beginPath();g.moveTo(-50,0);g.lineTo(-40,-9);g.moveTo(-50,0);g.lineTo(-40,9);g.moveTo(-50,0);g.lineTo(-30,0);g.stroke();g.font='600 22px "EB Garamond"';g.textAlign='left';g.textBaseline='middle';g.fillText('Menu',-20,1)}
    else if(b.k==='full'){for(const [sx,sy] of [[-1,-1],[1,-1],[1,1],[-1,1]]){g.beginPath();g.moveTo(sx*12,sy*5);g.lineTo(sx*12,sy*12);g.lineTo(sx*5,sy*12);g.stroke()}}
    else{g.beginPath();g.arc(0,0,6,0,TAU);g.stroke();for(let a=0;a<8;a++){g.beginPath();g.moveTo(Math.cos(a*TAU/8)*9,Math.sin(a*TAU/8)*9);g.lineTo(Math.cos(a*TAU/8)*13,Math.sin(a*TAU/8)*13);g.stroke()}}
    g.restore()})}
  const SX=VW/2-300,SY=110,SH=506;const srow=i=>[SX+30,SY+84+i*66,540,56];
  function menuPtr(x,y,down){if(!M.modal){const ti=TOP().findIndex(b=>inR(x,y,b.r));topHover=ti;if(ti>=0){if(down)topAct(TOP()[ti].k);return}}
    if(M.modal==='confirm'){const r0=[VW/2-200,VH/2+10,180,54],r1=[VW/2+20,VH/2+10,180,54];if(inR(x,y,r0)){M.cs=0;if(down)menuKey('Enter')}else if(inR(x,y,r1)){M.cs=1;if(down)menuKey('Enter')}return}
    if(M.modal==='set'){for(let i=0;i<SROWS.length;i++){const r=srow(i);if(inR(x,y,r)){M.ss=i;if(down){if(i<2){setChange(i,x<r[0]+r[2]-145?-1:1)}else setChange(i,0)}}}if(down&&!inR(x,y,[SX,SY,600,SH]))M.modal=null;return}
    if(down&&NEW&&inR(x,y,VR)){novaVerzia();return}
    fHover=JAZYK.jazyky.findIndex((l,i)=>inR(x,y,flagR(i)));if(fHover>=0){M.hover=-1;if(down)JAZYK.set(JAZYK.jazyky[fHover]);return}
    let h=-1;items().forEach((it,i)=>{if(inR(x,y,btnRect(i)))h=i});M.hover=h;if(h>=0){M.sel=h;if(down)act(items()[h][1])}else if(down&&window.LUKA)LUKA.tap(x,y)}
  cv.addEventListener('pointermove',e=>{{const r=cv.getBoundingClientRect();PX=(e.clientX-r.left)/r.width*VW;PY=(e.clientY-r.top)/r.height*VH;if(!title)topHover=TOP().findIndex(b=>inR(PX,PY,b.r))}if(!title||fade)return;const r=cv.getBoundingClientRect();menuPtr((e.clientX-r.left)/r.width*VW,(e.clientY-r.top)/r.height*VH,false)});
  function panel(x,y,w,h,on){g.save();g.fillStyle=on?'rgba(40,26,18,.82)':'rgba(14,10,24,.72)';if(on){g.shadowColor='#ffcf7a';g.shadowBlur=22}g.beginPath();g.roundRect(x,y,w,h,14);g.fill();g.shadowBlur=0;
    g.strokeStyle=on?'#f0c878':'rgba(201,162,74,.65)';g.lineWidth=on?2.5:1.5;g.stroke();g.strokeStyle='rgba(255,230,170,.12)';g.lineWidth=1;g.beginPath();g.roundRect(x+4,y+4,w-8,h-8,11);g.stroke();g.restore()}
  function menuDraw(t){const it=items();if(M.sel>=it.length)M.sel=0;
    if(title)it.forEach(([lab],i)=>{const [x,y,w,h]=btnRect(i),on=i===M.sel;g.save();g.fillStyle=on?'#e6b65c':'rgba(16,18,29,.78)';if(on){g.shadowColor='rgba(230,182,92,.55)';g.shadowBlur=18}g.beginPath();g.roundRect(x,y,w,h,12);g.fill();g.shadowBlur=0;g.strokeStyle='rgba(230,182,92,.85)';g.lineWidth=2;g.stroke();g.restore();
      g.textAlign='center';g.font=(on?'700 ':'500 ')+'27px "Alegreya Sans","EB Garamond"';g.fillStyle=on?'#1a1206':'#ece6d2';g.fillText(lab,x+w/2,y+h/2+9);});
    if(title)JAZYK.jazyky.forEach((l,i)=>{const r=flagR(i);JAZYK.vlajka(g,l,r[0]+r[2]/2,r[1]+r[3]/2,FW,l===JAZYK.l||i===fHover)});
    if(M.modal==='set'){g.fillStyle='rgba(4,3,10,.6)';g.fillRect(0,0,VW,VH);panel(SX,SY,600,SH,false);g.textAlign='center';g.fillStyle='#f0e2bf';g.font='700 34px "Cinzel Decorative",serif';g.fillText('Nastavenia',VW/2,SY+58);
      SROWS.forEach(([lab,k],i)=>{const [x,y,w,h]=srow(i),on=i===M.ss;panel(x,y,w,h,on);g.textAlign='left';g.font='600 27px "EB Garamond"';g.fillStyle=on?'#ffe3a3':'#e9dcc0';
        if(k==='close'){g.textAlign='center';g.fillText('Zavrieť',x+w/2,y+40);return}g.fillText(lab,x+24,y+40);g.textAlign='right';
        if(k==='lang')g.fillText('◀  '+JAZYK.nazov()+'  ▶',x+w-24,y+38);
        else if(k==='sub'||k==='lite')g.fillText(SET[k]?'zapnuté':'vypnuté',x+w-24,y+38);
        else{const bx=x+w-260,v=SET[k];g.fillStyle='rgba(255,255,255,.15)';g.fillRect(bx+40,y+27,150,6);g.fillStyle='#f0c878';g.fillRect(bx+40,y+27,150*v,6);g.beginPath();g.arc(bx+40+150*v,y+30,9,0,Math.PI*2);g.fill();
          g.font='700 30px "EB Garamond"';g.textAlign='center';g.fillStyle='#ffe3a3';g.fillText('−',bx+16,y+41);g.fillText('+',bx+214,y+41);g.font='600 20px "EB Garamond"';g.fillText(Math.round(v*100)+' %',bx+115,y+56)}});
      g.textAlign='center';g.font='600 19px "EB Garamond"';g.fillStyle='#bfb0d6';g.fillText('Ovládanie: ← → chôdza · ↑ skok / rebrík · ↓ použiť, plaziť sa, schovať sa · M zvuk · Esc pauza',VW/2,SY+488,572)}
    if(M.modal==='confirm'){g.fillStyle='rgba(4,3,10,.6)';g.fillRect(0,0,VW,VH);panel(VW/2-260,VH/2-110,520,210,false);g.textAlign='center';g.fillStyle='#f0e2bf';g.font='600 30px "EB Garamond"';g.fillText('Začať novú hru?',VW/2,VH/2-55);
      g.font='600 21px "EB Garamond"';g.fillStyle='#cdb9e6';g.fillText('Doterajší postup a úlomky sa vymažú.',VW/2,VH/2-20);
      [['Áno',VW/2-200],['Nie',VW/2+20]].forEach(([l,x],i)=>{panel(x,VH/2+10,180,54,M.cs===i);g.font='700 27px "EB Garamond"';g.fillStyle=M.cs===i?'#ffe3a3':'#e9dcc0';g.fillText(l,x+90,VH/2+46)})}}
  addEventListener('keydown',e=>{if(INTRO){e.preventDefault();return}if(e.code==='KeyL'&&!e.repeat){JAZYK.dalsi();e.preventDefault();return}if(e.code==='KeyM'&&title){setMute(!muted);return}if(title){if(!fade)menuKey(e.code==='KeyW'?'ArrowUp':e.code==='KeyS'?'ArrowDown':e.code==='NumpadEnter'?'Enter':e.code);e.preventDefault();return}if(e.code==='KeyM'){setMute(!muted)}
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
  let PX=VW/2,PY=VH/2;if(title)load('js/menu-luka.js').catch(()=>{});

  // Číslo verzie pod tlačidlami. Hra sa pozrie na server, či tam nie je novší index.html (prehliadač môže držať starý).
  // Keď sa to zistiť nedá, ostane len číslo a čas, nikdy netvrdí, že je verzia posledná.
  const VR=[BX-10,VH-42,480,40],URL0=location.href.split('#')[0];let NEW='',verT=-1e9;
  const novsia=(a,b)=>{const p=v=>v.match(/\d+|[a-z]+/g)||[],A=p(a),B=p(b);for(let i=0;i<Math.max(A.length,B.length);i++){const x=A[i]||'',y=B[i]||'';if(x!==y)return x.length!==y.length?x.length>y.length:x>y}return false};
  async function verCheck(){if(performance.now()-verT<60000)return;verT=performance.now();try{const r=await fetch(URL0,{cache:'no-store'});if(!r.ok)return;const v=/js\/hub\.js\?v=(\w+)/.exec(await r.text());if(v&&novsia(v[1],VER))NEW=v[1]}catch(e){}}
  async function novaVerzia(){try{await fetch(URL0,{cache:'reload'})}catch(e){}location.reload()}
  verCheck();setInterval(()=>{if(title&&!document.hidden)verCheck()},120000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)verCheck()});
  function verDraw(){g.save();g.textAlign='left';g.shadowColor='#000';g.shadowBlur=6;
    if(NEW){g.fillStyle='rgba(120,34,20,.92)';g.beginPath();g.roundRect(...VR,10);g.fill();g.font='700 20px "Alegreya Sans","EB Garamond"';g.fillStyle='#fff1d6';g.fillText('Hráš starú verziu '+VER+'. Ťukni sem a načítaj '+NEW+'.',BX+4,VH-15)}
    else{g.font='500 20px "Alegreya Sans","EB Garamond"';g.fillStyle='#d9d2e6';g.fillText(VERT,BX+4,VH-15)}
    g.restore()}

  // Menu „naháňačka na lúke“ (marti 26. 12.) je v js/menu-luka.js
  function titleDraw(t){titleT=t;
    if(window.LUKA)LUKA.draw(g,t,!!SET.lite,muted?0:SET.sfx);else{g.fillStyle='#0b0d24';g.fillRect(0,0,VW,VH)}
    // tlačidlá a názov sú vľavo, preto je ľavý okraj jemne stmavený
    const vg=g.createLinearGradient(0,0,470,0);vg.addColorStop(0,'rgba(5,6,20,.62)');vg.addColorStop(1,'rgba(5,6,20,0)');g.fillStyle=vg;g.fillRect(0,0,470,VH);
    const cx=BX+BW/2;g.textAlign='center';const lh=Math.min(330,BY()-72);LOGO(g,cx,16,lh);
    g.font='600 29px "EB Garamond"';g.fillStyle='#e7dcff';g.fillText('Torovo dobrodružstvo',cx,16+lh+34);
    verDraw();menuDraw(t);topDraw()}
  // v úvodnom menu sa ťuká priamo na tlačidlá, dotykové šípky by ich vľavo zakrývali
  const TB=document.getElementById('touch');
  function draw(t){if(INTRO)return;if(TB)TB.style.visibility=title?'hidden':'';
    if(title){titleDraw(t);if(fade){const a=Math.min(1,(t-fade)/600);g.fillStyle='rgba(4,3,10,'+a+')';g.fillRect(0,0,VW,VH);if(a>=1){title=false;fade=t;MUSM.pause();if(!muted)MUS.play().catch(()=>{})}}requestAnimationFrame(draw);return}
    if(MAPI.complete&&MAPI.naturalWidth)g.drawImage(MAPI,0,0,VW,VH);else{g.fillStyle='#0b0d24';g.fillRect(0,0,VW,VH)}
    for(const f of flies){const u=(f.p+t*f.s/1000)%9,i=Math.floor(u),fr=u-i,a=P[i],b=P[Math.min(9,i+1)],x=a.x+(b.x-a.x)*fr+Math.sin(t/700+f.o)*14,y=a.y+(b.y-a.y)*fr+18+Math.cos(t/900+f.o)*10;g.globalAlpha=.35+.35*Math.sin(t/400+f.o);g.fillStyle='#ffe9b0';g.beginPath();g.arc(x,y,2,0,TAU);g.fill()}g.globalAlpha=1;
    const tg=g.createLinearGradient(0,0,0,150);tg.addColorStop(0,'rgba(5,6,20,.7)');tg.addColorStop(1,'rgba(5,6,20,0)');g.fillStyle=tg;g.fillRect(0,0,VW,150);
    P.forEach((p,i)=>house(i,p.x,p.y,t));
    g.textAlign='center';LOGO(g,112,78,200);
    g.font='600 36px "EB Garamond"';g.fillStyle='#f0e2bf';g.fillText('vyber dom',VW/2,50);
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
