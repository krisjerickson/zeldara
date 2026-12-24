// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZM-input1223.js — Dec 23 (Kris: "all the tips need to be updated for mobile interface, and overall tips should adjust to what you are
// ║ using to play. Eventually this should extend to a steam deck controller or other controller"; ✓ pop-up "Auto-detect + switch").
// ║  · The way you play is read from your last real input: a finger on the screen → touch; a key → keyboard and mouse; a controller button or
// ║    stick (Steam Deck, Xbox, PlayStation, Switch pads — ZPAD, 21z1) → controller. Display → "Controls shown for" can fix it instead.
// ║  · Every tip on the loading screens, every line at the top, every floating prompt and the story's spoken instructions are worded for it:
// ║    touch — the on-screen buttons and the ☰ menu; controller — the pad's own buttons (ZPAD.words); keyboard — as written.
// ║  · body.zin-touch / zin-kb / zin-pad for anything that wants to show its own pictures.  ?input1223=0 turns it off.
// ═══════════════════════════════════════════════════════════════════════
var ZIN = { on: !/[?&]input1223=0/.test(location.search || ''), last: null,
  pref: function () { try { return localStorage.getItem('qoz_inmode') || 'auto'; } catch (e) { return 'auto'; } },
  setPref: function (m) { try { localStorage.setItem('qoz_inmode', m); } catch (e) {} ZIN.sync(); },
  mode: function () { var p = ZIN.pref(); if (p !== 'auto') return p; if (ZIN.last) return ZIN.last;
    try { if (typeof ZPAD !== 'undefined' && ZPAD.active && ZPAD.active()) return 'pad'; } catch (e) {} try { if (typeof ZTOUCH !== 'undefined' && ZTOUCH.want && ZTOUCH.want()) return 'touch'; } catch (e) {} return 'kb'; },
  sync: function () { var m = ZIN.mode(), b = document.body; if (!b) return; ['touch', 'kb', 'pad'].forEach(function (k) { b.classList.toggle('zin-' + k, k === m); }); },
  /* the on-screen names of the keys, for touch */
  TOUCH: { Space: 'the ⚔ button', Tab: 'tap', Alt: 'the roll button', Ctrl: 'the bow button', X: 'the spell button', Z: 'the skill button', Shift: 'the shield button', P: 'the potion button', N: 'the familiar button', M: 'the mount button', C: 'the ammo button', V: 'the Godsbane button',
    B: 'the little map', Q: '☰ → Map & Quests', I: '☰ → Inventory', T: '☰ → Tome', Esc: 'the ☰ menu', WASD: 'the thumbstick', 'WASD/arrows': 'the thumbstick', 'Space bar': 'the ⚔ button' },
  words: function (s) { if (typeof s !== 'string' || !ZIN.on) return s; var m = ZIN.mode();
    if (m === 'pad') { s = s.replace(/journal \(Q\)/g, 'journal (Start → Saga)'); try { return typeof ZPAD !== 'undefined' && ZPAD.words ? ZPAD.words(s) : s; } catch (e) { return s; } }      /* Dec 24 (the lore check, S9): the journal's Q on a controller */
    s = s.replace(/journal \(Q\)/g, m === 'touch' ? 'journal (☰ → Saga)' : 'journal (Esc → Saga)');
    if (m !== 'touch') return s; var T = ZIN.TOUCH;
    s = s.replace(/\bEsc opens the menu\b/g, 'the ☰ button opens the menu').replace(/\bEsc\s*\/\s*☰/g, '☰');
    s = s.replace(/\b(WASD(?:\/arrows)?|Space(?: bar)?|Shift|Ctrl|Alt|Esc)\b/g, function (k) { return T[k] || k; });
    s = s.replace(/\b(press|pressing|hit|hold|holding|with|use|tap|tapping)\s+\[?([XZPNMCVBQIT])\]?(?=[\s,.;:!)]|$)/gi, function (a, v, k) { var V = v.toLowerCase(); return /^(press|pressing|hit|use|tap|tapping)$/.test(V) ? (v[0] === v[0].toUpperCase() ? 'Tap ' : 'tap ') + T[k] : v + ' ' + T[k]; });
    s = s.replace(/(,|\band|\bor)\s+([XZPNMCVBQIT]) (for|to) /g, function (a, c, k, f) { return c + ' ' + T[k] + ' ' + f + ' '; });
    s = s.replace(/[\[(]([XZPNMCVBQIT])[\])]/g, function (a, k) { return '(' + T[k] + ')'; });
    s = s.replace(/\[Tab\]\s*/g, '👆 ').replace(/\bTab\b/g, 'Tap');
    s = s.replace(/^(the|tap) /, function (a) { return a[0].toUpperCase() + a.slice(1); });
    return s.replace(/\b([Tt])ap tap\b/g, '$1ap').replace(/the ⚔ button, or the ⚔ button/g, 'the ⚔ button'); }
};
(function () { if (!ZIN.on) return;
  /* the last real input */
  window.addEventListener('pointerdown', function (e) { if (e.isTrusted && e.pointerType === 'touch') { ZIN.last = 'touch'; ZIN.sync(); } else if (e.isTrusted && e.pointerType === 'mouse' && ZIN.last !== 'kb') { ZIN.last = 'kb'; ZIN.sync(); } }, true);
  window.addEventListener('keydown', function (e) { if (e.isTrusted && ZIN.last !== 'kb') { ZIN.last = 'kb'; ZIN.sync(); } }, true);
  setInterval(function () { try { if (typeof navigator !== 'undefined' && navigator.getGamepads) { var g = [].slice.call(navigator.getGamepads() || []).filter(Boolean)[0]; if (g) { var hit = g.buttons.some(function (b) { return b.pressed; }) || g.axes.some(function (a) { return Math.abs(a) > 0.5; }); if (hit && ZIN.last !== 'pad') { ZIN.last = 'pad'; ZIN.sync(); } } } } catch (e) {} ZIN.sync(); }, 400);
  /* the words: the floating prompts, the lines at the top (both through ZCLICK.word), the tips, the story's lines */
  setTimeout(function () {
    if (typeof ZCLICK !== 'undefined' && ZCLICK.word) { var w0 = ZCLICK.word; ZCLICK.word = function (t) { return ZIN.words(w0.apply(this, arguments)); }; }
    if (typeof ZTIPS !== 'undefined' && ZTIPS.list) { var l0 = ZTIPS.list; ZTIPS.list = function () { var L = l0.apply(this, arguments); try { return L.map(function (x) { return typeof x === 'string' ? ZIN.words(x) : (x && x.t ? Object.assign({}, x, { t: ZIN.words(x.t) }) : x); }); } catch (e) { return L; } }; }
    if (typeof ZF170 !== 'undefined' && ZF170.says) { var s0 = ZF170.says; ZF170.says = function (who, L) { try { if (L && L.map) arguments[1] = L.map(function (s) { return ZIN.words(String(s)); }); } catch (e) {} return s0.apply(this, arguments); }; }
    if (typeof ZF170 !== 'undefined' && ZF170.say) { var y0 = ZF170.say; ZF170.say = function (who, t) { try { arguments[1] = ZIN.words(String(t)); } catch (e) {} return y0.apply(this, arguments); }; }
    if (typeof ZCARD !== 'undefined' && ZCARD.show) { var c0 = ZCARD.show; ZCARD.show = function (o) { try { if (o && o.text) o.text = ZIN.words(o.text); } catch (e) {} return c0.apply(this, arguments); }; }
    /* Display → Controls shown for */
    if (typeof ZDISP157 !== 'undefined' && ZDISP157.panel) { var p0 = ZDISP157.panel; ZDISP157.panel = function () { var r = p0.apply(this, arguments); try { var o = document.getElementById('modal-display'), M = o && o.querySelector('.modal'); if (M && !M.querySelector('.zin-row')) { var d = document.createElement('div'); d.className = 'zin-row'; d.style.cssText = 'margin:10px 0;padding:8px 10px;border:1px solid rgba(111,227,245,.3);border-radius:8px;font:13px system-ui,sans-serif;color:#dff6ff';
          var cur = ZIN.pref(); d.innerHTML = '<b>Controls shown for</b> <span style="color:#9fb8c8;font-size:12px">— the words in tips and prompts</span><div style="display:flex;gap:6px;margin-top:6px">' + [['auto', 'Automatic'], ['touch', 'Touch'], ['kb', 'Keyboard'], ['pad', 'Controller']].map(function (q) { return '<button data-zin="' + q[0] + '" style="flex:1;padding:5px;border-radius:6px;border:1px solid rgba(255,216,74,' + (cur === q[0] ? '.9' : '.3') + ');background:' + (cur === q[0] ? 'rgba(255,216,74,.25)' : 'rgba(20,30,40,.6)') + ';color:#ffe9b0;cursor:pointer">' + q[1] + '</button>'; }).join('') + '</div>';
          d.addEventListener('click', function (e) { var b = e.target.closest('button[data-zin]'); if (!b) return; e.stopPropagation(); ZIN.setPref(b.dataset.zin); d.remove(); ZDISP157.panel(); }); M.appendChild(d); } } catch (e) {} return r; }; }
  }, 1000);
})();
