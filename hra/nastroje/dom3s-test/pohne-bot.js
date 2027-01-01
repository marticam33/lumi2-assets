// bot prejde 2. verziu skúšky „Kto sa pohne“; node pohne-bot.js [počet hier] [t = ťarbavý hráč]
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>console.log('ERR',e.message,e.stack.split('\n')[1]));await p.goto('http://localhost:8141/');await p.waitForFunction(()=>window.SKOLA);await p.waitForTimeout(1500);
const M=+process.argv[2]||8,T=process.argv[3]==='t';for(let n=0;n<M;n++)console.log(JSON.stringify(await p.evaluate(([n,T])=>{const L=SKOLA,{S,keys,pressed}=L;L.stop=true;L.start0();let t=0,sm=0,od=0,nac=0,skr=0,was=0,wn=0,wh=0,wq=0,wc=0,hon=0,nan=0,log=[],zas=0,ul=0,ut=0;const pr=k=>{pressed[k]=true},hold=k=>{for(const q of 'LRUD')keys[q]=false;if(k)keys[k]=true},rn=(a,b)=>a+Math.random()*(b-a);
pr('D');while(!S.kon&&t<900){const p=S.p,U=L.U;hold();
 if(S.ul!==ul){log.push('u'+S.ul+'@'+(t|0));ul=S.ul}
 if(S.death&&!was){sm++;log.push('+'+(t|0)+'/'+p.f+'/'+(p.x|0))}was=!!S.death;if(S.nes&&!wn&&!S.uv)od++;wn=!!S.nes;const h=U.st==='honi';if(h&&!wh)hon++;wh=h;if(p.hid&&!wq)skr++;wq=!!p.hid;const nc=U.st==='nacuva'&&p.hid&&U.krok&&U.krok[1]===p.hid;if(nc&&!wc)nac++;wc=nc;
 const go=x=>{if(Math.abs(x-p.x)<22)return 1;const dk=L.DOS.find(d=>d.f===p.f&&(d.x-p.x)*(x-p.x)>0&&Math.abs(d.x-p.x)<95);hold(x>p.x?'R':'L');if(dk&&!p.jh&&!(T&&Math.random()<.5))pressed.U=pressed.J=true;return 0};
 if(S.uv||S.fin||S.death||S.nes||S.clona);
 else if(S.fl){if(S.fl.k===1)hold('D')}
 else if(S.kres){if(S.kres.t>1.4)pr('D')}
 else if(S.pz){if(Math.random()<.1&&S.pz.t>.5&&!S.pz.hot){const k=S.pz.k[S.pz.sel];pr(k.r?'U':'D')}}
 else if(S.kol&&!S.kol.ok){if(S.kol.t>(T?rn(.5,2):.5))pr('D')}
 else if(p.ber||p.tr&&p.auto);
 else if(S.gl){if(S.gl.t>.4&&Math.abs(S.gl.ph%1-.5)<(T?.3:.1))pr('D')}
 else if(p.tl){const d=Math.abs(U.x-p.x);if(U.on&&U.f===0&&L.vZornom())pr('D');else hold('L')}
 else if(p.tr)hold(p.tr.hore?'U':'D');
 else{const vid=L.vZornom(),pozor=U.on&&U.f===p.f&&!U.tr,d=Math.abs(U.x-p.x),chas=pozor&&U.st==='honi',z=i=>!L.ULO[i].z;
  const C=[];if(p.f>=0){if(S.ul<6){if(!S.kr[0])C.push([0,1085,'D']);if(z(3))C.push([0,283,'D']);if(S.ruk)C.unshift([0,300,'D']);if(z(2))C.push([0,840,'D']);if(!S.dok)C.push([0,S.deb+92,'D']);else if(z(0))C.push([0,1925,'D']);if(z(1)&&S.mk)C.push([0,1535,'D']);if(!S.mk)C.push([1,2300,'D']);if(z(4))C.push([1,375,'D']);if(z(5))C.push([1,2490,'D'])}else if(!S.mes)C.push([1,1255,'D']);else if(!S.kl)C.push([1,1330,'D']);else C.push([0,2105,'D'])}else C.push([-1,S.vol?960:1330,'D']);
  const c=(S.ruk?C:C.sort((a,b)=>(a[0]!==p.f)*4000+Math.abs(a[1]-p.x)-(b[0]!==p.f)*4000-Math.abs(b[1]-p.x)))[0];
  const blz=L.POD.map(q=>({f:q.f,x:q.x})).concat(L.HID.map(q=>({f:q.f,x:q.x}))).filter(q=>q.f===p.f).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0];
  if(p.hid){const me=nc||U.on&&U.f===p.f&&[U.krok,U.plan[0]].some(k=>k&&k.dyn)||U.krok&&U.krok[1]===p.hid&&d<260;if(nc&&U.nt>.8&&U.nt<3.15){if(!(T&&Math.random()<.35))hold('D')}else if(me);else if(!z(4)||p.hid.t!=='v'){if(p.hid.t==='r'&&z(5)){if(Math.random()<.1)pr('U')}else if(!chas&&!(pozor&&(d<430||vid))&&U.st!=='honi')pr(p.hid.x>2600?'L':p.hid.x<500?'R':c[1]>p.x?'R':'L')}}
  else if(p.pod){if(!chas&&U.st!=='preh'&&!(pozor&&(d<430&&!(d>150&&(U.x-p.x)*U.dir>0)||vid)))pr(c[1]>p.x?'R':'L')}
  else if(U.on&&p.f===U.f&&!chas&&!vid&&[U.krok,U.plan[0]].some(k=>k&&k.dyn)&&L.HID.some(q=>q.f===p.f)){const q=L.HID.filter(q=>q.f===p.f).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0];if(go(q.x))pr('D')}
  else if(chas&&p.f>=0&&!U.vel){if(blz&&d>320&&Math.abs(blz.x-p.x)<d-250){if(go(blz.x))pr('D')}else if(p.f===0?p.x>U.x:p.x<1716||U.x>1716&&p.x<U.x){if(go(p.f?1716:2530))pr(p.f?'D':'U')}else go(p.x<U.x?120:2730)}
  else if(pozor&&!U.vel&&!chas&&(vid||U.st==='obzor')&&!(T&&Math.random()<.04)&&!p.jh){zas+=1/30}
  else if(pozor&&!chas&&d<620&&(U.x-p.x)*(c[1]-p.x)>0&&(U.x-p.x)*U.dir<0&&blz&&p.f===c[0]){if(go(blz.x))pr('D')}
  else if(pozor&&!U.vel&&!chas&&d<230&&(U.x-p.x)*((c[0]===p.f?c[1]:p.f?1716:2530)-p.x)>0){}
  else if(p.f<c[0]){if(go(2530))pr('U')}else if(p.f>c[0]){if(p.f===0){if(go(2105))pr('D')}else if(go(1716))pr('D')}
  else if(go(c[1]))pr(c[2])}
 L.update(1/30);t+=1/30;if(!isFinite(p.x+p.y+U.x+U.y+S.cam+S.camY+S.Z+L.FI.x+S.deb))nan=1}
 L.render();return {n,t:Math.round(t),smrt:sm,odneseny:od,honicky:hon,skryse:skr,pocuval:nac,stal:Math.round(zas),ul:S.ul,kon:!!S.kon,nan,log:log.join(' '),z:S.kon?'':[S.p.f,S.p.x|0,U0(),S.mes,S.pok,S.deb|0,S.mk]};function U0(){const U=L.U;return [U.st,U.f,U.x|0].join()}},[n,T])));
console.log('ms',await p.evaluate(()=>{const L=SKOLA;L.start0();L.S.fl=null;L.S.uv=0;L.S.tma=1;const t=performance.now();for(let i=0;i<60;i++){L.update(1/60);L.render()}document.getElementById('c').getContext('2d').getImageData(0,0,1,1);return (performance.now()-t)/60}));await b.close()})()
