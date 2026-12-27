# Grokova PRIORITA 38 -> img/tor24.webp pre Dom 1: tor-kluc16-1..16 (odomykanie postojačky), tik-nakuka-1..12, tor-hlada16-1..16 (šmátranie v skrini)
import json,sys
from PIL import Image
SRC=sys.argv[1];OUT=sys.argv[2]
def cells(f,n,cw=512,ch=512):
    im=Image.open(f).convert('RGBA');return [im.crop(((i%4)*cw,(i//4)*ch,(i%4+1)*cw,(i//4+1)*ch)) for i in range(n)]
def prep(cs,name,H,foot):
    a=cs[0].split()[-1].point(lambda v:255 if v>40 else 0);bb=a.getbbox();k=H/(foot-bb[1])
    bot=a.crop((0,foot-30,512,foot));bx=bot.getbbox();ax=(bx[0]+bx[2])/2 if bx else 256
    out=[]
    for i,c in enumerate(cs):
        b=c.split()[-1].point(lambda v:255 if v>8 else 0).getbbox()
        if not b:continue
        cr=c.crop(b);w=max(1,round(cr.width*k));h=max(1,round(cr.height*k));cr=cr.resize((w,h),Image.LANCZOS)
        out.append((f'{name}-{i+1}',cr,round((b[0]-ax)*k),round((b[1]-foot)*k)))
    return out
fr=prep(cells(SRC+'/tor-chlapec/sheet-klucom-postojacky.png',16),'tor-kluc16',170,482)+prep(cells(SRC+'/tik/sheet-tik-nakuka.png',12),'tik-nakuka',102,482)+prep(cells(SRC+'/tor-chlapec/sheet-hlada-dnu.png',16),'tor-hlada16',170,482)
W=1400;x=y=rowh=0;pos={}
for n,c,ox,oy in fr:
    if x+c.width>W:x=0;y+=rowh+2;rowh=0
    pos[n]=[x,y,c.width,c.height,ox,oy];x+=c.width+2;rowh=max(rowh,c.height)
A=Image.new('RGBA',(W,y+rowh));[A.paste(c,(pos[n][0],pos[n][1])) for n,c,_,_ in fr]
A.save(OUT,quality=90,method=6);print(json.dumps(pos,separators=(',',':')));print(A.size,file=sys.stderr)
