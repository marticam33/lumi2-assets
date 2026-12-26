# Grokova PRIORITA 26 -> Tor (zdvihne zem/stol/zosit, do vedra, vedro dole) do img/tor22.webp, červ (otocka2, utok vypad/skok/zhora) do img/prisera2.webp
import sys,json,re
sys.path.insert(0,'/home/user/lumi2-assets/hra/nastroje')
from PIL import Image
import cutout as C
A='/home/user/lumi2-assets/';G='/home/user/game/'
def cut(im):
    im.save('/tmp/p24/_c.png');return C.cutout('/tmp/p24/_c.png')
def frames(f,key,n,cols,sc,cw=512,ch=None,foot=481,rgba=False,norm=0):
    ch=ch or cw;im=Image.open(A+f).convert('RGBA' if rgba else 'RGB');out=[];cx=cw/2
    if norm:  # červ: zladí dĺžku tela 1. snímky s P22 (norm px v atlase pri sc) a kotvu na stred a spodok tela
        b=im.crop((0,0,cw,ch)).getchannel('A').point(lambda v:255 if v>8 else 0).getbbox();sc=norm/(b[2]-b[0]);cx=(b[0]+b[2])/2;foot=b[3]
    for i in range(n):
        x0,y0=(i%cols)*cw,(i//cols)*ch;c=im.crop((x0,y0,x0+cw,y0+ch));c=c if rgba else cut(c)
        c=c.resize((round(cw*sc),round(ch*sc)),Image.LANCZOS)
        bb=c.getchannel('A').point(lambda v:255 if v>8 else 0).getbbox() or (0,0,1,1)
        out.append((f'{key}-{i+1}',c.crop(bb),round(bb[0]-cx*sc),round(bb[1]-foot*sc)))
    return out
def pack(groups,out,W=4096):
    allf=[(g,fr) for g,L in groups.items() for fr in L];allf.sort(key=lambda t:-t[1][1].height)
    x=y=rh=0;pos=[]
    for g,(k,fr,ox,oy) in allf:
        if x+fr.width>W:x=0;y+=rh+2;rh=0
        pos.append((x,y));x+=fr.width+2;rh=max(rh,fr.height)
    Im=Image.new('RGBA',(W,y+rh),(0,0,0,0));d={g:{} for g in groups}
    for (g,(k,fr,ox,oy)),(px,py) in zip(allf,pos):Im.paste(fr,(px,py));d[g][k]=[px,py,fr.width,fr.height,ox,oy]
    Im.save(out,'WEBP',quality=84,method=6);print(out,Im.size,sum(len(v) for v in d.values()));return d
src=open(G+'js/dom1n.js').read()
def old(name,drop=()):
    m=re.search(r"SPR\."+name+r"=\{img:'([^'?]*)[^']*',s:([0-9.]+),fr:(\{.*?\})\}",src)
    im=Image.open(G+m.group(1)).convert('RGBA');fr=json.loads(m.group(3))
    return [(k,im.crop((v[0],v[1],v[0]+v[2],v[1]+v[3])),v[4],v[5]) for k,v in fr.items() if not any(k.startswith(p) for p in drop)]
TS=344/424*.5;TN=('tor-zdvzem','tor-zdvst','tor-zdvzo','tor-dovedra','tor-vedrod')
T={'tor22':old('tor22',TN)+frames('tor-chlapec/sheet-tor-zdvihne-zem.png','tor-zdvzem',20,5,TS)+frames('tor-chlapec/sheet-tor-zdvihne-stol.png','tor-zdvst',16,8,TS)
   +frames('tor-chlapec/sheet-tor-zdvihne-zosit.png','tor-zdvzo',16,8,TS)+frames('tor-chlapec/sheet-tor-do-vedra.png','tor-dovedra',12,12,TS)+frames('tor-chlapec/sheet-tor-vedro-dole.png','tor-vedrod',20,5,TS)}
WS=.39*.6;PN=('pr-otocka2','pr-vypad','pr-skok','pr-zhora','pr-tykadla','pr-pomaly','pr-trhne')
P={'pris':old('pris',PN)+frames('prisera/sheet-prisera-otocka2.png','pr-otocka2',24,6,WS,1024,512,rgba=True,norm=281)+frames('prisera/sheet-prisera-utok-vypad.png','pr-vypad',20,5,WS,1024,512,rgba=True,norm=281)
   +frames('prisera/sheet-prisera-utok-skok.png','pr-skok',20,5,WS,1024,512,rgba=True,norm=281)+frames('prisera/sheet-prisera-utok-zhora.png','pr-zhora',20,5,WS,1024,512,rgba=True,norm=281)
   +frames('prisera/sheet-prisera-tykadla.png','pr-tykadla',20,5,WS,1024,512,rgba=True,norm=281)+frames('prisera/sheet-prisera-plazi-pomaly.png','pr-pomaly',24,6,WS,1024,512,rgba=True,norm=281)+frames('prisera/sheet-prisera-trhne.png','pr-trhne',16,4,WS,1024,512,rgba=True,norm=281)}
R={}
if 'tor' in sys.argv[1:]:R.update(pack(T,G+'img/tor22.webp',2048))
R.update(pack(P,G+'img/prisera2.webp'))
for name,fr in R.items():
    m=re.search(r"(SPR\."+name+r"=\{img:'[^']*',s:[0-9.]+,fr:)(\{.*?\})\}",src)
    src=src[:m.start(2)]+json.dumps(fr,separators=(',',':'))+src[m.end(2):]
open(G+'js/dom1n.js','w').write(src)
