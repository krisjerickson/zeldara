// ── Round 178 · The next floor made while you walk this one (Kris: "loading between different levels in an adventure site takes awhile - look
//    into how we can reduce the loading time, with things like preloading the next floor").
//    Measured (test browser, software drawing, s1_tower): a floor change took about 1.4 s, of which building the floor itself — its layout and
//    its painted map (_buildSiteFloor) — was about 0.3 s, putting it on screen (_renderLabMap: the pictures to the graphics card, the sprites)
//    0.23 s, and the rest the old floor taken down and the other parts of a new floor (monsters, lights, puzzles).
//    Now, a few seconds after you arrive on a floor, when the browser is idle, the floor below (and the one above, if you came down) is built
//    in the background and kept; when you take the stairs it is used at once instead of being built again. A floor is kept for one use only
//    (each visit builds a fresh one as before, so nothing you changed on it is carried over), and at most two are held.
//    Switch: ZPRE178.on (?preload=0 for the old way). ZPRE178.hits / .miss count what happened.
var ZPRE178 = { on: (function () { try { return /[?&]preload=1/.test(location.search); } catch (e) { return false; } })(),      /* round 178 (Kris, in the Gilded Adit: "i stalled and it paused once i found the keeper"): the background build is one long step on the main thread (about a second on a slower machine) and it came a few seconds into each floor — off until it can be split into small steps; ?preload=1 to try it */ C: {}, order: [], MAX: 2, hits: 0, miss: 0, made: 0, DELAY: 2500,
  key: function (s) { if (!s) return null; try { var d = s.design, st = s.style, pl = s.plan;
      return [s.kind, s.seed, d && (d.id || d.name), st && (st.id || st.name || st), pl && (pl.id || pl.name || (typeof pl === 'string' ? pl : JSON.stringify(pl).length)), s.last ? 1 : 0, s.mirror ? 1 : 0, s.shuffle ? 1 : 0, s.hard || 0, s.zsp ? JSON.stringify(s.zsp) : ''].join('|'); } catch (e) { return null; } },
  put: function (k, m) { ZPRE178.C[k] = m; ZPRE178.order.push(k); while (ZPRE178.order.length > ZPRE178.MAX) { var o = ZPRE178.order.shift(); delete ZPRE178.C[o]; } },
  idle: function (f) { if (typeof requestIdleCallback === 'function') requestIdleCallback(f, { timeout: 4000 }); else setTimeout(f, 50); },
  ahead: function (sc) { if (!ZPRE178.on || !sc || sc._trialRun || !sc._site || typeof _siteFloorSpec !== 'function' || sc._bossPhase > 1) return;
    var fl = [sc.floor + 1]; if (sc.floor > 0) fl.push(sc.floor - 1);
    fl.forEach(function (f, i) { if (f < 0 || f >= (sc.maxFloors || 99)) return; ZPRE178.idle(function () { try { if (!sc.sys || !sc.sys.isActive() || sc._pzGo) return;
        var s = _siteFloorSpec(sc._site, f, sc.maxFloors), k = ZPRE178.key(s); if (!k || ZPRE178.C[k]) return; var t = performance.now(), m = ZPRE178.b0(s); if (m) { ZPRE178.put(k, m); ZPRE178.made++; ZPRE178.last = Math.round(performance.now() - t); } } catch (e) {} }); }); }
};
(function () {
  if (typeof _buildSiteFloor !== 'function') return; ZPRE178.b0 = _buildSiteFloor;
  _buildSiteFloor = function (spec) { if (ZPRE178.on && spec && spec.kind !== 'trial') { var k = ZPRE178.key(spec); if (k && ZPRE178.C[k]) { var m = ZPRE178.C[k]; delete ZPRE178.C[k]; ZPRE178.order = ZPRE178.order.filter(function (x) { return x !== k; }); ZPRE178.hits++; return m; } ZPRE178.miss++; } return ZPRE178.b0.apply(this, arguments); };
  if (typeof DungeonScene === 'undefined') return; var c0 = DungeonScene.prototype.create;
  DungeonScene.prototype.create = function () { var r = c0.apply(this, arguments); try { var sc = this; if (ZPRE178.on && this._lab) this.time.delayedCall(ZPRE178.DELAY, function () { ZPRE178.ahead(sc); }); } catch (e) {} return r; };
  /* leaving a site drops whatever was made for it */
  var x0 = DungeonScene.prototype._exitToWorld; if (x0) DungeonScene.prototype._exitToWorld = function () { ZPRE178.C = {}; ZPRE178.order = []; return x0.apply(this, arguments); };
})();
