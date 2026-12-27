#!/usr/bin/env python3
"""Zlúči malé obrázky a krátke zvuky do niekoľkých súborov (hra smie mať najviac 512 súborov).

Pôvodné súbory ostávajú v odlozene/ pod rovnakou cestou, akou ich volá kód.
Výstup: img/balik/*.webp (bezstratové hárky), snd/balik-*.mp3 (pôvodné mp3 za sebou) a js/balik.js (kde čo leží).
Pridanie súboru: polož ho do odlozene/<cesta>, dopíš cestu do BALIKY nižšie a spusti: python3 nastroje/balik.py
"""
import glob, json, os
from PIL import Image

os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
OD = 'odlozene/'
BALIKY = json.load(open('nastroje/balik.json'))
MED = 2  # medzera medzi obrázkami v hárku


def poskladaj(cesty):
    ims = sorted(((p, Image.open(OD + p).convert('RGBA')) for p in cesty), key=lambda q: (-q[1].height, q[0]))
    sirka = max(1024, max(i.width for _, i in ims) + MED)
    plocha = sum((i.width + MED) * (i.height + MED) for _, i in ims)
    while sirka * sirka < plocha:
        sirka += 128
    x = y = riadok = 0
    kde = {}
    for p, i in ims:
        if x + i.width > sirka:
            x, y, riadok = 0, y + riadok + MED, 0
        kde[p] = [x, y, i.width, i.height]
        x += i.width + MED
        riadok = max(riadok, i.height)
    harok = Image.new('RGBA', (sirka, y + riadok))
    for p, i in ims:
        harok.paste(i, tuple(kde[p][:2]))
    return harok, kde


os.makedirs('img/balik', exist_ok=True)
OBR, ZVUK = {}, {}
for nazov, cesty in BALIKY['obrazky'].items():
    harok, kde = poskladaj(cesty)
    ciel = f'img/balik/{nazov}.webp'
    harok.save(ciel, lossless=True, quality=100, method=6)
    OBR.update({p: [nazov, *k] for p, k in kde.items()})
    print(ciel, harok.size, os.path.getsize(ciel) // 1024, 'kB, predtým', sum(os.path.getsize(OD + p) for p in cesty) // 1024)
for nazov, cesty in BALIKY['zvuky'].items():
    ciel = f'snd/balik-{nazov}.mp3'
    with open(ciel, 'wb') as f:
        for p in cesty:
            b = open(OD + p, 'rb').read()
            ZVUK[p] = [nazov, f.tell(), len(b)]
            f.write(b)
    print(ciel, os.path.getsize(ciel) // 1024, 'kB,', len(cesty), 'zvukov')

riadky = lambda d: '{\n' + ',\n'.join(f"'{k}':{json.dumps(v, separators=(',', ':'))}" for k, v in d.items()) + '}'
open('js/balik.js', 'w').write(f"""// LUMI 2 – malé obrázky a krátke zvuky zlúčené do niekoľkých súborov. Tabuľky robí nastroje/balik.py, neupravovať ručne.
// Kód volá stále pôvodnú cestu: obr('img/dom3/zvon.webp'), zvukData('snd/bark.mp3'). Čo v balíku nie je, načíta sa ako predtým.
{{
const V='?v={BALIKY['verzia']}';
const OBR={riadky(OBR)};
const ZVUK={riadky(ZVUK)};
const cista=p=>p.split('?')[0],HARKY={{}},BAL={{}},URLS={{}};
// obrázok z hárka: plátno, ktoré má rovnaké vlastnosti ako <img> (complete, naturalWidth, naturalHeight, onload)
window.obr=p=>{{const k=OBR[cista(p)];if(!k){{const i=new Image();i.src=p;return i}}
  const [n,x,y,w,h]=k,c=document.createElement('canvas');c.complete=false;c.naturalWidth=c.naturalHeight=0;
  let H=HARKY[n];if(!H){{H=HARKY[n]={{im:new Image(),cak:[]}};H.im.onload=()=>{{const q=H.cak;H.cak=null;for(const f of q)f()}};H.im.src='img/balik/'+n+'.webp'+V}}
  const hotovo=()=>{{c.width=w;c.height=h;c.getContext('2d').drawImage(H.im,x,y,w,h,0,0,w,h);c.naturalWidth=w;c.naturalHeight=h;c.complete=true;if(c.onload)c.onload()}};
  if(H.cak)H.cak.push(hotovo);else setTimeout(hotovo);return c}};
// pôvodné mp3 ako ArrayBuffer
const balik=n=>BAL[n]||(BAL[n]=fetch('snd/balik-'+n+'.mp3'+V).then(r=>{{if(!r.ok)throw new Error('balik '+n);return r.arrayBuffer()}}).catch(e=>{{delete BAL[n];throw e}}));
window.zvukData=p=>{{const k=ZVUK[cista(p)];return k?balik(k[0]).then(b=>b.slice(k[1],k[1]+k[2])):fetch(p).then(r=>r.arrayBuffer())}};
// adresa zvuku pre new Audio(); vráti null, kým sa balík nenačítal
window.zvukUrl=p=>{{const q=cista(p);if(!ZVUK[q])return p;if(!URLS[q]){{URLS[q]={{u:null}};zvukData(q).then(b=>{{URLS[q].u=URL.createObjectURL(new Blob([b],{{type:'audio/mpeg'}}))}}).catch(()=>{{delete URLS[q]}})}}return URLS[q].u}};
}}
""")
print(len(OBR), 'obrázkov,', len(ZVUK), 'zvukov')
