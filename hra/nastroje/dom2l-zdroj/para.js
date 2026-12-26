// ===== studená para Mrazivej panej: krúti sa jej pred rukami, valí sa od nôh, podlaha aj nábytok pri nej zamŕzajú =====
// atlas para.webp: 4 víry 256×256 hore, 2 prízemné hmly a 2 námrazy 512×192 dole
im('para','img/dom2l/para.webp');const HM=[],MRZ=[],RUKY={plavi:[112,232],hlada:[142,236],utoci:[160,222],chyti:[130,240],ohen:[60,250]};let hmT=0,rx=70,ry=222;
const vir=(i,x,y,w,r,a)=>{g.save();g.globalAlpha*=a;g.translate(x,y);g.rotate(r);g.drawImage(IMG.para,(i%4)*256,0,256,256,-w/2,-w/2,w,w);g.restore()};
const pas=(i,x,y,w,a,fl,h=w*.375)=>{g.save();g.globalAlpha*=a;g.translate(x,y);if(fl)g.scale(-1,1);g.drawImage(IMG.para,(i%2)*512,i<2?256:448,512,192,-w/2,-h,w,h);g.restore()};
function updPara(dt){for(const q of HM){q.t+=dt;q.x+=q.vx*dt;q.vx*=1-.5*dt}while(HM.length&&HM[0].t>HM[0].l)HM.shift();for(const q of MRZ)q.t+=dt;while(MRZ.length&&MRZ[0].t>11)MRZ.shift();
  const on=P.st!=='away'&&!ROOM(),R=RUKY[P.pose]||RUKY.plavi;rx+=(R[0]-rx)*Math.min(1,dt*5);ry+=(R[1]-ry)*Math.min(1,dt*5);
  if(on&&(P.a>.15||P.st==='warn')){hmT-=dt;if(hmT<=0){hmT=P.st==='chase'?.13:.2;const s=Math.random()<.5?-1:1;HM.push({f:P.f,x:P.x+s*Math.random()*46,vx:s*(38+Math.random()*52)+P.dir*P.v*.25,i:Math.random()*2|0,s,t:0,l:2.4+Math.random()*.9,w:150+Math.random()*70})}
    const m=MRZ[MRZ.length-1];if(P.a>.4&&(!m||m.f!==P.f||Math.abs(m.x-P.x)>95))MRZ.push({f:P.f,x:P.x,i:2+(MRZ.length+Math.round(P.x/90))%2,t:0,s:P.dir})}
  for(const n of NB){const bl=on&&P.a>.4&&n.f===P.f&&Math.abs(n.x-P.x)<n.w/2+95;n.mz=clamp((n.mz||0)+(bl?dt/.9:-dt/9),0,1)}}
function drawNamraza(){if(!ok(IMG.para))return;for(const q of MRZ){const k=ease(clamp(q.t/.7,0,1));const a=k*clamp((11-q.t)/5,0,1),W=.55+.45*k;pas(q.i,q.x,FY(q.f)+15,430*W,a*.2,q.s<0,42);pas(q.i-2,q.x+30*Math.sin(S.t*.35+q.x),FY(q.f)+16,470*W,a*.3,q.s>0,54)}}
function drawHmla(vpredu){if(!ok(IMG.para))return;HM.forEach((q,j)=>{if((j%3===0)===vpredu)return;const u=q.t/q.l;pas(q.i,q.x,FY(q.f)+12,q.w*(1+u*1.15),Math.sin(Math.PI*Math.min(1,u*.93+.07))*.5,q.s<0)})}
// víry pred rukami: špirála, ktorá sa roztáča smerom k Torovi
function drawViry(zad){if(!ok(IMG.para)||P.a<=0)return;const t=S.t,ch=P.st==='chase'||P.st==='chyta',X=P.x+P.dir*rx,Y=FY(P.f)-ry+Math.sin(t*2.1)*6,N=7;for(let i=0;i<N;i++){const h=(t*(ch?.85:.5)+i/N)%1,c=Math.floor(t*(ch?.85:.5)+i/N),A=h*8.5+i*2.4,r=10+52*h,z=Math.sin(A);if((z<0)!==zad)continue;vir(i+c,X+P.dir*(14+h*(ch?150:78))+Math.cos(A)*r,Y+z*r*.72+h*16,46+h*(ch?130:104),P.dir*(t*2.6+i*1.7),P.a*Math.sin(Math.PI*Math.min(1,h*.95+.05))*.8)}}
