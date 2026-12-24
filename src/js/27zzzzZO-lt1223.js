// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZO-lt1223.js — Dec 23: the lantern test, for the Lab only (Kris ✓ "Lab test on 3 first"). Off unless the address asks for it:
// ║   ?lt1223=A&world=gen — A: the General Store, the tavern and the Home painted with their own lantern (vb_*_lt), their separate door
// ║                         lanterns gone, the night glow moved onto the painted lantern;
// ║   ?lt1223=B&world=gen — B: today's paintings, with the one iron wall lantern (lt_wall_iron) hung on each of the three beside the door.
// ║   (world=gen: the baked world holds today's pictures, so the test builds its own.) Nothing changes in the game without the switch.
// ═══════════════════════════════════════════════════════════════════════
var ZLT1223 = { mode: (function () { var m = /[?&]lt1223=([AB])/.exec(location.search || ''); return m ? m[1] : null; })(),
  SET: { shop: 'vb_shop_lt', tavern: 'vb_tavern_lt', house: 'vb_house_round_lt' },
  /* where the painted lantern sits in each new picture: fraction of the width from the left, of the height from the foot */
  AT: { shop: [0.95, 0.30], tavern: [0.76, 0.22], house: [0.93, 0.31] },
  /* where B hangs the wall lantern: beside the door, on the wall */
  HANG: { shop: [0.80, 0.32], tavern: [0.72, 0.30], house: [0.78, 0.30] },
  rect: function (Zs, p, id) { var o = p.o || {}, w = p.w * LT, W = _vbPicW(Zs, o, w), it = Zs.META.items[id], H = it ? W * it[4] / it[3] : W; return { cx: (p.x + p.w / 2) * LT, foot: (p.y + p.h) * LT, W: W, H: H }; },
  spots: function (ws) { var Zs = typeof _scn === 'function' && _scn(); if (!Zs) return []; var out = [];
    (ws.wd.props || []).forEach(function (p) { var c = p.prop === 'vbuild' && p.o && p.o.core; if (!c || !ZLT1223.SET[c]) return; var id = ZLT1223.mode === 'A' ? ZLT1223.SET[c] : VB_PAINTED[c], R = ZLT1223.rect(Zs, p, id), F = (ZLT1223.mode === 'A' ? ZLT1223.AT : ZLT1223.HANG)[c];
      out.push({ core: c, x: R.cx - R.W / 2 + R.W * F[0], y: R.foot - R.H * F[1], foot: R.foot, R: R }); }); return out; }
};
(function () { if (!ZLT1223.mode || typeof VB_PAINTED === 'undefined') return;
  if (ZLT1223.mode === 'A') Object.keys(ZLT1223.SET).forEach(function (k) { VB_PAINTED[k] = ZLT1223.SET[k]; });
  setTimeout(function () { if (typeof ZV160 === 'undefined' || !ZV160.place) return; var p0 = ZV160.place;
    ZV160.place = function (ws) { var had = ws._v160 && ws._v160.placed, r = p0.apply(this, arguments); try { var Q = ws._v160; if (!had && Q && Q.placed && !Q.lt1223) { Q.lt1223 = 1; var S = ZLT1223.spots(ws), Zs = _scn();
          /* the three buildings' separate door lanterns go; each one's glow moves onto the painted (A) or hung (B) lantern */
          S.forEach(function (s) { var best = null, bd = 1e9; Q.lamps.forEach(function (im) { if (im._v160 !== 'door') return; var d = Math.hypot(im.x - s.R.cx, im.y - s.foot); if (d < bd) { bd = d; best = im; } });
            if (best && bd < LT * 4) { best.setVisible(false); best._v160y = s.y; if (best._v160g) best._v160g.setPosition(s.x, s.y); if (best._v161p) best._v161p.setPosition(s.x, s.foot); best.x = s.x; best.y = s.foot; }
            if (ZLT1223.mode === 'B' && Zs) { var im = Zs.image(ws, 'lt_wall_iron', s.x, s.y + 22, 0.32, WR_DEPTH(s.foot) + 0.01); if (im) im._zlt = 1; } }); } } catch (e) { console.warn('lt1223', e); } return r; }; }, 0);
})();
