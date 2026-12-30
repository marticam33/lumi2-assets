#!/usr/bin/env python3
"""SKÚŠOBNÉ tlačidlo „⏭ Finále“ v Dome 2 (marti 31. 12. 00:50), to isté ako trikrát K. PRED VYDANÍM ODSTRÁNIŤ (skratka-dom2.py <hra> von), aj skratku K v postup.js."""
import sys
p=sys.argv[1]+'/js/dom2l.js';s=open(p).read()
A="if(kn<3)return;konec=1;const j=";B="if(kn<3)return;finale()});function finale(){konec=1;const j="
C="hl:HL.map(q=>[q.co,1,1])});location.reload()});";D='''hl:HL.map(q=>[q.co,1,1])});location.reload()}
  if(!(S.kon>0)){const b=document.createElement('button');b.textContent='⏭ Finále';b.title='Skúška: rovno k mozaike';b.style.cssText="position:fixed;right:12px;top:166px;z-index:4;min-height:44px;padding:6px 16px;border-radius:22px;border:2px solid #c9a24a;background:#17111fdd;color:#f3e9d2;font:600 19px 'EB Garamond',Georgia,serif;cursor:pointer;touch-action:manipulation";const vse=()=>SHARDS.every(q=>q.got)&&GLA.every(q=>q.got)&&lit(PEC);b.addEventListener('click',()=>{b.blur();if(!vse())return finale();if(S.kon>0||S.death)return;S.act=null;S.msg=null;S.pz=null;S.vitr=1;S.kon=.01;b.remove()});document.body.append(b);addEventListener('hashchange',()=>b.remove());const kuk=setInterval(()=>{if(S.kon>0){b.remove();clearInterval(kuk)}else b.textContent=vse()?'⏭ Film':'⏭ Finále';b.style.display=S.sk?'none':''},400)}'''
P=[(A,B),(C,D)]
for a,b in (P if len(sys.argv)<3 else [(b,a) for a,b in P]):assert s.count(a)==1,a[:50];s=s.replace(a,b)
open(p,'w').write(s)
