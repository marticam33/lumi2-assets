import numpy as np
from PIL import Image
from rembg import remove, new_session
im=Image.open('/home/user/game/img/dom1n/dom.webp').convert('RGB')
sess=new_session('isnet-general-use')
objs={'postel':(1380,700,1760,935),'kreslo':(2440,1320,2680,1610),'truhla':(2060,1440,2310,1570),'sudy':(2160,1800,2320,2090),'lis':(1220,1570,1460,1720),'ozubene':(880,1580,1080,1700),'stol':(690,1440,1100,1660)}
for n,b in objs.items():
    r=remove(im.crop(b),session=sess);a=np.array(r)
    print(n,b,(a[...,3]>40).mean())
    r.save(f'cr/occ-{n}.png')
    bg=Image.new('RGBA',r.size,(255,0,255,255));bg.alpha_composite(r);bg.convert('RGB').save(f'cr/v-{n}.png')
