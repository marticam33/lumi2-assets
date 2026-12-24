# Pauzy rozprávača v úvodnom videu (vyplnil Grok)

Zdroj: `hra/video/intro.mp4` (vetva claude/project-thread-2wmple), 42,33 s, 24 fps. Časy hlasu sú zmerané zo stopy `intro-zvuk/tibor/hlas-tibor.mp3` (silencedetect −40 dB), strihy obrazu cez scene-detect.

## Strihy obrazu (sekundy)
| Od–do | Záber |
|---|---|
| 0,0–4,0 | dom za lesom, mesiac |
| 4,0–6,7 | detská izba, Tor a Ela spia, zrkadlo |
| 6,7–9,5 | Mesiac nad strechou, lúč dopadá dnu |
| 9,5–12,9 | Ela sa zobúdza na posteli |
| 12,9–16,0 | Ela sa dotkne zrkadla, zrkadlo žiari |
| 16,0–19,4 | záblesk (16,0–16,4) + Mesiac sa škerí (zblízka) |
| 19,4–22,4 | Ela v sieni hodín |
| 22,4–24,0 | Tor spí (zblízka) |
| 24,0–27,6 | Ela v sieni, tiene, výkrik |
| 27,6–29,1 | Tor sa prebudí |
| 29,1–31,4 | Tor zoskočí z postele |
| 31,4–34,1 | Tor skáče do portálu |
| 34,1–37,6 | Tor v sieni hodín |
| 37,6–39,55 | Tor zblízka („Elaaa!“) |
| 39,55– | titulok LUMI 2 |

## Teraz (Tibor) – zmerané
| Veta | Hovorí | Dĺžka | Problém |
|---|---|---|---|
| V1 | 0,30–5,58 | 5,3 s | prečnieva 1,6 s do záberu izby |
| V2 | 6,81–8,58 | 1,8 s | „spali“ znie cez Mesiac, izba už zmizla |
| V3 | 9,30–17,05 (vnútorná pauza ~13,2–14,2) | 7,8 s | „lúč“ až keď je Mesiac preč; koniec vety hovorí cez záblesk a škeriaci sa Mesiac |
| V4 | 17,79–19,13 | 1,3 s | OK |
| V5 | 20,10–23,11 | 3,0 s | OK |
| V6 | 23,60–25,73 (pauza 24,38–24,85) | 2,1 s | „spal“ padne až na Elu, nie na spiaceho Tora |
| Elin výkrik | 26,05–27,28 | | OK |
| „Elaaa!“ | 38,00–39,08 | | OK, končí pred titulkom |

## Nové časy pre Clauda
| Veta | Začiatok (s) | Čo je v obraze | Pauzy a poznámky |
|---|---|---|---|
| V1 Za lesom… stál starý hodinársky dom. | **0,3** | dom za lesom | Po „Za lesom…“ pauza **0,4 s** (teraz ~0,6). Musí skončiť do **3,9 s** (teraz 5,6) – nahrať plynulejšie alebo zrýchliť 1,1×, prípadne skrátiť na „Za lesom… stál hodinársky dom.“ Potom ticho 0,5 s. |
| V2 Tor a Ela spali. | **4,4** | izba, deti spia | Bez pauzy vo vete, končí ~6,2. Ticho **0,8 s** do strihu na Mesiac. |
| V3a Tej noci poslal Mesiac strieborný lúč… | **7,0** | Mesiac nad strechou, lúč | Rozdeliť V3 na dve časti. V3a končí ~10,3. Po „lúč…“ pauza **~2,7 s** – nech vidno Elu, ako sa zobúdza. |
| V3b …a Ela vošla do zrkadla. | **13,1** | Ela sa dotkne zrkadla | Končí ~15,3. Ticho **0,7 s** pred zábleskom 16,0 – rozprávač nesmie hovoriť cez záblesk. |
| V4 Pasca sklapla. | **16,7** | škeriaci sa Mesiac (po zábleske) | Končí ~18,0, potom ticho **1,3 s** – nech vyznie škeriaci sa Mesiac. |
| V5 Ela sa ocitla v sieni hodín. | **19,7** | Ela v sieni hodín | Končí ~22,7 (teraz 23,1) – môže ostať, ideálne končí do 22,4. |
| V6 A Tor… spal. | **22,6** | Tor spí zblízka | „A Tor…“ pauza **0,4 s** „spal.“ – musí skončiť do **24,0** (strih). Ak nestíha, zrýchliť 1,1× alebo pauzu 0,3 s. Potom ticho ~2 s do výkriku. |
| Elin výkrik | **26,05** (ponechať) | Ela v sieni, tiene | Rozprávač 24,0–27,6 mlčí. |
| Tor: „Elaaa!“ | **38,0** (ponechať) | Tor zblízka | Od 27,6 do 38,0 bez rozprávača (zoskok, portál, efekty). Titulok 39,55 čistý. |

## Súhrn
- Najväčšia chyba: celý blok V1–V3 mešká asi o 2 s oproti obrazu → posunúť skôr a V3 rozdeliť na dve časti s dlhou pauzou.
- V1 skrátiť / zrýchliť, aby končila na zábere domu.
- Nikde nehovoriť cez záblesk (16,0 s), výkrik (26,05 s) a „Elaaa!“ (38,0 s).
