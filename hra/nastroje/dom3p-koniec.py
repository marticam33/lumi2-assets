#!/usr/bin/env python3
"""Skúška „Kto sa pohne“: obrázky konca, Eline kresby a motýle z vitríny. Spúšťať z hra/ po dom3p-sprity.py."""
import json,re,numpy as np,cv2
from PIL import Image
Z='nastroje/zdroje/dom3-koniec/';O='skusky/kto-sa-pohne/'
for i in range(1,6):Image.open(f'{Z}koniec{i}.webp').convert('RGB').resize((1680,945),Image.LANCZOS).save(f'{O}img/koniec{i}.webp',quality=84)
K=Image.open(Z+'kresby.webp').convert('RGBA');V=[]
for a,b in((29,888),(1047,1802),(1969,2852)):
    c=K.crop((a,0,b+1,960));c=c.crop(c.getchannel('A').point(lambda v:255 if v>40 else 0).getbbox());V.append(c.resize((int(c.width*500/c.height),500),Image.LANCZOS))
t=open(O+'js/atlas.js').read();P=json.loads(re.search(r'const PAT=(.*?);\n',t).group(1));q=P['motyle']
M=np.array(Image.open(O+'img/pomocky.webp').convert('RGBA').crop((q[0],q[1],q[0]+q[2],q[1]+q[3])));R=((94,66,166,122),(102,23,156,64),(104,126,154,162),(194,24,232,56));maska=np.zeros(M.shape[:2],'uint8')
for x0,y0,x1,y1 in R:
    c=M[y0:y1,x0:x1].copy();h,w=c.shape[:2];B=cv2.resize(c[...,:3],None,fx=4,fy=4,interpolation=cv2.INTER_CUBIC);m=np.zeros(B.shape[:2],'uint8')
    cv2.grabCut(B,m,(6,6,4*w-12,4*h-12),np.zeros((1,65)),np.zeros((1,65)),8,cv2.GC_INIT_WITH_RECT);m=((m==1)|(m==3)).astype('uint8');m=cv2.resize(m*255,(w,h),interpolation=cv2.INTER_AREA);m=(m>140).astype('uint8');n,L,T,_=cv2.connectedComponentsWithStats(m);m=(L==1+int(np.argmax(T[1:,4]))).astype('uint8')
    c[...,3]=(cv2.GaussianBlur(m.astype('float32'),(0,0),.7)*255).astype('uint8');V.append(Image.fromarray(c).resize(((x1-x0)*1,(y1-y0)*1)));maska[max(0,y0-5):y1+9,max(0,x0-7):x1+7]=1
maska[:25]=0
v=M.copy();pa=np.median(M[56:64,60:90,:3].reshape(-1,3),0);rng=np.random.default_rng(3);su=cv2.GaussianBlur(rng.normal(0,1,M.shape[:2]),(0,0),1.1);su=su/su.std()*5;gr=pa+su[...,None];k=cv2.GaussianBlur(maska.astype('float32'),(0,0),1.5)[...,None];v[...,:3]=(M[...,:3]*(1-k)+gr*k).clip(0,255);V.append(Image.fromarray(v))
A=Image.new('RGBA',(1530,810));D={};x=y=r=0
for n,I in zip(('kres0','kres1','kres2','mot0','mot1','mot2','mot3','motyle-volne'),V):
    if x+I.width+4>1530:x=0;y+=r+4;r=0
    A.paste(I,(x,y));D[n]=[x,y,I.width,I.height];x+=I.width+4;r=max(r,I.height)
A.crop((0,0,1530,y+r)).save(O+'img/kresby.webp',quality=90)
t=re.sub(r'const KAT=.*?;\n','',t);open(O+'js/atlas.js','w').write(t+'const KAT='+json.dumps(D)+';\n');print(D)
