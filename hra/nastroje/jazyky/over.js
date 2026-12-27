// overí, že každá slovenská veta z kódu má preklad (statický výpis)
const {chromium}=require('playwright'),fs=require('fs'),cp=require('child_process');(async()=>{const b=await chromium.launch(),p=await b.newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(500);const J='t/hra/js/';
for(const f of ['hub','dom1n','dom2l','mini','atlas','menu-luka']){const o=cp.execSync(`node ext.js ${J}${f}.js`,{maxBuffer:1e8}).toString().split('\n').map(l=>l.slice(l.indexOf('\t')+1)).filter(Boolean);
 const r=await p.evaluate(o=>{JAZYK.set('en');const e=o.filter(s=>TR(s)===s);JAZYK.set('de');const d=o.filter(s=>TR(s)===s);return [e,d]},o);console.log('==',f,o.length);console.log([...new Set([...r[0],...r[1]])].join('\n').slice(0,5000))}
const dup=await p.evaluate(()=>{const S=new Set(),r=[];for(const z of JAZYK.slova){if(z.length!==3||z.some(x=>!x))r.push(z);if(S.has(z[0]))r.push('2x '+z[0]);S.add(z[0])}return r});console.log('chyby slovníka',dup);await b.close()})()
