// ╔══════════════════════════════════════════════════════════════════════════════════════════════════════╗
// ║ 27zzzzZF-pt1223.js — fixes from the deep play-test of Dec 23 (run 2, doc 152), redone from its report   ║
// ║  1. The black screen at a site door. The site screen is on the pause list (run 1); when it closes,     ║
// ║     _resumeAll asks Phaser to resume the World just after _enterSite asked it to sleep. Both go into   ║
// ║     Phaser's scene queue, sleep first, and Phaser's resume() of a sleeping scene sets it running again ║
// ║     while it stays invisible: the World runs on top of the site, the round-170 watchdog then stops the ║
// ║     site, and the screen stays black. Now: _resumeAll leaves out a scene with a sleep or stop waiting  ║
// ║     in the queue; a resume never wakes a sleeping play scene; and a World found running but invisible  ║
// ║     while a site, island or building runs is put back to sleep (it is never left that way on purpose). ║
// ║  2. Night on the Green brighter than day. The plaza's big rune light ("brightens near the hero":      ║
// ║     alpha × 2.6, scale × 1.35, and × 1.6 more at night) also cut a full hole in the night. Big rune    ║
// ║     lights (radius ≥ 150) now keep their own strength, day and night, and do not cut the night.       ║
// ║ ?pt1223=0 turns both off.                                                                              ║
// ╚══════════════════════════════════════════════════════════════════════════════════════════════════════╝
var ZPT1223 = { on: true, BIG: 150, PLAY: ['Dungeon', 'Island', 'Building', 'CryptRoom', 'GloryRoom', 'FeastHall', 'Sky', 'VolcanoBossRush'] };
(function () {
  try { if (/[?&]pt1223=0\b/.test(location.search)) ZPT1223.on = false; } catch (e) {}
  if (typeof window === 'undefined') return;
  var SLEEPING = 7, RUNNING = 5;      /* Phaser.Scenes.SLEEPING / RUNNING (Phaser 4.2.1) */
  if (typeof Phaser !== 'undefined' && Phaser.Scenes) { if (Phaser.Scenes.SLEEPING !== undefined) SLEEPING = Phaser.Scenes.SLEEPING; if (Phaser.Scenes.RUNNING !== undefined) RUNNING = Phaser.Scenes.RUNNING; }
  ZPT1223.pending = function (k) { var M = typeof game !== 'undefined' && game && game.scene, Q = M && M._queue; if (!Q) return false;
    for (var i = 0; i < Q.length; i++) { var e = Q[i]; if (e && e.keyA === k && (e.op === 'sleep' || e.op === 'stop' || e.op === 'remove')) return true; } return false; };
  // 1a. _resumeAll: skip a scene that is about to sleep or stop
  if (typeof _resumeAll === 'function' && typeof _PAUSE !== 'undefined') {
    var r0 = window._resumeAll || _resumeAll;
    window._resumeAll = function () { if (ZPT1223.on && _PAUSE && _PAUSE.scenes) _PAUSE.scenes = _PAUSE.scenes.filter(function (k) { return !ZPT1223.pending(k); }); return r0.apply(this, arguments); };
  }
  // 1b. a resume never turns a sleeping play scene into a running, invisible one (wake does that, and shows it)
  if (typeof Phaser !== 'undefined' && Phaser.Scenes && Phaser.Scenes.Systems) {
    var SY = Phaser.Scenes.Systems.prototype, rs0 = SY.resume;
    SY.resume = function (data) { if (ZPT1223.on && this.settings && this.settings.status === SLEEPING) return this; return rs0.apply(this, arguments); };
  }
  // 1c. the repair: a World running but not shown while a site, island or building runs goes back to sleep
  var hit = 0;
  setInterval(function () { if (!ZPT1223.on || typeof game === 'undefined' || !game || !game.scene || !game.scene.getScene) return;
    var w = game.scene.getScene('World'); if (!w || !w.sys || !w.sys.settings) { hit = 0; return; }
    var st = w.sys.settings, bad = st.status === RUNNING && st.visible === false && ZPT1223.PLAY.some(function (k) { return game.scene.isActive(k); });
    if (!bad) { hit = 0; return; } if (++hit < 2) return; hit = 0;
    try { w.sys.sleep(); if (typeof ZDIAG !== 'undefined' && ZDIAG.note) ZDIAG.note('pt1223: World was running unseen over a site; put back to sleep'); } catch (e) {} }, 250);
  // 2. big rune lights: steady, and out of the night's cut-outs
  if (typeof WorldScene !== 'undefined') {
    var W = WorldScene.prototype, m0 = W._wrMount, u0 = W._updateChunks;
    W._wrMount = function () { var ch = m0.apply(this, arguments); if (ZPT1223.on && ch && ch.react) ch.react.forEach(function (o) { var L = o._base; if (L && L.react && L.rune && L.r >= ZPT1223.BIG) { o._zbig = true; L.noCut = true; } }); return ch; };
    W._updateChunks = function () { var r = u0.apply(this, arguments); if (!ZPT1223.on || !this._wr || !this._wr.chunks) return r; var self = this;
      this._wr.chunks.forEach(function (ch) { (ch.react || []).forEach(function (o, i) { if (!o._zbig) return; var L = o._base, k = typeof ZL161 !== 'undefined' && ZL161.react ? ZL161.react(i, self) : 1;
        o.setAlpha(Math.min(1, L.a * 0.8 * k)); o.setScale(L.r / 64); }); });
      return r; };
  }
})();
