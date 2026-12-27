#!/usr/bin/env python3
"""Vyrobí EN/DE verziu zvuku filmu: film-jazyk.py {1|2|0} {sk|en|de} vystup.mp4   (0 = úvod; sk = kontrola)
Obraz sa kopíruje. Vety sa strihajú podľa časov slov (slova.json) a pri presahu sa mierne zrýchlia (atempo)."""
import json,subprocess,sys,os
B='/home/user/jz/';F='/home/user/film/';Z=B+'zv/';H='/home/user/zive/hra/video/'
n,L,O=int(sys.argv[1]),sys.argv[2],sys.argv[3]
CUE={1:[1.5,3.1,5.8,9.6,11.2,12.8,15.3,16.4,17.8,20.2,21.5,22.75,24.3,26.5,29.7,31.5,33.3,36.2,37.6,40.0,41.8,43.9,45.1,49.3],
2:[.8,4.95,8.35,11.9,13.3,16.28,17.93,22.33,25.75,28.2,29.83,33.5,40.0,43.1,45.7,49.5,52.8,55.62,56.72],
0:[.1,4.8,7.1,12.95,16.8,19.45,22.65,28.0,33.9]}
if L=='de':
    CUE[1][0]=1.0;CUE[1][1]=2.95;CUE[1][2]=6.0;CUE[1][6]=15.2;CUE[1][14]=29.2;CUE[2][3]=11.75;CUE[2][17]=55.75;CUE[2][18]=57.0
if L=='en':CUE[1][0]=1.2;CUE[2][16]=52.4;CUE[2][17]=55.4;CUE[2][18]=56.8
END={1:{23:52.3},2:{11:36.9,18:60.75},0:{0:4.6,1:6.9,2:12.4,3:16.0,4:19.2,5:22.45,6:25.95,7:33.5,8:37.6}}
def vety():
    w=json.load(open(B+'hlasy/slova.json'))[('in' if n==0 else f'f{n}')+'-'+L];S=[];c=None;tag=False
    for t,a,b in w:
        if t.startswith('['):tag=True
        if tag:
            if 'pause' in t:c=None
            if t.endswith(']'):tag=False
            continue
        if c is None:c=[a,b,t];S.append(c)
        else:c[1]=b;c[2]+=' '+t
    assert len(S)==len(CUE[n]),(len(S),len(CUE[n]));return S
def hlas():
    "vráti (súbor, [filter na vetu])"
    S=vety();src=f"{B}hlasy/{'in' if n==0 else 'f'+str(n)}-{L}.mp3";out=[]
    for i,(a,b,t) in enumerate(S):
        A=max(0,a-.05);E=min(b+.18,S[i+1][0]-.04 if i+1<len(S) else 999)
        end=END[n].get(i,CUE[n][i+1]-.06 if i+1<len(S) else 999);d=E-A;w=end-CUE[n][i];r=max(1,d/w)
        print(f'{CUE[n][i]:6.2f} {d:5.2f}/{w:5.2f} x{r:.2f} {t}');out.append((A,E,CUE[n][i],r))
    return src,out
def run(inp,f,img,t):
    subprocess.run(['ffmpeg','-v','error','-y',*sum([['-i',x] for x in inp],[]),'-i',img,'-filter_complex',';'.join(f),'-map',f'{len(inp)}:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','128k','-movflags','+faststart','-t',str(t),O],check=True)
dur=lambda x:float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',x]))
f=[]
if n:
    p=json.load(open(F+f'film/dom{n}-plan.json'));img=H+f'dom{n}-film.mp4';T=sum((b-a)/r for _,a,b,r,*_ in p['zabery'])
    if L=='sk':inp=[Z+p['hlas_subor']];V=[(a,b,c,1,0) for a,b,c in p['hlas']]
    else:
        s,V=hlas();inp=[s];V=[(*v,0) for v in V]
        if n==2:inp.append(Z+'hlas11.mp3');V.append((70,70.66,37.13,1,1))
    for q in range(len(inp)):
        k=sum(v[4]==q for v in V);f.append(f'[{q}:a]loudnorm=I=-16:TP=-1.5,aresample=44100,asplit={k}'+''.join(f'[q{i}]' for i,v in enumerate(V) if v[4]==q))
    for i,(a,b,c,r,_) in enumerate(V):
        f.append(f"[q{i}]atrim={a}:{b},asetpts=PTS-STARTPTS,{f'atempo={r},' if r>1 else ''}afade=in:d=0.03,afade=out:st={(b-a)/r-.08}:d=0.08,aformat=channel_layouts=stereo,adelay={int(c*1000)}:all=1[h{i}]")
    f.append(''.join(f'[h{i}]' for i in range(len(V)))+f'amix=inputs={len(V)}:normalize=0,asplit[hl][sc]');k=len(inp);m=''
    for i,(s,c,vol,a,b,fi,fo) in enumerate(p['zvuky']):
        inp.append(Z+s);f.append(f"[{k+i}:a]atrim={a}:{b},asetpts=PTS-STARTPTS,aresample=44100,aformat=channel_layouts=stereo,volume={vol*p.get('sila_zvukov',1)},afade=in:d={fi},afade=out:st={max(0,b-a-fo)}:d={fo},adelay={int(c*1000)}:all=1[z{i}]");m+=f'[z{i}]'
    f.append(f"{m}amix=inputs={len(p['zvuky'])}:normalize=0[zz];[sc]apad[sp];[zz][sp]sidechaincompress=threshold=0.04:ratio=3:attack=30:release=350[zd];[zd][hl]amix=inputs=2:normalize=0:duration=longest,alimiter=limit=0.85:level=disabled,apad,atrim=0:{T}[a]")
    run(inp,f,img,T)
