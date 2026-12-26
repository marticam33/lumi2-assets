#!/usr/bin/env python3
"""Zvuk zamrznutého sveta: mraz.wav (tichá plochá hudba s kryštálmi) a sneh-krok-1..4.wav (vŕzganie snehu).
Použitie: mraz.py priecinok"""
import numpy as np,sys,wave
S=44100;r=np.random.default_rng(7);O=sys.argv[1]
def save(n,x,peak):
    x=np.atleast_2d(x);x=x/np.abs(x).max()*peak
    if len(x)==1:x=np.vstack([x,x])
    w=wave.open(f'{O}/{n}.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(S);w.writeframes((x.T*32767).astype('<i2').tobytes());w.close()
def band(x,lo,hi):
    f=np.fft.rfftfreq(len(x),1/S);g=1/(1+(lo/np.maximum(f,1))**6)/(1+(f/hi)**6);return np.fft.irfft(np.fft.rfft(x)*g,len(x))
def conv(x,h):
    n=1<<int(np.ceil(np.log2(len(x)+len(h))));return np.fft.irfft(np.fft.rfft(x,n)*np.fft.rfft(h,n),n)[:len(x)]
# --- plochá hudba
D=26;t=np.arange(D*S)/S;L=np.zeros(len(t));R=L.copy()
for f,a in((110,.5),(164.8,.35),(220,.3),(329.6,.2),(493.9,.1),(987.8,.035),(1480,.02)):
    for ch,d in((L,-.12),(R,.12)):
        ph=r.uniform(0,6.28,2);ch+=a*np.sin(2*np.pi*(f+d)*t+ph[0])*(.75+.25*np.sin(2*np.pi*t/r.uniform(7,12)+ph[1]))
L*=.055;R*=.055
bl=np.zeros(len(t));br=bl.copy();tt=.4
for i in range(60):
    if tt>D-3:break
    f=r.choice([1318.5,1480,1975.5,2637,2960,3951]);k=int(tt*S);m=np.arange(int(2.5*S))/S
    b=sum(a*np.sin(2*np.pi*f*q*m)*np.exp(-m*c) for q,a,c in((1,1,2.2),(2.756,.35,5),(5.404,.15,10)))*np.minimum(1,m/.004)
    p=r.uniform(.2,.8);v=r.uniform(.25,1);n=min(len(b),len(t)-k);bl[k:k+n]+=b[:n]*v*(1-p);br[k:k+n]+=b[:n]*v*p;tt+=r.uniform(.7,2.1)
m=np.arange(int(3.5*S))/S
for ch,b in((L,bl),(R,br)):
    h=band(r.normal(size=len(m)),500,8000)*np.exp(-m*1.6);h/=np.sqrt((h**2).sum())
    ch+=.05*b+.10*conv(b,h)+.0035*band(r.normal(size=len(t)),2500,9000)*(.7+.3*np.sin(2*np.pi*t/9))
e=np.minimum(1,t/1.0)*np.minimum(1,(D-t)/1.5);save('mraz',np.vstack([L*e,R*e]),.5)
# --- kroky v snehu: zrnká, ktoré sa drvia, a krátke vŕzgnutie
for s in range(4):
    n=int(.48*S);t=np.arange(n)/S;x=np.zeros(n)
    for c,w,q in((.07,.035,.8),(.20,.07,1)):
        for g in np.clip(r.normal(c,w,170),0.005,.44):
            k=int(g*S);l=int(r.uniform(.0015,.007)*S);l=min(l,n-k);x[k:k+l]+=r.normal(size=l)*np.exp(-np.arange(l)/l*4)*r.uniform(.1,1)*q
    x=band(x,900,6500);x/=np.abs(x).max()
    f=np.interp(t,[0,.12,.3,.48],[620,700+40*s,980+50*s,900]);ph=2*np.pi*np.cumsum(f*(1+.03*r.normal(size=n)))/S
    sq=(np.sin(ph)+.5*np.sin(2*ph)+.3*np.sin(3*ph))*np.exp(-((t-.22)/.07)**2)*(.6+.4*np.sin(2*np.pi*95*t));
    y=x+.10*sq+.25*np.sin(2*np.pi*75*t)*np.exp(-t*28);y*=np.minimum(1,t/.003)*np.minimum(1,(.48-t)/.05);save(f'sneh-krok-{s+1}',y,.6)
