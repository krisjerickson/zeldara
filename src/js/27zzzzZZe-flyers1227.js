// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZZe-flyers1227.js — Dec 27: THE FLYERS' MOVES, CHAINED (Kris, Dec 22: "one gemini loop per creature always in the same
// ║ orientation looks weird — 5 animations per creature that can each flow into the others, played in a random order"; Lab fly1227 ✓).
// ║ Each flyer (butterfly, dragonfly, crow, gull, the void's bats) has its loop (27zzzzZ9-crit178) and four more moves Gemini made from the
// ║ same painted pose (tools/critters/crit1227_moves.py → assets/critters/crit_<who>_<move>.webp, crit.json[who].moves): banking left and
// ║ right, gliding, hovering, darting, climbing, soaring, the bats diving, drifting, scattering, swirling. When a move ends the next is
// ║ drawn at random (never the same move twice running; the loop counts as one of the five). A gliding gull or crow picks its glide or soar.
// ║ Each move plays at the size and spot of the loop. Until a move's strip has loaded, the loop plays. Off: ?fly1227=0.
// ═══════════════════════════════════════════════════════════════════════
var ZFLY = { on: !/[?&]fly1227=0/.test(location.search) && typeof ZC178 !== 'undefined' && ZC178.on, im: {}, GLIDE: { gull: ['soar', 'flap'], crow: ['glide', 'climb'] },
  load: function (who) { var M = ZC178.j && ZC178.j[who] && ZC178.j[who].moves; if (!M) return; Object.keys(M).forEach(function (mv) { var k = who + '_' + mv; if (ZFLY.im[k] !== undefined) return; ZFLY.im[k] = null;
      var im = new Image(); im.onload = function () { ZFLY.im[k] = im; }; im.src = ZC178.B + 'crit_' + k + '.webp'; }); },
  tex: function (scene, who, mv) { var k = who + '_' + mv, im = ZFLY.im[k], M = ZC178.j && ZC178.j[who] && ZC178.j[who].moves && ZC178.j[who].moves[mv]; if (!im || !M) return null; var key = 'zc178_' + k;
    if (!scene.textures.exists(key)) { try { scene.textures.addSpriteSheet(key, im, { frameWidth: M.fw, frameHeight: M.fh }); } catch (e) { return null; } } return key; },
  next: function (c, who) { var M = ZC178.j[who].moves || {}, L = Object.keys(M).concat(['']), pick;
    var g = ZFLY.GLIDE[who]; if (g && c.st === 'glide') { var gl = g.filter(function (m) { return M[m]; }); if (gl.length) L = gl; }
    for (var t = 0; t < 6; t++) { pick = L[Math.floor(Math.random() * L.length)]; if (pick !== c.fm) break; } return pick; },
  step: function (scene, c, dt) { var lk = c.lk, V = lk && lk.vid, who = lk && lk.who; if (!V || !who || !c.im || !V.moves) return;
    if (c.ft === undefined) { c.ft = Math.random() * 2; c.fm = ''; c.fd = V.n / V.fps; }
    c.ft += Math.min(dt, 0.1);
    if (c.ft >= c.fd) { var nx = ZFLY.next(c, who), key = nx ? ZFLY.tex(scene, who, nx) : null; if (nx && !key) nx = '';
      c.fm = nx; c.ft = 0; var M = nx ? V.moves[nx] : V; c.fd = Math.max(0.8, M.n / M.fps); c.fk = key; }
    if (!c.fm) { if (c._fmOn) { c._fmOn = false; try { c.im.setTexture(lk.key, '0').setOrigin(lk.ox, lk.oy); } catch (e) {} } return; }      /* the loop: 27zzzzZ9 drives its frames */
    var Mv = V.moves[c.fm], fi = Math.min(Mv.n - 1, Math.floor(c.ft * Mv.fps));
    try { if (!c._fmOn || c.im.texture.key !== c.fk) { c.im.setTexture(c.fk, String(fi)).setOrigin(Mv.ax, Mv.ay); c._fmOn = true; } else c.im.setFrame(String(fi)); c.im.setScale(lk.s); } catch (e) { c.fm = ''; } }
};
(function () { if (!ZFLY.on) return;
  var p = ZC178._p || (ZC178.load('butterfly'), ZC178._p); if (p && p.then) p.then(function (j) { if (j) Object.keys(j).forEach(ZFLY.load); });
  if (typeof WorldScene !== 'undefined' && WorldScene.prototype._zcStep) { var s0 = WorldScene.prototype._zcStep;
    WorldScene.prototype._zcStep = function (c, dt, t) { var r = s0.apply(this, arguments); try { ZFLY.step(this, c, dt); } catch (e) {} return r; }; }
})();
