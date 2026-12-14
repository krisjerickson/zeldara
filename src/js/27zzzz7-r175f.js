// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzz7-r175f.js — ZR175F, round 175f: the play-test and the town audit on the old (round-163) village (Kris: "play-test as well to
// ║ make sure we have the first 10 minutes still all lined up … then go through all the current town growth and seasonal mechanics").
// ║  · One season, one name: Hallvard's slate follows the world's season (10zs ZSEASON.of) and calls it by the same name. Before, his
// ║    "Bloom" slate came with Solmyrk's fall while the world stayed in winter until the spirits were home, and his "Spring" was the
// ║    world's "The thaw".
// ║  · The festivals are paid for: each season's set piece (the Maypole, the Midsummer Fire Ship, the Harvest Arch, the Yule Tree, the
// ║    Lantern Arch — 27zzzi ZR166) stands once its festival slate is funded on Hallvard's board. Before, they stood for free and the
// ║    festival slates went only into the Ledger. Switch: ZR175F.fest (false = the old way).
// ║  · The Masters' Yard is a safe place: on the old town it lies in the open west of the wall (07l, 38–45 tiles out), right where the
// ║    monsters begin (10f: 38 tiles) — a goblin stood beside its rings in the audit. No monster or camp starts in its band now.
// ║  · Pia keeps clear of the clock tower: on the old town her meadow spot (10p ZROLL.spot) is where the tower rises at stage 3.
// ║  · The season pieces keep out of buildings (27zzzi ZR166.inBld): the Harvest Arch stood in the General Shop's door; it spans the east
// ║    road now.
// ═══════════════════════════════════════════════════════════════════════
var ZR175F={ on:true, fest:true,
  FEST:{ sp:'sp_fest', su:'su_fest', au:'au_fest', wi:'wi_yule', bl:'bl_feast' },
  yardBand:function(tx,ty){ if(typeof VILLAGE_RMAX==='undefined'||VILLAGE_RMAX>=50)return false; var dx=tx-CENTER_X, dy=ty-CENTER_Y, d=Math.hypot(dx,dy); return dx<0&&d>=33&&d<=51&&Math.abs(Math.atan2(dy,-dx))<0.9; },
  funded:function(ps,s){ var id=ZR175F.FEST[s]; return !id||!!(ps&&ps.town172&&ps.town172[id]); } };
(function(){
  if(typeof ZT172!=='undefined'&&ZT172.season){ var s0=ZT172.season;
    ZT172.season=function(ps){ if(ZR175F.on&&typeof ZSEASON!=='undefined'&&ZSEASON.of){ var i=['sp','su','au','wi','bl'].indexOf(ZSEASON.of(ps)); if(i>=0)return i; } return s0.apply(this,arguments); };
    /* a festival slate now shows in the town (its set piece), so the board says so */
    if(ZR175F.fest)Object.keys(ZR175F.FEST).forEach(function(k){ (ZT172.SLATES[k]||[]).forEach(function(P){ if(P[0]===ZR175F.FEST[k])P[3].fest=1; }); });
    if(typeof ZSEASON!=='undefined'&&ZSEASON.S)ZT172.SEASONS.forEach(function(S){ var W=ZSEASON.S[S[0]]; if(W&&W.n)S[1]=W.n; }); }
  if(typeof ZR166!=='undefined'&&ZR166.ssTick){ var t0=ZR166.ssTick;
    ZR166.ssTick=function(){ try{ if(ZR175F.on&&ZR175F.fest&&typeof game!=='undefined'){ var ws=game.scene.getScene('World'), s=typeof ZSEASON!=='undefined'&&ZSEASON.on?ZSEASON.cur:'su';
        if(ws&&ws.playerState&&!ZR175F.funded(ws.playerState,s)){ var Q=ws._ss166; if(Q){ [Q.day,Q.lit].forEach(function(o){ try{ if(o&&o.scene)o.destroy(); }catch(e){} }); ws._ss166=null; } return; } } }catch(e){}
      return t0.apply(this,arguments); };
  }
  if(typeof ZROLL!=='undefined'&&ZROLL.spot){ var r0=ZROLL.spot;
    ZROLL.spot=function(ws){ var p=r0.apply(this,arguments); try{ var K=typeof VR_EXTRA!=='undefined'&&VR_EXTRA._lm165&&VR_EXTRA._lm165.clock; if(ZR175F.on&&p&&K&&typeof VILLAGE_RMAX!=='undefined'&&VILLAGE_RMAX<50){ var cx=(CENTER_X+K[0]+1.5)*TILE, cy=(CENTER_Y+K[1]+1.5)*TILE;
        if(Math.hypot(p.x-cx,p.y-cy)<TILE*5){ for(var k=6;k<=12;k++){ var q={x:cx-k*TILE,y:p.y}; if(ws._canGo(q.x,q.y,null))return q; } } } }catch(e){} return p; }; }
  if(typeof WorldScene!=='undefined'&&WorldScene.prototype._nearSafeSpot){ var n0=WorldScene.prototype._nearSafeSpot;
    WorldScene.prototype._nearSafeSpot=function(tx,ty,r){ if(ZR175F.on&&ZR175F.yardBand(tx,ty))return true; return n0.apply(this,arguments); }; }
})();
