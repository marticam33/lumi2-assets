# Rozdelí Grokov sprite sheet (snímky v jednom rade na bielom pozadí) na samostatné PNG podľa bielych medzier.
# Použitie: python3 splitsheet.py tor-kostlivec/sheet-chodza.png kost-chodza   -> tor-kostlivec/kost-chodza-1.png ...
import sys,os,numpy as np
from PIL import Image
def split(path,prefix,thr=245,mingap=6):
    im=Image.open(path).convert('RGB');a=np.asarray(im);ink=(a.min(2)<thr).sum(0)>1
    runs=[];x=0;W=len(ink)
    while x<W:
        if ink[x]:
            s=x
            while x<W and (ink[x] or (x+mingap<W and ink[x:x+mingap].any())):x+=1
            if x-s>12:runs.append((s,x))
        x+=1
    d=os.path.dirname(path);out=[]
    for i,(s,e) in enumerate(runs,1):
        p=os.path.join(d,f'{prefix}-{i}.png');im.crop((max(0,s-8),0,min(W,e+8),im.height)).save(p);out.append(p)
    return out
if __name__=='__main__':
    for p in split(sys.argv[1],sys.argv[2]):print(p)
