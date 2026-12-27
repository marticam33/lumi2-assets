# Mapa noci: namiesto starej stodoly zamrznutý dom lekárnika (Dom 2). python3 mapa-dom2.py
import os
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
T = os.path.dirname(os.path.abspath(__file__)) + '/'; Z = T + 'zdroje/mapa-dom2/'
orig = np.array(Image.open(Z + 'mapa-so-stodolou.webp').convert('RGB')); k = np.zeros(orig.shape[:2], 'uint8')
P = lambda a: np.array([[160 + x / 4, 400 + y / 4] for x, y in a], 'int32')
# stodola, strom, holubník, búdy a ohrada (súradnice výrezu 160,400 zväčšeného 4x)
cv2.fillPoly(k, [P([(112,330),(112,230),(190,130),(330,100),(500,160),(540,190),(530,110),(640,100),(650,200),(760,280),(815,280),(815,130),(950,130),(930,385),(1050,405),(1110,470),(1100,560),(960,650),(820,680),(775,680),(770,632),(700,632),(690,680),(650,690),(440,640),(260,590),(90,520),(80,440),(110,400)])], 255)
o = cv2.inpaint(orig, k, 7, cv2.INPAINT_TELEA); b = cv2.GaussianBlur(o, (0, 0), 6); a = cv2.GaussianBlur(k, (0, 0), 3)[..., None] / 255.
o = o * (1 - a) + b * a
r = np.random.default_rng(3); o = Image.fromarray(np.clip(o + r.normal(0, 1.6, o.shape) * a, 0, 255).astype('uint8'))
# dom: preč s bielym pozadím, mäkký okraj snehu, farba noci
im = Image.open(Z + 'dom2.jpg').convert('RGB'); m = Image.new('L', (im.width + 2, im.height + 2), 255)
m.paste(Image.fromarray(((np.array(im).min(2) > 236) * 255).astype('uint8')), (1, 1)); ImageDraw.floodfill(m, (0, 0), 128)
al = Image.fromarray(((np.array(m)[1:-1, 1:-1] != 128) * 255).astype('uint8')).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1))
im = Image.fromarray(np.clip(np.array(im) * (.80, .86, 1.0), 0, 255).astype('uint8')); im.putalpha(al); im = im.crop(al.getbbox())
W = 264; H = round(im.height * W / im.width); X, Y = 172, 570 - H
s = im.resize((W, H), Image.LANCZOS); q = np.array(s); yy, xx = np.mgrid[0:H, 0:W]
d = np.hypot((xx - W / 2) / (W / 2), (yy - H * .80) / (H * .215)); kraj = np.where(yy > H * .78, np.clip((1.03 - d) / .16, 0, 1), 1)
q[..., 3] = (q[..., 3] * kraj).astype('uint8'); o = o.convert('RGBA'); o.alpha_composite(Image.fromarray(q), (X, Y))
# chodník a lampy pri ňom ostávajú vpredu
f = Image.new('L', o.size); D = ImageDraw.Draw(f); D.polygon([tuple(p) for p in P([(700,700),(722,630),(752,630),(775,692),(900,672),(1000,640),(1060,600),(1050,580),(1085,575),(1160,480),(1240,460),(1240,880),(260,880),(400,740),(560,705)]).tolist()], fill=255)
o.paste(Image.fromarray(orig), (0, 0), f.filter(ImageFilter.GaussianBlur(1.2)))
o.convert('RGB').save(T + '../img/mapa.webp', quality=90, method=6); print(W, H, X, Y)
