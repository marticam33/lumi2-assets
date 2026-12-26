# Vchodové dvere do haly Domu 1 (marti 26. 12. 23:34), zapečené do dom.webp
import sys
from PIL import Image, ImageFilter, ImageEnhance
import numpy as np
from scipy import ndimage
src,dom=sys.argv[1],sys.argv[2]
im=Image.open(src).convert('RGB');a=np.array(im)
lab,n=ndimage.label(a.min(axis=2)>228)
border=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
al=Image.fromarray(np.where(np.isin(lab,list(border)),0,255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.7))
o=im.convert('RGBA');o.putalpha(al);o=o.crop(al.getbbox())
H=282;W=round(o.width*H/o.height);o=o.resize((W,H),Image.LANCZOS)
rgb=ImageEnhance.Brightness(o.convert('RGB')).enhance(.74);rgb=ImageEnhance.Color(rgb).enhance(.85)
o2=rgb.convert('RGBA');o2.putalpha(o.getchannel('A'))
D=Image.open(dom).convert('RGBA');cx,yb=1846,1440
# kontaktný tieň pod prahom
sh=Image.new('RGBA',D.size,(0,0,0,0));from PIL import ImageDraw
ImageDraw.Draw(sh).ellipse((cx-W*.55,yb-8,cx+W*.55,yb+8),fill=(0,0,0,120));sh=sh.filter(ImageFilter.GaussianBlur(6))
D.alpha_composite(sh);D.alpha_composite(o2,(round(cx-W/2),yb-H))
D.convert('RGB').save(dom,quality=92);print(W,H)
