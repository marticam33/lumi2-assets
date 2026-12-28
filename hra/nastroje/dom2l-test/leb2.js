// všetky cesty medzi poschodiami: zoznam snímok nad 60 ms
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>console.log('CHYBA',e.message));
await p.goto('http://localhost:8799/index.html#dom2');await p.waitForTimeout(5000);
console.log((await p.evaluate(()=>{const L=LUMI2,S=L.S;L.stop=1;L.P.nv=9999;S.odom=1;S.kluc=1;const g=document.getElementById('c').getContext('2d');const out=[];
const fr=()=>{const t=performance.now();S.safeT=9;L.P.nv=9999;L.update(1/60);L.render();g.getImageData(0,0,1,1);return performance.now()-t};
const ev=(t,c)=>dispatchEvent(new KeyboardEvent(t,{code:c}));
const cesta=(n,f,x,k)=>{L.tp(f,x);S.camSnap=1;for(let i=0;i<12;i++)fr();ev('keydown',k);const a=[],z=[];for(let i=0;i<400;i++){const r=fr();a.push(r);if(i===2)ev('keyup',k==='D'?'':'_');if(r>60)z.push(i+':'+(S.act?'k'+S.act.i:S.p.mode)+':'+r.toFixed(0));if(i>20&&!S.act&&S.p.mode==='walk'){break}}ev('keyup',k);for(let i=0;i<5;i++)fr();a.sort((x,y)=>x-y);out.push(n+' f'+f+'→'+S.p.f+' med '+a[a.length>>1].toFixed(0)+' p95 '+a[a.length*.95|0].toFixed(0)+' n'+a.length+' nad60: '+z.join(' '))};
for(const kolo of [1,2]){cesta('poklop dole',1,1950,'ArrowDown');cesta('poklop hore',0,1935,'ArrowUp');cesta('schody hore',1,2030,'ArrowUp');cesta('schody dole',2,1745,'ArrowDown');for(const x of [1130,1180,1230,1280]){L.tp(2,x)}cesta('rebrik hore',2,1165,'ArrowUp');cesta('rebrik dole',3,1165,'ArrowDown')}return out})).join('\n'));await b.close()})()
