# Mozaika Domu 2 podľa filmu: python3 dom2l-mozaika.py okno.png zaber26s.png img/dom2l
# okno.png = maľba okna (ElevenLabs), zaber26s.png = snímka filmu v 26. s, z nej je Mesiac
import sys
import cv2
import numpy as np
w = cv2.imread(sys.argv[1]); film = cv2.imread(sys.argv[2]); out = sys.argv[3]
H, W = w.shape[:2]; Y, X = np.mgrid[:H, :W].astype('float32')
CX, CY, RX, RY = 890, 961, 388, 388          # Mesiac v maľbe
FX, FY, FRX, FRY = 678, 366.5, 281, 302      # Mesiac vo filme
moon = cv2.remap(film, (X - CX) / RX * FRX + FX, (Y - CY) / RY * FRY + FY, cv2.INTER_CUBIC)
d = np.hypot((X - CX) / RX, (Y - CY) / RY)
a = np.clip((.992 - d) * RX / 3, 0, 1)
hsv = cv2.cvtColor(w, cv2.COLOR_BGR2HSV)     # Eline vlasy ostanú pred Mesiacom
hair = ((Y > 1300) & (hsv[..., 1] > 70) & (hsv[..., 0] < 25)).astype('uint8')
hair = cv2.GaussianBlur(cv2.dilate(hair, np.ones((5, 5))).astype('float32'), (0, 0), 1.5)
a = (a * (1 - hair))[..., None]
glass = w * (1 - a) + moon * a
# hlbšia modrá ako vo filme
g = glass / 255.
sky = np.clip(np.clip((g[..., 0] - g[..., 2]) * 3, 0, 1) * np.clip((1480 - Y) / 200, 0, 1), 0, 1)[..., None]
g = np.clip(g * (1 - sky * (1 - np.array([1.0, .8, .75]))), 0, 1)
glass = (g * 255).astype('uint8')
w = np.clip(w * 1.35 + 4, 0, 255).astype('uint8')  # rám v nočnom dome nesmie zaniknúť
# otvor okna: oblúk
L, R, T, B = 278, 1482, 205, 2128
SP = 800                                    # od tejto výšky nadol sú boky zvislé
mx = (L + R) / 2; rx = (R - L) / 2
hole = ((Y >= SP) & (Y <= B) & (X >= L) & (X <= R)) | ((Y < SP) & (np.hypot((X - mx) / rx, (Y - SP) / (SP - T)) <= 1))
# okolie rámu je biele, vyplní sa od rohov
ff = w.copy(); m = np.zeros((H + 2, W + 2), 'uint8')
for c in ((0, 0), (W - 1, 0), (0, H - 1), (W - 1, H - 1)): cv2.floodFill(ff, m, c, 0, (9,) * 3, (9,) * 3, cv2.FLOODFILL_FIXED_RANGE | (255 << 8) | cv2.FLOODFILL_MASK_ONLY | 4)
bg = cv2.dilate(m[1:-1, 1:-1], np.ones((9, 9))) > 0
al = np.where(bg | hole, 0, 255).astype('uint8'); al = cv2.GaussianBlur(al, (0, 0), 1.2)
ys, xs = np.where(~bg); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
k = .5
ram = cv2.resize(np.dstack([w, al])[y0:y1, x0:x1], None, fx=k, fy=k, interpolation=cv2.INTER_AREA)
ob = cv2.GaussianBlur(cv2.dilate(hole.astype('uint8') * 255, np.ones((13, 13))), (0, 0), 1)
sk = cv2.resize(np.dstack([glass, ob])[T - 6:B + 6, L - 6:R + 6], None, fx=.62, fy=.62, interpolation=cv2.INTER_AREA)
cv2.imwrite(f'{out}/ram.webp', ram, [cv2.IMWRITE_WEBP_QUALITY, 90])
cv2.imwrite(f'{out}/mozaika.webp', sk, [cv2.IMWRITE_WEBP_QUALITY, 88])
# obrázok do galérie spomienok: celé okno na nočnej modrej
S = max(ram.shape[:2]) + 60; q = np.zeros((S, S, 3)); q[:] = (38, 20, 12); hh, ww = ram.shape[:2]; oy, ox = 30, (S - ww) // 2
gw, gh = int((R - L + 12) * k), int((B - T + 12) * k); gx, gy = ox + int((L - 6 - x0) * k), oy + int((T - 6 - y0) * k)
def poloz(im, x, y):
    A = im[..., 3:] / 255.; o = q[y:y + im.shape[0], x:x + im.shape[1]]; o[:] = o * (1 - A) + im[..., :3] * A
poloz(cv2.resize(sk, (gw, gh), interpolation=cv2.INTER_AREA), gx, gy); poloz(ram, ox, oy)
cv2.imwrite(f'{out}/vitraz.webp', cv2.resize(q.astype('uint8'), (1000, 1000)), [cv2.IMWRITE_WEBP_QUALITY, 88])
f = lambda v, a, b: round((v - a) / (b - a), 4)
print('RO', [f(L - 6, x0, x1), f(T - 6, y0, y1), f(R + 6, x0, x1), f(B + 6, y0, y1)], 'ram', ram.shape, 'sklo', sk.shape, 'oblúk', (SP - T) / (B - T))
