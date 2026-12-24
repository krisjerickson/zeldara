// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZW-end1224.js — Dec 24, evening (Kris):
// ║  1. "our loading screen changed to an old title screen image, with just an image of the world tree in the water, versus having the world
// ║     tree island, like in the title screen. let's make sure it's the title screen image": the first load's screen now shows the title's
// ║     own painting (the title film's first frame, title3_f01, with the World Tree isle), placed as the title places it (its top quarter).
// ║     The old title painting (title2_c) is kept only as a fallback while the film's frames are not in.
// ║  2. "check back into the end-game items related to the world tree island rising and being able to sail to it … add a place in the
// ║     sandbox to be able to check this out, too": Spirit saga → Ⅸ The last saga → 🌳 The World Tree isle: the rising (the panels, then the
// ║     isle in the lake), Dunn's longboat at the pier, the isle itself (sailing up to it), and the open sea (the wreck, the whale, the islets).
// ═══════════════════════════════════════════════════════════════════════
var ZEND1224 = { on: true,
  /* the title's own painting, as a url */
  titlePic: function () { try { if (typeof ZCUT !== 'undefined' && ZCUT.painted) { var u = ZCUT.painted('title3_f01') || ZCUT.painted('title3_base'); if (u) return u; } } catch (e) {} return ''; },
  /* the sandbox's end-game buttons */
  prep: function (ws, ps, risen) { ps.worldTree = ps.worldTree || 1; ps.spiritsFreed = ps.spiritsFreed || []; if (risen) { ps.wtRise = 1; ps.wtBoat = 1; } else { ps.wtRise = 0; ps.wtBoat = 0; }
    var D = ws._end175; if (D) { ['isle', 'glow', 'moor'].forEach(function (k) { try { if (D[k] && D[k].destroy) D[k].destroy(); } catch (e) {} D[k] = null; }); } },
  rising: function () { SBSAGA.go(function (ws, ps) { ZEND1224.prep(ws, ps, false); SBSAGA.tp(ws, CENTER_X * TILE, (CENTER_Y + 3) * TILE);
      showNotif('🌳 All forty spirits are home — the World Tree rises in a moment (you are in the village).', '#9fe8a0'); }); },
  pier: function () { SBSAGA.go(function (ws, ps) { ZEND1224.prep(ws, ps, true); var P = ZEND175.pier(); if (!P) { showNotif('No village pier in this world yet.', '#ff6666'); return; }
      SBSAGA.tp(ws, P.x, P.y); showNotif('⛵ Dunn\'s longboat is moored at the end of the pier — [Tab] to sail.', '#9fe8ff'); }); },
  isle: function () { SBSAGA.go(function (ws, ps) { ZEND1224.prep(ws, ps, true); var P = ZEND175.pier(); if (!P) return; ZEND175.board(ws); var L = ZEND175.lake(), r = (ZEND175.ISLE_R + 1.2) * TILE;
      /* the water just off the isle, on the side facing the pier */
      var a = Math.atan2(P.y - L.y, P.x - L.x), x = L.x + Math.cos(a) * r, y = L.y + Math.sin(a) * r; for (var k = 0; k < 16; k++) { var tx = Math.floor(x / TILE), ty = Math.floor(y / TILE); if (ZEND175.water(ws.tiles[ty] && ws.tiles[ty][tx])) break; a += Math.PI / 8; x = L.x + Math.cos(a) * r; y = L.y + Math.sin(a) * r; }
      SBSAGA.tp(ws, x, y); showNotif('🌳 Beside the World Tree isle — [Tab] to step under the tree.', '#8fe8a0'); }); },
  sea: function () { SBSAGA.go(function (ws, ps) { ZEND1224.prep(ws, ps, true); var S = ZEND175.sea(ws); if (!S) { showNotif('This world has no open sea the boat can reach.', '#ff6666'); return; } ZEND175.board(ws);
      SBSAGA.tp(ws, S.mouth[0], S.mouth[1]); showNotif('🌊 The open sea round Runeheim: the lighthouse islet, the seals, the whale and a wreck with one last chest.', '#9fe8ff'); }); }
};
(function () { if (!ZEND1224.on) return;
  /* 1 · the first load's screen: the title's painting */
  if (typeof ZR166 !== 'undefined' && ZR166.one) { var p0 = ZR166.one.pic; ZR166.one.pic = function () { return ZEND1224.titlePic() || (p0 ? p0.apply(this, arguments) : ''); };
    try { var st = document.createElement('style'); st.textContent = '#zload .zl-bg{background-position:center 25%!important}'; (document.head || document.documentElement).appendChild(st); } catch (e) {} }
  /* 2 · the sandbox */
  if (typeof SBSAGA !== 'undefined' && SBSAGA.ARCS && typeof ZEND175 !== 'undefined') { var a0 = SBSAGA.ARCS; SBSAGA.ARCS = function () { var A = a0.apply(this, arguments);
      var X = A.find(function (a) { return a && a.n === 'Ⅸ'; }); if (!X || !X.rows) return A; var B = function (t, f, tip) { return { t: t, f: f, tip: tip }; };
      X.rows.push({ l: '🌳 The World Tree isle', b: [B('Rising', ZEND1224.rising, 'All forty spirits free: in the village the rising panels play, then the isle stands in Mirror Lake'),
        B('Longboat', ZEND1224.pier, 'After the rising: Dunn\'s longboat at the end of the village pier ([Tab] to sail)'),
        B('The isle', ZEND1224.isle, 'Sailing: beside the World Tree isle ([Tab] for the last words under the tree, healed in full)'),
        B('Open sea', ZEND1224.sea, 'Sailing: out past the lake to the open sea — the lighthouse islet, the seal rocks, the whale, the wreck')] });
      return A; }; }
})();
