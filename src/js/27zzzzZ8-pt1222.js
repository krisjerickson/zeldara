// ── Play-test, Dec 22 (the first deep play-test; Kris: "I noticed master oswin all the way at a tower when playtesting. Even if he has
//    something important to say, he should stay in the village. Let's make a rule … that villagers stay in the village. If we have any
//    exceptions, like [Nell] outside at the harbor, or villagers heading out of village for specific quests or tasks, thats OK").
//      · The rule (Game Bible D16): a villager's figure is only ever put in the village. Master Oswin's first-walk figure (ZWALK.spawn) was
//        placed beside the hero wherever the hero stood — so a hero who had run off to a tower met him there. Now, when the hero is outside
//        the village (more than ZPT1222.OUT tiles from its middle), Oswin waits at his guild's door instead; his words still reach you in
//        the dialogue box, and he leads you from the village as before.
//      · Allowed outside (by design): Nell on her pier, Pia at her camp on the north meadow, Ulla and the fjord's folk, your twin on a
//        quest walk, the watchman's round.
//    Switch: ZPT1222.on.
var ZPT1222 = { on: true, OUT: 10,
  outside: function (ws, x, y) { try { var R = (typeof VILLAGE_RADIUS !== 'undefined' ? VILLAGE_RADIUS : 26) + ZPT1222.OUT; return Math.hypot(x / TILE - CENTER_X, y / TILE - CENTER_Y) > R; } catch (e) { return false; } }
};
(function () {
  if (typeof ZWALK === 'undefined' || !ZWALK.spawn) return; var s0 = ZWALK.spawn;
  ZWALK.spawn = function (ws) {
    if (!ZPT1222.on || !ws || !ws.player || !ZPT1222.outside(ws, ws.player.x, ws.player.y)) {
      var O0 = ZWALK._ow; if (ZPT1222.on && O0 && O0.ws === ws && ZPT1222.outside(ws, O0.x, O0.y)) ZWALK.unspawn(ws);      /* one left outside earlier: back home */
      return s0.apply(this, arguments); }
    var O = ZWALK._ow; if (O && O.ws === ws && O.im && O.im.active && !ZPT1222.outside(ws, O.x, O.y)) return O;      /* already waiting in the village */
    var D = ZWALK.door && ZWALK.door(ws); if (!D) return null;
    var real = ws.player, fake = { x: D.x, y: D.y + TILE, cont: real.cont, dir: real.dir };
    ZWALK.unspawn(ws); ws.player = fake; try { return s0.apply(this, arguments); } finally { ws.player = real; } };
})();
// ── The roll while an arrow is held (Kris: "when clicking left arrow button and trying to roll, it doesn't seem to work, and you need to release
//    the arrow key before you can roll"). Not reproduced in the test browser (Alt with ←, →, ↑, A or W held rolled every time), so two safety
//    nets for keyboards and systems that report Alt differently while an arrow is down:
//      · a key whose code is AltLeft / AltRight counts as Alt even when its key name comes through as something else;
//      · if Alt's press never reached the game (no roll began while it was down), the roll happens when Alt is let go.
(function () { if (typeof document === 'undefined' || typeof ZROLL === 'undefined') return; var down = 0, rolled = 0;
  var go = function () { try { if (_openOverlays().length || (typeof _PAUSE !== 'undefined' && _PAUSE.active)) return; var s = _activePlayScene(false); if (s && (_isOverworld(s) || s.sys.settings.key === 'Dungeon')) { ZROLL.go(s); rolled = Date.now(); } } catch (e) {} };
  var r0 = ZROLL.go; ZROLL.go = function () { rolled = Date.now(); return r0.apply(this, arguments); };
  document.addEventListener('keydown', function (e) { if (!ZPT1222.on) return; if (e.code === 'AltLeft' || e.code === 'AltRight') { if (!down) down = Date.now(); if (e.key !== 'Alt') { e.preventDefault(); go(); } } }, true);
  document.addEventListener('keyup', function (e) { if (!ZPT1222.on) return; if (e.code === 'AltLeft' || e.code === 'AltRight' || e.key === 'Alt') { e.preventDefault(); var t = down; down = 0; if (!t || rolled < t - 5) go(); } }, true);
})();
// ── Esc on a door's screen (found in the play-test: Esc on the harbor's voyage screen opened the pause panel on top of it and left the screen
//    up). The site screen (#zss152, also the harbor's) was not on the list of things that pause the game, so the pause panel's Esc thought
//    nothing was open and took the key. It is on the list now: Esc closes the screen, and the game waits while it is up.
(function () { var add = function () { if (typeof PAUSE_OVERLAYS !== 'undefined' && PAUSE_OVERLAYS.indexOf('zss152') < 0) PAUSE_OVERLAYS.push('zss152'); }; add(); setTimeout(add, 0); })();
// ── A site's own words (found in the play-test: the Leafbound Library — a one-floor side tower — said "Climb the ★ tower … free the captive
//    craftsman. Reward: next region + 2 rings"). The Tome's "About" line (also the door screen's line) came from the realm tower's and realm
//    dungeon's quest text for every tower and dungeon. Side adventures, mage towers and castles now say what they are.
(function () { if (typeof Tome === 'undefined' || !Tome.entry) return; var e0 = Tome.entry;
  Tome.entry = function (cat, id) { var r = e0.apply(this, arguments); try { if (ZPT1222.on && cat === 'place' && String(id).indexOf('site_') === 0 && r && r.lines) { var ws = game.scene.getScene('World'), s = ws && ws.wd && ws.wd.sites.find(function (x) { return 'site_' + x.id === id; }); if (s) {
      var t = s.mage ? 'A mage tower: climb it floor by floor and best its master at the top.' : s.castle ? 'An island castle: fight up to its warden and free the teacher held in chains — they teach you their skill.' : (s.bonus && !s.boss) ? 'A side adventure, off the Saga: its own puzzles and keys, a guardian at the end, and a relic to bring home to the Relic Hall.' : null;
      if (t) r.lines = r.lines.map(function (l) { return l[0] === 'About' ? ['About', t] : l; }); } } } catch (e) {} return r; }; })();
