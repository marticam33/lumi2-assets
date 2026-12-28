# Zmenší atlasy postáv Domu 1 na polovicu (s sa zdvojnásobí, svetová veľkosť ostáva) kvôli pamäti na mobile
import sys,json,re
from PIL import Image
G='/home/user/game/';src=open(G+'js/dom1n.js').read()
JOBS={'img/tor23.webp':['tor23'],'img/tor22.webp':['tor22'],'img/tor21.webp':['tor21'],'img/male.webp':['tik22','drob','tikm']}
F=.5
for path,sets in JOBS.items():
    im=Image.open(G+path).convert('RGBA');allf=[]
    regs={}
    for name in sets:
        m=re.search(r"SPR\."+name+r"=\{img:'[^']*',s:([0-9.]+),fr:(\{.*?\})\}",src);s=float(m.group(1));fr=json.loads(m.group(2));regs[name]=s
        for k,v in fr.items():
            c=im.crop((v[0],v[1],v[0]+v[2],v[1]+v[3]));w,h=max(1,round(v[2]*F)),max(1,round(v[3]*F))
            allf.append((name,k,c.resize((w,h),Image.LANCZOS),round(v[4]*F),round(v[5]*F)))
    W=2048;allf.sort(key=lambda t:-t[2].height);x=y=rh=0;pos=[]
    for t in allf:
        if x+t[2].width>W:x=0;y+=rh+2;rh=0
        pos.append((x,y));x+=t[2].width+2;rh=max(rh,t[2].height)
    A=Image.new('RGBA',(W,y+rh),(0,0,0,0));d={n:{} for n in sets}
    for (n,k,c,ox,oy),(px,py) in zip(allf,pos):A.paste(c,(px,py));d[n][k]=[px,py,c.width,c.height,ox,oy]
    A.save(G+path,'WEBP',quality=86,method=6);print(path,A.size)
    for n in sets:
        m=re.search(r"(SPR\."+n+r"=\{img:'[^']*',s:)([0-9.]+)(,fr:)(\{.*?\})\}",src)
        ns=('%.4f'%(regs[n]/F)).rstrip('0').rstrip('.')
        src=src[:m.start(2)]+ns+m.group(3)+json.dumps(d[n],separators=(',',':'))+src[m.end(4):]
open(G+'js/dom1n.js','w').write(src)
