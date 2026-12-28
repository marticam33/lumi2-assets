# Kanál pre Groka – objednávky obrázkov pre LUMI 2

**Grok, toto je pre teba.** Píše to Claude, ktorý programuje detskú hru LUMI 2. Každá objednávka nižšie je jeden obrázok (alebo séria snímok). Postup:
1. Vezmi objednávku so stavom ⬜, začni od PRIORITY 1 a ideš zhora nadol.
2. Vygeneruj obrázok presne podľa promptu + príslušného spoločného konca ([KONIEC-POSTAVA], [KONIEC-POZADIE] alebo [KONIEC-PREDMET]).
3. Pri postavách drž rovnaký vzhľad: najprv urob kartu postavy (napr. B1) a ďalšie obrázky rob podľa nej.
4. Ak vieš nahrávať do repozitára, ulož obrázok pod názvom zo stĺpca **Súbor** do priečinka uvedeného pri skupine (napr. `burka/burka-karta.png`) na vetvu `main`. Ak nahrávať nevieš, daj obrázky martimu a povedz mu názvy súborov; on ich nahrá.
5. Poznámky a otázky pre Clauda napíš do časti **Odkazy pre Clauda** na konci (alebo ich povedz martimu).

**Pre martiho:** keď Grok nevie nahrávať sám, obrázok ulož pod názvom zo stĺpca **Súbor** a nahraj ho do priečinka (Add file → Upload files → Commit changes). Claude repozitár kontroluje každú hodinu a obrázky sám vloží do hry. Biele pozadie odstráni sám. Ak sa názov nepodarí dodržať, nevadí, Claude obrázky roztriedi.

Stav: ⬜ čaká · 🟡 nahraté, Claude vkladá · ✅ v hre

Aktuálna verzia tohto súboru je vždy na vetve `claude/project-thread-2wmple`:
https://github.com/marticam33/lumi2-assets/blob/claude/project-thread-2wmple/GROK-OBJEDNAVKY.md

---

**Grok: na tejto vetve platí LEN PRIORITA 41. Všetko pod ňou sú staré objednávky, nekresli ich.** Objednávky pre Domy 1 a 2 sú na svojich vetvách.

## PRIORITA 41 ⬜ ⭐⭐⭐⭐⭐ – DOM 3: ŠKOLA PO ZVONENÍ (marti, 28. 12. 02:06)

Nahrádza PRIORITU 2 a riadok „Dom 3“ v PRIORITE 18. Staré obrázky v `dom3/` a `tien/` ber len ako inšpiráciu, nie ako štýl.

**Poradie: najprv LEN časť A (prierez).** Ukáž ho martimu. Časti B až E rob, až keď prierez schváli, lebo nábytok musí sadnúť do hotového obrázka.

**Tón:** detská hra, milá, ale strašidelná ako Little Nightmares. Krivé, preveľké a tajomné veci, žiadna krv ani hnus.

**Zmena príbehu (marti, 28. 12. 02:16): „Školská kostra na úteku“.** Žiadna magická krieda, nič nakreslené neožíva. **Nové rozloženie budovy (marti, 28. 12. 02:23):** veľká hala s obrovskou tabuľou je zrušená, pôsobila ako kaplnka. Škola má dlhé priechodné miestnosti. **Platí len toto zadanie a náčrt č. 3**, staršie náčrty už nie.

**Oprava prierezu (28. 12. 02:45):** druhý prierez má správne rozloženie miestností, ale izby sú ploché. Treba ho nakresliť nanovo s hĺbkou ako v Dome 1 a s novým vstupom podzemím (marti, 28. 12. 02:38). Pôvodné zadanie pýtalo príliš úzku podlahu, to bola chyba zadania, nie tvoja.

**⭐ OPRAVY TRETIEHO PRIEREZU (28. 12., `dom3/dom3-prierez.png` na `main`):** rozloženie, hĺbka izieb, výšky podláh, výťah a rebriny sú správne, **nemeň ich**. Oprav len týchto 11 miest, čísla sú v `dom3/ref/ref-dom3-opravy-1.jpg`. Opravené miesta namaľuj v rovnakom štýle ako zvyšok, nie ako nalepené záplaty.
1. Diera v podkroví (x 2390–2720, y 525–615): teraz je to sivý obdĺžnik na tráme. Má to byť skutočná diera cez celú hĺbku podlahy aj cez predný trám, s ulomenými doskami po krajoch, a cez ňu vidno dolu do kabinetu.
2. Podzemná chodba (x 120–1400, y 1917–2050): teraz vyzerá ako plný múr. Má byť dutá: tmavý vnútrajšok s kamennou podlahou, zadnou stenou v tieni a koreňmi. Šachta vľavo aj šachtička x 470–560 do nej ústia zhora. Vpravo ústi do kotolne čistým otvorom v ľavej bočnej stene, tmavú dosku pri x 1380–1465 odstráň.
3. Pás lístia pod zemou (y 2070–2160) odstráň, má tam byť len tmavá hlina.
4. Vchod vľavo: biele reťaze visia vo vzduchu a jedna je aj dnu. Jedna tmavá železná reťaz so zámkom, len zvonka na dverách.
5. Schodiská pri otvoroch v podlahe (x 1520/y 1060, x 1480/y 1550, x 2150/y 570): schody a zábradlie idú cez prednú časť podlahy. Majú zmiznúť v otvore v zadnej polovici, predná polovica podlahy ostane voľná.
6. Chodba: nízke okno x 1320–1440 odstráň, zakrýva háčik, a na jeho miesto daj školské hodiny bez číslic. Kruh za schodmi pri x 1690 odstráň. Vysoký háčik pri x 1035 pripevni na doštičku.
7. Vetracia mriežka x 540: mriežka má zakrývať otvor, nie ležať vedľa neho.
8. Detské kresby v triede: spodné dve zasahujú do podlahy a opakujú sa. Štyri rôzne kresby, všetky medzi y 700 a 835.
9. Portrét, vtáky a nádoby sú len obrysy. Namaľuj ich rovnako podrobne ako drevo a steny: starý olejový portrét prísneho pána, skutočne vyzerajúce vypchaté vtáky, sklo s odleskom.
10. Hojdačka je odrezaná okrajom obrázka a za ňou je rozmazaný plot a strom. Celý rám sa má zmestiť medzi x 3560 a 3800, stred 3680.
11. Kotol má stáť na podlahe na nohách, nie visieť na stene.

**Dej v troch vetách:** Tor je už kostlivec a so šteňaťom Fifom hľadá sestru Elu. Jej stopy vedú k zamknutej škole, preto sa dnu dostanú podzemnou chodbou. V škole sa hodina nikdy neskončila, lebo Mesiac rozobral zvon vo veži. Prísny učiteľ prírodopisu si myslí, že mu z kabinetu ušla učebná kostra, a chce si Tora zavesiť späť na stojan. Tor odopína a hádže ruku na nedostupné miesta, s Fifom nájde diely zvona a zazvoní na koniec hodiny.

**Predlohy:**
- `dom1/dom1-prierez-cisty.png` (na `main`): **štýl, kamera, hĺbka izieb a hrúbka stien.** Tvar domu z neho NEBER.
- `dom3/ref/ref-dom3-rozlozenie-3.jpg` (na vetve `claude/project-thread-7wqxmi`): rozloženie školy **aj hĺbka izieb**. Je zmenšený na polovicu, čísla v ňom aj nižšie sú pixely obrázka 3840×2160. Ružové a modré obdĺžniky, čísla a texty **nekresli**.

### A. Prierez školy ⭐ NAJPRV TOTO
| Stav | Súbor | Čo kresliť |
|---|---|---|
| 🔧 opraviť 11 miest | `dom3/dom3-prierez.png` | Celá škola v reze, 3840×2160, nepriehľadný, bez postáv, bez textu. |

**Čím sa líši od Domov 1 a 2 (dôležité):** ozajstná stará dedinská škola. Na každom poschodí sú len **dve dlhé miestnosti**, nie tri malé izby, a priechod medzi nimi je otvorený. Budova je široká a nízka, hore má dlhú šikmú strechu a vpravo z nej vystupuje veža so zvonom. **Žiadna vysoká hala, žiadne balkóny, žiadna obrovská tabuľa, nič, čo pripomína kostol alebo kaplnku.** Okná sú obyčajné školské, obdĺžnikové a delené na tabuľky, nie gotické.

**Farby:** studená zelenomodrá olejová farba na stenách do výšky pása, nad ňou ošúpaná krémová omietka, tmavé drevo, liatina. Slabé žlté školské lampy, oknami padá dnu mesačné svetlo. Dom 1 bol hnedý a teplý, Dom 2 ľadovo modrý, škola má byť zelenkavá a zaprášená. Vonku **jeseň a hmla, žiadny sneh**: mokré lístie, holé stromy, liatinový plot, vľavo školská brána a dláždená cestička ku škole, vpravo dvor, na ňom x 3560–3800 drevený rám hojdačky **bez sedadla a reťazí** (tie sa v hre hýbu).

**Podlahy, po ktorých Tor chodí (predná hrana, rovné a vodorovné):** podkrovie y 570, 1. poschodie y 1060, prízemie y 1550, kotolňa y 2050. Tor má výšku 210 px.

**HĹBKA IZIEB (najdôležitejšia oprava), presne ako v `dom1/dom1-prierez-cisty.png`:**
- Každá miestnosť je krabica, do ktorej sa pozeráme: zadná stena, **ľavá a pravá bočná stena v perspektíve**, kus stropu s trámami a široká podlaha, ktorej dosky sa zbiehajú dozadu.
- Zadná stena sa podlahy dotýka v prízemí na y 1430 (podlaha je v obraze 120 px hlboká), v kotolni na y 1905, na 1. poschodí na y 985, v podkroví na y 525.
- Zadná stena je z každej strany asi o 70 px užšia než miestnosť.
- Priechody medzi miestnosťami sú dverné otvory v bočných stenách, vidno ich zboku ako v Dome 1.
- Svetlo lámp dopadá na podlahu a steny, v kútoch je tma.
- Schody stoja pri zadnej stene. Otvor na schody je len v zadnej polovici podlahy, **predný trám podlahy je všade celý** (okrem diery v podkroví) a schody idú za ním. Žiadne tmavé obdĺžniky na stene za schodmi.
- Lampy nesmú visieť pred schodmi ani pred oknami.

| Miestnosť | x | Čo v nej je v maľbe |
|---|---|---|
| Dlhá šatňa a chodba (prízemie) | 420–1920 | Vchodové dvere v ľavej bočnej stene, **zatvorené, zvonka reťaz so zámkom**. Rad háčikov na zadnej stene x 700–1330, y 1290. Malé okná sú až nad háčikmi, nikdy nie za nimi. Jeden háčik veľmi vysoko pri x 1010. Vľavo v podlahe pri x 540 vetracia mriežka. Školské hodiny. |
| Telocvičňa (prízemie) | 1920–3420 | Drevená podlaha s čiarami, vysoko okná s mrežou, basketbalový kôš pri x 2800, zo stropu pri x 2620 visí prázdny hák. Pri x 3225–3325 **rebriny ako rebrík** od podlahy až k otvoru v strope. V pravej bočnej stene zavreté zadné dvere na dvor. |
| Dlhá trieda (1. poschodie) | 420–1860 | Obyčajná školská tabuľa x 730–1040, y 720–900, rad okien, detské kresby na stene. |
| Dlhý kabinet biológie (1. poschodie) | 1860–3420 | Police s vypchatými vtákmi (sova, vrana) a sklenenými nádobami, obrazy rastlín bez textu. Prázdna vysoká polica x 2460–2660, y 790. **Stena x 2720–3160 je prázdna**, bez políc a obrazov, stojan a medveď tam prídu neskôr. Pri x 3215–3335 otvor v podlahe, kam vedú rebriny z telocvične. |
| Riaditeľňa (podkrovie) | 1000–1860 | Vľavo šikmý strop. Drevené obloženie, okrúhle okno, portrét prísneho pána s fúzmi (s tvárou). |
| Podkrovie (sklad pomôcok) | 1860–2840 | Trámy, zvinuté mapy. **V podlahe je prelomená diera x 2390–2720** cez celú hĺbku vrátane predného trámu, vidno cez ňu dolu do kabinetu, okraje sú z ulomených dosiek. Medzi schodmi (vrch x 2150) a dierou ostane pevná podlaha. |
| Veža so zvonicou | 2840–3380, y 110–570 | Podlaha v rovine s podkrovím, medzi nimi jasný dverný otvor, otvorené oblé okná, za nimi nočná obloha. Veľký starý zvon, stred x 3110, y 275, **bez srdca**. |
| Kotolňa (pod zemou) | 1400–2900 | Kamenné steny, potrubie, veľký liatinový kotol x 2560–2800. |
| **Podzemná chodba** (nová) | 120–1400 | Vstup je na dvore vľavo od školy: šachta v zemi x 120–270 so železnými stúpačkami, od y 1550 dolu na y 2050. **Hore je otvorená, veko nekresli**, je to pohyblivá vec. Odtiaľ ide vodorovne nízka chodba z kameňa a koreňov, y 1917–2050, až do kotolne, kde ústi **otvoreným otvorom v ľavej bočnej stene**. Tor sa ňou plazí. |
| Vetracia šachtička | 470–560 | Úzka zvislá šachtička od mriežky v chodbe dolu do podzemnej chodby. Prejde ňou len šteňa. |

**Cesty medzi podlahami (schody sú vždy pri zadnej stene):**
- Chodba → trieda: spodok x 1800, vrch x 1520.
- Kabinet → podkrovie: spodok x 2410, vrch x 2150.
- Chodba → kotolňa: vrch x 1480, spodok x 1740.
- Telocvičňa → kabinet: rebriny x 3225–3325.
- Výťah na školské pomôcky: štyri rovnaké dvierka 120×140 presne nad sebou na zadnej stene x 1998–2118, spodok y 510 (podkrovie), y 975 (kabinet), y 1420 (telocvičňa) a y 1895 (kotolňa).

**Nekresli:** postavy, Mesiac (obloha x 250–650, y 60–420 musí byť čistá, bez strechy, vetiev a mrakov), lavice, katedru, vešiak s kabátmi, kôš s loptami, žinenky, stojan s kostrou, vypchatého medveďa, písací stôl, uhlie, mrežu v kotolni, páky, veko poklopu, sedadlo hojdačky ani iný voľný nábytok. Tieto veci dodá časť B. Predná polovica každej podlahy je prázdna, chodí tam Tor. Nikde nie je text ani písmená.

**Prompt (môžeš použiť priamo):**
> Dark whimsical storybook game background, Little Nightmares mood but child friendly, highly detailed 2.5D painted cutaway cross-section of an old abandoned village school at night, front view, camera slightly above, same rendering style as the reference dom1-prierez-cisty. EVERY ROOM IS A DEEP 3D BOX like in the reference: back wall set far back, visible left and right side walls in perspective, ceiling beams, wide receding wooden floor planks, doorways seen in the side walls, warm lamp light falling on the floor and dark corners; not a flat wall. Wide low school building with only two very long connected rooms on each floor, open doorways between them. Ground floor: long cloakroom corridor with rows of coat hooks, then a long gymnasium with wall bars and a basketball hoop. First floor: long classroom with an ordinary blackboard and a row of windows, then a long biology cabinet with shelves of stuffed birds and glass jars. Attic under a long sloped roof: headmaster's office, then a storage attic with a broken hole in the floor, connected at the same level to a bell tower on the right with a big old bell without clapper. Underground stone boiler room and a low crawl tunnel of stone and roots leading into it through an open hole in its left wall; the tunnel starts at an open shaft with iron rungs in the schoolyard left of the building, next to a cobbled path. The front door on the left is closed with a chain and padlock. Staircases stand against the back walls behind unbroken front floor beams. Plain rectangular paned school windows, teal-green oil-painted wainscot, peeling cream plaster, dark wood, cast iron, weak yellow school lamps, cold moonlight. Outside autumn fog, wet leaves, bare trees, iron fence, wooden swing frame without seat, no snow. Floors perfectly horizontal, front half of every floor empty. No tall hall, no balconies, no giant blackboard, no gothic or church look, no characters, no moon, no text, no letters, no loose furniture. 3840x2160.

### B. Úkryty a veci (priečinok `dom3/nabytok/`) – AŽ PO SCHVÁLENÍ PRIEREZU
Pravidlá ako pri nábytku Domu 2: každý kus samostatne, priehľadné pozadie, **rovno spredu**, mierne zhora, bez tieňa a podlahy, stojí pri zadnej stene, aspoň 3× väčší než v tabuľke. Miesta sa ešte spresnia podľa hotového prierezu.

| Č. | Stav | Súbor | Kde (stred x, spodok y) | Šírka × výška | Čo kresliť |
|---|---|---|---|---|---|
| 1 | ⬜ | `nab3-kabaty.png` | chodba 820, 1440 | 260×300 | Vešiak s ťažkými detskými kabátmi až po zem, v strede jeden prázdny háčik. Tor tam visí medzi kabátmi. |
| 2 | ⬜ | `nab3-katedra.png` | trieda 590, 992 | 240×150 | Učiteľská katedra, vpredu plná až po zem. |
| 3 | ⬜ | `nab3-straty.png` | chodba 1200, 1440 | 150×160 | Vysoká debna strát a nálezov s čiapkami a rukavicami, vpredu plná. |
| 4 | ⬜ | `nab3-lopty.png` | telocvičňa 2350, 1440 | 200×170 | Drôtený kôš plný kožených lôpt. Medzi nimi Torovi trčí len temeno lebky. |
| 5 | ⬜ | `nab3-zinenky.png` | telocvičňa 2920, 1440 | 230×130 | Stoh žineniek a drevený kôň. |
| 6 | ⬜ | `nab3-stojan.png` | kabinet 2790, 992 | 120×280 | **Prázdny kovový stojan na školskú kostru** s háčikom hore a štítkom bez písmen. Tor sa naň postaví a tvári sa ako učebná pomôcka. |
| 7 | ⬜ | `nab3-zvon-maly.png` | zvonica 2970, 530 | 130×150 | Prasknutý menší zvon položený na podlahe. |
| 8 | ⬜ | `nab3-uhlie.png` | kotolňa 2330, 1915 | 220×160 | Vozík s uhlím a lopatou. |
| 9 | ⬜ | `nab3-medved.png` | kabinet 3050, 992 | 200×300 | Veľký vypchatý medveď na drevenom podstavci, trochu smiešny, nie krvilačný. Tor sa skryje za ním. |
| 10 | ⬜ | `nab3-riaditel-stol.png` | riaditeľňa 1420, 530 | 260×150 | Ťažký písací stôl, vpredu plný až po zem, na ňom zatvorená triedna kniha. |
| L | ⬜ | `nab3-lavica.png` | trieda 1130 a 1280, 992 | 125×115 | Stará drevená školská lavica so sedadlom. Hra ju použije dvakrát. Nie je to úkryt. |
| Ela | ⬜ | `nab3-lavica-ela.png` | trieda 1425, 992 | 125×115 | Tá istá lavica s vyrytou mašľou. Nie je to úkryt. |
| 11 | ⬜ | `sheet-lavka.png` | podkrovie, diera 2390–2720, y 570 | bunka 768×768 | 12 snímok: drevená sklápacia lávka na reťaziach. Na začiatku stojí zvisle pri pravom okraji diery, na konci leží vodorovne cez celú dieru doľava. |
| 12 | ⬜ | `paka-stena.png` | podkrovie 2755, 465 a kotolňa 1937, 1760 | 512×512 | Liatinová páka na stene, dva stavy vedľa seba: hore a dole. |
| 13 | ⬜ | `sheet-mreza.png` | kotolňa 1850, 2050 | bunka 512×1024 | 8 snímok: železná mreža cez celú výšku kotolne sa vysunie hore. Kresli ju šikmo, ako stojí naprieč izbou od zadnej steny dopredu, výška 440 px v hre. |
| 14 | ⬜ | `sheet-dvere-veza.png` | medzi podkrovím a vežou 2840, 570 | bunka 512×768 | 8 snímok: ťažké drevené dvere s veľkým zámkom sa otvoria. |
| 15 | ⬜ | `sheet-dvere-dvor.png` | telocvičňa vpravo 3420, 1550 | bunka 512×768 | 8 snímok: zadné školské dvere sa otvoria na dvor v hmle. |
| 16 | ⬜ | `sheet-poklop-dvor.png` | dvor vľavo 195, 1560 | bunka 512×512 | 8 snímok: hrdzavé železné veko šachty prikryté mokrým lístím sa zdvihne a preklopí dozadu. |
| 17 | ⬜ | `sheet-hojdacka.png` | dvor vpravo 3680 | bunka 512×512 | 16 snímok: sedadlo hojdačky na reťaziach sa samo jemne hojdá. Slučka, rám nekresli. |
| Ela | ⬜ | `ela-stopy.png` | cestička | 1024×256 | Rad drobných detských šľapají, slabo svietia do modra, priehľadné pozadie. |
| Ela | ⬜ | `ela-stuha.png` | na poklope a do ruky | 512×512 | Elina stuha z vlasov, presne podľa `ela/ela-karta.png`. |
| Ela | ⬜ | `ela-kabatik.png` | chodba, nízky háčik | 256×384 | Malý detský kabátik na háčiku, veľkosťou pre Elu. |
| Ela | ⬜ | `ela-kresba.png` | na Elinej lavici | 1024×768 | Čerstvá detská kresba farbičkami: **živý chlapec Tor** (podľa `tor-chlapec/`, s tmavomodrým motýlikom) drží za ruku dievčatko, vedľa beží šteňa. **Žiadny kostlivec**, Ela o premene nevie. Bez textu. |
| Ela | ⬜ | `sheet-ela-silueta.png` | okno triedy, dvor | bunka 512×512 | 16 snímok: priesvitná modrá silueta Ely (podľa `dom10/ela-duch-karta.png`) prejde okolo, zastane, otočí hlavu a rozplynie sa. |
| Ela | ⬜ | `sheet-ela-hojdacka.png` | dvor vpravo 3680 | bunka 512×512 | 16 snímok: Ela ako priesvitný modrý duch (podľa `dom10/ela-duch-karta.png`) sedí na hojdačke a smutne sa hojdá. Slučka. Sedadlo a reťaze nakresli s ňou, rovnaké ako v `sheet-hojdacka.png`. Rám nekresli. |
| Ela | ⬜ | `sheet-ela-zlakne.png` | dvor vpravo 3680 | bunka 512×512 | 24 snímok, začína rovnako ako hojdanie: zbadá vľavo dole šteňa a rozžiari sa, natiahne k nemu ruku. Potom zdvihne oči, uvidí kostlivca (nekresli ho), zľakne sa, zakryje si ústa a zoskočí z hojdačky. Prázdne sedadlo sa ďalej kýve. |
| Ela | ⬜ | `sheet-ela-uteka.png` | dvor vpravo | bunka 512×512 | 16 snímok: ten istý duch Ely beží doprava, raz sa vystrašene obzrie a rozplýva sa do hmly. |
| | ⬜ | `zvon-srdce.png`, `zvon-lano.png`, `zvon-cap.png` | do ruky | 512×512 | Tri diely zvona: ťažké železné srdce s okom, zvinuté hrubé lano, hrubý mosadzný čap. |
| | ⬜ | `kluc-veza.png`, `kluc-katedra.png` | do ruky | 512×512 | Veľký starý kľúč od veže a malý kľúčik od katedry. |
| | ⬜ | `ruka-leti.png` | | 512×512 | Torova odopnutá kostená ruka s natiahnutými prstami. |

### C. Učiteľ prírodopisu (priečinok `dom3/ucitel/`) – AŽ PO SCHVÁLENÍ PRIEREZU
**Nie je z kriedy, je to skutočná postava.** Najprv karta postavy, tú ukáž martimu. **Kartu `ucitel-karta.png` môžeš urobiť hneď**, od prierezu nezávisí. Veľmi vysoký, chudý a zhrbený, **takmer dvakrát vyšší ako Tor**, na poschodí sa hlavou skoro dotýka stropu. Dlhé tenké nohy a ruky, obnosený tmavozelený tvídový kabát so záplatami na lakťoch, vesta, vyviazaný sivý šál, riedke biele vlasy. Hrubé okrúhle okuliare, v ktorých sa odráža svetlo, takže mu nevidno oči. Na opasku veľký zväzok kľúčov, na kabáte prišpendlené papierové štítky ako na exponátoch (bez písmen). V ruke **dlhá drevená tyč s mosadzným hákom**, ktorou vešia kostru na stojan. Je prísny, krátkozraký a trochu smutný, nie zlý. Žiadna krv. Bunka 768×768, chodidlá na y 737, pohľad doprava, priehľadné pozadie, všade rovnaká mierka.

| Stav | Súbor | Snímok | Čo kresliť |
|---|---|---|---|
| ⬜ | `ucitel-karta.png` | 1 | Zboku, spredu, zozadu. |
| ⬜ | `sheet-ucitel-chodi.png` | 24 | Pomalá zhrbená chôdza, kľúče sa hojdajú, tyč drží ako palicu. Slučka. |
| ⬜ | `sheet-ucitel-pocuva.png` | 20 | Zastane, chytí kľúče, aby stíchli, a nakloní hlavu. |
| ⬜ | `sheet-ucitel-hlada.png` | 20 | Skloní sa a zblízka si cez okuliare obzerá miesto pred sebou. |
| ⬜ | `sheet-ucitel-nahana.png` | 16 | Dlhé rýchle kroky, tyč s hákom natiahnutá dopredu. Slučka. |
| ⬜ | `sheet-ucitel-chyti.png` | 16 | Zahákne niečo pred sebou a zdvihne to na tyči do výšky očí. Tora nekresli. |
| ⬜ | `sheet-ucitel-spokojny.png` | 20 | Pozrie na stojan pred sebou, poopraví na ňom štítok, spokojne prikývne a otočí sa preč. Stojan ani kostru nekresli. |
| ⬜ | `sheet-ucitel-pes.png` | 16 | Pozrie dolu na šteňa (nekresli ho), pohrozí prstom a ukáže von. |
| ⬜ | `sheet-ucitel-otocka.png` | 12 | Otočí sa sprava doľava. |
| ⬜ | `sheet-ucitel-koniec.png` | 24 | Počuje zvon, vydýchne, zloží okuliare a utrie si ich do šálu. Oprie tyč, nasadí si klobúk a mierne sa ukloní. |

### D. Tor a Fifo – AŽ PO SCHVÁLENÍ PRIEREZU
**Tor kostlivec** (`tor-kostlivec/`) presne podľa `tor-kostlivec/sheet-chodza.png`: holé kosti, tmavomodrý motýlik, modré oči, žiadne oblečenie. Bunka 512×512, chodidlá na y 481, pohľad doprava, priehľadné pozadie.
**Fifo** (`burka/`) presne podľa `burka/burka-karta.png`, veľkosť ako v `burka/sheet-beh.png`.

| Stav | Súbor | Snímok | Čo kresliť |
|---|---|---|---|
| ⬜ | `tor-kostlivec/sheet-kost-beh.png` | 16 | Beh. Slučka. |
| ⬜ | `tor-kostlivec/sheet-kost-chodza24.png` | 24 | Plynulá chôdza. Slučka. |
| ⬜ | `tor-kostlivec/sheet-kost-tichy.png` | 16 | Zakráda sa po špičkách, ruky si drží na rebrách, aby neštrkal. Slučka. |
| ⬜ | `tor-kostlivec/sheet-kost-plazi.png` | 16 | Plazí sa po štyroch nízkou chodbou. Slučka. |
| ⬜ | `tor-kostlivec/sheet-kost-zdvihne.png` | 16 | Skloní sa, oboma rukami zdvihne ťažké veko zo zeme a odklopí ho. Veko nekresli. |
| ⬜ | `tor-kostlivec/sheet-kost-hod-ruky.png` | 16 | Odopne si ľavú ruku z ramena a hodí ju dopredu a hore, ostane bez nej. Letiacu ruku nekresli. |
| ⬜ | `tor-kostlivec/sheet-kost-nasadi-ruku.png` | 12 | Vezme ruku zo zeme a zacvakne si ju späť. |
| ⬜ | `tor-kostlivec/sheet-kost-stojan.png` | 12 | Vystúpi na stojan a stuhne ako školská kostra, na konci žmurkne. Stojan nekresli. |
| ⬜ | `tor-kostlivec/sheet-kost-na-haku.png` | 12 | Visí za kľúčnu kosť na háku a kope nohami. Hák nekresli. |
| ⬜ | `tor-kostlivec/sheet-kost-nesie-tazke.png` | 16 | Kráča prehnutý dozadu a oboma rukami nesie ťažké srdce zvona. Slučka. |
| ⬜ | `tor-kostlivec/sheet-kost-zvoni.png` | 16 | Chytí lano nad hlavou, celou váhou potiahne, lano ho nadvihne a dopadne. Slučka. |
| ⬜ | `burka/sheet-fifo-ruka.png` | 16 | Beží s Torovou kostenou rukou v papuli. Slučka. |
| ⬜ | `burka/sheet-fifo-taha.png` | 16 | Zahryznutý do lana cúva a ťahá. Slučka. |
| ⬜ | `burka/sheet-fifo-steka.png` | 12 | Veselo šteká a poskakuje na mieste. |

### E. Nástrahy (priečinok `dom3/nastrahy/`) – AŽ PO SCHVÁLENÍ PRIEREZU
Sú to obyčajné školské veci, žiadne kúzla. Musia byť viditeľné na prvý pohľad, svetlejšie než pozadie. Bunka 512×512, spodok y 481.

| Stav | Súbor | Snímok | Čo kresliť |
|---|---|---|---|
| ⬜ | `sheet-globus.png` | 16 | Veľký glóbus vypadnutý zo stojana sa kotúľa. Slučka. |
| ⬜ | `sheet-knihy.png` | 16 | Stĺp ťažkých kníh sa na polici rozkýve, spadne a ostane ležať. |
| ⬜ | `sheet-pasca.png` | 8 | Veľká pasca na myši so syrom sklapne. |
| ⬜ | `sheet-kruhy.png` | 16 | Gymnastické kruhy na lanách sa hojdajú zľava doprava. Slučka, závesy hore uprostred bunky. |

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
| T1 | `tien-karta.png` | `Character sheet of the Chalk Shadow, the ghost of an old strict schoolteacher drawn only with white chalk lines on a dark blackboard texture body, round glasses, long coat, holding a long wooden pointer stick, funny-strict, not scary. Three views: side facing right, front, back.` Pozadie môže byť tmavá tabuľa namiesto bielej. | ⬜ |
| T2 | `tien-chodi-1.png` … `tien-chodi-6.png` | `Same chalk shadow teacher as the reference, gliding walk, frame X of 6.` | ⬜ |
| T3 | `tien-nahana-1.png` … `tien-nahana-4.png` | `Same chalk shadow teacher as the reference, rushing forward pointing the pointer stick, frame X of 4.` | ⬜ |
| T4 | `tien-svetlo.png` | `Same chalk shadow teacher as the reference, shielding his eyes from bright light, chalk lines fading.` | ⬜ |

### Kostlivec Tor – hodená ruka → priečinok `tor-kostlivec/`
| # | Súbor | Prompt (+ [KONIEC-POSTAVA]) | Stav |
|---|---|---|---|
| K5 | `kost-hod-1.png` … `kost-hod-3.png` | `Same friendly skeleton boy with a dark-blue velvet bow tie as the reference, throwing his own bony hand forward like a ball, the hand detaching from the wrist, frame X of 3 (wind-up / throw / arm without hand).` | ⬜ |
| K6 | `ruka.png` | `A single cartoon skeleton hand, bony fingers spread, same style as the reference skeleton.` | ⬜ |

### Pozadia školy → priečinok `dom3/`
| # | Súbor | Prompt (+ [KONIEC-POZADIE]) | Stav |
|---|---|---|---|
| S1 | `dom3-hala.png` | `Old village school entrance hall at night, a huge empty green blackboard on the wall, wooden floor, coat hooks.` | ⬜ |
| S2 | `dom3-chodba.png` | `Long school corridor at night, lamps on the ceiling, light switches on the wall, children's drawings pinned up.` | ⬜ |
| S3 | `dom3-telocvicna.png` | `Old school gym at night, wall bars, a basketball hoop, balls lying around.` | ⬜ |
| S4 | `dom3-kabinet.png` | `School science cabinet in the attic, glass display cabinet, stuffed owl, a classroom skeleton model on a stand, jars.` | ⬜ |
| S5 | `dom3-kotolna.png` | `School boiler room in the cellar, a big old iron boiler with glowing fire door, pipes with steam valves.` | ⬜ |
| S6 | `spomienka-ela-lavica.png` | `Warm nostalgic memory scene, soft painterly 3D cartoon style, golden light with a dreamy vignette: a little 6-year-old girl with brown pigtails and a pink bow sitting at an old wooden school desk by the window, her face softly blurred and glowing so it cannot be seen. Wide 16:9, no text.` | ⬜ |

### Predmety školy → priečinok `dom3/`
| # | Súbor | Prompt (+ [KONIEC-PREDMET]) | Stav |
|---|---|---|---|
| R1 | `krieda-biela.png`, `krieda-cervena.png`, `krieda-modra.png` | `A single stick of white / red / blue school chalk.` | ⬜ |
| R2 | `vypinac.png`, `lampa.png` | `An old round porcelain light switch.` / `An old school ceiling lamp, glowing warm.` | ⬜ |
| R3 | `zvon.png` | `A small bronze school bell hanging from a wooden beam with a rope.` | ⬜ |
| R4 | `vitrina.png` | `A glass display cabinet with a small lock, wooden frame.` | ⬜ |

---

## PRIORITA 2b – Dom 4: Kolotoč (už sa hrá s dočasnou grafikou)

Nočná púť. Flašinet stíchol a drevené kolotočové koníky zoskočili a cválajú po púti. Tor kotúľa vlastnú hlavu úzkymi dierami, hádže ruku na kačičky na strelnici, vozí sa na ruskom kole a opraví flašinet.

### Koníky → priečinok `koniky/` (rovnaké plátno, nohy na spodnej čiare)
| # | Súbor | Prompt (+ [KONIEC-POSTAVA]) | Stav |
|---|---|---|---|
| H1 | `konik-karta.png` | `Character sheet of a living wooden carousel horse, painted white with a golden mane, red saddle and a golden pole hole in its back, cheeky and playful, not scary. Three views: side facing right, front, back.` | ⬜ |
| H2 | `konik-cval-1.png` … `konik-cval-6.png` | `Same wooden carousel horse as the reference, galloping happily, frame X of 6.` | ⬜ |
| H3 | `konik-skok.png` | `Same wooden carousel horse as the reference, jumping high over something, legs tucked.` | ⬜ |
| H4 | `konik-zlty.png`, `konik-hnedy.png` | `Same horse design as the reference but painted golden-yellow / reddish-brown.` | ⬜ |

### Kostlivec Tor – hlava → priečinok `tor-kostlivec/`
| K7 | `hlava-1.png` … `hlava-4.png` | `The skull of the same friendly skeleton boy with blue glass eyes and dark-blue bow tie reference, only the skull rolling like a ball, rotation frame X of 4, cheerful expression.` + [KONIEC-POSTAVA] | ⬜ |

### Pozadia a predmety púte → priečinok `dom4/`
| # | Súbor | Prompt | Stav |
|---|---|---|---|
| F1 | `dom4-put.png` | `Old-fashioned night fairground with garlands of colourful light bulbs, a carousel, a Ferris wheel and stalls, under a full moon.` + [KONIEC-POZADIE] | ⬜ |
| F2 | `dom4-vlacik.png` | `Inside a cardboard ghost train tunnel at a funfair, painted bats and moons on the walls, rails on the floor, purple light.` + [KONIEC-POZADIE] | ⬜ |
| F3 | `kolotoc.png` | `A beautiful old carousel with a red-and-white striped canopy, golden poles, light bulbs, empty (no horses).` + [KONIEC-PREDMET] | ⬜ |
| F4 | `flasinet.png` | `An old street barrel organ on small wheels, carved wood, golden pipes, with a crank handle on the side.` + [KONIEC-PREDMET] | ⬜ |
| F5 | `ruske-kolo.png` | `An old Ferris wheel with eight colourful gondolas, front view.` + [KONIEC-PREDMET] | ⬜ |
| F6 | `strelnica.png`, `kacicka.png` | `A funfair duck shooting gallery stall.` / `A yellow tin duck target.` + [KONIEC-PREDMET] | ⬜ |
| F7 | `strasidlo.png` | `A funny paper ghost on a spring, popping up from a ghost train, cute.` + [KONIEC-PREDMET] | ⬜ |
| F8 | `spomienka-smiech.png` | `Warm nostalgic memory scene, soft painterly 3D cartoon style, golden light with a dreamy vignette: a little girl with brown pigtails and a pink bow laughing happily on a white carousel horse, her older brother (9-year-old boy, messy chestnut hair, white shirt, suspenders, dark-blue bow tie) standing beside, holding her hand, carousel lights blurred. Wide 16:9, no text.` (referencia: karta chlapca Tora) | ⬜ |

---

## PRIORITA 2c – Dom 5: Krajčírsky dom (už sa hrá s dočasnou grafikou)

Starý krajčírsky dom plný látok a šijacích strojov. Na povale pradie mladá **Pradiarka** a nevie prestať, jej ihly lietajú po dome. Ožila aj krajčírska figurína. Tor lezie po nitiach z cievok a nosí Pradiarke tri klbká. Na konci mu dá strih na motýlik a Tor si spomenie: motýlik mu ušila mama.

### Pradiarka a figurína → priečinok `dom5/` (rovnaké plátno, nohy na spodnej čiare)
| # | Súbor | Prompt (+ [KONIEC-POSTAVA]) | Stav |
|---|---|---|---|
| P1 | `pradiarka-karta.png` | `Character sheet of the Young Spinner, a kind but tired young woman of about 20, long golden braid, purple dress with a patched apron, a thimble on her finger, gentle and a little sad, not scary. Three views: side facing right, front, back.` | ⬜ |
| P2 | `pradiarka-pradie-1.png`, `pradiarka-pradie-2.png` | `Same young spinner as the reference, sitting at a wooden spinning wheel and spinning thread, frame X of 2.` | ⬜ |
| P3 | `pradiarka-usmev.png` | `Same young spinner as the reference, standing, relieved and smiling, holding out a paper sewing pattern of a bow tie.` | ⬜ |
| P4 | `figurina-1.png` … `figurina-4.png` | `A living tailor's dress form (mannequin on a wooden stand) with pins stuck in it and a red tape measure, hopping on its one leg, funny and clumsy, not scary, frame X of 4.` | ⬜ |

### Pozadia a predmety → priečinok `dom5/`
| # | Súbor | Prompt | Stav |
|---|---|---|---|
| T1 | `dom5-dielna.png` | `Inside an old tailor's workshop at night, rolls of colourful fabric on shelves, a big cutting table, scissors and patterns on the walls, warm lamp light.` + [KONIEC-POZADIE] | ⬜ |
| T2 | `dom5-povala.png` | `An attic spinning room under wooden roof beams, a spinning wheel by a round window, baskets of yarn balls, moonlight.` + [KONIEC-POZADIE] | ⬜ |
| T3 | `sijaci-stroj.png` | `An old black cast-iron sewing machine with golden ornaments on a treadle table.` + [KONIEC-PREDMET] | ⬜ |
| T4 | `kolovrat.png` | `An old wooden spinning wheel, side view.` + [KONIEC-PREDMET] | ⬜ |
| T5 | `cievka.png`, `ihla.png`, `klbko-cervene.png`, `klbko-zlate.png`, `klbko-modre.png` | `A big wooden thread spool with red thread` / `A large silver sewing needle with a pink thread` / `A ball of red / golden / blue yarn` + [KONIEC-PREDMET] | ⬜ |
| T6 | `spomienka-mama.png` | `Warm nostalgic memory scene, soft painterly 3D cartoon style, golden light with a dreamy vignette: a mother with a kind face sewing a small dark-blue velvet bow tie by a window, her 9-year-old son (messy chestnut hair, white shirt, suspenders) watching happily beside her. Wide 16:9, no text.` (referencia: karta chlapca Tora) | ⬜ |

---

## PRIORITA 2d – Dom 6: Zamrznutý vlak (už sa hrá s dočasnou grafikou)

Zasnežená stanica, vlak stojí a ani sneh nepadá. **Ručičkár** ukradol staničným hodinám ručičky a s nimi čas. Tor dostane vreckové hodinky od zamrznutého sprievodcu a vie nimi na chvíľu zastaviť čas. Vráti hodinám ručičky a kľúčik, vlak sa pohne a Tor si spomenie na noc, keď sa zastavili všetky otcove hodiny.

### Postavy → priečinok `dom6/` (rovnaké plátno, nohy na spodnej čiare)
| # | Súbor | Prompt (+ [KONIEC-POSTAVA]) | Stav |
|---|---|---|---|
| Z1 | `ruckar-karta.png` | `Character sheet of the Hand-Man, a tall thin sneaky but funny thief, his head is a round white clock face with a mischievous smile, a tall black top hat, a long purple coat with brass buttons, arms and legs thin like golden clock hands, a little sack of glowing golden minutes on his belt, a big golden minute hand strapped on his back. Not scary. Three views: side facing right, front, back.` | ⬜ |
| Z2 | `ruckar-chodi-1.png` … `ruckar-chodi-4.png` | `Same Hand-Man as the reference, sneaking on tiptoes, frame X of 4.` | ⬜ |
| Z3 | `ruckar-nahana.png`, `ruckar-zamrznuty.png` | `Same Hand-Man as the reference, running and grabbing forward / frozen mid-step, covered in a thin blue frost.` | ⬜ |
| Z4 | `sprievodca.png`, `strojvodca.png` | `A friendly old train conductor in a blue uniform and cap holding out a golden pocket watch, frozen and covered with frost / a train driver in a sooty cap holding a lever, frozen and covered with frost.` | ⬜ |

### Pozadia a predmety → priečinok `dom6/`
| # | Súbor | Prompt | Stav |
|---|---|---|---|
| V1 | `dom6-stanica.png` | `A small snowy railway station at night, an old steam train standing still, a footbridge over the tracks with a big round station clock without hands, pine trees, full moon.` + [KONIEC-POZADIE] | ⬜ |
| V2 | `dom6-vozen.png` | `Inside an old wooden train dining car at night, tables with white cloths and frozen cups, frosted windows, everything covered with thin ice.` + [KONIEC-POZADIE] | ⬜ |
| V3 | `stanicne-hodiny.png`, `vreckove-hodinky.png` | `A big round railway station clock without hands` / `An open golden pocket watch` + [KONIEC-PREDMET] | ⬜ |
| V4 | `minutova-rucicka.png`, `hodinova-rucicka.png`, `natahovaci-klucik.png` | `A large ornate golden clock minute hand` / `A shorter ornate golden hour hand` / `A brass clock winding key` + [KONIEC-PREDMET] | ⬜ |
| V5 | `semafor.png`, `cencul.png` | `An old railway semaphore signal with a red-and-white arm` / `A sharp icicle` + [KONIEC-PREDMET] | ⬜ |
| V6 | `spomienka-hodiny.png` | `Warm but sad nostalgic memory scene, soft painterly 3D cartoon style, dim golden lamp light with a dreamy vignette: a clockmaker father sitting late at night in his workshop full of stopped clocks, his head in his hands, his 9-year-old son (messy chestnut hair, white shirt, suspenders) standing in the doorway. Wide 16:9, no text.` (referencia: karta chlapca Tora) | ⬜ |

---

## PRIORITA 2e – Dom 7: Divadlo masiek (už sa hrá s dočasnou grafikou)

Staré divadlo, kde masky ožili a kradnú cudzie tváre. Tor si v šatni nasadzuje masky (kráľ, šašo, duch) a masky s rovnakou tvárou ho berú ako svojho. Prinesie režisérovi šošovku reflektora, kľuku opony a scenár. Pri predstavení nájde masku so svojou starou tvárou.

### Postavy a masky → priečinok `dom7/`
| # | Súbor | Prompt (+ [KONIEC-POSTAVA] alebo [KONIEC-PREDMET]) | Stav |
|---|---|---|---|
| M1 | `maska-kral.png`, `maska-sasko.png`, `maska-duch.png` | `A theatre mask, front view: a golden king mask with a small crown / a red jester mask with a blue two-pointed hat with bells / a white ghost mask with a round "oo" mouth. Cute, not scary.` + [KONIEC-PREDMET] | ⬜ |
| M2 | `maska-kral-leti.png`, `maska-duch-leti.png` | `A living floating golden king mask with a flowing red velvet cape below it instead of a body / a living floating white ghost mask with a translucent sheet below it, flying, playful, not scary.` + [KONIEC-POSTAVA] | ⬜ |
| M3 | `sasko-1.png`, `sasko-2.png` | `A living flying red jester mask with a blue bell hat and thin arms, juggling three colourful balls and holding a theatre script, frame X of 2.` + [KONIEC-POSTAVA] | ⬜ |
| M4 | `reziser.png` | `A small nervous old theatre director with a beret, round glasses, a red scarf and a script in his hand, waving his arms, friendly.` + [KONIEC-POSTAVA] | ⬜ |
| M5 | `tor-maska-kral.png`, `tor-maska-sasko.png`, `tor-maska-duch.png` | `The same friendly skeleton boy with blue glass eyes and dark-blue bow tie (reference), standing, wearing a golden king mask / red jester mask / white ghost mask over his skull.` + [KONIEC-POSTAVA] → priečinok `tor-kostlivec/` | ⬜ |

### Pozadia a predmety → priečinok `dom7/`
| # | Súbor | Prompt | Stav |
|---|---|---|---|
| L1 | `dom7-javisko.png` | `An old theatre stage at night seen from the audience, red velvet curtains, a painted backdrop with a moon and stars, golden ornaments, a prompter's box.` + [KONIEC-POZADIE] | ⬜ |
| L2 | `dom7-satna.png` | `An old theatre dressing room, mirrors with light bulbs, costumes on racks, a stand with masks.` + [KONIEC-POZADIE] | ⬜ |
| L3 | `reflektor.png`, `sosovka.png`, `kluka.png`, `scenar.png` | `An old theatre spotlight` / `A round glass spotlight lens` / `A curtain winch crank handle` / `A bound theatre script with a red cover` + [KONIEC-PREDMET] | ⬜ |
| L4 | `spomienka-tvar.png` | `Warm nostalgic memory scene, soft painterly 3D cartoon style, golden light with a dreamy vignette: a 9-year-old boy with messy chestnut hair, freckles, blue eyes and a dark-blue velvet bow tie looking at himself in an old oval mirror and smiling. Wide 16:9, no text.` (referencia: karta chlapca Tora) | ⬜ |

---

## PRIORITA 2f – Dom 8: Dom zrkadiel (už sa hrá s dočasnou grafikou)

Dom plný zrkadiel. V zrkadlových stenách žije Torov odraz, modrý duch Tor, a robí všetko naopak. Odraz vie vziať veci zo zrkadla a stúpiť na zrkadlové tlačidlá. V pivnici chodí ozvena Torovými krokmi. Tor nájde tri črepy veľkého zrkadla a v ňom uvidí, že aj on bol kedysi duch.

### Postavy → priečinok `dom8/`
| # | Súbor | Prompt (+ [KONIEC-POSTAVA]) | Stav |
|---|---|---|---|
| Z1 | `odraz-stoji.png`, `odraz-chodi-1.png` … `odraz-chodi-4.png` | `The same friendly skeleton boy with blue glass eyes and dark-blue bow tie (reference), but as a glowing translucent pale-blue mirror reflection, standing / walking frame X of 4.` | ⬜ |
| Z2 | `duch-chlapec.png` | `A glowing translucent pale-blue ghost of a 9-year-old boy with messy hair and a dark-blue bow tie (same boy as the Tor boy reference), floating, gentle and a little sad, not scary.` | ⬜ |
| Z3 | `ozvena.png` | `A wispy dark-blue echo shadow shaped like the skeleton boy, made of smoke and tiny stars, a bit spooky but cute.` | ⬜ |

### Pozadia a predmety → priečinok `dom8/`
| # | Súbor | Prompt | Stav |
|---|---|---|---|
| R1 | `dom8-galeria.png` | `A long gallery inside an old mansion of mirrors at night, tall mirrors with golden frames on the back wall, a checkered floor, blue moonlight.` + [KONIEC-POZADIE] | ⬜ |
| R2 | `dom8-veza.png` | `A round tower room with one huge oval mirror with an ornate golden frame, cracked with three missing pieces, round windows with the moon.` + [KONIEC-POZADIE] | ⬜ |
| R3 | `velke-zrkadlo.png`, `crep.png` | `A huge oval mirror with an ornate golden frame, front view` / `A sharp glittering shard of a magic mirror` + [KONIEC-PREDMET] | ⬜ |
| R4 | `spomienka-duch.png` | `Bittersweet memory scene, soft painterly 3D cartoon style, cold blue moonlight with a dreamy vignette: two glowing translucent ghost children, a 9-year-old boy with a dark-blue bow tie and his little sister with pigtails and a bow, holding hands inside a silver mirror world. Wide 16:9, no text.` (referencia: karta chlapca Tora) | ⬜ |

---

## PRIORITA 2g – Dom 9: Výroba hračiek (už sa hrá s dočasnou grafikou)

Továreň na hračky. Hračkár zašíva všetko stratené a jeho zašívaní medvedíci strážia dielňu, keď svieti. Tor zhasína svetlo: medvedíci zaspia, myš na kľúčik zastane a objaví sa svetielkujúca farba. Vráti Hračkárovi tri hračky a ten mu za Elinu cestu domov vezme oči. Oči skončia v plyšovom vlkovi Guľkošovi.

### Postavy → priečinok `dom9/`
| # | Súbor | Prompt (+ [KONIEC-POSTAVA]) | Stav |
|---|---|---|---|
| T1 | `hrackar-karta.png` | `Character sheet of the Toymaker, a small old craftsman with round glasses, a white beard, a black top hat with pins and needles stuck in it, a leather apron full of threads and buttons, mysterious but not evil. Three views: side facing right, front, back.` | ⬜ |
| T2 | `hrackar-sije.png` | `Same Toymaker as the reference, sitting at an old sewing machine and stitching a toy.` | ⬜ |
| T3 | `medvedik-1.png` … `medvedik-4.png`, `medvedik-spi.png` | `A stitched patchwork teddy bear guard with one black button eye and one yellow button eye, a big needle like a spear, marching, frame X of 4 / sitting asleep. Cute, not scary.` | ⬜ |
| T4 | `mys.png`, `mys-spi.png` | `A tin wind-up toy mouse with a golden key on its back, running / sleeping.` | ⬜ |
| T5 | `gulkos.png` | `An old grey plush toy wolf with big glowing blue glass eyes, stitched patches, sitting, cute.` | ⬜ |

### Pozadia a predmety → priečinok `dom9/`
| # | Súbor | Prompt | Stav |
|---|---|---|---|
| U1 | `dom9-dielna.png` | `Inside an old toy factory workshop at night, shelves full of colourful wooden toys, a conveyor belt, big scissors on the wall, hanging lamps.` + [KONIEC-POZADIE] | ⬜ |
| U2 | `dom9-potme.png` | `The same toy factory in complete darkness, only glow-in-the-dark green paint shows a ladder, arrows and a secret door on the walls.` + [KONIEC-POZADIE] | ⬜ |
| U3 | `gombikove-oko.png`, `skatula-pajac.png`, `pasca.png`, `vypinac.png` | `A big yellow button eye` / `A red jack-in-the-box with a clown` / `A wooden mousetrap with cheese` / `An old brass light switch` + [KONIEC-PREDMET] | ⬜ |
| U4 | `spomienka-oci.png` | `Bittersweet memory scene, soft painterly 3D cartoon style, warm dim light with a dreamy vignette: an old toymaker with glasses sewing two glowing blue glass eyes onto a grey plush wolf, a glowing pale-blue ghost boy with a bow tie watching quietly. Wide 16:9, no text.` (referencia: karta chlapca Tora) | ⬜ |

---

## PRIORITA 2h – Dom 10: Mesačná veža (už sa hrá s dočasnou grafikou)

Posledný dom. Hrá sa za Tora-chlapca a jeho sestru Elu (ducha) spolu, hráč medzi nimi prepína. Spolu poskladajú čarovné hodiny, ale piesku je len pre jedného. Tor pošle Elu domov a sám ostane do úsvitu.

### Postavy → priečinok `dom10/` (Tor-chlapec je už hotový v `tor-chlapec/`)
| # | Súbor | Prompt (+ [KONIEC-POSTAVA]) | Stav |
|---|---|---|---|
| E1 | `ela-duch-karta.png` | `Character sheet of Ela, a 6-year-old girl as a glowing translucent pale-blue ghost, brown pigtails, a pink bow, a simple nightgown fading into wisps at the bottom, sweet and brave, not scary. Three views: side facing right, front, back.` | ⬜ |
| E2 | `ela-duch-leti-1.png` … `ela-duch-leti-4.png` | `Same ghost girl Ela as the reference, floating forward, frame X of 4.` | ⬜ |
| E3 | `ela-duch-nesie.png`, `ela-duch-mava.png` | `Same ghost girl Ela as the reference, carrying a small glowing object in both hands / waving goodbye with a sad smile.` | ⬜ |
| E4 | `mesiac.png` | `The Moon as a character: a huge pale full moon with a calm, cold, mysterious face, looking down, a little sad, not evil.` + [KONIEC-PREDMET] | ⬜ |

### Pozadia a predmety → priečinok `dom10/`
| # | Súbor | Prompt | Stav |
|---|---|---|---|
| W1 | `dom10-veza.png` | `A tall slender silver tower reaching to a giant full moon, a garden of glowing white moon flowers at its base, starry night sky.` + [KONIEC-POZADIE] | ⬜ |
| W2 | `dom10-vrchol.png` | `The top room of the moon tower, a huge round window filled with the full moon, a stone altar in the middle, silver light.` + [KONIEC-POZADIE] | ⬜ |
| W3 | `carovne-hodiny.png`, `stojan.png`, `banka.png`, `mesacny-piesok.png` | `A magic hourglass with a golden stand and glowing silver moon sand` / `Its empty golden stand` / `Its empty glass bulb` / `A small heap of glowing silver moon sand` + [KONIEC-PREDMET] | ⬜ |
| W4 | `mesacny-krystal.png`, `mreza.png`, `urna.png` | `A glowing pale-blue moon crystal` / `An ornate silver gate grille` / `A silver urn on a chain` + [KONIEC-PREDMET] | ⬜ |
| W5 | `spomienka-pravda.png` | `Bittersweet final memory scene, soft painterly 3D cartoon style, the first warm light of dawn with a dreamy vignette: a glowing ghost girl with pigtails and a pink bow floating home towards a little house, waving; on a hill a small pile of bones with a dark-blue bow tie lies in the sunrise. Gentle, hopeful, not scary. Wide 16:9, no text.` | ⬜ |

---

## PRIORITA 3 – Dom 1: pozadia a predmety (C1, C2 v `lumi2/grok-dom1-v2.md`)
Postavy pre Dom 1 sú hotové. Chýbajú pozadia miestností a predmety: priečinok `dom1/`, názvy napr. `dom1-dielna.png`, `dom1-hala.png`, `otcove-hodiny.png`, `kukuckove-hodiny.png`, `zrkadlo-tmave.png`, `zrkadlo-svieti.png`. | ✅ (hotové 19. 12., už v hre)

## Odkazy pre Clauda
(Sem môže marti písať poznámky, čo Grok povedal, alebo čo sa mu nepodarilo.)

