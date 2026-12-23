import numpy as np, cv2
from PIL import Image
im=Image.open('/home/user/game/img/dom1n/dom.webp').convert('RGB');A=np.array(im)
out={}
def fin(n,b,a):
    a=cv2.GaussianBlur(a.astype(np.float32),(0,0),1.2);a=np.clip(a,0,255).astype(np.uint8)
    x0,y0,x1,y1=b;rgba=np.dstack([A[y0:y1,x0:x1],a]);Image.fromarray(rgba).save(f'/home/user/game/img/dom1n/occ-{n}.webp',quality=90)
    out[n]=b
for n in ['postel','kreslo','sudy','lis','ozubene']:
    r=np.array(Image.open(f'cr/occ-{n}.png'));a=r[...,3].astype(np.float32)
    a=np.clip((a-30)*1.7,0,255)
    b={'postel':(1380,700,1760,935),'kreslo':(2440,1320,2680,1610),'sudy':(2160,1800,2320,2090),'lis':(1220,1570,1460,1720),'ozubene':(880,1580,1080,1700)}[n]
    if n=='sudy':a[:56]=0
    if n=='kreslo':reg=a[:90,60:];reg[reg<200]=0
    if n=='postel':a[:,:30]=0;a[:,320:][:70]=0
    if n=='kreslo':a[:14]=0
    if n=='lis':a=cv2.morphologyEx(a.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((25,25),np.uint8)).astype(np.float32)
    if n=='lis':
        m=np.zeros_like(a);cv2.fillPoly(m,[np.array([[1268,1662],[1440,1656],[1446,1712],[1262,1712]])-[1220,1570]],255);a=np.maximum(a,m)
    fin(n,b,a)
# truhlica pod schodmi + medvedík + debnička (ručná maska)
b=(2060,1440,2340,1572);r=np.array(Image.open('cr/occ-truhla.png'));a=np.clip((r[...,3].astype(np.float32)-30)*1.7,0,255)
a=np.pad(a,((0,2),(0,30)))
m=np.zeros_like(a);
for poly in ([[2080,1478],[2185,1474],[2190,1566],[2082,1568]],[[2253,1520],[2335,1515],[2338,1570],[2256,1571]]):cv2.fillPoly(m,[np.array(poly)-[2060,1440]],255)
fin('truhla',b,np.maximum(a,m))
print(out)
