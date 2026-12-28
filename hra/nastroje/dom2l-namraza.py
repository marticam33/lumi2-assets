# Zamrznuté fľaše v lekárni (zapečené do mraz.webp) a nepravidelné kryhy ľadu (img/dom2l/lad.webp).
# Použitie: python3 dom2l-namraza.py <pôvodná mraz.webp>
import sys, random
import numpy as np
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter
import os
T = os.path.dirname(os.path.abspath(__file__)) + '/'
IMG = T + '../img/'

def vystrihni(cesta):
    im = Image.open(cesta).convert('RGB'); a = np.array(im)
    m = Image.new('L', (im.width + 2, im.height + 2), 255)
    m.paste(Image.fromarray(((a.min(2) > 232) * 255).astype('uint8')), (1, 1))
    ImageDraw.floodfill(m, (0, 0), 128)
    al = Image.fromarray(((np.array(m)[1:-1, 1:-1] != 128) * 255).astype('uint8'))
    al = al.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.8))
    im.putalpha(al); return im

# ---- fľaše: stred, šírka, vrch (súradnice výrezu 2260,1140 v dvojnásobnej veľkosti) ----
RADY = [
    (142, [(160,54,8),(221,62,8),(283,64,-2),(350,66,6),(461,54,0),(526,76,-4),(601,62,4),(661,66,-4),(738,78,-4),(817,68,6),(945,60,2),(1011,72,2),(1087,64,-4),(1158,60,0),(1232,72,-4),(1311,72,-2)]),
    (358, [(66,72,200),(141,70,205),(216,74,196),(288,62,202),(350,54,216),(456,66,203),(527,68,203),(599,70,205),(674,70,200),(752,76,200),(823,56,206),(938,62,204),(1018,76,205),(1250,70,198),(1321,66,204)]),
    (578, [(98,72,412),(179,74,416),(262,78,408),(347,74,414),(468,82,416),(557,86,414),(657,78,410),(738,76,412),(818,70,418),(944,74,416),(1034,78,406),(1232,72,408),(1310,70,406)]),
]
SK = 4  # maľuje sa 4x väčšie ako scéna a zmenší sa raz
fl = vystrihni(T + 'zdroje/dom2-namraza/flase.jpg')
FB = [(18,140,161,415),(186,140,329,415),(355,140,498,415),(525,140,668,415),(694,140,836,415),(863,140,1006,415)]
F = [fl.crop(b) for b in FB]
F = [ImageEnhance.Brightness(f).enhance(1.12) for f in F]
veci = Image.open(IMG + 'dom2n/veci.webp').convert('RGBA'); cen = veci.crop((623, 962, 664, 1082))
X0, Y0, W, H = 2260, 1130, 700, 320
v = Image.new('RGBA', (W * SK, H * SK)); r = random.Random(7); k = SK / 2; dy = 10 * SK
for base, rad in RADY:
    for i, (cx, w, top) in enumerate(rad):
        f = F[(i * 5 + base) % 6].resize((round(w * k), round((base - top) * k)), Image.LANCZOS)
        if r.random() < .5: f = f.transpose(Image.FLIP_LEFT_RIGHT)
        v.alpha_composite(f, (round((cx - w / 2) * k), max(0, round(top * k) + dy)))
    # cencúle pod policou
    for a, b in ((28, 384), (426, 860), (908, 1352)):
        x = a + r.uniform(4, 16)
        while x < b:
            h = r.choice((14, 18, 24, 34)); c = cen.resize((max(3, round(h * .3 * k)), round(h * k)), Image.LANCZOS)
            if base < 570: v.alpha_composite(c, (round(x * k), round((base + 5) * k) + dy))
            x += r.uniform(13, 40)
# lampa stojí pred policou
m = Image.new('L', v.size, 255); d = ImageDraw.Draw(m)
d.polygon([(round(x * k), round(y * k) + dy) for x, y in ((1138,160),(1162,160),(1192,250),(1232,300),(1226,330),(1212,480),(1190,600),(1100,600),(1070,480),(1052,310),(1095,255))], fill=0)
v.putalpha(Image.fromarray((np.array(v)[..., 3] * (np.array(m) / 255.)).astype('uint8')))
v = v.resize((W, H), Image.LANCZOS)
# farba a ostrosť podľa maľby domu: tlmená modrá, žiadny ostrý lem
q = np.array(v.filter(ImageFilter.GaussianBlur(.55))).astype('float32'); q[..., :3] = 255 * np.clip(q[..., :3] / 255, 0, 1) ** 1.35 * (.66, .75, .84) + (0, 3, 12); q[..., 3] *= .92
v = Image.fromarray(q.astype('uint8'))
dom = Image.open(sys.argv[1]).convert('RGB'); vyr = dom.crop((X0, Y0, X0 + W, Y0 + H)).convert('RGBA'); vyr.alpha_composite(v)
dom.paste(vyr.convert('RGB'), (X0, Y0)); dom.save(IMG + 'dom2l/mraz.webp', quality=88, method=6)
# ---- kryhy ----
lad = vystrihni(T + 'zdroje/dom2-namraza/lad.jpg'); B = [(18,245,404,440),(439,129,696,443),(742,198,1008,442)]
o = Image.new('RGBA', (sum(b[2] - b[0] + 2 for b in B), 316)); x = 0
for b in B:
    q = np.array(lad.crop(b)).astype('uint8'); L = q[..., :3].max(2) / 255.
    # tmavý stred je priehľadný, aby bolo vidno vec vnútri; hrany a námraza ostávajú
    q[..., 3] = (q[..., 3] * np.clip(.42 + L * .75, 0, 1)).astype('uint8')
    o.paste(Image.fromarray(q), (x, 0)); print([x, 0, b[2] - b[0], b[3] - b[1]]); x += b[2] - b[0] + 2
o.paste(F[1], (x, 0)); print('fľaša', [x, 0, F[1].width, F[1].height])  # skákajúca baňka v zamrznutej izbe
o.save(IMG + 'dom2l/lad.webp', quality=90, method=6)

# Zamrznutá skákajúca fľaštička (FLA v ulohy.js) je v lad.webp vpravo od krýh. Fialová tvár svieti, aby ju hráč hneď videl (marti 28. 12. 01:06)
def flasticka():
    import cv2
    b = Image.open(IMG + 'dom2l/veci2.webp').convert('RGBA').crop((247, 384, 373, 584)).resize((173, 275), Image.LANCZOS)
    q = np.array(b).astype('float32'); a = q[..., 3] / 255
    d = cv2.distanceTransform((a > .5).astype('uint8'), cv2.DIST_L2, 5)
    r = np.random.default_rng(4); n = cv2.GaussianBlur(r.random(a.shape).astype('float32'), (0, 0), 3); n = (n - n.min()) / (n.max() - n.min())
    z = cv2.GaussianBlur(r.random(a.shape).astype('float32'), (0, 0), .8); z = (z - z.min()) / (z.max() - z.min())
    hrana = np.clip(1.25 - d / (5 + 16 * n), 0, 1)                     # námraza od okraja skla dovnútra
    y = np.linspace(0, 1, a.shape[0])[:, None]
    sila = np.clip(hrana * (.72 + .28 * z) + .5 * (y < .2) * z, 0, .95)[..., None]
    q[..., :3] = np.clip(q[..., :3] * 1.18, 0, 255) * (1 - sila) + (np.array([206, 230, 255]) * (.8 + .25 * z[..., None])) * sila
    b = Image.fromarray(np.clip(q, 0, 255).astype('uint8'), 'RGBA')
    k = Image.open(IMG + 'dom2l/lad.webp').convert('RGBA').crop((0, 0, 915, 316))
    o = Image.new('RGBA', (1092, 316)); o.paste(k, (0, 0)); o.alpha_composite(b, (917, 0))
    o.save(IMG + 'dom2l/lad.webp', quality=90, method=6); print('fľaštička', o.size)


flasticka()
