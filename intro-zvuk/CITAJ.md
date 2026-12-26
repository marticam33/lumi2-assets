# Zvuk k úvodnému videu (lumi2-intro-v9.mp4)

- `intro-hudba.mp3`, `intro-hlas.mp3`, `intro-sfx.mp3` – tri samostatné stopy na celých 42,4 s (dajú sa posunúť / doladiť).
- Výsledné video so zmixovaným zvukom: `hra/video/intro.mp4` (v hre sa prehrá po „Nová hra“).
- Rozprávačka (ElevenLabs, hlas Simona SAzAWOhLwXabwCCVMuBY, pomaly), časy začiatku:
  - 0,2 s „Za lesom… stál starý hodinársky dom.“
  - 4,4 s „Tor a Ela spali.“
  - 8,0 s „Tej noci poslal Mesiac strieborný lúč… a Ela vošla do zrkadla.“
  - 16,9 s „Pasca sklapla.“
  - 19,7 s „Ela sa ocitla v sieni hodín.“
  - 22,6 s „A Tor spal.“
- Výkrik Ely 26,05 s (hlas Lumi), Tor kričí „Elaaa!“ 38,0 s (Torov hlas).
- Efekty: tiene 24,0 s, zoskok a kroky 28,6 s, portál 31,3 s, dopad 34,0 s, titulok 39,55 s.
- Ak sa video skráti o ~1 s pri zoskoku z postele, stačí posunúť efekty a hlasy od 28,6 s o tú istú hodnotu dozadu.

## 20. 12. 22:20 – skúšobný rozprávač Tibor
- marti chcel starý, príjemný rozprávkový hlas (podobný „Andrejovi“). Teraz hovorí **Tibor** (ElevenLabs cplwxUXg1o6YMGPOYRbt, slovenský, starší, pokojný), model eleven_multilingual_v2.
- Vety sú v `tibor/n1..n6.mp3`, časy: V1 0,3 s · V2 6,7 s · V3 9,2 s (zrýchlené 1,1×) · V4 17,7 s · V5 20,1 s · V6 23,6 s (1,08×). Stopa `tibor/hlas-tibor.mp3` (výkrik a „Elaaa!“ ostali z pôvodnej stopy).
- Pôvodné video s rozprávačkou Simonou: `intro-simona-povodne.mp4`. Grok má v PRIORITE 14 povedať, kde dať pauzy (`PAUZY-OD-GROKA.md`).

## 20. 12. 22:30 – časy podľa Groka (PAUZY-OD-GROKA.md)
- V1 0,1–4,3 s (1,25×) · V2 4,8–6,6 · V3a „Tej noci poslal Mesiac strieborný lúč…“ 7,1–11,1 (1,08×) · pauza, Ela sa zobúdza · V3b „…a Ela vošla do zrkadla“ 12,95–15,4 (1,08×, bez vnútornej pauzy) · záblesk 16,0 bez hlasu · V4 16,8–18,1 · V5 19,45–22,2 (1,1×) · V6 22,65–24,1 (1,2×, kratšia pauza po „Tor…“) · výkrik 26,05 · „Elaaa!“ 38,0.
- Zostrihané z tých istých nahrávok `tibor/n1..n6.mp3`, stopa `tibor/hlas-tibor.mp3`.

## 20. 12. 23:17 – Tibor pomaly podľa Groka (bez zrýchlenia)
- Celý text naraz, Tibor, eleven_multilingual_v2, voice_settings speed 0.90, stability 0.40, similarity 0.75, style 0.55, speaker boost. V1 skrátené na „Za lesom… stál hodinársky dom.“
- Nahrávka `tibor-pomaly/take1.mp3`, rozstrihané podľa časov slov bez zrýchlenia: V1 0,1 · V2 4,8 · V3a 7,1 · V3b 12,95 · V4 16,8 · V5 19,45 · V6 22,65 (končí 25,4, výkrik 26,05).
- Hlas: EQ +3 dB pri 150 Hz, jemná ozvena (aecho 60/110 ms, 12 %/8 %), hlasitosť ×1,3. Stopa `tibor-pomaly/rozpravac.mp3`.

## 20. 12. 23:27 – rozprávač je Torov hlas z LUMI 1 (marti „ok“)
- Hlas GQ1BVeO07Qwt2bSZyoCs „Tor (LUMI)“, rovnaké voice_settings a mix ako Tibor pomaly. Nahrávka `tor-rozpravac-take.mp3`, rozstrih bez zrýchlenia: V1 0,1 · V2 4,8 · V3a 7,1 · V3b 12,95 · V4 16,8 · V5 19,45 · V6 22,65. Tibor je zamietnutý natrvalo.
- 23:33: „Elaaa!“ (38 s) kričí malý Tor hlasom Valf loY1uopAz31XyhAEhNSa so slovenskou výslovnosťou (eleven_multilingual_v2, language_code sk, text „Elaaa!“), súbor `tor-maly-elaaa.mp3`. Starý výkrik nad 37,5 s je stlmený.
- 21. 12. 06:44: marti vybral výkrik č. 3: Brian 8zZZVbHbPmbH2dgRv87g (sk), eleven_v4, „[panicked, screaming desperately for his little sister] Ela! Elaaa!“, od 37,9 s. Súbor `tor-maly-elaaa.mp3`.
- 21. 12. 06:58: posledná veta (22,65 s) je teraz „A Tor… pokojne spal.“ (Torov hlas, `tor-v6-pokojne-spal.mp3`, končí ~25,1 s).
- 21. 12. 07:00 strih obrazu (marti): záber s perinou 29,08–30,25 s vystrihnutý, detail Tora v posteli (27,58–29,08) spomalený 1,78× na 27,58–30,25, potom beh k zrkadlu (30,25) a šprint v bielom víre (31,4). Dĺžka a zvuk bez zmeny. Obraz: `intro-obraz-strih.mp4`.

## 21. 12. 07:05 – veta o výkriku a záblesk
- 23 s: „A Tor… pokojne spal.“ (tor-v6-pokojne-spal.mp3, 22,65 s).
- Strih obrazu (intro-obraz-strih.mp4): odhodenie periny vystrihnuté, detail Tora v posteli 27,58–30,25 (spomalený ×1,78), beh k zrkadlu 30,25, vír 31,4, záblesk do bielej 33,65–34,29 a prechod z bielej do haly 34,29–35,0.
- 28 s: rozprávač „Vtom ho zobudil výkrik… a Tor pochopil, že musí zachrániť svoju sestru.“ (tor-v7-vykrik-ho-zobudil.mp3, adelay 28000, rovnaký EQ/reverb/volume 1.3 ako ostatné vety).
- Výkrik chlapca „Ela! Elaaa!“ od 37,9 s (tor-maly-elaaa.mp3, Brian).
- 21. 12. 07:10: na konci len jedno tiché „Ela…“ ako povzdych (tor-maly-ela-povzdych.mp3, Brian, eleven_v4, sk), druhé „Elaaa“ preč, lebo chlapec už neotvára ústa. Začiatok súboru 37,166 s, slovo „Ela“ sedí na 37,99 s.
- 21. 12. 07:12: veta V7 rozdelená: „Vtom ho zobudil výkrik… a Tor pochopil,“ od 28,0 s (atrim 0–3,70), pauza, „že musí zachrániť svoju sestru.“ od 33,9 s (atrim 3,74–koniec), končí 37,0 s.
- 21. 12. 07:13: povzdych bol pritichý. Na konci je jedno zreteľné „Ela!“ = prvé slovo z tor-maly-elaaa.mp3 (atrim 0–0,75, adelay 37900, slovo 37,99–38,48 s). Druhé „Elaaa“ nie je.
