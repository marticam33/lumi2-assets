// ===== UČITEĽ PRÍRODOPISU: chodí po schodoch, zle vidí, dobre počuje =====
const U={on:0,f:3,x:1300,y:560,dir:1,st:'chod',wd:0,tf:2,tx:1000,an:0,tr:null,ot:0,od:1};
const uMin=f=>f===0?1470:f===3?1110:540,uMax=f=>f===0?(S.q.mre?2700:1780):f===3?(S.q.lav?(S.q.vez?3250:2780):2350):3300;
const BODY=[[1,680],[1,1330],[1,2250],[1,3080],[2,700],[2,1350],[2,2300],[2,3060],[3,1250],[3,2300],[0,1650]];
function ciel(prec){const L=BODY.filter(b=>prec?b[0]!==U.f:b[0]!==U.f||Math.abs(b[1]-U.x)>400),n=L.filter(b=>b[0]===S.p.f),z=Math.random()<.35&&n.length?n:L,b=z[Math.random()*z.length|0];U.tf=b[0];U.tx=b[1]}
function vidi(){const p=S.p;if(p.hide||p.tr||p.pad||S.death||S.safeT>0||S.cut||S.ruka||S.aim||S.mini||S.act&&S.act.tajne||p.vyl&&S.t-p.vyl<1.2||p.f!==U.f||U.tr)return false;const d=p.x-U.x,a=Math.abs(d);return a<170||a<650&&Math.sign(d)===U.dir}
function updUcitel(dt){if(!U.on||S.cut||S.mini||S.q.zvon)return;const p=S.p;U.mv=false;U.sluch=Math.max(0,(U.sluch||0)-dt*.35);const od=U.dir;
  if(U.st==='chyti'){U.ch+=dt;if(U.ch>2.6){U.st='chod';ciel()}return}
  if(U.st!=='honi'&&vidi()){U.st='honi';U.zp=.45;U.los=0;sfx('ucitel-aha',.75);raz('honi','Myslí si, že som jeho učebná kostra!',3)}
  if(U.st==='honi'){if(U.zp>0){U.zp-=dt;U.dir=Math.sign(p.x-U.x)||U.dir;return}const v=vidi()||p.f===U.f&&!p.tr&&!U.tr&&!p.hide&&Math.abs(p.x-U.x)<1000||p.tr&&(p.tr.L.a===U.f||p.tr.L.b===U.f)||p.f!==U.f&&!p.hide&&U.los<3;if(v){U.los=p.f===U.f&&!p.tr?0:U.los+dt;U.vf=p.f;U.vx=p.x}else U.los+=dt;
    if(p.hide){if(p.videl&&p.hide.f===U.f){if(chod(U,U.f,p.hide.x-U.dir*110,330,dt)||Math.abs(U.x-p.hide.x)<118){p.hide=null;p.videl=0;p.y=FL[p.f].y;zomri('hak')}return}U.st='pozri';U.typ='';U.tf=p.hide.f;U.tx=clamp(p.hide.x+(Math.random()<.5?-1:1)*170,uMin(U.f),uMax(U.f));U.an=0;return}
    if(U.los>4.2){U.st='chod';ciel();return}
    if(p.f===U.f&&!p.tr&&!U.tr&&Math.abs(p.x-U.x)<112&&p.jh<70&&!(p.vyl&&S.t-p.vyl<1.2)&&!p.pad&&!S.act&&!S.ruka&&!S.aim){U.dir=Math.sign(p.x-U.x)||U.dir;zomri('hak');return}
    if(p.f===4||p.f===0&&p.x<1420){U.los+=dt*2;return}chod(U,U.vf??p.f,clamp(U.vx??p.x,uMin(U.vf??p.f),uMax(U.vf??p.f)),U.tr?270:330,dt);return}
  // ide sa pozrieť za hlukom alebo za štekotom
  if(U.st==='pozri'){if(!U.an){if(chod(U,U.tf,U.tx,U.typ==='pes'?260:240,dt)){const h=S.p.hide,st=h&&h.stoj&&h.f===U.f&&Math.abs(h.x-U.x)<420;if(st&&Math.abs(h.x-U.x)>100){U.tx=h.x-Math.sign(h.x-U.x)*95;return}U.an=st?'spokojny':U.typ==='pes'&&FI.f===U.f?'pes':'hlada';U.at=0;U.ticho=0;if(st)U.dir=Math.sign(h.x-U.x)||1;if(U.an==='pes'){U.dir=Math.sign(FI.x-U.x)||1;FI.st='za';sfx('ucitel-aha',.4,.85)}}}
    else{U.at+=dt;const L=U.an==='hlada'?2.6:U.an==='pes'?3:2.6;if(U.at>L){if(U.an==='spokojny')U.poz=S.t+25,raz('stoj','Funguje to! Stačí sa ani nepohnúť.',3.2);U.an=0;U.st='chod';ciel(1)}}return}
  if(U.st==='stoji'){U.at+=dt;if(U.at>U.dl){U.st='chod';ciel()}return}
  // pokojná obchôdzka
  {const h=p.hide;if(h&&h.stoj&&h.f===U.f&&!U.tr&&Math.abs(h.x-U.x)<330&&S.t>(U.poz||0)){hluk(U.f,h.x-Math.sign(h.x-U.x)*95,9999);U.typ='';return}}
  if(chod(U,U.tf,clamp(U.tx,uMin(U.tf),uMax(U.tf)),150,dt)){U.st='stoji';U.at=0;U.dl=rnd(1.6,3.2);U.po=Math.random()<.6?'pocuva':'hlada'}
  if(U.dir!==od&&!U.tr)U.ot=.5;if(U.ot>0)U.ot-=dt}
function drawUcitel(back){if(!U.on||S.q.zvon>1)return;if(back!==!!U.tr)return;const fl=U.dir<0;let a='pocuva',i=0;if(S.cut&&S.cut.uc)[a,i]=S.cut.uc;else if(U.st==='chyti'){a='chyti';i=U.ch*11}else if(U.st==='honi'){a=U.zp>0?'pocuva':'nahana';i=U.zp>0?0:cyk(U.wd,430,16)}else if(U.an){a=U.an;i=U.at/2.6*(N('ucitel',a)-1)}else if(U.st==='stoji'){a=U.po||'pocuva';i=Math.min(1,U.at/U.dl*1.3)*(N('ucitel',a)-1)}else if(U.mv){a='chodi';i=cyk(U.wd,215,24)}
  g.save();if(U.tr&&U.tr.clip){g.beginPath();g.rect(0,0,W,U.tr.L.gap[0]);g.rect(0,U.tr.L.gap[1],W,H);g.clip()}else tien(U.x,U.y+2,90);
  if(U.ot>0&&!U.tr&&U.st==='chod')lit('ucitel','otocka',fl?(1-U.ot/.5)*11.9:U.ot/.5*11.9,U.x,U.y+5,false);else lit('ucitel',a,i,U.x,U.y+5,fl);
  g.restore();if(U.st==='pozri'&&!U.an||U.st==='honi'&&U.zp>0){g.save();g.font='700 74px "EB Garamond",serif';g.textAlign='center';g.fillStyle=U.st==='honi'?'#ffb35c':'#f3e9d2';g.shadowColor='#000';g.shadowBlur=14;g.fillText(U.st==='honi'?'!':'?',U.x,U.y-405+Math.sin(S.t*6)*5);g.restore()}}
// ===== FIFO: beží za Torom, prinesie ruku, šteká, hrabe a ťahá lano =====
const FI={f:4,x:-60,y:1545,dir:1,wd:0,tr:null,st:'za',an:'sedi',t:0,hv:0};
function updFifo(dt){const p=S.p;FI.mv=false;FI.t+=dt;FI.hv=Math.max(0,FI.hv-dt);const L=FI.uloha;
  if(L){if(L.krok(dt))FI.uloha=null;return}
  if(FI.st==='steka'){FI.an='steka';if((FI.sk=(FI.sk||0)+dt)>.75){FI.sk=0;sfx('bark',.45,rnd(1,1.15))}if(FI.t>2.6)FI.st='caka';return}
  if(FI.st==='caka'){FI.an='sedi';if(FI.t>9||Math.abs(p.x-FI.x)<160&&p.f===FI.f)FI.st='za';return}
  if(FI.st==='odbehne'){FI.an='beh';if(chod(FI,FI.f,FI.cx,470,dt)){FI.st='steka';FI.t=0;hluk(FI.f,FI.x-FI.dir*130,9999,'pes')}return}
  // pri rebríku a v šachte Tora dobehne inou cestou, preto sa pri ňom zjaví až mimo obrazu
  const f=p.tr?(p.tr.L.sach||p.tr.L.reb?FI.f:p.tr.hore?p.tr.L.b:p.tr.L.a):p.f;if(p.pad||p.f===4&&FI.f!==4){return}
  if(FI.f!==4&&f===4||FI.f===4&&f!==4){if(!p.tr){FI.f=p.f;FI.x=p.x-p.face*110;FI.y=FL[p.f].y;FI.tr=null}return}
  const d=p.x-FI.x,ad=Math.abs(d);if(FI.tr||f!==FI.f){FI.an='beh';chod(FI,f,p.x,450,dt);return}
  if(ad>170||FI.go&&ad>105){FI.go=1;FI.an='beh';const v=clamp(ad*2.2,170,460);let x=p.x-Math.sign(d)*95;if(FI.f===3&&!S.q.lav)x=Math.min(x,2370);if(Math.abs(x-FI.x)<4){FI.go=0;FI.an='sedi';return}chod(FI,f,x,v,dt);return}FI.go=0;FI.an='sedi';if(ad>25)FI.dir=Math.sign(d)}
function drawFifo(back){if(FI.skry||back!==!!FI.tr)return;let i=0;const a=FI.an;if(a==='beh')i=cyk(FI.wd,205,N('fifo','beh'));else if(a==='ruka')i=cyk(FI.wd,400,16);else if(a==='sedi'){const n=N('fifo','sedi'),v=FI.t*7%(2*n-2);i=v<n?v:2*n-2-v}else i=FI.t*(a==='steka'?14:12)%N('fifo',a);
  g.save();if(FI.tr&&FI.tr.clip&&FI.tr.L.gap[1]){g.beginPath();g.rect(0,0,W,FI.tr.L.gap[0]);g.rect(0,FI.tr.L.gap[1],W,H);g.clip()}else tien(FI.x,FI.y+2,46);
  if(FI.lano){g.strokeStyle='#a87b3c';g.lineWidth=6;g.beginPath();g.moveTo(FI.x+FI.dir*52,FI.y-60);g.lineTo(2058,1800);g.stroke();g.strokeStyle='rgba(60,36,12,.55)';g.lineWidth=2;g.setLineDash([5,5]);g.stroke();g.setLineDash([])}
  lit('fifo',a,i,FI.x,FI.y+4,FI.dir<0,FI.f===0&&FI.x<1420?.9:1);g.restore()}
function labka(){if(!volny()||!S.q.dole||FI.uloha||FI.st!=='za'||FI.f!==S.p.f||FI.tr||S.ruka)return;if(FI.hv>0){say('Fifo si ešte oddýchne.',1.6);return}const p=S.p,f=FI.f,s=U.on&&U.f===f?Math.sign(p.x-U.x)||1:p.face,a=f===0?(p.x<1420?300:1480):xMin(f)+60,b=f===0?(S.q.mre||p.x>MRE?2750:1790):f===3?(S.q.lav?2780:2340):xMax(f)-60;let x=p.x+s*820;if(x<a||x>b)x=p.x-s*820;FI.cx=clamp(x,a,b);FI.st='odbehne';FI.t=0;FI.hv=14;raz('hav','Fifo, odlákaj ho!',2)}
