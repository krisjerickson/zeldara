// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZU-smeltanim1224.js — Dec 24 (Kris: "this spinning water wheel is bad for the smelter. we need to create a full animation for this").
// ║ The Smeltery now plays its Gemini clip: the wheel turns, the flume's water pours over its paddles into the stream, the chimney smokes
// ║ and (once it is working) the forge mouth flickers. tools/anim/smelt_pack.py cut the two clips into assets/scenery/anim/ (12 frames a
// ║ second, a seamless loop); the strip is laid exactly over the still painting (the same width, the same foot) and the still is hidden, so
// ║ everything that knows the Smeltery (its door, the smelting, the outline behind it) keeps working. The ruin keeps its still, broken wheel.
// ║ Until the strips have loaded, or with ?smeltanim=0, the still painting stands as before.
// ═══════════════════════════════════════════════════════════════════════
var ZSMA = { on: !/[?&]smeltanim=0/.test(location.search), B: 'assets/scenery/anim/', j: null, im: {}, _p: null,
  MAP: { vb_smelt: 'wheel', vb_smelt_lit: 'wheel_lit' },
  load: function () { if (!ZSMA.on || ZSMA._p) return; ZSMA._p = fetch(ZSMA.B + 'smelt.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { if (!j) return; ZSMA.j = j;
      Object.keys(j).forEach(function (m) { var im = new Image(); im.onload = function () { ZSMA.im[m] = im; }; im.src = ZSMA.B + 'smelt_' + m + '.webp'; }); }).catch(function () {}); },
  tex: function (scene, m) { var M = ZSMA.j && ZSMA.j[m], key = 'zsma_' + m; if (!M || !ZSMA.im[m]) return null;
    if (!scene.textures.exists(key)) { try { scene.textures.addSpriteSheet(key, ZSMA.im[m], { frameWidth: M.cw, frameHeight: M.h }); } catch (e) { return null; } }
    return { key: key, M: M }; },
  /* every frame: put the strip over the still Smeltery, follow it if it is swapped (lit, ruin), step the frames */
  tick: function (ws, dt) { if (!ZSMA.on || !ws) return; var im = ws._zmSm, A = ws._zsma;
    if (A && (!im || A.still !== im || !im.active)) { try { A.sp.destroy(); } catch (e) {} ws._zsma = A = null; }
    if (!im || !im.active) return; var m = ZSMA.MAP[im._zid]; if (!m) return; if (!ZSMA.j) { ZSMA.load(); return; }
    if (!A) { var T = ZSMA.tex(ws, m); if (!T) return; var M = T.M, k = im.displayWidth / M.bw;
      var sp = ws.add.sprite(im.x, im.y, T.key, 0).setOrigin(M.mx / M.cw, M.foot / M.h).setScale(k).setDepth(im.depth);
      sp._zcv = im._zcv; sp._zid = im._zid; im.setVisible(false); ws._zsma = A = { sp: sp, still: im, M: M, t: Math.random() * M.n, m: m }; }
    if (!A.still.visible && A.sp.depth !== A.still.depth) A.sp.setDepth(A.still.depth);
    A.t += dt * A.M.fps * (ws._zmSmelting ? 1.4 : 1); var f = Math.floor(A.t) % A.M.n; if (f !== A._f) { A._f = f; A.sp.setFrame(f); } }
};
(function () { if (!ZSMA.on) return; setTimeout(ZSMA.load, 9000);
  if (typeof WorldScene === 'undefined') return; var u0 = WorldScene.prototype.update;
  WorldScene.prototype.update = function (t, dms) { var r = u0.apply(this, arguments); try { ZSMA.tick(this, Math.min(0.1, (dms || 16) / 1000)); } catch (e) { if (!ZSMA._w) { ZSMA._w = 1; console.warn('ZSMA', e); } } return r; };
})();
