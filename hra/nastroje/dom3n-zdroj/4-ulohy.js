// ===== činnosti: kroky s animáciou =====
function hraj(steps,end,o={}){S.act={steps,i:0,t:0,cur:null,end,...o};S.p.vx=0;S.p.mv=false;tikAct(0)}
function tikAct(dt){const A=S.act,s=A.steps[A.i];if(!A.t&&s.on)s.on();A.t+=dt;const u=clamp(A.t/s.d,0,1);A.cur={a:s.a,i:lerp(s.i0??0,(s.i1??N('tor',s.a)-1)+.99,u),x:s.x1!=null?lerp(s.x0,s.x1,u):s.x??S.p.x,y:FL[S.p.f].y,fl:s.fl??S.p.face<0};if(s.tik)s.tik(u);if(A.t>=s.d){if(s.end)s.end();A.i++;A.t=0;if(A.i>=A.steps.length){S.act=null;S.p.x=A.cur.x;S.p.face=A.cur.fl?-1:1;A.end&&A.end()}}}
const dojdi=(x,fl)=>{const p=S.p,d=Math.abs(p.x-x);return d>6?[{a:'chodza',i0:0,i1:clamp(d/200*24,3,23),d:d/320,x0:p.x,x1:x,fl:x<p.x},{a:'stojan',i0:0,i1:0,d:.06,x,fl}]:[]};
const siahni=(x,fl,co,vys)=>[...dojdi(x,fl),{a:vys?'zdvihne':'nasadi',i0:vys?9:1,i1:vys?14:3,d:.45,x,fl,end:co},{a:vys?'zdvihne':'nasadi',i0:vys?14:3,i1:vys?9:1,d:.4,x,fl}];
// ===== ODOPNUTÁ RUKA: ▼ mieri, ▼ hodí =====
const CIELE={kk:{f:1,x:775,tx:1036,ty:1195,a:60},kv:{f:2,x:2380,tx:2560,ty:775,a:56},srd:{f:1,x:2440,tx:2622,ty:1290,a:52},mre:{f:0,x:1660,tx:1937,ty:1760,a:46},lav:{f:3,x:2350,tx:2755,ty:445,a:44}};
const GR=1500,rameno=()=>({x:S.p.x+30*S.p.face,y:S.p.y-140});
function mier(k){const c=CIELE[k];hraj([...dojdi(c.x,false),{a:'hod',i0:0,i1:7,d:.5,x:c.x,fl:false}],()=>{S.p.face=1;const r=rameno(),dx=c.tx-r.x,dy=r.y-c.ty,A=c.a*Math.PI/180;S.aim={k,c,t:0,v:Math.sqrt(GR*dx*dx/(2*Math.cos(A)**2*(dx*Math.tan(A)-dy)))};raz('mier','Šípka sa hýbe. Keď mieri na cieľ, stlač ▼.',4.5)})}
const uhol=()=>{const a=S.aim;return (a.c.a+(S.pokus>2?13:20)*Math.sin(a.t*(S.pokus>2?1.5:2.1)-1.2))*Math.PI/180};
function hod(){const a=S.aim,u=uhol(),r=rameno();S.aim=null;S.pokus=(S.pokus||0)+1;S.ruka={k:a.k,c:a.c,x:r.x,y:r.y,vx:Math.cos(u)*a.v,vy:-Math.sin(u)*a.v,st:'leti',r:0,t:0};sfx('s-jump',.35,1.5);sfx('kosti',.2,1.3)}
function updRuka(dt){const h=S.ruka,c=h.c;h.t+=dt;if(h.st==='leti'){const n=4;for(let i=0;i<n;i++){h.x+=h.vx*dt/n;h.vy+=GR*dt/n;h.y+=h.vy*dt/n;if(!h.tr&&Math.hypot(h.x-c.tx,h.y-c.ty)<(S.pokus>2?66:48)){h.tr=1;h.vx*=.12;h.vy=40;trafil(h.k)}}h.r+=dt*13;
    const fy=FL[c.f].y-8;let mx=c.f===3&&!h.tr?2368:h.tr?c.tx+30:c.tx+420;if(c.f===3&&!h.tr&&h.x>2392&&h.y>470){h.x=2368;h.vx=0}if(h.y>fy){h.y=fy;if(Math.abs(h.vy)>260&&(h.od=(h.od||0)+1)<3){h.vy*=-.35;h.vx*=.5;sfx('rattle',.25,1.4)}else{h.st='lezi';h.t=0;h.x=Math.min(h.x,mx);sfx('rattle',.4,1.2);if(!h.tr){raz('vedla','Vedľa! Fifo mi ju prinesie.',2.6);hluk(c.f,h.x,1500)}}}return}
  if(h.st==='lezi'&&!FI.uloha){if(h.k==='lav'&&h.tr&&S.lav<1)return;FI.st='za';FI.uloha={k:0,krok(d){if(this.k===0){FI.an='beh';const x=h.x-(h.x>FI.x?34:-34);if(FI.f===c.f&&!FI.tr&&Math.abs(FI.x-x)<14||chod(FI,c.f,x,480,d)){this.k=1;if(S.ruka)S.ruka.st='nesie';FI.an='ruka';sfx('s-place',.2,1.6)}}else{FI.an='ruka';if(chod(FI,c.f,S.p.x+S.p.face*96,420,d)){if(S.ruka){S.ruka=null;const p=S.p;FI.dir=-p.face;p.hide?0:hraj([{a:'nasadi',i0:1,i1:11,d:1.15,x:p.x,fl:p.face<0,on:()=>sfx('kosti',.3)}],null,{tajne:1})}return true}}return false}}}}
const neskor=(fn,t)=>S.cas.push({fn,t});
function trafil(k){const q=S.q;S.pokus=0;sfx('lever',.4);
  if(k==='kk'){q.kk=1;S.pad={n:'kluc-katedra',x:1036,y:1200,f:1};neskor(()=>{if(!U.on){U.on=1;U.st='chod';U.tf=1;U.tx=1330}hluk(1,1100,9999)},.7)}
  if(k==='kv'){q.kv=1;S.pad={n:'kluc-veza',x:2560,y:780,f:2};neskor(()=>{hluk(2,2560,9999);say('To zarachotilo! Rýchlo sa schovať.',2.8)},.7)}
  if(k==='srd'){q.srd={f:1,x:2622};S.pad={n:'zvon-srdce',x:2622,y:1310,f:1,t:1};neskor(()=>hluk(1,2622,9999),.5)}
  if(k==='mre'){q.mre=1;sfx('door',.5,.7);say('Mreža ide hore!',2.4)}
  if(k==='lav'){q.lav=1;sfx('door',.5,.8);say('Lávka! Už sa dá prejsť.',2.6)}}
function updPad(dt){const d=S.pad;if(!d)return;const fy=FL[d.f].y-6;if(d.z){d.z-=dt;if(d.z<=0)S.pad=null;return}d.v=(d.v||0)+1700*dt;d.y+=d.v*dt;if(d.y>=fy){d.y=fy;if(d.v>300&&!d.o){d.o=1;d.v*=-.3;sfx(d.t?'gong':'rattle',.5,d.t?.8:1.5)}else{if(d.t){S.pad=null;return}d.z=1.1;sfx('pick',.5);say(d.n==='kluc-katedra'?'Kľúčik! Bude od katedry.':'Ťažký kľúč. Taký je od veže.',3)}}}
// ===== srdce zvona =====
function poloz(){S.nes=0;S.q.srd={f:S.p.f,x:S.p.x+S.p.face*42};sfx('s-land',.4,.8)}
// ===== čo sa dá na danom mieste robiť =====
function uloha(x,f,bl){const q=S.q,p=S.p,D=(lab,fn)=>({lab:'▼ '+lab,D:fn});
  if(f===4){if(bl(300,46)&&!q.popl&&!FI.uloha)return D('skúsiť dvere',()=>hraj([...dojdi(300,false),{a:'zdvihne',i0:12,i1:15,d:.5,fl:false,on:()=>sfx('rattle',.5)},{a:'zdvihne',i0:15,i1:12,d:.4,fl:false}],()=>{say('Reťaz. Ela prešla cez zavreté dvere.',3.6);hladajPoklop()}));
    if(bl(196,60)&&q.popl===1)return D('zdvihnúť poklop',()=>hraj([...dojdi(120,false),{a:'zdvihne',i0:0,i1:7,d:.7,fl:false},{a:'zdvihne',i0:7,i1:15,d:1,fl:false,on:()=>sfx('door',.45,.8),tik:u=>{S.popl=u}}],()=>{q.popl=2;S.popl=1;say('Elina stuha! Išla tadiaľto.',3.2)}));
    if(bl(196,95)&&q.popl===2)return D('zliezť dole',()=>{hraj(dojdi(196,false).concat({a:'stojan',i0:0,i1:0,d:.05,x:196}),()=>{start(p,SCH.s,false);S.auto=1})})}
  if(f===1){if(!q.kk&&x>690&&x<1000&&!(U.on&&U.f===1))return D('hodiť ruku na kľúčik',()=>mier('kk'));
    if(!q.srd&&!q.vyt&&!S.nes&&x>2400&&x<2560)return D('hodiť ruku na hák',()=>mier('srd'));
    if(bl(2058,70)){if(S.nes)return D('naložiť do výťahu',()=>hraj([...dojdi(2058,false),{a:'zdvihne',i0:9,i1:14,d:.6,fl:false,on:()=>{S.nes=0;q.vyt=1;sfx('door',.35,1.3)}}],()=>say('Dole je lano. Fifo, zvládneš to?',3)));if(q.vyt===1&&!FI.uloha)return D('poslať Fifa k lanu',vytah)}}
  if(f===2){if(bl(610,90)&&q.kk&&!q.kat)return D('odomknúť katedru',()=>hraj(siahni(560,false,()=>{q.kat=1;q.cap=1;sfx('pick',.6);sfx('lever',.3,1.4)}),()=>say('Čap zo zvona! Kto ho sem zamkol?',3.2),{tajne:1}));
    if(bl(1370,55)&&!q.vid.kres)return D('pozrieť kresbu',()=>{q.vid.kres=1;S.kres=4.6;sfx('memory',.35);say('To nakreslila Ela. Takého si ma pamätá.',4.4)});
    if(!q.kv&&x>2320&&x<2510)return D('hodiť ruku na policu',()=>mier('kv'))}
  if(f===0){if(!q.mre&&x>1560&&x<1810)return D('hodiť ruku na páku',()=>mier('mre'));
    if(q.mre&&!q.uhl&&!FI.uloha&&bl(2300,120))return D('poslať Fifa hrabať',hrab);
    if(bl(2058,60)&&q.vyt===1&&!q.vid.lano)return D('pozrieť lano',()=>{q.vid.lano=1;say('Moje kosti ho neutiahnu. Fifo áno.',3)})}
  if(f===3){if(!q.lav&&x>2240&&x<2400&&!S.nes)return D('hodiť ruku na páku',()=>mier('lav'));
    if(bl(1420,90)&&!q.vid.kniha)return D('čítať triednu knihu',()=>{q.vid.kniha=1;sfx('s-place',.3,1.3);say('„Ela – chýba.“ Pri všetkých ostatných dňoch tiež.',4.6)});
    if(bl(2058,70)&&q.vyt===2&&!S.nes)return D('vybrať srdce',()=>hraj([...dojdi(2010,false),{a:'zdvihne',i0:14,i1:9,d:.6,fl:false,on:()=>sfx('door',.35,1.3)}],()=>{q.vyt=3;q.srd=null;S.nes=1}));
    if(!q.vez&&x>VEZ-130&&x<VEZ)return q.kv?D('odomknúť vežu',()=>hraj([...dojdi(VEZ-62,false),{a:'zdvihne',i0:12,i1:15,d:.5,fl:false,on:()=>sfx('lever',.5)},{a:'zdvihne',i0:15,i1:12,d:.6,fl:false,on:()=>sfx('door',.5)}],()=>{q.vez=1;if(S.nes)S.nes=1})):D('skúsiť dvere',()=>say('Zamknuté. Taký kľúč som niekde videl.',2.8));
    if(bl(3110,90)&&!q.zvon){const s=S.nes||q.srd&&q.srd.f===3&&q.srd.x>VEZ;if(q.cap&&q.lano&&s)return D('poskladať zvon',()=>{if(S.nes)poloz();otvorZvon()});if(!S.nes)return D('pozrieť zvon',()=>say('Chýba mu '+[!q.cap&&'čap',!s&&'srdce',!q.lano&&'lano'].filter(Boolean).join(' a ')+'. Preto nezvoní.',3.6))}}
  if(q.srd&&!S.nes&&q.srd.f===f&&bl(q.srd.x,64)&&!S.pad&&!q.zvon)return D('zdvihnúť srdce',()=>hraj([{a:'zdvihne',i0:1,i1:7,d:.5}, {a:'zdvihne',i0:7,i1:10,d:.4,on:()=>{q.srd=null;S.nes=1}}],()=>raz('srdce','Srdce zvona! Je strašne ťažké.',3)));
  return null}
// ===== úlohy pre Fifa =====
function hladajPoklop(){FI.st='za';FI.uloha={k:0,t:0,krok(d){if(!this.k){FI.an='beh';if(chod(FI,4,150,330,d)){this.k=1;FI.dir=1;FI.t=0}}else{FI.an='hrabe';this.t+=d;if(this.t>.5&&!this.z){this.z=1;sfx('burka',.4)}for(let i=0;i<2;i++)if(Math.random()<.5)S.prach.push({x:200+rnd(-20,30),y:1535,vx:rnd(-160,60),vy:rnd(-260,-80),t:0,l:.8,c:'196,112,44',r:5});if(this.t>2.2){S.q.popl=1;S.popl=0;this.z=2;FI.uloha={krok(d){FI.an='beh';if(chod(FI,4,310,300,d)){FI.dir=-1;FI.an='sedi';return S.q.popl===2}FI.dir=1;return false}};say('Fifo niečo našiel! Poklop.',3);return false}}return false}}}
function hrab(){S.p.face=1;FI.st='za';FI.uloha={k:0,t:0,krok(d){if(!this.k){FI.an='beh';if(chod(FI,0,2200,420,d)){this.k=1;FI.dir=1;FI.t=0}}else{FI.an='hrabe';this.t+=d;for(let i=0;i<2;i++)if(Math.random()<.6)S.prach.push({x:2260+rnd(-20,40),y:1960,vx:rnd(-220,40),vy:rnd(-300,-90),t:0,l:.8,c:'30,30,34',r:6});if(this.t>2.4){S.q.uhl=1;S.q.lano=1;sfx('pick',.6);sfx('bark',.35);say('Lano od zvona! Dobrý pes.',3);return true}}return false}}}
// výťah: Fifo prelezie mriežkou do podzemia a potiahne lano
function vytah(){S.cut={fok:FI,t:0};FI.st='za';FI.uloha={k:0,t:0,krok(d){const q=S.q;if(this.k===0){FI.an='beh';if(chod(FI,1,540,900,d)){this.k=1;FI.skry=1;sfx('s-place',.3,1.4)}}else if(this.k===1){this.t+=d;FI.y=lerp(1540,2036,ease(clamp(this.t/.7,0,1)));if(this.t>.7){FI.f=0;FI.y=2036;FI.skry=0;this.k=2;this.t=0}}
  else if(this.k===2){FI.an='beh';if(chod(FI,0,2130,900,d)){this.k=3;FI.dir=1;FI.t=0;FI.lano=1;sfx('burka',.4)}}else if(this.k===3){this.t+=d;FI.an='taha';FI.x=2130-0+0;FI.dir=-1;FI.x=2130+this.t*16;S.vz=clamp(this.t/2.6,0,1);if(Math.floor(this.t*2)!==this.o){this.o=Math.floor(this.t*2);sfx('squeak',.22,.7)}if(this.t>2.8){FI.lano=0;q.vyt=2;sfx('bell',.35,1.4);this.k=4;this.t=0;S.cut.fok={x:2058,y:560,f:3}}}
  else{this.t+=d;FI.an='sedi';if(this.t>1.7){S.cut=null;S.snap2=1;say('Srdce je hore v podkroví!',3);return true}}return false}}}
// ===== zbieranie: úlomky Mesiaca, kúsky fotografie, sviečky =====
const ULO=[[0,960],[0,2740],[1,600],[1,3130],[2,960],[3,3240]],FOT=[[1,1350],[1,2200],[2,1690],[2,3190],[3,1250],[0,2560]],SVI=[[3,1140],[0,2660]];
function updZber(){const p=S.p,q=S.q;if(!volny()||p.tr||p.hide||p.pad)return;const b=(A,k,fn)=>A.forEach(([f,x],i)=>{if(f===p.f&&!q[k].includes(i)&&Math.abs(p.x-x)<44&&p.jh<70){q[k].push(i);hviezdy(x,FL[f].y+30,10);fn(i)}});
  b(ULO,'ul',i=>{sfx('shard',.6);const n=q.ul.length;say(n===6?'Mám všetkých šesť úlomkov!':'Úlomok Mesiaca! ('+n+'/6)',2.4);try{const a=JSON.parse(localStorage.getItem('lumi2.shards'))||{},z=a[3]||[];if(!z.includes(i))z.push(i);a[3]=z;localStorage.setItem('lumi2.shards',JSON.stringify(a))}catch(e){}});
  b(FOT,'fo',()=>{sfx('pick',.5,1.2);const n=q.fo.length;say(n===1?'Kúsok roztrhanej fotografie. Kto ju roztrhal?':n===6?'Mám celú fotografiu!':'Kúsok fotografie. ('+n+'/6)',2.6)});
  b(SVI,'sv',()=>{sfx('pick',.6);S.lives=Math.min(5,S.lives+1);say('Náhradná sviečka! Mám o pokus viac.',2.6)})}
// ===== nástrahy =====
const PAS=[{f:1,x:1560,t:0},{f:0,x:2440,t:0}],GLO={st:0,t:6,x:0},KNI={f:3,x:1690,t:0},KRU={x:2790,y:1104};
const kruX=()=>KRU.x-105*Math.cos(S.t*2.2);
function updNastrahy(dt){const p=S.p,zije=!(p.vyl&&S.t-p.vyl<.9)&&volny()&&!p.tr&&!p.hide&&!p.pad&&!(p.kopa>0);
  for(const n of PAS){if(n.t>0){n.t+=dt;if(n.t>5)n.t=0}else if(zije&&!S.ruka&&p.f===n.f&&Math.abs(p.x-n.x)<34&&p.jh<30){n.t=.01;sfx('bonk',.5,1.4);zomri('pasca')}}
  // glóbus sa kotúľa cez triedu, keď je Tor na poschodí
  if(!GLO.st){if(p.f===2&&U.on&&!p.tr){GLO.t-=dt;if(GLO.t<=0){GLO.st=1;GLO.dir=p.x<1500?-1:1;GLO.x=GLO.dir<0?1790:520;if(p.x>1850){GLO.dir=-1;GLO.x=3300}GLO.t=0;GLO.r=0;sfx('s-toy',.5,.7)}}}else{GLO.x+=GLO.dir*300*dt;GLO.r+=300*dt;const b=GLO.dir<0?(p.x>1850||GLO.x>1850?1900:500):1800;if(GLO.dir<0?GLO.x<b:GLO.x>b){GLO.st=0;GLO.t=rnd(16,26);sfx('bonk',.3)}if(zije&&p.f===2&&Math.abs(p.x-GLO.x)<46&&p.jh<46)zomri('globus')}
  if(KNI.t>0){KNI.t+=dt;if(KNI.t>7)KNI.t=0}else if(p.f===3&&Math.abs(p.x-KNI.x)<230&&!p.tr&&!S.cut)KNI.t=.01;
  if(KNI.t>.75&&KNI.t<1.25){if(!KNI.z){KNI.z=1;sfx('s-crash',.35,1.2)}if(zije&&p.f===3&&p.x>KNI.x+18&&p.x<KNI.x+112&&p.jh<60)zomri('knihy')}else KNI.z=0;
  if(zije&&p.f===1&&Math.abs(p.x-kruX())<40&&Math.abs(p.x-KRU.x)<150)zomri('kruhy')}
