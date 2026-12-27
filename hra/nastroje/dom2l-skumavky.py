#!/usr/bin/env python3
"""Minihra so skúmavkami v tajnej dielni: pozadie a sklenená skúmavka s priehľadnosťou.
Zdroje: nastroje/zdroje/skumavky/{bg,tube}.png (ElevenLabs, gpt-image-2.5). Výstup: img/dom2l/stol.webp, skumavka.webp"""
from pathlib import Path
from PIL import Image
import numpy as np
H = Path(__file__).resolve().parent.parent
Z = H / 'nastroje/zdroje/skumavky'
Image.open(Z / 'bg.png').convert('RGB').save(H / 'img/dom2l/stol.webp', quality=88, method=6)
t = np.asarray(Image.open(Z / 'tube.png').convert('RGB')).astype(np.float32)[6:1264, 239:479]
# rovná stredná časť sa skráti, aby skúmavka sedela do stojana; prechod je na 60 riadkoch prelínaný
A, B, F = 440, 602, 60
u = np.linspace(0, 1, F)[:, None, None]
t = np.concatenate([t[:A], t[A:A + F] * (1 - u) + t[B:B + F] * u, t[B + F:]])
a = np.clip(t.max(2) / 255 * 1.12, 0, 1)
ring = slice(80, 108)
lum = t[ring].max(2)
a[ring] = np.where(lum > 26, np.maximum(a[ring], .92), a[ring])
rgb = np.clip(t / np.maximum(a, 1e-3)[..., None], 0, 255)
im = Image.fromarray(np.dstack([rgb, a * 255]).astype(np.uint8), 'RGBA')
w, h = im.size
im = im.resize((round(w * .6), round(h * .6)), Image.LANCZOS)
im.save(H / 'img/dom2l/skumavka.webp', quality=90, method=6)
print(im.size)
