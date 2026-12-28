# Dom 3: drobné opravy Grokovho prierezu a uloženie do hry.
# python3 hra/nastroje/dom3n-prierez.py <novy prierez.png> <stary prierez.png (572eec4)>
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
N=Image.open(sys.argv[1]).convert('RGB');O=Image.open(sys.argv[2]).convert('RGB')
def soft(size,draw,blur):
    m=Image.new('L',size,0);draw(ImageDraw.Draw(m));return m.filter(ImageFilter.GaussianBlur(blur))
def put(src,box,to=None,blur=4,pad=0):
    s=src.crop(box);w,h=s.size;b=blur*2+pad
    N.paste(s,to or box[:2],soft((w,h),lambda d:d.rectangle((b,b,w-b,h-b),fill=255),blur))
# 1 trám pod schodmi v podkroví a stena nad dierou zo staršej verzie
put(O,(2050,566,2410,624),blur=3)
put(O,(2350,430,2790,534),blur=4)
# pás podlahy medzi stenou a dierou
f=O.crop((2890,530,3270,552)).resize((400,34));N.paste(f,(2370,526),soft((400,34),lambda d:d.rectangle((6,2,394,28),fill=255),3))
# diera: namiesto bielej izby tmavý priestor medzi trámami
w,h=360,130;g=np.zeros((h,w,3),np.uint8)
for y in range(h):
    k=y/h;g[y]=[int(14+34*k),int(10+25*k),int(8+17*k)]
N.paste(Image.fromarray(g),(2400,565),soft((w,h),lambda d:d.polygon([(42,24),(318,24),(316,60),(296,104),(34,104),(24,50)],fill=255),5))
# 2 podzemná chodba: vyššia, spojená so šachtou aj s kotolňou
t=N.crop((330,1938,1330,2056)).resize((1130,170));N.paste(t,(262,1886),soft((1130,170),lambda d:d.rectangle((0,8,1122,170),fill=255),5))
rim=N.crop((330,1895,1300,1932)).resize((1100,30));N.paste(rim,(270,1868),soft((1100,30),lambda d:d.rectangle((4,4,1096,26),fill=255),4))
put(O,(480,1650,602,1905),blur=2) # šachtička pre Fifa ústi do chodby zhora
d=ImageDraw.Draw(N)
# otvor v bočnej stene kotolne
fr=[(1412,1876),(1462,1862),(1462,1946),(1412,2046)];d.polygon(fr,fill=(58,56,50))
d.polygon([(1412,1888),(1454,1874),(1454,1950),(1412,2036)],fill=(9,9,11))
put(O,(1366,1700,1412,1868),blur=1);b=O.crop((1370,1640,1412,1870)).resize((42,190));N.paste(b,(1370,1862))
# 3 rozmazané miesto na stene kabinetu
put(N.crop((2840,690,2960,790)),(0,0,120,100),(2500,705),blur=10)
# zvon zvlášť, za ním čistá stena
x0,y0,x1,y1=3020,170,3200,376
bell=N.crop((x0,y0,x1,y1)).convert('RGBA');m=Image.new('L',bell.size,0)
ImageDraw.Draw(m).polygon([(90,6),(104,10),(116,24),(124,44),(130,90),(138,124),(152,146),(174,164),(176,172),(166,186),(130,196),(90,198),(50,196),(14,186),(4,172),(8,162),(28,146),(42,124),(50,90),(58,44),(66,22),(76,10)],fill=255)
bell.putalpha(m.filter(ImageFilter.GaussianBlur(1)));bell.save('hra/img/dom3n/zvon.webp',quality=92)
# stena medzi oknami z čistého kusa steny v kabinete, stmavená podľa veže
q=np.asarray(N.crop((2760,690,2896,876))).astype(float);ref=np.asarray(N.crop((3050,378,3166,412))).reshape(-1,3).mean(0)
q=(q-q.reshape(-1,3).mean(0))*.8+ref;N.paste(Image.fromarray(q.clip(0,255).astype(np.uint8)),(3040,190),soft((136,186),lambda d:d.rectangle((2,3,134,180),fill=255),1))
for a,b in ((3014,3040),(3176,3204)):N.paste(N.crop((a,262,b,318)),(a,318))
# tmavá šmuha na stene nad policou v kabinete: stena sa dopočíta z ľavého a pravého okraja, zrno ostane
import numpy as _np
def _roz(a,r):
    from PIL import Image as _I
    return _np.stack([_np.asarray(_I.fromarray(a[...,c]).filter(ImageFilter.GaussianBlur(r))) for c in range(3)],-1).astype(_np.float32)
def smuha(img,x0,x1,y0,y1):
    A=_np.array(img.convert('RGB'));z=A[y0:y1,x0:x1].astype(_np.float32)
    L=_roz(A[y0:y1,x0-14:x0],4).mean(1);R=_roz(A[y0:y1,x1:x1+14],4).mean(1);u=_np.linspace(0,1,x1-x0)[None,:,None]
    zrno=z-_roz(A[y0:y1,x0:x1],5);m=_np.zeros((y1-y0,x1-x0),_np.uint8);m[8:-3,12:-12]=255
    m=_np.asarray(Image.fromarray(m).filter(ImageFilter.GaussianBlur(5))).astype(_np.float32)[...,None]/255
    A[y0:y1,x0:x1]=_np.clip(z*(1-m)+(L[:,None]*(1-u)+R[:,None]*u+zrno)*m,0,255).astype(_np.uint8);return Image.fromarray(A)
N=smuha(N,2490,2632,692,794)
N.save('/tmp/w/dom.png');N.save('hra/img/dom3n/dom.webp',quality=86,method=6)
