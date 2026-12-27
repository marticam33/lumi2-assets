#!/usr/bin/env python3
"""Zapojí jazyky do živej kópie hry: uprav.py <hra>. Mení hub.js, index.html, pridá js/jazyk.js, hlasy a videá."""
import sys,shutil,os,base64,re
H=sys.argv[1]+'/';B='/home/user/jz/'
p=H+'js/hub.js';s=open(p).read()
def z(a,b,n=1):
    global s;assert s.count(a)==n,(s.count(a),a[:80]);s=s.replace(a,b)
if 'JAZYK' not in s:
    z("BY=()=>VH-40-items().length*(BH+12);","BY=()=>VH-98-items().length*(BH+12);\n  // vlajky jazykov pod tlačidlami ako v LUMI 1 (marti 27. 12. 23:51), prepína ich aj kláves L a riadok Jazyk v Nastaveniach\n  const FW=46,flagR=i=>[BX+BW/2+(i-1)*72-34,VH-106,68,54];let fHover=-1;")
    z("['Titulky','sub'],['Úsporný","['Titulky','sub'],['Jazyk','lang'],['Úsporný")
    z("else if(k==='lite'){SET.lite=!SET.lite;saveSet()}","else if(k==='lang')JAZYK.dalsi(d||1);else if(k==='lite'){SET.lite=!SET.lite;saveSet()}")
    z("const SX=VW/2-300,SY=150;","const SX=VW/2-300,SY=110,SH=506;")
    z("[SX,SY,600,440]","[SX,SY,600,SH]");z("panel(SX,SY,600,440,false)","panel(SX,SY,600,SH,false)");z("VW/2,SY+422)}","VW/2,SY+488,572)}")
    z("const r=srow(i);if(inR(x,y,r)){","const r=srow(i);if(inR(x,y,r)){")
    z("if(k==='sub'||k==='lite')g.fillText(","if(k==='lang')g.fillText('◀  '+JAZYK.nazov()+'  ▶',x+w-24,y+38);\n        else if(k==='sub'||k==='lite')g.fillText(")
    z("if(down&&NEW&&inR(x,y,VR)){novaVerzia();return}","if(down&&NEW&&inR(x,y,VR)){novaVerzia();return}\n    fHover=JAZYK.jazyky.findIndex((l,i)=>inR(x,y,flagR(i)));if(fHover>=0){M.hover=-1;if(down)JAZYK.set(JAZYK.jazyky[fHover]);return}")
    z("    if(M.modal==='set'){g.fillStyle='rgba(4,3,10,.6)'","    if(title)JAZYK.jazyky.forEach((l,i)=>{const r=flagR(i);JAZYK.vlajka(g,l,r[0]+r[2]/2,r[1]+r[3]/2,FW,l===JAZYK.l||i===fHover)});\n    if(M.modal==='set'){g.fillStyle='rgba(4,3,10,.6)'")
    z("addEventListener('keydown',e=>{if(e.code==='KeyM'&&title)","addEventListener('keydown',e=>{if(e.code==='KeyL'&&!e.repeat){JAZYK.dalsi();e.preventDefault();return}if(e.code==='KeyM'&&title)")
    z("fetch('video/intro.mp4?v=2101e',{method:'HEAD'})","fetch('video/intro.mp4?v=2101e',{method:'HEAD'})")
    open(p,'w').write(s)
p=H+'index.html';s=open(p).read()
if 'jazyk.js' not in s:
    a=s.index('<script src="js/hub.js');s=s[:a]+'<!-- slovník a prepínanie jazyka, musí byť pred hub.js; pri zmene slovníka zmeň v= -->\n<script src="js/jazyk.js?v=JZ"></script>\n'+s[a:]
    # písmo Konca hry so znakmi všetkých troch jazykov (latinka), slovenské mäkčene ostávajú
    for w,st,f in (('600','normal','latin-600-normal'),('500','italic','latin-500-italic')):
        b=base64.b64encode(open(B+'font/k-'+f+'.woff2','rb').read()).decode()
        r=re.compile(r"(@font-face\{font-family:'Koniec Cormorant';font-style:%s;font-weight:%s;src:url\(data:font/woff2;base64,)[^)]*(\) format\('woff2'\);unicode-range:U\+0-FF\})"%(st,w))
        s,n=r.subn(lambda m:m[1]+b+m[2],s);assert n==1,(w,st,n)
    open(p,'w').write(s)
shutil.copy(B+'hra/jazyk.js',H+'js/jazyk.js')
for a,b in {'zosit':'snd/vo/zosit-ely','torela':'snd/vo/tor-ela','chyt':'snd/ela-chyt-ma','tu':'snd/ela-tu-som','fifo':'snd/tor-burka','list':'snd/vo/list-otca'}.items():
    for l in 'en','de':shutil.copy(f'{B}hlasy/hotove/{a}-{l}.mp3',f'{H}{b}_{l}.mp3')
for v in 'intro','dom1-film','dom2-film':
    for l in 'en','de':shutil.copy(f'{B}zvf/{v}_{l}.mp3',f'{H}video/{v}_{l}.mp3')
