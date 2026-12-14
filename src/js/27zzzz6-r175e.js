// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzz6-r175e.js — round 175e: three play fixes from Kris's notes.
// ║  1 · TAB MUST BE PRESSED (Kris: "when you go right next to an adventure site, you don't need to click tab anymore, it just auto starts you").
// ║      Phaser's JustDown(key) stays true from a Tab press until something reads it. A Tab pressed anywhere nothing asked for it (talking to
// ║      someone, the Runestone, Hallvard's board — all handled elsewhere) was left waiting, and the next time you stood by a site door or a
// ║      building, that old press walked you straight in (and past the site screen, which only opens for a fresh Tab). Now a Tab counts only
// ║      within 0.4 s of the real key press (the phone's Tab button sends the same key, so it still works).
// ║  2 · THE HERO NEVER STAYS INVISIBLE (Kris: "there's also a glitch where you go invisible now"). The only code that hides the hero on
// ║      purpose is Mira's lift ride (round 173, 27zzzx). If the ride's timer stopped (an error, a scene change mid-ride), the hero stayed
// ║      hidden and the lift would never take you again. Now: the ride is guarded (an error ends the ride and shows the hero); a ride flag older
// ║      than the ride plus 8 s is cleared; and every half second, a hidden or fully faded hero outside a ride is shown again — and the console
// ║      says what state it was in, so a cause we have not found yet shows itself.
// ║  3 · (see the Lab's Fixes tab for the side sites' guardians — a design question, not changed here)
// ═══════════════════════════════════════════════════════════════════════
var ZFIX175={ on:true, TAB_MS:400, _tab:0, _lost:0, _warned:{} };
document.addEventListener('keydown',function(e){ if(e.key==='Tab'||e.keyCode===9)ZFIX175._tab=Date.now(); },true);
(function(){ if(typeof Phaser==='undefined'||!Phaser.Input||!Phaser.Input.Keyboard||!Phaser.Input.Keyboard.JustDown)return; var J0=Phaser.Input.Keyboard.JustDown;
  try{ Phaser.Input.Keyboard.JustDown=function(key){ var r=J0.apply(this,arguments); if(r&&ZFIX175.on&&key&&key.keyCode===9&&Date.now()-ZFIX175._tab>ZFIX175.TAB_MS)return false; return r; }; }catch(e){ console.warn('ZFIX175 tab',e); } })();
// 2 · the lift ride guarded
(function(){ if(typeof ZP173==='undefined'||!ZP173.ride)return; var r0=ZP173.ride;
  ZP173.ride=function(ws,g,box){ ws._p173t0=Date.now(); try{ return r0.apply(this,arguments); }catch(e){ console.warn('ZFIX175 lift',e); ws._p173ride=false; try{ ws.player.cont.setVisible(true); }catch(_){} } };
})();
setInterval(function(){ try{ if(!ZFIX175.on||typeof game==='undefined')return; var ws=game.scene.getScene('World'); if(!ws||!ws.player||!ws.player.cont||!ws.sys||!ws.sys.isActive())return; var C=ws.player.cont, now=Date.now();
    if(ws._p173ride){ if(now-(ws._p173t0||now)>(ZP173&&ZP173.RIDE_MS||4000)+8000){ ws._p173ride=false; C.setVisible(true); console.warn('ZFIX175: a lift ride never ended — the hero shown again'); } return; }
    if(typeof ZCUT!=='undefined'&&ZCUT.isOpen&&ZCUT.isOpen())return;
    var hidden=!C.visible||C.alpha<0.02;
    if(!hidden){ ZFIX175._lost=0; return; }
    if(!ZFIX175._lost){ ZFIX175._lost=now; return; } if(now-ZFIX175._lost<1500)return;      /* a blink or a fade lasts less */
    var why='visible '+C.visible+', alpha '+C.alpha.toFixed(2)+', sprite '+(ws.player.sprite?ws.player.sprite.visible+'/'+(ws.player.sprite.frame&&ws.player.sprite.frame.name):'-')+', depth '+C.depth+', mount '+(ws.playerState.mount||'-')+', at '+Math.round(ws.player.x/TILE)+','+Math.round(ws.player.y/TILE);
    if(!ZFIX175._warned[why]){ ZFIX175._warned[why]=1; console.warn('ZFIX175: the hero was invisible ('+why+') — shown again'); }
    C.setVisible(true); if(C.alpha<0.02)C.setAlpha(1); ZFIX175._lost=0; }catch(e){} },500);
