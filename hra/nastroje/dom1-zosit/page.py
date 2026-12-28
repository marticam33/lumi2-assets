import numpy as np, sys
sys.path.insert(0,'/tmp/cs')
from PIL import Image, ImageFilter, ImageDraw
def find_coeffs(inp,outp):
    # PIL: output pixel (x,y) -> input ((ax+by+c)/(gx+hy+1),(dx+ey+f)/(gx+hy+1))
    m=[];B=[]
    for (X,Y),(x,y) in zip(inp,outp):
        m.append([x,y,1,0,0,0,-X*x,-X*y]);B.append(X)
        m.append([0,0,0,x,y,1,-Y*x,-Y*y]);B.append(Y)
    return np.linalg.solve(np.array(m,float),np.array(B,float))
RW,RH=800,1100
def unwarp(img,Q):
    c=find_coeffs(Q,[(0,0),(RW,0),(RW,RH),(0,RH)])
    return img.transform((RW,RH),Image.PERSPECTIVE,c,Image.BICUBIC)
def warp(rectimg,Q,size):
    c=find_coeffs([(0,0),(RW,0),(RW,RH),(0,RH)],Q)
    return rectimg.transform(size,Image.PERSPECTIVE,c,Image.BICUBIC)
def fitpoly(a,mask):
    H,W=mask.shape;yy,xx=np.mgrid[0:H,0:W]/1000.
    X=np.stack([np.ones_like(xx),xx,yy,xx*xx,yy*yy,xx*yy],-1)
    A=X[mask];out=np.zeros(a.shape,np.float32)
    for ch in range(3):
        co,*_=np.linalg.lstsq(A,a[...,ch][mask],rcond=None);out[...,ch]=X@co
    return out
self_slope=[0]
def clean(rect,B,strip,band=40,tile=None):
    a=np.asarray(rect.convert('RGB')).astype(np.float32)
    x0,y0,x1,y1=B;H,W=a.shape[:2]
    m=np.zeros((H,W),bool);m[max(0,y0-band):min(H,y1+band),max(0,x0-band):min(W,x1+band)]=True
    m[y0:y1,x0:x1]=False
    # exclude dark pixels from fit
    lum=a.mean(-1);m&=lum>np.percentile(lum[m],15)
    P=fitpoly(a,m)
    def prof(sx0,sx1):
        d=(a[:,sx0:sx1]-P[:,sx0:sx1]).mean(1)
        k=np.ones(15)/15
        return d-np.stack([np.convolve(d[:,c],k,'same') for c in range(3)],-1)
    if isinstance(strip,dict):
        sp,ph,k=strip['sp'],strip['ph'],strip.get('k',9)
        yy=np.arange(H,dtype=np.float32);dd=((yy-ph+sp/2)%sp)-sp/2
        prof=-k*np.exp(-dd**2/(2*1.1**2))
        out=a.copy();reg=P[y0:y1,x0:x1]+prof[y0:y1,None,None]*np.array([1,.95,.72],np.float32)
        out[y0:y1,x0:x1]=reg
        return Image.fromarray(np.clip(out,0,255).astype(np.uint8)),P
    (l0,l1),(r0,r1)=strip
    dl,dr=prof(l0,l1),prof(r0,r1)
    gl,gr=dl.mean(-1),dr.mean(-1)
    best=(0,-1e9)
    for sh in range(-120,121):
        v=np.sum(gl[150:-150]*np.roll(gr,-sh)[150:-150])
        if v>best[1]:best=(sh,v)
    sh=best[0];xl=(l0+l1)/2;xr=(r0+r1)/2;slope=sh/(xr-xl);self_slope[0]=slope
    out=a.copy();yy=np.arange(y0,y1)[:,None];xx=np.arange(x0,x1)[None,:]
    yl=np.clip(np.round(yy-slope*(xx-xl)).astype(int),0,H-1)
    det=np.minimum(dl,0)*1.0
    reg=P[y0:y1,x0:x1]+det[yl]
    if tile is not None:
        t=np.asarray(tile).astype(np.float32);t=t-t.mean((0,1))
        th,tw=t.shape[:2];reps=(int(np.ceil((y1-y0)/th)),int(np.ceil((x1-x0)/tw)),1)
        reg=reg+np.tile(t,reps)[:y1-y0,:x1-x0]*.8
    out[y0:y1,x0:x1]=reg
    return Image.fromarray(np.clip(out,0,255).astype(np.uint8)),P
def mult(rect,layer,pos,dark=1.0):
    """multiply RGBA layer onto rect at pos"""
    r=np.asarray(rect).astype(np.float32)/255;L=np.asarray(layer).astype(np.float32)/255
    x,y=pos;h,w=L.shape[:2];sub=r[y:y+h,x:x+w]
    al=L[...,3:4]*dark;L=L.copy();L[...,:3]=1-(1-L[...,:3])*np.array([.86,.97,1.1],np.float32);L=np.clip(L,0,1);sub[:]=sub*(1-al)+sub*L[...,:3]*al
    return Image.fromarray((np.clip(r,0,1)*255).astype(np.uint8))
def composite(orig,rect,Q,B,feather=18):
    W,H=orig.size;wr=warp(rect,Q,(W,H))
    mk=Image.new('L',(RW,RH),0);ImageDraw.Draw(mk).rectangle([B[0]+feather//2,B[1]+feather//2,B[2]-feather//2,B[3]-feather//2],fill=255)
    mk=mk.filter(ImageFilter.GaussianBlur(feather/2));wm=warp(mk,Q,(W,H))
    return Image.composite(wr,orig.convert('RGB'),wm)
