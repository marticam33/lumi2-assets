import sys;sys.path.insert(0,'/tmp/cs/zos')
from build import *
import page as PG
from PIL import ImageDraw
import math
rng=np.random.default_rng(7)
N=rng.normal(0,1,(RH,RW)).astype(np.float32)
N=np.asarray(Image.fromarray(((N*40)+128).clip(0,255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.8))).astype(np.float32)-128
M=rng.normal(0,1,(RH//20,RW//20)).astype(np.float32);M=np.asarray(Image.fromarray(((M*40)+128).clip(0,255).astype(np.uint8)).resize((RW,RH),Image.BICUBIC).filter(ImageFilter.GaussianBlur(12))).astype(np.float32)-128
def pg(o,Q,B,strips,items,feather=34):
    r=unwarp(o,Q);rc,_=PG.clean(r,B,strips);a=np.asarray(rc).astype(np.float32)
    x0,y0,x1,y1=B;a[y0:y1,x0:x1]+=(N[y0:y1,x0:x1]*.10+M[y0:y1,x0:x1]*.08)[...,None]*np.array([1,.97,.9])
    rc=Image.fromarray(np.clip(a,0,255).astype(np.uint8))
    for L,pos,dk in items:rc=PG.mult(rc,L,pos,dk)
    return PG.composite(o,rc,Q,B,feather),rc
o=Image.open(D+'zosit.webp').convert('RGB')
hod=sk(Image.open(D+'nab-otcove-hodiny-bez-kyvadla.webp'),H=820,color=.6)
p0,_=pg(o,[(167,353),(673,253),(933,907),(340,1060)],(150,60,700,980),((70,140),(715,780)),[(hod,(400-hod.size[0]//2,90),1.0)])
p0.save('new_zosit.png')
o2=Image.open(D+'zosit2.webp').convert('RGB')
kuk=sk(Image.open(D+'g-kukucka.webp'),H=640,color=.6)
key=sk(Image.open('x_key.png'),W=120,color=.7)
arr=Image.new('RGBA',(260,200),(0,0,0,0));d=ImageDraw.Draw(arr)
P=lambda t:(20+200*t,30+130*t*t)
for i in range(9):t0=i/9;d.line([P(t0),P(t0+.06)],fill=(70,55,45,200),width=4)
d.line([(215,175),(225,160)],fill=(70,55,45,200),width=4);d.line([(215,175),(200,168)],fill=(70,55,45,200),width=4)
L,_=pg(o2,[(100,220),(740,127),(847,1047),(213,1120)],(130,55,660,1060),((30,110),(690,770)),
 [(kuk,(330-kuk.size[0]//2,150),1.0),(arr,(380,560),1.0),(key,(560,770),1.0)])
well=lift(Image.open('well_clean.png').convert('RGBA'),.6,1.5)
ws=soft_edges(sk(well,W=730,color=.5,pw=2.6,shade=.55),40);redcircle(ws,int(596*730/860),int(334*730/860),34,40)
R,_=pg(L,[(752,127),(1373,58),(1493,947),(853,1040)],(24,40,768,1040),{'sp':42.75,'ph':28},[(ws,(35,260),1.0)])
R.save('new_zosit2.png')
o3=Image.open(D+'zosit3.webp').convert('RGB')
kom=lift(Image.open('kom_full.png').crop((150,60,1500,1000)),.6,1.5)
ks=soft_edges(sk(kom,W=745,color=.5,pw=2.6,shade=.55),40)
L3,_=pg(o3,[(205,150),(830,190),(780,1000),(135,965)],(24,10,778,1060),{'sp':33.25,'ph':20},[(ks,(28,260),1.0)])
skr=sk(Image.open(D+'nab-skrina.webp'),H=500,color=.6);tor=sk(Image.open('x_tor.png').resize((150,519),Image.LANCZOS),H=400,color=.6,pw=2.2,shade=.4)
whe=sk(lift(Image.open('wheel.png'),.7,1.3).resize((260,260),Image.LANCZOS),color=.6,pw=2.4,shade=.5)
R3,_=pg(L3,[(845,195),(1380,215),(1380,1065),(770,1010)],(48,70,794,905),{'sp':33.25,'ph':6.76},
 [(skr,(50,840-500),1.0),(tor,(50+skr.size[0]-tor.size[0]//3,840-400),1.0),(whe,(515,840-260),1.0)])
R3.save('new_zosit3.png')
for f in ['new_zosit','new_zosit2','new_zosit3']:Image.open(f+'.png').resize((800,598)).save(f+'_s.png')
