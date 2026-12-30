#!/usr/bin/env python3
"""Zvuk filmu Domu 2 BEZ hudby (hlas + efekty) pre sk/en/de. Hudbu hrá hra zvlášť (snd/hudba-dom2-film.mp3), začína už pri mozaike.
Použitie: stopy.py sk|en|de vystup.wav hlas.wav   (v priečinku so zvukmi, plan.json = film/dom2-plan.json, fj.py = nastroje/jazyky/film-jazyk.py)"""
import json,subprocess,sys,re
L,O,H=sys.argv[1:4];p=json.load(open('plan.json'));T=61.33
if L=='sk':inp=['hlas11.mp3'];V=[(a,b,c,1,0) for a,b,c in p['hlas']]
else:
    ns={};src=open('fj.py').read().split('def run(')[0].replace("B+'hlasy/slova.json'","'slova.json'")
    a=sys.argv;sys.argv=['x','2',L,'x'];exec(src,ns);sys.argv=a
    _,V=ns['hlas']();inp=[f'f2-{L}.mp3','hlas11.mp3'];V=[(*v,0) for v in V]+[(70,70.66,37.13,1,1)]
# koniec s Tieňom Mesiaca (30. 12. 2026): posledná veta je nová nahrávka tien-<jazyk>.mp3
TZ={'sk':(3.72,7.2,56.95),'en':(3.62,7.9,56.7),'de':(3.9,7.38,56.95)}[L];V=[v for v in V if v[2]<56]+[(*TZ,1,len(inp))];inp.append(f'tien-{L}.mp3')
f=[]
for q in range(len(inp)):
    I=[i for i,v in enumerate(V) if v[4]==q];f.append(f'[{q}:a]loudnorm=I=-16:TP=-1.5,aresample=44100,asplit={len(I)}'+''.join(f'[q{i}]' for i in I))
for i,(a,b,c,r,_) in enumerate(V):
    f.append(f"[q{i}]atrim={a}:{b},asetpts=PTS-STARTPTS,{f'atempo={r},' if r>1 else ''}afade=in:d=0.03,afade=out:st={(b-a)/r-.08}:d=0.08,aformat=channel_layouts=stereo,adelay={int(c*1000)}:all=1[h{i}]")
f.append(''.join(f'[h{i}]' for i in range(len(V)))+f'amix=inputs={len(V)}:normalize=0,apad,atrim=0:{T},asplit=3[hl][sc][hv]')
Z=[z for z in p['zvuky'] if z[0] not in('m4.mp3','n5.mp3')];k=len(inp);m=''
for i,(s,c,v,a,b,fi,fo) in enumerate(Z):
    inp.append(s);f.append(f"[{k+i}:a]atrim={a}:{b},asetpts=PTS-STARTPTS,aresample=44100,aformat=channel_layouts=stereo,volume={v*p['sila_zvukov']*(.6 if s in('lad.mp3','mraz.wav') else 1)},afade=in:d={fi},afade=out:st={max(0,b-a-fo)}:d={fo},adelay={int(c*1000)}:all=1[z{i}]");m+=f'[z{i}]'
f.append(f"{m}amix=inputs={len(Z)}:normalize=0[zz];[zz][sc]sidechaincompress=threshold=0.04:ratio=3:attack=30:release=350[zd];[zd][hl]amix=inputs=2:normalize=0:duration=longest,alimiter=limit=0.85:level=disabled,apad,atrim=0:{T}[a]")
subprocess.run(['ffmpeg','-v','error','-y',*sum([['-i',x] for x in inp],[]),'-filter_complex',';'.join(f),'-map','[a]',O,'-map','[hv]',H],check=True)
