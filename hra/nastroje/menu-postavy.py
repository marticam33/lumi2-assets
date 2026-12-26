# Plynulé pohyby postáv v úvodnom menu. Zo snímok, ktoré už v repozitári sú, dorobí medzisnímky programom RIFE
# (github.com/nihui/rife-ncnn-vulkan, vydanie 20221029, beží aj na procesore) a uloží pásy do hra/img/menu/.
# Spúšťať z koreňa repozitára: RIFE=/cesta/k/rife-ncnn-vulkan-20221029-ubuntu python3 hra/nastroje/menu-postavy.py
# Tor: telo zo sheet-tor-beh-16 (striedajú sa nohy), usmiata hlava z hub/menu-beh-tor. Dočasné, kým Grok nedodá PRIORITU 29.
import sys,os,shutil,subprocess
import numpy as np
from PIL import Image
from scipy import ndimage as nd
from concurrent.futures import ThreadPoolExecutor,ProcessPoolExecutor
Image.MAX_IMAGE_PIXELS=None
# spoločné funkcie (cutout, moonlit, ghost) sú v menu-luka.py
src=open(os.path.dirname(os.path.abspath(__file__))+'/menu-luka.py').read();g={'__file__':os.path.abspath(__file__)}
exec(src[:src.index('# Grokova lúka')]+src[src.index('def moonlit('):src.index("ep=[one(")],g)
def rgb(p):
    e=Image.open(p).convert('RGBA');q=Image.new('RGB',e.size,(255,255,255));q.paste(e,(0,0),e);return q
def cells(p,cw,n,cols):
    im=rgb(p);return [im.crop((i%cols*cw,i//cols*512,i%cols*cw+cw,i//cols*512+512)) for i in range(n)]
def info(im):
    a=np.asarray(im).astype(int);fg=a.min(2)<235;ys=np.nonzero(fg.sum(1)>3)[0];top,bot=ys[0],ys[-1]
    r,g,b=a[...,0],a[...,1],a[...,2];blue=(b-r>22)&(b<150)&(b>30)&(r<75);blue[top+int((bot-top)*.55):]=0;blue[:top+int((bot-top)*.12)]=0
    l,n=nd.label(nd.binary_dilation(blue,iterations=2))
    if not n:return top,bot,None
    k=np.argmax(np.bincount(l.ravel())[1:])+1;y,x=np.nonzero((l==k)&blue);return top,bot,(x.mean(),y.min(),y.mean(),len(x))
WK='/tmp/menu-postavy/w';RI='/tmp/menu-postavy/in';RO='/tmp/menu-postavy/out';os.makedirs(WK,exist_ok=True);shutil.rmtree(RI,1);shutil.rmtree(RO,1)
def pad(im,k=1.,B=None):
    """do bunky 512×512, päty na riadku 496"""
    b=B or info(im)[1];q=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS);o=Image.new('RGB',(512,512),(255,255,255));o.paste(q,((512-q.width)//2,round(496-b*k)));return o
NH=cells('hub/menu-beh-tor.png',512,1,8)[0];nt,nb,nq=info(NH);S=.90
def smile(im):
    """usmiata hlava z nového Grokovho behu na staršie telo so správnymi nohami"""
    t,b,q=info(im);a=np.asarray(im).copy();bx,by=q[0],q[2]
    H=NH.resize((round(512*S),)*2,Image.LANCZOS);h=np.asarray(H).astype(float);hx,hy=nq[0]*S,nq[2]*S;ht=nt*S
    # maska novej hlavy: všetko nad motýlikom, dole mäkko
    m=np.zeros(h.shape[:2]);m[:int(hy-13)]=1;x0=int(hx-105);m[:,:max(0,x0)]=0;m=m*(h.min(2)<246);m=nd.binary_fill_holes(m>0).astype(float)
    Y=np.arange(h.shape[0])[:,None];X=np.arange(h.shape[1])[None,:]
    m*=np.clip((hy-15-Y+(X-hx)*.25)/6,0,1);m=nd.gaussian_filter(m,.7)
    # stará hlava preč
    yy,xx=np.mgrid[0:a.shape[0],0:a.shape[1]];old=(yy<by-19+(xx-bx)*.25)&(xx>bx-112);a[old]=255
    lum=a.astype(int).max(2);a[(yy<by-6)&(yy>by-40)&(xx<bx-26)&(xx>bx-112)&(lum<95)]=255
    dx,dy=round(bx-hx),round(by-hy);o=a.astype(float);H0,W0=m.shape
    for Yd in range(max(0,dy),min(a.shape[0],dy+H0)):
        s=Yd-dy;x1,x2=max(0,dx),min(a.shape[1],dx+W0);w=m[s,x1-dx:x2-dx,None];o[Yd,x1:x2]=o[Yd,x1:x2]*(1-w)+h[s,x1-dx:x2-dx]*w
    return Image.fromarray(o.astype(np.uint8))
T,K='tor-chlapec/','tor-kostlivec/'
b16=cells(T+'sheet-tor-beh-16.png',512,16,8);st=cells(T+'sheet-tor-stoji-16.png',512,16,8);na=cells(T+'sheet-tor-naraz.png',512,4,8)

sk=[rgb(T+f'tor-skok-{i}.png') for i in range(1,7)]
kc=cells(K+'sheet-chodza.png',240,8,8);ks=cells(K+'sheet-stoji.png',240,6,6);kj=cells(K+'sheet-skok.png',240,6,6)
ec=cells('ela/sheet-chodza.png',240,16,16);es=cells('ela/sheet-stoji.png',240,12,12);ej=cells('ela/sheet-skok.png',240,6,6)
bu=cells('hub/menu-beh-burka.png',512,8,8)
def bow(q,X=300):
    # telo drží na mieste podľa motýlika, inak sa pri behu trhá dopredu a dozadu
    x=info(q)[2][0];o=Image.new('RGB',(512,512),(255,255,255));o.paste(q,(round(X-x),0));return o
SEQ={'tor-beh':([bow(pad(smile(q))) for q in b16],1,3),'tor-stoj':([pad(smile(q)) for q in st],1,2),'tor-lak':([pad(q,124/108) for q in na[:3]],0,4),
 'kost-beh':([bow(pad(q,1.12),290) for q in kc],1,4),'kost-stoj':([pad(q,1.22) for q in ks],1,3),'kost-skok':([pad(q,.99,472) for q in kj],0,4),
 'ela-beh':([pad(q) for q in ec],1,2),'ela-stoj':([pad(q) for q in es],1,2),'ela-skok':([pad(q,1,500) for q in ej],0,4),'burka-beh':([pad(q) for q in bu],1,4)}
SEQ['tor-skok']=([pad(q) for q in sk],0,4)
R=os.environ['RIFE']
def run(n):
    f,loop,m=SEQ[n];d=f'{RI}/{n}';o=f'{RO}/{n}';os.makedirs(d);os.makedirs(o);g=f+[f[0]] if loop else f+[f[-1]]
    for i,q in enumerate(g):q.save(f'{d}/{i+1:08d}.png',compress_level=1)
    subprocess.run([R+'/rife-ncnn-vulkan','-i',d,'-o',o,'-m','rife-v4.6','-n',str(m*len(g)),'-g','-1','-j','1:1:1'],cwd=R,capture_output=True)
    N=m*len(f)-(0 if loop else m-1);x=sorted(os.listdir(o))[:N];print(n,N,len(x));W=Image.new('RGB',(512*N,512),(255,255,255))
    for i,q in enumerate(x):W.paste(Image.open(o+'/'+q).convert('RGB'),(i*512,0))
    if n=='tor-lak': # po nadýchnutí hneď zľaknutý skok, medzi tým sa nič nedopočítava
        Z=Image.new('RGB',(W.width+512,512));Z.paste(W,(0,0));Z.paste(pad(na[3],124/108),(W.width,0));W=Z
    W.save(path(n),compress_level=1)
path=lambda n:f"{WK}/{'kostlivec-' if n[:4]=='kost' else ''}{n}.png"
K={'tor':.5,'kost':.5,'ela':.345,'burka':.31}
def one(n):
    who=n.split('-')[0];im=g['cutout'](path(n));N=im.width//512;f=[im.crop((i*512,0,i*512+512,512)) for i in range(N)]
    if who=='ela':f=[g['ghost'](q) for q in f]
    bb=[q.getchannel('A').point(lambda v:255*(v>40)).getbbox() for q in f];cx=256;L=max(cx-min(b[0] for b in bb),max(b[2] for b in bb)-cx)+12;t=min(b[1] for b in bb)-10
    k=K[who];w=round(2*L*k);h=round((506-t)*k);o=Image.new('RGBA',(w*N,h))
    for i,q in enumerate(f):o.paste(q.crop((cx-L,t,cx+L,506)).resize((w,h),Image.LANCZOS),(i*w,0))
    dk,rm={'tor':(g['TD'],.5),'kost':(g['KD'],.5),'ela':((.80,.93,1.13),.3),'burka':(g['BD'],.5)}[who]
    g['moonlit'](o,dk,rm).save(f'hra/img/menu/{n}.webp',quality=86);return n,N,o.size,round(10*k)
if __name__=='__main__':
    with ThreadPoolExecutor(3) as ex:list(ex.map(run,SEQ))
    with ProcessPoolExecutor(4) as ex:
        for r in ex.map(one,SEQ):print(r)
