# Cormorant kreslí mäkčene vysoko a úzko: znížiť a rozšíriť ich, ť má mať mäkčeň vpravo pri vrchole
from fontTools.ttLib import TTFont
import shutil
for w in ['600-normal','500-italic']:
    p=f'/tmp/font/latin-ext-{w}.woff2'
    if not __import__('os').path.exists(p+'.o'): shutil.copy(p,p+'.o')
    f=TTFont(p+'.o');c=f.getBestCmap();G=f['glyf']
    for ch in 'ščť':
        g=G[c[ord(ch)]];co,e,fl=g.getCoordinates(G);s=0;out=list(co)
        for k in e:
            pts=co[s:k+1];ys=[y for _,y in pts];xs=[x for x,_ in pts];print(w,ch,min(xs),max(xs),min(ys),max(ys))
            if min(ys)>430:
                cx=(min(xs)+max(xs))/2;y0=min(ys)
                for i in range(s,k+1):
                    x,y=co[i]
                    out[i]=(round(x+(38 if w[0]=='6' else 30)),round(y-55)) if ch=='ť' else (round(cx+(x-cx)*1.35+(-14 if 'it' in w else 0)),round(y0-(28 if 'it' in w else 20)+(y-y0)*.78))
            s=k+1
        from fontTools.ttLib.tables._g_l_y_f import GlyphCoordinates
        g.coordinates=GlyphCoordinates(out);g.recalcBounds(G)
        a,l=f['hmtx'][c[ord(ch)]];f['hmtx'][c[ord(ch)]]=(a+(30 if ch=='ť' else 0),g.xMin)
    if 'GPOS' in f: pass
    for r in f['name'].names: r.string='Koniec'
    f.flavor='woff2';f.save(p)
