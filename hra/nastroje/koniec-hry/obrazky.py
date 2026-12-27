#!/usr/bin/env python3
"""Obrázky obrazovky Koniec hry (marti 27. 12. 22:42).
Použitie: koniec-hry.py <pozadie 1920x1080.png> <dom1/zivot-svieca-elevenlabs.png> <koreň hry>
Vyrobí img/menu/koniec.webp (pozadie) a img/menu/koniec-sviecka.webp (vľavo horiaca, vpravo zhasnutá)."""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
bg, sv, hra = sys.argv[1:4]
Image.open(bg).convert('RGB').save(hra + '/img/menu/koniec.webp', quality=88, method=6)
a = Image.open(sv).convert('RGBA'); s = a.width / 900
# zhasnutá: plameň nad okrajom vosku preč, ostane len knôt
P = [(0, 900), (0, 310), (316, 310), (330, 296), (350, 291), (372, 288), (395, 291), (430, 297), (460, 301), (490, 303), (508, 299), (522, 302), (533, 320), (900, 320), (900, 900)]
m = Image.new('L', a.size, 0); d = ImageDraw.Draw(m)
d.polygon([(x * s, y * s) for x, y in P], fill=255)
d.line([(x * s, y * s) for x, y in [(425, 330), (426, 300), (428, 278), (435, 267)]], fill=255, width=int(11 * s), joint='curve')
m = m.filter(ImageFilter.GaussianBlur(1.2))
n = np.array(a).astype(np.float32); c = n[..., :3]; g = c @ np.array([.3, .5, .2], np.float32)
Y, X = np.mgrid[:a.height, :a.width] / s
vosk = np.clip(np.minimum(np.minimum((X - 296) / 14, (552 - X) / 14), (548 - Y) / 14), 0, 1)[..., None]  # vosk ostane svetlejší než kov
z = (c * .36 + g[..., None] * .64) * (.58 + .1 * vosk) * np.array([1.03, 1, .95], np.float32)
kn = np.clip(1 - np.hypot((X - 429) / 13, (Y - 292) / 34), 0, .3)[..., None] / .3  # knôt je zuhoľnatený
z = z * (1 - .72 * kn)
n2 = np.dstack([z, n[..., 3] * np.array(m) / 255]).clip(0, 255).astype(np.uint8)
B = tuple(int(v * s) for v in (137, 82, 860, 823)); W = 340; H = round(W * (B[3] - B[1]) / (B[2] - B[0]))
o = Image.new('RGBA', (2 * W, H))
for i, q in enumerate((a, Image.fromarray(n2))): o.paste(q.crop(B).resize((W, H), Image.LANCZOS), (i * W, 0))
o.save(hra + '/img/menu/koniec-sviecka.webp', quality=90, method=6); print(o.size)
