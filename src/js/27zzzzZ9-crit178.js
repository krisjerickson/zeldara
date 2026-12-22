// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZ9-crit178.js — round 178d (Kris: "the butterflies need a gemini animation, the choppiness between sprite images is annoying.
// ║ let's request these and for other moving creatures that move fast enough that its annoying").
// ║ The world's butterflies, dragonflies, crows and gulls, and the bat swarm that crosses the abyss of the void sites, now flap with the
// ║ smooth loops cut from their Gemini clips (tools/critters/crit178_cut.py → assets/critters/crit_<who>.webp + crit.json): 16–47
// ║ frames played at the clip's own 24 a second instead of 4–8 painted frames. Each is sized to its painted figure and keeps the way it
// ║ moves (10n-critters): a gull or crow holds its wings spread while it glides, a resting butterfly beats slowly.
// ║ Until the strips have loaded (or with ?crit=0) the painted frames play as before.
// ═══════════════════════════════════════════════════════════════════════
var ZC178 = { on: !/[?&]crit=0/.test(location.search), B: 'assets/critters/', WHO: { butterflies: 'butterfly', dragonflies: 'dragonfly', gulls: 'gull', birds: 'crow' },
  REST: 0.35, j: null, im: {}, _p: null,
  load: function (who) { if (!ZC178.on) return; if (!ZC178._p) ZC178._p = fetch(ZC178.B + 'crit.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { ZC178.j = j; return j; }).catch(function () { return null; });
    ZC178._p.then(function (j) { if (!j || !j[who] || ZC178.im[who] !== undefined) return; ZC178.im[who] = null; var im = new Image(); im.onload = function () { ZC178.im[who] = im; }; im.src = ZC178.B + 'crit_' + who + '.webp'; }); },
  /* the strip as a Phaser sprite sheet (frames '0'…'n-1'); null until loaded */
  tex: function (scene, who) { if (!ZC178.on || !ZC178.j || !ZC178.j[who] || !ZC178.im[who]) return null; var key = 'zc178_' + who, M = ZC178.j[who];
    if (!scene.textures.exists(key)) { try { scene.textures.addSpriteSheet(key, ZC178.im[who], { frameWidth: M.fw, frameHeight: M.fh }); } catch (e) { return null; } }
    if (scene.anims && !scene.anims.exists(key)) { try { scene.anims.create({ key: key, frames: scene.anims.generateFrameNumbers(key, { start: 0, end: M.n - 1 }), frameRate: M.fps, repeat: -1 }); } catch (e) {} }
    return key; }
};
(function () { if (!ZC178.on) return;
  Object.keys(ZC178.WHO).forEach(function (f) { ZC178.load(ZC178.WHO[f]); });
  if (typeof ZCRIT !== 'undefined') { var look0 = ZCRIT.look;
    ZCRIT.look = function (scene, f) { var lk = look0.apply(this, arguments), who = ZC178.WHO[f]; if (!lk || !who) return lk; var key = ZC178.tex(scene, who); if (!key) return lk;
      var M = ZC178.j[who], tf = null; try { tf = scene.textures.getFrame(lk.key, lk.frame === undefined ? undefined : lk.frame); } catch (e) {}
      var paint = tf ? Math.max(tf.realWidth || tf.width, tf.realHeight || tf.height) * Math.abs(lk.s) * 0.92 : M.ref * 0.5;      // the painted figure's size in the world
      return { key: key, n: M.n, ox: M.ax, oy: M.ay, s: paint / M.ref, frame: '0', vid: M, who: who }; }; }
  if (typeof WorldScene !== 'undefined' && WorldScene.prototype._zcStep) { var step0 = WorldScene.prototype._zcStep;
    WorldScene.prototype._zcStep = function (c, dt, t) { var r = step0.apply(this, arguments), M = c.lk && c.lk.vid; if (!M) return r;
      var sp = c.st === 'rest' ? ZC178.REST : 1; c.vt = (c.vt === undefined ? Math.random() * 3 : c.vt) + Math.min(dt, 0.1) * sp;
      var fi = (c.f === 'gulls' || c.f === 'birds') && c.st === 'glide' ? M.open : Math.floor(c.vt * M.fps) % M.n;
      try { c.im.setFrame(String(fi)); c.im.setScale(c.lk.s); } catch (e) {} return r; }; }
})();
