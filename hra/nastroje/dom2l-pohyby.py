#!/usr/bin/env python3
"""Zloží Grokove pohyby (PRIORITA 30, časti C-F) do štyroch atlasov pre Dom 2 v LUMI 2.
Použitie: dom2l-pohyby.py <priečinok s pani/ burka/ tor-chlapec/ efekty/> <koreň hry> <výstupný .js> <priečinok img/menu z hlavnej hry>
Každá snímka je orezaná: [x, y, šírka, výška, posun x, posun y] od bodu na podlahe (stred nôh)."""
import json, sys, cv2, numpy as np
src, hra, out, menu = sys.argv[1:5]
MAXW = 2048

def zmen(f, k):
    """zmenšenie s prednásobenou priehľadnosťou, aby okraje nestmavli"""
    if k == 1: return f
    h, w = f.shape[:2]; a = f[..., 3:].astype(np.float32) / 255
    p = np.dstack([f[..., :3] * a, a * 255])
    p = cv2.resize(p, (round(w * k), round(h * k)), interpolation=cv2.INTER_AREA if k < 1 else cv2.INTER_CUBIC)
    a = np.clip(p[..., 3:], 0, 255) / 255
    return np.dstack([np.clip(p[..., :3] / np.maximum(a, 1e-3), 0, 255), a * 255]).round().astype(np.uint8)

def snimky(subor, cw, ch, stlpce, vyber, x0, y0, k, farba=None, uprav=None):
    a = cv2.imread(subor, cv2.IMREAD_UNCHANGED); r = []
    if uprav: uprav(a)
    for i in vyber:
        f = zmen(a[i // stlpce * ch:(i // stlpce + 1) * ch, i % stlpce * cw:(i % stlpce + 1) * cw], k)
        if farba is not None: f[..., :3] = np.clip(f[..., :3] * farba, 0, 255)
        y, x = np.where(f[..., 3] > 6)
        if len(x) < 30: r.append((np.zeros((2, 2, 4), np.uint8), 0, 0)); continue
        x1, y1 = x.min(), y.min(); f = f[y1:y.max() + 1, x1:x.max() + 1]
        r.append((f, round(x1 - x0 * k), round(y1 - y0 * k)))
    return r

def atlas(meno, sady, q):
    vs = sorted(((k, i, *s) for k, S in sady.items() for i, s in enumerate(S)), key=lambda v: -v[2].shape[0])
    x = y = rad = 0; poz = {k: [None] * len(S) for k, S in sady.items()}; kam = []
    for k, i, f, ox, oy in vs:
        h, w = f.shape[:2]
        if x + w > MAXW: x, y, rad = 0, y + rad + 2, 0
        poz[k][i] = [x, y, w, h, int(ox), int(oy)]; kam.append((x, y, f)); x += w + 2; rad = max(rad, h)
    A = np.zeros((y + rad, MAXW, 4), np.uint8)
    for x, y, f in kam: A[y:y + f.shape[0], x:x + f.shape[1]] = f
    cv2.imwrite(f'{hra}/img/dom2l/{meno}.webp', A, [cv2.IMWRITE_WEBP_QUALITY, q]); print(meno, A.shape)
    return poz

G = lambda d, m, c, n, x0, y0, k: snimky(f'{src}/{d}/sheet-{m}.png', c, c, 8, range(n), x0, y0, k)
P = lambda m, n: G('pani', 'pani-' + m, 768, n, 370, 737, .5)
T = lambda m, n: G('tor-chlapec', 'tor-' + m, 512, n, 200, 481, .52)
B = lambda m, n, y=478: G('burka', 'burka-' + m, 512, n, 250, y, .5)
modra = np.array([.80, 1.19, 1.40])  # menu je nasvietené modro, v dome má Búrka vlastnú farbu
M = lambda s, c, v, y0: snimky(f'{menu}/{s}.webp', *c, 12, v, 80, y0, 1.15, modra)
def olej(a):
    # prúd oleja končí v miske lampy (snímky 6 a 7), nie na podlahe
    for i in (5, 6): a[i // 8 * 512 + 168:i // 8 * 512 + 512, i % 8 * 512 + 262:i % 8 * 512 + 512, 3] = 0
def okraj(a):
    # svetelná škvrna lúča je v bunke odrezaná, okraje plynulo zmiznú
    r = np.minimum(1, np.minimum(np.arange(512) + 1, 512 - np.arange(512)) / 110.)
    a[..., 3] = (a[..., 3] * np.tile(r * r * (3 - 2 * r), a.shape[1] // 512)).astype(np.uint8)
V = {
 'pani1': atlas('pani1', {'plavi': P('plavi', 24), 'hlada': P('hlada', 24), 'otocka': P('otocka', 16), 'vanica': P('vanica', 24)}, 86),
 'pani2': atlas('pani2', {'nahana': P('nahana', 24), 'chyti': P('chyti', 20), 'ohen': P('ohen', 16), 'koniec': P('koniec', 24)}, 86),
 'torl': atlas('torl', {'chodza': T('lampas-chodza', 24), 'beh': T('lampas-beh', 16), 'stoji': T('lampas-stoji', 16), 'hreje': T('hreje', 20),
   'miesa': T('miesa', 20), 'zapali': snimky(f'{src}/tor-chlapec/sheet-tor-zapali-lampu.png', 512, 512, 8, range(20), 200, 481, .52, None, olej), 'zamrzne': T('zamrzne', 24), 'premena': T('premena-luc', 32)}, 88),
 'burka': atlas('burka2', {'ozije': B('ozije', 20), 'vrci': B('vrci', 16), 'lezie': B('lezie', 16), 'hrabe': B('hrabe', 16), 'nesie': B('nesie', 16, 470),
   'beh': M('burka-beh', (162, 122), range(0, 72, 3), 110), 'sadne': M('burka-hra', (166, 143), range(90, 107, 2), 130), 'sedi': M('burka-hra', (166, 143), range(107, 121, 2), 130),
   'koren': [(lambda f: (f, -f.shape[1] // 2, -f.shape[0]))((lambda a: zmen(a, 150 / a.shape[1]))((lambda a: a[np.ix_(np.any(a[..., 3] > 20, 1), np.any(a[..., 3] > 20, 0))])(cv2.imread(f'{src}/koren.png', cv2.IMREAD_UNCHANGED))))]}, 88)}
V['luc'] = atlas('luc', {'luc': snimky(f'{src}/efekty/sheet-mesacny-luc.png', 512, 1024, 6, range(12), 345, 1000, .5, None, okraj)}, 82)
open(out, 'w').write('// zostavené skriptom hra/nastroje/dom2l-pohyby.py\nconst POH=' + json.dumps(V, separators=(',', ':')) + ';\n')
