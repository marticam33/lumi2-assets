#!/usr/bin/env python3
"""Zostrihá film domu: film-strih.py plan.json koren_repozitara priecinok_zvukov vystup.mp4
Obraz musí ostať yuv420p (Main), yuv444p telefóny neprehrajú.
zabery: [subor, od, do, rychlost, vyrez[x,y,sirka] v zlomkoch alebo null, nepovinné 1 = dopočítať medzisnímky spomaleného záberu]; zvuky: [subor, cas, hlasitost, od, do, nabeh, dobeh]; hlas: [od, do, cas]"""
import json,subprocess,sys,os
p=json.load(open(sys.argv[1]));R,Z,O=sys.argv[2:5]
inp=[];f=[];t=0;v=''
for i,(s,a,b,r,c,*plyn) in enumerate(p['zabery']):
    inp+=['-ss',str(a),'-t',str(b-a),'-i',os.path.join(R,s)]
    crop=f"crop=iw*{c[2]}:ih*{c[2]}:iw*{c[0]}:ih*{c[1]}," if c else ''
    d=(b-a)/r;print(f'{t:6.2f}  {d:.2f}  {s}');t+=d
    f.append(f"[{i}:v]setpts=(PTS-STARTPTS)/{r},{crop}scale=1280:720:flags=lanczos,{'minterpolate=fps=24:mi_mode=mci:mc_mode=aobmc,' if plyn else ''}fps=24,format=yuv420p,setsar=1,trim=duration={d}[v{i}]");v+=f'[v{i}]'
n=len(p['zabery']);print('spolu',t)
f.append(f"{v}concat=n={n}:v=1,fade=in:d=0.4,fade=out:st={t-.9}:d=0.9[v]")
m='';k=n
inp+=['-i',os.path.join(Z,p['hlas_subor'])];h=k;k+=1
f.append(f"[{h}:a]loudnorm=I=-16:TP=-1.5,aresample=44100,asplit={len(p['hlas'])}"+''.join(f'[q{i}]' for i in range(len(p['hlas']))))
for i,(a,b,c) in enumerate(p['hlas']):
    f.append(f"[q{i}]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=in:d=0.03,afade=out:st={b-a-.08}:d=0.08,aformat=channel_layouts=stereo,adelay={int(c*1000)}:all=1[h{i}]");m+=f'[h{i}]'
f.append(f"{m}amix=inputs={len(p['hlas'])}:normalize=0,asplit[hl][sc]")
m=''
for i,(s,c,vol,a,b,fi,fo) in enumerate(p['zvuky']):
    inp+=['-i',os.path.join(Z,s)]
    f.append(f"[{k}:a]atrim={a}:{b},asetpts=PTS-STARTPTS,aresample=44100,aformat=channel_layouts=stereo,volume={vol*p.get('sila_zvukov',1)},afade=in:d={fi},afade=out:st={max(0,b-a-fo)}:d={fo},adelay={int(c*1000)}:all=1[z{i}]");m+=f'[z{i}]';k+=1
f.append(f"{m}amix=inputs={len(p['zvuky'])}:normalize=0[zz];[sc]apad[sp];[zz][sp]sidechaincompress=threshold=0.04:ratio=3:attack=30:release=350[zd];[zd][hl]amix=inputs=2:normalize=0:duration=longest,alimiter=limit=0.85:level=disabled,apad,atrim=0:{t}[a]")
if os.environ.get('OBRAZ'): # len nový zvuk k už zostrihanému obrazu
    au=[x for x in f if not x.endswith('[v]') and not x.split('setsar')[0].endswith('yuv420p,')]
    subprocess.run(['ffmpeg','-v','error','-y',*inp,'-i',os.environ['OBRAZ'],'-filter_complex',';'.join(au),'-map',f'{k}:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','128k','-movflags','+faststart','-t',str(t),O],check=True);sys.exit()
subprocess.run(['ffmpeg','-v','error','-y',*inp,'-filter_complex',';'.join(f),'-map','[v]','-map','[a]','-c:v','libx264','-profile:v','main','-pix_fmt','yuv420p','-crf','23','-maxrate','2600k','-bufsize','5200k','-preset','medium','-c:a','aac','-b:a','128k','-movflags','+faststart','-t',str(t),O],check=True)
