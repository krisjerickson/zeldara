// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZP-picks1223.js — Kris's Lab picks on the deep play-tests (runs 1 and 2), Dec 23:
// ║  1. Night in the village (f1223_night: "C, but 70% instead of 60% and half, as suggested"): each lamp's cut through the night at 70 % of
// ║     its strength (the streets dim between lamps, a pool at each), and the Green's own glow-mask at half.
// ║  2. Arriving on a site floor (f1223_arrive: "arrive on the landing for the stairs, right below the stairs … on top of the stairs, not
// ║     behind them, so no outline"): you stand on the open floor straight below the stairs you came by, in front of them.
// ║  3. Floors (f1222_floors: "B, but also use realm flooring where it makes sense"): towers, mage towers and castles are paved — each
// ║     realm its own stone (Gildenmark flagstones, Fernheim mossy stone, Cragland grey stone, Cinderheim basalt); the mines (the Gilded Adit)
// ║     packed earth with plank walks. Caves and dungeons keep their natural ground.
// ║  4. Labels never overlap (f1223_labels: "never have overlapping labels … also for mobile and smaller screens"): every frame, after the
// ║     world labels are placed on screen, any label that would cover another is lifted just above it — the prompts ([Tab] … / Tap …) move,
// ║     the names stay. Desktop, phone and any zoom alike, in every scene that has world labels.
// ║  Switches: ?night1223=0 · ?arrive1223=0 · ?floors1223=0 · ?labels1223=0.
// ═══════════════════════════════════════════════════════════════════════
var ZPK1223 = { off: function (k) { try { return new RegExp('[?&]' + k + '=0').test(location.search || ''); } catch (e) { return false; } },
  LAMP: 0.7, GREEN: 0.5,
  STONE: { 1: 'tx_f_flag', 2: 'tx_ed_mossy', 3: 'tx_ed_stone', 4: 'tx_ed_basalt' }, EL_R: { grass: 1, water: 2, earth: 3, storm: 3, fire: 4, shadow: 4 },
  PROMPT: /^(\[Tab\]|👆|Tap\b|\[walk on\]|\[Space\]|Press )/
};
(function () {
  setTimeout(function () {
    /* 1 · night */
    if (!ZPK1223.off('night1223') && typeof ZV160 !== 'undefined') {
      if (ZV160.lamps) { var l0 = ZV160.lamps; ZV160.lamps = function (ws) { var h = ws && ws._holeImg; if (!h) return l0.apply(this, arguments); var sa = h.setAlpha; h.setAlpha = function (a) { return sa.call(this, a * ZPK1223.LAMP); }; try { return l0.apply(this, arguments); } finally { h.setAlpha = sa; } }; }
      if (ZV160.green) { var g0 = ZV160.green; ZV160.green = function (ws) { var Q = ws && ws._v160, m = Q && Q.gmask; if (!m) return g0.apply(this, arguments); var sa = m.setAlpha; m.setAlpha = function (a) { return sa.call(this, a * ZPK1223.GREEN); }; try { return g0.apply(this, arguments); } finally { m.setAlpha = sa; } }; } }
    /* 2 · arriving below the stairs */
    if (!ZPK1223.off('arrive1223') && typeof DungeonScene !== 'undefined' && DungeonScene.prototype._buildLabFloor) { var b0 = DungeonScene.prototype._buildLabFloor;
      DungeonScene.prototype._buildLabFloor = function () { var r = b0.apply(this, arguments); try { ZPK1223.below(this); } catch (e) { console.warn('arrive1223', e); } return r; }; }
    /* 3 · floors */
    if (!ZPK1223.off('floors1223') && typeof ZSPP !== 'undefined' && ZSPP.paint && ZSPP.th) { var p0 = ZSPP.paint, t0 = ZSPP.th;
      ZSPP.paint = function (F, site) { ZPK1223._site = site; try { return p0.apply(this, arguments); } finally { ZPK1223._site = null; } };
      ZSPP.th = function (id, el) { var th = t0.apply(this, arguments), s = ZPK1223._site; if (!s || s.id !== id) return th; var o = Object.assign({}, th);
        if (s.mine) { o.fb = o.fn = 'tx_dirt'; o.f2b = o.f2n = 'tx_f_planks'; }
        else if (/^(tower|castle|mage)$/.test(s.type || '') || s.castle || s.mage) { var r = s.section || ZPK1223.EL_R[s.el || el] || 1, st = ZPK1223.STONE[r] || 'tx_f_flag'; o.fb = o.fn = st; o.f2b = o.f2n = st; }
        return o; }; }
    /* 4 · labels */
    if (!ZPK1223.off('labels1223') && typeof _dtxProject === 'function') { var d0 = _dtxProject;
      _dtxProject = function (scene) { d0.apply(this, arguments); try { ZPK1223.lay(scene); } catch (e) {} }; }
  }, 0);
  /* the floor straight below the stairs, in front of them */
  ZPK1223.below = function (sc) { if (!sc._spawnPt || !sc.dtiles) return; var t = sc.dtiles, W = t[0].length, H = t.length, F = DNG.FLOOR, seen = sc._labReach;
    var st = sc._arriveAt === 'exit' ? (sc.stairsDownTile || null) : (sc.stairsUpTile || null);
    if (!st && sc._arriveAt === 'exit') { for (var y = 0; y < H && !st; y++) for (var x = 0; x < W; x++) if (t[y][x] === DNG.DOWN) { st = { x: x, y: y }; break; } }
    if (!st) return; var ok = function (x, y) { return y > 0 && y < H - 1 && x > 0 && x < W - 1 && t[y][x] === F && (!seen || seen[y * W + x]); };
    var C = [[0, 1], [0, 2], [1, 1], [-1, 1], [1, 2], [-1, 2], [0, 3], [2, 1], [-2, 1], [1, 0], [-1, 0]];
    for (var i = 0; i < C.length; i++) { var X = st.x + C[i][0], Y = st.y + C[i][1]; if (ok(X, Y)) { sc._spawnPt = { x: X * TILE + TILE / 2, y: Y * TILE + TILE - 6 }; sc._zArr1223 = { x: X, y: Y, from: st }; return; } } };
  /* lift any label that would cover another; the prompts give way to the names */
  ZPK1223.lay = function (scene) { var L = scene._dtx; if (!L || L.length < 2) return; var fr = (scene._zlayF = (scene._zlayF || 0) + 1);
    var vis = L.filter(function (t) { return t.active && t._el && t._el.style.display !== 'none' && t.scrollFactorX !== 0; });
    if (fr % 2 === 0 || !scene._zlayK || scene._zlayK !== vis.length) { scene._zlayK = vis.length; var R = vis.map(function (t, i) { var b = t._el.getBoundingClientRect(), dy = t._zdy || 0; return { t: t, i: i, l: b.left, r: b.right, top: b.top - dy, bot: b.bottom - dy, p: ZPK1223.PROMPT.test(String(t.text || '')) ? 1 : 0 }; });
      R.sort(function (a, b) { return a.p - b.p || a.i - b.i; }); var placed = [];
      R.forEach(function (q) { var dy = 0, w = q.r - q.l, hgt = q.bot - q.top; if (w < 2 || hgt < 2) { q.t._zdy = 0; return; }
        for (var n = 0; n < 8; n++) { var hit = null; for (var k = 0; k < placed.length; k++) { var o = placed[k]; if (q.l < o.r - 1 && q.r > o.l + 1 && q.top + dy < o.bot - 1 && q.bot + dy > o.top + 1) { hit = o; break; } } if (!hit) break; dy = hit.top - q.bot - 2; }
        q.t._zdy = dy; placed.push({ l: q.l, r: q.r, top: q.top + dy, bot: q.bot + dy }); }); }
    vis.forEach(function (t) { var dy = t._zdy || 0; if (dy) t._el.style.transform += ' translateY(' + Math.round(dy) + 'px)'; }); };
})();
