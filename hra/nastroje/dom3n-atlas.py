# Dom 3: Grokove pohyby a veci (PRIORITA 41) zložené do atlasov.
# python3 hra/nastroje/dom3n-atlas.py <priečinok s dom3, tor-kostlivec, burka> <priečinok hra zo živej hry> 
import sys,json,re
from PIL import Image
P,H=sys.argv[1]+'/',sys.argv[2]+'/'
OUT='hra/img/dom3n/';DATA={}
def pack(name,frames,W=4096,q=88):
    """frames: [(anim,obrázok,ox,oy)], riadky podľa výšky"""
    order=sorted(range(len(frames)),key=lambda i:-frames[i][1].height);x=y=rh=0;pos={}
    for i in order:
        im=frames[i][1]
        if x+im.width>W:x=0;y+=rh+2;rh=0
        pos[i]=(x,y);x+=im.width+2;rh=max(rh,im.height)
    A=Image.new('RGBA',(W,y+rh));D={}
    for i,(an,im,ox,oy) in enumerate(frames):A.paste(im,pos[i]);D.setdefault(an,[]).append([*pos[i],im.width,im.height,ox,oy])
    A.save(OUT+name+'.webp',quality=q,method=6);DATA[name]=D;print(name,A.size)
def cells(f,cell,k,ax,ay,h=None,pick=None):
    a=Image.open(P+f).convert('RGBA');h=h or a.height;n=a.width//cell;out=[]
    for i in (pick or range(n)):
        s=a.crop((i*cell,0,i*cell+cell,h));s=s.resize((round(cell*k),round(h*k)),Image.LANCZOS)
        b=s.getchannel('A').point(lambda v:255 if v>12 else 0).getbbox() or (0,0,1,1)
        out.append((s.crop(b),b[0]-round(ax*k),b[1]-round(ay*k)))
    return out
def anim(L,name,*a,**k):
    for im,ox,oy in cells(*a,**k):L.append((name,im,ox,oy))
K=.62
T=[]
for n in ['beh','chodza24','hod-ruky','na-haku','nasadi-ruku','nesie-tazke','plazi','stojan','tichy','zdvihne','zvoni']:
    anim(T,n.replace('-ruky','').replace('-ruku','').replace('24','').replace('-tazke','').replace('na-haku','hak'),'tor-kostlivec/sheet-kost-'+n+'.png',512,K,250,482)
# rebrík, rozpad a skok zo staršieho atlasu kostlivca
s=open(H+'js/sprites.js').read();i=s.index('"kost2":') if '"kost2":' in s else s.index('kost2');
j=s.rfind('"',0,s.index('kost-rebrik-1"'));
fr={m[0]:list(map(float,m[1].split(','))) for m in re.findall(r'"(kost-(?:rebrik|rozpad)-\d)":\[([^\]]*)\]',s)}
I=Image.open(H+'img/kost2.webp').convert('RGBA');ref=fr['kost-rozpad-1'][3]
for a,ns in (('rebrik',range(1,7)),('rozpad',range(3,7))):
    for n in ns:
        x,y,w,h,ox,oy=fr['kost-%s-%d'%(a,n)];im=I.crop((int(x),int(y),int(x+w),int(y+h)));k=216/ref
        if a=='rebrik':# zozadu nesmie byť vidieť motýlik: prekryje sa rebrami spod neho
            px=im.load()
            for yy in range(im.height):
                for xx in range(im.width):
                    r,g,b,al=px[xx,yy]
                    if al>40 and b>r+6:px[xx,yy]=(int(150+(r+g)/3),int(132+(r+g)/3.4),int(98+(r+g)/4),al)
        im=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS);T.append((a,im,round(ox*k),round(oy*k)))
pack('tor',T)
U=[]
for n in ['chodi','chyti','hlada','koniec','nahana','otocka','pes','pocuva','spokojny']:anim(U,n,'dom3/ucitel/sheet-ucitel-'+n+'.png',768,.58,384 if n!='x' else 0,737)
pack('ucitel',U,q=78)
F=[];anim(F,'ruka','burka/sheet-fifo-ruka.png',512,K,240,480);anim(F,'steka','burka/sheet-fifo-steka.png',512,K,240,480)
# lano kreslí hra sama, zo ťahania sa odreže
for im,ox,oy in cells('burka/sheet-fifo-taha.png',512,K,240,480):
    e=max(1,round(60)-ox);F.append(('taha',im.crop((0,0,min(im.width,e),im.height)),ox,oy))
po=open(H+'nastroje/dom2l-zdroj/pohyby-data.js').read();po=json.loads('{'+po[po.index('"burka":'):po.index('}',po.index('"burka":'))+1]+'}')['burka'];I=Image.open(H+'img/dom2l/burka2.webp').convert('RGBA')
for a in ('beh','sedi','hrabe'):
    for x,y,w,h,ox,oy in po[a]:
        k=.9;im=I.crop((x,y,x+w,y+h)).resize((max(1,round(w*k)),max(1,round(h*k))),Image.LANCZOS);F.append((a,im,round(ox*k),round(oy*k)))
pack('fifo',F)
E=[]
for n in ['hojdacka','silueta','uteka','zlakne']:anim(E,n,'dom3/nabytok/sheet-ela-'+n+'.png',512,.42,256,480)
anim(E,'sedadlo','dom3/nabytok/sheet-hojdacka.png',512,.42,256,480)
pack('ela',E,W=2048)
N=[]
def one(n,f,w=None,h=None,trim=True):
    a=Image.open(P+f).convert('RGBA')
    if trim:a=a.crop(a.getchannel('A').point(lambda v:255 if v>12 else 0).getbbox())
    k=w/a.width if w else h/a.height;a=a.resize((round(a.width*k),round(a.height*k)),Image.LANCZOS);N.append((n,a,-a.width//2,-a.height))
B='dom3/nabytok/'
for n,w in dict(kabaty=260,katedra=240,straty=150,lopty=190,zinenky=230,uhlie=220,medved=195,lavica=125,**{'riaditel-stol':250,'lavica-ela':125,'zvon-maly':126}).items():one(n,B+'nab3-'+n+'.png',w=w)
one('stojan',B+'nab3-stojan.png',h=285)
for n,h in dict(kabatik=120,stuha=60,kresba=300,stopy=60).items():one(n,B+'ela-'+n+'.png',h=h)
for n in ('kluc-katedra','kluc-veza','zvon-cap','zvon-srdce','zvon-lano'):one(n,B+n+'.png',h=96)
one('ruka',B+'ruka-leti.png',w=96)
a=Image.open(P+B+'paka-stena.png').convert('RGBA')
for n,b in (('paka0',(0,0,256,512)),('paka1',(256,0,512,512))):
    c=a.crop(b);c=c.crop(c.getbbox());k=.3;c=c.resize((round(c.width*k),round(c.height*k)),Image.LANCZOS);N.append((n,c,-round(38*k),-c.height//2))
anim(N,'lavka',B+'sheet-lavka.png',768,.62,744,618);anim(N,'mreza',B+'sheet-mreza.png',512,.46,256,975,h=1024);anim(N,'poklop',B+'sheet-poklop-dvor.png',512,.52,256,451)
anim(N,'dvere',B+'sheet-dvere-veza.png',512,.5,256,742,h=768,pick=[0]);anim(N,'dvere2',B+'sheet-dvere-dvor.png',512,.5,256,742,h=768,pick=[0])
for n,k in (('globus',.36),('knihy',.42),('pasca',.3),('kruhy',.72)):anim(N,n,'dom3/nastrahy/sheet-'+n+'.png',512,k,256,482 if n!='kruhy' else 0)
# pestré knihy, žlté kruhy a modrá mreža sa stlmia do svetla školy
from PIL import ImageEnhance
ST={'knihy':(.5,.62),'kruhy':(.75,.82),'mreza':(.45,.75),'globus':(.8,.85),'kabatik':(.8,.85)}
N=[(n,ImageEnhance.Brightness(ImageEnhance.Color(q).enhance(ST[n][0])).enhance(ST[n][1]) if n in ST else q,ox,oy) for n,q,ox,oy in N]
pack('veci',N)
open('/tmp/w/dom3n-data.js','w').write('const ATL='+json.dumps(DATA,separators=(',',':'))+';\n')
