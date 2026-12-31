from PIL import Image,ImageDraw,ImageFont,ImageFilter
import random
im=Image.open('card.png').convert('RGB');W,H=im.size;px=im.load()
# podklad pod starým nápisom: z rovnako vzdialených miest (zrkadlenie zhora) + mediánový priemer podľa polomeru
import math,statistics
def R(x,y):return math.hypot((x-640)/640,(y-360)/360)
bins={}
for y in range(0,H,2):
  for x in range(0,W,2):
    if 395<x<890 and 262<y<432 or 495<x<786 and 438<y<454:continue
    bins.setdefault(int(R(x,y)*25),[]).append(px[x,y])
xs=sorted(bins);prof={b:[statistics.mean(sorted(c[i] for c in bins[b])[len(bins[b])//10:len(bins[b])*8//10+1]) for i in range(3)] for b in xs}
def col(r):
  r=r*25-.5;b=max(xs[0],min(xs[-1],math.floor(r)));c=min(xs[-1],b+1);f=min(1,max(0,r-b));return [prof[b][i]*(1-f)+prof[c][i]*f for i in range(3)]
print(xs[:4],[prof[b] for b in xs[:6]])
random.seed(4);bg=im.copy();q=bg.load()
fill=Image.new('RGB',(W,H));fl=fill.load()
for y in range(240,460):
  for x in range(370,915):
    c=col(R(x,y));n=random.random();fl[x,y]=tuple(int(v+n) for v in c)
m=Image.new('L',(W,H),0);d=ImageDraw.Draw(m);d.rectangle((400,265,885,434),fill=255);d.rectangle((490,434,790,456),fill=255)
m=m.filter(ImageFilter.GaussianBlur(5));bg.paste(fill,(0,0),m)
d=ImageDraw.Draw(bg)
for x,y in [(431,300),(846,287),(523,276),(760,424),(660,270),(868,392)]:d.point([(x,y),(x+1,y),(x-1,y),(x,y+1),(x,y-1)],fill=(120,135,175))
f=ImageFont.truetype('font/cd.ttf',122);T='Tor Tales';tw=f.getlength(T);x=640-tw/2;bb=f.getbbox(T);base=391
g=Image.new('L',(W,H),0);ImageDraw.Draw(g).text((x,base),T,font=f,fill=70,anchor='ls');g=g.filter(ImageFilter.GaussianBlur(16))
bg.paste((90,130,200),(0,0),g)
d=ImageDraw.Draw(bg);d.text((x+3,base+4),T,font=f,fill=(3,5,14),anchor='ls');d.text((x,base),T,font=f,fill=(232,241,250),anchor='ls')
d.line((500,446,780,446),fill=(118,130,160),width=2);d.ellipse((636,442,644,450),fill=(200,212,236))
bg.save('card2.png');print(tw)
