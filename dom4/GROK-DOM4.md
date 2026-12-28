# PRIORITA 42 ⬜ – DOM 4: KOLOTOČ (28. 12. 2026)

**⛔ POZASTAVENÉ (28. 12. 2026): príbeh sa mení, zatiaľ nič nekresli.**

**Grok, na tejto vetve pre Dom 4 platí len tento súbor.** Nahrádza staršie objednávky Domu 4. Staré obrázky v `dom4/` a `koniky/` ber len ako inšpiráciu na farby, nie ako štýl ani rozloženie.

**Teraz kresli LEN časť A (prierez) a ukáž ho martimu.** Všetko v časti B je len výhľad, aby bolo jasné, prečo majú niektoré miesta ostať prázdne. Zadania k B prídu až po schválení prierezu.

**Tón:** detská hra, milá, ale strašidelná ako Little Nightmares. Žiadna krv ani hnus.

**Dej v troch vetách:** Tor je kostlivec a so šteňaťom Fifom ide za sestrou Elou, ktorá sa ho v škole zľakla. Stopy vedú na opustenú púť do budovy, v ktorej stojí starý kolotoč. Z kolotoča sa odtrhol veľký čierny kôň, beží domom vždy, keď hrá hudba, a hľadá dievčatko, ktoré na ňom kedysi jazdilo.

**Predlohy**
- `dom1/dom1-prierez-cisty.png` (na `main`): **štýl, kamera, hĺbka izieb a hrúbka stien.** Tvar domu z neho neber.
- `dom4/ref/ref-dom4-rozlozenie.jpg` (na vetve `claude/project-thread-ui46r9`): rozloženie. Je zmenšené na polovicu, čísla v ňom aj nižšie sú pixely obrázka 3840×2160. Farebné rámčeky, šípky, čísla a texty **nekresli**.

## A. Prierez ⭐
| Stav | Súbor | Čo kresliť |
|---|---|---|
| ⬜ | `dom4/dom4-prierez.png` | Celá budova v reze, 3840×2160, nepriehľadný, bez postáv, bez textu. |

**Čím sa líši od Domov 1 až 3:** je to drevený kolotočový pavilón na púti, nie obytný dom ani škola. Široké nízke krídla, nad stredom vyššia časť so špicatou pruhovanou strechou ako cirkusový stan. Namiesto schodov má po oboch stranách **široké drevené rampy pre kone** a cez stred prechádza hrubý nosný stĺp kolotoča. Nesmie pripomínať kostol.

**Farby:** ošúpaná tmavočervená a krémová, staré zlaté ozdoby, petrolejovo modré detaily, tmavé drevo. Teplé svetlo farebných žiaroviek, časť z nich je zhasnutá. Strojovňa je z tehly a liatiny. Vonku je **noc po letnom daždi**, žiadny sneh a žiadna jeseň: mláky s odrazom svetiel, tráva, prázdne stánky, vľavo krivá brána púte a cestička k domu, ďaleko vzadu tmavá silueta ruského kolesa. Vpravo poľná cesta do tmy.

**Podlahy, po ktorých sa chodí (predná hrana, rovné a vodorovné):** povala y 440, poschodie y 960, prízemie y 1550, strojovňa y 2050. Tor má výšku 210 px, čierny kôň 330 px.

**HĹBKA IZIEB (najdôležitejšie), presne ako v `dom1/dom1-prierez-cisty.png`:**
- Každá miestnosť je krabica, do ktorej sa pozeráme: zadná stena, **ľavá a pravá bočná stena v perspektíve**, kus stropu s trámami a široká podlaha, ktorej dosky sa zbiehajú dozadu. Nie plochá kulisa.
- Zadná stena sa dotýka podlahy: povala y 380, poschodie y 880, prízemie y 1430, strojovňa y 1905.
- Zadná stena je z každej strany asi o 70 px užšia než miestnosť.
- Priechody medzi miestnosťami sú otvorené dverné otvory v bočných stenách, **vysoké 400 px**, aby nimi prešiel kôň.
- Rampy stoja pri zadnej stene. Otvory pre ne sú len v zadnej polovici podlahy, **predný trám každej podlahy je celý** a rampa ide za ním.
- Predná polovica každej podlahy je prázdna. Lampy nevisia pred rampami ani pred rebríkmi.

| Miestnosť | x | Čo v nej je v maľbe |
|---|---|---|
| Vstupná hala (prízemie) | 360–1340 | V ľavej bočnej stene otvorené dvojkrídlové dvere na púť. Rampa. Pri zadnej stene dole malý štvorcový otvor do rúry, x 795–865, y 1390–1430. Miesto x 890–1260 pri zadnej stene je prázdne. |
| Hala kolotoča (prízemie) | 1340–2500 | V podlahe **len prázdna kruhová dráha** v perspektíve, x 1500–2340, y 1432–1505, a v jej strede mosadzný stĺp x 1895–1945. **Kolotoč, kone ani striešku nekresli**, kolotoč sa v hre točí a príde samostatne. Pred dráhou ostane voľný pruh podlahy. |
| Maštaľ koníkov (prízemie) | 2500–3480 | Vysoké drevené steny s kovaniami a prázdnymi hákmi na postroje, trocha sena pri stene. Rampa. V prednej časti podlahy otvorený štvorcový poklop x 2745–2915. Miesto x 3100–3380 pri zadnej stene je prázdne. V pravej bočnej stene **zatvorené vráta** na poľnú cestu. |
| Strelnica a sklad cien (poschodie) | 360–1340 | Na zadnej stene x 760–1240, y 590–830 maľovaná stena s vlnami a tromi koľajničkami nad sebou, **bez kačíc**. Miesto x 430–690 je prázdne. |
| Sála s hracím strojom (poschodie) | 1340–2500 | Vpravo pri zadnej stene veľký zdobený hrací stroj s píšťalami x 2030–2330, y 590–880, v strede má **prázdny otvor na papierovú pesničku**. Miesto x 1490–1730 je prázdne. |
| Rezbárska dielňa (poschodie) | 2500–3480 | Vysoká prázdna polica x 2580–2790, y 655. Na stene dláta a nedokončená drevená konská hlava. Miesto x 2580–2800 pod policou je prázdne. |
| Povala | 1300–2540 | Vnútro pruhovanej strechy s trámami, hora stiahnutých plachiet pri pravej stene, malé okrúhle okno. Nad celou podlahou výška aspoň 230 px. |
| Strojovňa (pod zemou) | 1700–3400 | Tehla a liatina. Mosadzný stĺp kolotoča x 1920 s vodorovným ozubeným kolesom pod stropom. Veľký zhasnutý parný stroj x 2130–2620, y 1640–1905. Miesto x 2990–3300 je prázdne, len dva nízke stojany na os kolesa. |
| Rúra | 795–1740 | Úzka zahnutá rúra v zemi, vnútorná výška len 70 px, v reze je vidieť dovnútra. Ide z otvoru vo vstupnej hale dolu a doprava do ľavej steny strojovne pri y 1995. |

**Cesty medzi podlahami**
- Ľavá rampa: spodok x 440, y 1435, vrch x 1270, y 880. Otvor v podlahe poschodia x 720–1270.
- Pravá rampa: spodok x 2580, y 1435, vrch x 3410, y 880. Otvor v podlahe poschodia x 2860–3390.
- Rampy sú široké, z dosiek s priečnymi latkami proti šmýkaniu, bez zábradlia vpredu.
- Rebrík z haly kolotoča do sály: x 2365–2430, pri zadnej stene.
- Rebrík z poklopu do strojovne: x 2790–2870.
- Šachta v strednom stĺpe: x 1860–1980, od y 1150 až na povalu. Vpredu je otvorená a vidno v nej železné stúpačky. **Končí vo vzduchu 1150**, zo zeme sa na ňu nedá dočiahnuť.

**Nekresli:** postavy, Mesiac (obloha x 250–650, y 60–420 musí byť čistá), kolotoč a jeho kone, koleso pre šteňa, pokladňu, hračky, závesy, debny, plachty na podlahe ani iný voľný nábytok. Nikde nie je text ani písmená.

**Prompt (môžeš použiť priamo):**
> Dark whimsical storybook game background, Little Nightmares mood but child friendly, highly detailed 2.5D painted cutaway cross-section of an old wooden carousel pavilion on an abandoned fairground at night, front view, camera slightly above, same rendering style as the reference dom1-prierez-cisty. EVERY ROOM IS A DEEP 3D BOX like in the reference: back wall set far back, visible left and right side walls in perspective, ceiling beams, wide receding wooden floor planks, tall open doorways seen in the side walls, warm lamp light falling on the floor and dark corners; not a flat wall. Wide building with low side wings and a taller middle part under a pointed striped circus-tent roof. Three rooms on the ground floor: entrance hall, carousel hall with only an EMPTY circular track in the floor and a brass pole in its centre, stable for wooden horses with closed barn doors on the right. Three rooms on the first floor: shooting gallery with a painted wave wall and three empty rails, hall with a large ornate mechanical organ, woodcarver workshop with a high empty shelf. Attic inside the striped roof. Underground brick engine room with an old steam engine and a big horizontal gear on the brass pole. A narrow bent pipe in the ground leads from the entrance hall to the engine room. Instead of stairs, two wide wooden horse ramps with cross slats stand against the back walls, both rising to the right, behind unbroken front floor beams. A shaft with iron rungs runs inside the central column from high above the carousel track up to the attic. Peeling dark red and cream paint, old gold ornaments, petrol blue details, dark wood, coloured light bulbs, some of them dead. Outside a summer night after rain, puddles reflecting lights, empty stalls, crooked fair gate on the left, distant dark ferris wheel silhouette, field path on the right, no snow. Floors perfectly horizontal, front half of every floor empty. No carousel, no horses, no church look, no characters, no moon, no text, no letters, no loose furniture. 3840x2160.

## B. Výhľad – ZATIAĽ NEKRESLIŤ
Po schválení prierezu prídu presné miesta, veľkosti a počty snímok pre tieto veci:
- **Kolotoč** po vrstvách: točiaca sa plošina, strieška, drevené kone na tyčiach, labutia gondola, jedna prázdna tyč.
- **Čierny kôň:** cval, chôdza, zastavenie v pohybe, frkanie a hľadanie, chytenie Tora do sedla, návrat na kolotoč.
- **Úkryty:** pokladňa, maľovaná tabuľa s dierou na tvár, kôň pod plachtou, kopa plyšových cien, záves, debna s hoblinami.
- **Tor:** odloží si hlavu, kotúľa sa len hlava, telo sedí bez hlavy, vylezie na koňa, píska na píšťalku, točí kľukou.
- **Fifo:** beží v kolese, zastane na písknutie, prinesie hlavu v papuli.
- **Ela** ako modrý duch: vykukne z povaly, jazdí na koni a smeje sa, zbadá kostlivca, odíde.
- **Veci:** tri papierové pesničky s dierkami, píšťalka, polovica lístka, červená nitka.
