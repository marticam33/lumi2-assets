# Hmlový pes (Dom 2): rozreže maľbu dom2/dom2n-pes-elevenlabs.png na trup, hlavu a štyri nohy → img/dom2n/pes.webp + súradnice
# použitie: python3 dom2n-pes.py zdroj.png vystup.webp   (vypíše JSON {časť:[x,y,w,h,ox,oy]}; ox,oy = poloha v maľbe 1360×768)
import sys,json
from PIL import Image,ImageDraw,ImageFilter,ImageChops
src=Image.open(sys.argv[1]).convert('RGBA').resize((1360,768),Image.LANCZOS)
P={
 'zd':[(385,380),(530,405),(530,500),(478,560),(475,605),(505,640),(556,668),(562,684),(440,686),(420,620),(368,558),(398,520),(395,440)],
 'pd':[(770,440),(890,450),(908,530),(948,618),(1000,643),(1050,658),(1076,692),(935,700),(930,672),(878,640),(868,590),(815,540)],
 'trup':[(172,425),(238,280),(325,192),(400,140),(540,118),(640,84),(720,64),(800,42),(885,70),(945,108),(1045,158),(1055,200),(1088,214),(1090,235),(1000,260),(995,330),(975,440),(972,500),(975,582),(945,582),(925,500),(880,488),(760,490),(640,474),(600,458),(540,430),(400,400),(372,480),(300,500),(235,440),(200,400)],
 'zb':[(236,330),(400,320),(398,420),(362,500),(255,560),(214,602),(246,655),(246,698),(143,698),(143,650),(172,560),(172,510),(238,440)],
 'pb':[(596,350),(725,360),(752,450),(728,520),(742,600),(782,650),(835,655),(862,695),(858,714),(710,714),(692,650),(664,600),(658,520),(606,420)],
 'hlava':[(1040,200),(1090,225),(1150,255),(1178,288),(1240,286),(1297,386),(1216,362),(1214,450),(1198,520),(1203,592),(1168,634),(1100,622),(1048,552),(1036,522),(966,470),(968,440),(990,330),(984,240)]}
S=.75;out={};im={}
for k,p in P.items():
    m=Image.new('L',src.size,0);ImageDraw.Draw(m).polygon(p,fill=255);m=m.filter(ImageFilter.GaussianBlur(4 if k!='hlava' else 3))
    q=src.copy();q.putalpha(ImageChops.multiply(src.getchannel('A'),m));b=q.getchannel('A').getbbox();q=q.crop(b)
    im[k]=(q.resize((round(q.width*S),round(q.height*S)),Image.LANCZOS),b)
W=1020;x=y=h=0;pos={}
for k,(q,b) in sorted(im.items(),key=lambda t:-t[1][0].height):
    if x+q.width>W:x=0;y+=h+2;h=0
    pos[k]=(x,y);x+=q.width+2;h=max(h,q.height)
A=Image.new('RGBA',(W,y+h))
for k,(q,b) in im.items():A.paste(q,pos[k]);out[k]=[*pos[k],q.width,q.height,b[0],b[1]]
A.save(sys.argv[2],quality=88,method=6);print(json.dumps(out))
