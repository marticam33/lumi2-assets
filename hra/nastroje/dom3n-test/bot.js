const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(let run=0;run<4;run++){const c=await b.newContext({viewport:{width:1280,height:720}});const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message,(e.stack||'').split('\n')[1]));await p.goto('http://localhost:8123/#dom3');await p.waitForFunction(()=>window.LUMI2);await p.waitForTimeout(400);
console.log(run,await p.evaluate((run)=>{const L=LUMI2,S=L.S,K=L.keys,P=L.pressed,dt=1/30;L.stop=true;const ev=[];let t=0,deaths=0,wasD=false,hidT=0,lastTask='',taskT=0,hides=0;const cnt={};
 window.LUMI2HUB.koniec=()=>{};
 const T=()=>{const q=S.q;if(q.popl===0)return ['dvere',4,300];if(q.popl===1)return ['poklop',4,190];if(!q.dole)return ['dole',4,196];if(!q.mre)return ['páku',0,1670];if(!q.lano)return ['hrabať',0,2300];if(!q.kk)return ['kľúčik',1,790];if(!q.cap)return ['odomknúť',2,600];if(!q.kv)return ['policu',2,2380];
  if(S.nes)return S.p.f===1?['výťahu',1,2058]:q.vez?['poskladať',3,3110]:['vežu',3,2770];
  if(q.vyt===0)return q.srd?['zdvihnúť',q.srd.f,q.srd.x]:['hák',1,2470];if(q.vyt===1)return ['Fifa',1,2058];if(!q.lav)return ['páku',3,2330];if(!q.vez)return ['vežu',3,2770];if(q.srd&&q.srd.f===3&&q.srd.x<2838&&q.vyt===3)return ['zdvihnúť',3,q.srd.x];if(q.vyt===2)return ['vybrať',3,2058];if(!q.zvon)return ['poskladať',3,3110];return ['von',1,3600]};
 const step=()=>{L.update(dt);t+=dt};
 while(t<1500&&!S.q.zav){K.L=K.R=K.U=K.D=false;const p=S.p,u=L.U;if(S.death&&!wasD){deaths++;ev.push('SMRŤ '+S.death.typ+' pri '+lastTask+' f'+p.f+' x'+(p.x|0)+' t'+(t|0))}wasD=!!S.death;if(S.kohut){S.kohut=0;S.lives=3;S.flash=1.4}
  if(S.cut||S.act||S.death||S.flash>0||S.ruka||p.pad||p.kopa>0||S.auto){step();continue}
  if(S.mini){const m=S.mini;if(m.f===0)P.D=true,m.sel=m.mam.length;else if(m.f===1){m.P.forEach((d,i)=>{if(d.spr!=null&&m.f===1){const c=d.k?d.spr:d.spr%2;let g=0;while((d.k?d.r:d.r%2)!==c&&g++<4&&m.f===1)L.otocLano(i%5,i/5|0)}})}step();continue}
  if(S.aim){const a=S.aim,y=L.uhol(),r={x:p.x+30,y:p.y-140};let h=1e9;for(let k=0;k<2;k+=.02)h=Math.min(h,Math.hypot(r.x+Math.cos(y)*a.v*k-a.c.tx,r.y-Math.sin(y)*a.v*k+750*k*k-a.c.ty));if(h<30&&a.t>.4)P.D=true;step();continue}
  if(p.tr){K.U=p.tr.hore;K.D=!p.tr.hore;step();continue}
  // ľudský odhad nebezpečenstva
  const d=u.x-p.x,ad=Math.abs(d),zle=u.on&&!S.q.zvon&&u.f===p.f&&(u.st==='honi'||u.st==='pozri'&&ad<900||ad<900&&Math.sign(-d)===u.dir||ad<350);
  if(p.hide){hidT+=dt;const n=p.hide;const pr=u.on&&u.f===p.f&&(ad<520||u.st!=='chod'&&ad<800||Math.sign(-d)===u.dir&&ad<1000);if(!pr&&hidT>1.2||hidT>25)P.U=true;step();continue}hidT=0;
  if(zle&&!S.nes){const hs=L.NAB.filter(n=>n.h&&n.f===p.f&&(n.x-p.x)*d<0||n.h&&n.f===p.f&&Math.abs(n.x-p.x)<Math.abs(n.x-u.x)-80).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0];if(hs&&!(p.f===3&&S.q.lav===0&&(hs.x-2560)*(p.x-2560)<0)){const n=L.near();if(n&&n.lab.includes('schovať')&&!p.jh){P.D=true;hides++;step();continue}const q=hs.x-p.x;K.R=q>8;K.L=q<-8;step();continue}}
  const [w,f,x]=T();if(w!==lastTask){lastTask=w;taskT=t;ev.push(w+'@'+(t|0))}if(t-taskT>240){ev.push('ZASEKNUTÝ '+w+' f'+p.f+' x'+(p.x|0)+' '+JSON.stringify(S.q)+' '+(L.near()||{}).lab);break}
  let tx=x,k=null;if(p.f!==f){const up=f>p.f;tx={'0u':1745,'1u':1790,'2u':2424,'1d':1456,'2d':1478,'3d':2128}[p.f+(up?'u':'d')];k=up?'U':'D'}
  const q=tx-p.x;if(Math.abs(q)<(k?16:14)){if(Math.abs(p.vx)>10||p.jh){step();continue}P[k||'D']=true;step();continue}K.R=q>0;K.L=q<0;
  for(const n of L.PAS)if(n.f===p.f&&!p.jh&&!S.nes&&(n.x-p.x)*Math.sign(q)>40&&(n.x-p.x)*Math.sign(q)<95)P.U=true;if(L.GLO.st&&p.f===2&&Math.abs(L.GLO.x-p.x)<130&&!p.jh)P.U=true;
  if(p.f===3&&L.KNI.t>0&&L.KNI.t<1.3&&Math.abs(p.x-1755)<140&&Math.abs(p.x-1755)>50)K.L=K.R=false;
  if(p.f===1&&Math.abs(p.x-2790)<230&&Math.abs(p.x-2790)>150){const kx=2790-105*Math.cos(S.t*2.2),v=Math.sin(S.t*2.2);if(!(v*Math.sign(q)<-.2&&Math.abs(kx-2790)<70))K.L=K.R=false}
  step()}
 return JSON.stringify({t:t|0,deaths,hides,zav:S.q.zav,ul:S.q.ul.length,fo:S.q.fo.length,ev})},run));await c.close()}await b.close()})()
