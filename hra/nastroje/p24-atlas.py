# Grokova PRIORITA 24 → pridá snímky do jestvujúcich atlasov Domu 1 (artefakt je plný, nové súbory nie):
# img/tor23.webp: tor-truhla16 (16), tor-zel (20); img/male.webp (SPR.drob): truhla-pov (16), lopta-sk (12), kaca-nat (12), kaca-dot (12)
import sys,json,re
sys.path.insert(0,'/home/user/lumi2-assets/hra/nastroje')
from PIL import Image
import cutout as C
A='/home/user/lumi2-assets/';G='/home/user/game/'
def cut(im):
    im.save('/tmp/p24/_c.png');return C.cutout('/tmp/p24/_c.png')
def frames(f,key,n,cols,sc,cw=512,foot=481,cx=None):
    im=Image.open(A+f).convert('RGB');out=[];cx=cw/2 if cx is None else cx
    for i in range(n):
        x0,y0=(i%cols)*cw,(i//cols)*cw;c=cut(im.crop((x0,y0,x0+cw,y0+cw)))
        c=c.resize((round(cw*sc),round(cw*sc)),Image.LANCZOS)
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
TS=344/424
T={'tor23':old('tor23',('tor-truhla16','tor-zel'))+frames('tor-chlapec/sheet-tor-truhla.png','tor-truhla16',16,8,TS)+frames('tor-chlapec/sheet-tor-zelektrizovany.png','tor-zel',20,5,TS)}
R={}
R.update(pack(T,G+'img/tor23.webp'))
# truhlica: rovnaká mierka ako Tor (zladené 1:1), kotva = stred bunky ako u Tora
D={'drob':old('drob',('truhla-pov','lopta-sk','kaca-nat','kaca-dot')),'tikm':old('tikm'),'tik22':old('tik22')}
D['drob']+=frames('dom1/sheet-truhla-povala.png','truhla-pov',16,8,TS*.5/.5)
D['drob']+=frames('dom1/hracky/sheet-lopta-skace.png','lopta-sk',12,12,.5,256,240)+frames('dom1/hracky/sheet-kaca-natocenie.png','kaca-nat',12,12,.5,256,240)+frames('dom1/hracky/sheet-kaca-dotocenie.png','kaca-dot',12,12,.5,256,240)
R.update(pack(D,G+'img/male.webp'))
for name,fr in R.items():
    m=re.search(r"(SPR\."+name+r"=\{img:'[^']*',s:[0-9.]+,fr:)(\{.*?\})\}",src)
    src=src[:m.start(2)]+json.dumps(fr,separators=(',',':'))+src[m.end(2):]
open(G+'js/dom1n.js','w').write(src)
