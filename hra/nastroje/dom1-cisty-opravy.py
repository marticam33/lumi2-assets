# Dom 1 (čistý prierez) – opravy 25. 12. 21:02: rovný pracovný stôl, tmavý drevený rebrík, stlmené kukučky a skrine
import sys, numpy as np
from PIL import Image, ImageEnhance
SRC, OUT = sys.argv[1], sys.argv[2]   # SRC: priečinok so stiahnutými PNG, OUT: koreň hry (img/...)
def tone(im, bri=.8, sat=.72, warm=(1.04,.98,.88)):
    a = im.getchannel('A'); rgb = im.convert('RGB')
    rgb = ImageEnhance.Color(rgb).enhance(sat); rgb = ImageEnhance.Brightness(rgb).enhance(bri)
    x = np.asarray(rgb).astype(np.float32) * np.array(warm, np.float32)
    o = Image.fromarray(np.clip(x, 0, 255).astype(np.uint8)); o.putalpha(a); return o
def clean(im):  # odstráni poloprehľadný lem a vyrovná okraj
    x = np.asarray(im).copy(); al = x[..., 3]; al[al < 24] = 0; x[..., 3] = al
    o = Image.fromarray(x); return o.crop(o.getbbox())
# 1) pracovný stôl: rovný pohľad spredu, nohy na podlahe
st = clean(Image.open(f'{SRC}/stol.png').convert('RGBA'))
st = tone(st, .78, .8)
h = 150; st = st.resize((round(st.width * h / st.height), h), Image.LANCZOS)
st.save(f'{OUT}/img/dom1n/p-stol.webp', quality=90); print('stol', st.size)
# 2) rebrík: vyrovnať, orezať, poskladať z opakovaného úseku medzi priečkami
rb = Image.open(f'{SRC}/reb.png').convert('RGBA')
rb = clean(rb.rotate(-1.1, Image.BICUBIC, expand=True))
x = np.asarray(rb).astype(np.float32); W = rb.width
mid = x[:, int(W*.3):int(W*.7), 3].mean(1)          # priečky = riadky s plnou alfou v strede
rows = np.where(mid > 128)[0]
groups = np.split(rows, np.where(np.diff(rows) > 3)[0] + 1)
cent = [int(g.mean()) for g in groups if len(g) > 8]
print('priečky', cent)
per = int(np.median(np.diff(cent)))
a0 = (cent[2] + cent[3]) // 2; seg = rb.crop((0, a0, W, a0 + per))           # úsek od medzery po medzeru
top = rb.crop((0, 0, W, a0)); bot = rb.crop((0, (cent[-2] + cent[-1]) // 2, W, rb.height))
n = 11; T = Image.new('RGBA', (W, top.height + per * n + bot.height))
T.alpha_composite(top, (0, 0))
for i in range(n): T.alpha_composite(seg, (0, top.height + i * per))
T.alpha_composite(bot, (0, top.height + per * n))
T = tone(T, .72, .7, (1.02, .96, .86))
w = 84; T = T.resize((w, round(T.height * w / W)), Image.LANCZOS)
T.save(f'{OUT}/img/prostredie/rebrik-tmavy.webp', quality=90); print('rebrik', T.size, 'per', per * w / W)
# 3) stlmiť kukučku (telo aj závažie) a skrine
for k, b, s in [('p-kukucka', .74, .6), ('p-zavazie', .74, .6), ('skr-skrina', .8, .7), ('skr-kreslo', .86, .78), ('skr-truhla', .88, .8), ('skr-sudy', .88, .8), ('skr-stol', .88, .8), ('skr-postel', .88, .8), ('p-hodiny', .9, .8)]:
    p = f'{OUT}/img/dom1n/{k}.webp'; im = Image.open(p).convert('RGBA'); tone(im, b, s).save(p, quality=90, exact=True)
print('ok')
