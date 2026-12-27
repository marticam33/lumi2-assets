const fs=require('fs'),ac=require('acorn'),w=require('acorn-walk');
const f=process.argv[2],s=fs.readFileSync(f,'utf8'),t=ac.parse(s,{ecmaVersion:'latest',locations:true});const seen=new Map();
const add=(v,n)=>{if(!/[a-zA-ZáéíóúýčďľňšťžäôÁÉÍÓÚÝČĎĽŇŠŤŽ]{2}/.test(v))return;if(!/[áéíóúýčďľĺŕňšťžäôÁÉÍÓÚÝČĎĽŇŠŤŽ …„]/.test(v)&&!/^[A-Z][a-z]+[.!]?$/.test(v))return;if(/EB Garamond|serif|px|rgba|#[0-9a-f]{3}|^M\d|gradient|^\w+ [\w-]+$/.test(v)&&!/[áéíóúýčďľňšťž]/.test(v))return;if(!seen.has(v))seen.set(v,n.loc.start.line)};
w.simple(t,{Literal(n){if(typeof n.value==='string')add(n.value,n)},TemplateLiteral(n){add('`'+s.slice(n.start,n.end)+'`',n)}});
for(const[k,l]of [...seen].sort((a,b)=>a[1]-b[1]))console.log(l+'\t'+k.replace(/\n/g,'\\n').slice(0,1500));
