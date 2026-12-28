import sys;sys.path.insert(0,'/tmp/cs/zos');sys.path.insert(0,'/tmp/cs')
from page import *
from sketch import sketch
from PIL import ImageOps,ImageEnhance
import numpy as np
D='/home/user/cis/img/dom1n/'
def lift(im,g=.55,c=1.15):
    a=np.asarray(im.convert('RGBA')).astype(np.float32)/255
    a[...,:3]=np.clip(a[...,:3]**g,0,1);im=Image.fromarray((a*255).astype(np.uint8),'RGBA')
    return ImageEnhance.Contrast(im).enhance(c)
def sk(im,H=None,W=None,**kw):
    if H:im=im.resize((int(im.size[0]*H/im.size[1]),H),Image.LANCZOS)
    if W:im=im.resize((W,int(im.size[1]*W/im.size[0])),Image.LANCZOS)
    return sketch(im,**kw)
def soft_edges(L,f=30):
    a=np.asarray(L).copy();h,w=a.shape[:2]
    yy,xx=np.mgrid[0:h,0:w];d=np.minimum.reduce([xx,yy,w-1-xx,h-1-yy]).astype(np.float32)
    rng=np.random.default_rng(3);n=rng.random((h,w))*f*.6
    a[...,3]=(a[...,3]*np.clip((d-n)/f,0,1)).astype(np.uint8);return Image.fromarray(a,'RGBA')
def redcircle(L,cx,cy,rx,ry):
    from PIL import ImageDraw
    d=ImageDraw.Draw(L)
    for i,dr in enumerate([0,3,-2]):
        d.ellipse([cx-rx-dr,cy-ry+dr,cx+rx+dr,cy+ry-dr],outline=(150,40,30,210),width=4)
    return L
def page(o,Q,B,strip,tile,items):
    r=unwarp(o,Q);t=r.crop(tile)
    t=Image.fromarray(np.asarray(t).astype(np.float32).__sub__(np.asarray(t.filter(ImageFilter.GaussianBlur(6))).astype(np.float32)).__add__(128).clip(0,255).astype(np.uint8))
    rc,_=clean(r,B,strip,tile=t)
    rc=rc.convert('RGBA')
    for L,pos,dk in items:
        rc=mult(rc.convert('RGB'),L,pos,dk)
    return composite(o,rc.convert('RGB'),Q,B),rc
