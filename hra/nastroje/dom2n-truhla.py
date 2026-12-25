# LUMI 2 – Dom 2: pohyblivé časti truhlice (senník) a brány, vyrezané z maľby a usadené 1:1 na namaľované predmety.
# Výstup img/dom2n/truhla.webp. Súradnice buniek sú v js/dom2n.js (TR).
# Použitie: python3 hra/nastroje/dom2n-truhla.py   (z koreňa repozitára)
import cv2, numpy as np
from PIL import Image
OUT='hra/img/dom2n/'
rd=lambda p:np.array(Image.open(p).convert('RGB'))
F=rd(OUT+'mraz.webp');D=rd(OUT+'dom.webp')
TF=rd('dom2/dom2n-truhla-otvorena-zamrznuta-elevenlabs.png');TW=rd('dom2/dom2n-truhla-otvorena-tepla-elevenlabs.png')  # výrez od (1900,700)
G=rd('dom2/dom2n-brana-otvorena-elevenlabs.png')  # výrez od (2900,1060)
A=Image.new('RGBA',(740,900),(0,0,0,0))

def mask(shape,poly,off,fe=1.2):
    m=np.zeros(shape,np.uint8);cv2.fillPoly(m,[np.round((np.float32(poly)-off)*16).astype(np.int32)],255,cv2.LINE_AA,4)
    return cv2.GaussianBlur(m,(0,0),fe) if fe else m
def warp(src,srco,q,t,box,m=None):
    """štvoruholník q zo zdroja (svetové súradnice) na štvoruholník t vo výreze box (x0,y0,x1,y1)"""
    H=cv2.getPerspectiveTransform(np.float32(q)-np.float32(srco),np.float32(t)-np.float32(box[:2]))
    return cv2.warpPerspective(src if m is None else m,H,(box[2]-box[0],box[3]-box[1]),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE if m is None else cv2.BORDER_CONSTANT)
def put(rgb,a,at): A.paste(Image.fromarray(np.dstack([rgb,a]),'RGBA'),at)

O=(1900,700)
RIM=[[1995,867],[2133,882],[2205,866],[2067,851]]              # otvor truhlice v maľbe: predok vľavo, vpravo, zadok vpravo, vľavo
RF=[[1948,851],[2100,867],[2173,854],[2012,836]]                # ten istý otvor v zamrznutom obrázku
RW=[[1957,848],[2106,868],[2181,852],[2031,833]]                # a v teplom
LID=[[2064,768],[2203,779],[2205,866],[2067,851]]               # otvorené veko
LF=[[2012,751],[2180,761],[2173,852],[2013,838]];LW=[[2040,731],[2197,744],[2181,849],[2029,832]]
MF=[[2011,752],[2016,748],[2086,752],[2090,749],[2099,749],[2102,754],[2180,760],[2190,766],[2197,778],[2199,795],[2195,830],[2188,848],[2180,855],[2172,853],[2120,845],[2012,838]]
MW=[[2039,734],[2043,731],[2107,735],[2113,727],[2122,728],[2128,738],[2197,743],[2207,749],[2214,762],[2216,790],[2211,822],[2199,844],[2188,853],[2180,850],[2029,833]]

# 1. podklad: izba za truhlicou a vnútro bez veka
bx=(1985,822,2215,892)
HOLE=[[1992,846],[1999,839],[2060,831],[2075,833],[2150,841],[2190,844],[2206,849],[2208,866],[2133,883],[1994,868]]
for i,P in enumerate((F,D)):
    c=P[bx[1]:bx[3],bx[0]:bx[2]].copy();b=c.copy()
    b[:,8:86]=P[bx[1]:bx[3],bx[0]-62:bx[0]+16]                    # kopa sena vľavo pokračuje za truhlicou
    b[:,86:]=P[bx[1]-34:bx[3]-34,bx[0]+86:bx[2]]                 # zadný balík siaha až dolu
    b=(b*np.clip(1-(np.arange(230)-10)/90.,.72,1)[None,:,None]).astype(np.uint8)
    ins=warp(TW,O,RW,RIM,bx);m=mask(c.shape[:2],RIM,bx[:2],.8)[...,None]/255.
    if i==0: ins=np.clip(ins*[.92,1.0,1.14]+[4,7,12],0,255)
    b=(b*(1-m)+ins*m).astype(np.uint8)
    put(b,mask(c.shape[:2],HOLE,bx[:2],1),(0,i*74))
# 2. otvorené veko
bl=(2050,752,2230,872)
for i,(T,L,M) in enumerate(((TF,LF,MF),(TW,LW,MW))):
    a=warp(None,O,L,LID,bl,mask(T.shape[:2],M,O,.7));a[:,2209-bl[0]:]=0   # ďalej ho zakrýva stĺp steny
    put(warp(T,O,L,LID,bl),a,(234,i*124))
# 3. kopa suchého sena s lemom otvoru
h=warp(TF,O,RF,RIM,bx);t=TF.astype(int);hay=((t[...,0]-t[...,2]>34)&(t[...,0]>95)).astype(np.uint8)*255
zone=mask(hay.shape,[[1935,846],[1960,832],[1990,815],[2060,815],[2110,825],[2140,843],[2173,854],[2100,867],[1948,852]],O,0)
hay=cv2.GaussianBlur(cv2.morphologyEx(cv2.min(hay,zone),cv2.MORPH_CLOSE,np.ones((3,3),np.uint8)),(0,0),.6)
inn=mask(hay.shape,[[1948,850],[2100,866],[2173,853],[2120,846],[2060,834],[2000,838]],O,.8)
put(h,warp(None,O,RF,RIM,bx,cv2.max(hay,inn)),(0,148))
# 4. brána: prázdny otvor a samotné mrežové krídlo
g=(2950,1080,3270,1590);w,hh=g[2]-g[0],g[3]-g[1]
d=D[g[1]:g[3],g[0]:g[2]].copy();e=G[20:20+hh,50:50+w]
for y in range(hh):
    Y=y+g[1];hx=3128+(3104-3128)*(Y-1156)/(1494-1156);px=3100+(3087-3100)*(Y-1150)/(1484-1150)
    a,b=int(px-g[0]),int(hx-g[0])+3
    if 1138<Y<1500:
        d[y,b:]=e[y,b:];d[y,a:b+30]=cv2.resize(e[y,b:b+30][None],(b+30-a,1),interpolation=cv2.INTER_LINEAR)[0]
    else: k=np.clip((np.arange(w)-a-6)/46.,0,1)[:,None];d[y]=d[y]*(1-k)+e[y]*k
put(d,mask((hh,w),[[3090,1142],[3258,1192],[3256,1586],[3060,1586],[3060,1500],[3085,1492]],g[:2],3),(418,0))
q=[[3128,1156],[2970,1164],[2958,1512],[3104,1494]]
H=cv2.getPerspectiveTransform(np.float32(q)-np.float32([2900,1060]),np.float32([[0,0],[240,0],[240,540],[0,540]]))
leaf=cv2.warpPerspective(G,H,(240,540),flags=cv2.INTER_CUBIC);m=np.zeros((540,240),np.uint8)
for a0,a1,b0,b1 in ((0,16,0,20),(45,57,52,62),(82,93,90,100),(118,129,127,138),(153,163,165,176),(187,199,201,212),(219,231,236,240)):
    cv2.fillPoly(m,[np.int32([[a0,2],[a1,2],[b1,531],[b0,531]])],255,cv2.LINE_AA)
for y0,y1,x1 in ((2,17,231),(77,89,226),(247,292,230),(450,464,236),(513,531,240)): m[y0:y1,14:x1]=255
m[290:317,186:222]=255
put(leaf,cv2.GaussianBlur(m,(0,0),.6),(0,350))
A.save(OUT+'truhla.webp',quality=92,method=6)
