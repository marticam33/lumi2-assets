// ===== nečinnosť: keď hráč chvíľu nič nerobí, Tor sa otočí k nemu a zakýva ako v menu (snímky img/menu/tor-smiech.webp) =====
im('kyv','img/menu/tor-smiech.webp');
const KYV={po:8,dalej:15,v:24,sn:[...rad(70,63),...rad(24,60),...rad(62,70)]}; // sekundy do prvého a ďalšieho kývania, snímok za sekundu, poradie snímok
const KRU=[[24,97,138],[26,105,143],[28,114,144],[34,115,146],[54,114,147],[56,109,146],[60,100,143],[66,101,140],[70,90,142]]; // voľná ruka na snímke, v nej visí lampáš
const kruka=n=>{let i=0;while(i<KRU.length-2&&KRU[i+1][0]<n)i++;const a=KRU[i],b=KRU[i+1],u=clamp((n-a[0])/(b[0]-a[0]),0,1);return [lerp(a[1],b[1],u),lerp(a[2],b[2],u)]};
function updKyv(dt){const p=S.p;let akt=S.act||S.death||S.show>0||S.flash>0||S.safeT>0||S.pz||S.vitr||S.skel||p.mode!=='walk'||p.hide||p.uk>0||p.jh>0||p.mv||P.st!=='away'||!ok(IMG.kyv);
  for(const k in keys)if(keys[k])akt=1;for(const k in pressed)if(pressed[k])akt=1;
  if(akt){S.necin=0;S.kyv=null;S.kyvN=0;return}
  if(S.kyv!=null){S.kyv+=dt;if(S.kyv*KYV.v>=KYV.sn.length){S.kyv=null;S.necin=0;S.kyvN=1}return}
  S.necin=(S.necin||0)+dt;if(S.necin>=(S.kyvN?KYV.dalej:KYV.po))S.kyv=0}
function drawKyv(x,y,fl){if(S.kyv==null)return false;const I=IMG.kyv,n=KYV.sn[Math.min(KYV.sn.length-1,Math.floor(S.kyv*KYV.v))],k=.98,f=fl?-1:1;
  tg.setTransform(1,0,0,1,0,0);tg.globalCompositeOperation='source-over';tg.clearRect(0,0,600,600);tg.save();tg.translate(300,580);tg.scale(f*k,k);tg.drawImage(I,n%12*144,Math.floor(n/12)*242,144,242,-72,-230,144,242);tg.restore();tonuj(x,y);
  const [rx,ry]=kruka(n),T=KYV.sn.length/KYV.v,u=ease(clamp(Math.min(S.kyv,T-S.kyv)/.12,0,1)); // lampáš plynulo prejde z ruky pred telom do voľnej ruky a späť
  drawLamp(x+f*lerp(53,(rx-72)*k,u),y-lerp(118,(230-ry)*k,u),Math.sin(S.t*2.2)*.06*u);return true}
