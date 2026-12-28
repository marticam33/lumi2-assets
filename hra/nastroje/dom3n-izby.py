# Dom 3: prierez školy poskladaný z malieb jednotlivých izieb (rovnaký štýl ako Domy 1 a 2).
# python3 hra/nastroje/dom3n-izby.py          → hra/img/dom3n/skola.webp
# Maľby: hra/nastroje/zdroje/dom3-prierez/. Kotvy (podiel v maľbe → súradnica sveta) musia sedieť s SCH, LAMPY a CIELE v kóde.
import os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
import cv2
K = os.path.dirname(os.path.abspath(__file__)); Z = K + '/zdroje/dom3-prierez/'
W, H = 3840, 2160
GAMA = .66

def nacitaj(f, gama=GAMA):
    lut = np.array([255 * (i / 255) ** gama for i in range(256)]).clip(0, 255).astype(np.uint8)
    return lut[np.asarray(Image.open(Z + f + '.webp').convert('RGB'))]

def poloz(D, src, ax, ay, box=None):
    """src prenesie do sveta podľa kotiev ax, ay = [(podiel, svet), …]"""
    x0, x1, y0, y1 = box or (ax[0][1], ax[-1][1], ay[0][1], ay[-1][1])
    x0, y0 = max(0, x0), max(0, y0); x1, y1 = min(W, x1), min(H, y1)
    w, h = int(ax[-1][1] - ax[0][1]), int(ay[-1][1] - ay[0][1])
    if src.shape[1] > w: src = cv2.resize(src, (w, max(h, 2)), interpolation=cv2.INTER_AREA)
    sh, sw = src.shape[:2]
    mx = np.interp(np.arange(x0, x1) + .5, [b for _, b in ax], [a * sw for a, _ in ax]) - .5
    my = np.interp(np.arange(y0, y1) + .5, [b for _, b in ay], [a * sh for a, _ in ay]) - .5
    mx, my = np.meshgrid(mx.astype(np.float32), my.astype(np.float32))
    D[y0:y1, x0:x1] = cv2.remap(src, mx, my, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)

# ===== vonku a pod zemou =====
D = np.zeros((H, W, 3), np.uint8)
poloz(D, nacitaj('von', .8), [(0, -130), (.5, 1790), (.70, 2688), (.80, 3420), (.85, 3545), (.965, 3815), (1, 3862)], [(0, -12), (.72, 1543), (1, 2160)], (0, W, 0, H))
T = nacitaj('tunel')
TX = [(0, 57), (.085, 196), (.295, 540), (1, 1412)]
TY = [(0, 1560), (.55, 1862), (.815, 1990), (.92, 2066), (1, 2110)]
P = D.copy(); poloz(P, T, TX, TY)
m = np.zeros((H, W), np.uint8); m[1575:2095, 85:1412] = 255; m[1560:1900, 128:262] = 255
m = cv2.GaussianBlur(m, (0, 0), 14); m[1590:2080, 700:1420] = 255
m = m[..., None].astype(np.uint16); D = ((P * m + D * (255 - m)) // 255).astype(np.uint8)

# ===== izby =====
def izba(f, ax, ay, g=GAMA): poloz(D, nacitaj(f, g), ax, ay)
izba('kot', [(0, 1412), (.285, 1795), (.315, 1822), (.45, 2095), (1, 2895)], [(0, 1598), (.79, 1930), (1, 2052)])
izba('chodba', [(0, 438), (1, 1897)], [(0, 1106), (1, 1552)])
izba('gym', [(0, 1943), (.135, 2095), (.877, 3245), (1, 3398)], [(0, 1106), (1, 1552)])
izba('trieda', [(0, 438), (1, 1830)], [(0, 618), (.745, 966), (1, 1062)])
izba('kabinet', [(0, 1874), (.155, 2095), (.917, 3262), (1, 3398)], [(0, 618), (.765, 970), (1, 1062)])
izba('riad', [(0, 1018), (1, 1828)], [(0, 163), (.77, 498), (1, 572)])
# v podkroví je vpravo namiesto zavretých dverí priechod do veže (dvere kreslí hra)
A = nacitaj('povala').copy(); sw = A.shape[1]; n = int(sw * .068); A[:, sw - n:] = A[:, :n][:, ::-1]
poloz(D, A, [(0, 1874), (.225, 2095), (.53, 2404), (.87, 2716), (1, 2830)], [(0, 163), (.665, 470), (1, 572)])
izba('veza', [(0, 2868), (1, 3356)], [(0, 103), (.755, 478), (1, 572)], .6)

# ===== teplé svetlo lámp ako v Dome 1 =====
# okolo lampy sa izba zohreje do oranžova, ďalej od nej ostane tmavšia
IZBY = [((438, 1106, 1897, 1552), [(654, 1194), (1768, 1194)]), ((1943, 1106, 3398, 1552), [(2342, 1210), (2908, 1210)]), ((438, 618, 1830, 1062), [(1046, 726), (1547, 726)]),
        ((1874, 618, 3398, 1062), [(2452, 712), (2764, 712)]), ((1018, 163, 1828, 572), [(1338, 262)]), ((1874, 163, 2830, 572), [(2356, 268)]), ((1412, 1598, 2895, 2052), [(1822, 1692), (2380, 1692), (2650, 1880)])]
for (x0, y0, x1, y1), lampy in IZBY:
    a = D[y0:y1, x0:x1].astype(np.float32); X, Y = np.meshgrid(np.arange(x0, x1), np.arange(y0, y1)); b = np.zeros(X.shape, np.float32)
    for lx, ly in lampy: b = np.maximum(b, np.exp(-(((X - lx) / 330) ** 2 + ((Y - ly - 110) / 260) ** 2)))
    sed = a.mean(2, keepdims=True); modra = np.clip((a[..., 2:] - a[..., :1]) / 24, 0, 1)  # okná a mesačné svetlo ostanú modré
    t = (sed + (a - sed) * 1.32) * np.array([1.12, .97, .78]); k = b[..., None]
    t = t * (.86 + .5 * k); m = sed + (a - sed) * 1.25
    D[y0:y1, x0:x1] = (t * (1 - modra) + m * modra).clip(0, 255).astype(np.uint8)

# ===== obal domu =====
L = nacitaj('latky', .76); lh, lw = L.shape[:2]
def pas(i, y0=0, y1=1): h = lh / 4; return L[int(h * (i + y0)) + 6:int(h * (i + y1)) - 6]
def latka(t, w, h, od=0):  # kus látky so zachovanou mierkou na výšku h
    s = h / t.shape[0]; r = cv2.resize(t, (int(t.shape[1] * s), h), interpolation=cv2.INTER_AREA)
    r = np.concatenate([r, r[:, ::-1]], 1); k = (od + w) // r.shape[1] + 2
    return np.tile(r, (1, k, 1))[:, od:od + w]
def tien(x0, y0, x1, y1, sila):  # mäkký tieň pod trámom
    global D
    x0, y0 = max(0, x0), max(0, y0); o = D[y0:y1, x0:x1].astype(np.float32); u = np.linspace(1, 0, y1 - y0)[:, None, None]; D[y0:y1, x0:x1] = (o * (1 - sila * u * u)).astype(np.uint8)
def tram(x0, y0, x1, y1, i=1, od=0):
    D[y0:y1, x0:x1] = latka(pas(i), x1 - x0, y1 - y0, od)
    D[y0:y0 + 3, x0:x1] = (D[y0:y0 + 3, x0:x1] * 1.25).clip(0, 255).astype(np.uint8); D[y1 - 3:y1, x0:x1] //= 3
def stlp(x0, y0, x1, y1, i=2, od=0):
    t = np.rot90(latka(pas(i), y1 - y0, x1 - x0, od)).copy()
    k = np.linspace(1.12, .72, x1 - x0)[None, :, None]; D[y0:y1, x0:x1] = (t * k).clip(0, 255).astype(np.uint8); D[y0:y1, x0:x0 + 2] //= 3; D[y0:y1, x1 - 2:x1] //= 3
def kamen(x0, y0, x1, y1, od=0):
    t = pas(3); s = .5; t = cv2.resize(t, None, fx=s, fy=s, interpolation=cv2.INTER_AREA); r = np.concatenate([t, t[::-1]], 0); r = np.tile(r, ((y1 - y0) // r.shape[0] + 2, 1, 1)); r = np.concatenate([r, r[:, ::-1]], 1)
    r = np.tile(r, (1, (od + x1 - x0) // r.shape[1] + 2, 1)); q = r[:y1 - y0, od:od + x1 - x0].copy(); q[:, :3] //= 3; q[:, -3:] //= 3; D[y0:y1, x0:x1] = (q * np.array([.86, .78, .74])).astype(np.uint8)

def bridlica(poly, tma=1.0):  # strecha: škridle v riadkoch, orezané na mnohouholník
    global D
    xs = [p[0] for p in poly]; ys = [p[1] for p in poly]; x0, x1, y0, y1 = min(xs), max(xs), min(ys), max(ys)
    t = pas(0, 0, .97); t = cv2.resize(t, None, fx=.42, fy=.42, interpolation=cv2.INTER_AREA); R = np.concatenate([np.roll(t, 173 * k, 1) for k in range((y1 - y0) // t.shape[0] + 1)], 0)[:y1 - y0]
    R = np.tile(R, (1, (x1 - x0) // R.shape[1] + 1, 1))[:, :x1 - x0]; R = (R * np.array([.72, .82, 1.02]) * tma).clip(0, 255)
    mm = Image.new('L', (x1 - x0, y1 - y0), 0); ImageDraw.Draw(mm).polygon([(a - x0, b - y0) for a, b in poly], fill=255); mm = np.asarray(mm.filter(ImageFilter.GaussianBlur(1)))[..., None] / 255
    D[y0:y1, x0:x1] = (D[y0:y1, x0:x1] * (1 - mm) + R * mm).astype(np.uint8)
def sikmy(a, b, h, i=1, od=0):  # šikmý trám od a po b, hrúbka h smerom dole
    global D
    d = int(np.hypot(b[0] - a[0], b[1] - a[1])); t = latka(pas(i), d, h, od); M = cv2.getAffineTransform(np.float32([[0, 0], [d, 0], [0, h]]), np.float32([a, b, [a[0] + (b[1] - a[1]) / d * -h, a[1] + (b[0] - a[0]) / d * h]]))
    r = cv2.warpAffine(t, M, (W, H), flags=cv2.INTER_LINEAR); mm = cv2.warpAffine(np.full((h, d), 255, np.uint8), M, (W, H))[..., None].astype(np.uint16)
    D = ((r * mm + D * (255 - mm)) // 255).astype(np.uint8)

# strecha nad triedou a nad riaditeľňou
bridlica([(368, 588), (1150, 128), (1150, 163), (1018, 243), (1018, 590), (368, 590)], .95)
bridlica([(1150, 120), (2830, 120), (2830, 165), (1130, 165)], 1.05)
bridlica([(3396, 150), (3412, 150), (3490, 575), (3396, 575)], .8); sikmy((3424, 126), (3502, 580), 16, 2, 100)
# šikmina zakrýva aj ľavý horný roh riaditeľne
bridlica([(1012, 214), (1130, 142), (1150, 142), (1150, 160), (1012, 240)], .95)
sikmy((352, 600), (1160, 122), 30, 1, 300)
tram(1140, 112, 2832, 142, 1, 90)
# veža
bridlica([(2818, 104), (3104, 12), (3410, 104)], 1.05); sikmy((2806, 112), (3106, 10), 20, 2); sikmy((3104, 10), (3420, 112), 20, 2, 400)
tram(2812, 94, 3414, 126, 2, 700)
# zvislé trámy
stlp(980, 212, 1018, 575, 1, 200); stlp(1828, 140, 1874, 575, 2, 60); stlp(2828, 126, 2870, 575, 2, 500); stlp(3354, 126, 3398, 575, 1, 900)
for y0, y1, o in ((618, 1064, 0), (1104, 1554, 700)):
    stlp(396, y0, 440, y1, 1, o); stlp(3396, y0, 3440, y1, 1, o + 300)
stlp(1828, 618, 1876, 1064, 2, 1200); stlp(1896, 1104, 1945, 1554, 2, 300)
# podlahové trámy, pod nimi tieň
for x0, x1, y0, y1, i, o in ((372, 3464, 572, 620, 1, 100), (384, 3452, 1062, 1108, 2, 1500), (372, 3464, 1552, 1602, 1, 2300)):
    tram(x0, y0, x1, y1, i, o); tien(440, y1, 3396, y1 + 46, .6)
# diera v podlahe podkrovia: trám je prelomený, vidno cezeň do kabinetu
rng = np.random.default_rng(4)
def triesky(x, smer):  # roztrieštený koniec trámu
    r = [(x, 566)]; y = 570
    while y < 624: r += [(x + smer * int(rng.integers(18, 58)), y + 2), (x - smer * int(rng.integers(0, 16)), y + int(rng.integers(5, 10)))]; y += int(rng.integers(8, 13))
    return r + [(x, 626)]
mm = Image.new('L', (W, 700), 0); ImageDraw.Draw(mm).polygon(triesky(2440, 1) + triesky(2704, -1)[::-1], fill=255); mm = np.asarray(mm.filter(ImageFilter.GaussianBlur(.7)))[568:624, :, None] / 255
c = np.array([[[13, 10, 9]]]) + np.zeros((56, 1, 1)); D[568:624] = (D[568:624] * (1 - mm) + c * mm).astype(np.uint8)
# kamenné základy
kamen(396, 1602, 470, 1690, 100)
kamen(1366, 1602, 1412, 1872, 300); kamen(1366, 2050, 2942, 2098, 0); kamen(2895, 1602, 2942, 2060, 700)
D[2050:2056, 1412:2895] //= 2
# zem okolo základov stmavne smerom dole
o = D[2098:, :].astype(np.float32); D[2098:, :] = (o * np.linspace(.85, .5, H - 2098)[:, None, None]).astype(np.uint8)
I = Image.fromarray(D); I.save(K + '/../img/dom3n/skola.webp', quality=88, method=6)
if len(sys.argv) > 1: I.save(sys.argv[1])
