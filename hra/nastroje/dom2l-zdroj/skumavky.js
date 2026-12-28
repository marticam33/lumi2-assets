// ===== minihra v tajnej dielni (marti 28. 12. 00:51): lekárnikove tinktúry sú v skúmavkách zmiešané vo vrstvách =====
// Tor ich prelieva, kým nie je v každej skúmavke jedna. Z čistých tinktúr vznikne teplý elixír, ktorý roztopí ľad okolo páčidla.
im('stol','img/dom2l/stol.webp');im('skumavka','img/dom2l/skumavka.webp');
const SKX=i=>329+103.6*i,SKH=165,SKD=503,SKW=54,SKV=84,SKN=7,SKK=3,SKF=['255,170,48','226,52,84','52,205,120','58,160,255','172,98,255']; // stred otvoru, okraj a dno skúmavky, šírka, výška vrstvy, počet, vrstiev, farby
const SKB=930; // miesto pri stole v dielni
// ťah: z vrchu i do j sa preleje celá súvislá vrstva jednej farby, koľko sa zmestí
const skKolko=(a,i,j)=>{const A=a[i],B=a[j];if(i===j||!A.length||B.length>=SKK)return 0;const c=A[A.length-1];if(B.length&&B[B.length-1]!==c)return 0;let n=0;while(n<A.length&&A[A.length-1-n]===c)n++;return Math.min(n,SKK-B.length)};
const skTah=(a,i,j,n)=>a.map((v,k)=>k===i?v.slice(0,v.length-n):k===j?[...v,...Array(n).fill(a[i][a[i].length-1])]:v);
const skCista=v=>v.length===SKK&&v.every(c=>c===v[0]),skHotovo=a=>a.every(v=>!v.length||skCista(v));
// najkratšia cesta k cieľu; pri pomoci hráčovi aj pri skúške, či sa zadanie dá vyriešiť
function skCesta(a){const kl=s=>s.map(v=>v.join('')).sort().join('|'),Q=[{a,p:null,m:null}],V=new Set([kl(a)]);
  for(let q=0;q<Q.length&&q<60000;q++){const u=Q[q];if(skHotovo(u.a)){const R=[];for(let x=u;x.m;x=x.p)R.unshift(x.m);return R}
    for(let i=0;i<SKN;i++){const A=u.a[i];if(!A.length||skCista(A))continue;let pr=0;for(let j=0;j<SKN;j++){const n=skKolko(u.a,i,j);if(!n)continue;if(!u.a[j].length){if(pr||A.every(c=>c===A[0]))continue;pr=1}const b=skTah(u.a,i,j,n),k=kl(b);if(!V.has(k)){V.add(k);Q.push({a:b,p:u,m:[i,j]})}}}}
  return null}
function skZadanie(){for(let k=0;k<80;k++){const f=[0,1,2,3,4].flatMap(c=>Array(SKK).fill(c));for(let i=f.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[f[i],f[j]]=[f[j],f[i]]}const a=[];for(let i=0;i<5;i++)a.push(f.slice(i*SKK,i*SKK+SKK));if(a.some(skCista))continue;a.push([],[]);const c=skCesta(a);if(c&&c.length>=8&&c.length<=12)return {a,n:c.length}}
  return {a:[[0,1,2],[3,4,0],[1,2,3],[4,0,1],[2,3,4],[],[]],n:12}}
function otvorSk(){const z=skZadanie();S.sk={t:0,a:z.a,z0:z.a,min:z.n,tah:0,pom:0,h:[],kur:0,sel:-1,an:null,done:0,up:Array(SKN).fill(0),zle:Array(SKN).fill(0),lesk:Array(SKN).fill(0),rada:null,x:[]};S.msg=null;TOU('none');sfx('memory',.35)}
function zavriSk(){S.sk=null;TOU('')}
function kStolu(){actAt(SKB,false,PP([{ks:sn('spic',1,11,11,12),d:.7,on:()=>sfx('mirror',.2,1.6)}]),otvorSk)}
// lampáš na hrubý ľad v dielni nestačí
function skusLad(){const l=S.p.x<=PAC.x;S.tep=1;actAt(PAC.x+(l?-66:66),!l,[{ks:sn('hreje',...rad(1,6)),d:.8},{ks:sn('hreje',...rad(7,12)),d:1.1,on:()=>sfx('ice',.2,.7)},{ks:sn('hreje',...rad(15,20)),d:.7}],()=>say('Tento ľad je hrubší než ostatný, lampáš naň nestačí. Čo to má lekárnik na stole?',5))}
function polejLad(){const l=S.p.x<=PAC.x,z=PAC.roz||0;actAt(PAC.x+(l?-58:58),!l,[{ks:sn('zapali',1,2,3),d:.5},{ks:sn('zapali',4,5,6,7,8,9,10),d:2,on:()=>{sfx('skumavka-liatie',.5,.8);sfx('ice',.3,.8)},tick:u=>{PAC.roz=Math.max(z,u)}},{ks:sn('zapali',11,12,13),d:.5,on:()=>{PAC.roz=1;sfx('ice',.35,1.4)}}],()=>{})}
function skKlik(i){const z=S.sk;if(z.an||z.done)return;z.kur=i;z.rada=null;
  if(z.sel<0){if(!z.a[i].length||skCista(z.a[i])){z.zle[i]=.35;sfx('s-wrong',.12,1.3);return}z.sel=i;sfx('s-place',.25,1.7);return}
  if(z.sel===i){z.sel=-1;sfx('s-place',.2,1.3);return}
  const n=skKolko(z.a,z.sel,i);if(!n){z.zle[i]=.35;sfx('s-wrong',.18);if(!z.kl&&z.a[i].length&&!skCista(z.a[i]))z.sel=i;return}// myšou sa vyberie druhá, z ruky (klávesy, ovládač) skúmavka neuskočí
  z.h.push(z.a);z.tah++;z.an={i:z.sel,j:i,n,t:0,x0:z.nx??SKX(z.sel),y0:z.ny??SKH-46,r0:z.nr||0,c:z.a[z.sel][z.a[z.sel].length-1],zn:0};z.sel=-1}
function skSpat(){const z=S.sk;if(z.an||z.done||!z.h.length)return;z.a=z.h.pop();z.sel=-1;z.rada=null;sfx('s-place',.2,1.1)}
function skZnova(){const z=S.sk;if(z.an||z.done||!z.h.length)return;z.a=z.z0;z.h=[];z.tah=0;z.sel=-1;z.rada=null;sfx('mirror',.25,.9)}
function skRada(){const z=S.sk;if(z.an||z.done)return;let c=skCesta(z.a);while(!c&&z.h.length){z.a=z.h.pop();c=skCesta(z.a)}if(!c||!c.length)return;z.pom++;z.sel=-1;z.rada={m:c[0],t:0};sfx('shard',.3,1.3)}
const SKT1=.32,SKL=.34,SKT2=.3;
// podržanie ◀ ▶ posúva ďalej samo (marti 28. 12. 18:22: na ovládači sa skúmavka nedala preniesť na kraj); vráti -1, 0 alebo 1
function drzSmer(z,dt){const d=(keys.R?1:0)-(keys.L?1:0),t=(pressed.R?1:0)-(pressed.L?1:0);if(t){z.kl=1;z.rp=.34;return t}if(!d){z.rp=0;return 0}if((z.rp-=dt)<=0){z.rp=.15;return d*2}return 0}
// skúmavka v ruke putuje s výberom: drží sa vedľa vybranej, na strane, z ktorej prišla, aby bolo vidno, kam sa bude liať
const skNes=z=>z.sel<0||z.sel===z.kur?0:z.sel<z.kur?-1:1,vidKur=z=>!z.done&&!z.an&&(!MOB||z.kl||window.LUMIPAD);
function updSk(dt){const z=S.sk;z.t+=dt;if(pressed.X){zavriSk();return}
  const q=drzSmer(z,dt);if(q)z.kur=Math.abs(q)===1?(z.kur+q+SKN)%SKN:clamp(z.kur+q/2,0,SKN-1);
  // ▲ zdvihne, ▼ (✕ na ovládači) zdvihne aj naleje; medzerník a △ vrátia ťah. Šikmá páčka pri posúvaní nič nenaleje
  if(pressed.J)skSpat();else if(pressed.D&&!keys.L&&!keys.R||pressed.U&&z.sel<0&&!keys.L&&!keys.R)skKlik(z.kur);
  if(!S.sk)return;for(let i=0;i<SKN;i++){z.up[i]+=((z.sel===i?1:0)-z.up[i])*Math.min(1,dt*16);z.zle[i]=Math.max(0,z.zle[i]-dt);z.lesk[i]=Math.max(0,z.lesk[i]-dt)}
  {const s=skNes(z),k=Math.min(1,dt*13),i=z.sel;if(i<0)z.nx=undefined;else{if(z.nx===undefined){z.nx=SKX(i);z.ny=SKH;z.nr=0}z.nx+=(SKX(z.kur)+s*53-z.nx)*k;z.ny+=(SKH-(s?74:46)-z.ny)*k;z.nr+=(-s*.13-z.nr)*k}}
  if(z.rada){z.rada.t+=dt;if(z.rada.t>4)z.rada=null}
  const A=z.an;if(A){A.t+=dt;const L=SKL*A.n;if(!A.zn&&A.t>SKT1-.05){A.zn=1;sfxSeg('skumavka-liatie',.15,.5+L,.6,1+.12*z.a[A.j].length)}
    if(A.t>=SKT1+L&&!A.ok){A.ok=1;z.a=skTah(z.a,A.i,A.j,A.n);if(skCista(z.a[A.j])){z.lesk[A.j]=1;sfx('shard',.4,1.2)}}
    if(A.t>=SKT1+L+SKT2){z.an=null;if(skHotovo(z.a)){z.done=.01;z.olej=1+(z.pom?0:1)+(!z.pom&&z.tah<=z.min+3?1:0);S.olS=Math.max(S.olS||0,z.olej);olejDaj(S.olS);sfx('secret',.5)}}}
  if(z.done){z.done+=dt;if(z.done>3.6){zavriSk();S.elix=1;say('Teplý elixír! Hreje aj cez sklo.',3);polejLad()}}}
// L1 a R1 na ovládači (hub.js ich posiela ako Q a F)
addEventListener('keydown',e=>{if(!S.sk||e.repeat||S.sk.t<.3)return;if(e.code==='KeyQ')skZnova();else if(e.code==='KeyF')skRada()});
// umiestnenie maľby stola na obrazovke
const skM=()=>{const s=Math.max(1,VW/1280);return {s,x:VW/2-640*s,y:-(720*s-VH)*.35}};
const SKG=[['↶','krok späť',skSpat],['↻','odznova',skZnova],['?','poradiť',skRada]],skGx=i=>VW/2+(i-1)*190*Math.min(UI,1.15);
{const xy=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width*VW,(e.clientY-r.top)/r.height*VH]};
  cv.addEventListener('pointerdown',e=>{const z=S.sk;if(!z||z.t<.3)return;const [x,y]=xy(e);if(Math.hypot(x-46,y-46)<40){if(!z.done)zavriSk();return}
    for(let i=0;i<3;i++)if(Math.abs(x-skGx(i))<88*Math.min(UI,1.15)&&y>VH-72){SKG[i][2]();return}
    const m=skM(),X=(x-m.x)/m.s,Y=(y-m.y)/m.s,i=Math.round((X-329)/103.6);if(i>=0&&i<SKN&&Math.abs(X-SKX(i))<50&&Y>SKH-70&&Y<570)skKlik(i)})}
// skúmavka: (tx,ty) stred okraja, r náklon, vrstvy ako [farba, výška]; hladina ostáva vodorovná aj v naklonenej
const SKLN=SKD-SKH;
function skTelo(o=0){const r=SKW/2-4+o;g.beginPath();g.moveTo(-r,26);g.lineTo(-r,SKLN-r-3);g.arc(0,SKLN-r-3,r,Math.PI,0,true);g.lineTo(r,26);g.closePath()}
function skumavka(tx,ty,r,V,zl=0,sid=0){g.save();g.translate(tx,ty);g.rotate(r);
  g.fillStyle='rgba(120,160,220,.07)';skTelo();g.fill();
  g.save();skTelo();g.clip();const cs=Math.cos(r),dno=SKLN-7;let h=0;const T=S.t;
  V.forEach(([c,v],k)=>{const y0=dno-h+(k?0:12),y1=dno-h-v;h+=v;if(v<=.5)return;
    // vodorovná hladina v naklonenom skle: šikmý okraj v súradniciach skúmavky
    const R=70,sk=y=>[y+Math.tan(r)*R,y-Math.tan(r)*R],a=sk(y1),b=k?sk(y0):[y0,y0];g.beginPath();g.moveTo(-R,a[0]);g.lineTo(R,a[1]);g.lineTo(R,Math.max(b[1],k?-1e4:0));g.lineTo(-R,b[0]);g.closePath();
    const C=c.split(',').map((q,i)=>Math.round(lerp(+q,[255,186,74][i],zl))),mk=(m,al)=>'rgba('+C.map(q=>Math.min(255,Math.round(q*m))).join(',')+','+al+')',gr=g.createLinearGradient(-SKW/2,0,SKW/2,0);gr.addColorStop(0,mk(.34,.97));gr.addColorStop(.3,mk(.95,.95));gr.addColorStop(.5,mk(1.12,.93));gr.addColorStop(.78,mk(.72,.95));gr.addColorStop(1,mk(.28,.97));g.fillStyle=gr;g.fill();
    g.save();g.clip();if(cs>.9){const q=g.createLinearGradient(0,y1,0,y0);q.addColorStop(0,'rgba(255,255,255,.16)');q.addColorStop(.25,'rgba(255,255,255,0)');q.addColorStop(1,'rgba(4,4,20,.34)');g.fillStyle=q;g.fillRect(-40,y1,80,y0-y1+2)}
      for(let b=0;b<4;b++){const u=(T*(.16+.05*b)+b*.29+k*.37+sid*.13)%1;g.globalAlpha=.5*Math.sin(u*Math.PI);g.fillStyle=mk(1.7,1);g.beginPath();g.arc(-15+b*10+3*Math.sin(T*2+b+k),y0-8-u*(v-12),1.3+b%3*.7,0,7);g.fill()}g.restore();
    const el=(y,al)=>{g.save();g.translate(0,y);g.rotate(-r);g.fillStyle=mk(1.45,al);g.beginPath();g.ellipse(0,0,(SKW/2-3)/Math.max(.35,cs),4.2*Math.max(.3,cs),0,0,7);g.fill();g.restore()};if(k===V.length-1)el(y1,.95);else{g.strokeStyle=mk(.3,.45);g.lineWidth=1.5;g.beginPath();g.moveTo(-R,a[0]);g.lineTo(R,a[1]);g.stroke()}});
  g.restore();const I=IMG.skumavka;if(ok(I)){const w=72;g.drawImage(I,-w/2,-2,w,SKLN+4)}g.restore()}
// predná hrana stojana prekryje sklo, takže skúmavka naozaj stojí v otvore
function skHrana(i,y,y1){const x=SKX(i);g.save();g.beginPath();g.moveTo(x-38,y1);g.lineTo(x-38,y);g.lineTo(x-30,y);g.ellipse(x,y,30,3.6,0,Math.PI,0,true);g.lineTo(x+38,y);g.lineTo(x+38,y1);g.closePath();g.clip();g.drawImage(IMG.stol,x-40,y-2,80,y1-y+4,x-40,y-2,80,y1-y+4);g.restore()}
function drawSk(){const z=S.sk,m=skM(),t=z.t,a=ease(clamp(t/.4,0,1)),D=clamp(z.done/1.4,0,1);if(!ok(IMG.stol)||!ok(IMG.skumavka)){g.fillStyle='#05060f';g.fillRect(0,0,VW,VH);return}
  g.save();g.globalAlpha=a;g.save();g.translate(m.x,m.y);g.scale(m.s,m.s);g.imageSmoothingQuality='high';g.drawImage(IMG.stol,0,0,1280,720);
  g.save();g.globalCompositeOperation='lighter';svetlo(92,408,120,'70,130,255',.22+.08*Math.sin(t*9)+.05*Math.sin(t*23));g.restore();
  const A=z.an,vr=(v)=>v.map(c=>[SKF[c],SKV]);let prud=null,ruka=null;const ziar=[];
  for(let i=0;i<SKN;i++){let V=vr(z.a[i]),x=SKX(i),y=SKH-46*ease(z.up[i]),r=0;
    if(!A&&i===z.sel&&z.nx!==undefined){ruka=[z.nx,z.ny,z.nr,V,i];continue}
    if(z.zle[i]>0)x+=Math.sin(z.zle[i]*46)*5;
    if(A&&(i===A.i||i===A.j)){const L=SKL*A.n,u=clamp((A.t-SKT1)/L,0,1);
      if(i===A.j){if(!A.ok&&u>0)V=[...V,[SKF[A.c],SKV*A.n*u]]}
      else{ // z ruky nad druhú skúmavku: náklon presne taký, aby hladina siahala po okraj
        const ply=z.a[i].length-(A.ok?0:A.n),W=(A.ok?z.a[i]:z.a[i].slice(0,ply)),zv=A.ok?0:SKV*A.n*(1-u);V=vr(W);if(zv>0)V.push([SKF[A.c],zv]);const dr=A.j>A.i?1:-1,H=V.reduce((s,q)=>s+q[1],0),nak=Math.atan((SKLN-7-H-14)/(SKW/2-4)),e=ease(clamp(A.t/SKT1,0,1))*(1-ease(clamp((A.t-SKT1-L)/SKT2,0,1)));r=dr*nak*e;
        const R0=SKW/2+2,cx=SKX(A.j)-dr*3-dr*R0*Math.cos(nak),cy=SKH-26-R0*Math.sin(nak);{const zac=A.t<SKT1+L;x=lerp(zac?A.x0:SKX(i),cx,e);y=lerp(zac?A.y0:SKH,cy,e);if(zac)r+=A.r0*(1-e)}
        if(u>0&&u<1){const X=SKX(A.j),Y0=SKH-26,Y1=SKD-7-z.a[A.j].length*SKV-SKV*A.n*u,C=SKF[A.c];prud=()=>{const q=Math.min(1,u*9,(1-u)*7),gr=g.createLinearGradient(X-5,0,X+5,0);gr.addColorStop(0,'rgba('+C+',.75)');gr.addColorStop(.45,'rgba(255,255,255,.75)');gr.addColorStop(1,'rgba('+C+',.85)');g.fillStyle=gr;g.beginPath();g.moveTo(X-5*q-dr*3,Y0);g.quadraticCurveTo(X-2.6*q,Y0+24,X-2.4*q,Y1);g.lineTo(X+2.4*q,Y1);g.quadraticCurveTo(X+2.6*q,Y0+24,X+5*q-dr*3,Y0-2);g.fill();g.fillStyle='rgba('+C+',.6)';for(let k=0;k<4;k++){const w=(t*5+k*.25)%1;g.beginPath();g.arc(X+(k-1.5)*7*w,Y1-16*Math.sin(w*Math.PI),2.2*(1-w*.6),0,7);g.fill()}}}
        ruka=[x,y,r,V,i];continue}}
    skumavka(x,y,r,V,ease(D),i);{const q=Math.max(skCista(z.a[i])?.3+.1*Math.sin(t*2+i):0,z.lesk[i],D*.6);if(q>0&&V.length)ziar.push([x,y+SKLN*.55,D>.5?'255,190,90':V[V.length-1][0],q])}
    skHrana(i,400,420);if(y>SKH-12)skHrana(i,492,520);
    if(vidKur(z)&&i===z.kur&&z.sel>=0&&skNes(z)){const yy=SKH-30+6*Math.sin(t*5);svetlo(SKX(i),532,60,'255,205,110',.75);g.fillStyle='#ffd987';g.beginPath();for(const [dx,dy] of [[0,15],[13,-3],[-13,-3]])g.lineTo(SKX(i)+dx,yy+dy);g.closePath();g.fill()}
    if(z.sel<0&&vidKur(z)&&i===z.kur||z.rada&&z.rada.m.includes(i)){const rd=z.rada&&z.rada.m.includes(i),k=rd?(z.rada.m[0]===i?0:.5):0;svetlo(SKX(i),532,60,'255,205,110',rd?.6+.4*Math.sin((t+k)*6):.55);
      if(rd){const s=z.rada.m[0]===i,yy=SKH-34+7*Math.sin(t*5);g.fillStyle='#ffd987';g.beginPath();for(const [dx,dy] of s?[[0,-14],[12,2],[-12,2]]:[[0,14],[12,-2],[-12,-2]])g.lineTo(SKX(i)+dx,yy+dy);g.closePath();g.fill()}}}
  if(ziar.length){g.save();g.globalCompositeOperation='lighter';for(const [x,y,c,q] of ziar)svetlo(x,y,130,c,q*.55);g.restore()} // žiara čistých tinktúr aj cez stojan
  if(prud)prud();if(ruka)skumavka(...ruka.slice(0,4),0,ruka[4]); // skúmavka v ruke je pred ostatnými
  // hotovo: z tinktúr stúpajú zlaté iskry a spoja sa
  if(D>0)for(let k=0;k<46;k++){const u=(z.done*.55+k*.137)%1,x0=SKX(k%5*1.5),X=lerp(x0,640,u*u)+14*Math.sin(t*3+k),Y=lerp(300,120,u);svetlo(X,Y,7+k%3*4,'255,215,130',D*Math.sin(u*Math.PI)*.9)}
  if(D>0){g.save();g.globalCompositeOperation='lighter';svetlo(640,330,480,'255,180,80',.34*D);g.restore()}
  if(D>0)svetlo(640,120,150,'255,200,110',D*(.55+.15*Math.sin(t*4)));
  g.restore();
  g.textAlign='center';if(!z.done){const k=Math.min(UI,1.15);SKG.forEach(([s0,n],i)=>{const s=window.LUMIPAD?(LUMIPAD==='A'?['Y','LB','RB']:['△','L1','R1'])[i]:s0,x=skGx(i),vy=i<2&&!z.h.length;g.save();g.globalAlpha=a*(vy?.4:1);g.translate(x,VH-40);g.scale(k,k);g.fillStyle='rgba(10,8,20,.78)';g.beginPath();g.roundRect(-84,-23,168,46,23);g.fill();g.strokeStyle='rgba(201,167,101,.55)';g.lineWidth=1.5;g.stroke();g.fillStyle='#ffd987';g.font='700 24px "EB Garamond",serif';g.fillText(s,-56,8);g.fillStyle='#f3e9d2';g.font='600 20px "EB Garamond",serif';g.fillText(n,16,7);g.restore()});
    const T='Lekárnikove tinktúry sa pomiešali. Oddeľ ich.';g.save();g.globalAlpha=a*clamp(z.tah?0:12-t,0,1);g.translate(VW/2,46);g.scale(k,k);g.font='600 23px "EB Garamond",serif';const w=g.measureText(T).width+44;g.fillStyle='rgba(10,8,22,.78)';g.beginPath();g.roundRect(-w/2,-23,w,44,22);g.fill();g.fillStyle='#f3e9d2';g.fillText(T,0,7);g.restore();
    g.fillStyle='rgba(10,8,20,.7)';g.beginPath();g.arc(46,46,26,0,7);g.fill();g.fillStyle='#f3e9d2';g.font='600 26px "EB Garamond",serif';g.fillText('✕',46,55)}
  else{const T=olejText(z.olej);g.save();g.globalAlpha=a*clamp((z.done-.8)*3,0,1);g.font='700 26px "EB Garamond",serif';const w=g.measureText(T).width+84;g.fillStyle='rgba(10,8,20,.82)';g.beginPath();g.roundRect(VW/2-w/2,VH-68,w,54,27);g.fill();vec('lampa',VW/2-w/2+34,VH-20,44);g.fillStyle='#ffdf9a';g.fillText(T,VW/2+22,VH-33);g.restore()}
  g.restore()}
// v dielni: tinktúry na stole sa jemne lesknú, kým ich Tor neoddelí
function drawStolLesk(){if(S.elix||PAC.got)return;const t=S.t;g.save();g.globalCompositeOperation='lighter';[[1053,480],[1099,482],[916,424],[694,532]].forEach(([x,y],i)=>svetlo(x,y,46,SKF[i],.16+.14*Math.sin(t*1.8+i*1.5)));g.restore()}
