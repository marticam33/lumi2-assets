// ===== schody: Tor vyjde po namaľovaných stupňoch za strop a na poschodí vyjde z bočných dverí haly =====
const walkK=(i)=>'tor-chodza-'+(1+Math.floor(i)%16);
const SA=[2016,1500],SB=[1974,1452],SC=[1706,1132];
const seg=(a,b,d,fl,clip)=>({d,on:()=>sfx('s-step',.2),f:u=>({k:walkK(u*Math.hypot(b[0]-a[0],b[1]-a[1])/20),x:lerp(a[0],b[0],u),y:lerp(a[1],b[1],u),fl,clip})});
const hop=(a,b,d,fl)=>({d,f:u=>({k:walkK(u*24),x:lerp(a[0],b[0],u),y:lerp(a[1],b[1],u)-Math.abs(Math.sin(u*Math.PI*9))*4,fl,clip:'strop',st:1,q:Math.floor(u*9)}),tick:9});
function stairs(up){const p=S.p,y1=FY(1),y2=FY(2);
  if(up)playAct([...(Math.abs(p.x-2030)>4?[seg([p.x,y1],[2030,y1],Math.abs(p.x-2030)/300,p.x>2030)]:[]),seg([2030,y1],SA,.28,true),seg(SA,SB,.3,true),hop(SB,SC,2.1,true),
    {d:.45,on:()=>{p.f=2},f:u=>({k:walkK(u*6),x:1610,y:lerp(1132,1004,u),fl:false,clip:'nic'})},seg([1610,1004],[1745,y2],.6,false,'dvere')],()=>{p.f=2;p.y=y2;p.face=1});
  else playAct([...(Math.abs(p.x-1745)>4?[seg([p.x,y2],[1745,y2],Math.abs(p.x-1745)/300,p.x>1745)]:[]),seg([1745,y2],[1610,1004],.6,true,'dvere'),
    {d:.45,on:()=>{p.f=1},f:u=>({k:walkK(u*6),x:1706,y:lerp(1004,1132,u),fl:false,clip:'nic'})},hop(SC,SB,1.9,false),seg(SB,SA,.3,false),seg(SA,[2030,y1],.28,false)],()=>{p.f=1;p.y=y1;p.face=1})}
// ===== poklop: namaľované veko sa odklopí na pántoch vzadu, Tor zlezie po rebríku a veko za sebou zavrie =====
const TOP=[1800,2070],LIDQ={by:1514,fy:1578,b0:1815,b1:2054,f0:1800,f1:2070},LADY=[1548,2056];
// rebrík v studenom svetle, kým sa pivnica nerozohreje
let LADC=null;function ladIce(){if(!LADC){const i=IMG.rebrik,c=LADC=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;const o=c.getContext('2d');o.drawImage(i,0,0);o.globalCompositeOperation='source-atop';o.fillStyle='rgba(26,54,116,.55)';o.fillRect(0,0,c.width,c.height)}return LADC}
// v pivnici stojí rebrík stále (je v nehybnej vrstve), otvor s vekom sa kreslí naživo len vtedy, keď sa poklop hýbe alebo je otvorený
function rebrikP(){const w=clamp((S.fire[PEC]-3)/4,0,1),L=[TR.x-40,LADY[0]-16,80,LADY[1]-LADY[0]+16],F='brightness(.62)';if(w>0)g.drawImage(predfilter('reb',IMG.rebrik,F,L[2],L[3]),...L);if(w<1&&ladIce()){g.globalAlpha=1-w;g.drawImage(predfilter('rebl',LADC,F,L[2],L[3]),...L)}}
function drawTrap(){if(!ok(IMG.rebrik))return;g.save();shadow(TR.x,2056,70,.5);g.beginPath();g.rect(1700,1637,480,460);g.clip();rebrikP();g.restore()}
function drawVeko(){const u=S.lid;if(!(u>0))return;const q=LIDQ;
  if(ok(IMG.rebrik)){g.save();g.clip(poly([[q.b0+4,q.by+2],[q.b1-4,q.by+2],[q.f1-7,q.fy-5],[q.f0+7,q.fy-5]]));const gr=g.createLinearGradient(0,q.by,0,q.fy);gr.addColorStop(0,'#1d1410');gr.addColorStop(.35,'#0c0809');gr.addColorStop(1,'#050407');g.fillStyle=gr;g.fillRect(1780,1500,320,90);rebrikP();g.restore()}
  // veko: riadky namaľovaného veka premietnuté do pootočenej roviny (hĺbka 120, pánty vzadu)
  const c=hc();if(!c)return;const th=u*1.85,D=118,dep=Math.cos(th),up=Math.sin(th),N=32,pt=v=>{const z=v*D*dep,h=v*D*up,k=z/D,sc=1+k*.13;return {y:q.by+(q.fy-q.by)*k-h*sc*.86,a:lerp(q.b0,TR.x,0)-(TR.x-q.b0)*(sc-1)*.98,b:q.b1+(q.b1-TR.x)*(sc-1)*.98}};
  g.imageSmoothingQuality='high';for(let i=0;i<N;i++){const v0=i/N,v1=(i+1)/N,A=pt(v0),B=pt(v1),sy=q.by+(q.fy-q.by)*v0,sh=(q.fy-q.by)/N,sa=lerp(q.b0,q.f0,v0),sb=lerp(q.b1,q.f1,v0),y=Math.min(A.y,B.y),h=Math.abs(B.y-A.y);if(h<.05)continue;g.drawImage(c,sa,sy,sb-sa,Math.max(.8,sh),A.a,y-.4,A.b-A.a,h+.9)}
  // odvrátené veko je v tieni
  if(th>.9){const P=[];for(let i=0;i<=8;i++){const A=pt(i/8);P.push([A.b,A.y]);P.unshift([A.a,A.y])}g.save();g.fillStyle='rgba(0,0,0,'+(1-lerp(.8,.55,clamp((th-.9)/.6,0,1)))+')';g.fill(poly(P));g.restore()}
  const E=pt(1),t=7*Math.min(1,u*3);g.fillStyle='#17100c';g.fillRect(E.a,E.y,E.b-E.a,t*Math.abs(dep)+2)}
const lidTo=(a,b,d,x,y,fl)=>({d,on:()=>sfx('door',.3,1.25),f:u=>{S.lid=lerp(a,b,ease(u));return {k:'tor-truhla-'+(b>a?1+Math.min(5,Math.floor(u*6)):6-Math.min(5,Math.floor(u*6))),x,y,fl}}});
function trapDown(){const p=S.p,y1=FY(1),y0=FY(0),X=TR.stoj;playAct([...(Math.abs(p.x-X)>4?[seg([p.x,y1],[X,y1],Math.abs(p.x-X)/300,p.x>X)]:[]),lidTo(0,1,.9,X,y1,true),
  {d:.55,f:u=>({k:walkK(u*7),x:lerp(X,TR.x,u),y:lerp(y1,LADY[0]+6,u),fl:true,clip:'diera'})},
  {d:1.25,on:()=>sfx('rattle',.3),f:u=>({k:'tor-rebrik-'+(1+Math.floor(u*14)%12),x:TR.x,y:lerp(LADY[0]+6,1820,u),clip:'diera2'})},
  {d:.8,on:()=>{p.f=0;sfx('s-place',.3,.8)},f:u=>{S.lid=1-ease(u);return {k:'tor-rebrik-'+(1+Math.floor(u*8)%12),x:TR.x,y:lerp(1820,1960,u),clip:'dole'}}},
  {d:.6,end:()=>{S.lid=0;sfx('s-land',.3)},f:u=>({k:'tor-rebrik-'+(1+Math.floor(u*7)%12),x:TR.x,y:lerp(1960,y0,u),clip:'dole'})}],()=>{p.f=0;p.y=y0;p.x=TR.x})}
function trapUp(){const p=S.p,y1=FY(1),y0=FY(0),X=TR.stoj;playAct([...(Math.abs(p.x-TR.x)>4?[seg([p.x,y0],[TR.x,y0],Math.abs(p.x-TR.x)/300,p.x>TR.x)]:[]),
  {d:1,on:()=>sfx('rattle',.3),f:u=>({k:'tor-rebrik-'+(1+Math.floor(u*12)%12),x:TR.x,y:lerp(y0,1830,u),clip:'dole'})},
  {d:.8,on:()=>sfx('door',.3,1.25),f:u=>{S.lid=ease(u);return {k:'tor-rebrik-'+(1+Math.floor(u*4)%12),x:TR.x,y:lerp(1830,1800,u),clip:'dole'}}},
  {d:1.2,on:()=>{p.f=1},f:u=>({k:'tor-rebrik-'+(1+Math.floor(u*13)%12),x:TR.x,y:lerp(1800,LADY[0]+6,u),clip:'diera2'})},
  {d:.55,f:u=>({k:walkK(u*7),x:lerp(TR.x,X,u),y:lerp(LADY[0]+6,y1,u),fl:false,clip:'diera'})},lidTo(1,0,.8,X,y1,true)],()=>{S.lid=0;p.f=1;p.y=y1;p.x=X;p.face=1})}
// ===== rozsvietenie lampy =====
function light(i){const q=LAMPS[i],left=S.p.x<q.x,X=q.x+(left?-54:54);actAt(X,!left,[/* marti 28. 12. 00:47: jeden plynulý pohyb, priloží lampáš a lampa hneď horí */{ks:sn('zapali',...rad(14,20)),d:.62,end:()=>{sfx('pec-zapalenie',.5);S.fire[i]=.01;S.cp=i;startMelt(i,q.x,q.ly);if(i===3)hrajVid('lekaren')}},{ks:sn('zapali',20),d:.4},{ks:sn('zapali',18,17,16,15,14),d:.45}],()=>{
  const n=5-LAMPS.filter((q,j)=>j<PEC&&lit(j)).length;if(n)say(q.n+' sa oteplilo, ale zima sa drží v kútoch.',4);else say('Svietia všetky! Ale zima ťahá zdola, z pivnice…',4.5)})}
function near(p){if(p.mode!=='walk'||S.act||p.jh)return null;const skr=()=>{for(const h of HIDES)if(h.f===p.f&&Math.abs(h.x-p.x)<Math.max(58,h.w*.4))return {lab:'▼ schovať sa',D:()=>hide(h),h:1}},ul=uloha(p);if(P.st==='warn'&&P.t>1.5||P.a>.3&&(P.st==='hunt'||P.st==='chase')){const h=skr();if(h)return h}if(!S.vitr&&B.st==='lad'&&p.f===3&&Math.abs(p.x-BX)<90)return {lab:lit(PEC)?'▼ zohriať Fifa':'▼ pozrieť do ľadu',D:zohrej};if(cajOk(p))return {lab:'▼ uvariť bylinkový čaj',D:caj};if(p.f===KOM&&p.x<400)return {lab:'▼ späť do pivnice',D:zKomory};if(p.f===KOM)return uloha(p);if(p.f===0&&p.x<1040&&(!lit(PEC)||SHARDS.some(q=>q.f===KOM&&!q.got)))return {lab:'▼ vliezť do diery',D:doKomory};for(let i=0;i<PEC;i++){const q=LAMPS[i];if(!lit(i)&&q.f===p.f&&Math.abs(q.x-p.x)<95&&!(ul&&ul.x&&Math.abs(ul.x-p.x)<Math.abs(q.x-p.x)))return {lab:'▼ rozsvietiť lampu',D:()=>light(i),x:q.x}}
  const poklop=S.odom?trapDown:S.kluc?odomkni:zamknute,plab=S.odom?'▼ otvoriť poklop':S.kluc?'▼ odomknúť poklop':'▼ skúsiť poklop';if(ul)return ul;
  if(p.f===1&&p.x>1970&&p.x<2110){const d=Math.abs(p.x-TR.stoj)<100,ide=vChodzi(p);return {lab:ide?d?plab:'':d?'▲ hore schodmi · '+plab:'▲ hore schodmi',U:()=>stairs(1),D:d?poklop:null}}
  if(p.f===1&&p.x>1760&&p.x<2160)return {lab:plab,D:poklop};
  if(p.f===2&&p.x>1660&&p.x<1830)return {lab:'▼ dole schodmi',D:()=>stairs(0)};
  if(p.f===0&&Math.abs(p.x-TR.x)<60)return {lab:'▲ hore cez poklop',U:trapUp};
  if(p.f===3&&!S.vitr&&Math.abs(p.x-VIT.x)<95)return {lab:glaN()===6&&lit(PEC)?'▼ zložiť vitráž':'▼ pozrieť rám',D:kOknu};
  const h=skr();if(h)return h;
  const L=linkAt(p,1),K=linkAt(p,-1);if(L)return {lab:'▲ vyliezť do skleníka'};if(K)return {lab:'▼ zliezť dole'};return null}
