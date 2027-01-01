// ═══════════════════════════════════════════════════════════════════════
// ║ 07l2-dock1231.js — Jan 1 (Kris, Lab dock1230 ✓ "Harbor take C is painted: seven berths you can walk to"; his Dec 30 note on dock1229:
// ║ "redesign around the concept of being able to walk to the boat that is docked, and count the number of boats we need to support").
// ║ The village harbor becomes the one painted dock hb8_dock_c: it starts at the shore by a short stone stair and runs diagonally out into
// ║ Mirror Lake to the notch's landing. The walkable boards are laid under the painting itself — every tile at least a third covered by its
// ║ planks (read from the painting: 141 tiles, the main dock, four side piers and the landing, joined edge to edge) — and its seven berths
// ║ (the four side piers' open ends, the three moorings along the main dock's right side) are offered to the fleet first. The painting is used
// ║ as painted where the lake lies west of the shore, mirrored where it lies east. If it does not fit the lake (any board on land or under a
// ║ building), the old pier stays. Switch: ?dock31=0.
// ═══════════════════════════════════════════════════════════════════════
var ZDOCK31 = { on: !/[?&]dock31=0/.test(typeof location !== 'undefined' ? location.search : ''), ID: 'hb8_dock_c', PW: 653, PH: 999, GW: 21, GH: 32,
  CELLS: [[17,0],[19,0],[16,1],[17,1],[18,1],[19,1],[20,1],[16,2],[17,2],[18,2],[19,2],[20,2],[16,3],[17,3],[18,3],[19,3],[7,4],[8,4],[9,4],[16,4],[17,4],[18,4],[8,5],[9,5],[10,5],[11,5],[12,5],[15,5],[16,5],[17,5],[11,6],[12,6],[13,6],[14,6],[15,6],[16,6],[14,7],[15,7],[16,7],[6,8],[7,8],[14,8],[15,8],[6,9],[7,9],[8,9],[9,9],[10,9],[13,9],[14,9],[15,9],[9,10],[10,10],[11,10],[12,10],[13,10],[14,10],[12,11],[13,11],[14,11],[4,12],[5,12],[11,12],[12,12],[13,12],[14,12],[4,13],[5,13],[6,13],[7,13],[8,13],[9,13],[11,13],[12,13],[7,14],[8,14],[9,14],[10,14],[11,14],[12,14],[10,15],[11,15],[12,15],[9,16],[10,16],[11,16],[3,17],[4,17],[5,17],[9,17],[10,17],[11,17],[4,18],[5,18],[6,18],[7,18],[8,18],[9,18],[10,18],[8,19],[9,19],[10,19],[7,20],[8,20],[9,20],[10,20],[7,21],[8,21],[6,22],[7,22],[8,22],[3,23],[4,23],[6,23],[7,23],[8,23],[2,24],[3,24],[4,24],[5,24],[6,24],[7,24],[1,25],[2,25],[3,25],[6,25],[7,25],[1,26],[2,26],[3,26],[5,26],[6,26],[7,26],[8,26],[3,27],[4,27],[5,27],[6,27],[7,27],[5,28],[6,28],[4,25],[5,25]],
  LAND: [4, 25],      /* the notch's landing, in the painting's tiles (its tile and the next are boards: you stand at the notch) */
  BERTH: [[0, 5, 'pier'], [-1, 9, 'pier'], [-3, 13, 'pier'], [-4, 18, 'pier'], [18, 13, 'moor'], [15, 19, 'moor'], [13, 24, 'moor']],      /* hull box: left column, bottom row (painting tiles), as painted */
  why: '',
  fit: function (A, isW0, land0, dir) { var Z = ZDOCK31; if (!Z.on || !A) return null; var isW = Z.W || isW0, land = function (x, y) { return Math.hypot(x + 0.5, y + 0.5) <= 46 ? land0(x, y) : !isW(x, y); }; var flip = dir && dir[0] > 0.2, tx = function (x) { return flip ? Z.GW - 2 - x : x; };
    var C = Z.CELLS.map(function (c) { return [tx(c[0]), c[1]]; }), best = null;
    var sx = flip ? Z.GW - 2 - 18 : 18;      /* the stair's middle column, top row 0 */
    for (var dy = -3; dy <= 5; dy++) for (var dx = -8; dx <= 4; dx++) { var ox = A.x - sx + dx, oy = A.y + dy, bad = 0, stairLand = false;
      for (var i = 0; i < C.length; i++) { var x = ox + C[i][0], y = oy + C[i][1]; if (C[i][1] <= 2) { if (!isW(x, y) && land(x, y)) stairLand = true; continue; } if (!isW(x, y)) { bad++; if (bad > 0) break; } }
      if (bad) continue; var touch = stairLand; if (!touch) for (var k = 0; k < C.length && !touch; k++) if (C[k][1] === 0) [[0, -1], [1, 0], [-1, 0]].forEach(function (o) { if (!isW(ox + C[k][0] + o[0], oy + o[1]) && land(ox + C[k][0] + o[0], oy + o[1])) touch = true; });
      if (!touch) continue; var sc = Math.abs(dx) + Math.abs(dy); if (!best || sc < best.sc) best = { ox: ox, oy: oy, sc: sc }; }
    if (!best) { Z.why = 'no room in the lake at the harbor'; return null; }
    var cells = C.map(function (c) { return [best.ox + c[0], best.oy + c[1]]; }), st = [cells.reduce(function (a, c) { return c[1] < a[1] ? c : a; })], seen = {}, order = [];
    var key = function (c) { return c[0] + ',' + c[1]; }, inS = {}; cells.forEach(function (c) { inS[key(c)] = 1; }); seen[key(st[0])] = 1;
    while (st.length) { var c0 = st.shift(); order.push(c0); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (o) { var n = [c0[0] + o[0], c0[1] + o[1]], k = key(n); if (inS[k] && !seen[k]) { seen[k] = 1; st.push(n); } }); }
    var L = [best.ox + tx(Z.LAND[0]), best.oy + Z.LAND[1]], bw = Z.BERTH.map(function (b) { return [best.ox + (flip ? Z.GW - 1 - b[0] - 6 : b[0]), best.oy + b[1], b[2]]; });
    var dv = flip ? [0.707, 0.707] : [-0.707, 0.707], boat = null; for (var k2 = 1; k2 < 12 && !boat; k2++) { var bx = Math.round(L[0] + dv[0] * k2), by = Math.round(L[1] + dv[1] * k2); if (!inS[bx + ',' + by] && isW(bx, by)) boat = [L[0] + dv[0] * (k2 + 0.6), L[1] + dv[1] * (k2 + 0.6)]; }      /* Dunn's longboat waits off the landing's open side, on open water */
    return { cells: order, end: L, dir: dv, berths: bw, pic: { ox: best.ox, oy: best.oy, flip: flip, boat: boat } }; }
};
