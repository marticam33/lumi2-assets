import re
R='/home/user/lumi2-assets/hra/';o=open(R+'js/dom2n.js').read().split('\n');d=open('/tmp/g/d1.js').read().split('\n');n=lambda f:open('/home/user/w/l/'+f).read()
def find(p,s=0):return next(i for i in range(s,len(o)) if o[i].startswith(p))
def rng(a,b):return '\n'.join(o[find(a):find(b)])+'\n'
head='\n'.join(o[4:find('const W=3840')])
i=head.index('for(const k of [\'dom\'');j=head.index('const ok=i=>')
head=head[:i]+"for(const k of ['teplo','mraz'])im(k,'img/dom2l/'+k+'.webp?n=2615c');im('veci','img/dom2n/veci.webp');im('zivot','img/dom1n/zivot.webp');im('ulomok','img/efekty/ulomok.webp');im('ulik','img/efekty/ulomok-ikona.webp');im('lampa6','img/dom2l/lampa.webp');im('pec','img/dom2l/pec.webp');\n"+head[j:]
# Tik v Dome 2 nie je
head=re.sub(r"SPR\.tik2[12]=\{.*?\}\};?","",head);head=re.sub(r"SPR\.drob=\{.*?\}\}(?=\})","",head)
head=head.replace("img/tor21.webp?v=2302p","img/dom2l/tor21.webp?v=2613h").replace("img/tor22.webp?v=2302y","img/dom2l/tor22.webp?v=2613h") # Dom 1 si vlastné atlasy skladá inak, Dom 2 má svoje kópie
head=head.replace("['boy','tor21','tor22','kost','premena','burka']","['boy','tor21','tor22']").replace('?v=2501b','?v=2613h')
out="""// LUMI 2 – Dom 2: dom lekárnika a skleník (Grokov prierez PRIORITA 30, časť A)
// Dve maľby tej istej scény: zamrznutá a teplá. Päť lámp rozohreje okolie, veľká pec v pivnici nakoniec roztopí celý dom.
// Šesť úlomkov Mesiaca, skrýše a návštevy Mrazivej panej. Fifo, pes zamrznutý v skleníku, sa zobudí po rozkúrení pece.
(()=>{
"""+head+'\n'+n('new.js')
keys=rng('const keys={}','const S={t:0')
keys=re.sub(r"if\(e\.code==='KeyZ'.*?return\}","",keys)
keys=re.sub(r"cv\.addEventListener\('pointerdown'.*?\n.*?\n","cv.addEventListener('pointerdown',()=>{audio();if(MOB)goFull()});\n",keys)
keys=re.sub(r"const MUS_CALM.*\n","const MUS_CALM='hudba-dom2-sneh',MUS_CHASE='hudba-dom2-pani';\n",keys)
keys=keys.replace('let AC=null,started','let started')
assert 'if(k){kd(k);' in keys;keys=keys.replace('if(k){kd(k);',"if(k){if(e.code==='Space'&&!keys.U)pressed.J=true;kd(k);",1) # medzerník je vždy len skok
out+=keys+n('new2.js')
out+="const VE={lampa:[668,962,66,112],cencul:[623,962,41,120],lad:[404,962,215,190],hv0:[1136,962,80,80],hv1:[1220,962,80,80],hv2:[1304,962,80,80],hv3:[1388,962,80,80]};\n"+'\n'.join(o[find('function vec('):find('const ITEMS')])+'\n'
out+=rng('function playAct','const DVIHA')+n('new3.js')+n('lights.js')
m=next(i for i,l in enumerate(d) if l.startswith('const FMOON'));e=next(i for i in range(m,len(d)) if d[i].startswith('  if(fmTex())'))
moon='\n'.join(d[m:e+1]).replace('img/dom1n/mesiac','img/menu/mesiac');moon=re.sub(r'x:540,y:232,r:110','x:400,y:300,r:140',moon)
out+=rng('function lightAt','function drawTor(').rstrip('\n')+'\n'
out+='\n'+'\n'.join([o[find('function linkAt')]])+'\n'
smrt=rng('// ===== smrť: Tor','// ===== záver');smrt=re.sub(r"function drawDeath\(\)[\s\S]*?stars\(x,y,t-T0\)\}\n",'',smrt).replace("pose('utoci')","pose('chyti');P.cx=P.x")
out+='let PUF=null;\n'+rng('function updFog','// ===== smrť').split('\n')[0]+'}\n'
out+='\n'.join(o[find('const VS='):find('// ===== smrť')])+'\n// Mesiac z úvodného filmu ako otáčajúca sa guľa (rovnaký kód ako v Dome 1)\n'+moon+'\n'+n('tunel.js')+n('pohyby-data.js')+n('pohyby2-data.js')+n('pohyby.js')+n('kyv.js')+n('pani.js')+n('veci-data.js')+n('ulohy.js')+n('vitraz.js')+n('skumavky.js')+n('para.js')+n('burka.js')+n('nastrahy.js')+n('video.js')+n('film.js')+n('rychlo.js')+o[find('function snow(')]+'\n'+smrt+n('postup.js')+n('new4.js')
out=re.sub(r"function caught\(\).*\nfunction respawn.*\n",lambda m:n('smrt.js'),out)
def V(a,b):
    global out
    assert out.count(a)==1,(a,out.count(a));out=out.replace(a,b)
V("  const L=lightAt(x,y-80);tg.globalCompositeOperation='source-atop';","  tonuj(x,y)}\n// farba svetla v izbe, námraza a zlatenie na postave\nfunction tonuj(x,y){const ox=300,oy=580,L=lightAt(x,y-80);tg.globalCompositeOperation='source-atop';")
V("function drawLamp(x,y,rot,k=1){","function drawLamp(x,y,rot,k=1,bez=0){");V("vec('lampa',0,0,46*k,{ay:0});g.filter","if(!bez)vec('lampa',0,0,46*k,{ay:0});g.filter")
V('st.push({d:q.d,on:q.on,end:q.end,f:','st.push({d:q.d,o:q.o,on:q.on,end:q.end,f:');V('return {k:q.ks[i],x:X,y,sc:1,fl}','return {k:q.ks[i],x:X,y,sc:1,fl:q.o?!fl:fl}')
V('const s=a.steps[a.i];a.t+=dt;','const s=a.steps[a.i];a.t+=a.pribeh?dt:dt*TCIN;')
# po smrti: Tor sa poskladá z hviezdičiek a až potom jemne bliká, kým má ochranu
V("g.save();if(S.safeT>0)g.globalAlpha=.55+.45*Math.abs(Math.sin(S.t*10));actor(p,c);g.restore()}","g.save();if(S.flash>0)g.globalAlpha=ease(clamp(1.25-S.flash/.56,0,1));else if(S.safeT>0)g.globalAlpha=.8+.2*Math.cos((5-S.safeT)*7);actor(p,c);g.restore();if(S.safeT>0&&S.safeT>4)stars(p.x,p.y+4,1.15*S.flash/.7+.35*(S.safeT-4))}")
open(R+'js/dom2l.js','w').write(out)
h=open(R+'dom2n.html').read().replace('dom2n.js','dom2l.js').replace('2501b','2613h').replace('{done(){}}','{done(){},go(){location.reload()}}')
h=h.replace('<script src="js/atlas.js','<script src="js/balik.js?v=2613q"></script>\n<script src="js/atlas.js')
h=re.sub(r'content="Skúšobná verzia[^"]*"','content="Skúšobná verzia druhého domu detskej hry LUMI 2, dom lekárnika so skleníkom. Chlapec Tor prechádza zamrznutým domom, rozsvecuje päť starých lámp a veľkú pec v pivnici a dom sa po izbách rozmrazuje. Tmavá rozprávka z boku, ovládanie šípkami alebo dotykom."',h)
open(R+'dom2l.html','w').write(h)
