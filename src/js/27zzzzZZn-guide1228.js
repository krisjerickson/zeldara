// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZZn-guide1228.js — Dec 28, night: the first lessons in menus, taught by pointing at the very button (Kris):
// ║  1. "oswin says first to runa in the green, so when the quests pops up … this is actually a teaching moment for oswin to tell you how to
// ║     set something as your current quest and talking about it showing up on the map with the yellow arrow and saying how far it is" —
// ║     when his first talk opens the Quests, Oswin points at Elder Runa's "☆ Make current" (it glows gold under an arrow) and waits; once
// ║     you click it he tells you about the yellow arrow on your little map and the distance beside it.
// ║  2. "for your first completed quest, the quest menu should pop-up and show it being completed, and runa should instruct you on how you
// ║     select your next quest" — when Runa's quest is done the Quests open on their own with it ticked off, and Runa points at the next
// ║     "☆ Make current" and waits for your pick.
// ║  3. "update this to '- Quests (Q), then Tome' and we need to have the quests pop-up, and then tome go yellow so you click it before we
// ║     go on to Saga. and then the same thing for showing you have to get to the saga" — your twin's lesson opens the Quests, the Tome tab
// ║     glows until you click it; then the same for "Map & Saga".
// ║  Bible T-R1 (taught by a person, waiting for you to do it), T-R4 (a menu lesson points at the button itself). Switch: ?guide1228=0.
// ═══════════════════════════════════════════════════════════════════════
var ZG28 = { on: !/[?&]guide1228=0/.test(location.search || ''), cur: null,
  ws: function () { try { return game.scene.getScene('World'); } catch (e) { return null; } },
  ps: function () { var w = ZG28.ws(); return w && w.playerState; },
  touch: function () { try { return typeof ZIN !== 'undefined' && ZIN.mode && ZIN.mode() === 'touch'; } catch (e) { return false; } },
  say: function (who, id, L, done) { L = [].concat(L); var i = 0, nx = function () { if (i >= L.length) { if (done) done(); return; } var t = L[i++]; if (typeof ZDLG !== 'undefined' && ZDLG.on) ZDLG.say(who, t, { id: id, icon: '💬', done: nx }); else { showNotif(who + ': ' + t, '#ffe9a8'); nx(); } }; nx(); },
  css: function () { if (document.getElementById('zg28-css')) return; var s = document.createElement('style'); s.id = 'zg28-css';
    s.textContent = '@keyframes zg28p{0%,100%{box-shadow:0 0 0 2px rgba(255,210,90,.95),0 0 10px 3px rgba(255,196,60,.55)}50%{box-shadow:0 0 0 3px rgba(255,236,150,1),0 0 22px 8px rgba(255,200,70,.85)}}' +
      '.zg28-on{animation:zg28p 1s ease-in-out infinite!important;position:relative;z-index:9600!important}#zg28-arrow{position:fixed;z-index:9700;transform:translate(-50%,-100%);pointer-events:none;text-align:center;color:#ffe9a0;font:700 14px "Segoe UI",sans-serif;text-shadow:0 1px 3px #000,0 0 6px #000;animation:zg28a .9s ease-in-out infinite}' +
      '#zg28-arrow span{display:block;padding:3px 9px;border-radius:8px;background:rgba(20,16,8,.9);border:1px solid rgba(255,214,110,.8);white-space:nowrap}#zg28-arrow b{display:block;font-size:20px;line-height:18px;color:#ffd25a}@keyframes zg28a{0%,100%{margin-top:0}50%{margin-top:-6px}}';
    document.head.appendChild(s); },
  /* point at whatever find() returns, with a label, until ok() — then done() */
  point: function (find, label, ok, done) { ZG28.css(); ZG28.stop(); var T = ZG28.cur = { find: find, label: label, ok: ok, done: done, t0: Date.now() };
    T.iv = setInterval(function () { try { if (ZG28.cur !== T) return clearInterval(T.iv); if (T.ok()) { ZG28.stop(); if (T.done) setTimeout(T.done, 150); return; }
        if (Date.now() - T.t0 > 180000) { ZG28.stop(); return; }
        var el = T.find(), a = document.getElementById('zg28-arrow'); document.querySelectorAll('.zg28-on').forEach(function (n) { if (n !== el) n.classList.remove('zg28-on'); });
        if (!el || !el.offsetParent) { if (a) a.style.display = 'none'; return; } el.classList.add('zg28-on');
        if (!a) { a = document.createElement('div'); a.id = 'zg28-arrow'; document.body.appendChild(a); } var txt = typeof T.label === 'function' ? T.label() : T.label;
        if (a._t !== txt) { a._t = txt; a.innerHTML = '<span>' + txt + '</span><b>▼</b>'; } var r = el.getBoundingClientRect(); a.style.display = ''; a.style.left = Math.round(r.left + r.width / 2) + 'px'; a.style.top = Math.round(r.top - 6) + 'px'; } catch (e) {} }, 200); },
  stop: function () { var T = ZG28.cur; if (T && T.iv) clearInterval(T.iv); ZG28.cur = null; document.querySelectorAll('.zg28-on').forEach(function (n) { n.classList.remove('zg28-on'); }); var a = document.getElementById('zg28-arrow'); if (a) a.remove(); },
  questsOpen: function () { var e = document.getElementById('modal-quests'); return !!(e && e.style.display !== 'none' && getComputedStyle(e).display !== 'none'); },
  openQuests: function () { try { if (typeof ZJOUR !== 'undefined' && ZJOUR.render) ZJOUR.render(ZG28.ws()); } catch (e) {} if (!ZG28.questsOpen()) { if (typeof ZPAUSE !== 'undefined' && ZPAUSE.tab && ZPAUSE.tab('saga')) ZPAUSE.go('saga'); else if (typeof toggleModal === 'function') toggleModal('quests'); } },
  trk: function (id) { return document.querySelector('#modal-quests .zj-trk[data-trk="' + id + '"]'); },
  firstFree: function () { var L = [].slice.call(document.querySelectorAll('#modal-quests .zj-trk')).filter(function (b) { return b.offsetParent && !b.classList.contains('on'); }); return L[0] || null; },
  click: function () { return ZG28.touch() ? 'Tap ☆ Make current' : 'Click ☆ Make current'; },

  // 1 · Oswin: the first current quest
  oswin: function () { var ps = ZG28.ps(); if (!ps || ps.g28o) return; ps.g28o = 1; var O = typeof ZOSW_NAME === 'function' ? ZOSW_NAME() : 'Master Oswin';
    ZG28.say(O, 'npc_guild', 'This is your journal of quests. Let\'s start with Elder Runa: press ☆ Make current on her row, and she becomes your current quest.', function () {
      ZG28.point(function () { return ZG28.trk('b:runa') || ZG28.firstFree(); }, ZG28.click, function () { var p = ZG28.ps(); return !!(p && p.tracked); }, function () {
        ZG28.say(O, 'npc_guild', ['Good. Now close the journal and look at your little map: a yellow arrow points the way to your current quest, and the number beside it says how far it is.', 'Follow it to Runa, on the Green. Whenever you want another quest, open Quests (Q) and make that one current instead.']); }); }); },
  // 2 · Runa: the first quest done, the next one picked
  runa: function () { var ps = ZG28.ps(); if (!ps || ps.g28r) return; ps.g28r = 1; ps.tracked = null; ZG28.openQuests();
    setTimeout(function () { ZG28.say('Elder Runa', 'vf_elder', ['There — your first quest, done. See the tick beside my name in your journal?', 'Now choose your next: press ☆ Make current on any quest you like, and the yellow arrow will lead you there.'], function () {
      ZG28.point(function () { return ZG28.firstFree(); }, ZG28.click, function () { var p = ZG28.ps(); return !!(p && p.tracked); }, function () { ZG28.say('Elder Runa', 'vf_elder', 'Well chosen. Follow the arrow — and come back to the stones whenever you need them.'); }); }); }, 450); },
  tab: function (id) { return document.querySelector('#zpause .zpz-t[data-t="' + id + '"]'); },
  shown: function (id) { var e = document.getElementById(id); return !!(e && e.style.display !== 'none' && e.offsetParent !== null); }
};
(function () { if (!ZG28.on) return; setTimeout(function () {
  // 1 · after Oswin's first talk the Quests open (round 1223's door): then his lesson
  setInterval(function () { try { var ps = ZG28.ps(); if (!ps || ZG28.cur) return; if (typeof ZDLG !== 'undefined' && ZDLG.open) return;
      if (!ps.g28o && !ps.tracked && ZG28.questsOpen() && ps.oswin) ZG28.oswin();
      var R = typeof ZB175 !== 'undefined' && ZB175.ready ? ZB175.ready(ps) : null; if (R && R.runa && !ps.g28r && ps.g28o) ZG28.runa(); } catch (e) {} }, 400);
  // 3 · the twin's Tome and Saga, pointed at
  if (typeof ZF170 !== 'undefined' && ZF170.twinTalk) { ZF170.twinTalk = function (ws) { var ps = ws.playerState, S = ZF170.st(ps), O = ZF170.twinName(ps); S.twin = 2;
      ZG28.say(O.name, O.ch, 'Finally! Sit. Two things, and then you can go and get yourself eaten. First, the Tome — open Quests (Q), then the Tome.', function () {
        ZG28.openQuests();
        ZG28.point(function () { return ZG28.tab('tome'); }, ZG28.touch() ? 'Tap the Tome' : 'Click the Tome', function () { return ZG28.shown('modal-tome'); }, function () {
          ZG28.say(O.name, O.ch, ['Every monster you meet, every place, every element and what beats what: the Tome writes itself as you go. If something keeps killing you, read its page.', 'And this is the Saga — "Map & Saga". The story in order, and where you are in it.'], function () {
            ZG28.point(function () { return ZG28.tab('map'); }, ZG28.touch() ? 'Tap Map & Saga' : 'Click Map & Saga', function () { return ZG28.shown('modal-map'); }, function () {
              ZG28.say(O.name, O.ch, ['The gold arrow on your little map follows whatever you make current in your Quests.', 'Now come on — I want to show you the Hall of Deeds. It\'s empty. It won\'t be for long.'], function () { /* Dec 30 (Kris: "zoldor doesn't walk out of the library anymore to show me the hall of deeds"): this talk replaced the one story1223 listened for, so the twin never got up — he gets up and walks out first, as before */ /* Dec 31 (Kris: "zola still didn't walk out with me after telling me to follow her"): the Map & Saga window was still open over the library, which holds the room paused, so the twin's walk out never moved — close the windows first */ try { ['map', 'quests', 'tome'].forEach(function (k) { if (typeof closeModal === 'function') closeModal(k); }); if (typeof ZPAUSE !== 'undefined' && ZPAUSE.resume) ZPAUSE.resume(); var bs = game.scene.getScene('Building'); if (bs && bs.sys.isPaused()) bs.scene.resume(); } catch (e) {} if (typeof ZST1223 !== 'undefined' && ZST1223.twinUp) ZST1223.twinUp(function () { S.hallGo = 1; }); else S.hallGo = 1; }); }); }); }); }); }; }
}, 220); })();
