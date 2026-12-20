# Postaví atlasy spritov z obrázkov od Groka: odstráni biele pozadie, zmenší, zabalí do webp a zapíše js/sprites.js
import sys,os,glob,json,numpy as np
from PIL import Image
sys.path.insert(0,os.path.dirname(__file__));from cutout import cutout
SRC='/home/user/lumi2-assets';OUT='/home/user/game'
def c2a(path):  # farba→priehľadnosť voči bielej (na žiariace snímky premeny)
    a=np.asarray(Image.open(path).convert('RGB')).astype(np.float32)
    mn=a.min(2);sat=a.max(2)-mn;al=np.clip(((255-mn)+sat)/255*2.2,0,1);c=a
    return Image.fromarray(np.dstack([c,al*255]).astype(np.uint8),'RGBA')
def bbox(im):
    al=np.asarray(im)[...,3];ys,xs=np.where(al>20);return xs.min(),ys.min(),xs.max()+1,ys.max()+1
def feetx(im):
    al=np.asarray(im)[...,3];x0,y0,x1,y1=bbox(im);band=al[y1-max(4,(y1-y0)//12):y1];ys,xs=np.where(band>20);return (xs.min()+xs.max())/2
def build(name,frames,world_per_px):
    """frames: list of (key,RGBA image already scaled to atlas px, anchor x, anchor y)"""
    items=[]
    for k,im,ax,ay in frames:
        x0,y0,x1,y1=bbox(im);cr=im.crop((x0,y0,x1,y1));items.append((k,cr,x0-ax,y0-ay))
    items.sort(key=lambda t:-t[1].height);W=2048;x=y=sh=0;pos=[]
    for k,cr,ox,oy in items:
        if x+cr.width>W:x=0;y+=sh+2;sh=0
        pos.append((k,cr,x,y,ox,oy));x+=cr.width+2;sh=max(sh,cr.height)
    H=y+sh;at=Image.new('RGBA',(W,H),(0,0,0,0));meta={}
    for k,cr,x,y,ox,oy in pos:at.paste(cr,(x,y));meta[k]=[x,y,cr.width,cr.height,int(round(ox)),int(round(oy))]
    at.save(f'{OUT}/img/{name}.webp',quality=86,method=6)
    return {'img':f'img/{name}.webp','s':world_per_px,'fr':meta}
def canvas_group(files,scale,baseline_files,c2a_keys=()):
    ims={}
    for f in files:
        k=os.path.basename(f)[:-4];im=(c2a(f) if k in c2a_keys else cutout(f))
        ims[k]=im.resize((round(im.width*scale),round(im.height*scale)),Image.LANCZOS)
    base=np.median([bbox(ims[k])[3] for k in baseline_files])
    return [(k,im,im.width/2,base) for k,im in ims.items()]
SPR={}
# chlapec Tor: plátno 512 vysoké, výška postavy vo svete ~150
boy=sorted(f for f in glob.glob(SRC+'/tor-chlapec/*.png') if 'karta' not in f and 'sheet' not in f)
S_BOY=390/512
fr=canvas_group(boy,S_BOY,['tor-stoji-1','tor-chodza-1','tor-chodza-5'])
SPR['boy']=build('boy',fr,0.5)
# premena chlapca na kostlivca
pre=sorted(glob.glob(SRC+'/tor-kostlivec/tor-premena-*.png'))
fr=canvas_group(pre,S_BOY,['tor-premena-1','tor-premena-8'],c2a_keys={'tor-premena-3','tor-premena-4','tor-premena-5','tor-premena-6'})
SPR['premena']=build('premena',fr,0.5)
# kostlivec: nové pózy (skok, nesie, zásah, píska)
kst=sorted(f for f in glob.glob(SRC+'/tor-kostlivec/kost-*.png'))
ims={os.path.basename(f)[:-4]:cutout(f) for f in kst}
hstand=np.median([bbox(ims[k])[3]-bbox(ims[k])[1] for k in ['kost-nesie-1','kost-nesie-2']])
sc=280/hstand  # postava vysoká 280 px v atlase = 140 vo svete
fr=[]
for k,im in ims.items():
    s=sc if not k in('kost-zasah','kost-piska') else sc*0.98*(hstand/ (bbox(im)[3]-bbox(im)[1]) if k=='kost-piska' else 1)
    if k=='kost-zasah':s=280*0.92/(bbox(im)[3]-bbox(im)[1])
    im2=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS);x0,y0,x1,y1=bbox(im2)
    ax=im2.width/2 if k.startswith('kost-skok') or k.startswith('kost-nesie') else feetx(im2)
    ay=y1 if not k.startswith('kost-skok') else round(np.median([bbox(ims[q])[3] for q in ['kost-nesie-1']])*s)
    fr.append((k,im2,ax,ay))
SPR['kost']=build('kost2',fr,0.5)
# Tik: obrázky sú orezané, normalizuje sa výška podľa pózy
tk={os.path.basename(f)[:-4]:cutout(f) for f in sorted(glob.glob(SRC+'/tik/tik-*.png')) if 'karta' not in f}
T=400  # výška stojaceho Tika v atlase (210 vo svete)
rel={'tik-nahana':.9,'tik-vstava-1':.62,'tik-vstava-2':.83,'tik-kluc':None,'tik-lezi':None,'tik-natahovanie':1.06,'tik-bez-kluca':1.06}
fr=[]
for k,im in tk.items():
    x0,y0,x1,y1=bbox(im);h=y1-y0;w=x1-x0;base=k.rsplit('-',1)[0] if k[-1].isdigit() else k
    if base=='tik-kluc':s=110/max(w,h)
    elif base=='tik-lezi':s=T*1.0/w
    else:s=T*rel.get(base,rel.get(k,1) or 1)/h
    im2=im.resize((max(1,round(im.width*s)),max(1,round(im.height*s))),Image.LANCZOS);x0,y0,x1,y1=bbox(im2)
    ax=(x0+x1)/2 if base in('tik-lezi','tik-kluc','tik-vstava') else feetx(im2)
    ay=y1 if base!='tik-kluc' else (y0+y1)/2
    fr.append((k,im2,ax,ay))
SPR['tik']=build('tik',fr,0.5)
# Búrka (Dom 2): Grokove obrázky majú rovnakú mierku psa, jedna mierka pre všetky
bk={os.path.basename(f)[:-4]:cutout(f) for f in sorted(glob.glob(SRC+'/burka/burka-*.png')) if 'karta' not in f}
if bk:
    hb=np.median([bbox(bk[k])[3]-bbox(bk[k])[1] for k in bk if k.startswith('burka-chodi')])
    sc=330/hb  # stojace šteňa 330 px v atlase = 165 vo svete
    fr=[]
    for k,im in bk.items():
        im2=im.resize((round(im.width*sc),round(im.height*sc)),Image.LANCZOS);x0,y0,x1,y1=bbox(im2)
        fr.append((k,im2,(x0+x1)/2,y1))
    SPR['burka']=build('burka',fr,0.5)
# Ela (hrateľná sestra): výšky normalizované podľa pózy, stojaca Ela 260 px v atlase = 130 vo svete
el={os.path.basename(f)[:-4]:cutout(f) for f in sorted(glob.glob(SRC+'/ela/ela-*.png')) if 'karta' not in f}
if el:
    T=260;rel={'ela-plazenie':.5,'ela-zasah':.8,'ela-zasah-3':.62,'ela-skok-1':.8,'ela-skok-6':.85,'ela-strach':.92,'ela-radost':1.12,'ela-tahanie':.92}
    fr=[]
    for k,im in el.items():
        x0,y0,x1,y1=bbox(im);base=k.rsplit('-',1)[0] if k[-1].isdigit() else k
        sc=T*rel.get(k,rel.get(base,1))/(y1-y0)
        im2=im.resize((max(1,round(im.width*sc)),max(1,round(im.height*sc))),Image.LANCZOS);x0,y0,x1,y1=bbox(im2)
        fr.append((k,im2,(x0+x1)/2 if base in('ela-plazenie','ela-zasah','ela-skok') else feetx(im2),y1))
    SPR['ela']=build('ela',fr,0.5)
with open(OUT+'/js/sprites.js','w') as f:
    f.write('// Sprity od Groka (vygenerované nástrojom mkatlas.py): [x,y,šírka,výška,posun x,posun y] v px atlasu, s = svet na px\nconst SPR='+json.dumps(SPR,separators=(',',':'))+';\nfor(const s in SPR)if(typeof sprReady==="function")sprReady(s);\n')
for k,v in SPR.items():
    im=Image.open(OUT+'/'+v['img']);print(k,im.size,os.path.getsize(OUT+'/'+v['img'])//1024,'KB',len(v['fr']))
