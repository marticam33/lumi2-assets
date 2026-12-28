# Kamenný múr s oknom na mozaiku, zapečený do oboch malieb skleníka (Dom 2). Spúšťať z koreňa repozitára.
import numpy as np
from PIL import Image, ImageFilter
Z='hra/nastroje/zdroje/';D='hra/img/dom2l/';K=.52;X0=1586-round(383*K);YD=472
W=round(768*K);H=YD+10
teply=Image.open(Z+'dom2-mur-teply.png').convert('RGB')
diera=Image.fromarray(((np.asarray(teply).max(2)<7)*255).astype('uint8')).filter(ImageFilter.MedianFilter(5))
d=np.asarray(diera).copy();d[:150]=0;d[676:]=0;d[:,:212]=0;d[:,554:]=0
r=Image.fromarray(d)
rng=np.random.default_rng(3)
def pec(n,jas,sat):
    P=Image.open(Z+f'dom2-{n}-bez-muru.webp').convert('RGB')
    m=Image.open(Z+('dom2-mur-mraz.png' if n=='mraz' else 'dom2-mur-teply.png')).convert('RGB')
    a=np.asarray(m.resize((W,round(1024*K)),Image.LANCZOS))[:H].astype('float32')
    g=a.mean(2,keepdims=True);a=(g+(a-g)*sat)*np.array(jas)
    a=np.clip(a,0,255)
    h=np.asarray(r.resize((W,round(1024*K)),Image.LANCZOS))[:H,:,None]/255.
    # obloha za sklom: rovnaká ako okolo, bez prútov skleníka, s hviezdami
    y=np.linspace(0,1,H)[:,None,None];c0,c1=((14,38,78),(40,76,128)) if n=='mraz' else ((4,18,46),(16,42,88))
    s=np.array(c0)*(1-y)+np.array(c1)*y;s=np.repeat(s,W,1)
    st=Image.new('L',(W,H));p=st.load()
    for _ in range(70):p[int(rng.integers(W)),int(rng.integers(H))]=int(rng.integers(90,230))
    s=s+np.asarray(st.filter(ImageFilter.GaussianBlur(.6)))[:,:,None]*1.1
    # tieň hrubého múru na skle, zhora a zľava
    t=np.asarray(Image.fromarray(255-(h[:,:,0]*255).astype('uint8')).filter(ImageFilter.GaussianBlur(9)))[:,:,None]/255.
    s=s*(1-.75*np.clip(t*1.3,0,1))
    lum=a.max(2,keepdims=True)/255.;ice=np.clip(lum*2.2,0,1) # cencúle, ktoré visia do otvoru, ostanú
    m2=a*(1-h)+(s*(1-ice)+a*ice)*h
    out=np.asarray(P).astype('float32')
    # tieň múru na skle skleníka po oboch stranách
    for i in range(34):
        k=1-.6*(1-i/34)**2
        out[:YD,X0-1-i]*=k;out[:YD,X0+W+i]*=k
    # hrany múru stmavnú, aby mal hrúbku
    e=np.minimum(np.arange(W),W-1-np.arange(W));m2=m2*(.55+.45*np.clip(e/12,0,1))[None,:,None]
    # päta múru: tieň a nepravidelný prechod do rímsy
    pata=YD+(-3 if n=='mraz' else 6)-np.convolve(rng.uniform(0,9 if n=='mraz' else 3,W+16),np.ones(17)/17,'valid')
    yy=np.arange(H)[:,None];al=np.clip(pata[None]-yy+1,0,1)[:,:,None]
    m2=m2*(1-.5*np.clip((yy-(YD-40))/40,0,1)**2)[:,:,None]
    out[:H,X0:X0+W]=out[:H,X0:X0+W]*(1-al)+m2*al
    Image.fromarray(np.clip(out,0,255).astype('uint8')).save(D+n+'.webp',quality=90,method=5)
pec('mraz',(.78,.86,.92),.95);pec('teplo',(1.12,1.08,1.06),.9)
# samotné kamenné ostenie pre skladanie mozaiky a záverečnú obrazovku
B=(134,80,628,746);a=np.asarray(teply).astype('float32')*1.5+6
yy,xx=np.mgrid[0:1024,0:768];cx=383
obr=((xx-cx)/227)**2+((yy-312)/230)**2<1
tvar=((yy<312)&obr)|((yy>=312)&(yy<676)&(xx>152)&(xx<612))|((yy>=674)&(yy<743)&(xx>137)&(xx<625))
al=Image.fromarray((tvar*(255-d)).astype('uint8')).filter(ImageFilter.GaussianBlur(1))
im=Image.fromarray(np.clip(a,0,255).astype('uint8')).convert('RGBA');im.putalpha(al)
im.crop(B).resize((988,1332),Image.LANCZOS).save(D+'ram.webp',quality=88)
