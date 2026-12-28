// ===== nábytok a skrýše. Grokove kusy (PRIORITA 30 B) =====
// top = nad touto čiarou trčia Torovi vlasy, bot = dokiaľ je vec vpredu plná
// y = spodná hrana na podlahe: každá izba má inú hĺbku podlahy, preto je pri každom kuse zvlášť
// hx = kde za kusom je Torova hlava, cw = polovica šírky, za ktorú sa schová, aby mu netrčali ramená ani ruky
const NB=[{k:'kvetinac',f:3,x:1400,y:477,w:122,top:320,cw:40},{k:'lavica',f:3,x:2480,y:477,w:200,top:367,hx:-52,cw:44},{k:'postel',f:2,x:1420,y:1017,w:300,top:940,cw:58},{k:'kreslo',f:2,x:2470,y:1018,w:116,cw:42},{k:'kredenc',f:1,x:1525,y:1503,w:90,cw:39},{k:'pult',f:1,x:2590,y:1534,w:280,top:1430,hx:-78,cw:52},{k:'regal',f:0,x:1240,y:2034,w:152,cw:55},{k:'sudy',f:0,x:1790,y:2034,w:152,hx:-34,cw:38},{k:'papradie',f:3,x:2856,y:477,w:138,top:338,cw:46},{k:'debny',f:2,x:2138,y:1017,w:146,top:880,cw:44},{k:'paravan',f:1,x:2338,y:1532,w:186,top:1364,cw:58},{k:'kad',f:0,x:2118,y:2034,w:146,top:1893,cw:52},{k:'skrina',f:0,x:2336,y:2030,w:146,top:1810,cw:50}];
// veci, za ktoré sa schovať nedá
const DEK=[{k:'zahon',f:3,x:1195,y:477,w:165},{k:'vaza',f:2,x:1214,y:1012,w:40},{k:'kniha',f:2,x:2640,y:1014,w:74},{k:'zrkadlo',f:1,x:2086,y:1502,w:98},{k:'kufrik',f:1,x:1704,y:1512,w:74}];
// všetok nábytok je v jednom súbore (hra/nastroje/dom2l-atlas.py), po načítaní sa rozreže na samostatné kusy
const ATLN={rebrik:[0,0,120,837],zrkadlo:[124,0,240,670],kredenc:[368,0,230,590],kreslo:[602,0,300,581],regal:[906,0,380,578],kniha:[1290,0,180,439],kvetinac:[1474,0,300,426],lavica:[0,841,480,377],vaza:[484,841,100,369],sudy:[588,841,380,363],postel:[972,841,720,347],pult:[0,1222,680,329],zahon:[684,1222,400,96]};
// podstavec vázy a pult s knihou sú nižšie, aby Tor na vec naozaj dosiahol: [od riadku, koľko riadkov vypustiť]
const NIZ={vaza:[230,40],kniha:[200,104]};
im('nabytok','img/dom2l/nabytok.webp');IMG.nabytok.addEventListener('load',()=>{for(const k in ATLN){const [x,y,w,h]=ATLN[k],c=document.createElement('canvas');c.width=c.naturalWidth=w;c.height=c.naturalHeight=h;c.complete=true;{const o=c.getContext('2d'),r=NIZ[k];if(r){c.height=c.naturalHeight=h-r[1];o.drawImage(IMG.nabytok,x,y,w,r[0],0,0,w,r[0]);o.drawImage(IMG.nabytok,x,y+r[0]+r[1],w,h-r[0]-r[1],0,r[0],w,h-r[0]-r[1])}else o.drawImage(IMG.nabytok,x,y,w,h,0,0,w,h)}IMG[k==='rebrik'?k:'nb-'+k]=c}});im('kvet','img/dom2l/kvet.webp');
// mesačný kvet v záhone sa otvorí, keď sa skleník zohreje
function drawKvet(){const I=IMG.kvet,n=DEK[0];if(!ok(I))return;const k=warmAt(3,n.x),c=Math.min(15,Math.floor(k*15.99)),y=n.y-30,s=118;g.save();g.drawImage(predfilter('kvet'+c,vyrez(I,'kvet'+c,[c*256,0,256,256],''),'brightness('+(.55+.45*Math.round(k*8)/8).toFixed(2)+')',256,256),0,0,256,256,n.x-s/2,y-s*.94,s,s);g.restore();if(k>.5){const a=(k-.5)*.5*(.8+.2*Math.sin(S.t*2)),gr=g.createRadialGradient(n.x,y-s*.75,0,n.x,y-s*.75,90);gr.addColorStop(0,'rgba(110,190,255,'+a+')');gr.addColorStop(1,'rgba(80,150,255,0)');g.save();g.globalCompositeOperation='lighter';g.fillStyle=gr;g.fillRect(n.x-90,y-s*.75-90,180,180);g.restore()}}
const HIDES=NB;
// ako veľmi je dané miesto zohriate (0 mráz, 1 teplo)
function warmAt(f,x){const F=S.fire[PEC];let k=F?clamp((F-DARO-1.5-Math.abs(x-2640)/420-f*1.6)/3,0,1):0;LAMPS.forEach((q,i)=>{if(i===PEC||q.f!==f||!lit(i))return;const R=REG[i][0];if(x<R[0]||x>R[2])return;const d=Math.abs(x-q.x)/Math.max(q.x-R[0],R[2]-q.x);if(d<FM[i]-.06)k=Math.max(k,clamp((S.fire[i]-DARO-d*MD[i]*.75)/2,0,1))});return k}
// zamrznutá podoba: studené modré svetlo a námraza na vrchu, vždy z toho istého obrázka
const NBC={};function cold(k,im0=IMG['nb-'+k],half=0,m='rgb(122,138,172)'){if(!NBC[k]){const w=half?im0.naturalWidth/2:im0.naturalWidth,h=im0.naturalHeight,c=NBC[k]=document.createElement('canvas');c.width=w;c.height=h;const o=c.getContext('2d'),dr=()=>o.drawImage(im0,half?w:0,0,w,h,0,0,w,h);dr();if(!half){o.globalCompositeOperation='color';o.globalAlpha=.8;o.fillStyle='rgb(88,104,134)';o.fillRect(0,0,w,h);o.globalAlpha=1}o.globalCompositeOperation='multiply';o.fillStyle=m;o.fillRect(0,0,w,h);
  if(!half){o.globalCompositeOperation='screen';const l=o.createLinearGradient(0,0,0,h);l.addColorStop(0,'rgba(120,148,190,.42)');l.addColorStop(.14,'rgba(66,88,124,.22)');l.addColorStop(.8,'rgba(30,50,95,.12)');l.addColorStop(1,'rgba(110,150,205,.4)');o.fillStyle=l;o.fillRect(0,0,w,h)}o.globalCompositeOperation='destination-in';dr();if(!half){// sneh a námraza na všetkých vrchných hranách, aby nábytok patril do zamrznutého domu
    const e=document.createElement('canvas');e.width=w;e.height=h;const q=e.getContext('2d');let z=.5;for(let x=0;x<w;x+=2){z=clamp(z+(Math.random()-.5)*.42,.12,1);const d=Math.max(2,w*.045*z);q.globalCompositeOperation='source-over';q.drawImage(im0,x,0,2,h,x,0,2,h);q.globalCompositeOperation='destination-out';q.save();q.beginPath();q.rect(x,0,2,h);q.clip();q.drawImage(im0,x,0,2,h,x,d,2,h);q.restore()}
    q.globalCompositeOperation='source-in';q.fillStyle='rgb(158,186,232)';q.fillRect(0,0,w,h);o.globalCompositeOperation='source-over';o.globalAlpha=.72;o.drawImage(e,0,0);o.globalAlpha=1}}return NBC[k]}
function drawNab(n,over){const K=n.k+poza(n),i=IMG['nb-'+K];if(!ok(i))return;const h=n.w*i.naturalHeight/i.naturalWidth,x=n.x-n.w/2,y=n.y-h,k=warmAt(n.f,n.x)*(1-(n.mz||0));n.h=h;if(!over){shadow(n.x,n.y-4,n.w*.64,.6);shadow(n.x,n.y-1,n.w*.54,.75)}if(k<1)g.drawImage(zmensene('st-'+K,cold(K),n.w,h),x,y,n.w,h);if(k>0){g.save();g.globalAlpha=k;g.drawImage(predfilter('nb-'+K,i,'brightness(.82)',n.w,h),x,y,n.w,h);g.restore()}}
const topOf=h=>h.top||h.y-(h.h||150),botOf=h=>h.bot||h.y;
function drawHidden(){const p=S.p,inn=!!p.hide,h=p.hide||p.uh,k=clamp(inn?p.hk??1:p.uk,0,1),e=ease(k),x0=inn?p.hx0??h.x:h.x,pk=S.t%8,pu=k>=1&&inn&&pk<2.6?pk/2.6:-1;
  const key=k>=1&&inn?'tor-skryty-'+(pu>=0?1+Math.floor(pu*7.99):1):'tor-krci-'+(1+Math.floor(k*7.99)),set=setOf('boy',key),fr=SPR[set]&&SPR[set].fr[key];if(!fr||!sprReady(set))return;
  const hh=-fr[5]*SPR[set].s*TORK,y0=FY(h.f),peek=pu>=0?20*Math.sin(Math.PI*Math.min(1,pu*1.6))*(pu<.62?1:Math.max(0,1-(pu-.62)/.38)):0,hx=h.x+(h.hx||0),ex=ease(clamp(k/.5,0,1)),ey=ease(clamp((k-.5)/.5,0,1)),x=lerp(x0,hx-14,ex),y=lerp(y0,Math.min(topOf(h)-21+hh,h.y+22),ey)-peek*.5;/* najprv zájde za nábytok, až potom sa zdvihne, aby vedľa neho nestúpal vo vzduchu */
  g.save();if(k>.44){g.beginPath();const cw=lerp(130,h.cw||60,clamp((k-.44)/.08,0,1));g.rect(hx-cw,0,cw*2,botOf(h));g.clip()}g.filter='brightness('+(1-.28*e)+')';sprDraw(g,set,key,x,y,false,TORK);g.restore();if(k>.35)drawNab(h,1);
  const l=.3*e,y2=topOf(h)+20,gr=g.createRadialGradient(hx,y2,0,hx,y2,120);gr.addColorStop(0,'rgba(255,165,75,'+l+')');gr.addColorStop(1,'rgba(255,120,40,0)');g.save();g.globalCompositeOperation='lighter';g.fillStyle=gr;g.fillRect(hx-120,y2-120,240,240);g.restore()}
function hide(h){const p=S.p;p.saw=P.st==='chase'&&P.f===p.f&&Math.abs(P.x-p.x)<270&&!(P.wait>0);p.hide=h;p.hx0=p.x;p.vx=0;p.mv=false;p.hk=0;p.x=h.x;sfx('s-place',.2,1.6)}
// marti 27. 12. 22:00: pri vyliezaní zo skrýše ho nesmie nič zabiť, má 1,4 s na to, aby odišiel
function unhide(){const p=S.p;S.vyT=S.t+1.4;p.uh=p.hide;p.uk=Math.min(1,p.hk??1);p.x=p.hide.x;p.y=FY(p.f);p.hide=null;sfx('s-place',.18,1.3)}

// ===== šesť úlomkov Mesiaca: rozhádzané tak, aby Tor musel prejsť celý dom. Tri sú v ľade, kým sa pri nich neoteplí =====
// Tri sú v ľade, kým sa pri nich neoteplí, jeden je v tajnej dielni, dva (h) sú pohodené na náhodnom mieste, viď rozhod() vo vitraz.js
const SHARDS=[{f:4,x:640},{f:1,x:1190,h:1},{f:1,x:2985,ice:1},{f:2,x:1750,h:1},{f:2,x:2905,ice:1},{f:3,x:2270,ice:1}];
// nájdené úlomky sa počítajú aj na mape a v galérii
function ulozUl(i){try{const a=JSON.parse(localStorage.getItem('lumi2.shards'))||{},b=a[2]||[];if(!b.includes(i))b.push(i);a[2]=b;localStorage.setItem('lumi2.shards',JSON.stringify(a))}catch(e){}}
// náhradná sviečka položená v dome (marti 27. 12. 22:07: dva životy navyše, druhá je vo váze, v knihe alebo v taške)
const SVI={f:0,x:2490};
// veci na zemi (úlomok, sviečka, sklíčko) sa berú vždy rovnako: Tor pri nich dobehne, čupne si a zoberie ich, bez tlačidla. Pred paňou a v skoku ich schmatne v behu
function zober(q,hot){const p=S.p;if(p.jh>0||P.st==='chase'||P.st==='hunt'){q.got=1;hot();return}const l=p.x===q.x?p.face>0:p.x<q.x;actAt(q.x+(l?-46:46),!l,[{ks:['tor-dviha-2','tor-dviha-3'],d:.2,end:()=>{q.ruka=.01}},{ks:['tor-dviha-4','tor-dviha-5','tor-dviha-6'],d:.4,on:()=>sfx('s-place',.25,1.3),tick:u=>{q.ruka=Math.max(.01,u)}},{ks:['tor-dviha-7','tor-dviha-8'],d:.2,end:()=>{q.ruka=0;q.got=1;hot()}}])}
const naZemi=(q,r)=>{const p=S.p;return p.f===q.f&&p.mode==='walk'&&!S.act&&!p.hide&&!(p.uk>0)&&!S.death&&!(S.flash>0)&&!(p.jh>60)&&Math.abs(p.x-q.x)<r};
function updSvi(dt){const q=SVI;if(q.got){q.gt=(q.gt||0)+dt;return}if(naZemi(q,46))zober(q,()=>{q.gt=0;S.lives++;sfx('pick',.6);say('Náhradná sviečka! Mám o pokus viac.',3.2)})}
function drawSvi(){const q=SVI,G=q.gt||0;if(q.ruka||q.got&&G>.5||!ok(IMG.zivot))return;const y=FY(q.f),a=q.got?1-G/.5:1;g.save();g.globalAlpha=a;shadow(q.x,y,34,.55);g.globalCompositeOperation='lighter';svetlo(q.x,y-44,70,'255,180,90',a*(.34+.05*Math.sin(S.t*9)));g.globalCompositeOperation='source-over';g.drawImage(IMG.zivot,0,0,128,128,q.x-25,y-54,56,56);g.restore()}
function updShards(dt){updSvi(dt);for(const q of SHARDS){if(q.got){q.gt=(q.gt||0)+dt;continue}q.u=q.ice?warmAt(q.f,q.x):1;if(!naZemi(q,46))continue;if(q.u>.9)zober(q,()=>{ulozUl(SHARDS.indexOf(q));sfx('shard',.6);const n=SHARDS.filter(v=>v.got).length;say(n===6?'Mám všetkých šesť! Mesiac bude zas celý.':n===1?'Úlomok Mesiaca! Určite ich tu bude viac.':'Úlomok Mesiaca! ('+n+'/6)',3)});else if(!S.seen.lad){S.seen.lad=1;say('Úlomok uviazol v ľade. Chcelo by to teplo.',3.5)}}}
function updSkla(){for(const q of GLA)if(!q.got&&naZemi(q,46))return zober(q,()=>{q.gt=9;sfx('mirror',.3,1.5);sklSprava()})}
function drawShards(){if(!ROOM())drawSvi();const t=S.t;if(!ok(IMG.ulomok))return;SHARDS.forEach((q,i)=>{if((q.f===KOM)!==ROOM()||q.ruka)return;const G=q.gt||0;if(q.got&&G>.7)return;const y=FY(q.f)-(q.ice&&q.u<.9&&!q.got?40:q.got?21+G*170:21),a=q.got?1-G/.7:1;g.save();g.globalAlpha=a;g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(q.x,y,0,q.x,y,86);gr.addColorStop(0,'rgba(170,200,255,.5)');gr.addColorStop(1,'rgba(170,200,255,0)');g.fillStyle=gr;g.fillRect(q.x-86,y-86,172,172);g.restore();if(!q.got&&!(q.ice&&q.u<.9))shadow(q.x,FY(q.f)-2,46,.6);g.save();g.globalAlpha=a;g.translate(q.x,y);if(q.h&&!q.got)g.rotate(q.r||0);g.drawImage(IMG.ulomok,!q.got?0:(Math.floor(t*8+i)%8)*256,0,256,256,-34,-34,68,68);g.restore();if(q.ice&&q.u<.97)kryha(2,q.x,FY(q.f)+8,112,q.u)})}

// ===== MRAZIVÁ PANI: príde na návštevu, má rada zimu a mrazí lampy, ktoré Tor zapálil, Tora naháňa, keď ho zbadá. Zachráni ho len skrýša =====
const P={st:'away',f:1,x:2000,dir:-1,a:0,nv:26,t:0,pose:'plavi',old:'plavi',pk:1,tx:0,wait:0,hunt:0,lost:0,fol:0,v:0};
const pose=n=>{if(P.pose!==n){P.old=P.pose;P.ot0=P.t0;P.t0=S.t;P.pose=n;P.pk=0}},vol=(m=1)=>pFloor()===P.f?clamp(1-Math.abs(S.p.x-P.x)/1500,.12,1)*m:.12*m;
const pFloor=()=>{const p=S.p;return p.mode==='lad'&&p.lk?(FY(p.lk.a.f)-p.y<200?p.lk.a.f:p.lk.b.f):p.f};
// marti 28. 12. 00:46: pani bola pomalá a predvídateľná. Prichádza náhodne z boku, zo stropu alebo z podlahy, vždy aspoň 420 px od Tora; niekedy ju len počuť a potom príde odinakadiaľ
// zvuky v snd/pani-strach.mp3: tri príchody po 6 s, 18 s šepot, 22 s výpad
const strach=(i,v)=>sfxSeg('pani-strach',[0,6,12,18,22][i],[6,6,6,4,3][i]-.08,v);
// pani nesmie Torovi odrezať poslednú skrýšu: na strane, kam môže utiecť, musí nejaká byť
const volno=(f,x)=>NB.some(n=>n.f===f&&(n.x-S.p.x)*Math.sign(S.p.x-x)>-60);
function miesto(f,x0){const a=FL[f].x0+90,b=FL[f].x1-90,m=[-1,1].map(d=>x0+d*(420+Math.random()*260)).filter(x=>x>a&&x<b&&volno(f,x));return m.length?m[Math.random()*m.length|0]:x0>(a+b)/2?(volno(f,b)&&b-x0>380?b:a):volno(f,a)&&x0-a>380?a:b}
function arrive(t0=0){const p=S.p,f=pFloor(),a=FL[f].x0+90,b=FL[f].x1-90,T=['bok','strop','podlaha'].filter(q=>q!==P.typ);P.typ=S.seen.dych?T[Math.random()*T.length|0]:'bok';P.f=f;
  if(P.typ==='bok'){const o=[a,b].filter(x=>Math.abs(x-p.x)>600&&volno(f,x));P.x=o.length?o[Math.random()*o.length|0]:p.x>(a+b)/2?a:b}else P.x=miesto(f,p.x);
  P.st='warn';P.zh=null;P.t=t0;P.a=0;P.tich=0;P.vyp=0;P.dir=Math.sign(p.x-P.x)||1;pose('plavi');P.pk=1;
  if(!t0){P.wd=S.seen.dych?2.6+Math.random()*2.2:4.6;P.klam=!!S.seen.dych&&!P.bk&&Math.random()<.2;P.bk=P.klam;P.zv=((P.zv??2)+1+(Math.random()*2|0))%3;strach(P.zv,.85);say(S.seen.dych?'Zase ten chlad…':'Zrazu mi vidno dych. Niečo sem ide!',3.2);S.seen.dych=1}}
// rozplynie sa vo vánici a hneď sa zjaví inde na tom istom poschodí
const zmizni=()=>{P.st='skok';sfx('ice',.4*vol(),.7)};
const leave=()=>{P.st='odchod';P.t=0};
function sees(){const p=S.p;return P.a>.8&&!p.hide&&!(p.uk>0)&&!S.death&&!(S.safeT>0)&&pFloor()===P.f&&Math.abs(p.x-P.x)<520}
// ani pri čakaní nestojí na mieste: pomaly pláva doľava a doprava
const plavaj=(dt,a,b)=>{P.x=clamp(P.x+Math.cos(S.t*.8)*30*dt,a,b)};
const PNAH=335; // rýchlosť naháňania; Tor beží 400, náskok má ostať rovnaký ako predtým (252 : 300)
function updPani(dt){if(ROOM())return;const p=S.p,pf=pFloor();P.v=0;P.pk=Math.min(1,P.pk+dt*3.4);
  if(lit(PEC)){// nahnevaná sa vrhne na Tora, teplo z pece ju zmení na víchricu a tá vyletí von do zimy, kde je jej dobre
    if(!P.kon){P.kon=1;P.t=0;if(P.a<.5||P.f!==0||Math.abs(P.x-2000)>330){P.f=0;P.x=1960;P.a=0}P.st='koniec';P.dir=1;pose('utoci');P.pk=1;sfx('pani-krik',.6,.9)}
    if(P.st==='koniec'){P.t+=dt;if(P.t<2.1){P.a=Math.min(1,P.a+dt*1.4);if(P.a>=1&&P.x<2360){P.x+=250*dt;P.v=250}snow(P.x,FY(0),dt,20)}else if(P.t<3.5){if(P.pose!=='ohen'){pose('ohen');sfx('pani-krik',.5,1.2)}P.x-=55*dt}else{if(!P.vich){P.vich=.01;sfx('door',.5,.8);sfx('pani-dych',.7,.8)}P.a=Math.max(0,P.a-dt*1.1);if(P.a<=0)P.st='away'}}
    if(P.vich>0&&P.vich<4){P.vich+=dt;const C=[[P.x,1900],[1935,1800],[1935,1520],[2300,1420],[3100,1400],[3420,1500],[3800,1300]],u=clamp(P.vich/3,0,1)*(C.length-1),n=Math.min(C.length-2,Math.floor(u)),k=u-n;if(P.vich<3){const vx=(C[n+1][0]-C[n][0])*.55,vy=(C[n+1][1]-C[n][1])*.55,X=lerp(C[n][0],C[n+1][0],k),Y=lerp(C[n][1],C[n+1][1],k);if((P.vn=(P.vn||0)+dt)>.022){P.vn=0;VICH.push({x:X+(Math.random()-.5)*80,y:Y+(Math.random()-.5)*80,vx,vy,i:Math.random()*4|0,r:Math.random()*6,w:110+Math.random()*110,t:0})}S.fog.push({x:X+(Math.random()-.5)*150,y:Y+(Math.random()-.5)*130,vx:vx*1.3,vy:vy*1.3+30,r:2+Math.random()*4,t:0,l:1.1})}}return}
  if(P.st==='away'){P.a=0;if(!litN()&&!S.tep||S.safeT>0)return;P.nv-=dt;if(P.nv<=0&&!S.act)arrive();return}
  if(P.st==='odchod'){P.a=Math.max(0,P.a-dt*.9);snow(P.x,FY(P.f),dt,40);if(P.a<=0){P.st='away';P.nv=30+Math.random()*15}return}
  if(P.st==='presun'){P.a=Math.max(0,P.a-dt*1.4);snow(P.x,FY(P.f),dt,50);if(P.a<=0)arrive(2.2);return}
  if(P.st==='skok'){P.a=Math.max(0,P.a-dt*2.6);snow(P.x,FY(P.f),dt,60);if(P.a<=0){const h=P.hunt;arrive(1);P.hunt=h;P.wd=2;P.rych=1;P.klam=false}return}
  if(P.st==='warn'){P.t+=dt;snow(P.x,P.typ==='strop'?CEIL[P.f]+230:FY(P.f),dt,16+P.t*10);if(pf!==P.f)arrive(Math.min(P.t,P.wd-1.4));
    if(P.t>P.wd){if(P.klam){P.klam=false;P.st='away';P.nv=4+Math.random()*5;return}// len ju bolo počuť
      P.st='hunt';P.hunt=P.rych?Math.max(6,P.hunt):13+Math.random()*10;P.rych=0;P.tx=p.x;P.wait=.2+Math.random()*.6;P.fol=0;P.sn=3;sfx('ice',.45*vol(),.6)}return}
  if(P.a<1){P.a=Math.min(1,P.a+dt*1.7);snow(P.x,FY(P.f),dt,40);return}
  P.hunt-=dt*(p.hide&&!p.saw?1.4:1);P.sn=(P.sn??3)-dt;if(P.sn<0){P.sn=4.5+Math.random()*4;strach(3,.7*vol())}if(P.wait>0)P.wait-=dt;
  const a=FL[P.f].x0+70,b=FL[P.f].x1-70,go=(x,sp)=>{x=clamp(x,a,b);const d=x-P.x;if(Math.abs(d)<7)return true;P.dir=Math.sign(d);P.x+=P.dir*Math.min(Math.abs(d),sp*dt);P.v=sp;return false};
  if(sees()&&P.st!=='chase'){P.st='chase';P.wait=.7;P.tich=0;P.vyp=0;P.bt=.9+Math.random()*1.2;P.lost=0;pose('utoci');P.dir=Math.sign(p.x-P.x)||1;strach(4,.75);if(!S.seen.zb){S.seen.zb=1;say('Vidí ma! Preč, skôr než ma chytí!',3)}}
  if(P.st==='chase'){pose('utoci');if(P.wait>0)return;
    P.bt-=dt;const nah=P.bt<0?(P.bt<-1.1?(P.bt=1+Math.random()*1.6,PNAH):P.bt>-.6?480:230):PNAH;// nárazy vánice: krátky výpad, potom sa na chvíľu zadýcha
    if(p.hide){if(p.saw){if(go(p.hide.x-P.dir*70,300)||Math.abs(P.x-p.hide.x)<92){P.grab=(P.grab||0)+dt;if(P.grab>.6){P.grab=0;p.hide=null;p.uk=0;p.y=FY(p.f);die('pani')}}}else{P.st='hunt';P.tx=p.hide.x+(Math.random()<.5?-1:1)*190;P.wait=1;P.hunt=Math.min(P.hunt,10);pose('hlada')}return}
    if(pf!==P.f){P.fol+=dt;go(P.lx??P.x,nah);if(P.fol>1.6){P.fol=0;if(P.hunt>0)P.st='presun';else leave()}return}P.lx=p.x;P.fol=0;const c=S.act&&S.act.cur;
    if(Math.abs(p.x-P.x)<82&&!(p.uk>0)&&!(S.vyT>S.t)&&(p.mode==='walk'&&(p.jh||0)<80||p.mode==='lad'&&FY(P.f)-p.y<150)&&!(c&&c.clip)){die('pani');return}
    if(Math.abs(p.x-P.x)>820){P.lost+=dt;if(P.lost>.8){P.st='hunt';P.wait=.8}}else P.lost=0;go(p.x,nah);return}
  if(pf!==P.f){P.fol+=dt;if(P.fol>4){P.fol=0;if(P.hunt>7)P.st='presun';else leave();return}}else P.fol=0;
  // nechce v dome teplo: keď Tora nevidí, ide k lampe a zmrazí ju
  if(P.zh==null&&litN()>1&&pf===P.f){const c=LAMPS.map((q,i)=>i).filter(i=>i<PEC&&lit(i)&&LAMPS[i].f===P.f&&S.fire[i]>14);P.zh=c.length&&(!S.seen.zh||Math.random()<.55)?c[Math.random()*c.length|0]:-1;P.zt=0}
  if(P.zh>=0&&lit(P.zh)&&P.hunt<13){const q=LAMPS[P.zh],l=P.x<q.x;P.hunt=Math.max(P.hunt,1.5);if(!P.zt&&!go(q.x+(l?-150:150),210)){pose('plavi');return}P.dir=l?1:-1;pose('chyti');P.zt+=dt;snow(q.x,FY(P.f)-40,dt,26);if(P.zt>3.2){zamrz(P.zh);P.zh=-1;P.wait=1;say(S.seen.zh?q.n+' je zasa tma a mráz!':'Zhasla mi lampu! Nechce tu žiadne teplo.',4);S.seen.zh=1}return}
  if(P.hunt<=0){leave();return}
  if(P.tich>0){P.tich-=dt;pose('hlada');if(P.tich<=0){P.vyp=.75;strach(4,.6*vol())}return}// zmeravie, všetko stíchne…
  if(P.vyp>0){P.vyp-=dt;pose('utoci');snow(P.x,FY(P.f),dt,40);if(P.x<=a+8||P.x>=b-8)P.vyp=0;P.x=clamp(P.x+P.dir*540*dt,a,b);P.v=540;if(P.vyp<=0)P.wait=.7;return}// …a vyrazí naslepo
  if(P.wait>0){pose('hlada');plavaj(dt,a,b);return}pose('plavi');
  if(go(P.tx,p.hide&&Math.abs(P.x-p.hide.x)<260?95:P.sp||190)){P.wait=.35+Math.random()*1.5;P.sp=150+Math.random()*130;const nn=Math.random();if(nn<.2&&P.hunt>4){zmizni();return}if(nn<.42){P.tich=.9+Math.random()*.6;P.dir=Math.random()<.65?Math.sign(p.x-P.x)||1:-P.dir;return}const L=LAMPS.filter((q,i)=>lit(i)&&q.f===P.f&&Math.abs(q.x-P.x)>60);P.tx=L.length&&Math.random()<.5?L[Math.random()*L.length|0].x:Math.random()<.6&&pf===P.f?p.x+(Math.random()-.5)*800:a+Math.random()*(b-a)}}
