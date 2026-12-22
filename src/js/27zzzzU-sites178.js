// ── Round 178 · Adventure sites: Tab for the stairs, secret rooms kept secret (Kris, Dec 21).
//  1. "when you touch the stairs, you are forced to go down the stairs, before you press tab. You should need to press tab to go from 1 floor
//     to another." Round 147's walk-on stairs (ZS147G.stairs, every new-format floor) are off: the stairs show "[Tab] Go down…" and only Tab
//     (or the touch Tab button) takes you, with the same checks as before — a sealed stair, the crowd or the wardens on it — and the same fade.
//  2. "the secret room was able to be seen from the map before you found the entrance. Secret rooms should not show up on the map or the
//     screen until you've solved the entrance." See ZSEC178 below.
var ZST178 = { on: true };
(function () {
  if (typeof ZS147G === 'undefined' || typeof DungeonScene === 'undefined') return;
  ZS147G.WALK = false;
  var st0 = ZS147G.stairs; ZS147G.stairs = function (sc) { if (ZST178.on && !ZS147G.WALK) return; return st0.apply(this, arguments); };
  var DP = DungeonScene.prototype, in0 = DP._interact;
  DP._interact = function () { var self = this;
    try { if (ZST178.on && ZS147G.on && !this._trialRun && !this._pzGo && !this._playerDead) {
        var T = ZS147G.T(), O = ZS147G.near && ZS147G.near(this), I = (this.interactables || []).find(function (i) { return !i.opened && (i.type === 'stairs_down' || i.type === 'stairs_up') && Math.hypot(self.px - i.x, self.py - i.y) < T * 1.8; });
        if (I && !(O && Math.hypot(this.px - O.x, this.py - O.y) <= Math.hypot(this.px - I.x, this.py - I.y))) { var go = I.type === 'stairs_down' ? 'down' : 'up';
          if (go === 'down' && ZS147G.sealed(this)) return in0.apply(this, arguments);      /* says it is sealed */
          if (go === 'down' && typeof ZRUSH !== 'undefined' && typeof ZR151 !== 'undefined' && ZR151.on && ZR151.STAIRS) { var B = ZRUSH.blocked(this);
            if (B) { showNotif(B.some(function (m) { return m._r151ward; }) ? '🛡 The wardens hold the stairs — beat them to go down.' : '⚔ The monsters crowd the stairs — ' + B.length + ' are on you here. Thin them out to get through.', '#ff9a70'); return; } }
          this._pzGo = 1; var sc = this, fire = function () { try { ZS147G.take(sc, go); } catch (e) { sc._pzGo = 0; } };
          try { this.cameras.main.fadeOut(160, 0, 0, 0); this.time.delayedCall(170, fire); } catch (e) { fire(); } return; } } } catch (e) { console.warn('ZST178', e); }
    return in0.apply(this, arguments); };
  var pr0 = DP._updateInteractPrompt; DP._updateInteractPrompt = function () { var r = pr0.apply(this, arguments);
    try { if (ZST178.on && this.interactPrompt && this.interactPrompt.visible && /^\[walk on\] /.test(this.interactPrompt.text || '')) this.interactPrompt.setText(this.interactPrompt.text.replace('[walk on] ', '[Tab] ')); } catch (e) {} return r; };
})();
// 2 · Secret rooms stay secret: the floor's fog was lifted in a circle round you, through walls, so the hidden room behind a cracked wall was
//     "explored" (on the map, the minimap and the screen's darkness) as soon as you walked past it. Now each hidden room's cells (found by
//     flooding from inside it, not through its door) stay unexplored until its door opens — also in fog kept in an older save.
var ZSEC178 = { on: true, MAX: 500,
  rooms: function (sc) { var key = sc.siteId + '_' + sc.floor + '_' + (sc._lab ? 1 : 0); if (sc._sec178 && sc._sec178k === key && sc._sec178d === sc.dtiles) return sc._sec178; var out = []; sc._sec178 = out; sc._sec178k = key; sc._sec178d = sc.dtiles; var m = sc._lab, S = m && m.site && m.site.secrets, T = sc.dtiles; if (!S || !T) return out;
    S.forEach(function (s, i) { if (!s || s[2] !== 'room' || !s[3]) return; var seen = {}, q = [s[3]], cells = [], esc = false, door = s[1] * DW + s[0];
      while (q.length && !esc) { var p = q.pop(), x = p[0], y = p[1], k = y * DW + x; if (x < 0 || y < 0 || x >= DW || y >= DH || seen[k] || k === door) continue; seen[k] = 1;
        var t = T[y] && T[y][x]; if (t === undefined || t === DNG.WALL) continue; if (t === DNG.UP) { esc = true; break; } cells.push(k); if (cells.length > ZSEC178.MAX) { esc = true; break; }
        q.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]); }
      if (esc || !cells.length) return;
      out.push({ i: i, cells: cells }); });
    return out; },
  shut: function (sc) { var F = sc._dngFogExplored; if (!ZSEC178.on || !F) return false; var live = sc._zspSecrets || [], ch = false;
    ZSEC178.rooms(sc).forEach(function (R) { var s = live[R.i]; if (s && s.open) return; R.cells.forEach(function (k) { if (F[k]) { F[k] = 0; ch = true; } }); }); return ch; }
};
(function () { if (typeof DungeonScene === 'undefined') return; var DP = DungeonScene.prototype, rv0 = DP._dngRevealFog;
  if (rv0) DP._dngRevealFog = function (force) { var self = this, F = this._dngFogExplored;
    /* lift the fog as before, then put it back over any hidden room still shut (before it is drawn and saved) */
    if (F && ZSEC178.on && ZSEC178.rooms(this).length) { var rd = this._dngRedrawFog; this._dngRedrawFog = function () { ZSEC178.shut(self); return rd.apply(self, arguments); };
      try { var r = rv0.apply(this, arguments); if (ZSEC178.shut(this)) { rd.call(this); try { var ps = this.worldScene.playerState; if (ps.dungeonFog && !this._inspect) ps.dungeonFog[this.siteId + '_' + this.floor] = _fogPack(F); } catch (e) {} } return r; } finally { delete this._dngRedrawFog; } }
    return rv0.apply(this, arguments); };
  var op0 = DP._zspOpen; if (op0) DP._zspOpen = function (s) { var r = op0.apply(this, arguments); try { this._dngRevealFog(true); } catch (e) {} return r; };
})();
// 3 · The monsters' little dots (MX.fxDot: dust, charge sparks, channelling) wear the painted mote, like the rest of the round-48 effects.
(function () { if (typeof MX === 'undefined' || typeof ZFX === 'undefined') return; var d0 = MX.fxDot;
  MX.fxDot = function (A, x, y, col, a) { if (!ZFX.has('fx_mote')) return d0.apply(this, arguments); var c = A.scene.add.circle(x + (Math.random() - 0.5) * 8, y, 2.5, MX.col(col), a || 0.8).setDepth(A.depth(y) - 0.01);
    ZFX.dress(c, 'fx_mote', { k: 3.4, a: 0.9, blend: 'add' }); A.scene.tweens.add({ targets: c, alpha: 0, duration: 700, onComplete: function () { c.destroy(); } }); }; })();
// 4 · "Battling Quillmoth the Page Warden … it super glitched when starting the battle, and your movement got stopped and stuck, and the boss
//     is too small". Stuck: the monster block (16k ZMB.box) read the boss's hurt rig, which a side site's guardian (round 175 G1: the elite's
//     figure standing in until its own painting) does not have — every step threw, so the hero could not move (fixed in 16k for every boss
//     without a rig). Too small: those guardians stood at the elite's size; they are drawn half again as large (and their box grows with them).
var ZSG178 = { on: true, K: 1.5 };
(function () { if (typeof ZG175 === 'undefined' || !ZG175.key) return; var k0 = ZG175.key;
  /* its reach (hit box, the block at its feet) half again as wide; the figure itself is scaled once it stands (below) */
  ZG175.key = function (siteId, sec) { var k = k0.apply(this, arguments);
    try { if (ZSG178.on && k && MDEFS[k] && !MDEFS[k]._sg178) MDEFS[k] = Object.assign({}, MDEFS[k], { r: Math.round((MDEFS[k].r || 14) * ZSG178.K), _sg178: 1 }); } catch (e) {}
    return k; }; })();
(function () { if (typeof DungeonScene === 'undefined') return; var u0 = DungeonScene.prototype.update;
  DungeonScene.prototype.update = function () { var r = u0.apply(this, arguments);
    try { var sc = this; if (ZSG178.on && this.monsters) this.monsters.forEach(function (m) { if (m && m.def && m.def.sideGuardian && !m._sg178 && m.cont && m.cont.scene) { var now = Date.now(); if (!m._sg178t) m._sg178t = now; if (now - m._sg178t < 2500 || (sc.tweens && sc.tweens.isTweening && sc.tweens.isTweening(m.cont))) return; m._sg178 = 1; var Sx = m.cont._zlS ? m.cont._zlS[0] : m.cont.scaleX, Sy = m.cont._zlS ? m.cont._zlS[1] : m.cont.scaleY; m.cont.setScale(Sx * ZSG178.K, Sy * ZSG178.K); m.cont._zlS = [Sx * ZSG178.K, Sy * ZSG178.K];      /* the life layer (ZLOOK.alive) breathes round this size, so it keeps it */ } }); } catch (e) {}
    return r; }; })();
// 5 · "the keeper … pulsing with the name above it at a very high frame rate, like 5 hertz, as you moved and it moved": its "⚜ The Keeper"
//     label followed the height of its walk (the figure's squash-and-stretch, a few times a second), so the name bobbed with every step. The
//     label now keeps one height (the Keeper's size when it was made) and only follows the Keeper's place. (The same frame fault as Quillmoth's,
//     4 above, also hit any boss-sized foe without a rig whenever you walked near it — fixed for all.)
(function () { if (typeof ZK153 === 'undefined' || !ZK153.tick) return; var t0 = ZK153.tick;
  ZK153.tick = function (sc) { var r = t0.apply(this, arguments); try { var a = sc && sc._k153; if (a && a._k153t && !a.dead && a.hp > 0) { if (a._k153sy === undefined) a._k153sy = a.cont ? Math.abs(a.cont.scaleY) : 1; a._k153t.setPosition(Math.round(a.x), Math.round(a.y - 46 * a._k153sy)); } } catch (e) {} return r; }; })();
// 6 · The life layer's walking bounce (ZLOOK.alive, round 154: a monster squashes and stretches 6 % about three times a second while it moves)
//     is what made the Keeper — a big figure — seem to pulse as it walked. Big foes (bosses, side-site guardians, the Keeper, Alphas, elites)
//     now only breathe; everyone else bounces half as much and a little slower.
(function () { if (typeof ZLOOK === 'undefined' || !ZLOOK.alive) return; var a0 = ZLOOK.alive;
  if (ZLOOK.P && ZLOOK.P.alive) ZLOOK.P.alive.bob = 0.03;
  ZLOOK.alive = function (o, t, moving, ph) { if (o && o._zlBig) moving = false; else if (moving && o) { t = t * 0.7; } return a0.call(this, o, t, moving, ph); };
  if (typeof DungeonScene === 'undefined') return; var u0 = DungeonScene.prototype.update;
  DungeonScene.prototype.update = function () { var r = u0.apply(this, arguments);
    try { (this.monsters || []).forEach(function (m) { if (m && m.cont && m.cont._zlBig === undefined) m.cont._zlBig = !!(m.isBoss || m.alpha || m._k153 || (m.def && (m.def.boss || m.def.elite || m.def.sideGuardian))); }); if (this._k153 && this._k153.cont) this._k153.cont._zlBig = true; } catch (e) {}
    return r; }; })();
