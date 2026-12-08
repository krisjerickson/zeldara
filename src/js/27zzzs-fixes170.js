// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzs-fixes170.js — round 170b: three play-test fixes (Kris).
// ║  1 · THE SOVEREIGN BOW ("it seems not do enough damage compared to other sovereign weapons"). Measured: the Sovereign Axe is 58 against the
// ║      best other axe's 42 (×1.38), the Sovereign Crossbow 42 against 31 (×1.35) — the Sovereign Bow was 36 against the best bow's 32 (×1.13), and
// ║      a bow shot adds only 0.3 of your attack, so with the Sovereign set on it hit for about two-thirds of an axe blow. Now: 46 (×1.44 the best
// ║      bow), its element 16 (was 12), and a Sovereign bow or crossbow draws on half your attack, not 0.3 (≈ 90 a full-strength shot with the
// ║      whole set, near an axe blow; the bow still shoots more than twice as often as the crossbow and lets fly from range). Its arrows also pass
// ║      through the first foe they hit.
// ║  2 · THE CRYPT'S ECHOES ("when you refight bosses from the crypt … the game thinks you are in that adventure site instead of back in the crypt,
// ║      and it messes up the map"): an echo you woke in the crypt now sends you back into the crypt, beside its alcove — not out onto the Green
// ║      as if you had left the real site — and the real site's records (its last-visit time, which decides when its monsters return) are left as
// ║      they were.
// ║  3 · THE STUCK OVERWORLD ("the mount wasn't able to get to you, and alt stopped working for you to roll … you also can't use the waystones"):
// ║      all three go through "the scene you are playing in" (_activePlayScene / _owScene), which counts a PAUSED site, building or island scene
// ║      ahead of the World. A site scene left paused by a closing dialog or window (and then resumed by the pause safety net, round 7) stayed
// ║      alive behind the World, so the roll went to it, the mount was told you were not in the overworld, and the waystone map travelled "from" it.
// ║      A watchdog now puts any such left-over scene away (an island to sleep, a site or building stopped) whenever the World is the one running,
// ║      and logs it. A called mount that cannot reach you (on the pier, say) now comes to the nearest ground you can stand on within 12 tiles.
// ║ Switches: ZX170.bow, ZX170.echo, ZX170.watch.
// ═══════════════════════════════════════════════════════════════════════
var ZX170={ bow:true, echo:true, watch:true, SOV_RANGED:0.5, OTHERS:['VolcanoBossRush','VolcanoMaze','VolcanoBulletHell','VolcanoPuzzle','VolcanoEscape','Sky','Dungeon','Building','Island','CryptRoom','GloryRoom'], log:[] };
// ── 1 · the Sovereign bow ──
(function(){ if(typeof ITEMS==='undefined'||!ITEMS.sov_bow)return; if(ZX170.bow){ ITEMS.sov_bow.atk=46; ITEMS.sov_bow.elementDmg=16; } })();
setTimeout(function(){ if(!ZX170.bow)return;
  var boost=function(ws,arr){ try{ var ps=ws&&ws.playerState, b=ps&&ps.equip&&ITEMS[ps.equip.rHand]; if(!b||!b.sov||!arr||!arr.length)return; var p=arr[arr.length-1]; if(!p||p._x170)return; p._x170=1;
      var st=ws.calcPlayerStats?ws.calcPlayerStats():{atk:ps.atk||3}, add=Math.floor((st.atk||0)*(ZX170.SOV_RANGED-0.3)); if(b.cls==='xbow')add=Math.round(add*1.35); p.dmg=(p.dmg||0)+add; if(b.cls!=='xbow')p.pierceN=Math.max(p.pierceN||0,1); }catch(e){} };
  if(typeof _fireWorldBow==='function'){ var fw0=_fireWorldBow; _fireWorldBow=function(ws){ var n=(ws&&ws._playerProj||[]).length, r=fw0.apply(this,arguments); if(ws&&ws._playerProj&&ws._playerProj.length>n)boost(ws,ws._playerProj); return r; }; }
  if(typeof _fireSceneBow==='function'){ var fs0=_fireSceneBow; _fireSceneBow=function(scene,mode){ var f=mode==='dungeon'?'_dngPlayerProj':'_islPlayerProj', n=(scene&&scene[f]||[]).length, r=fs0.apply(this,arguments); if(scene&&scene[f]&&scene[f].length>n)boost(scene.worldScene||scene,scene[f]); return r; }; }
},500);
// ── 2 · the crypt's echoes come home to the crypt ──
setTimeout(function(){ if(typeof ZECHO==='undefined'||typeof ZCRYPT==='undefined')return;
  var en0=ZCRYPT.enter, lv0=ZCRYPT.leave; ZCRYPT.enter=function(){ ZCRYPT._in=true; return en0.apply(this,arguments); }; ZCRYPT.leave=function(){ ZCRYPT._in=false; return lv0.apply(this,arguments); };
  var go0=ZECHO.go; ZECHO.go=function(k){ var ws=typeof Z2!=='undefined'?Z2.ws():null, ps=ws&&ws.playerState; ZECHO._fromCrypt=!!(ZX170.echo&&ZCRYPT.on&&ZCRYPT._in); ZECHO._k=k; ZECHO._exitT=ps&&ps.siteExitTimes?Object.assign({},ps.siteExitTimes):null; return go0.apply(this,arguments); };
  var le0=ZECHO.leave; ZECHO.leave=function(){ if(!ZECHO._fromCrypt)return le0.apply(this,arguments); ZECHO._fromCrypt=false;
    var ws=typeof Z2!=='undefined'?Z2.ws():null, ps=ws&&ws.playerState; try{ game.scene.stop('Dungeon'); }catch(e){}
    try{ document.getElementById('dungeon-hud').style.display='none'; document.getElementById('hud').style.display='none'; }catch(e){}
    if(ps&&ZECHO._exitT)ps.siteExitTimes=ZECHO._exitT; ZECHO._exitT=null;
    try{ if(!game.scene.getScene('CryptRoom'))game.scene.add('CryptRoom',CryptRoomScene,false); if(ws&&game.scene.isActive('World'))ws.scene.sleep('World'); game.scene.start('CryptRoom',{worldScene:ws,at:ZECHO._k}); ZCRYPT._in=true; }
    catch(e){ console.warn("crypt return",e); ZX170.err=String(e&&e.stack||e); ZCRYPT._in=false; try{ ws.scene.wake('World'); document.getElementById('hud').style.display=''; }catch(e2){} } };
  // back in the crypt: stand in front of the alcove you woke
  if(typeof CryptRoomScene!=='undefined'){ var C=CryptRoomScene.prototype, ci0=C.init, cc0=C.create; C.init=function(d){ this._at=d&&d.at; return ci0.apply(this,arguments); };
    C.create=function(){ var r=cc0.apply(this,arguments); try{ if(this._at&&this.bCont){ var L=ZCRYPT.order(this.worldScene), i=L.indexOf(this._at), A=ZCRYPT.AL[i]; if(A){ var x=A[0]+(A[0]<768?60:-60), y=A[1]+150; if(!ZCRYPT.floor(x,y)){ x=768+(A[0]-768)*0.6; y=560; } this.bx=x; this.by=y; this.bCont.setPosition(x,y).setDepth(y); if(this.cameras&&this.cameras.main)this.cameras.main.centerOn(x,y); } } }catch(e){} return r; }; }
},500);
// ── 3 · the stuck overworld: no site, building or island scene left alive behind the World ──
ZX170.tick=function(){ if(!ZX170.watch||typeof game==='undefined'||!game.scene)return; try{ var W=game.scene.getScene('World'); if(!W||!W.sys||W.sys.settings.status!==5){ ZX170._n=0; return; }      /* the World running */
    if(typeof _anyModalOpen==='function'&&_anyModalOpen()){ ZX170._n=0; return; } var stale=ZX170.OTHERS.filter(function(k){ var s=game.scene.getScene(k); if(!s||!s.sys)return false; var st=s.sys.settings.status; return st===5||st===6; });
    if(!stale.length){ ZX170._n=0; return; } ZX170._n=(ZX170._n||0)+1; if(ZX170._n<3)return; ZX170._n=0;
    stale.forEach(function(k){ var s=game.scene.getScene(k); ZX170.log.push([Date.now(),k,s.sys.settings.status]); console.warn('round 170b: a '+k+' scene was left alive behind the World — put away');
      try{ if(k==='Island'){ if(s.sys.isPaused())s.scene.resume(); s.scene.sleep(); } else s.scene.stop(); }catch(e){} });
    try{ document.getElementById('dungeon-hud').style.display='none'; document.getElementById('hud').style.display=''; }catch(e){} }catch(e){} };
setInterval(ZX170.tick,400);
// a called mount that cannot reach you comes to the nearest ground you can stand on
setTimeout(function(){ if(typeof WorldScene==='undefined')return; var P=WorldScene.prototype, pt0=P._parkedTick; if(!pt0)return;
  P._parkedTick=function(dt){ var r=pt0.apply(this,arguments); try{ var M=this._pm, ps=this.playerState, Pm=ps&&ps.parkedMount, p=this.player;
      if(M&&M.goal&&M.goal.call&&Pm&&p){ M._t170=(M.stuck>1.0)?(M._t170||0)+dt:0;
        if(M._t170>2.5){ M._t170=0; var s=null, tx0=Math.floor(p.x/TILE), ty0=Math.floor(p.y/TILE); for(var rr=1;rr<=12&&!s;rr++)for(var a=0;a<rr*8&&!s;a++){ var an=a/(rr*8)*Math.PI*2, x=(tx0+Math.round(Math.cos(an)*rr))*TILE+16, y=(ty0+Math.round(Math.sin(an)*rr))*TILE+16; if(this._canGo(x,y,Pm.id)&&!(_inVillagePx&&!this.islKey&&_inVillagePx(x,y,0.5)))s={x:x,y:y}; }
          if(s){ Pm.x=s.x; Pm.y=s.y; M.stuck=0; } } } }catch(e){} return r; }; },500);
// ── 4 · Asgard after a load (Kris: "when you load and are in asgard, somehow the bifrost disappeared, asgard only loaded pixel art for the buildings,
//      and you are effectively stuck on the asgard island"). Asgard and the Bifröst are re-made on every load (ZASG.watch) — but the Bifröst is laid
//      from the end of the village pier, which is only known once the village's harbour has been planned, and Asgard's and the Bifröst's paintings
//      come in the background after the world is up (ZScn LATER), so a load far out on Asgard could dress the city before its paintings were in
//      (the drawn stand-ins stayed) and find no pier end to lay the bridge from. Now: the pier's end is kept in the save the first time it is known
//      and used when the village has not been planned yet; Asgard's and the Bifröst's paintings are fetched first when Asgard is standing; the city
//      is dressed again, and the Bifröst's light drawn again, once they arrive; and if the bridge still cannot be laid within a few seconds while you
//      stand on Asgard, you are set down at the notch at the end of the pier with a word of why. ──
ZX170.ASG=/^(asg_|asc-|bifrost)/;
ZX170.asg=function(){ try{ if(typeof ZASG==='undefined'||typeof game==='undefined')return; var ws=game.scene.getScene('World'); if(!ws||!ws.wd||!ws.playerState||!ws.player||!ws.sys||!ws.sys.isActive())return; var ps=ws.playerState, wd=ws.wd;
    if(typeof VR_EXTRA!=='undefined'){ if(VR_EXTRA.pierEnd&&!ps._pierEnd)ps._pierEnd=VR_EXTRA.pierEnd.slice(); else if(!VR_EXTRA.pierEnd&&ps._pierEnd){ VR_EXTRA.pierEnd=ps._pierEnd.slice(); console.warn('round 170b: the pier end restored from the save'); } }
    if(!ps.asgardDown||ps.spiritsHome)return; var Z=typeof ZScn!=='undefined'?ZScn:null;
    if(Z&&!ZX170._asgPro){ ZX170._asgPro=1; try{ Z.promote(ZX170.ASG); }catch(e){} }
    var ready=!Z||!Z.inLater||Z.inLater(ZX170.ASG);
    if(ws._asgDress&&!ws._asgDressOK){ if(ready){ ws._asgDressOK=1; if(ws._asgDressEarly){ try{ ZASG.dress(ws); if(ps.bifrost&&wd._bifDone)ZASG.rainbow(ws); }catch(e){} } } else ws._asgDressEarly=1; }
    // the bridge: laid, or you are taken off the island
    if(ps.bifrost&&wd._asgDone&&!wd._bifDone){ ZX170._bifT=(ZX170._bifT||0)+1; if(ZX170._bifT>=6){ ZX170._bifT=0; var P=ZASG.plan(ws), tx=Math.floor(ws.player.x/TILE), ty=Math.floor(ws.player.y/TILE), N=ZASG.pierEnd();
        var to=N?{x:N[0]*TILE+16,y:N[1]*TILE+16}:{x:wd.spawnX,y:wd.spawnY};
        if(P.isl&&P.isl[ty*WORLD_W+tx]){ ws.player.x=to.x; ws.player.y=to.y; ws.player.cont.setPosition(ws.player.x,ws.player.y); ws.cameras.main.centerOn(ws.player.x,ws.player.y); showNotif(N?'🌈 The Bifröst flickered — you are set down at the notch at the end of the pier.':'🌈 The Bifröst flickered — the runes carry you home to the Green.','#fff2b0'); } } } else ZX170._bifT=0;
  }catch(e){ if(!ZX170._asgErr){ ZX170._asgErr=1; console.warn('asgard170',e); } } };
setInterval(ZX170.asg,700);
