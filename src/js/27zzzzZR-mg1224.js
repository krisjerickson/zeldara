// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZR-mg1224.js — Dec 24 (Kris on the mine's fire-and-strike: "this is a cool little trial, but we need to make it all have painted
// ║ image equivalents, and create an image of the rock cracking more. look into any other trials like this that are too simple and need
// ║ painted image upgrades").
// ║  The survey (Bible §W1/M1, the book's register): the DOM games drawn with plain boxes and bars — the mine's Fire and strike and the
// ║  Smeltery's clamp and bellows (27zzzzO), the festival's Rune toss and Rune memory (21z3), Brask's rune ring and Sven's tell (27zzzzZN,
// ║  stroked circles), and the fairy trials' targets, orbs, wisps, goals, fires and seedling (12b, circles and rectangles). Their paintings
// ║  are asked in r1224 (5 sheets, 30 pieces: .\tools\sprites\paint.ps1 -List r1224). Until a piece is painted, today's look stays.
// ║   · Every game window: the painted panel (oiled wood in hammered iron), the slate meter with its gold band and teal marker, the
// ║     rune-stone button (pressed when you press).
// ║   · Fire and strike: the rock face cracks with every good strike (whole → hairline → deep glowing cracks → splitting → broken into ore),
// ║     the fire laid against it; a miss shakes it.
// ║   · The Smeltery: the clamp is stacked, turfed and smolders as you press; the bellows open and shut with each press; the heat bar is the
// ║     painted trough of coals, lit up to the heat.
// ║   · Rune toss: the festival board and the thrown rune stone; Rune memory: wooden cards, face down and face up.
// ║   · Brask's ring, the perfect block and the fairy trials' pieces: asked now, wired at intake (they are drawn in the scene, not the window).
// ║ Switch: ?mg1224=0.
// ═══════════════════════════════════════════════════════════════════════
var ZMG1224 = { on: !/[?&]mg1224=0/.test((typeof location !== 'undefined' && location.search) || ''),
  P: function (id) { try { return typeof ZHUD !== 'undefined' && ZHUD.pic ? ZHUD.pic(id) : null; } catch (e) { return null; } },
  bg: function (el, id, size) { var u = ZMG1224.P(id); if (!el || !u) return false; el.style.backgroundImage = 'url("' + u + '")'; el.style.backgroundSize = size || '100% 100%'; el.style.backgroundRepeat = 'no-repeat'; el.style.backgroundColor = 'transparent'; el.style.border = 'none'; return true; },
  img: function (parent, id, cls, css) { var u = ZMG1224.P(id); if (!parent || !u) return null; var im = parent.querySelector('img.' + cls); if (!im) { im = document.createElement('img'); im.className = cls; im.alt = ''; im.style.cssText = css || ''; parent.insertBefore(im, parent.firstChild ? parent.firstChild.nextSibling : null);      /* Dec 27 (R-432): an empty scene has no first child — this threw, and the rock was never drawn */ } if (im.getAttribute('src') !== u) im.src = u; return im; },
  /* the shared kit on any game window */
  kit: function (root, panelSel, trackSel, bandSel, markSel, btnSel) { var p = root.querySelector(panelSel);
    /* Dec 27 (R-430): the panel stretched as one picture, so its frame grew with the window and the words sat on the iron and the gold. In nine
       pieces the corners keep their size, the sides and the wood stretch, and the words keep to the wood. */
    var pu = p && ZMG1224.P('mg_panel'); if (pu) { p.style.boxSizing = 'border-box'; p.style.width = 'min(620px,96vw)'; p.style.maxHeight = '96vh'; p.style.background = 'none'; p.style.borderRadius = '0'; p.style.boxShadow = 'none'; p.style.border = '50px solid transparent';
      p.style.borderImage = 'url("' + pu + '") 35% 23% 35% 23% fill / 78px / 0 stretch'; p.style.padding = '8px 26px 10px'; }
    root.querySelectorAll(trackSel).forEach(function (t) { if (ZMG1224.bg(t, 'mg_track')) { t.style.height = '34px'; t.style.overflow = 'visible'; } });
    root.querySelectorAll(bandSel).forEach(function (b) { ZMG1224.bg(b, 'mg_band'); });
    root.querySelectorAll(markSel).forEach(function (m) { if (ZMG1224.bg(m, 'mg_marker', 'contain')) { m.style.width = '18px'; m.style.marginLeft = '-9px'; m.style.top = '-8px'; m.style.bottom = '-8px'; m.style.backgroundPosition = 'center'; } });
    root.querySelectorAll(btnSel).forEach(function (b) { if (ZMG1224.bg(b, 'mg_button')) { b.style.minWidth = '170px'; b.style.padding = '12px 30px'; b.style.whiteSpace = 'nowrap'; b.style.flexShrink = '0'; b.style.fontSize = '15px'; b.style.color = '#fff6d6'; b.style.textShadow = '0 1px 2px #000';
      var dn = function () { ZMG1224.bg(b, 'mg_button_down'); setTimeout(function () { ZMG1224.bg(b, 'mg_button'); }, 140); }; b.addEventListener('mousedown', dn); b._mgDn = dn; } }); },
  press: function (root) { root.querySelectorAll('button').forEach(function (b) { if (b._mgDn) b._mgDn(); }); },
  /* the mine's games (ZMINE.box makes #zmine) */
  mine: function () { var o = document.getElementById('zmine'); if (!o || o._mg) return; o._mg = 1;
    ZMG1224.kit(o, '.zm-p', '.zm-bar, .zm-heat', '.zm-bar b, .zm-heat b', '.zm-bar i', 'button:not(.zf-k):not(.zf-b)');      /* Dec 27 (R-431): not the vein stones or the roof beams — as 170 px rune-stone buttons they ran off the window */
    var t = (o.querySelector('.zm-t') || {}).textContent || '', p = o.querySelector('.zm-p');
    if (/Fire and strike/.test(t)) { var wrap = document.createElement('div'); wrap.className = 'mg-scene'; wrap.style.cssText = 'position:relative;height:150px;margin:4px 0 2px;display:flex;justify-content:center;align-items:flex-end'; var x = o.querySelector('.zm-x'); x.parentNode.insertBefore(wrap, x.nextSibling);
      o._mgRock = wrap; ZMG1224.rockDraw(o, 0); }
    if (/The Smeltery/.test(t)) { var w2 = document.createElement('div'); w2.className = 'mg-scene'; w2.style.cssText = 'position:relative;height:130px;margin:4px 0 2px;display:flex;justify-content:center;align-items:flex-end;gap:14px'; var x2 = o.querySelector('.zm-x'); x2.parentNode.insertBefore(w2, x2.nextSibling); o._mgSmelt = w2;
      var h = o.querySelector('.zm-heat'); if (h && ZMG1224.bg(h, 'mg_heat')) { h.style.height = '40px'; h.style.filter = 'brightness(.35) saturate(.6)'; o._mgHeat = h; } }
    o._mgIv = setInterval(function () { if (!o.isConnected) { clearInterval(o._mgIv); return; } ZMG1224.mineTick(o); }, 120); },
  rockDraw: function (o, n, shake) { var w = o._mgRock; if (!w) return; var ok = !!ZMG1224.P('mg_rock_0'); if (!ok) return;
    var fire = ZMG1224.img(w, 'mg_fireset', 'mg-fire', 'position:absolute;bottom:0;left:50%;transform:translateX(-118%);height:70px;'); var r = w.querySelector('img.mg-rock');
    if (!r) { r = document.createElement('img'); r.className = 'mg-rock'; r.alt = ''; r.style.cssText = 'height:150px;transition:transform .08s'; w.appendChild(r); }
    var u = ZMG1224.P('mg_rock_' + Math.max(0, Math.min(4, n))) || ZMG1224.P('mg_rock_0'); if (r.getAttribute('src') !== u) r.src = u;
    if (shake) { r.style.transform = 'translateX(-4px)'; setTimeout(function () { r.style.transform = 'translateX(4px)'; }, 70); setTimeout(function () { r.style.transform = ''; }, 140); } },
  mineTick: function (o) { var st = (o.querySelector('.zm-st') || {}).textContent || '', x = (o.querySelector('.zm-x') || {}).textContent || '';
    if (o._mgRock && !o._mgRock.querySelector('img.mg-rock')) ZMG1224.rockDraw(o, Math.max(0, o._mgN || 0));
    if (o._mgRock) { var m = /strikes (\d+) \/ 4/.exec(st), n = m ? +m[1] : 0; if (/A load of ore in the cart/.test(x) && n === 0) n = 4; var miss = /only rings/.test(x) && o._mgLastX !== x; if (n !== o._mgN || miss) { ZMG1224.rockDraw(o, n, miss); o._mgN = n; } o._mgLastX = x; }
    if (o._mgSmelt) { var w = o._mgSmelt, c = /The clamp: (\d+) \/ 5/.exec(st);
      if (c) { var k = +c[1], id = k >= 4 ? 'mg_clamp_2' : k >= 2 ? 'mg_clamp_1' : 'mg_clamp_0'; var im = w.querySelector('img.mg-clamp'); if (ZMG1224.P(id)) { if (!im) { im = document.createElement('img'); im.className = 'mg-clamp'; im.style.height = '120px'; w.appendChild(im); } im.src = ZMG1224.P(id); } }
      else { var cl = w.querySelector('img.mg-clamp'); if (cl) cl.style.height = '80px'; var b = w.querySelector('img.mg-bel'); if (!b && ZMG1224.P('mg_bellows')) { b = document.createElement('img'); b.className = 'mg-bel'; b.style.height = '110px'; w.appendChild(b); b.src = ZMG1224.P('mg_bellows'); } }
      var hb = o.querySelector('.zm-heat i'); if (o._mgHeat && hb) { hb.style.background = 'transparent'; var f = parseFloat(hb.style.width) || 0; o._mgHeat.style.filter = 'brightness(' + (0.35 + f / 100 * 0.9).toFixed(2) + ') saturate(' + (0.6 + f / 250).toFixed(2) + ')'; } } },
  bellowsPress: function () { var o = document.getElementById('zmine'), b = o && o.querySelector('img.mg-bel'); if (!b || !ZMG1224.P('mg_bellows_in')) return; b.src = ZMG1224.P('mg_bellows_in'); clearTimeout(b._t); b._t = setTimeout(function () { b.src = ZMG1224.P('mg_bellows'); }, 180); },
  /* the festival games (Z2.overlay makes #zfest-ui) */
  fest: function () { var d = document.getElementById('zfest-ui'); if (!d || d._mg) return; d._mg = 1;
    ZMG1224.kit(d, '.zf-box', '.zf-bar-none', '.zf-none', '.zf-none', '.zf-x');
    var bar = d.querySelector('.zf-bar'); if (bar && ZMG1224.bg(bar, 'mg_toss_board')) { bar.style.height = '64px'; var mk = d.querySelector('.zf-mk'), u = ZMG1224.P('mg_toss_stone'); if (mk && u) { mk.style.backgroundImage = 'url("' + u + '")'; mk.style.backgroundSize = 'contain'; mk.style.backgroundRepeat = 'no-repeat'; mk.style.width = '44px'; mk.style.height = '44px'; mk.style.top = '10px'; mk.style.textAlign = 'center'; mk.style.fontSize = '20px'; mk.style.lineHeight = '44px'; } }
    var cb = ZMG1224.P('mg_card_back'), cf = ZMG1224.P('mg_card_face');
    if (cb && cf) d.querySelectorAll('.zf-mem button').forEach(function (b) { b.style.border = 'none'; b.style.backgroundColor = 'transparent'; b.style.backgroundSize = '100% 100%'; b.style.aspectRatio = '3 / 4'; b._mgS = function () { var up = b.classList.contains('up') || b.classList.contains('ok'); b.style.backgroundImage = 'url("' + (up ? cf : cb) + '")'; b.style.color = '#2a1a08'; }; b._mgS(); });
    d._mgIv = setInterval(function () { if (!d.isConnected) { clearInterval(d._mgIv); return; } d.querySelectorAll('.zf-mem button').forEach(function (b) { if (b._mgS) b._mgS(); }); }, 120); }
};
(function () {
  if (!ZMG1224.on || typeof document === 'undefined') return;
  setInterval(function () { try { ZMG1224.mine(); ZMG1224.fest(); } catch (e) {} }, 150);
  document.addEventListener('keydown', function (e) { if (e.code !== 'Space' && e.key !== ' ') return; try { var o = document.getElementById('zmine') || document.getElementById('zfest-ui'); if (o) { ZMG1224.press(o); ZMG1224.bellowsPress(); } } catch (er) {} }, true);
  document.addEventListener('mousedown', function (e) { try { if (e.target && e.target.closest && e.target.closest('#zmine button')) ZMG1224.bellowsPress(); } catch (er) {} }, true);
})();
