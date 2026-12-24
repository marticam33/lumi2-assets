# Elin zošit pre Dom 2: vyčistí ľavú stranu zošita z Domu 1 a vloží na ňu nové kresby.
import cv2,numpy as np,os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')+'/'
z=cv2.imread(R+'hra/img/dom1n/zosit.webp');k=cv2.imread(R+'dom2/dom2n-zosit-kresby-elevenlabs.png')
src=z[105:910,860:1455][:,::-1].copy()                       # prázdna pravá strana, zrkadlovo
m=np.full(src.shape[:2],255,np.uint8);x,y=172,105
z=cv2.seamlessClone(src,z,m,(x+src.shape[1]//2,y+src.shape[0]//2),cv2.NORMAL_CLONE)
h=735;w=int(k.shape[1]*h/k.shape[0]);k=np.minimum(255,cv2.resize(k,(w,h),interpolation=cv2.INTER_AREA)*1.03)
X,Y=470-w//2,140;a=z[Y:Y+h,X:X+w];z[Y:Y+h,X:X+w]=(a*(k/255)).astype(np.uint8)
cv2.imwrite(R+'hra/img/dom2n/zosit.webp',z,[cv2.IMWRITE_WEBP_QUALITY,86])
