import re
R='/home/user/lumi2-assets/hra/';o=open(R+'js/dom2n.js').read().split('\n');d=open('/tmp/g/d1.js').read().split('\n');n=lambda f:open('/home/user/w/l/'+f).read()
def find(p,s=0):return next(i for i in range(s,len(o)) if o[i].startswith(p))
def rng(a,b):return '\n'.join(o[find(a):find(b)])+'\n'
head='\n'.join(o[4:find('const W=3840')])
i=head.index('for(const k of [\'dom\'');j=head.index('const ok=i=>')
head=head[:i]+"for(const k of ['teplo','mraz'])im(k,'img/dom2l/'+k+'.webp');im('veci','img/dom2n/veci.webp');im('pani','img/dom2n/pani.webp');im('zivot','img/dom1n/zivot.webp');im('ulomok','img/efekty/ulomok.webp');im('ulik','img/efekty/ulomok-ikona.webp');im('lampa6','img/dom2l/lampa.webp');im('pec','img/dom2l/pec.webp');\n"+head[j:]
# Tik v Dome 2 nie je
head=re.sub(r"SPR\.tik2[12]=\{.*?\}\};?","",head);head=re.sub(r"SPR\.drob=\{.*?\}\}(?=\})","",head)
head=head.replace("['boy','tor21','tor22','kost','premena','burka']","['boy','tor21','tor22']").replace('?v=2501b','?v=2612o')
out="""// LUMI 2 – Dom 2: dom lekárnika a skleník (Grokov prierez PRIORITA 30, časť A)
// Dve maľby tej istej scény: zamrznutá a teplá. Päť lámp rozohreje okolie, veľká pec v pivnici nakoniec roztopí celý dom.
// Šesť úlomkov Mesiaca, skrýše a návštevy Mrazivej panej. Búrka a úlohy pribudnú neskôr.
(()=>{
"""+head+'\n'+n('new.js')
keys=rng('const keys={}','const S={t:0')
keys=re.sub(r"if\(e\.code==='KeyZ'.*?return\}","",keys)
keys=re.sub(r"cv\.addEventListener\('pointerdown'.*?\n.*?\n","cv.addEventListener('pointerdown',()=>{audio();if(MOB)goFull()});\n",keys)
keys=re.sub(r"const MUS_CALM.*\n","const MUS_CALM='hudba-dom1n-temna-b',MUS_CHASE='hudba-dom1n-nahanacka2';\n",keys)
keys=keys.replace('let AC=null,started','let started')
out+=keys+n('new2.js')
out+="const VE={lampa:[668,962,66,112],cencul:[623,962,41,120],lad:[404,962,215,190],hv0:[1136,962,80,80],hv1:[1220,962,80,80],hv2:[1304,962,80,80],hv3:[1388,962,80,80]};\n"+'\n'.join(o[find('function vec('):find('const ITEMS')])+'\n'
out+=rng('function playAct','const DVIHA')+n('new3.js')+n('lights.js')
m=next(i for i,l in enumerate(d) if l.startswith('const FMOON'));e=next(i for i in range(m,len(d)) if d[i].startswith('  if(fmTex())'))
moon='\n'.join(d[m:e+1]).replace('img/dom1n/mesiac','img/menu/mesiac');moon=re.sub(r'x:540,y:232,r:110','x:400,y:300,r:140',moon)
out+=rng('function lightAt','function drawTor(').rstrip('\n')+'\n'
out+="""function drawTor(x,y,face){const p=S.p,key=boyKey(p),sw=p.mv?Math.sin(p.wd/88*Math.PI)*.22:Math.sin(S.t*1.6)*.05;
  if(p.mode==='lad'){litSprite('boy',key,x,y,false,TORK);drawLamp(x+30,y-92,.12,.85);return}
  litSprite('boy',key,x,y,face<0,TORK);drawLamp(x+face*26,y-84,-face*sw)}
"""+'\n'.join([o[find('function linkAt')]])+'\n'
out+='let PUF=null;\n'+rng('function updFog','// ===== smrť').split('\n')[0]+'}\n'
out+='\n'.join(o[find('const VS='):find('// ===== smrť')])+'\n// Mesiac z úvodného filmu ako otáčajúca sa guľa (rovnaký kód ako v Dome 1)\n'+moon+'\n'+n('tunel.js')+n('pani.js')+n('vitraz.js')+n('para.js')+n('video.js')+n('film.js')+rng('function snow(','let PUF')+rng('// ===== smrť: Tor','// ===== záver')+n('new4.js')
out=re.sub(r"function caught\(\).*\nfunction respawn.*\n",lambda m:n('smrt.js'),out)
def V(a,b):
    global out
    assert out.count(a)==1,(a,out.count(a));out=out.replace(a,b)
V("function drawPani(){if(P.a<=0)return;","function drawPani(){drawHmla(false);if(P.a<=0){drawHmla(true);return}drawViry(true);")
V("if(Math.random()<.14)S.fog.push({x:P.x-P.dir*(Math.random()*90-20),y:FY(P.f)-6-Math.random()*30,vx:-P.dir*(10+P.v*.15),vy:-5-Math.random()*9,r:18+Math.random()*24,t:0,l:1})","drawViry(false);drawHmla(true)")
V("y=FY(P.f)+10+Math.sin(t*1.7)*3","y=FY(P.f)+6+Math.sin(t*1.3)*7")
open(R+'js/dom2l.js','w').write(out)
h=open(R+'dom2n.html').read().replace('dom2n.js','dom2l.js').replace('2501b','2612o').replace('{done(){}}','{done(){},go(){location.reload()}}')
h=re.sub(r'content="Skúšobná verzia[^"]*"','content="Skúšobná verzia druhého domu detskej hry LUMI 2, dom lekárnika so skleníkom. Chlapec Tor prechádza zamrznutým domom, rozsvecuje päť starých lámp a veľkú pec v pivnici a dom sa po izbách rozmrazuje. Tmavá rozprávka z boku, ovládanie šípkami alebo dotykom."',h)
open(R+'dom2l.html','w').write(h)
