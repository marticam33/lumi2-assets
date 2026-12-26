# Dočasná grafika menu „naháňačka na lúke“ z Grokových obrázkov, ktoré už v repozitári sú.
# Spúšťať z koreňa repozitára: python3 hra/nastroje/menu-luka.py
import sys,os
sys.path.insert(0,os.path.dirname(__file__))
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
from scipy import ndimage as nd, sparse as sp
from scipy.sparse.linalg import spsolve
from cutout import cutout
OUT='hra/img/menu/'
def poisson(dst,src,mask):
    """vloží src do dst v maske so zachovaním prechodov (bezšvové klonovanie)"""
    H,W=mask.shape;mask=mask.copy();mask[[0,-1]]=0;mask[:,[0,-1]]=0
    ys,xs=np.nonzero(mask);n=len(ys);idx=-np.ones((H,W),int);idx[ys,xs]=np.arange(n)
    r=[np.arange(n)];c=[np.arange(n)];v=[np.full(n,4.)];b=np.zeros((n,3))
    for dy,dx in((1,0),(-1,0),(0,1),(0,-1)):
        q=idx[ys+dy,xs+dx];m=q>=0
        r.append(np.nonzero(m)[0]);c.append(q[m]);v.append(np.full(m.sum(),-1.))
        b+=src[ys,xs]-src[ys+dy,xs+dx];b[~m]+=dst[ys+dy,xs+dx][~m]
    A=sp.csc_matrix((np.concatenate(v),(np.concatenate(r),np.concatenate(c))),(n,n))
    out=dst.copy();out[ys,xs]=np.clip(spsolve(A,b),0,255);return out
def poly(pts):
    m=Image.new('L',(1280,720));ImageDraw.Draw(m).polygon([(x/1.25,(y-200)/1.25) for x,y in pts],fill=1);return np.asarray(m)>0
bg=np.asarray(Image.open('hub/menu-pozadie-bez-mesiaca.png').convert('RGB')).astype(float)
X=np.arange(1280)
# 1) postavy preč: Tora nahradí zrkadlovo prevrátený pravý svah aj s oblohou, Elu a psa tráva z pravej strany kopca
A=bg[:,np.clip(1492-X,0,1279)];B=np.roll(bg,-22,0)[:,np.clip(X+370,0,1279)]
bg=poisson(bg,A+(B-A)*np.clip((X-590)/44,0,1)[None,:,None],poly([(612,690),(690,690),(748,700),(772,755),(880,765),(905,830),(960,825),(1100,980),(1100,1062),(775,1075),(620,1075),(612,850)]))
# 2) šmuha na oblohe po vymazanom Mesiaci
s=bg[:,np.clip(X-448,0,1279)]
bg=poisson(bg,s,poly([(1050,440),(1312,440),(1312,750),(1090,740),(1090,690),(1052,640)]))
im=Image.fromarray(bg.astype(np.uint8))
# prevrátiť: zrkadlo vpravo, vľavo miesto na tlačidlá; ciferník ostáva čitateľný
fl=im.transpose(Image.FLIP_LEFT_RIGHT);cx,cy,R=887/1.25,(692-200)/1.25,47
face=im.crop((int(cx-R),int(cy-R),int(cx+R),int(cy+R)));m=Image.new('L',face.size);ImageDraw.Draw(m).ellipse((2,2,2*R-2,2*R-2),fill=255)
fl.paste(face,(int(1280-cx-R),int(cy-R)),m.filter(ImageFilter.GaussianBlur(1.5)))
fl.save(OUT+'luka.webp',quality=90)
# zrkadlo ako samostatná vrstva (zadná dráha beží za ním)
mk=Image.new('L',(1280,720));d=ImageDraw.Draw(mk);S=lambda x,y:(1280-x/1.25,(y-200)/1.25)
def P(p):d.polygon([S(*q) for q in p],fill=255)
P([(385,592),(415,570),(445,592),(478,640),(486,760),(486,860),(470,960),(350,960),(340,860),(338,760),(346,640)])
P([(330,750),(346,750),(350,985),(328,985)]);P([(480,752),(500,752),(502,965),(480,965)]);P([(312,985),(335,930),(500,925),(530,965),(520,982),(420,970)])
z=fl.convert('RGBA');z.putalpha(mk.filter(ImageFilter.GaussianBlur(1.2)));z.crop((850,290,1036,640)).save(OUT+'zrkadlo.webp',quality=90)
def moonlit(im,dark,rim):
    """nočné svetlo: modrý nádych, tmavšie nohy, mesačný obrys zhora"""
    a=np.asarray(im).astype(float);c,al=a[...,:3],a[...,3:]/255
    g=c.mean(2,keepdims=True);c=(c*.72+g*.28)*np.array(dark)
    f=al[...,0];up=np.clip(f-nd.shift(f,(4,0),order=1),0,1);up=nd.gaussian_filter(up,1.1)[...,None]
    c=c+up*np.array([150,185,255])*rim
    return Image.fromarray(np.dstack([np.clip(c,0,255),a[...,3]]).astype(np.uint8),'RGBA')
def sheet(name,frames,h,dark,rim):
    """snímky na spoločné plátno: rovnaká mierka, päty na spodku, ťažisko v strede"""
    bb=[f.getchannel('A').point(lambda v:255*(v>40)).getbbox() for f in frames]
    k=h/max(b[3]-b[1] for b in bb);w=int(max(b[2]-b[0] for b in bb)*k)+16;H=h+12;out=Image.new('RGBA',(w*len(frames),H))
    base=max(b[3] for b in bb)
    for i,(f,b) in enumerate(zip(frames,bb)):
        f=f.crop(b);q=f.resize((max(1,round(f.width*k)),max(1,round(f.height*k))),Image.LANCZOS)
        out.paste(q,(i*w+(w-q.width)//2,H-4-round((base-b[3])*k)-q.height))
    moonlit(out,dark,rim).save(OUT+name+'.webp',quality=88);print(name,'n',len(frames),'w',w,'h',H)
def cells(p,cols,rows,n):
    im=cutout(p);w,h=im.width//cols,im.height//rows
    return [im.crop((i%cols*w,i//cols*h,i%cols*w+w,i//cols*h+h)) for i in range(n)]
sheet('tor',cells('tor-chlapec/sheet-tor-beh-16.png',8,2,16),215,(.60,.68,.92),.75)
sheet('kost',cells('tor-kostlivec/sheet-chodza.png',8,1,8),228,(.70,.80,1.02),.7)
sheet('burka',cells('burka/sheet-beh.png',8,1,8),128,(.62,.72,.98),.8)
sheet('ela',[cutout(f'dom10/ela-duch-leti-{i}.png') for i in (1,2,3,4)],182,(.80,.92,1.1),.5)
for a,b in(('mesiac-1','pekny'),('mesiac-2','skodoradostny')):Image.open(f'hub/menu-mesiac-{b}.png').save(OUT+a+'.webp',quality=90)
