// ===== film na konci domu (strih 5 z klipov dom2/film2): Tor rozpráva zo svojho pohľadu =====
// strih a zvuk robí filmové vlákno (vetva claude/project-thread-5cvohh, film/), časy titulkov v sekundách
const FTIT=[[0.7,4.1,'Za zrkadlom… všetko spalo pod ľadom.'],[4.5,8.2,'A ona strážila… aby sa nikto nezobudil.'],[9.8,11.4,'Tak som zakúril.'],[11.4,14.2,'A celý dom… sa zrazu nadýchol.'],[15.8,18.9,'Fifo? Aj ty si tu? V tomto svete?'],[19.3,21.9,'Lenže Mesiac teplo neznesie.'],[21.9,25.6,'Zavolal ma do svojho svetla… a bolo to krásne.'],[25.6,27,'Nevedel som… čo si za to vezme.'],[27,29.4,'Čo… čo sa to so mnou stalo?!'],[29.4,31.4,'Mesiac ma začaroval.'],[31.6,34.6,'Vzal mi to najdôležitejšie… moje telo.'],[34.6,36.3,'Nechal mi len kosti.'],[36.3,39.1,'Fifo… ty ma spoznávaš? Aj takto?'],[39.1,40.2,'Dobrý pes…'],[40.2,44.4,'Musíme nájsť Elu… skôr, než si Mesiac vezme aj ju.']];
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
