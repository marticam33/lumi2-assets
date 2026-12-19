# Prevedie Grokove obrázky domu na webp do hry: pozadia (1280x720, bez zmeny pozadia) a rekvizity (odstráni biele pozadie, oreže)
# použitie: python3 mkprops.py <priečinok v repozitári> <výstupný priečinok img/domN> [max výška rekvizity]
import sys,os,glob,numpy as np
from PIL import Image
sys.path.insert(0,os.path.dirname(__file__));from cutout import cutout
src,out=sys.argv[1],sys.argv[2];MAXH=int(sys.argv[3]) if len(sys.argv)>3 else 320
os.makedirs(out,exist_ok=True)
for f in sorted(glob.glob(src+'/*.png')):
    k=os.path.basename(f)[:-4];im=Image.open(f)
    if im.size in((1280,720),(720,1280),(1024,1024)) or k.startswith('bg-') or k.startswith('spomienka'):
        im.convert('RGB').save(f'{out}/{k}.webp',quality=80,method=6);print('bg',k,os.path.getsize(f'{out}/{k}.webp')//1024,'KB');continue
    a=cutout(f);al=np.asarray(a)[...,3];ys,xs=np.where(al>20);a=a.crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1))
    if a.height>MAXH:a=a.resize((round(a.width*MAXH/a.height),MAXH),Image.LANCZOS)
    a.save(f'{out}/{k}.webp',quality=86,method=6);print('prop',k,a.size,os.path.getsize(f'{out}/{k}.webp')//1024,'KB')
