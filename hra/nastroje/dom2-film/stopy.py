#!/usr/bin/env python3
"""Zvuk filmu Domu 2 BEZ hudby (hlas + efekty) pre sk/en/de. Hudbu hrá hra zvlášť (snd/hudba-dom2-film.mp3), začína už pri mozaike.
Použitie: stopy.py sk|en|de vystup.wav hlas.wav   (v priečinku so zvukmi, plan.json = film/dom2-plan.json, fj.py = nastroje/jazyky/film-jazyk.py)"""
import json,subprocess,sys,re
L,O,H=sys.argv[1:4];p=json.load(open('plan.json'));T=63.5
if L=='sk':inp=['hlas11.mp3'];V=[(a,b,c,1,0) for a,b,c in p['hlas']]
else:
    ns={};src=open('fj.py').read().split('def run(')[0].replace("B+'hlasy/slova.json'","'slova.json'")
    a=sys.argv;sys.argv=['x','2',L,'x'];exec(src,ns);sys.argv=a
    _,V=ns['hlas']();inp=[f'f2-{L}.mp3','hlas11.mp3'];V=[(*v,0) for v in V]+[(70,70.66,37.13,1,1)]
# Nové vety (marti 31. 12. 2026): nahrávky hlas-2616/n26*.mp3, film je dlhší (zaver-dlhsi.sh), T=63,5
# (súbor, od, do): rozzúrila sa, dom ožil, oživil som, niekto ma sledoval, Ela, Nesie ju, Fifo
N={'sk':[('n26-sk',.05,2.5),('n26-sk',3.27,5.52),('n26-sk2',6.35,9.15),('n26s-sk',.1,2.72),('n26-sk',13.33,14.93),('n26-sk',15.46,18.1),('n26-sk',18.24,19.52)],
'en':[('n26-en',.05,2.42),('n26-en',3.27,5.86),('n26-en',6.87,9.86),('n26s-en',.07,2.92),('n26-en',14.02,15.6),('n26-en',16.22,19.4),('n26-en',19.69,20.88)],
'de':[('n26-de',.05,2.5),('n26-de',3.66,6.53),('n26-de',7.7,10.65),('n26s-de',.1,3.22),('n26-de',15.47,17.24),('n26-de',18.17,21.25),('n26-de',21.45,22.66)]}[L]
def nove(i,c,r=1):
    n,a,b=N[i];n+='.mp3'
    if n not in inp:inp.append(n)
    return (a,b,c,r,inp.index(n))
blizko=lambda c:min(V,key=lambda v:abs(v[2]-c))
zav,nev,fif,dob=blizko(29.83),blizko(33.5),blizko(22.33),blizko(55.62)
if L=='sk':zav=(13.74,17.08,*zav[2:]);nev=(17.55,19.7,*nev[2:]);fif=(26.5,29.55,*fif[2:])
kon=lambda v:v[2]+(v[1]-v[0])/v[3]
V=[v for v in V if v[2]<13 or 16<v[2]<17 or 37<v[2]<56 and v[2]!=dob[2]]+[fif,dob,nove(0,13.3),nove(1,17.93)]
def rad(vety,od,do,gap):
    "vety za sebou od..do, pri tesnosti rovnako zrýchlené"
    r=max(1,sum(v[1]-v[0] for v in vety)/(do-od-gap*(len(vety)-1)));t=od;o=[]
    for a,b,_,_,q in vety:o.append((a,b,t,r,q));t+=(b-a)/r+gap
    print(L,f'x{r:.2f}',[(round(v[2],2),round(kon(v),2)) for v in o]);return o
V+=rad([nove(2,0),nove(3,0),zav,nev],max(25.4,kon(fif)+.08),36.9 if L=='de' else 36.0,.1)
V+=rad([nove(4,0),nove(5,0),nove(6,0)],max(56.55,kon(dob)+.1),62.6,.14)
f=[]
for q in range(len(inp)):
    I=[i for i,v in enumerate(V) if v[4]==q];f.append(f'[{q}:a]loudnorm=I=-16:TP=-1.5,aresample=44100,asplit={len(I)}'+''.join(f'[q{i}]' for i in I))
for i,(a,b,c,r,_) in enumerate(V):
    f.append(f"[q{i}]atrim={a}:{b},asetpts=PTS-STARTPTS,{f'atempo={r},' if r>1 else ''}afade=in:d=0.03,afade=out:st={(b-a)/r-.08}:d=0.08,aformat=channel_layouts=stereo,adelay={int(c*1000)}:all=1[h{i}]")
f.append(''.join(f'[h{i}]' for i in range(len(V)))+f'amix=inputs={len(V)}:normalize=0,apad,atrim=0:{T},asplit=3[hl][sc][hv]')
Z=[list(z) for z in p['zvuky'] if z[0] not in('m4.mp3','n5.mp3')]
for z in Z: # dlhší posledný záber
    if z[0]=='sneh1.mp3':z[4]=8.2
    if z[0]=='lad.mp3' and z[1]>50:z[4]=11.4
    if z[0]=='mraz.wav' and z[1]>50:z[4]=22
    if z[0]=='bark.mp3' and z[1]>60:z[1]=62.6

k=len(inp);m=''
for i,(s,c,v,a,b,fi,fo) in enumerate(Z):
    inp.append(s);f.append(f"[{k+i}:a]atrim={a}:{b},asetpts=PTS-STARTPTS,aresample=44100,aformat=channel_layouts=stereo,volume={v*p['sila_zvukov']*(.6 if s in('lad.mp3','mraz.wav') else 1)},afade=in:d={fi},afade=out:st={max(0,b-a-fo)}:d={fo},adelay={int(c*1000)}:all=1[z{i}]");m+=f'[z{i}]'
f.append(f"{m}amix=inputs={len(Z)}:normalize=0[zz];[zz][sc]sidechaincompress=threshold=0.04:ratio=3:attack=30:release=350[zd];[zd][hl]amix=inputs=2:normalize=0:duration=longest,alimiter=limit=0.85:level=disabled,apad,atrim=0:{T}[a]")
subprocess.run(['ffmpeg','-v','error','-y',*sum([['-i',x] for x in inp],[]),'-filter_complex',';'.join(f),'-map','[a]',O,'-map','[hv]',H],check=True)
