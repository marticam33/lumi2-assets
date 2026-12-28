from PIL import Image, ImageDraw
import numpy as np
d=Image.open('/tmp/gen/dial2.png').convert('RGBA')
cx,cy,r=507,507,485
m=Image.new('L',(4096,4096),0);ImageDraw.Draw(m).ellipse([(cx-r)*4,(cy-r)*4,(cx+r)*4,(cy+r)*4],fill=255)
d.putalpha(m.resize((1024,1024),Image.LANCZOS))
h=Image.open('/tmp/gen/hands.png').convert('RGBA');a=np.array(h)[:,:,3]
def pivot(s,e,bot):
  # ring hole: rows near bottom, find center of transparent hole
  sub=a[bot-140:bot,s:e+1]
  ys,xs=np.where(sub>20);return s+xs.mean(), bot-140+ys.mean()
out=Image.new('RGBA',(1200,1024),(0,0,0,0));out.paste(d,(0,0))
info={}
for name,(s,e,t,b),L,y0 in [('min',(1142,1401,160,1886),395,0),('hod',(590,1023,330,1877),270,450)]:
  px,py=pivot(s,e,b)
  k=L/(py-t)
  crop=h.crop((s,t,e+1,b+1));w,hh=crop.size
  crop=crop.resize((round(w*k),round(hh*k)),Image.LANCZOS)
  out.paste(crop,(1040,y0),crop)
  info[name]=dict(x=1040,y=y0,w=crop.size[0],h=crop.size[1],px=round((px-s)*k,1),py=round((py-t)*k,1))
print(info)
out.save('/tmp/gen/ciffernik.png');out.save('/home/user/game/img/dom1n/cifernik.webp',quality=88,method=6)
out.resize((600,512)).save('/tmp/gen/cprev.png')
# pergamen do atlasu
from scipy import ndimage
L=np.array(Image.open('/tmp/gen/list.png').convert('RGB')).astype(int)
wh=(L.min(2)>228)
lab,n=ndimage.label(wh);border=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
bg=np.isin(lab,list(border))
al=np.where(bg,0,255).astype(np.uint8)
al=np.array(Image.fromarray(al).filter(__import__('PIL.ImageFilter',fromlist=['x']).GaussianBlur(1.2)))
P=Image.fromarray(np.dstack([L.astype(np.uint8),al]),'RGBA')
o2=Image.new('RGBA',(1968,1024),(0,0,0,0));o2.paste(out,(0,0));o2.paste(P,(1200,0),P)
o2.save('/home/user/game/img/dom1n/cifernik.webp',quality=88,method=6)
o2.resize((984,512)).save('/tmp/gen/cprev.png')
# hviezdičky smrti (ElevenLabs, čierne pozadie, kreslia sa cez 'lighter')
St=Image.open('/tmp/gen/stars.png').convert('RGB')
for (cx,cy),(x,y) in zip([(265,265),(770,265),(265,760),(770,760)],[(1040,760),(1120,760),(1040,860),(1120,860)]):
    c=np.array(St.crop((cx-150,cy-150,cx+150,cy+150))).astype(float);a=np.clip((c.max(2)-6)*1.15,0,255);col=np.clip(c/np.maximum(a[...,None],1)*255,0,255)
    o2.paste(Image.fromarray(np.dstack([col,a]).astype(np.uint8),'RGBA').resize((80,80),Image.LANCZOS),(x,y))
o2.save('/home/user/game/img/dom1n/cifernik.webp',quality=88,method=6)
