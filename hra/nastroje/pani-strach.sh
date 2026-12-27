#!/bin/bash
# Strašidelné zvuky Mrazivej panej v jednom súbore snd/pani-strach.mp3:
# 0 s, 6 s, 12 s príchody (6 s), 18 s šepot pri hľadaní (4 s), 22 s výpad (3 s)
set -e; H=$(cd "$(dirname "$0")/.." && pwd); Z=$H/nastroje/zdroje/pani-strach; T=$(mktemp -d); F="aresample=44100,aformat=channel_layouts=mono"
low(){ echo "asetrate=44100*$1,aresample=44100"; } ; E="aecho=.8:.6:90|210|380:.42|.28|.18"
N="loudnorm=I=-15:TP=-1.5:LRA=11,aresample=44100"
m(){ ffmpeg -v error -y "$@"; }
B="aevalsrc='.5*sin(2*PI*(38+4*sin(2*PI*.4*t))*t)*pow(min(t/2.6,1),2)*max(0,1-max(0,t-3)/2.6)':s=44100:d=6"
m -i $Z/a.mp3 -i $Z/b.mp3 -f lavfi -i "$B" -filter_complex "[0]$F,$(low .74),volume=1.3[a];[1]$F,$(low .8),adelay=900,volume=.9[b];[a][b][2]amix=3:normalize=0,$E,apad=whole_dur=6,atrim=0:6,afade=t=out:st=5.2:d=0.8,$N" $T/0.wav
m -i $Z/b.mp3 -i $H/snd/pani-krik.mp3 -f lavfi -i "$B" -filter_complex "[0]$F,asplit[x][y];[x]areverse,$(low .85),atrim=1.5:5.9,asetpts=PTS-STARTPTS,volume=.8[a];[y]$(low .62),adelay=1300[b];[1]$F,$(low .6),adelay=2300,volume=.7[c];[a][b][c][2]amix=4:normalize=0,$E,apad=whole_dur=6,atrim=0:6,afade=t=out:st=5.2:d=0.8,$N" $T/1.wav
m -i $Z/w.mp3 -i $Z/a.mp3 -i $H/snd/pani-krik.mp3 -filter_complex "[0]$F,$(low .7),volume=1.2[a];[1]$F,$(low .6),adelay=800[b];[2]$F,areverse,$(low .7),adelay=1500,volume=.7[c];[a][b][c]amix=3:normalize=0,$E,apad=whole_dur=6,atrim=0:6,afade=t=out:st=5.2:d=0.8,$N" $T/2.wav
m -i $Z/w.mp3 -filter_complex "[0]$F,$(low .84),$E,apad=whole_dur=4,atrim=0:4,afade=t=out:st=3.3:d=0.7,loudnorm=I=-19:TP=-2,aresample=44100" $T/3.wav
m -i $H/snd/pani-krik.mp3 -i $Z/b.mp3 -filter_complex "[0]$F,asplit[x][y];[x]$(low .92)[a];[y]$(low .55),volume=.9[b];[1]$F,atrim=0.75:3,asetpts=PTS-STARTPTS,$(low .9)[c];[a][b][c]amix=3:normalize=0,$E,apad=whole_dur=3,atrim=0:3,afade=t=out:st=2.3:d=0.7,loudnorm=I=-13:TP=-1.5,aresample=44100" $T/4.wav
for i in 0 1 2 3 4; do echo "file '$T/$i.wav'"; done > $T/l
ffmpeg -v error -y -f concat -safe 0 -i $T/l -ac 1 -b:a 112k $H/snd/pani-strach.mp3; rm -r $T
