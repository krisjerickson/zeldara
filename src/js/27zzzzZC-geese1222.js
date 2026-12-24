// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZC-geese1222.js — Dec 22 (Kris: "some geese were on top of each other, and there was 1 that was far behind its position in the
// ║ flock. OK to have slight variations, but these should be corrected as these fly (like the behind goose catching up) but they should
// ║ never overlap. also have them come more often … i think we have 2 types of bird flocks for the title").
// ║  · Overlap: the round-178 V spaced its birds 40 px apart while a goose is about 42 px across, and its jitter could shrink that; the arms'
// ║    first birds sat only ~30 px above and below each other. Now the V is laid out from the bird's own size (one body-width back per
// ║    bird, never less, and the two arms far enough apart), and every frame a last check moves any bird that would touch the one ahead of
// ║    it back along the line (smoothly — the push grows as they near, so nothing jumps). Their own bobbing and glides stay.
// ║  · The straggler: it starts up to a body-width behind and catches up over the first half of the crossing, settling into its place.
// ║  · More often: three crossings a minute instead of two — geese, cranes, geese (both flocks stay: the V of 8–12 geese and the line of
// ║    three cranes), each crossing 14–16.5 s (was 19–26 s, so they fly about a third faster) with 1.5–3.5 s between them (was 5–12 s).
// ║  · The whole flock is kept below the top edge.
// ║  ?flock=0 shows the round-176 V of five; ?geese1222=0 turns this off.
// ═══════════════════════════════════════════════════════════════════════
var ZG1222 = { on: !/[?&]geese1222=0/.test(location.search || ''), BW: 0.95, BH: 0.84,      /* a bird's body in its cell (measured over every frame) */
  RX: 0.9, RY: 0.8,      /* two birds closer than this (ellipse, in body widths/heights) would touch */
  size: function (k, kk) { var Q = typeof ZB176 !== 'undefined' && ZB176._q, M = Q && Q.j && Q.j[k], h = (k === 'crane' ? 46 : 36) * kk * ZB176.K[k].size, a = M ? M.fw / M.fh : 1; return { w: h * a * ZG1222.BW, h: h * ZG1222.BH }; },
  /* the V for geese pass i (title units): [x behind the leader (negative), y, size, lag] — lag only on the straggler */
  make: function (i, kk) { var r = ZFL178.rng(1780 + i * 31), n = ZFL178.MIN + Math.floor(r() * (ZFL178.MAX - ZFL178.MIN + 1)), rest = n - 1, B = ZG1222.size('goose', kk || 1),
      left = Math.round(rest / 2 + (r() < 0.5 ? -1 : 1) * Math.floor(r() * 2)), F = [[0, 0, 1, 0]], span = 0;
    left = Math.max(2, Math.min(rest - 2, left)); var right = rest - left;
    [[left, -1], [right, 1]].forEach(function (A) { var x = 0; for (var j = 1; j <= A[0]; j++) { var sz = Math.max(0.86, 1 - j * 0.016 - r() * 0.025);
        x -= B.w * (1.02 + r() * 0.16); var y = A[1] * j * B.h * (0.44 + r() * 0.08) + (r() - 0.5) * 0.06 * B.h;
        F.push([x, y, sz, 0]); span = Math.max(span, -x); } });
    if (r() < 0.34) { var last = F[F.length - 1]; last[3] = B.w * (0.5 + r() * 0.5); }      /* the straggler: starts behind, catches up */
    var mid = span / 2; F.forEach(function (f) { f[0] += mid; }); return F; },
  /* the birds on screen, every frame — ZB176.birds with the catch-up and the no-touch check */
  birds: function (c, dx, dy, s, t) { if (!ZB176.on || /[?&]birds=old/.test(location.search || '')) return false;
    if (typeof ZT156 === 'undefined' || typeof ZT160 === 'undefined' || typeof ZT174 === 'undefined') return false;
    var Q = ZB176.load(), q = ZT156.at(ZT160.plan(), t); if (!q) return true;
    var e = q.e, k = q.i % 2 ? 'crane' : 'goose', M = Q.j[k], im = Q.im[k]; if (!M || !im) return false;
    var L = k === 'crane' ? ZT174.CRANES : ZT174.GEESE, dt = ZB176._t == null ? 0 : Math.max(0, Math.min(0.1, t - ZB176._t)); ZB176._t = t;
    if (ZB176._pass !== q.i || !ZB176.S || ZB176.S.length !== L.length) { ZB176._pass = q.i; ZB176.S = L.map(function (F, j) { return ZB176.bird(k, j, M); }); }
    var a = q.u / e.d, bx = e.dir > 0 ? -300 + a * (1536 + 600) : 1536 + 300 - a * (1536 + 600), by = e.y + Math.sin(q.u * 0.5) * 10, H = (k === 'crane' ? 46 : 36) * e.k * s, fw = M.fw, fh = M.fh;
    var catchUp = 1 - Math.min(1, Math.max(0, a / 0.5)); catchUp = catchUp * catchUp * (3 - 2 * catchUp);
    var top = Infinity; L.forEach(function (F) { top = Math.min(top, by + F[1]); }); if (top < 34) by += 34 - top;      /* below the top edge */
    var P = L.map(function (F, j) { var b = ZB176.step(ZB176.S[j], k, M, dt, t), h = H * F[2] * ZB176.K[k].size, w = h * fw / fh;
      return { b: b, fr: ZB176.frame(b, M), w: w, h: h, lx: (F[0] - (F[3] || 0) * catchUp) * s, ly: F[1] * s + ZB176.dy(b, H, t) }; });
    /* no two birds touch: front to back, a bird too close to one ahead of it drops back along the line, by as much as it would overlap */
    for (var pass = 0; pass < 2; pass++) for (var j = 1; j < P.length; j++) for (var i = 0; i < P.length; i++) { if (i === j || P[i].lx < P[j].lx || (P[i].lx === P[j].lx && i > j)) continue;
      var A = P[i], Bq = P[j], rx = ZG1222.RX * ZG1222.BW * Math.max(A.w, Bq.w), ry = ZG1222.RY * ZG1222.BH * Math.max(A.h, Bq.h), ddy = Math.abs(A.ly - Bq.ly);
      if (ddy >= ry) continue; var need = rx * Math.sqrt(1 - (ddy / ry) * (ddy / ry)); if (A.lx - Bq.lx < need) Bq.lx = A.lx - need; }
    P.forEach(function (p) { var x = dx + (bx + p.lx / s * e.dir) * s, y = dy + by * s + p.ly + H;
      c.save(); if (e.dir < 0) { c.translate(x, 0); c.scale(-1, 1); x = 0; }
      try { c.drawImage(im, p.fr * fw, 0, fw, fh, x - p.w / 2, y - p.h, p.w, p.h); } catch (er) {} c.restore(); });
    return true; }
};
(function () { if (!ZG1222.on || typeof ZFL178 === 'undefined' || typeof ZB176 === 'undefined') return;
  ZFL178.make = function (i, kk) { return ZG1222.make(i, kk); };
  ZB176.birds = ZG1222.birds;      /* the title's hook (ZT174.birds, wrapped by ZB176 and ZFL178) calls ZB176.birds by name */
  if (typeof ZT160 !== 'undefined') { ZT160._p = null;
    ZT160.plan = function () { if (ZT160._p) return ZT160._p; var rb = ZT156.rng(16001); ZT160._p = ZT156.times(16002, 1.5, 1.5, 3.5, function (rr) { return 16.5 + rr() * 2.9; }).map(function (e, i) { return { t0: e.t0, d: e.d, y: 80 + rb() * 120, dir: i % 2 ? -1 : 1, k: 0.75 + rb() * 0.3 }; }); return ZT160._p; }; }
})();
