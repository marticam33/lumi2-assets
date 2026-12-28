# Grokova PRIORITA 22 → atlasy Domu 1: img/tor23.webp (Tor + páka), img/prisera2.webp (červ), img/male.webp (malý Tik, hračky, kukučka, diera + prebalené tik22 a drobnosti)
import sys,json,re
sys.path.insert(0,'/home/user/lumi2-assets/hra/nastroje')
from PIL import Image
import cutout as C
SRC='/tmp/p22/';G='/home/user/game/'
def cut(im):
    im.save('/tmp/p22b/_c.png');return C.cutout('/tmp/p22b/_c.png')
def frames_of(f,key,n,cols,sc,cw=512,ch=None,rgba=False,anchor='foot',foot=481):
    ch=ch or cw;im=Image.open(SRC+f);im=im.convert('RGBA' if rgba else 'RGB');out=[]
    for i in range(n):
        cx,cy=(i%cols)*cw,(i//cols)*ch;c=im.crop((cx,cy,cx+cw,cy+ch))
        c=c if rgba else cut(c)
        c=c.resize((max(1,round(cw*sc)),max(1,round(ch*sc))),Image.LANCZOS)
        bb=c.getchannel('A').point(lambda v:255 if v>8 else 0).getbbox()
        if not bb:bb=(0,0,1,1)
        fr=c.crop(bb);ax=cw/2*sc;ay=(ch/2*sc if anchor=='center' else foot*sc)
        out.append((f'{key}-{i+1}',fr,round(bb[0]-ax),round(bb[1]-ay)))
    return out
def pack(groups,out,W=4096):
    allf=[(g,fr) for g,L in groups.items() for fr in L];allf.sort(key=lambda t:-t[1][1].height)
    x=y=rh=0;pos=[]
    for g,(k,fr,ox,oy) in allf:
        if x+fr.width>W:x=0;y+=rh+2;rh=0
        pos.append((x,y));x+=fr.width+2;rh=max(rh,fr.height)
    A=Image.new('RGBA',(W,y+rh),(0,0,0,0));d={g:{} for g in groups}
    for (g,(k,fr,ox,oy)),(px,py) in zip(allf,pos):A.paste(fr,(px,py));d[g][k]=[px,py,fr.width,fr.height,ox,oy]
    A.save(out,'WEBP',quality=84,method=6);print(out,A.size,sum(len(v) for v in d.values()));return d
def old(name):  # snímky z jestvujúceho atlasu podľa registrácie v dom1n.js
    s=open(G+'js/dom1n.js').read();m=re.search(r"SPR\."+name+r"=\{img:'([^'?]*)[^']*',s:([0-9.]+),fr:(\{.*?\})\}",s)
    im=Image.open(G+m.group(1)).convert('RGBA');fr=json.loads(m.group(3))
    return [(k,im.crop((v[0],v[1],v[0]+v[2],v[1]+v[3])),v[4],v[5]) for k,v in fr.items()]
TS=344/424
tor=[('tor-chlapec/sheet-tor-chodza-24.png','tor-chodza24',24,8),('tor-chlapec/sheet-tor-beh-16.png','tor-beh16',16,8),('tor-chlapec/sheet-tor-stoji-16.png','tor-stoji16',16,8),
     ('tor-chlapec/sheet-tor-schody-16.png','tor-schody16',16,8),('tor-chlapec/sheet-tor-rebrik-16.png','tor-rebrik16',16,8),('tor-chlapec/sheet-tor-vykukne.png','tor-vykukne',12,12),
     ('tor-chlapec/sheet-tor-naraz.png','tor-naraz',24,8),('tor-chlapec/sheet-tor-zjedeny.png','tor-zjedeny',24,8),('tor-chlapec/sheet-tor-za-nohu.png','tor-zanohu',24,8),
     ('dom1/sheet-paka-tah.png','paka-tah',10,10)]
T={'tor23':[f for t in tor for f in frames_of(*t,sc=TS)]}
R={'tor23':pack(T,G+'img/tor23.webp')}
WS=.39
wm=[('sheet-prisera-plazi.png','pr-plazi',24,6),('sheet-prisera-nucha.png','pr-nucha',20,5),('sheet-prisera-hlada.png','pr-hlada',20,5),('sheet-prisera-beh.png','pr-beh',20,5),
    ('sheet-prisera-stoji.png','pr-stoji',20,5),('sheet-prisera-zanori.png','pr-zanori',20,5),('sheet-prisera-vynori.png','pr-vynori',20,5),('sheet-prisera-schody.png','pr-schody',20,5),
    ('sheet-prisera-reve.png','pr-reve',16,4),('sheet-prisera-chyta.png','pr-chyta',20,5),('sheet-prisera-za-nohu.png','pr-zanohu',20,5),('sheet-prisera-otocka.png','pr-otocka',16,4)]
P={'pris':[f for (fn,k,n,c) in wm for f in frames_of('prisera/'+fn,k,n,c,WS,1024,512,True)]}
R.update(pack(P,G+'img/prisera2.webp'))
M={'tikm':frames_of('tik/sheet-tik-maly-cupita.png','tikm-cupita',16,8,1)+frames_of('tik/sheet-tik-maly-trubi.png','tikm-trubi',10,10,1)+frames_of('tik/sheet-tik-maly-otocka.png','tikm-otocka',8,8,1),
   'drob':[f for f in old('drob') if f[0].startswith('klucik')]+frames_of('hracky/sheet-mys-16.png','mys16',16,16,.5,256,anchor='center')+frames_of('hracky/sheet-kaca-16.png','kaca16',16,16,.5,256,anchor='center')
         +frames_of('hracky/sheet-lopta-16.png','lopta16',16,16,.5,256,anchor='center')+frames_of('dom1/sheet-kukucka-vtak.png','kvtak2',8,8,.5,256,anchor='center')
         +[('diera',Image.open(SRC+'dom1/diera-podlaha.png').convert('RGBA'),-150,-85)],
   'tik22':old('tik22')}
R.update(pack(M,G+'img/male.webp'))
json.dump(R,open('/tmp/p22b/fr.json','w'))
