// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzM-diff177.js — round 177e: DIFFICULTY ONLY AT THE DOORS (Kris, Lab "Challenge": "A").
// ║  · There is no difficulty for the whole game any more: New Game has no cards, the ❓ panel no switch, the save slot no level.
// ║    The open world — its monsters, camps and rewards — plays at Wayfarer for everyone (the balance it was made for).
// ║  · Every challenge place asks at its door, as the adventure sites always have: the four forges, the gate of Muspelheim, the castle
// ║    isles, Asgard's citadel and the trials (the rush in a site follows that site's choice). The choice holds for that visit only.
// ║  · The choice offered first is the one you made there last time ("last time here"), or Wayfarer.
// ║  · A save made on Shieldbearer or Ragnarök keeps its level as "last time" at every door, so nothing feels easier unasked.
// ║ ps._cVisit = {k: place, d: level, sc: the scene it plays in, site: its site id};  ps.lastDiff = {place: level}.  Switch: ZD177.on.
// ═══════════════════════════════════════════════════════════════════════
var ZD177={ on:true, WORLD:1,
  FORGE:{VolcanoMaze:1,VolcanoBulletHell:1,VolcanoPuzzle:1,VolcanoEscape:1,VolcanoBossRush:1},
  NAME:{VolcanoMaze:'The Ember Forge',VolcanoBulletHell:'The Magma Forge',VolcanoPuzzle:'The Obsidian Forge',VolcanoEscape:'The Ashfire Forge',VolcanoBossRush:'The gate of Muspelheim'},
  ps:function(){ try{ return game.scene.getScene('World').playerState; }catch(e){ return null; } },
  last:function(ps,k){ var L=ps&&ps.lastDiff; if(L&&L[k]!==undefined)return L[k]; var w=ps&&ps._wasDiff; return (w===0||w===2||w===3)?w:ZD177.WORLD; },
  // the level in play now: a site's visit, a challenge visit, or the world's
  lv:function(ps){ ps=ps||ZDiff.ps()||ZD177.ps(); if(!ps)return ZD177.WORLD;
    try{ if(ps._visitDiff!==undefined&&ps._visitSite&&game.scene.isActive('Dungeon')){ var d=game.scene.getScene('Dungeon'); if(d&&d._site&&d._site.id===ps._visitSite)return ps._visitDiff; }
      var V=ps._cVisit; if(V){ if(V.sc==='Dungeon'){ var d2=game.scene.getScene('Dungeon'); if(game.scene.isActive('Dungeon')&&d2&&d2._site&&(d2._site.id===V.site||String(d2._site.id).indexOf(V.site)===0))return V.d; }
        else if(game.scene.isActive(V.sc))return V.d; } }catch(e){}
    return ZD177.WORLD; },
  // which challenge a launch is, or null
  which:function(key,data){ var s=data&&data.site; if(ZD177.FORGE[key])return {k:(s&&s.id)||key,sc:key,name:ZD177.NAME[key]||key,site:s&&s.id};
    if(key!=='Dungeon'||!s)return null;
    if(s.type==='trial'){ var run=data.trial; if(run&&run.stage>0)return null; return {k:'trial_'+(run?run.key:s.id),sc:'Dungeon',name:s.name||'The trial',site:'trial_'+(run?run.key:'')}; }
    if(s.castle&&data.returnScene==='Island'&&!(data.floor>0))return {k:s.id,sc:'Dungeon',name:s.name||'The castle',site:s.id};
    return null; },
  // the door: choose, then go in (or not — back where you were)
  ask:function(W,go,back){ var ps=ZD177.ps(); if(!ps){ go(ZD177.WORLD); return; } var pick=ZD177.last(ps,W.k), had=ps.lastDiff&&ps.lastDiff[W.k]!==undefined;
    var o=document.getElementById('zd177'); if(o)o.remove(); o=document.createElement('div'); o.id='zd177';
    o.innerHTML='<div class="zd-p"><div class="zd-n">'+String(W.name).replace(/</g,'&lt;')+'</div><div class="zd-s">How hard, this time?</div>'+ZDIFF.map(function(D,i){ return '<label class="zd-o'+(i===pick?' on':'')+'" data-i="'+i+'"><span>'+D.icon+'</span><b>'+D.name+(i===pick&&had?' <small>(last time here)</small>':'')+'</b><em>'+(D.tag||'')+'</em></label>'; }).join('')+
      '<div class="zd-b"><button data-a="go">Go in</button><button data-a="x">Not now</button><small>↑ ↓ · Enter · Esc</small></div></div>';
    document.body.appendChild(o);
    var sel=function(i){ pick=i; [].forEach.call(o.querySelectorAll('.zd-o'),function(l){ l.classList.toggle('on',+l.dataset.i===i); }); },
      done=function(ok){ o.remove(); document.removeEventListener('keydown',kk,true); if(ok){ ps.lastDiff=ps.lastDiff||{}; ps.lastDiff[W.k]=pick; ps._cVisit={k:W.k,d:pick,sc:W.sc,site:W.site}; go(pick); } else back(); },
      kk=function(e){ if(!document.getElementById('zd177'))return; e.stopPropagation(); if(e.key==='Escape'){ e.preventDefault(); done(false); } else if(e.key==='Enter'){ e.preventDefault(); done(true); } else if(e.key==='ArrowUp'||e.key==='ArrowDown'){ e.preventDefault(); sel((pick+(e.key==='ArrowUp'?3:1))%4); } };
    o.addEventListener('click',function(e){ var l=e.target.closest('.zd-o'); if(l){ sel(+l.dataset.i); return; } var b=e.target.closest('[data-a]'); if(b)done(b.dataset.a==='go'); });
    document.addEventListener('keydown',kk,true); ZD177._open=o; return o; },
  // put back the scene a cancelled launch had already put to sleep
  back:function(data){ try{ var from=(data&&data.returnScene)||'World'; if(game.scene.isSleeping(from))game.scene.wake(from); else if(game.scene.isPaused(from))game.scene.resume(from);
      var h=document.getElementById('hud'); if(h)h.style.display=''; var dh=document.getElementById('dungeon-hud'); if(dh)dh.style.display='none'; }catch(e){} }
};
(function(){ if(typeof ZDiff==='undefined'||typeof Phaser==='undefined')return;
  // the level everyone reads
  var l0=ZDiff.lv; ZDiff.lv=function(ps){ if(!ZD177.on)return l0.apply(this,arguments); return ZD177.lv(ps); };
  // the door before a challenge
  var wrap=function(proto,name){ var f0=proto[name]; if(!f0)return; proto[name]=function(key,data){ var me=this, args=arguments;
      if(!ZD177.on||ZD177._through||typeof key!=='string')return f0.apply(me,args); var W=ZD177.which(key,data); if(!W)return f0.apply(me,args);
      ZD177.ask(W,function(){ ZD177._through=true; try{ f0.apply(me,args); } finally{ ZD177._through=false; } },function(){ ZD177.back(data); }); return me; }; };
  wrap(Phaser.Scenes.ScenePlugin.prototype,'launch'); wrap(Phaser.Scenes.ScenePlugin.prototype,'start');      /* not the manager's own start: a plugin's launch reaches it later, queued */
  // Asgard's citadel goes in by its own door
  if(typeof ZCIT!=='undefined'&&ZCIT.enter){ var ce=ZCIT.enter; ZCIT.enter=function(ws,floor){ var me=this, args=arguments; if(!ZD177.on||floor>0)return ce.apply(me,args); var s=null; try{ s=ZCIT.site(); }catch(e){}
      ZD177.ask({k:(s&&s.id)||'asgard_citadel',sc:'Dungeon',name:(s&&s.name)||'Asgard\'s citadel',site:(s&&s.id)||'asgard_citadel'},function(){ ce.apply(me,args); },function(){}); }; }
  // the challenge visit ends back in the world
  setInterval(function(){ try{ var ps=ZD177.ps(); if(ps&&ps._cVisit&&game.scene.isActive('World')&&!game.scene.isSleeping('World')&&!ZD177.FORGE[ps._cVisit.sc]&&!game.scene.isActive('Dungeon')&&!game.scene.isActive('Island'))ps._cVisit=null;
      else if(ps&&ps._cVisit&&ZD177.FORGE[ps._cVisit.sc]&&!game.scene.isActive(ps._cVisit.sc)&&game.scene.isActive('World'))ps._cVisit=null; }catch(e){} },1500);
  // a save made on another level: that level becomes "last time" at every door, and the world plays at Wayfarer
  if(typeof WorldScene!=='undefined'){ var P=WorldScene.prototype, c0=P.create; if(c0)P.create=function(){ var r=c0.apply(this,arguments); try{ var ps=this.playerState; if(ps&&ZD177.on){ if(ps.difficulty!==undefined&&ps.difficulty!==1&&ps._wasDiff===undefined)ps._wasDiff=ps.difficulty; ps.difficulty=1; } }catch(e){} return r; }; }
  // the site screen: the choice offered is the one made there last time (or Wayfarer), and it is remembered
  if(typeof ZSS152!=='undefined'){ var o0=ZSS152.open; ZSS152.open=function(ws,s){ var r0=typeof ZR151!=='undefined'&&ZR151.lv, ps=ws&&ws.playerState, L=ZD177.last(ps,s&&s.id), had=ps&&ps.lastDiff&&ps.lastDiff[s.id]!==undefined;
      if(ZD177.on&&r0)ZR151.lv=function(){ return L; }; var r; try{ r=o0.apply(this,arguments); } finally{ if(r0)ZR151.lv=r0; }
      if(ZD177.on)try{ [].forEach.call(document.querySelectorAll('#zss152 .zss-o small'),function(x){ if(had)x.textContent='(last time here)'; else x.remove(); }); }catch(e){} return r; };
    var g0=ZSS152.go; ZSS152.go=function(){ try{ var ps=ZSS152.ws.playerState; ps.lastDiff=ps.lastDiff||{}; ps.lastDiff[ZSS152.site.id]=ZSS152.pick; }catch(e){} return g0.apply(this,arguments); }; }
  var st=document.createElement('style'); st.textContent='#zd177{position:fixed;inset:0;z-index:2000;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;font-family:"Segoe UI",sans-serif}'+
    '#zd177 .zd-p{width:min(460px,94vw);background:#10151e;border:2px solid #c8a050;border-radius:16px;padding:18px;box-shadow:0 10px 40px #000;color:#e8e4d8}#zd177 .zd-n{font:600 22px Georgia,serif;color:#ffe9a8}#zd177 .zd-s{color:#c8b8ff;font-size:13px;margin-bottom:8px}'+
    '#zd177 .zd-o{display:flex;align-items:center;gap:8px;padding:7px 10px;margin:4px 0;border:1px solid #3a4250;border-radius:9px;cursor:pointer;background:rgba(10,14,20,.6)}#zd177 .zd-o.on{border-color:#ffe08a;background:rgba(255,224,138,.10)}#zd177 .zd-o b{min-width:130px;color:#fff}#zd177 .zd-o b small{color:#ffe08a;font-weight:400}#zd177 .zd-o em{flex:1;color:#aab;font-size:12px;font-style:normal}'+
    '#zd177 .zd-b{display:flex;gap:10px;align-items:center;margin-top:12px}#zd177 .zd-b button{background:#2a5a3a;color:#fff;border:1px solid #9fe8a0;border-radius:9px;padding:8px 16px;font-size:14px;cursor:pointer}#zd177 .zd-b button[data-a=x]{background:#2a2f3a;border-color:#556}#zd177 .zd-b small{color:#889}';
  document.head.appendChild(st);
  if(typeof PAUSE_OVERLAYS!=='undefined'&&PAUSE_OVERLAYS.indexOf('zd177')<0)PAUSE_OVERLAYS.push('zd177');
})();
