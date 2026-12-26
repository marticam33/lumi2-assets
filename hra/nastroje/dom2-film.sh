#!/bin/bash
# Zostrihá film na konci Domu 2 z 5 Grokových záberov (PRIORITA 33), Torovho hlasu a zvukov hry.
# Obraz musí ostať yuv420p (profil Main): yuv444p telefóny neprehrajú.
# Použitie: dom2-film.sh priecinok_so_zabermi(1..5.mp4) priecinok_hlas(v1..v5.mp3) hra/snd vystup.mp4
set -e
Z=$1 H=$2 S=$3 O=$4
N="aformat=sample_rates=44100:channel_layouts=stereo"
# zábery po 8 s s prelínaním 0,5 s začínajú v 0; 7,5; 15; 22,5; 30 s
V=""; for i in 0 1 2 3 4; do V+="[$i:v]scale=1280:720:flags=lanczos,fps=24,format=yuv420p,settb=AVTB[c$i];"; done
V+="[c0][c1]xfade=duration=0.5:offset=7.5[a];[a][c2]xfade=duration=0.5:offset=15[b];[b][c3]xfade=duration=0.5:offset=22.5[c];[c][c4]xfade=duration=0.5:offset=30,fade=in:d=0.6,fade=out:st=37:d=1[v];"
A="" M="" n=0
pridaj(){ A+="[$1:a]$N,$3,adelay=$2:all=1[z$n];"; M+="[z$n]"; n=$((n+1)); }
hlas(){ pridaj $1 $2 "loudnorm=I=-17:TP=-2,aresample=44100"; }
hlas 5 3200; hlas 6 12300; hlas 7 19100; hlas 8 26600; hlas 9 32000
pridaj 10 0 "atrim=0:38,volume=0.2,afade=in:d=2,afade=out:st=35:d=3"         # hudba z menu
pridaj 11 1300 "atrim=0:6.6,volume=2.4,afade=in:d=1.5,afade=out:st=5.4:d=1.2" # krb
pridaj 12 3000 "volume=0.22"      # cencúle v hale
pridaj 13 8300 "volume=1.6"      # dych Mrazivej panej
pridaj 14 13800 "volume=0.3"      # rozplynie sa na sneh
pridaj 12 17900 "volume=0.45"      # ľad okolo Búrky praskne
pridaj 15 20600 "volume=0.3"      # kňuknutie
pridaj 16 24600 "volume=1.6"     # premena
pridaj 17 36650 "volume=0.4"      # Búrka zašteká z diaľky
A=$(echo "$A" | sed 's/\[12:a\]/[12a:a]/;s/\[12:a\]/[12b:a]/;s/\[12a:a\]/[l1]/;s/\[12b:a\]/[l2]/')
ffmpeg -v error -y -i $Z/1.mp4 -i $Z/2.mp4 -i $Z/3.mp4 -i $Z/4.mp4 -i $Z/5.mp4 \
 -i $H/v1.mp3 -i $H/v2.mp3 -i $H/v3.mp3 -i $H/v4.mp3 -i $H/v5.mp3 \
 -i $S/hudba-menu.mp3 -i $S/amb-ohen.mp3 -i $S/ice.mp3 -i $S/pani-dych.mp3 -i $S/shard.mp3 -i $S/s-whine.mp3 -i $S/mirror.mp3 -i $S/bark.mp3 \
 -filter_complex "[12:a]asplit[l1][l2];$V$A${M}amix=inputs=$n:normalize=0:duration=longest,alimiter=limit=0.9,atrim=0:38[s]" \
 -map '[v]' -map '[s]' -c:v libx264 -profile:v main -pix_fmt yuv420p -crf 25 -maxrate 2400k -bufsize 4800k -preset slow -c:a aac -b:a 128k -movflags +faststart -t 38 $O
