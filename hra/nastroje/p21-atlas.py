import sys,json,numpy as np
sys.path.insert(0,'/home/user/lumi2-assets/hra/nastroje')
from PIL import Image
import cutout as C
def cut_arr(im):
    im.save('/tmp/g21/_c.png');return C.cutout('/tmp/g21/_c.png')
def build(name,sheets,scale,out):
    frames=[]
    for it in sheets:
        f,key,n,cols=it[:4];m=it[4] if len(it)>4 else 1
        im=Image.open('/tmp/g21/'+f).convert('RGB')
        for i in range(n):
            cx,cy=(i%cols)*512,(i//cols)*512
            c=cut_arr(im.crop((cx,cy,cx+512,cy+512)))
            sc=scale*m;c=c.resize((round(512*sc),round(512*sc)),Image.LANCZOS)
            bb=c.getchannel('A').point(lambda v:255 if v>8 else 0).getbbox()
            fr=c.crop(bb);ax,ay=256*sc,481*sc
            frames.append((f'{key}-{i+1}',fr,round(bb[0]-ax),round(bb[1]-ay)))
    W=4096;x=y=rh=0;pos=[]
    for k,fr,ox,oy in frames:
        if x+fr.width>W:x=0;y+=rh+2;rh=0
        pos.append((x,y));x+=fr.width+2;rh=max(rh,fr.height)
    A=Image.new('RGBA',(W,y+rh),(0,0,0,0));d={}
    for (k,fr,ox,oy),(px,py) in zip(frames,pos):
        A.paste(fr,(px,py));d[k]=[px,py,fr.width,fr.height,ox,oy]
    A.save(out,'WEBP',quality=88,method=6);return d,A.size
tor,ts=build('tor21',[('sheet-tor-krci-sa.png','tor-krci',8,8),('sheet-tor-skryty.png','tor-skryty',8,8,1.13),('sheet-tor-vlieza-pod-stol.png','tor-vlieza',12,12),('sheet-tor-vylieza.png','tor-vylieza',10,10)],344/424,'/home/user/game/img/tor21.webp')
tik,ks=build('tik21',[('sheet-tik-cupita.png','tik-cupita',16,8),('sheet-tik-cupita-rychlo.png','tik-rychlo',12,12)],400/437,'/home/user/game/img/tik21.webp')
json.dump({'tor':tor,'tik':tik},open('/tmp/g21/fr.json','w'))
print(ts,ks,len(tor),len(tik))
