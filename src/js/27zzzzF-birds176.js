// ── Round 176c · The title's geese and cranes from their Gemini clips, each bird on its own (Kris: "checking if we got the geese to have gemini
//    videos versus sprites? if not, lets update to these, as they look kinda choppy right now. also, each goose should act independently, and
//    not always be flapping its wings, sometimes it should be gliding. And then each goose needs to go inbetween flapping and gliding, for a more
//    natural flock look").
//    They were still the two painted frames (wings up, wings down) swapped back and forth. Now each bird plays one full wingbeat cut from the
//    Gemini clip (tools/title/title176_birds.py → assets/title/t176: the goose 34 frames, the crane 37), and keeps its own state:
//      · its own wingbeat speed (a goose 0.95–1.3 s a beat, a crane 1.7–2.4 s) and its own place in the beat, so no two wings move together;
//      · flapping for a while (a goose 1.4–3.4 s, a crane 2–4.5 s), then, once its wings come round level, gliding (a goose 0.9–2.6 s, a crane
//        1.5–3.5 s): wings held out, rocking a little between the three level frames, sinking a touch and rising again;
//      · it slows into the glide over its last half beat and picks the beat up again gently, so the change is never a snap;
//      · a small drift up and down of its own, so the V breathes instead of sliding as one picture.
//    If the strips are not loaded yet the painted pair (ZT174) still draws, as before. ?birds=old shows the old pair for a side by side.
var ZB176 = { on: true, B: 'assets/title/t176/', K: { goose: { beat: [0.95, 1.3], flap: [1.4, 3.4], glide: [0.9, 2.6], size: 1.18 }, crane: { beat: [1.7, 2.4], flap: [2.0, 4.5], glide: [1.5, 3.5], size: 1.12 } },
  _q: null, S: null, _pass: -1, _t: null,
  load: function () { if (ZB176._q) return ZB176._q; var Q = ZB176._q = { im: {}, j: {} };
    ['goose', 'crane'].forEach(function (k) { fetch(ZB176.B + k + '.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { if (j) Q.j[k] = j; }).catch(function () {});
      var im = new Image(); im.onload = function () { Q.im[k] = im; }; im.src = ZB176.B + k + '.webp'; }); return Q; },
  r: function (a) { return a[0] + Math.random() * (a[1] - a[0]); },
  /* one bird's state: f = place in the beat (frames), v = speed now (0..1 of its own), mode flap | ease | glide */
  bird: function (k, j, M) { var P = ZB176.K[k], n = M.n; return { f: Math.random() * n, beat: ZB176.r(P.beat), mode: 'flap', until: ZB176.r(P.flap) * (j ? 1 : 0.6) + j * 0.35 * Math.random(), v: 1, gt: 0, bob: Math.random() * 6.28, dr: 0.5 + Math.random() * 0.5 }; },
  step: function (b, k, M, dt, now) { var P = ZB176.K[k], n = M.n, g = M.glide[1], fps = n / b.beat;
    if (b.mode === 'flap') { b.v = Math.min(1, b.v + dt * 2.2); b.f = (b.f + dt * fps * b.v) % n; if (now > b.until) b.mode = 'ease'; }
    else if (b.mode === 'ease') { /* finish the beat, slowing, until the wings come round level */ var before = b.f; b.v = Math.max(0.45, b.v - dt * 1.4); b.f = b.f + dt * fps * b.v;
      var crossed = (before <= g && b.f >= g) || (b.f >= n && (b.f - n) >= g); b.f = b.f % n;
      if (crossed) { b.mode = 'glide'; b.f = g; b.gt = 0; b.until = now + ZB176.r(P.glide); } }
    else { b.gt += dt; if (now > b.until) { b.mode = 'flap'; b.v = 0.35; b.until = now + ZB176.r(P.flap); } }
    return b; },
  frame: function (b, M) { if (b.mode !== 'glide') return Math.floor(b.f) % M.n; var s = Math.sin(b.gt * 1.9 + b.bob); return M.glide[s > 0.45 ? 0 : s < -0.45 ? 2 : 1]; },
  /* the glide sinks a little and rises at the end; the drift is each bird's own */
  dy: function (b, H, t) { var d = Math.sin(t * 0.9 * b.dr + b.bob) * H * 0.06; if (b.mode === 'glide') d += Math.sin(Math.min(1, b.gt / 1.6) * Math.PI) * H * 0.12; return d; },
  birds: function (c, dx, dy, s, t) { if (!ZB176.on || /[?&]birds=old/.test(location.search || '')) return false;
    if (typeof ZT156 === 'undefined' || typeof ZT160 === 'undefined' || typeof ZT174 === 'undefined') return false;
    var Q = ZB176.load(), q = ZT156.at(ZT160.plan(), t); if (!q) return true;
    var e = q.e, k = q.i % 2 ? 'crane' : 'goose', M = Q.j[k], im = Q.im[k]; if (!M || !im) return false;
    var L = k === 'crane' ? ZT174.CRANES : ZT174.GEESE, dt = ZB176._t == null ? 0 : Math.max(0, Math.min(0.1, t - ZB176._t)); ZB176._t = t;
    if (ZB176._pass !== q.i || !ZB176.S) { ZB176._pass = q.i; ZB176.S = L.map(function (F, j) { return ZB176.bird(k, j, M); }); }
    var a = q.u / e.d, bx = e.dir > 0 ? -300 + a * (1536 + 600) : 1536 + 300 - a * (1536 + 600), by = e.y + Math.sin(q.u * 0.5) * 10, H = (k === 'crane' ? 46 : 36) * e.k * s, fw = M.fw, fh = M.fh;
    L.forEach(function (F, j) { var b = ZB176.step(ZB176.S[j], k, M, dt, t), fr = ZB176.frame(b, M), h = H * F[2] * ZB176.K[k].size, w = h * fw / fh,
        x = dx + (bx + F[0] * e.dir) * s, y = dy + (by + F[1]) * s + H + ZB176.dy(b, H, t);
      c.save(); if (e.dir < 0) { c.translate(x, 0); c.scale(-1, 1); x = 0; }
      try { c.drawImage(im, fr * fw, 0, fw, fh, x - w / 2, y - h, w, h); } catch (er) {} c.restore(); });
    return true; }
};
(function () { if (typeof ZT174 === 'undefined' || !ZT174.birds) return; var b0 = ZT174.birds;
  ZT174.birds = function (c, dx, dy, s, t) { if (ZB176.birds(c, dx, dy, s, t)) return true; return b0.apply(this, arguments); }; })();
// ── Round 176c · The leaping fish from Gemini clips, five ways to jump (Kris: "the fish jumping to also be a little video instead of sprites,
//    and 5 different ways for it to jump"). The clips are asked for with .\tools\title\title_gemini.ps1 -Only title_fish_hop,… (words in
//    tools/title/title176_fish_prep.py: a quick low hop, a high crescent arc, a twist in the air, a skip off the surface, a clumsy belly-flop)
//    and cut by tools/title/title176_fish_cut.py into assets/title/t176/fish_<jump>.webp + fish.json. Until they are in, the painted leap
//    (six frames, ZT153) plays as before. Once in: a jump every 9 s at one of the four places on the lake, the jumps taken in a shuffled
//    order so the same one never plays twice running; the whole leap plays (about 1.5–3 s), its splash pool sitting where the painted one sat.
var ZF176 = { on: true, B: 'assets/title/t176/', P: 9, SPOTS: [[640, 640], [980, 330], [470, 430], [1080, 560]], POOLW: 45, _q: null,
  load: function () { if (ZF176._q) return ZF176._q; var Q = ZF176._q = { im: {}, j: null };
    fetch(ZF176.B + 'fish.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { if (!j) return; Q.j = j;
      Object.keys(j).forEach(function (k) { var im = new Image(); im.onload = function () { Q.im[k] = im; if (typeof ZT153 !== 'undefined') ZT153.fish = false; }; im.src = ZF176.B + 'fish_' + k + '.webp'; }); }).catch(function () {});
    return Q; },
  /* which jump: a shuffled order of the ones loaded, a new shuffle every round of them, never the same twice running */
  order: function (K, r) { var o = K.slice(), x = (r * 2654435761 + 12345) >>> 0;
    for (var i = o.length - 1; i > 0; i--) { x = (x * 1103515245 + 12345) >>> 0; var j = x % (i + 1), tmp = o[i]; o[i] = o[j]; o[j] = tmp; } return o; },
  pick: function (K, n) { var L = K.length, r = Math.floor(n / L), o = ZF176.order(K, r), i = n % L;
    if (L > 1 && r > 0) { var p = ZF176.order(K, r - 1); if (o[0] === p[L - 1]) { o.push(o.shift()); } } return o[i]; },
  draw: function (c, dx, dy, s, t) { if (!ZF176.on) return; var Q = ZF176.load(); if (!Q.j) return; var K = Object.keys(Q.im).sort(); if (!K.length) return;
    var n = Math.floor((t + 5) / ZF176.P), u = (t + 5) % ZF176.P, k = ZF176.pick(K, n), M = Q.j[k], im = Q.im[k]; if (!M || !im) return;
    var f = Math.floor(u * M.fps); if (f >= M.n) return;
    var sp = ZF176.SPOTS[n % ZF176.SPOTS.length], jx = ((n * 37) % 21) - 10, jy = ((n * 53) % 13) - 6, k2 = ZF176.POOLW / 60 * s, flip = n % 2 === 1,
      x = dx + (sp[0] + jx) * s, y = dy + (sp[1] + jy) * s, w = M.fw * k2, h = M.fh * k2;
    c.save(); if (flip) { c.translate(x, 0); c.scale(-1, 1); x = 0; }
    try { c.drawImage(im, f * M.fw, 0, M.fw, M.fh, x - M.ax * k2, y - M.ay * k2, w, h); } catch (er) {} c.restore(); }
};
(function () { if (typeof ZT153 === 'undefined' || !ZT153.beasts) return; var b0 = ZT153.beasts;
  ZT153.beasts = function (c, dx, dy, s, t) { var r = b0.apply(this, arguments); try { ZF176.draw(c, dx, dy, s, t); } catch (e) {} return r; }; })();
