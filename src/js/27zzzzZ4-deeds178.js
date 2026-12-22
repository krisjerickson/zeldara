// ── Round 178 · The Hall of Deeds, stood in properly (Kris: "the altar is out of place, too close to the tapestry, and too far from the
//    victory chalice, should be moved down" · "you need to be able to walk behind these pillars" · "and not on top of this door. make sure
//    to consider height, position, and if you are in front or behind things in this entire room").
//    The room is one painting (room_glory, 1536 × 1024) — its pillars and its front wall were only colour on the floor, so the hero was
//    drawn over all of them, and the pillars were solid from cap to foot.
//      · The four pillars are cut out of the painting (traced outlines, below) and stand again as pieces of their own, sorted by their
//        foot: walk behind one and it hides you; only its stone foot is solid now.
//      · The front wall, its posts and the door are cut out too and always drawn over you: you walk up to the door and through it, not
//        onto the top of the wall. The way out is at the door's foot (y 876), and you arrive just inside it.
//      · The altar sits 105 px lower, its four gold rings under the four trophies, the trophies 100 px apart to match the rings; it
//        is solid to its own foot. The two side desks (globe, books) are solid where they stand.
//      · Behind a pillar (or going out through the door) your light-blue outline shows where you are, as everywhere else (ZOL).
//    Switch: ZDH178.on.
var ZDH178 = { on: true, DY: 105, GAP: 100, OUT: 876, IN: 828,
  /* each pillar: its outline on the painting, and its stone foot (solid) */
  PIL: [
    { b: 878, foot: [258, 792, 405, 878], pts: [[260,580],[270,540],[295,500],[340,490],[370,500],[385,525],[390,580],[405,595],[422,630],[420,697],[390,697],[385,740],[402,775],[405,860],[390,878],[260,878],[255,825],[262,770],[275,760],[275,635],[262,600]] },
    { b: 553, foot: [322, 505, 450, 553], pts: [[317,310],[330,280],[365,262],[415,265],[432,282],[436,315],[452,320],[469,345],[467,413],[424,413],[422,480],[444,498],[447,545],[428,553],[335,553],[322,520],[325,480],[325,345],[315,330]] },
    { b: 878, foot: [1131, 792, 1279, 878], pts: [[1147,580],[1147,530],[1160,512],[1200,500],[1240,505],[1268,540],[1278,578],[1270,600],[1268,770],[1278,790],[1279,862],[1265,878],[1135,878],[1130,860],[1132,790],[1140,760],[1150,755],[1155,700],[1150,697],[1112,697],[1111,600],[1130,585],[1140,580]] },
    { b: 553, foot: [1094, 505, 1220, 553], pts: [[1105,330],[1105,285],[1120,268],[1180,258],[1205,275],[1222,310],[1215,330],[1214,500],[1220,515],[1218,553],[1100,553],[1095,510],[1110,495],[1112,413],[1068,413],[1067,320],[1090,310]] }],
  /* the front wall's top edge, left to right (posts, the door's arch) */
  WALL: [[0,928],[445,928],[452,870],[470,850],[495,870],[500,862],[600,862],[605,820],[620,800],[640,820],[660,835],[690,815],[730,800],[768,795],[806,800],[846,815],[876,835],[900,800],[915,820],[935,862],[1035,862],[1040,870],[1065,848],[1085,870],[1092,928],[1536,928]],
  DOOR: [690, 846],
  DESKS: [[0, 350, 240, 620], [1296, 350, 1536, 620]],
  top: function (x) { var W = ZDH178.WALL; for (var i = 1; i < W.length; i++) { if (x <= W[i][0]) { var a = W[i - 1], b = W[i], t = (x - a[0]) / Math.max(1, b[0] - a[0]); return a[1] + (b[1] - a[1]) * t; } } return 928; },
  /* a piece cut from the painting by its outline, once per game */
  cut: function (sc, key, pts, close) { if (sc.textures.exists(key)) return key; var T = sc.textures.exists('gr153_bg') && sc.textures.get('gr153_bg'), im = T && T.getSourceImage(); if (!im || !im.width) return null;
    var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; pts.forEach(function (p) { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); });
    var k = im.width / 1536, c = document.createElement('canvas'); c.width = Math.ceil((x1 - x0) * k); c.height = Math.ceil((y1 - y0) * k); var g = c.getContext('2d');
    g.beginPath(); pts.forEach(function (p, i) { var X = (p[0] - x0) * k, Y = (p[1] - y0) * k; if (i) g.lineTo(X, Y); else g.moveTo(X, Y); }); g.closePath(); g.clip();
    g.drawImage(im, x0 * k, y0 * k, (x1 - x0) * k, (y1 - y0) * k, 0, 0, c.width, c.height); sc.textures.addCanvas(key, c); var t = sc.textures.get(key); t._x0 = x0; t._y0 = y0; t._k = k; return key; },
  stand: function (sc) { if (sc._dh178 || !sc.textures.exists('gr153_bg')) return false; sc._dh178 = 1;
    ZDH178.PIL.forEach(function (P, i) { var key = ZDH178.cut(sc, 'dh178_pil' + i, P.pts); if (!key) return; var t = sc.textures.get(key); sc.add.image(t._x0, t._y0, key).setOrigin(0, 0).setScale(1 / t._k).setDepth(P.b)._zcv = true; });
    var W = ZDH178.WALL.concat([[1536, 1024], [0, 1024]]), wk = ZDH178.cut(sc, 'dh178_wall', W); if (wk) { var t2 = sc.textures.get(wk); sc.add.image(t2._x0, t2._y0, wk).setOrigin(0, 0).setScale(1 / t2._k).setDepth(5000)._zcv = true; }
    return true; },
  solid: function (x, y) { var S = ZGR153.SOLID; for (var i = 0; i < S.length; i++) { var R = S[i]; if (x > R[0] && x < R[2] && y > R[1] && y < R[3]) return true; }
    var D = ZDH178.DOOR; if (x > D[0] && x < D[1]) return y > ZDH178.OUT + 8; return y > ZDH178.top(x) + 8; }
};
(function () { if (typeof GloryRoomScene === 'undefined' || typeof ZGR153 === 'undefined') return;
  /* the solid parts: the pillars' feet in place of the whole pillars, the front wall by its edge, the desks */
  var pillarR = function (R) { return (R[0] === 255 || R[0] === 1095 || R[0] === 1136) && R[1] >= 250 && R[1] < 600; }, bottomR = function (R) { return R[1] === 900; };
  setTimeout(function () { if (!ZDH178.on) return; var A = typeof ZH166 !== 'undefined' ? ZH166 : null;
    ZGR153.SOLID = ZGR153.SOLID.filter(function (R) { return !pillarR(R) && !bottomR(R); }).map(function (R) { return (A && R[1] === 250 && R[0] < A.ALT[0] && R[2] > A.ALT[0]) ? [R[0], R[1], R[2], A.ALT[1] + ZDH178.DY + 6] : R; })
      .concat(ZDH178.PIL.map(function (P) { return P.foot; })).concat(ZDH178.DESKS);
    ZGR153.DOOR_Y = ZDH178.OUT / ZGR153.H; if (A) A.GAP = ZDH178.GAP; }, 30);
  var P = GloryRoomScene.prototype, c0 = P.create, s0 = P._solid, u0 = P.update, p0 = null;
  setTimeout(function () { p0 = P._pedestal; P._pedestal = ped; }, 40);      /* after round 166's own altar (27zzzl, set a moment after load) */
  P._solid = function (x, y) { return ZDH178.on ? ZDH178.solid(x, y) : s0.apply(this, arguments); };
  P.create = function () { var r = c0.apply(this, arguments); if (!ZDH178.on) return r;
    try { this.by = ZDH178.IN; this.bx = ZGR153.W / 2; this.bCont.setPosition(this.bx, this.by).setDepth(this.by); } catch (e) {} this._dh178 = 0; ZDH178.stand(this); return r; };
  P.update = function () { if (ZDH178.on && !this._dh178) ZDH178.stand(this); var r = u0.apply(this, arguments); try { if (ZDH178.on && typeof ZOL !== 'undefined' && this.bCont && this.sys.isActive()) ZOL.tick(this, this.bCont, 6000); } catch (e) {} return r; };      /* the light-blue outline where a pillar or the wall hides you, as everywhere else */
  /* the altar lower, the trophies over it in its rings */
  var ped = function () { if (!ZDH178.on || typeof ZScn === 'undefined' || typeof ZH166 === 'undefined') return p0.apply(this, arguments);
    var A = ZH166.ALT, dA = A[1] + ZDH178.DY, i0 = ZScn.image;
    ZScn.image = function (sc, id, x, fy, m, d, o) { if (id === 'gl_altar4') return i0.call(this, sc, id, x, fy + ZDH178.DY, m, dA, o);
      if (/^gl_cup_|^glory_a/.test(id)) return i0.call(this, sc, id, x, fy, m, dA + 0.5, o); return i0.apply(this, arguments); };
    try { return p0.apply(this, arguments); } finally { ZScn.image = i0; } };
})();
