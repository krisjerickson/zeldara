// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZZm-smelt1230.js — Dec 30 (Kris, Lab Mine: smelt1229 ✓ "these are great! however, we might need the mirror image, such that the
// ║ stream lines up better with the inlet for the smelter"; smeltwall1229 ✓ A: move the Smeltery outside the largest town wall).
// ║  · The Smeltery is the new whole painting (r1229: vb_smelt2 / _lit / _ruin), mirrored: the stream comes in at its right side, runs the
// ║    sluice and flume onto the wheel, and leaves at its bottom left.
// ║  · Its place is chosen outside the town wall at its largest (the octagon of radius VR.wallR with the west bulge round the master's
// ║    yard), two tiles clear, on open land, with the lake within reach of the outlet and a dozen tiles of open meadow beyond the inlet
// ║    (no road for the stream to vanish under) — so no stage of the village ever stands on it.
// ║  · The stream is cut for the new picture: upstream from the inlet (right edge, at the channel's height) out to the spring, and
// ║    downstream from the outlet (bottom left) to the lake, two tiles wide, reaching under the picture's edges so its channels meet it;
// ║    a road it crosses becomes a bridge (the rules of round 178).
// ║  · The old wheel clip (27zzzzZU) belongs to the old painting and is not laid over the new one.
// ║ Switch: ?smelt2=0 keeps the old Smeltery and its place.
// ═══════════════════════════════════════════════════════════════════════
var ZSM30 = { on: !(typeof location !== 'undefined' && /[?&]smelt2=0/.test(location.search)), H: 320, loose: false, why: '', cnt: null,
  IDS: { vb_smelt: 'vb_smelt2', vb_smelt_lit: 'vb_smelt2_lit', vb_smelt_ruin: 'vb_smelt2_ruin' },
  /* the picture in tiles (608 × 400 at its own scale, drawn H px tall): 15.2 × 10 tiles */
  W: function () { return ZSM30.H * 608 / 400 / TILE; }, HT: function () { return ZSM30.H / TILE; },
  /* the town wall at its largest, as 07l lays it (village-relative tiles) */
  wall: function () { if (ZSM30._wp) return ZSM30._wp; var R = (typeof VR !== 'undefined' && VR.wallR) || 35, W8 = [];
    for (var v = 0; v < 8; v++) { var a = (22.5 + v * 45) * Math.PI / 180; W8.push([Math.round(Math.cos(a) * R), Math.round(Math.sin(a) * R)]); }
    var bulge = !(typeof VR !== 'undefined' && VR.f175 && VR.f175.yardWall === false); ZSM30._wp = bulge ? W8.slice(0, 4).concat([[-40, 21], [-47, 8], [-47, -6], [-40, -20]], W8.slice(4)) : W8; return ZSM30._wp; },
  inWall: function (px, py) { var WP = ZSM30.wall(), c = false; for (var i = 0, j = WP.length - 1; i < WP.length; j = i++) { var xi = WP[i][0], yi = WP[i][1], xj = WP[j][0], yj = WP[j][1]; if (((yi > py) !== (yj > py)) && (px < (xj - xi) * (py - yi) / (yj - yi) + xi)) c = !c; } return c; },
  /* a stream's head never sits on a road */
  offRoad: function (Q, tiles) { while (Q.length) { var q = Q[Q.length - 1], t = tiles[q[1]] && tiles[q[1]][q[0]]; if (t === T.PATH || t === T.BRIDGE) Q.pop(); else break; } return Q; },
  carve: function (wd) { if (!wd || !wd.tiles || wd.smelt178 || typeof T === 'undefined') return false;
    var W = WORLD_W, H = WORLD_H, tiles = wd.tiles, BB = wd.buildings || [], hw = Math.ceil(ZSM30.W() / 2), ht = Math.ceil(ZSM30.HT());
    var LAND = {}; [T.GRASS, T.GRASS2, T.DIRT, T.FLOWER, T.DRY_GRASS, T.GRAVEL].forEach(function (t) { LAND[t] = 1; });
    var isWater = function (t) { return t === T.SHALLOW_WATER || t === T.DEEP_WATER || t === T.LILY || t === T.REED; };
    /* inlet (right edge, at the channel: 0.37 of the picture up from its foot) and outlet (bottom left, 0.12 of the width in from the left) */
    var IN = function (P) { return { x: P.x + hw + 1, y: P.y - Math.round(ht * 0.63) }; }, OUT = function (P) { return { x: P.x - hw + Math.round(ZSM30.W() * 0.12), y: P.y + 1 }; };
    var P = null; ZSM30.cnt = { wet: 0, open: 0 };
    for (var rr = 44; rr <= 78 && !P; rr++) for (var aa = 0; aa < 120 && !P; aa++) { var an = aa / 120 * Math.PI * 2, cx = Math.round(CENTER_X + Math.cos(an) * rr), cy = Math.round(CENTER_Y + Math.sin(an) * rr), ok = true;
      /* open land under the building (a few tiles of road or rock it stands over are fine) */
      var bad = 0; for (var y = cy - ht + 2; y <= cy + 1 && ok; y++) for (var x = cx - hw + 1; x <= cx + hw - 1; x++) { var row = tiles[y], t0 = row && row[x];
        if (!row || t0 === undefined || isWater(t0) || t0 === T.CLIFF || t0 === T.OCEAN || t0 === T.BUILDING_WALL || t0 === T.DOOR || t0 === T.VILLAGE_FLOOR || t0 === T.BRIDGE) { ok = false; break; } if (!LAND[t0]) bad++; }
      if (!ok || bad > 8) continue;
      /* clear of the largest wall by two tiles, every corner and edge of the ground it takes */
      for (var yy = cy - ht - 2; yy <= cy + 3 && ok; yy += 1) for (var xx = cx - hw - 2; xx <= cx + hw + 2; xx += 2) if (ZSM30.inWall(xx - CENTER_X, yy - CENTER_Y)) { ok = false; break; }
      if (!ok) continue;
      if (BB.some(function (b) { var bx = b.worldX / TILE, by = b.worldY / TILE; return cx + hw + 2 > bx - 1 && cx - hw - 2 < bx + b.w + 1 && cy + 3 > by - 1 && cy - ht - 2 < by + b.h + 1; })) continue;
      /* the lake within reach of the outlet, and open meadow beyond the inlet */
      var O = OUT({ x: cx, y: cy }), I = IN({ x: cx, y: cy }), wet = false;
      for (var r3 = 1; r3 <= 16 && !wet; r3++) for (var a3 = 0; a3 < 48; a3++) { var x3 = Math.round(O.x + Math.cos(a3 / 48 * 6.283) * r3), y3 = Math.round(O.y + Math.sin(a3 / 48 * 6.283) * r3); if (tiles[y3] && isWater(tiles[y3][x3])) { wet = true; break; } }
      if (!wet) { ZSM30.cnt.wet++; continue; }
      var open = 0; for (var s3 = 1; s3 <= 12; s3++) for (var o3 = 0; o3 <= 1; o3++) { var r4 = tiles[I.y + o3]; if (r4 && LAND[r4[I.x + s3]]) open++; }
      if (open < (ZSM30.loose ? 12 : 24)) { ZSM30.cnt.open++; continue; }      /* a dozen tiles of open meadow beyond the inlet (no road for the stream to vanish under) */
      P = { x: cx, y: cy }; }
    if (!P && !ZSM30.loose) { ZSM30.loose = true; try { return ZSM30.carve(wd); } finally { ZSM30.loose = false; } }
    if (!P) { ZSM30.why = 'no place'; return false; }
    var nogo = function (x, y) { var row = tiles[y]; if (!row || x < 1 || y < 1 || x >= W - 1 || y >= H - 1) return true; var t = row[x];
      if (t === T.BUILDING_WALL || t === T.DOOR || t === T.VILLAGE_FLOOR || t === T.STONE_FLOOR || t === T.STABLES_FLOOR || t === T.CLIFF || t === T.OCEAN) return true;
      if (x >= P.x - hw && x <= P.x + hw && y >= P.y - ht && y <= P.y) return true;      /* the Smeltery's own ground */
      return BB.some(function (b) { var bx = b.worldX / TILE, by = b.worldY / TILE; return x >= bx - 1 && x <= bx + b.w + 1 && y >= by - 1 && y <= by + b.h + 1; }); };
    var I = IN(P), O = OUT(P), L = null;
    for (var r = 1; r < 40 && !L; r++) for (var a = 0; a < 96 && !L; a++) { var lx = Math.round(O.x + Math.cos(a / 96 * 6.283) * r), ly = Math.round(O.y + Math.sin(a / 96 * 6.283) * r); if (tiles[ly] && isWater(tiles[ly][lx])) L = { x: lx, y: ly }; }
    if (!L) { ZSM30.why = 'no lake'; return false; }
    var path = [], seen = {}, add = function (x, y) { var k = x + ',' + y; if (!seen[k]) { seen[k] = 1; path.push([x, y]); } };
    /* downstream: the outlet (and the tile under the picture's edge) → the lake */
    var px = O.x, py = O.y, guard = 0; while (guard++ < 60) { add(px, py); if (guard === 1) { add(px, py - 1); add(px + 1, py - 1); } if (tiles[py] && isWater(tiles[py][px])) break; var dx = L.x - px, dy = L.y - py;
      if (Math.abs(dx) >= Math.abs(dy)) px += Math.sign(dx); else py += Math.sign(dy); if (nogo(px, py) && !(tiles[py] && isWater(tiles[py][px]))) { px -= Math.sign(dx) || 0; py += Math.sign(dy) || 1; } }
    /* upstream: from the inlet out to the right, turned a little at a time until a dozen tiles of meadow are free — the spring at its far end */
    var up = [], trace = function (ang) { var Q = [], qx = I.x, qy = I.y, fx = I.x, fy = I.y, ux = Math.cos(ang), uy = Math.sin(ang);
      for (var s = 0; s < 14; s++) { fx += ux + Math.sin(s * 0.9) * 0.4 * -uy; fy += uy + Math.sin(s * 0.9) * 0.4 * ux; var nx = Math.round(fx), ny = Math.round(fy);
        while (qx !== nx || qy !== ny) { if (qx !== nx) qx += Math.sign(nx - qx); else qy += Math.sign(ny - qy); if (nogo(qx, qy) || (tiles[qy] && isWater(tiles[qy][qx]))) return ZSM30.offRoad(Q, tiles); Q.push([qx, qy]); } }
      return ZSM30.offRoad(Q, tiles); };
    [0, 0.5, -0.5, 1.0, -1.0, 1.5, -1.5].some(function (d) { var t = trace(d); if (t.length > up.length) up = t; return up.length >= 10; });
    if (up.length < 6) { ZSM30.why = 'no upstream ' + up.length; return false; }
    var upPath = [[I.x - 1, I.y], [I.x, I.y]].concat(up), cut = [], bridges = [];
    path.concat(upPath).forEach(function (p) { [[0, 0], [0, 1]].forEach(function (o) { var x = p[0] + o[0], y = p[1] + o[1], row = tiles[y]; if (!row || isWater(row[x])) return;
      if (x > P.x - hw && x < P.x + hw && y >= P.y - ht && y <= P.y) return;      /* the water reaches under the picture's edges, so its channels meet it */
      if (row[x] === T.BUILDING_WALL || row[x] === T.DOOR || row[x] === T.VILLAGE_FLOOR) return;
      if (row[x] === T.PATH || row[x] === T.BRIDGE) { row[x] = T.BRIDGE; bridges.push([x, y]); return; } row[x] = T.SHALLOW_WATER; cut.push([x, y]); }); });
    if (wd.kind) { var cutK = {}; cut.forEach(function (p) { cutK[p[1] * W + p[0]] = 1; });
      var near = function (tt, ox, oy) { for (var r2 = 1; r2 < 60; r2++) for (var a2 = 0; a2 < 64; a2++) { var x2 = Math.round(ox + Math.cos(a2 / 64 * 6.283) * r2), y2 = Math.round(oy + Math.sin(a2 / 64 * 6.283) * r2);
          if (tiles[y2] && tiles[y2][x2] === tt && !cutK[y2 * W + x2]) return wd.kind[y2 * W + x2]; } return null; };
      var kw = near(T.SHALLOW_WATER, O.x, O.y); if (kw === null) kw = near(T.DEEP_WATER, O.x, O.y); var kb = near(T.BRIDGE, O.x, O.y);
      cut.forEach(function (p) { if (kw !== null) wd.kind[p[1] * W + p[0]] = kw; });
      bridges.forEach(function (p) { if (kb !== null) wd.kind[p[1] * W + p[0]] = kb; });
      var wetO = function (o) { var ox = o.x !== undefined ? Math.floor(o.x) : o.tx, oy = o.y !== undefined ? Math.floor(o.y) : o.ty; if (ox === undefined) return false; for (var y4 = 0; y4 < (o.h || 1); y4++) for (var x4 = 0; x4 < (o.w || 1); x4++) if (cutK[(oy + y4) * W + ox + x4]) return true; return false; };
      var onSm = function (o) { var ox = o.x !== undefined ? Math.floor(o.x) : o.tx, oy = o.y !== undefined ? Math.floor(o.y) : o.ty; return ox !== undefined && ox >= P.x - hw - 1 && ox <= P.x + hw + 1 && oy >= P.y - ht - 1 && oy <= P.y + 1; };
      var keep = function (o) { return !(o && !o.vill && (wetO(o) || onSm(o))); };
      if (Array.isArray(wd.props)) wd.props = wd.props.filter(keep);
      if (wd.propsByChunk) for (var ck in wd.propsByChunk) { var Lc = wd.propsByChunk[ck]; if (Array.isArray(Lc)) wd.propsByChunk[ck] = Lc.filter(keep); } }
    var head = up[up.length - 1];
    wd.smelt178 = { x: P.x, y: P.y, wheel: [O.x, O.y], head: head, prev: up.length > 1 ? up[up.length - 2] : [I.x, I.y], mouth: [L.x, L.y], n: cut.length, v2: true, inlet: [I.x, I.y], outlet: [O.x, O.y], hw: hw, ht: ht };
    ZSM30.why = 'ok'; return true; },
  /* the painting: the new whole Smeltery for whichever state the game asked for, mirrored, at the same foot */
  swap: function (ws) { var im = ws && ws._zmSm, S = ws && ws.wd && ws.wd.smelt178; if (!im || !im.active || im._zs2 || !S || !S.v2) return; var id2 = ZSM30.IDS[im._zid], Z = typeof _scn === 'function' ? _scn() : null;
    if (!id2 || !Z || !Z.has(id2)) return; var x = (S.x + 0.5) * TILE, fy = (S.y + 1) * TILE, sz = Z.size ? Z.size(id2, 0) : null, m = sz && sz.h ? ZSM30.H / sz.h : 0.5;
    var b = Z.image(ws, id2, x, fy, m, WR_DEPTH(fy)); if (!b) return; b.setFlipX(true); b._zid = im._zid; b._zs2 = 1; b._zcv = im._zcv; try { im.destroy(); } catch (e) {} ws._zmSm = b;
    ws._zmSmAt = { x: x + TILE * 0.5, y: fy + TILE * 0.6 }; if (ws._sm178w && ws._sm178w.c) { try { ws._sm178w.c.destroy(); } catch (e) {} ws._sm178w = null; } }
};
(function () { if (!ZSM30.on) return;
  if (typeof ZSM178 !== 'undefined' && ZSM178.carve) { var c0 = ZSM178.carve; ZSM178.carve = function (wd) { var ok = false; try { ok = ZSM30.carve(wd); } catch (e) { console.warn('ZSM30', e); } return ok ? wd : c0.apply(this, arguments); }; }
  if (typeof ZMINE !== 'undefined' && ZMINE.smeltery) { var s0 = ZMINE.smeltery; ZMINE.smeltery = function (ws) { var r = s0.apply(this, arguments); try { ZSM30.swap(ws); } catch (e) { console.warn('ZSM30 swap', e); } return r; }; }
  /* the old wheel clip was cut for the old painting: never over the new one */
  if (typeof ZSMA !== 'undefined' && ZSMA.tick) { var t0 = ZSMA.tick; ZSMA.tick = function (ws, dt) { if (ws && ws._zmSm && ws._zmSm._zs2) { var A = ws._zsma; if (A && A.sp && A.sp.active) A.sp.setVisible(false); if (!ws._zmSm.visible) ws._zmSm.setVisible(true); return; } return t0.apply(this, arguments); }; }
})();
