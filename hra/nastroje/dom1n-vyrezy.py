import numpy as np, cv2
from PIL import Image
from rembg import remove, new_session
im=Image.open('house.png').convert('RGB');A=np.array(im)
sess=new_session('isnet-general-use')
objs={'kyvadlo':(1985,1690,2160,1995),'konik':(1945,765,2145,915)}
mask_all=np.zeros(A.shape[:2],np.uint8)
for n,(x0,y0,x1,y1) in objs.items():
    c=im.crop((x0-20,y0-20,x1+20,y1+20))
    r=remove(c,session=sess)
    r.save(f'cut_{n}.png');a=np.array(r)[...,3]
    m=(a>40).astype(np.uint8)*255
    mask_all[y0-20:y1+20,x0-20:x1+20]|=m
    print(n,r.size,(a>40).mean())
cv2.imwrite('mask.png',mask_all)
