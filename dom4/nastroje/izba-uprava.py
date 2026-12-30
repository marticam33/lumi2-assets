"""Dom 4: dorovná Grokovu izbu (dom4/izba-kolotoc.png) na zadanie. Výstup dom4/izba-kolotoc-upravena.png.
Spustenie z koreňa repozitára: python3 dom4/nastroje/izba-uprava.py"""
import cv2, numpy as np
a = cv2.imread('dom4/izba-kolotoc.png').astype(np.float32)
H, W = a.shape[:2]
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
k = 1.65  # súradnice nižšie sú z náhľadu 1600 px
def poly(ps):
    m = np.zeros((H, W), np.uint8)
    for p in ps: cv2.fillPoly(m, [np.int32(np.array(p) * k)], 255)
    return m
def zrk(p): return [(1600 - x, y) for x, y in p]
# --- 1. liatinové puzdro von (zrkadlová dlážka zľava), vráti sa po narovnaní
B = (2275, 2015, 2500, 2175)
x0, y0, x1, y1 = B
puz = a[y0:y1, x0:x1].copy()
m = np.zeros((H, W), np.float32); cv2.ellipse(m, (2388, 2092), (112, 76), 0, 0, 360, 1, -1)
m = cv2.GaussianBlur(m, (0, 0), 5)[..., None]
a = a * (1 - m) + a[:, ::-1] * m
# --- 2. olúpané fľaky stlmiť do hladšej omietky
steny = poly([[(376, 340), (1224, 340), (1224, 690), (376, 690)], [(376, 758), (1224, 758), (1224, 1056), (376, 1056)]]
  + [q for p in ([(34, 110), (350, 335), (350, 692), (34, 692)], [(34, 692), (134, 692), (134, 740), (350, 760), (350, 1085), (34, 1210)]) for q in (p, zrk(p))])
diery = poly([q for p in ([(148, 275), (254, 345), (254, 692), (148, 692)], [(148, 803), (254, 808), (254, 1145), (148, 1190)],
  [(420, 470), (464, 470), (464, 568), (420, 568)], [(376, 340), (440, 340), (376, 410)], [(376, 758), (450, 758), (376, 830)]) for q in (p, zrk(p))])
steny[diery > 0] = 0
s = cv2.GaussianBlur(steny.astype(np.float32) / 255, (0, 0), 3)
pomer = a[..., 1] / (a[..., 2] + 6)
krem = np.clip((pomer - .42) / .2, 0, 1)
OZD = [q for p in ([(62, 300), (122, 300), (122, 465), (62, 465)], [(70, 805), (152, 805), (152, 955), (70, 955)], [(536, 428), (602, 428), (602, 557), (536, 557)]) for q in (p, zrk(p))] + [[(763, 383), (837, 383), (837, 512), (763, 512)]]
ozd = poly(OZD) > 0
vyhl = cv2.GaussianBlur(a.mean(2), (0, 0), 3)
vc = ((1 - krem) * (steny > 0))
def bl(x, q): return cv2.GaussianBlur(x, (0, 0), q)
cerv = np.dstack([bl(a[..., c] * vc, 45) for c in range(3)]) / (bl(vc, 45)[..., None] + 1e-3)
jas = a.mean(2); tex = jas / (bl(jas, 14) + 4)
hl = cerv * np.array([1.25, 1.35, 1.18]) * np.clip(tex, .75, 1.25)[..., None]
tma = np.where(ozd, np.clip((vyhl - 62) / 30, 0, 1), 1).astype(np.float32)
t = (bl(krem, 2.5) * s * bl(tma, 1.5) * .74)[..., None]
a = a * (1 - t) + hl * t
# --- 3. päť žiaroviek zhasnúť, svieti len lampáš
for cx, cy, rr, tma in ((132, 925, 230, .60), (1463, 925, 230, .60), (339, 500, 170, .55), (1263, 495, 170, .55), (1159, 510, 190, .55)):
    d = np.hypot((xx - cx * k), (yy - cy * k))
    g = np.exp(-(d / (rr * k * .5)) ** 2) * tma
    a *= (1 - g[..., None] * np.array([.72, .92, 1.0]))
    z = np.zeros((H, W), np.float32); cv2.ellipse(z, (int(cx * k), int(cy * k)), (int(14 * k), int(22 * k)), 0, 0, 360, 1, -1); z = bl(z, 3)[..., None]
    seda = a.mean(2, keepdims=True) * np.array([.72, .88, 1.0]) 
    seda = 40 * (seda / 80) ** .7
    a = a * (1 - z) + seda * z
# --- 4. narovnať: lávka na y 1440, päta zadnej steny 2240, bočné steny užšie
Y = ([0, 1440, 1548, 2240, 2560], [0, 1140, 1240, 1788, 2559])
X = ([0, 400, 2240, 2640], [0, 592, 2048, 2639])
mapy = np.interp(np.arange(H), *Y).astype(np.float32); mapx = np.interp(np.arange(W), *X).astype(np.float32)
vaha = np.clip(np.arange(H) / 640, 0, 1).astype(np.float32)[:, None]  # hore bez posunu, aby sa neohli krokvy
MX = mapx[None] * vaha + np.arange(W, dtype=np.float32)[None] * (1 - vaha)
a = cv2.remap(np.clip(a, 0, 255), MX, np.tile(mapy[:, None], (1, W)), cv2.INTER_CUBIC)
# --- 5. puzdro na páku späť na dlážku vpravo
pm = np.zeros(puz.shape[:2], np.float32); cv2.ellipse(pm, (2388 - x0, 2094 - y0), (97, 64), 0, 0, 360, 1, -1); pm = cv2.GaussianBlur(pm, (0, 0), 2)[..., None]
px, py = 2375, 2225; h, w = puz.shape[:2]
tien = np.zeros((H, W), np.float32); cv2.ellipse(tien, (px + 113, py + 128), (120, 22), 0, 0, 360, .55, -1)
a *= 1 - bl(tien, 9)[..., None]
r = a[py:py + h, px:px + w]; a[py:py + h, px:px + w] = r * (1 - pm) + puz * pm
a *= 1.24  # celkový jas ako Dom 1
cv2.imwrite('dom4/izba-kolotoc-upravena.png', np.clip(a, 0, 255).astype(np.uint8))
