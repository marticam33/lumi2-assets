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
function drawTrap(){const u=S.lid;if(ok(IMG.rebrik)){g.save();const P=new Path2D();P.rect(1700,1637,480,460);if(u>0)P.addPath(poly([[LIDQ.b0+6,LIDQ.by+3],[LIDQ.b1-6,LIDQ.by+3],[LIDQ.f1-9,LIDQ.fy-6],[LIDQ.f0+9,LIDQ.fy-6]]));
    if(u>0){const q=LIDQ;g.save();g.clip(poly([[q.b0+4,q.by+2],[q.b1-4,q.by+2],[q.f1-7,q.fy-5],[q.f0+7,q.fy-5]]));const gr=g.createLinearGradient(0,q.by,0,q.fy);gr.addColorStop(0,'#1d1410');gr.addColorStop(.35,'#0c0809');gr.addColorStop(1,'#050407');g.fillStyle=gr;g.fillRect(1780,1500,320,90);g.restore()}
    shadow(TR.x,2056,70,.5);g.clip(P);const w=clamp((S.fire[PEC]-3)/4,0,1),L=[TR.x-40,LADY[0]-16,80,LADY[1]-LADY[0]+16];g.filter='brightness(.62)';if(w>0)g.drawImage(IMG.rebrik,...L);if(w<1&&ladIce()){g.globalAlpha=1-w;g.drawImage(LADC,...L)}g.restore()}
  if(u<=0)return;// veko: riadky namaľovaného veka premietnuté do pootočenej roviny (hĺbka 120, pánty vzadu)
  const c=hc();if(!c)return;const q=LIDQ,th=u*1.85,D=118,dep=Math.cos(th),up=Math.sin(th),N=32,pt=v=>{const z=v*D*dep,h=v*D*up,k=z/D,sc=1+k*.13;return {y:q.by+(q.fy-q.by)*k-h*sc*.86,a:lerp(q.b0,TR.x,0)-(TR.x-q.b0)*(sc-1)*.98,b:q.b1+(q.b1-TR.x)*(sc-1)*.98}};
  g.save();if(th>.9)g.filter='brightness('+lerp(.8,.55,clamp((th-.9)/.6,0,1))+')';
  for(let i=0;i<N;i++){const v0=i/N,v1=(i+1)/N,A=pt(v0),B=pt(v1),sy=q.by+(q.fy-q.by)*v0,sh=(q.fy-q.by)/N,sa=lerp(q.b0,q.f0,v0),sb=lerp(q.b1,q.f1,v0),y=Math.min(A.y,B.y),h=Math.abs(B.y-A.y);if(h<.05)continue;g.drawImage(c,sa,sy,sb-sa,Math.max(.8,sh),A.a,y-.4,A.b-A.a,h+.9)}
  g.restore();const E=pt(1),t=7*Math.min(1,u*3);g.fillStyle='#17100c';g.fillRect(E.a,E.y-(th>1.57?0:0),E.b-E.a,t*Math.abs(dep)+2)}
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
function light(i){const q=LAMPS[i],left=S.p.x<q.x,X=q.x+(left?-54:54);actAt(X,!left,[{ks:sn('zapali',1,2,3),d:.45},{ks:sn('zapali',6,7,6,7,6),d:1.1,on:()=>sfx('s-place',.18,1.7)},{ks:sn('zapali',3,12,13,14),d:.45},{ks:sn('zapali',...rad(15,20)),d:.6,end:()=>sfx('pec-zapalenie',.5)},{ks:sn('zapali',19,20),d:.35,end:()=>{S.fire[i]=.01;S.cp=i;startMelt(i,q.x,q.ly);if(i===3)hrajVid('lekaren')}},{ks:sn('zapali',18,17,16,15,14),d:.45}],()=>{
  const n=5-LAMPS.filter((q,j)=>j<PEC&&lit(j)).length;if(n)say(q.n+' sa oteplilo, ale zima sa drží v kútoch.',4);else{say('Čo to dole zahučalo? Išlo to z pivnice…',5);S.huk=2.6;sfx('rattle',.5,.5);sfx('pec-zapalenie',.25,.6)}})}
// pec: kým nesvietia všetky lampy, Tor ju len prezrie
function furnace(){const all=LAMPS.every((q,j)=>j===PEC||lit(j));if(!S.vent&&S.part){nasadKoleso();return}
  if(!S.vent||!all){actAt(VENT.stoj,false,[{ks:['tor-ventil-1','tor-ventil-2'],d:.5},{ks:S.vent?['tor-ventil-2','tor-ventil-1','tor-ventil-2']:['tor-ventil-1'],d:.9,on:()=>S.vent&&sfx('rattle',.3,1.2),tick:u=>{if(S.vent)S.va=.06*Math.sin(u*30)}}],()=>{S.va=0;say(!S.vent?(S.seen.kom?'Sem patrí to koleso.':'Z tejto pece kedysi hrialo celý dom. Niekto z nej ale odniesol koleso…'):litN()?'Už sa trochu hýbe! Ako keby cítila každú lampu hore.':'Primrznuté. Aj oheň v nej asi zamrzol…',5)});return}
  actAt(VENT.stoj,false,[{ks:Array.from({length:12},(_,i)=>'tor-ventil-'+(1+i)),d:2.4,fps:10,on:()=>sfx('rattle',.45,.8),tick:u=>S.va=u*u*7},{ks:['tor-ventil-12'],d:.5,on:()=>sfx('pec-zapalenie',.8,.8),end:()=>{S.fire[PEC]=.01;startMelt(PEC,LAMPS[PEC].x,LAMPS[PEC].ly);S.show=MD[PEC]+DARO+2.5;hrajVid('dom');sfx('rattle',.4,.6)}}],()=>{})}
function near(p){if(p.mode!=='walk'||S.act||p.jh)return null;if(S.koren&&P.st==='chase'&&P.a>=1&&P.f===p.f&&Math.abs(P.x-p.x)<400)return {lab:'▼ ohnivý koreň',D:pouziKoren};if(B.st==='lad'&&p.f===3&&Math.abs(p.x-BX)<110)return {lab:lit(4)||lit(PEC)?'▼ zohriať Búrku':'▼ pozrieť do ľadu',D:zohrej};if(cajOk(p))return {lab:'▼ uvariť bylinkový čaj',D:caj};if(p.f===KOM)return p.x<400?{lab:'▼ späť do pivnice',D:zKomory}:!S.part&&!S.vent&&Math.abs(p.x-1150)<110?{lab:'▼ zdvihnúť koleso',D:vezmiKoleso}:null;if(p.f===0&&p.x<1040&&!lit(PEC))return {lab:'▼ vliezť do diery',D:doKomory};if(!lit(PEC)&&p.f===0&&Math.abs(LAMPS[PEC].x-p.x)<170)return {lab:!S.vent&&S.part?'▼ nasadiť koleso':S.vent&&LAMPS.every((q,j)=>j===PEC||lit(j))?'▼ roztočiť koleso':'▼ pozrieť pec',D:furnace};for(let i=0;i<PEC;i++){const q=LAMPS[i];if(!lit(i)&&q.f===p.f&&Math.abs(q.x-p.x)<95)return {lab:'▼ rozsvietiť lampu',D:()=>light(i),x:q.x}}
  if(p.f===1&&p.x>1960&&p.x<2150)return {lab:Math.abs(p.x-TR.stoj)<100?'▲ hore schodmi · ▼ otvoriť poklop':'▲ hore schodmi',U:()=>stairs(1),D:Math.abs(p.x-TR.stoj)<100?trapDown:null};
  if(p.f===1&&p.x>1760&&p.x<2160)return {lab:'▼ otvoriť poklop',D:trapDown};
  if(p.f===2&&p.x>1660&&p.x<1830)return {lab:'▼ dole schodmi',D:()=>stairs(0)};
  if(p.f===0&&Math.abs(p.x-TR.x)<60)return {lab:'▲ hore cez poklop',U:trapUp};
  if(p.f===3&&!S.vitr&&Math.abs(p.x-VIT.x)<95)return {lab:glaN()===6&&lit(PEC)?'▼ zložiť vitráž':'▼ pozrieť rám',D:kOknu};
  for(const h of HIDES)if(h.f===p.f&&Math.abs(h.x-p.x)<Math.max(58,h.w*.4))return {lab:'▼ schovať sa',D:()=>hide(h),h:1};
  const L=linkAt(p,1),K=linkAt(p,-1);if(L)return {lab:'▲ vyliezť do skleníka'};if(K)return {lab:'▼ zliezť dole'};return null}
