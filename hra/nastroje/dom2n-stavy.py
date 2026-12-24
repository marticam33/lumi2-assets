# Dom 2: zmenené stavy vecí (prázdne hniezdo, otvorená brána, deka v búde) a veci do ruky (deka, mäta) vystrihnuté z maľby.
# python3 dom2n-stavy.py rez.png stavy.png vystup.webp → JSON {meno:[x,y,w,h, svet x, svet y]}
import sys,json
from PIL import Image,ImageDraw,ImageFilter
a=Image.open(sys.argv[1]).convert('RGB');s=Image.open(sys.argv[2]).convert('RGB')
def box(im,b,f):
    m=Image.new('L',(b[2]-b[0],b[3]-b[1]),0);ImageDraw.Draw(m).rectangle((f,f,m.width-f-1,m.height-f-1),fill=255)
    c=im.crop(b).convert('RGBA');c.putalpha(m.filter(ImageFilter.GaussianBlur(f/2)));return c,b
def poly(im,p,f,k=1):
    xs=[q[0] for q in p];ys=[q[1] for q in p];b=(min(xs)-6,min(ys)-6,max(xs)+6,max(ys)+6)
    m=Image.new('L',(b[2]-b[0],b[3]-b[1]),0);ImageDraw.Draw(m).polygon([(x-b[0],y-b[1]) for x,y in p],fill=255)
    c=im.crop(b).convert('RGBA');c.putalpha(m.filter(ImageFilter.GaussianBlur(f)));return (c.resize((round(c.width*k),round(c.height*k)),Image.LANCZOS),b)
P={'hniezdo':box(s,(2480,1740,3080,2020),24),'brana':box(s,(2950,1080,3270,1590),16),'buda':poly(s,[(2590,1440),(2592,1395),(2620,1375),(2690,1378),(2722,1400),(2745,1450),(2740,1482),(2612,1482)],3),
 'deka':poly(a,[(2610,1862),(2738,1812),(2766,1808),(2905,1850),(2962,1872),(2935,1892),(2845,1932),(2795,1974),(2770,1965),(2700,1930),(2640,1880)],1.5,.5),
 'mata':poly(a,[(3040,566),(3048,566),(3052,600),(3066,640),(3075,690),(3062,722),(3040,732),(3012,712),(3004,680),(3014,640),(3032,600)],1.5,.8)}
W=930;x=y=h=0;o={};pos=[]
for k,(c,b) in P.items():
    if x+c.width>W:x=0;y+=h+2;h=0
    pos.append((c,x,y));o[k]=[x,y,c.width,c.height,b[0],b[1]];x+=c.width+2;h=max(h,c.height)
A=Image.new('RGBA',(W,y+h))
for c,x,y in pos:A.paste(c,(x,y))
A.save(sys.argv[3],quality=88,method=6);print(json.dumps(o))
