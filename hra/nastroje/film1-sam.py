#!/usr/bin/env python3
"""Film 1 sa po výbere Domu 2 spustí sám, bez ďalšieho ťuknutia (marti 31. 12. 00:47). Hrá ho hub.js priamo na mape, lebo po načítaní novej stránky prehliadač zvuk bez ťuknutia nepustí.
Použitie: film1-sam.py <priečinok hra>"""
import sys,re
R=sys.argv[1]+'/js/'
def ed(f,*p):
    s=open(R+f).read()
    for a,b in p:assert s.count(a)==1,(f,s.count(a),a[:70]);s=s.replace(a,b)
    open(R+f,'w').write(s)
d=open(R+'dom1n.js').read();T=re.search(r'const FTIT1=(\[\[.*?\]\]);',d)[1]
ed('dom1n.js',('const FTIT1='+T+';','const FTIT1=window.FILM1TIT;'),("if(localStorage.getItem('lumi2.film1')==null)localStorage.setItem('lumi2.film1','1')","localStorage.setItem('lumi2.film1','1')"))
ed('jazyk.js',("window.JAZYK={get l(){return L},","window.JAZYK={get l(){return L},t:TR,"))
ed('hub.js',("window.LUMI2HUB={koniec:koniecHry,",'''// ===== film Domu 1 pred Domom 2 (marti 31. 12. 00:47: po kliknutí na Dom 2 ide film sám) =====
window.FILM1TIT='''+T+''';
let ticho=()=>{},filmIde=0;
// film príde po dokončení Domu 1 a vždy, keď sa Dom 2 začína od začiatku; rozohraný Dom 2 pokračuje bez neho
const filmTreba=()=>store.get('lumi2.film1')===1||!(store.get('lumi2.postup')||{}).dom2;
function film1(hotovo){if(filmIde)return;filmIde=1;ticho();const set=store.get('lumi2.set')||{},tr=t=>window.JAZYK&&JAZYK.t?JAZYK.t(t):t,el=(css,t)=>{const e=document.createElement('div');e.style.cssText=css;e.textContent=t||'';return e};
  const w=el('position:fixed;inset:0;background:#000;z-index:99;display:grid;place-items:center;touch-action:none'),v=document.createElement('video'),nac=el("position:absolute;color:#f3e9d2;font:600 22px 'EB Garamond',Georgia,serif",tr('Načítavam film…')),
    ti=el("position:absolute;left:50%;bottom:7%;transform:translateX(-50%);max-width:88vw;padding:.15em .8em;background:#0000008c;color:#f3e9d2;font:600 clamp(18px,4.2vh,34px)/1.45 'EB Garamond',Georgia,serif;text-align:center;visibility:hidden"),
    sk=el("position:absolute;right:24px;bottom:16px;color:#f3e9d2;opacity:.6;font:600 18px 'EB Garamond',Georgia,serif;visibility:hidden",tr('Preskočiť ›')),zv=el('position:absolute;left:50%;top:16px;transform:translateX(-50%);padding:8px 18px;border-radius:12px;background:#1b1426ee;font-size:26px;visibility:hidden','🔇');
  v.playsInline=true;v.preload='auto';v.src=(v.canPlayType('video/mp4; codecs="avc1.4D401F"')?'video/dom1-film.mp4':'video/dom1-film.webm')+'?v=2615s';v.volume=set.mute?0:Math.min(1,set.sfx??1);
  v.style.cssText='width:100%;height:100%;object-fit:'+(matchMedia('(pointer:coarse)').matches&&innerWidth>innerHeight?'cover':'contain');w.append(v,ti,sk,zv,nac);document.body.append(w);
  let end=0,bezi=0,nemy=0;const fin=()=>{if(end)return;end=1;try{v.pause()}catch(e){}store.set('lumi2.film1',2);hotovo()};
  const zvuk=()=>{if(nemy){nemy=0;v.muted=false;zv.style.visibility='hidden';v.play().catch(()=>{});return true}},preskoc=()=>{if(zvuk())return;if(bezi&&performance.now()-bezi>1200)fin()};
  v.onplaying=()=>{if(!bezi)bezi=performance.now();nac.remove();sk.style.visibility='visible'};v.onended=fin;v.onerror=fin;setTimeout(()=>{if(!bezi){sk.style.visibility='visible';bezi=1}},12000);
  w.addEventListener('pointerdown',preskoc);addEventListener('keydown',e=>{e.stopImmediatePropagation();e.preventDefault();if(!e.repeat&&['Escape','ArrowDown','Enter','Space','KeyE'].includes(e.code))preskoc()},true);
  const krok=()=>{if(end)return;const t=v.currentTime,T=FILM1TIT;let x='';for(let i=0;i<T.length;i++)if(t>=T[i][0]&&t<(i+1<T.length?T[i+1][0]:51.5)){x=T[i][1];break}x=x&&set.sub!==false?tr(x):'';if(ti.textContent!==x){ti.textContent=x;ti.style.visibility=x?'visible':'hidden'}requestAnimationFrame(krok)};krok();
  // na telefóne platí ťuknutie až pri pustení prsta: skúsi to hneď, potom pri pustení, a ak nič nepríde (ovládač), pustí film aspoň bez zvuku
  v.play().catch(()=>{let c=0;const znova=()=>{if(c||end)return;c=1;removeEventListener('pointerup',znova,true);removeEventListener('click',znova,true);v.play().catch(nemo)},nemo=()=>{c=1;if(end)return;v.muted=true;nemy=1;zv.style.visibility='visible';v.play().catch(fin)};
    addEventListener('pointerup',()=>setTimeout(znova,0),{capture:true,once:true});addEventListener('click',znova,true);setTimeout(()=>{if(!c)nemo()},900)})}
window.LUMI2HUB={koniec:koniecHry,'''),
("/* marti 27. 12.: po výbere Domu 2 sa raz prehrá film Domu 1 (hrá ho dom1n.js) */if(n===2&&store.get('lumi2.film1')===1){store.set('lumi2.film1',2);location.hash='dom1n-film';location.reload();return}","if(n===2&&location.hash!=='#dom1n-film'&&filmTreba()){film1(()=>{location.hash='dom2';location.reload()});return}"),
("  let title=location.hash!=='#mapa',titleT=0,fade=0;","  ticho=()=>{MUS.pause();MUSM.pause();MUS.play=MUSM.play=()=>Promise.resolve();if(window.LUKA)LUKA.ticho()};\n  let title=location.hash!=='#mapa',titleT=0,fade=0;"))
