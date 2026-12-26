// ===== psík (meno sa ešte vyberá): od začiatku je v ľade v skleníku, uvoľní sa až po rozkúrení pece a ostáva len hore =====
const BX=2700,BY=477,B={st:'lad',f:3,x:BX,y:BY,fl:true,an:'ozije',t0:0,oz:0,dr:0};
const bAn=a=>{if(B.an!==a){B.an=a;B.t0=S.t}},hav=(v=.5)=>sfx('burka',v,.95+Math.random()*.12);
function zohrej(){if(!lit(PEC)){actAt(BX-98,false,[{ks:sn('hreje',1,2,3,4),d:.6},{ks:sn('hreje',5),d:.8},{ks:sn('hreje',18,19,20),d:.4}],()=>say('Psík! Je celý v ľade… Na ten treba teplo z celého domu.',4.5));return}
  sfx('memory',.3);actAt(BX-98,false,[{ks:sn('hreje',...rad(1,6)),d:.9},{ks:sn('hreje',...rad(7,14)),fps:7,d:3.2,tick:u=>{B.oz=u*.4},on:()=>sfx('ice',.3,.8)},{ks:sn('hreje',...rad(15,20)),d:.9,tick:u=>{B.oz=.4+u*.28}},{ks:sn('stoji',1),d:1.2,on:()=>hav(),tick:u=>{B.oz=.68+u*.32}}],()=>{B.st='volna';B.y=FY(3);bAn('sedi');say('Si v poriadku, psíček! Poď, ideme spolu.',4)})}
function updBurka(dt){const p=S.p;if(B.st==='lad'){if(!S.act)B.oz=0;return}if(p.f!==3){if(B.an!=='sedi')bAn('sedi');return}
  const d=p.x-B.x,ad=Math.abs(d);if(ad>170||B.go&&ad>94){B.go=1;const v=clamp(ad*2.3,190,430),s=Math.min(Math.max(0,ad-80),v*dt);B.fl=d<0;B.x+=Math.sign(d)*s;B.dr+=s;bAn('beh');return}B.go=0;
  if(B.an!=='sadne'&&B.an!=='sedi'){B.fl=d<0;bAn('sadne')}else if(B.an==='sadne'&&S.t-B.t0>.5)bAn('sedi');if(ad>20)B.fl=d<0}
function drawBurka(){if(ROOM())return;const t=S.t-B.t0,N=kolko('burka',B.an);let i=0;
  if(B.st!=='volna')i=clamp(B.oz,0,1)*19.99;else if(B.an==='beh')i=krokF(B.dr,215,24);else if(B.an==='sedi'){const v=t*7%(2*N-2);i=v<N?v:2*N-2-v}else i=t*18;
  const ice=B.st!=='volna'&&B.oz<.3;shadow(B.x,B.y+1,ice?84:48,.55);pohLit('burka',B.st==='volna'?B.an:'ozije',i,B.x,B.y+3,B.fl);
  if(ice){const u=Math.max(0,Math.sin(S.t*1.3))**10*.5;if(u>.02){const gr=g.createRadialGradient(B.x-26,B.y-104,0,B.x-26,B.y-104,46);gr.addColorStop(0,'rgba(210,230,255,'+u+')');gr.addColorStop(1,'rgba(170,205,255,0)');g.save();g.globalCompositeOperation='lighter';g.fillStyle=gr;g.fillRect(B.x-72,B.y-150,92,92);g.restore()}}}
// bylinkový čaj v kotli na ohni vráti jednu sviečku
const cajOk=p=>p.f===1&&lit(2)&&S.lives<3&&S.t>(S.cajT||0)&&Math.abs(p.x-1270)<80;
function caj(){actAt(1215,false,[{ks:sn('miesa',...rad(1,6)),d:1.2},{ks:sn('miesa',7,8,9,11,12,13,14,15,17,18,19,20),d:2.3,on:()=>sfx('s-place',.2,1.4),tick:u=>{if(Math.random()<.3)S.fog.push({x:1270+(Math.random()-.5)*60,y:1390,vx:(Math.random()-.5)*14,vy:-40-Math.random()*26,r:14+Math.random()*20,t:0,l:1.3,c:1})}},{ks:sn('stoji',1),d:.4}],()=>{S.lives=Math.min(3,S.lives+1);S.cajT=S.t+90;S.pulse=1;sfx('secret',.35);say('Čaj z byliniek hreje až v prstoch.',3.5)})}
