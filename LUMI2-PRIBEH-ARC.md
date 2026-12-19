# LUMI 2 – Príbehová linka (jeden kánon)

> **Ahoj Claude,** toto je zosúladená príbehová linka LUMI 2 od Martiho a Groka. Platí pre kód hry (\`hra/js/dom1.js\`–\`dom10.js\`, \`hub.js\`), intro film aj budúce cutscény. Keď sa niečo v texte hry, v spomienkach (\`memScene\`) alebo vo filme bije s týmto dokumentom, prednosť má tento dokument. Na konci máš konkrétny zoznam zmien v kóde.

**Kánon postáv:** Tor – 9-ročný chlapec, **modré oči**, **tmavomodrý zamatový motýlik** (má ich aj ako kostlivec). Ela – jeho mladšia sestra. Búrka – ich šteňa. Otec – hodinár. Mesiac – ten, čo berie svetlo. Lumi – svietiaci duch z LUMI 1.

---

## 1. Hlavný premis: LUMI 1 → LUMI 2

**Jednou vetou:** *Chlapec skočí do zrkadla za sestrou, ktorú si vzal Mesiac – a cestou dá Zrkadlovému svetu všetko, čo mu zostalo z vlastného života, len aby ju dostal domov.*

1. **Koniec LUMI 1:** kostlivec Tor sa rozplynie na hviezdny prach. Na zemi ostane len jeho tmavomodrý motýlik – pre Lumiho.
2. **◄◄ REW:** VHS pretáčanie **dozadu** (ručičky aj ozubené kolieska sa točia opačným smerom, scanlines). Vraciame sa o mnoho rokov späť.
3. **Otcova hodinárska dielňa, noc:** živý Tor, Ela a šteňa Búrka. Teplé jantárové svetlo sviečok, studený mesiac za oknom, veľké staré zrkadlo.
4. **Mesiac si vezme Elu:** cez okno siahne mesačným lúčom a stiahne Elu do zrkadla.
5. **Tor skočí za ňou – ešte ako živý chlapec.** Bez váhania. Jediný cieľ celej hry: **zachrániť sestru.**

**Pravidlo Zrkadlového sveta:** živí sem nepatria. Svet si od nich berie **teplo a čas**. Ela, ktorú si Mesiac vzal, z neho pomaly bledne na ducha. Tor to zatiaľ nevie.

---

## 2. Kľúčový zlom: premena na kostlivca – **na konci Domu 2 (Búdny dvor)**

### Prečo práve tu (a nie v Dome 1)
- **Marti chce začať hru za živého chlapca**, ktorý prešiel zrkadlom – Dom 1 je teda celý „ľudský“: Tor ešte v reálnom dome uniká Tikovi, o polnoci sa zrkadlo otvorí a on doň skočí. V Dome 1 sa kostlivec neobjaví.
- **Dom 2 je prvý dom na druhej strane zrkadla** – hráč zažije Zrkadlový svet najprv ako chlapec (zima, cudzota, Búrka, ktorá ho nepozná... ale *pozná jeho vôňu*).
- **Dom 3 prináša prvú kostlivčiu schopnosť – hodenú ruku.** Premena na konci Domu 2 ju dokonale uvádza: nové telo = nové schopnosti. Dom 4 (kotúľajúca sa hlava) na to plynulo nadväzuje.
- Neskôr (Dom 5 – lezenie po nitiach, Dom 6 – zastavenie času, Dom 7 – masky, Dom 9 – hra potme) už ostáva kostlivec, nič sa nerozbije.

### Čo sa stane (scéna, ~20–30 s)
Na konci Domu 2 Búrka dovedie Tora k studni. Na dne – v mesačnom odraze – vidí Elu: sedí schúlená, mrzne a bledne, cez jej ruky už presvitá svetlo. Zjaví sa Mesiac:

> *„Ktože to chce za sestrou? Živý tu nevydrží. Dám ti cestu… ale tvoje teplo si nechám ja!“*

Tor **vedome obetuje svoje ľudské teplo**, aby Ela nezamrzla a nestratila sa navždy. Mesačný lúč ho prejde, záblesk – a z chlapca je kostlivec (reuse existujúcej sekvencie \`premena\` z Domu 1). Ostanú mu **modré oči a tmavomodrý motýlik** – posledné, čo je naozaj jeho. Ela v odraze prestane mrznúť a pozrie sa naňho. Búrka si k nemu prvý raz ľahne – kosti predsa miluje 🙂.

> Tor: *„Moje ruky… sú to kosti! …To nič. Ela, idem po teba.“*

**Emócia:** nie hrôza, ale tichá odvaha. Hráč pochopí, že Tor nestratil – **vymenil.**

### Ako to zosúladiť s kódom
| Súbor | Teraz | Po novom |
|---|---|---|
| \`dom1.js\` | Na polnoc (riadky ~165–169) Mesiac → \`S.form='skel'\`, Tik kričí „Stáť, kostlivec!“ | Ostáva \`S.form='boy'\` celý dom. Na polnoc sa zrkadlo otvorí, Mesiac stiahne Elu (ak ešte nie), Tor skočí ako chlapec → koniec domu. Repliku Tika zmeniť napr. na „POLNOC! Stáť, chlapče!“. Kostlivčie veci (\`bones\`, \`assemble\`) z Domu 1 vyhodiť alebo presunúť. |
| \`dom2.js\` | Hlavička: „Tor (kostlivec) prišiel zrkadlom…“ | Hrá sa za **chlapca** (sprity \`tor-chlapec/\` už sú na \`main\`). Úlohy ostávajú (píšťalka, kosť, deka). Po splnení: scéna pri studni + premena (presunutá \`premena\` z Domu 1) + nová spomienka. |
| \`dom3.js\`–\`dom9.js\` | kostlivec | Bez zmeny – kostlivec. Iba texty typu „Kostlivec v mojej továrni?“ sedia. |
| \`dom10.js\` | Tor-chlapec + Ela (duch) | Ostáva – viď vysvetlenie v Dome 10 (mesačný piesok mu na chvíľu vráti teplo). |

---

## 3. Prehľad 10 domov

**Dom 1 – Otcove hodiny** *(živý chlapec Tor)*
Reálny svet, noc v otcovom hodinárskom dome. Tor uniká strážnemu Tikovi a hľadá cestu k Ele, ktorú si vzal Mesiac; zrkadlo je „studené a tmavé, otvorí sa až o polnoci“. O polnoci skočí za ňou. **Emócia:** strach o sestru, prvá odvaha.

**Dom 2 – Búdny dvor** *(živý chlapec → premena na kostlivca)*
Prvý dom za zrkadlom. Obrovská Búrka stráži dvor; Tor nachádza Elinu loptičku a stužku – „Ela tadiaľto naozaj prešla“. Na konci obetuje svoje teplo pri studni (viď kapitola 2). **Emócia:** obeta, ktorú robí bez váhania.

**Dom 3 – Škola po zvonení** *(kostlivec – nová schopnosť hodená ruka)*
Zrkadlová škola, kde ožíva kresba kriedou; chodbami kĺže Kriedový tieň učiteľa. Tor nakreslí dvere do Elinej triedy a nájde jej lavicu (spomienka \`ela-lavica\`). **Emócia:** prvé „som kostlivec, ale stále viem pomôcť“.

**Dom 4 – Kolotoč** *(kostlivec – kotúľajúca sa hlava)*
Nočná púť, koníky utiekli, flašinet stíchol. Tor ho opraví a vráti hudbu; spomienka na Elin smiech (\`smiech\`). **Emócia:** radosť a nádej uprostred tmy.

**Dom 5 – Krajčírsky dom** *(kostlivec – lezenie po nitiach)*
Pradiarka nevie prestať priasť. Za tri klbká dá Torovi strih motýlika – a príde spomienka na mamu, ktorá motýlik ušila (\`mama\`). **Emócia:** domov, nežnosť; motýlik dostáva význam.

**Dom 6 – Zamrznutý vlak** *(kostlivec – zastavenie času)*
Ručičkár ukradol staničným hodinám čas. Tor ho vráti a vlak sa pohne hlbšie do sveta; spomienka na noc, keď otcove hodiny stáli (\`hodiny\`) – noc, keď Elu vzali. **Emócia:** pochopenie, že tu sa čas kradne.

**Dom 7 – Divadlo masiek** *(kostlivec – prevlek)*
Masky kradnú tváre. Pri predstavení jedna maska nosí Torovu starú chlapčenskú tvár (\`tvar\`). **Emócia:** smútok za tým, kým bol – a rozhodnutie ísť ďalej aj tak.

**Dom 8 – Dom zrkadiel** *(kostlivec + Ela ako duch v zrkadlách)*
Tor konečne stretne Elu – je už duch a hrá sa s ním „na zrkadlo“. Spolu poskladajú veľké zrkadlo; spomienka „Aj ja som bol duch“ (\`duch\`). **Emócia:** šťastie zo stretnutia, ale aj tieň – Ela je priesvitná.

**Dom 9 – Výroba hračiek** *(kostlivec – hra potme)*
Hračkár zašíva všetko stratené. Za tri hračky ušije Ele cestu domov – ale za cenu: Torove oči sa stanú spomienkou (\`oci\`). Tor súhlasí; jeho **modré oči** však ostanú svietiť ako dva body svetla – to si Hračkár vziať nevie. **Emócia:** druhá obeta, dospelá láska.

**Dom 10 – Mesačná veža** *(Tor-chlapec + Ela spolu, prepínanie)*
Mesačný piesok vo veži vráti Torovi **na chvíľu jeho teplo** – preto je tu znova živý, ťažký chlapec (páky, ťažké veci), kým Ela je duch, ktorého Mesiac nevidí. Spolu poskladajú čarovné hodiny. Celá pravda (\`pravda\`): **piesku je len pre jedného.**

### Finále – kruh sa uzatvára
Tor bez slova nasype piesok Ele. Ela sa cez hodiny vráti domov do úsvitu – do otcovej dielne, k Búrke. Torovi teplo opäť vyprchá a ostane kostlivcom: **tichý strážca Zrkadlového sveta s tmavomodrým motýlikom**, ktorý svieti modrými očami pre všetkých stratených. Po mnohých rokoch v tomto svete stretne malého svietiaceho ducha – **Lumiho**. A tam sa začína LUMI 1 (a jeho koniec je presne prvý záber intra LUMI 2).

---

## 4. Miesta pre rozprávačské filmíky (20–30 s, s hlasom)

Zábery z intra sa dajú prestrihávať a dopĺňať; rozprávač hovorí pokojne, rozprávkovo, nie detsky.

1. **Intro – pred Domom 1** (hotové v3/v4): koniec LUMI 1 → ◄◄ REW → dielňa → Mesiac berie Elu → Tor skáče ako chlapec.
   *„Každý príbeh má koniec. Ale tento… sa začal oveľa skôr. V noci, keď si Mesiac vzal Elu, jej brat neváhal ani sekundu.“*
2. **Premena – koniec Domu 2:** studňa, Ela v odraze mrzne, Mesiac, lúč, chlapec → kostlivec, motýlik ostáva.
   *„Zrkadlový svet živým berie teplo. Tor mu to svoje dal sám – aby jeho sestra nezamrzla.“*
3. **Pred vežou – medzi Domom 9 a 10:** Tor a Ela-duch stoja pod Mesačnou vežou, za nimi všetky domy.
   *„Vymenil teplo, tvár aj oči. Ostal mu jeden motýlik… a sestra, ktorú musí dostať domov.“*
4. **Epilóg – po Dome 10:** úsvit v dielni, Ela sa zobudí s Búrkou; v zrkadle sa na sekundu mihne modré svetlo motýlika. Strih: o roky neskôr Tor stretáva Lumiho.
   *„Ela sa vrátila do rána. A Tor ostal strážiť tých, čo sa stratili. Raz medzi nich prišiel malý svietiaci duch…“*

---

## 5. Zhrnutie zmien pre Clauda (checklist)
- [ ] \`dom1.js\`: žiadna premena; Tor skočí do zrkadla ako chlapec; upraviť repliky Tika/Mesiaca.
- [ ] \`dom2.js\`: hrať za \`tor-chlapec\`; na konci scéna pri studni + \`premena\` + nová spomienka (obeta tepla). Grok dorobí grafiku spomienky, ak treba.
- [ ] \`dom3.js\`: úvodná replika na nové telo, napr. „Kosti… aspoň ruku môžem poslať tam, kam nedočiahnem.“
- [ ] \`dom9.js\`: pri cene „oči“ dodať, že modré svetlo očí ostáva.
- [ ] \`dom10.js\`: vysvetliť, že teplo mu vrátil mesačný piesok (na chvíľu); finále podľa kapitoly 3.
- [ ] \`hub.js\`: na mape pri Dome 1–2 ikonka chlapca, od Domu 3 kostlivca (voliteľné).
