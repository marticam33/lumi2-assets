#!/usr/bin/env python3
"""Skúška „Kto sa pohne“: väčší a sýtejší tmavomodrý motýlik na Torovi vo všetkých políčkach. Spúšťať z hra/ po dom3p-sprity.py (číta pôvodný tor.webp zo skusky/skola)."""
import json,re,numpy as np,cv2
from PIL import Image
t=open('skusky/kto-sa-pohne/js/atlas.js').read();A=json.loads(re.search(r'const ATL=(.*?);\n',t).group(1))['tor'];I=np.array(Image.open('skusky/skola/img/tor.webp').convert('RGBA'));O=I.copy();K=1.4;n=m0=0
for a,F in A.items():
    for q in F:
        x,y,w,h=q[:4];c=I[y:y+h,x:x+w];r,g,b,al=[c[...,i].astype(int) for i in range(4)]
        m=((al>120)&(b>r*1.45)&(b>g*1.3)&(b>45)&(r<75)).astype('uint8');m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((3,3),'uint8'));k,L,T,C=cv2.connectedComponentsWithStats(m);n+=1
        if k<2 or T[1:,4].max()<25:m0+=1;continue
        i=1+int(T[1:,4].argmax());bx,by,bw,bh=T[i][:4];x0,y0,x1,y1=max(0,bx-1),max(0,by-1),min(w,bx+bw+1),min(h,by+bh+1)
        p=c[y0:y1,x0:x1].astype('float32').copy();M=cv2.GaussianBlur((L[y0:y1,x0:x1]==i).astype('float32'),(0,0),.6);M=np.clip(M*1.3,0,1)
        W,H=round((x1-x0)*K),round((y1-y0)*K);p=cv2.resize(p[...,:3],(W,H),interpolation=cv2.INTER_CUBIC);M=cv2.resize(M,(W,H))
        lu=p.mean(2,keepdims=True);p=np.clip(np.array([.34,.62,1.60])*lu*1.0+np.array([6,14,40]),0,255)
        cx,cy=x+(x0+x1)/2,y+(y0+y1)/2;X,Y=round(cx-W/2),round(cy-H/2);ax,ay,ex,ey=max(X,x),max(Y,y),min(X+W,x+w),min(Y+H,y+h)
        s=M[ay-Y:ey-Y,ax-X:ex-X,None];d=O[ay:ey,ax:ex].astype('float32');z=p[ay-Y:ey-Y,ax-X:ex-X]
        # tmavý lem, aby motýlik nesplynul s rebrami
        e=np.clip(cv2.dilate(M,np.ones((3,3),'uint8'))[ay-Y:ey-Y,ax-X:ex-X,None]-s,0,1)*.75;d[...,:3]=d[...,:3]*(1-e)+np.array([8,12,34])*e
        d[...,:3]=d[...,:3]*(1-s)+z*s;d[...,3]=np.maximum(d[...,3],s[...,0]*255);O[ay:ey,ax:ex]=d.clip(0,255).astype('uint8')
Image.fromarray(O).save('skusky/kto-sa-pohne/img/tor.webp',quality=92);print('políčok',n,'bez motýlika',m0)
