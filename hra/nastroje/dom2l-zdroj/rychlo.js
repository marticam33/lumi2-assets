// ===== rýchle kreslenie: všetko, čo v dome stojí a nemení sa, je v jednej vrstve presne vo veľkosti obrazovky =====
// Filtre a zmenšovanie veľkých malieb sa rátajú raz, nie v každej snímke.
const ZS=ZK,novePl=(w,h)=>{const c=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);return c};
// zmenšený dom; po každom roztopení alebo zamrznutí sa prekreslí len zmenená časť
let HM2=null,domV=0;function zmensiDom(x=0,y=0,w=W,h=H){const c=hc();if(!c)return null;if(!HM2){HM2=novePl(W*ZS,H*ZS);x=y=0;w=W;h=H}const o=HM2.getContext('2d'),X=Math.max(0,Math.floor(x*ZS)-1),Y=Math.max(0,Math.floor(y*ZS)-1),R=Math.min(HM2.width,Math.ceil((x+w)*ZS)+1),B=Math.min(HM2.height,Math.ceil((y+h)*ZS)+1);o.imageSmoothingQuality='high';o.drawImage(c,X/ZS,Y/ZS,(R-X)/ZS,(B-Y)/ZS,X,Y,R-X,B-Y);domV++;return HM2}
// výrez vrstvy na obrazovku; b = [x,y,š,v] vo svete, keď stačí len časť
function vrstva(c,b){const Z=S.Z,x0=Math.max(0,b?b[0]:S.cam-4),y0=Math.max(0,b?b[1]:S.camY-4),x1=Math.min(W,b?b[0]+b[2]:S.cam+VW/Z+4),y1=Math.min(H,b?b[1]+b[3]:S.camY+VH/Z+4);if(x1<=x0||y1<=y0)return;g.drawImage(c,x0*ZS,y0*ZS,(x1-x0)*ZS,(y1-y0)*ZS,x0,y0,x1-x0,y1-y0)}
const blizko=()=>S.Z<=ZS+.002;
// obrázok s hotovým filtrom vo veľkosti, v akej je vo svete
const PREF={};function predfilter(k,im0,f,w,h){const id=k+'|'+f;let c=PREF[id];if(!c){c=PREF[id]=novePl(w,h);const o=c.getContext('2d');o.imageSmoothingQuality='high';o.filter=f;o.drawImage(im0,0,0,c.width,c.height)}return c}
const ZMN={};function zmensene(k,im0,w,h){let c=ZMN[k];if(!c){c=ZMN[k]=novePl(w,h);const o=c.getContext('2d');o.imageSmoothingQuality='high';o.drawImage(im0,0,0,c.width,c.height)}return c}
// mäkké svetlo: jedna škvrna pre každú farbu, sila je v priehľadnosti
const SVT={};function svetlo(x,y,r,far,a){if(a<=.004)return;let c=SVT[far];if(!c){c=SVT[far]=novePl(128,128);const o=c.getContext('2d'),q=o.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba('+far+',1)');q.addColorStop(1,'rgba('+far+',0)');o.fillStyle=q;o.fillRect(0,0,128,128)}const p=g.globalAlpha;g.globalAlpha=p*Math.min(1,a);g.drawImage(c,x-r,y-r,r*2,r*2);g.globalAlpha=p}
// vrstva: dom, poklop, okno, nábytok, sklíčka
let SL=null,SK='',SKC='',SN=0;
const stav=()=>{let k=domV+'|'+S.lid.toFixed(3)+'|'+(S.vitr?1:0)+'|'+warmAt(3,VIT.x).toFixed(2)+'|'+clamp((S.fire[PEC]-3)/4,0,1).toFixed(2)+'|';for(const q of GLA)k+=q.got||q.ruka?1:0;for(const n of DEK)k+=','+poza(n)+warmAt(n.f,n.x).toFixed(2);for(const n of NB)k+=','+(warmAt(n.f,n.x)*(1-(n.mz||0))).toFixed(2);return k};
function stojace(){drawTrap();drawVitraz();for(const n of DEK)drawNab(n);drawSkla();for(const n of NB)drawNab(n)}
function drawDom(){const kl=blizko()&&!S.melts.length&&!VIDON;let ok2=false;if(kl){const k=stav();if(k===SK)ok2=true;else{SN=k===SKC?SN+1:0;SKC=k;if(SN>=4||!SL){if(!HM2)zmensiDom();if(HM2&&vsetkoNacitane()){SL=SL||novePl(W*ZS,H*ZS);const o=SL.getContext('2d'),z=g;o.setTransform(1,0,0,1,0,0);o.clearRect(0,0,SL.width,SL.height);o.drawImage(HM2,0,0);o.setTransform(ZS,0,0,ZS,0,0);o.imageSmoothingQuality='high';g=o;stojace();g=z;SK=k;ok2=true}}}}
  if(ok2){vrstva(SL);drawMoon()}else{drawHouse();drawVid();drawMoon();stojace()}drawKvet();drawLesk()}
let nacOk=false;const vsetkoNacitane=()=>nacOk||(nacOk=['rebrik','vitraz','ram',...NB.map(n=>'nb-'+n.k),...DEK.map(n=>'nb-'+n.k)].every(k=>ok(IMG[k])));
// stmavené okraje obrazovky
let VGN=null;function drawOkraj(){if(!VGN||VGN.vw!==VW){VGN=novePl(VW/4,VH/4);VGN.vw=VW;const o=VGN.getContext('2d'),w=VGN.width,h=VGN.height,q=o.createRadialGradient(w/2,h*.55,h*.45,w/2,h*.55,h*1.1);q.addColorStop(0,'rgba(3,2,10,0)');q.addColorStop(1,'rgba(3,2,10,.45)');o.fillStyle=q;o.fillRect(0,0,w,h)}g.drawImage(VGN,0,0,VW,VH)}
// ikona mozaiky v rohu
let MZI=null,MZK='';function ikonaMoz(x,y){const k=GLA.map(q=>q.got?1:0).join('');if(k!==MZK||!MZI){MZK=k;MZI=novePl(96,136);const z=g;g=MZI.getContext('2d');g.setTransform(3,0,0,3,0,0);g.imageSmoothingQuality='high';g.fillStyle='rgba(150,180,240,.34)';g.lineJoin='round';cesta(OBLUK,4,3,24);g.fill();g.strokeStyle='#c9a765';g.lineWidth=3;g.stroke();for(const q of GLA)sklo(q.i,4+VC[q.i][0]*24,3+VC[q.i][1]*24,24,0,q.got?0:.5);g=z}g.drawImage(MZI,x-4,y-3,32,136/3)}
// zhasnutá lampa v ukazovateli: odfarbí sa raz, nie v každej snímke
let LTM=null;function lampaTma(x,y){if(!LTM){if(!ok(IMG.veci))return;LTM=novePl(180,180);const z=g;g=LTM.getContext('2d');g.setTransform(3,0,0,3,0,0);g.imageSmoothingQuality='high';g.filter='saturate(.1)';vec('lampa',30,55,44);g=z}g.drawImage(LTM,x-30,y-55,60,60)}
