// bot hrá ako človek: do cieľa, pri učiteľovi sa skryje; jeden beh = jedna hra
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('http://localhost:8140/');await p.waitForFunction(()=>window.SKOLA);await p.waitForTimeout(1500);
for(let n=0;n<14;n++)console.log(JSON.stringify(await p.evaluate(n=>{const L=SKOLA,{S,keys,pressed,HID}=L;L.stop=true;document.getElementById('znova').click();let sm=0,t=0,hid=0,stat={},det=0,nan=0;const hold=k=>{for(const q of ['L','R','U','D'])keys[q]=false;if(k)keys[k]=true};const pr=k=>{pressed[k]=true};let was=0;
while(!S.kon&&t<400){const U=L.U,p=S.p;hold();stat[U.st+(U.krok?':'+U.krok[0]:'')]=1;if(S.death&&!was)sm++;was=!!S.death;
 const c=S.mam?[0,1258]:[1,236],nebez=U.on&&(U.f===p.f)&&!(U.pise&&Math.abs(U.x-p.x)>110)&&U.st!=='odide',go=x=>{if(Math.abs(x-p.x)>30)hold(x>p.x?'R':'L');else return true};
 if(p.hide){hid+=1/30;if(p.hide.t==='s'&&U.lk&&U.lk===p.hide&&!p.pre&&U.at>.5&&n%2===0){pr(p.hide.i?'L':'R')}
   else if(!nebez&&p.hk>=1){if(p.hide.t==='l'&&U.pise&&p.f===1&&!S.mam&&p.x>770)hold('L');else pr('D')}}
 else if(p.tr)hold(S.mam?'D':'U');
 else if(nebez&&!(S.safeT>1)){const h=HID.filter(h=>h.f===p.f).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0];if(go(h.x)&&!S.death){pr('D')}if(n%3===0&&Math.abs(U.x-p.x)<500)pr('F')}
 else if(p.f!==c[0]){if(go(p.f?1716:2530))pr(p.f?'D':'U')}else if(go(c[1]))pr('D');
 L.update(1/30);if(!isFinite(p.x+p.y+U.x+U.y))nan=1;t+=1/30}
L.render();return {n,t:Math.round(t),smrt:sm,skryty:Math.round(hid),kon:!!S.kon,nan,stat:Object.keys(stat).join(' '),z:S.kon?'':[S.p.f,S.p.x|0,U0=L.U.st]}},n)));
await p.evaluate(()=>{document.getElementById('znova').click()});console.log('ms',await p.evaluate(()=>{const L=SKOLA;const t=performance.now();for(let i=0;i<100;i++){L.update(1/60);L.render()}L.S;document.getElementById('c').getContext('2d').getImageData(0,0,1,1);return (performance.now()-t)/100}));await b.close()})()
