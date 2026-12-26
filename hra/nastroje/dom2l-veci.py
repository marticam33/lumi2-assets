#!/usr/bin/env python3
"""Druhá várka nábytku, nástrojov a nástrah Domu 2 (hárky z dom2/zdroje/nabytok2) -> dva atlasy.
Použitie: dom2l-veci.py <priečinok s hárkami> <koreň hry> <výstupný .js>"""
import json, sys, cv2, numpy as np
src, hra, out = sys.argv[1:4]
def vyrez(h, x0, y0, x1, y1, vys, otoc=0):
    """kus z hárka podľa zlomkov šírky a výšky, orezaný a zmenšený na výšku vys"""
    a = cv2.imread(f'{src}/{h}.png', cv2.IMREAD_UNCHANGED); H, W = a.shape[:2]
    f = a[int(y0 * H):int(y1 * H), int(x0 * W):int(x1 * W)].astype(np.float32); k = f[..., 3:] / 255
    p = np.dstack([f[..., :3] * k, f[..., 3]])
    if otoc:
        h1, w1 = p.shape[:2]; p = cv2.warpAffine(p, cv2.getRotationMatrix2D((w1 / 2, h1 / 2), otoc, 1), (w1, h1), flags=cv2.INTER_AREA)
    y, x = np.where(p[..., 3] > 14); p = p[y.min():y.max() + 1, x.min():x.max() + 1]
    p = cv2.resize(p, (round(p.shape[1] * vys / p.shape[0]), vys), interpolation=cv2.INTER_AREA); k = np.clip(p[..., 3:], 0, 255) / 255
    return np.dstack([np.clip(p[..., :3] / np.maximum(k, 1e-3), 0, 255), k * 255]).round().astype(np.uint8)
def atlas(meno, V, sirka=1600):
    x = y = r = 0; P = {}; kam = []
    for k, f in sorted(V.items(), key=lambda v: -v[1].shape[0]):
        h, w = f.shape[:2]
        if x + w > sirka: x, y, r = 0, y + r + 4, 0
        P[k] = [x, y, w, h]; kam.append((x, y, f)); x += w + 4; r = max(r, h)
    A = np.zeros((y + r, sirka, 4), np.uint8)
    for x, y, f in kam: A[y:y + f.shape[0], x:x + f.shape[1]] = f
    cv2.imwrite(f'{hra}/img/dom2l/{meno}.webp', A, [cv2.IMWRITE_WEBP_QUALITY, 88]); print(meno, A.shape); return P
N = {'skrina': vyrez('nab', 0, 0, .315, .57, 560), 'paravan': vyrez('nab', .325, .05, .64, .5, 400), 'debny': vyrez('nab', .642, 0, 1, .525, 360),
     'kad': vyrez('nab', 0, .58, .315, 1, 320), 'papradie': vyrez('nab', .33, .51, .655, 1, 320), 'kufrik': vyrez('nab', .67, .62, 1, 1, 180)}
def rast():
    # všetky štyri pózy v rovnakej mierke a na rovnakej čiare
    a = cv2.imread(f'{src}/rast.png', cv2.IMREAD_UNCHANGED); r = {}
    for i, (l, p) in enumerate([(.02, .25), (.255, .455), (.46, .695), (.7, .97)]):
        f = a[int(.2 * 1536):int(.735 * 1536), int(l * 2720):int(p * 2720)]; x = np.where((f[-90:, :, 3] > 60).any(0))[0]; s = (x.min() + x.max()) // 2
        z = np.zeros((f.shape[0], 720, 4), np.uint8); d = 260 - s; x0 = max(0, d); z[:, x0:min(720, d + f.shape[1])] = f[:, max(0, -d):max(0, -d) + min(720, d + f.shape[1]) - x0]
        y = np.where(f[..., 3].max(1) > 60)[0].max(); z = z[max(0, y - 860):y + 1]; k = z[..., 3:] / 255.
        q = cv2.resize(np.dstack([z[..., :3] * k, z[..., 3]]).astype(np.float32), None, fx=.36, fy=.36, interpolation=cv2.INTER_AREA); k = q[..., 3:] / 255
        r[f'rast{i}'] = np.dstack([np.clip(q[..., :3] / np.maximum(k, 1e-3), 0, 255), q[..., 3]]).round().astype(np.uint8)
    return r
D = {'kluc': vyrez('veci', 0, 0, .36, .45, 90), 'pacidlo': vyrez('veci', .365, 0, .67, .45, 80), 'drevo': vyrez('veci', .68, 0, 1, .42, 150),
     'banka': vyrez('veci', .03, .46, .3, 1, 200), 'skum': vyrez('veci', .3, .55, .62, .85, 50, -21), 'dvere': vyrez('veci', .64, .46, 1, 1, 240),
     'kaluza': vyrez('lad', .0, .3, .6, .75, 130), 'cenc': vyrez('lad', .66, .2, 1, 1, 380), **rast()}
open(out, 'w').write('// zostavené skriptom hra/nastroje/dom2l-veci.py\nconst ATL2=' + json.dumps(atlas('nabytok2', N), separators=(',', ':')) + ',VE2=' + json.dumps(atlas('veci2', D, 1400), separators=(',', ':')) + ';\n')
