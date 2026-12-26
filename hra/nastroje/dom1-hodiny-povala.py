from PIL import Image,ImageFilter,ImageEnhance,ImageDraw
import numpy as np
from collections import deque
sh=Image.open('/tmp/gen/hod/sheet.png').convert('RGB')
def cut(b):
  im=sh.crop(b);a=np.asarray(im).astype(int);H,W,_=a.shape
  wh=(a.min(axis=2)>225)&((a.max(axis=2)-a.min(axis=2))<25);bg=np.zeros((H,W),bool);q=deque()
  for x in range(W):
    for y in (0,H-1):
      if wh[y,x]:bg[y,x]=1;q.append((y,x))
  for y in range(H):
    for x in (0,W-1):
      if wh[y,x] and not bg[y,x]:bg[y,x]=1;q.append((y,x))
  while q:
    y,x=q.popleft()
    for dy,dx in ((1,0),(-1,0),(0,1),(0,-1)):
      ny,nx=y+dy,x+dx
      if 0<=ny<H and 0<=nx<W and wh[ny,nx] and not bg[ny,nx]:bg[ny,nx]=1;q.append((ny,nx))
  al=Image.fromarray(((~bg)*255).astype('uint8')).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.8))
  o=im.convert('RGBA');o.putalpha(al);return o.crop(o.getbbox())
B=[(80,0,290,705),(310,90,545,705),(575,115,730,705),(765,0,990,705),(1030,25,1225,705)]
C=[cut(b) for b in B]
for i,c in enumerate(C):c.save('/tmp/gen/hod/h%d.png'%(i+1))
bg=Image.open('/home/user/cis/img/dom1n/dom.webp').convert('RGBA')
old=Image.open('/tmp/cs/dom_before_clocks.webp').convert('RGBA')
bg.paste(old.crop((1935,170,2215,490)),(1935,170))
# (index, center x, bottom y, scale, brightness)
P=[(1,1505,474,.37,.62),(0,1995,474,.37,.6),(3,2080,474,.37,.6),(2,2162,474,.37,.6),(4,2420,474,.29,.58)]
for i,cx,by,k,br in P:
  im=C[i];w,h=round(im.width*k),round(im.height*k);im=im.resize((w,h),Image.LANCZOS)
  a=im.getchannel('A');rgb=ImageEnhance.Brightness(im.convert('RGB')).enhance(br);r,g,b=rgb.split();b=b.point(lambda v:int(v*1.05));rgb=Image.merge('RGB',(r,g,b));im=rgb.convert('RGBA');im.putalpha(a)
  L=Image.new('L',bg.size,0);d=ImageDraw.Draw(L);d.ellipse([cx-w*.6,by-6,cx+w*.6,by+5],fill=140);L=L.filter(ImageFilter.GaussianBlur(4))
  s=Image.new('RGBA',bg.size,(6,4,2,255));s.putalpha(L);bg=Image.alpha_composite(bg,s);bg.alpha_composite(im,(cx-w//2,by-h))
bg.convert('RGB').save('/tmp/cs/dom_hod.webp',quality=92,method=6)
bg.convert('RGB').crop((1150,150,2600,500)).save('/tmp/cs/hodv.jpg')
