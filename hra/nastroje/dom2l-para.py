# Studená para Mrazivej panej (ElevenLabs): python3 dom2l-para.py para.png img/dom2l
import sys
from PIL import Image
a = Image.open(sys.argv[1]).convert('RGBA'); W = Image.new('RGBA', (1024, 640))
for i, (l, r) in enumerate(((92, 642), (765, 1267), (1428, 1943), (2072, 2624))):
    c = a.crop((l, 80, r, 736)); c.thumbnail((248, 248), Image.LANCZOS); W.paste(c, (i * 256 + 128 - c.width // 2, 128 - c.height // 2))
for i, (l, r) in enumerate(((35, 670), (719, 1340), (1387, 2005), (2049, 2675))):
    c = a.crop((l, 985, r, 1290)); c = c.crop(c.getbbox()); s = min(504 / c.width, 186 / c.height); c = c.resize((int(c.width * s), int(c.height * s)), Image.LANCZOS)
    W.paste(c, (i % 2 * 512 + 256 - c.width // 2, 256 + i // 2 * 192 + 190 - c.height))
W.save(f'{sys.argv[2]}/para.webp', quality=86)
