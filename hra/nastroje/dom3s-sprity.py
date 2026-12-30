#!/usr/bin/env python3
"""Skúšobná škola: pozadie, atlas nábytku a miesta háku na lampáš. Spúšťať z hra/: python3 nastroje/dom3s-sprity.py"""
import json, subprocess, cv2, numpy as np
from PIL import Image
Z='nastroje/zdroje/dom3-skuska/'; O='skusky/skola/'
# celá škola: y 0 = strop triedy, zvonica je nad ním (posun TOP), dole kabinet a krátka chodba
from PIL import ImageDraw, ImageFilter
TOP=900; tr=Image.open(Z+'trieda.webp').convert('RGB'); ch=Image.open(Z+'chodba.webp').convert('RGB'); vz=Image.open(Z+'veza.webp').convert('RGB')
ka=Image.open(Z+'kabinet.webp').convert('RGB').resize((985,985),Image.LANCZOS)
P=Image.new('RGB',(2880,1830+TOP)); P.paste(tr.crop((0,0,2880,870)),(0,TOP)); P.paste(ch,(0,TOP+870)); P.paste(ka.crop((0,0,985,960)),(0,TOP+870)); P.paste(ch.crop((0,0,76,960)),(985,TOP+870))
m=Image.new('L',(2880,960),255); d=ImageDraw.Draw(m)
for i in range(40): d.line((0,920+i,2880,920+i),fill=round(255*(1-i/40)))
P.paste(vz,(0,0),m)
# poklop pri rebríku: tmavý otvor z maľby schodov v triede, dole v strope a hore v podlahe
d0=tr.crop((1690,722,1960,758))
def otvor(cx,y,w0,w1,h):
    q=Image.new('L',(300,h+8),0); ImageDraw.Draw(q).polygon([(150-w0/2,4),(150+w0/2,4),(150+w1/2,h+4),(150-w1/2,h+4)],fill=255); q=q.filter(ImageFilter.GaussianBlur(1.6))
    P.paste(d0.resize((300,h+8)),(cx-150,TOP+y-4),q)
otvor(440,112,176,150,40); otvor(440,-146,150,176,40)
P.save(O+'img/skola.webp',quality=88)
def vyrez(f,x,y,w,h,k):
    I=Image.open(Z+f).convert('RGBA').crop((x,y,x+w,y+h)); I=I.crop(I.getchannel('A').point(lambda a:255 if a>30 else 0).getbbox())
    return I.resize((round(I.width*k),round(I.height*k)),Image.LANCZOS)
c,t='nabytok-chodba.png','nabytok-trieda.png'
V={'skrinka':vyrez(c,55,55,262,885,.41),'skrinka-otv':vyrez(c,370,55,340,885,.41),'kabaty':vyrez(c,765,262,640,680,.45),'mapa':vyrez(c,1470,112,560,830,.44),
 'lavica1':vyrez(t,38,610,364,250,.62),'lavica2':vyrez(t,426,580,364,280,.62),'skrina':vyrez(t,794,198,340,660,.54),'skrina-otv':vyrez(t,1165,198,345,660,.54),'katedra':vyrez(t,1530,462,486,396,.62)}
k='nabytok-kabinet.png'; al=np.array(Image.open(Z+k).convert('RGBA'))[:,:,3]>30; st=np.flatnonzero(np.diff(np.r_[0,(al.sum(0)>0).astype(int),0])); bx=[(a,b) for a,b in zip(st[::2],st[1::2]) if b-a>40]; assert len(bx)==6,bx
for (a,b),n,q in zip(bx,('zvon','rebrik','stojan','truhla','bedna','podstavec'),(.62,.62,.39,.44,.42,.42)): V[n]=vyrez(k,a,0,b-a,al.shape[0],q)
L=Image.open(Z+'lampas.png').convert('RGBA'); L=L.crop(L.getchannel('A').point(lambda a:255 if a>30 else 0).getbbox()); V['lampas']=L.resize((round(L.width*74/L.height),74),Image.LANCZOS)
W=1500; A=Image.new('RGBA',(W,1700)); x=y=r=0; M={}
for n,I in V.items():
    if x+I.width+4>W: x=0; y+=r+4; r=0
    A.paste(I,(x,y)); M[n]=[x,y,I.width,I.height]; x+=I.width+4; r=max(r,I.height)
A.crop((0,0,W,y+r)).save(O+'img/nabytok.webp',quality=92); print(M)
at=json.loads(subprocess.check_output(['node','-e',"const t=require('fs').readFileSync('nastroje/dom3n-zdroj/0-atlas.js','utf8');console.log(JSON.stringify(new Function(t+';return ATL')()))"]))
at={k:at[k] for k in ('tor','ucitel','fifo','veci')}
# Tieň Mesiaca s Elou, kolotoč v diaľke, čierna stopa a úlomky
import cv2 as _c
TI=Image.open(Z+'tien-mesiaca.png').convert('RGBA'); _,LB,ST,_x=_c.connectedComponentsWithStats(_c.dilate((np.array(TI)[:,:,3]>25).astype('uint8'),np.ones((15,15)))); TV={}; big=[i for i in range(1,len(ST)) if ST[i][4]>2000]
big.sort(key=lambda i:(ST[i][1]>900,ST[i][0]))
for i,n,q in zip(big,('tien1','tien2','kolotoc','stopa1','stopa2','ulomok1','ulomok2','ulomok3'),(.62,.62,.62,.62,.62,.2,.2,.26)):
    x0,y0,w0,h0=ST[i][:4]; C=np.array(TI)[y0:y0+h0,x0:x0+w0].copy(); C[LB[y0:y0+h0,x0:x0+w0]!=i]=0
    TV[n]=Image.fromarray(C).resize((round(w0*q),round(h0*q)),Image.LANCZOS)
# tien2 = druhá podoba dymu bez Ely (Ela sa kreslí len z tien1, aby sa pri prelínaní nezdvojila), dym = chumáč na vlečku
from PIL import ImageDraw,ImageFilter,ImageChops
_B=lambda i:ST[i][:2]; _m=Image.new('L',TI.size,255); ImageDraw.Draw(_m).ellipse((1320,372,1612,720),fill=0); _m=_m.filter(ImageFilter.GaussianBlur(14))
_x,_y=map(int,_B(big[1])); _q=_m.crop((_x,_y,_x+int(ST[big[1]][2]),_y+int(ST[big[1]][3]))).resize(TV['tien2'].size); TV['tien2'].putalpha(ImageChops.multiply(TV['tien2'].getchannel('A'),_q))
_p=TI.crop((640,60,860,280)); _k=Image.new('L',(220,220),0); ImageDraw.Draw(_k).ellipse((34,34,186,186),fill=255); _p.putalpha(ImageChops.multiply(_p.getchannel('A'),_k.filter(ImageFilter.GaussianBlur(18)))); TV['dym']=_p.resize((130,130),Image.LANCZOS)
print('kotva Ely',[(round((ax-_B(b)[0])*.62),round((ay-_B(b)[1])*.62)) for b,ax,ay in((big[0],727,427),(big[1],1467,435))])
TA=Image.new('RGBA',(1400,900)); x=y=r=0; TM={}
for n,I in TV.items():
    if x+I.width>1400: x=0; y+=r+4; r=0
    TA.paste(I,(x,y)); TM[n]=[x,y,I.width,I.height]; x+=I.width+4; r=max(r,I.height)
TA.crop((0,0,1400,y+r)).save(O+'img/tien.webp',quality=92); print(TM)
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
open(O+'js/atlas.js','w').write('const ATL='+json.dumps(at,separators=(',',':'))+';\nconst NAT='+json.dumps(M)+';\nconst TAT='+json.dumps(TM)+';\nconst HAK='+json.dumps(H,separators=(',',':'))+';\n')
print({a:v[:6] for a,v in H.items()})
