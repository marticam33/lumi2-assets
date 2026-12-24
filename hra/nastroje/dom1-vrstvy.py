import numpy as np,cv2,json
from PIL import Image
A='/home/user/lumi2-assets/dom1/';O='/home/user/game/img/dom1/'
def solid_bottom(a,box):
    x0,y0,x1,y1=box;s=a[y0:y1,x0:x1,3]>200;ys=np.where(s.any(1))[0];return y0+ys.max()
def defringe(n):
    a=n[:,:,3].astype(np.uint8);er=cv2.erode(a,np.ones((3,3),np.uint8))
    edge=(er<a)|((a>0)&(a<250));rgb=n[:,:,:3].astype(float)
    lum=rgb.mean(2);dark=edge&(lum>60)
    rgb[dark]*=0.55;n[:,:,:3]=rgb.astype(np.uint8);n[:,:,3]=er;return n
def move(n,box,s,floor,anchor_x=None):
    x0,y0,x1,y1=box;piece=n[y0:y1,x0:x1].copy();n[y0:y1,x0:x1]=0
    sb=solid_bottom(np.pad(piece,((y0,0),(x0,0),(0,0))),(x0,y0,x1,y1))-y0  # solid bottom inside piece
    cx=(x0+x1)/2 if anchor_x is None else anchor_x
    W=max(1,round(piece.shape[1]*s));H=max(1,round(piece.shape[0]*s))
    im=Image.fromarray(piece).resize((W,H),Image.LANCZOS);p=np.array(im)
    nx=round(cx-(cx-x0)*s);ny=round(floor-sb*s)
    base=Image.fromarray(n);base.alpha_composite(Image.fromarray(p),(nx,ny));n[:]=np.array(base)
    return [nx/2,ny/2,(nx+W)/2,(ny+H)/2]
out={}
# stĺpy a trámy idú ZA postavy (do vrstvy nábytku), pred postavami zostane len zábradlie schodov
def split(n,f,rail,name):
    keep=np.zeros(f.shape[:2],bool)
    for (x0,y0,x1,y1) in rail:keep[y0:y1,x0:x1]=True
    fr=f.copy();fr[~keep,3]=0;st=f.copy();st[keep,3]=0
    b=Image.fromarray(n);b.alpha_composite(Image.fromarray(st));Image.fromarray(np.array(b)).save(O+f'l-{name}-1.webp',quality=88,method=5)
    Image.fromarray(fr).save(O+f'l-{name}-2.webp',quality=88,method=5)
# ---------- DOM ----------
r=np.load('/tmp/pv/zadna.npy');Image.fromarray(r).save(O+'l-dom-0.webp',quality=86,method=5)
n=np.array(Image.open(A+'2p5d-dom-1-nabytok.png').convert('RGBA'))
n[835:956,866:938,3]=0          # lampa v pracovni (kreslí sa sprite)
b=n[1255:1305,745:800];w=(b[:,:,:3].min(2)>175)&((b[:,:,:3].max(2)-b[:,:,:3].min(2))<40);b[w,3]=0   # biely fľak pri lampe v dielni
b=n[925:960,895:945];w=(b[:,:,:3].min(2)>175);b[w,3]=0
bands=[(1160,1552),(660,1104),(340,648)]
# posun celého pásu tak, aby spodok nábytku sedel na podlahe
for (y0,fl) in bands:
    band=n[y0:fl+12].copy();a=band[:,:,3]>200;ys=np.where(a.any(1))[0];sb=y0+ys.max();d=fl-sb
    if d>0:n[y0:fl+12]=0;n[y0+d:fl+12]=band[:fl+12-y0-d]
    print('band',fl,'shift',d)
out['dielna']=move(n,(612,1100,1006,1560),.5,1552)
out['truhla']=move(n,(1006,1420,1142,1560),1.0,1552)
n[945:1108,819:835,3]=0
out['pracovna']=move(n,(832,830,1078,1112),.67,1104,anchor_x=939)
out['obyvacka']=move(n,(2002,1290,2288,1560),.6,1552)
n=defringe(n)
f=np.array(Image.open(A+'2p5d-dom-2-popredie.png').convert('RGBA'))
for (x0,y0,x1,y1) in [(800,930,1078,1098),(1180,890,1420,1098),(2290,950,2590,1098),(612,1290,1050,1538),(2000,1355,2290,1538)]:f[y0:y1,x0:x1,3]=0
split(n,f,[(1650,1150,1960,1540)],'dom')
# ---------- PIVNICA ----------
n=np.array(Image.open(A+'2p5d-pivnica-1-nabytok.png').convert('RGBA'))
for (y0,fl) in [(940,1470),(400,918)]:
    band=n[y0:fl+12].copy();a=band[:,:,3]>200;ys=np.where(a.any(1))[0];sb=y0+ys.max();d=fl-sb
    if d>0:n[y0:fl+12]=0;n[y0+d:fl+12]=band[:fl+12-y0-d]
    print('pband',fl,'shift',d)
n=defringe(n)
f=np.array(Image.open(A+'2p5d-pivnica-2-popredie.png').convert('RGBA'))
for (x0,y0,x1,y1) in [(330,690,534,915),(745,730,1080,915),(390,1090,605,1436),(1590,1090,1965,1436)]:f[y0:y1,x0:x1,3]=0
split(n,f,[(525,500,815,912)],'pivnica')
json.dump(out,open('/tmp/fix/boxes.json','w'));print(out)
