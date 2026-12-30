#!/usr/bin/env python3
"""Tieň ako dym bez tváre (schválené martim 30. 12. 13:17, v hre od 2615s). Mení 2615r: tien.webp, dom1n.js, dom2l.js, jazyk.js.
Použitie: tien-dym.py <priečinok hra> <zdroj tien-dym.png>"""
import sys,re
import numpy as np,cv2
from PIL import Image,ImageDraw,ImageFilter,ImageChops
R=sys.argv[1]+'/';T=Image.open(sys.argv[2]).convert('RGBA');A=np.array(T)
_,L,S,_=cv2.connectedComponentsWithStats(cv2.dilate((A[...,3]>25).astype('uint8'),np.ones((15,15))))
b=sorted([i for i in range(1,len(S)) if S[i][4]>2000],key=lambda i:(S[i][1]>900,S[i][0]))
only=lambda i:Image.fromarray(np.where((L==i)[...,None],A,0).astype('uint8'))
# Ela ako normálne dievča: preč modrý nádych a žiara, teplá pleť, krémová košeľa
t1=np.array(only(b[0])).astype(float);m=Image.new('L',T.size,0);ImageDraw.Draw(m).ellipse((570,350,890,722),fill=255);m=np.asarray(m.filter(ImageFilter.GaussianBlur(8)))/255.
lu=t1[...,:3]@[.3,.59,.11];w=m*np.clip((lu-38)/50,0,1)
hsvblue=np.clip((t1[...,2]-t1[...,0])/60,0,1);dark=1-.55*hsvblue*np.clip((150-lu)/110,0,1)
Y,X=np.mgrid[0:T.height,0:T.width];ple=((X-722)/62)**2+((Y-425)/52)**2<1.25;ple|=(X>585)&(X<650)&(Y>430)&(Y<480);ple|=(X>645)&(X<705)&(Y>652)&(Y<712)
k=np.where(ple[...,None],[1.06,.86,.66],[1.02,.95,.78]);t1[...,:3]=t1[...,:3]*(1-w[...,None])+np.clip(t1[...,:3]*k*dark[...,None],0,255)*w[...,None]
t1=Image.fromarray(t1.clip(0,255).astype('uint8'))
t2=np.array(only(b[1]));v=(t2[...,:3].max(2)>95)&(X>1300)&(X<1640)&(Y>360)&(Y<740);t2[...,3]=(t2[...,3]*(1-cv2.GaussianBlur(cv2.dilate(v.astype('float32'),np.ones((9,9))),(0,0),4))).astype('uint8');t2=Image.fromarray(t2);h=Image.new('L',T.size,255);ImageDraw.Draw(h).ellipse((1320,372,1612,720),fill=0);t2.putalpha(ImageChops.multiply(t2.getchannel('A'),h.filter(ImageFilter.GaussianBlur(14))))
D=1000;C1=(20,8);C2=(C1[0]+740,C1[1]+8)   # rovnaká kotva Ely v oboch podobách
crop=lambda im,c,s:im.crop((c[0],c[1],c[0]+D,c[1]+D)).resize(s,Image.LANCZOS)
dy=T.crop((640,60,860,280));q=Image.new('L',(220,220),0);ImageDraw.Draw(q).ellipse((34,34,186,186),fill=255);dy.putalpha(ImageChops.multiply(dy.getchannel('A'),q.filter(ImageFilter.GaussianBlur(18))))
at=Image.open(R+'img/spolu/tien.webp').convert('RGBA');at.paste((0,0,0,0),(0,0,1052,529))
at.paste(crop(t1,C1,(526,528)),(0,0));at.paste(crop(t2,C2,(521,519)),(530,0))
at.paste((0,0,0,0),(90,650,334,761));at.paste(dy.resize((110,110),Image.LANCZOS),(156,650))
s2=np.array(only(b[4])).astype(float);s2[...,:3]*=[.7,.6,.5];s2=Image.fromarray(s2.astype('uint8'));s2=s2.crop(s2.getbbox()).resize((303,100),Image.LANCZOS);at.paste((0,0,0,0),(521,530,824,631));at.paste(s2,(521,530))
# zrkadlo Domu 1: Ela v dyme a prázdne sklo priamo z Grokovho záberu, aby hra sedela s filmom
Z=sys.argv[2].rsplit('/',1)[0]+'/';e=Image.open(Z+'zrk-ela.png').convert('RGBA');y,x=np.mgrid[0:620,0:440];d=np.sqrt(((x-214)/205.)**2+((y-250)/290.)**2);al=np.clip((1-d)/.25,0,1);e.putalpha(Image.fromarray((al*al*(3-2*al)*255).astype('uint8')))
at.paste(e.crop((0,0,440,560)).resize((149,190),Image.LANCZOS),(560,650));at.paste(Image.open(Z+'zrk-prazdne.png').convert('RGBA').crop((40,30,390,620)).resize((112,189),Image.LANCZOS),(720,651))
at.save(R+'img/spolu/tien.webp',quality=90,method=6)
def ed(f,*p):
    s=open(R+'js/'+f).read()
    for a,c in p:assert s.count(a)==1,(f,s.count(a),a[:60]);s=s.replace(a,c)
    open(R+'js/'+f,'w').write(s)
ed('dom1n.js',("'img/spolu/tien.webp'+V","'img/spolu/tien.webp?n=2615s'"),
 ("dlan:[340,650,170,190]","dlan:[340,650,170,190],zrk:[560,650,149,190],sklo:[721,652,110,187]"),
 ("h=lerp(128,44,e),x=lerp(1128,1158,e)+Math.sin(C.t*2.4)*2,y=lerp(356,322,e)","h=lerp(94,24,e),x=lerp(1166,1168,e)+Math.sin(C.t*2.4)*1.5,y=lerp(346,318,e)"),
 ("g.fillRect(1100,190,132,270);\n","g.fillRect(1100,190,132,270);g.globalAlpha=a;tienKus('sklo',1166,356,90,153);\n"),
 ("tienKus('tien1',x,y,h,h);g.globalAlpha=a*m;tienKus('tien2',x,y,h,h);","g.translate(x,y);g.rotate((m-.5)*.07);tienKus('zrk',0,0,h*.784*(1+.03*m),h);"))
# veta po polnoci sa nesmie prekrývať s nápisom Polnoc
ed('dom1n.js',('y0=low&&!inRoom?92:','y0=low&&!inRoom||S.camF&&S.camF.tien?92:'))
# film 1 s Grokovým záberom, film 2 s dymom: nové adresy, nová veta
ed('dom1n.js',("'video/dom1-film.webm')+V","'video/dom1-film.webm')+'?v=2615s'"),('[37.7,"Prešla na druhú stranu…"]','[37.35,"Čierny tieň ju ťahal preč…"]'))
ed('jazyk.js',("['Prešla na druhú stranu…','She went through to the other side…','Sie ist auf die andere Seite gegangen…']","['Čierny tieň ju ťahal preč…','A black shadow was dragging her away…','Ein schwarzer Schatten zog sie fort…']"),("'j=2615q'","'j=2615s'"))
ed('dom2l.js',("'.webm')+'?v=2615q'","'.webm')+'?v=2615s'"))
STARA='Fifo mu odtrhol kus plášťa! Bránil Elu.';NOVA='Fifo z neho vyhryzol kus dymu! Bránil Elu.'
ed('dom2l.js',('tien.webp?n=2615q','tien.webp?n=2615s'),(STARA,NOVA),('PLX=2590','PLX=2626'),("kus('plast',PLX,468,92,42)","g.globalCompositeOperation='lighter';svetlo(PLX,462,44,'110,140,255',.4+.08*Math.sin(t*1.9));g.globalCompositeOperation='source-over';for(let i=0;i<3;i++){g.globalAlpha=.8-.2*i;kus('plast',PLX+(i-1)*13+Math.sin(t*1.3+i*2)*3,462-i%2*9-Math.sin(t*1.7+i)*2,104-i*16,50-i*8)}"))
ed('jazyk.js',("['Fifo mu odtrhol kus plášťa! Bránil Elu.','Fifo tore off a piece of its cloak! He was protecting Ela.','Fifo hat ihm ein Stück vom Umhang abgerissen! Er hat Ela beschützt.'",
 "['"+NOVA+"','Fifo bit off a piece of its smoke! He was protecting Ela.','Fifo hat ihm ein Stück Rauch abgebissen! Er hat Ela beschützt.'"))
