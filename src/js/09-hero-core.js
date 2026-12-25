// ═══════════════════════════════════════════════════════════════════════
// ║ HERO CORE v2  (Phase 1 · panels B2, B3, B4, B6)
// ║
// ║ Scene-agnostic helpers so every mechanic works the same in the world,
// ║ dungeons, towers, islands, caves and volcanoes:
// ║   _heroCtx(scene)              player position / facing / monster list
// ║   _heroHitMonster(...)         damage + float text + flash + death, any scene
// ║   _heroCastSpell(scene)        X key, every scene (World keeps its own caster)
// ║   _heroStowMount / Restore     auto-dismount in special areas (B4)
// ║   _heroDied(scene, area)       one death flow for every scene (B6)
// ║   _attachSafetyEscape / _showSceneError   crash-safety for sub-scenes
// ║   Familiars v2                 unique abilities that scale with level (B2)
// ║   _heroUpkeep(dt)              one per-frame loop for all of the above,
// ║                                driven by game 'poststep' (24-pause-input.js)
// ═══════════════════════════════════════════════════════════════════════

// ── Scene adapter ──────────────────────────────────────────────────────
// the overworld scenes: the mainland (World) and a harbor island (Island, a WorldScene subclass)
function _isOverworld(scene){ var k=scene&&scene.sys&&scene.sys.settings.key; return k==='World'||k==='Island'; }
// the overworld being played right now (an island while you're on one)
function _owScene(){ if(typeof game==='undefined'||!game.scene)return null; var i=game.scene.getScene('Island'); if(i&&i.wd&&(game.scene.isActive('Island')||(i.sys.isPaused()&&!game.scene.isSleeping('Island'))))return i; return game.scene.getScene('World'); }
function _heroWS(){ return (typeof game!=='undefined'&&game.scene)?game.scene.getScene('World'):null; }
function _heroCtx(scene){
  var key=scene.sys.settings.key, ws=scene.worldScene||_heroWS(), ps=ws&&ws.playerState;
  var x=0,y=0,dir='down';
  if(key==='Dungeon'){ x=scene.px; y=scene.py; dir=scene.pdir||'down'; }
  else if(scene.player&&scene.player.x!==undefined){
    x=scene.player.x; y=scene.player.y;
    dir=scene.player.dir||(scene._heroSt&&scene._heroSt.dir)||(scene.playerWalkState&&scene.playerWalkState.dir)||'down';
  } else if(scene.px!==undefined){ x=scene.px; y=scene.py; dir=scene.pdir||'down'; }
  var monsters=scene.worldMonsters||scene.monsters||scene._mons||[];
  return {key:key, ws:ws, ps:ps, x:x, y:y, dir:dir, monsters:monsters};
}
function _heroDirAngle(dir){ return {right:0,left:Math.PI,up:-Math.PI/2,down:Math.PI/2}[dir]||0; }
function _heroSetPos(scene, x, y){
  var key=scene.sys.settings.key;
  if(key==='Dungeon'){ scene.px=x; scene.py=y; if(scene.pCont)scene.pCont.setPosition(x,y); return true; }
  if(scene.player&&scene.player.x!==undefined){
    scene.player.x=x; scene.player.y=y;
    if(scene.player.cont)scene.player.cont.setPosition(x,y);
    if(scene.playerCont)scene.playerCont.setPosition(x,y);
    return true;
  }
  return false;
}
// can the hero stand here? (teleports)
function _heroWalkAt(scene,x,y){ var key=scene.sys.settings.key; if(_isOverworld(scene)&&scene._canGo)return scene._canGo(x,y,scene.playerState.mount); if(key==='Dungeon'&&scene._canGoD)return scene._canGoD(x,y); if(scene._canGoI)return scene._canGoI(x,y); return _heroOpenAt(scene,x,y); }
// Can a projectile / teleport occupy this pixel?
function _heroOpenAt(scene, x, y){
  var key=scene.sys.settings.key;
  if(key==='Dungeon'&&scene._canGoD)return scene._canGoD(x,y);
  if(_isOverworld(scene)&&scene.tiles){
    var t=(scene.tiles[Math.floor(y/TILE)]||[])[Math.floor(x/TILE)];
    return t!==undefined&&!PROJ_WALL_TILES.has(t);
  }
  return true;
}
// ── line of sight: no attacking through walls ──
// Round 6: ONE sight rule for everyone (hero, familiars, monsters, all projectiles): walls, cliffs,
// trees, rocks, big boulders and solid props block; water, lava, ledges, small boulders and scrub
// don't (you can shoot across a river).
var SIGHT_BLOCK_TILES=new Set([T.ROCK,T.LARGE_BOULDER,T.BUILDING_WALL,T.CLIFF,T.TREE]); if(T.PROP!==undefined)SIGHT_BLOCK_TILES.add(T.PROP);
var LOS_WALL_TILES=SIGHT_BLOCK_TILES, HIGH_WALL_TILES=SIGHT_BLOCK_TILES;
PROJ_WALL_TILES.clear(); SIGHT_BLOCK_TILES.forEach(function(t){ PROJ_WALL_TILES.add(t); });   // hero arrows + spells fly over water now
function _heroWallAt(scene,x,y,high){ var key=scene.sys.settings.key, tx=Math.floor(x/TILE), ty=Math.floor(y/TILE), WS=SIGHT_BLOCK_TILES;
  if(scene._mxFx&&typeof MX!=='undefined'&&MX.blocked(scene,x,y))return true;   // conjured walls block sight too
  if(key==='Dungeon'&&scene.dtiles){ var r=scene.dtiles[ty]; return !r||r[tx]===undefined||r[tx]===DNG.WALL; }
  if(_isOverworld(scene)&&scene.tiles){ var t=(scene.tiles[ty]||[])[tx]; return t!==undefined&&WS.has(t); }
  return false; }
// true when nothing solid lies between (x0,y0) and (x1,y1); the ends themselves are ignored
function _heroLOS(scene,x0,y0,x1,y1,high){ var d=Math.hypot(x1-x0,y1-y0); if(d<14)return true; var n=Math.ceil(d/6);
  for(var i=1;i<n;i++){ var f=i/n; if(f*d<8||(1-f)*d<10)continue; if(_heroWallAt(scene,x0+(x1-x0)*f,y0+(y1-y0)*f,high))return false; } return true; }
function _heroFloat(scene, x, y, msg, col){
  if(scene._floatText){ scene._floatText(x,y,msg,col); return; }
  var t=scene.add.text(x,y,msg,{fontSize:'12px',color:col||'#fff',fontFamily:'Segoe UI',stroke:'#000',strokeThickness:3}).setOrigin(.5).setDepth(40);
  scene.tweens.add({targets:t,y:y-34,alpha:0,duration:900,onComplete:function(){t.destroy();}});
}

// ── Boss hurtbox (round 9): painted bosses are hit anywhere on the lower two-thirds of
// their body — an oval from the feet up to the chest — not just at the feet.
// _hbP(m,x,y) = the point of that oval nearest to (x,y) (x,y itself when inside),
// pulled back toward the feet if it would sit in a wall, so it is always reachable.
// _hbD(m,x,y) = distance from (x,y) to the hurtbox (0 inside). Plain monsters: their centre.
var HB_W={hum:0.3,golem:0.36,orb:0.38,drake:0.5,wyvern:0.55,spider:0.5,wyrm:0.34,bird:0.42,kraken:0.44,toad:0.46};
function _hbBox(m){ var R=m&&m._hurtR; if(!R||!R.D)return null; var sy=Math.abs((R.cont&&R.cont.scaleY)||1), H=R.D.h*sy, ry=H*0.335;
  return {cx:m.x, cy:m.y+(R.fy||0)*sy-ry, rx:Math.max(((m.def&&m.def.r)||14),H*(HB_W[R.D.arch]||0.32)), ry:ry, sc:R.scene}; }
function _hbP(m,x,y){ var B=_hbBox(m); if(!B)return {x:m.x,y:m.y}; var dx=(x-B.cx)/B.rx, dy=(y-B.cy)/B.ry, l=Math.hypot(dx,dy), px=x, py=y;
  if(l>1){ px=B.cx+dx/l*B.rx; py=B.cy+dy/l*B.ry; }
  var S=B.sc, ok=function(qx,qy){ if(!S)return true; if(S._canGoD)return S._canGoD(qx,qy); if(S._canGo)return S._canGo(qx,qy,null); return true; };
  if(!ok(px,py)){ for(var t=0.2;t<=1.0001;t+=0.2){ var qx=px+(m.x-px)*t, qy=py+(m.y-py)*t; if(ok(qx,qy)){ px=qx; py=qy; break; } } if(!ok(px,py)){ px=m.x; py=m.y; } }
  return {x:px,y:py}; }
function _hbD(m,x,y){ if(!m||!m._hurtR)return Math.hypot(m.x-x,m.y-y); var p=_hbP(m,x,y); return Math.hypot(p.x-x,p.y-y); }
// a projectile / blast of radius pad touches the monster?
function _hbHit(m,x,y,pad){ return m._hurtR?_hbD(m,x,y)<=pad:Math.hypot(m.x-x,m.y-y)<=((m.def&&m.def.r)||10)+pad; }

// ── round 83 (Kris: "mana regeneration should be slower overall, such that you might need to use mana potion if you want to continuously
// spam spells"; B2 — slower in fights): 1.5 mp/s while you fight (you struck or were struck in the last 6 s, or a boss is on you), 4 mp/s
// out of a fight; gear adds at most +2.5 (calcPlayerStats)
var ZMREGEN={ FIGHT:1.5, REST:4, GEAR:2.5, HOLD:6000,
  bossOn:function(sc,ps){ var now=Date.now(); if(ps._mbT&&now-ps._mbT<500)return ps._mbOn; ps._mbT=now; ps._mbOn=false; if(!sc)return false;
    var L=sc.monsters||[], W=sc.worldMonsters, px=sc.player?sc.player.x:sc.px, py=sc.player?sc.player.y:sc.py; if(typeof px!=='number')return false;
    var chk=function(m){ if(!m||m.dead||!(m.isBoss||(m.def&&m.def.boss)))return false; if(m._m?!m._m.aggro:m.state!=='chase')return false; return Math.hypot(m.x-px,m.y-py)<520; };
    for(var i=0;i<L.length;i++)if(chk(L[i])){ ps._mbOn=true; return true; }
    if(W&&W!==L)for(var j=0;j<W.length;j++)if(chk(W[j])){ ps._mbOn=true; return true; }
    return false; },
  fighting:function(sc,ps){ if(!ps)return false; var now=Date.now(); if(typeof ps.hp==='number'){ if(ps._mhp!==undefined&&ps.hp<ps._mhp)ps._hurtAt=now; ps._mhp=ps.hp; }      /* any hurt, from any source */ return now-(ps._cbT||0)<ZMREGEN.HOLD||now-(ps._hurtAt||0)<ZMREGEN.HOLD||ZMREGEN.bossOn(sc,ps); },
  rate:function(sc,ps,mr){ return (ZMREGEN.fighting(sc,ps)?ZMREGEN.FIGHT:ZMREGEN.REST)+Math.max(0,Math.min(ZMREGEN.GEAR,mr||0)); } };
function _heroManaRegen(sc,ps,mr){ return ZMREGEN.rate(sc,ps,mr); }
// Damage one monster from any source (spell, familiar, burn). Returns damage dealt.
// opts: {pure:true} ignores DEF · {col:'#hex'} · {suffix:'🔥'}
function _heroHitMonster(scene, mon, raw, opts){
  if(!mon||mon.dead)return 0;
  opts=opts||{};
  if(opts.src!=='familiar'){ var _cw=_heroWS(); if(_cw&&_cw.playerState&&typeof _heroCombatMark==='function')_heroCombatMark(_cw.playerState); mon._engT=Date.now(); }      // the hero's own hit: he is fighting, and this monster is one he has engaged (round 33)
  var _zk=opts.src==='familiar'?'familiar':(opts.src==='melee'||opts.src==='ranged'||opts.src==='skill'?opts.src:'spell'), _ze=opts.el?(ZEL.FAM[opts.el]||opts.el):(opts.zel!==undefined?opts.zel:(opts.spell?ZEL.SPELL[opts.spell]||null:(_zk==='spell'?null:undefined)));      // familiar: its element · spell: the spell's · a bare call (chain, burn tick, splash): none
  var dmg=ZHit.dmg(scene,mon,Math.round(raw)+(opts.pure?0:Math.floor(Math.random()*3)),_zk,{pure:opts.pure,el:_ze===undefined?undefined:(_ze||[]),noProc:true});      // one sum for every hit (04j-hit.js)
  MX._src=opts.mxSrc||opts.src||'spell'; MX._famEl=opts.el||null; MX._famK=opts.fk||null; MX._famId=opts.fid||null; mon.hp-=dmg; MX._src=null; MX._famEl=MX._famK=MX._famId=null;   // spells break ✨ wards; familiars are their own source (07rb counters)
  var r=(mon.def&&mon.def.r)||10;
  _heroFloat(scene, mon.x, mon.y-r-10, '-'+dmg+(opts.suffix||''), opts.col||'#aaddff');
  if(mon.body&&mon.body.setFillStyle){
    mon.body.setFillStyle(0xffffff);
    var col=(mon.def&&(mon.def.color||mon.def.col))||0x884422;
    scene.time.delayedCall(110,function(){ if(!mon.dead&&mon.body&&mon.body.active)mon.body.setFillStyle(col); });
  }
  if(mon.hpFill){ mon.hpFill.displayWidth=(mon.hpFill.width||30)*Math.max(0,mon.hp/(mon.maxHp||mon.hp||1)); }
  if(mon.hp<=0)_heroKillMonster(scene, mon);
  return dmg;
}
function _heroKillMonster(scene, mon){
  if(mon.dead)return;
  var key=scene.sys.settings.key;
  if(_isOverworld(scene)&&scene._worldMonsterDied){ scene._worldMonsterDied(mon); return; }
  if(key==='Dungeon'&&scene._monsterDied){ scene._monsterDied(mon); return; }
  if(scene._islandMonsterDied){ scene._islandMonsterDied(mon); return; }
  // boss rush / anything else: generic reward + mark dead
  mon.dead=true; if(mon.cont)mon.cont.setAlpha(key==='VolcanoBossRush'?0.3:0.2);
  var ws=_heroWS(), ps=ws&&ws.playerState;
  if(key==='VolcanoBossRush'){ showNotif('💀 '+mon.def.name+' defeated!','#ffdd44'); try{ if(ps)ZECO.gold(ps,ZECO.FLOOR[4]*0.4,'prize'); }catch(e){} return; }      // round 121: the boss rush pays the floor
  if(ps&&mon.def){
    var xp=Math.ceil((mon.def.hp||20)*0.6), gold=5+Math.floor(Math.random()*10);
    xp=(typeof ZPOT!=='undefined'?ZPOT.x(xp):xp); gold=(typeof ZPOT!=='undefined'?ZPOT.g(gold):gold); ps.xp+=xp; ps.gold+=gold;
    _heroFloat(scene, mon.x, mon.y-36, '+'+xp+' xp +'+gold+'g', '#44ffaa');
    if(ws._checkLevelUp)ws._checkLevelUp(ps);
  }
}

// ── Crash-safety for sub-scenes (called at the top of volcano create()) ─
function _attachSafetyEscape(scene){
  // Esc is bound per scene; the global handler only intercepts it while a
  // menu is open, so with no menu open it always reaches this listener.
  scene.input.keyboard.off('keydown-ESC');
  scene.input.keyboard.on('keydown-ESC',function(){
    try{ if(scene._exitToWorld){ scene._exitToWorld(); return; } }catch(e){ console.error('exit failed',e); }
    _heroForceReturn(scene);
  });
}
function _heroForceReturn(scene){
  var key=scene._sceneKey||scene.sys.settings.key;
  document.getElementById('dungeon-hud').style.display='none';
  document.getElementById('hud').style.display='';
  game.scene.stop(key);
  game.scene.wake('World');
  var ws=_heroWS(); if(ws&&ws._emitUI)ws._emitUI();
}
function _showSceneError(scene, err){
  var el=document.getElementById('scene-error-banner');
  if(!el){
    el=document.createElement('div'); el.id='scene-error-banner';
    el.style.cssText='position:fixed;top:30%;left:50%;transform:translateX(-50%);z-index:10040;background:#2a0808;border:1px solid #ff5555;color:#ffdddd;font:13px Segoe UI,sans-serif;padding:16px 20px;border-radius:10px;max-width:480px;text-align:center';
    document.body.appendChild(el);
  }
  el.innerHTML='<b>Something went wrong loading this area.</b><br><span style="font-family:monospace;font-size:11px;color:#ffaaaa">'+
    String(err&&err.message||err).replace(/</g,'&lt;')+'</span><br><br><button id="scene-error-back" style="padding:6px 14px">Return to the world</button>';
  el.style.display='block';
  document.getElementById('scene-error-back').onclick=function(){ el.style.display='none'; _heroForceReturn(scene); };
}

// ── Mounts: stow in special areas, restore on the way out (B4) ─────────
function _heroStowMount(scene){
  var ws=scene.worldScene||_heroWS(), ps=ws&&ws.playerState; if(!ps)return;
  if(ps.mount){
    ps._stowedMount=ps.mount; ps.mount=null;
    var m=MOUNTS[ps._stowedMount];
    showNotif('You dismount'+(m?' your '+m.n:'')+' — mounts wait outside.','#ccddff');
  }
}
function _heroRestoreMount(ws){
  var ps=ws&&ws.playerState; if(!ps||!ps._stowedMount)return;
  if((ps.ownedMounts||[]).indexOf(ps._stowedMount)>=0||ps._stowedMount==='horse'){
    ps.mount=ps._stowedMount;
    var m=MOUNTS[ps.mount]; if(m)showNotif('Back on your '+m.n+'.','#ccddff');
  }
  delete ps._stowedMount;
  if(ws._emitUI)ws._emitUI();
}

// ── One death flow for every area (B6) ─────────────────────────────────
var _HERO_AREA_NAMES={Dungeon:'the dungeon',Island:'the island',Building:'a building',Sky:'the sky',
  VolcanoMaze:'the Ember maze',VolcanoBulletHell:'the Magma climb',VolcanoPuzzle:'the Obsidian vault',
  VolcanoEscape:'the Ashfire chamber',VolcanoBossRush:'Surtharn’s throne'};
function _heroDied(scene){
  // round 45 (Kris: "in dungeons when you die, it just pauses, but then doesn't bring you back"): the flag lived on the scene object, which Phaser
  // reuses — after a first death in any dungeon every later one stopped here. Now it only guards one fall (a few seconds).
  if(scene._heroDying&&Date.now()-scene._heroDying<9000)return; scene._heroDying=Date.now();
  if(typeof ZDeath!=='undefined'&&ZDeath.busy&&Date.now()-(ZDeath._t0||0)>20000){ ZDeath.busy=false; ZDeath._hold=false; }      // a pop-up left open from before never blocks a fall
  var key=scene.sys.settings.key, ws=_heroWS();
  if(key==='World'){ ws._worldPlayerDied(); return; }
  var area=(key==='Dungeon'&&scene.siteType==='tower')?'the tower':(_HERO_AREA_NAMES[key]||'battle');
  if(typeof ZDeath!=='undefined'&&!ZDeath.auto){      // round 33: the fall is shown, then the pop-up; the scene is left and the penalty applied in between
    var site=scene.site&&scene.site.name; ZDeath.run(scene,{area:site||area},function(){
      document.getElementById('dungeon-hud').style.display='none'; document.getElementById('hud').style.display='';
      var isl=game.scene.getScene('Island'), viaIsland=(scene.islandScene||scene._returnScene==='Island'||(scene._initData&&scene._initData.returnScene==='Island'));
      game.scene.stop(key);
      if(key!=='Island'&&viaIsland&&isl&&(game.scene.isSleeping('Island')||game.scene.isActive('Island'))&&isl._exitToWorld)isl._exitToWorld();
      else if(key==='Island'&&scene._exitToWorld){ scene._done=false; scene._exitToWorld(); }
      else game.scene.wake('World');
      if(ws){ ws._worldPlayerDiedNow(); if(ws._emitUI)ws._emitUI(); } });
    return; }
  showNotif('💀 You fell in '+area+'…','#ff5544');
  if(typeof ZLogo!=='undefined')ZLogo.banner('serpent_coil','You fell','You wake in the village',3000);
  var finish=function(){
    document.getElementById('dungeon-hud').style.display='none';
    document.getElementById('hud').style.display='';
    var isl=game.scene.getScene('Island');
    var viaIsland=(scene.islandScene||scene._returnScene==='Island'||(scene._initData&&scene._initData.returnScene==='Island'));
    game.scene.stop(key);
    if(key!=='Island'&&viaIsland&&isl&&(game.scene.isSleeping('Island')||game.scene.isActive('Island'))&&isl._exitToWorld){
      isl._exitToWorld();                       // leaves the island too and wakes World
    } else if(key==='Island'&&scene._exitToWorld){
      scene._done=false; scene._exitToWorld();
    } else {
      game.scene.wake('World');
    }
    if(ws){ ws._worldPlayerDied(); if(ws._emitUI)ws._emitUI(); }
  };
  try{ scene.cameras.main.fadeOut(450,40,0,0); scene.time.delayedCall(500,finish); }
  catch(e){ finish(); }
}

// round 66 (Kris: "i don't see the hero using the staff sprites when casting a spell"): the painted cast pose in EVERY scene — the overworld set
// it, the adventure sites, dungeons, forges, Muspelheim and the citadel did not. The pose follows what is in hand (staff, wand, the Lodestar, a bare hand).
function _heroWalkSt(scene){ return scene&&(scene.pWalkSt||scene.playerWalkState||scene.bWalkSt||(scene.player&&scene.player.sprite?scene.player:null)); }
function _heroCastPose(scene,anim,t){ try{ var st=_heroWalkSt(scene); if(st&&anim){ st.castAnim=anim; st.cast=st.castT=t||0.45; } }catch(e){} }
// ── Spells on X in every area (B3) ─────────────────────────────────────
var _heroSpellCdUntil=0;
function _heroCastSpell(scene){
  if(!scene)return;
  var key=scene.sys.settings.key;
  var ws=_heroWS(), ps=ws&&ws.playerState; if(!ps)return;
  var tome=ps.equip&&ps.equip.spell?ITEMS[ps.equip.spell]:null;
  if(!tome||!tome.spellId||!SPELL_DATA[tome.spellId]){ showNotif('✨ Equip a spell tome to cast with X','#99aaff'); return; }
  if(_isOverworld(scene)){ scene._castSpell(); return; }
  if(key==='Sky'){ showNotif('Spells can’t be cast while flying','#99aaff'); return; }
  if(key==='Building'){ showNotif('No spell casting indoors','#99aaff'); return; }
  var sp=SPELL_DATA[tome.spellId], now=Date.now();
  if(now<_heroSpellCdUntil)return;
  if((ps.mana||0)<sp.manaCost){ showNotif('Not enough mana! (need '+sp.manaCost+')','#4466ff'); if(typeof ZPOT!=='undefined'&&ZPOT.manaHint)ZPOT.manaHint(); return; }
  ps.mana=Math.max(0,ps.mana-sp.manaCost);
  if(typeof ZSPR!=='undefined')_heroCastPose(scene,ZSPR.HERO.animFor(ps,'spell'),0.45);
  var stats=ws.calcPlayerStats?ws.calcPlayerStats():{};
  _heroSpellCdUntil=now+sp.cooldown*1000*(1-(stats.cdReduce||0));
  var c=_heroCtx(scene);
  var pow=ZHit.spellPow(ps,tome,stats.spellMult), _sid=tome.spellId;      // tome × staff × level and mage gear × the staff's own element (round 37)
  var _AC=typeof ZAIM!=='undefined'&&ZAIM.cur&&ZAIM.cur.sc===scene?ZAIM.cur:null;      /* round 102: X twice — cast where the rune circle is */
  var ang=_AC?_AC.ang:_heroDirAngle(c.dir), nx=Math.cos(ang), ny=Math.sin(ang);
  var col=sp.proj?sp.proj.col:(sp.aoe?sp.aoe.col:(sp.cloud?sp.cloud.col:0xaaddff));
  // Cast flash
  var ring=scene.add.circle(c.x,c.y,16,col,0.55).setDepth(19);
  scene.tweens.add({targets:ring,scaleX:2.4,scaleY:2.4,alpha:0,duration:260,onComplete:function(){ring.destroy();}});
  if(!scene._heroSpellProj)scene._heroSpellProj=[];
  if(sp.proj){
    var n=sp.proj.count||1, _seek=_AC?(_AC.mon&&!_AC.mon.dead?_AC.mon:null):(typeof ZSEEK!=='undefined'?ZSEEK.pick(scene,c.x,c.y,ang,sp.proj.spd*2.4,c.monsters):null);      // round 47: the strongest enemy ahead
    for(var i=0;i<n;i++){
      (function(i){
        var a=ang+(n>1&&!sp.proj.burstDelay?(i-(n-1)/2)*(sp.proj.spread||0.3):0);
        var launch=function(){
          var cc=_heroCtx(scene);
          var v=(typeof ZShot!=='undefined'&&ZShot.make(scene,ZShot.spellKind(sp,tome&&tome.spellId),cc.x,cc.y,a,15))||scene.add.circle(cc.x,cc.y,sp.proj.r,sp.proj.col,0.95).setDepth(15);
          scene._heroSpellProj.push({vis:v,x:cc.x,y:cc.y,vx:Math.cos(a)*sp.proj.spd,vy:Math.sin(a)*sp.proj.spd,life:2.4,
            dmg:pow*(typeof ZSP1222!=='undefined'?ZSP1222.w(_sid,i,n,!!sp.proj.burstDelay):1),spellId:_sid,effect:sp.effect,effectDur:sp.effectDur||2,splashR:sp.splashR||0,chainN:sp.chainN||0,pierce:!!sp.proj.pierce,hitSet:[],seek:_seek,type:'spell'});
        };
        var d=(sp.proj.burstDelay||0)*i;
        if(d>0)scene.time.delayedCall(d*1000,launch); else launch();
      })(i);
    }
  } else if(tome.spellId==='flame_nova'){
    _heroNova(scene,c.x,c.y,sp.aoe.r,sp.aoe.col,pow,'fire',_sid);
  } else if(sp.delay&&sp.aoe){
    var nI=sp.n||1;
    for(var ii=0;ii<nI;ii++)(function(ii){ var _ad=_AC?_AC.d:200, s={x:c.x+nx*_ad+(nI>1?(Math.random()-0.5)*150:0),y:c.y+ny*_ad+(nI>1?(Math.random()-0.5)*120:0)}, ms=((sp.delay||1)+ii*0.18)*1000;
      if(typeof ZSEEK!=='undefined'&&ZSEEK.sight)s=ZSEEK.sight(scene,c.x,c.y,s.x,s.y);      // round 64: only where you can see — a wall pulls the spot back
      var mark=scene.add.circle(s.x,s.y,sp.aoe.r,sp.aoe.col,0.22).setDepth(14);; if(typeof ZFX!=='undefined')ZFX.dress(mark,'fx_meteor_mark',{a:0.85});
      scene.tweens.add({targets:mark,alpha:0.5,duration:400,yoyo:true});
      scene.time.delayedCall(ms,function(){ mark.destroy(); _heroNova(scene,s.x,s.y,sp.aoe.r,sp.aoe.col,pow*(nI>1?1:1.5),'fire',_sid); try{scene.cameras.main.shake(nI>1?90:200,0.008);}catch(e){} }); })(ii);
  } else if(tome.spellId==='thunder_step'){
    var ox=c.x, oy=c.y, step=8, dist=0, lx=c.x, ly=c.y;
    while(dist<sp.teleportDist){ var tx2=lx+nx*step, ty2=ly+ny*step; if(!_heroOpenAt(scene,tx2,ty2)||!_heroWalkAt(scene,tx2,ty2))break; lx=tx2; ly=ty2; dist+=step; }
    _heroSetPos(scene,lx,ly);
    _heroNova(scene,ox,oy,sp.aoe.r,sp.aoe.col,pow,'stun',_sid);
    scene.playerIFrames=Math.max(scene.playerIFrames||0,0.5); scene.iFrames=Math.max(scene.iFrames||0,0.5); scene._iFrames=Math.max(scene._iFrames||0,0.5);
  } else if(sp.cloud){
    if(!scene._heroClouds)scene._heroClouds=[];
    var _cd=_AC?_AC.d:160, clx=sp.cloud.at==='aim'?c.x+nx*_cd:c.x, cly=sp.cloud.at==='aim'?c.y+ny*_cd:c.y;
    if(sp.cloud.at==='aim'&&typeof ZSEEK!=='undefined'&&ZSEEK.sight){ var _cs=ZSEEK.sight(scene,c.x,c.y,clx,cly); clx=_cs.x; cly=_cs.y; }      // round 64: only where you can see
    var cl=scene.add.circle(clx,cly,sp.cloud.r,sp.cloud.col,0.35).setDepth(14);; if(typeof ZFX!=='undefined')ZFX.dress(cl,sp.cloud.st==='slow'?'fx_zone_frost':'fx_zone_poison');
    scene._heroClouds.push({vis:cl,x:clx,y:cly,r:sp.cloud.r,life:sp.cloud.dur,tick:0,st:sp.cloud.st,spellId:_sid,dps:Math.max(sp.poisonDps||4,pow*(sp.cloud.st?0.3:0.25))});
    _heroFloat(scene,clx,cly-30,sp.cloud.st==='slow'?'🌨️ Blizzard':'☁️ Poison Mist',sp.cloud.st==='slow'?'#c8f0ff':'#44cc44');
  }
  if(ws._emitUI)ws._emitUI();
}
// ── round 83 (Kris: "some spells push-back ability is too strong. let's limit how much you can push back monsters, and should be less for
// bigger monsters and bosses"): every push you give a monster (Tidal Wave, a familiar's gust or shove, Whirlwind) goes through ZKB.amt:
//   · by size: a small monster takes the full push; it shrinks with size to a third for the biggest; a boss takes a quarter
//   · a limit: no monster is pushed more than 60 px in 3 s (scaled the same way — a boss at most 15 px), so it cannot be held off
var ZKB={ WIN:3000, CAP:60, BOSS:0.25,
  size:function(m){ if(typeof ZHit!=='undefined'&&ZHit.isBoss(m))return ZKB.BOSS; var r=(m&&m.def&&m.def.r)||10, sc=(m&&m._scale)||1; r*=sc; return r<=12?1:r>=30?0.35:1-(r-12)/18*0.65; },
  amt:function(m,want){ if(!m||!(want>0))return 0; var now=Date.now(); if(!m._kbT||now-m._kbT>ZKB.WIN){ m._kbT=now; m._kbN=0; } var f=ZKB.size(m), a=Math.max(0,Math.min(want*f,ZKB.CAP*f-(m._kbN||0))); m._kbN=(m._kbN||0)+a; return a; },
  // move m up to `want` px along (ux,uy), stopping at walls; returns how far it went
  push:function(scene,m,ux,uy,want){ var a=ZKB.amt(m,want), l=Math.hypot(ux,uy)||1, mv=0; ux/=l; uy/=l; if(a<=0)return 0;
    var can=function(x,y){ return typeof _heroMonsterCanStand==='function'?_heroMonsterCanStand(scene,x,y):scene._canGoMonster?scene._canGoMonster(x,y):scene._canGoD?scene._canGoD(x,y):true; };
    while(mv<a){ var st=Math.min(6,a-mv), nx=m.x+ux*st, ny=m.y+uy*st; if(!can(nx,ny))break; m.x=nx; m.y=ny; mv+=st; }
    if(m.cont)m.cont.setPosition(m.x,m.y); m._lastX=m.x; m._lastY=m.y; return mv; } };
// extra spell effects (round 5 spells): root · drain (heals you) · knockback · short stun
function _spellExtraFx(scene,m,eff,dmg,vx,vy,dur){ if(!m||m.dead)return;
  if(eff==='root'||eff==='stun_short'){ var t=dur||(eff==='root'?1.4:0.8); if(!_heroHold(scene,m,t))return; _heroFloat(scene,m.x,m.y-26,eff==='root'?'rooted!':'stunned!',eff==='root'?'#90e060':'#e0c080'); }
  else if(eff==='drain'){ var ws=_heroWS(), ps=ws&&ws.playerState; if(!ps)return; var h=Math.max(1,Math.round((dmg||4)*0.4)); ps.hp=Math.min(ps.maxHp,ps.hp+h); var c=_heroCtx(scene); _heroFloat(scene,c.x,c.y-34,'+'+h,'#80ff90'); if(ws._emitUI)ws._emitUI(); }
  else if(eff==='kb'){ ZKB.push(scene,m,vx||0,vy||0,30); } }      // round 83: limited, and less for big monsters and bosses (ZKB)
function _heroNova(scene,x,y,r,col,dmg,effect,spellId){
  var ring=scene.add.circle(x,y,4,col,0.9).setDepth(15);; if(typeof ZFX!=='undefined')ZFX.dress(ring,ZFX.NOVA[effect]||ZFX.ringFor(col));
  scene.tweens.add({targets:ring,scaleX:r/4,scaleY:r/4,alpha:0,duration:350,onComplete:function(){ring.destroy();}});
  _heroCtx(scene).monsters.forEach(function(m){
    if(m.dead){ return; } var hp_=_hbP(m,x,y); if(Math.hypot(hp_.x-x,hp_.y-y)>r||!_heroLOS(scene,x,y,hp_.x,hp_.y))return;
    _heroHitMonster(scene,m,dmg,{col:'#ff8844',spell:spellId});
    if(effect==='stun'||effect==='slow')_heroSlow(scene,m,effect==='stun'?2:1.5,effect==='stun'?0.1:0.5);
    if(effect==='fire')_heroBurn(m,3,Math.max(1,dmg*0.1));
  });
}
function _heroSpellTick(scene, dt){
  var arr=scene._heroSpellProj;
  if(arr&&arr.length){
    var mons=_heroCtx(scene).monsters;
    scene._heroSpellProj=arr.filter(function(p){
      if(!p.vis||!p.vis.active)return false;
      p.life-=dt; if(p.life<=0){p.vis.destroy();return false;}
      if(typeof ZSEEK!=='undefined')ZSEEK.steer(scene,p,dt,mons);
      p.x+=p.vx*dt; p.y+=p.vy*dt; p.vis.setPosition(p.x,p.y);
      if(!_heroOpenAt(scene,p.x,p.y)){p.vis.destroy();return false;}
      for(var i=0;i<mons.length;i++){
        var m=mons[i]; if(m.dead||p.hitSet.indexOf(m)>=0)continue;
        if(!_hbHit(m,p.x,p.y,6))continue;
        p.hitSet.push(m);
        var d=_heroHitMonster(scene,m,p.dmg,{col:'#aaddff',spell:p.spellId});
        if(p.effect==='slow')_heroSlow(scene,m,p.effectDur,0.5);
        if(p.effect==='splash'){
          var ex=scene.add.circle(p.x,p.y,8,0xff6600,0.9).setDepth(16);; if(typeof ZFX!=='undefined')ZFX.dress(ex,'fx_burst_fire');
          scene.tweens.add({targets:ex,scaleX:6,scaleY:6,alpha:0,duration:300,onComplete:function(){ex.destroy();}});
          mons.forEach(function(m2){ if(m2!==m&&!m2.dead&&Math.hypot(m2.x-p.x,m2.y-p.y)<=(p.splashR||70)&&_heroLOS(scene,p.x,p.y,m2.x,m2.y))_heroHitMonster(scene,m2,d*0.5,{pure:true,col:'#ff8800',suffix:'🔥'}); });
        }
        if(p.effect==='chain')_heroChain(scene,m,p.chainN||3,d*0.7,mons);
        if(p.effect==='root'||p.effect==='drain'||p.effect==='kb'||p.effect==='stun_short')_spellExtraFx(scene,m,p.effect,d||p.dmg,p.vx,p.vy,p.effectDur);
        if(!p.pierce){p.vis.destroy();return false;}
      }
      return true;
    });
  }
  if(scene._heroClouds&&scene._heroClouds.length){
    var ms=_heroCtx(scene).monsters;
    scene._heroClouds=scene._heroClouds.filter(function(cl){
      cl.life-=dt; if(cl.life<=0){cl.vis.destroy();return false;}
      cl.vis.setAlpha(Math.min(0.45,cl.life*0.15));
      cl.tick+=dt; if(cl.tick>=0.5){ cl.tick=0; ms.forEach(function(m){ if(!m.dead&&_hbD(m,cl.x,cl.y)<=cl.r&&_heroLOS(scene,cl.x,cl.y,_hbP(m,cl.x,cl.y).x,_hbP(m,cl.x,cl.y).y)){ _heroHitMonster(scene,m,cl.dps*0.5,{pure:true,spell:cl.spellId,col:cl.st==='slow'?'#c8f0ff':'#66dd66'}); if(cl.st==='slow')_heroSlow(scene,m,1.2,0.4); } }); }
      return true;
    });
  }
}
function _heroChain(scene, from, n, dmg, mons){
  var last=from, hit=[from];
  for(var i=0;i<n;i++){
    var best=null,bd=130;
    mons.forEach(function(m){ if(m.dead||hit.indexOf(m)>=0)return; var d=_hbD(m,last.x,last.y), q_=_hbP(m,last.x,last.y); if(d<bd&&_heroLOS(scene,last.x,last.y,q_.x,q_.y)){bd=d;best=m;} });
    if(!best)break;
    _heroBolt(scene,last.x,last.y,best.x,best.y,0xffff66);
    _heroHitMonster(scene,best,dmg,{pure:true,col:'#ffff88',suffix:'⚡'});
    hit.push(best); last=best;
  }
}
function _heroBolt(scene,x1,y1,x2,y2,col){
  var g=scene.add.graphics().setDepth(17); g.lineStyle(2,col,1); g.beginPath(); g.moveTo(x1,y1);
  var segs=6; for(var i=1;i<segs;i++){ var t=i/segs; g.lineTo(x1+(x2-x1)*t+(Math.random()-0.5)*14, y1+(y2-y1)*t+(Math.random()-0.5)*14); }
  g.lineTo(x2,y2); g.strokePath();
  scene.tweens.add({targets:g,alpha:0,duration:220,onComplete:function(){g.destroy();}});
}

// ── Status effects any scene understands ───────────────────────────────
// Slow: World monsters already honour mon._slow; elsewhere we damp movement
// in _heroStatusTick by pulling each slowed monster back toward last frame.
// crowd control with diminishing returns (round 6): while a monster is held, each new root/stun/freeze
// lasts half as long as the last; when the hold ends it can't be held again for 3 s; bosses take half.
function _ccDur(m,t){ if(!m||!(t>0))return 0; var now=(m._m&&m._m.t!==undefined)?m._m.t:Date.now()/1000, c=m._cc||(m._cc={n:0,until:-99});
  if(now>=c.until&&now<c.until+4)return 0;           // immune for 4 s after a hold (round 102: the Lab's rule — was 3 s)
  if(now>=c.until+4)c.n=0;                            // fresh start
  var d=t*Math.pow(0.5,c.n)*(m.isBoss?0.5:1); if(d<0.15)return 0; c.n++; c.until=Math.max(c.until,now+d); return d; }
function _heroHold(scene,m,t){ var d=_ccDur(m,t); if(d<=0){ if(!m._ccSay||(Date.now()-m._ccSay)>1500){ m._ccSay=Date.now(); _heroFloat(scene,m.x,m.y-((m.def&&m.def.r)||10)-22,'resists hold','#d0d0d0'); } return 0; }
  if(m._m){ m._m.stunT=Math.max(m._m.stunT||0,d); } else { m._stun=Math.max(m._stun||0,d); m.atkTimer=Math.max(m.atkTimer||0,d); } return d; }
function _heroSlow(scene, m, dur, factor){
  m._slowT=Math.max(m._slowT||0,dur); m._slowF=Math.min(m._slowF===undefined?1:m._slowF,factor);
  if(_isOverworld(scene))m._slow=Math.max(m._slow||0,dur);
  if(m.body&&m.body.setStrokeStyle)m.body.setStrokeStyle(2,0x88ddff);
}
function _heroBurn(m, dur, dps, famEl){ var K=m.kit&&m.kit.def; if(K){ if(K.some(function(D){ return D.name==='immune'&&D.p.k==='fire'; }))return; if(famEl){ var R=K.find(function(D){ return D.name==='resist'&&(D.p.el||'fire')===famEl; }); if(R)dps*=1-(R.p.red===undefined?0.75:R.p.red); if(K.some(function(D){ return D.name==='spiritward'; })&&m._m&&m._m.sward>0)return; } if(K.some(function(D){ return D.name==='weak'&&D.p.k==='fire'; }))dps*=2; } m._burnT=Math.max(m._burnT||0,dur); m._burnDps=Math.max(m._burnDps||0,dps); m._burnTick=m._burnTick||0; }
function _heroStatusTick(scene, dt){
  var key=scene.sys.settings.key, ow=_isOverworld(scene);
  /* Dec 24 (lag pass): on the overworld ~800 monsters were walked every frame (2 ms) to tick burns and slows almost none of them have, and to
     store a last position only the sites use — there, only a burning or slowed monster is looked at */
  if(ow){ var L=_heroCtx(scene).monsters||[]; for(var i=0;i<L.length;i++){ var m0=L[i]; if(!m0||m0.dead||!(m0._burnT>0||m0._slowT>0))continue;
      if(m0._burnT>0){ m0._burnT-=dt; m0._burnTick+=dt; if(m0._burnTick>=0.5){ m0._burnTick=0; _heroHitMonster(scene,m0,m0._burnDps*0.5,{pure:true,col:'#ff8844',suffix:'🔥'}); } if(m0._burnT<=0)m0._burnDps=0; }
      if(m0._slowT>0){ m0._slowT-=dt; if(m0._slowT<=0){ m0._slowF=undefined; if(m0.body&&m0.body.setStrokeStyle)m0.body.setStrokeStyle(); } } }
    return; }
  _heroCtx(scene).monsters.forEach(function(m){
    if(m.dead)return;
    if(m._burnT>0){
      m._burnT-=dt; m._burnTick+=dt;
      if(m._burnTick>=0.5){ m._burnTick=0; _heroHitMonster(scene,m,m._burnDps*0.5,{pure:true,col:'#ff8844',suffix:'🔥'}); }
      if(m._burnT<=0)m._burnDps=0;
    }
    if(m._slowT>0){
      m._slowT-=dt;
      if(!_isOverworld(scene)&&m._lastX!==undefined){
        var f=m._slowF===undefined?0.5:m._slowF;
        m.x=m._lastX+(m.x-m._lastX)*f; m.y=m._lastY+(m.y-m._lastY)*f;
        if(m.cont)m.cont.setPosition(m.x,m.y);
      }
      if(m._slowT<=0){ m._slowF=undefined; if(m.body&&m.body.setStrokeStyle)m.body.setStrokeStyle(); }
    }
    m._lastX=m.x; m._lastY=m.y;
  });
}

// (Familiars live in 09d-familiars.js — elemental spirit familiars.)
function _heroMonsterCanStand(scene,x,y){
  var key=scene.sys.settings.key;
  if(_isOverworld(scene)&&scene._canGoMonster)return scene._canGoMonster(x,y);
  if(key==='Dungeon'&&scene._canGoD)return scene._canGoD(x,y);
  if(key==='VolcanoBossRush')return x>40&&x<scene.W-40&&y>40&&y<scene.H-40;
  return _heroOpenAt(scene,x,y);
}
// ═══════════════════════════════════════════════════════════════════════
// ║ Per-frame upkeep for whichever scene the player is in. World keeps its
// ║ own spell/mana code; everything else gets it here, so sub-scenes no
// ║ longer need to remember to call these.
// ═══════════════════════════════════════════════════════════════════════
var _HERO_NO_UPKEEP={Title:1,Boot:1,Sky:1};
function _heroUpkeep(dtMs){
  if(typeof isGamePaused==='function'&&isGamePaused())return;
  var sc=(typeof _activePlayScene==='function')?_activePlayScene(false):null;
  if(!sc)return;
  var key=sc.sys.settings.key; if(_HERO_NO_UPKEEP[key])return;
  var dt=Math.min(0.1,dtMs/1000);
  var ws=_heroWS(), ps=ws&&ws.playerState; if(!ps)return;
  try{
    if(!_isOverworld(sc)){
      // Mana regenerates everywhere (the World scene does its own).
      if(ps.mana<ps.maxMana){ var mr=(ws.calcPlayerStats?ws.calcPlayerStats().manaRegen:0)||0; ps.mana=Math.min(ps.maxMana,ps.mana+_heroManaRegen(sc,ps,mr)*dt); }
      _heroSpellTick(sc,dt);
    }
    _heroFamiliarsTick(sc,dt);
    _heroFamProjTick(sc,dt);
    _heroStatusTick(sc,dt);
  }catch(e){ if(!_heroUpkeep._warned){ _heroUpkeep._warned=true; console.error('hero upkeep',e); } }
}
