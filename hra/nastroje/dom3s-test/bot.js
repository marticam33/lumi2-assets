// bot prejde celú školu ako človek; jeden beh = jedna hra
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('http://localhost:8140/');await p.waitForTimeout(1500);
for(let n=0;n<12;n++)console.log(JSON.stringify(await p.evaluate(n=>{const L=SKOLA,{S,keys,pressed,HID}=L;L.stop=true;S.fin=null;document.getElementById('znova').click();let sm=0,gl=0,t=0,hid=0,nan=0,was=0,vis=0,pes=0,log=[];const hold=k=>{for(const q of ['L','R','U','D'])keys[q]=false;if(k)keys[k]=true},pr=k=>{pressed[k]=true};
while(!S.kon&&t<400){const U=L.U,p=S.p,FI=L.FI,G=L.GL;hold();if(S.death&&!was){sm++;if(S.death.typ)gl++;log.push([t|0,S.death.typ||'u',p.f,p.x|0])}was=!!S.death;
 if(U.on&&U.f===FI.f&&U.st==='plan'&&U.al>=1&&FI.st==='za'&&!FI.vn&&!FI.tr)pes+=1/30;if(p.hide&&p.hide.t==='j')vis+=1/30;
 const c=S.mam?[2,640]:[L.SRD.f,L.SRD.x],nebez=U.on&&U.f===p.f&&!(U.pise&&Math.abs(U.x-p.x)>140)&&U.st!=='odide',go=x=>{if(Math.abs(x-p.x)>30)hold(x>p.x?'R':'L');else return true};
 if(S.uv||S.fin);else if(p.hide){hid+=1/30;if(p.hide.t==='s'&&U.lk&&U.lk===p.hide&&!p.pre&&U.at>.5&&n%2===0)pr(p.hide.i?'L':'R');else if(!nebez&&p.hk>=1){if(p.hide.t==='l'&&U.pise&&p.x>770)hold('L');else pr('D')}}
 else if(p.tr)hold(p.f>c[0]?'D':'U');
 else if(nebez&&!(S.safeT>1)){const h=HID.filter(h=>h.f===p.f).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0];if(h&&go(h.x)&&!S.death)pr('D');if(n%3===0)pr('F')}
 else if(p.f<c[0]){const x=p.f?440:2530;if(go(x))pr('U')}else if(p.f>c[0]){if(go(1716))pr('D')}else if(Math.abs(c[1]-p.x)>30?go(c[1]):1)pr('D');
 if(n%4&&p.f===1&&!p.hide&&G.st==='ide'&&(G.x-p.x)*G.s<0&&Math.abs(G.x-p.x)<150)pr('U'),pressed.J=true;
 L.update(1/30);if(!isFinite(p.x+p.y+U.x+U.y+FI.x+FI.y+S.cam+S.camY+S.Z))nan=1;t+=1/30}
L.render();return {n,t:Math.round(t),smrt:sm,globus:gl,skryty:Math.round(hid),stojan:Math.round(vis),fifoVonku:+pes.toFixed(1),ulomky:S.ul,srdce:L.SRD.f+'/'+L.SRD.x,kon:!!S.kon,nan,log:log.join(' '),z:S.kon?'':[S.p.f,S.p.x|0,L.U.st]}},n)));
console.log('ms',await p.evaluate(()=>{const L=SKOLA;document.getElementById('znova').click();const t=performance.now();for(let i=0;i<100;i++){L.update(1/60);L.render()}document.getElementById('c').getContext('2d').getImageData(0,0,1,1);return (performance.now()-t)/100}));await b.close()})()
