// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZD-fjord1222.js — Dec 22 (deep play-test run 1, finding 12: "a foe stood on the fjord's new cliff band"; Kris: "all look good").
// ║ Round 178's mountain wall turned the north of Greyhollow into cliff after the island's two monster camps had their fixed places, so a
// ║ camp could sit up on the rock where you cannot reach it. On a fjord, a camp whose ground is blocked now moves to the nearest open
// ║ land (its whole 5 × 5 square clear), and any roamer that ends up on blocked ground moves to the nearest open tile.
// ═══════════════════════════════════════════════════════════════════════
var ZFJ1222 = { on: !/[?&]fjord1222=0/.test(location.search || ''),
  open: function (sc, x, y, r) { var wd = sc.wd; for (var j = -r; j <= r; j++) for (var i = -r; i <= r; i++) { var X = x + i, Y = y + j;
      if (Y < 0 || X < 0 || !sc.tiles[Y] || X >= sc.tiles[Y].length) return false; var v = sc.tiles[Y][X], k = Y * WORLD_W + X;
      if (ALWAYS_BLOCKED.has(v) || v === T.PROP || v === T.SHALLOW_WATER || v === T.BRIDGE || (wd.cls && wd.cls[k] !== WM.LAND)) return false; } return true; },
  /* the nearest place (spiral out to 24 tiles) whose (2r+1)-square is open land */
  near: function (sc, x, y, r) { if (ZFJ1222.open(sc, x, y, r)) return null; for (var d = 1; d <= 24; d++) for (var j = -d; j <= d; j++) for (var i = -d; i <= d; i++) {
      if (Math.max(Math.abs(i), Math.abs(j)) !== d) continue; if (ZFJ1222.open(sc, x + i, y + j, r)) return { x: x + i, y: y + j }; } return null; }
};
(function () { if (!ZFJ1222.on || typeof IslandScene === 'undefined') return; var I = IslandScene.prototype, m0 = I._initIslandMonsters;
  I._initIslandMonsters = function () { var self = this, mc = this._makeCamp;
    if (!(this.castle && typeof ZMINE !== 'undefined' && ZMINE.qOf && ZMINE.qOf(this.castle))) return m0.apply(this, arguments);      /* only the fjords, where the mountain wall was added */
    this._makeCamp = function (q, tx, ty) { var a = arguments, p = null; try { p = ZFJ1222.near(self, tx, ty, 2); } catch (e) {} if (p) { a = Array.prototype.slice.call(arguments); a[1] = p.x; a[2] = p.y; } return mc.apply(self, a); };
    try { return m0.apply(this, arguments); } finally { delete this._makeCamp;
      try { (this.worldMonsters || []).forEach(function (m) { if (!m || m.x == null) return; var tx = Math.floor(m.x / TILE), ty = Math.floor(m.y / TILE), p = ZFJ1222.near(self, tx, ty, 0); if (!p) return;
          var nx = p.x * TILE + TILE / 2, ny = p.y * TILE + TILE / 2, ddx = nx - m.x, ddy = ny - m.y; m.x = nx; m.y = ny;
          ['homeX', 'spawnX', 'hx', 'campX', 'ox'].forEach(function (f) { if (typeof m[f] === 'number') m[f] += ddx; }); ['homeY', 'spawnY', 'hy', 'campY', 'oy'].forEach(function (f) { if (typeof m[f] === 'number') m[f] += ddy; });
          if (m.sprite && m.sprite.setPosition) m.sprite.setPosition(nx, ny); if (m.cont && m.cont.setPosition) m.cont.setPosition(nx, ny); }); } catch (e) {} } };
})();
