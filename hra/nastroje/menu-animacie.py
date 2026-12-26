# Postavy v úvodnom menu z Grokových videí PRIORITY 29 (hub/menu-anim-*.mp4): vystrihne pozadie, zjednotí mierku
# a uloží mriežky snímok do hra/img/menu/. Behy dostanú medzisnímky programom RIFE (rife-ncnn-vulkan 20221029).
# Spúšťať z koreňa repozitára: RIFE=/cesta/k/rife-ncnn-vulkan-20221029-ubuntu python3 hra/nastroje/menu-animacie.py
import os,sys,glob,shutil,subprocess
import numpy as np
from PIL import Image
from scipy import ndimage as nd
from concurrent.futures import ProcessPoolExecutor
src=open(os.path.dirname(os.path.abspath(__file__))+'/menu-luka.py').read();g={'__file__':os.path.abspath(__file__)}
exec(src[:src.index('# Grokova lúka')]+src[src.index('def moonlit('):src.index("ep=[one(")],g)
W='/tmp/menu-animacie';COLS=12
# hárok: (video, snímky, slučka s medzisnímkami?, body [snímka, zväčšenie kamery, riadok päty] vo videu)
R=lambda a,b:list(range(a,b+1))
SH={'tor-beh':('tor-beh',R(56,75),1,[(0,1,787)]),'kost-beh':('kostlivec-beh',R(70,89),1,[(0,1,787)]),
 'ela-beh':('ela-beh',R(36,58),1,[(0,1,798)]),'burka-beh':('burka-beh',R(57,80),1,[(0,1,752)]),
 'tor-lak':('tor-zlaknutie',R(0,72),0,[(0,1,787),(4,1,790),(6,1,811),(8,1,813)]),
 'tor-smiech':('tor-smiech',R(36,108),0,[(0,1,589),(45,1,591),(65,1.04,599),(95,1.04,599),(106,1,589)]),
 'kost-lak':('kostlivec-zlaknutie',R(0,120),0,[(0,1,787),(4,1.07,869),(8,1.15,889),(12,1.22,895),(20,1.28,899),(120,1.3,908)]),
 'ela-smiech':('ela-smiech',R(4,116),0,[(0,1,590),(6,1,609),(110,1,611),(116,1,602)]),
 'burka-hra':('burka-hra',R(0,120),0,[(0,1,752),(6,1.02,798),(24,1.06,803),(27,1.08,816),(30,1.1,821),(75,1.13,826),(88,1.24,830),(120,1.26,842)])}
K={'tor':.382,'kost':.382,'ela':.275,'burka':.232};PAD=8
def cut(ela,a):
    f=a.astype(np.float32);r,gr,b=f[...,0],f[...,1],f[...,2]
    if ela:
        # čierne pozadie: vnútro (vlasy) ostáva plné, cípy šiat sú priesvitné
        m=f.max(2);al=np.clip((m-10)/70,0,1);bg,n=nd.label(m<26);ed=np.unique(np.r_[bg[0],bg[-1],bg[:,0],bg[:,-1]]);out=np.isin(bg,ed[ed>0])
        ins=nd.binary_erosion(~out,iterations=3);al=np.maximum(al,nd.gaussian_filter(ins.astype(np.float32),1));al[nd.binary_dilation(out,iterations=1)&(m<26)]*=.4
        f=np.clip(f/np.maximum(al,.35)[...,None],0,255)*(1-ins[...,None])+f*ins[...,None]
    else:
        d=gr-np.maximum(r,b);al=np.clip(1-(d-18)/110,0,1);al=nd.gaussian_filter(nd.grey_erosion(al,size=(4,4)),.8);al[al<.04]=0
        f[...,1]=np.minimum(gr,np.maximum(r,b)*.6+np.minimum(r,b)*.4)
    # drobné odlietajúce škvrny preč
    l,n=nd.label(al>.2)
    if n>1:
        s=np.bincount(l.ravel());s[0]=0;al[(l>0)&(s[l]<max(60,s.max()*.004))]=0
    return Image.fromarray(np.dstack([f,al*255]).clip(0,255).astype(np.uint8),'RGBA')
def one(n):
    v,fr,loop,cam=SH[n];who=n.split('-')[0];d=f'{W}/{n}';shutil.rmtree(d,1);os.makedirs(d+'/v');os.makedirs(d+'/i');os.makedirs(d+'/o')
    subprocess.run(['ffmpeg','-v','error','-i',f'hub/menu-anim-{v}.mp4',d+'/v/%04d.png'],check=True)
    P=[f'{d}/v/{i+1:04d}.png' for i in fr]
    if loop:
        for i,p in enumerate(P+[P[0]]):shutil.copy(p,f'{d}/i/{i+1:08d}.png')
        X=os.environ['RIFE'];subprocess.run([X+'/rife-ncnn-vulkan','-i',d+'/i','-o',d+'/o','-m','rife-v4.6','-n',str(3*len(P)+3),'-g','-1','-j','1:1:1'],cwd=X,capture_output=True)
        P=sorted(glob.glob(d+'/o/*'))[:3*len(P)];fr=[0]*len(P)
    F=[]
    for p,i in zip(P,fr):
        a=np.asarray(Image.open(p).convert('RGB'));S=a.shape[0]/960;z=np.interp(i,[c[0] for c in cam],[c[1] for c in cam]);y=np.interp(i,[c[0] for c in cam],[c[2] for c in cam])
        k=K[who]/S/z;c=cut(who=='ela',a);q=c.resize((round(c.width*k),round(c.height*k)),Image.LANCZOS)
        o=Image.new('RGBA',(400,420));o.paste(q,(200-round(q.width/2),round(400-y*k)));F.append(o)
    b=[q.getchannel('A').point(lambda v:255*(v>30)).getbbox() for q in F];L=max(200-min(x[0] for x in b),max(x[2] for x in b)-200)+6;t=min(x[1] for x in b)-6;w,h=2*L,400+PAD+4-t
    N=len(F);o=Image.new('RGBA',(w*COLS,h*-(-N//COLS)))
    for i,q in enumerate(F):o.paste(q.crop((200-L,t,200+L,t+h)),(i%COLS*w,i//COLS*h))
    dk,rm={'tor':(g['TD'],.35),'kost':(g['KD'],.3),'ela':((.86,.95,1.1),.2),'burka':(g['BD'],.3)}[who]
    g['moonlit'](o,dk,rm).save(f'hra/img/menu/{n}.webp',quality=86,method=4);return n,N,w,h,o.size,os.path.getsize(f'hra/img/menu/{n}.webp')
if __name__=='__main__':
    with ProcessPoolExecutor(4) as ex:
        for r in ex.map(one,sys.argv[1:] or SH):print(*r,flush=True)
