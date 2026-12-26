const W=3840,H=2160;
// ===== podlahy: čiara chôdze v POPREDÍ podlahy, súradnice odmerané z Grokovho prierezu =====
const FL=[{n:'pivnica',y:2060,x0:930,x1:3020},{n:'prízemie',y:1556,x0:900,x1:3080},{n:'poschodie',y:1020,x0:880,x1:2960},{n:'skleník',y:476,x0:880,x1:2940}];
const FY=(f,x)=>FL[f].y;
const LINKS=[{k:'lad',a:{f:2,x:972},b:{f:3,x:1030}}]; // namaľovaný šikmý rebrík do skleníka
const TORK=1.22;
const ST={dole:1990,hore:1700},TR={x:1935,stoj:2112}; // schody v hale, poklop v podlahe
