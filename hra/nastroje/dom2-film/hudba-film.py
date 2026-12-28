#!/usr/bin/env python3
"""Hudba od posledného sklíčka mozaiky až po koniec filmu Domu 2: hudba-film.py hudba-src.mp3 vystup.mp3 hlas-sk.wav hlas-en.wav hlas-de.wav
132 úderov za minútu, takt 1,81818 s; strihá sa len na začiatku taktu. Film sa začína v čase NAB (LEAD vo film.js). Pod hlasmi (všetky tri jazyky) sa stíši."""
import numpy as np,subprocess,sys
n=44100;T=60/132*4;NAB=3*T;src,out,*H=sys.argv[1:]
rd=lambda f:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','2','-ar',str(n),'-f','s16le','-'],capture_output=True,check=True).stdout,'<i2').reshape(-1,2).astype('f4')/32768
x=rd(src);D=.012 # strih tesne pred úderom
o=np.zeros((int((NAB+67.6)*n),2),'f4')
def daj(a,b,c,v=1,fi=.008,fo=.008):
    "takty a..b zdroja od času c filmu"
    i=int((a*T-D)*n) if a else 0;j=min(len(x),int((b*T-D)*n+fo*n));s=x[i:j].copy()*v;k=int(fi*n);s[:k]*=np.linspace(0,1,k)[:,None];k=int(fo*n);s[-k:]*=np.linspace(1,0,k)[:,None]
    p=max(0,int((NAB+c-D)*n));s=s[:len(o)-p];o[p:p+len(s)]+=s
daj(1,16,-NAB,fi=.35)            # mozaika sa rozžiari (3 takty), úder = začiatok filmu, naháňačka, pec, Fifo
daj(17,27.8,12*T,fo=.5)          # stupňovanie k Mesiacu, vrchol a ticho pri premene (36,4 s)
R=42.75
daj(28,32,R);daj(8,12,R+4*T,.8);daj(32,37.4,R+8*T,fo=1) # kostlivec, Fifo, odchod; posledný úder 61 s
# stíšenie pod hlasom
h=441;L=len(o)//h+1;e=np.zeros(L)
for f in H:
    v=np.abs(rd(f)).max(1);p=int(NAB*n);w=np.zeros(L*h);w[p:p+len(v)]=v[:L*h-p];e=np.maximum(e,w.reshape(L,h).max(1))
g=np.where(e>.03,10**(-6.5/20),1.);y=np.ones(L);c=1.
for i in range(L):
    t=g[max(0,i-5):i+12].min();c+=(t-c)*(.14 if t<c else .035);y[i]=c
o*=np.interp(np.arange(len(o))/h,np.arange(L),y)[:,None]
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(n),'-ac','2','-i','-','-af','volume=2.5dB,alimiter=limit=0.8:level=disabled','-b:a','160k',out],input=o.astype('<f4').tobytes(),check=True)
