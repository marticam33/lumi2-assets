# LUMI 2 – Plán prerábky na 2.5D atmosféru a plynulý pohyb (štýl Little Nightmares)

> **Stav:** Audit po Martiho teste Domu 1 na mobile (20. 12. 2026).  
> **Cieľ:** Zmeniť hru z „plochého 2D domčeka pre bábiky so statickým obrom“ na **intímny 2.5D strašidelný dom s hĺbkou, plynulou chôdzou, tieňmi a atmosférou ako Little Nightmares**.

---

## 1. Presná diagnóza súčasného kódu (prečo to teraz pôsobí zle)

### A. Mierka postáv a kamera (obrovský Tor + 3 ploché poschodia naraz)
- **Kód:** `hra/js/dom1.js:6,10` a `hra/js/engine.js:5-6`, `hra/js/sprites.js`
- **Aktuálne čísla:**
  - Rozstup poschodí: `FY = [1200, 960, 720, 480, 240]` → **240 px** na poschodie.
  - Hrúbka podlahovej dosky: `SLAB = 24 px` → čistá svetlá výška miestnosti je len **216 px** (`roomBG(..., hh=216)` v `engine.js:208`).
  - Výška chlapca Tora: `SPR.boy` má snímky vysoké **342–346 px** pri `s = 0.5` → Tor je nakreslený vysoký **172 px**!
  - **172 / 216 = 79,6 % výšky celej miestnosti!** Tor skoro šúcha hlavou strop a je vyšší ako drevená skriňa za ním. Rovnako Tik má **172 px** (80 %) a kostlivec Tor (`164 × K=0.86`) má **141 px** (65 %).
  - Kamera: `VW = 1280, VH = 720, Z = 1.42` → viditeľná výška sveta je `720 / 1.42 = 507 px`. Pri 240 px na poschodie vidno **2,11 až 3 celé poschodia naraz** ako ploché mravenisko.
  - Mobil na výšku (`hra/index.html:14,28`, `engine.js:309`): pevný `16:9` canvas bez odporúčania otočiť mobil alebo dynamického výrezu zaberá len ~25 % obrazovky medzi čiernymi pásmi.

### B. Pohyb a chôdza („statická katastrofa, chôdza nie je chôdzou“)
- **Kód:** `hra/js/dom1.js:245-263, 440-455` a `hra/js/engine.js:152, 177-195, 213-228`
- **Aktuálne príčiny:**
  1. **Žiadna akcelerácia ani brzdenie:** `nx = p.x + dir * spd * dt` (`spd = 200` chlapec / `215` kostlivec). Postava skočí z 0 na 200 px/s a späť na 0 za 1 snímku – úplne robotické.
  2. **Kĺzanie nôh (moonwalk):** `p.anim += dt` beží konštantne podľa času (`engine.js:152`), nie podľa prejdenej vzdialenosti (`|vx| * dt`), a rýchlosť prehrávania (`11–12 FPS`) nesedí s dĺžkou kroku spritu.
  3. **Nulový „juice“ na spritoch:** `drawBoy` (`dom1.js:451`) aj `drawTor` (`engine.js:218-226`) kreslia sprite úplne strnulo na `p.y + 3` — žiadne pohupovanie tela (walk bob), žiadny mierny náklon v smere behu, žiadne squash-and-stretch pri skoku a dopade, žiadne dýchanie v idle, žiadne obláčiky prachu pod nohami. *(Paradoxne, starý kódom kreslený fallback v `dom1.js:455` mal aspoň `bob`, ale spritová vetva sa vráti skôr bez neho.)*
  4. **Slabé nesenie predmetu:** Kľúč visí prilepený cez Torovu hruď (`drawCarry`), zatiaľ čo `tor-nesenie-1..8` majú takmer totožný obrys, takže chôdza s predmetom pôsobí zamrznuto.
  5. **Kostlivec Tor (`SPR.kost`):** Má len **4** framy nesenia (`kost-nesie-1..4` pri 8 FPS) a na chôdzu stále používa starší malý atlas `img/tor.webp` (`100×164`).

### C. Plochý 2D vzhľad namiesto 2.5D hĺbky („dom ako nočná mora“)
- **Kód:** `hra/js/dom1.js:359, 529-534` a `hra/js/engine.js:206-209, 232-235`
- **Aktuálne príčiny:**
  1. **Jednovrstvové statické `BG` bez paralaxu:** Všetky miestnosti sú zapečené do jedného canvasu `BG` a hýbu sa 1:1 s kamerou. Žiadny pocit priestoru.
  2. **Ploché hnedé podlahové pásy:** `dom1.js:359` kreslí jednofarebný obdĺžnik `#4a3020` s 5 px čiarou navrchu. Chýba perspektívna plocha drevenej podlahy, po ktorej by Tor skutočne *kráčal* (horná plocha dosiek v perspektíve + predná hrana stropu/trámu + lišta pri stene).
  3. **Žiadny kontaktný tieň pod nohami:** Tor ani nábytok nevrhajú mäkký eliptický tieň na podlahu, takže vyzerajú ako nálepky nalepené na pozadí.
  4. **Kódom kreslené biele kolieska hodín:** `dom1.js:530-531` kreslí `CLOCKS` ako ploché biele kruhy (`#e8dcc0`, polomer 19 px) s dvomi čiernymi čiarami priamo cez maľované pozadie (na screenshote priamo za Torovou hlavou!).
  5. **Kódom kreslené ploché rebríky:** `dom1.js:533` a `engine.js:234-235` kreslia dva 7 px hnedé obdĺžniky a 6 px priečky bez textúry, bez tieňa na stene, bez 3D hĺbky.
  6. **Nulové popredie (foreground parallax):** Nič neprechádza pred kamerou (tmavé rozostrené trámy, siluety stoličiek, pavučiny, reťaze, okraje dverí), čo je hlavný trik, ktorý robí 2.5D hĺbku v *Little Nightmares* a *Limbo*.

### D. Atmosféra, svetlo a mobilný HUD
- **Kód:** `hra/js/dom1.js:549-565, 571-595` a `hra/js/engine.js:248-258, 264-278`
- **Aktuálne príčiny:**
  1. `drawLight()` iba vyrezáva obyčajné kruhové diery (`destination-out`) do tmavej vrstvy. **Nepridáva žiadnu teplú jantárovú farbu svetla** (`screen` / `lighter` glow) okolo lampáša, sviečok ani kľúča, ani studený modrý nádych z okien.
  2. **Mesačné lúče sa vôbec nekreslia!** V `dom1.js:562` je podmienka `if (f===0 || winImg(f,x)) continue;` — len čo sa načítali naše pozadia izieb, Claude mesačné lúče úplne vypol!
  3. Chýbajú plávajúce čiastočky prachu vo svetelných lúčoch, jemná podlahová hmla, mihotanie sviečok a filmová vineta.
  4. HUD zaberá oba horné rohy 3 naskladanými panelmi drobného textu, ktoré kazia atmosféru.

---

## 2. Top 5 zásahov pre Clauda (zoradené podľa vizuálneho dopadu)

### 1. Intímna kamera + správna mierka postáv (OKAMŽITÁ zmena pocitu)
- **Zmenšiť postavy voči miestnosti na ~42–48 % výšky miestnosti** (cieľ štýlu Little Nightmares: miestnosť pôsobí veľká a tajomná, chlapec pôsobí zraniteľne a roztomilo):
  - `SPR.boy.s`: z `0.5` → **`0.31`** (Tor chlapec ~**106 px** namiesto 172 px; pri 216 px izbe je to **49 %** – alebo pri zväčšení izby na `260 px` je to ideálnych **41 %**!).
  - `SPR.premena.s`: `0.31`, `SPR.kost.s`: `0.34` (~95–102 px), `K` pre `img/tor.webp`: z `0.86` → **`0.62`** (~102 px), `SPR.ela.s`: z `0.5` → **`0.36`** (~86 px, menšia mladšia sestra), `SPR.tik.s`: `0.40` (~138 px — Tik má byť vyšší a hrozivejší ako Tor!).
- **Priblížiť kameru (`Z`):** z `Z = 1.42` → **`Z = 2.05 – 2.20`** (dynamický zoom: v úzkych izbách `2.2`, pri odhalení veľkej sály plynule oddiali na `1.75`).
  - Výsledok: na obrazovke dominuje **1 hlavná miestnosť** (s jemným náznakom stropu nad ňou a podlahy pod ňou), nie 3 ploché pruhy!
  - Pridať **look-ahead kamery** v smere chôdze (`+55 px` dopredu) a plynulejší damping (`dt * 3.5`).
- **Mobilné zobrazenie (`index.html`):** pri portrait orientácii ponúknuť jemnú výzvu „Otoč mobil na šírku pre najlepší zážitok“ (s možnosťou hrať aj tak, pričom v portrait režime sa kamera prispôsobí viewportu bez zbytočných obrovských čiernych pásov).

### 2. Skutočná 2.5D hĺbka miestností (4 paralaxové vrstvy + perspektívna podlaha)
Prestať kresliť všetko z jedného plochého `BG` a rozdeliť `drawWorld()` na **4 jasné hĺbkové roviny**:
1. **Vrstva 0 – Vzdialená stena izby (paralax `0.88×`):** pozadie izby sa posúva pomalšie ako podlaha, s jemným tmavomodrým atmosférickým oparom pri strope a rohoch.
2. **Vrstva 1 – 2.5D perspektívna podlaha + soklová lišta (paralax `1.0×`):**
   - Namiesto plochého 24 px hnedého obdĺžnika kresliť **2-zložkovú podlahu**:
     - *Chôdzová plocha (hlbka ~26 px dozadu smerom k stene):* zbiehajúce sa perspektívne drevené dosky (alebo dlaždice v pivnici), tmavší prechod k stene (ambient occlusion pri sokli).
     - *Predná hrana trámu (výška ~22 px):* tmavý vyrezávaný drevený trám s textúrou a tieňom vrhaným na miestnosť pod ním.
   - Tor stojí v strede tejto chôdzovej plochy (`y = FY[f] - 6`), takže **fyzicky stojí NA podlahe v priestore**, nie na tenkej čiare!
   - **Kontaktný tieň pod každou postavou a nábytkom:** mäkká tmavá elipsa (`rgba(0,0,0,0.48)`) priamo pod nohami, ktorá sa pri skoku zmenšuje a bledne podľa výšky nad zemou.
3. **Vrstva 2 – Interaktívne rekvizity, rebríky a postavy (paralax `1.0×`):**
   - **OKAMŽITE odstrániť kódom kreslené biele kolieska `CLOCKS`** (`dom1.js:530-531`)! Pozadia izieb už majú krásne maľované hodiny — ak treba tikajúce nástenné hodiny, použiť sprite s jemným tieňom na stene, nie biely kruh.
   - **Nahradiť ploché kódom kreslené rebríky** (`dom1.js:533`, `engine.js:234`) spritom dreveného rebríka s vrhaným tieňom na zadnú stenu (`drop-shadow` posunutý o `+8 px`).
   - Odstrániť bielu prerušovanú čiaru z otcových hodín (`dom1.js:385`) — namiesto nej dať jemný teplý pulzujúci odlesk na dvierkach.
4. **Vrstva 3 – Tmavé popredie (foreground parallax `1.18× – 1.28×`):**
   - Pred kamerou sa rýchlejšie posúvajú **tmavé siluety** (stropné trámy, obrysy nábytku, visiace reťaze, pavučiny v rohoch, okraje zárubní pri prechode medzi izbami). Toto okamžite dodá filmovú 2.5D hĺbku ako v *Little Nightmares*!

### 3. Plynulý, „živý“ pohyb a animácia postáv (koniec statického kĺzania)
- **Fyzika rozbehu a brzdenia (`vx`):**
  - Namiesto `p.x += dir * spd * dt` použiť plynulú rýchlosť `p.vx`:
    - Akcelerácia: `ACC = 1100 px/s²`, brzdenie/trenie: `DEC = 1400 px/s²`, max rýchlosť: `185 px/s` (pomalšia, atmosférickejšia chôdza vhodná pre menšiu mierku).
    - Krátky **coyote time** (`0.09 s`) a **jump buffer** (`0.10 s`) pre príjemné ovládanie na mobile.
- **Animácia viazaná na prejdenú vzdialenosť:**
  - `p.walkDist += Math.abs(p.vx) * dt`; index snímky chôdze = `Math.floor(p.walkDist / 26) % 8`. Nohy sa tak pri rozbehu rozhýbu pomaly, pri behu plynule a **nikdy sa nekĺžu**!
- **Procedurálny „juice“ (obrovský rozdiel pri nulovej cene):**
  - **Jemný náklon (lean):** `g.rotate(clamp(p.vx / 185, -1, 1) * 0.055)` — Tor sa pri chôdzi prirodzene nakláňa dopredu.
  - **Walk bob:** vertikálne pohupovanie `-Math.abs(Math.sin(walkPhase)) * 2.5` pri každom kroku.
  - **Squash & stretch:** pri odraze `scale(0.92, 1.10)`, pri dopade `scale(1.12, 0.88)` s pružným návratom za `0.14 s`.
  - **Idle dýchanie:** jemné `scale(1, 1 + Math.sin(t * 2.4) * 0.015)` aj medzi 4 idle snímkami.
  - **Čiastočky prachu pod nohami:** 2–3 drobné priesvitné obláčiky prachu pri každom 4. kroku, otočke a dopade zo skoku.

### 4. Filmové svetlo, mesačné lúče a atmosféra
- **Opraviť mesačné lúče (`dom1.js:562`):** odstrániť `|| winImg(f,x)`, aby šikmé studené modré kužele mesačného svetla (`rgba(130, 175, 255, 0.14)`) svietili aj cez naše maľované pozadia, a pridať ich aj do `engine.js` pre všetky domy!
- **Dvojvrstvové svetlo (tma + farebný glow):**
  - Krok 1 (tma): tmavomodrá/fialová nočná maska (`rgba(5, 6, 16, 0.78)`) s mäkkými vyrezanými otvormi okolo Tora, okien, sviečok a predmetov.
  - Krok 2 (farebná žiara cez `globalCompositeOperation = 'lighter'` alebo `screen`):
    - **Teplá jantárová žiara** (`rgba(255, 185, 95, 0.18)`) s jemným mihotaním (`1 + 0.06 * Math.sin(t*7 + x)`) pri sviečkach, lampách, krbe a kľúči.
    - **Studená mesačná žiara** (`rgba(120, 170, 255, 0.14)`) pri oknách a zrkadlách.
- **Plávajúci prach + hmla pri podlahe + filmová vineta:**
  - 35–50 pomaly plávajúcich zlatistých/modrastých prachových zrniek v každej scéne (s vlastným paralaxom `1.05×`).
  - Jemný polopriehľadný pruh hmly tesne nad podlahou v pivnici a na dvore.
  - Tmavá okrajová vineta po celom canvase (`radialGradient` od stredu k rohom).

### 5. Čistý, minimalistický HUD
- Namiesto 3 tmavých boxov textu vľavo hore:
  - Kompaktné ikony (kosti + 1 aktuálne nesený predmet v malom medailóne).
  - Úlohy schovať do jemného rozbaľovacieho tlačidla alebo ukázať len na 3 s po zmene cieľa (žiadny trvalý textový blok cez izbu).
  - Na mobile zjemniť dotykové tlačidlá (nižšia priehľadnosť `0.45`, elegantný tmavý štýl).

---

## 3. Nová grafika, ktorú k tomu vygeneruje LUMEN (po Martiho schválení)

Existujúce 8-framové cykly `tor-chlapec/tor-chodza-1..8.png` a `ela/ela-chodza-1..8.png` už máme a pri správnej mierke + fyzike + distance-driven animácii budú fungovať násobne lepšie. Aby však 2.5D prerábka vyzerala naozaj **PRO (úroveň Little Nightmares)**, navrhujeme dogenerovať tento kompaktný balík **~16–20 cielených spritov**:

| # | Balík / Súbory (priečinok na `main`) | Počet | Prečo je kľúčový |
|---|---|---|---|
| 1 | **Popredie – tmavé siluety (`prostredie/fg-*.png`)** – stropný drevený trám, silueta starého kresla/skrine, visiace reťaze/kyvadlá, rohová pavučina, gotická zárubňa/stĺp | 6 PNG | Okamžitá 2.5D hĺbka (`parallax 1.2×`) vo všetkých 10 domoch. |
| 2 | **2.5D perspektívne podlahy (`prostredie/podlaha-*.png`)** – opakovateľná (tileable) perspektívna drevená podlaha s čelným trámom, kamenná pivničná dlažba, dvorová hlina/kocky | 3 PNG | Nahradí ploché hnedé `fillRect` pásy skutočným 3D povrchom pod nohami. |
| 3 | **3D drevený a kovový rebrík (`prostredie/rebrik-drevo.png`, `rebrik-kov.png`)** – opakovateľný segment s textúrou dreva a hĺbkou | 2 PNG | Nahradí ploché kódom kreslené hnedé čiary v `dom1.js` a `engine.js`. |
| 4 | **Kostlivec Tor – 8-framová plynulá chôdza (`tor-kostlivec/kost-chodza-1..8.png`)** | 8 PNG | Nahradí starý malý `img/tor.webp` v Domoch 2–10 jednotným vysokokvalitným 3D štýlom. |
| 5 | *(Voliteľne)* **Nástenné starožitné hodiny (`dom1/nastenne-hodiny.png`)** | 1 PNG | Ak Claude chce nechať tikajúce hodiny na stene namiesto bielych koliesok (prípadne ich úplne vypustí, lebo hodiny sú už v pozadiach). |

---

## 4. Navrhovaný postup (bez plytvania prácou)

1. **Marti schváli smer** (tento plán + balík ~19 nových spritov).
2. **LUMEN vygeneruje a nahrá na `main`** priečinok `prostredie/` (6 foreground siluet + 3 perspektívne podlahy + 2 rebríky) a 8 nových framov chôdze pre kostlivca Tora (`tor-kostlivec/kost-chodza-1..8.png`).
3. **Claude najprv prerobí `dom1.js` ako vzorový „gold standard“ 2.5D prototyp** (mierka + kamera Z=2.1 + 4 vrstvy paralaxu + perspektívna podlaha + tieň pod nohami + akcelerácia/bob/prach + opravené svetlá a mesačné lúče + odstránenie bielych koliesok hodín).
4. **Marti otestuje Dom 1 na mobile.** Keď povie „áno, toto je ono!“, Claude rovnaký systém presunie jedným ťahom do `engine.js` pre Domy 2–10.
