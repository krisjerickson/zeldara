// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZZi-order1228.js — Dec 28, night (Kris playing the first minutes):
// ║  1. "oswin says 3 good hits to send it off, but you send off in 2. update to 2 hits for oswins line".
// ║  2. "this line needs to wait until the shepard thanks you for sending off the wolf" (Oswin: "Come along, I will walk you to my guild
// ║     hall myself") and "as well as this one, needs to wait until after the shepard" ("And look — the lambs are safe in their field").
// ║     Cause: the shepherd only comes out when nothing is talking and the world is running, but Oswin's first-walk lead fires the moment
// ║     your third swing lands (on the wolf too), and his "lambs" line fell back after 40 s of wall-clock time — dialogue time included —
// ║     so both talked over the shepherd's turn. Now the order is fixed: the wolf goes ("There — off it goes", kept) → Old Sigurd comes out,
// ║     thanks you and pays → "And look — the lambs are safe…" → "Come along, I will walk you to my guild hall…". Oswin's two lines wait
// ║     while the wolf is out or Sigurd still owes his thanks; the fallback (Sigurd never able to come) counts only quiet time, 60 s.
// ║  3. "we need to wait for the world to load before we start oswin's intro, otherwise you're looking at a black screen for awhile".
// ║     Cause: the opening's curtain lifts, but when the story's opening plays first the World is paused under it and paints nothing; Oswin's
// ║     "There you are …" then opened, which pauses the World again — so the ground stayed black behind him. Now his greeting waits until
// ║     every ground chunk on screen is painted and up, and the world has drawn a moment (at most 25 s, so it can never hang).
// ║  Bible §Q (Q-R1: the order of things), L (loading). Switch: ?order1228=0.
// ═══════════════════════════════════════════════════════════════════════
var ZORD = { on: !/[?&]order1228=0/.test(location.search || ''), q: [], last: null, quiet: 0, QUIET: 60,
  ps: function () { try { var ws = game.scene.getScene('World'); return ws && ws.playerState; } catch (e) { return null; } },
  talking: function () { return (typeof ZDLG !== 'undefined' && ZDLG.open) || (typeof _anyModalOpen === 'function' && _anyModalOpen()); },
  /* the wolf is still out, or Old Sigurd has yet to thank you */
  pending: function (ps) { if (!ps) return false; if (typeof ZFWIN !== 'undefined' && ZFWIN.W) return true;
    if (typeof ZSHEP === 'undefined' || !ZSHEP.on) return false; if ((ps.firstWin || 0) < 4) return false;
    if (typeof ZPT1227 !== 'undefined' && ZPT1227.sigPaid) return false; if (ZSHEP.S && ZSHEP.S.mode === 'home') return false;
    return ZORD.quiet < ZORD.QUIET; },
  /* every ground chunk on screen painted and mounted, the curtain gone, and the world running for a moment since */
  painted: function (ws) { try { if (!ws || ws._warm) return false; if (!ws._wr || !ws._wrNeeded) return true; return ws._wrNeeded().filter(function (n) { return n.vis; }).every(function (n) { return ws._wr.chunks.has(n.key); }); } catch (e) { return true; } },
  ready: function (ws) { var now = Date.now(); if (!ZORD._hiT) ZORD._hiT = now; if (now - ZORD._hiT > 25000) return true;
    if (!ZORD.painted(ws) || (ws.sys && !ws.sys.isActive())) { ZORD._okT = 0; return false; } if (!ZORD._okT) ZORD._okT = now; return now - ZORD._okT > 700; },
  tick: function () { if (!ZORD.on) return; var ps = ZORD.ps(); if (!ps) return; if (!ZORD.talking()) ZORD.quiet += 0.25;
    if (ZORD.talking() || ZORD.pending(ps)) return;
    if (ZORD.last) { var t = ZORD.last; ZORD.last = null; if (typeof ZFWIN !== 'undefined') ZFWIN.card(t); return; }
    if (ZORD.q.length) { var a = ZORD.q.shift(); ZORD.say0.apply(ZWALK, a); } } };
(function () { if (!ZORD.on) return;
  setTimeout(function () {
    // 1 · two good hits
    if (typeof ZFWIN !== 'undefined' && ZFWIN.card) { var c0 = ZFWIN.card; ZFWIN.card = function (t) { if (typeof t === 'string') arguments[0] = t.replace(/Three good hits will send it off/g, 'Two good hits will send it off').replace(/three good hits/g, 'two good hits'); return c0.apply(this, arguments); }; }
    // 2 · the lambs line: taken from round pt1227's own 40-second timer and said here, after Sigurd
    if (typeof ZFWIN !== 'undefined' && ZFWIN.done) { var d0 = ZFWIN.done; ZFWIN.done = function () { var r = d0.apply(this, arguments);
        if (typeof ZPT1227 !== 'undefined' && ZPT1227.oswinLast) { ZORD.last = ZPT1227.oswinLast.t; ZPT1227.oswinLast = null; } ZORD.quiet = 0; return r; }; }
    // 2 · Oswin's lead ("Come along …") waits its turn too
    if (typeof ZWALK !== 'undefined' && ZWALK.say) { ZORD.say0 = ZWALK.say; ZWALK.say = function (ws, t) { var ps = ws && ws.playerState;
        if (/Come along, I will walk you|A fine arm/.test(String(t || '')) && (ZORD.pending(ps) || ZORD.last || ZORD.q.length)) { ZORD.q.push([ws, t]); return; }
        return ZORD.say0.apply(this, arguments); }; }
    // 3 · Oswin's greeting waits for the painted world
    if (typeof ZWALK !== 'undefined' && ZWALK.hi) { var h0 = ZWALK.hi; ZWALK.hi = function (ws) { if (!ZORD.ready(ws)) return; return h0.apply(this, arguments); }; }
    setInterval(function () { try { ZORD.tick(); } catch (e) {} }, 250);
  }, 120); })();
