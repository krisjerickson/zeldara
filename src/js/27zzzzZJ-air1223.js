// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZJ-air1223.js — Dec 23 (Kris: "I also like the new painted leaves! However, there are a few too many, let's reduce by about half.
// ║ And then they also need to follow the seasons, right now orange leaves show up in spring").
// ║ The drifting things over the open world (the #ambient-layer, round 178's painted leaves) now:
// ║  · half as many (every other one is put away);
// ║  · follow the season (ZSEASON.cur), from the season's air paintings (sc_seas_air, round 115) and the world's leaves:
// ║      the thaw — white petals, pollen, young green leaves · summer — green leaves, pollen · autumn — orange, gold, red, brown leaves ·
// ║      winter — snowflakes and frost glints · Freya's spring — pink and white petals, blossom sprigs.
// ║  The layer is repainted when the season turns.  ?air1223=0 turns it off.
// ═══════════════════════════════════════════════════════════════════════
var ZAIR1223 = { on: !/[?&]air1223=0/.test(location.search || ''), KEEP: 0.5,
  SETS: { sp: ['air_petal_white', 'ed_leaf_green', 'air_pollen', 'ed_leaf_green', 'air_petal_white', 'air_pollen'],
          su: ['ed_leaf_green', 'air_pollen', 'ed_leaf_green', 'air_pollen'],
          au: ['ed_leaf_autumn', 'air_leaf_orange', 'air_leaf_gold', 'ed_leaf_red', 'air_leaf_brown', 'air_leaf_orange'],
          wi: ['air_flake', 'air_frost', 'air_flake', 'air_frost'],
          bl: ['air_petal_pink', 'air_petal_white', 'air_blossom', 'air_petal_pink', 'air_petal_white'] },
  SIZE: { air_pollen: 0.6, air_frost: 0.7, air_flake: 0.75, air_blossom: 1.3 },
  season: function () { return (typeof ZSEASON !== 'undefined' && ZSEASON.on && ZSEASON.cur) || 'au'; },
  paint: function (el) { if (typeof ZHUD === 'undefined' || !ZHUD.pic) return; var s = ZAIR1223.season(), set = ZAIR1223.SETS[s] || ZAIR1223.SETS.au;
    var L = [].slice.call(el.children).filter(function (d) { return /animation:\s*lf\d/.test(d.getAttribute('style') || '') || d._air178; }); if (!L.length) return;
    var urls = set.map(function (id) { return ZHUD.pic(id); }); if (!urls.some(Boolean)) return;
    L.forEach(function (d, i) { if (d._a1223 === s) return; d._a1223 = s; d._air178 = 1;
      if (i % Math.round(1 / ZAIR1223.KEEP) !== 0) { d.style.display = 'none'; return; } d.style.display = '';
      var k = i % set.length, u = urls[k] || urls.find(Boolean), z = (13 + (i % 4) * 2) * (ZAIR1223.SIZE[set[k]] || 1);
      d.style.background = 'url(' + u + ') center/contain no-repeat'; d.style.width = z + 'px'; d.style.height = z + 'px'; d.style.borderRadius = '0'; }); }
};
(function () { if (!ZAIR1223.on || typeof ZAIR178 === 'undefined') return; ZAIR178.paint = function (el) { return ZAIR1223.paint(el); }; })();
