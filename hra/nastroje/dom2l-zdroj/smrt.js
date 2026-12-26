function caught(){S.lives--;S.death=null;S.flash=1.4;setTimeout(()=>sfx('mirror',.4),500)}
function respawn(){const p=S.p,C=S.cp!=null?{f:LAMPS[S.cp].f,x:LAMPS[S.cp].x-60}:{f:1,x:2560};p.mode='walk';p.f=C.f;p.x=C.x;p.y=FY(C.f);p.vx=0;p.face=1;p.hide=null;p.uk=0;p.jh=0;p.mv=false;S.camSnap=1;S.safeT=5;P.st='away';P.a=0;P.nv=45;SKU.s=0;SKU.t=20;S.rx=p.x;P.wait=0;P.grab=0;
  if(S.lives<=0){S.lives=3;say('Sviečky dohoreli… Teplo lampy ma však prebralo.',4)}else say(S.cp!=null?'Lampa ma zohriala. Ešte to nevzdám.':'Ešte to nevzdám.',3)}
