# PRIORITA 42 ⬜ – DOM 4: KOLOTOČ A DREVENÝ KOHÚT (30. 12. 2026)

**Grok, pre Dom 4 platí len tento súbor.** Čierny kôň ani drevený vlk už neplatia (marti, 30. 12.: vlk bol na deti príliš strašidelný). Staré obrázky v `dom4/` a `koniky/` nie sú predloha štýlu.

**Hotové ✅:** karta kohúta `dom4/kohut/kohut-karta.png`. Je dobrá, netreba ju prerábať.
**Izba z časti A je nakreslená ✅** (`dom4/izba-kolotoc.png`). Neprekresľuj ju, rozmery, lampy a steny dorovnal Claude (`dom4/izba-kolotoc-upravena.png`). **Teraz nekresli nič**, ďalšie izby prídu, keď marti upravenú izbu schváli.

**Tón:** detská hra, napínavá a trochu strašidelná, nie hrôzostrašná.

**Dej v troch vetách:** Dymový Tieň Mesiaca priniesol Elu na starý kolotoč. Kolotoč stráži drevený kohút, a koho chytí, z toho sa stane drevená figúrka. Tor naláka kohúta na drevenú figúrku seba samého, kohút uviazne na kolotoči a Tor ho zastaví.

**Predlohy:**
- `dom1/dom1-prierez-cisty.png` (na `main`): štýl, svetlo, hĺbka izieb, hrúbka trámov. Prilož ho ku generovaniu ako obrázok, nestačí ho opísať slovami.
- `dom4/ref/ref-dom4-kohut.jpg` (na vetve `claude/project-thread-ui46r9`): rozloženie domu. Je zmenšený na polovicu, čísla v ňom sú pixely 3840×2160. Farebné rámčeky a texty nekresli.

## A. Vzorová izba: hala kolotoča ⬜ `dom4/izba-kolotoc.png`, 2640×2560
V hre je miesto x 1260–2580, y 290–1570, teda polovičná veľkosť. **Čísla nižšie sú pixely tohto obrázka od jeho ľavého horného rohu.**
- **Rovný pohľad spredu**, zvislé steny sú zvislé a podlaha vodorovná, bez pohľadu z rohu. Rovný pohľad ale neznamená plochá kulisa, hĺbka musí byť rovnaká ako v Dome 1.
- Ak nevieš presný rozmer, urob najbližší štvorcový. Dôležité sú pomery, veľkosť dorovná Claude.
- Hlboká krabica ako izby v Dome 1: zadná stena ďaleko vzadu, vidno ľavú aj pravú bočnú stenu v perspektíve, trámy na strope, široká podlaha z dosiek, ktoré sa zbiehajú dozadu.
- Predná hrana podlahy je úplne dole, y 2560. Zadná stena sa dotýka podlahy na y 2300 a je z každej strany o 140 px užšia než izba.
- V každej bočnej stene sú dva otvorené dverné otvory nad sebou: dolný s prahom na podlahe, horný s prahom na y 1440.
- Medzi hornými otvormi je vodorovná drevená lávka cez celú šírku, hrúbka y 1440–1512, bez zábradlia vpredu.
- V podlahe je prázdna kruhová dráha v perspektíve, x 280–2360, y 2300–2480, v strede dierka na stĺp. **Kolotoč ani figúrky nekresli**, točí sa a príde samostatne.
- V strope uprostred je rozbitý svetlík, dopadá ním mesačné svetlo na dráhu.
- Vpravo na podlahe, x 2420–2480, spodok y 2360, je liatinové puzdro na páku. Páku nekresli.
- Drevo a omietka ladia s Domom 1: tmavé trámy, hladké steny, jedno teplé svetlo a tmavé kúty. Navyše ošúpaná tmavočervená a krémová, staré zlaté ozdoby, zopár zhasnutých žiaroviek.
- Bez postáv, Mesiaca, textu a voľného nábytku.

> Straight-on front view, no corner angle. Painted game background of one single deep room in cutaway view, exactly the same art style, lighting, beam thickness and room depth as the attached reference dom1-prierez-cisty. Tall hall of an old wooden carousel pavilion at night: back wall set far back, left and right side walls visible in perspective, ceiling beams with a broken skylight in the middle letting in cold moonlight, wide wooden floor planks receding to the back. Two open doorways one above the other in each side wall, a simple horizontal wooden footbridge spans the whole width between the upper doorways. EMPTY circular track in the floor, no carousel. Smooth walls in peeling dark red and cream, old gold ornaments, a few dead light bulbs, one warm lamp, dark corners. Front of the floor empty. No characters, no animals, no moon, no text, no loose furniture.

## B. Výhľad – ZATIAĽ NEKRESLIŤ
Zadania prídu, keď marti schváli izbu:
- ďalšie štyri izby podľa vzorovej: stajňa figúrok, strelnica, rezbárska dielňa, kurín, a strecha s okolím,
- kolotoč po vrstvách, labutia gondola, figúrky, drevená návnada s Torovou podobou,
- pohyby kohúta podľa karty: chodí a oňucháva, natiahne krk a zakikiríka, beží, chytí do zobáka, stuhne na tyči,
- osem úkrytov ako samostatné obrázky pred pozadím,
- divý kôň, ktorý sa utrhne a preletí prízemím.
