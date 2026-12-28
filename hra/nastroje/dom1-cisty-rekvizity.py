import numpy as np, cv2, json
from PIL import Image
D='/home/user/cis/img/dom1n/'
P='/tmp/cis/props/'; S='/tmp/cis/'
def trim(im):
    b=im.getchannel('A').getbbox(); return im.crop(b)
def save(im,name,h):
    im=trim(im); w=round(im.width*h/im.height); im=im.resize((w,h),Image.LANCZOS)
    im.save(D+name+'.webp',quality=90,method=4); print(name,im.size); return im
# background
Image.open(S+'dom1-prierez-cisty.png').convert('RGB').save(D+'dom.webp',quality=90,method=4)
# hides (world heights)
for n,h in [('truhla',135),('postel',185),('stol',165),('skrina',290),('kreslo',195),('sudy',175)]:
    save(Image.open(S+'skrysa-'+n+'.png').convert('RGBA'),'skr-'+n,h)
# mirror
save(Image.open(P+'zrkadlo.png').convert('RGBA'),'p-zrkadlo',240)
# workbench
save(Image.open(P+'stol.png').convert('RGBA'),'p-stol',240)
# clock: split pendulum
c=np.array(Image.open(P+'hodiny.png').convert('RGBA'))
m=np.zeros(c.shape[:2],np.uint8)
cv2.rectangle(m,(420,505),(452,770),255,-1); cv2.circle(m,(435,800),44,255,-1); cv2.rectangle(m,(424,835),(446,850),255,-1)
pend=c.copy(); pend[m==0,3]=0
# keep only metallic pixels in pend region: brass is bright/yellowish
r,g,b=[c[...,i].astype(int) for i in range(3)]
brass=(r>90)&(r>b+25)
circ=np.zeros_like(m); cv2.circle(circ,(435,800),39,255,-1)
pend[~(brass|(circ>0)),3]=0
body=c.copy(); rgb=cv2.inpaint(np.ascontiguousarray(c[...,:3]),(m>0).astype(np.uint8)*255,7,cv2.INPAINT_TELEA)
body[...,:3]=np.where((m>0)[...,None],rgb,c[...,:3])
bb=Image.fromarray(body).getchannel('A').getbbox(); H=310; k=H/(bb[3]-bb[1])
B=Image.fromarray(body).crop(bb); B=B.resize((round(B.width*k),H),Image.LANCZOS); B.save(D+'p-hodiny.webp',quality=90,method=4)
Pp=Image.fromarray(pend).crop(bb); Pp=Pp.resize((round(Pp.width*k),H),Image.LANCZOS); pb=Pp.getchannel('A').getbbox(); print('pend bbox',pb,'pivot',(435-bb[0])*k,(505-bb[1])*k,'size',B.size)
Pp.crop(pb).save(D+'p-kyvadlo.webp',quality=90,method=4); json.dump({'pb':pb,'piv':[(435-bb[0])*k,(505-bb[1])*k],'sz':B.size},open('/tmp/cis/work/clock.json','w'))
# cuckoo: split left weight
k_=np.array(Image.open(P+'kukucka.png').convert('RGBA'))
wm=np.zeros(k_.shape[:2],bool); wm[835:1150,200:315]=True
wt=k_.copy(); wt[~wm,3]=0; bod=k_.copy(); bod[wm,3]=0
bb=Image.fromarray(k_).getchannel('A').getbbox(); H=207; k=H/(bb[3]-bb[1])
for arr,n in [(bod,'p-kukucka'),(wt,'p-zavazie')]:
    im=Image.fromarray(arr).crop(bb); im=im.resize((round(im.width*k),H),Image.LANCZOS); im.save(D+n+'.webp',quality=90,method=4); print(n,im.size)
print('cuckoo door (bird) at', (870/2*1-bb[0])*k, (130*2-bb[1])*k)
