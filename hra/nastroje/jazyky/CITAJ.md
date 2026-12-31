# LUMI 2 po anglicky a nemecky
- `hra/js/jazyk.js` je slovník aj prepínanie (musí byť v index.html pred hub.js). Slovenské vety ostávajú v kóde domov. Novú alebo zmenenú vetu treba doplniť do `SLOVA`, vetu s číslom do `VZORY`. V hre nepreložené vety vypíše `JAZYK.chyba`.
- Hlasy v inom jazyku majú príponu `_en` / `_de` a musia byť v zozname `NAHRATE`. Filmy majú obraz spoločný, v inom jazyku k nemu hrá stopa `video/<film>_en.mp3` (`stopaFilmu` v jazyk.js), lebo živá hra smie mať spolu najviac 256 MiB.
- `uprav.py <hra>` zapojí všetko do kópie živej hry (hub.js: vlajky, kláves L, riadok Jazyk; index.html: písmo Konca hry). Cesty v skriptoch sú z kontajnera (`/home/user/jz`), treba ich upraviť.
- `film-jazyk.py` a `uvod.py` skladajú zvuk filmov: obraz, hudba a efekty ostávajú, mení sa len hlas. Kontrola: slovenská verzia vyšla zhodná so živou.
- Hlasy ElevenLabs eleven_v4: Tor a rozprávač GQ1BVeO07Qwt2bSZyoCs, Ela 8euxOPPEvU2QaBIcw3m9, malý Tor 8zZZVbHbPmbH2dgRv87g. Otec (list-otca) YFuubNpqt7R79QfFQslw Juraj, vybral marti 28. 12.
- Meno Ela (marti 28. 12.): v EN /ˈɛlə/ („Ella“), v DE /ˈeːla/ (dlhé zatvorené e), nikdy po slovensky. Pre eleven_v4 písať IPA medzi lomky, pri kriku „Ella! Ellaaa!“ a „Eela! Eeeela!“. Skript `ela-meno.py`, živé súbory `zive-2615m/`.
- Pri zmene cudzojazyčnej nahrávky zvýšiť `NAHRANE` v jazyk.js, inak prehliadač hrá starú z pamäte.

## Chichot Ely (2616e, 31. 12. 2026)
snd/h-chichot.mp3 má v druhej polovici slová (asi „Tor, nájdi ma“), preto EN a DE hrajú snd/h-chichot_en.mp3 a _de.mp3, chichot bez slov. chichot/asr.py = prepis nahrávok (sherpa-onnx whisper small), chichot/m1.js = zapisuje hlasy v menu pri prepínaní jazyka.
