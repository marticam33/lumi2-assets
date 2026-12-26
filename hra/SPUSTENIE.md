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
