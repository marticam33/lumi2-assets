#!/usr/bin/env python3
"""Zloží js/dom3n.js zo zdrojov v nastroje/dom3n-zdroj/. Použitie: python3 nastroje/dom3n-zloz.py (z priečinka hra/)"""
import glob, os
d = os.path.dirname(os.path.abspath(__file__)) + '/dom3n-zdroj/'
casti = ['// LUMI 2 – Dom 3, Školská kostra na úteku. Skladá nastroje/dom3n-zloz.py, upravovať zdroje v nastroje/dom3n-zdroj/.\n(()=>{\n'
         "const VER3='?v='+((document.currentScript&&document.currentScript.src.split('v=')[1])||'3');\n"]
for f in sorted(glob.glob(d + '*.js')):
    casti.append(open(f, encoding='utf8').read().rstrip() + '\n')
open(d + '../../js/dom3n.js', 'w', encoding='utf8').write(''.join(casti) + '})();\n')
