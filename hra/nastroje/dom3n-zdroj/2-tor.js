// ===== nábytok a úkryty. y = spodná hrana pri zadnej stene, top = odkiaľ trčí Torova hlava =====
const NAB=[{k:'kabaty',f:1,x:820,y:1444,w:260,h:1,vis:1,hx:6,n:'medzi kabáty'},{k:'straty',f:1,x:1210,y:1444,w:150,h:1,n:'do debny'},{k:'lopty',f:1,x:2330,y:1444,w:190,h:1,n:'medzi lopty'},{k:'zinenky',f:1,x:3118,y:1444,w:230,h:1,hx:-56,n:'za žinenky'},
 {k:'katedra',f:2,x:610,y:996,w:240,h:1,n:'za katedru'},{k:'lavica',f:2,x:1080,y:996,w:125},{k:'lavica',f:2,x:1225,y:996,w:125},{k:'lavica-ela',f:2,x:1370,y:996,w:125},{k:'stojan',f:2,x:2790,y:996,w:90,h:1,stoj:1,n:'na stojan'},{k:'medved',f:2,x:3020,y:996,w:195,h:1,bok:-74,n:'za medveďa'},
 {k:'riaditel-stol',f:3,x:1420,y:534,w:250,h:1,hx:60,n:'za stôl'},{k:'zvon-maly',f:3,x:2975,y:536,w:126,h:1,n:'za starý zvon',tv:34},{k:'uhlie',f:0,x:2300,y:1922,w:220,h:1,n:'za vozík',tv:66,cy:62}];
for(const n of NAB){const q=ATL.veci[n.k][0];n.vh=q[3];n.top=n.y-q[3]+(n.tv||0)}
const vysk=216;
function schovaj(n){const p=S.p;p.videl=U.on&&U.st==='honi'&&U.f===p.f&&Math.abs(U.x-p.x)<(n.stoj?150:260);p.hide=n;p.hk=0;p.hx0=p.x;p.vx=0;p.mv=false;sfx('s-place',.25,1.4)}
function vylez(){const p=S.p;p.von=1;p.hk=Math.min(1,p.hk)}
// ===== zvuk krokov: beh štrká, zakrádanie nie =====
function hluk(f,x,r,typ){if(!U.on||S.cut||U.st==='honi'||U.st==='chyti'||S.q.zvon)return;if(r<3000&&(U.f!==f||Math.abs(U.x-x)>r))return;U.st='pozri';U.typ=typ||'';U.tf=f;U.tx=clamp(x,uMin(f),uMax(f));U.an=0;U.ticho=1}
// ===== pohyb Tora =====
const volny=()=>!S.act&&!S.death&&!S.cut&&!S.aim&&!S.mini&&!(S.flash>0);
function near(){const p=S.p;if(!volny()||p.tr||p.jh||p.hide||p.pad||p.kopa>0||S.ruka)return null;const q=S.q,x=p.x,f=p.f,bl=(a,r)=>Math.abs(x-a)<r,nebez=U.on&&(U.st==='honi'||U.st==='pozri')&&U.f===f;
  const skr=()=>{if(S.nes)return null;let b=null;for(const n of NAB)if(n.h&&n.f===f&&bl(n.x,Math.max(56,n.w*.42))&&(!b||Math.abs(n.x-x)<Math.abs(b.x-x)))b=n;return b&&{lab:'▼ schovať sa '+b.n,D:()=>schovaj(b)}};
  if(nebez){const s=skr();if(s)return s}const u=uloha(x,f,bl);if(u)return u;
  if(!S.nes){for(const L of Object.values(SCH)){if(L.sach)continue;const A=L.pts[0],B=L.pts[L.pts.length-1];if(L.a===f&&bl(A[0],62))return {lab:L.reb?'▲ vyliezť hore':'▲ hore schodmi',U:()=>start(p,L,true)};if(L.b===f&&bl(B[0],62))return {lab:L.reb?'▼ zliezť dole':'▼ dole schodmi',D:()=>start(p,L,false)}}}
  else for(const L of [SCH.k,SCH.t,SCH.p,SCH.r])if(L.a===f&&bl(L.pts[0][0],50)||L.b===f&&bl(L.pts[L.pts.length-1][0],50)){raz('tazke','Srdce je na schody príliš ťažké. Čo ten výťah?',4);}
  return skr()}
const vPlaz=p=>p.f===0&&p.x<1420;
function updTor(dt){const p=S.p,q=S.q;p.mv=false;
  if(p.pad){p.pad.v+=1900*dt;p.y+=p.pad.v*dt;if(p.y>=FL[2].y){p.y=FL[2].y;p.f=2;p.pad=null;p.kopa=1.5;sfx('rattle',.6);sfx('s-land',.5);hluk(2,p.x,9999)}return}
  if(p.kopa>0){p.kopa-=dt;return}
  if(p.hide){if(p.von){p.hk-=dt/.28;if(p.hk<=0){p.hide=null;p.von=0;p.vyl=S.t}return}p.hk=Math.min(1,p.hk+dt/.32);if(p.hk>=1&&(pressed.D||pressed.U||pressed.L||pressed.R))vylez();return}
  const ax=(keys.R?1:0)-(keys.L?1:0);
  if(p.tr){const L=p.tr.L,h=p.tr.hore,d=(keys.U?1:0)-(keys.D?1:0),dir=d?(d>0)===h?1:-1:0,v=L.reb?300:360;if(dir){p.mv=true;p.wd+=v*dt;krokTr(p,dir*v*dt);if(p.tr&&p.tr.sm)p.face=p.tr.sm*dir;else if(!p.tr)p.wd=0}return}
  const n=near();if(n){if(pressed.D&&n.D){n.D();return}if(pressed.U&&n.U&&!pressed.J&&!ax){n.U();return}}
  if(S.nes&&pressed.D){poloz();return}
  const plaz=vPlaz(p),tich=!S.nes&&!plaz&&keys.D&&ax;p.tich=tich;
  if(pressed.U&&!p.jh&&!S.nes&&!plaz){p.jv=570;p.jh=.01;sfx('s-jump',.3);p.sk=Math.abs(p.vx)>120}
  const V=plaz?190:S.nes?175:tich?150:385,tv=ax*V;if(ax)p.face=ax;p.vx+=clamp(tv-p.vx,-dt*V/.1,dt*V/.1);if(Math.abs(p.vx)>20){p.mv=true;const o=p.wd,ox=p.x;let x=p.x+p.vx*dt;
    x=clamp(x,xMin(p.f),xMax(p.f));if(p.f===0&&!q.mre){if(ox<MRE)x=Math.min(x,MRE-46)}if(p.f===3&&!q.vez&&ox<VEZ)x=Math.min(x,VEZ-60);if(x===ox&&ax){p.vx=0;p.mv=false}p.x=x;p.wd+=Math.abs(x-ox);
    if(!p.jh&&Math.floor(o/125)!==Math.floor(p.wd/125)&&!tich){const beh=!plaz&&!S.nes;sfx(beh?'kosti':'s-step',beh?.16:.2,rnd(.92,1.1));if(beh&&U.on&&U.f===p.f&&!p.tr){const d=Math.abs(U.x-p.x);if(d<720){U.sluch=(U.sluch||0)+.3;if(U.sluch>1.2){U.sluch=0;raz('kosti','Kosti mi štrkajú. S ▼ a šípkou sa budem zakrádať.',4.5);hluk(p.f,p.x,900)}}}}}
  if(p.jh){p.jv-=1700*dt;p.jh=Math.max(0,p.jh+p.jv*dt);if(!p.jh){p.jv=0;sfx('s-land',.3)}}
  p.y=FL[p.f].y;if(p.f===3&&!q.lav&&!p.jh&&p.x>DIERA[0]&&p.x<DIERA[1]){if(S.nes){S.nes=0;q.srd={f:3,x:2340}}p.pad={v:60};p.vx=0;sfx('s-crash',.4);say('Uáá!',1.2)}}
// ===== kreslenie Tora =====
const cyk=(d,c,n)=>((d/c*n)%n+n)%n;
function drawTor(back){const p=S.p,c=S.act&&S.act.cur;if(S.flash>.7)return;if(S.death){if(!back)drawSmrt();return}
  const bl=S.safeT>0&&S.flash<=0?.8+.2*Math.cos(S.safeT*7):1;if(S.flash>0)g.globalAlpha=0;
  if(p.hide){if(back)drawSkryty();return}if(back!==!!p.tr)return;
  if(c){tien(c.x,c.y+2,56);lit('tor',c.a,c.i,c.x,c.y+3-(c.dy||0),c.fl);return}
  if(p.kopa>0){tien(p.x,p.y+2,60);const u=1.5-p.kopa;lit('tor',u>1.05?'zdvihne':'rozpad',u>1.05?lerp(9,1,(u-1.05)/.45):u<.12?2:3,p.x,p.y+4,p.face<0);return}
  if(p.pad){lit('tor','rozpad',1,p.x,p.y,p.face<0);return}
  if(p.tr){const T=p.tr;g.save();if(T.clip&&T.L.gap[1]){g.beginPath();g.rect(0,0,W,T.L.gap[0]);g.rect(0,T.L.gap[1],W,H);g.clip()}if(T.L.reb)lit('tor','rebrik',p.wd/42%6,p.x,p.y+4,false);else lit('tor',p.mv?'chodza':'stojan',p.mv?cyk(p.wd,200,24):0,p.x,p.y+4,p.face<0);g.restore();return}
  const fl=p.face<0;tien(p.x,p.y+2,56*(1-Math.min(.5,p.jh/300)));let a='stojan',i=0,k=1;
  if(vPlaz(p)){a='plazi';i=cyk(p.wd,130,16);k=.86}else if(S.nes){a='nesie-tazke'in ATL.tor?'nesie-tazke':'nesie';i=cyk(p.wd,120,16)}else if(p.jh){const u=clamp((570-p.jv)/1140,0,.999);a=p.sk?'beh':'hak';i=p.sk?4+u*5:1}else if(p.mv){if(p.tich){a='tichy';i=cyk(p.wd,130,16)}else{const b=Math.abs(p.vx)>230;a=b?'beh':'chodza';i=b?cyk(p.wd,270,16):cyk(p.wd,200,24)}}
  if(S.ruka&&!p.mv&&!p.jh){a='hod';i=15}
  const dy=a==='stojan'?Math.sin(S.t*1.8)*1.2:0;lit('tor',a,i,p.x,p.y+4-p.jh+dy*.5,fl,k,0,bl)}
function drawSkryty(){const p=S.p,n=p.hide,e=ease(clamp(p.hk,0,1)),y0=FL[n.f].y,hx=n.x+(n.hx||0)+(n.bok||0);
  if(n.stoj){const y=lerp(y0,n.y-14,e);lit('tor','stojan',p.hk<1?p.hk*8:S.t%6<.18?9:8,lerp(p.hx0,n.x,e),y,false);return}
  const vk=(S.t%7)<2?Math.sin((S.t%7)/2*Math.PI)*12:0,y=n.vis?lerp(y0,n.y-14,e):n.bok?lerp(y0,n.y,e):lerp(y0,n.top-30+vysk,e)-vk;
  g.save();g.beginPath();g.rect(0,0,W,n.y-(e>.9?n.cy||0:0));g.clip();if(e<.5){g.restore();g.save()}lit('tor',p.hk<1?'chodza':'stojan',p.hk<1?p.hk*20:0,lerp(p.hx0,hx,e)+(n.bok?-vk*.8:0),y,n.bok<0,1,.28*e);g.restore()}
// ===== smrť: vždy sa rozplynie na hviezdičky =====
function zomri(typ){if(S.death||S.safeT>0||S.flash>0||S.cut||S.q.zvon)return;if(S.nes)poloz();S.death={typ,t:0};S.act=null;S.aim=null;if(S.ruka)S.ruka=null;S.p.hide=null;S.p.jh=0;if(typ==='hak'){U.st='chyti';U.ch=0;sfx('ucitel-aha',.7)}else sfx('rattle',.6)}
// koniec učiteľovho háka v snímkach „chyti“ (od jeho chodidiel)
const HAK=[[55,355],[70,360],[135,340],[175,265],[185,180],[138,120],[120,100],[120,100],[142,107],[190,165],[185,250],[172,330],[142,355],[128,360],[115,360],[102,360]];
function drawSmrt(){const d=S.death,p=S.p,T=d.typ==='hak'?1.9:.75;if(d.t>T){if(!d.h){d.h=1;hviezdy(d.x??p.x,d.y??p.y);sfx('shard',.5,.8)}return}
  if(d.typ==='hak'){const f=clamp(d.t*11,0,15),i=Math.min(14,f|0),h=[lerp(HAK[i][0],HAK[i+1][0],f-i),lerp(HAK[i][1],HAK[i+1][1],f-i)],e=ease(clamp((f-5)/3,0,1));
    d.x=lerp(p.x,U.x+U.dir*h[0],e);d.y=f<8?p.y+4:Math.min(p.y+4,U.y-h[1]+253);if(f<8){lit('tor','stojan',0,d.x,d.y,U.dir>0);return}lit('tor','hak',d.t*13%12,d.x,d.y,U.dir>0)}
  else{tien(p.x,p.y+2,60);lit('tor','rozpad',Math.min(3,1+d.t*5),p.x,p.y+4,p.face<0);d.x=p.x;d.y=p.y}}
function updSmrt(dt){const d=S.death;d.t+=dt;if(d.t>(d.typ==='hak'?3.1:2)){S.death=null;S.lives--;S.flash=1.4;sfx('mirror',.35);if(S.lives<=0&&window.LUMI2HUB&&LUMI2HUB.koniec){S.kohut=1;LUMI2HUB.koniec(3)}}}
function znova(){const p=S.p,q=S.q;Object.assign(p,{hide:null,tr:null,jh:0,vx:0,pad:null,kopa:0,von:0});const f=!q.dole?4:p.f===0?0:p.f===3?3:1,x=f===4?80:f===0?1500:f===3?2060:1420;p.f=f;p.x=x;p.y=FL[f].y;p.face=1;S.safeT=5;S.snap=1;Object.assign(FI,{f,x:x-90,y:FL[f].y,tr:null,uloha:null});if(U.on){Object.assign(U,{f:f===3?1:3,x:f===3?700:1300,tr:null,st:'chod',tf:2,tx:1000,sluch:0,ticho:0});U.y=FL[U.f].y}say('Ešte to nevzdám.',2.4)}
