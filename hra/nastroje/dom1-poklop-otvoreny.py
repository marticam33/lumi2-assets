import numpy as np, cv2
from PIL import Image
bg=np.array(Image.open('/tmp/cis/dom1-prierez-cisty.png').convert('RGB')).astype(np.float32)
X0,Y0,W,H=1820,1300,340,300   # layer origin in world
L=np.zeros((H,W,4),np.float32)
def put(img,alpha,quad_dst):  # warp img (h,w,3) to dst quad (world coords) into L
    h,w=img.shape[:2];src=np.float32([[0,0],[w,0],[w,h],[0,h]]);dst=np.float32([[x-X0,y-Y0] for x,y in quad_dst])
    M=cv2.getPerspectiveTransform(src,dst)
    rgb=cv2.warpPerspective(img,M,(W,H),flags=cv2.INTER_LINEAR);a=cv2.warpPerspective(alpha,M,(W,H),flags=cv2.INTER_LINEAR)
    L[...,:3]=rgb*a[...,None]+L[...,:3]*(1-a[...,None]);L[...,3]=a+L[...,3]*(1-a)
# hole: trapdoor opening (closed lid area) 1848..2142 x 1503..1578 (front edge slightly wider)
hole=[(1852,1504),(2138,1504),(2142,1562),(1848,1562)]
hh=80;hw=300
inner=np.zeros((hh,hw,3),np.float32)
# far inner wall: wood of the beam (lit), then darkness going down
beam=bg[1560:1600,1850:2150]; beam=cv2.resize(beam,(hw,30))*0.55
inner[:30]=beam
for y in range(30,hh): inner[y]=np.array([12,8,6])*(1+0.6*(hh-y)/hh)
grad=np.linspace(1,0.35,hh)[:,None,None];inner*=grad
# side inner walls
for x in range(14): inner[:, x]*=0.45+0.04*x; inner[:,hw-1-x]*=0.45+0.04*x
put(inner,np.ones((hh,hw),np.float32),hole)
# raised lid: the closed lid's boards, standing up and leaning back on the hinges at the back edge (underside, darker)
lid=bg[1500:1582,1845:2147].copy()
lid=cv2.flip(lid,0)*np.float32([0.5,0.46,0.43])
# simple shading: lighter towards the top edge (lamp above), darker at hinges
sh=np.linspace(0.85,1.0,lid.shape[0])[:,None,None];lid=lid*sh
la=np.ones(lid.shape[:2],np.float32)
put(lid,la,[(1858,1447),(2132,1447),(2138,1501),(1852,1501)])
# lid thickness edge (top edge strip)
edge=np.full((5,280,3),[40,28,18],np.float32);put(edge,np.ones((5,280),np.float32),[(1852,1500),(2138,1500),(2138,1505),(1852,1505)])
# soft contact shadow of lid on back wall/floor
out=np.clip(L,0,255);a=out[...,3]
a=cv2.GaussianBlur(a,(5,5),0)
img=np.dstack([out[...,:3]/np.maximum(a[...,None],1e-3)*np.minimum(a[...,None],1),a*255]) if False else np.dstack([out[...,:3]/np.maximum(out[...,3:4],1e-3),a*255])
Image.fromarray(np.clip(img,0,255).astype(np.uint8),'RGBA').save('/home/user/cis/img/dom1n/poklop-diera.webp',quality=92,method=4)
# preview over bg
pv=Image.open('/tmp/cis/dom1-prierez-cisty.png').convert('RGBA').crop((1650,1050,2350,1650))
ly=Image.open('/home/user/cis/img/dom1n/poklop-diera.webp');pv.alpha_composite(ly,(X0-1650,Y0-1050));pv.save('/tmp/cis/trapprev.png')
