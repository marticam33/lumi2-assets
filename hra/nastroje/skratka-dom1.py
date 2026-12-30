#!/usr/bin/env python3
"""SKÚŠOBNÁ skratka do finále Domu 1 (marti 31. 12. 00:43): tlačidlo „⏭ Finále“ alebo trikrát K. PRED VYDANÍM ODSTRÁNIŤ (skratka-dom1.py <hra> von)."""
import sys
p=sys.argv[1]+'/js/dom1n.js';s=open(p).read()
A="// hračky ako nástrahy: treba ich preskočiť"
K='''// ===== SKÚŠKA: skratka do finále (marti 31. 12. 00:43), pred vydaním odstrániť =====
if(!FILMMODE){const b=document.createElement('button');b.textContent='⏭ Finále';b.title='Skúška: rovno k zrkadlu po polnoci';b.style.cssText="position:fixed;right:12px;top:78px;z-index:4;min-height:44px;padding:6px 16px;border-radius:22px;border:2px solid #c9a24a;background:#17111fdd;color:#f3e9d2;font:600 19px 'EB Garamond',Georgia,serif;cursor:pointer;touch-action:manipulation";
  const chod=()=>{const p=S.p;b.blur();if(S.end||S.room||S.dial||S.death||S.skus)return;saveGame();S.skus=1;b.remove();S.emerge=0;S.act=null;S.msg=null;S.elaSaid=1;S.tst=1;S.safeT=30;Object.assign(p,{hide:null,f:3,x:1290,y:FY(3,1290),vx:0,jh:0,mode:'walk',face:-1,alpha:1});S.camSnap=1;GR.t=Math.max(GR.t||0,40);midnight()};
  b.addEventListener('click',chod);document.body.append(b);addEventListener('hashchange',()=>b.remove());
  let n=0,t=0;addEventListener('keydown',e=>{if(e.code!=='KeyK'||e.repeat)return;const c=performance.now();n=c-t<900?n+1:1;t=c;if(n>2)chod()})}
// ===== koniec skúšky =====
'''
G=("function saveGame(){if(S.end||","function saveGame(){if(S.skus||S.end||")
if len(sys.argv)>2:s=s.replace(K,'').replace(G[1],G[0])
else:
    assert s.count(A)==1 and s.count(G[0])==1;s=s.replace(A,K+A).replace(*G)
open(p,'w').write(s)
