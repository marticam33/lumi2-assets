import cv2,numpy as np,subprocess,os,glob
W,H=1280,720;N=83;S0,S1=1,21
os.chdir('/tmp/f1')
src=np.stack([cv2.imread(f'n/{i:03d}.png') for i in range(1,31)])
subprocess.run('rm -rf m;mkdir m;ffmpeg -v error -y -framerate 24 -start_number 1 -i n/%03d.png -frames:v 100 -vf "trim=end_frame=32,minterpolate=fps=96:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1" m/%03d.png',shell=True,check=True)
plate=cv2.imread('n/118.png').astype(np.float32)
# sklo zrkadla: oblúk hore, rovné boky
def glass(x0=431,x1=837,top=103,sp=290):
    Y,X=np.mgrid[0:H,0:W].astype(np.float32);cx=(x0+x1)/2
    u=np.abs(X-cx)/((x1-x0)/2);v=np.clip(sp-Y,0,None)/(sp-top)
    m=((u**2.25+v**2.25)<=1).astype(np.float32)
    return cv2.GaussianBlur(m,(0,0),2)
G=glass()[...,None]
ov=src[0].copy();c=cv2.findContours((G[...,0]>.5).astype(np.uint8),0,2)[0];cv2.drawContours(ov,c,-1,(0,0,255),1);cv2.imwrite('ov.png',ov)
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
os.makedirs('o',exist_ok=True)
for k in range(N):
    t=k/(N-1);i=(S0-1+t*(S1-S0))*4;f=cv2.imread(f'm/{min(int(round(i)),len(glob.glob("m/*"))-1)+1:03d}.png').astype(np.float32)
    e=np.clip((t-.22)/.78,0,1);e=e*e*(3-2*e)*.55+e*e*.45
    s=1-.72*e;cx,cy=640,330;vx,vy=640+14*e,330-70*e
    M=np.float32([[s,0,vx-s*cx],[0,s,vy-s*cy]])
    g=cv2.warpAffine(f,M,(W,H),flags=cv2.INTER_AREA if s<.7 else cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    u=(xx-vx)/s+cx;v=(yy-vy)/s+cy
    d=np.sqrt(((u-632)/212)**2+((v-350)/310)**2)
    a=np.clip((1.0-d)/.32,0,1);a=a*a*(3-2*a)
    k1=np.clip(e/.12,0,1);a=(1-k1)+k1*a      # kým sa nevzďaľuje, pôvodný záber
    fog=.14*e+.45*np.clip((t-.86)/.14,0,1);a=a*(1-fog)
    ins=plate*(1-a[...,None])+g*a[...,None]
    out=f*(1-G)+ins*G
    cv2.imwrite(f'o/{k+1:03d}.png',np.clip(out,0,255).astype(np.uint8))
