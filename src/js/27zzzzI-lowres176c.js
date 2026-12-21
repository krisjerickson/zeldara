// ── Round 176c · The blurry painted pieces out of the world (Kris: "there is also a mix of low resolution painted images in the background
//    scenery and high resolution ones. the low resolution ones look weird, and should just be removed, we have enough high resolution ones").
//    A painted piece is drawn at twice the world's pixels; one painted small and shown big is blown up past 2.2 painted pixels a drawn pixel
//    and looks soft beside its neighbors. Those pieces of the world's dressing — the forest clumps (2.2–4.7 ×), the roadside vignettes, the
//    water pieces and the three softest set-pieces — are left out (ZScn.SKIP: the place simply is not dressed with them; every other piece
//    stays). The cliff pieces of the Great Scar stay (they are the cliff itself). Measured on the PC's index (5,751 pieces): 19 left out.
//    Runs where the scenery index is (the game and the world painters alike). Switch: ZLOW176.on; ?lowres=1 shows them again.
var ZLOW176 = { on: true, MAX: 2.2, FAM: /^(forest|vignettes|setpieces|water)-/, KEEP: /^scar_/, out: [],
  run: function () { try { if (typeof ZScn === 'undefined' || !ZScn.META || !ZScn.META.items) return; if (typeof location !== 'undefined' && /[?&]lowres=1/.test(location.search || '')) return;
      var I = ZScn.META.items, RS = ZScn.RES || 2; Object.keys(I).forEach(function (id) { var it = I[id]; if (!it || !ZLOW176.FAM.test(it[0]) || ZLOW176.KEEP.test(id)) return;
        if ((it[7] || 1) * RS > ZLOW176.MAX) { ZScn.SKIP[id] = 1; ZLOW176.out.push(id); } }); } catch (e) {} } };
if (ZLOW176.on) ZLOW176.run();
// ── Round 176c · The air's little pieces painted (Kris: "the falling leaves, and other background particles and things moving are still just
//    pixel art - these should be updated to painted images, but only if it is not going to add any lag. do an analysis first").
//    The analysis (Lab → Fixes): every drifting thing — the leaves in towers, castles and groves, the petals, the season's leaves, petals and
//    flakes — is a Phaser particle emitter drawing ONE tiny texture (a 10 × 6 ellipse drawn in code, shown with no smoothing: the "pixel" look).
//    A painted piece of the same kind costs the same: the same emitters, the same number of particles, one texture each (a few KB), no new
//    draw calls. So the textures themselves are swapped: once the paintings (sheet sc_fx176_air, paint list r176c.txt) are in, 'leaf',
//    'zs_leaf', 'zs_petal' and 'zs_flake' are redrawn from them (pale pieces, so each place's own tint still colors them), smoothed, in the same
//    textures — nothing else changes. Until then, as before.
var ZAIR176 = { on: true, MAP: { leaf: ['px_leaf', 16, 11], zs_leaf: ['px_leaf2', 18, 15], zs_petal: ['px_petal', 15, 12], zs_flake: ['px_flake', 12, 12] },
  swap: function (sc) { try { if (!ZAIR176.on || !sc || !sc.textures || typeof ZScn === 'undefined' || !ZScn.has) return; sc._air176 = sc._air176 || {};
      Object.keys(ZAIR176.MAP).forEach(function (k) { var M = ZAIR176.MAP[k]; if (sc._air176[k] || !ZScn.has(M[0])) return;
        var T = sc.textures.exists(k) && sc.textures.get(k), cv = T && T.getSourceImage && T.getSourceImage(); if (!cv || !cv.getContext) return;      /* drawn into the texture's own canvas (same size, same frame): emitters already running keep working */
        var it = ZScn.META.items[M[0]], im = ZScn.img[it[0]]; if (!im) return; var x = cv.getContext('2d'); x.clearRect(0, 0, cv.width, cv.height); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high';
        var s = Math.min(cv.width / it[3], cv.height / it[4]) * 1.15, w = it[3] * s, h = it[4] * s; x.drawImage(im, it[1], it[2], it[3], it[4], (cv.width - w) / 2, (cv.height - h) / 2, w, h);
        try { T.setFilter(Phaser.Textures.FilterMode.LINEAR); } catch (e) {} try { if (T.source && T.source[0] && T.source[0].update) T.source[0].update(); } catch (e) {} sc._air176[k] = 1; }); } catch (e) {} } };
if (typeof ZWP_IN_WORKER === 'undefined' && typeof setInterval !== 'undefined') setInterval(function () { try { if (typeof game === 'undefined' || !game.scene) return; ['World', 'Dungeon', 'Building'].forEach(function (n) { var s = game.scene.getScene(n); if (s && s.sys && s.sys.isActive()) ZAIR176.swap(s); }); } catch (e) {} }, 2000);
