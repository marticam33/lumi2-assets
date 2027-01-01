// bot prejde skúšku „Kto sa pohne“; node pohne-bot.js [počet hier] [t = ťarbavý hráč]
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('http://localhost:8141/');await p.waitForFunction(()=>window.SKOLA);await p.waitForTimeout(1200);
const M=+process.argv[2]||8,T=process.argv[3]==='t';for(let n=0;n<M;n++)console.log(JSON.stringify(await p.evaluate(([n,T])=>{const L=SKOLA,{S,keys,pressed}=L;L.stop=true;L.start0();let t=0,sm=0,od=0,ins=0,kol=0,was=0,wn=0,wk=0,nan=0,log=[],rt=0,lad='',hon=0,wh=0;const pr=k=>{pressed[k]=true},hold=k=>{for(const q of 'LRUD')keys[q]=false;if(k)keys[k]=true};
pr('D');while(!S.kon&&t<700){const p=S.p,U=L.U;hold();
 if(S.death&&!was){sm++;log.push([t|0,p.f,p.x|0])}was=!!S.death;if(S.nes&&!wn&&!S.uv)od++;wn=!!S.nes;if(S.kol&&!wk)kol++;wk=!!S.kol;const h=U.st==='honi';if(h&&!wh){hon++;log.push('h'+(t|0)+'/'+p.f+'/'+(p.x|0)+'/'+(U.x|0)+(U.vel?'v':''))}wh=h;
 const go=x=>{if(Math.abs(x-p.x)<22)return 1;const dk=L.DOS.find(d=>d.f===p.f&&Math.abs(d.x-p.x)<110&&(d.x-p.x)*(x-p.x)>0);hold(x>p.x?'R':'L');if(dk&&!p.jh&&!(T&&Math.random()<.5)&&Math.abs(dk.x-p.x)<95){pressed.U=pressed.J=true}return 0};
 if(S.uv||S.fin||S.death||S.nes||S.clona);
 else if(S.pz){if(Math.random()<.1&&S.pz.t>.5&&!S.pz.hot){const k=S.pz.k[S.pz.sel];pr(k.r?'U':'D')}}
 else if(S.kol&&!S.kol.ok){if(S.kol.t>(T?rnd2(.5,2):.5))pr('D')}
 else if(p.ber||p.tr&&p.auto);
 else if(p.tr)hold(p.tr.hore?'U':'D');
 else{const vid=L.vZornom(),pozor=U.on&&U.f===p.f&&!U.tr,d=Math.abs(U.x-p.x),pr2=pozor&&U.st==='honi';
  const c=S.ul<6?L.ULO.filter(u=>!u.z).sort((a,b)=>(a.f!==p.f)*4000+Math.abs(a.x-p.x)-(b.f!==p.f)*4000-Math.abs(b.x-p.x))[0]:!S.mes?{f:1,x:1255}:!S.kl?{f:1,x:1330}:S.pok<2&&p.f>=0?{f:0,x:2105}:{f:-1,x:S.vol?960:1330};
  const pods=L.POD.concat([{f:0,x:600}]).filter(q=>q.f===p.f),pd=pods.sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0];
  if(p.pod){if(!pr2&&U.st!=='preh'&&!(pozor&&(d<430&&!(d>150&&(U.x-p.x)*U.dir>0)||vid)))pr(c.x>p.x?'R':'L');}
  else if(pr2&&p.f>=0&&!U.vel){if(pd&&d>320&&Math.abs(pd.x-p.x)<d-280){if(go(pd.x))pr('D')}else if(p.f===0?p.x>U.x:p.x<1716||U.x>1716&&p.x<U.x){if(go(p.f?1716:2530))pr(p.f?'D':'U')}else go(p.x<U.x?120:2730)}
  else if(pozor&&!U.vel&&!pr2&&(vid||U.st==='obzor')&&!(T&&Math.random()<.04)){}
  else if(pozor&&!pr2&&d<620&&(U.x-p.x)*(c.x-p.x)>0&&(U.x-p.x)*U.dir<0&&pd&&p.f===c.f){if(go(pd.x))pr('D')}
  else if(p.f<c.f){if(go(2530))pr('U')}else if(p.f>c.f){if(p.f===0){if(go(2105))pr('D')}else if(go(1716))pr('D')}
  else if(go(c.x))pr('D')}
 L.update(1/30);t+=1/30;if(!isFinite(p.x+p.y+U.x+U.y+S.cam+S.camY+S.Z+L.FI.x))nan=1}
 function rnd2(a,b){return a+Math.random()*(b-a)}
 L.render();return {n,t:Math.round(t),smrt:sm,odneseny:od,koleno:kol,honicky:hon,ul:S.ul,kl:S.kl,kon:!!S.kon,nan,log:log.join(' '),z:S.kon?'':[S.p.f,S.p.x|0,L.U.st,L.U.f,L.U.x|0,S.mes,S.pok]}},[n,T])));
console.log('ms',await p.evaluate(()=>{const L=SKOLA;L.start0();L.S.uv=0;const t=performance.now();for(let i=0;i<60;i++){L.update(1/60);L.render()}document.getElementById('c').getContext('2d').getImageData(0,0,1,1);return (performance.now()-t)/60}));await b.close()})()
