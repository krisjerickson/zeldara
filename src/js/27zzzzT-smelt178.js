// ── Round 178 · The Smeltery at its right size, its own stream, and a wheel that turns (Kris: "the smelter is too large in the game, needs to be
//    resized to be similar to other buildings. Ok if it is still a large, or largest building, but right now its too large. We also need to
//    build a little stream in the map for it to flow the water wheel and make this an animation with the wheel moving").
//      · Size: drawn 300 px tall (was 483) — between the tavern (197) and the Relic Hall (397), the village's tallest.
//      · The stream: carved into the world when it is made (generateWorld, so the baked world and a fresh one agree): a spring in the
//        meadow a dozen tiles inland, a two-tile shallow stream that winds down past the Smeltery's wheel and out into the lake. Where it
//        crosses a road the road becomes a bridge; it never touches a building or the village floor. Shallow water can be waded.
//        The Smeltery's place is chosen first and kept with the world (wd.smelt178), so the new water cannot move it.
//      · The wheel: once the r178s pieces are painted, the Smeltery is drawn without its painted-in wheel (vb_smelt_nw / vb_smelt_lit_nw) and
//        the wheel (sm_wheel, painted face on) turns on its axle, squashed to the three-quarter view; the flume pours onto it and the
//        spring sits at the stream's head. The ruin keeps its broken wheel, still. Until then the painted Smeltery stands as before.
//    Switches: ZSM178.on; ?stream=0 leaves the world as it was (for a side by side).
var ZSM178 = { on: true, SPIN: false, H: 300,      /* SPIN (Dec 24, Kris: "this spinning water wheel is bad … we need to create a full animation"): off — the painted wheel stays on the building until the Gemini loop (wave S) is in */
  WH: { dx: -0.36, dy: -0.30, d: 0.44, sq: 0.55, rps: 0.16 },
  off: function () { try { return /[?&]stream=0/.test(location.search); } catch (e) { return false; } },
  /* the Smeltery's place, chosen on the world before the stream is cut, and kept with it */
  carve: function (wd) { if (!ZSM178.on || ZSM178.off() || !wd || !wd.tiles || wd.smelt178 || typeof ZMINE === 'undefined') return;
    /* its place: free land by the water at the edge of town (as round 177 chose it), but with room for the whole building — 9 tiles wide
       and 10 deep behind its foot, all open ground (it stood on Nell's fishing pier, which is village floor) — and clear of every building */
    var LAND = {}; [T.GRASS, T.GRASS2, T.DIRT, T.FLOWER, T.DRY_GRASS, T.GRAVEL].forEach(function (t) { LAND[t] = 1; });
    var wetT = function (t) { return t === T.SHALLOW_WATER || t === T.DEEP_WATER || t === T.REED || t === T.LILY; }, BB = wd.buildings || [], P = null;
    for (var rr = VILLAGE_RADIUS + 5; rr <= VILLAGE_RADIUS + 26 && !P; rr += 1)      /* Dec 24 (Kris: "the smelter needs to be further away from the village, OK for it to be outside of the walls, as the walls are currently on top of it") */ for (var aa = 0; aa < 96 && !P; aa++) { var an = aa / 96 * Math.PI * 2, cx = Math.round(CENTER_X + Math.cos(an) * rr), cy = Math.round(CENTER_Y + Math.sin(an) * rr), ok = true, wetN = false;
      for (var y = cy - 9; y <= cy + 1 && ok; y++) for (var x = cx - 4; x <= cx + 4; x++) { var row = wd.tiles[y]; if (!row || !LAND[row[x]]) { ok = false; break; } }
      if (!ok) continue; for (var y2 = cy - 4; y2 <= cy + 3 && !wetN; y2++) for (var x2 = cx - 9; x2 <= cx + 9; x2++) { var r2 = wd.tiles[y2]; if (r2 && wetT(r2[x2])) { wetN = true; break; } }
      if (!wetN) continue; if (BB.some(function (b) { var bx = b.worldX / TILE, by = b.worldY / TILE; return cx + 6 > bx - 1 && cx - 6 < bx + b.w + 1 && cy + 3 > by - 1 && cy - 11 < by + b.h + 1; })) continue;
      P = { x: cx, y: cy }; }
    if (!P) { var keep = ZMINE._spot; ZMINE._spot = null; P = ZMINE.spot({ wd: wd }); ZMINE._spot = keep; }
    if (!P) return;
    var W = WORLD_W, H = WORLD_H, tiles = wd.tiles, B = wd.buildings || [];
    var isWater = function (t) { return t === T.SHALLOW_WATER || t === T.DEEP_WATER || t === T.LILY || t === T.REED; };
    var nogo = function (x, y) { var row = tiles[y]; if (!row || x < 1 || y < 1 || x >= W - 1 || y >= H - 1) return true; var t = row[x];
      if (t === T.BUILDING_WALL || t === T.DOOR || t === T.VILLAGE_FLOOR || t === T.STONE_FLOOR || t === T.STABLES_FLOOR || t === T.CLIFF || t === T.OCEAN) return true;
      if (x >= P.x - 5 && x <= P.x - 3 && y >= P.y - 2 && y <= P.y - 1) return false;      /* Dec 24: the wheel's pool, under the painting's left side, takes the water */
      if (x >= P.x - 4 && x <= P.x + 4 && y >= P.y - 9 && y <= P.y + 1) return true;      /* the Smeltery's own ground */
      return B.some(function (b) { var bx = b.worldX / TILE, by = b.worldY / TILE; return x >= bx - 1 && x <= bx + b.w + 1 && y >= by - 1 && y <= by + b.h + 1; }); };
    /* the wheel's foot: the Smeltery's left side, at its front */
    var wx = P.x - 5, wy = P.y - 1;      /* Dec 24 (Kris: "the stream needs to be running through the water wheel"): the painted wheel's pool, at the building's left side, a tile behind its front — the stream runs out from under it */
    /* the lake: the nearest open water from the wheel */
    var L = null; for (var r = 1; r < 40 && !L; r++) for (var a = 0; a < 96 && !L; a++) { var x = Math.round(wx + Math.cos(a / 96 * 6.283) * r), y = Math.round(wy + Math.sin(a / 96 * 6.283) * r); if (tiles[y] && isWater(tiles[y][x])) L = { x: x, y: y }; }
    if (!L) return;
    var path = [], seen = {}, add = function (x, y) { var k = x + ',' + y; if (!seen[k]) { seen[k] = 1; path.push([x, y]); } };
    /* downstream: wheel → lake, a short wobbly line */
    var cx = wx, cy = wy, guard = 0; while (guard++ < 60) { add(cx, cy); if (tiles[cy] && isWater(tiles[cy][cx])) break; var dx = L.x - cx, dy = L.y - cy;
      if (Math.abs(dx) >= Math.abs(dy)) cx += Math.sign(dx); else cy += Math.sign(dy); if (nogo(cx, cy) && !(tiles[cy] && isWater(tiles[cy][cx]))) { cx -= Math.sign(dx) || 0; cy += Math.sign(dy) || 1; } }
    /* upstream: away from the lake if it is open, else turned a little at a time (round the Smeltery's ground and the village floor) until a
       dozen tiles of meadow are free — the spring sits at the far end */
    var a0 = Math.atan2(wy - L.y, wx - L.x), up = [];
    var trace = function (ang) { var P2 = [], px = wx, py = wy, fx = wx, fy = wy, ux = Math.cos(ang), uy = Math.sin(ang);
      for (var s = 0; s < 14; s++) { fx += ux + Math.sin(s * 0.9) * 0.4 * -uy; fy += uy + Math.sin(s * 0.9) * 0.4 * ux; var nx = Math.round(fx), ny = Math.round(fy);
        while (px !== nx || py !== ny) { if (px !== nx) px += Math.sign(nx - px); else py += Math.sign(ny - py); if (nogo(px, py) || (tiles[py] && (isWater(tiles[py][px]) || tiles[py][px] === T.PATH || tiles[py][px] === T.BRIDGE))) return P2;      /* Dec 24: and stop short of a road, so the spring never sits on one */ P2.push([px, py]); } }
      return P2; };
    [0, 0.6, -0.6, 1.2, -1.2, 1.6, -1.6, 2.1, -2.1].some(function (d) { var t = trace(a0 + d); if (t.length > up.length) up = t; return up.length >= 10; });
    if (up.length < 6) return;
    for (var j = 0; j < up.length; j++) add(up[j][0], up[j][1]);
    /* cut it two tiles wide; a road it crosses becomes a bridge */
    var cut = [], bridges = [];
    path.forEach(function (p) { [[0, 0], [1, 0]].forEach(function (o) { var x = p[0] + o[0], y = p[1] + o[1], row = tiles[y]; if (!row || nogo(x, y) || isWater(row[x])) return;
      if (row[x] === T.PATH || row[x] === T.BRIDGE) { row[x] = T.BRIDGE; bridges.push([x, y]); return; } row[x] = T.SHALLOW_WATER; cut.push([x, y]); }); });
    /* the painted ground reads each tile's terrain kind (wd.kind, 05c): the stream takes the kind of the nearest shallow water, a bridge that of
       the nearest bridge; props that stood where the water now runs go */
    if (wd.kind) { var near = function (tt) { for (var r2 = 1; r2 < 60; r2++) for (var a2 = 0; a2 < 64; a2++) { var x2 = Math.round(wx + Math.cos(a2 / 64 * 6.283) * r2), y2 = Math.round(wy + Math.sin(a2 / 64 * 6.283) * r2);
          if (tiles[y2] && tiles[y2][x2] === tt && !cutK[y2 * W + x2]) return wd.kind[y2 * W + x2]; } return null; }, cutK = {};
      cut.forEach(function (p) { cutK[p[1] * W + p[0]] = 1; });
      var kw = near(T.SHALLOW_WATER); if (kw === null) kw = near(T.DEEP_WATER); var kb = near(T.BRIDGE);
      cut.forEach(function (p) { if (kw !== null) wd.kind[p[1] * W + p[0]] = kw; });
      bridges.forEach(function (p) { if (kb !== null) wd.kind[p[1] * W + p[0]] = kb; });
      var wet = function (o) { var ox = o.x !== undefined ? Math.floor(o.x) : o.tx, oy = o.y !== undefined ? Math.floor(o.y) : o.ty; if (ox === undefined) return false; for (var yy = 0; yy < (o.h || 1); yy++) for (var xx = 0; xx < (o.w || 1); xx++) if (cutK[(oy + yy) * W + ox + xx]) return true; return false; };
      if (Array.isArray(wd.props)) wd.props = wd.props.filter(function (o) { return !(o && !o.vill && wet(o)); });
      if (wd.propsByChunk) for (var ck in wd.propsByChunk) { var Lc = wd.propsByChunk[ck]; if (Array.isArray(Lc)) wd.propsByChunk[ck] = Lc.filter(function (o) { return !(o && !o.vill && wet(o)); }); } }
    var head = up[up.length - 1];
    wd.smelt178 = { x: P.x, y: P.y, wheel: [wx, wy], head: head, prev: up.length > 1 ? up[up.length - 2] : [wx, wy], mouth: [L.x, L.y], n: cut.length };
    return wd; },
  /* the painted pieces of r178s, once in */
  Z: function () { return typeof _scn === 'function' ? _scn() : null; },
  draw: function (ws) { var Z = ZSM178.Z(), S = ws && ws.wd && ws.wd.smelt178; if (!Z || !S || !ws._zmSm || !ws._zmSm.active) return;
    var im = ws._zmSm, id = im._zid, nw = id === 'vb_smelt' ? 'vb_smelt_nw' : id === 'vb_smelt_lit' ? 'vb_smelt_lit_nw' : null;
    if (ZSM178.SPIN && nw && Z.has(nw) && Z.has('sm_wheel') && !im._sm178) { var x = im.x, fy = im.y - 5, d = im.depth; try { im.destroy(); } catch (e) {}
      var b = Z.image(ws, nw, x, fy, ZSM178.mult(nw), d); if (!b) return; b._zid = id; b._sm178 = 1; ws._zmSm = b;
      var h = b.displayHeight, W = ZSM178.WH, cont = ws.add.container(x + W.dx * h, fy + W.dy * h).setDepth(d + 0.5), wt = Z.texture(ws, 'sm_wheel', h * W.d);
      if (wt) { var w = ws.add.image(0, 0, wt.key).setScale(wt.scale); cont.add(w); cont.setScale(W.sq, 1); ws._sm178w = { c: cont, w: w }; } }
    if (!ws._sm178flume && S.head && Z.has('sm_spring')) { var hx = (S.head[0] + 0.5) * TILE, hy = (S.head[1] + 0.5) * TILE; ws._sm178flume = 1; var sp = Z.image(ws, 'sm_spring', hx, hy, 0.8, WR_DEPTH(hy));
      /* Dec 24 (Kris: "the stream awkwardly comes out the back of this spring, as opposed to coming from the exit of the water, which is at the bottom right"): the painting's outlet (its bottom right) sits on the stream's head; mirrored when the stream runs off to the left */
      if (sp) { var pv = S.prev || S.head, flip = (pv[0] - S.head[0]) < 0, w2 = sp.displayWidth, h2 = sp.displayHeight; sp.setFlipX(flip); sp.setPosition(hx - (flip ? -1 : 1) * w2 * 0.17, hy + h2 * 0.06 + TILE * 0.2); } } },
  mult: function (id) { var Z = ZSM178.Z(), s = Z && Z.size ? Z.size(id, 0) : null; return s && s.h ? ZSM178.H / s.h : 0.72; },
  tick: function (ws, dt) { var R = ws && ws._sm178w; if (!R || !R.c || !R.c.active) return; if (ws._zmSm && ws._zmSm._zid === 'vb_smelt_ruin') return; R.w.rotation += dt * Math.PI * 2 * ZSM178.WH.rps * ((ws._zmSmelting) ? 1.6 : 1); }
};
(function () {
  if (typeof generateWorld === 'function' && !generateWorld._sm178) { var g0 = generateWorld; generateWorld = function () { var wd = g0.apply(this, arguments); try { ZSM178.carve(wd); } catch (e) { console.warn('ZSM178', e); } return wd; }; generateWorld._sm178 = 1; }
  if (typeof ZMINE === 'undefined') return;
  /* the place kept with the world wins */
  var sp0 = ZMINE.spot; ZMINE.spot = function (ws) { var S = ws && ws.wd && ws.wd.smelt178; if (ZSM178.on && S) { ZMINE._spot = { x: S.x, y: S.y }; return ZMINE._spot; } return sp0.apply(this, arguments); };
  /* its size, and the wheel once painted */
  var sm0 = ZMINE.smeltery; ZMINE.smeltery = function (ws) { var before = ws && ws._zmSm; var r = sm0.apply(this, arguments);
    try { var im = ws && ws._zmSm; if (ZSM178.on && im && im.active && im !== before && !im._sm178) { var k = ZSM178.mult(im._zid); var foot = im.y; im.setScale(im.scaleX * k / 1.15); im.y = foot;
        if (ws._sm178w && ws._sm178w.c) { try { ws._sm178w.c.destroy(); } catch (e) {} ws._sm178w = null; } ZSM178.draw(ws); } } catch (e) { console.warn('ZSM178 draw', e); } return r; };
  if (typeof WorldScene !== 'undefined') { var u0 = WorldScene.prototype.update; WorldScene.prototype.update = function (t, dms) { var r = u0.apply(this, arguments); try { ZSM178.tick(this, Math.min(0.1, (dms || 16) / 1000)); } catch (e) {} return r; }; }
})();
