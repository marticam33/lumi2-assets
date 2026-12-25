# Nový Dom 1 – prenos hry na novú maľbu (skúška v /home/user/novy)

Zdroj maľby: /tmp/nd/master.png (= repo dom1/dom1-nanovo-master.png). Návrh A + hala zo seedream úpravy (schody zboku, zatvorený poklop).
Vrstvy: img/dom1n/pivnica-kryt.webp (výrez 780,1580–3420,2160 z dom1-nanovo-pivnica-kryt), img/dom1n/poklop-diera.webp (výrez 1860,1490–2190,1600 z návrhu A = otvorený poklop). Hĺbka prepočítaná (/tmp/dep2/hl.py).

## Merania (px v 3840×2160)
- Steny domu x 945–3250. Podlahy (čiara chôdze): povala y462, poschodie y1002, prízemie y1562, pivnica y2075.
- Stĺpy: f2 1648–1706 a 2314–2372 (y560–1012); f1 1640–1702 a 2326–2388 (y1090–1590); f0 1540–1600 a 2352–2420 (y1640–2090).
- Povala: strecha obmedzuje výšku, chodiť x1440–2780. Zrkadlo 1414–1550, truhlice 1230–1370 a 1730–1900, hodiny 1960–2650, lampáš 2600.
- Poschodie: detská 945–1640 (posteľ 1110–1520, nočný stolík 970–1110, komoda 1560–1660), chodba 1706–2314 (dvere 1790–1960, otvor schodov v podlahe 2070–2240), pracovňa 2372–3250 (stôl 2400–2560 doska y860, knihovnička 2760–2900, rebrík 2920–3010 od y1002 po strop 570, glóbus 3000–3060).
- Prízemie: dielňa 945–1640 (stôl do L: ľavá časť 970–1220 predná hrana y1400, zadná 1220–1550 doska y1320; kukučka nad stolom 1400,1150 so závažiami 1395–1415 y1190–1250; druhá kukučka vľavo 1000,1230), hala 1702–2326 (otcove hodiny 1830–1945 spodok 1450, schody 1995,1458 → 2235,1096, otvor v strope 2070–2240, poklop 1880–2170 y1515–1585 stred 2025), obývačka 2388–3250 (kreslo 2400–2560, krb ústie 2640–2800 podesta y1440–1460, okrúhly stolík 2890–2990 doska y1345, skrinka 3030–3170).
- Pivnica: kotol 1080–1260 (ventil ~1300,1855), stredná izba s kladkou a jamou 1830–2110 y2005–2045, studňa vpravo 2680–2880 (obruba y1870–1900, stred 2780), vedro 3000.

## Postup
1. FL, LINKS (schody path, rebrík na povalu path, poklop zvislo 2025), POSTS, pivnica kryt.
2. OBJ/HIDES/SHARDS/TIK/hračky, kukučka, páka, ventil, kyvadlo (~2250), studňa, krb, otcove hodiny, truhlica, zrkadlo.
3. Test prechodu, publikovať ako samostatnú skúšku.
