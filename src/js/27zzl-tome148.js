// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzl-tome148.js — round 148: the Tome keeps up with this round.
// ║  · A boss whose fight moves to a new arena (ZCHASE.B, all eight now) says so: "Between phases: beaten, it flees through the door at the
// ║    back of its arena; you follow on your own to where its next form waits."
// ║  · A one-floor site's "Its secrets" says what is true there: its puzzle opens the hidden room (there is no stair to seal).
// ═══════════════════════════════════════════════════════════════════════
if(typeof Tome!=='undefined'&&Tome.entry){ (function(){ var e0=Tome.entry;
  Tome.entry=function(cat,id){ var E=e0.apply(this,arguments); try{ if(!E||!E.lines)return E;
      if(cat==='monster'&&/^boss_/.test(id)&&typeof ZCHASE!=='undefined'&&ZCHASE.on&&ZCHASE.B.indexOf(id.slice(5))>=0&&typeof BOSS_PHASES!=='undefined'&&BOSS_PHASES[id.slice(5)]&&BOSS_PHASES[id.slice(5)].phases.length>1){
        var at=E.lines.findIndex(function(l){ return l[0]==='Tip'; }); E.lines.splice(at<0?E.lines.length:at,0,['Between phases','Beaten, it flees through the door at the back of its arena; you follow on your own to where its next form waits.']); }
      if(cat==='place'&&/^site_/.test(id)){ var L=E.lines.find(function(l){ return l[0]==='Its secrets'; }); if(L){ var ws=typeof ZQMAP!=='undefined'&&ZQMAP.ws?ZQMAP.ws():null, S=ws&&ws.wd&&(ws.wd.sites||[]).find(function(x){ return x.id===id.slice(5); });
          if(S&&typeof ZS147!=='undefined'&&ZS147.floors(S)===1)L[1]=L[1].replace('Every floor hides a room behind a cracked wall, and a trap with a rune-stone that stills it.','Solving it opens the room hidden behind a cracked wall; a trap with a rune-stone that stills it guards the way.'); } }
    }catch(e){} return E; }; })(); }
