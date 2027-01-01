#!/usr/bin/env python3
"""Skúška „Kto sa pohne“: škola s pivnicou, pomôcky, Mesiac na skladanie. Spúšťať z hra/ po dom3s-sprity.py: python3 nastroje/dom3p-sprity.py"""
import json,re,shutil,numpy as np,cv2
from PIL import Image,ImageDraw,ImageFilter
Z='nastroje/zdroje/dom3-pohne/';S='skusky/skola/';O='skusky/kto-sa-pohne/'
# pozadie: starý prierez + pivnica pod chodbou; obrázok y = svet y + 900
B=Image.open(S+'img/skola.webp').convert('RGB');P=Image.open(Z+'pivnica.webp').convert('RGB');PY=2604
W=Image.new('RGB',(2880,PY+890));W.paste(B,(0,0));m=Image.new('L',P.size,255);d=ImageDraw.Draw(m)
for i in range(30):d.line((0,i,2880,i),fill=round(255*i/30))
W.paste(P,(0,PY),m)
# kresba chlapca a psa na tabuli k novému príbehu nepatrí: zamaľovať čistou tabuľou
a=np.array(W);x0,x1,y0,y1=830,1072,1245,1462;src=a[y0:y1,1130:1130+x1-x0].astype(float);k=np.zeros((y1-y0,x1-x0),'float32');k[12:-4,12:-12]=1;k=cv2.GaussianBlur(k,(0,0),5)[...,None]
dst=a[y0:y1,x0:x1].astype(float);src+=np.median(dst,axis=(0,1))-np.median(src,axis=(0,1));a[y0:y1,x0:x1]=(dst*(1-k)+src*k).clip(0,255);W=Image.fromarray(a)
W.save(O+'img/skola.webp',quality=87)
V={}
def list_(f,N):
    I=np.array(Image.open(Z+f).convert('RGBA'));_,L,T,_2=cv2.connectedComponentsWithStats(cv2.dilate((I[:,:,3]>40).astype('uint8'),np.ones((7,7))))
    K=[i for i in range(1,len(T)) if T[i][4]>3000]
    for n,cx,cy,q in N:
        i=min(K,key=lambda i:abs(T[i][0]+T[i][2]/2-cx)+abs(T[i][1]+T[i][3]/2-cy));x,y,w,h=map(int,T[i][:4]);C=I[y:y+h,x:x+w].copy();C[L[y:y+h,x:x+w]!=i]=0
        C=Image.fromarray(C);C=C.crop(C.getchannel('A').point(lambda v:255 if v>30 else 0).getbbox());V[n]=C.resize((round(C.width*q),round(C.height*q)),Image.LANCZOS)
list_('pomocky.webp',(('globus',422,328,.48),('motyle',1098,372,.56),('sova',1678,338,.48),('velryba',469,1078,.6),('dvojnik',1081,991,.4),('podstavec',1706,1224,.44)))
list_('planety-poklop.webp',(('planety',490,425,.5),('kluc',1833,396,.15),('poklop',277,1152,.52),('poklop-otv',778,1016,.52),('klietka',1278,1031,.44),('klietka-otv',1783,1034,.44),('mesiac',1255,395,1)))
# vŕzgavá doska: kus podlahy z maľby, mierne nadvihnutý
for n,(x,y) in(('doska0',(1760,2538)),('doska1',(900,1700))):
    D=W.crop((x,y,x+150,y+26)).convert('RGBA');r_,g_,b_,_a=D.split();D=Image.merge('RGBA',(r_.point(lambda v:min(255,int(v*1.45))),g_.point(lambda v:int(v*1.12)),b_.point(lambda v:int(v*.85)),_a));D.putalpha(255);e=ImageDraw.Draw(D);e.line((0,0,150,0),fill=(150,112,76,255),width=2);e.rectangle((0,22,150,26),fill=(12,7,6,255));e.rectangle((0,0,1,26),fill=(12,7,6,255));e.rectangle((148,0,150,26),fill=(12,7,6,255))
    for i,j in((9,8),(9,17),(140,8),(140,17)):e.ellipse((i-2,j-2,i+2,j+2),fill=(20,14,12,255))
    V[n]=D
A=Image.new('RGBA',(1500,2000));x=y=r=0;M={}
for n,I in V.items():
    if x+I.width+4>1500:x=0;y+=r+4;r=0
    A.paste(I,(x,y));M[n]=[x,y,I.width,I.height];x+=I.width+4;r=max(r,I.height)
A.crop((0,0,1500,y+r)).save(O+'img/pomocky.webp',quality=92)
# Ela v dyme ako normálne dievča (rovnaký prepočet farieb ako nastroje/tien-dym.py v Domoch 1 a 2)
t=open(S+'js/atlas.js').read();TAT=json.loads(re.search(r'const TAT=(.*?);\n',t).group(1));T=Image.open(S+'img/tien.webp').convert('RGBA');q=TAT['tien1'];C=np.array(T.crop((q[0],q[1],q[0]+q[2],q[1]+q[3]))).astype(float)
Y,X=np.mgrid[0:q[3],0:q[2]];X=X/.62;Y=Y/.62;ox,oy=727-435/.62,427-236/.62;X=X+ox;Y=Y+oy
mm=Image.new('L',(q[2],q[3]),0);ImageDraw.Draw(mm).ellipse(((570-ox)*.62,(350-oy)*.62,(890-ox)*.62,(722-oy)*.62),fill=255);mm=np.asarray(mm.filter(ImageFilter.GaussianBlur(5)))/255.
lu=C[...,:3]@[.3,.59,.11];w=mm*np.clip((lu-38)/50,0,1);bl=np.clip((C[...,2]-C[...,0])/60,0,1);dk=1-.55*bl*np.clip((150-lu)/110,0,1)
ple=((X-722)/62)**2+((Y-425)/52)**2<1.25;ple|=(X>585)&(X<650)&(Y>430)&(Y<480);ple|=(X>645)&(X<705)&(Y>652)&(Y<712)
k=np.where(ple[...,None],[1.06,.86,.66],[1.02,.95,.78]);C[...,:3]=C[...,:3]*(1-w[...,None])+np.clip(C[...,:3]*k*dk[...,None],0,255)*w[...,None]
T.paste(Image.fromarray(C.clip(0,255).astype('uint8')),(q[0],q[1]));T.save(O+'img/tien.webp',quality=92)
for n in('tor','ucitel','fifo','veci','zivot','nabytok'):shutil.copy(S+'img/'+n+'.webp',O+'img/')
open(O+'js/atlas.js','w').write(t.rstrip()+'\nconst PAT='+json.dumps(M)+';\n');print(M,W.size)
