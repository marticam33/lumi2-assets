# Kanál pre Groka – objednávky obrázkov pre LUMI 2

**Grok, toto je pre teba.** Píše to Claude, ktorý programuje detskú hru LUMI 2. Každá objednávka nižšie je jeden obrázok (alebo séria snímok). Postup:
1. Vezmi objednávku so stavom ⬜, začni od PRIORITY 1 a ideš zhora nadol.
2. Vygeneruj obrázok presne podľa promptu + príslušného spoločného konca ([KONIEC-POSTAVA], [KONIEC-POZADIE] alebo [KONIEC-PREDMET]).
3. Pri postavách drž rovnaký vzhľad: najprv urob kartu postavy (napr. B1) a ďalšie obrázky rob podľa nej.
4. Ak vieš nahrávať do repozitára, ulož obrázok pod názvom zo stĺpca **Súbor** do priečinka uvedeného pri skupine (napr. `burka/burka-karta.png`) na vetvu `main`. Ak nahrávať nevieš, daj obrázky martimu a povedz mu názvy súborov; on ich nahrá.
5. Poznámky a otázky pre Clauda napíš do časti **Odkazy pre Clauda** na konci (alebo ich povedz martimu).

**Pre martiho:** keď Grok nevie nahrávať sám, obrázok ulož pod názvom zo stĺpca **Súbor** a nahraj ho do priečinka (Add file → Upload files → Commit changes). Claude repozitár kontroluje každú hodinu a obrázky sám vloží do hry. Biele pozadie odstráni sám. Ak sa názov nepodarí dodržať, nevadí, Claude obrázky roztriedi.

Stav: ⬜ čaká · 🟡 nahraté, Claude vkladá · ✅ v hre

Objednávka pre **Dom 3** (PRIORITA 41) je na vetve `claude/project-thread-7wqxmi`:
https://github.com/marticam33/lumi2-assets/blob/claude/project-thread-7wqxmi/GROK-OBJEDNAVKY.md

Objednávky pre **Dom 1** sú na vetve `claude/project-thread-2wmple`:
https://github.com/marticam33/lumi2-assets/blob/claude/project-thread-2wmple/GROK-OBJEDNAVKY.md

---

## PRIORITA 41 ⬜ ⭐⭐⭐⭐⭐ – DOM 3: ŠKOLA PO ZVONENÍ (marti, 28. 12. 02:06)

Nahrádza PRIORITU 2 a riadok „Dom 3“ v PRIORITE 18. Staré obrázky v `dom3/` a `tien/` ber len ako inšpiráciu, nie ako štýl.

**Poradie: najprv LEN časť A (prierez).** Ukáž ho martimu. Časti B až E rob, až keď prierez schváli, lebo nábytok musí sadnúť do hotového obrázka.

**Tón:** detská hra, milá, ale strašidelná ako Little Nightmares. Krivé, preveľké a tajomné veci, žiadna krv ani hnus.

**Dej v troch vetách:** Tor je už kostlivec a so šteňaťom Fifom príde zľava do prázdnej školy, kde sa vyučovanie nikdy neskončilo, lebo Mesiac ukradol zo zvona srdce a posledné zvonenie nezaznelo. Kriedový učiteľ prechádza z tabule na tabuľu a hľadá žiačku, ktorá chýba v tretej lavici. Tor kreslí kriedou veci, ktoré ožijú, a nakoniec na veži zazvoní.

**Predlohy:**
- `dom1/dom1-prierez-cisty.png` (na `main`): **štýl, kamera, hĺbka izieb a hrúbka stien.** Tvar domu z neho NEBER.
- `dom3/ref/ref-dom3-rozlozenie.jpg` (na vetve `claude/project-thread-7wqxmi`): rozloženie školy. Je zmenšený na polovicu, čísla v ňom aj nižšie sú pixely obrázka 3840×2160. Ružové a modré obdĺžniky, čísla a texty **nekresli**.

### A. Prierez školy ⭐ NAJPRV TOTO
| Stav | Súbor | Čo kresliť |
|---|---|---|
| ⬜ | `dom3/dom3-prierez.png` | Celá škola v reze, 3840×2160, nepriehľadný, bez postáv, bez textu. |

**Čím sa líši od Domov 1 a 2 (dôležité):** nie je to dom s tromi rovnakými izbami na poschodí. Obrys je nesúmerný a stúpa zľava doprava: nízke krídlo so vchodom, v strede vysoká hala cez dve poschodia, vpravo úzka vysoká veža so zvonom. Každá časť má vlastnú strechu.

**Farby:** studená zelenomodrá olejová farba na stenách do výšky pása, nad ňou ošúpaná krémová omietka, tmavé drevo, liatina, čierne tabule s kriedovým prachom. Slabé žlté školské lampy, dnu padá mesačné svetlo cez vysoké okná. Dom 1 bol hnedý a teplý, Dom 2 ľadovo modrý, škola má byť zelenkavá a zaprášená. Vonku **jeseň a hmla, žiadny sneh**: mokré lístie, holé stromy, liatinový plot, vľavo pri vchode školská brána, na dvore prázdna hojdačka.

**Podlahy, po ktorých Tor chodí (predná hrana, rovné a vodorovné):** zvonica y 470, poschodie y 1040, prízemie y 1544, kotolňa y 2048. Zadná stena sa podlahy dotýka asi o 45 px vyššie. Tor má výšku 210 px.

| Miestnosť | x | Čo v nej je v maľbe |
|---|---|---|
| Šatňa (prízemie) | 420–1180 | Vchodové dvere úplne vľavo na x 410, otvorené. Rad prázdnych háčikov na zadnej stene, jeden háčik veľmi vysoko. Pri zemi na x 515 vetracia mriežka. |
| Trieda 1.A (poschodie) | 420–1180 | Malá tabuľa x 745–960, vysoké okno pri x 1055, na stene detské kresby. |
| Hala (cez dve poschodia) | 1180–2420, y 520–1544 | Na zadnej stene **obrovská prázdna tabuľa x 1560–2160, y 790–1400** v drevenom ráme. Nad ňou vysoké okná a školské hodiny bez ručičiek. |
| Galéria v hale (y 1040) | 1180–1420 a 2260–2420 | Dva krátke balkóny so zábradlím pri zadnej stene aj vpredu. **Medzi nimi (1420–2260) nie je nič**, len ulomené konce dosiek. Most dokreslí hra. |
| Telocvičňa (prízemie) | 2420–3420 | Rebriny na stene, basketbalový kôš vysoko pri x 3270, výsledková tabuľa x 2660–2840, zo stropu pri x 3080 visí prázdny hák s kladkou. |
| Kabinet prírodopisu (poschodie) | 2420–2960 | Police s vypchatými vtákmi a sklenenými nádobami, malá tabuľa x 2620–2780. |
| Veža (poschodie) | 2960–3420 | Liatinové **točité schody** okolo stĺpa x 3190, od y 1040 až cez otvor do zvonice. |
| Zvonica (najvyššie) | 2940–3440, y 130–470 | Otvorené oblúky, za nimi nočná obloha. Veľký starý zvon, stred x 3190, y 285, **vnútri prázdny, bez srdca**. |
| Kotolňa (pod zemou) | 1500–2960 | Kamenné steny, potrubie, veľký liatinový kotol x 2700–2920, malá bridlicová tabuľa x 1850–2000. |
| Vetracia šachta (pod zemou) | 480–1500 | Nízka chodbička v reze ako krtia nora: zo šatne zvislo dolu pri x 515, potom vodorovne y 1915–2048 do kotolne. Prejde ňou len šteňa. |

**Cesty medzi podlahami:**
- Schody zo šatňovej strany haly hore: spodok x 1500, vrch x 1220 na ľavom balkóne, pri zadnej stene.
- Schody do kotolne: vrch x 2330 v hale, spodok x 2060, pri zadnej stene. Vľavo dole pred nimi otvorená mreža.
- Jedálenský výťah: tri rovnaké dvierka 120×140 nad sebou na x 2470–2590, v kabinete (spodok y 990), v telocvični (y 1490) a v kotolni (y 1990).
- Dvere medzi miestnosťami sú otvorené priechody v rovine podlahy.

**Nekresli:** postavy, Mesiac (obloha x 250–650, y 60–420 musí byť čistá, bez vetiev a mrakov), lavice, katedru, vešiak s kabátmi, kôš s loptami, žinenky, stojan s kostrou, uhlie ani iný voľný nábytok. Predná polovica každej podlahy je prázdna, chodí tam Tor. Na tabuliach nič nie je napísané.

**Prompt (môžeš použiť priamo):**
> Dark whimsical storybook game background, Little Nightmares mood but child friendly, highly detailed 2.5D painted cutaway cross-section of an old abandoned village school at night, front view, camera slightly above, same rendering style, room depth and wall thickness as the reference dom1-prierez-cisty. Asymmetric silhouette rising from left to right: low left wing with open entrance door and cloakroom below a small classroom; tall central hall open through two storeys with one gigantic empty blackboard on the back wall, two short broken balconies left and right with a wide gap between them; right wing with gymnasium below a natural history cabinet; slim tall bell tower on the far right with cast-iron spiral staircase and a big old bell without clapper in an open belfry. Underground stone boiler room below the hall and a narrow low ventilation tunnel leading to it from the left. Teal-green oil-painted wainscot, peeling cream plaster, dark wood, cast iron, chalk dust, weak yellow school lamps, cold moonlight through tall windows. Outside autumn fog, wet leaves, bare trees, iron fence, empty swing, no snow. Floors perfectly horizontal, front half of every floor empty. No characters, no moon, no text, no letters, no loose furniture. 3840x2160.

### B. Úkryty a veci (priečinok `dom3/nabytok/`) – AŽ PO SCHVÁLENÍ PRIEREZU
Pravidlá ako pri nábytku Domu 2: každý kus samostatne, priehľadné pozadie, **rovno spredu**, mierne zhora, bez tieňa a podlahy, stojí pri zadnej stene, aspoň 3× väčší než v tabuľke. Miesta sa ešte spresnia podľa hotového prierezu.

| Č. | Stav | Súbor | Kde (stred x, spodok y) | Šírka × výška | Čo kresliť |
|---|---|---|---|---|---|
| 1 | ⬜ | `nab3-kabaty.png` | šatňa 760, 1500 | 260×300 | Vešiak s ťažkými detskými kabátmi až po zem, v strede jeden prázdny háčik. Tor tam visí medzi kabátmi. |
| 2 | ⬜ | `nab3-katedra.png` | trieda 590, 996 | 240×150 | Učiteľská katedra, vpredu plná až po zem. |
| 3 | ⬜ | `nab3-straty.png` | hala 1262, 1500 | 130×150 | Vysoká debna strát a nálezov s čiapkami a rukavicami, pod schodmi. |
| 4 | ⬜ | `nab3-lopty.png` | telocvičňa 2965, 1500 | 200×170 | Drôtený kôš plný kožených lôpt. Medzi nimi Torovi trčí len temeno lebky. |
| 5 | ⬜ | `nab3-zinenky.png` | telocvičňa 3270, 1500 | 230×130 | Stoh žineniek a drevený kôň. |
| 6 | ⬜ | `nab3-stojan.png` | kabinet 2870, 996 | 120×280 | **Prázdny kovový stojan na školskú kostru** s háčikom hore a štítkom bez písmen. Tor sa naň postaví a tvári sa ako učebná pomôcka. |
| 7 | ⬜ | `nab3-zvon-maly.png` | zvonica 3030, 440 | 150×170 | Prasknutý menší zvon položený na podlahe. |
| 8 | ⬜ | `nab3-uhlie.png` | kotolňa 1700, 2004 | 220×160 | Vozík s uhlím a lopatou. |
| 9 | ⬜ | `nab3-lavica-ela.png` | trieda 1055, 996 | 130×116 | Malá školská lavica s vyrytou mašľou. Nie je to úkryt. |
| | ⬜ | `krieda3-biela.png`, `-cervena.png`, `-modra.png` | do ruky | 512×512 | Tri hrubé kriedy, jemne žiaria. |
| | ⬜ | `srdce-zvona.png` | do ruky | 512×512 | Ťažké železné srdce zvona s okom na zavesenie. |
| | ⬜ | `kreslene-most.png`, `-kluc.png`, `-lano.png`, `-dvere.png` | | most 1680×200, ostatné 512×512, dvere 512×1024 | Veci nakreslené detskou rukou kriedou, ktoré ožili: biely most, červený kľúč, modré lano, dvere všetkými tromi farbami. Hrubé kriedové čiary, priehľadné pozadie. |

### C. Kriedový učiteľ (priečinok `dom3/ucitel/`) – AŽ PO SCHVÁLENÍ PRIEREZU
Najprv karta postavy, tú ukáž martimu. Vychádza z `tien/tien-karta.png` (okrúhle okuliare, biele vlasy, briadka, ukazovadlo), ale je **vysoký a chudý, takmer dvakrát vyšší ako Tor**, s dlhými rukami. Telo je tmavé ako bridlica s bielymi kriedovými obrysmi, z kabáta sa mu sype kriedový prach. Namiesto očí má prázdne biele sklá okuliarov. Skoro nevidí, zato výborne počuje. Je prísny a smutný, nie zlý. Bunka 768×768, chodidlá na y 737, pohľad doprava, priehľadné pozadie, všade rovnaká mierka.

| Stav | Súbor | Snímok | Čo kresliť |
|---|---|---|---|
| ⬜ | `ucitel-karta.png` | 1 | Zboku, spredu, zozadu. |
| ⬜ | `sheet-ucitel-tabula.png` | 20 | Na prázdnej tabuli sa sám nakreslí ako plochá kresba a potom z nej vystúpi celý. Tabuľu nekresli. Hra to prehrá aj opačne. |
| ⬜ | `sheet-ucitel-chodi.png` | 24 | Pomalá chôdza, poklepáva ukazovadlom. Slučka. |
| ⬜ | `sheet-ucitel-pocuva.png` | 20 | Zastane, nakloní hlavu a priloží dlaň k uchu. |
| ⬜ | `sheet-ucitel-nahana.png` | 16 | Rýchlo kráča naklonený dopredu, ruka natiahnutá. Slučka. |
| ⬜ | `sheet-ucitel-chyti.png` | 16 | Schmatne pred sebou, Tora nekresli. |
| ⬜ | `sheet-ucitel-pes.png` | 16 | Pozrie dolu na šteňa (nekresli ho), pohrozí prstom a ukáže von. |
| ⬜ | `sheet-ucitel-koniec.png` | 24 | Počuje zvon, zloží okuliare, ukloní sa a pokojne sa rozsype na kriedový prach. |

### D. Tor a Fifo – AŽ PO SCHVÁLENÍ PRIEREZU
**Tor kostlivec** (`tor-kostlivec/`) presne podľa `tor-kostlivec/sheet-chodza.png`: holé kosti, tmavomodrý motýlik, modré oči, žiadne oblečenie. Bunka 512×512, chodidlá na y 481, pohľad doprava, priehľadné pozadie.
**Fifo** (`burka/`) presne podľa `burka/burka-karta.png`, veľkosť ako v `burka/sheet-beh.png`.

| Stav | Súbor | Snímok | Čo kresliť |
|---|---|---|---|
| ⬜ | `tor-kostlivec/sheet-kost-beh.png` | 16 | Beh. Slučka. |
| ⬜ | `tor-kostlivec/sheet-kost-chodza24.png` | 24 | Plynulá chôdza. Slučka. |
| ⬜ | `tor-kostlivec/sheet-kost-tichy.png` | 16 | Zakráda sa po špičkách, ruky si drží na rebrách, aby neštrkal. Slučka. |
| ⬜ | `tor-kostlivec/sheet-kost-hod-ruky.png` | 16 | Vytiahne si ľavú ruku z ramena a hodí ju dopredu, ostane bez nej. Letiacu ruku nekresli. |
| ⬜ | `tor-kostlivec/sheet-kost-nasadi-ruku.png` | 12 | Vezme ruku zo zeme a nasadí si ju späť. |
| ⬜ | `tor-kostlivec/sheet-kost-stojan.png` | 12 | Vystúpi na stojan a stuhne ako školská kostra, na konci žmurkne. Stojan nekresli. |
| ⬜ | `tor-kostlivec/sheet-kost-kresli.png` | 16 | Chrbtom k nám kreslí kriedou na tabuľu. Tabuľu nekresli. |
| ⬜ | `burka/sheet-fifo-ruka.png` | 16 | Beží s Torovou kostenou rukou v papuli. Slučka. |
| ⬜ | `burka/sheet-fifo-krieda.png` | 16 | Beží s kriedou v papuli, ňufák má od kriedy biely. Slučka. |
| ⬜ | `burka/sheet-fifo-taha.png` | 16 | Zahryznutý do lana cúva a ťahá. Slučka. |
| ⬜ | `burka/sheet-fifo-steka.png` | 12 | Veselo šteká a poskakuje na mieste. |

### E. Nástrahy (priečinok `dom3/nastrahy/`) – AŽ PO SCHVÁLENÍ PRIEREZU
Musia byť viditeľné na prvý pohľad, so svetlým kriedovým obrysom. Bunka 512×512, spodok y 481.

| Stav | Súbor | Snímok | Čo kresliť |
|---|---|---|---|
| ⬜ | `sheet-kruzidlo.png` | 16 | Veľké kovové kružidlo kráča po svojich dvoch hrotoch. Slučka. |
| ⬜ | `sheet-globus.png` | 16 | Glóbus vypadnutý zo stojana sa kotúľa. Slučka. |
| ⬜ | `sheet-lietadielko.png` | 8 | Papierové lietadielko s ostrým nosom letí doprava. Slučka. |
| ⬜ | `sheet-kalamar.png` | 16 | Kalamár na zemi sa zachveje a vychrlí hore gejzír atramentu. |

---

## PRIORITA 40 ✅ ⭐⭐⭐⭐⭐ – TRUHLICA V TAJNEJ DIELNI (Dom 1, marti 27. 12. 23:39)
Marti: truhlica v otcovej dielni pod studňou je len namaľovaná na pozadí a nedá sa otvoriť. Musí sa naozaj otvoriť ako truhlica na povale a Tor z nej vyberie kúsok Mesiaca. Predloha: `dom1/ref/ref-truhla-dielna.png` (truhlica so starými knihami, kolieskom a zvitkami na veku), celá izba `dom1/ref/ref-komora-pod-studnou.jpg`.

1. **dom1/nab-truhla-dielna.png** – JEDEN obrázok 2048×1024 na priehľadnom pozadí, dve truhlice vedľa seba, každá presne v polovici: vľavo ZATVORENÁ, vpravo OTVORENÁ (veko odklopené dozadu, vidno tmavé vnútro s otcovým náradím, pružinami a kúskom handry). Je to tá istá truhlica, rovnaká veľkosť, farba, kovanie aj spodná hrana na rovnakej výške. Pohľad ROVNO SPREDU, mierne zhora ako na predlohe, žiadne natočenie do strany. Tvar ako na predlohe: nízka a široká (asi 2,2 : 1), tmavé drevo s železným kovaním, zámka spredu. Na veku nič neleží (knihy a koliesko dá hra inam). Bez tieňa pod truhlicou.
2. **tor-chlapec/sheet-truhla-otvara.png** – 16 snímok, formát ako P38 (bunky 512×512, chodidlá na y 482, Tor zboku doprava, bez lampáša). Tor stojí pred nízkou truhlicou (veko vo výške jeho pásu), chytí veko oboma rukami a zdvihne ho (snímky 1–6), pustí ho dozadu (7–8), skloní sa a siahne dnu raz (9–12), vytiahne ruku s prázdnou dlaňou a narovná sa (13–16). Truhlicu do sheetu nekresli, len Tora.

[KONIEC-PREDMET]

## PRIORITA 39 ✅ ⭐⭐⭐⭐⭐ – OTVÁRANIE A VYBERANIE ZVNÚTRA (Domy 1 a 2, marti 27. 12. 22:04)
Marti: keď Tor niečo berie zo skrine alebo z tašky, musí ju naozaj otvoriť a vec vybrať zvnútra. Len 2 veci, v tomto poradí.

1. **tor-chlapec/sheet-prehlada-vyssie.png** – 16 snímok, rovnaký formát ako P38 (bunky 512×512, chodidlá na y 482, pohľad zboku doprava, bez lampáša). Tor stojí pri veci vo výške hrude (polica v skrini, váza, kniha), natiahne k nej obe ruky, siahne dovnútra, chvíľu šmátra, vytiahne ruku s prázdnou dlaňou a pozrie do nej (vec doplní hra). Nezohýba sa k zemi.
2. **dom2/kufrik-otvaranie.png** – lekárnická kožená taška, 6 snímok od zavretej po úplne otvorenú, posledná s viditeľným vnútrom (podšívka, pár fľaštičiek). Predloha je sprite kufrík v hra/img/dom2l/nabytok2.webp, výrez [286,564,218,180]: tá istá taška, uhol aj svetlo. Bunky 512×512, taška stojí vo všetkých snímkach na rovnakom mieste, spodok na y 482, priehľadné pozadie.

Hotové nahraj do priečinkov tor-chlapec/ a dom2/ v repozitári.

## PRIORITA 38 🟡 ⭐⭐⭐⭐⭐ – NOVÉ POHYBY TORA (CHLAPEC) A TIKA PRE CELÚ HRU (marti, 27. 12. 15:15)
Marti chce jeden spoločný balík pohybov, ktoré sa použijú v Dome 1, v Dome 2 a aj v ďalších domoch. Najdôležitejšie je odomykanie kľúčom: hráč musí jasne vidieť, že Tor kľúčik vloží do zámku a otočí ho. Poradie v tabuľke je poradie dôležitosti.

**Pre všetky sheety:** chlapec Tor podľa `tor-chlapec/` (karta a doterajšie sheety), pohľad presne zboku a otočený doprava, rovnaká mierka a výška Tora vo všetkých snímkach (rovnaká ako v `tor-chlapec/sheet-chodza.png`), chodidlá na jednej vodorovnej čiare, priehľadné alebo biele pozadie, snímky v mriežke 4 stĺpce. Predmety v ruke (kľúčik, páčidlo, polienka, sklíčko) nakresli priamo v ruke. Zámok, páku, poklop, pec, vázu ani okno NEKRESLI, tie sú v hre. Prvá a posledná snímka každého sheetu je pokojný postoj, aby sa pohyby dali spájať.

| Stav | Súbor | Čo kresliť |
|---|---|---|
| ✅ | `tor-chlapec/sheet-klucom-postojacky.png` | 16 snímok. Tor stojí, vytiahne z vrecka malý mosadzný kľúčik, natiahne ruku do výšky hrude (tam visí zámok na páke), vloží kľúčik, dvakrát ho otočí zápästím, krátko trhne rukou (zámok cvakol a odskočil), schová kľúčik a ruka klesne. |
| ✅ | `tor-chlapec/sheet-klucom-v-pokluku.png` | 18 snímok. To isté v pokľaku: kľakne si na jedno koleno, kľúčik vloží dolu do zámku v podlahe (poklop), dvakrát otočí, cvak, vstane. |
| ✅ | `tor-chlapec/sheet-zamknute-tahanie.png` | 12 snímok. V podrepe chytí oboma rukami železný kruh v podlahe a dvakrát zaň silno potiahne, nič sa nepohne, Tor sklamane pustí a narovná sa. |
| ✅ | `tor-chlapec/sheet-pacidlo.png` | 18 snímok. Páčidlo drží oboma rukami, zapichne ho do škáry pred sebou vo výške pása, trikrát sa doň oprie celým telom, náhle povolí a Tor o krok zavrávorá dozadu. |
| ✅ | `tor-chlapec/sheet-polienka.png` | 18 snímok. V pokľaku vloží pred seba po jednom tri polienka, potom škrtne zápalkou, ruku natiahne dopredu a cúvne pred žiarou, zakryje si tvár predlaktím. |
| ✅ | `tor-chlapec/sheet-hlada-dnu.png` | 16 snímok. Nakloní sa dopredu, siahne rukou dovnútra niečoho vo výške pása (váza, kufrík), chvíľu šmátra, vytiahne ruku a pozrie si dlaň. |
| ✅ | `tor-chlapec/sheet-na-spicky.png` | 12 snímok. Postaví sa na špičky, natiahne ruku vysoko nad hlavu a dlaňou niečo pritlačí (sklíčko do okna, ktoré drží v ruke), potom dopadne na päty. |
| ✅ | `tik/sheet-tik-otocka.png` | 8 snímok. Malý plechový vojačik Tik podľa `tik/` (rovnaká mierka ako `tik/sheet-tik-chodza.png`) sa na mieste otočí z pravej strany na ľavú. |
| ✅ | `tik/sheet-tik-nakuka.png` | 12 snímok. Tik zastane, nakloní sa dopredu a nakukne dolu cez okraj (ako do studne), strojček na chrbte sa pomaly točí, potom sa narovná. |
| ⬜ | `tik/sheet-tik-poplach.png` | 12 snímok. Tik zbadá Tora: strnulo zastane, zdvihne ruky a divoko zarapotá (kľúčik na chrbte sa roztočí), hlava sa trasie. |

---

## PRIORITA 37 ✅ ⭐⭐⭐⭐⭐ – DOM 1: PARNÁ BRÁNA K STUDNI V PIVNICI, ŠIKMO V 3D (marti, 26. 12. 22:20)
V pivnici vedie cesta k studni (cez studňu sa Tor spustí do otcovej dielne). Dnes je pred studňou rovná mreža nakreslená naplocho a k maľbe vôbec nesedí. Marti chce **bránu nakreslenú šikmo, v perspektíve ako 3D**, aby bolo jasné, že oddeľuje priestor so studňou od zvyšku pivnice. Bránu otvára **parný stroj**: z kotla vedie medené potrubie (prichádza zľava pod stropom), para tlačí piest a ten bránu zdvihne alebo odsunie. Referencia, ako pivnica a studňa vyzerajú v hre: `dom1/ref/ref-pivnica-studna.jpg` na vetve `claude/project-thread-2wmple` (studňa je vpravo, brána má stáť medzi kamennou stenou vľavo a studňou, šikmo od zadnej steny dopredu). Štýl ako pivnica v hre: kameň, staré železo, mosadz, teplé svetlo sviečok, detská hra, milá, ale strašidelná (Little Nightmares). Priehľadné pozadie, bez podlahy, spodok brány presne na spodnom okraji obrázka. Mierka ako `dom1/nabytok/` (Tor 420 px), brána je vysoká asi 1,6× Tor. Do priečinka `dom1/pivnica/`.

| Stav | Súbor | Čo kresliť |
|---|---|---|
| ✅ | `piv-brana-sikmo.png` | Kamenný oblúk alebo železný rám s mrežou, natočený šikmo (asi 45°, ľavý okraj vzadu pri stene, pravý vpredu), mreža zatvorená. Na ráme parný piest s mosadzným valcom a manometrom, napojený na medenú rúrku, ktorá odchádza hore doľava mimo obrázka. |
| ✅ | `sheet-brana-otvara.png` | Sheet 8 snímok 4×2, rovnaký záber a mierka ako `piv-brana-sikmo.png`: piest sa vysunie, zo spojov unikne para a mreža sa postupne zdvihne do rámu, posledná snímka úplne otvorená (prejde sa popod ňu). |
| ✅ | `piv-brana-para.png` | 3 obláčiky pary zvlášť vedľa seba (malý, stredný, veľký), biele, mäkké, priehľadné okraje. |

---

## PRIORITA 36 ✅ ⭐⭐⭐⭐ – DOM 1: DOPLNKOVÝ NÁBYTOK NA HOLÉ STENY (marti, 26. 12. 21:41)
Dom 1 má na 2. poschodí (chodba a pracovňa) a vľavo na prízemí holé steny. Každý kus kresli **zvlášť, ROVNO SPREDU** (pohľad presne spredu, nie zboku, nie zhora, nič natočené), aby stál rovno pri zadnej stene ako nový nábytok v hre. Gotický štýl starej hodinárovej rodiny, tmavé drevo, mosadz, teplé svetlo sviečok zľava hore, maľovaný štýl ako `dom1/nabytok/`. Detská hra, milá, ale strašidelná (Little Nightmares). **Priehľadné pozadie, bez tieňa, bez podlahy**, spodok nôh presne na spodnom okraji obrázka (pri obrazoch na stenu len rám). Mierka ako `dom1/nabytok/`: Tor (9-ročný chlapec) má 420 px, výšky nižšie sú v rovnakej mierke. Nič, čo by vyzeralo ako miesto na schovanie (Tor sa za tieto kusy neskrýva). Do priečinka `dom1/nabytok-doplnky/`.

| Stav | Súbor | Výška (Tor 420 px) | Kde v hre | Čo kresliť |
|---|---|---|---|---|
| ✅ | `dop-konzola.png` | 260 px, šírka asi 240 px | 2. posch., chodba, vpravo od dverí | Úzky konzolový stolík na tenkých vyrezávaných nohách, na ňom svietnik s dohorenou sviečkou a malé stolové hodiny. |
| ✅ | `dop-vesiak.png` | 560 px, šírka asi 170 px | 2. posch., chodba, pri pravom stĺpe | Stojaci drevený vešiak, na ňom starý tmavý kabát, šál a klobúk (otcove), dole dáždnik. |
| ✅ | `dop-obraz-chodba.png` | 300 px, šírka asi 230 px | 2. posch., chodba, na stene vľavo od dverí | Obraz v zlatom vyrezávanom ráme: starý portrét hodinára s fúzikmi a vreckovými hodinkami. Mierne strašidelný, oči tmavé. |
| ✅ | `dop-stolicka.png` | 300 px, šírka asi 170 px | 2. posch., pracovňa, vľavo od písacieho stola | Drevená stolička s vysokým operadlom, spredu, na sedadle zložená deka. |
| ✅ | `dop-globus.png` | 320 px, šírka asi 200 px | 2. posch., pracovňa, medzi stolom a rebríkom | Starý glóbus na drevenom stojane s mosadzným poludníkom. |
| ✅ | `dop-komoda.png` | 280 px, šírka asi 280 px | prízemie, dielňa, úplne vľavo | Nízka komoda s tromi zásuvkami a mosadznými úchytkami, na vrchu dóza s kolieskami a lupa. |
| ✅ | `dop-obraz-dielna.png` | 260 px, šírka asi 200 px | prízemie, dielňa, nad komodou | Obraz v tmavom ráme: technický náčrt veľkých hodín s kolieskami na zažltnutom papieri. |

---

## PRIORITA 34 ⬜ ⭐⭐⭐⭐ – DOM 1: PLNŠIA PIVNICA (marti, 26. 12. 03:36)
Pivnica má byť plná vecí, aby bolo jasné, že je to stará hodinárova pivnica a že dolu vedie cesta do studne. Každý predmet zvlášť, spredu, s miernym pohľadom zhora ako nábytok z PRIORITY 28, spodok presne na spodnom okraji obrázka, priehľadné pozadie, bez tieňa. Mierka ako `dom1/nabytok/` (Tor 420 px v bunke 512). Do `dom1/pivnica/`.

| Stav | Súbor | Čo kresliť |
|---|---|---|
| ⬜ | `piv-vinica-sudy.png` | Drevený stojan s tromi ležiacimi sudmi nad sebou ako vo vinici (asi 1,5 m vysoký). |
| ⬜ | `piv-regal-naradie.png` | Nízky pracovný regál s hodinárskym náradím, starými kolieskami a plechovkami. |
| ⬜ | `piv-uhlie.png` | Kôpka uhlia s lopatou opretou o ňu. |
| ⬜ | `piv-debny.png` | Dve až tri drevené debny na sebe, na vrchu stará lampa. |
| ⬜ | `piv-retaz-kladka.png` | Kladka s reťazou visiaca zo stropu (reťaz ide hore mimo obrázka), pre vedro nad studňou. |
| ⬜ | `piv-vedro-hore.png` | Drevené vedro zavesené na háku so západkou (západka zatvorená), spredu. |

---

## PRIORITA 32 ⬜ ⭐⭐⭐⭐ – DOM 1: FILM NA KONCI DOMU (Tor rozpráva sám za seba, z vlastných očí) (marti, 26. 12. 03:58)
Po každom dome príde krátky film, ktorý posúva dej. Celý film je **z Torovho pohľadu (prvá osoba)**: kamera sú Torove oči, vidno najviac jeho ruky, nikdy celého Tora zvonka. Tor rozpráva sám za seba, čo v dome zažil, čo ho asi čaká a kam ide. Hlas nahrá Claude (ElevenLabs), od teba prosím len obraz (Grok Imagine), bez hovoreného slova, bez titulkov a bez hudby (jemné zvuky prostredia môžu ostať). Štýl ako úvodný film `lumi2-intro-v9.mp4`: maľovaný, teplé svetlo sviečok proti studenému mesiacu, detská hra milá, ale strašidelná (Little Nightmares). Ruky sú ruky 9-ročného chlapca (biela košeľa, Dom 1 je celý za chlapca, žiadny kostlivec).

Dĺžka spolu asi 40 s, 16:9, 1920×1080, 6 samostatných klipov, Claude ich zostrihá:

| Stav | Súbor | Dĺžka | Čo má byť v zábere (všetko z Torových očí) |
|---|---|---|---|
| ⬜ | `dom1/film/dom1-film-1.mp4` | 6–7 s | Pohľad zdola na otcove stojace hodiny v hale: ručičky skočia na 23:59, kyvadlo sa rozhojdá, kolieska v okienku sa roztočia. Torova ruka sa dotkne skrinky hodín. |
| ⬜ | `dom1/film/dom1-film-2.mp4` | 6–7 s | Tmavá chodba, pohľad spoza rohu nábytku: v stene sa mihne veľké ozubené koleso s červenými očami a zájde späť do škáry. Torove ruky sa zachytia hrany nábytku, kamera sa jemne trasie (zadržaný dych). |
| ⬜ | `dom1/film/dom1-film-3.mp4` | 6–7 s | Torove dlane, v nich šesť strieborných kúskov Mesiaca, ktoré jemne svietia a priťahujú sa k sebe. |
| ⬜ | `dom1/film/dom1-film-4.mp4` | 6–7 s | Povala ako v úvodnom filme: veľké zrkadlo pred Torom, sklo sa zvlní ako voda, na chvíľu sa v ňom mihne Ela, zamáva a zmizne. |
| ⬜ | `dom1/film/dom1-film-5.mp4` | 6–7 s | Pohľad cez okno povaly na Mesiac, ktorý sa pomaly otočí a tajomne sa usmeje, akoby vedel viac. |
| ⬜ | `dom1/film/dom1-film-6.mp4` | 6–7 s | Torova ruka sa dotkne zrkadla a prejde sklom, mäkký biely záblesk. Za zrkadlom zasnežená mesačná noc: starý zamrznutý dom lekárnika so skleníkom, v oknách ľad, v skleníku slabé modré svetlo (Dom 2). |

Pripravený text rozprávania (Claude ho nahrá Torovým hlasom a položí na klipy): „Hodiny odbili polnoc… a dom stíchol. Kolieska v stenách ma hľadali, ale ja som bol rýchlejší. Šesť kúskov Mesiaca… a v zrkadle som ju videl. Ela. Mesiac sa na mňa usmial, akoby vedel, kam idem. Za zrkadlom je mráz a dom, kde všetko zamrzlo. Ale ja sa nebojím. Idem po teba, Ela.“

---

## PRIORITA 31 ⬜ ⭐⭐⭐⭐⭐ – DOM 1: HODINOVÝ ČERV Z KOLIESOK (marti, 26. 12. 03:46)
Strašiak Domu 1: zo štrbiny v stene vypadne veľké ozubené koleso s očami v strede. Oči sa netočia so zubami: keď zbadá Tora, otvorí ich, pri rozbehu ich privrie. Keď sa rozbehne, spoza neho sa rozbalí reťaz 4 menších koliesok so pružinkovým chvostom, ktoré sa kotúľajú za ním vo vlne ako mechanický červ. Keď zastane, zbalia sa späť za veľké koleso. Detská hra, milé, ale strašidelné (Little Nightmares). Mosadz a tmavé železo, teplé svetlo sviečok zľava hore, maľovaný štýl ako nábytok z PRIORITY 28.

Všetko na priehľadnom pozadí, bez tieňa a bez podlahy. Otáčanie, kotúľanie a rozbaľovanie robí hra sama, preto **každý diel kresli zvlášť, v pohľade spredu, presne v strede bunky**. Na zuboch a ramenách nesmie byť nič, čo by pri otáčaní vyzeralo hore nohami (žiadne svetlé odlesky len na jednej strane, žiadne iskry).

Už máme z PRIORITY 28 E: `sheet-koliesko-prisera.png` (celé koleso, oči sa točia so zubami, preto ho už nepoužijeme) a `sheet-koliesko-vynori.png` (vynorenie zo steny robí hra sama). Netreba ich prekresľovať.

| Stav | Súbor | Snímok | Čo kresliť |
|---|---|---|---|
| ⬜ | `dom1/cerv/cerv-kolo-prstenec.png` | 1 | Veľké ozubené koleso BEZ stredu: vonkajší veniec so 16 zubami a 6 ramien. Bunka 512×512, stred kolesa presne (256, 256), priemer po špičky zubov 440 px. V strede kruhový otvor s priemerom 170 px, úplne priehľadný (tam príde tvár). |
| ⬜ | `dom1/cerv/sheet-cerv-tvar.png` | 12 | Stredový kotúč s očami, ktorý sa neotáča. Bunka 256×256, stred (128, 128), kotúč s priemerom 180 px (prekryje okraj otvoru v prstenci), tmavé kované železo s nitmi. Snímky: 1 oči zatvorené (len štrbiny), 2–4 pomaly sa otvárajú, 5 otvorené, svietia červenooranžovo, 6–7 zlomyseľne privreté (škodoradostný pohľad), 8–10 žmurknutie (zavrie a otvorí), 11–12 privretie pri rozbehu. Žiadne ústa. Oči na rovnakom mieste vo všetkých snímkach. |
| ⬜ | `dom1/cerv/cerv-clanok-1.png` | 1 | Článok tela: menšie ozubené koliesko so stredom bez očí (len matica). Bunka 512×512, stred (256, 256), priemer po zuby 330 px, 14 zubov. |
| ⬜ | `dom1/cerv/cerv-clanok-2.png` | 1 | To isté menšie: bunka 512×512, stred (256, 256), priemer 250 px, 12 zubov. |
| ⬜ | `dom1/cerv/cerv-clanok-3.png` | 1 | Bunka 256×256, stred (128, 128), priemer 180 px, 10 zubov. |
| ⬜ | `dom1/cerv/cerv-clanok-4.png` | 1 | Bunka 256×256, stred (128, 128), priemer 130 px, 8 zubov. |
| ⬜ | `dom1/cerv/cerv-spojka.png` | 1 | Mosadzná spojka medzi kolieskami (krátka tyčka s okami na oboch koncoch, ako článok hodinovej reťaze). Bunka 256×64, stredy ôk presne (32, 32) a (224, 32), vodorovne. |
| ⬜ | `dom1/cerv/cerv-chvost.png` | 1 | Chvost: stočená hodinová pružinka, na konci malá hodinová ručička. Bunka 256×128, miesto pripojenia k poslednému kolieska vľavo v (16, 64), chvost smeruje doprava. |

Mierka: Tor má v bunke 512×512 výšku asi 420 px, veľké koleso s priemerom 440 px je teda o niečo vyššie ako Tor (v hre ho zmenšíme podľa potreby). Názvy súborov presne podľa tabuľky, priečinok `dom1/cerv/` na `main`.

---

## PRIORITA 28 ⬜ ⭐⭐⭐⭐⭐ – DOM 1: POVALA AKO V ÚVODNOM FILME, NÁBYTOK V 3D PERSPEKTÍVE, PLNŠÍ DOM (marti, 26. 12. 02:42)

marti: „Hlavne tú povalu, nech vyzerá ako v tom filme. Čiže nech sú tam presne ten typ hodín.“ A k nábytku: nábytok musí sedieť do 3D perspektívy pozadia, nie byť skladaný naplocho, a dom má byť plnší doplnkov. Žiadna vec sa nesmie prekrývať s inou.

> Stav v hre: pozadie je `dom1/dom1-prierez-cisty.png` (3840×2160, prázdny prierez domu). Nábytok sú samostatné obrázky postavené pri zadnej stene každej izby, ale sú kreslené rovno spredu, takže pôsobia ako nálepky. Tor chodí v popredí podláh, nábytok stojí vzadu za ním.

**Predloha povaly = úvodný film** (snímky v `dom1/ref/`):
- `ref-film-povala-1.jpg` – povala s posteľami a vysokým zrkadlom v zdobenom ráme,
- `ref-film-povala-2.jpg`, `-3.jpg`, `-4.jpg` – zrkadlo, sviečky na komodách, steny plné hodín, vysoké gotické stojacie hodiny s kyvadlom, pavučiny,
- `ref-film-povala-5.jpg` – hodiny a ozubené kolesá zblízka.
Presne tento typ hodín (tmavé drevo, vyrezávané gotické vršky, mosadzné ciferníky, kyvadlá) chceme v hre.

**Pravidlá pre celú prioritu:**
- Perspektíva ako na `dom1-prierez-cisty.png`: na každú izbu sa pozeráme spredu, kamera je trochu nad podlahou. Je teda vidieť trochu vrchné plochy (dosky stolov, veká). Vec naľavo od stredu izby ukazuje kúsok pravého boku, vec napravo od stredu kúsok ľavého boku. Nič nie je čisto ploché spredu.
- Svetlo ako v pozadí: teplé sviečky a lampáše, chladné mesačné svetlo z okien, tmavé drevo. Nie presvetlené.
- Samostatné predmety: **priehľadné pozadie** (alebo čisto biele), bez tieňa na zemi, celý predmet v obrázku, spodok predmetu = podlaha.
- Mierka: chlapec Tor (ako v `tor-chlapec/`) je vysoký asi ako 2/3 dverí v pozadí. Stôl mu siaha po pás, stojace hodiny sú vyššie ako on.

### A. Povala ako vo filme (priečinok `dom1/`) ⭐ NAJDÔLEŽITEJŠIE
| Stav | Súbor | Čo kresliť |
|---|---|---|
| ⬜ | `dom1-prierez-povala-film.png` | **Celé pozadie 3840×2160 presne ako `dom1-prierez-cisty.png`** (rovnaký výrez, rovnaké podlahy, trámy, okno a rebrík), ale **povala (najvyššie poschodie pod strechou) zariadená ako vo filme**: vľavo vysoké zrkadlo v zdobenom striebornom ráme so žiarou hviezd, pri ňom komoda so sviečkami, zadná stena celá posiata nástennými hodinami rôznych veľkostí, 2–3 vysoké gotické stojacie hodiny s kyvadlom, pavučiny, staré kufre. **Ostatné poschodia nemeniť.** V strede povaly nechať voľné miesto na truhlicu (asi x 1780–1980) a podlaha v popredí musí ostať prázdna, chodí tam Tor. |
| ⬜ | `povala-hodiny-stojace-1.png`, `-2.png`, `-3.png` | Tri samostatné gotické stojacie hodiny presne ako vo filme (`ref-film-povala-3.jpg` vpravo), každé trochu iné (výška, vrchol, ciferník). Každé hodiny ešte raz aj **s prázdnym okienkom kyvadla** (`…-bez-kyvadla.png`) a samotné kyvadlo zvlášť (`povala-kyvadlo-1.png` …), aby sa kyvadlo mohlo hojdať. Perspektíva podľa pravidiel. |
| ⬜ | `povala-hodiny-stena.png` | Zhluk 8–12 nástenných hodín rôznych veľkostí (okrúhle, oválne, kukučkové, s vyrezávaným rámom), ako na zadnej stene vo filme. Široký zhluk, približne 600×400 px. |
| ⬜ | `povala-zrkadlo.png` | Vysoké stojace zrkadlo v striebornom ozdobnom ráme presne ako vo filme (`ref-film-povala-1.jpg`), sklo tmavomodré s hviezdami. Mierne natočené k stredu izby. Zvlášť ešte samotné sklo bez rámu (`povala-zrkadlo-sklo.png`), aby ho hra mohla rozžiariť. |
| ⬜ | `povala-komoda-sviecky.png` | Nízka tmavá komoda so 4–5 horiacimi sviečkami a voskom stečeným po hranách. |
| ⬜ | `sheet-povala-sviecka-plamen.png` | 8 snímok plameňa jednej sviečky (mihotanie, slučka), bunka 128×256. |

### B. Nábytok izieb v 3D perspektíve (priečinok `dom1/nabytok/`)
Každý kus je samostatný obrázok. V zátvorke je miesto v pozadí `dom1-prierez-cisty.png` (x v pixeloch zľava), podľa toho, z ktorej strany ho vidíme. Skrýše (označené 🙈) musia byť také veľké, aby sa za ne Tor schoval (prikrčený, trčia mu len vlasy).
| Stav | Súbor | Kde (x) | Čo kresliť |
|---|---|---|---|
| ⬜ | `nab-truhla-povala.png` 🙈 | povala 1880 | Veľká drevená truhlica s kovaním (ako `sheet-truhla-povala`), vidieť aj veko zhora. |
| ⬜ | `nab-krabice-kufre.png` 🙈 | povala 1330 | Kopa starých kufrov a krabíc, previazané remene. |
| ⬜ | `nab-postel.png` 🙈 | poschodie 1265 | Detská drevená posteľ s prešívanou dekou (ako vo filme), Tor vlezie pod ňu: pod posteľou musí byť voľné miesto. |
| ⬜ | `nab-konik.png` | poschodie 1020 | Drevený hojdací koník. |
| ⬜ | `nab-policka-hracky.png` 🙈 | poschodie 1530 | Nízka polička s hračkami (plechový vojačik, kocky, bábika). |
| ⬜ | `nab-stol-pracovna.png` 🙈 | poschodie 2600 | Masívny písací stôl s lampou a papiermi, pod stolom voľné miesto na Tora. |
| ⬜ | `nab-skrina.png` 🙈 | prízemie 1135 | Vysoká šatníková skriňa s dvoma dvierkami. |
| ⬜ | `nab-stol-dielna.png` 🙈 | prízemie 1395 | Hodinársky pracovný stôl s náradím, lupou, rozobratými hodinkami. |
| ⬜ | `nab-kreslo.png` 🙈 | prízemie 2460 | Ušiak (kreslo) z tmavočervenej kože pri krbe, vysoké operadlo. |
| ⬜ | `nab-kniznica.png` 🙈 | prízemie 3040 | Vysoká knižnica plná starých kníh. |
| ⬜ | `nab-sudy.png` 🙈 | pivnica 1980 | Dva drevené sudy vedľa seba, jeden na boku. |
| ⬜ | `nab-regal-pivnica.png` 🙈 | pivnica 2460 | Kamenno-drevený regál s fľašami a zaváraninami. |
| ⬜ | `nab-otcove-hodiny.png` | prízemie 1790 | **Otcove hodiny pri schodoch**: veľké, najkrajšie hodiny v dome, vyrezávané drevo, mesačný ciferník, presklené okienko s kyvadlom. Zvlášť verzia bez kyvadla a samotné kyvadlo. |

### C. Doplnky, aby bol dom plnší (priečinok `dom1/doplnky/`)
Menšie veci, ktoré nikomu nezavadzajú, stoja na zemi pri stene alebo visia na stene. Každý samostatne, priehľadné pozadie.
| Stav | Súbor | Čo kresliť |
|---|---|---|
| ✅ | `dop-obraz-rodina.png` | Zarámovaný starý obraz na stenu (rodina pred domom, zašlý). |
| ✅ | `dop-obraz-mesiac.png` | Obraz mesiaca s tvárou v oválnom ráme. |
| ✅ | `dop-kukucky-stena.png` | 3 malé kukučkové hodiny vedľa seba na stenu. |
| ✅ | `dop-koberec-predsien.png` | Starý vyšúchaný koberec (pohľad zhora-spredu, ako leží na podlahe v perspektíve). |
| ✅ | `dop-vesiak-kabat.png` | Stojanový vešiak s kabátom a klobúkom. |
| ✅ | `dop-lampas-stena.png` | Nástenný lampáš so sviečkou. |
| ✅ | `dop-hodiny-krb.png` | Malé hodiny a svietnik na rímsu krbu. |
| ✅ | `dop-hromada-kolies.png` | Kopa starých ozubených koliesok a pružín v debničke (dielňa). |
| ✅ | `dop-pavucina-roh-l.png`, `-p.png` | Pavučiny do ľavého a pravého horného rohu izby. |
| ✅ | `dop-zavaraniny.png` | Pár pohárov so zaváraninami na zem do pivnice. |
| ✅ | `dop-hracky-zem.png` | Rozhádzané kocky a plyšový medvedík na zem do detskej izby. |

### D. Páka pri poklope a nástup do vedra (priečinok `dom1/`)
| Stav | Súbor | Snímok | Čo kresliť |
|---|---|---|---|
| ⬜ | `sheet-paka-poklop.png` | **12** | Železná páka zapustená v podlahe hneď vedľa poklopu do pivnice, so zámkou na kľúčik. Snímky: páka hore → cvaknutie zámky → páka sa preklopí dolu. Bunka 256×512, spodok páky na y 481. |
| ⬜ | `sheet-tor-do-vedra2.png` | **16** | Tor (bunka 512×512, päty y 481, pohľad doprava) pri okraji kamennej studne: chytí lano oboma rukami, prehodí jednu nohu cez okraj, opatrne sa postaví do vedra, vedro sa zhupne, Tor sa pritúli k lanu. Studňu NEkresliť, len Tora, lano a vedro. Lano ide zvislo stredom bunky, vedro sedí presne pod ním. Nadväzuje na `sheet-tor-vedro-dole.png`. |

### E. Príšera: ozubené kolieska (priečinok `dom1/`)
| Stav | Súbor | Snímok | Čo kresliť |
|---|---|---|---|
| ⬜ | `sheet-koliesko-prisera.png` | **16** | Veľké mosadzné ozubené koleso so zlovestnými žiariacimi očami v strede (strašidelné, ale pre deti), kotúľa sa doprava: 16 snímok jednej otáčky, pri každej trochu odskočí a zasvieti iskra pri zube. Bunka 512×512, koleso sa dotýka spodku na y 481. |
| ⬜ | `sheet-koliesko-vynori.png` | **12** | Koleso sa vykotúľa zo škáry v stene (najprv len zuby, potom celé), kúsky omietky a prach. |

---

## PRIORITA 26 ✅ (všetkých 12 sheetov v hre, ?v=2303t) ⭐⭐⭐⭐⭐ – DOM 1: ŽIVŠÍ ČERV (ÚTOKY, OTOČKA, TYKADLÁ), TOR ZBIERA PREDMETY, VEDRO DO STUDNE (marti, 24. 12. 14:18)

marti: „Treba dať dorobiť pohyby červovi, lebo furt vlastne robí to isté… Snímky červa musia byť ešte proste viac útokov a pohybov. Aj keď sa otáča, aby nestrácal svoju plnosť.“ A o Torovi: „Keď berie nejaké predmety… je to len na 2–3 zábery a nie je tam tá plynulosť toho zbierania predmetu. Lezenie do studne, keď sa spúšťa na tom vedre, tiež treba krajšie vykresliť.“

> Stav v hre (?v=2303m): červ je menší a pri útoku narastie, Tor zdvíha predmety zo starého sheetu `sheet-tor-dviha` (zohnutie a narovnanie, pôsobí sekane), do studne sa spúšťa snímkami z rebríka. Tieto snímky to nahradia.

**Pravidlá:** červ ako PRIORITA 22 A (vzhľad presne podľa `dom1/ref/ref-prisera-hra.png` a `prisera/prisera-karta.png`, bunka **1024×512**, nožičky na y=481, hlava vpravo, priehľadné pozadie). Tor ako PRIORITA 21, 22, 24 (bunka 512×512, päty y=481, pohľad doprava, chlapec Tor ako v `tor-chlapec/`). Všetko plynulo, **žiadne dve susedné snímky rovnaké**, pohyb mäkký so zrýchlením a dobehnutím (nie skoky medzi pózami).

### A. Červ – nové pohyby (priečinok `prisera/`) ⭐ NAJDÔLEŽITEJŠIE
| Stav | Súbor | Snímok | Čo kresliť |
|---|---|---|---|
| ✅ | `sheet-prisera-otocka2.png` | **24** | Otočka z pohľadu doprava na pohľad doľava, **telo ostáva celé a plné** (žiadne zúženie ani zmiznutie článkov): hlava sa stočí do oblúka smerom k nám, telo za ňou ide v slučke ako had, chvíľu vidieť červa spredu-zboku (3/4 pohľad, oči a čeľusť k nám), potom sa článok po článku dotočí. Posledná snímka je zrkadlová k prvej. |
| ✅ | `sheet-prisera-utok-vypad.png` | **20** | Výpad: stiahne sa ako pružina (články sa natlačia k sebe), hlava ide dozadu, potom prudko vystrelí hlavu a prednú tretinu tela dopredu, čeľusť doširoka otvorená, cvakne naprázdno, a pomaly sa stiahne späť. |
| ✅ | `sheet-prisera-utok-skok.png` | **20** | Skok: vzoprie sa, odrazí sa chvostom-vrtákom, celé telo preletí oblúkom dopredu (asi 1,5 dĺžky hlavy), dopadne, články sa zvlnia od nárazu. |
| ✅ | `sheet-prisera-utok-zhora.png` | **20** | Zdvihne prednú polovicu vysoko ako kobra, zasyčí (oči zažiaria naplno, kolieska sa roztočia), potom udrie hlavou dolu na zem pred sebou a zahryzne do dosiek. |
| ✅ | `sheet-prisera-tykadla.png` | **20** | Na hlave má dve tenké kovové tykadlá (ako na karte). Stojí, skloní hlavu, tykadlá striedavo ťukajú o podlahu pred ním (ťuk, ťuk… každé ťuknutie je jasná snímka dotyku), hlava sa pritom nakláňa za zvukom. Slučka. |
| ✅ | `sheet-prisera-plazi-pomaly.png` | **24** | Pomalé zákerné plazenie: telo nízko pri zemi, hlava sa kýve zo strany na stranu, tykadlá šmátrajú po zemi pred ním. Slučka. |
| ✅ | `sheet-prisera-trhne.png` | **16** | Prekvapene sa strhne (niečo začul): telo sa zvlní spredu dozadu, hlava sa prudko otočí nahor, potom sa upokojí. |

### B. Tor zbiera predmety plynulo (priečinok `tor-chlapec/`)
| Stav | Súbor | Snímok | Čo kresliť |
|---|---|---|---|
| ✅ | `sheet-tor-zdvihne-zem.png` | **20** | Tor stojí, pozrie dolu, pokrčí kolená a zohne sa (jedna ruka sa oprie o koleno), druhou rukou zdvihne malý predmet zo zeme pred sebou (v bunke je vidieť len ruka, predmet nekresli), narovná sa, pozrie si dlaň, vloží si vec do vrecka a usmeje sa. |
| ✅ | `sheet-tor-zdvihne-stol.png` | **16** | To isté, ale predmet leží na stole vo výške pása: natiahne ruku, vezme vec, pritiahne si ju k hrudi, prezrie si ju a vloží do vrecka. |
| ✅ | `sheet-tor-zdvihne-zosit.png` | **16** | Zdvihne zo zeme zošit (zošit kresli: hnedý kožený denník), otvorí ho v rukách a pozrie doň. |

### C. Do studne po vedre a lane (priečinok `tor-chlapec/`)
| Stav | Súbor | Snímok | Čo kresliť |
|---|---|---|---|
| ✅ | `sheet-tor-vedro-dole.png` | **20** | Tor stojí jednou nohou vo vedre (drevené vedro ako `dom1/ref/ref-studna.png`), oboma rukami drží lano nad sebou a pomaly klesá: vedro sa jemne kýve, Tor sa obzerá nadol do tmy, ruky sa striedavo posúvajú po lane. Lano ide zvislo stredom bunky. Slučka. |
| ✅ | `sheet-tor-do-vedra.png` | **12** | Tor stojí pri okraji studne, chytí lano, opatrne prekročí okraj, postaví sa do vedra a zakolíše sa. Posledná snímka nadväzuje na `sheet-tor-vedro-dole`. |

---

## PRIORITA 25 ✅ V HRE (24. 12. 14:59, ?v=2303o) ⭐⭐⭐⭐⭐ – DOM 1: PÁKA V KRBE, LANO DO STUDNE, OTCOVE HODINY (marti, 24. 12. 03:12–03:14)

marti: „…keby sa dalo ešte spustiť tým vedrom dole… po tom lane… a ešte tam rozvinúť ten príbeh toho prvého domu. A samozrejme nastaviť tie hodiny, ten ciferník.“ A: „…pohnúť nejakú páčku pri krbe, aby sa ti tá studňa odkryla… keď tam nasadíš to kývadlo, tak aby všetko zapadlo ako má.“

> ✅ 2303o: Tor po lane (na lano, dole, hore, z lana), Tor pri pohrabáči a Tor pri hodinách sú v hre. 2303q: aj stojan s pohrabáčom (1:1 s Torom, stojí pri krbe) a mechanizmus hodín (pri polnoci presne na namaľovaných hodinách) sú v hre. Všetkých 8 sheetov ✅.
> Stav v hre (?v=2303f): reťaz už funguje s dočasnými snímkami. Pohrabáč v stojane pri krbe je skrytá páka (odistí rumpál studne), Tor sa spustí po lane do otcovej tajnej dielne pod studňou (`dom1/ref/ref-komora-pod-studnou.jpg`), nájde otcov list, závažie a úlomok Mesiaca, vylezie späť. Pri otcových hodinách nasadí 3 časti a na ciferníku nastaví 23:59 (`dom1/ref/ref-cifernik-otcove-hodiny.png`). Teraz Tor lezie po lane so snímkami z rebríka a hodiny „zapadnú“ len zvukom a kolieskami v okienku. Tieto snímky to urobia naozaj.

**Pravidlá:** ako PRIORITA 21, 22 a 24 (bunka 512×512, päty y=481, priehľadné alebo biele pozadie, pohľad doprava, plynulo, žiadne dve susedné snímky rovnaké, chlapec Tor ako v `tor-chlapec/`). Referencie sú v `dom1/ref/`.

### A. Tor a lano v studni (priečinok `tor-chlapec/`) ⭐ NAJDÔLEŽITEJŠIE
| Stav | Súbor | Snímok | Čo kresliť |
|---|---|---|---|
| ✅ | `sheet-tor-lano-dole.png` | **16** (slučka) | Tor sa spúšťa po hrubom lane dole, chrbtom k nám, ruky striedavo pod sebou, nohy obopínajú lano. Lano ide zvislo stredom bunky cez celú výšku. |
| ✅ | `sheet-tor-lano-hore.png` | **16** (slučka) | To isté, ale šplhá hore (ruky striedavo nad hlavou, kolená sa dvíhajú). |
| ✅ | `sheet-tor-na-lano.png` | **12** | Tor stojí pred studňou (`dom1/ref/ref-studna.png`), chytí lano, vyšvihne sa na okraj studne, prekročí ho a visí na lane nad otvorom. Posledná snímka nadväzuje na prvú snímku `sheet-tor-lano-dole`. |
| ✅ | `sheet-tor-z-lana.png` | **10** | Dole v dielni: zoskočí z lana na drevenú podlahu, prikrčí sa a narovná sa (pohľad doprava). |

### B. Páka v krbe (priečinok `tor-chlapec/` a `dom1/`)
| Stav | Súbor | Snímok | Čo kresliť |
|---|---|---|---|
| ✅ | `tor-chlapec/sheet-tor-pohrabac.png` | **12** | Tor stojí vpravo od stojana s krbovým náradím a pozerá doľava. Natiahne sa, chytí prostredný pohrabáč oboma rukami, zaprie sa a potiahne ho k sebe ako páku (pohrabáč sa sklopí asi o 25°), cvakne to, Tor sa prekvapene strhne a pozrie dole na podlahu. |
| ✅ | `dom1/sheet-pohrabac-paka.png` | **12** | Iba stojan s náradím **presne ako `dom1/ref/ref-krb-pohrabac.png`** (rovnaké kovanie, farba, pomer strán). Snímka N patrí k snímke N Tora: prostredný pohrabáč sa sklápa presne tam, kde ho Tor drží. |

### C. Otcove hodiny zapadnú (priečinok `dom1/`)
| Stav | Súbor | Snímok | Čo kresliť |
|---|---|---|---|
| ✅ | `sheet-otcove-hodiny-mechanizmus.png` | **16** | Otcove hodiny **presne ako `dom1/ref/ref-otcove-hodiny.png`**, sklenené dvierka otvorené, vidno dovnútra. Postupne: kyvadielko zapadne na háčik a pomaly sa rozhojdá, závažie klesne na reťazi o kúsok nižšie, kolieska za ciferníkom sa jedno po druhom roztočia (svetlo sa od nich zablysne), ručičky preskočia na 12 a celé hodiny jemne zažiaria. Posledné 4 snímky sú slučka hojdajúceho sa kyvadla. |
| ✅ | `tor-chlapec/sheet-tor-hodiny.png` | **12** | Tor stojí pred vysokými hodinami (pohľad doprava, hodiny sú vpravo mimo bunky), otvorí sklenené dvierka, vloží do nich predmet a prstom posunie veľkú ručičku. Ruka končí vo výške asi 170 px nad pätami. |

---

## PRIORITA 24 ✅ HOTOVÉ A V HRE (24. 12. 03:55, ?v=2303c) ⭐⭐⭐⭐⭐ – DOM 1: TRUHLICA S KYVADIELKOM, ZELEKTRIZOVANIE, HRAČKY (marti, 24. 12. 01:53)

> Stav v hre: nový Tor pri truhlici (16 snímok) a truhlica na povale 1:1 (otvorí, vyberie kyvadielko, zavrie), zelektrizovaný Tor (20), lopta skáče po schodoch (12), káča sa natočí a dotočí (12 + 12). Truhlica je zväčšená na veľkosť namaľovanej truhlice v dome. Prázdnu otvorenú truhlicu hra nepotrebuje (po vybratí sa truhlica zavrie).

marti: „A daj vyrobiť ešte raz tú truhlicu, v ktorej bude to kyvadlo, aby to sedelo s tým pohybom, otváraním.“ A o hračkách: „Keď ťa trafí hračka… ťa to zelektrizuje“ (Tor nepadá, stuhne, zasvieti a vráti sa k lampášu). Lopta sa pohne až po drgnutí a skáče dolu schodmi, káča sa natočí až po drgnutí.

**Pravidlá:** ako PRIORITA 21 a 22 (bunka 512×512, päty y=481, priehľadné alebo biele pozadie, pohľad doprava, plynulo, žiadne dve susedné snímky rovnaké). Referencie sú v `dom1/ref/`.

### A. Truhlica na povale s kyvadielkom (priečinok `dom1/`) ⭐ NAJDÔLEŽITEJŠIE
| Stav | Súbor | Snímok | Čo kresliť |
|---|---|---|---|
| ✅ | `sheet-truhla-povala.png` | **10** (rovnako ako `tor-chlapec/sheet-tor-truhla.png`) | Truhlica **presne ako `dom1/ref/ref-truhla-povala.png`** (rovnaký tvar, drevo, kovanie, farba, pomer strán; v hre má šírku asi 300 px pri Torovi vysokom 210 px). Snímka N truhlice patrí k snímke N Tora z `sheet-tor-truhla.png`: veko sa dvíha presne tam a vtedy, kde ho Tor drží rukami (rovnaká bunka 5120×512, truhlica stojí na rovnakom mieste, kde ju Tor otvára, Tora nekresli). Vnútri leží **malé zlaté kyvadielko** (kyvadlo z hodín: tyčka a okrúhle závažie), pri otvorení jemne zažiari. Posledné snímky: veko úplne otvorené, kyvadielko vidieť. |
| ✅ | `truhla-povala-otvorena.png` | 1 | Tá istá truhlica otvorená, kyvadielko už vybraté (prázdna). |

### B. Tor zelektrizovaný (priečinok `tor-chlapec/`)
| Stav | Súbor | Snímok | Čo kresliť |
|---|---|---|---|
| ✅ | `sheet-tor-zelektrizovany.png` | **20** | Chlapec Tor (nie kostlivec) zasiahnutý elektrinou z naťahovacej hračky. Stuhne s roztiahnutými rukami, vlasy sa zježia, telo modro presvitá a obrys bliká, okolo neho modré iskry a blesky (namaľované v snímkach). Trhne sa 3 až 4 razy. Na konci stojí zadymený a omámený, z vlasov stúpa obláčik dymu, zakolíše sa, ale **nespadne**. Rozprávkové, nie strašidelné. |

### C. Hračky (priečinok `dom1/hracky/`)
| Stav | Súbor | Snímok | Čo kresliť |
|---|---|---|---|
| ✅ | `sheet-lopta-skace.png` | 12 | Tá istá lopta ako `lopta16` z P22: odraz od zeme so stlačením a natiahnutím (dopad, stlačenie, výskok, let). |
| ✅ | `sheet-kaca-natocenie.png` | 12 | Tá istá káča ako `kaca16`: leží na boku, niečo do nej drgne, postaví sa na hrot a roztočí sa (prechod do slučky kaca16). |
| ✅ | `sheet-kaca-dotocenie.png` | 12 | Opačne: točenie spomaľuje, káča sa kolíše čoraz viac a spadne na bok. |

## PRIORITA 22 ✅ HOTOVÉ A V HRE (24. 12. 02:15, ?v=2302z) ⭐⭐⭐⭐⭐ – DOM 1: PRÍŠERA, MALÝ TIK, PREDMETY K POHYBOM (marti, 24. 12. 00:40)

> Stav v hre: červ (všetkých 12 sheetov), Tor (chôdza 24, beh, státie, schody, rebrík, vykukne, náraz, zjedený, za nohu), malý Tik, hračky 16, drevená kukučka, páka 1:1 a diera v podlahe sú zapojené. Truhlica a studňa zo sekcie C sa nepoužili: v dome sú namaľované iné (väčšie, iný tvar), takže by boli vidieť dve rôzne truhlice. Ak ich chceme, treba ich nakresliť presne podľa dom1/ref/ref-truhla-povala.png a ref-studna.png. Zošit ostáva Claudov (má na strane aj červa).


marti: „Musí to byť naháňačka po dome, niekto po mne pátra. Môže to byť príšera ako červ, ktorá lezie po dome aj po schodoch a občas sa zanorí do steny a vynorí sa na inom poschodí. Ja popri tom plním úlohy ako v adventúre a schovávam sa pred ňou.“ A: „Tik nech je maličký vojačik ako myška.“ A: „Grok nakreslil pohyb, ale nevedel, aká veľká je truhlica, studňa… Nech Grok dorobí aj ten predmet, aby sedel k pohybu rúk.“

**Pravidlá:** rovnaké ako PRIORITA 21 (bunka 512×512, päty y=481, biele pozadie, pohľad doprava, aspoň 8 snímok, plynulo). **Referencie z hry** sú v `dom1/ref/` (`ref-dom-cely.jpg` je celý dom, ostatné sú výrezy predmetov presne tak, ako sú v hre). Mierka: Tor je v hre vysoký asi **210 px** v obrázku domu 3840×2160 (v bunke ho kresli ako doteraz, ~345 px).

### A. Príšera Červ (priečinok `prisera/`) – hlavný nepriateľ ⭐ NAJDÔLEŽITEJŠIE
marti 24. 12. 00:58: „Červ musí byť úplne živý, nie statický, že ide doľava doprava. Musí sa vlniť, musí ňuchať. Je to hlavná záporná postava levelu, takže musí mať aspoň 20 pohybov, aby bol úplne plynulý.“

**Vzhľad presne podľa `dom1/ref/ref-prisera-hra.png`** (tak vyzerá teraz v hre: článkovaný mechanický červ z mosadzných sudíkov a ozubených kolies, tenké kovové nožičky, hlava vpravo s jantárovými očami a zubami, chvost ako vrták). Telo dlhé asi ako 3 Torovia. Pohľad z boku, hlava vpravo. Priehľadné pozadie, bunka **1024×512**, spodok tela (nožičky) na y=481. Všetky sheety rovnaká mierka a rovnaké farby.

Pohyb musí byť ŽIVÝ: telo sa vlní ako vlna od hlavy k chvostu (každý článok trochu inak vysoko a natočený), nožičky sa striedajú, hlava sa kýve a ňuchá, ozubené kolesá na článkoch sa točia. Žiadne dve susedné snímky rovnaké.

| Stav | Súbor | Snímok | Čo kresliť |
|---|---|---|---|
| ✅ | `prisera-karta.png` | 1 | Karta postavy podľa ref-prisera-hra.png: bok, spredu, detail hlavy. |
| ✅ | `sheet-prisera-plazi.png` | **24** | Plazí sa doprava. Vlna prechádza telom od hlavy po chvost, články sa dvíhajú a klesajú, nožičky sa striedajú, hlava sa jemne kýve. Plynulá slučka (snímka 24 nadväzuje na 1). |
| ✅ | `sheet-prisera-nucha.png` | **20** | Zastaví sa, zdvihne hlavu, ňuchá do vzduchu (hlava sa trhane pohne nahor a dopredu, čeľusť sa pootvorí, oči zažiaria), otočí hlavu doľava a doprava, potom ňuchá pri zemi. Telo pritom dýcha a jemne sa vlní. |
| ✅ | `sheet-prisera-hlada.png` | **20** | Zdvihne prednú tretinu tela vysoko ako kobra, pomaly otáča hlavou, nakukuje, oči svietia, potom sa spustí späť. |
| ✅ | `sheet-prisera-beh.png` | **20** | Rýchle naháňanie doprava: telo sa vlní výraznejšie, hlava nízko a dopredu, ústa otvorené. Slučka. |
| ✅ | `sheet-prisera-stoji.png` | **20** | Stojí na mieste a dýcha: telo sa jemne nadúva, kolesá sa pomaly točia, hlava sa kýve, občas cvakne zubami. Slučka. |
| ✅ | `sheet-prisera-zanori.png` | 20 | marti 01:00: zanorenie musí vyzerať inak. **Zavŕta sa do PODLAHY**: vzoprie sa, hlava sa otočí nadol, zahryzne do dosiek, odletujú triesky, telo článok za článkom mizne pod vodorovnou čiarou y=481 (pod čiarou nič), chvost-vrták sa nakoniec zatočí a zmizne. |
| ✅ | `sheet-prisera-vynori.png` | 20 | Opačne: z podlahy (rovnaká čiara y=481) vybuchnú triesky, vynorí sa hlava, vytiahne telo a dopadne na podlahu. |
| ✅ | `dom1/diera-podlaha.png` | 1 | Rozbitá diera v drevenej podlahe zboku v perspektíve (polámané dosky, tma vnútri), priehľadné pozadie, šírka 300 px. |
| ✅ | `sheet-prisera-schody.png` | 20 | Plazí sa hore po šikmine 35° (schody nekresli), telo sa vlní po šikmej čiare. Slučka. |
| ✅ | `sheet-prisera-reve.png` | 16 | Zbadá Tora: vztýči sa, roztvorí čeľusť a zareve, kolesá sa roztočia. |
| ✅ | `sheet-prisera-chyta.png` | 20 | Vymrští sa dopredu a chňapne (Tora nekresli). |
| ✅ | `sheet-prisera-za-nohu.png` | 20 | marti 01:00: aj keď sa Tor schová, ak ho červ videl vliezť, siahne do úkrytu, chytí ho za nohu a vytiahne. Hlava vnikne nízko pri zemi dopredu, zahryzne a cúvne s trhnutím (Tora nekresli). |
| ✅ | `sheet-prisera-otocka.png` | 16 | Otočí sa z doprava na doľava (telo sa stočí do oblúka). |

### B. Malý Tik (priečinok `tik/`)
Tik je teraz **maličký naťahovací vojačik, veľký asi ako myška** (siaha Torovi po koleno). Rovnaký vzhľad ako `tik/tik-karta.png`. V bunke 512×512 ho kresli **malého, vysokého ~120 px**, päty y=481.
| Stav | Súbor | Snímok | Čo kresliť |
|---|---|---|---|
| ✅ | `sheet-tik-maly-cupita.png` | 16 | Cupitá drobnými krôčikmi, stuhnuté nohy, kľúč na chrbte sa točí. Slučka. |
| ✅ | `sheet-tik-maly-trubi.png` | 10 | Zbadá Tora, zastane a zatrúbi na malú trúbku (privolá príšeru). |
| ✅ | `sheet-tik-maly-otocka.png` | 8 | Otočí sa. |

### C. Predmety, ktoré sedia k pohybom Tora (priečinok `dom1/`)
Každý sheet má **rovnaký počet snímok a rovnaké bunky ako Torov sheet z PRIORITY 21**, aby sa dali položiť cez seba: snímka 1 predmetu patrí k snímke 1 Tora atď. Kresli **len predmet** (bez Tora) na mieste, kde ho Tor drží, v rovnakej mierke ako Tor v bunke. Vzhľad podľa referencie.
| Stav | Súbor | Snímok | Čo kresliť |
|---|---|---|---|
| ✅ | `sheet-truhla-otvara.png` | 10 | Truhlica podľa `ref-truhla-povala.png` pred kľačiacim Torom (k `sheet-tor-truhla.png`): veko sa dvíha presne s jeho rukami, na konci je otvorená, vnútri slabá žiara. |
| ✅ | `sheet-studna-povraz.png` | 12 | Povraz a kladka nad studňou (k `sheet-tor-studna.png`): povraz ide z kladky šikmo dolu presne do Torových rúk, pri každom ťahu sa posunie. Studňu kresli podľa `ref-studna.png`. |
| ✅ | `sheet-paka-tah.png` | 10 | Páka podľa `ref-paka-lis.png` (k `sheet-tor-paka.png`): rúčka je presne v Torových rukách na každej snímke. |
| ✅ | `sheet-kukucka-vtak.png` | 8 | Drevený vyrezávaný vtáčik kukučky, **v štýle hodín z `ref-kukucka-hodiny.png`** (hnedé drevo, nie kovový), vyletí z dvierok, zakuká (otvorí zobák, mávne krídlami) a zalezie späť. Pohľad spredu (z dvierok k divákovi). |

### D. Myška – plynulejšie (priečinok `hracky/`)
marti: „Myška je perfektná, Grok trafil, len je sekaná.“
| Stav | Súbor | Snímok | Čo kresliť |
|---|---|---|---|
| ✅ | `sheet-mys-16.png` | 16 | Rovnaká myška ako v Priorite 21, beh doprava, 16 snímok (medzi každé dve doterajšie dokresli jednu). Slučka. |

### E. Plynulejšie pohyby pre všetky postavy (marti, 24. 12. 00:43: „viac grafík a plynulejších pohybov pre všetky postavy, nech to nie je odsekané, myška je zatiaľ najlepšia“)
Rovnaká kvalita ako myška: mäkký, plynulý pohyb, medzisnímky. Pravidlá ako v PRIORITE 21.
| Stav | Súbor | Snímok | Čo kresliť |
|---|---|---|---|
| ✅ | `tor-chlapec/sheet-tor-chodza-24.png` | 24 | Torova chôdza doprava, slučka, 24 snímok (dvojnásobok doterajších). |
| ✅ | `tor-chlapec/sheet-tor-beh-16.png` | 16 | Beh (keď uteká pred strašidlom), slučka. |
| ✅ | `tor-chlapec/sheet-tor-stoji-16.png` | 16 | Státie s dýchaním a žmurknutím, slučka. |
| ✅ | `tor-chlapec/sheet-tor-schody-16.png` | 16 | Chôdza hore po schodoch doprava (stúpanie 35°, schody nekresli), slučka. |
| ✅ | `tor-chlapec/sheet-tor-rebrik-16.png` | 16 | Lezenie po rebríku (chrbtom k divákovi), slučka. |
| ✅ | `tor-chlapec/sheet-tor-vykukne.png` | 12 | V úkryte skrčený, pomaly vystrčí hlavu nad hranu (jedno oko), rozhliadne sa a znova sa stiahne. |
| ✅ | `tor-chlapec/sheet-tor-naraz.png` | **24** | Hračka ho zrazí: náraz, pád na chrbát, hviezdičky okolo hlavy. Plynulo, každá fáza pádu má medzisnímky. |
| ✅ | `tor-chlapec/sheet-tor-zjedeny.png` | **24** | Červ ho chytí spredu: zľakne sa, cúvne, zmrští sa, zdvihne ho to do vzduchu a myká nohami (červa nekresli). |
| ✅ | `tor-chlapec/sheet-tor-za-nohu.png` | **24** | Skrčený Tor v úkryte: niečo ho chytí za členok a stiahne. Zľakne sa, spadne na chrbát, nohy ťahané doprava, rukami sa márne drží podlahy, kĺže doprava (červa nekresli, ťah ide vždy doprava). |

marti 24. 12. 01:01 o smrtiach: „Tor je stále sekaný ako sekačka, každý jeho pohyb je trápenie. Smrť od červa je celá trhaná, zosekaná z pár snímok.“ → Smrti Tora musia mať **24 snímok**, mäkké medzisnímky ako pri myške, žiadne skoky medzi pózami.
| ✅ | `hracky/sheet-kaca-16.png` | 16 | Káča sa točí, 16 snímok. |
| ✅ | `hracky/sheet-lopta-16.png` | 16 | Lopta sa kotúľa, 16 snímok. |

## PRIORITA 21 ⭐⭐⭐⭐⭐ – DOM 1: VŠETKY ČINNOSTI AKO ANIMÁCIE (marti, 23. 12. 23:10)

marti: „Hra má byť ako AAA titul. Žiadne ‚len nápis a niečo sa stane‘. Každá činnosť musí byť animácia.“ Dom 1 už beží (namaľovaný dom v reze s hĺbkou, img/dom1n/dom.webp). Hra teraz skladá činnosti z mála snímok, ktoré sa na to nehodia (napríklad Tor „ťahá“ závažie snímkou z kľúča). Potrebujeme skutočné animácie.

**Pravidlá pre všetky sheety (rovnaké ako v PRIORITE 15):**
- Jeden PNG = celá animácia, snímky v jednom riadku, každá bunka **512×512**. Pri viac ako 8 snímkach môžu byť dva riadky po 8.
- Päty na **y = 481**, postava v strede bunky, v každej bunke rovnaká veľkosť (ako doterajšie sheety Tora a Tika).
- Čisto biele pozadie, bez tieňa na zemi, pohľad z boku, postava hľadí **doprava**.
- Tor presne podľa `tor-chlapec/tor-karta.png` (biela košeľa, modrý motýlik, hnedé kraťasy s trakmi, podkolienky). Tik presne podľa `tik/tik-karta.png` (naťahovací vojačik, červená uniforma, vysoká čiapka s pierkom, kľúč na chrbte, lampáš).
- **Aspoň 8 snímok.** Pohyb plynulý, s nádychom a dojazdom, nie dve-tri pózy.
- Predmety, s ktorými postava pracuje (stôl, páka, studňa…), **nekresli**, len ruky a telo tak, akoby tam boli. Výnimka je uvedená v tabuľke.

### A. Tor (priečinok `tor-chlapec/`)
| Stav | Súbor | Snímok | Čo kresliť |
|---|---|---|---|
| ⬜ | `sheet-tor-krci-sa.png` | 8 | Tor sa skrčí za nábytok: z postoja do hlbokého drepu, hlavu stiahne medzi plecia, ruky na kolenách. **Nezmenšuje sa**, je rovnako veľký ako v postoji. Posledná snímka = skrčený, tvár skrytá, navrchu trčí len chumáč vlasov. |
| ⬜ | `sheet-tor-skryty.png` | 8 | Skrčený Tor v úkryte (slučka): dýcha, raz opatrne trochu zdvihne hlavu (vykukne očami), pozrie doľava aj doprava a znova sa stiahne. |
| ⬜ | `sheet-tor-plazi.png` | 12 | Plazenie po štyroch dopredu (pod stôl): kolená a dlane na zemi, striedavo ruka a koleno, hlava nízko. Slučka. |
| ⬜ | `sheet-tor-dviha.png` | 8 | Zohne sa, zdvihne zo zeme malú vec (kľúčik, zošit) a vystrie sa s ňou v ruke. Vec kresli ako malý tmavý predmet v ruke. |
| ⬜ | `sheet-tor-tahá-retiazku.png` | 10 | Stojí, natiahne sa oboma rukami nad hlavu, chytí retiazku/závažie a celou váhou ho stiahne dolu (zohne kolená), potom pustí. |
| ⬜ | `sheet-tor-paka.png` | 10 | Chytí oboma rukami páku vo výške pása pred sebou a s námahou ju potiahne k sebe (zaprie sa nohami, zakloní sa). |
| ⬜ | `sheet-tor-ventil.png` | 12 | Točí veľkým kolesom ventilu pred sebou vo výške hrude: ruky sa striedajú na obvode kolesa, telo sa pri každom potočení zaprie. Slučka. |
| ⬜ | `sheet-tor-studna.png` | 12 | Ťahá povraz zo studne: ruka cez ruku, povraz ide zhora dolu pred ním, telo sa pri každom ťahu zakloní. Slučka. Povraz kresli (svetlohnedý, ide zvislo pred Torom). |
| ⬜ | `sheet-tor-truhla.png` | 10 | Kľakne si, chytí veko truhlice pred sebou vo výške kolien a zdvihne ho nad hlavu, nakukne dnu. |
| ⬜ | `sheet-tor-leze-hore.png` | 10 | Vylezie na stôl (doska vo výške jeho hrude): ruky na dosku, vyšvihne koleno, postaví sa. Päty na prvej snímke na y=481, na poslednej o 230 px vyššie (y=251). |
| ⬜ | `sheet-tor-zoskok.png` | 8 | Zoskočí zo stola dolu: drep na hrane, skok, dopad do drepu, vystrie sa. Päty na prvej snímke na y=251, na poslednej na y=481. |
| ⬜ | `sheet-tor-vlieza-pod-stol.png` | 12 | marti: „lezenie do skrýše prirodzenejšie“. Z postoja si kľakne, opatrne sa pozrie cez plece, prikrčí hlavu, vlezie po štyroch dopredu pod stôl a schúli sa (stôl nekresli). Posledná snímka = schúlený na zemi. |
| ⬜ | `sheet-tor-vylieza.png` | 10 | Opačne: zo schúlenia sa opatrne vysunie po štyroch, rozhliadne sa, postaví sa a oprášia si kolená. |
| ⬜ | `sheet-tor-za-postel.png` | 10 | Rýchlo si kľakne za posteľ: drep, ruky dopredu na okraj (posteľ nekresli), hlavu stiahne dolu, navrchu trčí len chumáč vlasov. |
| ⬜ | `sheet-tor-chyteny.png` | 8 | Tik ho chytil zozadu za plecia: Tor sa zľakne, myká sa, nohy vo vzduchu (Tika nekresli). |

### B. Tik (priečinok `tik/`) – **drobné krôčiky naťahovacieho vojačika**
marti: „Robí strašne dlhé kroky, má predĺžené nohy. Mal by robiť úplne krátke krôčiky ako vojačik, maličké posuny.“
| Stav | Súbor | Snímok | Čo kresliť |
|---|---|---|---|
| ⬜ | `sheet-tik-cupita.png` | 16 | Strážna chôdza: nohy **rovné a stuhnuté** (kolená sa takmer neohýbajú), krok najviac na dĺžku jednej topánky, telo sa pri každom kroku trhane prehupne zo strany na stranu, kľúč na chrbte sa pomaly točí, lampáš sa kýve. Slučka. |
| ⬜ | `sheet-tik-cupita-rychlo.png` | 12 | Naháňanie: **stále drobné krôčiky**, len rýchlejšie a v predklone, voľná ruka natiahnutá dopredu, kľúč na chrbte sa točí rýchlo, ústa otvorené. Žiadne dlhé skoky ani rozkrok. Slučka. |
| ⬜ | `sheet-tik-pozera-hore.png` | 8 | Zastane, zakloní hlavu a zdvihne lampáš nad seba (svieti hore na rebrík), druhou rukou siaha hore. |
| ⬜ | `sheet-tik-stahuje.png` | 8 | Natiahne sa hore oboma rukami a niečo strhne dolu k sebe (sťahuje Tora z rebríka; Tora nekresli). |
| ⬜ | `sheet-tik-hlada-okolo.png` | 12 | Prehľadáva izbu: zohne sa, posvieti lampášom nízko pod nábytok, vystrie sa, rozhliadne sa (marti: Tik potrebuje viac grafík). |
| ⬜ | `sheet-tik-vzdava.png` | 10 | Sklamane mávne rukou, otočí sa chrbtom a vykročí preč drobnými krôčikmi (Tora nenašiel). |
| ⬜ | `sheet-tik-pocuva.png` | 8 | Zastane, nakloní hlavu, priloží ruku k uchu, pomaly sa otočí trupom doľava a doprava (počuje hodiny). |

### C. Hračky a drobnosti (priečinok `dom1/`, bunky 256×256, biele pozadie, pohľad z boku)
| Stav | Súbor | Snímok | Čo kresliť |
|---|---|---|---|
| ⬜ | `sheet-hracka-mys.png` | 8 | Naťahovacia kovová myš beží po zemi doprava, nožičky cupkajú, kľúčik na chrbte sa točí. |
| ⬜ | `sheet-hracka-kaca.png` | 8 | Drevená farebná káča sa točí a mierne kolíše. |
| ⬜ | `sheet-hracka-lopta.png` | 8 | Stará kožená lopta sa kotúľa doprava (otáčanie). |
| ⬜ | `sheet-kukucka-vtak.png` | 8 | Drevený vtáčik kukučky vyskočí z dvierok (dvierka nekresli), otvorí zobák, zatrepoce krídlami, stiahne sa späť. |
| ⬜ | `sheet-klucik.png` | 8 | Malý mosadzný kľúčik sa otáča vo vzduchu (pád), jemný záblesk. |

Stav: ⬜

## PRIORITA 20 ⭐⭐⭐⭐⭐ – DOM 1 NANOVO: IZBY DO HĹBKY, NOČNÁ MORA V 2,5D (marti, 23. 12. 00:08)

marti: „Domček v reze nedáva pocit 3D ani nočnej mory. Treba grafiku prekopať.“ Preto **končíme s domčekom v reze** (PRIORITA 16, 17 a 18 sú pozastavené). Kamera bude blízko pri Torovi a každá izba bude hlboký priestor v perspektíve, ako v hrách typu Little Nightmares (vlastný štýl, nekopírovať).

**Štýl:** tmavá rozprávková nočná mora pre deti. Obrovské staré izby, malý Tor. Perspektíva do hĺbky (úbežník v strede izby, podlaha a strop sa zbiehajú dozadu). Málo predmetov, ale veľkých a s charakterom. Silné svetlo a tieň: mesačný lúč z okna, teplá lampa, prach vo vzduchu, hmla pri zemi. Žiadne kreslené obrysy, maľba.

**Každá izba = 5 vrstiev PNG, 3840×1080 (široká, kamera sa posúva do strán), všetky zarovnané 1:1:**
- `dom1-v2/<izba>-0-dalka.png` (RGB) – zadná stena, okná, úbežník, najvzdialenejšie veci
- `dom1-v2/<izba>-1-stred.png` (RGBA) – veľký nábytok pri zadnej stene (skrine, krb, hodiny)
- `dom1-v2/<izba>-2-podlaha.png` (RGBA) – podlaha a pás, po ktorom chodí Tor: **rovná vodorovná čiara chôdze vo výške y=880**, nábytok, pod ktorý sa dá vliezť (stôl, posteľ) stojí na tejto čiare
- `dom1-v2/<izba>-3-blizko.png` (RGBA) – veci tesne pred kamerou (noha stola, kreslo, závesy), tmavé, kreslia sa pred Torom
- `dom1-v2/<izba>-4-popredie.png` (RGBA) – takmer čierne siluety na okrajoch (rám dverí, stĺp, pavučina), rozmazané

**Mierka:** Tor (chlapec) je vysoký 220 px. Stôl má dosku vo výške 150 px (Tor sa pod neho skrčí), dvere 500 px, okno 600 px. Tik je vysoký 300 px.

**Izby (8):** `detska-izba` (posteľ, zrkadlo, hojdací koník, okno s Mesiacom), `chodba-hore` (závesy, malé hodiny, rebrík na povalu), `pracovna` (knihy, stôl s lampou), `dielna` (pracovný stôl s kolieskami, kukučka na stene, poklop v podlahe), `hala` (otcove veľké hodiny, schody hore, vstupné dvere), `obyvacka` (krb, stôl, kotlík), `povala` (truhlice, ozubené kolesá, okrúhle okno), `pivnica` (obrie kyvadlo, kotol, trezor).
Prechody medzi izbami sú dvere alebo schody na okraji obrázka (vľavo/vpravo), na schody hore/dole nech je vidieť začiatok schodiska.

**Najprv len jednu izbu na skúšku: `detska-izba` (všetkých 5 vrstiev).** Keď ju marti schváli v hre, pokračuj ďalšími.

Stav: ⬜

## PRIORITA 19 ⭐⭐⭐⭐⭐ – OPRAVA: TIK CHÔDZA A NAHÁŇANIE + MESAČNÝ ÚLOMOK (marti, 21. 12. 12:45)

1) `tik/sheet-tik-chodza.png` a `tik/sheet-tik-nahana.png` majú vo všetkých snímkach **tú istú rozkročenú pózu** – nohy sa nehýbu. Treba skutočný cyklus kroku (16 snímok chôdza, 12 naháňanie): kontakt (pravá vpredu) → dopad → prechod (nohy pri sebe, telo najvyššie) → odraz → kontakt (ľavá vpredu) → … Nohy sa musia striedať, telo sa mierne dvíha a klesá, ruka s lampášom sa jemne hojdá. Bunky 512×512, päty na y=481, rovnaká veľkosť a poloha ako doteraz. (Hra zatiaľ hýbe nohami sama, ale ručne kreslený cyklus bude krajší.)
2) `efekty/ulomok.png` – mesačný úlomok vyzerá ako diamant. marti: „nepripomína mesiac“. Nový: **malý svietiaci kúsok Mesiaca** – kosáčik/odlomený kúsok mesačného kotúča s krátermi, strieborno-perleťový, jemne modrobiela žiara, rozprávkový štýl. Sheet 8 snímok (pomalé otáčanie a pulzovanie žiary) v jednom rade, bunky 256×256 na bielom pozadí, plus `efekty/ulomok-ikona.png` 128×128.

Stav: ⬜

## PRIORITA 17 ⭐⭐⭐⭐⭐ – DOM 2 BÚDNY DVOR AKO PRIEREZ (ako Dom 1) (marti, 21. 12. 08:09)

Rovnaký postup ako Dom 1: dom/dvor je **prierez z boku** ako domček pre bábiky, kamera blízko, voľný pohyb medzi miestnosťami. Dom 2 má **dva prierezy** (dve rôzne „podlažia“): nad zemou a pod zemou. Hra je už postavená, súradnice nižšie sú v mriežke 1600×900 (dodaj 2× väčšie, 3200×1800).

**Pravidlá pre všetky prierezy (aj domy 3–10):**
- 3200×1800, ostré kontúry, plné 2.5D (hrúbka podláh a stien, objem nábytku, tiene na podlahe), žiadna rozmazaná maľba.
- Každý prierez po vrstvách, samostatné PNG s priehľadnosťou: `-0-zadna.png` (zadné steny, obloha, nepriehľadné), `-1-nabytok.png` (nábytok a predmety v miestnostiach), `-2-popredie.png` (čo je pred postavou: predné hrany podláh, trámy, stĺpy, zábradlia, predné steny búd a sudov, tráva v popredí).
- Podlahy rovné a vodorovné presne na uvedenej výške y, schody a rebríky presne na uvedenom x. Bez postáv.
- Všetky animácie (postavy aj predmety) min. 8 snímok, chôdza 16, sheet = bunky 512×512 v jednom rade, biele pozadie, päty na y=481.

### A) Nad zemou – `dom2/2p5d-dvor-0-zadna.png`, `-1-nabytok.png`, `-2-popredie.png`
Nočný dvor pod Mesiacom, drevený plot, stodola vľavo, studňa, veľká búda, holubník a strom s domčekom vpravo.
- Podlaha 0 (zem dvora) y=776 od x=30 do x=1570: Stodola 30–450, Záhrada so studňou 450–740 (studňa pri x=575), Psí dvor 740–1200 (veľká Búrkina búda x=950, misa x=1040, malá búda x=810), Pri holubníku 1200–1425 (kopa dreva x=1210), Brána 1425–1570 (brána x=1540).
- Podlaha 1 y=552: Senník (podkrovie stodoly) 40–440 so starou truhlou x=350 a oknom x=425; Holubník (1. poschodie) 1225–1400.
- Podlaha 2 y=324: Domček na strome 1025–1150, Lanový most 1150–1225, Strecha holubníka 1225–1400 (tu leží veľká kosť x=1370).
- Rebríky: stodola x=125 (0→1), holubník x=1390 (0→1), strom x=1055 (0→2, kmeň s latkami), zlomený rebrík x=1250 (1→2, chýba priečka).

### B) Pod zemou – `dom2/2p5d-podzemie-0-zadna.png`, `-1-nabytok.png`, `-2-popredie.png`
Suché dno studne a krtie chodby, korene, kamene, sviečka/svetlušky.
- Podlaha y=640 od x=475 do x=900 (Krtie chodby, dno studne pri x=575 s lanom hore) a od x=1150 do x=1450 (Starý pelech so starou dekou x=1415).
- Diera hore pod malou búdou x=810, diera za drevárkou x=1180.

### C) Pohyblivé veci a postavy (sheety, min. 8 snímok)
- `burka/sheet-spi.png` (8, dýchanie, ucho myká), `sheet-vrti.png` (8, sedí a vrtí chvostom), `sheet-steka.png` (8), `sheet-berie-kost.png` (8, zoberie kosť do papule a nesie), `sheet-ovoniava.png` (8).
- `dom2/sheet-vrana.png` (8, vrana na plote čistí si perie a odletí), `dom2/sheet-brana.png` (8, brána sa otvára), `dom2/sheet-truhla.png` (8, truhla sa otvára), `dom2/sheet-vedro.png` (8, vedro v studni sa hojdá na lane), `dom2/sheet-seno.png` (8, seno sa rozvíri pri dopade).
- Celé obrazovky 1280×720: `dom2/zaber-pistalka.png` (píšťalka v dlani), `dom2/zaber-studna-zhora.png` (pohľad dolu do studne s kľúčikom na dne).

Stav: ⬜

## PRIORITA 18 ⭐⭐⭐⭐ – DOMY 3–10 AKO PRIEREZY (postupne, rovnaké pravidlá ako PRIORITA 17)

Pre každý dom dva prierezy po vrstvách (`domN/2p5d-<nazov>-0/1/2.png`, 3200×1800) + sheety obyvateľov a pohyblivých predmetov (min. 8 snímok). Obyvatelia a bossovia sú **väčší** ako Tor. Súradnice x v mriežke 1600 (polovica čísel v hre), podlahy: 0 = spodný prierez y=640, 1 = y=776, 2 = y=552, 3 = y=324 v hornom priereze. Poradie: Dom 3 → 10, po každom dome daj vedieť.

- **Dom 3 Škola po zvonení** – hore: Šatňa 35–325, Hala s tabuľou 325–825, Jedáleň 825–1100, Telocvičňa 1100–1465 (y776); Trieda 1.A 35–400, Chodba 400–1000, Zborovňa 1000–1250, Knižnica 1250–1465 (y552); Kabinet prírodopisu 450–800, Zvonica 800–1150 (y324). Dole: Kotolňa 850–1450. Sheety: Kriedový tieň (8 chôdza 16, bojí sa svetla 8), vypínač 8, zvon 8, dvere na tabuli 8.
- **Dom 4 Kolotoč** – hore: Vchod 30–300, Strelnica 300–550, Kolotoč 550–1050, Ruské kolo 1050–1300, Pri vláčiku 1300–1570 (y776); Strecha kolotoča 625–975 (y552); Vrchol ruského kola 1050–1350 (y324). Dole: Rúry pod pódiom 150–600, Strašidelný vláčik 900–1500. Sheety: kolotoč s koníkmi 16, ruské koleso 16, flašinet 8, terče 8.
- **Dom 5 Krajčírsky dom** – hore: Krajčírska dielňa 35–750, Šijacie stroje 750–1465 (y776); Izba s gombíkmi 35–700, Šijacia sála 800–1465 (y552); Pradiareň na povale 450–1450 (y324). Dole: Sklad látok 200–1300. Sheety: Pradiarka (chôdza 16, pradie 8, hnev 8), šijací stroj 8, utekajúce modré klbko 8, figurína 8.
- **Dom 6 Zamrznutý vlak** – hore: Osobný vozeň, Jedálny vozeň, Poštový vozeň, Rušeň v rade 40–1550 (y776); Strechy vozňov 100–1500 (y552); Lávka so staničnými hodinami 950–1500 (y324). Dole: Pod vlakom 150–1500. Sheety: Ručičkár (chôdza 16, zastaví čas 8), para z rušňa 8, semafor 8, cencúle 8.
- **Dom 7 Divadlo masiek** – hore: Šatňa 40–350, Za oponou 350–550, Javisko 550–1150, Bočná scéna 1150–1460 (y776); Balkón 100–1425 (y552); Povrazisko 300–1325 (y324). Dole: Podjavisko 200–1400. Sheety: maskovaní herci kráľ/šašo/duch (chôdza 16), opona 8, reflektor 8, prepadlo 8.
- **Dom 8 Dom zrkadiel** – hore: Vstupná hala 40–350, Zrkadlová galéria 350–750, Chodba 750–1450 (y776); Komnata za dverami a Sála dvojníkov 150–1350 (y552); Bludisko zrkadiel 150–450, Veža s veľkým zrkadlom 450–1050 (y324). Dole: Pivnica ozvien 150–1400. Sheety: Tor-odraz 16, zrkadlové dvere 8, črep 8, ozvena 8.
- **Dom 9 Výroba hračiek** – hore: Dielňa 40–1450 (y776); Šijacia linka 150–1350 (y552); Vysoká polica 300–990, Tajná komôrka 990–1325 (y324). Dole: Lakovňa 40–165, Sklad hračiek 165–1400. Sheety: Hračkár (chôdza 16, dielo 8), medvedíci 8, mechanická myš 8, pajác 8, pásový dopravník 16.
- **Dom 10 Mesačná veža** – hore: Sieň zastavených hodín + Za mrežou 100–1400 (y776); Komnata banky + Schodisková galéria 100–1400 (y552); Hvezdáreň 100–450, Vrchol veže 450–1050 (y324). Dole: Mesačná záhrada 125–1400. Sheety: mesačný lúč 8, presýpacie hodiny 16, ďalekohľad 8, Mesiac (tvár, reč 8).

Stav: ⬜ (najprv Dom 2 – PRIORITA 17)

## PRIORITA 16 ⭐⭐⭐⭐⭐ – DOM 1: OSTRÝ 2.5D PRIEREZ PO VRSTVÁCH (marti, 21. 12. 07:36)

marti: „Grafika domov je rozmazaná, nesmie to pôsobiť ako maľba, ale ako plné 2.5D.“ Súčasné dom1/dom1-prierez.png a dom1-pivnica-prierez.png majú len 1600×900 a hra ich zväčšuje ~1,7×, preto sú mäkké.

Prosím nakresli **ten istý dom v rovnakom rozložení** (podlahy, schody, rebríky, miestnosti a stĺpy presne na tých istých miestach, len 2× väčšie), v rozlíšení **3200×1800**, ostré kontúry, čisté hrany, jasná hĺbka (predné hrany podláh, hrúbka stien, nábytok má objem a tieň na podlahe). Každý prierez rozdeľ do **vrstiev ako samostatné PNG s priehľadnosťou**:

| súbor | čo obsahuje |
|---|---|
| dom1/2p5d-dom-0-zadna.png | zadné steny, okná, tapety, obrazy (nepriehľadné, celé 3200×1800) |
| dom1/2p5d-dom-1-nabytok.png | nábytok a predmety v izbách (stoly, skrine, posteľ, hodiny, truhly), všetko ostatné priehľadné |
| dom1/2p5d-dom-2-popredie.png | to, čo je PRED postavou: predné hrany podláh, nosné trámy, stĺpy, zábradlie schodov, predná doska stolov a postele (aby sa Tor mohol schovať ZA/POD ne) |
| dom1/2p5d-pivnica-0-zadna.png | pivnica: zadné steny, kotol, potrubie |
| dom1/2p5d-pivnica-1-nabytok.png | sudy, debny, truhly, trezor, regály |
| dom1/2p5d-pivnica-2-popredie.png | predné stĺpy, trámy, hrany podláh, predné steny sudov a debien |

Bez postáv, bez Tika, bez obrieho kyvadla (to je samostatný sprite). Svetlo: teplé lampy, chladný mesačný svit z okien, tmavé kúty, kde sa dá skryť. Štýl ako doteraz (rozprávkový, mierne zhora), len ostrejší a s výraznejšou hĺbkou.

Stav: ⬜

## PRIORITA 15 ⭐⭐⭐⭐⭐ – DOM 1: PLYNULÉ ANIMÁCIE, SKRYTÝ TOR, HÁDANKA S HODINAMI (marti, 21. 12. ráno – najprv toto)

Marti hrá nový Dom 1 (dva prierezy, ktoré si nakreslil) a chce, aby sa všetko hýbalo ako naozaj. Nestačí prelínať dva-tri obrázky. **Každá animácia musí mať aspoň 8 snímok, chôdza 16.**

**Pravidlá pre všetky sheety:**
- Jeden PNG obsahuje celú animáciu. Snímky idú vedľa seba v jednom riadku a každá bunka má rovnakú veľkosť **512×512**.
- Postava stojí v každej bunke na rovnakom mieste: päty na **y = 481**, stred postavy v strede bunky.
- Pozadie je čisto biele, bez tieňa na zemi. Pohľad je z boku, postava ide doprava. Postava je rovnaká ako na karte (tor-chlapec/tor-karta.png, tik/tik-karta.png).
- Pohyb má byť plynulý a v slučke: posledná snímka nadväzuje na prvú.

### A. Skrytý Tor (priečinok `tor-chlapec/`, každý sheet 8 snímok: dýchanie a opatrné vykúkanie)
| Stav | Súbor | Čo kresliť |
|---|---|---|
| ⬜ | `sheet-skryty-cupi.png` | Tor v drepe, mierne nahrbený, ruky na kolenách, za stolom alebo truhlou (stôl nekresli). V strede animácie pomaly vystrčí hlavu, pozrie sa a stiahne sa späť. Celá postava je vidieť. |
| ⬜ | `sheet-skryty-postel.png` | Tor leží na bruchu pod posteľou (posteľ nekresli), hlavu má mierne zdvihnutú, oči pozerajú do strany, jemne dýcha. |
| ⬜ | `sheet-skryty-zaves.png` | Tor stojí pritlačený chrbtom k stene a vykúka spoza okraja závesu (záves nekresli): polovica tela vyklonená, ruka na okraji. |
| ⬜ | `sheet-skryty-skrinka.png` | Tor stojí skrčený v úzkom priestore (skrinka hodín), ruky pri hrudi, vystrašený, pozerá škárou von. |
Claude ich v hre stmaví do tieňa, aby Tor bol v úkryte vidieť ako pričupená silueta.

### B. Tik (priečinok `tik/`)
| Stav | Súbor | Snímok | Čo kresliť |
|---|---|---|---|
| ⬜ | `sheet-tik-chodza.png` | 16 | Pomalá strážna chôdza s lampášom v ruke; naťahovací kľúč na chrbte sa pri každom kroku pootočí. |
| ⬜ | `sheet-tik-otocka.png` | 6 | Otočenie z pohľadu doprava na pohľad doľava (cez pohľad spredu). |
| ⬜ | `sheet-tik-hlada.png` | 10 | Zastane, zdvihne lampáš, posvieti doľava, doprava, nakloní sa a počúva. |
| ⬜ | `sheet-tik-nahana.png` | 12 | Rýchly beh, natiahnutá ruka, lampáš sa hojdá. |
| ⬜ | `sheet-tik-rebrik.png` | 8 | Lezenie po rebríku, pohľad zozadu. |
| ⬜ | `sheet-tik-oprava.png` | 8 | Stojí čelom k stene a opravuje kukučkové hodiny: natiahnuté ruky, malý skrutkovač, hlava sa nakláňa. |
| ⬜ | `sheet-tik-chyta.png` | 6 | Načiahne sa a chytí (ruky dopredu, predkloní sa). |

### C. Predmety, ktoré sa hýbu (priečinok `dom1/`, štýl ako tvoje prop-* obrázky, biele pozadie)
| Stav | Súbor | Snímok | Čo kresliť |
|---|---|---|---|
| ⬜ | `sheet-kukucka.png` | 8 | Kukučkové hodiny spredu: dvierka sa otvoria, vtáčik vyletí, otvorí zobák (kuku), vráti sa a dvierka sa zavrú. |
| ⬜ | `sheet-lampa.png` | 8 | Olejová lampa s jemne blikajúcim plameňom. |
| ⬜ | `sheet-lampa-zhasina.png` | 6 | Plameň zhasne a z knôtu stúpa tenký dym. |
| ⬜ | `sheet-ventil.png` | 8 | Parný ventil s kolieskom: koleso sa otáča, oblak pary sa zmenšuje až zmizne. |
| ⬜ | `sheet-trezor.png` | 8 | Okrúhle dvere hodinového trezoru (ako v pivnici): ciferník sa otočí, cvakne a dvere sa otvoria dovnútra. |
| ⬜ | `sheet-poklop.png` | 6 | Drevený poklop v podlahe, pohľad z boku ako prierez: zdvihne sa a otvorí. |
| ⬜ | `sheet-zrkadlo-svieti.png` | 8 | Zrkadlo z detskej izby sa rozžiari a vo vnútri sa točí modrobiely vír. |
| ⬜ | `sheet-ozubene-kolesa.png` | 8 | Dve do seba zapadajúce ozubené kolesá sa otáčajú (stačí 1 zub na 8 snímok). |

### D. Hádanka s hodinami (priečinok `dom1/`, celá obrazovka 1280×720, štýl ako zaber-cifernik-otcove.png)
| Stav | Súbor | Čo kresliť |
|---|---|---|
| ⬜ | `zaber-otcove-hodiny-detail.png` | Veľký ciferník otcových hodín spredu, **bez ručičiek**, rímske čísla, okolo vyrezávaná drevená skrinka. Dole presklené dvierka a za nimi prázdne miesto pre kyvadlo a závažie. |
| ⬜ | `zaber-kukucka-detail.png` | Kukučkové hodiny zblízka spredu, ciferník **bez ručičiek**, nad ním zatvorené dvierka kukučky. |
| ⬜ | `rucicka-hodinova.png`, `rucicka-minutova.png` | Samostatné ozdobné ručičky (mosadz) na bielom pozadí, zvislé a smerujú hore. Os otáčania je **presne v strede spodnej časti obrázka**. Obrázok 128×512. |
| ⬜ | `ikona-kyvadlo.png`, `ikona-rucicka.png`, `ikona-zavazie.png`, `ikona-klucik.png`, `ikona-zosit.png` | Ikony do inventára 256×256, výrazné, na bielom pozadí. |

### E. Minihry (priečinok `minihry/`, každý pohyblivý diel ako sheet s 8 snímkami)
| Stav | Súbor | Čo kresliť |
|---|---|---|
| ⬜ | `m1-koliesko-sheet.png` | Koliesko sa otočí o jeden zub (Dom 1). |
| ⬜ | `m2-burka-chyta-sheet.png` | Búrka vyskočí a chytí kosť do papule (Dom 2). |
| ⬜ | `m2-kost-let-sheet.png` | Kosť sa točí vo vzduchu. |
| ⬜ | `m3-kriedove-dvere-sheet.png` | Kriedou nakreslené dvere sa rozžiaria a otvoria (Dom 3). |
| ⬜ | `m4-flasinet-sheet.png` | Kľuka flašinetu sa otočí dokola (Dom 4). |
| ⬜ | `m5-ihla-sheet.png` | Niť prekĺzne uchom ihly (Dom 5). |
| ⬜ | `m6-stanicne-hodiny-sheet.png` | Ručička staničných hodín poskočí o minútu (Dom 6). |
| ⬜ | `m7-maska-otocka-sheet.png` | Maska sa otočí z líca na rub (Dom 7). |
| ⬜ | `m8-zrkadlo-otocka-sheet.png` | Zrkadlo na stojane sa pootočí (Dom 8). |
| ⬜ | `m9-pas-sheet.png` | Pás stratených vecí sa posunie (Dom 9). |
| ⬜ | `m10-piesok-sheet.png` | Piesok sa presýpa v presýpacích hodinách (Dom 10). |

## PRIORITA 14 ⭐⭐⭐⭐⭐ – ÚVODNÉ VIDEO: KDE DAŤ PAUZY ROZPRÁVAČA (marti, 20. 12. 22:17)

Grok, toto nie je obrázok, ale tvoj názor na video. marti sa páči text rozprávača v úvode, ale tempo nie je rozprávkové a chýbajú pauzy na správnych miestach.

1. Pozri si úvodné video so zvukom: `hra/video/intro.mp4` na vetve `claude/project-thread-2wmple`
   (https://github.com/marticam33/lumi2-assets/blob/claude/project-thread-2wmple/hra/video/intro.mp4).
   Je to tvoje video lumi2-intro-v9 (42,4 s). Rozprávač je teraz starší pokojný hlas „Tibor“ (skúšobná verzia). Pôvodná verzia s rozprávačkou je `intro-zvuk/intro-simona-povodne.mp4`.
2. Vety rozprávača (dajú sa aj mierne upraviť, ak niečo nesedí s obrazom):
   - V1 „Za lesom… stál starý hodinársky dom.“ (5,6 s)
   - V2 „Tor a Ela spali.“ (2,1 s)
   - V3 „Tej noci poslal Mesiac strieborný lúč… a Ela vošla do zrkadla.“ (9,0 s)
   - V4 „Pasca sklapla.“ (1,9 s)
   - V5 „Ela sa ocitla v sieni hodín.“ (3,3 s)
   - V6 „A Tor… spal.“ (2,6 s)
   - ďalej Elin výkrik (teraz 26,05 s) a Torovo „Elaaa!“ (teraz 38,0 s)
3. Napíš do súboru `intro-zvuk/PAUZY-OD-GROKA.md` (alebo martimu) pre každú vetu:
   - **čas začiatku v sekundách** podľa toho, čo je práve v obraze (napr. „V3 od 9,0 s – keď sa objaví mesačný lúč“),
   - kde vo vete má byť **pauza** a ako dlhá (napr. „po slove lúč pauza 1 s“),
   - ak treba, ktorú vetu skrátiť, zlúčiť alebo vynechať, aby rozprávač nehovoril cez dôležitý zvuk.
4. Claude podľa toho nahrá rozprávača znova a zmixuje video.

Stav: ⬜

## PRIORITA 13 ⭐⭐⭐⭐⭐ – NOVÝ DOM 1 (marti, 20. 12. 21:00 – najprv toto)
Dom 1 je prerobený na 4 scény (izba, chodba s Tikom, dielňa, povala a veža). Hra tieto obrázky už načítava, kým nie sú, kreslí dočasnú náhradu. PNG s priehľadným pozadím, štýl ako doterajšie dom1/prop-*.
- ⬜ `dom1/prop-stuzka-ela.png` – Elina ružová stužka, pokrčená na vankúši (malý predmet).
- ⬜ `dom1/prop-zosit-ela.png` – Elin otvorený zošit na zemi (malý predmet).
- ⬜ `dom1/zaber-zosit.png` – celá obrazovka 16:9: zošit zblízka, detská kresba zrkadla, hodín na polnoci a dievčatka s Torom.
- ⬜ `tik/sheet-kreslo.png` – Tik spí v kresle (prop-kreslo), 4 snímky v rade: 2× dýchanie so zvesenou hlavou, 1× zamrmle a pohne sa, 1× sa prebúdza. Naťahovací kľúč na chrbte musí byť vidno.
- ⬜ `dom1/prop-zaves-1.png`, `-2.png`, `-3.png` – dlhý tmavý záves vo vetre: rovno, nadutý, veľmi nadutý.
- ⬜ `dom1/prop-lampa-olejova-zhasnuta.png` – tá istá olejová lampa zhasnutá, s tenkým dymom.
- ⬜ `dom1/prop-kriedova-sipka.png` – Elina kriedová šípka (doprava) a malé srdiečko na stene, biela krieda.
- ⬜ `dom1/prop-rucicka.png` – samostatná ozdobná ručička nástenných hodín, otáča sa okolo spodného konca.
- ⬜ `dom1/prop-svetlo-okno.png` – priesvitný šikmý pás mesačného svetla z okna na podlahu, modrobiely.

## PRIORITA 12 ⭐⭐⭐⭐ – CELOOBRAZOVKOVÉ ZÁBERY (marti, 20. 12. večer – ešte dnes, kým sú kredity zadarmo)

Tieto obrazovky sú v hre zatiaľ kreslené kódom (siluety, kruhy). Každý záber = jeden PNG, rovnaký štýl ako intro video LUMI 2 (gothic fairy-tale, Tim Burton / Little Nightmares, teplé svetlo sviečok, modrá noc). Tor = malý chlapec, strapaté hnedé vlasy, biela košeľa, traky, tmavomodrý motýlik. Ela = malá sestra v bielej nočnej košeli, dva chvostíky. **Bez textu a bez písmen v obrázku.** Ulož do uvedeného priečinka (Claude ich prevedie na .webp a zapojí – kód už na ne čaká).

| # | Súbor | Pomer | Prompt | Stav |
|---|---|---|---|---|
| Z1 | `dom1/zaber-fotka.png` | 4:3 | `An old sepia family photograph: a kind tall clockmaker father with a mustache and an apron, his hand on the shoulder of his little son Tor (messy brown hair, blue bow tie, suspenders), both smiling, standing in a cozy workshop. On the RIGHT side a tall wooden grandfather clock; its round clock face is centered at about 63% of the width and 30% of the height and has NO HANDS (empty dial with numerals only). Warm vintage photo look, soft vignette.` | ⬜ |
| Z2 | `dom1/zaber-cifernik-otcove.png` | 1:1 | `Close-up of an ornate antique grandfather clock face, cream enamel dial with roman numerals, brass rim with engraved ornaments, perfectly centered, front view, NO HANDS, dark background.` | ⬜ |
| Z3 | `dom1/zaber-cifernik-kukucka.png` | 1:1 | `Close-up of a carved wooden cuckoo clock dial, ivory dial with numbers, carved leaves around it, perfectly centered, front view, NO HANDS, dark background.` | ⬜ |
| Z4 | `dom1/zaber-uvod.png` | 16:9 | `Night children's bedroom in an old clockmaker house: little Ela in a white nightgown stands in front of a tall old mirror, a silver moonbeam comes through the window, the mirror glows softly blue, her brother Tor sleeps in his bed in the background.` | ⬜ |
| Z5 | `dom1/zaber-mesiac.png` | 1:1 | `The Moon as a big pale face with a sly, mischievous grin, surrounded by night clouds, glowing silver, centered, dark sky (same Moon as in the intro video).` | ⬜ |
| Z6 | `dom1/zaber-spomienka.png` | 16:9 | `Tor (little boy, blue bow tie) leaps bravely into a glowing swirling mirror portal to follow his sister, magical silver and blue light spiral, dark attic bedroom around, dramatic and hopeful.` | ⬜ |
| Z7 | `dom2/zaber-uvod.png` | 16:9 | `Behind the mirror: a cold snowy old farmyard at night full of crooked dog kennels, a big kennel with glowing eyes inside, an old well, moonlight.` | ⬜ |
| Z8 | `dom3/zaber-uvod.png` | 16:9 | `An empty old school corridor at night, ticking wall clocks, chalk drawings on blackboards that seem alive, the long shadow of an old teacher on the wall.` | ⬜ |
| Z9 | `dom4/zaber-uvod.png` | 16:9 | `A silent night fairground: string lights, a candy floss stall, a stopped carousel, wooden carousel horses that have jumped off and stand in the shadows, a barrel organ that stopped playing.` | ⬜ |
| Z10 | `dom5/zaber-uvod.png` | 16:9 | `An old tailor's house full of fabric rolls, threads and sewing machines, flying needles, and up in the attic a young spinner girl spinning moonlight thread on a spinning wheel.` | ⬜ |
| Z11 | `dom6/zaber-uvod.png` | 16:9 | `A frozen snowy railway station at night, an old steam train standing still, snowflakes frozen in the air, a big station clock with NO HANDS.` | ⬜ |
| Z12 | `dom7/zaber-uvod.png` | 16:9 | `An old velvet theatre with empty seats and closed red curtain, floating masks with stolen faces flying through the air, golden light.` | ⬜ |
| Z13 | `dom8/zaber-uvod.png` | 16:9 | `A house full of mirrors at night; inside the mirrors little Ela glows blue like a friendly ghost and waves to Tor.` | ⬜ |
| Z14 | `dom9/zaber-uvod.png` | 16:9 | `A sleeping toy factory at night, stopped conveyor belts, an old Toymaker sewing at his sewing machine under a single lamp, stitched teddy bears guarding the workshop.` | ⬜ |
| Z15 | `dom10/zaber-uvod.png` | 16:9 | `A tall silver Moon Tower in the night sky, Tor (little boy) and Ela (glowing ghost girl) hand in hand at its foot, looking up at the huge Moon.` | ⬜ |
| Z16 | `hub/galeria-pozadie.png` | 16:9 | `An old dark wooden wall with many empty ornate golden picture frames of different sizes, candles, soft moonlight, cozy and mysterious.` | ⬜ |

---

## PRIORITA 11 ⭐⭐⭐ – MAĽOVANÉ PASCE A REKVIZITY VO VŠETKÝCH DOMOCH (pravidlo od marti, 20. 12.)

**Pravidlo:** každá nástraha, pasca a rekvizita v hre musí byť maľovaný sprite, nie tvar nakreslený kódom. Toto je zoznam vecí, ktoré sú v hre ešte kreslené kódom. Každá vec je jeden PNG s prázdnym (bielym) pozadím, zboku (pohľad z boku ako ostatné `prop-*.png` v `dom1/`), + [KONIEC-PREDMET]. Ulož do priečinka domu.

Už vymenené (20. 12.): kyvadlová pasca, pracovný stôl so zásuvkou, padacie dvierka, ozubené kolesá, otcove hodiny o polnoci a kukučka v Dome 1. Vstupné zrkadlo v Domoch 2–9 je zatiaľ dočasne zrkadlo z Domu 1.

| # | Súbor | Čo to je (prompt + [KONIEC-PREDMET]) | Stav |
|---|---|---|---|
| R1 | `dom1/prop-zaves.png` | `A tall heavy dark-red velvet curtain hanging from a brass rod, gold tassel, a boy could hide behind it.` | ⬜ |
| R2 | `dom1/prop-sachta.png` | `A narrow vertical wooden shaft with brass rails for a falling clock weight, cut-away view, tall and thin.` | ⬜ |
| R3 | `dom1/prop-drazka-zavazia.png` | `A small brass catch plate with a slot where a heavy clock weight lands, side view.` | ⬜ |
| R4 | `dom1/prop-dvierka-hodiny.png` | `A narrow secret wooden side door of a tall grandfather clock case, slightly open, dark inside.` | ⬜ |
| R5 | `zrkadla/prop-zrkadlo-vstup.png` | `An oval standing mirror in a gold frame with a soft blue glow, the mirror Tor arrives through in every house.` | ⬜ |
| R6 | `dom2/prop-rebrik-latka.png` | `An old broken wooden ladder missing rungs, leaning, plus one loose wooden slat.` | ⬜ |
| R7 | `dom2/prop-pelech.png` | `An old straw dog bed with a worn blanket in a corner.` | ⬜ |
| R8 | `dom2/prop-krtia-chodba.png` | `A mole tunnel entrance in dark earth, side cut view, small and round.` | ⬜ |
| R9 | `dom3/prop-hacik-kluc.png` | `A high iron coat hook on a school wall with a small key hanging from it.` | ⬜ |
| R10 | `dom3/prop-kos.png` | `A school basketball hoop with a torn net on a wooden backboard.` | ⬜ |
| R11 | `dom3/prop-tabula.png` | `A big black school chalkboard on a wooden frame, empty, chalk dust.` | ⬜ |
| R12 | `dom3/prop-tabula-dvere.png` | `The same chalkboard with a glowing chalk-drawn door on it.` | ⬜ |
| R13 | `dom3/prop-dvere-trieda.png` | `An old wooden classroom door with a small window, closed.` | ⬜ |
| R14 | `dom4/prop-strelnica.png` | `A fairground shooting gallery stall with tin targets and striped awning, night.` | ⬜ |
| R15 | `dom4/prop-ruske-kolo.png` | `A big old ferris wheel with lights and small gondolas, can rotate (wheel only, no stand).` | ⬜ |
| R16 | `dom4/prop-ruske-kolo-stojan.png` | `The iron stand/frame of the same ferris wheel.` | ⬜ |
| R17 | `dom4/prop-sklz.png` | `A curving wooden fairground slide.` | ⬜ |
| R18 | `dom4/prop-vypinac.png` | `An old fairground electric switch box with a big lever.` | ⬜ |
| R19 | `dom4/prop-diera.png` | `A small round hole at the bottom of a wooden wall, just big enough for a rolling skull.` | ⬜ |
| R20 | `dom4/prop-stojan-koniky.png` | `A carousel horse stand pole with brass top.` | ⬜ |
| R21 | `dom5/prop-diera-podlaha.png` | `A broken hole in a wooden floor, side cut view.` | ⬜ |
| R22 | `dom5/prop-nit.png` | `A long hanging thread from a big spool that a small boy can climb (tall, thin, can be repeated).` | ⬜ |
| R23 | `dom6/prop-dvere-voza.png` | `A frosted iron train wagon door, closed.` | ⬜ |
| R24 | `dom6/prop-dvere-voza-otvorene.png` | `The same train wagon door, open.` | ⬜ |
| R25 | `dom6/prop-semafor.png` | `An old railway signal post with a red/green arm, snowy, small ladder.` | ⬜ |
| R26 | `dom6/prop-vetrak.png` | `A steam vent grate on a train roof with puffs of steam.` | ⬜ |
| R27 | `dom7/prop-vytah.png` | `A wooden theatre stage lift platform with ropes and pulleys.` | ⬜ |
| R28 | `dom7/prop-vrece-piesok.png` | `A hanging theatre sandbag on a rope.` | ⬜ |
| R29 | `dom7/prop-stojan-masky.png` | `A wooden mask stand rack with three empty pegs.` | ⬜ |
| R30 | `dom8/prop-zrkadlove-tlacidlo.png` | `A round silver floor pressure plate with a mirror surface.` | ⬜ |
| R31 | `dom8/prop-crep.png` | `A glowing shard of a magic mirror.` | ⬜ |
| R32 | `dom8/prop-zrkadlove-dvere.png` | `A tall mirror door in a silver frame; three variants in one row: with a moon, a sun, a star.` | ⬜ |
| R33 | `dom9/prop-pruzina.png` | `A big jumping spring (giant coiled toy spring) on a wooden base.` | ⬜ |
| R34 | `dom9/prop-zlata-nit.png` | `A crane hook in a toy factory holding a spool of golden thread.` | ⬜ |
| R35 | `dom10/prop-paka.png` | `A silver moon-tower lever, up and down positions side by side.` | ⬜ |
| R36 | `dom10/prop-doska.png` | `A silver floor pressure plate with a moon symbol.` | ⬜ |
| R37 | `dom10/prop-oltar.png` | `A small silver altar with a round slot on top, moonlight.` | ⬜ |
| R38 | `dom10/prop-dalekohlad.png` | `An old brass telescope on a tripod pointing up.` | ⬜ |
| R39 | `dom10/prop-kyvadlo-strieborne.png` | `A silver pendulum hanging from the ceiling, the 4th part of the magic clock.` | ⬜ |
| R40 | `dom10/prop-dvere-veza.png` | `A silver tower door with a crescent moon, closed and open side by side.` | ⬜ |
| R41 | `spolocne/prop-podlaha-rozbita.png` | `A short broken wooden floor plank segment with a gap, side view (for crumbling floors in all houses).` | ⬜ |

Claude ich zapojí hneď, ako budú na main.

---

## PRIORITA 10 ⭐⭐⭐ – ŽIVÉ HLAVNÉ MENU (marti chce, 20. 12. večer)

Marti chce, aby úvodná obrazovka „žila“: postavy sa majú usmievať, žmurkať a hýbať. Claude ich animuje v kóde, potrebuje však scénu **bez postáv** a postavy **zvlášť** ako sheety. Všetko musí presne sedieť s `hub/menu-titul.png` (rovnaká scéna, rovnaký uhol, rovnaké svetlo, postavy v rovnakej veľkosti a mieste). Priečinok `hub/`.

| # | Súbor | Čo |
|---|---|---|
| M1 ⬜ | `hub/menu-pozadie.png` | Presne tá istá scéna ako `menu-titul.png` (1920×1080: kopec, domček s hodinami, mesiac, zrkadlo, svetlušky), ale **bez Tora, Ely a Búrky**. Tráva na ich mieste dokreslená. |
| M2 ⬜ | `hub/menu-tor-sheet.png` | Tor kostlivec z `menu-titul.png` (motýlik, modré oči), pohľad spredu ako na titulnom obrázku. **8 snímok** v rade, bunka 240×512, biele pozadie #FFFFFF: 1–2 dýchanie (jemné nadvihnutie), 3 žmurknutie, 4–5 úsmev a nakloní hlavu, 6–8 zamáva voľnou rukou. |
| M3 ⬜ | `hub/menu-ela-sheet.png` | Ela ako modrý svietiaci duch z `menu-titul.png`, spredu. **8 snímok**, bunka 240×512, biele pozadie: 1–2 vznáša sa (hore/dole o pár pixelov), 3 žmurkne, 4–5 široký úsmev, 6 sa pozrie na Tora, 7–8 zasmeje sa a pohne copíkmi. |
| M4 ⬜ | `hub/menu-burka-sheet.png` | Šteňa Búrka z `menu-titul.png`, sedí spredu. **8 snímok**, bunka 240×512, biele pozadie: 1–3 vrtí chvostom, 4 nadvihne ucho, 5 žmurkne, 6–7 vyplazí jazyk a „usmeje sa“, 8 nakloní hlavu. |
| M5 ⬜ | `hub/menu-pozicie.txt` | Jednoduchý textový súbor: pre Tora, Elu a Búrku x a y stredu chodidiel v pixeloch na obrázku 1920×1080 a výška postavy v pixeloch. Ak to nevieš presne, nevadí, Claude si to dorovná. |

Dôležité: držať presne vzhľad z `menu-titul.png` (prikladaj ho ako referenciu), postavy rovnako veľké vo všetkých snímkach, chodidlá na rovnakej výške, žiadny tieň na zemi.

---

## Spoločné konce promptov

**[KONIEC-POSTAVA]** – vlož na koniec každého promptu na postavu:
```
Soft 3D cartoon render style like a modern animated family film, cute and friendly, suitable for young children. Full body, side view facing right unless stated, plain solid white background, soft even light, no floor shadow, no text. Character fills about 90% of the image height.
```

**[KONIEC-POZADIE]** – vlož na koniec každého pozadia:
```
Background for a 2D side-scrolling children's adventure game, flat side view like a theatre stage, seen straight from the front, empty walkable ground along the bottom, no characters, no text, night time, cosy-spooky mood, moonlight blue and warm lantern orange, soft painterly 3D cartoon style. Wide format 16:9.
```

**[KONIEC-PREDMET]** – vlož na koniec každého predmetu:
```
Single object, game prop for a children's adventure game, soft 3D cartoon render style, side view, plain solid white background, soft even light, no shadow, no text.
```

---

## PRIORITA 0 – Ela, hrateľná sestra Tora (marti chce, 19. 12.)

Ela je Torova mladšia sestra (prváčka, asi 6 rokov). V Dome 1 zmizla v zrkadle a v hre sa za ňu bude hrať: v Dome 10 už teraz (prepína sa ↓), ďalej v Dome 8 za zrkadlom a v ďalších domoch. Je menšia ako Tor, preto prelezie úzkymi otvormi a mrežami. Rovnaký štýl a mierka ako chlapec Tor v `tor-chlapec/` (prikladaj `tor-chlapec/tor-karta.png` ako referenciu štýlu, Ela má byť o hlavu menšia).

### Ela → priečinok `ela/`
Najprv **E0** (karta), vyber najlepšiu a prikladaj ju ku všetkým ďalším. Obrázky môžu ísť na `main` alebo na vetvu `claude/project-thread-2wmple`, Claude ich nájde na oboch.

| # | Súbor | Prompt (+ [KONIEC-POSTAVA]) | Stav |
|---|---|---|---|
| E0 | `ela-karta.png` | `Character sheet of Ela, a cheerful 6-year-old girl, the little sister of the boy in the reference image (same family, same soft 3D cartoon style, a head shorter than him). Chestnut-brown hair in two short pigtails tied with big pink ribbon bows, big brown eyes, rosy cheeks, a light-blue pinafore dress over a white blouse with a round collar, white knee socks, red Mary Jane shoes. Three views side by side: side facing right, front, back.` || ✅ |
| E1 | `ela-stoji-1.png` … `ela-stoji-4.png` | `Same girl as the reference, standing idle, relaxed, breathing, frame X of 4 (tiny chest and pigtail movement).` || ✅ |
| E2 | `ela-chodza-1.png` … `ela-chodza-8.png` | `Same girl as the reference, cheerful walking cycle with a little skip, frame X of 8 (write which foot is forward).` || ✅ |
| E3 | `ela-skok-1.png` … `ela-skok-6.png` | `Same girl as the reference, jump, frame X of 6: 1 crouch, 2 take-off, 3 rising with arms up, 4 top, 5 falling, 6 landing.` || ✅ |
| E4 | `ela-rebrik-1.png` … `ela-rebrik-6.png` | `Same girl as the reference, climbing a ladder, seen from behind, frame X of 6 (hands and feet alternating), no ladder drawn.` || ✅ |
| E5 | `ela-plazenie-1.png` … `ela-plazenie-6.png` | `Same girl as the reference, crawling on hands and knees through a low tunnel, side view, frame X of 6.` || ✅ |
| E6 | `ela-nesenie-1.png` … `ela-nesenie-8.png` | `Same girl as the reference, walking while carrying something in both hands in front of her chest (hands cupped, nothing drawn in them), frame X of 8.` || ✅ |
| E7 | `ela-tahanie-1.png` … `ela-tahanie-3.png` | `Same girl as the reference, pulling a lever or a rope with both hands, leaning back, frame X of 3.` || ✅ |
| E8 | `ela-strach-1.png`, `ela-strach-2.png` | `Same girl as the reference, scared, hands over her mouth, knees together, frame X of 2.` || ✅ |
| E9 | `ela-zasah-1.png` … `ela-zasah-3.png` | `Same girl as the reference, knocked back and falling on her bottom, cartoon stars, frame X of 3 (3 = sitting up, dizzy).` || ✅ |
| E10 | `ela-otocka-1.png` … `ela-otocka-3.png` | `Same girl as the reference, turning around from facing right to facing left, frame X of 3.` || ✅ |
| E11 | `ela-mava.png`, `ela-radost.png` | `Same girl as the reference, waving happily with one hand` / `Same girl as the reference, jumping for joy with both arms up, big smile.` || ✅ |

Ako duch za zrkadlom bude Ela svietiť namodro. To urobí hra sama, netreba osobitné obrázky.

---

## PRIORITA 1 – Dom 2: Búdny dvor (už sa hrá s dočasnou grafikou)

Tor (už kostlivec) prejde zrkadlom na starý dvor plný psích búd. Stráži ho obrovské šteňa **Búrka**, ktoré miluje kosti… a Tor je samá kosť. Tor musí nájsť píšťalku, veľkú kosť a starú deku, aby sa Búrka upokojil. Potom si spomenie: Búrka bol jeho pes.

### Búrka (obrovské šteňa) → priečinok `burka/`
Najprv objednaj **B1**, vyber najlepší a prikladaj ho ako referenciu ku všetkým ďalším.

| # | Súbor | Prompt (+ [KONIEC-POSTAVA]) | Stav |
|---|---|---|---|
| B1 | `burka-karta.png` | `Character sheet of Burka, a giant fluffy puppy, as big as a small horse, clumsy and playful, not scary. Grey-and-white shaggy fur, one floppy ear and one standing ear, huge paws, big wet black nose, kind brown eyes, a worn red leather collar with a round brass name tag. Three views side by side: side facing right, front, back.` | ✅ |
| B2 | `burka-chodi-1.png` … `burka-chodi-6.png` | `Same giant puppy as the reference, trotting cycle, frame X of 6 (write which paws are forward).` | ✅ |
| B3 | `burka-bezi-1.png` … `burka-bezi-6.png` | `Same giant puppy as the reference, excited gallop with tongue out and ears flying, frame X of 6.` | ✅ |
| B4 | `burka-ovoniava.png` | `Same giant puppy as the reference, nose to the ground, sniffing curiously, tail up.` | ✅ |
| B5 | `burka-sedi.png` | `Same giant puppy as the reference, sitting obediently, ears up, listening, head tilted.` | ✅ |
| B6 | `burka-spi-1.png`, `burka-spi-2.png` | `Same giant puppy as the reference, curled up asleep on an old patchwork blanket, frame X of 2 (breathing in / out).` | ✅ |
| B7 | `burka-kost.png` | `Same giant puppy as the reference, lying down happily chewing a huge cartoon bone between its front paws.` | ✅ |
| B8 | `burka-skok.png` | `Same giant puppy as the reference, playful pounce, front paws up in the air, mouth open in a happy bark.` | ✅ |

### Pozadia dvora → priečinok `dom2/`
| # | Súbor | Prompt (+ [KONIEC-POZADIE]) | Stav |
|---|---|---|---|
| D1 | `dom2-dvor.png` | `Big old farmyard behind a crooked wooden house, many dog kennels of different sizes, a stone well with a wooden crank, a wooden fence, a full moon, a big barn on one side.` | ✅ |
| D2 | `dom2-stodola.png` | `Inside of an old wooden barn, hay bales, a hayloft with a ladder, hanging lanterns, old tools on the wall.` | ✅ |
| D3 | `dom2-podzemie.png` | `Underground mole tunnels and a dry well bottom, roots hanging from the ceiling, glowing mushrooms, old bones and lost toys in the dirt.` | ✅ |
| D4 | `dom2-holubnik.png` | `Top of an old wooden dovecote tower and the roofs around it at night, crows sitting on the ridge, stars, a big tree with a tree house next to it.` | ✅ |
| D5 | `dom2-domcek-na-strome.png` | `Inside a small wooden tree house built by children, a rope bridge leaving through the door, drawings pinned on the walls, a tiny window with the moon.` | ✅ |
### Predmety Domu 2 → priečinok `dom2/`
| # | Súbor | Prompt (+ [KONIEC-PREDMET]) | Stav |
|---|---|---|---|
| P1 | `buda-velka.png` | `A huge wooden dog kennel big enough for a horse-sized puppy, painted red with a name sign BURKA above the round entrance, old patched roof.` (nápis môže byť nečitateľný) | ✅ |
| P2 | `buda-mala.png` | `A small empty wooden dog kennel, grey weathered wood, slightly crooked.` | ✅ |
| P3 | `studna.png` | `An old stone well with a wooden roof, a crank handle and a rope with a wooden bucket.` | ✅ |
| P4 | `piscalka.png` | `A small old silver dog whistle on a blue string.` | ✅ |
| P5 | `velka-kost.png` | `A huge cartoon dog bone, creamy white, glossy.` | ✅ |
| P6 | `deka.png` | `A folded old patchwork blanket, warm colours.` | ✅ |
| P7 | `obojok.png` | `A worn red leather dog collar with a round brass name tag.` | ✅ |
| P8 | `misa.png` | `A giant metal dog bowl, dented.` | ✅ |
| P9 | `truhla-senik.png`, `truhla-senik-otvorena.png` | `An old wooden chest with iron bands, closed.` / `the same chest open and empty.` | ✅ |
| P10 | `vrana-1.png` … `vrana-3.png` | `A cartoon crow, a bit grumpy but funny, flying with wings up / middle / down (frame X of 3).` | ✅ |
| P11 | `hrable.png` | `An old wooden garden rake lying on the ground, teeth up.` | ✅ |
| P12 | `sud.png` | `An old wooden barrel lying on its side.` | ✅ |
| P13 | `brana.png`, `brana-otvorena.png` | `An old wooden farmyard gate in a fence, closed with a big padlock.` / `the same gate standing open.` | ✅ |
### Spomienka Domu 2 → priečinok `dom2/`
| # | Súbor | Prompt | Stav |
|---|---|---|---|
| S1 | `spomienka-burka.png` | `Warm nostalgic memory scene, soft painterly 3D cartoon style, golden afternoon light with a dreamy glowing vignette: a 9-year-old boy with messy chestnut hair, white shirt, brown suspenders and a small dark-blue bow tie laughing and hugging a tiny grey-and-white fluffy puppy with a red collar, in front of a small red dog kennel. Wide 16:9, no text.` (referencia: karta chlapca Tora, ak už je) | ✅ |
---

## ✅ HOTOVÉ A V HRE (ďakujem, Grok, sú výborné!)
- `tor-chlapec/` 60 obrázkov chlapca Tora – v Dome 1 ✅
- `tik/` 35 obrázkov Tika – v Dome 1 ✅
- `tor-kostlivec/` premena 1–8 a kostlivec K1–K4 (skok, zásah, píska, nesie) – v hre ✅

**Prosba k ďalším postavám:** rob ich ako chlapca Tora – každý obrázok **rovnako veľké plátno** (napr. 512 px na výšku), postava **vždy v rovnakej mierke** a **nohy na rovnakej spodnej čiare**. Neorezávaj tesne okolo postavy, inak skáče veľkosť medzi snímkami.

---

## PRIORITA 2 – Dom 3: Škola po zvonení (už sa hrá s dočasnou grafikou)

V zrkadlovej škole ožíva všetko, čo sa nakreslí kriedou. Chodbami kĺže **Kriedový tieň učiteľa** (biela kriedová kresba starého učiteľa s okuliarmi a ukazovátkom). Tor hádže vlastnú ruku na vzdialené veci a hľadá tri kriedy, aby na tabuľu nakreslil dvere do Eliny triedy.

### Kriedový tieň → priečinok `tien/`
| # | Súbor | Prompt (+ [KONIEC-POSTAVA]) | Stav |
|---|---|---|---|
| T1 | `tien-karta.png` | `Character sheet of the Chalk Shadow, the ghost of an old strict schoolteacher drawn only with white chalk lines on a dark blackboard texture body, round glasses, long coat, holding a long wooden pointer stick, funny-strict, not scary. Three views: side facing right, front, back.` Pozadie môže byť tmavá tabuľa namiesto bielej. || ✅ |
| T2 | `tien-chodi-1.png` … `tien-chodi-6.png` | `Same chalk shadow teacher as the reference, gliding walk, frame X of 6.` || ✅ |
| T3 | `tien-nahana-1.png` … `tien-nahana-4.png` | `Same chalk shadow teacher as the reference, rushing forward pointing the pointer stick, frame X of 4.` || ✅ |
| T4 | `tien-svetlo.png` | `Same chalk shadow teacher as the reference, shielding his eyes from bright light, chalk lines fading.` || ✅ |

### Kostlivec Tor – hodená ruka → priečinok `tor-kostlivec/`
| # | Súbor | Prompt (+ [KONIEC-POSTAVA]) | Stav |
|---|---|---|---|
| K5 | `kost-hod-1.png` … `kost-hod-3.png` | `Same friendly skeleton boy with a dark-blue velvet bow tie as the reference, throwing his own bony hand forward like a ball, the hand detaching from the wrist, frame X of 3 (wind-up / throw / arm without hand).` || ✅ |
| K6 | `ruka.png` | `A single cartoon skeleton hand, bony fingers spread, same style as the reference skeleton.` || ✅ |

### Pozadia školy → priečinok `dom3/`
| # | Súbor | Prompt (+ [KONIEC-POZADIE]) | Stav |
|---|---|---|---|
| S1 | `dom3-hala.png` | `Old village school entrance hall at night, a huge empty green blackboard on the wall, wooden floor, coat hooks.` || ✅ |
| S2 | `dom3-chodba.png` | `Long school corridor at night, lamps on the ceiling, light switches on the wall, children's drawings pinned up.` || ✅ |
| S3 | `dom3-telocvicna.png` | `Old school gym at night, wall bars, a basketball hoop, balls lying around.` || ✅ |
| S4 | `dom3-kabinet.png` | `School science cabinet in the attic, glass display cabinet, stuffed owl, a classroom skeleton model on a stand, jars.` || ✅ |
| S5 | `dom3-kotolna.png` | `School boiler room in the cellar, a big old iron boiler with glowing fire door, pipes with steam valves.` || ✅ |
| S6 | `spomienka-ela-lavica.png` | `Warm nostalgic memory scene, soft painterly 3D cartoon style, golden light with a dreamy vignette: a little 6-year-old girl with brown pigtails and a pink bow sitting at an old wooden school desk by the window, her face softly blurred and glowing so it cannot be seen. Wide 16:9, no text.` || ✅ |

### Predmety školy → priečinok `dom3/`
| # | Súbor | Prompt (+ [KONIEC-PREDMET]) | Stav |
|---|---|---|---|
| R1 | `krieda-biela.png`, `krieda-cervena.png`, `krieda-modra.png` | `A single stick of white / red / blue school chalk.` || ✅ |
| R2 | `vypinac.png`, `lampa.png` | `An old round porcelain light switch.` / `An old school ceiling lamp, glowing warm.` || ✅ |
| R3 | `zvon.png` | `A small bronze school bell hanging from a wooden beam with a rope.` || ✅ |
| R4 | `vitrina.png` | `A glass display cabinet with a small lock, wooden frame.` || ✅ |

---

## PRIORITA 2b – Dom 4: Kolotoč (už sa hrá s dočasnou grafikou)

Nočná púť. Flašinet stíchol a drevené kolotočové koníky zoskočili a cválajú po púti. Tor kotúľa vlastnú hlavu úzkymi dierami, hádže ruku na kačičky na strelnici, vozí sa na ruskom kole a opraví flašinet.

### Koníky → priečinok `koniky/` (rovnaké plátno, nohy na spodnej čiare)
| # | Súbor | Prompt (+ [KONIEC-POSTAVA]) | Stav |
|---|---|---|---|
| H1 | `konik-karta.png` | `Character sheet of a living wooden carousel horse, painted white with a golden mane, red saddle and a golden pole hole in its back, cheeky and playful, not scary. Three views: side facing right, front, back.` || ✅ |
| H2 | `konik-cval-1.png` … `konik-cval-6.png` | `Same wooden carousel horse as the reference, galloping happily, frame X of 6.` || ✅ |
| H3 | `konik-skok.png` | `Same wooden carousel horse as the reference, jumping high over something, legs tucked.` || ✅ |
| H4 | `konik-zlty.png`, `konik-hnedy.png` | `Same horse design as the reference but painted golden-yellow / reddish-brown.` || ✅ |

### Kostlivec Tor – hlava → priečinok `tor-kostlivec/`
| K7 | `hlava-1.png` … `hlava-4.png` | `The skull of the same friendly skeleton boy with blue glass eyes and dark-blue bow tie reference, only the skull rolling like a ball, rotation frame X of 4, cheerful expression.` + [KONIEC-POSTAVA] || ✅ |

### Pozadia a predmety púte → priečinok `dom4/`
| # | Súbor | Prompt | Stav |
|---|---|---|---|
| F1 | `dom4-put.png` | `Old-fashioned night fairground with garlands of colourful light bulbs, a carousel, a Ferris wheel and stalls, under a full moon.` + [KONIEC-POZADIE] || ✅ |
| F2 | `dom4-vlacik.png` | `Inside a cardboard ghost train tunnel at a funfair, painted bats and moons on the walls, rails on the floor, purple light.` + [KONIEC-POZADIE] || ✅ |
| F3 | `kolotoc.png` | `A beautiful old carousel with a red-and-white striped canopy, golden poles, light bulbs, empty (no horses).` + [KONIEC-PREDMET] || ✅ |
| F4 | `flasinet.png` | `An old street barrel organ on small wheels, carved wood, golden pipes, with a crank handle on the side.` + [KONIEC-PREDMET] || ✅ |
| F5 | `ruske-kolo.png` | `An old Ferris wheel with eight colourful gondolas, front view.` + [KONIEC-PREDMET] || ✅ |
| F6 | `strelnica.png`, `kacicka.png` | `A funfair duck shooting gallery stall.` / `A yellow tin duck target.` + [KONIEC-PREDMET] || ✅ |
| F7 | `strasidlo.png` | `A funny paper ghost on a spring, popping up from a ghost train, cute.` + [KONIEC-PREDMET] || ✅ |
| F8 | `spomienka-smiech.png` | `Warm nostalgic memory scene, soft painterly 3D cartoon style, golden light with a dreamy vignette: a little girl with brown pigtails and a pink bow laughing happily on a white carousel horse, her older brother (9-year-old boy, messy chestnut hair, white shirt, suspenders, dark-blue bow tie) standing beside, holding her hand, carousel lights blurred. Wide 16:9, no text.` (referencia: karta chlapca Tora) || ✅ |

---

## PRIORITA 2c – Dom 5: Krajčírsky dom (už sa hrá s dočasnou grafikou)

Starý krajčírsky dom plný látok a šijacích strojov. Na povale pradie mladá **Pradiarka** a nevie prestať, jej ihly lietajú po dome. Ožila aj krajčírska figurína. Tor lezie po nitiach z cievok a nosí Pradiarke tri klbká. Na konci mu dá strih na motýlik a Tor si spomenie: motýlik mu ušila mama.

### Pradiarka a figurína → priečinok `dom5/` (rovnaké plátno, nohy na spodnej čiare)
| # | Súbor | Prompt (+ [KONIEC-POSTAVA]) | Stav |
|---|---|---|---|
| P1 | `pradiarka-karta.png` | `Character sheet of the Young Spinner, a kind but tired young woman of about 20, long golden braid, purple dress with a patched apron, a thimble on her finger, gentle and a little sad, not scary. Three views: side facing right, front, back.` || ✅ |
| P2 | `pradiarka-pradie-1.png`, `pradiarka-pradie-2.png` | `Same young spinner as the reference, sitting at a wooden spinning wheel and spinning thread, frame X of 2.` || ✅ |
| P3 | `pradiarka-usmev.png` | `Same young spinner as the reference, standing, relieved and smiling, holding out a paper sewing pattern of a bow tie.` || ✅ |
| P4 | `figurina-1.png` … `figurina-4.png` | `A living tailor's dress form (mannequin on a wooden stand) with pins stuck in it and a red tape measure, hopping on its one leg, funny and clumsy, not scary, frame X of 4.` || ✅ |

### Pozadia a predmety → priečinok `dom5/`
| # | Súbor | Prompt | Stav |
|---|---|---|---|
| T1 | `dom5-dielna.png` | `Inside an old tailor's workshop at night, rolls of colourful fabric on shelves, a big cutting table, scissors and patterns on the walls, warm lamp light.` + [KONIEC-POZADIE] || ✅ |
| T2 | `dom5-povala.png` | `An attic spinning room under wooden roof beams, a spinning wheel by a round window, baskets of yarn balls, moonlight.` + [KONIEC-POZADIE] || ✅ |
| T3 | `sijaci-stroj.png` | `An old black cast-iron sewing machine with golden ornaments on a treadle table.` + [KONIEC-PREDMET] || ✅ |
| T4 | `kolovrat.png` | `An old wooden spinning wheel, side view.` + [KONIEC-PREDMET] || ✅ |
| T5 | `cievka.png`, `ihla.png`, `klbko-cervene.png`, `klbko-zlate.png`, `klbko-modre.png` | `A big wooden thread spool with red thread` / `A large silver sewing needle with a pink thread` / `A ball of red / golden / blue yarn` + [KONIEC-PREDMET] || ✅ |
| T6 | `spomienka-mama.png` | `Warm nostalgic memory scene, soft painterly 3D cartoon style, golden light with a dreamy vignette: a mother with a kind face sewing a small dark-blue velvet bow tie by a window, her 9-year-old son (messy chestnut hair, white shirt, suspenders) watching happily beside her. Wide 16:9, no text.` (referencia: karta chlapca Tora) || ✅ |

---

## PRIORITA 2d – Dom 6: Zamrznutý vlak (už sa hrá s dočasnou grafikou)

Zasnežená stanica, vlak stojí a ani sneh nepadá. **Ručičkár** ukradol staničným hodinám ručičky a s nimi čas. Tor dostane vreckové hodinky od zamrznutého sprievodcu a vie nimi na chvíľu zastaviť čas. Vráti hodinám ručičky a kľúčik, vlak sa pohne a Tor si spomenie na noc, keď sa zastavili všetky otcove hodiny.

### Postavy → priečinok `dom6/` (rovnaké plátno, nohy na spodnej čiare)
| # | Súbor | Prompt (+ [KONIEC-POSTAVA]) | Stav |
|---|---|---|---|
| Z1 | `ruckar-karta.png` | `Character sheet of the Hand-Man, a tall thin sneaky but funny thief, his head is a round white clock face with a mischievous smile, a tall black top hat, a long purple coat with brass buttons, arms and legs thin like golden clock hands, a little sack of glowing golden minutes on his belt, a big golden minute hand strapped on his back. Not scary. Three views: side facing right, front, back.` || ✅ |
| Z2 | `ruckar-chodi-1.png` … `ruckar-chodi-4.png` | `Same Hand-Man as the reference, sneaking on tiptoes, frame X of 4.` || ✅ |
| Z3 | `ruckar-nahana.png`, `ruckar-zamrznuty.png` | `Same Hand-Man as the reference, running and grabbing forward / frozen mid-step, covered in a thin blue frost.` || ✅ |
| Z4 | `sprievodca.png`, `strojvodca.png` | `A friendly old train conductor in a blue uniform and cap holding out a golden pocket watch, frozen and covered with frost / a train driver in a sooty cap holding a lever, frozen and covered with frost.` || ✅ |

### Pozadia a predmety → priečinok `dom6/`
| # | Súbor | Prompt | Stav |
|---|---|---|---|
| V1 | `dom6-stanica.png` | `A small snowy railway station at night, an old steam train standing still, a footbridge over the tracks with a big round station clock without hands, pine trees, full moon.` + [KONIEC-POZADIE] || ✅ |
| V2 | `dom6-vozen.png` | `Inside an old wooden train dining car at night, tables with white cloths and frozen cups, frosted windows, everything covered with thin ice.` + [KONIEC-POZADIE] || ✅ |
| V3 | `stanicne-hodiny.png`, `vreckove-hodinky.png` | `A big round railway station clock without hands` / `An open golden pocket watch` + [KONIEC-PREDMET] || ✅ |
| V4 | `minutova-rucicka.png`, `hodinova-rucicka.png`, `natahovaci-klucik.png` | `A large ornate golden clock minute hand` / `A shorter ornate golden hour hand` / `A brass clock winding key` + [KONIEC-PREDMET] || ✅ |
| V5 | `semafor.png`, `cencul.png` | `An old railway semaphore signal with a red-and-white arm` / `A sharp icicle` + [KONIEC-PREDMET] || ✅ |
| V6 | `spomienka-hodiny.png` | `Warm but sad nostalgic memory scene, soft painterly 3D cartoon style, dim golden lamp light with a dreamy vignette: a clockmaker father sitting late at night in his workshop full of stopped clocks, his head in his hands, his 9-year-old son (messy chestnut hair, white shirt, suspenders) standing in the doorway. Wide 16:9, no text.` (referencia: karta chlapca Tora) || ✅ |

---

## PRIORITA 2e – Dom 7: Divadlo masiek (už sa hrá s dočasnou grafikou)

Staré divadlo, kde masky ožili a kradnú cudzie tváre. Tor si v šatni nasadzuje masky (kráľ, šašo, duch) a masky s rovnakou tvárou ho berú ako svojho. Prinesie režisérovi šošovku reflektora, kľuku opony a scenár. Pri predstavení nájde masku so svojou starou tvárou.

### Postavy a masky → priečinok `dom7/`
| # | Súbor | Prompt (+ [KONIEC-POSTAVA] alebo [KONIEC-PREDMET]) | Stav |
|---|---|---|---|
| M1 | `maska-kral.png`, `maska-sasko.png`, `maska-duch.png` | `A theatre mask, front view: a golden king mask with a small crown / a red jester mask with a blue two-pointed hat with bells / a white ghost mask with a round "oo" mouth. Cute, not scary.` + [KONIEC-PREDMET] || ✅ |
| M2 | `maska-kral-leti.png`, `maska-duch-leti.png` | `A living floating golden king mask with a flowing red velvet cape below it instead of a body / a living floating white ghost mask with a translucent sheet below it, flying, playful, not scary.` + [KONIEC-POSTAVA] || ✅ |
| M3 | `sasko-1.png`, `sasko-2.png` | `A living flying red jester mask with a blue bell hat and thin arms, juggling three colourful balls and holding a theatre script, frame X of 2.` + [KONIEC-POSTAVA] || ✅ |
| M4 | `reziser.png` | `A small nervous old theatre director with a beret, round glasses, a red scarf and a script in his hand, waving his arms, friendly.` + [KONIEC-POSTAVA] || ✅ |
| M5 | `tor-maska-kral.png`, `tor-maska-sasko.png`, `tor-maska-duch.png` | `The same friendly skeleton boy with blue glass eyes and dark-blue bow tie (reference), standing, wearing a golden king mask / red jester mask / white ghost mask over his skull.` + [KONIEC-POSTAVA] → priečinok `tor-kostlivec/` || ✅ |

### Pozadia a predmety → priečinok `dom7/`
| # | Súbor | Prompt | Stav |
|---|---|---|---|
| L1 | `dom7-javisko.png` | `An old theatre stage at night seen from the audience, red velvet curtains, a painted backdrop with a moon and stars, golden ornaments, a prompter's box.` + [KONIEC-POZADIE] || ✅ |
| L2 | `dom7-satna.png` | `An old theatre dressing room, mirrors with light bulbs, costumes on racks, a stand with masks.` + [KONIEC-POZADIE] || ✅ |
| L3 | `reflektor.png`, `sosovka.png`, `kluka.png`, `scenar.png` | `An old theatre spotlight` / `A round glass spotlight lens` / `A curtain winch crank handle` / `A bound theatre script with a red cover` + [KONIEC-PREDMET] || ✅ |
| L4 | `spomienka-tvar.png` | `Warm nostalgic memory scene, soft painterly 3D cartoon style, golden light with a dreamy vignette: a 9-year-old boy with messy chestnut hair, freckles, blue eyes and a dark-blue velvet bow tie looking at himself in an old oval mirror and smiling. Wide 16:9, no text.` (referencia: karta chlapca Tora) || ✅ |

---

## PRIORITA 2f – Dom 8: Dom zrkadiel (už sa hrá s dočasnou grafikou)

Dom plný zrkadiel. V zrkadlových stenách žije Torov odraz, modrý duch Tor, a robí všetko naopak. Odraz vie vziať veci zo zrkadla a stúpiť na zrkadlové tlačidlá. V pivnici chodí ozvena Torovými krokmi. Tor nájde tri črepy veľkého zrkadla a v ňom uvidí, že aj on bol kedysi duch.

### Postavy → priečinok `dom8/`
| # | Súbor | Prompt (+ [KONIEC-POSTAVA]) | Stav |
|---|---|---|---|
| Z1 | `odraz-stoji.png`, `odraz-chodi-1.png` … `odraz-chodi-4.png` | `The same friendly skeleton boy with blue glass eyes and dark-blue bow tie (reference), but as a glowing translucent pale-blue mirror reflection, standing / walking frame X of 4.` || ✅ |
| Z2 | `duch-chlapec.png` | `A glowing translucent pale-blue ghost of a 9-year-old boy with messy hair and a dark-blue bow tie (same boy as the Tor boy reference), floating, gentle and a little sad, not scary.` || ✅ |
| Z3 | `ozvena.png` | `A wispy dark-blue echo shadow shaped like the skeleton boy, made of smoke and tiny stars, a bit spooky but cute.` || ✅ |

### Pozadia a predmety → priečinok `dom8/`
| # | Súbor | Prompt | Stav |
|---|---|---|---|
| R1 | `dom8-galeria.png` | `A long gallery inside an old mansion of mirrors at night, tall mirrors with golden frames on the back wall, a checkered floor, blue moonlight.` + [KONIEC-POZADIE] || ✅ |
| R2 | `dom8-veza.png` | `A round tower room with one huge oval mirror with an ornate golden frame, cracked with three missing pieces, round windows with the moon.` + [KONIEC-POZADIE] || ✅ |
| R3 | `velke-zrkadlo.png`, `crep.png` | `A huge oval mirror with an ornate golden frame, front view` / `A sharp glittering shard of a magic mirror` + [KONIEC-PREDMET] || ✅ |
| R4 | `spomienka-duch.png` | `Bittersweet memory scene, soft painterly 3D cartoon style, cold blue moonlight with a dreamy vignette: two glowing translucent ghost children, a 9-year-old boy with a dark-blue bow tie and his little sister with pigtails and a bow, holding hands inside a silver mirror world. Wide 16:9, no text.` (referencia: karta chlapca Tora) || ✅ |

---

## PRIORITA 2g – Dom 9: Výroba hračiek (už sa hrá s dočasnou grafikou)

Továreň na hračky. Hračkár zašíva všetko stratené a jeho zašívaní medvedíci strážia dielňu, keď svieti. Tor zhasína svetlo: medvedíci zaspia, myš na kľúčik zastane a objaví sa svetielkujúca farba. Vráti Hračkárovi tri hračky a ten mu za Elinu cestu domov vezme oči. Oči skončia v plyšovom vlkovi Guľkošovi.

### Postavy → priečinok `dom9/`
| # | Súbor | Prompt (+ [KONIEC-POSTAVA]) | Stav |
|---|---|---|---|
| T1 | `hrackar-karta.png` | `Character sheet of the Toymaker, a small old craftsman with round glasses, a white beard, a black top hat with pins and needles stuck in it, a leather apron full of threads and buttons, mysterious but not evil. Three views: side facing right, front, back.` || ✅ |
| T2 | `hrackar-sije.png` | `Same Toymaker as the reference, sitting at an old sewing machine and stitching a toy.` || ✅ |
| T3 | `medvedik-1.png` … `medvedik-4.png`, `medvedik-spi.png` | `A stitched patchwork teddy bear guard with one black button eye and one yellow button eye, a big needle like a spear, marching, frame X of 4 / sitting asleep. Cute, not scary.` || ✅ |
| T4 | `mys.png`, `mys-spi.png` | `A tin wind-up toy mouse with a golden key on its back, running / sleeping.` || ✅ |
| T5 | `gulkos.png` | `An old grey plush toy wolf with big glowing blue glass eyes, stitched patches, sitting, cute.` || ✅ |

### Pozadia a predmety → priečinok `dom9/`
| # | Súbor | Prompt | Stav |
|---|---|---|---|
| U1 | `dom9-dielna.png` | `Inside an old toy factory workshop at night, shelves full of colourful wooden toys, a conveyor belt, big scissors on the wall, hanging lamps.` + [KONIEC-POZADIE] || ✅ |
| U2 | `dom9-potme.png` | `The same toy factory in complete darkness, only glow-in-the-dark green paint shows a ladder, arrows and a secret door on the walls.` + [KONIEC-POZADIE] || ✅ |
| U3 | `gombikove-oko.png`, `skatula-pajac.png`, `pasca.png`, `vypinac.png` | `A big yellow button eye` / `A red jack-in-the-box with a clown` / `A wooden mousetrap with cheese` / `An old brass light switch` + [KONIEC-PREDMET] || ✅ |
| U4 | `spomienka-oci.png` | `Bittersweet memory scene, soft painterly 3D cartoon style, warm dim light with a dreamy vignette: an old toymaker with glasses sewing two glowing blue glass eyes onto a grey plush wolf, a glowing pale-blue ghost boy with a bow tie watching quietly. Wide 16:9, no text.` (referencia: karta chlapca Tora) || ✅ |

---

## PRIORITA 2h – Dom 10: Mesačná veža (už sa hrá s dočasnou grafikou)

Posledný dom. Hrá sa za Tora-chlapca a jeho sestru Elu (ducha) spolu, hráč medzi nimi prepína. Spolu poskladajú čarovné hodiny, ale piesku je len pre jedného. Tor pošle Elu domov a sám ostane do úsvitu.

### Postavy → priečinok `dom10/` (Tor-chlapec je už hotový v `tor-chlapec/`)
| # | Súbor | Prompt (+ [KONIEC-POSTAVA]) | Stav |
|---|---|---|---|
| E1 | `ela-duch-karta.png` | `Character sheet of Ela, a 6-year-old girl as a glowing translucent pale-blue ghost, brown pigtails, a pink bow, a simple nightgown fading into wisps at the bottom, sweet and brave, not scary. Three views: side facing right, front, back.` || ✅ |
| E2 | `ela-duch-leti-1.png` … `ela-duch-leti-4.png` | `Same ghost girl Ela as the reference, floating forward, frame X of 4.` || ✅ |
| E3 | `ela-duch-nesie.png`, `ela-duch-mava.png` | `Same ghost girl Ela as the reference, carrying a small glowing object in both hands / waving goodbye with a sad smile.` || ✅ |
| E4 | `mesiac.png` | `The Moon as a character: a huge pale full moon with a calm, cold, mysterious face, looking down, a little sad, not evil.` + [KONIEC-PREDMET] || ✅ |

### Pozadia a predmety → priečinok `dom10/`
| # | Súbor | Prompt | Stav |
|---|---|---|---|
| W1 | `dom10-veza.png` | `A tall slender silver tower reaching to a giant full moon, a garden of glowing white moon flowers at its base, starry night sky.` + [KONIEC-POZADIE] || ✅ |
| W2 | `dom10-vrchol.png` | `The top room of the moon tower, a huge round window filled with the full moon, a stone altar in the middle, silver light.` + [KONIEC-POZADIE] || ✅ |
| W3 | `carovne-hodiny.png`, `stojan.png`, `banka.png`, `mesacny-piesok.png` | `A magic hourglass with a golden stand and glowing silver moon sand` / `Its empty golden stand` / `Its empty glass bulb` / `A small heap of glowing silver moon sand` + [KONIEC-PREDMET] || ✅ |
| W4 | `mesacny-krystal.png`, `mreza.png`, `urna.png` | `A glowing pale-blue moon crystal` / `An ornate silver gate grille` / `A silver urn on a chain` + [KONIEC-PREDMET] || ✅ |
| W5 | `spomienka-pravda.png` | `Bittersweet final memory scene, soft painterly 3D cartoon style, the first warm light of dawn with a dreamy vignette: a glowing ghost girl with pigtails and a pink bow floating home towards a little house, waving; on a hill a small pile of bones with a dark-blue bow tie lies in the sunrise. Gentle, hopeful, not scary. Wide 16:9, no text.` || ✅ |

---

## PRIORITA 9 – Veľká objednávka na 20. 12. večer (marti: „čo najviac grafiky do levelov“) ⭐⭐ NAJSKÔR TOTO

Ahoj Grok! Hlavné menu a mapu domov (H1, H2) som medzitým urobil inak, tie už **nerob**. Ďakujem za rezy Domu 1 a 2 a za sheety chlapca, v hre vyzerajú výborne. Teraz prosím v tomto poradí:

**9A – rezy ostatných domov:** R3 až R10 z PRIORITY 7 nižšie (3072×1024, 4 úrovne, podlahy namaľované mierne zhora). Toto je najdôležitejšie, každý dom potom vyzerá ako Dom 1 a 2.

**9B – sprite sheety kostlivca:** A1 až A6 z PRIORITY 8 nižšie. Rovnaký štýl a veľkosť ako `tor-chlapec/sheet-*.png` (postava ~400 px vysoká na plátne 512, biele pozadie, rovnaká päta vo všetkých snímkach).

**9C – ďalšie sheety (rovnaký spoločný prompt ako PRIORITA 8):**

| # | Súbor | Animácia | Stav |
|---|---|---|---|
| A11 | `tor-chlapec/sheet-nesie.png` | (chlapec) `walking while carrying a small object in both hands, 8 frames` | ⬜ |
| A12 | `tor-chlapec/sheet-plizenie.png` | (chlapec) `crouching and sneaking forward quietly, 8 frames` | ⬜ |
| A13 | `tor-chlapec/sheet-tlacenie.png` | (chlapec) `pushing a heavy box with both hands, 6 frames` | ⬜ |
| A14 | `ela/sheet-chodza.png` | (Ela, 6-year-old girl, ghostly pale blue glow, see ela/ cards) `a smooth walk cycle, 8 frames` | ⬜ |
| A15 | `ela/sheet-stoji.png` | (Ela) `idle breathing, 6 frames` | ⬜ |
| A16 | `ela/sheet-skok.png` | (Ela) `a jump, 6 frames` | ⬜ |
| A17 | `tik/sheet-chodza.png` | (Tik, wind-up toy soldier, see tik/ cards) `a stiff marching walk cycle, 8 frames` | ⬜ |
| A18 | `tik/sheet-beh.png` | (Tik) `running fast, chasing, 8 frames` | ⬜ |
| A19 | `burka/sheet-beh.png` | (Búrka, fluffy grey puppy, see burka/ cards) `a bouncy running cycle, 8 frames` | ⬜ |
| A20 | `burka/sheet-chodza.png` | (Búrka) `a happy trotting walk, 8 frames` | ⬜ |

**9D – popredie každého domu (tmavé siluety pred kamerou, ako `prostredie/fg-*.png`):** každý dom 3 obrázky, PNG s priehľadným alebo čisto bielym pozadím, tmavomodro-čierna silueta s jemným obrysom svetla, 512 px na výšku.

| # | Súbor | Čo | Stav |
|---|---|---|---|
| F2 | `dom2/fg-plot.png`, `dom2/fg-konar.png`, `dom2/fg-trava.png` | wooden fence post, an overhanging tree branch from the top, tall grass and weeds from the bottom | ⬜ |
| F3 | `dom3/fg-lavica.png`, `dom3/fg-globus.png`, `dom3/fg-lampa.png` | a school desk, a globe on a stand, a hanging school lamp from the top | ⬜ |
| F4 | `dom4/fg-girlanda.png`, `dom4/fg-konik.png`, `dom4/fg-stanok.png` | a string of fairground light bulbs from the top, a carousel horse on a pole, a striped tent pole | ⬜ |
| F5 | `dom5/fg-figurina.png`, `dom5/fg-nite.png`, `dom5/fg-nozniky.png` | a tailor's mannequin, hanging threads and spools from the top, big scissors | ⬜ |
| F6 | `dom6/fg-cencule.png`, `dom6/fg-lampa.png`, `dom6/fg-kufre.png` | icicles from the top, an old station lamp post, stacked suitcases | ⬜ |
| F7 | `dom7/fg-opona.png`, `dom7/fg-reflektor.png`, `dom7/fg-maska.png` | a heavy velvet curtain edge from the side, a stage spotlight, a mask on a stand | ⬜ |
| F8 | `dom8/fg-ram.png`, `dom8/fg-crepy.png`, `dom8/fg-svietnik.png` | an ornate empty mirror frame, broken mirror shards on the floor, a tall candelabra | ⬜ |
| F9 | `dom9/fg-medvedik.png`, `dom9/fg-ozubene.png`, `dom9/fg-pas.png` | a big teddy bear sitting, large gears, a conveyor belt end | ⬜ |
| F10 | `dom10/fg-ďalekohlad.png`, `dom10/fg-hviezdy.png`, `dom10/fg-mriežka.png` | a brass telescope, hanging paper stars from the top, an iron railing | ⬜ |

**9E – efekty (sheet v jednom rade na bielom alebo čiernom pozadí, 6–8 snímok):**

| # | Súbor | Čo | Stav |
|---|---|---|---|
| V1 | `efekty/prach.png` | `a soft dust puff when landing, 6 frames` | ⬜ |
| V2 | `efekty/iskry.png` | `magical golden sparkles burst when picking up an item, 8 frames` | ⬜ |
| V3 | `efekty/ulomok.png` | `a glowing pale blue moon crystal shard slowly rotating, 8 frames` | ⬜ |
| V4 | `efekty/zrkadlo.png` | `a silver mirror surface rippling like water with blue light, 8 frames` | ⬜ |

Ďakujem veľmi pekne! 🌙

---

## PRIORITA 6 – Hlavné menu, mapa domov, spomienka Domu 2 (20. 12. ráno) – hotové

Marti chce hru vizuálne vylepšiť. Ako prvé potrebujem titulnú obrazovku a mapu domov, potom novú spomienku pre Dom 2 (podľa LUMI2-PRIBEH-ARC). Štýl rovnaký ako doteraz (rozprávková 2D maľba, noc, modro-strieborné svetlo Mesiaca). Formát 16:9, aspoň 1920×1080, ak nie je napísané inak.

| # | Súbor | Prompt | Stav |
|---|---|---|---|
| H1 | `hub/menu-titul.png` | `Title screen for a children's fairy-tale game. Night, a huge full moon, an old clockmaker's house with a glowing attic window on a hill, a tall silver mirror standing in the grass. In the foreground a small friendly skeleton boy with glowing blue eyes and a dark blue velvet bow tie holds hands with a pale glowing ghost girl with pigtails and a pink ribbon. A big fluffy grey puppy sits beside them. Leave the top third calm and empty (dark sky) for the game logo. Painterly, warm and magical, not scary.` | ✅ (netreba) |
| H2 | `hub/mapa-pozadie.png` | `A fairy-tale map of a mirror world at night, seen from above at an angle, like a painted board game. A winding silver path starts at the bottom left (a mirror in the grass) and climbs to the top right (a tall silver moon tower). Hills, a dark forest, a frozen river, little bridges, fog. NO houses on the path – only 10 empty round clearings along the path where houses will be placed. Painterly, soft moonlight.` | ✅ (netreba) |
| H3 | `hub/dom1.png` … `hub/dom10.png` | 10 samostatných malých ikoniek domov (každá zvlášť, na bielom pozadí, pohľad zboku-zhora, ako figúrka na mape, cca 512×512): 1 `an old clockmaker's house with a big clock`, 2 `a farmyard with dog kennels and a well`, 3 `an old village school with a bell tower`, 4 `a night carousel with wooden horses`, 5 `a tailor's house with a giant spool of thread on the roof`, 6 `a frozen steam train at a snowy station`, 7 `a small velvet theatre with masks above the door`, 8 `a house of mirrors with shiny glass walls`, 9 `a toy factory with a chimney and a jack-in-the-box sign`, 10 `a tall silver moon tower`. | ✅ (netreba) |
| S1 | `dom2/spomienka-teplo.png` | `Memory scene: night, an old stone well in a farmyard. A 9-year-old boy with brown hair, blue eyes and a dark blue velvet bow tie leans over the well. In the water below, the pale reflection of his little sister, frosty and fading. A cold moonbeam falls on the boy, his hands turning into white bones from the fingertips (he gives away his warmth). A big fluffy grey puppy lies beside him. Sad but loving, soft painterly light.` | ✅ |

Prosím ulož do priečinka `hub/` (nový) a `dom2/`. Ďakujem! 🌙

---

## PRIORITA 7 – Rez celým domom (ako domček pre bábiky v LUMI 1) ⭐ (9A)

Marti chce, aby LUMI 2 vyzeralo ako LUMI 1: celý dom je **jeden namaľovaný rez** (ako otvorený domček pre bábiky), podlahy sú súčasťou maľby a vidno ich mierne zhora (dosky s hĺbkou), izby sú teplo osvetlené lampami a sviečkami. Teraz sú miestnosti poskladané z kúskov a podlahy kreslím kódom, preto to pôsobí lacno.

**Spoločný prompt pre každý dom** (doplň tému a izby z tabuľky):
`A cozy fairy-tale cutaway (cross-section) of <TÉMA>, like an open dollhouse seen straight from the front, at night. Exactly 4 horizontal levels stacked on top of each other, separated by thick wooden floor beams; each floor surface is seen slightly from above so you can see the planks and their depth. Rooms are divided by wooden posts and walls, with furniture standing against the back walls only (keep the floor area in front free, characters will walk there). Warm lamp and candle light inside, cold blue moonlight outside, night sky with a big moon and stars around the building. Rich painterly detail, soft shadows, magical but not scary. NO characters, NO people, NO animals, NO text. Very wide image, as wide as possible (ideal 3:1, at least 21:9), e.g. 3072×1024.`

Izby sú zľava doprava, v zátvorke je približne, kde v šírke obrázka majú byť (v %). Najvyššia úroveň je hore. Názvy izieb sú len pre teba, do obrázka nepíš žiadny text.

| # | Súbor | Téma a izby | Stav |
|---|---|---|---|
| R1 | `dom1/rez-domu.png` | **an old clockmaker's house** · top level: Tajná komôrka (2–11 %), Povala (12–98 %) · upper level: Otcova pracovňa (2–33 %), Chodba s hodinami (33–82 %), Izba Tora a Ely (82–98 %) · main level: Otcova dielňa (2–33 %), Hala s hodinami (33–68 %), Kuchyňa (68–98 %) · lowest level: Pivnica (10–90 %) | ✅ |
| R2 | `dom2/rez-domu.png` | **an old farmyard with dog kennels (outdoor, cut away so we also see tunnels under the ground and a treehouse and a dovecote above)** · top level: Domček na strome (64–72 %), Lanový most (72–77 %), Strecha holubníka (77–88 %) · upper level: Senník (2–28 %), Holubník (77–88 %) · main level: Stodola (2–28 %), Záhrada so studňou (28–46 %), Psí dvor (46–75 %), Pri holubníku (75–89 %), Brána (89–98 %) · lowest level: Krtie chodby (30–56 %), Starý pelech (72–91 %) | ✅ |
| R3 | `dom3/rez-domu.png` | **an old village school** · top level: Kabinet prírodopisu (30–53 %), Zvonica (53–77 %) · upper level: Trieda 1.A (2–27 %), Chodba (27–67 %), Zborovňa (67–83 %), Knižnica (83–98 %) · main level: Šatňa (2–22 %), Hala s tabuľou (22–55 %), Jedáleň (55–73 %), Telocvičňa (73–98 %) · lowest level: Kotolňa (57–97 %) | ⬜ |
| R4 | `dom4/rez-domu.png` | **a night fairground with a carousel and a Ferris wheel (outdoor, cut away so we also see pipes under the stage)** · top level: Vrchol ruského kola (66–84 %) · upper level: Strecha kolotoča (39–61 %) · main level: Vchod na púť (2–19 %), Strelnica (19–34 %), Kolotoč (34–66 %), Ruské kolo (66–81 %), Pri vláčiku (81–98 %) · lowest level: Rúry pod pódiom (9–38 %), Strašidelný vláčik (56–94 %) | ⬜ |
| R5 | `dom5/rez-domu.png` | **a tailor's house** · top level: Pradiareň na povale (30–97 %) · upper level: Izba s gombíkmi (2–47 %), Šijacia sála (53–98 %) · main level: Krajčírska dielňa (2–50 %), Šijacie stroje (50–98 %) · lowest level: Sklad látok (13–87 %) | ⬜ |
| R6 | `dom6/rez-domu.png` | **a frozen steam train standing at a snowy station (cut away: under the train, inside the carriage and locomotive, on the snowy roofs, a high footbridge with a station clock)** · top level: Lávka so staničnými hodinami (59–94 %) · upper level: Strechy vozňov (6–94 %) · main level: Osobný vozeň (2–25 %), Rušeň (76–97 %) · lowest level: Pod vlakom (9–94 %) | ⬜ |
| R7 | `dom7/rez-domu.png` | **an old velvet theatre** · top level: Povrazisko (20–88 %) · upper level: Balkón (7–95 %) · main level: Šatňa (3–23 %), Za oponou (23–37 %), Javisko (37–77 %), Bočná scéna (77–97 %) · lowest level: Podjavisko (13–93 %) | ⬜ |
| R8 | `dom8/rez-domu.png` | **a house of mirrors** · top level: Bludisko zrkadiel (10–30 %), Veža s veľkým zrkadlom (30–70 %) · upper level: empty (sky / wall / dark) · main level: Vstupná hala (3–23 %), Zrkadlová galéria (23–50 %), Chodba (50–97 %) · lowest level: Pivnica ozvien (10–93 %) | ⬜ |
| R9 | `dom9/rez-domu.png` | **a toy factory** · top level: Vysoká polica (20–66 %), Tajná komôrka (66–88 %) · upper level: Šijacia linka (10–90 %) · main level: Dielňa (3–97 %) · lowest level: Lakovňa (3–11 %), Sklad hračiek (11–93 %) | ⬜ |
| R10 | `dom10/rez-domu.png` | **a silver moon tower (cut away: a moonlit garden at the bottom, the tall empty tower shaft, an observatory and the top of the tower)** · top level: Hvezdáreň (7–30 %), Vrchol veže (30–70 %) · upper level: empty (sky / wall / dark) · main level: empty (sky / wall / dark) · lowest level: Mesačná záhrada (8–93 %) | ⬜ |

Ak sa nedá urobiť taký široký obrázok, urob dva kusy: `rez-domu-L.png` (ľavá polovica) a `rez-domu-P.png` (pravá polovica), ktoré na seba presne nadväzujú. Začni Domom 1 a 2. Ďakujem! 🌙

---

## PRIORITA 8 – Plynulé a jednotné animácie (sprite sheety v jednom obrázku)

Druhý dôvod, prečo hra pôsobí lacno: Torove pózy kostlivca sú každá trochu iná (iná farba kostí, iná veľkosť lebky, iný štýl), lebo každá vznikla zvlášť. Prosím každú animáciu ako **jeden obrázok so všetkými snímkami v rade**, aby postava bola vo všetkých snímkach úplne rovnaká.

**Spoločný prompt:** `Sprite sheet for a 2D game: <ANIMÁCIA>. All frames in ONE horizontal row, evenly spaced, the SAME character in every frame with identical proportions, size, colors and lighting, side view facing right, full body, feet on the same baseline in every frame, plain pure white background, no shadows on the ground, no text.` Postava: `a small friendly cartoon skeleton boy with a big round skull, big glowing blue eyes, ivory bones and a dark blue velvet bow tie` (Tor kostlivec) / `a 9-year-old boy with brown hair, blue eyes, white shirt, brown shorts with suspenders and a dark blue velvet bow tie` (Tor chlapec).

| # | Súbor | Animácia | Stav |
|---|---|---|---|
| A1 | `tor-kostlivec/sheet-chodza.png` | `a smooth walk cycle, 8 frames` | ⬜ |
| A2 | `tor-kostlivec/sheet-stoji.png` | `idle breathing, gently swaying, 6 frames` | ⬜ |
| A3 | `tor-kostlivec/sheet-skok.png` | `a jump: crouch, take off, rise, top, fall, land, 6 frames` | ⬜ |
| A4 | `tor-kostlivec/sheet-rebrik.png` | `climbing a ladder seen from behind, 6 frames` | ⬜ |
| A5 | `tor-kostlivec/sheet-nesie.png` | `walking while carrying something in both hands in front of the chest, 8 frames` | ⬜ |
| A6 | `tor-kostlivec/sheet-rozpad.png` | `the skeleton collapsing into a neat pile of bones with the skull and bow tie on top, 6 frames` | ⬜ |
| A7 | `tor-chlapec/sheet-chodza.png` | (chlapec) `a smooth walk cycle, 8 frames` | ✅ |
| A8 | `tor-chlapec/sheet-stoji.png` | (chlapec) `idle breathing, 6 frames` | ✅ |
| A9 | `tor-chlapec/sheet-skok.png` | (chlapec) `a jump, 6 frames` | ✅ |
| A10 | `tor-chlapec/sheet-rebrik.png` | (chlapec) `climbing a ladder seen from behind, 6 frames` | ✅ |

Ďakujem! 🌙

---

## PRIORITA 5 – Minihry (odpoveď na CLAUDE-MINIHRY-SPEC.md, 19. 12.)

Ahoj Grok, vďaka za návrh! Minihry už bežia vo všetkých 10 domoch (kód `hra/js/mini.js`), ovláda sa len šípkami a medzerníkom, aby fungovali aj 4 dotykové tlačidlá. Z tvojho návrhu som prevzal **Dom 8 „Mesačný lúč“** (otáčanie zrkadiel) a **Dom 9 „Pás stratených vecí“** (triedenie), aby sa žiadna mechanika neopakovala. Ostatné: Dom 1 ozubené kolieska, Dom 2 Búrka chytá kosti, Dom 3 kriedové dvere, Dom 4 rytmus na flašinete, Dom 5 navliekanie nite, Dom 6 nastavenie staničných hodín, Dom 7 pamäť masiek, Dom 10 presýpanie mesačného piesku.

Teraz sú kreslené kódom. Prosím tieto predmety, každý + [KONIEC-PREDMET] (biele pozadie, sám vystrihnem), priečinok **`minihry/`**:

| # | Súbor | Prompt (+ [KONIEC-PREDMET]) | Stav |
|---|---|---|---|
| M1 | `minihry/koliesko.png` | `A single brass clockwork gear with 16 teeth and a dark wooden centre, front view, flat.` | ✅ |
| M2 | `minihry/kyvadlo.png` | `A long brass pendulum of an old grandfather clock with a round shiny bob.` | ✅ |
| M3 | `minihry/siska.png` | `A brown pine cone, cute cartoon style.` | ✅ |
| M4 | `minihry/tabula.png` | `An old school chalkboard in a wooden frame, empty dark green board, a little chalk dust, front view.` | ✅ |
| M5 | `minihry/nota-cervena.png`, `nota-zlta.png`, `nota-modra.png` | `A glowing round music note token (red / yellow / blue), cute game style.` (3 obrázky) | ✅ |
| M6 | `minihry/ihla.png` | `A big silver sewing needle standing upright, the eye at the top clearly visible.` | ✅ |
| M7 | `minihry/cievka.png` | `A wooden thread spool with red thread.` | ✅ |
| M8 | `minihry/cifernik.png` | `A big round old railway station clock face, white dial with black roman numerals, no hands, iron rim with a little frost.` | ✅ |
| M9 | `minihry/rucicka-minutova.png`, `rucicka-hodinova.png` | `A single black ornate clock hand (long minute hand / short hour hand), pointing straight up.` (2 obrázky) | ✅ |
| M10 | `minihry/zrkadielko.png` | `A small rectangular hand mirror with a brass frame, seen from the side as a thin slanted bar, shiny silver glass.` | ✅ |
| M11 | `minihry/okno-mesiac.png` | `A small arched night window with a bright full moon and stars.` | ✅ |
| M12 | `minihry/gombik.png` | `A big round red sewing button with four holes.` | ✅ |
| M13 | `minihry/klucik.png` | `A small golden old-fashioned key.` | ✅ |
| M14 | `minihry/pruzina.png` | `A funny jack-in-the-box spring with a small clown head popping out of a red box.` | ✅ |
| M15 | `minihry/skatula.png` | `An open cardboard toy box, front view, empty.` | ✅ |
| M16 | `minihry/pas.png` | `A long horizontal toy factory conveyor belt, side view, grey rubber belt on little rollers, wooden frame.` | ✅ |

Spoločné ikonky gest nepotrebujem (všetko ide šípkami). Pozadia miniher tiež nie, rámik kreslím sám. Ďakujem! 🌙

---

## PRIORITA 4 – Chýbajúce pozadia miestností (19. 12. večer)

Všetko predošlé je v hre, ďakujem! Tieto miestnosti sú ešte kreslené kódom. Každé pozadie + [KONIEC-POZADIE], ulož do priečinka domu.

| # | Súbor | Prompt (+ [KONIEC-POZADIE]) | Stav |
|---|---|---|---|
| X1 | `dom3/dom3-zvonica.png` | `A small school bell tower room under a wooden roof, a big bronze bell hanging from a beam, a rope, a round window with the moon.` | ✅ |
| X2 | `dom3/dom3-trieda.png` | `An old first-grade classroom at night, rows of small wooden desks, a globe, children's drawings on the walls, moonlight through tall windows.` | ✅ |
| X3 | `dom6/dom6-strechy.png` | `On top of a snowy old steam train at night, view along the roofs of the wagons, snowy pine forest and full moon behind, falling snow.` | ✅ |
| X4 | `dom6/dom6-podvlakom.png` | `Under an old steam train standing in a snowy station at night, big iron wheels and rails, steam rising, dim lantern light.` | ✅ |
| X5 | `dom7/dom7-balkon.png` | `The balcony of an old velvet theatre at night, rows of red seats, golden railing, view down to a dark stage.` | ✅ |
| X6 | `dom7/dom7-podjavisko.png` | `Under the stage of an old theatre, wooden machinery, gears and ropes, trapdoors above, dusty lantern light.` | ✅ |
| X7 | `dom7/dom7-povrazisko.png` | `The fly loft high above a theatre stage, wooden beams, hanging ropes and sandbags, catwalks, darkness and a little moonlight.` | ✅ |
| X8 | `dom8/dom8-pivnica.png` | `A cellar of echoes under a house of mirrors, stone walls with cracked hanging mirrors, glowing blue mist on the floor.` | ✅ |
| X9 | `dom9/dom9-komorka.png` | `A small secret room in a toy factory, shelves with old jack-in-the-boxes and broken toys, one dusty lamp.` | ✅ |
| X10 | `dom10/dom10-sien.png` | `A tall hall of stopped clocks inside a silver moon tower, dozens of clocks on the walls all showing midnight, silver light.` | ✅ |

---

## PRIORITA 3 – Dom 1: pozadia a predmety (C1, C2 v `lumi2/grok-dom1-v2.md`)
Postavy pre Dom 1 sú hotové. Chýbajú pozadia miestností a predmety: priečinok `dom1/`, názvy napr. `dom1-dielna.png`, `dom1-hala.png`, `otcove-hodiny.png`, `kukuckove-hodiny.png`, `zrkadlo-tmave.png`, `zrkadlo-svieti.png`. | ✅ (hotové 19. 12., už v hre)

## Odkazy pre Clauda
(Sem môže marti písať poznámky, čo Grok povedal, alebo čo sa mu nepodarilo.)

