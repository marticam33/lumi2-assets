from PIL import Image,ImageFilter,ImageEnhance,ImageDraw
import sys
src,dst=sys.argv[1],sys.argv[2]
bg=Image.open(src).convert('RGBA')
S=172/420
# (file, center x, bottom y, brightness, shadow)
P=[('dop-konzola',2100,994,.82,1),('dop-vesiak',2192,994,.8,1),('dop-obraz-chodba',2100,862,.8,0),
   ('dop-stolicka',2420,994,.82,1),('dop-globus',2800,994,.85,1),('dop-obraz-dielna',2800,835,.82,0),
   ('dop-komoda',1000,1480,.9,1)]
for f,cx,by,br,sh in P:
  im=Image.open('/tmp/p36/'+f+'.png').convert('RGBA')
  w,h=round(im.width*S),round(im.height*S);im=im.resize((w,h),Image.LANCZOS)
  a=im.getchannel('A');rgb=ImageEnhance.Brightness(im.convert('RGB')).enhance(br)
  r,g,b=rgb.split();b=b.point(lambda v:int(v*.93));rgb=Image.merge('RGB',(r,g,b))
  im=rgb.convert('RGBA');im.putalpha(a)
  x0,y0=cx-w//2,by-h
  if sh:
    L=Image.new('L',bg.size,0);d=ImageDraw.Draw(L);d.ellipse([cx-w*.55,by-7,cx+w*.55,by+6],fill=120)
    L=L.filter(ImageFilter.GaussianBlur(5));sh_=Image.new('RGBA',bg.size,(10,6,3,255));sh_.putalpha(L)
    bg=Image.alpha_composite(bg,sh_)
  else:
    L=Image.new('L',bg.size,0);L.paste(a.point(lambda v:90 if v>128 else 0),(x0+5,y0+6));L=L.filter(ImageFilter.GaussianBlur(4))
    sh_=Image.new('RGBA',bg.size,(10,6,3,255));sh_.putalpha(L);bg=Image.alpha_composite(bg,sh_)
  bg.alpha_composite(im,(x0,y0))
bg.convert('RGB').save(dst,quality=92,method=6)
