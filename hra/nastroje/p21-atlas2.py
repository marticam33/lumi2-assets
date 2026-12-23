import sys,json
sys.path.insert(0,'/home/user/lumi2-assets/hra/nastroje')
from PIL import Image
import cutout as C
def cut(im):
    im.save('/tmp/g21/_c.png');return C.cutout('/tmp/g21/_c.png')
def build(sheets,scale,out,cell=512,foot=481):
    frames=[]
    for it in sheets:
        f,key,n,cols=it[:4];opt=it[4] if len(it)>4 else {}
        m=opt.get('m',1);sc=scale*m;im=Image.open('/tmp/g21/'+f).convert('RGB')
        for i in range(n):
            cx,cy=(i%cols)*cell,(i//cols)*cell
            c=cut(im.crop((cx,cy,cx+cell,cy+cell)))
            c=c.resize((round(cell*sc),round(cell*sc)),Image.LANCZOS)
            bb=c.getchannel('A').point(lambda v:255 if v>8 else 0).getbbox()
            if not bb:continue
            fr=c.crop(bb);ax=cell/2*sc;ay=(bb[3] if opt.get('feet') else foot*sc)
            if opt.get('center'):ay=cell/2*sc
            frames.append((f'{key}-{i+1}',fr,round(bb[0]-ax),round(bb[1]-ay)))
    W=4096;x=y=rh=0;pos=[]
    for k,fr,ox,oy in frames:
        if x+fr.width>W:x=0;y+=rh+2;rh=0
        pos.append((x,y));x+=fr.width+2;rh=max(rh,fr.height)
    A=Image.new('RGBA',(W,y+rh),(0,0,0,0));d={}
    for (k,fr,ox,oy),(px,py) in zip(frames,pos):A.paste(fr,(px,py));d[k]=[px,py,fr.width,fr.height,ox,oy]
    A.save(out,'WEBP',quality=86,method=6);print(out,A.size,len(d));return d
T=[('sheet-tor-paka.png','tor-paka',10,10),('sheet-tor-ventil.png','tor-ventil',12,12),('sheet-tor-studna.png','tor-studna',12,12),
   ('sheet-tor-taha-retiazku.png','tor-retiazka',10,10),('sheet-tor-truhla.png','tor-truhla',10,10),('sheet-tor-dviha.png','tor-dviha',8,8),
   ('sheet-tor-leze-hore.png','tor-leze',10,10,{'feet':1}),('sheet-tor-zoskok.png','tor-zoskok',8,8,{'feet':1}),('sheet-tor-chyteny.png','tor-chyteny',8,8),
   ('sheet-tor-za-postel.png','tor-zapostel',10,10),('sheet-tor-plazi.png','tor-plazi',12,12)]
K=[('sheet-tik-hlada-okolo.png','tik-hlada',12,12),('sheet-tik-pocuva.png','tik-pocuva',8,8),('sheet-tik-pozera-hore.png','tik-hore',8,8),
   ('sheet-tik-stahuje.png','tik-stahuje',8,8),('sheet-tik-vzdava.png','tik-vzdava',10,10)]
H=[('sheet-hracka-kaca.png','kaca',8,8,{'center':1}),('sheet-hracka-lopta.png','lopta',8,8,{'center':1}),('sheet-hracka-mys.png','mys',8,8,{'center':1}),
   ('sheet-klucik.png','klucik',8,8,{'center':1}),('sheet-kukucka-vtak.png','kvtak',8,8,{'center':1})]
R={'tor':build(T,344/424,'/home/user/game/img/tor22.webp'),'tik':build(K,400/437,'/home/user/game/img/tik22.webp'),
   'h':build(H,.5,'/home/user/game/img/drobnosti.webp',cell=256)}
json.dump(R,open('/tmp/g21/fr2.json','w'))
