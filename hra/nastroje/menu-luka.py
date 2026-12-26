# Grafika menu „naháňačka na lúke“ z Grokovej PRIORITY 27 (hub/menu-*.png) a z póz postáv, ktoré už v repozitári sú.
# Spúšťať z koreňa repozitára: python3 hra/nastroje/menu-luka.py
import sys,os
sys.path.insert(0,os.path.dirname(__file__))
import numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as nd
OUT='hra/img/menu/';SRC=sys.argv[1]+'/' if len(sys.argv)>1 else 'hub/'
def cutout(path):
    """biele pozadie preč, ale biela košeľa a lebka ostanú celé (prísny prah + zacelenie dier pri okraji)"""
    a=np.asarray(Image.open(path).convert('RGB')).astype(float);mn=a.min(2);lab,n=nd.label(mn>243)
    b=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0};bg=np.isin(lab,list(b))
    idx=np.arange(1,n+1);holes=idx[(nd.mean(mn,lab,idx)>251.5)&(nd.sum(mn>243,lab,idx)>(60 if 'kostlivec' in path else 260))];bg|=np.isin(lab,holes)
    fg=~bg;kost='kostlivec' in path  # medzi kosťami má byť vidno, tam sa nič nezaceľuje
    pad=np.pad(fg,12);y,x=np.ogrid[-6:7,-6:7];cl=nd.binary_closing(pad,x*x+y*y<=36)[12:-12,12:-12]
    # zacelenie platí len pre úzke zárezy vo vnútri postavy
    if not kost:fg=fg|(cl&(nd.uniform_filter(fg.astype(float),17)>.62))
    lb,m=nd.label(fg);sz=nd.sum(fg,lb,np.arange(1,m+1));fg&=np.isin(lb,np.arange(1,m+1)[sz>900])
    al=nd.gaussian_filter(nd.binary_erosion(fg).astype(float),.8)
    return Image.fromarray(np.dstack([a,al*255]).astype(np.uint8),'RGBA')
# Grokova lúka (hub/menu-luka.png, 2560×1440): domček sa posunie o 175 px doprava, aby vľavo ostalo miesto na tlačidlá.
# Ľavý okraj oblohy a lúky sa roztiahne, pravý okraj za zrkadlom ostáva pôvodný; zrkadlo je zvlášť vrstva.
a=np.asarray(Image.open(SRC+'menu-luka.png').convert('RGB')).astype(np.float32)
S,K0=175,408;X=np.arange(2560)/2
sx=np.interp(X,[0,K0,1104,1280],[0,K0-S,929,929]);sr=np.where(X<1147,2*1147-X,X) # za zrkadlom sa pravý okraj doplní zrkadlovo
yy,xx=np.mgrid[0:1440,0:2560].astype(np.float32)
warp=lambda x:np.dstack([nd.map_coordinates(a[...,c],[yy,np.broadcast_to((x*2).astype(np.float32),(1440,2560))],order=1,mode='nearest') for c in range(3)])
w=np.clip((X-1058)/44,0,1)[None,:,None];sx=np.maximum(sx,0)
v=np.clip((np.arange(1440)-1128)/20,0,1)[:,None,None] # pod zrkadlom je pôvodná tráva
right=warp(np.clip(sr,0,1279.4))*(1-v)+a*v
Image.fromarray((warp(sx)*(1-w)+right*w).astype(np.uint8)).resize((1920,1080),Image.LANCZOS).save(OUT+'luka.webp',quality=86)
# zrkadlo: obrys v súradniciach výrezu (1820,240)–(2320,1150), okraj spresní jas striebra
cr=a[240:1150,1820:2320];
out=[(262,26),(298,55),(335,75),(382,112),(385,145),(420,150),(426,262),(415,282),(415,378),(438,388),(445,480),(434,500),(434,640),(446,680),(446,745),(466,790),(466,860),(440,884),(400,872),(370,848),(120,820),(60,838),(38,815),(45,780),(76,735),(82,650),(96,620),(92,480),(84,430),(98,385),(122,385),(122,285),(118,235),(130,172),(160,165),(165,125),(200,98),(225,60)]
mk=Image.new('L',(500,910));ImageDraw.Draw(mk).polygon(out,fill=255);m=np.asarray(mk)>0
al=nd.gaussian_filter(m.astype(float),1.1)*255
z=Image.fromarray(np.dstack([cr,al]).astype(np.uint8),'RGBA');z.resize((375,682),Image.LANCZOS).save(OUT+'zrkadlo.webp',quality=90)
# tráva v popredí: biele pozadie → priehľadnosť
q=np.asarray(Image.open(SRC+'menu-trava-popredie.png').convert('RGB')).astype(float);q=q[:288]
al=np.clip((250-q.min(2))/120,0,1);col=np.clip((q-255*(1-al[...,None]))/np.maximum(al[...,None],.05),0,255)
Image.fromarray(np.dstack([col*.62,al*255]).astype(np.uint8),'RGBA').resize((1920,216),Image.LANCZOS).save(OUT+'trava.webp',quality=84)
def moonlit(im,dark,rim):
    """nočné svetlo: modrý nádych, tmavšie nohy, mesačný obrys zhora"""
    a=np.asarray(im).astype(float);c,al=a[...,:3],a[...,3:]/255
    g=c.mean(2,keepdims=True);c=(c*.72+g*.28)*np.array(dark)
    f=al[...,0];up=np.clip(f-nd.shift(f,(4,0),order=1),0,1);up=nd.gaussian_filter(up,1.1)[...,None]
    c=c+up*np.array([150,185,255])*rim
    return Image.fromarray(np.dstack([np.clip(c,0,255),a[...,3]]).astype(np.uint8),'RGBA')
def sheet(name,frames,h,dark,rim,ref=None):
    """snímky vedľa seba v rovnakej mierke, päty na spodku; ref = výška postavy v zdroji, ktorá má mať h px"""
    bb=[f.getchannel('A').point(lambda v:255*(v>40)).getbbox() for f in frames]
    k=h/(ref or max(b[3]-b[1] for b in bb));w=int(max(b[2]-b[0] for b in bb)*k)+16;H=int(max(b[3]-b[1] for b in bb)*k)+14;out=Image.new('RGBA',(w*len(frames),H))
    for i,(f,b) in enumerate(zip(frames,bb)):
        f=f.crop(b);q=f.resize((max(1,round(f.width*k)),max(1,round(f.height*k))),Image.LANCZOS)
        out.paste(q,(i*w+(w-q.width)//2,H-4-q.height))
    moonlit(out,dark,rim).save(OUT+name+'.webp',quality=88);print(name,'n',len(frames),'w',w,'h',H)
def ghost(im):
    """živá Ela → svetielkujúca Ela ako na Grokovom behu: hnedé vlasy a ružové mašle ostanú, pleť, šaty a nohy sú bledomodré"""
    a=np.asarray(im).astype(float);c=a[...,:3];g=c.mean(2)/255;r,gg,b=c[...,0],c[...,1],c[...,2]
    ys=np.nonzero(a[...,3].max(1)>40)[0];top,H=ys[0],ys[-1]-ys[0]+1;yy=(np.arange(a.shape[0])[:,None]-top)/H
    up=np.clip((.36-yy)/.04,0,1);hair=np.clip((.52-g)/.10,0,1)*np.clip((r-b-14)/16,0,1)*up;dark=np.clip((.30-g)/.08,0,1)*up
    pink=np.clip((r-gg-42)/20,0,1)*np.clip((b-gg+30)/20,0,1)*np.clip((g-.45)/.1,0,1)*np.clip((.30-yy)/.03,0,1)
    face=np.zeros_like(g);X=np.arange(a.shape[1])[None,:];xs=np.nonzero(a[...,3].max(0)>40)[0];mid=(xs[0]+xs[-1])/2;pink*=np.clip((abs(X-mid)-.085*H)/6,0,1)
    keep=nd.gaussian_filter(np.clip(hair+dark+pink,0,1),.8)[...,None];L=.44+.60*g**.9;o=np.dstack([L*158,L*196,L*250+6])
    return Image.fromarray(np.dstack([np.clip(o*(1-keep)+c*.92*keep,0,255),a[...,3]]).astype(np.uint8),'RGBA')
def cells(p,cols,rows,n):
    im=cutout(p);w,h=im.width//cols,im.height//rows
    return [im.crop((i%cols*w,i//cols*h,i%cols*w+w,i//cols*h+h)) for i in range(n)]
def dark(p):
    """postava na čiernom pozadí: žiara na okraji ostane polopriehľadná, tmavé vlasy ostanú plné"""
    a=np.asarray(Image.open(p).convert('RGB')).astype(float);m=a.max(2);lab,n=nd.label(m<16);b=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
    bg=np.isin(lab,list(b));dist=nd.distance_transform_edt(~bg);soft=np.clip(m/150,0,1);al=np.where(dist>7,1,np.maximum(soft,np.clip((dist-1.5)/5.5,0,1)))*(~bg)
    col=np.clip(a/np.maximum(np.where(dist>7,1,np.maximum(soft,.35)),.35)[...,None],0,255);im=Image.fromarray(np.dstack([col,al*255]).astype(np.uint8),'RGBA')
    return [im.crop((i*512,0,i*512+512,512)) for i in range(8)]
one=lambda p:cutout(p+'.png')
TD,KD,BD=(.74,.80,.98),(.76,.84,1.02),(.78,.86,1.06)
T,K='tor-chlapec/tor-','tor-kostlivec/'
hgt=lambda f:(lambda b:b[3]-b[1])(f.getchannel('A').point(lambda v:255*(v>40)).getbbox())
# beh, státie a skoky postáv robí menu-postavy.py; tu sú len Eline pózy a sediaca Búrka
E0=(.80,.93,1.13)
ep=[one('ela/ela-'+n) for n in ('otocka-1','otocka-2','otocka-3','radost-1','radost-2','radost-3','strach-1','strach-2')]+[one('ela/ela-mava')]
sheet('ela-poz',[ghost(f) for f in ep],136,E0,.35,hgt(ep[1]))
bp=[one('burka/burka-ovoniava'),one('burka/burka-sedi')]
w0,w1=[f.getchannel('A').getbbox() for f in bp];k=(w1[3]-w1[1])/(w0[3]-w0[1])*.74;bp[0]=bp[0].resize((round(bp[0].width*k),round(bp[0].height*k)))
sheet('burka-poz',bp,106,BD,.6)
# Mesiac ako guľa: predná pologuľa = tvár (pokojná / úškrn), zadná = obyčajný Mesiac; textúra v súradniciach dĺžka × šírka
def disc(a,cx,cy,r,flat=True):
    a=a.astype(float);TH,TW=300,600
    lat=(np.arange(TH)+.5)/TH*np.pi-np.pi/2;lon=((np.arange(TW)+.5)/TW-.5)*np.pi*1.0
    lo,la=np.meshgrid(lon,lat);X_=np.sin(lo)*np.cos(la)*.965;Y_=np.sin(la)*.965
    q=np.dstack([nd.map_coordinates(a[...,c],[cy+Y_*r,cx+X_*r],order=1,mode='nearest') for c in range(3)])
    if not flat:return q
    # vyrovnať tmavnutie k okraju, spoločné tieňovanie pridá hra
    L=q.mean(2);k=nd.gaussian_filter(L,(26,38),mode='nearest');q=q*np.clip(150/k,.45,2.2)[...,None];q=150+(q-150)*.92
    return np.clip(q,0,255)
def globe(front,back):
    # pri okraji kotúča je maľba stlačená do šmúh, preto sa tam doplní zrkadlovo z ostrej časti
    def edge(q,lim):
        d=(np.arange(600)+.5)/600*180-90;e=np.where(abs(d)>lim,np.sign(d)*(2*lim-abs(d)),d);return q[:,np.clip(((e+90)/180*600).astype(int),0,599)]
    front,back=edge(front,74),edge(back,80)
    # front lon -90..90, back 90..270; v páse ±14° okolo švu sa prelínajú zrkadlovo doplnené okraje
    F=np.concatenate([front[:,300:],back,front[:,:300]],1);n=56;out=F.copy()
    for sx in (300,900):
        for d in range(n):
            w=.5-.5*d/n;out[:,sx+d]=F[:,sx+d]*(1-w)+F[:,sx-1-d]*w;out[:,sx-1-d]=F[:,sx-1-d]*(1-w)+F[:,sx+d]*w
    return Image.fromarray(out.astype(np.uint8))
def find(a):
    l,n=nd.label(nd.binary_opening(a.mean(2)>14,iterations=3));k=np.argmax(np.bincount(l.ravel())[1:])+1;y,x=np.nonzero(l==k)
    return (x.min()+x.max())/2,(y.min()+y.max())/2,(x.max()-x.min()+y.max()-y.min())/4
mo=np.asarray(Image.open(SRC+'menu-mesiac-otocka.png').convert('RGB'));fr=lambda i:mo[:,i*512:i*512+512]
# zadná strana je prirodzený Mesiac z LUMI 1 s tmavými moriami (Grokova snímka 4 bola príliš kráterová)
nat=np.asarray(Image.open(os.path.dirname(__file__)+'/mesiac-prirodzeny.jpg').convert('RGB')).astype(float);nat=nat*.35+nat.mean(2,keepdims=True)*.65
back=disc(nat,250,250,241,False);back=np.clip((back-back.mean())*1.25+158,0,255)
for n,i in(('mesiac-tvar',0),('mesiac-usmev',7)):globe(disc(fr(i),*find(fr(i))),back).save(OUT+n+'.webp',quality=90)
