// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZH-shepherd1223.js — Dec 23 (Kris: "After defeating the wolf, it says the Shepherd gives you 40 gold, but there's no Shepherd NPC
// ║ doing this. Let's create the NPC and have him be hiding behind the fence at first, then coming to you and giving you the gold, including
// ║ a text dialogue popup, instead of the simple text popup").
// ║  · Before the wolf is beaten the shepherd crouches behind the sheep pen's stone wall, peeking over it now and then (the wall is drawn
// ║    in front of him).
// ║  · Once it is beaten and nothing else is talking, he climbs out round the end of the wall, walks up to you, says his piece in the
// ║    dialogue box and gives you the 40 gold (it was a line at the bottom of the screen, round 175g), then goes back to his flock.
// ║  · After that he stays by the pen; Tab talks to him.
// ║  Looks: the painted village-folk figure (vf_farmer's frames) until his own sheet is painted.  ?shep1223=0: the old line instead.
// ═══════════════════════════════════════════════════════════════════════
if (typeof showNotif === 'function') { var _sn0 = showNotif; showNotif = function (t) { if (typeof ZSHEP !== 'undefined' && ZSHEP.on && /^🐑 The shepherd runs up/.test(String(t || ''))) return; return _sn0.apply(this, arguments); }; }      /* round 175g's line: the shepherd says it himself now */
var ZSHEP = { on: !/[?&]shep1223=0/.test(location.search || ''), NAME: 'Old Sigurd', LOOK: 'vf_farmer', SPD: 70,
  LINES: ['Is it gone? Truly gone?',
          'That wolf has been circling my lambs for three nights. I hid behind the wall like a frightened hen — and you stood your ground.',
          'Here — forty gold. It is all my purse holds, and it is yours. Buy yourself a proper blade; Brask will show you how to swing it.'],
  AFTER: ['The lambs are safe because of you. They follow you with their eyes, you know.', 'If you see wolf tracks on the north road, tell Oswin. And thank you, again.'],
  st: function (ps) { return ZF170.st(ps); },
  /* behind the wall: just north of the pen's stone wall, near its west end */
  hide: function (ws) { var F = (ws.wd && ws.wd.props || []).filter(function (o) { return o.vill && o.prop === 'fence' && o.o && o.o.kind === 'stone'; })[0];
    if (F) return { x: (F.x + 1.5) * TILE, y: F.y * TILE + 6, wx: (F.x - 0.6) * TILE, wy: (F.y + F.h + 0.8) * TILE, home: { x: (F.x + 2) * TILE, y: (F.y + F.h + 2.2) * TILE } };
    var P = ZFWIN.pen(ws); return { x: P.x - TILE, y: P.y - TILE * 2, wx: P.x - TILE * 4, wy: P.y, home: { x: P.x - TILE * 2, y: P.y + TILE } }; },
  make: function (ws) { if (ZSHEP.S && ZSHEP.S.ws === ws && ZSHEP.S.im && ZSHEP.S.im.active) return ZSHEP.S; var H = ZSHEP.hide(ws), ps = ws.playerState, paid = !!ZSHEP.st(ps).shep;
    var at = paid ? H.home : { x: H.x, y: H.y }, im = typeof CHX !== 'undefined' ? CHX.sprite(ws, ZSHEP.LOOK, at.x, at.y, 1.45, { act: false }) : null; if (!im) return null;
    im._tomeId = null; im.setDepth(WR_DEPTH(at.y));
    var tag = typeof domText === 'function' ? domText(ws, at.x, at.y - 44, paid ? ZSHEP.NAME : '', { fontSize: '9px', color: '#ffe9a8', fontFamily: 'Segoe UI', stroke: '#000', strokeThickness: 3 }).setOrigin(0.5).setDepth(WR_DEPTH(at.y) + 0.5) : null;
    var S = ZSHEP.S = { ws: ws, im: im, tag: tag, H: H, mode: paid ? 'home' : 'hide', t: 0, path: null };
    var npc = S.npc = { id: 'shep1223', n: ZSHEP.NAME, icon: '🐑', x: at.x, y: at.y, line: '', talk: function () { if (S.mode !== 'home') return; ZDLG.say(ZSHEP.NAME, ZSHEP.AFTER[(S.k = ((S.k || 0) + 1)) % ZSHEP.AFTER.length], { id: ZSHEP.LOOK, icon: '🐑' }); } };
    if (paid) (ws._villageNPCs || (ws._villageNPCs = [])).push(npc);
    if (!ws._shepHook) { ws._shepHook = 1; ws.events.on('update', function (t, dt) { try { ZSHEP.step(ws, (dt || 16) / 1000); } catch (e) {} }); ws.events.once('shutdown', function () { ws._shepHook = 0; ZSHEP.S = null; }); }
    return S; },
  place: function (S, x, y) { S.im.setPosition(x, y); S.im.setDepth(WR_DEPTH(y)); if (S.tag) S.tag.setPosition(x, y - 44).setDepth(WR_DEPTH(y) + 0.5); S.npc.x = x; S.npc.y = y; },
  step: function (ws, dt) { var S = ZSHEP.S; if (!S || S.ws !== ws || !S.im || !S.im.active) return; S.t += dt;
    if (S.mode === 'hide') { var p = (S.t % 5.2), up = p > 3.8 && p < 4.9 ? Math.sin((p - 3.8) / 1.1 * Math.PI) : 0; S.im.setPosition(S.H.x, S.H.y - 7 * up); S.im.setFlipX(Math.floor(S.t / 5.2) % 2 === 1); return; }      /* he peeks over the wall now and then */
    if (S.mode === 'walk' && S.path && S.path.length) { var T = S.path[0], dx = T.x - S.im.x, dy = T.y - S.im.y, d = Math.hypot(dx, dy), v = ZSHEP.SPD * dt;
      if (d <= v) { ZSHEP.place(S, T.x, T.y); S.path.shift(); if (!S.path.length && S.done) { var f = S.done; S.done = null; f(); } }
      else { ZSHEP.place(S, S.im.x + dx / d * v, S.im.y + dy / d * v); if (Math.abs(dx) > 2) S.im.setFlipX(dx < 0); S.im.y += Math.sin(S.t * 14) * 0.6; } } },
  walk: function (S, pts, done) { S.mode = 'walk'; S.path = pts.slice(); S.done = done; },
  /* the wolf is beaten: out from behind the wall, to you, the purse, and home */
  come: function (ws) { var S = ZSHEP.make(ws); if (!S) return false; var H = S.H, P = ws.player, side = P.x > H.wx ? -1 : 1, near = { x: P.x + side * TILE * 1.1, y: P.y + 4 };
    if (S.tag) S.tag.setText(ZSHEP.NAME);
    ZSHEP.walk(S, [{ x: H.wx, y: H.y }, { x: H.wx, y: H.wy }, near], function () { S.im.setFlipX(P.x < S.im.x);
      ZF170.says(ZSHEP.NAME, ZSHEP.LINES, { id: ZSHEP.LOOK, icon: '🐑' }, function () { var ps = ws.playerState; ps.gold = (ps.gold || 0) + ZB175.SHEP; if (ws._emitUI) ws._emitUI();
        if (typeof showNotif === 'function') showNotif('🪙 +' + ZB175.SHEP + ' gold from ' + ZSHEP.NAME.split(' ')[0], '#ffe9a8');
        ZSHEP.walk(S, [{ x: H.wx, y: H.wy }, H.home], function () { S.mode = 'home'; (ws._villageNPCs || (ws._villageNPCs = [])).push(S.npc); }); }); });
    return true; }
};
/* every 0.1 s — before round 175g's own half-second check, which would pay with a line at the bottom of the screen (its timer holds the old
   function, so it is not wrapped: the shepherd's flag is simply set first) */
setInterval(function () { try { if (!ZSHEP.on || typeof ZB175 === 'undefined' || typeof ZF170 === 'undefined' || typeof ZFWIN === 'undefined') return;
    var ws = ZF170.ws(); if (!ws || !ws.player || !ws.playerState || !ws.sys || !ws.sys.isActive() || (ws.wd && ws.wd.islKey)) return; var ps = ws.playerState, S = ZF170.st(ps);
    if (S.n || S.shep) ZSHEP.make(ws);
    if (S.n && !S.shep) ZSHEP._unpaid = 1;
    if (S.n && !S.shep && (ps.firstWin || 0) >= 4) { S.shep = 1; S.shepDue = 1; S.shepMine = 1; }
    else if (S.n && S.shep && !S.shepMine && ZSHEP._unpaid) { S.shepMine = 1; S.shepDue = 1; ps.gold = Math.max(0, (ps.gold || 0) - ZB175.SHEP); if (ws._emitUI) ws._emitUI(); }      /* round 175g's check got there first: its purse is taken back, the shepherd brings it */
    var quiet = !(typeof ZDLG !== 'undefined' && ZDLG.open) && !(typeof _anyModalOpen === 'function' && _anyModalOpen()) && !(typeof ZCUT !== 'undefined' && ZCUT.isOpen && ZCUT.isOpen());
    if (S.shepDue && !ZSHEP._going && quiet) { ZSHEP._going = 1; S.shepDue = 0; if (!ZSHEP.come(ws)) { ps.gold = (ps.gold || 0) + ZB175.SHEP; if (ws._emitUI) ws._emitUI(); } } } catch (e) {} }, 100);
