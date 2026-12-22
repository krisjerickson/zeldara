// ── Round 178 · The first wolf at the sheep (Kris: "the wolf at the very beginning with oswin … was also a ways away from the sheep, and
//    should be closer to them"). The lamb it corners stood 6 tiles right of the pen and 3 below, and the wolf 2 more beyond: out on the
//    grass, well away from the flock. Now the lamb is just outside the pen wall among the sheep (2½ tiles right, 1½ below its middle) and the
//    wolves come at it from right beside it. Every caller asked for the lamb at the old place (21v2, 27zzzi, 27zzzzH), so the place is moved
//    here, once, for all of them. The walk's arrow and the journal point at the new place too.
var ZFW178 = { on: true, DX: 2.5, DY: 1.5,
  at: function (ws) { var P = ZFWIN.pen(ws); return { x: P.x + TILE * ZFW178.DX, y: P.y + TILE * ZFW178.DY }; } };
(function () { if (typeof ZFWIN === 'undefined') return;
  var la0 = ZFWIN.lambAt; ZFWIN.lambAt = function (ws, x, y) { try { if (ZFW178.on && ws) { var P = ZFWIN.pen(ws); if (Math.abs(x - (P.x + TILE * 6)) < 2 && Math.abs(y - (P.y + TILE * 3)) < 2) { var A = ZFW178.at(ws); x = A.x; y = A.y; } } } catch (e) {} return la0.call(this, ws, x, y); };
  var w0 = ZFWIN.wolf; ZFWIN.wolf = function (ws, x, y, hits) { try { var L = ZFWIN.lamb; if (ZFW178.on && L && L.active && Math.hypot(x - L.x, y - L.y) > TILE * 1.6) { var a = Math.atan2(y - L.y, x - L.x); x = L.x + Math.cos(a) * TILE * 1.6; y = L.y + Math.sin(a) * TILE * 1.6; } } catch (e) {} return w0.call(this, ws, x, y, hits); };
  if (typeof ZWALK !== 'undefined' && ZWALK.target) { var tg0 = ZWALK.target; ZWALK.target = function (ws) { var r = tg0.apply(this, arguments); try { var ps = ws && ws.playerState; if (ZFW178.on && ps && ps.firstWin === 1 && r && r.t === 'The sheep pen') { var A = ZFW178.at(ws); r.x = A.x; r.y = A.y; } } catch (e) {} return r; }; }
})();
// "the wolf … appeared and disappeared some of the time when fighting it": not seen in the test browser (70 frames of a fight, no change), so
// as a guard the lesson wolf is held drawn and whole every frame while it lives (nothing in the lesson ever means to hide it; when it is sent
// away it is marked dead first, and then fades as before).
(function () { if (typeof WorldScene === 'undefined' || typeof ZFWIN === 'undefined') return; var u0 = WorldScene.prototype.update;
  WorldScene.prototype.update = function () { var r = u0.apply(this, arguments);
    try { var m = ZFW178.on && ZFWIN.W && ZFWIN.W.m; if (m && !m.dead && m.cont && m.cont.scene) { if (!m.cont.visible) { m.cont.setVisible(true); ZFW178.fixed = (ZFW178.fixed || 0) + 1; } if (m.cont.alpha < 0.98) m.cont.setAlpha(1); if (m.spr && !m.spr.visible) m.spr.setVisible(true); } } catch (e) {}
    return r; }; })();
