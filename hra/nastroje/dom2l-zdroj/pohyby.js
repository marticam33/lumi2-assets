// ===== Grokove pohyby (PRIORITA 30, časti C–F): Mrazivá pani, Tor s lampášom, Búrka a mesačný lúč =====
for(const k of ['pani1','pani2','torl','luc'])im('po-'+k,'img/dom2l/'+k+'.webp');im('po-burka','img/dom2l/burka2.webp');im('po-torp','img/dom2l/torp.webp?n=2614n');
const PMR={torl:.95,torp:.95,burka:.88,pani1:1.2,pani2:1.2,luc:.92}; // mierka: 1 bod atlasu na svet
const kolko=(s,a)=>POH[s][a].length;
function pohyb(c,s,a,i,k){const I=IMG['po-'+s];if(!ok(I))return false;const A=POH[s][a],q=A[clamp(Math.floor(i),0,A.length-1)];if(q[2]>2)c.drawImage(I,q[0],q[1],q[2],q[3],q[4]*k,q[5]*k,q[2]*k,q[3]*k);return true}
// snímka na podlahe v svetle danej izby
function pohLit(s,a,i,x,y,fl){if(!ok(IMG['po-'+s]))return false;tg.setTransform(1,0,0,1,0,0);tg.globalCompositeOperation='source-over';tg.clearRect(0,0,600,600);tg.save();tg.translate(300,580);if(fl)tg.scale(-1,1);pohyb(tg,s,a,i,PMR[s]);tg.restore();tonuj(x,y);return true}
// kde má Tor v ktorom pohybe plameň lampáša (body Grokovej snímky 512)
const PLAM={chodza:()=>[313,304],beh:()=>[350,352],stoji:()=>[308,302],miesa:()=>[248,366],hreje:i=>i<2||i>17?[272,308]:i<4||i>15?[281,370]:[246,398],zapali:i=>i<12?[150,340]:i===13?[290,300]:[300,i<15?233:175]};
function torL(a,i,x,y,fl){if(!pohLit('torl',a,i,x,y,fl))return false;const q=PLAM[a](Math.floor(i)),f=fl?-1:1;drawLamp(x+f*(q[0]-200)*.494,y-(481-q[1])*.494-30,0,1,1);return true}
const krokF=(x,c,n)=>{const v=x/c*n%n;return v<0?v+n:v};
// marti 28. 12. 00:34: nohy sa nesmú šmýkať. Dĺžka cyklu je zmeraná z chodidla opretého o zem: chôdza 360 px na 24 snímok, beh 320 px na 16 snímok. Pri plnej rýchlosti Tor beží, chôdza ostáva na rozbeh a krátke kroky
const krok=(d,b)=>b?['beh',krokF(d,320,16)]:['chodza',krokF(d,360,24)];
// marti 28. 12. 01:44: Tor sa v skoku nesmie zmenšiť. Skáče preto v tých istých snímkach ako beží: odraz, rozkročený let, dopad na prednú nohu. Z miesta len zdvihne koleno
const SKBEH=[[4,5,6,7,8,9,10],[12,13,14,15,0,1,2]],SKMIE=[11,12,13,13,13,12,11],skokU=p=>clamp((560-p.jv)/1120,0,.999);
function skokZac(p){const b=Math.abs(p.vx||0)>120,i=krokF(p.wd,320,16);p.sks=b?SKBEH[i>=1&&i<9?0:1]:SKMIE;p.skn=b?7:2}
function skokKon(p){if(p.sks&&p.sks!==SKMIE)p.wd=(p.sks[6]+.5)*20;p.sks=null} // beh pokračuje od nohy, na ktorú dopadol
function drawSkok(p,x,y,fl){if(!p.sks)skokZac(p);const u=skokU(p),n=p.sks.length;g.save();g.translate(x,y-100);g.rotate((fl?-1:1)*p.skn*(u*2-1)*Math.PI/180);g.translate(-x,100-y);const r=torL('beh',p.sks[Math.floor(u*n)],x,y,fl);g.restore();return r}
function drawTor(x,y,face){const p=S.p,fl=face<0;if(p.jh&&p.mode!=='lad'&&drawSkok(p,x,y,fl))return;
  if(p.mode!=='lad'&&!p.jh){if(drawKyv(x,y,fl))return;if(p.mv?torL(...krok(p.wd,Math.abs(p.vx)>200),x,y,fl):torL('stoji',S.t*8%16,x,y,fl))return}
  const key=boyKey(p),sw=p.mv?Math.sin(p.wd/88*Math.PI)*.22:Math.sin(S.t*1.6)*.05;
  if(p.mode==='lad'){litSprite('boy',key,x,y,false,TORK);drawLamp(x+30,y-92,.12,.85);return}
  litSprite('boy',key,x,y,fl,TORK);drawLamp(x+face*26,y-84,-face*sw)}
// v činnostiach: '~pohyb:snímka' je nový pohyb, chôdza a státie sa vymenia samy
// Grokove pohyby P38 sú bez lampáša: Tor sa pred prácou otočí, položí ho za seba na dlážku (o:1) a po práci ho zase zdvihne (o:2)
const RUK={1:[6,80],2:[41,55]}; // kde má v pohybe tah ruku, v ktorej lampáš visí
function torP(a,i,x,y,fl){if(!pohLit('torp',a,i,x,y,fl))return false;const A=S.act,s=A&&A.steps[A.i],o=s&&s.o,f=(fl?-1:1)*(o?1:-1),u=o?A.t/s.d:0,h=(o===1&&u<.5||o===2&&u>=.5)&&RUK[i+1];if(h)drawLamp(x+f*h[0],y-h[1],0);else{shadow(x+f*43,y,20,.4);drawLamp(x+f*43,y-46,0)}return true}
function novy(c){const m=/^~(\w+):(\d+)/.exec(c.k);if(m&&POH.torp[m[1]])return torP(m[1],+m[2]-1,c.x,c.y+4,c.fl);if(m)return torL(m[1],+m[2]-1,c.x,c.y+4,c.fl);if(/^tor-chodza/.test(c.k)){const A=S.act,s=A&&A.steps[A.i];return torL(...krok((c.fl?-1:1)*c.x,!!s&&!A.pribeh&&s.d>.5),c.x,c.y+4,c.fl)};return /^tor-stoji/.test(c.k)&&torL('stoji',S.t*8%16,c.x,c.y+4,c.fl)}
const sn=(a,...n)=>n.map(i=>'~'+a+':'+i),rad=(a,b)=>Array.from({length:Math.abs(b-a)+1},(_,i)=>a+Math.sign(b-a)*i);

// ===== Mrazivá pani =====
const PAN={plavi:['pani1','plavi',12,1],hlada:['pani1','hlada',11,1],utoci:['pani2','nahana',17,1],chyti:['pani2','chyti',16,0],ohen:['pani2','ohen',12,0]};
const PCV=document.createElement('canvas');PCV.width=640;PCV.height=460;const pg=PCV.getContext('2d');
function pani1(s,a,i,al,dir){if(al<=0||!ok(IMG['po-'+s]))return;const t=S.t,k=P.f===0?.86:1;pg.setTransform(1,0,0,1,0,0);pg.globalCompositeOperation='source-over';pg.clearRect(0,0,640,460);pg.translate(320,440);pohyb(pg,s,a,i,PMR[s]*k);pg.setTransform(1,0,0,1,0,0);
  const L=lightAt(P.x,FY(P.f)-160);pg.globalCompositeOperation='source-atop';pg.fillStyle='rgba(18,26,58,'+(.2-.06*L.w)+')';pg.fillRect(0,0,640,460);if(L.w>.05){pg.fillStyle='rgba(255,150,70,'+.05*L.w+')';pg.fillRect(0,0,640,460)}
  g.save();g.globalAlpha=al;const u=P.a<1&&(P.st==='hunt'||P.st==='chase')?1-ease(P.a):0;if(u>0&&P.typ!=='bok'){g.beginPath();g.rect(P.x-420,CEIL[P.f]-4,840,FY(P.f)+16-CEIL[P.f]);g.clip()}g.translate(P.x,FY(P.f)+6+Math.sin(t*1.3)*5+(P.typ==='strop'?-300*u:P.typ==='podlaha'?300*u:0));g.scale(dir,1);g.drawImage(PCV,-320,-440);g.restore()}
const paniF=(n,t0)=>{const [s,a,v,l]=PAN[n],N=kolko(s,a),i=(S.t-(t0||0))*v;return [s,a,l?i%N:Math.min(N-1,i)]};
function drawPani(){drawHmla(false);if(P.a<=0){drawHmla(true);return}drawViry(true);const e=ease(P.pk),z=P.a;shadow(P.x,FY(P.f)+4,110,.35*z);g.save();g.globalCompositeOperation='lighter';const cy=FY(P.f)-150,gr=g.createRadialGradient(P.x,cy,0,P.x,cy,260);gr.addColorStop(0,'rgba(90,150,255,'+.13*z+')');gr.addColorStop(1,'rgba(90,150,255,0)');g.fillStyle=gr;g.fillRect(P.x-260,cy-260,520,520);g.restore();
  if(P.dd!==P.dir){if(P.dd)P.ot=S.t;P.dd=P.dir}const o=(S.t-(P.ot??-9))/(P.st==='chase'?.32:.55);
  if(P.a<1)pani1('pani1','vanica',(1-P.a)*23.99,1,P.dir);// príde z vánice a do vánice sa aj rozplynie
  else if(o<1&&P.pose!=='chyti')pani1('pani1','otocka',o*15.99,1,-P.dir);
  else{if(e<1)pani1(...paniF(P.old,P.ot0),1-e,P.dir);pani1(...paniF(P.pose,P.t0),e<1?Math.min(1,e*1.5):1,P.dir)}
  drawViry(false);drawHmla(true)}

// ===== smrť: pani Tora chytí, od nôh ho obrastie ľad a potom sa rozplynie na hviezdičky =====
function drawDeath(){const p=S.p,d=S.death,t=d.t,x=p.x,y=p.y+4,fl=d.kind==='pani'?P.dir>0:p.face<0,zle=d.kind==='rast'||d.kind==='banka',T0=zle?1.15:1.75,fa=clamp(1-(t-T0-.15)/.5,0,1);
  if(fa>0){shadow(x,y,56,.5*fa);g.save();g.globalAlpha=fa;GOLD=clamp((t-T0+.1)/.3,0,1);if(zle)litSprite('boy','tor-chyteny-'+(1+Math.min(3,Math.floor(t/.22))),x,y,fl,TORK);else pohLit('torl','zamrzne',clamp((t-.12)/1.4,0,1)*23.99,x,y,fl);GOLD=0;g.restore()}
  if(t>T0&&!d.cr){d.cr=1;sfx('ice',.6,1.2);sfx('shard',.5,.8)}stars(x,y,t-T0)}
