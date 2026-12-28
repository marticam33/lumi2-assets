const {chromium}=require('playwright');
(async()=>{const [,,port,tag,co]=process.argv;const b=await chromium.launch();
const mk=async(hash,ls={})=>{const c=await b.newContext({viewport:{width:1280,height:720}});const p=await c.newPage();p.on('pageerror',e=>console.log(tag,hash,'ERR',e.message));
 await p.addInitScript(([ls])=>{for(const k in ls)localStorage.setItem(k,ls[k]);const P={id:'DualSense Wireless Controller (STANDARD GAMEPAD Vendor: 054c Product: 0ce6)',mapping:'standard',connected:true,index:0,axes:[0,0,0,0],buttons:Array.from({length:18},()=>({pressed:false,value:0}))};window.PAD=P;navigator.getGamepads=()=>[P];window.LOG=[];addEventListener('keydown',e=>LOG.push(e.code),true);
  addEventListener('load',()=>setTimeout(()=>{const e=new Event('gamepadconnected');e.gamepad=P;dispatchEvent(e)},300))},[ls]);
 await p.goto(`http://localhost:${port}/${hash}`);return p};
const bt=async(p,i,ms=90)=>{await p.evaluate(i=>{LOG.length=0;PAD.buttons[i].pressed=true},i);await p.waitForTimeout(ms);await p.evaluate(i=>PAD.buttons[i].pressed=false,i);await p.waitForTimeout(60);return p.evaluate(()=>LOG.join('+'))};
const ax=(p,i,v)=>p.evaluate(([i,v])=>PAD.axes[i]=v,[i,v]);
const ready=p=>p.waitForFunction(()=>window.LUMI2&&LUMI2.S,null,{timeout:60000});
const out=(...a)=>console.log(tag,...a);
const jh=p=>p.evaluate(()=>LUMI2.S.p.jh||0);
await Promise.all([
...(co!=='1'?[]:[(async()=>{const p=await mk('#dom1n');await ready(p);await bt(p,5);await ax(p,0,1);await p.waitForTimeout(4000);await ax(p,0,0);await p.waitForTimeout(300);
 await p.evaluate(()=>{LUMI2.S.safeT=999});
 const k=await bt(p,0,60);out('dom1 cross:',k,'jh>0',await jh(p)>0,'note',!!await p.evaluate(()=>LUMI2.S.note));await p.waitForTimeout(1000);
 // zdvihnúť zošit
 await p.evaluate(()=>{const q=LUMI2.S.p;q.f=2;q.x=1420;q.mode='walk';q.jh=0});await p.waitForTimeout(500);out('near',await p.evaluate(()=>LUMI2.near()));
 out('square',await bt(p,2));await p.waitForFunction(()=>LUMI2.S.note&&LUMI2.S.note.a>.4,null,{timeout:9000}).catch(async()=>{out('neotvorilo sa samo, otváram cez Share');await p.evaluate(()=>{LUMI2.S.inv.zosit=1;LUMI2.S.act=null});await bt(p,8)});
 const st=()=>p.evaluate(()=>LUMI2.S.note?'str'+LUMI2.S.note.pg:'zavretá');out('note open',await st());await p.waitForTimeout(700);
 await p.screenshot({path:`/home/user/t/kniha-${tag}.png`});
 for(let i=0;i<4;i++){await ax(p,0,1);await p.waitForTimeout(120);await ax(p,0,0);await p.waitForTimeout(500);out('stick right',i+1,await st())}
 for(const [nm,i] of [['share',8],['cross',0],['circle',1],['square',2],['triangle',3]]){if(!await p.evaluate(()=>!!LUMI2.S.note)){await bt(p,8);await p.waitForTimeout(700)}out('open',await st());await bt(p,i);out(nm,'->',await st(),'jh',await jh(p))}
 const x=()=>p.evaluate(()=>LUMI2.S.p.x);const a=await x();await ax(p,0,-1);await p.waitForTimeout(600);await ax(p,0,0);out('moves after book',Math.round(await x()-a));
 // schovať sa / list / ciferník
 await p.evaluate(()=>LUMI2.openDial());await p.waitForTimeout(600);await bt(p,0);out('dial cross keeps dial:',await p.evaluate(()=>!!LUMI2.S.dial));
 await p.evaluate(()=>{LUMI2.S.dial=null;LUMI2.S.letter={a:0}});await p.waitForTimeout(800);await p.screenshot({path:`/home/user/t/list-${tag}.png`});await bt(p,0);out('letter closed:',await p.evaluate(()=>!LUMI2.S.letter))})()]),
...(co==='2'?[['#dom2'],['#dom3']]:co==='3'?[['#dom4']]:[]).map(async([h])=>{const p=await mk(h);await ready(p);await bt(p,5);await p.waitForTimeout(6000);if(h==='#dom3')await p.waitForFunction(()=>!LUMI2.S.cut,null,{timeout:15000}).catch(()=>out('dom3 stále scéna'));
 let hi=0;const y0=await p.evaluate(()=>LUMI2.S.p.y);const k=await (async()=>{await p.evaluate(()=>{LOG.length=0;PAD.buttons[0].pressed=true});for(let i=0;i<14;i++){await p.waitForTimeout(40);hi=Math.max(hi,await p.evaluate(y0=>Math.max(LUMI2.S.p.jh||0,y0-LUMI2.S.p.y),y0))}await p.evaluate(()=>PAD.buttons[0].pressed=false);return p.evaluate(()=>LOG.join('+'))})();
 out(h,'cross',k,'výška',Math.round(hi),'| square',await bt(p,2),'| R1',await bt(p,5),'| up',await bt(p,12))}),
...(co!=='3'?[]:[(async()=>{const p=await mk('');await p.waitForTimeout(2500);await p.screenshot({path:`/home/user/t/menu-${tag}.png`});out('menu cross',await bt(p,0));await p.waitForTimeout(2500);out('po ✕ v menu',await p.evaluate(()=>location.hash+' video:'+!!document.querySelector('video')))})()])]);
await b.close()})().catch(e=>{console.log(e);process.exit(1)});
