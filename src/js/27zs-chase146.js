// ═══════════════════════════════════════════════════════════════════════
// ║ 27zs-chase146.js — round 146: THE BOSS FLEES, IN THE ARENA (Kris: "this should be in the game visuals, not a separate scene … sprites to show
// ║ them crawling defeated to the back of the arena to flee to some sort of door or stair … you automatically chase and don't have to press
// ║ anything … this will also give some load time for the next arena").
// ║ When a phase of one of the six multi-arena bosses ends and the fight moves to a new arena: the boss turns into its beaten, fleeing walk
// ║ (flee_<boss>_r1..4 across, _b1..4 away) and makes for the way out at the back of the arena; a moment later your hero runs after it on their
// ║ own (no key); the next arena's pictures load meanwhile; you arrive where its new form waits. Switch: ZCHASE.on.
// ═══════════════════════════════════════════════════════════════════════
var ZCHASE={ on:true, B:['goblin_king','dark_warlock','swamp_witch','storm_mage','rock_dragon','iron_sentinel','lava_titan','shadow_lord'],      /* round 147d: all eight bosses whose fight moves to a new arena (the Gildenmark's two flee once their frames are painted) */ T:2.4,
  tex:function(sc,id){ var key='zc146_'+id; if(sc.textures.exists(key))return key; var Zs=_scn(); if(!Zs||!(typeof _zsKnown==='function'?_zsKnown(id):Zs.has(id)))return null; var z=Zs.size(id,0), h=Math.max(40,Math.min(220,z.h)), zz=Zs.size(id,h), c=document.createElement('canvas'); c.width=Math.ceil(zz.w)+4; c.height=Math.ceil(h)+4; Zs.draw(c.getContext('2d'),id,c.width/2,c.height-2,h,{shadow:false}); sc.textures.addCanvas(key,c); return key; } };
(function(){ if(typeof BossPhases==='undefined')return; var o0=BossPhases.onDefeated;
  BossPhases.onDefeated=function(scene,mon){ try{ var key=scene._bossKey||mon.bossKey||(mon.def&&mon.def._bossKey)||scene._getBossKey(), b=String(key||'').replace(/^boss_/,''), n=BossPhases.count(key), ph=scene._bossPhase||1;
      var alive=(scene._bossGroup||[]).filter(function(m){ return !m.dead&&m!==mon; });
      if(!ZCHASE.on||ZCHASE.B.indexOf(b)<0||alive.length||ph>=n||n<=1)return o0.apply(this,arguments);
      var cur=BOSS_PHASES[key].phases[ph-1], nxt=BOSS_PHASES[key].phases[ph]; if(!nxt||(cur&&cur.arena===nxt.arena))return o0.apply(this,arguments);
      var R=[1,2,3,4].map(function(i){ return ZCHASE.tex(scene,'flee_'+b+'_r'+i); }), K=[1,2,3,4].map(function(i){ return ZCHASE.tex(scene,'flee_'+b+'_b'+i); }); if(R.some(function(k){ return !k; }))return o0.apply(this,arguments);
      if(typeof Tome!=='undefined')Tome.see('place','arena_'+nxt.arena); showNotif('⚡ '+(nxt.intro||nxt.introT||'It flees — after it!'),'#ffb060'); scene._phaseLock=true;
      var L=scene._lab, T=(L&&L.T)||32, ex=L?L.w*T/2:mon.x, ey=L?3.2*T:mon.y-300, hs=(mon.def&&mon.def.r?mon.def.r*2.6:110);
      if(mon.cont)mon.cont.setVisible(false); if(mon.spr)mon.spr.setVisible(false);
      var im=scene.add.image(mon.x,mon.y,R[0]).setOrigin(0.5,1).setDepth(mon.y+1); im.setScale(hs/im.height);
      var t0=scene.time.now, dur=ZCHASE.T*1000, sx=mon.x, sy=mon.y, P=scene.player, px=P?P.x:0, py=P?P.y:0;
      var ev=scene.time.addEvent({delay:30,loop:true,callback:function(){ var u=Math.min(1,(scene.time.now-t0)/dur), e=u<0.5?2*u*u:1-Math.pow(-2*u+2,2)/2, x=sx+(ex-sx)*e, y=sy+(ey-sy)*e, dx=ex-sx, dy=ey-sy, away=Math.abs(dy)>Math.abs(dx)*0.8&&u>0.35, fr=Math.floor((scene.time.now-t0)/170)%4;
          im.setTexture((away?K:R)[fr]); im.setFlipX(!away&&dx<0); im.setPosition(x,y).setDepth(y); im.setAlpha(u>0.85?(1-u)/0.15:1);
          if(P&&u>0.18){ var v=Math.min(1,(u-0.18)/0.82), w=v<0.5?2*v*v:1-Math.pow(-2*v+2,2)/2; P.x=px+(ex-px)*w*0.92; P.y=py+(ey+T*1.5-py)*w*0.92; if(P.cont)P.cont.setPosition(P.x,P.y); if(P.body&&P.body.reset)P.body.reset(P.x,P.y); }
          if(u>=1){ ev.remove(); } }});
      var data=Object.assign({},scene._initData,{bossPhase:ph+1,floorStates:{},arriveAt:null});
      try{ if(BossPhases.warm)BossPhases.warm(key,ph+1); }catch(x){}
      scene.time.delayedCall(dur+150,function(){ scene.cameras.main.fadeOut(220,0,0,0); scene.time.delayedCall(240,function(){ scene.scene.restart(data); }); });
      return true; }catch(e){ console.warn('chase146',e); return o0.apply(this,arguments); } }; })();
