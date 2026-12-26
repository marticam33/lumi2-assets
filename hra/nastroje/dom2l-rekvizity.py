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

M = dict(krabice='krabice-kufre', sudy='sudy', postel='postel', kreslo='kreslo', skrina='skrina', truhla='truhla-povala', regal='regal-pivnica')
for k, f in M.items():
    a = np.array(Image.open(f'{nab}/nab-{f}.png').convert('RGBA')); rgb = a[..., :3].astype(int)
    if k != 'postel':  # svetlé zvyšky pozadia pri spodnej hrane
        svetle = ((rgb.min(2) > 150) & (rgb.max(2) - rgb.min(2) < 28) & (a[..., 3] > 0)).astype(np.uint8)
        von = cv2.dilate((a[..., 3] < 20).astype(np.uint8), np.ones((5, 5), np.uint8)); _, l = cv2.connectedComponents(svetle)
        B = np.isin(l, list(set(np.unique(l[von > 0])) - {0})) & (svetle > 0); B[:int(a.shape[0] * .72)] = False
        a[..., 3][cv2.dilate(B.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0] = 0
    ys, xs = np.where(a[..., 3] > 40); i = Image.fromarray(a).crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)); i.thumbnail((420, 520), Image.LANCZOS)
    i.save(f'{out}/nab-{k}.webp', quality=88); print(k, i.size)
