// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZQ-asg1224.js — Dec 24 (Kris: "the doors to asgards gate need to be opened so you can go through, as opposed to what is happening
// ║ now" — the screenshot: the hero walking under Asgard's shut golden doors, his feet showing beneath them).
// ║  · Asgard is dressed the moment it comes down onto the lake, before the Bifröst stands, so the great gate kept its shut painting after the
// ║    Bifröst rose (round 144 picked the open one only if the bridge was already up). Now, when the Bifröst rises, Asgard is dressed again:
// ║    the great gate opens (asgA_gate_open) and the rainbow is laid as before.
// ║  · The city's other gates (16o) showed shut doors you walked through: each now shows its open painting (asgB/asgC_gate_open once painted,
// ║    asgA_gate_open until then).
// ║  · Every piece of Asgard's dress (walls, towers, gates, the citadel and its halls) counts as something you can stand behind: the light-blue
// ║    outline shows whenever one covers you (Bible §W).
// ║  · The Muspelheim escape's timer (esc-hud) stays only while the escape runs: it lingered on screen at Asgard's gate in the same shot.
// ║ Switch: ?asg1224=0.
// ═══════════════════════════════════════════════════════════════════════
var ZASG1224 = { on: !/[?&]asg1224=0/.test((typeof location !== 'undefined' && location.search) || ''), OPEN: 'asgA_gate_open' };
(function () {
  if (!ZASG1224.on) return;
  var Z = function () { return typeof _scn === 'function' ? _scn() : null; };
  var open = function (id) { var z = Z(); if (!z || !z.has) return id; if (z.has(id + '_open')) return id + '_open'; return z.has(ZASG1224.OPEN) ? ZASG1224.OPEN : id; };
  setTimeout(function () {
    /* the city's other gates: their open paintings */
    if (typeof ZCITY !== 'undefined' && ZCITY.has) { var h0 = ZCITY.has; ZCITY.has = function (id) { return h0.apply(this, arguments); };
      if (Z() && Z().image) { var zi = Z().image; Z().image = function (ws, id) { if (/^asg[ABC]_gate$/.test(String(id)) && ws && ws.playerState && ws.playerState.asgardDown) { var a = [].slice.call(arguments); a[1] = open(id); var im = zi.apply(this, a); if (im) im._zcv = true; return im; } return zi.apply(this, arguments); }; } }
  }, 0);
  setInterval(function () { try {
    if (typeof game === 'undefined' || !game.scene) return; var ws = game.scene.getScene('World'); if (!ws || !ws.sys || !ws.sys.isActive() || !ws.playerState) return;
    var ps = ws.playerState, wd = ws.wd;
    /* re-dress once the Bifröst stands: the great gate opens */
    if (ps.bifrost && ws._asgDress && ws._asgOpen1224 !== 1 && typeof ZASG !== 'undefined' && ZASG.dress) { ws._asgOpen1224 = 1; ZASG.dress(ws); if (wd && wd._bifDone && ZASG.rainbow) ZASG.rainbow(ws); }
    /* everything Asgard is dressed with can stand in front of you (the outline) */
    (ws._asgDress || []).forEach(function (o) { if (o && o.type === 'Image' && !o._zcv) o._zcv = true; });
    /* the escape's timer only during the escape */
    var el = document.getElementById('esc-hud'); if (el) { var d = game.scene.getScene('Dungeon'), esc = d && d.sys && d.sys.isActive() && d._site && /musp_escape/.test(d._site.id || ''); if (!esc && ws.sys.isActive() && !(d && d.sys && d.sys.isActive())) el.remove(); }
  } catch (e) {} }, 700);
})();
