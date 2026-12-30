"""img/spolu/tien.webp: Tieň s Elou v bielej košeli, stopy, gombík, kus plášťa, dlaň v námraze (Domy 1 a 2)"""
import sys,json
from PIL import Image
import numpy as np
t=Image.open(sys.argv[1]).convert('RGBA');r=Image.open(sys.argv[2]).convert('RGB');out=sys.argv[3]
# Ela ako duch: Tieň je z obrázka vlákna školy (tien-duch.png), stopy zo staršieho listu (tien-biela.png)
d=np.asarray(Image.open(sys.argv[4]).convert('RGBA')).copy()
d1=d.copy();d1[560:,812:]=0;d2=d.copy();d2[:560,:892]=0;d2[380:,1612:]=0
T1=Image.fromarray(d1).crop((18,104,868,957)).resize((526,528),Image.LANCZOS);T2=Image.fromarray(d2).crop((814,104,1656,943)).resize((521,519),Image.LANCZOS)
def key(box,h):
    a=np.asarray(r.crop(box)).astype(float);R,G,B=a[...,0],a[...,1],a[...,2]
    ex=np.clip(G-np.maximum(R,B),0,255);al=np.clip(1-ex/200,0,1);al[al<.06]=0
    bg=np.array([0,255,0.]);c=(a-bg*(1-al[...,None]))/np.maximum(al[...,None],.05);c[...,1]=np.minimum(c[...,1],np.maximum(c[...,0],c[...,2])*1.02)
    im=Image.fromarray(np.dstack([c.clip(0,255),al*255]).astype('uint8'),'RGBA');im=im.crop(im.getchannel('A').point(lambda v:255*(v>12)).getbbox())
    return im.resize((round(im.width*h/im.height),h),Image.LANCZOS)
P={'tien1':T1,'tien2':T2,'stopa1':t.crop((0,532,517,651)),'stopa2':t.crop((521,532,824,632)),
 'gombik':key((40,290,290,500),64),'plast':key((300,240,880,520),110),'dlan':key((880,150,1270,590),190)}
pos={};x=0;W=1052
at=Image.new('RGBA',(W,528+119+194),(0,0,0,0))
for n,X,Y in [('tien1',0,0),('tien2',530,0),('stopa1',0,530),('stopa2',521,530),('gombik',0,650),('plast',90,650),('dlan',340,650)]:
    at.paste(P[n],(X,Y));pos[n]=[X,Y,P[n].width,P[n].height]
at.save(out,quality=88,method=6);print(json.dumps(pos),at.size)
