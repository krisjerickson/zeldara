// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZN-armory1223.js — Dec 23, evening (Kris, on his phone):
// ║  1. "When in buildings on mobile, the menu, three lines stacked on top, is on top of the NPCs, so you can't click them, let's move the
// ║     menu button to somewhere slightly to the right of center": on a touch screen the ☰ (and the full-screen button) sit at 61 % across.
// ║  2. "I also can't swing my sword or raise my shield in the armory, so can't test what Brask tells me to test, let's fix for being able to
// ║     only in the armory": in Brask's armory (and no other room) the sword swings and the shield rises, with Sven, the training dummy:
// ║       · swing at Sven: a hit shows; when the ring of runes shines round you, swing again — the blows chain (a combo of 3);
// ║       · Sven swings back every few seconds (a "!" first): raise the shield just as the blow lands — a perfect block; early — a block.
// ║     Brask nods when you have done both. Without a shield, he tells you where one is sold.
// ║     The apothecary was checked: Morwen's spell drill (21w3) already happens outside her door, in the world, where spells work — no room
// ║     asks you to cast. ?armory1223=0 turns it off.
// ═══════════════════════════════════════════════════════════════════════
var ZARM = { on: !/[?&]armory1223=0/.test(location.search || ''), REACH: 1.9, RING: [0.18, 0.8], BLOW_EVERY: 3.4, TELL: 0.9, PERFECT: 0.3,
  ps: function (sc) { return sc.worldScene && sc.worldScene.playerState; },
  dummy: function (sc) { var L = typeof INTERIOR_LAYOUTS !== 'undefined' && INTERIOR_LAYOUTS.armory, P = L && (L.props || []).find(function (p) { return p[0] === 'dummy'; }); var T = typeof LT !== 'undefined' ? LT : 32;
    return P ? { x: (P[1] + P[3] / 2) * T, y: (P[2] + P[4]) * T - 6 } : null; },
  say: function (sc, x, y, t, col) { try { var d = domText(sc, x, y, t, { fontSize: '11px', color: col || '#ffe9a8', fontFamily: 'Segoe UI', stroke: '#000', strokeThickness: 3 }).setOrigin(0.5).setDepth(9500); sc.tweens.add({ targets: d, y: y - 26, alpha: 0, duration: 900, onComplete: function () { d.destroy(); } }); } catch (e) {} },
  init: function (sc) { if (sc._arm) return; var D = ZARM.dummy(sc); if (!D) return; var K = Phaser.Input.Keyboard.KeyCodes;
    sc._arm = { D: D, atk: 0, ring: -1, combo: 0, best: 0, blowT: ZARM.BLOW_EVERY, tell: -1, shieldAt: -1, perfect: 0, done: false, said: false,
      keys: sc.input.keyboard.addKeys({ SPACE: K.SPACE, SHIFT: K.SHIFT }), g: sc.add.graphics().setDepth(9300), mark: null };
 },
  /* Dec 24 (deep play-test run 3, R-200): the drill card closes when you leave the armory */
  uncard: function () { try { if (typeof ZCARD !== 'undefined' && ZCARD.cur && ZCARD.cur.classList && ZCARD.cur.classList.contains('zc-drill')) ZCARD.close(); } catch (e) {} },
  card: function (sc) {
    var ps = ZARM.ps(sc), sh = ps && ps.equip && ps.equip.shield;
    if (typeof ZCARD !== 'undefined') try { ZCARD.show({ who: 'Sergeant Brask', icon: '⚔️', title: 'Sven, the training dummy', text: 'Swing at Sven (Space). When the ring of runes shines round you, swing again — three in a row is a combo. ' + (sh ? 'When Sven swings back ("!"), raise your shield (Shift) just as the blow lands — a perfect block.' : 'No shield yet? The wooden shield is on my counter — equip it, then raise it (Shift) just as Sven swings.'), cls: 'zc-hint zc-drill', ms: 12000, now: true }); } catch (e) {} },
  tick: function (sc, dt) { var A = sc._arm; if (!A) return; var x = sc.bx, y = sc.by, D = A.D, d = Math.hypot(x - D.x, y - D.y), T = typeof LT !== 'undefined' ? LT : 32, ps = ZARM.ps(sc), J = Phaser.Input.Keyboard.JustDown;
    if (sc._resting || (typeof ZDLG !== 'undefined' && ZDLG.open)) return;
    if (!A.carded) { A.carded = 1; ZARM.card(sc); }
    /* the sword */
    if (A.ring >= 0) A.ring += dt; if (A.ring > ZARM.RING[1]) { A.ring = -1; A.combo = 0; }
    if (J(A.keys.SPACE)) A.q = 0.3; if (A.q > 0) A.q -= dt; if (A.q > 0 && A.atk <= 0) { A.q = 0; var inRing = A.ring >= ZARM.RING[0] && A.ring <= ZARM.RING[1]; A.atk = 0.35; A.combo = inRing ? A.combo + 1 : 1; A.ring = 0;
      if (d < T * ZARM.REACH) { var dmg = 4 + A.combo * 2; ZARM.say(sc, D.x, D.y - 52, A.combo >= 2 ? 'Combo ×' + A.combo + '!' : '-' + dmg, A.combo >= 2 ? '#7ff5e6' : '#ffffff'); sc.tweens.add({ targets: A, wob: 1, duration: 1 }); A.hitT = 0.25;
        if (A.combo >= 3) { A.best = 3; A.combo = 0; A.ring = -1; ZARM.say(sc, x, y - 60, '⚔ A full combo!', '#ffe27a'); } } }
    if (A.atk > 0) { A.atk -= dt; try { _heroAnimate(sc, sc.bSprite, sc.bWalkSt, 0, 0, dt, Math.max(0.01, A.atk), 0); } catch (e) {} }
    /* the shield */
    try { if (typeof _heroShieldTick === 'function') { sc.keys.SHIFT = A.keys.SHIFT; _heroShieldTick(sc, x, y); } } catch (e) {}
    if (sc._shielding && A.shieldAt < 0) A.shieldAt = 0; if (!sc._shielding) A.shieldAt = -1; else A.shieldAt += dt;
    /* Sven swings back, while you stand near him */
    if (d < T * 2.6) { if (A.tell < 0) { A.blowT -= dt; if (A.blowT <= 0) { A.tell = 0; A.mark = domText(sc, D.x, D.y - 64, '!', { fontSize: '20px', color: '#ffd84a', fontFamily: 'Georgia', stroke: '#2a1a00', strokeThickness: 4 }).setOrigin(0.5).setDepth(9500); } }
      else { A.tell += dt; if (A.tell >= ZARM.TELL) { A.tell = -1; A.blowT = ZARM.BLOW_EVERY; if (A.mark) { A.mark.destroy(); A.mark = null; }
          if (sc._shielding && A.shieldAt <= ZARM.PERFECT) { A.perfect++; ZARM.say(sc, x, y - 56, '🛡 Perfect block!', '#7ff5e6'); try { _heroShieldFlash(sc, x, y, true); } catch (e) {} }
          else if (sc._shielding) { ZARM.say(sc, x, y - 56, '🛡 Blocked — a little later next time', '#cfe8ff'); try { _heroShieldFlash(sc, x, y, false); } catch (e) {} }
          else { ZARM.say(sc, x, y - 56, 'Thwack! (Sven only bruises pride)', '#ffb0a0'); if (!(ps && ps.equip && ps.equip.shield) && !A.said) { A.said = true; ZARM.say(sc, D.x, D.y - 80, 'Equip a shield to block', '#ffe9a8'); } } } } }
    else if (A.tell >= 0) { A.tell = -1; A.blowT = ZARM.BLOW_EVERY; if (A.mark) { A.mark.destroy(); A.mark = null; } }
    /* the ring of runes, and Sven's wobble */
    var g = A.g; g.clear(); if (A.ring >= ZARM.RING[0] && A.ring <= ZARM.RING[1]) { g.lineStyle(2, 0x7ff5e6, 0.9); g.strokeCircle(x, y - 10, 22); g.lineStyle(1, 0x7ff5e6, 0.4); g.strokeCircle(x, y - 10, 27); }
    if (A.hitT > 0) { A.hitT -= dt; g.fillStyle(0xffffff, A.hitT * 2); g.fillCircle(D.x, D.y - 26, 10 + (0.25 - A.hitT) * 30); }
    if (A.tell >= 0) { g.lineStyle(2, 0xffd84a, 0.4 + 0.5 * (A.tell / ZARM.TELL)); g.strokeCircle(D.x, D.y - 24, 18 + 10 * (A.tell / ZARM.TELL)); }
    if (!A.done && A.best >= 3 && A.perfect >= 1) { A.done = true; try { var S = typeof ZF170 !== 'undefined' ? ZF170.st(ps) : null; if (S) S.drill = 1; if (typeof ZF170 !== 'undefined' && ZF170.say) ZF170.say('Brask the Armorer', 'That is it — the chain and the turn. Sven has seen worse, but not from a first-timer. Now go and show the wolves.', { id: 'npc_armory' }); } catch (e) {} } }
};
(function () { if (!ZARM.on) return;
  try { var st = document.createElement('style'); st.textContent = 'body.ztouch-on #zpz-menu{left:61%}'; document.head.appendChild(st); } catch (e) {}
  setTimeout(function () { if (typeof BuildingScene === 'undefined') return; var B = BuildingScene.prototype, m0 = B._movePlayer, c0 = B.create;
    B.create = function () { var r = c0.apply(this, arguments); try { this._arm = null; if (this.building && this.building.type === 'armory') { ZARM.init(this); this.events.once('shutdown', ZARM.uncard); this.events.once('sleep', ZARM.uncard); } else ZARM.uncard(); } catch (e) {} return r; };
    B._movePlayer = function (dt) { var r = m0.apply(this, arguments); try { if (this._arm) ZARM.tick(this, dt); } catch (e) {} return r; }; }, 0);
})();
// ── Dec 23, night — the title painting shows its top (Kris: "i'm trying to assess if the volcano has embers going now, but i don't see the top of the
//    volcano"): the painting fills the screen and, on any screen wider than 3 : 2 (every phone held sideways, and 16 : 9 monitors), the part that
//    does not fit was cut a quarter from the top and three quarters from the bottom — and the volcano's mouth sits 37 px from the painting's top
//    edge (of 1024), so it was always off screen. Now nothing is cut from the top (all of it from the foreground at the bottom). ?tdy=0.25: as before.
window.ZTDY = (function () { var m = /[?&]tdy=([\d.]+)/.exec(location.search || ''); return m ? +m[1] : 0; })();
