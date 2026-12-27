#!/usr/bin/env python3
"""Zloží Grokove pohyby Tora z PRIORITY 38 do atlasu img/dom2l/torp.webp pre Dom 2.
Použitie: dom2l-p38.py <priečinok s tor-chlapec/> <koreň hry> <výstupný .js>
Tor je tu bez lampáša, ten hra počas práce položí na zem (lampZem v pohyby.js)."""
import json, os, sys
vyp = sys.argv[3]; sys.argv.append('')
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'dom2l-pohyby.py')).read().split('\nG = lambda')[0])
def T(m, v, ch=512, y0=482): return snimky(f'{src}/tor-chlapec/sheet-{m}.png', 512, ch, 4, v, 250, y0, .52)
V = atlas('torp', {
 'klac': T('klucom-v-pokluku', range(18)), 'tah': T('zamknute-tahanie', range(12)), 'paci': T('pacidlo', range(18)),
 # polienka 5, 9, 10 a 11 ich kladú na zem, do pece patria len zdvihnuté; 1-4, 6-8, potom zápalky
 'pole': T('polienka', [0, 1, 2, 3, 5, 6, 7, 11, 12, 13, 14, 15, 16, 17]),
 'hlad': T('hlada-dnu', range(16)), 'spic': T('na-spicky', range(12), 640, 610),
 # P39: siahnutie do výšky hrude, len jeden siah (bez šmátrania 5 až 9)
 'vys': T('prehlada-vyssie', [0, 1, 2, 3, 9, 10, 11, 12, 13, 14, 15])}, 86)
# P39: lekárnická taška, 6 podôb od zavretej po otvorenú, v polovičnej veľkosti vedľa seba (218 × 236)
import cv2, numpy as np
K = cv2.imread(f'{src}/dom2/kufrik-otvaranie.png', cv2.IMREAD_UNCHANGED)
cv2.imwrite(f'{hra}/img/dom2l/kufrik.webp', np.hstack([zmen(K[10:482, i * 512 + 38:i * 512 + 474], .5) for i in range(6)]), [cv2.IMWRITE_WEBP_QUALITY, 90])
open(vyp, 'w').write('// zostavené skriptom hra/nastroje/dom2l-p38.py\nPOH.torp=' + json.dumps(V, separators=(',', ':')) + ';\n')
