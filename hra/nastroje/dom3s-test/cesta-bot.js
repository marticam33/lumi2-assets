// Bot pre školu „lineárna cesta“: node cesta-bot.js [url] [počet]; opatrný (schováva sa) aj neopatrný (chytia ho)
const {chromium}=require('playwright');const url=process.argv[2]||'http://localhost:8142/',n=+(process.argv[3]||6);
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:720}});let er=0;p.on('pageerror',e=>{er++;console.log('CHYBA',e.message)});p.on('response',r=>{if(r.status()>=400){er++;console.log(r.status(),r.url())}});
await p.goto(url);await p.waitForFunction(()=>SKOLA.hotove());
for(let j=0;j<n;j++){const r=await p.evaluate(opat=>{const L=SKOLA,S=L.S;L.stop=true;L.start0();const k=L.keys,T=d=>{L.pressed[d]=true};let t=0,chyt=0,bc=0,cas=[],rr=0,skr=0,rend=0,kde=[];
  while(t<900&&!S.kon){t+=1/60;k.L=k.R=false;const p=S.p,U=L.U,f=Math.round(t*60);if(S.chy&&!bc){chyt++;kde.push(S.r+':'+Math.round(p.x)+'/'+Math.round(U.x))}bc=!!S.chy;if(S.r!==rr){cas.push(Math.round(t));rr=S.r}
    if(![p.x,p.y,p.k,p.al,U.x,U.y,U.al,U.k,S.cam].every(Number.isFinite))return {nan:1,t,r:S.r};
    if(S.uv){if(t>3)T('D')}else if(S.pz){if(f%40===0)T('D')}else if(!S.chy&&!p.ces&&!p.ber&&!S.hug&&!S.prech){
      const R=L.IZ[S.r],hro=U.st==='blizi'||U.st==='ide';
      if(S.r<6){if(p.hid){if(!hro&&p.hu>=1)T('D')}else if(hro&&opat){const h=R.skr.slice().sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0];if(Math.abs(h.x-p.x)<40){T('D');skr++}else k[h.x>p.x?'R':'L']=true}
        else{const q=R.pr.find(q=>!q.z),cx=q?q.x:S.r===5?(S.kluc?1066:790):1300;if(q&&q.t!=='u'||!q&&S.r===5){if(Math.abs(cx-p.x)<30){if(f%20===0)T('D')}else k[cx>p.x?'R':'L']=true}else k[cx>p.x?'R':'L']=true;if(Math.random()<.004)T('U')}}
      else if(S.r===6&&!S.ute){if(Math.abs(760-p.x)<60){if(f%20===0)T('D')}else k[760>p.x?'R':'L']=true}else k.R=true}
    L.update(1/60);if(f%30===0){L.render();rend++}}
  return {koniec:!!S.kon,t:Math.round(t),chyt,kde:kde.join(' '),skr,ul:S.ul,cas:cas.join(' '),sposob:opat?'opatrný':'neopatrný'}},j%2===0);console.log(JSON.stringify(r))}
console.log('chyby',er);await p.evaluate(()=>{SKOLA.start0();SKOLA.konUvod(3);SKOLA.vstup(1);SKOLA.stop=true});
const ms=await p.evaluate(()=>{const L=SKOLA;for(let i=0;i<300;i++)L.update(1/60);const a=performance.now();for(let i=0;i<60;i++){L.update(1/60);L.render()}document.getElementById('c').getContext('2d').getImageData(0,0,1,1);return (performance.now()-a)/60});console.log('ms/snímku',ms.toFixed(1));await b.close()})()
