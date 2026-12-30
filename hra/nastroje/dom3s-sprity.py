#!/usr/bin/env python3
"""Skúšobná škola: pozadie, atlas nábytku a miesta háku na lampáš. Spúšťať z hra/: python3 nastroje/dom3s-sprity.py"""
import json, subprocess, cv2, numpy as np
from PIL import Image
Z='nastroje/zdroje/dom3-skuska/'; O='skusky/skola/'
P=Image.new('RGB',(2880,1830)); P.paste(Image.open(Z+'trieda.webp').crop((0,0,2880,870)),(0,0)); P.paste(Image.open(Z+'chodba.webp'),(0,870)); P.save(O+'img/skola.webp',quality=88)
def vyrez(f,x,y,w,h,k):
    I=Image.open(Z+f).convert('RGBA').crop((x,y,x+w,y+h)); I=I.crop(I.getchannel('A').point(lambda a:255 if a>30 else 0).getbbox())
    return I.resize((round(I.width*k),round(I.height*k)),Image.LANCZOS)
c,t='nabytok-chodba.png','nabytok-trieda.png'
V={'skrinka':vyrez(c,55,55,262,885,.41),'skrinka-otv':vyrez(c,370,55,340,885,.41),'kabaty':vyrez(c,765,262,640,680,.45),'mapa':vyrez(c,1470,112,560,830,.44),
 'lavica1':vyrez(t,38,610,364,250,.62),'lavica2':vyrez(t,426,580,364,280,.62),'skrina':vyrez(t,794,198,340,660,.54),'skrina-otv':vyrez(t,1165,198,345,660,.54),'katedra':vyrez(t,1530,462,486,396,.62)}
L=Image.open(Z+'lampas.png').convert('RGBA'); L=L.crop(L.getchannel('A').point(lambda a:255 if a>30 else 0).getbbox()); V['lampas']=L.resize((round(L.width*74/L.height),74),Image.LANCZOS)
W=1500; A=Image.new('RGBA',(W,1000)); x=y=r=0; M={}
for n,I in V.items():
    if x+I.width+4>W: x=0; y+=r+4; r=0
    A.paste(I,(x,y)); M[n]=[x,y,I.width,I.height]; x+=I.width+4; r=max(r,I.height)
A.crop((0,0,W,y+r)).save(O+'img/nabytok.webp',quality=92); print(M)
at=json.loads(subprocess.check_output(['node','-e',"const t=require('fs').readFileSync('nastroje/dom3n-zdroj/0-atlas.js','utf8');console.log(JSON.stringify(new Function(t+';return ATL')()))"]))
at={k:at[k] for k in ('tor','ucitel','fifo','veci')}
# koniec palice v každej snímke učiteľa (tam visí lampáš)
U=np.array(Image.open('img/dom3n/ucitel.webp').convert('RGBA')); H={}
for a,F in at['ucitel'].items():
    H[a]=[]
    for q in F:
        m=U[q[1]:q[1]+q[3],q[0]:q[0]+q[2],3]>90; best=None
        ys,xs=np.nonzero(m[:70]); wx=xs+q[4]
        if a=='otocka' and len(H[a])>5: j=wx.argmin()
        else: j=wx.argmax()
        H[a].append([int(wx[j]),int(ys[j]+q[5])])
open(O+'js/atlas.js','w').write('const ATL='+json.dumps(at,separators=(',',':'))+';\nconst NAT='+json.dumps(M)+';\nconst HAK='+json.dumps(H,separators=(',',':'))+';\n')
print({a:v[:6] for a,v in H.items()})
