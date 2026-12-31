# PRIORITA 42 ⬜ – DOM 4: KOLOTOČ A DREVENÝ KOHÚT (30. 12. 2026)

**Grok, pre Dom 4 platí len tento súbor.** Čierny kôň ani drevený vlk už neplatia (marti, 30. 12.: vlk bol na deti príliš strašidelný). Staré obrázky v `dom4/` a `koniky/` nie sú predloha štýlu.

**Hotové ✅:** karta kohúta `dom4/kohut/kohut-karta.png`. Je dobrá, netreba ju prerábať.
**Hala kolotoča je hotová ✅** Platí verzia `dom4/izba-kolotoc-upravena.png`, neprekresľuj ju.
**Kresli teraz štyri izby z časti A**, každú ako samostatný obrázok, v poradí 1 až 4. Na každú stačí **jeden pokus**. Drobné odchýlky v rozmeroch, jase a lampách dorovná Claude, preto kvôli nim izbu neopakuj.

**Tón:** detská hra, napínavá a trochu strašidelná, nie hrôzostrašná.

**Dej v troch vetách:** Dymový Tieň Mesiaca priniesol Elu na starý kolotoč. Kolotoč stráži drevený kohút, a koho chytí, z toho sa stane drevená figúrka. Tor naláka kohúta na drevenú figúrku seba samého, kohút uviazne na kolotoči a Tor ho zastaví.

**Predlohy:**
- `dom4/izba-kolotoc-upravena.png` (na vetve `claude/project-thread-ui46r9`): **hlavná predloha.** Rovnaké drevo, farby, svetlo a uhol pohľadu. Prilož ju ku každej izbe.
- `dom1/dom1-prierez-cisty.png` (na `main`): štýl, svetlo, hĺbka izieb, hrúbka trámov. Prilož ho ku generovaniu ako obrázok, nestačí ho opísať slovami.
- `dom4/ref/ref-dom4-kohut.jpg` (na vetve `claude/project-thread-ui46r9`): rozloženie domu. Je zmenšený na polovicu, čísla v ňom sú pixely 3840×2160. Farebné rámčeky a texty nekresli.

## A. Štyri izby

### Spoločné pre všetky štyri
- Veľkosť **1680×1060** na šírku. Ak presný rozmer nevieš, urob najbližší pomer (3:2 alebo 16:10).
- Rovný pohľad spredu, jedna izba na celý obrázok. Vidno zadnú stenu, obe bočné steny v perspektíve, strop s trámami a podlahu z dosiek.
- **Podlaha je len spodná štvrtina obrázka:** zadná stena sa jej dotýka na y 800, predná hrana je na y 1060. V hale kolotoča vyšla prvýkrát podlaha priveľmi vysoká, na toto daj najväčší pozor.
- **Bočné steny sú úzke**, každá najviac 200 px.
- Otvorený dverný otvor má výšku aspoň 520 px a prah na podlahe. Je bez dverného krídla, za ním je tma.
- **Svieti jeden lampáš**, kúty sú tmavé. Žiadne rozsvietené žiarovky.
- Steny sú tmavočervené, **prevažne hladké**, olúpaných krémových miest je málo a sú stlmené.
- Predná časť podlahy ostane prázdna, chodí po nej Tor.
- Bez postáv, zvierat, figúrok, Mesiaca, písma a voľného nábytku. Úkryty, terče, rampa a rebrík prídu ako samostatné obrázky.

### 1. Stajňa figúrok – `dom4/izba-stajna.png` (dole vľavo)
- Ľavá stena: zavretá drevená brána, ktorou Tor prišiel. Pravá stena: otvorený dverný otvor do haly.
- Zadná stena: tri prázdne drevené boxy ako v konskej stajni, nízke priečky pri stene. Na háčikoch visia staré postroje.
- V strope vpravo je tmavý otvor na rampu, x 1160–1560. Rampu nekresli.
- Na podlahe pri zadnej stene je trochu slamy.

> Painted game background, straight-on front view of one single room in cutaway view, exactly the same art style, wood, colours, lighting and camera angle as the attached reference izba-kolotoc-upravena. Old carousel stable where wooden horses used to be stored, now empty: three empty low wooden stalls along the back wall, old harnesses on hooks, a little straw near the back wall. Left side wall: closed wooden gate. Right side wall: open dark doorway without a door. Dark rectangular opening in the ceiling on the right. Floor takes only the bottom quarter of the image, narrow side walls, wooden planks. Mostly smooth dark red walls with a few muted cream patches, dark beams, one warm lantern, dark corners. Front of the floor empty. No characters, no animals, no figures, no ramp, no text, no moon, no loose furniture.

### 2. Strelnica – `dom4/izba-strelnica.png` (dole vpravo)
- Ľavá stena: otvorený dverný otvor do haly. Pravá stena: zavretá drevená brána, ktorou Tor na konci odíde.
- Zadná stena vľavo, x 240–1140: púťový výklenok s krémovo-červeným pruhovaným rámom a dvomi **prázdnymi** policami. Terče a ceny nekresli.
- V strope vpravo je tmavý otvor na rebrík, x 1290–1490. Rebrík nekresli a stenu pod otvorom nechaj voľnú.

> Painted game background, straight-on front view of one single room in cutaway view, exactly the same art style, wood, colours, lighting and camera angle as the attached reference izba-kolotoc-upravena. Old fairground shooting gallery at night: on the left and centre of the back wall a recessed booth with a faded red and cream striped frame and two EMPTY wooden shelves. Plain empty wall on the right. Left side wall: open dark doorway without a door. Right side wall: closed wooden gate. Small dark square opening in the ceiling on the right. Floor takes only the bottom quarter of the image, narrow side walls, wooden planks. Mostly smooth dark red walls with a few muted cream patches, dark beams, one warm lantern, dark corners. Front of the floor empty. No characters, no targets, no prizes, no guns, no ladder, no counter, no text, no moon, no loose furniture.

### 3. Rezbárska dielňa – `dom4/izba-dielna.png` (hore vľavo)
- Ľavá stena: malé okno do noci. Pravá stena: otvorený dverný otvor na lávku.
- Zadná stena: vľavo visí rezbárske náradie (dláta, pílky, kladivko). Vpravo je pripnutý starý výkres drevenej figúrky chlapca s **modrým motýlikom**, bez písma.
- V podlahe pri zadnej stene je tmavý otvor na rampu, x 560–1540, y 830–930. Pred ním ostane súvislá podlaha. Rampu nekresli.
- Strop je šikmý, pod strechou.

> Painted game background, straight-on front view of one single room in cutaway view, exactly the same art style, wood, colours, lighting and camera angle as the attached reference izba-kolotoc-upravena. Attic woodcarver's workshop under a sloping beamed roof: carving chisels, small saws and a mallet hanging on the left of the back wall, on the right a pinned old paper drawing of a wooden boy figure with a blue bow tie, no writing on it. Left side wall: small night window. Right side wall: open dark doorway without a door. Long dark rectangular opening in the floor close to the back wall, continuous floor in front of it. Floor takes only the bottom quarter of the image, narrow side walls, wooden planks. Mostly smooth dark red walls with a few muted cream patches, dark beams, one warm lantern, dark corners. Front of the floor empty. No characters, no ramp, no workbench, no text, no moon, no loose furniture.

### 4. Kurín – `dom4/izba-kurin.png` (hore vpravo)
- Ľavá stena: otvorený dverný otvor z lávky. Pravá stena: malé okno do noci.
- Zadná stena: dve hrubé bidlá nad sebou a tri veľké prázdne hniezda zo slamy na polici. Drevo je poškriabané od pazúrov.
- V podlahe vpravo pri zadnej stene je tmavý otvor na rebrík, x 1290–1490, y 830–930. Rebrík nekresli.
- Strop je šikmý, pod strechou. Izba je najtmavšia zo všetkých, ale milá, nie hrôzostrašná.

> Painted game background, straight-on front view of one single room in cutaway view, exactly the same art style, wood, colours, lighting and camera angle as the attached reference izba-kolotoc-upravena. Attic den of a big wooden carousel rooster under a sloping beamed roof: two thick wooden perches across the back wall, a shelf with three large EMPTY straw nests, claw scratches in the wood. Left side wall: open dark doorway without a door. Right side wall: small night window. Small dark square opening in the floor on the right close to the back wall. Floor takes only the bottom quarter of the image, narrow side walls, wooden planks. Mostly smooth dark red walls with a few muted cream patches, dark beams, one dim warm lantern, dark corners, mysterious but child friendly. Front of the floor empty. No characters, no birds, no eggs, no ladder, no text, no moon, no loose furniture.

## B. Výhľad – ZATIAĽ NEKRESLIŤ
Zadania prídu, keď budú izby hotové:
- strecha a okolie domu, rampa a rebrík,
- kolotoč po vrstvách, labutia gondola, figúrky, drevená návnada s Torovou podobou,
- pohyby kohúta podľa karty: chodí a oňucháva, natiahne krk a zakikiríka, beží, chytí do zobáka, stuhne na tyči,
- osem úkrytov ako samostatné obrázky pred pozadím,
- divý kôň, ktorý sa utrhne a preletí prízemím.
