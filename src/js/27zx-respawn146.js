// ═══════════════════════════════════════════════════════════════════════
// ║ 27zx-respawn146.js — round 146: RESPAWNING BY YOUR PROGRESS (Kris's rules, doc 105 §2; "just do everything you propose").
// ║  · The overworld: finishing an adventure site brings back about a quarter of the slain foes of that realm (freeing the realm's builder, which opens the way on: half),
// ║    as whole groups — a few hunting spots refill, not a thin sprinkle. Beating the realm's forge (its mini-volcano) ends this there for good.
// ║  · Adventure sites: going back into a site you have finished, 40–60 % of its foes are back on each floor. After Surtharn, none come back.
// ║  · Bosses, Alphas and foes never yet beaten are never touched; whoever comes back comes back whole, untinted, at its own spot.
// ║ Switch: ZRESP146.on.
// ═══════════════════════════════════════════════════════════════════════
var ZRESP146={ on:true, SITE:[0.4,0.6], WORLD:0.25, WORLD_BOSS:0.5,
  forged:function(ps,q){ if(typeof ZFORGE==='undefined')return false; var D=ps.forgesDone||[]; for(var id in ZFORGE.F)if(ZFORGE.F[id].q===q&&D.indexOf(id)>=0)return true; return false; },
  revive:function(ws,rm){ rm.dead=false; rm.hp=rm.maxHp; rm.state='wander'; rm.atkTimer=2; if(rm._md)rm._md={}; if(rm.spawnX!==undefined){ rm.x=rm.spawnX; rm.y=rm.spawnY; }
    if(rm.spr&&rm.spr.clearTint)rm.spr.clearTint(); if(rm.cont){ rm.cont.setActive(true).setVisible(true).setAlpha(1).setScale(1); rm.cont.setPosition(rm.x,rm.y); if(typeof WR_DEPTH==='function')rm.cont.setDepth(WR_DEPTH(rm.y)); }
    if(rm.mx&&typeof MX!=='undefined'&&MX.reset)MX.reset(rm); if(rm.hpFill)rm.hpFill.displayWidth=28; },
  world:function(ws,newly){ var ps=ws.playerState, byQ={}; newly.forEach(function(id){ var m=/^s(\d)_(\w+)/.exec(id); if(!m)return; var q=+m[1]; byQ[q]=Math.max(byQ[q]||0,m[2]==='tower'?ZRESP146.WORLD_BOSS:ZRESP146.WORLD);      /* Kris: "once you've freed the builder and enable travel to the next realm … the 50% refill" */ });
    var total=0; Object.keys(byQ).forEach(function(qs){ var q=+qs; if(ZRESP146.forged(ps,q))return; var dead=(ws.worldMonsters||[]).filter(function(m){ return m.dead&&(m.section===q||m.q===q)&&!m.alpha&&!m.isBoss&&m.cont&&m.cont.scene; }), want=Math.round(dead.length*byQ[q]);
      while(want>0&&dead.length){ var seed=dead[Math.floor(Math.random()*dead.length)], grp=dead.slice().sort(function(a,b){ var X=function(m){ return m.spawnX!==undefined?m.spawnX:m.x; }, Y=function(m){ return m.spawnY!==undefined?m.spawnY:m.y; }; return Math.hypot(X(a)-X(seed),Y(a)-Y(seed))-Math.hypot(X(b)-X(seed),Y(b)-Y(seed)); }).slice(0,Math.min(want,4+Math.floor(Math.random()*3)));
        grp.forEach(function(m){ ZRESP146.revive(ws,m); dead.splice(dead.indexOf(m),1); want--; total++; }); } });
    if(total)showNotif('🐾 Word of your deeds spreads — '+total+' foes have come back to the wilds.','#ffb070'); },
  hook:function(){ var ws; try{ ws=game.scene.getScene('World'); }catch(e){} if(!ws||!ws.events||ws._resp146)return; ws._resp146=1;
    ws.events.on('sleep',function(){ var ps=ws.playerState; ZRESP146._cq=(ps&&ps.completedQuests||[]).slice(); });
    ws.events.on('wake',function(){ try{ if(!ZRESP146.on||!ZRESP146._cq)return; var cq=ws.playerState.completedQuests||[], was=ZRESP146._cq, newly=cq.filter(function(id){ return was.indexOf(id)<0; }); ZRESP146._cq=null; if(newly.length)ZRESP146.world(ws,newly); }catch(e){ console.warn('resp146',e); } }); } };
setInterval(function(){ try{ ZRESP146.hook(); }catch(e){} },2000);
(function(){ if(typeof DungeonScene==='undefined')return; var P=DungeonScene.prototype, s0=P._spawnMonsters; if(!s0)return;
  P._spawnMonsters=function(){ var r=s0.apply(this,arguments); try{ if(!ZRESP146.on||!this._wasDone||this._trialRun||this._bossPhase>1)return r; var ps=this.worldScene&&this.worldScene.playerState;
      var keep=ps&&ps.endingAt?0:ZRESP146.SITE[0]+Math.random()*(ZRESP146.SITE[1]-ZRESP146.SITE[0]), out=[];
      (this.monsters||[]).forEach(function(m){ if(m.isBoss||m.alpha||(m.def&&m.def.boss))return; if(Math.random()>keep)out.push(m); });
      out.forEach(function(m){ m.dead=true; m._resp146=1; try{ if(m.cont)m.cont.destroy(); }catch(e){} });
      if(out.length)this.monsters=this.monsters.filter(function(m){ return !m._resp146; }); }catch(e){ console.warn('resp146 site',e); } return r; }; })();
