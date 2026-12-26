"""Dom 2: lampa a pec (ElevenLabs, horiaca vľavo, zamrznutá vpravo) a dočasný nábytok z Domu 1.
Použitie: dom2l-rekvizity.py lampa.png pec.png priecinok-nab-dom1 vystup"""
import sys, cv2, numpy as np
from PIL import Image
lampa, pec, nab, out = sys.argv[1:5]

def dvojica(src, h, dst):
    # oba stavy orezané na rovnaké okno, aby sa pri prelínaní kryli
    a = np.array(Image.open(src).convert('RGBA')); m = a.shape[1] // 2; T = []
    for c in (a[:, :m], a[:, m:]):
        ys, xs = np.where(c[..., 3] > 60); T.append((c, xs.min(), xs.max() + 1, ys.min(), ys.max() + 1))
    w = max(t[2] - t[1] for t in T) + 8; hh = max(t[4] - t[3] for t in T) + 8; I = Image.new('RGBA', (w * 2, hh))
    for i, (c, x0, x1, y0, y1) in enumerate(T):
        p = Image.fromarray(c[y0:y1, x0:x1]); I.paste(p, (i * w + (w - p.width) // 2, hh - p.height), p)
    k = h / hh; I = I.resize((round(w * k) * 2, h), Image.LANCZOS); I.save(dst, quality=90); print(dst, I.size)
dvojica(lampa, 600, out + '/lampa.webp'); dvojica(pec, 680, out + '/pec.webp')

def narovnaj(i, dole, dole2, hore=None, hore2=None):
    # stĺpce obrázka sa zvislo roztiahnu tak, aby predná spodná hrana bola vodorovná a vec stála na podlahe
    a = np.array(i).astype(np.float32); a[..., :3] *= a[..., 3:] / 255; h, w = a.shape[:2]; X = np.arange(w)
    f = lambda P, d: np.interp(X, [q[0] for q in P], [q[1] for q in P]) if P else np.full(w, d, float)
    b, B, t, T = f(dole, h), f(dole2, h), f(hore, 0), f(hore2, 0); Y = np.arange(h, dtype=np.float32)[:, None]
    my = (t + (Y - T) * (b - t) / (B - T)).astype(np.float32); mx = np.repeat(X[None].astype(np.float32), h, 0)
    r = cv2.remap(a, mx, my, cv2.INTER_CUBIC, borderValue=0); al = np.clip(r[..., 3:], 0, 255)
    return Image.fromarray(np.dstack([np.clip(r[..., :3] * 255 / np.maximum(al, 1), 0, 255), al]).astype(np.uint8))
ROVNE = dict(
    krabice=([(0, 455), (240, 520), (333, 478)], [(0, 520), (240, 520), (333, 502)], [(0, 10), (245, 27), (300, 12), (333, 5)], [(0, 18), (245, 18), (333, 10)]),
    skrina=([(15, 474), (245, 518), (300, 492)], [(15, 516), (245, 518), (300, 502)], [(0, 38), (245, 4), (310, 30)], [(0, 10), (245, 4), (310, 14)]),
    truhla=([(0, 255), (70, 298), (420, 262)], [(0, 284), (70, 298), (420, 298)]),
    regal=([(0, 452), (62, 480), (412, 412)], [(0, 466), (62, 480), (412, 480)], [(0, 22), (55, 0), (420, 48)], [(0, 12), (55, 2), (420, 6)]),
    postel=([(0, 258), (300, 335), (320, 335), (400, 272)], [(0, 335), (300, 335), (320, 335), (400, 318)], [(0, -77), (300, 0), (420, -63)], [(0, 0), (300, 0), (420, -17)]),
    kreslo=([(0, 452), (265, 519), (365, 437)], [(0, 517), (265, 519), (365, 500)]))
M = dict(krabice='krabice-kufre', sudy='sudy', postel='postel', kreslo='kreslo', skrina='skrina', truhla='truhla-povala', regal='regal-pivnica')
for k, f in M.items():
    a = np.array(Image.open(f'{nab}/nab-{f}.png').convert('RGBA')); rgb = a[..., :3].astype(int)
    if k != 'postel':  # svetlé zvyšky pozadia pri spodnej hrane
        svetle = ((rgb.min(2) > 150) & (rgb.max(2) - rgb.min(2) < 28) & (a[..., 3] > 0)).astype(np.uint8)
        von = cv2.dilate((a[..., 3] < 20).astype(np.uint8), np.ones((5, 5), np.uint8)); _, l = cv2.connectedComponents(svetle)
        B = np.isin(l, list(set(np.unique(l[von > 0])) - {0})) & (svetle > 0); B[:int(a.shape[0] * .72)] = False
        a[..., 3][cv2.dilate(B.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0] = 0
    ys, xs = np.where(a[..., 3] > 40); i = Image.fromarray(a).crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)); i.thumbnail((420, 520), Image.LANCZOS)
    if k == 'postel':  # zadná noha by po narovnaní visela nad podlahou
        e = np.array(i); e[196:232, 116:162, 3] = 0; i = Image.fromarray(e)
    if k in ROVNE: i = narovnaj(i, *ROVNE[k])
    if k == 'sudy':  # do skleníka dva stojace sudy, ležiaci tam nemá podlahu do hĺbky
        c = i.crop((0, 0, 178, 252)); z = c.transpose(Image.FLIP_LEFT_RIGHT).resize((160, 226), Image.LANCZOS); n = Image.new('RGBA', (336, 252)); n.paste(z, (174, 25), z); n.paste(c, (0, 0), c); n.save(f'{out}/nab-sudy2.webp', quality=88)
    i.save(f'{out}/nab-{k}.webp', quality=88); print(k, i.size)
