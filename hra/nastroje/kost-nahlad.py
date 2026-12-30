#!/usr/bin/env python3
"""Kostra na preblikávanie v Dome 2 (marti 30. 12.): 8 snímok chôdze a státie z img/dom3n/tor.webp do img/spolu/kost.webp. Použitie: kost-nahlad.py <hra>; vypíše atlas."""
import sys,json,re
from PIL import Image
R=sys.argv[1];s=open(R+'/js/dom3n.js').read();im=Image.open(R+'/img/dom3n/tor.webp').convert('RGBA')
def fr(n):
    i=s.index('"'+n+'":[[')+len(n)+3;return json.JSONDecoder().raw_decode(s[i:])[0]
F=[fr('chodza')[i] for i in range(0,24,3)]+[fr('stojan')[0]];W=sum(f[2]+4 for f in F);H=max(f[3] for f in F);o=Image.new('RGBA',(W,H));x=0;A=[]
for f in F:o.paste(im.crop((f[0],f[1],f[0]+f[2],f[1]+f[3])),(x,0));A.append([x,0,*f[2:]]);x+=f[2]+4
o.save(R+'/img/spolu/kost.webp',quality=86,method=6);print(json.dumps(A,separators=(',',':')))
