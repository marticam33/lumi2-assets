# Diera v bočnej stene pivnice: rám nory z rezu múru sa cez homografiu položí na bočnú stenu v jej perspektíve.
# python3 dom2l-tunel.py <zamrznuty.webp|png> <teply.webp|png> img/dom2l
import sys, cv2, numpy as np
from PIL import Image
X0, Y0, X1, Y1 = 644, 1838, 800, 2014
C = np.float32([[836, 1872], [908, 1846], [908, 1984], [836, 2036]])
for src, meno in ((sys.argv[1], 'mraz'), (sys.argv[2], 'teplo')):
    a = np.array(Image.open(src).convert('RGB')); w, h = X1 - X0, Y1 - Y0; p = a[Y0:Y1, X0:X1]
    m = np.zeros((h, w), np.uint8); cv2.ellipse(m, (w // 2, 78), (w // 2 - 3, 74), 0, 180, 360, 255, -1); m[78:h - 2, 3:w - 3] = 255
    H = cv2.getPerspectiveTransform(np.float32([[0, 0], [w, 0], [w, h], [0, h]]), C); W, V = a.shape[1], a.shape[0]
    q = cv2.warpPerspective(p, H, (W, V), flags=cv2.INTER_AREA); k = cv2.GaussianBlur(cv2.warpPerspective(m, H, (W, V)), (0, 0), 1.6)[..., None] / 255.
    Image.fromarray((a * (1 - k) + q * k).astype(np.uint8)).save(f'{sys.argv[3]}/{meno}.webp', quality=84, method=5)
# tajná komora a ventilové koleso s prírubou (ElevenLabs): argumenty 4 a 5
if len(sys.argv) > 5:
    Image.open(sys.argv[4]).convert('RGB').resize((2466, 1392), Image.LANCZOS).save(f'{sys.argv[3]}/komora.webp', quality=84, method=5)
    v = Image.open(sys.argv[5]); n = Image.new('RGBA', (512, 256))
    for i, (a, b) in enumerate(((0, 1360), (1360, 2720))):
        c = v.crop((a, 0, b, 1536)); al = np.array(c)[..., 3]; _, t = cv2.threshold(al, 40, 255, 0); k, L, s, _ = cv2.connectedComponentsWithStats(t)
        j = 1 + s[1:, 4].argmax(); x, y, w, h = s[j, :4]; n.paste(c.crop((x, y, x + w, y + h)).resize((250, 250), Image.LANCZOS), (3 + i * 256, 3))
    n.save(f'{sys.argv[3]}/koleso.webp', quality=90)
