// ===== nečinnosť (marti 28. 12. 00:51: žiadne kývanie s veľkým úsmevom): Tor si raz posvieti lampášom na obe strany, inokedy si k nemu čupne a zohreje si ruky =====
const KYV={po:7,dalej:12,z:0,A:[[['zapali',14,20],.85,0],[['zapali',20,20],1.3,0],[['zapali',20,14],.7,0],[['stoji',1,3],.35,0],[['stoji',1,3],.4,1],[['zapali',14,20],.85,1],[['zapali',20,20],1.5,1],[['zapali',20,14],.7,1],[['stoji',1,3],.3,1]],
  B:[[['hreje',1,6],.95,0],[['hreje',7,14],1.3,0],[['hreje',14,7],1.3,0],[['hreje',7,14],1.3,0],[['hreje',15,20],.95,0]]};
const kyvD=q=>q.reduce((s,v)=>s+v[1],0);
function updKyv(dt){const p=S.p;let akt=S.act||S.death||S.show>0||S.flash>0||S.safeT>0||S.pz||S.sk||S.vitr||S.skel||p.mode!=='walk'||p.hide||p.uk>0||p.jh>0||p.mv||P.st!=='away';
  for(const k in keys)if(keys[k])akt=1;for(const k in pressed)if(pressed[k])akt=1;
  if(akt){S.necin=0;S.kyv=null;S.kyvN=0;return}
  if(S.kyv!=null){S.kyv+=dt;if(S.kyv>=kyvD(KYV[S.kyvK])){S.kyv=null;S.necin=0;S.kyvN=1}return}
  S.necin=(S.necin||0)+dt;if(S.necin>=(S.kyvN?KYV.dalej:KYV.po)){S.kyv=0;S.kyvK='AB'[KYV.z++%2]}}
function drawKyv(x,y,fl){if(S.kyv==null)return false;let t=S.kyv;for(const [[a,i,j],d,o] of KYV[S.kyvK]){if(t<d){const n=j>=i?i-1+t/d*(j-i+.99):i-.01-t/d*(i-j+.98);return torL(a,clamp(n,0,19.99),x,y,o?!fl:fl)}t-=d}return false}
