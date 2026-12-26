// ===== BÚRKA: od začiatku stojí v skleníku v kocke ľadu. Tor ju zohreje lampášom, potom ide s ním, vrčí na paniu a hľadá ohnivý koreň =====
const BX=2700,BY=477,B={st:'lad',f:3,x:BX,y:BY,fl:true,an:'ozije',t0:0,oz:0,dr:0,al:1,cesta:null,kt:0,vr:0};
const bAn=a=>{if(B.an!==a){B.an=a;B.t0=S.t}},hav=(v=.5)=>sfx('burka',v,.95+Math.random()*.12);
function zohrej(){if(!lit(4)&&!lit(PEC)){actAt(BX-98,false,[{ks:sn('hreje',1,2,3,4),d:.6},{ks:sn('hreje',5),d:.8},{ks:sn('hreje',18,19,20),d:.4}],()=>say('Búrka! Celá zamrznutá… Sama iskierka z lampáša na taký mráz nestačí.',4.5));return}
  sfx('memory',.3);actAt(BX-98,false,[{ks:sn('hreje',...rad(1,6)),d:.9},{ks:sn('hreje',...rad(7,14)),fps:7,d:3.2,tick:u=>{B.oz=u*.4},on:()=>sfx('ice',.3,.8)},{ks:sn('hreje',...rad(15,20)),d:.9,tick:u=>{B.oz=.4+u*.28}},{ks:sn('stoji',1),d:1.2,on:()=>hav(),tick:u=>{B.oz=.68+u*.32}}],volna)}
function volna(){B.st='volna';B.f=3;B.y=FY(3);B.oz=1;B.kt=S.t+2.2;bAn('sedi');B.nova=1}
// cesty medzi poschodiami: po schodoch s Torom, inak skratkou cez brečtan a dieru v ľavom múre
const DX=[985,925,925,925];
function bCesta(k){const a=B.f,y0=FY(a),y1=FY(k),c=[],w=(A,Z,v,an,o={})=>c.push({A,Z,v,an,...o});
  if(a+k===3&&a!==0&&k!==0){if(k===2){w([B.x,y0],[2030,y0],430,'beh');w([2030,y0],SA,300,'beh');w(SA,SB,300,'beh');w(SB,SC,330,'beh',{clip:'strop'});w([1610,1132],[1610,1004],300,'beh',{clip:'nic',f:2});w([1610,1004],[1745,y1],300,'beh',{clip:'dvere'})}
    else{w([B.x,y0],[1745,y0],430,'beh');w([1745,y0],[1610,1004],300,'beh',{clip:'dvere'});w([1706,1004],[1706,1132],300,'beh',{clip:'nic',f:1});w(SC,SB,330,'beh',{clip:'strop'});w(SB,SA,300,'beh');w(SA,[2030,y1],300,'beh')}}
  else{const D=q=>q?[850,FY(q)-6]:[868,2008],s=q=>q?{mizne:1}:{clip:'tunel',mizne:1};w([B.x,y0],[DX[a],y0],430,'beh');w([DX[a],y0],D(a),120,'lezie',s(a));w([850,0],[850+Math.abs(a-k)*260,0],420,'lezie',{clip:'nic',f:k});w(D(k),[DX[k],y1],120,'lezie',s(k))}
  B.cesta=c;B.i=0;B.u=0}
function bKrok(dt){let q=B.cesta[B.i];if(!B.u&&q.f!=null)B.f=q.f;const D=Math.max(1,Math.hypot(q.Z[0]-q.A[0],q.Z[1]-q.A[1]));B.u=Math.min(1,B.u+q.v*dt/D);B.x=lerp(q.A[0],q.Z[0],B.u);B.y=lerp(q.A[1],q.Z[1],B.u);B.dr+=q.v*dt;if(Math.abs(q.Z[0]-q.A[0])>4)B.fl=q.Z[0]<q.A[0];
  B.clip=q.clip;B.al=q.mizne&&!q.clip?clamp((B.x-852)/46,0,1):1;bAn(B.nes&&q.an==='beh'?'nesie':q.an);if(B.u>=1){B.i++;B.u=0;if(B.i>=B.cesta.length){B.cesta=null;B.clip=null;B.al=1;B.y=FY(B.f)}}}
function bBez(x,dt,v){const d=x-B.x;if(Math.abs(d)<6)return true;B.fl=d<0;const s=Math.min(Math.abs(d),v*dt);B.x+=Math.sign(d)*s;B.dr+=s;bAn(B.nes?'nesie':'beh');return false}
function updBurka(dt){const p=S.p;
  if(B.st==='lad'){if(!S.act)B.oz=0;if(lit(PEC)&&!S.act&&!(S.show>0)&&warmAt(3,BX)>.9){B.st='sama';B.oz=0}return}// keď hreje celý dom, ľad povolí aj sám
  if(B.st==='sama'){B.oz+=dt/3;if(B.oz>=1){hav();volna()}return}
  if(B.cesta){bKrok(dt);return}B.y=FY(B.f);
  const kom=p.f===KOM,tf=kom?0:pFloor(),na=p.mode==='walk'&&!(S.act&&S.act.cur&&S.act.cur.clip),px=kom?1080:p.x;
  if(tf!==B.f&&na){B.hr=0;bCesta(tf);return}
  // ohnivý koreň: vyhrabe ho v záhone a prinesie Torovi
  if(B.f===3&&tf===3&&!S.koren&&!B.nes&&S.t>B.kt&&!lit(PEC)){const X=1292;if(!B.hr&&!bBez(X,dt,400))return;if(!B.hr){B.hr=.01;B.fl=true;bAn('hrabe')}B.hr+=dt;if(Math.random()<dt*16)S.fog.push({x:X-46,y:FY(3)-34,vx:40+Math.random()*90,vy:-120-Math.random()*90,r:4+Math.random()*5,t:0,l:.7,c:3});if(Math.floor(B.hr*3)!==Math.floor((B.hr-dt)*3))sfx('s-step',.14,1.5);if(B.hr>2.8){B.hr=0;B.nes=1;sfx('shard',.3,.7)}return}B.hr=0;
  const d=px-B.x,ad=Math.abs(d);if(B.nova&&ad<260){B.nova=0;hav(.35);say('Búrka! Moja malá Búrka, si späť!',4)}if(B.nes&&ad<96&&tf===B.f&&!S.act&&!p.hide){B.nes=0;S.koren=1;B.kt=S.t+70;S.kz2=S.t;hav(.4);say('Ohnivý koreň! Ten hreje aj cez rukavicu… Pani sa bude hnevať.',4.5);return}
  // zacíti ju skôr než Tor a pozerá sa tam, odkiaľ príde
  const zla=P.st==='warn'||P.a>.3&&P.f===B.f&&P.st!=='odchod'&&P.st!=='koniec';if(zla&&ad<330){B.fl=P.x<B.x;bAn('vrci');B.vr-=dt;if(B.vr<0){B.vr=2.8;sfx('burka-vrci',.5)}return}
  if(ad>170||B.go&&ad>92){B.go=1;bBez(px-Math.sign(d)*80,dt,clamp(ad*2.3,190,430));return}B.go=0;if(!p.mv&&!p.hide&&ad<70&&!B.uh){B.uh=px+(d>0?-1:1)*96;if(B.uh<FL[B.f].x0)B.uh=px+96}if(B.uh){if(!bBez(B.uh,dt,190)&&Math.abs(B.uh-px)<140)return;B.uh=0}
  if(B.an!=='sadne'&&B.an!=='sedi'){B.fl=d<0;bAn('sadne')}else if(B.an==='sadne'&&S.t-B.t0>.5)bAn('sedi')}
function drawBurka(){if(ROOM())return;const t=S.t-B.t0,N=kolko('burka',B.an);let i=0;
  if(B.st!=='volna')i=clamp(B.oz,0,1)*19.99;else if(B.an==='beh')i=krokF(B.dr,215,24);else if(B.an==='nesie')i=krokF(B.dr,175,16);else if(B.an==='lezie')i=krokF(B.dr,110,16);else if(B.an==='sedi'){const v=t*7%(2*N-2);i=v<N?v:2*N-2-v}else if(B.an==='sadne')i=t*18;else i=t*12%N;
  const ice=B.st!=='volna'&&B.oz<.3;if(!B.clip&&B.al>.9)shadow(B.x,B.y+1,ice?84:48,.55);
  g.save();if(B.clip){g.beginPath();CLIP[B.clip]();g.clip()}g.globalAlpha*=B.al;pohLit('burka',B.st==='volna'?B.an:'ozije',i,B.x,B.y+3,B.fl);g.restore();if(B.clip==='strop')front(RAIL);
  if(ice){const u=Math.max(0,Math.sin(S.t*1.3))**10*.5;if(u>.02){const gr=g.createRadialGradient(B.x-26,B.y-104,0,B.x-26,B.y-104,46);gr.addColorStop(0,'rgba(210,230,255,'+u+')');gr.addColorStop(1,'rgba(170,205,255,0)');g.save();g.globalCompositeOperation='lighter';g.fillStyle=gr;g.fillRect(B.x-72,B.y-150,92,92);g.restore()}}
  if(!B.clip)for(const q of PIL)if(q.f===B.f&&Math.abs(q.x-B.x)<110)front(q.P)}
// ohnivý koreň v lampáši: plameň vyšľahne a pani cúvne
const korenF=(x,y,k,a)=>{g.save();g.globalAlpha=a;g.translate(x,y);pohyb(g,'burka','koren',0,k);g.restore()};
function pouziKoren(){const p=S.p,fl=P.x<p.x;P.wait=1.2;p.face=fl?-1:1;actAt(p.x,fl,[{ks:sn('zapali',...rad(15,20)),d:.36,end:()=>{S.koren=0;S.kf=.01;S.pulse=1.6;P.st='zasah';P.t=0;P.dir=fl?1:-1;pose('ohen');sfx('pec-zapalenie',.7,1.2);sfx('pani-krik',.45,1.15);hav(.4);if(!S.seen.kor){S.seen.kor=1;say('Oheň! Toho sa bojí!',3)}}},{ks:sn('zapali',20),d:1,tick:u=>{S.kf=u;S.pulse=1.6*(1-u*.6)}},{ks:sn('zapali',18,16,14),d:.35,on:()=>{S.kf=0}}],()=>{})}
function drawKoren(){const c=S.act&&S.act.cur;if(!(S.kf>0)||!c)return;const f=c.fl?-1:1,x=c.x+f*50,y=c.y-150,a=Math.sin(Math.PI*Math.min(1,S.kf*.92+.08)),r=250*a+40,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,190,90,'+.75*a+')');gr.addColorStop(.4,'rgba(255,120,40,'+.28*a+')');gr.addColorStop(1,'rgba(255,90,20,0)');g.save();g.globalCompositeOperation='lighter';g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);korenF(x,y-20-S.kf*46,.22+.08*a,a);g.restore()}
// bylinkový čaj v kotli na ohni vráti jednu sviečku
const cajOk=p=>p.f===1&&lit(2)&&S.lives<3&&S.t>(S.cajT||0)&&Math.abs(p.x-1270)<80;
function caj(){actAt(1215,false,[{ks:sn('miesa',...rad(1,6)),d:1.2},{ks:sn('miesa',7,8,9,11,12,13,14,15,17,18,19,20),d:2.3,on:()=>sfx('s-place',.2,1.4),tick:u=>{if(Math.random()<.3)S.fog.push({x:1270+(Math.random()-.5)*60,y:1390,vx:(Math.random()-.5)*14,vy:-40-Math.random()*26,r:14+Math.random()*20,t:0,l:1.3,c:1})}},{ks:sn('stoji',1),d:.4}],()=>{S.lives=Math.min(3,S.lives+1);S.cajT=S.t+90;S.pulse=1;sfx('secret',.35);say('Čaj z byliniek hreje až v prstoch.',3.5)})}
