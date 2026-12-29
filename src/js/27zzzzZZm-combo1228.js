// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZZm-combo1228.js — Dec 28, night (Kris: "the combo for getting 3 swings in a row needs to not just be while the rune circle is
// ║ blue … we need to actually have timed blows, i'm thinking somewhere around at 0.5 second intervals, and the blue circle can go from very
// ║ faint to bold and glowing, and that's when you need to press attack again. let's give a 0.1 second window around … this probably needs
// ║ to be different for the axe swing. don't change the cooldown for sword or axe swings, but propose the proper cadence … it should not
// ║ just be an easy thing like pressing attack as quickly as possible gets you the combo").
// ║ Before: the beat opened the moment the swing recovered (sword 0.45 s) and stayed 0.28 s — mashing the key landed in it every time.
// ║ Now (the cadence, measured from the start of the last swing; the cooldowns are unchanged — sword 0.45 s, axe 0.62 s):
// ║  · sword: the beat is at 0.55 s, the window 0.45–0.65 s (±0.1). Your earliest possible swing (0.45 s) is the window's very edge, so
// ║    mashing — a swing the instant the sword recovers, or a press before it has — misses the beat and the chain starts again.
// ║    (0.5 s, the figure you named, would leave only 0.45–0.6 s once the 0.45 s recovery is taken out; 0.55 s keeps the full 0.2 s.)
// ║  · axe: slower and heavier — the beat at 0.80 s, the window 0.70–0.90 s (its recovery is 0.62 s, so a mashed second swing misses).
// ║  · the ring: from the swing it grows from a faint thread to bold and glowing, brightest at the beat's centre; inside the window it
// ║    pulses gold-white; after the window it is gone (the chain is lost).
// ║  · a press before the window (even during the recovery) breaks the chain — so does one after it.
// ║ The same cadence in Brask's drill with Sven. Bible G (combat): G-R5. Switch: ?combo1228=0 (back to round 103's beat).
// ═══════════════════════════════════════════════════════════════════════
var ZCOMBO = { on: !/[?&]combo1228=0/.test(location.search || ''), BEAT: { sword: 0.55, axe: 0.80 }, HALF: 0.1,
  /* the window, from the start of the last swing */
  win: function () { var S = ZRHY.S, t0 = S.cur ? S.cur.t : S.hitT, b = ZCOMBO.BEAT[S.kind] || 0.55; return [t0 + b - ZCOMBO.HALF, t0 + b + ZCOMBO.HALF]; },
  /* how far the ring has grown: 0 at the swing, 1 at the beat */
  grow: function (t, t0, b) { return Math.max(0, Math.min(1, (t - t0) / b)); },
  draw: function (g, x, y, t, t0, b, axe) { var W0 = t0 + b - ZCOMBO.HALF, W1 = t0 + b + ZCOMBO.HALF; if (t > W1) return; var u = ZCOMBO.grow(t, t0, b), inW = t >= W0, col = axe ? 0xffd27a : 0x9ff8f0;
    var a = 0.06 + 0.9 * u * u, w = 0.8 + 2.6 * u, r = 26 - 8 * u;      /* a faint wide thread closing to a bold ring at the beat */
    if (inW) { var c = 1 - Math.abs(t - (t0 + b)) / ZCOMBO.HALF; a = 0.75 + 0.25 * c; w = 3 + 1.5 * c; g.fillStyle(col, 0.10 + 0.14 * c); g.fillCircle(x, y, r + 2); g.lineStyle(1.5, 0xffffff, 0.35 + 0.4 * c); g.strokeCircle(x, y, r + 5); }
    g.lineStyle(w, col, a); g.strokeCircle(x, y, r); } };
(function () { if (!ZCOMBO.on) return; setTimeout(function () {
  if (typeof ZRHY !== 'undefined') {
    ZRHY.win = ZCOMBO.win;
    ZRHY.swing = (function (sw0) { return function (r) { var S = ZRHY.S, t = ZRHY.now(), kind = ZRHY.axe() ? 'axe' : 'sword';
      /* on the beat only inside the window; round 103's own check also allowed 0.03 s early — not any more */
      var W = ZCOMBO.win(), ok = !S.early && S.kind === kind && t >= W[0] && t <= W[1]; if (!ok && S.step > 0) S.early = true; return sw0.call(this, r); }; })(ZRHY.swing);
    ZRHY.key = function () { var S = ZRHY.S, t = ZRHY.now(); if (!S.cur) return; var W = ZCOMBO.win(); if (t > S.cur.t + 0.05 && t < W[0]) S.early = true; };
    ZRHY.tick = function (sc) { var S = ZRHY.S, t = ZRHY.now(), c = _heroCtx(sc); if (!c) return; var g = sc._rhyG; if (!g || !g.scene) { g = sc._rhyG = sc.add.graphics().setDepth(17); }
      g.clear(); if (!S.cur || !S.cur.hit || !ZRHY.has(S.kind) || S.early) return; var lim = S.kind === 'axe' ? 1 : 2; if (S.step >= lim) return;
      ZCOMBO.draw(g, c.x, c.y + 4, t, S.cur.t, ZCOMBO.BEAT[S.kind] || 0.55, S.kind === 'axe'); };
  }
  // Brask's drill: words over Sven and you stay up long enough to read (Kris: "there's some pink dialogue about sven … i can't read … this one
  // dissipates too quickly compared to how long it is"): the "Thwack! (Sven only bruises pride)" line is gone (the hurt flash says it);
  // every other line rises slowly and holds for at least 1.6 s, longer by its length (70 ms a letter). Bible J (text): J-R7.
  if (typeof ZARM !== 'undefined') { ZARM.say = function (sc, x, y, t, col) { try { var Z = sc._zbr; if (Z && typeof ZBR !== 'undefined') { var s0 = String(t); if (/^-\d|Combo/.test(s0)) Z.hits++; else if (/Blocked/.test(s0)) Z.blk++; else if (/Thwack/.test(s0)) { Z.thw++; if (Z.step === 'block' || Z.step === 'perfect') ZBR.hint(sc, 'Shield up before his blow lands — hold Shift as the "!" fades.'); } if (/a little later/.test(s0) && Z.step === 'perfect') ZBR.hint(sc, 'Too early — a heartbeat later. Raise it just as the blow falls.'); } } catch (e) {}      /* Brask's counts (dec28 §… kept: this replaces ZARM.say whole) */
    try { if (/^Thwack!/.test(String(t || ''))) return; var ms = Math.max(1600, String(t).length * 70);
      var d = domText(sc, x, y, t, { fontSize: '12px', color: col || '#ffe9a8', fontFamily: 'Segoe UI', stroke: '#000', strokeThickness: 3 }).setOrigin(0.5).setDepth(9500);
      sc.tweens.add({ targets: d, y: y - 22, duration: ms, ease: 'Sine.out' }); sc.tweens.add({ targets: d, alpha: 0, delay: ms * 0.7, duration: ms * 0.3, onComplete: function () { d.destroy(); } }); } catch (e) {} }; }
  // Brask's drill: the same beat (from the swing, 0.45–0.65 s), and the same ring
  if (typeof ZARM !== 'undefined') { ZARM.RING = [ZCOMBO.BEAT.sword - ZCOMBO.HALF, ZCOMBO.BEAT.sword + ZCOMBO.HALF];
    var tk0 = ZARM.tick; ZARM.tick = function (sc, dt) { var r = tk0.apply(this, arguments); try { var A = sc._arm; if (A && A.g) { A.g.clear(); if (A.ring >= 0 && A.combo > 0 && A.combo < 3) { var t = A.ring; ZCOMBO.draw(A.g, sc.bx, sc.by - 10, t, 0, ZCOMBO.BEAT.sword, false); } } } catch (e) {} return r; }; }
}, 180); })();
// Kris: "the text that pops up and tells you that you have a combo is dissipating too fast, needs to stay about 50% longer" — a combo's
// word (chain, finisher, cleave, counter, together, weave, follow-up) holds half again as long before it fades; plain numbers are unchanged.
(function () { if (!ZCOMBO.on) return; setTimeout(function () { if (typeof ZHN === 'undefined' || !ZHN.paint) return; var p0 = ZHN.paint;
  ZHN.paint = function (p) { try { if (p && p.ev && p.ev.combo && !p._c28) { p._c28 = 1; var life = ZHN.LIFE[ZHN.style] || 800; p.t0 += life * 0.5; } } catch (e) {} return p0.apply(this, arguments); }; }, 200); })();
