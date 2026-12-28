# Grokova PRIORITA 25, zvyšok -> img/male.webp (SPR.drob): pokst (stojan s pohrabáčom 12, mierka Tora 1:1), mech (mechanizmus otcových hodín 16)
import sys,json,re
sys.path.insert(0,'/home/user/lumi2-assets/hra/nastroje')
exec(open('/home/user/lumi2-assets/hra/nastroje/p24-atlas.py').read().split("src=open(G+'js/dom1n.js').read()")[0])
src=open(G+'js/dom1n.js').read()
exec("def old"+open('/home/user/lumi2-assets/hra/nastroje/p24-atlas.py').read().split("def old")[1].split("TS=344/424")[0])
TS=344/424*.5
D={'drob':old('drob',('pokst','mech')),'tikm':old('tikm'),'tik22':old('tik22')}
D['drob']+=frames('dom1/sheet-pohrabac-paka.png','pokst',12,12,TS)+frames('dom1/sheet-otcove-hodiny-mechanizmus.png','mech',16,8,.5)
R=pack(D,G+'img/male.webp',2048)
for name,fr in R.items():
    m=re.search(r"(SPR\."+name+r"=\{img:'[^']*',s:[0-9.]+,fr:)(\{.*?\})\}",src)
    src=src[:m.start(2)]+json.dumps(fr,separators=(',',':'))+src[m.end(2):]
open(G+'js/dom1n.js','w').write(src)
