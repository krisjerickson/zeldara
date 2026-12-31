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
// ║  Switches: ?night1223=0 · ?night1224=0 · ?arrive1223=0 · ?floors1223=0 · ?labels1223=0.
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
    /* 1b · Dec 24, the night budget (Kris: "at night, the village gets way too bright for many of the lanterns and spaces"; Bible §P).
       Every light cuts the night veil (the hero, windows, doors, lamps, the Green, the lighthouse, the watchman) and the cuts add up, so a
       busy street lost its night altogether. Now, after every cut of the frame, the veil is laid back over everything at a floor of
       FLOOR × night: a lamp's pool is lighter than the street, never daylight; and the lamps' own warm glows (ADD) are held to GLOW. */
    if (!ZPK1223.off('night1224') && typeof ZQF157 !== 'undefined' && ZQF157.night) { var q0 = ZQF157.night;
      ZQF157.night = function (ws) { var r = q0.apply(this, arguments); try { ZPK1223.budget(ws); } catch (e) { if (!ZPK1223._bw) { ZPK1223._bw = 1; console.warn('night1224', e); } } return r; }; }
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
  ZPK1223.FLOOR = 0.28; ZPK1223.GLOW = 0.6; ZPK1223.GREEN2 = 0.35;
  ZPK1223.budget = function (ws) { var n = ws._night || 0, rt = ws._darkRT; if (!rt || !rt.visible || n < 0.02) return;
    var ZD = ws._zfx && ws._zfx.key && typeof WZ_DESIGN !== 'undefined' ? WZ_DESIGN[ws._zfx.key] : null;
    rt.fill(hexNum((ZD && ZD.nightCol) || '#060a1c'), Math.min(1, ZPK1223.FLOOR * n)); var Q = ws._v160, wd = ws.wd;
    if (Q && Q.gmask && wd && wd.spawnX !== undefined) { Q.gmask.setAlpha(Math.min(1, ZPK1223.GREEN2 * n)); rt.erase(Q.gmask, wd.spawnX - rt.x, wd.spawnY - rt.y); }      /* the Green's tree keeps shining through */
    if (typeof ZENG !== 'undefined') ZENG.rtDone(rt); (Q && Q.lamps || []).forEach(function (im) { var g = im._v160g; if (!g || !g.visible) return; if (g._zpkA !== undefined && Math.abs(g.alpha - g._zpkA) < 1e-4) return; g.setAlpha(g.alpha * ZPK1223.GLOW); g._zpkA = g.alpha; }); };
  /* the floor straight below the stairs, in front of them */
  ZPK1223.below = function (sc) { if (!sc._spawnPt || !sc.dtiles) return; var t = sc.dtiles, W = t[0].length, H = t.length, F = DNG.FLOOR, seen = sc._labReach;
    var st = sc._arriveAt === 'exit' ? (sc.stairsDownTile || null) : (sc.stairsUpTile || null);
    if (!st && sc._arriveAt === 'exit') { for (var y = 0; y < H && !st; y++) for (var x = 0; x < W; x++) if (t[y][x] === DNG.DOWN) { st = { x: x, y: y }; break; } }
    if (!st) return; var ok = function (x, y) { return y > 0 && y < H - 1 && x > 0 && x < W - 1 && t[y][x] === F && (!seen || seen[y * W + x]); };
    var C = [[0, 1], [0, 2], [1, 1], [-1, 1], [1, 2], [-1, 2], [0, 3], [2, 1], [-2, 1], [1, 0], [-1, 0]];
    for (var i = 0; i < C.length; i++) { var X = st.x + C[i][0], Y = st.y + C[i][1]; if (ok(X, Y)) { sc._spawnPt = { x: X * TILE + TILE / 2, y: Y * TILE + TILE - 6 }; sc._zArr1223 = { x: X, y: Y, from: st }; return; } } };
  /* 2b · Dec 24 (Kris's screenshot at the dungeon's exit: the hero inside the arch, drawn behind it with his outline). Standing ON the
     stairs you are on top of them: drawn in front of the stairs picture, no outline. And the arch is solid — you cannot walk up through
     it and stand behind it (the tiles behind and beside the stairs block, unless that would cut a way through the floor). */
  ZPK1223.onStair = function (sc) { var t = sc.dtiles; if (!t) return false; var x = Math.floor(sc.px / TILE), y = Math.floor((sc.py + ((typeof ZFEET !== 'undefined' && ZFEET.D) || 0)) / TILE), v = t[y] && t[y][x]; return v === DNG.UP || v === DNG.DOWN; };
  ZPK1223.stairBlock = function (sc) { var t = sc.dtiles; sc._zStairBlk = null; if (!t || !sc._spawnPt) return; var W = t[0].length, H = t.length, S = [];
    for (var y = 1; y < H - 1; y++) for (var x = 1; x < W - 1; x++) if (t[y][x] === DNG.UP || t[y][x] === DNG.DOWN) S.push({ x: x, y: y });
    if (!S.length) return; var walk = function (x, y, B) { return x > 0 && y > 0 && x < W - 1 && y < H - 1 && t[y][x] !== DNG.WALL && !(B && B[y * W + x]); };
    var reach = function (B) { var sx = Math.floor(sc._spawnPt.x / TILE), sy = Math.floor((sc._spawnPt.y - 2) / TILE), seen = new Uint8Array(W * H), q = [sy * W + sx]; if (!walk(sx, sy, B)) return null; seen[q[0]] = 1;
      while (q.length) { var k = q.pop(), cx = k % W, cy = (k / W) | 0; [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var nx = cx + d[0], ny = cy + d[1], nk = ny * W + nx; if (!seen[nk] && walk(nx, ny, B)) { seen[nk] = 1; q.push(nk); } }); } return seen; };
    var base = reach(null); if (!base) return;
    var plan = function (sides) { var B = {}; S.forEach(function (st) { var C = [[-1, -1], [0, -1], [1, -1], [-1, -2], [0, -2], [1, -2], [-1, -3], [0, -3], [1, -3]]; if (sides) C.push([-1, 0], [1, 0]);
      C.forEach(function (c) { var X = st.x + c[0], Y = st.y + c[1]; if (Y > 0 && X > 0 && X < W - 1 && t[Y][X] === DNG.FLOOR) B[Y * W + X] = 1; }); }); return B; };
    var ok = function (B) { var r = reach(B); if (!r) return false; for (var k = 0; k < W * H; k++) if (base[k] && !B[k] && !r[k]) return false; return true; };
    var B1 = plan(true); if (ok(B1)) { sc._zStairBlk = B1; return; } var B2 = plan(false); if (ok(B2)) sc._zStairBlk = B2; };
  /* the stairs' own name (\u25b2 Exit) would sit across the hero standing on them; its [Tab] prompt says the same, so it steps aside */
  ZPK1223.stairName = function (sc, on) { var L = (sc._dtx || []).concat((sc._zStTx && sc._zStTxF === sc.floor && sc._zStTx.every(function (o) { return o.scene; }) ? sc._zStTx : (sc._zStTxF = sc.floor, sc._zStTx = sc.children.list.filter(function (o) { return o.type === 'Text' && /^[\u25b2\u25bc]/.test(String(o.text || '')); })))); L.forEach(function (t) { if (!/^[\u25b2\u25bc]/.test(String(t.text || ''))) return; var near = on && Math.abs(t.x - sc.px) < 48 && Math.abs(t.y - sc.py) < 96;
      if (near && !t._zStH) { t._zStH = 1; t._zStA = t.alpha; t.setAlpha(0); } else if (!near && t._zStH) { t._zStH = 0; t.setAlpha(t._zStA === undefined ? 1 : t._zStA); } }); };
  if (!ZPK1223.off('arrive1223') && typeof DungeonScene !== 'undefined') {
    var cg0 = DungeonScene.prototype._canGoD; DungeonScene.prototype._canGoD = function (nx, ny) { var B = this._zStairBlk; if (B && this.dtiles) { var W = this.dtiles[0].length, tx = Math.floor(nx / TILE), ty = Math.floor(ny / TILE); if (B[ty * W + tx]) return false; } return cg0.apply(this, arguments); };
    var bl0 = DungeonScene.prototype._buildLabFloor; if (bl0) DungeonScene.prototype._buildLabFloor = function () { var r = bl0.apply(this, arguments); try { ZPK1223.stairBlock(this); } catch (e) { console.warn('stairBlock', e); } return r; };
    if (typeof ZOL !== 'undefined' && ZOL.tick) { var zt0 = ZOL.tick; ZOL.tick = function (scene, cont, depth) { try { if (scene && scene.sys && scene.sys.settings.key === 'Dungeon' && cont === scene.pCont) { var on = ZPK1223.onStair(scene); if (on) cont.setDepth(Math.max(cont.depth, (depth || 12.55) + 0.05)); ZPK1223.stairName(scene, on); } } catch (e) {} return zt0.apply(this, arguments); }; } }
  /* lift any label that would cover another; the prompts give way to the names. Measured right after _dtxProject has set each label's
     own place (no lift yet), so the result is the same every frame — Dec 24 (Kris: "the labels are jumping up and down … while you do
     nothing"): the measure took the lift off a rect that never had it, so every other pass flipped between lifted and not. */
  /* L-R27 (Dec 27): a label's size comes from a ResizeObserver, its place from the numbers _dtxProject just wrote. Asking the page
     (getBoundingClientRect) every other frame forced a layout there and then, 10 to 1,200 ms on a cold one. */
  ZPK1223.RO = typeof ResizeObserver === 'function' ? new ResizeObserver(function (es) { es.forEach(function (e) { var b = e.borderBoxSize && (e.borderBoxSize[0] || e.borderBoxSize), t = e.target._zlt; if (t) { t._zlw = b ? b.inlineSize : e.contentRect.width; t._zlh = b ? b.blockSize : e.contentRect.height; } }); }) : null;
  ZPK1223.rect = function (t) { var el = t._el; if (!ZPK1223.RO) { var b = el.getBoundingClientRect(); return { l: b.left, r: b.right, top: b.top, bot: b.bottom }; }
    if (!t._zlo) { t._zlo = 1; el._zlt = t; ZPK1223.RO.observe(el); }
    var m = /translate\((-?[\d.]+)px, ?(-?[\d.]+)px\)/.exec(el.style.transform), w = t._zlw || 0, h = t._zlh || 0; if (!m) return { l: 0, r: 0, top: 0, bot: 0 };
    var l = +m[1] - t.originX * w, y = +m[2] - t.originY * h; return { l: l, r: l + w, top: y, bot: y + h }; };
  ZPK1223.lay = function (scene) { var L = scene._dtx; if (!L || L.length < 2) return; var fr = (scene._zlayF = (scene._zlayF || 0) + 1);
    var vis = L.filter(function (t) { return t.active && t._el && t._el.style.display !== 'none' && t.scrollFactorX !== 0; });
    if (fr % 2 === 0 || !scene._zlayK || scene._zlayK !== vis.length) { scene._zlayK = vis.length; var R = vis.map(function (t, i) { var b = ZPK1223.rect(t); return { t: t, i: i, l: b.l, r: b.r, top: b.top, bot: b.bot, p: ZPK1223.PROMPT.test(String(t.text || '')) ? 1 : 0 }; });
      R.sort(function (a, b) { return a.p - b.p || a.i - b.i; }); var placed = [];
      R.forEach(function (q) { var dy = 0, w = q.r - q.l, hgt = q.bot - q.top; if (w < 2 || hgt < 2) { q.t._zdy = 0; return; }
        for (var n = 0; n < 8; n++) { var hit = null; for (var k = 0; k < placed.length; k++) { var o = placed[k]; if (q.l < o.r + 6 && q.r > o.l - 6 && q.top + dy < o.bot + 1 && q.bot + dy > o.top - 1) { hit = o; break; } } if (!hit) break; dy = hit.top - q.bot - 2; }
        /* run 10 (R-626: "…rf ForgerCaptain Vela" read as one name): two labels side by side now keep 6 px apart, else the later one lifts */ q.t._zdy = dy; placed.push({ l: q.l, r: q.r, top: q.top + dy, bot: q.bot + dy }); }); }
    vis.forEach(function (t) { var dy = t._zdy || 0; if (dy) t._el.style.transform += ' translateY(' + Math.round(dy) + 'px)'; }); };
})();
