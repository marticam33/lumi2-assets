# LUMI 2: ako spustiť hru

Priečinok `hra/` obsahuje celú živú hru (Dom 1 aj Dom 2). Verzia je v `index.html` pri `hub.js?v=`.

```
cd hra
python3 -m http.server 8000
```

- Celá hra: http://localhost:8000/
- Dom 1: http://localhost:8000/#dom1
- Dom 2: http://localhost:8000/#dom2

Po prepnutí `#dom…` v adrese stránku načítaj znova. Priečinok `nastroje/` a súbory `dom2l.html`, `dom2n.html` a `index.orig.html` hra nepoužíva.

Dom 2 sa skladá zo zdrojov v `nastroje/dom2l-zdroj/`, súbor `js/dom2l.js` sa ručne neupravuje.

## Malé súbory v balíkoch

Malé obrázky Domov 3 až 10 a krátke zvuky sú zlúčené v `img/balik/` a `snd/balik-*.mp3`, aby hra neprekročila 512 súborov. Pôvodné súbory sú v `odlozene/`. Zoznam je v `nastroje/balik.json`, balíky vyrobí `python3 nastroje/balik.py`.
