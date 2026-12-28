// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZZg-pt1228.js — the nightly deep play-test, run 7 (Dec 28, the first run in Kris's own thread, on PC main). ?pt1228=0 turns it off.
// ║  1. The site's key line at the bottom ("WASD: Move | SPACE: Attack | Tab: Interact (stairs/chests)", body.html #dng-hint) was written
// ║     for the keyboard only; on a phone and on a controller it now follows the way you play (Bible J6; run 7, P3 on a phone).
// ║  2. The fjord mines were told as towers: on a mine's floor 3 the stairs back said "▼ Floor 2 · [Tab] Go Down to Floor 2", the way down
// ║     "Climb Up", and the bar a tower's 🗼. A mine goes down: "Descend to Floor 2/3", "Climb Up to Floor 1", ▲ for the way back up.
// ║     Only the words change (the site keeps its kind for everything else).
// ═══════════════════════════════════════════════════════════════════════
var ZPT1228 = { on: !/[?&]pt1228=0/.test(location.search || '') };

// ── 1 · the site's key line in the words of the way you play ──
(function () { if (!ZPT1228.on) return;
  var KB = null, last = '';
  ZPT1228.hint = function () { var el = document.getElementById('dng-hint'); if (!el) return; if (KB === null) KB = el.textContent;
    var m = typeof ZIN !== 'undefined' && ZIN.on ? ZIN.mode() : 'kb', t = KB;
    if (m === 'touch') t = 'Thumbstick: move  |  ⚔: attack  |  Tap the stairs or a chest';
    else if (m === 'pad') { try { t = typeof ZPAD !== 'undefined' && ZPAD.words ? ZPAD.words('WASD: Move  |  Space: Attack  |  Tab: stairs and chests') : KB; } catch (e) { t = KB; } }
    if (t !== last) { el.textContent = t; last = t; } };
  setInterval(function () { try { var el = document.getElementById('dng-hint'); if (el && el.offsetParent !== null) ZPT1228.hint(); } catch (e) {} }, 1000);
})();

// ── 2 · a mine is a mine, not a tower: its stairs and its bar ──
(function () { if (!ZPT1228.on) return; setTimeout(function () { if (typeof DungeonScene === 'undefined') return; var P = DungeonScene.prototype;
  ZPT1228.isMine = function (d) { return !!(d && d._site && d._site.mine); };
  ['_updateInteractPrompt', '_drawLabStairs', '_updateDungeonHUD'].forEach(function (k) { var f = P[k]; if (typeof f !== 'function') return;
    P[k] = function () { if (!ZPT1228.isMine(this) || this.siteType !== 'tower') return f.apply(this, arguments);
      this.siteType = 'dungeon'; try { return f.apply(this, arguments); } finally { this.siteType = 'tower'; } }; });
}, 0); })();

// ── 3 · the site and harbor screens' foot line ("↑ ↓ to choose · Enter · Esc") is the keyboard's: on a phone the buttons are tapped (hidden),
//      on a controller it names the pad's buttons (J6; run 7, P3 on a phone) ──
(function () { if (!ZPT1228.on) return;
  try { var st = document.createElement('style'); st.textContent = 'body.zin-touch .zss-b small{display:none}' +
      /* 4 · the familiars' chips stood above a hotbar a phone does not have: mid-screen, under the hero (run 7, P3). On a phone they sit at the foot */
      ' body.zin-touch #fam-hud{bottom:6px;transform:translateX(-50%) scale(.82);transform-origin:50% 100%;opacity:.92}' +
      /* 8 · on a phone's short screen the side card (Runa's "what this realm holds") rose under the ? button and over the little map (run 7, P3):
         it sits left of the little map, below the top buttons, and scrolls inside itself above the round buttons */
      ' body.zin-touch .zcard:not(.zc-verse){top:58px !important;right:112px !important;max-height:calc(100vh - 215px);overflow-y:auto}'; (document.head || document.documentElement).appendChild(st); } catch (e) {}
  setInterval(function () { try { if (typeof ZIN === 'undefined' || ZIN.mode() !== 'pad') return; var s = document.querySelector('.zss-b small'); if (!s || s._zpt) return; s._zpt = 1;
    s.textContent = typeof ZPAD !== 'undefined' && ZPAD.words ? ZPAD.words('Up / Down to choose · Space · Esc') : s.textContent; } catch (e) {} }, 700);
})();

// ── 5 · the lines at the top (showNotif) in the words of the way you play: "waits outside the village by the stables — press M out there" read
//      so on a phone (run 7, P3); the prompts and cards already went through ZIN.words, these lines did not ──
(function () { if (!ZPT1228.on) return; setTimeout(function () { if (typeof showNotif !== 'function' || typeof ZIN === 'undefined' || !ZIN.on) return;
  var n0 = window.showNotif || showNotif; window.showNotif = showNotif = function (msg) { try { if (typeof msg === 'string' && ZIN.mode() !== 'kb') arguments[0] = ZIN.words(msg); } catch (e) {} return n0.apply(this, arguments); };
}, 1500); })();

// ── 6 · the familiars' chips (#fam-hud, z-index 290) stood on top of the paused panels — the festival board, its games, the dialogue box
//      (run 7, P3: "Thornback Stag · basic only" over the Rune toss). While a menu, a board or a dialogue is open they step aside ──
(function () { if (!ZPT1228.on) return;
  setInterval(function () { try { var el = document.getElementById('fam-hud'); if (!el) return;
    var busy = (typeof _openOverlays === 'function' && _openOverlays().length > 0) || (typeof ZDLG !== 'undefined' && ZDLG.open) || (typeof _PAUSE !== 'undefined' && _PAUSE.active);
    if (el.classList.contains('zpt-hide') !== !!busy) el.classList.toggle('zpt-hide', !!busy); } catch (e) {} }, 250);
  try { var st = document.createElement('style'); st.textContent = '#fam-hud.zpt-hide{visibility:hidden !important}'; (document.head || document.documentElement).appendChild(st); } catch (e) {}
})();

// ── 7 · the hosted game no longer ships the canopy-bed clips (Dec 27, Kris cut them; build.mjs copies no assets/hero/bed), but the bed
//      module still asked for bed.json: a 404 and a console error on every play page (run 7: test_pt1225, test_pt1227, the lore runtime) ──
if (ZPT1228.on && typeof ZPIX_RETIRED !== 'undefined' && ZPIX_RETIRED && typeof ZBED178 !== 'undefined') ZBED178.on = false;

// ── 9 · words inside a few windows that are written for a mouse and keyboard (run 7, P3 on a phone): the festival games ("Press Space (or
//      click)"), the inventory ("Double-click to equip…", "click for details · N to switch"), the familiars ("click to add/remove"). On a
//      touch screen their text nodes are reworded as they appear (only those windows, only while they are open) ──
(function () { if (!ZPT1228.on) return;
  var R = [[/\bPress Space \(or click\)/g, 'Tap'], [/\bDouble-click\b/g, 'Double-tap'], [/\bclick for details · N to switch\b/g, 'tap for details · the familiar button to switch'],
    [/\bclick to add\/remove\b/g, 'tap to add/remove'], [/\bclick\b(?= (?:a|an|the|to|for|on|it)\b)/g, 'tap'], [/^Space$/, 'Tap'], [/^\s*\(or click\)/, '']];
  var SEL = '#zfest-ui, .zv-hint, .zv-fams-t, #modal-familiars, #modal-inventory';
  ZPT1228.touchWords = function (root) { try { var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n; while ((n = w.nextNode())) { var t = n.nodeValue, u = t;
      if (/^\s*Space\s*$/.test(t) && n.parentNode && n.parentNode.tagName === 'B' && /Press\s*$/.test((n.parentNode.previousSibling || {}).nodeValue || '')) { n.parentNode.previousSibling.nodeValue = n.parentNode.previousSibling.nodeValue.replace(/Press\s*$/, ''); u = 'Tap'; }
      else R.forEach(function (r) { u = u.replace(r[0], r[1]); });
      if (u !== t) n.nodeValue = u; } } catch (e) {} };
  setInterval(function () { try { if (typeof ZIN === 'undefined' || ZIN.mode() !== 'touch') return; document.querySelectorAll(SEL).forEach(function (el) { if (el.offsetParent !== null || el.id === 'zfest-ui') ZPT1228.touchWords(el); }); } catch (e) {} }, 600);
})();

// ── 10 · the fjords' landing folk (R-203, open since Dec 24; run 7 saw it again at Ironwall): the keeper of the healing well wore the label
//       "Healing well", and a "Castle guide" stood where there is no castle. On a fjord the keeper is "Well-keeper" and no castle guide stands.
//       (Names and lines of their own for the fjord folk: a question in the Lab's Mine tab.) The castle isles are unchanged. ──
(function () { if (!ZPT1228.on) return; setTimeout(function () { if (typeof IslandScene === 'undefined' || typeof ZMINE === 'undefined' || !ZMINE.qOf) return; var P = IslandScene.prototype, f0 = P._placeIslandNPCs; if (!f0) return;
  P._placeIslandNPCs = function () { var q = null; try { q = ZMINE.qOf(this.castle); } catch (e) {} if (!q) return f0.apply(this, arguments);
    var dt0 = window.domText, self = this, guide = null;
    window.domText = function (sc, x, y, label) { if (label === 'Healing well') arguments[3] = 'Well-keeper'; if (label === 'Castle guide' || label === 'Guide') { guide = { x: x, y: y }; return { setOrigin: function () { return this; }, setDepth: function () { return this; }, destroy: function () {}, setVisible: function () { return this; } }; } return dt0.apply(this, arguments); };
    var cx0 = CHX.sprite, gi = null; CHX.sprite = function (sc, spr) { if (spr === 'isl_guide') return null; return cx0.apply(this, arguments); };
    try { return f0.apply(this, arguments); } finally { window.domText = dt0; CHX.sprite = cx0; self._islNPCs = (self._islNPCs || []).filter(function (n) { return n.kind !== 'guide'; }); } };
}, 0); })();
