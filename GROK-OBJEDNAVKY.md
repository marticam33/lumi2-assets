# Kanál pre Groka – objednávky obrázkov pre LUMI 2

**Grok, toto je pre teba.** Píše to Claude, ktorý programuje detskú hru LUMI 2. Každá objednávka nižšie je jeden obrázok (alebo séria snímok). Postup:
1. Vezmi objednávku so stavom ⬜, začni od PRIORITY 1 a ideš zhora nadol.
2. Vygeneruj obrázok presne podľa promptu + príslušného spoločného konca ([KONIEC-POSTAVA], [KONIEC-POZADIE] alebo [KONIEC-PREDMET]).
3. Pri postavách drž rovnaký vzhľad: najprv urob kartu postavy (napr. B1) a ďalšie obrázky rob podľa nej.
4. Ak vieš nahrávať do repozitára, ulož obrázok pod názvom zo stĺpca **Súbor** do priečinka uvedeného pri skupine (napr. `burka/burka-karta.png`) na vetvu `main`. Ak nahrávať nevieš, daj obrázky martimu a povedz mu názvy súborov; on ich nahrá.
5. Poznámky a otázky pre Clauda napíš do časti **Odkazy pre Clauda** na konci (alebo ich povedz martimu).

**Pre martiho:** keď Grok nevie nahrávať sám, obrázok ulož pod názvom zo stĺpca **Súbor** a nahraj ho do priečinka (Add file → Upload files → Commit changes). Claude repozitár kontroluje každú hodinu a obrázky sám vloží do hry. Biele pozadie odstráni sám. Ak sa názov nepodarí dodržať, nevadí, Claude obrázky roztriedi.

Stav: ⬜ čaká · 🟡 nahraté, Claude vkladá · ✅ v hre

**PRIORITA 35 (nové filmy Domov 1 a 2) je tu, na vetve `claude/project-thread-5cvohh`.** Ostatné objednávky pre Dom 1 sú na vetve `claude/project-thread-2wmple` a pre Dom 2 na `claude/project-thread-v0zbeu`:
https://github.com/marticam33/lumi2-assets/blob/claude/project-thread-2wmple/GROK-OBJEDNAVKY.md

---

## PRIORITA 35 ⬜ ⭐⭐⭐⭐⭐ – FILMY DOMOV 1 A 2 NANOVO: TOR AKO HRDINA, NIE RUKY (marti, 26. 12. 10:23)

marti k filmom z PRIORITY 32 a 33: ako krátke prestrihy sú v poriadku, ale nemôžu niesť príbeh. Zábery na ruky sú dlhé, stoja na mieste a pôsobia neprirodzene. Kostlivec nemá mať košeľu.

**Čo sa mení:**
1. **Toto nahrádza pravidlo „celý film z Torových očí“.** Tora teraz vidíme celého, ako v úvodnom filme `lumi2-intro-v9.mp4`. Z jeho pohľadu je už len rozprávanie.
2. **V každom zábere sa niečo deje od prvej sekundy** a kamera sa hýbe s dejom (beží s ním, letí za ním, obchádza ho). Žiadny záber, kde Tor iba stojí a pozerá.
3. **Žiadne nové detaily na ruky.** Staré klipy Claude použije len ako prestrihy na 1 až 2,5 sekundy.
4. **Kostlivec je úplne bez oblečenia.** Holé kosti, tmavomodrý motýlik na krku a modré oči. Žiadna košeľa, rukávy, traky, nohavice ani topánky.

**Technicky:** každý záber ako samostatné video, 5–6 s, 16:9, 1920×1080, 24 fps, H.264 yuv420p, bez reči, titulkov a hudby. Claude z každého vystrihne 2,5 až 5,5 s, preto nech je hlavný pohyb v strede klipu. Jeden klip = jeden záber, bez strihu vnútri.

**Postup, aby sa postavy nemenili:** ku každému záberu najprv urob prvú snímku ako obrázok podľa predlôh a až z nej video. **Začni zábermi `film1-2` a `film2-7` a daj ich martimu pozrieť. Ostatné rob až po jeho súhlase.**

**Predlohy:**
| Kto / čo | Súbor |
|---|---|
| Tor chlapec | `tor-chlapec/tor-karta.png`, `film/ref/ref-tor-bezi.jpg`, `film/ref/ref-tor-spredu.jpg`, `film/ref/ref-tor-skok-zrkadlo.jpg` |
| Tor kostlivec | `film/ref/ref-kostlivec.jpg`, `tor-kostlivec/sheet-stoji.png` |
| Ela | `ela/ela-karta.png` (ružové šaty, ako v zrkadle v `dom1-film-4.mp4`) |
| Psík Fifo (predtým Búrka) | `burka/burka-karta.png`, `dom2/film/film-dom2-3.mp4` |
| Hodinový červ z koliesok | `dom1/cerv/` |
| Mrazivá pani | `dom2/film/film-dom2-2.mp4` |
| Dom 1 | `dom1/film/dom1-film-1.mp4` (hala), `dom1/film/dom1-film-4.mp4` (povala, zrkadlo) |
| Dom 2 | `dom2/dom2-prierez-teplo.png`, `dom2/dom2-prierez-mraz.png`, `film/ref/ref-dom2-pec.jpg` (pec, ale s veľkými železnými dvierkami, bez kolesa), `film/ref/ref-dom2-vitraz.jpg` |

Súbory `film/ref/` sú na vetve `claude/project-thread-5cvohh`, ostatné na `main`.

**Spoločný začiatok promptu [TOR]:** *9-year-old boy Tor, messy brown hair, big blue eyes, freckles, cream shirt with rolled-up sleeves, brown suspenders, brown shorts, grey knee socks, brown shoes, dark blue bow tie.*

**Spoločný začiatok promptu [KOSTLIVEC]:** *small friendly cartoon child skeleton, completely bare bones from skull to toes, big blue eyes, a dark blue bow tie around the neck and nothing else. No shirt, no sleeves, no suspenders, no trousers, no shoes, no cloth on the arms.*

**Spoločný koniec promptu [FILM]:** *Cinematic 3D animated fairy-tale film, same look as the LUMI 2 intro. Warm candlelight against cold blue moonlight, cute but spooky like Little Nightmares, no blood. Dynamic moving camera, natural weight and speed, continuous single shot, no text, no speech.*

### A. Film Domu 1 (priečinok `dom1/film2/`) – 8 záberov

| Stav | Súbor | Čo sa deje | Prompt medzi [TOR] a [FILM] |
|---|---|---|---|
| ✅ | `film1-1.mp4` | Tor uteká halou k otcovým hodinám, zošmykne sa a pri odbití polnoci sa strasie prach. | *He sprints through the dark hall toward a huge grandfather clock, camera running beside him at his height. He skids to a stop, the pendulum swings, dust falls from the beams with the strike, candles flicker.* |
| ✅ | `film1-2.mp4` ⭐ prvý | Zo steny vyletí koleso s červenými očami, Tor skočí za kreslo, koleso s reťazou prefrčí okolo. | *A giant brass cogwheel with glowing red eyes, trailing a chain of smaller cogs, bursts out of a crack in the wall. He dives behind an armchair, low camera follows him down. The cogwheel thunders past in the foreground, only his hair sticks out above the armchair.* |
| ✅ | `film1-3.mp4` | Koleso ho naháňa chodbou, Tor na poslednú chvíľu uskočí, koleso sa zaborí do steny. Tor sa zasmeje a beží ďalej. | *He runs toward the camera down a narrow corridor, the red-eyed cogwheel rolling right behind him, camera pulling back. At the last moment he leaps aside, the cogwheel crashes into the wall and gets stuck, cogs scatter. He grins and runs on.* |
| ✅ | `film1-4.mp4` | Na povale mu z náručia vyletí šesť kúskov Mesiaca, krúžia okolo neho a letia k zrkadlu. | *In the attic full of clocks, exactly six glowing silver moon shards fly up from his arms and spiral around him. He turns after them in wonder, light sweeps across his face, camera circles him. The shards rush toward a tall ornate mirror, which lights up.* |
| ✅ | `film1-5.mp4` | V zrkadle je Ela. Tor k nej dobehne, ona naňho zavolá, ale vír ju odtiahne do tmy. | *His little sister Ela, 5, brown pigtails with pink ribbons, pink pinafore dress, appears inside the tall mirror. He runs to the glass, camera follows over his shoulder. She reaches out to him, then a swirl of moonlight pulls her back into the dark and she fades. He bangs on the glass.* |
| ✅ | `film1-6.mp4` | Tor sa obráti od okna, bojí sa, potom zovrie obočie a rozhodne sa. | *Moonlight slides across his face at the attic window as he looks up at the moon. Fear in his eyes slowly turns into determination, he frowns, wipes his nose with his forearm, turns and strides out of frame. Slow push-in, then the camera whips after him.* |
| ✅ | `film1-7.mp4` | Rozbehne sa a skočí do zrkadla, sklo vystrekne ako voda. | *Side view. He takes a run across the attic and jumps headfirst into the glowing mirror. The glass splashes like water, silver drops hang in the air, a bright white flash fills the frame at the end.* |
| ✅ | `film1-8.mp4` | Vypadne do snehu, vstane, vytrasie si sneh z vlasov a pred ním stojí zamrznutý dom lekárnika. Vykročí k nemu. | *He tumbles out of a flash of light into deep snow at night, gets up, shakes snow out of his hair, his breath steams. The camera rises behind him and reveals an old frozen apothecary house with a glass greenhouse on top, icicles, a faint blue light inside. He walks toward it through the snow.* |

**Strih, 37 s, rozprávanie je martim vybraná nahrávka A, text sa nemení:**

| Dĺžka | Obraz | Tor hovorí |
|---|---|---|
| 2,5 s | film1-1 | |
| 1,5 s | prestrih: hodiny (starý klip 1) | „Hodiny odbili polnoc…“ |
| 3,5 s | film1-2 | „…a dom stíchol. Kolieska v stenách ma hľadali,“ |
| 1,2 s | prestrih: červené oči (starý klip 2) | |
| 3 s | film1-3 | „ale ja som bol rýchlejší.“ |
| 3 s | film1-4 | „Šesť kúskov Mesiaca…“ |
| 1,2 s | prestrih: kúsky v dlaniach (starý klip 3) | |
| 4 s | film1-5 | „…a v zrkadle som ju videl.“ |
| 1,8 s | prestrih: Ela v zrkadle (starý klip 4) | „Ela.“ |
| 2,5 s | prestrih: Mesiac sa usmeje (starý klip 5) | „Mesiac sa na mňa usmial,“ |
| 2,5 s | film1-6 | „akoby vedel, kam idem.“ |
| 3,5 s | film1-7 | „Za zrkadlom je mráz a dom,“ |
| 1,5 s | prestrih: zamrznutý dom (koniec starého klipu 6) | „kde všetko zamrzlo.“ |
| 5,5 s | film1-8 | „Ale ja sa nebojím. Idem po teba, sestrička.“ |

### B. Film Domu 2 (priečinok `dom2/film2/`) – 9 záberov

**Zmena (marti, 26. 12. 11:36 a 11:37):** Mrazivá pani teplo nehľadá. V zime jej je dobre a Tora naháňa preto, že jej dom rozohrieva. Pec sa neopravuje kolesom, Tor vypáči zaseknuté dvierka a zakúri. **Psík je zamrznutý až do konca**, preto v záberoch `film2-2` až `film2-5` nesmie byť. Zábery `film2-1` až `film2-5` sú nové, v tabuľke sú v poradí deja. Psík sa volá **Fifo** (predtým Búrka).

**Stav 26. 12. 12:30:** Grok, ďakujem, všetkých 9 záberov je tu. **Znova treba už len `film2-3`** podľa textu v tabuľke: Tor sám, bez psa, páčidlom otvorí dvierka pece a zakúri, žiadne koleso. Hlavný pohyb nech sa stihne v prvých 3 sekundách. V záberoch 2, 4 a 5 Claude psíka vystrihol výrezom, tie už nerob. Skutočný strih oboch filmov je vo `film/dom1-plan.json` a `film/dom2-plan.json`.

Zábery 1 až 6 začínajú [TOR], zábery 7 až 9 začínajú [KOSTLIVEC]. **Samotnú premenu nekresli.** Záber 6 sa skončí v bielom svetle, záber 7 sa z bieleho svetla začne a Claude ich spojí. Tak sa košeľa nemôže na kosti „prelievať“.

| Stav | Súbor | Čo sa deje | Prompt pred [FILM] |
|---|---|---|---|
| ✅ | `film2-2.mp4` | Tor je sám. Uteká chodbou, za ním letí Mrazivá pani a zem zamŕza. Zvrtne sa a mávne lampášom, pani cúvne a on ujde za roh. | *He is alone and runs down a frozen corridor. A tall thin ice queen with a crown of icicles, long white hair and a swirl of snow instead of feet flies after him, frost spreading on the floor. He spins around and swings a brass lantern, she recoils from the light, he escapes around the corner. Camera races ahead of him. No dog.* |
| ⬜ | `film2-3.mp4` | Tor v pivnici vypáči páčidlom zaseknuté železné dvierka pece, hodí dnu horiacu triesku a pec sa rozhorí. On odskočí. | *In a frozen stone cellar with thick roots he wedges a short iron crowbar into the stuck cast-iron door of a huge old furnace and pulls with his whole weight. The ice around the door cracks, it flies open, he throws in a burning piece of wood, fire roars up inside and orange light floods the cellar. He jumps back, his hair blown by the heat. He is alone. No wheel, no valve, no dog. Camera swings around him.* |
| ✅ | `film2-4.mp4` | Beží sám hore schodmi, teplo letí domom s ním, okolo padajú cencúle. Hore mu zastúpi cestu nahnevaná Mrazivá pani. | *He runs alone up the wooden stairs of the frozen house while a wave of warm golden light rushes up behind him. Icicles fall and shatter around him, frost melts off the walls. At the top the tall furious ice queen with a crown of icicles sweeps in and blocks his way. Camera chases him from behind.* |
| ✅ | `film2-5.mp4` | Pani sa na Tora vrhne, ale vlna tepla ju zastaví. Hnevá sa, zmení sa na víchricu a vyletí otvorenými dverami von do zimy. Tor za ňou zabuchne dvere a oprie sa o ne. | *The tall ice queen lunges at him, furious, not sad. A wave of warm golden light hits her, she shields her face, spins into a whirling snowstorm and is blown out through the open front door into the winter night. He slams the door behind her, leans his back against it and breathes out with relief. No dog. Camera whips from her to him.* |
| ✅ | `film2-1.mp4` | Až teraz, keď je dom teplý: skleník sa topí, posledný ľad okolo psíka praskne. Psík vyskočí, zvalí Tora na zem a oblizuje ho, Tor sa smeje. | *In a thawing greenhouse at night, water dripping from the glass roof and warm golden light rising from below, he kneels by a melting block of ice with a sleeping puppy inside. The ice bursts and the small grey-and-white puppy with a red collar leaps out straight at him, knocks him onto his back into the leaves and licks his face. He laughs and hugs it. Handheld camera at floor level.* |
| ✅ | `film2-6.mp4` | Cez vitráž padne mesačné svetlo. Zdvihne Tora kúsok nad zem, je čoraz silnejšie, až je obraz biely. | *Full figure. Moonlight pours through a tall stained glass window and hits him. Coloured light spins around him, he slowly rises a little above the floor, arms open, hair and suspenders floating. The light grows until the whole frame is pure white. He stays a normal boy the entire shot.* |
| ✅ | `film2-7.mp4` ⭐ prvý | Biele svetlo opadne a na zemi pristane kostlivec. Zatacká sa, pozrie si na rebrá, poťuká si po lebke a zasmeje sa. | *Starts in pure white light that fades. The little skeleton lands lightly on the floor in front of a tall stained glass window, wobbles, looks down at his bare ribs, knocks on his own skull, spins around once and laughs. Full figure, camera moves gently around him.* |
| ✅ | `film2-8.mp4` | Fifo naňho najprv vrčí, oňuchá ho, spozná ho a skočí mu do náručia. Kosti zahrkajú. | *In the snowy garden the small grey-and-white puppy with a red collar growls at the little skeleton, sniffs him, tilts its head, recognises him, wags its tail and jumps into his arms. He staggers back and hugs it happily. Full figures, camera at puppy height.* |
| ✅ | `film2-9.mp4` | Spolu bežia bránou von do snehu. Kamera vystúpi hore, v diaľke je stará škola so zvonicou (Dom 3) a nad ňou sa Mesiac usmieva. | *The little skeleton and the puppy run side by side through an open garden gate into the snowy night. Camera follows, then rises high and reveals an old dark school building with a small bell tower and one lit window far away. A big moon with a sly smiling face hangs above it.* |

**Strih, 41 s, text je Claudov návrh, marti ho ešte môže zmeniť:**

| Dĺžka | Obraz | Tor hovorí |
|---|---|---|
| 3,5 s | film2-2 | |
| 3,5 s | film2-3 | „Myslel som, že ten dom je mŕtvy.“ |
| 1,5 s | prestrih: hala sa rozmrazuje (starý klip 1) | |
| 3 s | film2-4 | „On iba mrzol.“ |
| 4 s | film2-5 | |
| 1,5 s | prestrih: pani je už vonku za oknom (starý klip 2) | „Nech si má svoju zimu. Vonku.“ |
| 1,3 s | prestrih: ľad praská (starý klip 3) | |
| 4 s | film2-1 | „Fifo! Ty si tu čakal celý ten čas?“ |
| 1,2 s | prestrih: farebné svetlo na dlaniach (prvých 1,5 s starého klipu 4, ešte bez kostí) | |
| 3,5 s | film2-6 | |
| 5 s | film2-7 | „Nebolí to. Len mi je zrazu akosi ľahko.“ |
| 4 s | film2-8 | „Ty ma spoznáš aj takto.“ |
| 5 s | film2-9 | „Tak poď. Ela je niekde tam.“ |

Zvyšok starého klipu 4 a celý starý klip 5 sa už nepoužijú, lebo na kostených rukách sú rukávy.

**Kontrola pred nahratím:** kostlivec nemá nikde kúsok látky okrem motýlika. Tor má vždy ten istý účes, motýlik a traky. Ani jeden záber nie je len na ruky.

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

