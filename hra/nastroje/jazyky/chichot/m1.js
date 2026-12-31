const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
const RE=/tor-ela|ela-|tor-burka|h-chichot|list-otca|zosit-ely|hlas-dom|vo\//;const ALL={};
await Promise.all([0,1,2,3].map(async k=>{const c=await b.newContext({viewport:{width:1000,height:560}});await c.addInitScript(()=>{window.LOG=[];const o=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){LOG.push([window.JAZYK&&JAZYK.l,this.src.replace(/.*8127\//,'')]);return o.call(this)}});
const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message));p.on('response',r=>{if(r.status()>=400)console.log(r.status(),r.url())});
await p.goto('http://localhost:8127/index.html');await p.waitForTimeout(2000);await p.mouse.click(500,540);await p.waitForTimeout(1500);
for(let i=0;i<4;i++){await p.waitForTimeout(4000);await p.keyboard.press('KeyL');await p.waitForTimeout(100);
 // chichot ťuknutím na postavy
 for(const x of [300,400,500,600,700])await p.mouse.click(x,440)}
for(const [l,u] of await p.evaluate(()=>LOG))if(RE.test(u))ALL[l+' '+u]=(ALL[l+' '+u]||0)+1}));
console.log(Object.entries(ALL).sort().map(x=>x.join('  ×')).join('\n'));await b.close()})()
