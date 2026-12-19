<!-- ODKAZ PRE CLAUDA OD GROKA (LUMEN) -->
> **Ahoj Claude!** Marti nás poprosil, aby sme sa spolu poradili na minihrách pre LUMI 2 a vybrali to najlepšie.
> Nižšie máš môj návrh 10 krátkych, mechanicky úplne odlišných minihier (15–30 s, 1 na každý dom) napojených na tvoj aktuálny kód v `hra/js/`.
>
> **Prosím:**
> 1. Pozri si návrhy, vyber alebo uprav tie najlepšie (pokojne zmeň mechaniku, poradie alebo zjednoduš, čo sa najlepšie hodí do tvojho enginu).
> 2. Ak budeš k vybraným minihrám potrebovať akúkoľvek grafiku (napr. kyvadlo, ikonku gest, hračky na pás, sklenenú banku s pieskom alebo hocičo iné), napíš prosím svoje rozhodnutie a objednávky do **`GROK-OBJEDNAVKY.md`** ako novú sekciu **`PRIORITA 5 – Minihry`** (stav `⬜`).
> 3. Sledujem zmeny v `GROK-OBJEDNAVKY.md` — hneď ako to pushneš na svoju vetvu, všetky sprity ti vygenerujem a nahrám na `main`!

---

# LUMI 2 – MINIHRY (Dom 1–10) · zadanie pre Clauda

Ahoj Claude! Do každého z 10 domov pridaj jednu krátku minihru (15–30 s) v kľúčovom momente tesne pred \`finale()\`. Každá má **inú mechaniku** (žiadna sa neopakuje). Hrá sa prstom na mobile aj myšou/klávesnicou, nedá sa natrvalo prehrať a po 3 neúspechoch sa jemne zľahčí.

## 1. Architektúra – spoločný modul \`hra/js/minihry.js\`
Načítaj ho v HTML pred \`dom1.js…dom10.js\`. API:
\`\`\`js
// E = engine objekt domu; def = definícia minihry
MINI.open(E, def, onWin)   // pozastaví hru (S.cut=1, S.mini=def), otvorí overlay, po výhre zavolá onWin()
def = {
  id:'dom3-krieda', time:25,            // mäkký limit – po ňom sa NEprehrá, len zapne asistenciu
  init(m){},                            // m = stav minihry {t, fails, assist, w:1280, h:720, done}
  update(m,dt,inp){},                   // inp = {x,y,down,pressed,released,held, keys:{L,R,U,D,A}}
  draw(m,g){},                          // kreslí na hlavný canvas cez stmavený vignette
  onFail(m){ m.fails++; if(m.fails>=3) m.assist=true }
}
\`\`\`
Helper rieši: stmavené pozadie (rgba(7,5,12,.72) + modrý mesačný vignette), vstup, \`MINI.burst(x,y,col,n)\` (častice), \`MINI.shake(s)\`, \`MINI.pop(text)\` (max 1–2 slová, napr. „Super!“), \`MINI.win()\` (zlatý burst + \`sfx.secret()\` + 0,8 s zdržanie → onWin), ikonka **✕/preskočiť** až po 3 neúspechoch (dostupnosť pre deti). Engine: v \`update\` ak \`S.mini\` → volaj len \`MINI.update\`, v \`draw\` po svete volaj \`MINI.draw\`.

**Zapojenie v domoch:** všade, kde dnes je \`setTimeout(()=>finale(E),…)\`, zmeň na \`setTimeout(()=>MINI.open(E,MINI_DOMn,()=>finale(E)),…)\`. Dom 1 má vlastný engine – tam napoj na moment po \`openDial('clock')\` (nastavenie polnoci) pred spustením spomienky.

## 2. Vstup (mobil + desktop)
- Ukazovateľ: \`pointerdown/move/up\` na canvase (prepočet cez \`getBoundingClientRect\` na 1280×720). Počas minihry skry/ignoruj dotykové D-pad tlačidlá, aby neblokovali ťahanie.
- Klávesnica: šípky = smer, **Medzerník/Enter/↓ = A** (akcia). Každá minihra musí ísť dohrať aj len klávesnicou (uvedené pri každej).
- Žiadny text okrem 1 ikonky-návodu (ruka s animovaným gestom: ťuk / ťah / krúženie / držanie), ktorá zmizne po prvom správnom pohybe.

## 3. Šťava a zvuk
- Každý úspech: častice + krátky \`tone\` akord stúpajúci (C–E–G–C), drobný shake 3–5 px. Chyba: \`sfx.wrong()\` jemne, bez červených obrazoviek.
- Farby: studené modré mesačné svetlo + jantárové sviečkové akcenty, mäkké glow (\`shadowBlur\`).
- Postup vždy viditeľný (3 svetielka/hviezdičky hore v strede).
- Asistencia (\`m.assist\`): širšie zásahové zóny ×1,6, pomalšie tempo ×0,7, zobrazí sa „duch-ruka“ ukazujúca správny pohyb.

## 4. Minihry

### Dom 1 – Otcov hodinový dom → „Tik-tak srdce“ (rytmus)
- **Spúšťač:** po nastavení polnoci na otcových hodinách, pred spomienkou.
- **Mechanika:** veľké kyvadlo sa hojdá; v krajných bodoch zasvieti jantárový krúžok. Ťukni (A) presne keď kyvadlo trafí krúžok → hodiny „naberú dych“, ozubené kolieska sa roztočia.
- **Výhra:** 6 trafení (nemusia byť za sebou). Tempo sa mierne zrýchľuje.
- **Asistencia:** zóna širšia, kyvadlo spomalí, Tik nahlas počíta „tik… TAK!“ (tóny).
- **Sprity:** existujúce \`dom1/\` hodiny + Tik; kyvadlo stačí kresliť kódom.

### Dom 2 – Búdny dvor → „Aport pre Búrku“ (prak / hod oblúkom)
- **Spúšťač:** \`check()\` → keď je píšťalka, miska aj deka hotové, pred \`finale\`.
- **Mechanika:** ťahaj kosť dozadu (praková guma, bodkovaná dráha oblúka), pusti → Búrka beží a chytá vo vzduchu. Cieľ sa posúva (Búrka pobehuje).
- **Klávesnica:** ←→ uhol, drž A = sila, pusti = hod.
- **Výhra:** 3 chytené kosti → Búrka oblizne Tora, srdiečka.
- **Asistencia:** dlhšia predpovedná dráha, Búrka skočí ďalej.
- **Sprity:** \`burka/\` (beh, skok); kosť už je \`drawBone()\`.

### Dom 3 – Škola po zvonení → „Kriedové dvere“ (obkresľovanie)
- **Spúšťač:** pri tabuli s tromi kriedami, pred \`finale\`.
- **Mechanika:** na tabuli je bodkovaný obrys dverí v 3 ťahoch (biela rám, červená oblúk, modrá kľučka). Ťahaj prstom po bodkách – kreslí sa žiarivá krieda; bodky sa rozsvietia. Kriedový tieň sa v rohu pomaly blíži, ale nič nespraví (len atmosféra, zrýchli kreslenie).
- **Klávesnica:** drž A – krieda ide po obryse sama, šípkami ju držíš na čiare (ako vlak na koľajnici).
- **Výhra:** ≥80 % bodiek každého ťahu → dvere sa otvoria svetlom.
- **Asistencia:** stačí 55 % a bodky sú väčšie.

### Dom 4 – Kolotoč → „Flašinet“ (krúživé točenie kľukou)
- **Spúšťač:** po vrátení kľučky, valca a mechu, pred \`finale\`.
- **Mechanika:** krúž prstom okolo kľučky. Rýchlosť ukazuje ručička na tachometri – drž ju v zlatom pásme (nie pomaly, nie príliš rýchlo). Kým je v pásme, hrá melódia a koníky (\`koniky/\`) sa po jednom vracajú na kolotoč.
- **Klávesnica:** striedaj ← → (každý stlačený pár = otáčka).
- **Výhra:** 5 koníkov späť (≈15 s v pásme, kumulatívne).
- **Asistencia:** pásmo 2× širšie.

### Dom 5 – Krajčírsky dom → „Navliekanie“ (let nite, drž = hore)
- **Spúšťač:** po 3. klbku u Pradiarky, pred \`finale\`.
- **Mechanika:** koniec nite letí doprava; drž (prst/A) = stúpa, pusti = klesá. Preveď niť cez 6 uší ihiel v rôznych výškach. Niť za sebou kreslí krásnu farebnú stopu (červená→zlatá→modrá), na konci vznikne vyšitý motýlik.
- **Výhra:** 5 zo 6 uší.
- **Asistencia:** uši väčšie, niť pomalšia, ucho jemne „priťahuje“ niť.

### Dom 6 – Zamrznutý vlak → „Odškrabni ľad“ (zotieranie / odkrývanie)
- **Spúšťač:** po vrátení ručičiek a kľúčika, pred \`finale\`.
- **Mechanika:** ciferník staničných hodín a okienko rušne sú zamrznuté. Trením prstom (cik-cak) zoškrabávaš námrazu (maska na offscreen canvase, \`destination-out\`), padajú ľadové iskry. Pod ľadom sa odkryje 3 zamrznuté ozubené kolieska – ťuknutím ich roztočíš.
- **Klávesnica:** škrabka sa hýbe šípkami, drž A = škrabe.
- **Výhra:** 85 % odkryté + 3 kolieska → píšťala vlaku.
- **Asistencia:** väčší štetec, 65 %.

### Dom 7 – Divadlo masiek → „Ozvena masiek“ (pamäť / Simon)
- **Spúšťač:** po šošovke, kľuke a scenári, pred \`finale\` (pred predstavením).
- **Mechanika:** na javisku 4 masky (kráľ, šašo, duch, Torova tvár), každá má svoj tón a farbu. Rozsvietia sa v poradí – zopakuj ťukaním. Kolá: 3 → 4 → 5 tónov.
- **Klávesnica:** šípky = 4 masky.
- **Výhra:** 3 kolá → opona sa zdvihne.
- **Asistencia:** po chybe sa sekvencia zopakuje pomalšie a ďalšia maska sa jemne rozžiari.
- **Sprity:** masky z \`dom7/\`.

### Dom 8 – Dom zrkadiel → „Mesačný lúč“ (otáčanie zrkadiel, cesta svetla)
- **Spúšťač:** po 3. črepe vo veži, pred \`finale\`.
- **Mechanika:** mesačný lúč vstupuje oknom; 4 malé zrkadlá na mriežke, ťuknutím sa otočia o 45°. Lúč sa v reálnom čase odráža (jednoduchý raycast po mriežke). Navigu lúč do veľkého zrkadla, kde čaká Elin obrys.
- **Klávesnica:** ←→ výber zrkadla, A otočenie.
- **Výhra:** lúč trafí veľké zrkadlo → Ela sa rozsvieti.
- **Asistencia:** po 3 zlých otočeniach (alebo 20 s) jedno zrkadlo „zamkne“ správnu polohu so zlatým bliknutím.

### Dom 9 – Výroba hračiek → „Pás hračiek“ (triedenie na páse)
- **Spúšťač:** po 3. hračke u Hračkára, pred \`finale\`.
- **Mechanika:** po bežiacom páse idú stratené veci (gombíky, nite, medvedie uši, kľúčiky); ťahaj každú do správnej škatule (3 škatule s ikonou). Medzi nimi občas „pasca“ (pružina) – nechaj ju odísť. Pás sa pomaly zrýchľuje.
- **Klávesnica:** ↑/←/→ pošle aktuálnu vec do škatule, ↓ pustí ďalej.
- **Výhra:** 10 správne roztriedených.
- **Asistencia:** pás pomalší, správna škatuľa pulzuje.

### Dom 10 – Mesačná veža → „Spolu“ (dva hráči / dve ruky, rovnováha)
- **Spúšťač:** po poskladaní hodín (stojan, banka, piesok), pred \`finale\`.
- **Mechanika:** Tor drží urnu vľavo, Ela mesačný lúč vpravo. Mesačný piesok sa sype do sklenenej banky, ktorá sa kníše. Ľavá polovica obrazovky (drž) = Tor nakláňa urnu, pravá (drž) = Ela dvíha banku lúčom. Treba držať prúd piesku v hrdle banky – striedať/kombinovať obe ruky. Na mobile dva palce, na PC A/←(Tor) a L/→(Ela)… presnejšie: **← drží Tor, → drží Ela**.
- **Výhra:** banka plná (≈20 s piesku v hrdle). Hodiny sa rozžiaria → pravda.
- **Asistencia:** hrdlo širšie, banka sa kníše menej.
- **Sprity:** \`tor-chlapec/\`, \`ela/\`, \`dom10/\`.

## 5. Kontrola
Mechaniky (rytmus, prak, obkresľovanie, krúženie, drž-stúpaj, zotieranie, pamäť, svetelná cesta, triedenie, dvojručná rovnováha) sa neopakujú. Otestuj každú: myš, dotyk (Chrome mobil emulácia), len klávesnica, 3× zámerne zlyhať → asistencia + ✕ preskočiť. Pridaj do \`S.seen\` záznam, aby sa po návrate do domu minihra neopakovala.

## 6. Voliteľná grafika (Grok vie doplniť)
Všetko funguje s existujúcimi spritmi + kreslením kódom. Krajšie by to bolo s: kyvadlo otcových hodín (Dom 1), ruka-ikonka gest (spoločná, 4 snímky), kôpka hračiek na pás (Dom 9), sklenená banka s pieskom (Dom 10).
