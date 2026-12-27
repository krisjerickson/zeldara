// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZX-perf1224.js — Dec 24, the lag pass (Kris: "we are still having issues with lag throughout the game, with lag happening even just
// ║ when walking around the map … make sure as part of play testing we dig in and test all sources of lag"). tests/probe_walk.py found, in
// ║ the game's own work per frame while walking the village (the drawing switched off):
// ║  · 375–380 document.getElementById calls a frame: _openOverlays() (is any menu open?) was asked ~10 times a frame, and looked up and
// ║    style-checked ~40 overlay elements each time → now answered once a frame, from element references kept between frames (Game Bible L-R9).
// ║  · ZR166.inBld (is a point inside a building's footprint?) ran ~8 times a frame, each time testing every world prop with a regular
// ║    expression (0.26 ms a call, 2 ms a frame) → the building rectangles are listed once per world and kept until the world or its props
// ║    change (L-R10).
// ║  (and 09-hero-core.js: _heroStatusTick no longer walks all ~800 overworld monsters a frame — only burning or slowed ones.)
// ║  · THE BIG ONE — whenever world.bin.gz was stale (its hash covers every game file and the painting indexes, so ANY code change or
// ║    painting intake without `python3 tests/bake_world.py` made it stale), the worker painter switched itself off and every ground chunk
// ║    was painted on the main thread while you walked (in the test browser 16 ms a frame on average, slices up to 40 ms, mounts to 240 ms),
// ║    on top of a world generated at New Game. Now, when the bake is stale, the world the game just generated is handed to the workers
// ║    instead (encoded once, under the start curtain), so the ground is always painted off the main thread (L-R2, L-R3).
// ║  · Boss fights (tests/probe_boss.py, Surtvald on the Molten Isles' boss floor): every 3 s the lighting's auto-exposure (27zzy ZQF157.readL)
// ║    read 9 patches of the screen back from the graphics card (gl.readPixels) — a forced wait for the GPU to finish, the classic cause of
// ║    a regular hitch. It no longer reads while a boss is within ~900 px; it catches up after (L-R6).
// ║    And the first use of each boss effect (ZFX.key: cut from the fx pages into a texture) cost up to 150 ms in the middle of the fight →
// ║    on a last floor the fx pages are decoded ahead (img.decode, off the main thread) and the boss effects (bfx_*) are made one a frame
// ║    while you walk in, before any blow lands (L-R5).
// ║ Switch: ?perf1224=0.
// ═══════════════════════════════════════════════════════════════════════
var ZPERF1224 = { on: !/[?&]perf1224=0/.test(location.search), els: {}, memo: { f: -1, v: null } };
(function () { if (!ZPERF1224.on) return;
  var frame = function () { try { return game.loop.frame; } catch (e) { return -1; } };
  /* 1 · is any menu open? — once a frame, element references kept */
  if (typeof _openOverlays === 'function' && typeof PAUSE_OVERLAYS !== 'undefined') {
    var el = function (id) { var e = ZPERF1224.els[id]; if (!e || !e.isConnected) { e = document.getElementById(id); if (e) ZPERF1224.els[id] = e; } return e; };
    _openOverlays = function () { var f = frame(), M = ZPERF1224.memo; if (f >= 0 && M.f === f && M.v) return M.v.slice();
      var out = []; for (var i = 0; i < PAUSE_OVERLAYS.length; i++) { var e = el(PAUSE_OVERLAYS[i]); if (_isOverlayShown(e)) out.push(PAUSE_OVERLAYS[i]); }
      M.f = f; M.v = out; return out.slice(); };
    /* anything that opens or closes a menu this frame sees it at once */
    ['openModal', 'closeModal', '_closeAllModals'].forEach(function (k) { var f0 = window[k]; if (typeof f0 !== 'function') return; window[k] = function () { ZPERF1224.memo.f = -1; return f0.apply(this, arguments); }; });
  }
  /* 0 · the worker painter even with a stale bake: the generated world goes to the workers */
  if (typeof ZWP !== 'undefined' && typeof ZWORLD !== 'undefined' && ZWORLD.encode) {
    var s0 = ZWP.start; ZWP.start = function () { var r = s0.apply(this, arguments); if (ZWP.state === 'no' && /no baked world/.test(ZWP.why || '') && ZWP.want()) ZPERF1224.genWorkers(); return r; };
    ZPERF1224.genWorkers = function () { if (ZPERF1224._gw) return; ZPERF1224._gw = 1; var tries = 0;
      (function poll() { if (typeof _worldData === 'undefined' || !_worldData) { if (++tries < 1200) setTimeout(poll, 250); return; }
        try { var t0 = performance.now(), buf = ZWORLD.encode(_worldData, ZWORLD.hash()), st = ZWORLD.state, used = ZWORLD.used, b0 = ZWORLD.buf;
          ZWORLD.buf = buf; ZWORLD.state = 'ready'; ZWP.state = 'off'; ZWP.why = ''; try { s0.call(ZWP); } finally { ZWORLD.state = st; ZWORLD.used = used; if (ZWP.state === 'no') ZWORLD.buf = b0; }
          ZPERF1224.genMs = Math.round(performance.now() - t0); ZWP.why = ZWP.why || ('workers fed the generated world (the bake is stale), ' + ZPERF1224.genMs + ' ms');
        } catch (e) { ZWP.state = 'no'; ZWP.why = 'stale bake, and the generated world could not be handed over: ' + (e && e.message); } })(); };
  }
  /* 3 · no GPU read-back in the middle of a boss fight */
  if (typeof ZQF157 !== 'undefined' && ZQF157.expose) { var ex0 = ZQF157.expose;
    ZQF157.expose = function (sc) { try { var px = sc.px !== undefined ? sc.px : (sc.player && sc.player.x), py = sc.py !== undefined ? sc.py : (sc.player && sc.player.y), M = sc.monsters || [];
        for (var i = 0; i < M.length; i++) { var m = M[i]; if (m && m.isBoss && !m.dead && Math.hypot(m.x - px, m.y - py) < 900) return; } } catch (e) {}
      return ex0.apply(this, arguments); }; }
  /* 4 · a last floor makes its boss effects before the fight, not during it */
  if (typeof DungeonScene !== 'undefined' && typeof ZFX !== 'undefined' && ZFX.key) { var cr0 = DungeonScene.prototype.create;
    DungeonScene.prototype.create = function () { var r = cr0.apply(this, arguments); var sc = this;
      try { if (!sc.isLastFloor || typeof ZScn === 'undefined') return r; var I = (ZScn.META || {}).items || {}, ids = Object.keys(I).filter(function (k) { return /^bfx_/.test(k); }), pages = {};
        ids.forEach(function (k) { var e = I[k]; if (e && e[0]) pages[e[0]] = 1; }); var D = Object.keys(pages).map(function (p) { var im = ZScn.img && ZScn.img[p]; return im && typeof ZDEC !== 'undefined' ? ZDEC.page(p) : im && im.decode ? im.decode().catch(function () {}) : null; }).filter(Boolean);
        var q = ids.slice(), go = function () { if (!sc.sys || !sc.sys.isActive() || !q.length) { sc.events.off('update', go); return; } var t0 = performance.now(); while (q.length && performance.now() - t0 < 4) { try { var k1 = q.shift(), f1 = function () { ZFX.key(sc, k1); }; if (typeof ZDEC !== 'undefined') ZDEC.cut(f1); else f1(); } catch (e) {} } };
        Promise.all(D).then(function () { if (sc.sys && sc.sys.isActive()) sc.events.on('update', go); });      /* only once the pages are decoded: the first cut from an undecoded page was the 150 ms */ } catch (e) {} return r; }; }
  /* 2 · the building footprints, listed once per world */
  if (typeof ZR166 !== 'undefined' && ZR166.inBld) {
    var RX = /^(vbuild|windmill|tower|lighthouse|boathouse|stilthouse|fountain|well|statue|vegplot)$/;
    ZR166.inBld = function (ws, x, y) { var wd = ws.wd || {}, B = wd.buildings || [], P = wd.props || [], C = wd._inBld1224;
      if (!C || C.nb !== B.length || C.np !== P.length) { C = wd._inBld1224 = { nb: B.length, np: P.length, r: [] };
        B.forEach(function (b) { C.r.push([b.worldX / TILE, b.worldY / TILE, b.w || 4, b.h || 3]); });
        P.forEach(function (p) { if (RX.test(p.prop)) C.r.push([p.x, p.y, p.w, p.h]); }); }
      var tx = x / TILE, ty = y / TILE, R = C.r;
      for (var i = 0; i < R.length; i++) { var q = R[i]; if (tx > q[0] - 2.5 && tx < q[0] + q[2] + 2.5 && ty > q[1] - 2 && ty < q[1] + q[3] + 3) return true; }
      return false; };
  }
})();
