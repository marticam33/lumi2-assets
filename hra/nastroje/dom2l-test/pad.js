// minihry Domu 2 so simulovaným ovládačom: node pad.js
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>console.log('CHYBA',e.message));
await p.addInitScript(()=>{const P={id:'DualSense Wireless Controller',mapping:'standard',connected:true,index:0,axes:[0,0,0,0],buttons:Array.from({length:18},()=>({pressed:false}))};window.PAD=P;navigator.getGamepads=()=>[P];addEventListener('load',()=>setTimeout(()=>{const e=new Event('gamepadconnected');e.gamepad=P;dispatchEvent(e)},300))});
await p.goto('http://localhost:8799/index.html#dom2');await p.waitForTimeout(5000);
const W=ms=>p.waitForTimeout(ms),bt=async i=>{await p.evaluate(i=>PAD.buttons[i].pressed=true,i);await W(70);await p.evaluate(i=>PAD.buttons[i].pressed=false,i);await W(70)},ax=(x,y)=>p.evaluate(([x,y])=>{PAD.axes[0]=x;PAD.axes[1]=y},[x,y]),z=()=>p.evaluate(()=>{const z=LUMI2.S.sk;return z&&{kur:z.kur,sel:z.sel,tah:z.tah,an:!!z.an,h:z.h.length,rada:z.rada&&z.rada.m,done:z.done>0}}),sh=n=>p.screenshot({path:'/tmp/mz/'+n+'.jpg',type:'jpeg',quality:80});
const flik=async(x,y=0)=>{await ax(x,y);await W(80);await ax(0,0);await W(60)};
await p.evaluate(()=>{LUMI2.S.msg=null;LUMI2.otvorSk()});await W(700);
await p.evaluate(()=>{const z=LUMI2.S.sk;z.a=[[0,1],[1,0,2],[2,3,4],[3,4,0],[4,1,2],[3],[]];z.z0=z.a});// pevné zadanie na pohyb
await ax(1,.3);await W(1600);await ax(0,0);await W(80);console.log('držím vpravo → kraj 6?',(await z()).kur);await flik(-1);await bt(0);console.log('✕ na 5: zdvihnuté',await z());await sh('pad1');
await flik(-1,-.8);await W(250);await sh('pad2');console.log('šikmo vľavo hore: len posun',await z());
await ax(-1,.7);await W(1500);await sh('pad3');await ax(0,0);await W(100);console.log('držím vľavo → 0, stále v ruke',await z());
await bt(0);console.log('zle (iná farba) → vymení',await z());await bt(1);await W(300);console.log('○ zavrie',await z());
await p.evaluate(()=>LUMI2.otvorSk());await W(600);const kam=async t=>{for(let i=0;i<9;i++){const q=await z();if(!q||q.kur===t)return;await flik(q.kur<t?1:-1)}};
const tahy=await p.evaluate(()=>LUMI2.skCesta(LUMI2.S.sk.a));let n=0;for(const [i,j] of tahy){await kam(i);await bt(0);await kam(j);if(n===0)await W(200);await bt(0);if(n===0){await W(250);await sh('pad4')}for(let k=0;k<40&&(await z()).an;k++)await W(60);
 if(n===0){await bt(3);const q=await z();console.log('△ späť',q.h,q.tah);await kam(i);await bt(0);await kam(j);await bt(0);for(let k=0;k<40&&(await z()).an;k++)await W(60);await bt(5);console.log('R1 rada',(await z()).rada)}n++}
console.log('vyriešené páčkou',(await z()).done,'ťahov',tahy.length);await W(4200);
// mozaika
await p.evaluate(()=>{const L=LUMI2,S=L.S;S.act=null;S.fire=S.fire.map(()=>30);L.P.nv=999;L.GLA.forEach(q=>q.got=1);L.B.st='volna';L.tp(3,1590);S.camSnap=1});await W(300);await bt(2);for(let i=0;i<40&&!(await p.evaluate(()=>!!LUMI2.S.pz));i++)await W(100);await W(600);await sh('pad5');
let k=0;for(;k<60;k++){const s=await p.evaluate(()=>{const z=LUMI2.S.pz;return z?[z.done>0,z.k[z.sel].r,z.sel]:null});if(!s||s[0])break;if(s[1])await bt(3);else await bt(0)}
console.log('mozaika △ ✕ krokov',k,'zle',await p.evaluate(()=>LUMI2.S.pz&&[LUMI2.S.pz.zle,LUMI2.S.pz.done>0]));await b.close()})()
