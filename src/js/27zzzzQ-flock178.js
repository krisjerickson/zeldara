// ── Round 178 · The title's geese: a real flock (Kris: "for the intro title screen, geese look better, but, we should have ~8-12 in a flock").
//    Before: always the same V of five (ZT174.GEESE). Now each pass of geese is its own flock of 8 to 12 — a new one each time the title's
//    minute comes round (the geese cross once a minute), the same for everyone at the same moment:
//      · a V with two arms of different lengths (real skeins are rarely even), shallower than before so a dozen birds stay together, its
//        spacing shrinking with the flock's distance (a far flock is a tighter V, as its birds are smaller);
//      · every bird a little off its place (spacing and height) and a touch smaller further back, so the V is never ruler-straight;
//      · now and then (about one flock in three) the last bird trails a little behind, catching up;
//      · the flock is centered on the path, so its first bird comes in from off-screen and its last bird leaves off-screen (with a long V the
//        tail used to still show at the end of a pass).
//    Each bird keeps its own wingbeat and glides (ZB176); the cranes stay a line of three. ?flock=0 shows the old V of five.
var ZFL178 = { on: true, MIN: 8, MAX: 12, DX: 40, DY: 16, _i: -1, OLD: null,
  rng: function (seed) { var x = (seed * 2654435761 + 97) >>> 0; return function () { x = (x * 1103515245 + 12345) >>> 0; return (x >>> 8) / 16777216; }; },
  /* the flock for pass i: [[x, y, size]] — x behind the leader is negative (the title flips it for flights to the left) */
  make: function (i, k) { k = k || 1; var DX = ZFL178.DX * k, DY = ZFL178.DY * k, r = ZFL178.rng(1780 + i * 31), n = ZFL178.MIN + Math.floor(r() * (ZFL178.MAX - ZFL178.MIN + 1)), rest = n - 1,
      left = Math.round(rest / 2 + (r() < 0.5 ? -1 : 1) * Math.floor(r() * 2)), right = rest - left, F = [[0, 0, 1]], span = 0;
    left = Math.max(2, Math.min(rest - 2, left)); right = rest - left;
    [[left, -1], [right, 1]].forEach(function (A) { for (var j = 1; j <= A[0]; j++) { var x = -j * DX * (0.9 + r() * 0.22), y = A[1] * j * DY * (0.85 + r() * 0.3) + (r() - 0.5) * 5 * k;
        F.push([x, y, Math.max(0.84, 1 - j * 0.018 - r() * 0.03)]); span = Math.max(span, -x); } });
    if (r() < 0.34) { var last = F[F.length - 1]; last[0] -= DX * (0.6 + r() * 0.6); last[1] += (r() - 0.5) * 12 * k; span = Math.max(span, -last[0]); }
    var mid = span / 2; F.forEach(function (f) { f[0] += mid; }); return F; },
  /* before the birds are drawn: the flock of the pass on screen (only geese passes change; cranes are the odd passes) */
  set: function (t) { if (typeof ZT174 === 'undefined' || typeof ZT156 === 'undefined' || typeof ZT160 === 'undefined') return;
    if (!ZFL178.OLD) ZFL178.OLD = ZT174.GEESE;
    if (!ZFL178.on || /[?&]flock=0/.test(location.search || '')) { ZT174.GEESE = ZFL178.OLD; return; }
    var q = ZT156.at(ZT160.plan(), t); if (!q || q.i % 2) return; var key = Math.floor(t / ZT156.LOOP) * 100 + q.i; if (key === ZFL178._i) return;
    ZFL178._i = key; ZT174.GEESE = ZFL178.make(key, q.e.k); if (typeof ZB176 !== 'undefined') ZB176.S = null;      /* ZB176 builds one wingbeat per bird of the new flock */ }
};
(function () { if (typeof ZT174 === 'undefined' || !ZT174.birds) return;
  /* ZT174.birds is the hook the title calls (ZB176 already wraps it); set the flock first, so ZB176 builds one state per bird of this pass */
  var b0 = ZT174.birds; ZT174.birds = function (c, dx, dy, s, t) { try { ZFL178.set(t); } catch (e) {} return b0.apply(this, arguments); }; })();
