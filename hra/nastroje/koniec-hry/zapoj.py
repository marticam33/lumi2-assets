import re,base64,sys
R=sys.argv[1]
b=lambda f:base64.b64encode(open('/tmp/font/'+f,'rb').read()).decode()
F=''.join(f"@font-face{{font-family:'Koniec Cormorant';font-style:{st};font-weight:{w};src:url(data:font/woff2;base64,{b(s+'-'+str(w)+'-'+st+'.woff2')}) format('woff2');unicode-range:{u}}}\n" for w,st in ((600,'normal'),(500,'italic')) for s,u in (('latin','U+0-FF'),('latin-ext','U+100-17F')))
css="""/* koniec hry (marti 27. 12. 22:42): jedna scéna 16:9, --u je jeden bod návrhu 1920 × 1080. Písmo Cormorant Garamond (OFL) len so znakmi tejto obrazovky */
"""+F+""".koniec{position:fixed;inset:0;z-index:8;container-type:size;display:grid;place-items:center;overflow:hidden;background:#03060f;animation:zjav .9s both}
.koniec .scena{--u:calc(min(100cqw,177.778cqh)/1920);--v:var(--u);position:relative;width:calc(1920*var(--u));height:calc(1080*var(--u))}
.koniec .scena>*{position:absolute;margin:0}
.koniec .poz{inset:0;width:100%;height:100%;background:url(img/menu/koniec.webp) center/100% 100%}
@media (min-aspect-ratio:1781/1000){.koniec .poz{-webkit-mask:linear-gradient(90deg,#0000,#000 13%,#000 87%,#0000);mask:linear-gradient(90deg,#0000,#000 13%,#000 87%,#0000)}}
@media (max-aspect-ratio:1774/1000){.koniec .poz{-webkit-mask:linear-gradient(#0000,#000 14%,#000 86%,#0000);mask:linear-gradient(#0000,#000 14%,#000 86%,#0000)}}
.koniec .ziara{left:50%;top:30.2%;width:calc(620*var(--u));height:calc(620*var(--u));transform:translate(-50%,-50%);background:radial-gradient(circle,#6f98ea70 0 34%,#5f8be63d 44%,#3a62b81c 58%,#0000 70%);-webkit-mask:linear-gradient(#0000 4%,#000 24%);mask:linear-gradient(#0000 4%,#000 24%);animation:zjav 1.6s 1.5s both,dych 6s 3.1s ease-in-out infinite alternate}
.koniec .luna{background:none;left:50%;top:30.2%;width:calc(350*var(--u));height:calc(350*var(--u));transform:translate(-50%,-50%);animation:zjav 1.3s 1.5s both}
.koniec i{width:calc(146*var(--u));height:calc(149.4*var(--u));top:calc(505*var(--u));transform:translateX(-50%)}
.koniec i:before{content:'';position:absolute;left:-4%;right:20%;bottom:-6%;height:13%;background:radial-gradient(closest-side,#000d 25%,#0007 60%,#0000)}
.koniec i:after{content:'';position:absolute;inset:0;background:url(img/menu/koniec-sviecka.webp) 100% 0/200% 100%}
.koniec i.posl:after{animation:dohor 1.7s steps(1) both}
.koniec .dym{background:none;left:calc(640*var(--u));top:calc(370*var(--u));width:calc(640*var(--u));height:calc(180*var(--u));pointer-events:none}
.koniec h1,.koniec p{left:0;right:0;text-align:center;white-space:nowrap;transform:translateY(-50%)}
.koniec h1{top:72.7%;font:600 calc(100*var(--u))/1.3 'Koniec Cormorant','EB Garamond',Georgia,serif;letter-spacing:.035em;background:linear-gradient(#f8e2a6 22%,#dcb468 48%,#b98d44 64%,#d9b36c 82%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 calc(3*var(--u)) calc(3*var(--u)) #000a);animation:zjav .8s 2s both}
.koniec .linka{left:50%;top:79.8%;width:calc(680*var(--u));height:calc(40*var(--u));transform:translate(-50%,-50%);animation:zjav .8s 2.1s both}
.koniec p{top:83.6%;color:#efe4cb;font:italic 500 calc(37*var(--v))/1.3 'Koniec Cormorant','EB Garamond',Georgia,serif;letter-spacing:.02em;animation:zjav .8s 2.2s both}
.koniec .volby{left:0;right:0;top:90.7%;transform:translateY(-50%);display:flex;justify-content:center;gap:calc(24*var(--v));animation:zjav .6s 2.6s both}
.koniec button{position:relative;isolation:isolate;width:calc(292*var(--v));height:max(calc(66*var(--v)),44px);padding:0;border:0;background:none;color:#f1e3c4;font:600 calc(35*var(--v))/1 'Koniec Cormorant','EB Garamond',Georgia,serif;letter-spacing:.03em;cursor:pointer;outline:0;touch-action:manipulation}
.koniec button svg{position:absolute;z-index:-1;left:0;top:50%;width:100%;height:calc(66*var(--v));transform:translateY(-50%);overflow:visible;filter:drop-shadow(0 calc(4*var(--v)) calc(6*var(--v)) #000a);transition:filter .2s}
.koniec button:hover svg,.koniec button:focus-visible svg{filter:brightness(1.18) drop-shadow(0 0 calc(12*var(--v)) #e6b65c88)}
.koniec .ano{color:#1c1408}
@media (max-height:480px){.koniec .scena{--v:calc(var(--u)*1.22)}}
@media (max-aspect-ratio:1/1){.koniec .scena{--v:calc(var(--u)*2.1)}.koniec p{top:86%}.koniec .volby{top:100%}}
@keyframes dych{to{opacity:.72}}
@media (prefers-reduced-motion:reduce){.koniec .ziara{animation:none}}
"""
p=R+'/index.html';s=open(p).read()
i=s.index('.koniec{position:fixed' if '/* koniec hry (marti' not in s else '/* koniec hry (marti');j=s.index('@keyframes zjav')
s=s[:i]+css+s[j:]
open(p,'w').write(s)
js=r"""function koniecHry(n){if(document.querySelector('.koniec'))return;store.set('lumi2.odznova','dom'+n);
  const el=(t,c,x)=>{const e=document.createElement(t);e.className=c;if(x)e.textContent=x;return e},o=el('div','koniec'),q=el('div','scena'),m=el('canvas','luna'),d=el('canvas','dym'),b=el('div','volby');
  const kos=(x,y,a,b)=>`M${x} ${y-b}L${x+a} ${y}L${x} ${y+b}L${x-a} ${y}Z`,TV='M13 0H279L284 5L292 33L284 61L279 66H13L8 61L0 33L8 5Z',TV2='M15.500 5.500H276.500L280 9L286.500 33L280 57L276.500 60.500H15.500L12 57L5.500 33L12 9Z';
  const tl=(t,ano)=>{const e=el('button',ano?'ano':'',t);e.insertAdjacentHTML('afterbegin',`<svg viewBox="0 0 292 66" aria-hidden="true"><defs><linearGradient id="kg${+ano}" x2="0" y2="1">${ano?'<stop stop-color="#e2bd74"/><stop offset=".5" stop-color="#c79c50"/><stop offset="1" stop-color="#94702f"/>':'<stop stop-color="#1d2740"/><stop offset="1" stop-color="#0b1122"/>'}</linearGradient></defs><path d="${TV}" fill="url(#kg${+ano})" stroke="${ano?'#ecca86':'#a98448'}" stroke-width="2"/><path d="${TV2}" fill="none" stroke="${ano?'#f3d9a0':'#a98448'}" stroke-opacity=".5"/><path d="${kos(29,33,4.5,5.5)+kos(263,33,4.5,5.5)}" fill="${ano?'#f1d79c':'#b08b50'}"/></svg>`);return e},znova=tl('Skúsiť znova',true),mapa=tl('Na mapu',false);
  document.querySelector('.otazka')?.remove();b.append(znova,mapa);q.append(el('div','poz'),el('div','ziara'),m);[40.4,50,59.6].forEach((x,i)=>{const e=el('i',i<2?'tma':'posl');e.style.left=x+'%';q.append(e)});q.append(d,el('h1','','Koniec hry'));
  q.insertAdjacentHTML('beforeend',`<svg class="linka" viewBox="-340 -20 680 40" aria-hidden="true"><defs><linearGradient id="kl"><stop stop-color="#c79c50" stop-opacity="0"/><stop offset=".5" stop-color="#c79c50"/><stop offset="1" stop-color="#c79c50" stop-opacity="0"/></linearGradient></defs><path d="M-310-.6H-32V.6H-310ZM32-.6H310V.6H32Z" fill="url(#kl)"/><path d="${kos(-76,0,3,3.500)+kos(76,0,3,3.500)+kos(-17,0,4,5)+kos(17,0,4,5)}" fill="#b98d44"/><path d="${kos(0,0,8,11)+kos(0,0,3.500,5)}" fill="#e3bd74" fill-rule="evenodd"/><path d="M-20-6C-30-6-34-1-31 2.500C-29 5-25 3-26.500.500M20-6C30-6 34-1 31 2.500C29 5 25 3 26.500.500" fill="none" stroke="#b98d44" stroke-width="1.200"/></svg>`);
  q.append(el('p','','Všetky sviečky dohoreli.'),b);o.append(q);document.body.append(o);
  // Mesiac je guľa s textúrou: privráti sa tvárou a potom sa len jemne pokyvuje. Dym je tenká stužka nad každým knôtom, nad poslednou až keď dohorí
  const T0=performance.now(),N=Math.min(560,Math.max(300,Math.round(m.clientWidth*(devicePixelRatio||1)))),pokoj=matchMedia('(prefers-reduced-motion:reduce)').matches;m.width=m.height=N;const g=m.getContext('2d'),I=new Image();let T=null,D,px,L,mes=0;
  I.onload=()=>{const c=document.createElement('canvas');c.width=I.width;c.height=I.height;const k=c.getContext('2d');k.drawImage(I,0,0);T=k.getImageData(0,0,c.width,c.height);D=g.createImageData(N,N);L=[];const h=N/2;
    for(let y=0;y<N;y++)for(let x=0;x<N;x++){const X=(x+.5-h)/(h-1),Y=(y+.5-h)/(h-1),r=X*X+Y*Y;if(r>1)continue;const Z=Math.sqrt(1-r),j=(y*N+x)*4;L.push(j,((.5+Math.asin(Y)/Math.PI)*(T.height-1)|0)*T.width,(Math.atan2(X,Z)/(2*Math.PI)+1)*T.width,.3+.78*Z);D.data[j+3]=Math.min(1,(1-Math.sqrt(r))*h*.7)*255}L=Float32Array.from(L);px=T.data;mes=0};I.src='img/menu/mesiac-usmev.webp';
  const gula=t=>{const W=T.width,u=clampK((t-1.500)/1.900),r=(1-u*u*(3-2*u))*.3-(pokoj?0:Math.sin((t-3.400)*.5)*.011*u),A=D.data,o=r*W+W;for(let i=0;i<L.length;i+=4){const a=L[i],k=(L[i+1]+(L[i+2]+o|0)%W)*4,l=L[i+3];A[a]=px[k]*l;A[a+1]=px[k+1]*l;A[a+2]=Math.min(255,px[k+2]*l*1.080)}g.putImageData(D,0,0)},clampK=v=>v<0?0:v>1?1:v;
  const DS=1.500;d.width=640*DS;d.height=180*DS;const h=d.getContext('2d');h.lineCap='round';
  const dym=t=>{h.setTransform(DS,0,0,DS,0,0);h.clearRect(0,0,640,180);[40.4,50,59.6].forEach((x,i)=>{const od=i<2?.3:1.5,z=clampK((t-od)/2.5);if(z<=0)return;const X=x*19.2-640-13.500,H=(86+14*Math.sin(t*.35+i*2))*z,B=k=>[X+Math.sin(k*5.200-t*.85+i*2.100)*k*13+Math.sin(k*2.300-t*.4+i)*k*9,170-k*H];
      for(const [w,a] of [[5,.1],[2.600,.2],[1.200,.26]])for(let s=0;s<34;s++){const k=s/34,p=B(k),e=B((s+1.150)/34);h.strokeStyle=`rgba(205,218,242,${a*Math.min(1,k*9)*Math.pow(1-k,1.150)})`;h.lineWidth=w*(.6+k*1.500);h.beginPath();h.moveTo(p[0],p[1]);h.lineTo(e[0],e[1]);h.stroke()}})};
  (function krok(){if(!o.isConnected)return;requestAnimationFrame(krok);const t=(performance.now()-T0)/1000;if(t-mes>.045){mes=t;if(T&&(!pokoj||t<4))gula(t);dym(pokoj?6:t)}})();
  const smie=()=>performance.now()-T0>2600,"""
p=R+'/js/hub.js';s=open(p).read();i=s.index('function koniecHry(n)');j=s.index("hraj=()=>{if(smie())",i)
js=re.sub(r'(\d*\.\d*?[1-9])0+(?=\D)',r'\1',js)
s=s[:i]+js+s[j:];open(p,'w').write(s)
