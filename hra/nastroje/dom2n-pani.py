# Dom 2: Mrazivá pani, pece, veci a zamrznutá verzia domu z malieb ElevenLabs.
# Použitie: python3 hra/nastroje/dom2n-pani.py <cifernik.webp z Domu 1 (namaľované hviezdičky)>
import sys,json,numpy as np
from PIL import Image,ImageFilter,ImageDraw
R=__file__.rsplit('/hra/',1)[0] if '/hra/' in __file__ else '.'
OUT=R+'/hra/img/dom2n/'
def bb(im,th=24):
    a=np.array(im.getchannel('A'))>th;y=np.where(a.any(1))[0];x=np.where(a.any(0))[0];return x[0],y[0],x[-1]+1,y[-1]+1
def biggest(im): # nechá postavu a voľné vločky, odstráni kusy susednej pózy pri okraji výrezu
    import cv2
    a=(np.array(im.getchannel('A'))>8).astype('uint8');h,w=a.shape;n,l,s,_=cv2.connectedComponentsWithStats(a);k=1+int(np.argmax(s[1:,4]))
    keep=np.array([i==0 or i==k or (s[i][4]<1500 and s[i][0]>0 and s[i][0]+s[i][2]<w) for i in range(n)]);b=np.array(im);b[~keep[l]]=0;return Image.fromarray(b)
def res(im,k): return im.convert('RGBa').resize((round(im.width*k),round(im.height*k)),Image.LANCZOS).convert('RGBA')
# ---- pani: 4 pózy, 480 px na vzpriamenú postavu
S=Image.open(R+'/dom2/dom2n-mraziva-pani-elevenlabs.png').convert('RGBA');K=480/1795
C=[(60,850,650),(850,2010,1300),(1790,3000,2260),(2820,3760,3260)] # x0,x1 výrezu
parts=[];X=0
for i,(a,b,_) in enumerate(C):
    c=biggest(S.crop((a,0,b,2160)));x0,y0,x1,y1=bb(c);c=res(c.crop((x0,y0,x1,y1)),K);parts.append((X,c));X+=c.width+6
A=Image.new('RGBA',(X,max(c.height for _,c in parts)));meta={}
for (x,c),n in zip(parts,['plavi','hlada','utoci','stoji']):
    A.paste(c,(x,0));meta[n]=[x,0,c.width,c.height]
A.save(OUT+'pani.webp',quality=90,method=6);print('PANI',json.dumps(meta))
# ---- pece a veci
P=Image.open(R+'/dom2/dom2n-pece-veci-elevenlabs.png').convert('RGBA');q=2.4
def cut(x0,y0,x1,y1): return P.crop(tuple(int(v*q) for v in (x0,y0,x1,y1)))
def fit(c,h):
    x0,y0,x1,y1=bb(c);c=c.crop((x0,y0,x1,y1));return res(c,h/c.height)
rura=cut(222,72,300,196) # opakovateľný diel rúry
def withpipe(body,pipew,cx,n,bk): # telo pece + rúra do stropu
    pw=rura.crop(bb(rura));k=pipew/pw.width;seg=res(pw,k);H=body.height+n*(seg.height-2)
    im=Image.new('RGBA',(body.width,H))
    for i in range(n): im.alpha_composite(seg,(int(cx-seg.width/2),i*(seg.height-2)))
    im.alpha_composite(body,(0,H-body.height));return im
SC=1.5 # pixelov atlasu na pixel domu
it={}
b=cut(120,195,425,535);b1=fit(b,215*SC);it['pec1']=withpipe(b1,34*SC,b1.width*.46,5,0)
b=cut(480,150,920,535);b2=fit(b,215*SC);it['pec2']=withpipe(b2,34*SC,b2.width*.46,6,0)
it['kotol']=fit(cut(1005,30,1490,555),292*SC)
it['lampa']=fit(cut(80,560,245,840),112);it['seno']=fit(cut(270,585,505,845),96);it['poleno']=fit(cut(515,660,745,820),72);it['uhlie']=fit(cut(775,620,975,835),96)
it['lad']=fit(cut(1015,635,1240,835),190);it['sneh']=fit(cut(1262,665,1560,828),110)
# cencúľ z rukáva pani
ic=S.crop((int(1108*2.4),int(446*2.4),int(1140*2.4),int(531*2.4)));it['cencul']=fit(biggest(ic),120)
for n in ('pec1','pec2','kotol'): # studená, namrznutá verzia
    a=np.array(it[n]).astype('float32');rgb=a[...,:3];l=rgb.mean(2,keepdims=True);cold=(rgb*.45+l*.3)*np.array([.72,.92,1.18]);
    al=a[...,3]/255;top=np.clip(al-np.roll(al,14,0),0,1);top=np.array(Image.fromarray((top*255).astype('uint8')).filter(ImageFilter.GaussianBlur(5))).astype('float32')/255
    f=np.clip(top*1.5,0,.85)[...,None]*al[...,None];o=cold*(1-f)+np.array([205,228,246])*f
    it[n+'-z']=Image.fromarray(np.dstack([np.clip(o,0,255),a[...,3]]).astype('uint8'))
Cf=Image.open(sys.argv[1]).convert('RGBA')
for i,(x,y) in enumerate([(1040,760),(1120,760),(1040,860),(1120,860)]): it['hv%d'%i]=Cf.crop((x,y,x+80,y+80))
x=y=rh=0;pos={};W=1800
for n,c in sorted(it.items(),key=lambda t:-t[1].height):
    if x+c.width>W: x=0;y+=rh+4;rh=0
    pos[n]=[x,y,c.width,c.height];x+=c.width+4;rh=max(rh,c.height)
A=Image.new('RGBA',(W,y+rh))
for n,c in it.items(): A.paste(c,tuple(pos[n][:2]))
A.save(OUT+'veci.webp',quality=90,method=6);print('VECI',json.dumps(pos))
# ---- zamrznutý dom
D=Image.open(OUT+'dom.webp').convert('RGB');F=Image.open(R+'/dom2/dom2n-zamrznuty-dom-elevenlabs.png').convert('RGB')
def cold(im,k=.8):
    a=np.array(im).astype('float32');l=a.mean(2,keepdims=True);o=(a*.35+l*.65)*np.array([.62,.86,1.12])*k;return Image.fromarray(np.clip(o,0,255).astype('uint8'))
# dno studne je v maľbe zamrznutého domu iné, preto ide z teplej maľby, len ochladené
def mix(box,poly=None,fe=8,k=.95):
    m=Image.new('L',F.size);d=ImageDraw.Draw(m);d.rectangle(box,fill=255) if poly is None else d.polygon(poly,fill=255)
    F.paste(cold(D,k),(0,0),m.filter(ImageFilter.GaussianBlur(fe)))
mix((1560,1668,2262,2052))
# rumpál studne (v zamrznutej maľbe chýba): stĺpiky, valec s lanom, kľuka
W1=[(1788,1254),(1822,1254),(1822,1278),(1976,1278),(1976,1254),(2006,1254),(2006,1322),(2006,1366),(1978,1366),(1976,1316),(1822,1316),(1822,1366),(1790,1366),(1790,1312),(1766,1306),(1768,1290),(1790,1288)]
mix(None,W1,2,1.05)
F.save(OUT+'mraz.webp',quality=86,method=6)
