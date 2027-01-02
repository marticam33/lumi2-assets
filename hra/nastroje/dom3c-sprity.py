# Škola, lineárna cesta: izby, nábytok, kľúč, masky okien. Spúšťať z hra/nastroje/
import numpy as np,json
from PIL import Image
from scipy import ndimage as nd
Z='zdroje/dom3-cesta/';O='../skusky/skola-cesta/'
GA={1:.95,2:.86,3:.72,4:.74,5:.76,6:.8,7:.78,8:.78,9:1}
for i,g in GA.items():
  a=np.asarray(Image.open(Z+f'r{i}.webp').convert('RGB').resize((1920,1080),Image.LANCZOS),float)/255
  Image.fromarray((a**g*255).astype('uint8')).save(O+f'img/r{i}.webp',quality=84,method=6)
# masky skiel: svetlomodré plochy medzi priečkami (súradnice v 1280×720)
OK={1:[(215,60,345,378),(520,60,650,378)],2:[(212,70,345,378)],3:[(572,72,706,385)],4:[(520,72,655,385)],5:[(520,48,775,310)],6:[(210,70,345,385)]}
okna={}
S=[]
for i,rs in OK.items():
  im=np.asarray(Image.open(Z+f'r{i}.webp').convert('RGB').resize((1280,720),Image.LANCZOS),float)
  for n,(x0,y0,x1,y1) in enumerate(rs):
    c=im[y0:y1,x0:x1];b=(c[...,2]>58)&(c[...,2]>c[...,0]*1.35)
    c2=nd.binary_closing(b,iterations=3);l,k=nd.label(c2);s=nd.sum(c2,l,range(1,k+1));c2=nd.binary_fill_holes(nd.binary_opening(l==1+int(np.argmax(s)),iterations=4))
    b=b&c2;A=nd.gaussian_filter(b.astype(float),.7)*255
    o=np.zeros(A.shape+(4,),'uint8');o[...,3]=A;S.append((f'okno{i}{n}',Image.fromarray(o)));okna.setdefault(i,[]).append([x0,y0,x1-x0,y1-y0])
def orez(im,t=40):
  a=np.array(im);al=a[...,3].astype(float);al=np.clip((al-t)/(255-t)*255,0,255);a[...,3]=al;im=Image.fromarray(a);return im.crop(Image.fromarray((al>25).astype('uint8')*255).getbbox())
def casti(im,mn=2500,spoj=9):
  a=np.array(im)[...,3]>60;l,k=nd.label(nd.binary_dilation(a,iterations=spoj));r=[]
  for j,sl in enumerate(nd.find_objects(l)):
    if (a[sl]&(l[sl]==j+1)).sum()<mn:continue
    q=np.array(im)[sl].copy();q[...,3]=q[...,3]*(l[sl]==j+1);r.append((sl[1].start,sl[0].start,Image.fromarray(q)))
  return sorted(r,key=lambda t:t[0])
def zmag(im):
  a=np.asarray(im.convert('RGB'),float);r,g,b=a[...,0],a[...,1],a[...,2]
  m=np.clip((np.minimum(r,b)-g)/255,0,1);al=np.clip(1-(m-.06)/.72,0,1);al[m<.1]=1
  o=np.dstack([np.clip((a-(1-al[...,None])*np.array([255,0,255]))/np.maximum(al[...,None],.06),0,255),al*255])
  k=np.minimum(o[...,0],o[...,2])-o[...,1];f=k>18;o[...,0]=np.where(f,np.minimum(o[...,0],o[...,1]+22),o[...,0]);o[...,2]=np.where(f,np.minimum(o[...,2],o[...,1]+14),o[...,2])
  o[...,2]=np.minimum(o[...,2],o[...,1]*.97+2);o[...,0]=np.minimum(o[...,0],o[...,1]*1.32+6)
  return Image.fromarray(o.astype('uint8'))
n=Image.open(Z+'nabytok.webp').convert('RGBA');a=np.array(n);a[...,3]=np.where(a[...,3]<120,0,a[...,3])
c=casti(Image.fromarray(a),spoj=1);print('nabytok',[(x,i.size) for x,y,i in c])
for k,(x,y,i) in zip(['skrina','skrina-otv','zaves','lavica','katedra'],c):S.append((k,orez(i)))
v=zmag(Image.open(Z+'veci.webp'));c=casti(v,spoj=4);print('veci',[(x,y,i.size) for x,y,i in c])
ost=[]
for x,y,i in c:
  if i.height>500:S.append((f'kostra{sum(1 for q in S if q[0].startswith("kostra"))}',orez(i)))
  else:ost.append(orez(i))
kl=max(ost,key=lambda i:i.width);le=min(ost,key=lambda i:i.width);S.append(('lepidlo',le))
S.append(('kluc',kl))
# tri kusy so zubatým lomom
W,H=kl.size;yy,xx=np.mgrid[0:H,0:W]
def lom(x0,f):return x0+8*np.abs(((yy/11+f)%2)-1)*2-8
L=[lom(W*.47,0),lom(W*.70,.6)];A=np.array(kl);KU=[]
for j in range(3):
  m=np.ones((H,W),bool)
  if j:m&=xx>=L[j-1]
  if j<2:m&=xx<L[j]
  q=A.copy();q[...,3]=q[...,3]*m;im=Image.fromarray(q);b=im.getbbox();S.append((f'kus{j}',im.crop(b)));KU.append([b[0]+(b[2]-b[0])/2-W/2,b[1]+(b[3]-b[1])/2-H/2])
# objatie
h=Image.open(Z+'hug.webp').convert('RGBA');a=np.array(h)
if a[0,0,3]>200:h=zmag(h)
a=np.array(h)[...,3]>60;l,k=nd.label(a);ob=nd.find_objects(l);vel=sorted([j for j in range(k) if (l[ob[j]]==j+1).sum()>6000],key=lambda j:ob[j][1].start);print('hug',[ob[j][1] for j in vel])
SK=[vel[:2]]+[[j] for j in vel[2:]];ys=np.where(a.any(1))[0];y0,y1=ys[0],ys[-1]+1
for j,g1 in enumerate(SK):
  q=np.array(h);m=nd.binary_dilation(np.isin(l,[t+1 for t in g1]),iterations=2);q[...,3]=q[...,3]*m;x0=min(ob[t][1].start for t in g1)-2;x1=max(ob[t][1].stop for t in g1)+2
  i=Image.fromarray(q).crop((x0,y0,x1,y1));S.append((f'objatie{j}',i.resize((i.width//2,i.height//2),Image.LANCZOS)))
# pivničné dvere vystrihnuté z izby 6
r=Image.open(Z+'r6.webp').convert('RGB').resize((1920,1080),Image.LANCZOS);r=(np.asarray(r,float)/255)**GA[6]*255
DV=(1463,312,1738,757) # v 1920
c=r[DV[1]:DV[3],DV[0]:DV[2]];h1,w1=c.shape[:2];y,x=np.mgrid[0:h1,0:w1];R=w1/2
m=(y>R*.92)|(((x-R)/R)**2+((y-R*.92)/(R*.92))**2<1)
S.append(('pdvere',Image.fromarray(np.dstack([c,m*255]).astype('uint8'))))
# uloženie na hárok
S2=sorted(S,key=lambda t:-t[1].height);x=y=hh=0;P={};WW=2048;pl=[]
for n,i in S2:
  if x+i.width>WW:x=0;y+=hh+4;hh=0
  P[n]=[x,y,i.width,i.height];pl.append((i,x,y));x+=i.width+4;hh=max(hh,i.height)
s=Image.new('RGBA',(WW,y+hh))
for i,x,y in pl:s.paste(i,(x,y))
s.save(O+'img/rekv.webp',quality=90,method=6);print(s.size)
Image.open(Z+'stol.webp').convert('RGB').resize((1600,900),Image.LANCZOS).save(O+'img/stol.webp',quality=86,method=6)
open(O+'js/rekv.js','w').write('const RK='+json.dumps(P)+';\nconst OKN='+json.dumps(okna)+';\nconst KUS='+json.dumps([[round(a,1) for a in k] for k in KU])+';\n')
b=Image.new('RGB',s.size,(70,110,80));b.paste(s,(0,0),s);b.save('/tmp/w/sk/v4/rekv.jpg')
