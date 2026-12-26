// ===== film na konci domu (Grokova PRIORITA 33): Tor rozpráva zo svojho pohľadu =====
// strih a zvuk: hra/nastroje/dom2-film.sh, časy titulkov v sekundách
const FTIT=[[3.2,5.9,'Myslel som, že ten dom je mŕtvy.'],[5.9,7.9,'On iba mrzol.'],[12.3,15.4,'Hľadala teplo. Tak ako ja.'],[19.1,20.4,'Búrka!'],[20.4,23.2,'Ty si tu čakala celý ten čas?'],[26.6,28.4,'Nebolí to.'],[28.4,31.2,'Len mi je zrazu akosi ľahko.'],[32,34.1,'Ty ma spoznáš aj takto.'],[34.1,37,'Tak poď. Ela je niekde tam.']];
let FILM=null;const filmPreskoc=(x,y)=>x>VW-230&&y<74;
// začne sa sťahovať už pri skladaní vitráže, aby sa na koniec nečakalo
function pripravFilm(){if(FILM)return;const v=document.createElement('video');v.playsInline=true;v.preload='auto';v.src='video/dom2-film'+(v.canPlayType('video/mp4; codecs="avc1.64001f"')?'.mp4':'.webm')+V;FILM={v,t:0,stoji:0,c:-1,hra:0,koniec:0};v.onended=v.onerror=()=>{FILM.koniec=1;if(S.kon>0)TOU('')};v.load()}
function koniecFilmu(){FILM.koniec=1;TOU('');try{FILM.v.pause()}catch(e){}}
// vracia true, kým film beží
function updFilm(dt){pripravFilm();const f=FILM,v=f.v;if(f.koniec)return false;
  if(!f.hra){f.hra=1;TOU('none');for(const k in AU)AU[k].volume=0;v.volume=LSET.mute?0:clamp(LSET.sfx??1,0,1);v.play().catch(()=>{v.muted=true;v.play().catch(koniecFilmu)})}
  f.t+=dt;if(v.currentTime!==f.c){f.c=v.currentTime;f.stoji=0}else if((f.stoji+=dt)>12){koniecFilmu();return false}// sieť sa zasekla: hra pokračuje bez filmu
  if(f.t>1.2&&(pressed.D||pressed.X)){koniecFilmu();return false}return true}
function drawFilm(){const f=FILM;g.fillStyle='#000';g.fillRect(0,0,VW,VH);if(!f)return;const v=f.v;
  if(v.readyState>=2){const k=Math.max(VW/1280,VH/720),w=1280*k,h=720*k;g.drawImage(v,(VW-w)/2,(VH-h)/2,w,h)}
  else if(f.t>1){g.textAlign='center';g.fillStyle='rgba(243,233,210,.7)';g.font='600 22px "EB Garamond",serif';g.fillText('Film sa načítava…',VW/2,VH/2)}
  const c=v.currentTime,q=LSET.sub!==false&&FTIT.find(z=>c>=z[0]&&c<z[1]);
  if(q){g.save();g.globalAlpha=clamp(Math.min(c-q[0],q[1]-c)/.25,0,1);g.textAlign='center';g.font='600 30px "EB Garamond",serif';const w=g.measureText(q[2]).width+56;g.fillStyle='rgba(6,5,14,.62)';g.beginPath();g.roundRect(VW/2-w/2,VH-104,w,54,27);g.fill();g.fillStyle='#f6ecd6';g.fillText(q[2],VW/2,VH-68);g.restore()}
  if(f.t>1.2){g.textAlign='right';g.font='600 19px "EB Garamond",serif';g.fillStyle='rgba(243,233,210,.6)';g.fillText(MOB?'Preskočiť ›':'▼ preskočiť',VW-26,40)}}
