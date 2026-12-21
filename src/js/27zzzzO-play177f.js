// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzO-play177f.js — round 177f: fixes from the play-test of Round 177e (Dec 21).
// ║  1. The tutorial wolf could kill a new player. Three timers can make the lesson's wolf (21v2 ZFWIN.tick and won()'s 2.5 s timer,
// ║     27zzzi-r166 and 27zzzzH-mob176c's watchdogs). In the 2.5 s after the first wolf is driven off ZFWIN.W is empty, so a watchdog made
// ║     a wolf, and then won()'s timer made another and tracked only that one. The first was left behind: 999 hp, still biting, and no longer
// ║     covered by the "never below a quarter" floor once the lesson ended — the player died at Lv 1.
// ║     Now: there is only ever one lesson wolf (a second request reuses the live one), any other is sent away quietly, all of them leave
// ║     when the lesson ends, and a lesson wolf can never kill you (a fall while one is near stops at a quarter of your health), also in the
// ║     2.5 s between the two wolves, when ZFWIN.tick's own floor is off.
// ║  2. A link with ?start=new / ?start=returning no longer wipes the other settings in the address (?touch=1, ?perf=…): only "start" goes.
// ║  3. Phone: when the ☰ shows but the touch layout is off (a touch screen with touch controls switched off), the ☰ and ⛶ sat on the area
// ║     name at the top centre; they move to the right edge, under the corner buttons.
// ║  4. Oswin's walk to the guild: once you fell 5 tiles behind he waited until you were within 3, so after a reload he could stand for
// ║     a long while with you close by. He now walks on once you are within 4 tiles, and his note says to walk up to him (21v).
// ║ Switch: ZPF.on.
// ═══════════════════════════════════════════════════════════════════════
var ZPF={ on:true, wolves:[],
  ws:function(){ try{ return game.scene.getScene('World'); }catch(e){ return null; } },
  live:function(m){ return !!(m&&!m.dead&&m.cont&&m.cont.scene); },
  lesson:function(ps){ return !!(ps&&(ps.firstWin===2||ps.firstWin===3)); },
  // send a wolf away without a kill (no XP, no gold); the monster engine clears dead temporary monsters (09-monster-engine)
  away:function(ws,m){ if(!ZPF.live(m))return; try{ m.dead=true; m._hp=0; if(ws&&ws.tweens)ws.tweens.add({targets:m.cont,alpha:0,duration:450}); else m.cont.setAlpha(0); }catch(e){ m.dead=true; } },
  // keep at most one lesson wolf: the one the lesson tracks, else the newest; none once the lesson is over
  tidy:function(){ try{ if(!ZPF.on||typeof ZFWIN==='undefined')return; var ws=ZPF.ws(), ps=ws&&ws.playerState; ZPF.wolves=ZPF.wolves.filter(ZPF.live);
      if(ps&&ZFWIN.on&&ZPF.lesson(ps)&&ps.hp>0&&ps.hp<Math.round((ps.maxHp||4)*0.25)){ ps.hp=Math.round((ps.maxHp||4)*0.25); if(ws._emitUI)ws._emitUI(); }      /* the 2.5 s after the first wolf is driven off: ZFWIN.tick's floor waits for the second wolf (desktop test, Dec 21) */
      if(!ps||!ZPF.wolves.length)return;
      var keep=null; if(ZPF.lesson(ps)){ var W=ZFWIN.W&&ZFWIN.W.m; keep=ZPF.wolves.indexOf(W)>=0?W:ZPF.wolves[ZPF.wolves.length-1]; }
      ZPF.wolves.forEach(function(m){ if(m!==keep)ZPF.away(ws,m); }); ZPF.wolves=keep?[keep]:[]; }catch(e){ if(!ZPF._w){ ZPF._w=1; console.warn('ZPF.tidy',e); } } },
  near:function(ws){ var P=ws&&ws.player; if(!P)return false; return ZPF.wolves.some(function(m){ return ZPF.live(m)&&Math.hypot(m.x-P.x,m.y-P.y)<TILE*14; }); }
};
if(typeof ZFWIN!=='undefined'){
  // one wolf at a time: while a lesson wolf is alive, a new one is not made; the live one is readied for the next part of the lesson
  var _zpfW0=ZFWIN.wolf; ZFWIN.wolf=function(ws,x,y,hits){ if(!ZPF.on)return _zpfW0.apply(this,arguments);
    ZPF.wolves=ZPF.wolves.filter(ZPF.live); var old=ZPF.wolves[ZPF.wolves.length-1];
    if(old){ old._fwHits=0; old._fwNeed=hits; old._fwHp=999; old._hp=999; if(old.hpFill)old.hpFill.displayWidth=28; return old; }
    var m=_zpfW0.apply(this,arguments); if(m){ m._fwLesson=1; ZPF.wolves.push(m); } return m; };
  // the lesson is over: every lesson wolf leaves
  var _zpfD0=ZFWIN.done; ZFWIN.done=function(ws){ var r=_zpfD0.apply(this,arguments); try{ if(ZPF.on){ ZPF.wolves.forEach(function(m){ ZPF.away(ws,m); }); ZPF.wolves=[]; } }catch(e){} return r; };
}
// a lesson wolf never kills you: a fall during the lesson, or with a lesson wolf close by, stops at a quarter of your health
if(typeof WorldScene!=='undefined'&&WorldScene.prototype._worldPlayerDied){ var _zpfDie0=WorldScene.prototype._worldPlayerDied;
  WorldScene.prototype._worldPlayerDied=function(){ try{ var ps=this.playerState;
      if(ZPF.on&&typeof ZFWIN!=='undefined'&&ZFWIN.on&&ps&&ps.hp<=0&&(ZPF.lesson(ps)||ZPF.near(this))){
        ps.hp=Math.max(1,Math.round((ps.maxHp||4)*0.25)); if(!ZPF.lesson(ps)){ var ws=this; ZPF.wolves.forEach(function(m){ ZPF.away(ws,m); }); ZPF.wolves=[]; }
        if(this._floatText&&this.player)this._floatText(this.player.x,this.player.y-50,'Oswin pulls you back!','#ffe9a8'); if(this._emitUI)this._emitUI(); return; } }catch(e){}
    return _zpfDie0.apply(this,arguments); }; }
if(typeof setInterval!=='undefined')setInterval(ZPF.tidy,500);

// ── 2 · ?start= keeps the other settings in the address (06-scene-title-boot clears the query once the dialog opens) ──
(function(){ if(typeof history==='undefined'||!history.replaceState||typeof location==='undefined')return; var rs0=history.replaceState;
  history.replaceState=function(st,title,url){ try{ if(ZPF.on&&url===location.pathname&&location.search){ var p=new URLSearchParams(location.search); if(p.has('start')){ p.delete('start'); var q=p.toString(); url=location.pathname+(q?'?'+q:'')+location.hash; } } }catch(e){}
    return rs0.call(history,st,title,url); }; })();

// ── 3 · the ☰ and ⛶ off the area name when the touch layout is off ──
(function(){ if(typeof document==='undefined')return; var add=function(){ if(document.getElementById('zpf-css'))return; var st=document.createElement('style'); st.id='zpf-css';
    st.textContent='body.zpz-touch:not(.ztouch-on) #zpz-menu{left:auto;right:8px;top:64px;transform:none;flex-direction:column;align-items:center}body.zpz-touch:not(.ztouch-on) #zpz-menu .zpz-mfs{margin-top:0}';
    (document.head||document.documentElement).appendChild(st); };
  if(document.head)add(); else document.addEventListener('DOMContentLoaded',add); })();

// ── 4 · Oswin walks on sooner once you catch up (21v ZWALK.step reads ZWALK.GO each frame) ──
if(typeof ZWALK!=='undefined'&&typeof TILE!=='undefined'&&ZPF.on)ZWALK.GO=TILE*4;
