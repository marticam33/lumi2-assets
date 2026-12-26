// ===== film na konci domu (strih 7 z klipov dom2/film2): Tor rozpráva zo svojho pohľadu =====
// strih a zvuk robí filmové vlákno (vetva claude/project-thread-5cvohh, film/), časy titulkov v sekundách
const FTIT=[[0.8,4.2,'Za zrkadlom… všetko spalo pod ľadom.'],[4.7,8.3,'A ona strážila… aby sa nikto nezobudil.'],[8.3,11.9,'Skrýval som sa pred ňou… v každom kúte.'],[11.9,13.3,'Ale ona ma našla.'],[13.3,15.3,'A veľmi sa nahnevala!'],[16.3,17.9,'Tak som zakúril.'],[17.9,20.8,'A celý dom… sa zrazu nadýchol.'],[22.3,25.4,'Fifo? Aj ty si tu? V tomto svete?'],[25.8,28.4,'Lenže Mesiac teplo neznesie.'],[28.4,32.1,'Zavolal ma do svojho svetla… a bolo to krásne.'],[32.1,33.5,'Nevedel som… čo si za to vezme.'],[33.5,35.9,'Čo… čo sa to so mnou stalo?!'],[35.9,37.9,'Mesiac ma začaroval.'],[38.1,41.1,'Vzal mi to najdôležitejšie… moje telo.'],[41.1,42.8,'Nechal mi len kosti.'],[42.8,45.6,'Fifo… ty ma spoznávaš? Aj takto?'],[45.6,46.7,'Dobrý pes…'],[46.7,51,'Musíme nájsť Elu… skôr, než si Mesiac vezme aj ju.']];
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
