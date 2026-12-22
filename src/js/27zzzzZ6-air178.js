// ── Round 178 · The drifting leaves: outdoors only, and painted (Kris: "there shouldn't be leaves falling in the underground crypt (nor in
//    any building). also, i don't see the new painted image leaves" · "there should not be leaves during this screen" — the Gilded Adit's
//    "How hard, this time?").
//    The leaves Kris saw were not the game's painted ones at all: they are the realm's theme layer (06, #ambient-layer) — 20 orange CSS
//    ovals over the whole page — which round 153 hid only in three indoor scenes. Now:
//      · the layer shows only while you are out in the open world or on an isle — never in the crypt, a building, the Hall of Deeds, an
//        adventure site, a forge, the feast hall, or while a door's choice (a site screen, "How hard?") or a loading screen is up;
//      · its leaves are the painted leaves (ed_leaf_autumn, ed_leaf_red, air_leaf_orange — the same paintings as the world's drifting
//        leaves), each a little picture turning as it falls, instead of a flat orange oval.
//    Switch: ZAIR178.on.
var ZAIR178 = { on: true, LEAVES: ['ed_leaf_autumn', 'ed_leaf_red', 'air_leaf_orange', 'ed_leaf_autumn', 'air_leaf_orange', 'ed_leaf_red'],
  outdoors: function () { try { if (typeof game === 'undefined' || !game.scene) return false;
      var on = function (k) { return game.scene.isActive(k) && !game.scene.isSleeping(k) && !game.scene.isPaused(k); };
      if (on('Title')) return true; if (!on('World') && !on('Island')) return false;
      var busy = ['Building', 'Dungeon', 'GloryRoom', 'CryptRoom', 'FeastHall', 'Sky', 'VolcanoMaze', 'VolcanoBulletHell', 'VolcanoPuzzle', 'VolcanoEscape', 'VolcanoBossRush'].some(function (k) { return game.scene.isActive(k) || game.scene.isPaused(k); });
      if (busy) return false;
      if (typeof document !== 'undefined' && ['zd177', 'zss152', 'zmine', 'zload', 'zhb178'].some(function (id) { var e = document.getElementById(id); return e && e.style.display !== 'none'; })) return false;
      return true; } catch (e) { return true; } },
  paint: function (el) { if (typeof ZHUD === 'undefined' || !ZHUD.pic) return; var L = [].slice.call(el.children).filter(function (d) { return !d._air178 && /animation:\s*lf\d/.test(d.getAttribute('style') || ''); }); if (!L.length) return;
    var urls = ZAIR178.LEAVES.map(function (id) { return ZHUD.pic(id); }); if (!urls.some(Boolean)) return;
    L.forEach(function (d, i) { var u = urls[i % urls.length] || urls.find(Boolean); if (!u) return; var s = 13 + (i % 4) * 2;
      d.style.background = 'url(' + u + ') center/contain no-repeat'; d.style.width = s + 'px'; d.style.height = s + 'px'; d.style.borderRadius = '0'; d._air178 = 1; }); },
  tick: function () { if (!ZAIR178.on || typeof document === 'undefined') return; var el = document.getElementById('ambient-layer'); if (!el) return;
    var want = ZAIR178.outdoors() ? 'visible' : 'hidden'; if (el.style.visibility !== want) el.style.visibility = want; if (want === 'visible') ZAIR178.paint(el); }
};
if (typeof setInterval !== 'undefined' && typeof ZWP_IN_WORKER === 'undefined') {
  /* round 153's own check (on its own timer) only knew three indoor scenes; it now leaves the layer shown, and this one hides it (visibility) */
  setTimeout(function () { if (ZAIR178.on && typeof ZFIRE153 !== 'undefined') ZFIRE153.INDOOR = []; }, 0);
  setInterval(ZAIR178.tick, 250);
}
