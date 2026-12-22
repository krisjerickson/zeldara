// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZA-bed178.js — round 178d (Kris: "We also need a full Gemini animation for the hero going into the bed, sleeping, and
// ║ getting out of bed"; Game Bible B12). At your bed (Tab) the hero now climbs in, sleeps and gets up as the Gemini clips show it
// ║ (wave B, cut by tools/anim/bed178_pack.py into assets/hero/bed/: 12 frames a second, the bed 160 px tall on the cell's left and
// ║ bottom edges, so the strip lies exactly over the painted bed it replaces). The lights go down while you sleep and come back up
// ║ before you get out, as before; you wake healed, the day moves on and the game saves.
// ║ Zoldor's getting-up is his going-to-bed played backwards until a new clip is made (his came back as a different man).
// ║ Until the strips have loaded, or with ?bed=0, the round-44 sleep plays.
// ═══════════════════════════════════════════════════════════════════════
var ZBED178 = { on: !/[?&]bed=0/.test(location.search), B: 'assets/hero/bed/', SLEEP: 3.2, j: null, im: {}, _p: null,
  load: function () { if (!ZBED178.on || ZBED178._p) return; ZBED178._p = fetch(ZBED178.B + 'bed.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { if (!j) return; ZBED178.j = j;
      Object.keys(j).forEach(function (h) { Object.keys(j[h]).forEach(function (m) { var k = h + '_' + m, im = new Image(); im.onload = function () { ZBED178.im[k] = im; }; im.src = ZBED178.B + k + '.webp'; }); }); }).catch(function () {}); },
  /* the three moves of one hero as Phaser sprite sheets; null unless all three are loaded */
  tex: function (scene, hero) { var J = ZBED178.j && ZBED178.j[hero]; if (!J) return null; var out = {};
    for (var m of ['bed_in', 'sleep', 'bed_out']) { var M = J[m], k = hero + '_' + m, key = 'zbed_' + k; if (!M || !ZBED178.im[k]) return null;
      if (!scene.textures.exists(key)) { try { scene.textures.addSpriteSheet(key, ZBED178.im[k], { frameWidth: M.cw, frameHeight: M.h }); } catch (e) { return null; } }
      out[m] = { key: key, M: M }; }
    return out; }
};
(function () { if (!ZBED178.on) return; setTimeout(ZBED178.load, 12000);      /* after the first screens have loaded */
  if (typeof BuildingScene === 'undefined') return; var P = BuildingScene.prototype, rest0 = P._rest;
  P._rest = function () { if (this._resting) return; ZBED178.load(); var self = this, who = (typeof _heroWho === 'function' && _heroWho(this) === 'f') ? 'hero_f' : 'hero_m', T = ZBED178.tex(this, who);
    if (!T || !this._bedIms || !this._bedIms.length || !this.bCont || !(this._imap && this._imap.bed && this._imap.bed.pid === ((ZBED178.j && ZBED178.j.bed) || 'tf_bed'))) return rest0.apply(this, arguments);      /* only over the bed the clips show (bed.json's "bed"; Dec 22: the canopy-bed clips are retired — Kris: no pillars or canopy — so the round-44 sleep plays until the new if_bed clips are in) */
    var bb = null; this._bedIms.forEach(function (im) { var r = im.getBounds(); if (!bb || r.width * r.height > bb.width * bb.height) bb = r; }); if (!bb || bb.width < 8) return rest0.apply(this, arguments);
    var ps = this.worldScene.playerState, m = this._imap, B = { x: bb.x, y: bb.y, w: bb.width, h: bb.height };
    this._resting = true; if (typeof ZSAVE !== 'undefined') ZSAVE.auto('you slept'); if (this.interactPrompt) this.interactPrompt.setVisible(false);
    var k = B.h / (T.sleep.M.bedh || 160), foot = B.y + B.h, bd = Math.max.apply(null, [foot].concat(this._bedIms.map(function (im) { return im.depth; })));
    var sp = this.add.sprite(B.x, foot, T.bed_in.key, 0).setOrigin(0, 1).setScale(k).setDepth(bd + 0.5);
    this._bedIms.forEach(function (im) { im.setVisible(false); }); this.bCont.setVisible(false);
    var L0 = (this._lightIms || []).map(function (l) { return l.alpha; }), ov = this.add.rectangle(0, 0, m.w * LT, m.h * LT, 0x03040c, 0).setOrigin(0, 0).setDepth(9150), ev = null, tok = this._bedTok = (this._bedTok || 0) + 1, fin = false;
    var play = function (mv, done) { var D = T[mv], M = D.M, i = 0; sp.setTexture(D.key, 0); if (ev) ev.remove(); var me = ev = self.time.addEvent({ delay: 1000 / M.fps, loop: true, callback: function () { if (me !== ev || fin) return; i++;      /* a slow frame can fire a loop event twice in one step */
        if (i >= M.n) { if (M.loop) i = 0; else { me.remove(); ev = null; if (done) done(); return; } } sp.setFrame(i); } }); };
    var finish = function () { if (fin) return; fin = true; if (ev) { ev.remove(); ev = null; } sp.destroy(); ov.destroy(); self._bedIms.forEach(function (im) { im.setVisible(true); });
      self.bx = B.x + B.w + 14; self.by = B.y + B.h + 6; self.bCont.setPosition(self.bx, self.by).setDepth(self.by).setVisible(true); self.bdir = 'down';
      ps.hp = ps.maxHp; if (ps.maxMp) ps.mp = ps.maxMp; ps.slept = (ps.slept || 0) + 1; showNotif('💤 You wake up rested — HP fully restored!', '#44ffaa'); self.worldScene._emitUI(); self._resting = false; };
    play('bed_in', function () {
      play('sleep');
      self.tweens.add({ targets: ov, fillAlpha: 0.8, duration: 900, ease: 'Sine.inOut' });
      (self._lightIms || []).forEach(function (l) { self.tweens.killTweensOf(l); self.tweens.add({ targets: l, alpha: l.alpha * 0.12, duration: 900 }); });
      var z = 0; self.time.addEvent({ delay: 650, repeat: 4, startAt: 200, callback: function () { z++; var cx = B.x + B.w * 0.5, t = domText(self, cx + 8 + z * 3, B.y + 4, z % 2 ? 'z' : 'Z', { fontSize: (8 + z * 2) + 'px', color: '#cfe0ff', fontFamily: 'Segoe UI', stroke: '#000', strokeThickness: 2 }).setOrigin(.5).setDepth(9300);
        self.tweens.add({ targets: t, y: B.y - 26, x: cx + 20 + z * 4, alpha: 0, duration: 1500, onComplete: function () { t.destroy(); } }); } });
      self.time.delayedCall(ZBED178.SLEEP * 1000, function () {
        self.tweens.add({ targets: ov, fillAlpha: 0, duration: 900, ease: 'Sine.inOut' }); (self._lightIms || []).forEach(function (l, i) { self.tweens.add({ targets: l, alpha: L0[i], duration: 900 }); });
        self.time.delayedCall(700, function () { play('bed_out', finish); }); }); });
    var M = T.bed_in.M, O = T.bed_out.M; self.time.delayedCall((M.n / M.fps + ZBED178.SLEEP + 0.7 + O.n / O.fps + 2) * 1000, function () { if (self._bedTok === tok) finish(); });      /* never stuck in bed */
  };
})();
