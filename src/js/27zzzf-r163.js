// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzf-r163.js — round 163.
// ║ · The harbour sites grow too (Kris: "make a similar expansion for the harbor sites themselves, include having docks for each as well as a
// ║   long-boat"; r161 h_islands ✓): at each of the sixteen harbours on the mainland, where the boat leaves for its island, a dock that grows
// ║   with that island's story — a short jetty at first; a longer dock with a boathouse once the island (or its castle) is won; a stone landing
// ║   with lanterns once the realm's guardians are beaten — and the realm's own longboat moored beside it, sailed in its soul gem's colours with
// ║   its rune (Gildenmark the Grovesoul's green, Fernheim the Tidesoul's sea-blue, Cragland the Stonesoul's amber, Cinderheim the Embersoul's red).
// ═══════════════════════════════════════════════════════════════════════
var ZH163={ on:true, BOAT:{1:'dk2_boat_grove',2:'dk2_boat_tide',3:'dk2_boat_stone',4:'dk2_boat_ember'}, DOCK:['dk2_jetty','dk2_dock','dk2_landing'],
  Z:function(){ return typeof _scn==='function'?_scn():null; },
  water:function(ws,tx,ty){ var t=ws.tiles&&ws.tiles[ty]&&ws.tiles[ty][tx]; return t===T.OCEAN||t===T.SHALLOW_WATER||t===T.DEEP_WATER||t===T.REEF; },
  // 0 jetty · 1 dock (its island won: the familiar island's quest, or the castle freed) · 2 landing (the realm's tower and dungeon guardians beaten)
  stage:function(ps,S){ var cq=(ps&&ps.completedQuests)||[], cd=(ps&&ps.castlesDone)||[], r=S.section;
    if(cq.indexOf('s'+r+'_tower')>=0&&cq.indexOf('s'+r+'_dungeon')>=0)return 2;
    if(S.castle?cd.indexOf(S.castle)>=0:(cq.indexOf('s'+r+'_harbor')>=0||cq.indexOf(S.id)>=0))return 1; return 0; },
  place:function(ws){ if(!ZH163.on||!ws||!ws.wd||!ws.tiles)return; var Zs=ZH163.Z(); if(!Zs||!Zs.has('dk2_jetty'))return; var Q=ws._h163||(ws._h163={s:{}, t:-1e9}), now=ws.time.now;
    if(now-Q.t<4000)return; Q.t=now; var TL=typeof TILE!=='undefined'?TILE:32, ps=ws.playerState;
    (ws.wd.sites||[]).forEach(function(S){ if(S.type!=='harbor')return; var st=ZH163.stage(ps,S), cur=Q.s[S.id];
      if(cur&&cur.st===st)return; if(cur){ [cur.dock,cur.boat].forEach(function(o){ if(o)o.destroy(); }); }
      var a=S.angle||0, dx=Math.round(Math.cos(a)), dy=Math.round(Math.sin(a)), cx=S.tx+1, cy=S.ty+1, e=null;
      e=[Math.round(cx+dx*3.2),Math.round(cy+dy*3.2),3];      /* over the harbour's own boards (05b harborBuild lays them 3–6 out), so the painted dock is the pier */
      if(!e){ Q.s[S.id]={st:st}; return; }
      var fx=(e[0]+0.5)*TL, fy=(e[1]+1)*TL+(dy<0?TL*0.6:0),      /* joined to the end of the harbour's boards */ dock=Zs.image(ws,ZH163.DOCK[st],fx,fy,0.8,typeof WR_DEPTH==='function'?WR_DEPTH(fy):5), boat=null;
      [[-dy,dx],[dy,-dx]].some(function(o){ for(var m=1;m<=3;m++){ var bx=Math.round(e[0]+dx*0.6+o[0]*(m+0.4)), by=Math.round(e[1]+dy*0.6+o[1]*(m+0.4));      /* round 164 (Kris: "the boat should look like it's attached or at least right next to the dock"): the nearest open water beside the dock */ if(ZH163.water(ws,bx,by)&&ZH163.water(ws,bx,by-1)&&ZH163.water(ws,bx+1,by)&&ZH163.water(ws,bx-1,by)){
          var bfy=(by+1)*TL; boat=Zs.image(ws,ZH163.BOAT[S.section]||'dk2_boat_grove',(bx+0.5)*TL,bfy,0.6,typeof WR_DEPTH==='function'?WR_DEPTH(bfy):5); if(boat&&o[0]<0)boat.setFlipX(true); return true; } } return false; });
      Q.s[S.id]={st:st, dock:dock, boat:boat, x:fx, y:fy}; }); }
};
(function(){ if(typeof ZQF157==='undefined'||!ZQF157.night)return; var n0=ZQF157.night; ZQF157.night=function(ws){ var r=n0.apply(this,arguments); try{ ZH163.place(ws); }catch(e){ if(!ZH163._w){ ZH163._w=1; console.warn('ZH163',e); } } return r; }; })();
