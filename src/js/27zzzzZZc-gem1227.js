// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZZc-gem1227.js — Dec 27: THE GEMINI MOVES IN THE GAME (Kris ✓ the heroes' 63 moves on Dec 21: "these are pretty great!",
// ║ with Meteor and Time-slow remade holding the staff; Dec 27: "continue to progress on the animated gemini movements").
// ║ Where a move has a Gemini strip (assets/anim/<char>/<move>_<facing>.webp, listed in assets/anim/index.json by tools/anim/anim_pack.py),
// ║ the hero plays it instead of today's 2–6 painted frames: 8–16 frames cut from a smooth 4-second clip.
// ║  · the strip loads the first time the move is needed; until then (or if it fails) the painted frames play as before;
// ║  · it stands where the painted frame stood: the same body height (the strip's body is 160 px, scaled to the hero's), the feet on the
// ║    same spot, flipped the same way;
// ║  · it keeps the game's timing: a walk or run cycle as long as today's (so the feet do not slide), a sword swing over the swing's 0.45 s,
// ║    a bow over 0.7 s, a spell over its cast time; idle breathes over at least 2.4 s.
// ║ Off: ?gem=0. ZGEM.CH: which characters play strips (the heroes now; the bosses once they are cut at their size — see the Lab's Anim tab).
// ═══════════════════════════════════════════════════════════════════════
var ZGEM = { on: !/[?&]gem=0/.test(location.search), B: 'assets/anim/', CH: { hero_m: 1, hero_f: 1 }, idx: null, st: {}, img: {}, _pre: {},
  CYC: { walk: 0.1, run: 0.11, idle: 0.6, block: 0.3, rest: 0.6, sleep: 0.6 }, ONE: { ranged: 0.7, melee: 0.45 }, IDLE_MIN: 2.4,
  boot: function () { if (!ZGEM.on || ZGEM.idx) return; ZGEM.idx = {}; try { fetch(ZGEM.B + 'index.json').then(function (r) { return r.ok ? r.json() : {}; }).then(function (j) { ZGEM.idx = j || {}; }).catch(function () {}); } catch (e) {} },
  key: function (ch, mv) { return 'zgem_' + ch + '_' + mv; },
  // the strip as a Phaser sprite sheet, loaded once (null until it is ready)
  tex: function (scene, ch, mv) { var E = ZGEM.idx && ZGEM.idx[ch] && ZGEM.idx[ch][mv]; if (!E) return null; var k = ZGEM.key(ch, mv), T = scene.textures;
    if (T.exists(k)) return E; var s = ZGEM.st[k]; if (s === 'bad' || s === 'load') return null;
    ZGEM.st[k] = 'load'; var im = new Image(); im.onload = function () { try { if (!T.exists(k)) T.addSpriteSheet(k, im, { frameWidth: E.w, frameHeight: E.h }); ZGEM.st[k] = 'ok'; } catch (e) { ZGEM.st[k] = 'bad'; } };
    im.onerror = function () { ZGEM.st[k] = 'bad'; }; im.src = ZGEM.B + ch + '/' + mv + '.webp'; ZGEM.img[k] = im; return null; },
  // which strip frame: the game's own clock for the move (st._zt restarts when a one-shot move starts)
  frame: function (ch, anim, f, E, st, P) { var N = E.n, t = st._zt || 0, base = anim.split('_')[0];
    if (E.loop) { var per = ZGEM.CYC[base] || ZGEM.CYC[anim] || 0.3, n = (typeof ZAtlas !== 'undefined' && ZAtlas.count(ch, anim, f)) || 4, cyc = per * n; if (base === 'idle' || base === 'rest' || base === 'sleep') cyc = Math.max(ZGEM.IDLE_MIN, cyc); return Math.floor(t / cyc * N) % N; }
    var dur = base === 'magic' || st.cast > 0 ? (st.castT || 0.4) : (ZGEM.ONE[base] || 0.6), a = E.act || [0, N - 1], k = Math.min(1, t / dur); return Math.max(0, Math.min(N - 1, a[0] + Math.floor(k * (a[1] - a[0] + 0.999)))); },      /* Dec 27: a whole clip is cut (the full arc); the game plays its moving part (act) over the move's time */
  apply: function (scene, sprite, st) { if (!ZGEM.on || !sprite || !st || !st.anim || st.zride) return ZGEM.off(sprite);
    var who = typeof _heroWho === 'function' ? _heroWho(scene) : 'm', ch = 'hero_' + who; if (!ZGEM.CH[ch]) return ZGEM.off(sprite);
    if (!ZGEM._pre[ch] && ZGEM.idx && ZGEM.idx[ch]) { ZGEM._pre[ch] = 1; ['idle', 'walk', 'run', 'melee_sword', 'block'].forEach(function (a) { ['f', 's', 'b'].forEach(function (fc) { ZGEM.tex(scene, ch, a + '_' + fc); }); }); }      /* the moves seen every minute, fetched at once so they never start on the old frames */
    var f = String(st._za || '').slice(-1), mv = st.anim + '_' + f, E = ZGEM.tex(scene, ch, mv); if (!E) return ZGEM.off(sprite);
    var j = ZGEM.frame(ch, st.anim, f, E, st), k = ZGEM.key(ch, mv), C = typeof ZAtlas !== 'undefined' && ZAtlas.META && ZAtlas.META.chars[ch], h0 = (C && C.h0) || 112;
    if (!sprite._zgOn) { sprite._zgOn = true; sprite._zgO = [sprite.originX, sprite.originY]; }
    if (sprite.texture.key !== k || sprite.frame.name !== j) sprite.setTexture(k, j);
    sprite.setOrigin(E.ax, E.ay).setScale(sprite.scaleX * h0 / (E.body || 160), sprite.scaleY * h0 / (E.body || 160));
    if (sprite.flipX) sprite.setOrigin(1 - E.ax, E.ay); st.gem = mv; return true; },
  off: function (sprite) { if (sprite && sprite._zgOn) { sprite._zgOn = false; if (sprite._zgO) sprite.setOrigin(sprite._zgO[0], sprite._zgO[1]); } return false; },
  install: function () { if (!ZGEM.on || typeof ZAtlas === 'undefined' || !ZAtlas.hero) return; ZGEM.boot();
    var s0 = ZAtlas.set; ZAtlas.set = function (img) { var r = s0.apply(this, arguments); if (r && img) img._zgS = 1; return r; };      /* the hero path set a painted frame (and its scale) this frame */
    var h0 = ZAtlas.hero; ZAtlas.hero = function (scene, sprite, st) { if (sprite) sprite._zgS = 0; var r = h0.apply(this, arguments); if (r && st && st.painted && sprite && sprite._zgS) { try { if (!ZGEM.apply(scene, sprite, st) && st) st.gem = null; } catch (e) { ZGEM.off(sprite); } } else ZGEM.off(sprite); return r; }; }
};
ZGEM.install();
