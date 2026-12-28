// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZZb-arena1227.js — Dec 27: THE BOSS ARENAS, REWORKED (Kris, Lab arena1227 + his answers the same day).
// ║ "i still like the last part of the adventure site being the first phase of the boss, but we need to change a few things":
// ║  1 · at most 3 other monsters in the boss's arena: the rest of a last floor's monsters are moved out of the arena when the floor is
// ║      built (and any still inside past three melt away when it locks);
// ║  2 · the boss is not waiting for you: it (with its allies or kin) appears only when you walk into the arena — a rune circle flares on
// ║      the floor in the boss's own color, the ground cracks, a burst, and the boss rises out of the light (Kris: code now, Gemini later);
// ║  3 · near the middle the camera comes 25% closer (1.6 → 2.0) and the arena LOCKS: a glowing rune wall rises along its border and
// ║      neither you nor the monsters can cross it until the boss falls (Kris: "glowing rune wall"); later phases keep their own arenas,
// ║      each locked the moment you arrive (Kris: "keep own arenas, locked");
// ║  4 · bosses smaller: 30% off, then held at 2–3.5× the hero's height; the final bosses (Surtharn's forms, Solmyrk) up to 4.5×
// ║      (Kris picked C, Lab size1227). A boss already smaller than 2× (a drakeling) keeps its size;
// ║  5 · the whole arena revealed (no fog in it);
// ║  6 · rectangular borders: the second-phase arenas' round, moat, island and cross shapes become rectangles, with pits or moats only
// ║      inside (07u); the site's last room was already a rectangle (07zx ZSP.arena).
// ║ Off: ?arena1227=0. Parts: ZAR.on (lock, appear, cap), ZAR.SIZE (boss heights), ZAR.RECT (arena shapes).
// ═══════════════════════════════════════════════════════════════════════
var ZAR = { on: !/[?&]arena1227=0/.test(location.search), SIZE: true, RECT: true, CAP: 3, ZOOM: 2.0, HERO_BODY: 36.6, CUT: 0.7, LO: 2, HI: 3.5, HI_LAST: 4.5,      /* Kris, Dec 27 (Lab size1227, after the first build): C, but up to 3.5x, the final bosses (Surtharn, Solmyrk) up to 4.5x */
  LAST: /^(surt_|grim_)/,      /* Surtharn's six forms, Solmyrk's three */
  WALL: 0x9ff4ff,

  // ── 4 · boss heights (D.h is the boss's body height on screen; the hero's body is about 36.6 of those units — measured Dec 27) ──
  sizeOf: function (slot, h) { var r = h / ZAR.HERO_BODY; if (r < ZAR.LO) return h; var q = Math.min(ZAR.LAST.test(slot) ? ZAR.HI_LAST : ZAR.HI, Math.max(ZAR.LO, r * ZAR.CUT)); return Math.round(q * ZAR.HERO_BODY); },
  resize: function () { if (!ZAR.on || !ZAR.SIZE || typeof BOSS_SLOTS === 'undefined') return 0; var n = 0;
    Object.keys(BOSS_SLOTS).forEach(function (slot) { (BOSS_SLOTS[slot] || []).forEach(function (D) { if (!D || D._h1227 || !D.h) return; D._h1227 = D.h; D.h = ZAR.sizeOf(slot, D.h); n++; }); });
    if (typeof BOSS_ART !== 'undefined') Object.keys(BOSS_ART).forEach(function (id) { var D = BOSS_ART[id]; if (!D || D._h1227 || !D.h) return; var slot = String(id).replace(/\.[a-z]$/, ''); D._h1227 = D.h; D.h = ZAR.sizeOf(slot, D.h); n++; });
    return n; },
  heroTimes: function (slot) { var D = typeof BA !== 'undefined' && BA.of(slot); return D ? D.h / ZAR.HERO_BODY : 0; },

  // ── the arena's rectangle, in tiles {x0,y0,x1,y1} (inclusive) ──
  rect: function (S) { if (S._zarR !== undefined) return S._zarR; S._zarR = null;
    if (!S.isLastFloor || S._trialRun || S.bossSpawnX === undefined) return null;
    var site = S._lab && S._lab.site, A = site && site.arena && !(S._bossPhase > 1) ? site.arena : null;
    if (A) S._zarR = { x0: A[0], y0: A[1], x1: A[0] + A[2] - 1, y1: A[1] + A[3] - 1 };
    else if (typeof BCAM !== 'undefined') { var B = BCAM.box(S); if (B) S._zarR = { x0: B.x0, y0: B.y0, x1: B.x1, y1: B.y1 }; }
    return S._zarR; },
  px: function (R) { return { x0: R.x0 * TILE, y0: R.y0 * TILE, x1: (R.x1 + 1) * TILE, y1: (R.y1 + 1) * TILE }; },
  inside: function (R, x, y, pad) { var P = ZAR.px(R); pad = pad || 0; return x >= P.x0 + pad && x <= P.x1 - pad && y >= P.y0 + pad && y <= P.y1 - pad; },
  inner: function (R, x, y) { var w = R.x1 - R.x0 + 1, h = R.y1 - R.y0 + 1, m = Math.min(3, Math.floor(Math.min(w, h) / 4)) * TILE; return ZAR.inside(R, x, y, m); },
  fight: function (m) { return m && (m.isBoss || m.bossAlly || m.eliteKin); },

  // ── 1 · at most three other monsters in the arena ──
  cap: function (S, fade) { var R = ZAR.rect(S); if (!R || !S.monsters) return 0; var P = ZAR.px(R), pad = 2 * TILE, cx = (P.x0 + P.x1) / 2, cy = (P.y0 + P.y1) / 2;
    var inA = S.monsters.filter(function (m) { return m && !m.dead && !ZAR.fight(m) && m.x > P.x0 - pad && m.x < P.x1 + pad && m.y > P.y0 - pad && m.y < P.y1 + pad; });
    if (inA.length <= ZAR.CAP) return 0;
    inA.sort(function (a, b) { return Math.hypot(b.x - cx, b.y - cy) - Math.hypot(a.x - cx, a.y - cy); });      /* the three nearest the edge stay; the middle is cleared for the boss */
    var out = inA.slice(ZAR.CAP), spots = fade ? [] : ZAR.spots(S, R), moved = 0;
    out.forEach(function (m) { var s = spots.length ? spots.splice(Math.floor(Math.random() * spots.length), 1)[0] : null;
      if (s) { m.x = s[0]; m.y = s[1]; if (m.cont) m.cont.setPosition(m.x, m.y); ['homeX', 'hx', 'spawnX'].forEach(function (k) { if (m[k] !== undefined) m[k] = m.x; }); ['homeY', 'hy', 'spawnY'].forEach(function (k) { if (m[k] !== undefined) m[k] = m.y; }); moved++; return; }
      m.dead = true; m.hp = 0; m._zarGone = true; var c = m.cont; if (c && S.tweens) S.tweens.add({ targets: c, alpha: 0, duration: 500, onComplete: function () { try { c.destroy(); } catch (e) {} } }); else if (c) c.destroy();
      var i = S.monsters.indexOf(m); if (i >= 0) S.monsters.splice(i, 1); moved++; });
    return moved; },
  spots: function (S, R) { var T = S.dtiles, L = []; if (!T) return L; var m = 4;
    for (var y = 1; y < T.length - 1; y++) for (var x = 1; x < (T[y] || []).length - 1; x++) { if (T[y][x] !== DNG.FLOOR) continue; if (x >= R.x0 - m && x <= R.x1 + m && y >= R.y0 - m && y <= R.y1 + m) continue;
      if (S.px !== undefined && Math.hypot(x * TILE - S.px, y * TILE - S.py) < 7 * TILE) continue; L.push([x * TILE + TILE / 2, y * TILE + TILE / 2]); }
    return L; },

  // ── 2 · the boss waits out of sight until you walk in ──
  hold: function (S) { if (!S.monsters || S._bossPhase > 1 || S._zarDorm) return 0; var L = S.monsters.filter(function (m) { return ZAR.fight(m) && !m.dead; }); if (!L.length) return 0;
    L.forEach(function (m) { var i = S.monsters.indexOf(m); if (i >= 0) S.monsters.splice(i, 1); if (m.cont) m.cont.setVisible(false); });
    S._zarDorm = L; if (typeof BossPhases !== 'undefined') try { BossPhases.hud(S, false); } catch (e) {} return L.length; },
  // the tests (and the sandbox): bring a waiting boss onto the floor at once, without the appearance
  wake: function (S) { var L = S && S._zarDorm; if (!L) return 0; S._zarDorm = null; L.forEach(function (m) { if (m.cont) m.cont.setVisible(true).setAlpha(1); if (!m.dead && S.monsters.indexOf(m) < 0) S.monsters.push(m); }); return L.length; },
  appear: function (S) { var L = S._zarDorm; if (!L) return; S._zarDorm = null; var R = ZAR.rect(S), b = L.find(function (m) { return m.isBoss && !m.bossAlly && !m.eliteKin; }) || L[0];
    var D = b && b.body && b.body._rig && b.body._rig.D, col = Phaser.Display.Color.HexStringToColor((D && D.pal && D.pal.g) || '#ffc860').color;
    ZAR.lock(S); ZAR.burst(S, b.x, b.y, col, D ? D.h : 100);
    L.forEach(function (m, i) { if (!m.cont) return; m.cont.setAlpha(0).setVisible(true); S.tweens.add({ targets: m.cont, alpha: 1, delay: 450 + i * 90, duration: 750, ease: 'Sine.easeOut' }); });
    S.time.delayedCall(600, function () { if (!S.sys || !S.monsters) return; L.forEach(function (m) { if (!m.dead && S.monsters.indexOf(m) < 0) S.monsters.push(m); });
      if (S._bossGroup && S._bossGroup.length && typeof BossPhases !== 'undefined') try { BossPhases.hud(S, true); } catch (e) {}
      if (typeof BossMoments !== 'undefined' && !S._bmIntro) try { BossMoments.intro(S, b); } catch (e) {} });
    S._zarAppeared = (S._zarAppeared || 0) + 1; },
  // the appearance: a rune circle in the boss's color flares and turns slowly, cracks run out, sparks burst, dust rings out
  burst: function (S, x, y, col, h) { if (!S.add) return; var r = Math.max(46, Math.min(120, h * 0.55)), fy = y + 6, d = 4.9, A = Phaser.BlendModes.ADD;
    var g = S.add.graphics().setDepth(d).setBlendMode(A); g.setPosition(x, fy);
    g.lineStyle(4, col, 0.95).strokeEllipse(0, 0, r * 2, r * 0.9); g.lineStyle(2, col, 0.8).strokeEllipse(0, 0, r * 1.5, r * 0.66);
    for (var i = 0; i < 12; i++) { var a = i / 12 * Math.PI * 2, cx = Math.cos(a) * r * 0.87, cy = Math.sin(a) * r * 0.39; g.fillStyle(col, 0.9).fillTriangle(cx, cy - 6, cx - 4, cy + 3, cx + 4, cy + 3); }
    g.setScale(0.2); g.setAlpha(0); S.tweens.add({ targets: g, scaleX: 1, scaleY: 1, alpha: 1, duration: 420, ease: 'Back.easeOut' });
    S.tweens.add({ targets: g, alpha: 0, delay: 1500, duration: 900, onComplete: function () { g.destroy(); } });
    var c = S.add.graphics().setDepth(d - 0.01); c.setPosition(x, fy); c.lineStyle(2, 0x1a1210, 0.85);
    for (var k = 0; k < 7; k++) { var aa = k / 7 * Math.PI * 2 + Math.random() * 0.4, px = 0, py = 0; c.beginPath(); c.moveTo(0, 0); for (var s = 0; s < 4; s++) { px += Math.cos(aa + (Math.random() - 0.5) * 0.9) * r * 0.28; py += Math.sin(aa + (Math.random() - 0.5) * 0.9) * r * 0.13; c.lineTo(px, py); } c.strokePath(); }
    c.setAlpha(0); S.tweens.add({ targets: c, alpha: 1, delay: 250, duration: 200 }); S.tweens.add({ targets: c, alpha: 0, delay: 2600, duration: 1200, onComplete: function () { c.destroy(); } });
    for (var j = 0; j < 22; j++) { var an = Math.random() * Math.PI * 2, sp = S.add.circle(x, fy - 10, 2 + Math.random() * 3, col, 1).setDepth(12.4).setBlendMode(A), dist = r * (0.6 + Math.random() * 0.9);
      S.tweens.add({ targets: sp, x: x + Math.cos(an) * dist, y: fy - 10 + Math.sin(an) * dist * 0.5 - 30 - Math.random() * 50, alpha: 0, scale: 0.3, delay: 380 + Math.random() * 150, duration: 700 + Math.random() * 500, ease: 'Cubic.easeOut', onComplete: function (t, tg) { tg[0].destroy(); } }); }
    var colm = S.add.ellipse(x, fy - h * 0.45, r * 0.9, h * 1.1, col, 0.0).setDepth(12.3).setBlendMode(A);
    S.tweens.add({ targets: colm, fillAlpha: 0.55, duration: 380, delay: 300, yoyo: true, hold: 200, onComplete: function () { colm.destroy(); } });
    var dust = S.add.ellipse(x, fy, r * 0.6, r * 0.25, 0xcfc2a8, 0.5).setDepth(d + 0.02);
    S.tweens.add({ targets: dust, scaleX: 3.2, scaleY: 3.2, alpha: 0, delay: 420, duration: 900, ease: 'Cubic.easeOut', onComplete: function () { dust.destroy(); } });
    var cam = S.cameras && S.cameras.main; if (cam) { S.time.delayedCall(420, function () { cam.shake(380, 0.006); }); }
    if (typeof ZSFX !== 'undefined') try { ZSFX.play('portal'); } catch (e) {} },

  // ── 3 · the lock: closer camera, a rune wall on the border, nobody crosses ──
  lock: function (S) { var R = ZAR.rect(S); if (!R || S._zarLock) return; var P = ZAR.px(R); S._zarLock = P; S._zarT0 = S.time ? S.time.now : 0;
    if (typeof BCAM !== 'undefined') try { BCAM.off(S); } catch (e) {}
    var cam = S.cameras && S.cameras.main; if (cam) { S._zarCam = { z: cam.zoom }; if (!cam._follow && S.pCont) cam.startFollow(S.pCont, true, 0.12, 0.12);
      cam.setBounds(P.x0 - TILE, P.y0 - TILE * 1.5, (P.x1 - P.x0) + TILE * 2, (P.y1 - P.y0) + TILE * 2.5); cam.zoomTo(ZAR.ZOOM, 700, 'Sine.easeInOut'); }
    ZAR.inside1(S, P); ZAR.reveal(S, R); ZAR.cap(S, true); ZAR.wall(S, P); },
  // the hero is always inside the wall when it rises (a way in on the border puts the hero a step inside)
  inside1: function (S, P) { var x = Math.max(P.x0 + 14, Math.min(P.x1 - 14, S.px)), y = Math.max(P.y0 + 12, Math.min(P.y1 - 8, S.py)); if (x === S.px && y === S.py) return;
    var T = S.dtiles, ok = function (xx, yy) { var tx = Math.floor(xx / TILE), ty = Math.floor(yy / TILE); return T && T[ty] && T[ty][tx] !== undefined && T[ty][tx] !== DNG.WALL; };
    for (var r = 0; r < 6 && !ok(x, y); r++) y -= TILE * 0.5;
    S.px = x; S.py = y; if (S.pCont) S.pCont.setPosition(x, y); },
  unlock: function (S) { var P = S._zarLock; if (!P) return; S._zarLock = null; var cam = S.cameras && S.cameras.main;
    if (cam) { cam.removeBounds(); cam.zoomTo(1.6, 700, 'Sine.easeInOut'); }
    var W = S._zarWall; S._zarWall = null; if (W) W.forEach(function (o) { S.tweens.add({ targets: o, alpha: 0, duration: 900, onComplete: function () { try { o.destroy(); } catch (e) {} } }); }); },
  wall: function (S, P) { var A = Phaser.BlendModes.ADD, L = [], c = ZAR.WALL;
    var glow = S.add.graphics().setDepth(4.95).setBlendMode(A); glow.lineStyle(10, c, 0.16).strokeRect(P.x0 + 2, P.y0 + 2, P.x1 - P.x0 - 4, P.y1 - P.y0 - 4); glow.lineStyle(3, c, 0.85).strokeRect(P.x0 + 2, P.y0 + 2, P.x1 - P.x0 - 4, P.y1 - P.y0 - 4); L.push(glow);
    var st = S.add.graphics().setDepth(4.96).setBlendMode(A), step = TILE * 3;      /* runestone sparks along the border: small diamonds, three tiles apart */
    var dia = function (x, y) { st.fillStyle(c, 0.95).fillTriangle(x, y - 7, x - 4, y, x + 4, y).fillTriangle(x, y + 7, x - 4, y, x + 4, y); };
    for (var x = P.x0 + step / 2; x < P.x1; x += step) { dia(x, P.y0 + 2); dia(x, P.y1 - 2); } for (var y = P.y0 + step / 2; y < P.y1; y += step) { dia(P.x0 + 2, y); dia(P.x1 - 2, y); } L.push(st);
    var rise = S.add.graphics().setDepth(12.2).setBlendMode(A); rise.fillStyle(c, 0.10); rise.fillRect(P.x0, P.y0 - 22, P.x1 - P.x0, 24); rise.fillRect(P.x0, P.y1 - 22, P.x1 - P.x0, 24); rise.fillRect(P.x0 - 2, P.y0 - 22, 6, P.y1 - P.y0 + 24); rise.fillRect(P.x1 - 4, P.y0 - 22, 6, P.y1 - P.y0 + 24); L.push(rise);
    L.forEach(function (o) { o.setAlpha(0); S.tweens.add({ targets: o, alpha: 1, duration: 700 }); });
    S.tweens.add({ targets: [glow, st], alpha: { from: 1, to: 0.6 }, delay: 800, duration: 1300, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    S._zarWall = L; },
  // ── 5 · the whole arena revealed ──
  reveal: function (S, R) { var F = S._dngFogExplored; if (!F) return; var W = typeof DW !== 'undefined' ? DW : 0, H = typeof DH !== 'undefined' ? DH : 0, ch = false;
    for (var y = Math.max(0, R.y0 - 4); y <= Math.min(H - 1, R.y1 + 4); y++) for (var x = Math.max(0, R.x0 - 4); x <= Math.min(W - 1, R.x1 + 4); x++) { var i = y * W + x; if (!F[i]) { F[i] = 1; ch = true; } }
    if (ch && S._dngRedrawFog) try { S._dngRedrawFog(); } catch (e) {} },

  tick: function (S) { if (!ZAR.on || !S.isLastFloor || S._trialRun) return; var R = ZAR.rect(S); if (!R) return;
    if (!S._zarSeen && Math.abs(S.px - (R.x0 + R.x1) / 2 * TILE) < ((R.x1 - R.x0) / 2 + 8) * TILE && Math.abs(S.py - (R.y0 + R.y1) / 2 * TILE) < ((R.y1 - R.y0) / 2 + 8) * TILE) { S._zarSeen = true; ZAR.reveal(S, R); }
    if (S._zarDorm) { if (ZAR.inner(R, S.px, S.py) && !S._inspect) ZAR.appear(S); return; }
    if (!S._zarLock) { if (S._bossPhase > 1 && !S._bossDefeated && (S.monsters || []).some(function (m) { return ZAR.fight(m) && !m.dead; })) ZAR.lock(S); return; }
    var cam = S.cameras && S.cameras.main; if (cam && !(cam.zoomEffect && cam.zoomEffect.isRunning) && Math.abs(cam.zoom - ZAR.ZOOM) > 0.02) cam.zoomTo(ZAR.ZOOM, 400, 'Sine.easeInOut');      /* a title card's zoom puts it back: hold 2.0 while locked */
    var alive = (S.monsters || []).some(function (m) { return ZAR.fight(m) && !m.dead; });
    if (S._bossDefeated || (!alive && !S._phaseLock && S.time.now - S._zarT0 > 1500)) { if (S._zarIdle === undefined) S._zarIdle = S.time.now; if (S._bossDefeated || S.time.now - S._zarIdle > 1500) ZAR.unlock(S); }
    else S._zarIdle = undefined; },

  // ── 6 · rectangular second-phase arenas (07u): the border a rectangle, the pits and moats only inside ──
  shapes: function () { if (!ZAR.on || !ZAR.RECT || typeof _BP_SHAPES === 'undefined' || _BP_SHAPES._r1227) return; var S0 = _BP_SHAPES, M = 3;
    var box = function (c) { var W = c.W, H = c.H; for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) if (x < M || y < M || x > W - 1 - M || y > H - M) { c.g[y * W + x] = 1; c.hazard[y * W + x] = 0; } return { x0: M, y0: M, x1: W - 1 - M, y1: H - M, cx: (W - 1) / 2, cy: (H - 1) / 2 }; };
    var pit = function (c, x0, y0, x1, y1) { for (var y = y0; y <= y1; y++) for (var x = x0; x <= x1; x++) if (!c.g[y * c.W + x]) c.hazard[y * c.W + x] = 1; };
    var N = {
      round: function (c) { box(c); },
      ring: function (c) { var B = box(c), hw = Math.round((B.x1 - B.x0) * 0.16), hh = Math.round((B.y1 - B.y0) * 0.16); pit(c, Math.round(B.cx - hw), Math.round(B.cy - hh), Math.round(B.cx + hw), Math.round(B.cy + hh)); },
      moat: function (c) { var B = box(c), ax = Math.round((B.x1 - B.x0) * 0.3), ay = Math.round((B.y1 - B.y0) * 0.3);
        for (var y = B.y0; y <= B.y1; y++) for (var x = B.x0; x <= B.x1; x++) { var dx = Math.abs(x - B.cx), dy = Math.abs(y - B.cy), band = (Math.max(dx / ax, dy / ay) >= 1 && Math.max(dx / (ax + 2), dy / (ay + 2)) < 1); if (band && dx > 2 && dy > 2) c.hazard[y * c.W + x] = 1; } },
      islands: function (c) { var B = box(c), R = c.R, n = 0, tries = 0;
        while (n < 5 && tries++ < 60) { var w = R.i(2, 4), h = R.i(2, 3), x0 = R.i(B.x0 + 2, B.x1 - 2 - w), y0 = R.i(B.y0 + 2, B.y1 - 2 - h); if (Math.abs(x0 + w / 2 - B.cx) < 4 && Math.abs(y0 + h / 2 - B.cy) < 4) continue; pit(c, x0, y0, x0 + w, y0 + h); n++; } },
      bridge: function (c) { var B = box(c), top = B.y0 + 4, bot = B.y1 - 4; for (var y = top + 1; y < bot; y++) for (var x = B.x0; x <= B.x1; x++) if (Math.abs(x - B.cx) > 2.5) c.hazard[y * c.W + x] = 1; },
      cross: function (c) { var B = box(c), gx = Math.round((B.x1 - B.x0) * 0.2), gy = Math.round((B.y1 - B.y0) * 0.2);
        [[B.x0 + 2, B.y0 + 2, Math.round(B.cx) - 3, Math.round(B.cy) - 3], [Math.round(B.cx) + 3, B.y0 + 2, B.x1 - 2, Math.round(B.cy) - 3], [B.x0 + 2, Math.round(B.cy) + 3, Math.round(B.cx) - 3, B.y1 - 2], [Math.round(B.cx) + 3, Math.round(B.cy) + 3, B.x1 - 2, B.y1 - 2]].forEach(function (q) { if (q[2] - q[0] >= gx * 0.5 && q[3] - q[1] >= 1) pit(c, q[0], q[1], q[2], q[3]); }); },
      terraces: function (c) { var B = box(c); for (var y = B.y0 + 5; y < B.y1 - 3; y += 6) for (var x = B.x0; x <= B.x1; x++) { var gap = ((x + (y / 6 | 0) * 7) % 14) < 3; if (!gap) { c.hazard[y * c.W + x] = 1; c.hazard[(y + 1) * c.W + x] = 1; } } },
      hall: function (c) { box(c); } };
    Object.keys(N).forEach(function (k) { S0['_old_' + k] = S0[k]; S0[k] = N[k]; }); S0._r1227 = true; },

  // ── the second-phase arenas' lava, water, bog, cloud and void: painted, with soft edges (Kris ✓ arena1227 "paint what lies round them") ──
  // the game's painted ground textures (the void sites' seas, the lava, the bog) fill the hazard; the edge is feathered (a blurred mask) and
  // darkened just inside the rim, so the floor meets it softly — no stretched 4-px field with stair-step edges
  HZ: { lava: ['tx_v_lavasea', 'tx_lava'], metal: ['tx_v_lavasea', 'tx_lava'], water: ['tx_v_deepsea', 'tx_water_deep', 'tx_water'], poison: ['tx_swamp', 'tx_marsh'], sky: ['tx_v_cloudsea'], void: ['@abyss'] },
  hzPat: function (ctx, kind) { var L = ZAR.HZ[kind] || []; for (var i = 0; i < L.length; i++) { var id = L[i], t = null;
      if (id === '@abyss') { if (typeof ZVOID !== 'undefined' && ZVOID.tile) try { t = ZVOID.tile('abyss', {}); } catch (e) {} } else if (typeof ZScn !== 'undefined' && ZScn.tile) t = ZScn.tile(id, 160);
      if (t) return ctx.createPattern(t, 'repeat'); } return null; },
  hzPaint: function (kind, old) { return function (ctx, c, nz) { var pat = ZAR.hzPat(ctx, kind); if (!pat) return old.apply(this, arguments); var W = c.W, H = c.H, T = LT, w = W * T, h = H * T;
      var M = mkCanvas(w, h), mx = M.getContext('2d'); mx.fillStyle = '#fff'; for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) if (c.hazard[y * W + x] && !c.g[y * W + x]) mx.fillRect(x * T, y * T, T, T);
      var Ly = mkCanvas(w, h), lx = Ly.getContext('2d'); lx.fillStyle = pat; lx.fillRect(0, 0, w, h); if (kind === 'metal') { lx.globalCompositeOperation = 'overlay'; lx.fillStyle = 'rgba(255,170,60,0.35)'; lx.fillRect(0, 0, w, h); lx.globalCompositeOperation = 'source-over'; }
      lx.globalCompositeOperation = 'destination-in'; lx.filter = 'blur(' + Math.round(T * 0.22) + 'px)'; lx.drawImage(M, 0, 0); lx.filter = 'none';
      var R = mkCanvas(w, h), rx = R.getContext('2d'); rx.drawImage(M, 0, 0); rx.globalCompositeOperation = 'source-out'; rx.fillStyle = '#000'; rx.fillRect(0, 0, w, h);      /* the rim: the floor's shadow falling just inside the edge */
      var S2 = mkCanvas(w, h), sx = S2.getContext('2d'); sx.filter = 'blur(' + Math.round(T * 0.35) + 'px)'; sx.drawImage(R, 0, 0); sx.filter = 'none'; sx.globalCompositeOperation = 'destination-in'; sx.drawImage(M, 0, 0);
      ctx.save(); ctx.drawImage(Ly, 0, 0); ctx.globalAlpha = kind === 'sky' ? 0.25 : 0.55; ctx.drawImage(S2, 0, 0); ctx.restore(); }; },
  paintFields: function () { if (!ZAR.on || !ZAR.RECT) return 0; var n = 0; [typeof BOSS_ARENAS !== 'undefined' ? BOSS_ARENAS : null, typeof ELITE_ARENAS !== 'undefined' ? ELITE_ARENAS : null].forEach(function (G) { if (!G) return;
      Object.keys(G).forEach(function (k) { var A = G[k]; if (!A || !A.paintHazards || A._hz1227) return; A._hz1227 = true; A.paintHazards = ZAR.hzPaint(A.haz || 'lava', A.paintHazards); n++; }); }); return n; },

  install: function () { if (!ZAR.on) return; ZAR.shapes(); ZAR._hz = ZAR.paintFields(); ZAR._n = ZAR.resize(); if (typeof DungeonScene === 'undefined') return; var P = DungeonScene.prototype;
    var sm = P._spawnMonsters; P._spawnMonsters = function () { var r = sm.apply(this, arguments); try { this._zarR = undefined; this._zarDorm = null; this._zarLock = null; this._zarSeen = false;
        if (this.isLastFloor && !this._trialRun && !(this._inspect && this._inspect.mons) && ZAR.rect(this)) { ZAR.cap(this, false); if (!(this._bossPhase > 1) && !ZAR.inner(ZAR.rect(this), this.px, this.py)) ZAR.hold(this); } } catch (e) { if (window.ZDEBUG) console.warn('arena1227', e); } return r; };
    var u0 = P.update; P.update = function () { var r = u0.apply(this, arguments); try { ZAR.tick(this); } catch (e) {} return r; };
    var hg = P._heroGoD; P._heroGoD = function (nx, ny) { var L = this._zarLock; if (L && (nx < L.x0 + 6 || nx > L.x1 - 6 || ny < L.y0 + 4 || ny > L.y1 - 2)) return false; return hg.call(this, nx, ny); };
    var cg = P._canGoD; P._canGoD = function (nx, ny) { var L = this._zarLock; if (L && (nx < L.x0 || nx > L.x1 || ny < L.y0 || ny > L.y1)) return false; return cg.apply(this, arguments); };
    if (typeof BCAM !== 'undefined') { var bt = BCAM.tick; BCAM.tick = function (sc) { if (sc && (sc._zarLock || sc._zarDorm)) return; return bt.apply(this, arguments); }; }
    if (typeof BossMoments !== 'undefined') { var bm = BossMoments.tick; BossMoments.tick = function (S, dt) { if (S && S._zarDorm) return; return bm.apply(this, arguments); }; } }
};
ZAR.install();
