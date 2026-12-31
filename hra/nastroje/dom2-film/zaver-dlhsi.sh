#!/bin/sh
# Posledný záber filmu 2 (od snímky 1333) spomalí 1,373x, aby sa zmestili nové vety (31. 12. 2026). Film má potom 63,5 s.
# Použitie: zaver-dlhsi.sh povodny-film.mp4 vystup.mkv   (potom tien-koniec-dym.py)
ffmpeg -v error -y -i "$1" -an -filter_complex "[0:v]split[a][b];[a]trim=end_frame=1333,setpts=PTS-STARTPTS[p];[b]trim=start_frame=1333,setpts=(PTS-STARTPTS)*1.373,minterpolate=fps=24:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1:scd=none,setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=1[q];[p][q]concat=n=2,trim=end_frame=1524[o]" -map "[o]" -r 24 -c:v libx264 -qp 0 -preset ultrafast "$2"
