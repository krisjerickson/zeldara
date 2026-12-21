// ── Round 176c · Hit numbers, Kris's notes on Rune Rise (Lab → Numbers, Dec 21): "i don't like how sometimes the numbers a words are on top
//    of the character, they should always be slightly above, but also make options in the lab to review for both above and below. if above,
//    needs to be above the name of the character.. the fade away should look more like floating away and dissipating. the letters should
//    always be lower-case, everything italic, and about 30% smaller text size. the font is also too bland. let's use similar font like the
//    rest of the game uses. the symbols are also weird, and we might need to use a painted image instead of the emoji symbols"; and on the
//    table: "have the text be lower case, almost always but OK to sometimes have the first letter be upper case".
//    · Where: ZHN.POS 'above' — over the character's name (a monster's name line; over the hero's head), never on the figure; 'below' —
//      under the feet, sinking a little. ?hnpos=above|below (kept per browser as zeldara_hnpos).
//    · How it goes: rises (or sinks) 22 px easing out; over its last half it floats on, spreads a little, softens (blur) and thins away.
//    · The words in lower case ("weak", "chain ×2", "block"); only the two big moments keep a capital: "Perfect block", "Finisher".
//    · Italic, 30 % smaller, in the game's label face (the world labels' and dialogue headers').
//    · Marks: the 25 painted marks (hn176) and the element / status marks only — no emoji or drawn symbols; none where none is painted.
(function () { if (typeof ZHN === 'undefined') return;
  ZHN.POS = (function () { try { var q = /[?&]hnpos=(above|below)/.exec(location.search); if (q) { localStorage.setItem('zeldara_hnpos', q[1]); return q[1]; } return localStorage.getItem('zeldara_hnpos') || 'above'; } catch (e) { return 'above'; } })();
  ZHN.SIZE = 0.7; ZHN.FONT = 'var(--zf-label,"Eagle Lake","Marcellus SC",Georgia,serif)';
  ZHN.CAP = { 'PERFECT BLOCK': 'Perfect block', 'FINISHER': 'Finisher' };
  /* where over (or under) a character: the top of its name line / head, or its feet */
  ZHN.anchor = function (sc, ev) { try { var below = ZHN.POS === 'below', f = ev.follow, hero = ev.who === 'hero' || ev.kind === 'heal' || ev.key === 'hero-b';
      if (hero && sc.player) { var b = sc.player.getBounds ? sc.player.getBounds() : null, pl = sc.player; if (!b) return null; return { x: pl.x, y: below ? b.bottom + 12 : b.top - 8, follow: pl }; }
      if (f && f.cont) { var c = f.cont, top = f.nameT ? f.nameT.y - 7 : (f.hpBg ? f.hpBg.y - 7 : -42); if (below) { var sb = f.spr && f.spr.getBounds ? f.spr.getBounds() : null; return { x: c.x, y: sb ? sb.bottom + 10 : c.y + 16, follow: c }; } return { x: c.x, y: c.y + top - 2, follow: c }; }
      return null; } catch (e) { return null; } };
  var e0 = ZHN.emit; ZHN.emit = function (sc, ev) { if (ev && sc && ZHN.style === 1) { var A = ZHN.anchor(sc, ev); if (A) { ev = Object.assign({}, ev, { x: A.x, y: A.y, follow: A.follow }); } } return e0.call(this, sc, ev); };
  /* the words: lower case (two big moments keep a capital) */
  var l0 = ZHN.label; ZHN.label = function (ev) { var s = l0.apply(this, arguments) || ''; return s.split(' · ').map(function (w) { return ZHN.CAP[w] || w.toLowerCase(); }).join(' · '); };
  /* marks: painted only */
  ZHN.badge = function (ev, px) { var mk = ZHN.mark(ev); if (mk) { var pi = ZHN.icon(mk, px); if (pi) return pi; } if (ev.el) { var i = ZHN.icon('el_' + ev.el, px); if (i) return i; } if (ev.st) { var j = ZHN.icon(ZHN.ST_IC[ev.st] || '', px); if (j) return j; } return ''; };
  var p0 = ZHN.paint; ZHN.paint = function (p) { var r = p0.apply(this, arguments); try { var el = p.o._el; el.style.fontFamily = ZHN.FONT; el.style.fontStyle = 'italic'; el.style.fontWeight = '600'; el.style.letterSpacing = '0.02em'; p.o._fs = (p.o._fs || 14) * ZHN.SIZE; p.o._lastFs = null;
      el.querySelectorAll('span,b').forEach(function (n) { n.style.fontWeight = '700'; }); } catch (e) {} return r; };
  /* Rune Rise: up (or down) 22 px easing out, then floating on and dissipating */
  var s0 = ZHN.step; ZHN.step = function (sc) { if (ZHN.style !== 1) return s0.apply(this, arguments);
    var now = Date.now(), life = 1100, dir = ZHN.POS === 'below' ? 1 : -1;
    ZHN.live = ZHN.live.filter(function (p) { if (p.sc !== sc) return true; var o = p.o; if (!o || !o.active) return false; var age = now - p.t0, u = Math.min(1, age / life), a0 = Math.min(1, (now - p.born) / life), pu = Math.min(1, (now - p.pop) / 140);
      if (age > life) { try { o.destroy(); } catch (e) {} return false; }
      var f = p.follow, bx = f && typeof f.x === 'number' ? f.x : p.x, by = f && typeof f.y === 'number' ? f.y + (p.fy || 0) : p.y; if (f && p.fy == null) { p.fy = p.y - f.y; by = p.y; }
      if (p.drift == null) p.drift = (Math.random() - 0.5) * 12;
      var e = a0 * (2 - a0), d = u < 0.5 ? 0 : (u - 0.5) / 0.5;      /* d: the dissipating half */
      o.x = bx + p.drift * d; o.y = by + dir * (22 * e + 10 * d * d); o.alpha = 1 - d * d * (3 - 2 * d);
      var sc2 = (1 + 0.22 * (1 - pu) * (1 - pu)) * (1 + 0.14 * d); o.scaleX = o.scaleY = sc2;
      try { var el = o._el; el.style.filter = d > 0 ? 'blur(' + (1.8 * d).toFixed(2) + 'px)' : ''; el.style.letterSpacing = (0.02 + 0.16 * d).toFixed(3) + 'em'; } catch (er) {}
      return true; }); };
})();
