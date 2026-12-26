"""Zbalí nábytok a malé predmety Domu 2 do jedného súboru nabytok.webp (artefakt má limit 512 súborov).
Vypíše súradnice pre hru (ATLN v dom2l.js)."""
import json, pathlib
from PIL import Image

D = pathlib.Path(__file__).resolve().parents[1] / 'img/dom2l'
Z = pathlib.Path(__file__).resolve().parents[2] / 'dom2/zdroje/nabytok-hra'
MENA = ['kvetinac', 'zahon', 'vaza', 'kniha', 'lavica', 'postel', 'kreslo', 'kredenc', 'zrkadlo', 'pult', 'rebrik', 'regal', 'sudy']
I = {m: Image.open(Z / f'nab2-{m}.webp').convert('RGBA') for m in MENA}
W, x, y, r, poz = 2048, 0, 0, 0, {}
for m in sorted(MENA, key=lambda m: -I[m].height):
    w, h = I[m].size
    if x + w > W:
        x, y, r = 0, y + r + 4, 0
    poz[m] = [x, y, w, h]
    x += w + 4
    r = max(r, h)
A = Image.new('RGBA', (W, y + r))
for m, (a, b, w, h) in poz.items():
    A.paste(I[m], (a, b))
A.save(D / 'nabytok.webp', quality=90, method=6)
print(A.size, (D / 'nabytok.webp').stat().st_size)
print('const ATLN=' + json.dumps(poz, separators=(',', ':')).replace('"', '') + ';')
