// ── Round 176c · On a phone, Oswin names the buttons on the screen, and they light up (Kris: "when oswin instructs you on the mobile version,
//    he should not talk about pressing buttons (like holding shift), but should talk about the buttons, and these should temporarily glow
//    blue and get larger when instructing you on these").
//    On a touch screen every lesson, card and note in Oswin's (or a teacher's) words has its keys told as the buttons instead — "Hold Shift"
//    becomes "Hold the 🛡 shield button", Space the ⚔ button, Tab the ✋ button, Alt the 🤸 roll button, Ctrl the 🏹 bow button, X the ✨ spell
//    button, Z the 💥 skill button — and while the words are up (and four seconds after), each button named glows blue and grows by a quarter.
//    Keys with no button of their own are told as the ≡ menu's entries. The keyboard's words are unchanged on a computer.
var ZTT176 = { on: true, HOLD: 4000,
  /* [pattern, words on a phone, the button it lights (data-k)] — the longer phrases first */
  MAP: [[/\bhold(ing)? (down )?Shift\b/gi, 'hold the 🛡 shield button', 'shift'], [/\bShift just as\b/g, 'the 🛡 shield button just as', 'shift'], [/\braise (it|your shield)\b/gi, null, 'shift'],
    [/\bShift\b(?! ?\+)/g, 'the 🛡 shield button', 'shift'], [/\bShift\s*\+\s*P\b/g, 'the 💧 mana draught in your pack', null],
    [/\bSpace ×3, then X\b/g, '⚔ three times, then ✨', 'space x'], [/\bpress Space\b|\bSpace\b|\(Space\)/g, 'the ⚔ button', 'space'], [/\bon the beat\b/g, 'on the beat', 'space'],
    [/\bTab\b/g, 'the ✋ button', 'tab'], [/\bAlt, then Space\b/g, '🤸, then ⚔', 'alt space'], [/\bAlt\b/g, 'the 🤸 roll button', 'alt'],
    [/\bCtrl\b/g, 'the 🏹 bow button', 'ctrl'], [/\bX (casts|cast)\b/g, 'The ✨ spell button $1', 'x'], [/\bHold X\b/g, 'Hold the ✨ spell button', 'x'],
    [/\bZ uses\b/g, 'The 💥 skill button uses', 'z'], [/\bV speaks\b/g, 'The ✦ Godsbane button (≡ menu) speaks', 'more'], [/\bN chooses\b/g, 'The 🐾 familiar button chooses', 'n'],
    [/\bM gets you\b/g, 'The 🐎 mount button gets you', 'm'], [/\bC changes\b/g, 'The 🎯 ammo button changes', 'c'], [/\b(W A S D|WASD) or the arrows\b/g, 'the stick on the left', null],
    [/\bEsc\b/g, 'the ☰ menu', null], [/\bB opens the map\b/g, 'The ☰ menu opens the map', null], [/\bopen your pack \(I\)|your pack \(I\)|\(I\)/g, 'your pack (☰ → Inventory)', null], [/\bQ your journal\b/g, 'the ☰ menu your journal', null]],
  touch: function () { try { return !!(typeof ZTOUCH !== 'undefined' && ZTOUCH.shown) || (document.body && document.body.classList.contains('ztouch-on')); } catch (e) { return false; } },
  conv: function (t) { if (!ZTT176.on || typeof t !== 'string' || !ZTT176.touch()) return { t: t, k: [] }; var K = [];
    ZTT176.MAP.forEach(function (m) { if (!m[0].test(t)) { m[0].lastIndex = 0; return; } m[0].lastIndex = 0; if (m[2]) m[2].split(' ').forEach(function (k) { if (K.indexOf(k) < 0) K.push(k); }); if (m[1] !== null) t = t.replace(m[0], m[1]); m[0].lastIndex = 0; });
    return { t: t, k: K }; },
  glow: function (K) { if (!K || !K.length) return; ZTT176.css(); var root = (typeof ZTOUCH !== 'undefined' && ZTOUCH.el) || document;
    K.forEach(function (k) { var sel = k === 'more' ? '.zt-more' : '[data-k="' + k + '"]'; root.querySelectorAll(sel).forEach(function (b) { if (b.classList.contains('zt-m')) return; b.classList.add('zt-teach'); b._ztT = Date.now(); }); });
    ZTT176._on = true; },
  tick: function () { if (!ZTT176._on) return; var open = (typeof ZDLG !== 'undefined' && ZDLG.open) || !!document.querySelector('.zc-hint'); if (open) { document.querySelectorAll('.zt-teach').forEach(function (b) { b._ztT = Date.now(); }); return; }
    var n = 0; document.querySelectorAll('.zt-teach').forEach(function (b) { if (Date.now() - (b._ztT || 0) > ZTT176.HOLD) b.classList.remove('zt-teach'); else n++; }); if (!n) ZTT176._on = false; },
  css: function () { if (document.getElementById('ztt-css')) return; var s = document.createElement('style'); s.id = 'ztt-css';
    s.textContent = '@keyframes zttPulse{0%,100%{box-shadow:0 0 10px 3px rgba(80,170,255,.75),inset 0 0 8px rgba(120,200,255,.6)}50%{box-shadow:0 0 22px 9px rgba(80,170,255,.95),inset 0 0 12px rgba(160,220,255,.8)}}'
      + '#ztouch .zt-b.zt-teach{transform:scale(1.25)!important;border-color:#7cc4ff!important;background:rgba(30,70,130,.85)!important;animation:zttPulse 1.1s ease-in-out infinite;z-index:5;position:relative;transition:transform .2s ease-out}';
    document.head.appendChild(s); },
  wrap: function () {
    if (typeof ZDLG !== 'undefined' && ZDLG.say && !ZDLG._tt176) { ZDLG._tt176 = 1; var s0 = ZDLG.say; ZDLG.say = function (who, text) { var c = ZTT176.conv(text), a = [].slice.call(arguments); a[1] = c.t; ZTT176.glow(c.k); return s0.apply(this, a); }; }
    if (typeof ZCARD !== 'undefined' && ZCARD.show && !ZCARD._tt176) { ZCARD._tt176 = 1; var c0 = ZCARD.show; ZCARD.show = function (o) { if (o && o.text) { var c = ZTT176.conv(o.text); o = Object.assign({}, o, { text: c.t }); ZTT176.glow(c.k); } return c0.call(this, o); }; }
    if (typeof ZWALK !== 'undefined' && ZWALK.line && !ZWALK._tt176) { ZWALK._tt176 = 1; var l0 = ZWALK.line; ZWALK.line = function () { var r = l0.apply(this, arguments); return typeof r === 'string' ? ZTT176.conv(r).t : r; }; }
    if (typeof showNotif === 'function' && !window._tt176n) { window._tt176n = 1; var n0 = showNotif; window.showNotif = showNotif = function (t, col) { if (typeof t === 'string' && /Oswin|Master|lesson|shield|Hold|Space|Tab\b/.test(t)) { var c = ZTT176.conv(t); t = c.t; ZTT176.glow(c.k); } var a = [].slice.call(arguments); a[0] = t; return n0.apply(this, a); }; } }
};
if (typeof document !== 'undefined') { var _tt176go = function () { ZTT176.wrap(); setInterval(ZTT176.tick, 300); }; if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', _tt176go); else setTimeout(_tt176go, 0); }
