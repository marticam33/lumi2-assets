#!/usr/bin/env python3
"""Úvod v EN/DE: uvod.py en|de vystup.mp4. Hudba+efekty zložené z vrstiev, výkriky z pôvodného zvuku."""
import subprocess,sys,numpy as np,importlib.util,io,contextlib
L,O=sys.argv[1:3]
sys.argv=['x','0',L,O];src=open('/home/user/jz/film-jazyk.py').read().split('dur=lambda')[0];exec(src)
D='/home/user/film/intro-zvuk/';V='/home/user/zive/hra/video/intro.mp4';SR=44100
def rd(x,af='anull'):return np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',x,'-af',af,'-ac','2','-ar',str(SR),'-f','f32le','-']),'f4').reshape(-1,2).astype(float)
T=rd(V);N=len(T)
def sh(x,q=219):y=np.zeros((N,2));m=min(N-q,len(x));y[q:q+m]=x[:m];return y
BED=1.045*(sh(rd(D+'intro-hudba.mp3'))+sh(rd(D+'intro-sfx.mp3')))
env=lambda u:np.interp(np.arange(N)/SR,*u)[:,None]
s,vs=hlas();H=np.zeros((N,2));eq="equalizer=f=150:t=q:w=1:g=3,aecho=1:1:60|110:0.12|0.08"
for a,b,c,r in vs:
    x=rd(s,f"atrim={a}:{b},asetpts=PTS-STARTPTS,"+(f"atempo={r}," if r>1 else '')+f"afade=in:d=0.03,afade=out:st={(b-a)/r-.1}:d=0.1,{eq}")
    i=int(c*SR);m=min(N-i,len(x));H[i:i+m]+=x[:m]
def lvl(x,k):
    z=np.sqrt((x[:len(x)//2205*2205].mean(1).reshape(-1,2205)**2).mean(1));z=z[k(np.arange(len(z))*.05)];return z[z>z.max()*.2].mean()
k=lambda t:(t<25)|((t>28)&(t<37));g=lvl(T-BED,k)/lvl(H,k);print('zisk hlasu',round(g,2),'uroven povodna',lvl(T-BED,k))
Y=BED+H*g
w=env(([0,25.7,25.95,27.75,27.95,37.35,37.55,99],[0,0,1,1,0,0,1,1]))
Y=Y*(1-w)+T*w;p=np.abs(Y).max();print('spicka',p,'povodna',np.abs(T).max())
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-i',V,'-map','1:v','-map','0:a','-af','alimiter=limit=0.95:level=disabled','-c:v','copy','-c:a','aac','-b:a','160k','-movflags','+faststart',O],input=Y.astype('f4').tobytes(),check=True)
