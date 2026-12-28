#!/usr/bin/env python3
"""Meno Ela s domácou výslovnosťou v EN /ˈɛlə/ a DE /ˈeːla/ (marti 28. 12.). Volanie v menu a v Dome 1, výkrik na konci úvodu, dve vety filmu 1 (EN).
Vstup: hlasy/ela/*.mp3 (ElevenLabs), výstup: priečinok z argumentu."""
import subprocess,sys,json,numpy as np,os
B='/home/user/jz/';E=B+'hlasy/ela/';O=sys.argv[1]+'/';SR=44100
def rd(x,af='anull'):return np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',x,'-af',af,'-ac','2','-ar',str(SR),'-f','f32le','-']),'f4').reshape(-1,2).astype(float)
def wr(y,o,br):subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','alimiter=limit=0.9:level=disabled','-c:a','libmp3lame','-b:a',br,o],input=y.astype('f4').tobytes(),check=True)
def usek(f,a,b):return rd(E+f,f'atrim={a}:{b},asetpts=PTS-STARTPTS,afade=in:d=0.02,afade=out:st={b-a-.08}:d=0.08')
r=lambda x:np.sqrt((x[np.abs(x).max(1)>.02]**2).mean())
# volanie: hlasitosť podľa slovenských nahrávok
Z='/home/user/zive/hra/snd/'
for o,sk,src in(('vo-tor-ela',Z+'vo/tor-ela.mp3',{'en':('krik-en.mp3',.1,3.97),'de':('krik-de.mp3',.1,4.32)}),('tor-ela',Z+'tor-ela.mp3',{'en':('menu-en.mp3',.1,2.5),'de':('menu-de.mp3',.08,2.02)})):
    k=r(rd(sk))
    for l,(f,a,b) in src.items():y=usek(f,a,b);y*=k/r(y);wr(y,f'{O}{o}_{l}.mp3','128k');print(o,l,round(len(y)/SR,2))
# úvod: pôvodný výkrik je na 37,99 s, inde sa stopa nemení
D='/home/user/film/intro-zvuk/';T=rd('/home/user/zive/hra/video/intro.mp4');N=len(T)
def sh(x,q=219):y=np.zeros((N,2));m=min(N-q,len(x));y[q:q+m]=x[:m];return y
BED=1.045*(sh(rd(D+'intro-hudba.mp3'))+sh(rd(D+'intro-sfx.mp3')));P=(T-BED)[int(37.99*SR):int(38.45*SR)]
w=np.interp(np.arange(N)/SR,[37.7,37.85,38.7,38.85],[0,1,1,0])[:,None]
for l,(f,a,b) in {'en':('krik-en.mp3',.13,.86),'de':('krik-de.mp3',.14,.72)}.items():
    y=usek(f,a,b);y*=np.sqrt((P**2).mean())/r(y);i=int(37.96*SR);X=rd(B+f'out/intro_{l}.mp4')[:N];X=np.pad(X,((0,N-len(X)),(0,0)))
    X=X*(1-w)+BED*w;X[i:i+len(y)]+=y;wr(X,f'{O}intro_{l}.mp3','192k');print('intro',l,round(len(y)/SR,2),np.abs(X).max())
# film 1 EN: vety „Ela was nowhere.“ a „Ela?…“
src=open(B+'film-jazyk.py').read()
A=rd(B+'hlasy/f1-en.mp3');N1=rd(E+'f1-en-ela.mp3');k=r(A)/r(N1);p=len(A)/SR+4
wr(np.vstack([A,np.zeros((4*SR,2)),N1*k]),O+'f1-en.mp3','192k')
src=src.replace('{B}hlasy/{','{O2}{',1).replace("return src,out","\n    S2={15:(p+4.86,p+6.12),17:(p+10.12,p+11.02)}\n    for q,(a,b) in S2.items():w=(END[1].get(q,CUE[1][q+1]-.06))-CUE[1][q];out[q]=(a,b,CUE[1][q],max(1,(b-a)/w));print('nova',q,out[q],S[q][2],w)\n    return src,out")
os.chdir('/tmp');sys.argv=['x','1','en',O+'f1.mp4'];g={'p':p,'O2':O};src=src.replace("p=json.load(open(F+","pl=p;p=json.load(open(F+") if 0 else src
exec(compile(src.replace('p+','PP+'),'f','exec'),{'PP':p,'O2':O})
subprocess.run(['ffmpeg','-v','error','-y','-i',O+'f1.mp4','-vn','-c:a','libmp3lame','-b:a','192k',O+'dom1-film_en.mp3'],check=True)
# do živej stopy sa vložia len zmenené miesta, ostatok ostáva
def vloz(n,ok):
    a=rd(B+f'zvf/{n}.mp3');b=rd(O+n+'.mp3');s=slice(20*SR,24*SR);c=np.fft.irfft(np.fft.rfft(a[s].mean(1),2**19)*np.conj(np.fft.rfft(b[s].mean(1),2**19)));L=int(c.argmax());L-=2**19*(L>2**18)
    b=np.roll(b,L,0)[:len(a)];t=np.arange(len(a))/SR;w=sum(np.interp(t,[p,p+.08,q-.08,q],[0,1,1,0]) for p,q in ok)[:,None];wr(a*(1-w)+b*w,O+n+'.mp3','192k')
for l in 'en','de':vloz('intro_'+l,[(37.65,38.9)])
vloz('dom1-film_en',[(31.42,33.25),(36.08,37.55)])
