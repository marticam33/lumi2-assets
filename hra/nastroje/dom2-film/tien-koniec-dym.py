#!/usr/bin/env python3
"""Posledný záber filmu 2 (55,52–61,29 s): Tieň Mesiaca s Elou preletí ponad bránu popred Mesiac a zmizne za vežou školy.
Použitie: tien-koniec.py stary-film.mp4 tien.webp vystup.mkv [spomalenie]   (celý obraz bezstratovo, bez zvuku)"""
import subprocess,sys,math
import numpy as np
from PIL import Image,ImageFilter
I,A,O=sys.argv[1:4];W,H,F=1280,720,24
at=Image.open(A).convert('RGBA');S=[at.crop((0,0,526,528)),at.crop((530,0,1051,519)).resize((526,528))]
# veža v zábere (x, vrch y) podľa snímok; Tieň letí k nej
TW=[(55.8,808,180),(56.5,784,176),(57.2,756,170),(57.8,724,170),(58.5,700,150),(59.2,662,150),(59.8,660,150),(61.4,645,150)]
K=float(sys.argv[4]) if len(sys.argv)>4 else 1 # spomalenie posledného záberu (zaver-dlhsi.sh: 1.373)
T0,T1=55.52,59.5 # marti 31. 12. 00:53: Tieň je od prvej snímky pred Torom a Fifom, nesmie prilietať spoza nich
tw=lambda t,k:np.interp(t,[a[0] for a in TW],[a[k] for a in TW])
r=subprocess.Popen(['ffmpeg','-v','error','-i',I,'-an','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
w=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(F),'-i','-','-c:v','libx264','-qp','0','-preset','ultrafast',O],stdin=subprocess.PIPE)
n=0
while True:
    b=r.stdout.read(W*H*3)
    if len(b)<W*H*3:break
    r0=n/F;t=r0 if r0<55.52 else 55.52+(r0-55.52)/K;n+=1
    if T0<t<T1:
        u=(t-T0)/(T1-T0);tx,ty=tw(t,1),tw(t,2)
        KT=[55.52,56.4,57.2,58.0,58.8,59.5];c=lambda P:float(np.mean([np.interp(t+d,KT,P) for d in np.linspace(-.3,.3,13)]))
        h=int(c([176,158,124,88,52,26]));x=c([566,576,602,634,tx-26,tx]);y=c([104,104,116,142,ty-4,ty+8])+3*math.sin(r0*3);e=u
        m=.5+.5*math.sin(r0*4.2);sp=S[0].copy();q2=S[1].copy();q2.putalpha(q2.getchannel('A').point(lambda v:int(v*m)));sp.alpha_composite(q2)
        sp=sp.rotate(-6*(1-e),expand=True,resample=Image.BICUBIC);k=h/528;sp=sp.resize((max(1,int(sp.width*k)),max(1,int(sp.height*k))),Image.LANCZOS)
        if h>200:sp=sp.filter(ImageFilter.GaussianBlur((h-200)/150))
        a=np.asarray(sp).astype(float);a[...,:3]*=np.array([.95,1.0,1.1])
        al=min(1,(1-u)/.07);a[...,3]*=al
        sp=Image.fromarray(np.clip(a,0,255).astype('uint8'),'RGBA')
        im=Image.frombytes('RGB',(W,H),b).convert('RGBA');L=Image.new('RGBA',(W,H));L.paste(sp,(int(x-sp.width/2),int(y-sp.height/2)))
        # za vežou: pod vrchom veže sa Tieň schová
        if u>.9:
            q=np.array(L);q[int(ty)+12:,int(tx)-22:int(tx)+22,3]=0;L=Image.fromarray(q)
        G=L.filter(ImageFilter.GaussianBlur(max(2,h/28)));g=np.asarray(G).astype(float);g[...,:3]=(120,155,255);g[...,3]*=.42;im.alpha_composite(Image.fromarray(g.astype('uint8'),'RGBA'));im.alpha_composite(L);b=im.convert('RGB').tobytes()
    w.stdin.write(b)
w.stdin.close();w.wait()
