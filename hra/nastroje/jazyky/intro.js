const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
await Promise.all([['8125','sk','klik'],['8125','en','klik'],['8125','de','klaves'],['8125','sk','uloz']].map(async([port,l,m])=>{const c=await b.newContext({viewport:{width:1280,height:720}});const p=await c.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
await p.addInitScript(([l,m])=>{if(!localStorage.getItem('lumi2.lang')){localStorage.setItem('lumi2.lang',JSON.stringify(l));if(m==='uloz')localStorage.setItem('lumi2.done','[1]')}
 window.__m=new Set();const P=HTMLMediaElement.prototype,o=P.play;P.play=function(){__m.add(this);return o.call(this)};},[l,m]);
await p.goto('http://localhost:'+port+'/index.html');await p.waitForTimeout(3000);
// v menu rozosmiať Elu a potom hneď Nová hra
await p.evaluate(()=>{for(let x=500;x<1250;x+=30)for(let y=380;y<700;y+=40)LUKA.tap(x,y)});
const pred=await p.evaluate(()=>[...__m].filter(a=>!a.paused).map(a=>a.src.split('/').pop()));
if(m==='klik'){await p.mouse.click(200,await p.evaluate(()=>0)+470);}
await p.waitForTimeout(100);if(!await p.evaluate(()=>!!document.querySelector('video'))){await p.keyboard.press('ArrowDown');await p.keyboard.press('ArrowUp');for(let i=0;i<4&&!await p.evaluate(()=>!!document.querySelector('video'));i++){await p.keyboard.press('Enter');await p.waitForTimeout(250);if(m==='uloz'&&i===0){await p.keyboard.press('Enter');await p.waitForTimeout(150)}}}
const hra=new Set();let t=0,i=0;for(;i<40;i++){await p.waitForTimeout(500);const r=await p.evaluate(()=>[[...__m].filter(a=>!a.paused).map(a=>a.src.split('/').pop()),(document.querySelector('video')||{}).currentTime]).catch(()=>null);if(!r||r[1]===undefined)break;t=r[1];r[0].forEach(x=>hra.add(x))}
console.log(l,m,'v menu:',pred.join(),'| počas filmu:',[...hra].join(),'| film',t,'s | CHYBY',err.join())}));await b.close()})()
