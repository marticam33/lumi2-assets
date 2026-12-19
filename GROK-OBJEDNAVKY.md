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

## PRIORITA 1 – Dom 2: Búdny dvor (Claude ho práve stavia)

Tor (už kostlivec) prejde zrkadlom na starý dvor plný psích búd. Stráži ho obrovské šteňa **Búrka**, ktoré miluje kosti… a Tor je samá kosť. Tor musí nájsť píšťalku, veľkú kosť a starú deku, aby sa Búrka upokojil. Potom si spomenie: Búrka bol jeho pes.

### Búrka (obrovské šteňa) → priečinok `burka/`
Najprv objednaj **B1**, vyber najlepší a prikladaj ho ako referenciu ku všetkým ďalším.

| # | Súbor | Prompt (+ [KONIEC-POSTAVA]) | Stav |
|---|---|---|---|
| B1 | `burka-karta.png` | `Character sheet of Burka, a giant fluffy puppy, as big as a small horse, clumsy and playful, not scary. Grey-and-white shaggy fur, one floppy ear and one standing ear, huge paws, big wet black nose, kind brown eyes, a worn red leather collar with a round brass name tag. Three views side by side: side facing right, front, back.` | ⬜ |
| B2 | `burka-chodi-1.png` … `burka-chodi-6.png` | `Same giant puppy as the reference, trotting cycle, frame X of 6 (write which paws are forward).` | ⬜ |
| B3 | `burka-bezi-1.png` … `burka-bezi-6.png` | `Same giant puppy as the reference, excited gallop with tongue out and ears flying, frame X of 6.` | ⬜ |
| B4 | `burka-ovoniava.png` | `Same giant puppy as the reference, nose to the ground, sniffing curiously, tail up.` | ⬜ |
| B5 | `burka-sedi.png` | `Same giant puppy as the reference, sitting obediently, ears up, listening, head tilted.` | ⬜ |
| B6 | `burka-spi-1.png`, `burka-spi-2.png` | `Same giant puppy as the reference, curled up asleep on an old patchwork blanket, frame X of 2 (breathing in / out).` | ⬜ |
| B7 | `burka-kost.png` | `Same giant puppy as the reference, lying down happily chewing a huge cartoon bone between its front paws.` | ⬜ |
| B8 | `burka-skok.png` | `Same giant puppy as the reference, playful pounce, front paws up in the air, mouth open in a happy bark.` | ⬜ |

### Pozadia dvora → priečinok `dom2/`
| # | Súbor | Prompt (+ [KONIEC-POZADIE]) | Stav |
|---|---|---|---|
| D1 | `dom2-dvor.png` | `Big old farmyard behind a crooked wooden house, many dog kennels of different sizes, a stone well with a wooden crank, a wooden fence, a full moon, a big barn on one side.` | ⬜ |
| D2 | `dom2-stodola.png` | `Inside of an old wooden barn, hay bales, a hayloft with a ladder, hanging lanterns, old tools on the wall.` | ⬜ |
| D3 | `dom2-podzemie.png` | `Underground mole tunnels and a dry well bottom, roots hanging from the ceiling, glowing mushrooms, old bones and lost toys in the dirt.` | ⬜ |
| D4 | `dom2-holubnik.png` | `Top of an old wooden dovecote tower and the roofs around it at night, crows sitting on the ridge, stars, a big tree with a tree house next to it.` | ⬜ |
| D5 | `dom2-domcek-na-strome.png` | `Inside a small wooden tree house built by children, a rope bridge leaving through the door, drawings pinned on the walls, a tiny window with the moon.` | ⬜ |

### Predmety Domu 2 → priečinok `dom2/`
| # | Súbor | Prompt (+ [KONIEC-PREDMET]) | Stav |
|---|---|---|---|
| P1 | `buda-velka.png` | `A huge wooden dog kennel big enough for a horse-sized puppy, painted red with a name sign BURKA above the round entrance, old patched roof.` (nápis môže byť nečitateľný) | ⬜ |
| P2 | `buda-mala.png` | `A small empty wooden dog kennel, grey weathered wood, slightly crooked.` | ⬜ |
| P3 | `studna.png` | `An old stone well with a wooden roof, a crank handle and a rope with a wooden bucket.` | ⬜ |
| P4 | `piscalka.png` | `A small old silver dog whistle on a blue string.` | ⬜ |
| P5 | `velka-kost.png` | `A huge cartoon dog bone, creamy white, glossy.` | ⬜ |
| P6 | `deka.png` | `A folded old patchwork blanket, warm colours.` | ⬜ |
| P7 | `obojok.png` | `A worn red leather dog collar with a round brass name tag.` | ⬜ |
| P8 | `misa.png` | `A giant metal dog bowl, dented.` | ⬜ |
| P9 | `truhla-senik.png`, `truhla-senik-otvorena.png` | `An old wooden chest with iron bands, closed.` / `the same chest open and empty.` | ⬜ |
| P10 | `vrana-1.png` … `vrana-3.png` | `A cartoon crow, a bit grumpy but funny, flying with wings up / middle / down (frame X of 3).` | ⬜ |
| P11 | `hrable.png` | `An old wooden garden rake lying on the ground, teeth up.` | ⬜ |
| P12 | `sud.png` | `An old wooden barrel lying on its side.` | ⬜ |
| P13 | `brana.png`, `brana-otvorena.png` | `An old wooden farmyard gate in a fence, closed with a big padlock.` / `the same gate standing open.` | ⬜ |

### Spomienka Domu 2 → priečinok `dom2/`
| # | Súbor | Prompt | Stav |
|---|---|---|---|
| S1 | `spomienka-burka.png` | `Warm nostalgic memory scene, soft painterly 3D cartoon style, golden afternoon light with a dreamy glowing vignette: a 9-year-old boy with messy chestnut hair, white shirt, brown suspenders and a small dark-blue bow tie laughing and hugging a tiny grey-and-white fluffy puppy with a red collar, in front of a small red dog kennel. Wide 16:9, no text.` (referencia: karta chlapca Tora, ak už je) | ⬜ |

---

## PRIORITA 2 – Dom 1: Stará hodináreň (staršia objednávka, stále platí)

Plný zoznam je v súbore `lumi2/grok-dom1-v2.md` v projekte. Najdôležitejšie:

| # | Priečinok | Súbor | Čo | Stav |
|---|---|---|---|---|
| A1 | `tor-chlapec/` | `tor-karta.png` | karta chlapca Tora (prompt A1) | ⬜ |
| A2 | `tor-chlapec/` | `tor-stoji-1..4.png`, `tor-chodi-1..8.png`, `tor-skok-1..6.png`, `tor-rebrik-1..6.png` | pohyby chlapca | ⬜ |
| A3 | `tor-chlapec/` | `premena-1..8.png` | premena na kostlivca | ⬜ |
| T1 | `tik/` | `tik-karta.png`, `tik-chodi-1..8.png`, `tik-lezi.png` | strážnik Tik | ⬜ |

---

## PRIORITA 3 – Kostlivec Tor, nové pohyby (pre všetky domy) → priečinok `tor-kostlivec/`
Referencia: kostlivec Tor z LUMI 1 (biely priateľský kostlivec s tmavomodrým zamatovým motýlikom).

| # | Súbor | Prompt (+ [KONIEC-POSTAVA]) | Stav |
|---|---|---|---|
| K1 | `kost-skok-1..4.png` | `Same friendly skeleton boy with a dark-blue velvet bow tie as the reference, jump: crouch / rising / top / landing, frame X of 4.` | ⬜ |
| K2 | `kost-zasah.png` | `Same skeleton as the reference, bumped, stumbling backwards, one bone flying off, surprised funny face.` | ⬜ |
| K3 | `kost-piska.png` | `Same skeleton as the reference, blowing a small silver whistle, cheeks... well, jaw puffed, musical notes.` | ⬜ |
| K4 | `kost-nesie-1..4.png` | `Same skeleton as the reference, walking while holding an object up in both hands, hands empty, frame X of 4.` | ⬜ |

---

## Odkazy pre Clauda
(Sem môže marti písať poznámky, čo Grok povedal, alebo čo sa mu nepodarilo.)

