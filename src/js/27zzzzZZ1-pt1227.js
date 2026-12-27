// Deep play-test run 6 (Dec 27). ?pt1227=0 switches all of it off.
//   L-P8 / L-v22 (R-285): "the ground never paints" at realms 2–4 (bridge_2, site_tower_2_54, Rimehall, the Ringmere; Kris's PC: 15 s to a painted
//   screen in realms 3 and 4). It was not the painter: the first time you arrive in a realm Runa's welcome ("Welcome to Fernheim! …") opens, a box
//   pauses the World, and a paused World does not run _updateChunks — so the ground behind the words stayed blank or blocky for as long as the box
//   was open. Now the painter goes on while a box holds the World (or an isle): the same _updateChunks, at most every third game step, and only while
//   a chunk on screen is still missing. Nothing else in the World moves.
var ZPT1227 = { on: !(typeof location !== 'undefined' && /[?&]pt1227=0/.test(location.search)), n: 0, painted: 0,
  missing: function (s) { try { var W = s._wr; if (!W) return false; return s._wrNeeded().some(function (n) { return n.vis && !W.chunks.has(n.key); }); } catch (e) { return false; } },
  step: function () { if (!ZPT1227.on || (++ZPT1227.n % 3)) return;
    ['World', 'Island'].forEach(function (k) { var s = game.scene.getScene(k); if (!s || !s._wr || !s.player || !game.scene.isPaused(k)) return;      /* asleep (inside a site or a building) is not paused */
      if (!ZPT1227.missing(s)) return; try { s._updateChunks(false); ZPT1227.painted++; } catch (e) { if (!ZPT1227._err) { ZPT1227._err = 1; console.warn('pt1227 paint', e); } } }); } };
if (typeof window !== 'undefined' && typeof document !== 'undefined' && typeof ZWP_IN_WORKER === 'undefined') window.addEventListener('load', function () { try { if (typeof game !== 'undefined' && game.events) game.events.on('step', ZPT1227.step); } catch (e) {} });
