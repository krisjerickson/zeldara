// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZZp-play0101.js — Jan 1, Kris's live notes on the first minutes (Zoldor, web build):
// ║  1. "when NPCs are talking to you, they need to be in their resting position in the actual world. right now the shepard keeps walking near
// ║     you when talking to you after defeating the wolf". Cause: a villager's strip only changes when his own walk sets a new frame
// ║     (ZD28.npcSet, where Dec 31's item 61 turns walking into resting); the talk box pauses the world, so the last walking strip played on
// ║     through the whole talk. Now the strip loop itself (ZD28.npcDraw, every frame) checks: while a talk box is open, or once he has stood
// ║     still a fifth of a second, a walking villager plays his standing clip — the one speaking plays his talking clip, facing you.
// ║  2. "when master oswin first tells you about the quests, elder runa's quest should already be selected for you … have it glowing yellow and
// ║     then you click it". The lesson looked for her button by an id it no longer has and fell back to the first free button in the page —
// ║     the Saga's. Now it finds her row by its name, and her whole row glows with the button.
// ║  3. "the 'click to make current' should be your next side quest after doing runa's first quest, not one of the saga quests". Runa's
// ║     lesson points at the first side quest not yet done (the Side quests column), never the Saga's.
// ║  4. "it should say quarter 1, not quarter 2 for the mage tower, and let's show the first 4 quests for the first 4 quarters". The sigil
// ║     quarters are numbered in the order you win them: 1 a mage tower, 2 the side site, 3 the familiar isle (the wave quarter), 4 the boss
// ║     dungeon's guardian; the Saga lists the four in that order, all four shown (27zzzj-sigil166's Tome card matches).
// ║ Off: ?play0101=0.
// ═══════════════════════════════════════════════════════════════════════
var ZP01 = { on: typeof location === 'undefined' || !/[?&]play0101=0/.test(location.search), spk: null, rested: 0,
  MOVE: /^(move|walk|run)$/, Q: { '2': 1, '3': 2, '4': 3, '1': 4 } };

// ── 1 · talking and standing villagers rest (the strip loop) ──
(function () { if (!ZP01.on) return; setTimeout(function () {
  if (typeof ZDLG !== 'undefined' && ZDLG.say && !ZDLG.say._p01) { var s0 = ZDLG.say; ZDLG.say = function (name, text, opt) { try { var ch = opt && opt.id;
      if (!ch && typeof ZR145C !== 'undefined') { var F = ZR145C.byName(name); ch = F && F.ch; } if (!ch && typeof ZOSW_NAME === 'function' && name === ZOSW_NAME()) ch = 'npc_guild'; ZP01.spk = ch || null; } catch (e) {}
      return s0.apply(this, arguments); }; ZDLG.say._p01 = 1; }
  if (typeof ZD28 === 'undefined' || !ZD28.npcDraw) return; var d0 = ZD28.npcDraw;
  ZD28.npcDraw = function (N) { try { var img = N && N.img; if (img && img.scene && N.anim && ZP01.MOVE.test(N.anim) && typeof ZGEM !== 'undefined' && ZGEM.idx) {
        var now = Date.now(), wx = img.x + (img.parentContainer ? img.parentContainer.x : 0), wy = img.y + (img.parentContainer ? img.parentContainer.y : 0);
        if (N._px === undefined || Math.abs(wx - N._px) > 0.6 || Math.abs(wy - N._py) > 0.6) { N._px = wx; N._py = wy; N._pt = now; }
        var talking = typeof ZDLG !== 'undefined' && ZDLG.open, still = now - (N._pt || now) > 200;
        if (talking || still) { var I = ZGEM.idx[N.ch] || {}, a2 = talking && N.ch === ZP01.spk && I.talk_f ? 'talk' : 'idle', fc = N.mv ? N.mv.slice(-1) : 'f', mv = I[a2 + '_' + fc] ? a2 + '_' + fc : a2 + '_f';
          if (I[mv]) { N.mv = mv; N.anim = a2; N.t0 = now; ZP01.rested++; } } } } catch (e) {} return d0.apply(this, arguments); }; }, 700); })();

// ── 2, 3 · the quest lessons point at the right rows ──
ZP01.sideBtns = function () { return [].slice.call(document.querySelectorAll('.zj-trk')).filter(function (b) { if (!b.offsetParent || b.classList.contains('on')) return false;
    var col = b.closest('.zj-col'), h = col && col.querySelector('h3'); return !!(h && /side quests/i.test(h.textContent)); }); };
ZP01.rowOf = function (b) { var r = b; for (var i = 0; i < 4 && r && r.parentElement; i++) { r = r.parentElement; if (r.textContent.length > 20 && r.querySelectorAll('.zj-trk').length === 1 && !r.classList.contains('zj-col')) break; } return r; };
ZP01.runaBtn = function () { var L = [].slice.call(document.querySelectorAll('.zj-trk')).filter(function (b) { return b.offsetParent; }); for (var i = 0; i < L.length; i++) { var r = ZP01.rowOf(L[i]); if (r && /Elder Runa/.test(r.textContent)) return L[i]; } return null; };
(function () { if (!ZP01.on || typeof document === 'undefined') return; setTimeout(function () { if (typeof ZG28 === 'undefined') return;
  var css = document.createElement('style'); css.textContent = '.zp01-row{border-radius:10px;animation:zp01r 1s ease-in-out infinite}@keyframes zp01r{0%,100%{background:rgba(255,206,80,.10);box-shadow:inset 0 0 0 2px rgba(255,206,80,.55)}50%{background:rgba(255,214,100,.24);box-shadow:inset 0 0 0 2px rgba(255,226,130,.95),0 0 14px rgba(255,200,70,.45)}}'; document.head.appendChild(css);
  var tr0 = ZG28.trk; ZG28.trk = function (id) { if (/runa/.test(String(id))) { var b = ZP01.runaBtn(); if (b) return b; } return tr0.apply(this, arguments); };
  ZG28.firstFree = function () { return ZP01.sideBtns()[0] || null; };      /* the next side quest, never the Saga's */
  /* the row glows with its button while the lesson points at it */
  setInterval(function () { try { var on = document.querySelector('.zj-trk.zg28-on'), want = on ? ZP01.rowOf(on) : null;
      document.querySelectorAll('.zp01-row').forEach(function (r) { if (r !== want) r.classList.remove('zp01-row'); }); if (want) want.classList.add('zp01-row'); } catch (e) {} }, 200); }, 800); })();

// ── 4 · the sigil quarters numbered in the order you win them, all four shown ──
(function () { if (!ZP01.on) return; setTimeout(function () { if (typeof ZJOUR === 'undefined' || !ZJOUR.steps || ZJOUR.steps._p01) return; var st0 = ZJOUR.steps;
  ZJOUR.steps = function (ws) { var out = st0.apply(this, arguments); try { var i = out.findIndex(function (s) { return /^sig\d_[1-4]$/.test(s.id || ''); }); if (i < 0) return out;
      var fix = function (s) { var k = s.id.slice(-1), q = ZP01.Q[k], rest = String(s.t).replace(/^[^:]*:\s*/, ''); if (!s._p01t) { s.t = 'Quarter ' + q + (k === '4' ? ', the wave quarter' : '') + ': ' + rest; s._p01t = 1; } s._q = q; return s; };
      var res = [], j = 0; while (j < out.length) { var s = out[j]; if (!/^sig\d_[1-4]$/.test(s.id || '')) { res.push(s); j++; continue; } var r = s.id.slice(3, 4), blk = [];
        while (j < out.length && new RegExp('^sig' + r + '_[1-4]$').test(out[j].id || '')) { blk.push(fix(out[j])); j++; } blk.sort(function (a, b) { return a._q - b._q; }); res = res.concat(blk); }
      var cur = res.findIndex(function (x) { return !x.done; }), curSig = cur >= 0 && /^sig/.test(res[cur].id || '');
      res.forEach(function (x, k) { x.n = k + 1; x.cur = k === cur; x.state = x.done ? 'done' : k === cur ? 'cur' : (cur >= 0 && k <= cur + (curSig ? 3 : 2) ? 'next' : 'later'); });
      return res; } catch (e) { return out; } }; ZJOUR.steps._p01 = 1; }, 900); })();

// ── 5 · the twin's lesson never strands (Kris: "zola still doesn't walk outside the library once telling you things … zola didn't tell me to go
//    to the deed hall this time and doesn't lead me there … but she magically shows up in the deed hall. need to fix for continuity") ──
//    The lesson's steps wait for a click on what they point at; a step whose target never showed (or a click elsewhere) waited 3 minutes and
//    then ended the lesson silently — no "come on, the Hall of Deeds", no walk out, yet the hall had her standing in it. Now a step that
//    cannot be done moves on by itself (after 25 s, or 6 s with nothing to point at), and if you leave the library before she is out, she
//    follows you out and leads you to the hall from its door.
(function () { if (!ZP01.on || typeof document === 'undefined') return; setTimeout(function () { if (typeof ZG28 === 'undefined' || !ZG28.point) return;
  var p0 = ZG28.point; ZG28.point = function (find, label, ok, done) { var r = p0.apply(this, arguments), T = ZG28.cur; if (!T) return r; var seen = Date.now(), t0 = Date.now();
    var iv = setInterval(function () { if (ZG28.cur !== T) return clearInterval(iv); var el = null; try { el = T.find(); } catch (e) {} if (el && el.offsetParent) seen = Date.now();
      if (Date.now() - seen > 6000 || Date.now() - t0 > 25000) { clearInterval(iv); ZP01.skipped = (ZP01.skipped || 0) + 1; ZG28.stop(); if (T.done) setTimeout(T.done, 150); } }, 500); return r; };
  if (typeof BuildingScene !== 'undefined') { var B = BuildingScene.prototype, ex0 = B._exitBuilding;
    B._exitBuilding = function () { try { var ws = this.worldScene, ps = ws && ws.playerState, S = ps && typeof ZF170 !== 'undefined' ? ZF170.st(ps) : null;
        if (this.building && this.building.type === 'library' && S && (S.twin || 0) >= 2 && !(S.hallGo >= 1)) { ZG28.stop(); S.hallGo = 1; ZP01.twinFollow = 1; } } catch (e) {} return ex0.apply(this, arguments); }; } }, 900); })();

// ── 6 · every Tome picture fits its box (Kris: "places in the tome also sometimes needs updating to fit inside each individual box … and trophies.
//    check the entire tome and update as needed"). Bible T-R1; tests/test_tome0101.py checks every tab. ──
(function () { if (!ZP01.on || typeof document === 'undefined') return; var s = document.createElement('style');
  s.textContent = '.tome-card{overflow:hidden}.tome-card .tome-ic{display:flex;align-items:center;justify-content:center;width:100%;height:3.4em;min-height:3.4em;max-height:3.4em;overflow:hidden;flex:0 0 auto}' +
    '.tome-card .tome-ic img,.tome-card .tome-ic canvas,.tome-card .tome-ic svg,.tome-card .tome-ic span{max-width:100%!important;max-height:3.3em!important;width:auto!important;height:auto!important;object-fit:contain}' +
    '.tome-card>canvas.tome-spr{width:3.4em!important;height:3.4em!important;flex:0 0 auto}';
  (document.head || document.documentElement).appendChild(s); })();

// ── 7 · never two of anyone (Kris: "when tob walks you to the stable, he duplicates himself! … make a bible verse to never have duplicated NPCs and
//    check during playtesting"). A villager who leaves his place for a walk (Tob to the stables, and any later lead made the same way) is drawn
//    as a second figure; his standing figure, its name and its Tab stayed where they were. While the walker is out, the one who stays is
//    hidden and cannot be talked to; he comes back the moment the walker goes. ZP01.hideTwins(ws, ch, walker) serves any such walk. Bible D-R9. ──
ZP01.hideTwins = function (ws, ch, keep) { var H = []; try { var nm = typeof CHAR_BY_ID !== 'undefined' && CHAR_BY_ID[ch] ? CHAR_BY_ID[ch].name : null;
    ws.children.list.forEach(function (o) { if (o === keep || !o.visible) return; var c = o._ch && o._ch.id; var txt = o.text || (o.node && o.node.textContent) || '';
      if (c === ch || (nm && txt && txt.indexOf(nm) >= 0 && o !== (keep && keep._p01tag))) { o.setVisible(false); H.push({ o: o }); } });
    (ws._villageNPCs || []).forEach(function (n) { if (n && n.id === ch && !n._p01away) { n._p01away = [n.x, n.y]; n.x = -1e6; n.y = -1e6; H.push({ n: n }); } }); } catch (e) {}
  return function () { H.forEach(function (h) { try { if (h.o && h.o.scene) h.o.setVisible(true); if (h.n && h.n._p01away) { h.n.x = h.n._p01away[0]; h.n.y = h.n._p01away[1]; h.n._p01away = null; } } catch (e) {} }); }; };
(function () { if (!ZP01.on) return; setTimeout(function () { if (typeof ZTOB === 'undefined' || !ZTOB.start) return; var s0 = ZTOB.start;
  ZTOB.start = function (ws) { var r = s0.apply(this, arguments); try { var O = ZTOB.T; if (O && O.im && !O._p01) { O._p01 = 1; O.im._p01tag = O.tag; var back = ZP01.hideTwins(ws, 'vf_farmer', O.im); ZP01.tobHidden = 1;
        O.im.once('destroy', back); ws.events.once('shutdown', back); } } catch (e) {} return r; }; }, 900); })();

// ── 8 · Tob's thanks and Hana's horse are said INSIDE the stables (Kris: "all this dialogue with tob and the stablemaster needs to only happen once
//    you've entered the stables, not out side like it is doing now"). At the stables door Tob steps in ahead of you (he fades into the doorway);
//    when you walk in, he is standing beside Hana, and the two of them speak there: his thanks, her horse, then her talk about where a horse may go. ──
(function () { if (!ZP01.on) return; setTimeout(function () { if (typeof ZTOB === 'undefined' || !ZTOB.end || typeof BuildingScene === 'undefined') return; var e0 = ZTOB.end;
  ZTOB.end = function (ws) { var O = ZTOB.T, ps = ws && ws.playerState; if (!O || !ps) return e0.apply(this, arguments); ZTOB.T = null; ps.tobIn = 1;
    try { ws.tweens.add({ targets: [O.im].concat(O.tag ? [O.tag] : []), alpha: 0, y: '-=6', duration: 450, onComplete: function () { try { O.im.destroy(); if (O.tag) O.tag.destroy(); } catch (e) {} } }); } catch (e) { try { O.im.destroy(); } catch (x) {} }
    if (typeof showNotif === 'function') showNotif('Tob steps into the stables — follow him in', '#ffe9a8'); };
  var B = BuildingScene.prototype, c0 = B.create;
  B.create = function () { var r = c0.apply(this, arguments); try { var sc = this, ws = sc.worldScene, ps = ws && ws.playerState;
      if (sc.building && sc.building.type === 'stables' && ps && ps.tobIn === 1 && (ps.ownedMounts || []).indexOf('horse') < 0) { ps.tobIn = 2;
        var N = sc._imap && sc._imap.npc, tob = null;
        try { if (N && typeof ZAtlas !== 'undefined') { tob = sc.add.image(N.x - 46, N.y + 4, '__WHITE').setOrigin(0.5, 1); if (!ZAtlas.set(tob, 'vf_farmer', 'idle', 'f', 0)) { tob.destroy(); tob = null; } else { tob.setScale(ZAtlas.heroK()); tob.setDepth(tob.y); } } } catch (e) { tob = null; }
        var say = function (n, id, t, done) { if (typeof ZDLG !== 'undefined' && ZDLG.on) ZDLG.say(n, t, { id: id, done: done }); else { showNotif(n + ': ' + t, '#ffe9a8'); if (done) done(); } };
        setTimeout(function () { say('Tob the Farmer', 'vf_farmer', 'Hana! These two saved Sigurd and Gudrun from the crows. That squares the carrots, I reckon.', function () {
          say('Hana the Stable Master', 'npc_stables', 'Saved the scarecrows, did you? Then Tob\'s carrots buy you this — she\'s yours, no gold asked.', function () { ZTOB.give(ws);
            if (tob) setTimeout(function () { try { sc.tweens.add({ targets: tob, alpha: 0, duration: 500, onComplete: function () { tob.destroy(); } }); } catch (e) {} }, 2500); }); }); }, 700); } } catch (e) {} return r; }; }, 950); })();

// ── 9 · no raised stone or rune mine outlives its fight (Kris: "this pixel waystone is still here and needs to be removed! 3rd time i've asked").
//    It is a camp guard's "raised stone" (MX.wall, painted fx_wall_stone, grey with a green rune) and its rune mines (fx_trap_*, the green
//    flag-like eye): the Overturned Merchant Cart's guards kept raising them whenever they stirred, and Dec 28's timer (item 15) only aged the
//    list while a fight ran. Now, every half second, any wall or mine with no monster fighting you within 7 tiles is taken away at once —
//    its drawing, its painted cover and its blocking rectangle — and none is ever raised while no one is fighting you. ──
ZP01.fxClear = function (ws) { var F = ws._mxFx; if (!F || !ws.player) return 0; var P = ws.player, n = 0;
  var fighting = function (x, y) { var L = ws.worldMonsters || ws.monsters || []; for (var i = 0; i < L.length; i++) { var m = L[i]; if (!m || m.dead) continue; var mm = m._m || {}; if (!(mm.aggro || m.aggro)) continue;
      if (Math.hypot((m.x || 0) - x, (m.y || 0) - y) < TILE * 7 && Math.hypot((m.x || 0) - P.x, (m.y || 0) - P.y) < TILE * 12) return true; } return false; };
  ['walls', 'traps'].forEach(function (k) { F[k] = (F[k] || []).filter(function (w) { if (!w || !w.g || !w.g.scene) return false; var x = w.x !== undefined ? w.x : w.g.x, y = w.y !== undefined ? w.y : w.g.y;
      if (fighting(x, y)) return true; try { w.g.destroy(); if (w.r && w.r.destroy) w.r.destroy(); } catch (e) {} n++; return false; }); });
  ws.children.list.slice().forEach(function (o) { try { if (o.type === 'Image' && o.texture && /^zfx_fx_(wall_stone|trap_)/.test(o.texture.key) && !fighting(o.x, o.y)) { o.destroy(); n++; } } catch (e) {} });
  ZP01.fxGone = (ZP01.fxGone || 0) + n; return n; };
(function () { if (!ZP01.on) return; setTimeout(function () { if (typeof WorldScene === 'undefined') return; var u0 = WorldScene.prototype.update;
  WorldScene.prototype.update = function (t, dt) { var r = u0 ? u0.apply(this, arguments) : undefined; try { this._p01fx = (this._p01fx || 0) + (dt || 16); if (this._p01fx > 500) { this._p01fx = 0; ZP01.fxClear(this); } } catch (e) {} return r; }; }, 950); })();

// ── 10 · every village building sized by its door (Kris: "blacksmith building is now too small compared to these other 2. let's do a full
//    analysis on all village building sizes … to make sure we get all of these right"; "fishing hut definitely needs to be larger, resized to
//    have a door size similar to other buildings"). Measured Jan 1 (each painting at its game size beside a 64 px hero; sheet in the Lab):
//    door heights tavern 40, shop 34, house 43, forge 29, guild 53 (after ×1.3), stables 37 (wide barn doors), armory 43, clothing 40,
//    jeweler 55, apothecary 61, bakery 46, library 58 (after ×1.12), hall 46 over its steps, Nell's hut 34. The rule (Bible D-R10): every
//    door ≈ 52 px (0.8 of a person); the change per building held within 0.85–1.45 so no plot is overrun. ZDOOR66.K is read by _vbPicW. ──
(function () { if (!ZP01.on || typeof ZDOOR66 === 'undefined' || !ZDOOR66.on) return;
  Object.assign(ZDOOR66.K, { tavern: 1.3, shop: 1.4, house: 1.2, forge: 1.45, stables: 1.15, armory: 1.2, clothing: 1.3, jeweler: 0.95, apothecary: 0.85, merchant: 1.13, guild: 1.3, library: 1.12 });
  ZDOOR66.ID = { vb_fishing_hut: 1.4 };
  if (typeof _vbPicW === 'function' && typeof _vbPaintedId === 'function') { var w0 = _vbPicW; _vbPicW = function (Zs, o, w) { var v = w0.apply(this, arguments); try { if (o && !o.core) { var id = _vbPaintedId(Zs, o, w), k = id && ZDOOR66.ID[id]; if (k) v *= k; } } catch (e) {} return v; }; } })();

// ── 11. Kris (Jan 1): "while paused, the npcs are still moving — use the still sprite during pauses, or just pause whatever animation is
//    going". The villagers' painted strips are drawn by their own frame loop (ZD28.npcLoop, on requestAnimationFrame), which went on
//    while the game was paused. Now, while the game is paused (isGamePaused: the pause panel, a menu, the map…), every strip holds the
//    frame it was on. The one exception is a talk box: the people in a conversation keep their idle/talk clips. ──
(function () { if (!ZP01.on || typeof ZD28 === 'undefined' || !ZD28.npcDraw) return;
  var d0 = ZD28.npcDraw;
  ZP01.frozen = 0;
  ZD28.npcDraw = function (N) { try { if (typeof isGamePaused === 'function' && isGamePaused() && !(typeof ZDLG !== 'undefined' && ZDLG.open)) { ZP01.frozen++; return; } } catch (e) {} return d0.apply(this, arguments); };
})();

// ── 12. Kris (Jan 1): "there is a lantern that moves with the night guard now and moves around awkwardly while he moves. this needs to be
//    removed". The round-163 iron lantern (a separate picture pinned to his hand) and the bright dot over it go; the soft pool of light
//    on the ground stays. His clips are being remade with a spear in one hand and a lantern in the other (request vf_guard in r0101b). ──
(function () { if (!ZP01.on || typeof ZW162 === 'undefined' || !ZW162.start) return;
  var s0 = ZW162.start;
  ZW162.start = function (ws) { var Q = s0.apply(this, arguments); try { if (Q && !Q._p01) { Q._p01 = 1; if (Q.lant) { Q.lant.destroy(); Q.lant = null; }
        if (Q.glow) { Q.glow.setAlpha(0); Q.glow.setVisible = function () { return this; }; Q.glow.visible = false; } } } catch (e) {} return Q; };
})();

// ── 13. The Crypt of Echoes (Kris, Jan 1):
//    a) "after you have done the first library and deed hall things with her, have her wait outside of crypt of echoes and tell you to check
//       it out. then when you go inside, she is there and tells you about it. same but inverse when playing the other twin." — leaving the
//       Hall of Deeds the first time, the twin says where the crypt is and walks there (round the buildings, ZWALK.route), waits at its door
//       and, when you come, says "go on in"; inside she stands by the stair and tells you what the crypt is.
//    b) "recommend only having the difficulty you already defeated ... as the only option. but then additional options if you beat it for
//       other difficulties" (the crypt only; the sites keep all four): an echo is faced at a difficulty you beat that guardian at (ps.glory
//       keeps them per site); one such difficulty → that one; more → one button each. Until now every echo played at Wayfarer.
//    c) "braziers in crypt should be burning": the stair braziers (and the back row's, in the last chamber) burn with the feast hall's
//       moving flames, fitted to the painted flames of each chamber's picture (measured: the flame pixels' box in crypt_room_0–4). ──
ZP01.CRF = { crypt_room_0: [[566, 773, 57, 57], [908, 771, 57, 55]],
  crypt_room_1: [[576, 755, 66, 88], [896, 754, 66, 89]],
  crypt_room_2: [[580, 815, 54, 74], [902, 817, 55, 72], [370, 735, 43, 42], [1121, 731, 48, 46]],
  crypt_room_3: [[568, 755, 62, 76], [900, 752, 62, 78]],
  crypt_room_4: [[609, 738, 51, 70], [875, 740, 51, 69], [130, 632, 36, 49], [298, 635, 35, 42], [460, 634, 35, 43], [1041, 634, 35, 44], [1205, 636, 35, 42], [1369, 633, 36, 48]] };
/* the feast hall's flame (ZFIRE1228's parts) on a flame painted into a picture: box = the painted flame's x, y, w, h in scene pixels */
ZP01.flameBox = function (sc, B, depth) { if (typeof ZFIRE153 === 'undefined' || typeof ZFIRE1228 === 'undefined') return null; ZFIRE153.tex(sc);
  var w = B[2] * 0.95, fh = B[3], cx = B[0] + B[2] / 2, rim = B[1] + B[3] * 0.96, d0 = depth !== undefined ? depth : rim, ph = (ZFIRE1228.N++ * 2.399) % 6.28, L = [];
  var src = sc.add.rectangle(cx, rim, 1, 1, 0x000000, 0).setDepth(-20);
  var cup = sc.add.image(cx, rim - 1, 'f153_cup').setOrigin(0.5, 0).setBlendMode(Phaser.BlendModes.ADD).setDepth(d0 + 0.00001).setDisplaySize(w, w * 0.31); L.push({ o: cup, k: 'c', a: 0.5, ph: ph });
  if (sc.textures.exists('r145_glow')) { var gl = sc.add.image(cx, rim - fh * 0.4, 'r145_glow').setBlendMode(Phaser.BlendModes.ADD).setDepth(d0 + 0.00001); gl.setDisplaySize(w * 1.6, fh * 1.2); L.push({ o: gl, k: 'g', a: 0.22, ph: ph * 1.3 }); }
  for (var n = 0; n < 2; n++) { var f = sc.add.image(cx + (n - 0.5) * w * 0.16, rim, 'f153_tear_' + ((ZFIRE1228.N + n) % 4)).setOrigin(0.5, 1).setBlendMode(Phaser.BlendModes.ADD).setDepth(d0 + 0.00002 + n * 0.00001);
    f.setDisplaySize(w * (n ? 0.86 : 1), fh * 1.05); L.push({ o: f, k: 'f', sx: f.scaleX, sy: f.scaleY, ph: ph + n * 2.4, sp: 2.2 + ((ZFIRE1228.N * 7 + n * 3) % 5) * 0.35 }); }
  var F = { src: src, sc: sc, parts: L, x: cx, y: rim }; ZFIRE1228.L.push(F); return F; };
/* the twins as walking figures (the Hall of Deeds walk, the crypt): ZAtlas.set has no painted hero frames since the heroes became Gemini
   strips, so ZHALL155.walk gave up at once ("zola didn't tell me to go to the deed hall this time and doesn't lead me there"). A figure of a
   twin made on a blank picture now plays the twin's strip (ZD28.npcSet: idle, walk, by facing) instead. The player's own sprite is never one. */
(function () { if (!ZP01.on) return; setTimeout(function () { if (typeof ZAtlas === 'undefined' || !ZAtlas.set || typeof ZD28 === 'undefined') return; var s0 = ZAtlas.set;
  ZAtlas.set = function (img, ch, anim, f) { var r = s0.apply(this, arguments); try { if (!r && img && /^hero_[fm]$/.test(ch || '') && (img._p01fig || (img.texture && img.texture.key === '__WHITE'))) { var a = anim === 'move' ? 'walk' : anim;
        if (typeof ZGEM !== 'undefined' && ZGEM.idx && ZGEM.idx[ch] && ZGEM.idx[ch][a + '_' + (ZD28.FACE[f] || 'f')]) { img._p01fig = 1; var fx = img.flipX; ZD28.npcSet(img, ch, a, f); img.setFlipX(fx); if (!img._p01ss) { img._p01ss = 1; var ss = img.setScale; img.setScale = function () { img.setScale = ss; return this; }; } ZP01.figs = (ZP01.figs || 0) + 1; return true; } } } catch (e) {} return r; };
  if (ZAtlas.heroK) { var k0 = ZAtlas.heroK; ZAtlas.heroK = function () { return k0.apply(this, arguments) || 1; }; }
  /* a figure on a strip keeps the strip's own size (setScale(heroK) after set would shrink it) */
}, 1400); })();
(function () { if (!ZP01.on) return; setTimeout(function () {
  var twin = function (ps) { try { if (typeof ZTWIN !== 'undefined' && ZTWIN.other) return ZTWIN.other(ps); if (typeof ZGR153 !== 'undefined' && ZGR153.twin) return ZGR153.twin(ps); } catch (e) {} return { name: 'Zola', ch: 'hero_f' }; };
  /* b) the echo's difficulty */
  if (typeof ZECHO !== 'undefined' && ZECHO.go) { var go0 = ZECHO.go;
    ZECHO.go = function (k, d) { var ws = typeof Z2 !== 'undefined' ? Z2.ws() : null, ps = ws && ws.playerState; try { if (ps) { if (d === undefined) { var G = ((ps.glory || {})[k] || []).slice().sort(); d = G.length ? G[G.length - 1] : 1; }
          ps._visitDiff = d; ps._visitSite = k; ZP01.echoDiff = d; } } catch (e) {} return go0.call(this, k); }; }
  if (typeof CryptRoomScene !== 'undefined') { var CP = CryptRoomScene.prototype, w0 = CP._wake, c0 = CP.create, u0 = CP.update;
    if (w0) CP._wake = function (a) { var self = this, ps = this.worldScene.playerState, G = ((ps.glory || {})[a.k] || []).slice().sort(); if (!G.length) G = [1];
      if (typeof ZDLG === 'undefined' || !ZDLG.on || typeof ZDIFF === 'undefined') return w0.apply(this, arguments);
      var nm = ps.bossSites[a.k], L = ZCRYPT.LINES[(a.k.length + (ps.medals && ps.medals[a.k] || 0)) % ZCRYPT.LINES.length];
      if (a.im) this.tweens.add({ targets: a.im, alpha: 1, duration: 300, yoyo: true, repeat: 2 }); try { if (typeof ZSFX !== 'undefined') ZSFX.play('rune_wake'); } catch (e) {}
      var go = function (d) { return function () { try { if (ZDLG.close) ZDLG.close(); } catch (e) {} self.scene.stop('CryptRoom'); ZECHO.go(a.k, d); }; };
      var X = G.map(function (d) { var D = ZDIFF[d]; return { t: '⚔ ' + D.icon + ' ' + D.name, f: go(d) }; }); X.push({ t: 'Leave it be' });
      ZDLG.say('The echo of ' + nm, L + (G.length > 1 ? ' (You beat it at ' + G.length + ' difficulties — choose one.)' : ' (You beat it at ' + ZDIFF[G[0]].name + '.)'), { icon: '🔔', extra: X }); };
    /* a) + c) inside */
    CP.create = function () { var r = c0.apply(this, arguments); var self = this; try { var ps = this.worldScene.playerState, st = ZCRYPT.stage(ps), id = (typeof ZCUT !== 'undefined' && ZCUT.painted && ZCUT.painted('crypt_room_' + st)) ? 'crypt_room_' + st : 'crypt_room_4';
        (ZP01.CRF[id] || []).forEach(function (B) { ZP01.flameBox(self, B); }); ZP01.cryptFlames = (ZP01.CRF[id] || []).length; this._p01t = 0;
        if (ps.cryptTw === 2) { ps.cryptTw = 3; var O = twin(ps), im = this.add.image(this.bx - 90, this.by - 40, '__WHITE').setOrigin(0.5, 1);
          if (typeof ZAtlas !== 'undefined' && ZAtlas.set(im, O.ch, 'idle', 'f', 0)) { im.setDepth(im.y); this._p01tw = im; } else im.destroy();
          this.time.delayedCall(450, function () { try { ZDLG.say(O.name, ['This is the crypt of echoes. Every guardian we beat waits down here, in one of these alcoves, as an echo of itself.', 'Walk up to one and press Tab to wake it. You face it again at a difficulty you have already beaten it at — bronze for a win, silver for three hits or fewer, gold for no hit at all.', 'And the rune well in the middle keeps our best times, and the challenge codes from friends. Just for the glory — and the practice!'].join(' '), { id: O.ch }); } catch (e) {} }); } } catch (e) { console.warn('p01 crypt', e); } return r; };
    CP.update = function (t, ms) { try { this._p01t = (this._p01t || 0) + Math.min(0.05, (ms || 16) / 1000); if (typeof ZFIRE1228 !== 'undefined') ZFIRE1228.tick(this, this._p01t); } catch (e) {} return u0.apply(this, arguments); }; }
  /* a) outside: the first time out of the Hall of Deeds, the twin walks you to the crypt door and waits */
  if (typeof ZHALL155 !== 'undefined' && ZHALL155.leave) { var l0 = ZHALL155.leave; ZHALL155.leave = function (gr) { var r = l0.apply(this, arguments); try { var ws = gr.worldScene, ps = ws.playerState;
        if (ps && !ps.cryptTw && !ps.cryptIn) { ps.cryptTw = 1; setTimeout(function () { ZP01.cryptWalk(ws); }, 700); } } catch (e) {} return r; }; }
  ZP01.cryptWalk = function (ws) { var ps = ws.playerState; if (!ws.player || typeof ZECHO === 'undefined' || typeof ZWALK === 'undefined' || typeof ZAtlas === 'undefined') return; if (ws._p01c && ws._p01c.im && ws._p01c.im.scene) return;
    var P = ZECHO.spot(ws); if (!P) return; var O = twin(ps), at = { x: ws.player.x - TILE, y: ws.player.y }, door = { x: P.x + TILE * 1.4, y: P.y + TILE * 0.4 };
    var im = ws.add.image(at.x, at.y, '__WHITE').setOrigin(0.5, 1); if (!ZAtlas.set(im, O.ch, 'idle', 'f', 0)) { im.destroy(); return; }
    var path = []; try { path = ZWALK.route(ws, at, door) || []; } catch (e) {} if (!path.length) path = [door];
    ws._p01c = { im: im, O: O, path: path, i: 0, t: 0, wait: false, x: at.x, y: at.y };
    if (ps.cryptTw === 1) try { ZDLG.say(O.name, 'One more place, and then the road is ours: the crypt of echoes, behind the guild hall. Come on — I\'ll show you!', { id: O.ch }); } catch (e) {}
    if (!ws._p01cHook) { ws._p01cHook = 1; ws.events.on('update', function (t, dt) { try { ZP01.cryptStep(ws, Math.min(0.05, (dt || 16) / 1000)); } catch (e) {} }); ws.events.once('shutdown', function () { ws._p01cHook = 0; }); } };
  ZP01.cryptStep = function (ws, dt) { var T = ws._p01c, ps = ws.playerState; if (!T) return; var im = T.im; if (!im.scene) { ws._p01c = null; return; }
    if (ps.cryptTw >= 2 && (!ws.scene.isActive() || ps.cryptTw >= 3)) { im.destroy(); ws._p01c = null; return; }
    if (typeof ZDLG !== 'undefined' && ZDLG.open) return; im.setDepth(typeof WR_DEPTH === 'function' ? WR_DEPTH(im.y) : im.y); T.t += dt;
    if (T.wait) { ZAtlas.set(im, T.O.ch, 'idle', 'f', Math.floor(T.t * 2) % 2); if (ps.cryptTw === 1 && Math.hypot(ws.player.x - im.x, ws.player.y - im.y) < TILE * 3) { ps.cryptTw = 2;
        try { ZDLG.say(T.O.name, 'Here it is — the crypt of echoes. Go on, press Tab at the door. I\'ll be right behind you!', { id: T.O.ch }); } catch (e) {} } return; }
    var lead = Math.hypot(ws.player.x - im.x, ws.player.y - im.y); if (lead > TILE * 7 && T.i > 0) { ZAtlas.set(im, T.O.ch, 'idle', 'f', 0); return; }
    var p = T.path[T.i]; if (!p) { T.wait = true; return; } var tx = p.x !== undefined ? p.x : p[0], ty = p.y !== undefined ? p.y : p[1], dx = tx - im.x, dy = ty - im.y, d = Math.hypot(dx, dy), s = 150 * dt;
    if (d <= s) { im.x = tx; im.y = ty; T.i++; if (T.i >= T.path.length) { T.wait = true; ZAtlas.set(im, T.O.ch, 'idle', 'f', 0); } return; }
    im.x += dx / d * s; im.y += dy / d * s; var dir = Math.abs(dx) > Math.abs(dy) ? 's' : (dy < 0 ? 'b' : 'f'); ZAtlas.set(im, T.O.ch, 'walk', dir, Math.floor(T.t * 8) % 6); im.setFlipX(dir === 's' && dx < 0); };
  /* once she has shown you the door, the crypt's own first-visit line is hers inside (not said twice) */
  if (typeof ZCRYPT !== 'undefined' && ZCRYPT.enter) { var e0 = ZCRYPT.enter; ZCRYPT.enter = function (ws) { try { ws = ws || (typeof Z2 !== 'undefined' ? Z2.ws() : null); var ps = ws && ws.playerState; if (ps && ps.cryptTw === 2) ps.cryptIn = 1; if (ws && ws._p01c && ws._p01c.im) { ws._p01c.im.destroy(); ws._p01c = null; } } catch (e) {} return e0.apply(this, arguments); }; }
}, 1500); })();

// ── 14. Kris (Jan 1): "this lamppost moved when i went close to it! need to fix, make a bible verse about objects not moving like this" (Bible
//    W9-R4). Cause: the Dec 30 rule "a standing piece hidden more than half by a taller one steps sideways" (play1228 item 11, ZP28.unhide)
//    looked again at every piece near you every few frames, and counted moving figures as the "taller one" — a villager (or a twin, or a
//    walker) passing in front of a lamp made the lamp jump aside in front of you. Now each piece is judged once, when it first comes near
//    (off screen), and only against pieces that never move: no villager, hero, twin, walker or animated strip counts. ──
(function () { if (!ZP01.on) return; setTimeout(function () { if (typeof ZP28 === 'undefined' || !ZP28.unhide || typeof ZD28 === 'undefined') return;
  var still = function (o) { var k = (o.texture && o.texture.key) || ''; return !(o._zgN || o._zgNpc || o._p01fig || o._zgS || /^zgem_|^__WHITE|^crit_|^zfly/.test(k) || o.body && o.body.velocity); };
  /* the view at the game's zoom is wider than the old 640 × 460 box round you, so the old rule moved pieces in plain sight: now every piece
     within the view and a wide margin beyond it is judged, so whatever steps aside does so before it can be seen */
  var inR = function (o, V, m, n) { return o.x > V.x - m && o.x < V.right + m && o.y > V.y - n && o.y < V.bottom + n; };
  ZP28.unhide = function (ws) { var P = ws.player; if (!P) return; var V = ws.cameras.main.worldView;
    var L = ws.children.list.filter(function (o) { return !o._p28u && !o._p28e && ZD28.standing(o) && still(o) && inR(o, V, 900, 700); }); if (!L.length) return;
    var LA = ws.children.list.filter(function (o) { return o.type === 'Image' && o.visible && o.blendMode === 0 && (o._zcv || ZD28.standing(o)) && still(o) && o.depth >= 1 && o.depth <= 11 && inR(o, V, 1100, 900); });
    var isBld = function (o) { return /^z3_sp\d|^vb_|_homes|house|hall/.test(o.texture.key || '') && o.displayWidth > 120; };
    L.forEach(function (B) { B._p28e = 1; if (isBld(B) || B.displayHeight > 200) return; var bb = ZP28.box(B), worst = null, wc = 0;
      LA.forEach(function (A) { if (A === B || A.depth <= B.depth || A.displayHeight < B.displayHeight * 0.8) return; var c = ZP28.cov(ZP28.box(A), bb); if (c > wc) { wc = c; worst = A; } });
      if (!worst || wc <= 0.5) return; B._p28u = 1; var ab = ZP28.box(worst), parts = [B, B._v160g, B._v161p, B._glow];
      var need = function (dx) { var b2 = { x: bb.x + dx, y: bb.y, w: bb.w, h: bb.h }; return ZP28.cov(ab, b2) <= 0.45 && (typeof Z3 === 'undefined' || Z3.free(ws, B.x + dx, B.y - 4)); };
      var dx = null; for (var st = 8; st <= 160 && dx === null; st += 8) { if (need(-st)) dx = -st; else if (need(st)) dx = st; }
      if (dx === null) { parts.forEach(function (o) { if (o && o !== B) try { o.destroy(); } catch (e) {} }); B.setVisible(false); ZP28.gone = (ZP28.gone || 0) + 1; return; }
      parts.forEach(function (o) { if (o) o.x += dx; }); if (B._v161p && B._v161p._base) B._v161p._base.x = B._v161p.x; ZP28.shifted = (ZP28.shifted || 0) + 1; }); };
  ZP01.unhide14 = 1; }, 1600); })();

// ── 15. Kris (Jan 1): "i still noticed objects on the roads, including lighting. these need to all either be removed or moved off the roads".
//    The Dec 30 rule (play1228 item 38) only looked at the named small pieces (zs_/zan_ pictures under 90 px) and left every lamp, post and
//    sign where it stood, and never saw the pieces painted with the world's chunks (their pictures come from the chunk's own atlas). Now:
//    any standing piece whose foot is on a road's stones — a lamp, a lantern post, a sign or a post — steps to the nearest verge (with its
//    light and glow), and any other piece not used by a quest is taken away; flat road pieces, buildings, quest things and people are left.
//    Judged once, off screen (the view and a margin beyond it). Bible W9-R5 (widened). ZP01.roadMoved / ZP01.roadGone count them. ──
ZP01.RMOVE = /lamp|lantern|lt7_|lt_|torch|sign|post|board|banner|brazier/;
ZP01.KEEP = /well|stone_wp|waystone|crypt|chest|camp|npc|pin|gate|fence|bridge|harbor|dock|pier|boat|tent|stall|cart|rune_circle|runestone|statue|fountain/;
(function () { if (!ZP01.on) return; setTimeout(function () { if (typeof ZP28 === 'undefined' || typeof ZR140 === 'undefined' || !ZR140.road) return;
  var flat = function (k) { return typeof ZD28 !== 'undefined' && ZD28.FLAT && ZD28.FLAT.test(k); };
  ZP28.offRoad = function (ws) { if (!ws.wd) return; var V = ws.cameras.main.worldView, wd = ws.wd;
    ws.children.list.forEach(function (o) { if ((o._p28rd && o._p28rd === Math.round(o.x) + ',' + Math.round(o.y)) || o.type !== 'Image' || !o.visible || !o.texture || o.blendMode !== 0 || o.depth < 1 || o.depth > 11.5) return;
      if (o.x < V.x - 900 || o.x > V.right + 900 || o.y < V.y - 700 || o.y > V.bottom + 700) return;
      var k = o.texture.key || '', id = o._zid || k; if (!(/^(zs_|zan_|z3_)/.test(k) || o._zid)) return; o._p28rd = Math.round(o.x) + ',' + Math.round(o.y);      /* judged again only if another rule moved it since */
      if (flat(id) || ZP01.KEEP.test(id) || /^(z3_sp\d|vb_)/.test(id) || o.displayWidth > 200 || o.displayHeight > 260 || o._zgN || o._p01fig) return;
      var fy = o.y - o.originY * o.displayHeight + o.displayHeight - 4; if (!ZR140.road(wd, o.x, fy, 0)) return;
      if (ZP01.RMOVE.test(id)) { var best = null; for (var r = 16; r <= 128 && !best; r += 16) { [[r, 0], [-r, 0], [0, r], [0, -r], [r, r], [-r, r], [r, -r], [-r, -r]].some(function (d) { if (!ZR140.road(wd, o.x + d[0], fy + d[1], 0) && (typeof Z3 === 'undefined' || Z3.free(ws, o.x + d[0], fy + d[1] - 4))) { best = d; return true; } return false; }); }
        if (best) { [o, o._v160g, o._v161p, o._glow].forEach(function (q) { if (q) { q.x += best[0]; q.y += best[1]; } }); if (o._v161p && o._v161p._base) { o._v161p._base.x = o._v161p.x; o._v161p._base.y = o._v161p.y; }
          /* a chunk light painted at the lamp (a 'glow' within its height) goes with it */
          ws.children.list.forEach(function (g) { if (g.texture && g.texture.key === 'glow' && !g._p01mv && Math.abs(g.x - (o.x - best[0])) < 20 && g.y < fy + 10 && g.y > fy - o.displayHeight - 30) { g._p01mv = 1; g.x += best[0]; g.y += best[1]; } });
          o._p28rd = Math.round(o.x) + ',' + Math.round(o.y); if (typeof WR_DEPTH === 'function' && o.depth > 1) o.setDepth(WR_DEPTH(o.y)); ZP01.roadMoved = (ZP01.roadMoved || 0) + 1; (ZP01.roadL = ZP01.roadL || []).push('moved ' + id); return; } }
      [o._v160g, o._v161p, o._glow].forEach(function (q) { if (q) try { q.setVisible(false); } catch (e) {} }); o.setVisible(false); ZP01.roadGone = (ZP01.roadGone || 0) + 1; (ZP01.roadL = ZP01.roadL || []).push('gone ' + id); }); };
}, 1600); })();

// ── 14b. The same for the lamps' own rule (dec28 item 8, ZD28.lamps: "never stood in front of another standing thing"): it looked at the lamps
//    within 560 × 420 of you every half second, which at the game's zoom is well inside the view, so a lamp by a birdhouse or a rune stone
//    jumped aside as you walked up to it (Kris's lamp by the General Store). Now each lamp is judged once, as soon as it is anywhere within
//    the view and a wide margin beyond it — before it can be seen. ──
(function () { if (!ZP01.on) return; setTimeout(function () { if (typeof ZD28 === 'undefined' || !ZD28.lamps) return; var l0 = ZD28.lamps;
  ZD28.lamps = function (ws) { var Q = ws._v160, P = ws.player; if (!Q || !Q.lamps || !P) return 0; var V = ws.cameras.main.worldView;
    /* the old rule looks only near P: hand it each not-yet-judged lamp in the wide box, one at a time, with P set on that lamp */
    var todo = Q.lamps.filter(function (im) { return im.scene && !im._p01l && im.x > V.x - 900 && im.x < V.right + 900 && im.y > V.y - 700 && im.y < V.bottom + 700; }); if (!todo.length) return 0;
    var keep = Q.lamps, moved = 0, fake = { x: 0, y: 0 }, real = ws.player;
    try { todo.forEach(function (im) { im._p01l = 1; Q.lamps = [im]; fake.x = im.x; fake.y = im.y; ws.player = fake; moved += l0.call(ZD28, ws) || 0; if (im.scene) keep = keep; }); }
    finally { ws.player = real; Q.lamps = keep.filter(function (im) { return im.scene; }); }
    ZP01.lampsJudged = (ZP01.lampsJudged || 0) + todo.length; return moved; };
}, 1600); })();

// ── 14c. And the third lamp rule (play1228, ZP28.lampGap: a lamp less than a tile from a building steps out) — the same: judged once, over
//    the view and a wide margin, not within 600 × 450 of you. ──
(function () { if (!ZP01.on) return; setTimeout(function () { if (typeof ZP28 === 'undefined' || !ZP28.lampGap) return; var g0 = ZP28.lampGap;
  ZP28.lampGap = function (ws) { var Q = ws._v160, real = ws.player; if (!Q || !Q.lamps || !real) return; var V = ws.cameras.main.worldView, fake = { x: 0, y: 0 };
    var todo = Q.lamps.filter(function (im) { return im.scene && !im._p28g && im.x > V.x - 900 && im.x < V.right + 900 && im.y > V.y - 700 && im.y < V.bottom + 700; });
    var all = Q.lamps; try { todo.forEach(function (im) { fake.x = im.x; fake.y = im.y; ws.player = fake; Q.lamps = [im]; g0.call(ZP28, ws); }); } finally { ws.player = real; Q.lamps = all; } }; }, 1600); })();

// ── 16. Kris (Jan 1): "there was some skull thing that showed up as a black square with a line through it? need to make sure we have painted
//    images for all objects that go into the game". That square is the engine's "missing picture" box: something asked for a picture key
//    that was never loaded. Now any picture asked for but not loaded shows nothing instead of the box, and its key is listed in
//    ZP01.missing (with where it was asked for) so the play-test reports it and a painted picture can be requested. Bible M-R (no missing
//    box, ever). ?miss0101=0 shows the box again. ──
ZP01.missing = {};
(function () { if (!ZP01.on || typeof Phaser === 'undefined' || /[?&]miss0101=0/.test(location.search)) return;
  var wrap = function (C) { if (!C || !C.prototype || !C.prototype.setTexture || C.prototype.setTexture._p01) return; var s0 = C.prototype.setTexture;
    C.prototype.setTexture = function (key, frame) { try { if (typeof key === 'string' && key !== '__DEFAULT' && key !== '__MISSING' && this.scene && this.scene.sys && this.scene.sys.textures && !this.scene.sys.textures.exists(key)) {
          var sc = this.scene.sys.settings.key; ZP01.missing[key] = (ZP01.missing[key] || 0) + 1; ZP01.missingAt = ZP01.missingAt || {}; ZP01.missingAt[key] = sc; if (!ZP01._mw) { ZP01._mw = 1; console.warn('missing picture', key, 'in', sc); }
          return s0.call(this, '__DEFAULT'); } } catch (e) {} return s0.apply(this, arguments); }; C.prototype.setTexture._p01 = 1; };
  try { wrap(Phaser.GameObjects.Image); wrap(Phaser.GameObjects.Sprite); wrap(Phaser.GameObjects.TileSprite); } catch (e) {} })();

// ── 17. Kris (Jan 1): "the shield animation has you moving really fast with your shield, slow it down by about 40%. also, after you go back
//    to the armory a 2nd time, sven isn't labeled anymore. make him always labeled".
//    · The block clip plays at 60 % of its old speed (its cycle 0.3 → 0.5 s a frame-step; one-shot 0.6 → 1.0 s).
//    · The building scene is the same object on every visit, so the label made the first time (sc._armSven) was remembered after it was
//      gone and never made again; now Sven gets his label on every visit. ──
(function () { if (!ZP01.on) return; setTimeout(function () {
  if (typeof ZGEM !== 'undefined' && ZGEM.CYC) { ZGEM.CYC.block = 0.5; if (ZGEM.ONE) ZGEM.ONE.block = 1.0; }
  if (typeof ZARM !== 'undefined' && ZARM.init) { var in0 = ZARM.init; ZARM.init = function (sc) { var r = in0.apply(this, arguments); try { var L = sc._armSven, D = sc._arm && sc._arm.D;
        if (D && typeof domText === 'function' && (!L || !L.scene || !L.active)) { sc._armSven = domText(sc, D.x, D.y - 78, 'Sven', { fontSize: '11px', color: '#ffe9a8', fontFamily: 'Segoe UI', stroke: '#000', strokeThickness: 3 }).setOrigin(0.5).setDepth(9400); ZP01.svenN = (ZP01.svenN || 0) + 1; } } catch (e) {} return r; }; }
}, 1700); })();

// ── 18. Kris (Jan 1): "now benno has nothing to sell you?? remind me of how we rebalanced things, and make sure that we have something that
//    benno sells". On Dec 27 he picked all nine Food proposals (Lab Food tab, F1–F9); they were never built, so Benno still sent you to
//    Tilda. Now the first three are in:
//    · F1 one kitchen, one job: baked goods at Benno's (Bread; Runeloaf once Old Mother is well), provisions at Tilda's (Wild Berries,
//      Cheese, Trail Mix, Honey, Dungeon Ration, with her armor and trading as before), hot meals at Rolf's tavern (Mushroom Stew, Grilled
//      Fish, Roast Meat, Grand Feast, Dragon Steak — wrapped to go; the Well-fed table bonus is F7, still to build).
//    · F3 Benno's daily batch: 6 Bread (and 3 Runeloaf) each day, sold out until dawn ("Come back at dawn — Old Mother needs her night").
//    · F5 Runeloaf on Benno's counter after Old Mother's Rescue, 40 g.
//    Still to build: F2 (food heals over 6 s), F4 (travel bread to order), F6 (festival cakes, honey cakes after the end), F7 (Well-fed),
//    F8 (the hamlet stalls' own goods), F9 (Marta's seasonal cart). ──
var ZBAKE = { BREAD: 6, RUNE: 3, RUNE_G: 40, TILDA: ['wild_berries', 'cheese', 'trail_mix', 'honey', 'dungeon_ration'], ROLF: ['mushroom_stew', 'grilled_fish', 'roast_meat', 'feast_platter', 'dragon_steak'],
  day: function (ps) { return typeof ZDAY !== 'undefined' ? ZDAY.day(ps) : 1; },
  rune: function (ps) { var S = ps.nq && ps.nq.oldmother; return !!(S && S.done); },
  stock: function (ps) { var B = ps.bake || (ps.bake = {}), d = ZBAKE.day(ps); if (B.day !== d) { B.day = d; B.bread = ZBAKE.BREAD; B.rune = ZBAKE.RUNE; } return B; },
  open: function (ps) { var B = ZBAKE.stock(ps), ul = ps.unlockedSections || [1]; document.getElementById('camp-title').textContent = '🍞 Benno\u2019s Bakery \u2014 today\u2019s batch';
    var row = function (id, left, cost, lock) { var it = ITEMS[id]; if (!it) return ''; var ok = !lock && left > 0 && ps.gold >= cost;
      return '<div class="shop-item"><div class="si-icon">' + (typeof ZIcon !== 'undefined' ? ZIcon.of(it, 1.5) : it.icon) + '</div><div class="si-info"><div class="si-name">' + it.name + '</div><div class="si-desc">Heals ' + it.heal + ' HP' + (id === 'runeloaf' ? ' and gives back mana' : '') + ' &nbsp;•&nbsp; ' + cost + 'g &nbsp;•&nbsp; <b style="color:' + (left ? '#ffe9a8' : '#c88') + '">' + (lock ? lock : left ? left + ' left today' : 'sold out — back at dawn') + '</b></div></div>'
        + '<button class="si-buy"' + (ok ? '' : ' disabled') + ' onclick="ZBAKE.buy(\'' + id + '\',' + cost + ')">' + (lock ? '—' : !left ? 'Sold out' : ps.gold >= cost ? 'Buy' : 'No gold') + '</button></div>'; };
    var h = '<p style="font-size:11px;color:#a98;margin-bottom:12px">Baked each night with Old Mother, my sourdough. A fresh batch every dawn — when it\u2019s gone, it\u2019s gone.</p><div class="item-list">';
    h += row('bread', B.bread, (ITEMS.bread && ITEMS.bread.buy) || 7);
    h += row('runeloaf', ZBAKE.rune(ps) ? B.rune : 0, ZBAKE.RUNE_G, ZBAKE.rune(ps) ? '' : 'once Old Mother is well');
    h += '</div><p style="font-size:10px;color:#445;margin-top:8px;text-align:center">You have <span style="color:#ffd700">' + ps.gold + 'g</span> · provisions at Tilda\u2019s, hot meals at Rolf\u2019s</p>';
    document.getElementById('camp-content').innerHTML = h; if (typeof toggleModal === 'function' && document.getElementById('modal-camp').style.display === 'none') toggleModal('camp'); else if (typeof toggleModal === 'function' && !document.getElementById('modal-camp').offsetParent) toggleModal('camp'); },
  buy: function (id, cost) { var ws = game.scene.getScene('World'), ps = ws && ws.playerState; if (!ps) return; var B = ZBAKE.stock(ps), k = id === 'runeloaf' ? 'rune' : 'bread';
    if (!(B[k] > 0)) { try { ZDLG.say('Benno the Baker', 'Come back at dawn — Old Mother needs her night.', { id: 'npc_merchant' }); } catch (e) {} return; }
    var g0 = ps.gold; window._buyItem(id, cost); if (ps.gold < g0) { B[k]--; ZBAKE.sold = (ZBAKE.sold || 0) + 1; } setTimeout(function () { ZBAKE.open(ps); }, 30); } };
(function () { if (!ZP01.on) return; setTimeout(function () {
  /* Benno's counter again (the Dec 23 redirect to Tilda stays only for Tilda's own counter) */
  if (typeof openBuildingShop === 'function') { var ob = openBuildingShop; openBuildingShop = function (btype, ps, ws) { if (btype === 'merchant' && !window._zTildaMode && !(typeof ZSHOP1223 !== 'undefined' && ZSHOP1223._opening)) { ps = ps || game.scene.getScene('World').playerState; return ZBAKE.open(ps); } return ob.apply(this, arguments); }; }
  /* Tilda's food is provisions only */
  if (typeof BUILDING_SLOTS !== 'undefined' && BUILDING_SLOTS.merchant) { var f0 = BUILDING_SLOTS.merchant; BUILDING_SLOTS.merchant = function (it) { if (!f0(it)) return false; if (it.slot === 'food') { var id = null; for (var k in ITEMS) if (ITEMS[k] === it) { id = k; break; } return ZBAKE.TILDA.indexOf(id) >= 0; } return true; }; }
  /* Benno's and Tilda's words */
  if (typeof ZT28 !== 'undefined' && ZT28.SHOP) { ZT28.SHOP.merchant = ['npc_merchant', 'Welcome to the Bakery! Old Mother and I bake through the night — six loaves a day, and when she\u2019s well again, Runeloaf with the rune in the crust. Tab at my counter. When the batch is gone, it\u2019s gone till dawn. Provisions are Tilda\u2019s, hot meals are Rolf\u2019s.'];
    if (ZT28.SHOP.shop) ZT28.SHOP.shop[1] = ZT28.SHOP.shop[1].replace('Food, body armor', 'Provisions for the road, body armor'); }
  /* Rolf's hot meals, wrapped to go, on the tavern menu */
  if (typeof _showTavernMenu === 'function') { var tm0 = _showTavernMenu; _showTavernMenu = function (ps, ws) { var r = tm0.apply(this, arguments); try { var ov = document.getElementById('tavern-menu-overlay'), box = ov && ov.firstChild; if (!box) return r; var ul = ps.unlockedSections || [1], mx = Math.max.apply(null, ul);
        var h = '<div style="font-size:12px;color:#ffcc88;margin:10px 0 6px">🍲 Hot meals, wrapped to go</div>';
        ZBAKE.ROLF.forEach(function (id) { var it = ITEMS[id]; if (!it || (it.secReq || 0) > mx || !it.buy) return; var ok = ps.gold >= it.buy; h += '<div onclick="' + (ok ? "ZBAKE.meal('" + id + "')" : '') + '" style="cursor:' + (ok ? 'pointer' : 'default') + ';background:rgba(' + (ok ? '255,200,100,.10' : '40,30,20,.40') + ');border:1px solid rgba(' + (ok ? '255,200,100,.4' : '80,60,40,.3') + ');border-radius:8px;padding:6px 10px;margin:4px 0;color:' + (ok ? '#ffe9c8' : '#665544') + ';font-size:12px;display:flex;justify-content:space-between"><span>' + it.icon + ' ' + it.name + ' <small style="color:#aa9988">heals ' + it.heal + '</small></span><b style="color:' + (ok ? '#ffd700' : '#665544') + '">' + it.buy + 'g</b></div>'; });
        var btn = box.querySelector('button'); var d = document.createElement('div'); d.innerHTML = h; box.insertBefore(d, btn); } catch (e) { console.warn('bake menu', e); } return r; }; }
  ZBAKE.meal = function (id) { var ws = game.scene.getScene('World'), ps = ws.playerState, it = ITEMS[id]; if (!it || ps.gold < it.buy) return; ps.gold -= it.buy; (ps.inventory = ps.inventory || []).push(id); ws._emitUI && ws._emitUI(); showNotif('Rolf wraps you ' + it.icon + ' ' + it.name + ' to go', '#44ffaa'); try { window._tavernClose(); _showTavernMenu(ps, ws); } catch (e) {} };
}, 1700); })();

// ── 19. Kris (Jan 1): "the blacksmiths forge moves around while it goes through it's animation for the fire burning, changing size during the
//    animation" and "the oven also moves during the fire animation". Their moving loops (round 141: four painted frames each) were painted
//    one by one, so the hearth, the bellows and the oven's arch shift and change size from frame to frame. Now each holds its first painted
//    frame, still, and only the fire moves: the feast hall's flames (ZFIRE1228's parts) laid on its painted fire. ──
ZP01.HEARTH = { zan_mv_if_forgehearth: [[40, 102, 32, 36]], zan_mv_if_oven: [[57, 60, 32, 36]] };      /* the fire in frame 0, in its own pixels */
(function () { if (!ZP01.on) return; setTimeout(function () { if (typeof BuildingScene === 'undefined') return; var P = BuildingScene.prototype, c0 = P.create, u0 = P.update;
  P.create = function () { var r = c0.apply(this, arguments), self = this; this._p01ft = 0; try { this.time.delayedCall(350, function () { try { self.children.list.forEach(function (o) { var k = o.texture && o.texture.key, B = ZP01.HEARTH[k]; if (!B || o._p01h) return; o._p01h = 1;
          if (o.anims && o.anims.stop) o.anims.stop(); o.setFrame(0); o.setFrame = function () { return this; }; var fw = o.frame.width || o.frame.cutWidth, s = o.displayWidth / fw, L = o.x - o.originX * o.displayWidth, T = o.y - o.originY * o.displayHeight;
          B.forEach(function (b) { ZP01.flameBox(self, [L + b[0] * s, T + b[1] * s, b[2] * s, b[3] * s], o.depth + 0.001); }); ZP01.hearths = (ZP01.hearths || 0) + 1; }); } catch (e) { console.warn('p01 hearth', e); } }); } catch (e) {} return r; };
  if (u0) P.update = function (t, ms) { try { this._p01ft = (this._p01ft || 0) + Math.min(0.05, (ms || 16) / 1000); if (typeof ZFIRE1228 !== 'undefined' && ZFIRE1228.L.length) ZFIRE1228.tick(this, this._p01ft); } catch (e) {} return u0.apply(this, arguments); };
}, 1700); })();

// ── 20. Kris (Jan 1): "resize Beno's counter with his goods, they are too small currently" · "this table and barrel in the middle of this
//    image is too small compared to other things" (the tavern) · Garrick "should also be right behind his blacksmith anvil and the anvil
//    should be bigger, so his animation of when he strikes goes directly on the anvil ... this animation shows an anvil, so lets have that
//    covered up so you don't see it, but you do still have the anvil object". Each painted piece named here is drawn larger (its o.k), and
//    the anvil stands right in front of Garrick's feet, drawn over the anvil in his own clip. Bible D-R3 (people-sized things). ──
ZP01.INTK = { merchant: { cakecase: [1.55, 6] }, tavern: { table: [1.4, 3], barrel: [1.35, 1] }, forge: { anvil: [1.45, 2] } };
(function () { if (!ZP01.on || typeof INTERIOR_LAYOUTS === 'undefined') return;
  Object.keys(ZP01.INTK).forEach(function (t) { var L = INTERIOR_LAYOUTS[t]; if (!L || !L.props) return; L.props.forEach(function (p) { var K = ZP01.INTK[t][p[0]]; if (!K) return; p[5] = Object.assign({}, p[5] || {}, { k: K[0] });
      if (K[1] > p[3]) { var dx = (K[1] - p[3]) / 2; p[1] = Math.max(1, p[1] - dx); p[3] = K[1]; } }); });
  /* Garrick stands right behind the anvil: his spot one tile above its foot, centred on it */
  var F = INTERIOR_LAYOUTS.forge; if (F) { var A = (F.props || []).find(function (p) { return p[0] === 'anvil'; }); if (A) F.npc = [A[1] + A[3] / 2, A[2] - 0.6]; }
})();

// ── 21. Kris (Jan 1): "garrick doesn't talk to you when you enter, he needs to intro himself and talk about what you need to do for crafting
//    weapons". His crafting lesson waited for its own moment (a weapon and a gem in your pack); now the first time you step into the forge he
//    greets you and gives it. ──
(function () { if (!ZP01.on) return; setTimeout(function () { if (typeof BuildingScene === 'undefined') return; var P = BuildingScene.prototype, c0 = P.create;
  P.create = function () { var r = c0.apply(this, arguments), self = this; try { var ps = this.worldScene && this.worldScene.playerState; if (this.building && this.building.type === 'forge' && ps && !ps._p01gar) {
        this.time.delayedCall(700, function () { try { if (ps._p01gar) return; ps._p01gar = 1; var done = (ps.lessons || {}).crafts, C = (typeof ZT28 !== 'undefined' && ZT28.CRAFT && ZT28.CRAFT.forge) ? ZT28.CRAFT.forge[1] : '';
            var t = 'Garrick\u2019s the name \u2014 and this is my forge. ' + (C || 'I take a weapon and a gem and make something better of them.') + ' Tab at my anvil whenever you\u2019ve something to improve.';
            if (typeof ZDLG !== 'undefined' && ZDLG.on) ZDLG.say('Garrick the Blacksmith', t, { id: 'npc_forge' }); if (!done) { ps.lessons = ps.lessons || {}; ps.lessons.crafts = ps.lessons.crafts || 1; } ZP01.garrick = 1; } catch (e) {} }); } } catch (e) {} return r; };
}, 1750); })();
