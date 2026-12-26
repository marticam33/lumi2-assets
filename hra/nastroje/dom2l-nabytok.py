# Grokov nábytok (PRIORITA 30 B): python3 dom2l-nabytok.py ../dom2/nabytok img/dom2l
import sys
from PIL import Image
src, out = sys.argv[1:3]
S = dict(kvetinac=300, lavica=480, postel=720, kreslo=300, kredenc=230, pult=680, regal=380, sudy=380, vaza=100, zahon=400, kniha=180, zrkadlo=240, rebrik=120)
for k, w in S.items():
    a = Image.open(f'{src}/nab2-{k}.png').convert('RGBA'); a = a.crop(a.getchannel('A').point(lambda v: 255 * (v > 24)).getbbox())
    if k == 'pult':  # pult je proti Torovi privysoký do šírky: telo sa predĺži, váhy a mažiar ostanú
        t = 87; b = a.crop((0, t, a.width, a.height)); n = Image.new('RGBA', (a.width, t + 315)); n.paste(a.crop((0, 0, a.width, t)), (0, 0)); n.paste(b.resize((a.width, 315), Image.LANCZOS), (0, t)); a = n
    a = a.resize((w, round(a.height * w / a.width)), Image.LANCZOS); a.save(f'{out}/nab2-{k}.webp', quality=88); print(k, a.size)
a = Image.open(f'{src}/sheet-mesacny-kvet.png').convert('RGBA'); a.resize((4096, 256), Image.LANCZOS).save(f'{out}/kvet.webp', quality=88)
