// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzz2-sky173.js — round 173: THE SKY PORTS TAKEN OUT (Kris picked S4, round 172: "Take the sky ports out").
// ║  · The four sky ports leave the world: their sites, their shop, their sieges and sky guardians. The four places on the map stay as
// ║    scenery (their plazas), with nothing to enter.
// ║  · The fliers go with them (Sky Glider, Storm Drake, Ember Phoenix, Void Serpent, the Sky Eagle). The Dragon at the end is the one
// ║    mount that flies; the horse, the four dungeon mounts and the boats keep their jobs. A save that had a flier gets the horse back.
// ║  · The rewards move: the Sovereign Bow → the first six island castles won (the crown already asks for all twelve, so the bow comes
// ║    on the way to it); a skystone from each of the four Cinderheim mage towers (first win); the Dragon wants the twelve great quests
// ║    (boss dungeon, boss tower and isle in each realm) instead of sixteen; Vela's Sky Dock in the town at stage 5 becomes Vela's Lookout (07l).
// ║  Switch: ZSKY173.cut (false puts everything back as it was).
// ═══════════════════════════════════════════════════════════════════════
var ZSKY173={ cut:true, FLIERS:['sky_glider','storm_drake','ember_phoenix','void_serpent','sky_eagle'],
  SOV:{piece:'sov_bow', how:'Win six of the twelve island castles', f:function(ps){ return [Math.min(6,(ps.castlesDone||[]).length),6]; }},
  isSky:function(s){ return !!s&&(s.type==='skyport'||/_skyport$/.test(s.id||'')); },
  apply:function(){ if(!ZSKY173.cut)return;
    // the twelve great quests
    if(typeof ALL_MAIN_QUESTS!=='undefined'){ for(var i=ALL_MAIN_QUESTS.length-1;i>=0;i--)if(/_skyport$/.test(ALL_MAIN_QUESTS[i]))ALL_MAIN_QUESTS.splice(i,1); }
    if(typeof MOUNTS!=='undefined'){ if(MOUNTS.dragon)MOUNTS.dragon.desc='The reward for all twelve great quests (each realm\'s boss dungeon, boss tower and isle): the fastest mount, over every kind of ground'; if(MOUNTS.dragon)MOUNTS.dragon.src='All twelve great quests';
      ZSKY173.FLIERS.forEach(function(k){ if(MOUNTS[k]){ ZSKY173._m=ZSKY173._m||{}; ZSKY173._m[k]=MOUNTS[k]; delete MOUNTS[k]; } }); }
    if(typeof ZSov!=='undefined'&&ZSov.SETS)ZSov.SETS.forEach(function(S,i){ if(S.piece==='sov_bow')ZSov.SETS[i]=ZSKY173.SOV; });
    if(typeof _zMountChecks==='function')window._zMountChecks=function(){ return false; };
    // the sites leave the world (generateWorld is the one door both the baked world and a fresh one come through)
    if(typeof generateWorld==='function'&&!generateWorld._sky173){ var g0=generateWorld; generateWorld=function(){ var wd=g0.apply(this,arguments); try{ ZSKY173.strip(wd); }catch(e){ console.warn('ZSKY173',e); } return wd; }; generateWorld._sky173=1; }
    // a skystone from each Cinderheim mage tower, the first time
    if(typeof MageRun!=='undefined'&&MageRun.claim&&!MageRun._sky173){ var c0=MageRun.claim; MageRun.claim=function(scene){ var ps=scene&&scene.worldScene&&scene.worldScene.playerState, M=scene&&scene._mage, first=ps&&M&&!MageRun.done(ps,M.key);
        var r=c0.apply(this,arguments); try{ if(first&&M.q===4&&ITEMS.skystone){ ps.inventory=ps.inventory||[]; ps.inventory.push('skystone'); showNotif('💫 A Skystone among the mage\'s things — a rare storm gem for master-work forging','#d0c0ff'); } }catch(e){} return r; }; MageRun._sky173=1; }
  },
  strip:function(wd){ if(!ZSKY173.cut||!wd||!wd.sites)return wd; var n=wd.sites.length; wd.sites=wd.sites.filter(function(s){ return !ZSKY173.isSky(s); }); wd._sky173=n-wd.sites.length; return wd; },
  // a save from before: the fliers fly home, the active mount falls back to the horse (or the next one owned)
  fixSave:function(ps){ if(!ZSKY173.cut||!ps||!ps.ownedMounts||ps._sky173)return; var had=ps.ownedMounts.filter(function(k){ return ZSKY173.FLIERS.indexOf(k)>=0; });
    ps.ownedMounts=ps.ownedMounts.filter(function(k){ return ZSKY173.FLIERS.indexOf(k)<0; }); ps._sky173=1;
    ['activeMount','mount','_stowedMount'].forEach(function(f){ if(ps[f]&&ZSKY173.FLIERS.indexOf(ps[f])>=0)ps[f]=f==='activeMount'?(ps.ownedMounts[0]||null):null; });
    if(had.length&&ps.ownedMounts.indexOf('horse')<0)ps.ownedMounts.push('horse'); if(had.length)ZSKY173._told=had; },
  tick:function(){ try{ if(!ZSKY173.cut||typeof game==='undefined')return; var ws=game.scene.getScene('World'); if(!ws||!ws.playerState||!ws.sys.isActive())return; ZSKY173.fixSave(ws.playerState);
      if(ws.wd&&ws.wd.sites&&ws.wd.sites.some(ZSKY173.isSky))ZSKY173.strip(ws.wd);
      if(ZSKY173._told){ var n=ZSKY173._told.length; ZSKY173._told=null; showNotif('🎈 The sky ports are closed for good — your flier'+(n>1?'s have':' has')+' flown home. The horse waits by the stables.','#9fe8ff'); } }catch(e){} }
};
ZSKY173.apply();
setInterval(ZSKY173.tick,1500);
