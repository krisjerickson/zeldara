// ── Round 176c · Phone fixes (Kris, Dec 20):
//   1. "the mobile game starts with the old starting screen, until you click on new or returning player, and then pops to the new title screen":
//      on a phone the round-146 painting (ZT146, its own file) arrives after the title's other pictures, and until then the round-144 backdrop
//      stood in. The title now also waits for it (the quiet rune shows meanwhile, as on any slow line), and it is asked for at once.
//   2. "mobile version also lost its full-screen button … i can't go to full-screen mode": the ⛶ beside ☰ had become a painted icon that read as a
//      quill; it is a plain full-screen mark again. An iPhone's browser cannot make a page full screen at all: there the button opens a short card
//      — Share → Add to Home Screen — and the game, opened from that icon, fills the screen (manifest + apple-mobile-web-app tags, round 176c).
//      Opened that way already, the button hides.
//   3. "i'm seeing some old pixel trees instead of painted trees": a phone plays lean (round 176), and the trees' pages were not among those it
//      fetched at the start, so the first chunks were drawn with the stand-ins and never drawn again. The world's own pages (the ones a walk
//      through every realm uses, ZWP.DEF, and the ones this device used before) now come with the start; any other page a chunk asks for is
//      fetched and the chunks are drawn again when it arrives.
var ZMOB176 = {
  standalone: function () { try { return !!(navigator.standalone || (window.matchMedia && (matchMedia('(display-mode: fullscreen)').matches || matchMedia('(display-mode: standalone)').matches))); } catch (e) { return false; } },
  canFS: function () { var el = document.documentElement; return !!(el.requestFullscreen || el.webkitRequestFullscreen) && document.fullscreenEnabled !== false && !/iPhone|iPod/.test(navigator.userAgent || ''); },
  ICON: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" style="display:block;margin:auto"><path d="M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  icons: function () { ['.zpz-mfs', '#fs-btn', '#zpause .zpz-fs'].forEach(function (q) { var b = document.querySelector(q); if (!b || b._m176) return; b._m176 = 1; b.innerHTML = ZMOB176.ICON; b.setAttribute('aria-label', 'Full screen'); b.title = 'Full screen'; b.classList.add('zemo-skip'); });
    if (ZMOB176.standalone()) { var m = document.querySelector('.zpz-mfs'); if (m) m.style.display = 'none'; } },
  card: function () { if (document.getElementById('zmob-fs')) return; var d = document.createElement('div'); d.id = 'zmob-fs';
    d.innerHTML = '<div class="zmf-in"><b>Play full screen</b><p>This phone\'s browser can\'t make a page full screen. Add the game to your Home Screen instead — opened from its icon, it fills the whole screen:</p>'
      + '<ol><li>Tap <b>Share</b> <span class="zmf-i">⬆</span> (in Safari\'s bar)</li><li>Choose <b>Add to Home Screen</b></li><li>Open <b>Zola &amp; Zoldor</b> from your Home Screen</li></ol><p class="zmf-s">On Android: the browser\'s ⋮ menu → <b>Add to Home screen</b> (or <b>Install app</b>).</p><button>Got it</button></div>';
    document.body.appendChild(d); d.querySelector('button').onclick = function (e) { e.stopPropagation(); d.remove(); }; d.onclick = function (e) { if (e.target === d) d.remove(); }; },
  css: function () { if (document.getElementById('zmob-css')) return; var s = document.createElement('style'); s.id = 'zmob-css';
    s.textContent = '#zmob-fs{position:fixed;inset:0;z-index:4000;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:16px}'
      + '#zmob-fs .zmf-in{max-width:360px;background:linear-gradient(180deg,#14202e,#0c141e);border:1px solid rgba(111,227,245,.55);border-radius:14px;padding:16px 18px;color:#dff6ff;font:15px/1.4 system-ui,sans-serif;box-shadow:0 0 24px rgba(111,227,245,.25)}'
      + '#zmob-fs b{color:#ffe27a}#zmob-fs .zmf-in>b{display:block;font-size:18px;margin-bottom:6px}#zmob-fs ol{margin:8px 0 8px 20px;padding:0}#zmob-fs li{margin:3px 0}#zmob-fs .zmf-s{font-size:13px;color:#a9c6d6}'
      + '.zv-hero canvas{object-fit:contain}body.zmz-on .zv-hero{display:flex;align-items:center;justify-content:center}body.zmz-on .zv-hero canvas{width:100%!important;height:auto!important;max-height:100%!important;aspect-ratio:260/300;object-fit:contain}'      /* 5 · Kris: "mobile version when going to inventory has a squished (narrower) image of the hero": the hero keeps its shape (it was held to a 104 px column and stretched to the row's height) */
      + '#zmob-fs .zmf-i{display:inline-block;border:1px solid #9fe8ff;border-radius:4px;padding:0 4px;font-size:12px}#zmob-fs button{margin-top:6px;width:100%;padding:9px;border-radius:9px;border:1px solid rgba(255,226,122,.6);background:#2a2412;color:#ffe9b0;font-size:16px}';
    document.head.appendChild(s); },
  manifest: function () { try { if (!/^\/play\//.test(location.pathname) || document.querySelector('link[rel=manifest]')) return; var l = document.createElement('link'); l.rel = 'manifest'; l.href = 'manifest.webmanifest'; document.head.appendChild(l); } catch (e) {} },
  init: function () { ZMOB176.css(); ZMOB176.manifest();
    if (typeof ZPAUSE !== 'undefined' && ZPAUSE.fullscreen && !ZPAUSE._m176) { ZPAUSE._m176 = 1; var f0 = ZPAUSE.fullscreen; ZPAUSE.fullscreen = function () { if (!ZMOB176.canFS() && !ZMOB176.standalone()) { ZMOB176.card(); return; } return f0.apply(this, arguments); };
      ZPAUSE.fsTip = function () { ZMOB176.card(); }; }
    ZMOB176.icons(); setInterval(ZMOB176.icons, 1500); }
};
if (typeof document !== 'undefined') { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ZMOB176.init); else setTimeout(ZMOB176.init, 0); }
// 1 · the title waits for the round-146 painting too (asked for at once)
(function () { if (typeof ZT144 === 'undefined' || typeof ZT146 === 'undefined') return; var r0 = ZT144.ready;
  ZT144.ready = function () { if (!r0.apply(this, arguments)) return false; if (!ZT146.on || ZT146.ok || ZT144._gaveUp) return true; try { ZT146.load(); } catch (e) {} return false; };
  var kick = function () { try { if (ZT146.on && !ZT146._l && typeof ZCUT !== 'undefined' && ZCUT.painted && ZCUT.painted(ZT144.PICK)) ZT146.load(); } catch (e) {} };
  if (typeof document !== 'undefined') { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', kick); else setTimeout(kick, 0); } })();
// 3 · lean phones: the world's pages with the start; a page a chunk asks for is fetched, and the chunks drawn again when it is in
(function () { if (typeof ZScn === 'undefined') return;
  var n0 = ZScn.need; ZScn.need = function (p) { var fresh = p && !ZScn._req[p] && !ZScn.img[p]; var r = n0.apply(this, arguments);
    if (fresh) { var tries = 0, iv = setInterval(function () { if (!ZScn.img[p] && ++tries < 120) return; clearInterval(iv); if (!ZScn.img[p]) return; ZMOB176._redo = (ZMOB176._redo || 0) + 1; clearTimeout(ZMOB176._rT); ZMOB176._rT = setTimeout(ZMOB176.repaint, 700); }, 250); }
    return r; };
  ZMOB176.repaint = function () { try { if (typeof game === 'undefined') return; var me = game.scene.getScene('World'); if (!me || !me.sys || !me._wr || !me._refreshChunkAt) return;
      ZScn._sc = {}; ZScn._scq = []; ZScn._pat = {}; if (typeof _WPC !== 'undefined') _WPC = {}; if (typeof ZWP !== 'undefined' && ZWP.sendImgs) ZWP.sendImgs();
      var K = []; me._wr.chunks.forEach(function (c, k) { K.push(k); }); K.forEach(function (k) { var q = k.split('_'); me._refreshChunkAt(+q[0] * WCH, +q[1] * WCH); }); ZMOB176._rep = (ZMOB176._rep || 0) + 1; } catch (e) { console.warn('mob176 repaint', e); } };
  if (typeof ZWP !== 'undefined' && ZWP.feed) { var f0 = ZWP.feed; ZWP.feed = function (w, pages, done) { try { if (ZScn.LEAN) (pages || []).forEach(function (p) { if (!ZScn.img[p]) ZScn.need(p); }); } catch (e) {} return f0.apply(this, arguments); }; } })();
// 4 · "when i go to defend the sheep from the wolf, i see no wolf": the wolf was there, but hidden — the world shows a monster only in the
//    realms you have opened (mon.section), and a monster made by a story moment (MX.spawn: the sheep-pen wolves, Asgard's foes) had none,
//    so it was never drawn and never moved. A spawned monster with no realm takes the realm its level is for. And a game saved while a
//    sheep-pen wolf was out (firstWin 2 or 3) brings its wolf back when you are near the pen again (it was lost with the reload, and the
//    errand could not end).
(function () { if (typeof MX === 'undefined' || !MX.spawn) return; var s0 = MX.spawn;
  MX.spawn = function (sc, id, x, y, o) { var m = s0.apply(this, arguments); try { if (m && (m.section === undefined || m.section === null)) m.section = Math.max(1, Math.min(4, (o && o.q) || 1)); } catch (e) {} return m; }; })();
(function () { if (typeof ZFWIN === 'undefined' || typeof setInterval === 'undefined') return;      /* its own timer: ZFWIN.tick runs from a timer that holds the first function */
  setInterval(function () { try { var ws = ZFWIN.ws && ZFWIN.ws(), ps = ws && ws.playerState;
      if (ZFWIN.on && ps && ws.player && ws.sys && ws.sys.isActive() && (ps.firstWin === 2 || ps.firstWin === 3) && !(ZFWIN.W && ZFWIN.W.m && !ZFWIN.W.m.dead)) { var P = ZFWIN.pen(ws);
        if (Math.hypot(ws.player.x - P.x, ws.player.y - P.y) < TILE * 12) { var L = ZFWIN.lambAt(ws, P.x + TILE * 6, P.y + TILE * 3), m = ZFWIN.wolf(ws, L.x + 70, L.y - 10, ps.firstWin === 2 ? 3 : 2);
          if (m) ZFWIN.W = { m: m, hp0: ps.hp, bites: 0, t0: Date.now() }; } } } catch (e) {} }, 1000); })();
// 6 · "the yellow arrow that shows you where to go for your next quest is too small to see and read … remake the arrow as a painted image and
//    improve the visibility of the numbers, and make it slightly bigger and scale to the screen size, including for mobile": the arrows on the
//    little map's rim are sized by how big the little map is SHOWN (on a phone it is shrunk, and the arrows with it): never under 30 screen px
//    long (the side quest's) and a fifth bigger than before on a computer; the paces left sit on a dark round plate in a bigger bold figure.
//    Painted arrows (ui_arrow_side, ui_arrow_saga — paint list r176c.txt) take the drawn ones' place once they are in.
(function () { if (typeof ZJOUR === 'undefined' || !ZJOUR.mark) return; var m0 = ZJOUR.mark;
  ZJOUR.mark = function (ctx, cv, ws, T, kind) { try {
      var r = cv.getBoundingClientRect(), cw = cv.width, ch = cv.height, k = r.width > 0 ? cw / r.width : 1, f = Math.max(1.2, (kind === 'side' ? 30 : 32) * k / 28), C = ZJOUR.COL[kind],
        dx = T.x - ws.player.x, dy = T.y - ws.player.y, d = Math.hypot(dx, dy) / TILE, a = Math.atan2(dy, dx), R = Math.min(cw, ch) * 0.5 - 16 * f, t = Date.now() / 1000;
      if (d < 3) return m0.apply(this, arguments);
      var id = kind === 'side' ? 'ui_arrow_side' : 'ui_arrow_saga', Zs = typeof ZScn !== 'undefined' ? ZScn : null;
      ctx.save(); ctx.translate(cw / 2, ch / 2); ctx.rotate(a); ctx.translate(R, 0);
      if (Zs && Zs.has && Zs.has(id)) { ctx.shadowColor = C.g; ctx.shadowBlur = (5 + 3 * Math.sin(t * 4)) * f; var L = 17 * f;      /* round 177c: the painted arrow at a little over half its first size (Kris: "make the arrow … smaller now") */ ctx.rotate(Math.PI / 2); try { Zs.draw(ctx, id, 0, L * 0.5, L); } catch (e) {} }
      else { ctx.scale(f, f); ctx.fillStyle = C.f; ctx.strokeStyle = C.s; ctx.lineWidth = 3; ctx.shadowColor = C.g; ctx.shadowBlur = 10 + 4 * Math.sin(t * 4);
        if (kind === 'main') { ctx.beginPath(); ctx.moveTo(18, 0); ctx.lineTo(2, -11); ctx.lineTo(-12, 0); ctx.lineTo(2, 11); ctx.closePath(); ctx.stroke(); ctx.fill();
          ctx.shadowBlur = 0; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(10, 0); ctx.moveTo(3, 0); ctx.lineTo(-2, -5); ctx.moveTo(3, 0); ctx.lineTo(-2, 5); ctx.stroke(); }
        else { ctx.beginPath(); ctx.moveTo(16, 0); ctx.lineTo(-10, -12); ctx.lineTo(-4, 0); ctx.lineTo(-10, 12); ctx.closePath(); ctx.stroke(); ctx.fill(); } }
      ctx.restore();
      if (kind === 'side') { var n = Math.round(d), lbl = n >= 1000 ? (Math.round(n / 100) / 10) + 'k' : String(n), tx = cw / 2 + Math.cos(a) * (R - 26 * f), ty = ch / 2 + Math.sin(a) * (R - 26 * f), fs = Math.round(14 * f);
        ctx.save(); ctx.font = '800 ' + fs + 'px "Segoe UI",system-ui,sans-serif'; var w = Math.max(fs * 1.3, ctx.measureText(lbl).width + fs * 0.7);
        ctx.fillStyle = 'rgba(20,12,0,.82)'; ctx.strokeStyle = 'rgba(255,216,74,.9)'; ctx.lineWidth = Math.max(1.5, f * 1.2); ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(tx - w / 2, ty - fs * 0.68, w, fs * 1.36, fs * 0.68); else ctx.rect(tx - w / 2, ty - fs * 0.68, w, fs * 1.36); ctx.fill(); ctx.stroke();
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff1b0'; ctx.fillText(lbl, tx, ty + fs * 0.04); ctx.restore(); }
    } catch (e) { return m0.apply(this, arguments); } }; })();
// 7 · "if you click on the button right on a button, but miss it, your hero shouldn't move to that location. make an area in mobile that doesn't
//    work like this, otherwise you move when you mean to attack or block": on a touch screen a tap within 36 px of any on-screen button (the
//    fight buttons, the small column, the ☰ and ⛶, the little map) — or anywhere inside the block the fight buttons make — is not a walk.
(function () { if (typeof ZCLICK === 'undefined' || !ZCLICK.click) return; var c0 = ZCLICK.click;
  ZMOB176.nearBtn = function (x, y) { try { var PAD = 36, hit = false, box = function (r, p) { return r.width > 0 && x >= r.left - p && x <= r.right + p && y >= r.top - p && y <= r.bottom + p; };
      document.querySelectorAll('#ztouch .zt-b, #ztouch .zt-btns, #ztouch .zt-mini, #zpz-menu, #minimap-hud, #fs-btn').forEach(function (el) { if (hit) return; var st = getComputedStyle(el); if (st.display === 'none' || st.visibility === 'hidden') return; if (box(el.getBoundingClientRect(), el.classList.contains('zt-btns') || el.classList.contains('zt-mini') ? 12 : PAD)) hit = true; });
      return hit; } catch (e) { return false; } };
  ZCLICK.click = function (e) { try { var touch = typeof ZTOUCH !== 'undefined' && ZTOUCH.shown; if (touch && e && e.clientX !== undefined && ZMOB176.nearBtn(e.clientX, e.clientY)) return; } catch (er) {} return c0.apply(this, arguments); }; })();
