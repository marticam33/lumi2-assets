import numpy as np, cv2, json
from PIL import Image
fr={};tiles=[]
for n,key in [('sheet-skryty-cupi','skr-cupi'),('sheet-skryty-postel','skr-lezi'),('sheet-skryty-skrinka','skr-skrina')]:
    a=np.array(Image.open('/tmp/cis/sh/'+n+'.png').convert('RGB'))
    H,W=a.shape[:2]
    white=(a.min(axis=2)>232).astype(np.uint8)
    # flood fill background from border
    ff=white.copy(); mask=np.zeros((H+2,W+2),np.uint8)
    for (x,y) in [(0,0),(W-1,0),(0,H-1),(W-1,H-1)]+[(x,0) for x in range(0,W,64)]+[(x,H-1) for x in range(0,W,64)]:
        if ff[y,x]==1: cv2.floodFill(ff,mask,(x,y),2)
    bg=(ff==2).astype(np.uint8)
    alpha=255-cv2.GaussianBlur(bg*255,(3,3),0)
    rgba=np.dstack([a,alpha])
    cells=[]
    feet=0
    for i in range(8):
        c=rgba[:,i*512:(i+1)*512]; ys=np.where(c[...,3].max(axis=1)>40)[0]; feet=max(feet,ys.max())
    for i in range(8):
        c=Image.fromarray(rgba[:,i*512:(i+1)*512]).resize((256,256),Image.LANCZOS)
        bb=c.getchannel('A').getbbox(); t=c.crop(bb)
        tiles.append((key+'-'+str(i+1),t,bb[0]-128,bb[1]-feet/2))
x=0;Hh=max(t[1].height for t in tiles);W=sum(t[1].width+2 for t in tiles)
at=Image.new('RGBA',(W,Hh))
for k,t,ox,oy in tiles:
    at.paste(t,(x,0)); fr[k]=[x,0,t.width,t.height,round(ox),round(oy)]; x+=t.width+2
at.save('/home/user/cis/img/skr.webp',quality=90,method=4)
print(at.size); json.dump(fr,open('/tmp/cis/work/skr.json','w'))
print(fr['skr-cupi-1'],fr['skr-lezi-1'],fr['skr-skrina-1'])
