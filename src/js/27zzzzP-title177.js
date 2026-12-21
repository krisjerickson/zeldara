// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzP-title177.js — round 177e: the title's last drawn pieces painted (Kris: "the falling leaves … update all similar art").
// ║  The volcano's embers and the World Tree's falling teal leaves were canvas dots and ellipses; they now use the painted pieces
// ║  (pz_ember, px_leaf, r176c), tinted as before — yellow cooling to red for the embers, rune-teal for the leaves. Same count, same paths,
// ║  same times (a recording is unchanged but for the look). Until the pieces' page is loaded: the old drawing.  ?pz=0 also keeps the old.
// ═══════════════════════════════════════════════════════════════════════
var ZTP177 = { on: !/[?&]pz=0/.test((typeof location !== 'undefined' && location.search) || ''), C: {},
  piece: function (id, rgb, a) { var k = id + rgb + a; if (ZTP177.C[k]) return ZTP177.C[k]; if (typeof ZScn === 'undefined' || !ZScn.has || !ZScn.has(id)) return null;
    var c = document.createElement('canvas'); c.width = c.height = 48; var g = c.getContext('2d'); try { if (!ZScn.draw(g, id, 24, 44, 40, { shadow: false })) return null; } catch (e) { return null; }
    g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(' + rgb + ',' + a + ')'; g.fillRect(0, 0, 48, 48); return (ZTP177.C[k] = c); } };
setTimeout(function () { if (typeof ZT153 === 'undefined' || !ZT153.ember) return;
  var e0 = ZT153.ember; ZT153.ember = function (c, dx, dy, s, t, M) { var E = ZTP177.on && [ZTP177.piece('pz_ember', '255,236,160', 0.5), ZTP177.piece('pz_ember', '255,150,50', 0.6), ZTP177.piece('pz_ember', '220,70,30', 0.65)];
    if (!E || !E[0]) return e0.apply(this, arguments);
    var P = 8, k = Math.floor(t / P), u = t - k * P; if (ZT153.burst) { var Bq = ZT153.burst(t); if (!Bq) return; k = Bq.k; u = Bq.u; } if (u > 2.6) return; var mx = dx + M[0] * s, my = dy + M[1] * s;
    var rnd = function (i) { var x = Math.sin((k * 97 + i) * 12.9898) * 43758.5453; return x - Math.floor(x); };
    c.save(); c.globalCompositeOperation = 'lighter';
    if (u < 0.6) { var fa = (u < 0.12 ? u / 0.12 : 1 - (u - 0.12) / 0.48), r = 26 * s * (1 + u); var gr0 = c.createRadialGradient(mx, my, 0, mx, my, r); gr0.addColorStop(0, 'rgba(255,230,150,' + (0.75 * fa) + ')'); gr0.addColorStop(0.4, 'rgba(255,140,40,' + (0.45 * fa) + ')'); gr0.addColorStop(1, 'rgba(255,80,20,0)'); c.fillStyle = gr0; c.beginPath(); c.arc(mx, my, r, 0, Math.PI * 2); c.fill(); }
    for (var i = 0; i < 28; i++) { var t0 = rnd(i) * 0.35, life = 1.3 + rnd(i + 50) * 0.9, a = u - t0; if (a < 0 || a > life) continue; var ang = -Math.PI / 2 + (rnd(i + 100) - 0.5) * 1.5, sp = (55 + rnd(i + 150) * 95) * s, gv = 95 * s;
      var x = mx + Math.cos(ang) * sp * a, y = my + Math.sin(ang) * sp * a + 0.5 * gv * a * a, q = a / life, rr = (1.1 + rnd(i + 200) * 1.6) * s * (1 - q * 0.5), im = E[q < 0.35 ? 0 : q < 0.7 ? 1 : 2], w = rr * 5.5;
      c.globalAlpha = 0.95 * (1 - q * q); c.save(); c.translate(x, y); c.rotate(a * 4 + i); c.drawImage(im, -w / 2, -w / 2, w, w); c.restore(); }
    c.globalAlpha = 1; c.restore(); };
}, 0);
setTimeout(function () { if (typeof ZT160 === 'undefined' || !ZT160.leaves) return;
  var l0 = ZT160.leaves; ZT160.leaves = function (c, dx, dy, s, t) { var Lf = ZTP177.on && ZTP177.piece('px_leaf', '120,255,232', 0.55); if (!Lf) return l0.apply(this, arguments); var C = ZT160.CANOPY; c.save(); c.globalCompositeOperation = 'lighter';
    for (var i = 0; i < ZT160.LEAVES; i++) { var r = function (k) { var x = Math.sin((i * 13 + k) * 12.9898) * 43758.5453; return x - Math.floor(x); }, life = 6 + r(1) * 4, u = ((t + r(2) * life) % life) / life, cyc = Math.floor((t + r(2) * life) / life);
      var rr = function (k) { var x = Math.sin((i * 13 + k + cyc * 7) * 78.233) * 43758.5453; return x - Math.floor(x); }, x0 = C[0] + rr(3) * C[2], y0 = C[1] + rr(4) * C[3], fall = 120 + rr(5) * 90;
      var x = x0 + Math.sin(u * Math.PI * 3 + i) * 14 + u * 20, y = y0 + u * fall, a = Math.min(1, u * 5) * (1 - u) * 0.9, rot = Math.sin(u * Math.PI * 4 + i) * 1.1, w = 13 * s;
      c.save(); c.translate(dx + x * s, dy + y * s); c.rotate(rot); c.globalAlpha = a; c.drawImage(Lf, -w / 2, -w / 2, w, w); c.restore(); }
    c.globalAlpha = 1; c.restore(); };
}, 0);
