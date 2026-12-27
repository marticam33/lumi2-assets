# LUMI 2 po anglicky a nemecky
- `hra/js/jazyk.js` je slovník aj prepínanie (musí byť v index.html pred hub.js). Slovenské vety ostávajú v kóde domov. Novú alebo zmenenú vetu treba doplniť do `SLOVA`, vetu s číslom do `VZORY`. V hre nepreložené vety vypíše `JAZYK.chyba`.
- Hlasy a filmy v inom jazyku majú príponu `_en` / `_de` a musia byť v zozname `NAHRATE`.
- `uprav.py <hra>` zapojí všetko do kópie živej hry (hub.js: vlajky, kláves L, riadok Jazyk; index.html: písmo Konca hry). Cesty v skriptoch sú z kontajnera (`/home/user/jz`), treba ich upraviť.
- `film-jazyk.py` a `uvod.py` skladajú zvuk filmov: obraz, hudba a efekty ostávajú, mení sa len hlas. Kontrola: slovenská verzia vyšla zhodná so živou.
- Hlasy ElevenLabs eleven_v4: Tor a rozprávač GQ1BVeO07Qwt2bSZyoCs, Ela 8euxOPPEvU2QaBIcw3m9, malý Tor 8zZZVbHbPmbH2dgRv87g. Otcov list ešte nahratý nie je, marti vyberá hlas.
