// ===== pamätanie postupu (marti 27. 12. 21:10): po novom nahratí alebo zatvorení stránky Tor pokračuje tam, kde bol =====
// lumi2.postup = {"dom1":{…},"dom2":{…}}, každý dom píše len svoju časť; hotový dom a Nová hra ju zmažú
const POS=(()=>{const K='lumi2.postup',V=1;let n=0,konec=0,peciem=null;
  const vsetko=()=>{try{const o=JSON.parse(localStorage.getItem(K));return o&&typeof o==='object'?o:{}}catch(e){return {}}};
  const pis=d=>{const o=vsetko();if(d)o.dom2=d;else delete o.dom2;try{localStorage.setItem(K,JSON.stringify(o))}catch(e){}};
  const pokoj=()=>{const p=S.p;return !konec&&S.t>4&&p.mode==='walk'&&!p.hide&&!(p.uk>0)&&!(p.jh>0)&&!S.act&&!S.death&&!(S.flash>0)&&!(S.show>0)&&!S.pz&&!S.sk&&!(S.kon>0)&&!S.vitr};
  function uloz(){if(!pokoj())return;const p=S.p,b=a=>a.map(q=>q.got?1:0),r=a=>a.map(q=>+(q.roz||0).toFixed(2));
    pis({v:V,f:p.f,x:Math.round(p.x),fc:p.face,fire:S.fire.map(q=>q>0?1:0),lives:S.lives,cp:S.cp??null,svi:SVI.got?1:0,kluc:S.kluc?1:0,odom:S.odom?1:0,dv:S.dv?1:0,vlo:S.vlo||0,tep:S.tep?1:0,elix:S.elix?1:0,olS:S.olS||0,divM:S.divM?1:0,seen:S.seen,
      caj:Math.max(0,Math.round((S.cajT||0)-S.t)),kon:P.kon?1:0,pes:B.st,sh:b(SHARDS),mi:HOD.map(q=>[q.f,q.x]),gla:b(GLA),drv:b(DRV),drvR:r(DRV),pac:[PAC.got?1:0,+(PAC.roz||0).toFixed(2)],hl:HL.map(q=>[q.co,q.hl?1:0,+(q.roz||0).toFixed(2)])})}
  function obnov(){const d=vsetko().dom2;if(!d)return false;
    try{if(d.v!==V||!FL[d.f]||!isFinite(d.x)||d.fire.length!==6||d.hl.length!==HL.length||d.sh.length!==SHARDS.length||d.gla.length!==GLA.length||d.drv.length!==DRV.length)throw 0;
      const p=S.p;p.f=d.f;p.x=clamp(d.x,FL[d.f].x0,FL[d.f].x1);p.y=FY(d.f,p.x);p.face=d.fc<0?-1:1;
      S.lives=clamp(d.lives|0,1,5);if(d.cp!=null&&LAMPS[d.cp])S.cp=d.cp;if(d.kluc)S.kluc=1;if(d.odom)S.odom=1;if(d.dv)S.dv=1;if(d.vlo)S.vlo=d.vlo;if(d.tep)S.tep=1;if(d.elix)S.elix=1;if(d.olS)S.olS=d.olS;if(d.divM)S.divM=14;Object.assign(S.seen,d.seen);if(d.caj)S.cajT=d.caj;if(d.svi)SVI.got=1,SVI.gt=9;
      const g=(a,z)=>a.forEach((q,i)=>{if(z[i]){q.got=1;q.gt=9}});g(SHARDS,d.sh);if(d.mi&&d.mi.length===HOD.length)HOD.forEach((q,i)=>{[q.f,q.x]=d.mi[i]});g(GLA,d.gla);g(DRV,d.drv);DRV.forEach((q,i)=>{if(d.drvR[i])q.roz=d.drvR[i]});if(d.pac[0])PAC.got=1;if(d.pac[1])PAC.roz=d.pac[1];
      d.hl.forEach(([co,h,r],i)=>{const q=HL[i];q.co=co;if(h)q.hl=1;if(r)q.roz=r});
      d.fire.forEach((z,i)=>{if(z)S.fire[i]=30});peciem=d.fire[PEC]?[PEC]:d.fire.map((z,i)=>z?i:-1).filter(i=>i>=0);
      if(d.fire[PEC]){P.kon=1;P.st='away';P.a=0;S.fire=S.fire.map(()=>30)}
      if(d.pes==='volna'){B.st='volna';B.x=p.f===3?clamp(p.x-p.face*110,FL[3].x0,FL[3].x1):BX-98;bAn('sedi')}
      P.nv=45;S.safeT=5;S.camSnap=1;return true}catch(e){pis(null);return false}}
  // roztopené izby sa do maľby domu zapečú, len čo sú obrázky načítané
  function tik(dt){if(peciem&&hc()&&ok(IMG.teplo)){for(const i of peciem){const q=LAMPS[i],m={i,x:q.x,y:q.ly};if(i!==PEC)field(m);bake(m)}peciem=null}n+=dt;if(n>2){n=0;uloz()}}
  const hned=()=>{try{uloz()}catch(e){}};addEventListener('pagehide',hned);document.addEventListener('visibilitychange',()=>{if(document.hidden)hned()});
  // skratka na skúšanie konca (marti 28. 12. 02:00): trikrát za sebou K postaví Tora k mozaike, dom je teplý a všetko nájdené
  let kn=0,kt=0;addEventListener('keydown',e=>{if(e.code!=='KeyK'||e.repeat)return;const c=performance.now();kn=c-kt<900?kn+1:1;kt=c;if(kn<3)return;konec=1;const j=a=>a.map(()=>1);
    pis({v:V,f:3,x:VIT.x+60,fc:-1,fire:j(S.fire),lives:S.lives>0?S.lives:3,cp:null,svi:1,kluc:1,odom:1,dv:1,vlo:3,tep:1,elix:1,olS:S.olS||0,divM:1,seen:{...S.seen,diera:1},caj:0,kon:1,pes:'volna',sh:j(SHARDS),mi:HOD.map(q=>[q.f,q.x]),gla:j(GLA),drv:j(DRV),drvR:DRV.map(()=>1),pac:[1,1],hl:HL.map(q=>[q.co,1,1])});location.reload()});
  return {obnov,tik,hotovo(){konec=1;pis(null)}}})();
