import onnxruntime as o, numpy as np
from PIL import Image
so=o.SessionOptions();so.intra_op_num_threads=4
s=o.InferenceSession('/tmp/dep/dav2b.onnx',so)
M=np.array([.485,.456,.406]);SD=np.array([.229,.224,.225])
def depth(im):
    a=np.asarray(im.convert('RGB').resize((518,518),Image.BICUBIC)).astype(np.float32)/255
    a=((a-M)/SD).astype(np.float32)
    return s.run(None,{'l_x_':a.transpose(2,0,1)[None]})[0][0]
im=Image.open('/home/user/game/img/dom1n/dom.webp').convert('RGB');W,H=im.size
G=np.load('/tmp/dep/full.npy');G=np.array(Image.fromarray(G).resize((W,H),Image.BILINEAR))
T=720;st=360
acc=np.zeros((H,W),np.float32);wt=np.zeros((H,W),np.float32)
w1=np.minimum(np.arange(T)+1,T-np.arange(T));w1=np.minimum(w1/(T/3),1);WIN=np.outer(w1,w1).astype(np.float32)
xs=list(range(0,W-T+1,st));ys=list(range(0,H-T+1,st))
if xs[-1]!=W-T:xs.append(W-T)
if ys[-1]!=H-T:ys.append(H-T)
for y in ys:
  for x in xs:
    d=depth(im.crop((x,y,x+T,y+T)));d=np.array(Image.fromarray(d).resize((T,T),Image.BILINEAR))
    g=G[y:y+T,x:x+T]
    A=np.stack([d.ravel(),np.ones(d.size)],1);k=np.linalg.lstsq(A,g.ravel(),rcond=None)[0]
    d=d*k[0]+k[1]
    acc[y:y+T,x:x+T]+=d*WIN;wt[y:y+T,x:x+T]+=WIN
D=acc/np.maximum(wt,1e-6);np.save('/tmp/dep/D.npy',D)
v=((D-D.min())/(D.max()-D.min())*255).astype(np.uint8)
Image.fromarray(v).save('/tmp/dep/D.png');Image.fromarray(v).resize((1280,720)).save('/tmp/dep/Ds.png')
print(D.min(),D.max(),len(xs)*len(ys))
