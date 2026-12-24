// ── Round 178 · The fjord and the Gilded Adit, play-tested (Kris: "i found the fjord! all of the painted images (the waterfall, the
//    buildings and others) are too large … the map doesn't show mountains and an impassible barrier where the fjord starts" · "the
//    balancing the ore lift is weird, we should completely take this out" · "i got stuck for quite awhile on the selection screen for the
//    gilded adit … also need to make a background image" · "these tracks are placed where they shouldn't (on top of walls) and you go
//    underneath them" · "and behind this stone, instead of it blocking your path. we also need to see where the hero is with a light blue
//    outline" · "you walk right through these carts, instead of them blocking your way").
//      · Greyhollow's pictures (jetty, huts, forge, cairn, the falls, the cliff, the lift, the ore heap, the track) are drawn at 0.6 of
//        their old size — the huts now stand about as tall as the village's cottages.
//      · The mountain wall: the fjord's head (the island's north, behind the mine's mouth, and its two shoulders down past the lift and
//        the ore heap) is mountain — cliff ground you cannot cross, grey on the map; the mine's mouth sits in a notch at its foot, the
//        path from the landing runs up into the notch. Nothing else of the island changes.
//      · The ore lift's balance game is gone: Tab at the lift and you ride straight up to the mine's mouth.
//      · The door's "How hard, this time?" shows the mine's own painting behind it (painted: ss_back_adit, list r178h; until then the
//        mine's mouth).
//      · The adit's pieces: rails lie flat on the floor (under you, never on a wall), in open floor; carts, rubble, timbering and the
//        silver vein stand against the back walls of rooms — never in a corridor or a doorway — at a sensible size, and they are solid
//        at their foot. Walk behind one and it hides you, with your light-blue outline showing where you are.
//    Switch: ZMN178.on.
var ZMN178 = { BACKW: 34, on: true, DRESS: 0.6, DOWN: 7, NOTCH: 9,
  /* each standing piece: its width in tiles, and whether it blocks */
  STAND: { mn_cart: [1.9, 1], mn_cart_full: [1.9, 1], mn_rubble: [2.0, 1], mn_timber: [1.6, 1], mn_vein_silver: [1.6, 1], mn_lamp_on: [0.9, 0], mn_lamp_off: [0.9, 0] },
  RAIL: { mn_rail: 1.8, mn_rail_turn: 1.8 },
  ORDER: ['mn_cart_full', 'mn_rail', 'mn_lamp_on', 'mn_timber', 'mn_rubble', 'mn_rail_turn', 'mn_vein_silver', 'mn_cart', 'mn_lamp_on', 'mn_rail', 'mn_timber', 'mn_lamp_off'],
  /* the adit's pieces on one floor */
  decor: function (sc) { var Z = ZMINE.Z(); if (!Z || !Z.image || !sc.dtiles) return; var t = sc.dtiles, F = DNG.FLOOR, W = DNG.WALL, rng = new PRNG(4178 + (sc.floor || 0) * 31);
    var fl = function (x, y) { return y >= 0 && y < DH && x >= 0 && x < DW && t[y][x] === F && (!sc._labReach || sc._labReach[y * DW + x]); };
    var used = {}, k = function (x, y) { return x + ',' + y; }, free = function (x, y, r) { for (var j = -r; j <= r; j++) for (var i = -r; i <= r; i++) { if (used[k(x + i, y + j)]) return false; var v = t[y + j] && t[y + j][x + i]; if (v !== undefined && v !== F && v !== W) return false; } return true; };
    var far = function (x, y) { return Math.hypot(x * TILE - sc.px, y * TILE - sc.py) > TILE * 3.5; };
    var back = [], open = [];
    for (var y = 2; y < DH - 3; y++) for (var x = 2; x < DW - 2; x++) { if (!fl(x, y) || !far(x, y)) continue;
      if (t[y - 1][x] === W && t[y - 1][x - 1] === W && t[y - 1][x + 1] === W && fl(x - 1, y) && fl(x + 1, y) && fl(x, y + 1) && fl(x, y + 2) && fl(x - 1, y + 1) && fl(x + 1, y + 1) && fl(x - 1, y + 2) && fl(x + 1, y + 2)) back.push({ x: x, y: y });
      else { var ok = true; for (var j = -1; j <= 1 && ok; j++) for (var i = -1; i <= 2 && ok; i++) if (!fl(x + i, y + j)) ok = false; if (ok) open.push({ x: x, y: y }); } }
    var pick = function (L) { for (var n = 0; n < 40 && L.length; n++) { var i = Math.floor(rng.next() * L.length), p = L[i]; if (free(p.x, p.y, 2)) return p; } return null; };
    var S = sc._zm178S = [], n = 0, ys = function (fy) { return sc._yDepth ? sc._yDepth(fy) : 10 + fy / 100000; };
    for (var q = 0; q < 14; q++) { var id = ZMN178.ORDER[q % ZMN178.ORDER.length], rail = ZMN178.RAIL[id], p = pick(rail ? open : back); if (!p || !Z.has(id)) continue;
      for (var j2 = -1; j2 <= 1; j2++) for (var i2 = -1; i2 <= 1; i2++) used[k(p.x + i2, p.y + j2)] = 1;
      try { var cx = p.x * TILE + TILE / 2 + (rail ? TILE / 2 : 0), fy = (p.y + 1) * TILE - (rail ? TILE * 0.1 : 4), im = Z.image(sc, id, cx, fy, 0.6, rail ? 9.6 : ys(fy)); if (!im) continue;
        var w = (rail || ZMN178.STAND[id][0]) * TILE; im.setScale(im.scaleX * w / Math.max(1, im.displayWidth)); n++;
        if (!rail) { im._zcv = true; if (ZMN178.STAND[id][1]) S.push([cx - w * 0.42, fy - TILE * 0.55, cx + w * 0.42, fy + 2]); } } catch (e) {} }
    sc._zmDecor = n; },
  blocked: function (sc, x, y) { var S = sc._zm178S; if (!S || !S.length) return false; for (var i = 0; i < S.length; i++) { var R = S[i]; if (x > R[0] && x < R[2] && y > R[1] && y < R[3]) return true; } return false; },
  /* the mountain wall at the fjord's head */
  mountains: function (wd) { if (!wd || wd._mn178 || typeof WSK === 'undefined' || !WSK || !WSK.cliff) return wd; wd._mn178 = 1;
    var A = _islAt(ISL_ANCH.adv), gi = _wkReg(WSK.cliff), Wd = WORLD_W, out = {};
    for (var y = ISL_OY; y < ISL_OY + ISL_N; y++) for (var x = ISL_OX; x < ISL_OX + ISL_N; x++) { var ly = y - ISL_OY, row = wd.tiles[y], v = row[x];
      var aly = A.y - ISL_OY, north = ly < aly - 1, shoulder = ly < aly + ZMN178.DOWN && Math.abs(x - A.x) > ZMN178.NOTCH;
      /* Dec 24 (Kris: "the map behind the mine entrance needs to show all rock and mountains, not water behind the fjord and mine entrance"): behind the adit, water too becomes the mountain */
      var behind = ly < aly - 2 && Math.abs(x - A.x) <= ZMN178.BACKW;
      if (!behind && (v === T.OCEAN || v === T.DEEP_WATER || v === T.SHALLOW_WATER || v === T.BRIDGE || (v === T.SAND && !(ly < A.y - ISL_OY + ZMN178.DOWN)))) continue;
      if (!north && !shoulder) continue; if (Math.abs(x - A.x) <= 2 && y >= A.y - 2) continue;
      row[x] = T.CLIFF; wd.kind[y * Wd + x] = gi; out[x + ',' + y] = 1; }
    /* Dec 24: and the sea beyond the island's top edge, behind the adit, is mountain too — the map shows rock all the way up */
    for (var yb = Math.max(0, ISL_OY - 14); yb < ISL_OY; yb++) { var rb = wd.tiles[yb]; if (!rb) continue; for (var xb = A.x - ZMN178.BACKW; xb <= A.x + ZMN178.BACKW; xb++) { if (rb[xb] === undefined) continue; rb[xb] = T.CLIFF; wd.kind[yb * Wd + xb] = gi; out[xb + ',' + yb] = 1; } }
    var keep = function (p) { for (var j = 0; j < p.h; j++) for (var i = 0; i < p.w; i++) if (out[(p.x + i) + ',' + (p.y + j)]) return false; return true; };
    wd.props = (wd.props || []).filter(keep); if (wd.propsByChunk) Object.keys(wd.propsByChunk).forEach(function (c) { wd.propsByChunk[c] = wd.propsByChunk[c].filter(keep); });
    return wd; },
  backId: function () { var Z = ZMINE.Z(); return Z && Z.has && Z.has('ss_back_adit') ? 'ss_back_adit' : 'fj_mouth'; }
};
setTimeout(function () { if (typeof ZMINE === 'undefined' || !ZMINE.on) return;
  /* the pieces, and the solid ones */
  var d0 = ZMINE.decor; ZMINE.decor = function (sc) { if (!ZMN178.on) return d0.apply(this, arguments); return ZMN178.decor(sc); };
  if (typeof DungeonScene !== 'undefined') { var D = DungeonScene.prototype, cg = D._canGoD; D._canGoD = function (nx, ny) { if (ZMN178.on && this._zm178S && ZMN178.blocked(this, nx, ny)) return false; return cg.apply(this, arguments); }; }
  /* Greyhollow at its proper size */
  var dr = ZMINE.dress; ZMINE.dress = function (sc, q) { var Z = ZMINE.Z(); if (!ZMN178.on || !Z || !Z.image) return dr.apply(this, arguments); var i0 = Z.image;
    Z.image = function (s, id, x, y, m, d, o) { return i0.call(this, s, id, x, y, (m || 1) * (/^fj_/.test(id) ? ZMN178.DRESS : 1), d, o); }; try { return dr.apply(this, arguments); } finally { Z.image = i0; } };
  /* the mountain wall */
  if (typeof _buildIslandWorld === 'function') { var b0 = _buildIslandWorld; _buildIslandWorld = function (key, castle) { var wd = b0.apply(this, arguments); try { if (ZMN178.on && castle && ZMINE.qOf(castle)) ZMN178.mountains(wd); } catch (e) { console.warn('fjord mountains', e); } return wd; }; }
  /* no balance game at the lift */
  if (typeof IslandScene !== 'undefined') { var I = IslandScene.prototype, ie = I._enterSite; I._enterSite = function (site) { var q = this._zmine; if (ZMN178.on && q) { var S = ZMINE.st(this.playerState, q); if (S.s < 3) { S.s = 3; ZMINE.save('the ore lift'); if (typeof showNotif === 'function') showNotif('⛏ The lift creaks up the cliff to the ledge — the mine\'s mouth.', '#ffe9a8'); } } return ie.apply(this, arguments); }; }
  /* the door's picture behind "How hard, this time?" */
  if (typeof ZD177 !== 'undefined') { var a0 = ZD177.ask; ZD177.ask = function (W) { var o = a0.apply(this, arguments); try { var ws = ZMINE.ws(), s = null; if (W && W.site && typeof CastleRun !== 'undefined') { var C = typeof CASTLE_ISLANDS !== 'undefined' && Object.keys(CASTLE_ISLANDS).map(function (k) { return CASTLE_ISLANDS[k]; }).find(function (c) { return ZMINE.qOf(c) && String(W.site).indexOf(c.key) >= 0; }); if (C) s = 1; }
      if (ZMN178.on && o && s) { var u = typeof ZHUD !== 'undefined' && ZHUD.pic ? ZHUD.pic(ZMN178.backId()) : null; if (u) { o.style.background = 'rgba(0,0,0,.35) url(' + u + ') center/cover no-repeat'; } } } catch (e) {} return o; }; }
}, 50);
