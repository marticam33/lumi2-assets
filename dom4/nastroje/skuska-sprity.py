"""Dom 4, skúška haly: z karty kohúta, hárkov a izby zloží dom4/skuska/img. Spúšťať z koreňa: python3 dom4/nastroje/skuska-sprity.py"""
from PIL import Image, ImageDraw, ImageFilter
import numpy as np, json
from scipy import ndimage as N
O='dom4/skuska/img/'; Z='dom4/skuska/zdroje/'
def cut(im,diery=400,prah=236):
    a=np.array(im.convert('RGBA')); w=a[...,:3].min(2)>prah; l,n=N.label(w); ids=set(l[0])|set(l[-1])|set(l[:,0])|set(l[:,-1]); z=np.bincount(l.ravel())
    for i in range(1,n+1):
        if z[i]>diery and a[...,:3][l==i].mean()>246: ids.add(i)
    ids.discard(0); m=~np.isin(l,list(ids)); m=N.binary_erosion(m,iterations=1)
    l,n=N.label(m); z=np.bincount(l.ravel()); m&=z[l]>150
    a[...,3]=(N.gaussian_filter(m.astype(float),.8)*255).astype('u1'); return Image.fromarray(a)
bb=lambda im:im.getchannel('A').point(lambda v:255*(v>20)).getbbox()
M={}
def atlas(n,P,W):
    A=Image.new('RGBA',(W,3000)); x=y=r=0; M[n]={}
    for k,(im,ax,ay) in P.items():
        if x+im.width+4>W: x=0;y+=r+4;r=0
        A.paste(im,(x,y)); M[n][k]=[x,y,im.width,im.height,round(-ax,1),round(-ay,1)]; x+=im.width+4; r=max(r,im.height)
    A.crop((0,0,W,y+r)).save(O+n+'.webp',quality=92)
# ---- kohút: telo a dve nohy zvlášť (kotva = spodok chodidiel v strede tela, noha = kĺb)
K=.62; kk=1.024; ka=cut(Image.open('dom4/kohut/kohut-karta.png'),900)
def kohut(x0,x1,cx,zem,nohy):
    P={}; t=ka.crop((x0,300,x1,1130)); T=np.array(t); 
    for n,(kl,pl) in nohy.items():
        pl=[((x*kk-x0),(y*kk-300)) for x,y in pl]; m=Image.new('L',t.size,0); ImageDraw.Draw(m).polygon(pl,fill=255); m=np.array(m.filter(ImageFilter.GaussianBlur(.7)))
        L=np.array(t); L[...,3]=(L[...,3]*(m/255.)).astype('u1'); P[n]=(L,(kl[0]*kk-x0,kl[1]*kk-300)); yy=np.arange(t.size[1])[:,None]; T[...,3]=np.where(yy>kl[1]*kk-300+13,(T[...,3]*(1-m/255.)).astype('u1'),T[...,3])
    if nohy: T[np.arange(t.size[1])>max(v[0][1] for v in nohy.values())*kk-300+24,:,3]=0
    P['telo']=(T,(cx*kk-x0,zem*kk-300)); R={}
    for n,(a,(ax,ay)) in P.items():
        im=Image.fromarray(a); b=bb(im); im=im.crop(b); R[n]=(im.resize((round(im.width*K),round(im.height*K)),Image.LANCZOS),(ax-b[0])*K,(ay-b[1])*K)
    return R
Q={}
a=kohut(70,930,400,1052,{'n1':((302,928),[(280,908),(328,908),(352,1000),(372,1009),(436,1017),(442,1075),(288,1075),(296,1000)]),'n2':((396,920),[(376,902),(420,898),(548,985),(548,1043),(438,1043),(434,1015),(374,1006),(384,950)])})
Q.update({'a-'+k:v for k,v in a.items()}); koleno={'a':[[302-400,928-1052],[396-400,920-1052]]}
b=kohut(1350,2000,1590,1058,{'n1':((1481,934),[(1460,914),(1508,914),(1522,1010),(1590,1026),(1594,1080),(1452,1080),(1480,1000)]),'n2':((1604,931),[(1584,912),(1628,912),(1750,1000),(1750,1062),(1606,1044),(1598,1020),(1600,990)])})
Q.update({'b-'+k:v for k,v in b.items()}); koleno['b']=[[1481-1590,934-1058],[1604-1590,931-1058]]
f=kohut(930,1260,1067,1052,{}); Q['f-telo']=f['telo']; atlas('kohut',Q,1400)
M['koleno']={k:[[round(x*kk*K,1),round(y*kk*K,1)] for x,y in v] for k,v in koleno.items()}
# ---- rekvizity, kotva dole v strede
V=cut(Image.open(Z+'veci.png'),120,232); u=1280/768; P={}
for n,(x0,y0,x1,y1) in {'kon':(20,0,260,228),'labut':(290,20,520,215),'paka':(605,0,700,228),'debna':(0,270,275,415),'organ':(280,240,530,410),'kufor':(545,275,768,410)}.items():
    im=V.crop((int(x0*u),int(y0*u),int(x1*u),int(y1*u))); im=im.crop(bb(im)); P[n]=(im,im.width/2,im.height)
C=cut(Image.open(Z+'kolotoc.png'))
for n,(y0,y1) in {'strecha':(0,250),'plosina':(300,430)}.items():
    im=C.crop((0,int(y0*u),1280,int(y1*u))); im=im.crop(bb(im)); P[n]=(im,im.width/2,im.height)
atlas('rekvizity',P,1300)
# ---- izba, pás lávky navrch a stĺp kolotoča z maľovaného trámu
I=Image.open('dom4/izba-kolotoc-upravena.png').convert('RGB').resize((1320,1280),Image.LANCZOS); I.save(O+'hala.webp',quality=90)
Image.open('dom4/izba-kolotoc-upravena.png').convert('RGB').crop((900,1444,1500,1524)).rotate(90,expand=True).save(O+'stlp.webp',quality=90)
open('dom4/skuska/js/atlas4.js','w').write('const A4='+json.dumps(M)+';\n'); print(json.dumps(M))
