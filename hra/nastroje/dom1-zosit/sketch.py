import numpy as np
from PIL import Image,ImageFilter,ImageOps,ImageEnhance
def sketch(im,color=.45,dark=1.0,pw=1.8,shade=0.0):
    """im RGBA/RGB -> RGBA pencil drawing layer (to be multiplied on paper)"""
    im=im.convert('RGBA');a=np.asarray(im).astype(np.float32)/255
    rgb=a[...,:3];al=a[...,3]
    g=(rgb@np.array([.3,.59,.11],np.float32))
    gi=Image.fromarray((g*255).astype(np.uint8))
    inv=ImageOps.invert(gi).filter(ImageFilter.GaussianBlur(max(2,im.size[0]/180)))
    gv=np.asarray(gi).astype(np.float32)/255;iv=np.asarray(inv).astype(np.float32)/255
    dodge=np.clip(gv/(1-iv+1e-3),0,1)               # pencil lines
    line=np.clip(dodge,0,1)**pw
    if shade:line=line*(1-shade*(1-g))
    light=.5+.5*rgb                                   # pale colored pencil
    out=line[...,None]*(1-color*(1-light))
    out=1-(1-out)*dark
    o=np.dstack([out,al]);return Image.fromarray((np.clip(o,0,1)*255).astype(np.uint8),'RGBA')
def onpaper(paper,layer,quad):
    """multiply layer warped into quad [(tl),(tr),(br),(bl)] of paper"""
    W,H=layer.size
    from PIL import Image
    coeffs=find_coeffs(quad,[(0,0),(W,0),(W,H),(0,H)])
    warped=layer.transform(paper.size,Image.PERSPECTIVE,coeffs,Image.BICUBIC,fillcolor=(255,255,255,0))
    p=np.asarray(paper.convert('RGB')).astype(np.float32)/255
    w=np.asarray(warped).astype(np.float32)/255
    al=w[...,3:4];res=p*(1-al)+p*w[...,:3]*al
    return Image.fromarray((res*255).astype(np.uint8))
def find_coeffs(pa,pb):
    m=[]
    for p1,p2 in zip(pa,pb):
        m.append([p2[0],p2[1],1,0,0,0,-p1[0]*p2[0],-p1[0]*p2[1]]);m.append([0,0,0,p2[0],p2[1],1,-p1[1]*p2[0],-p1[1]*p2[1]])
    A=np.array(m,np.float64);B=np.array(pa,np.float64).reshape(8)
    # we need mapping from output(paper) to input(layer): solve for pb given pa
    m=[]
    for p1,p2 in zip(pb,pa):
        m.append([p2[0],p2[1],1,0,0,0,-p1[0]*p2[0],-p1[0]*p2[1]]);m.append([0,0,0,p2[0],p2[1],1,-p1[1]*p2[0],-p1[1]*p2[1]])
    A=np.array(m,np.float64);B=np.array(pb,np.float64).reshape(8)
    return np.linalg.solve(A,B)
