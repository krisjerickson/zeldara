// ═══════════════════════════════════════════════════════════════════════
// ║ Dec 27 — Kris's notes from the first minutes (Zoldor).  ?pt1227=0 switches all of it off.
// ║
// ║ 1. NEVER A PIXEL MONSTER (Kris: "while the dialogue with oswin occurred, it was the only pixel art … somehow the old pixel art gets
// ║    loaded first and used if the painted images have not loaded yet"). A monster is born with its pixel texture; the painted picture
// ║    (ZAtlas.mon) was put on it only in the monster's own update. While a dialogue pauses the World (Oswin, at the sheep pen) no update
// ║    runs, so the young bramble wolf stood there in pixel art until the talk ended. Now:
// ║      · the moment a monster is made (MX.spawn), it is painted at once — or hidden until its painted page has arrived;
// ║      · before every frame is drawn (paused or not), any monster of the World or a site floor whose painted character exists but is not
// ║        on it yet is painted, or hidden. A painted page that fails to arrive keeps it hidden (never the pixel sprite) while it is asked
// ║        for again (ZAtlas._get retries).  Bible P-R (painted only) and R-281.
// ║ 2. THE HERO WASHED WHITE ON THE GREEN (see ZPT1227.heroGlow below).
// ═══════════════════════════════════════════════════════════════════════
var ZPT1227 = { on: !(typeof location !== 'undefined' && /[?&]pt1227=0/.test(location.search)), hidden: 0, painted: 0,
  // paint a monster now, or hide it until it can be; true when it is safe to show
  paintNow: function (scene, mon) { try { if (typeof ZAtlas === 'undefined' || ZAtlas.off || !mon) return true; var spr = mon.spr || mon.body; if (!spr || !spr.setTexture) return true;
      if (mon._za) return true; var ch = ZAtlas.monCh(mon, spr); if (!ch) return true; var S = ZAtlas.state(ch);
      if (S === 'ok') { var r = ZAtlas.mon(scene, mon, null, 0, 0, 0); if (r || mon._za) { ZPT1227.painted++; return true; } }
      if (S === 'none') return true;
      if (!spr._zh) ZPT1227.hidden++; ZAtlas.hide(spr, true); return false; } catch (e) { return true; } },
  sweep: function (scene) { if (!scene || !scene.sys || !scene.sys.isActive && !scene.sys.isPaused) return; var L = [].concat(scene.worldMonsters || [], scene.monsters || []);
    for (var i = 0; i < L.length; i++) { var m = L[i]; if (!m || m.dead || m._za) continue; var s = m.spr || m.body; if (!s || !s.visible) continue; if (m.cont && !m.cont.visible) continue; ZPT1227.paintNow(scene, m); } },
  hook: function (scene) { if (!scene || scene._pt1227) return; scene._pt1227 = 1; try { scene.events.on('prerender', function () { ZPT1227.sweep(scene); }); } catch (e) {} } };
(function () { if (!ZPT1227.on) return;
  setTimeout(function () {
    if (typeof MX !== 'undefined' && MX.spawn && !MX.spawn._pt1227) { var s0 = MX.spawn; MX.spawn = function (scene) { var mon = s0.apply(this, arguments); if (mon) ZPT1227.paintNow(scene, mon); return mon; }; MX.spawn._pt1227 = 1; }
    [typeof WorldScene !== 'undefined' ? WorldScene : null, typeof DungeonScene !== 'undefined' ? DungeonScene : null].forEach(function (C) { if (!C || !C.prototype || C.prototype._pt1227c) return; var c0 = C.prototype.create;
      C.prototype.create = function () { var r = c0.apply(this, arguments); ZPT1227.hook(this); return r; }; C.prototype._pt1227c = 1; });
    try { if (typeof game !== 'undefined') ['World', 'Dungeon'].forEach(function (k) { var sc = game.scene.getScene(k); if (sc && sc.sys && sc.sys.settings.status >= 5) ZPT1227.hook(sc); }); } catch (e) {}
  }, 0);
})();
// ═══════════════════════════════════════════════════════════════════════
// ║ 3. THE FIRST FIGHT, IN ITS RIGHT ORDER (Kris, Dec 27: "oswin shouldn't be talking about combo moves that require a shield before you
// ║    have a shield"; "sigurd did talk to you, but only after oswin says things. it should be the other way around"; "there's no pen, just
// ║    a fence. have him just say safe in their field"). Bible §Q (the order of things), Q-R1–Q-R4.
// ║    · Oswin's cards wait their turn: a card never replaces one still being read (the shield gift was wiped by "Another one — hold
// ║      Shift…" from the wolf-recovery check, so the shield line came with no shield ever given on screen).
// ║    · The shield lesson's wolf is made at the same moment the shield is given (it was 2.5 s later; in that gap the recovery check made
// ║      a second wolf and spoke over the gift).
// ║    · A line that names a control is said only when the hero has what it needs: Shift / the shield only with a shield, the roll (Alt)
// ║      only after Pia has taught it — otherwise the line's other words are used.
// ║    · When the lesson ends, Old Sigurd comes out from behind the wall, thanks you and pays first; Oswin's last words come after.
// ═══════════════════════════════════════════════════════════════════════
ZPT1227.Q = []; ZPT1227.until = 0;
ZPT1227.gate = function (t) { var ws = null, ps = null; try { ws = game.scene.getScene('World'); ps = ws && ws.playerState; } catch (e) {} if (!ps) return t; t = String(t);
  var shield = typeof ZFWIN !== 'undefined' && ZFWIN.hasShield ? ZFWIN.hasShield(ps) : !!(ps.equip && ps.equip.shield);
  if (!ps.canRoll) t = t.replace(/,? ?roll away \(Alt\) when it crouches/g, ' — and step aside when it crouches').replace(/roll \(Alt\)/g, 'step aside');
  if (!shield) t = t.replace(/[^.!?]*\b(Shift|shield)\b[^.!?]*[.!?]\s*/gi, '').trim();
  return t; };
(function () { if (!ZPT1227.on) return;
  setTimeout(function () { if (typeof ZFWIN === 'undefined' || ZFWIN._pt1227) return; ZFWIN._pt1227 = 1;
    var c0 = ZFWIN.card;
    ZFWIN.card = function (t, btn) { t = ZPT1227.gate(t); if (!t) return; var now = Date.now(); if (now < ZPT1227.until || ZPT1227.Q.length) { ZPT1227.Q.push([t, btn]); return; }
      ZPT1227.until = now + Math.max(4500, t.length * 65); return c0.call(ZFWIN, t, btn); };
    setInterval(function () { if (!ZPT1227.Q.length || Date.now() < ZPT1227.until) return; if (typeof ZDLG !== 'undefined' && ZDLG.open) return; var q = ZPT1227.Q.shift(); ZPT1227.until = Date.now() + Math.max(4500, q[0].length * 65); c0.call(ZFWIN, q[0], q[1]); }, 250);
    // the shield and the shield lesson's wolf together
    ZFWIN.won = function (ws, helped) { var ps = ws.playerState; ps.firstWin = 3; ps.inventory = ps.inventory || []; if (!ps.equip.shield) ps.equip.shield = 'wood_shield'; else if (ps.inventory.indexOf('wood_shield') < 0) ps.inventory.push('wood_shield'); try { ws.calcPlayerStats(); } catch (e) {}
      if (typeof ZSFX !== 'undefined') try { ZSFX.play('quest'); } catch (e) {} if (typeof showNotif === 'function') showNotif('🛡️ Master Oswin gives you a Wood Shield (+3 DEF) — it is on your arm.', '#ffe9a8');
      var L = ZFWIN.lamb || { x: ws.player.x + 60, y: ws.player.y }; ZFWIN.W = { m: ZFWIN.wolf(ws, L.x + 190, L.y + 70, 2), hp0: ps.hp, t0: Date.now() + 4000 };
      if (typeof ZR166 !== 'undefined') ZR166._fwSaid = 1;
      ZFWIN.card((helped ? 'There — off it goes. ' : 'Ha! Look at it run. ') + 'You stood your ground. Now learn to hold it: here, your first shield — a Wood Shield, already on your arm.');
      ZFWIN.card('Another is creeping up. Hold Shift and let it bite the wood, then answer with your blade.');
      setTimeout(function () { try { if (typeof ZLES !== 'undefined') ZLES.teach('shield'); } catch (e) {} }, 2500); };
    // Sigurd first, Oswin after
    var d0 = ZFWIN.done; ZFWIN.done = function (ws) { var ps = ws.playerState; ps.firstWin = 4; ps.lamb = 1; ZFWIN.W = null; try { if (ws._save) ws._save(); } catch (e) {}
      ZPT1227.oswinLast = { t: 'Good. The wood takes the bite, and you give it back. And look — the lambs are safe in their field, thanks to you.', at: Date.now() }; };
    setInterval(function () { var O = ZPT1227.oswinLast; if (!O) return; var paid = ZPT1227.sigPaid || typeof ZSHEP === 'undefined' || !ZSHEP.on, late = Date.now() - O.at > 40000;
      if ((paid || late) && !(typeof ZDLG !== 'undefined' && ZDLG.open)) { ZPT1227.oswinLast = null; ZFWIN.card(O.t); } }, 300);
    if (typeof ZF170 !== 'undefined' && ZF170.says) { var s0 = ZF170.says; ZF170.says = function (who, L, o, done) { if (typeof ZSHEP !== 'undefined' && who === ZSHEP.NAME && L === ZSHEP.LINES) { var d = done; done = function () { if (d) d.apply(this, arguments); setTimeout(function () { ZPT1227.sigPaid = 1; }, 600); }; } return s0.call(ZF170, who, L, o, done); }; }
    if (typeof ZSHEP !== 'undefined' && ZSHEP.LINES) { ZSHEP.LINES = ['Is it gone? Truly gone?', 'That wolf has been circling my lambs for three nights. I hid behind the wall like a frightened hen — and you stood your ground and saved my sheep.', 'Here — forty gold, for the flock you saved. It is all my purse holds, and it is yours. Buy yourself a proper blade; Brask will show you how to swing it.'];
      ZSHEP.AFTER = ['The lambs are safe in their field because of you. They follow you with their eyes, you know.', 'If you see wolf tracks on the north road, tell Oswin. And thank you, again.']; }
  }, 0); })();
// ═══════════════════════════════════════════════════════════════════════
// ║ 2. THE HERO WASHED WHITE (Kris, Dec 27, the Green at the start: the hero pale green-white and soft, in a lighter blob — "i still have
// ║    hero coloration issues"). Round 173 (ZHI173) kept the hero out of the realm's colour grade with a colour-matrix FILTER on his
// ║    container. On Phaser 4 a container filter draws him into an off-screen picture first and then onto the world; on some graphics
// ║    cards that copy comes back pale (alpha taken twice) and soft, with a lighter patch round him — the same fault round 177c found in
// ║    the outline's stamp. The grade the filter undoes is a gentle lift (about ×1.12–1.22 per channel, offsets under 0.05), so its inverse
// ║    is all but a plain darkening per channel: that is now a TINT on his pictures — no filter, no off-screen copy, nothing to go pale.
// ║    (The hurt flash keeps working: a picture mid-flash is left alone until the flash ends.)  ?pt1227=0 for the filter again.  Bible B6.
// ═══════════════════════════════════════════════════════════════════════
ZPT1227.heroTint = function (ws) { try { if (!ws || !ws.player || !ws.player.cont) return; var C = ws.player.cont, cam = ws.cameras && ws.cameras.main, R = cam && cam._zlr;
    if (C._zhiCm) { try { if (C.filters && C.filters.internal && C.filters.internal.remove) C.filters.internal.remove(C._zhiCm); else C._zhiCm.active = false; } catch (e) { try { C._zhiCm.active = false; } catch (e2) {} } C._zhiCm = null; }
    var col = 0xffffff; if (R && R.cm && R.cm.colorMatrix && R.cm.colorMatrix._matrix) { var M = R.cm.colorMatrix._matrix, inv = typeof ZHI173 !== 'undefined' ? ZHI173.inv(M) : null;
      if (inv) { var ch = function (v) { return Math.max(0, Math.min(255, Math.round(255 * Math.min(1, v)))); }; col = (ch(inv[0] + inv[1] + inv[2]) << 16) | (ch(inv[5] + inv[6] + inv[7]) << 8) | ch(inv[10] + inv[11] + inv[12]); } }
    (C.list || []).forEach(function (o) { if ((o.type !== 'Image' && o.type !== 'Sprite') || !o.setTint || o._zhT != null || o._zolSkip) return; if (o._pt1227c === col && o.tintTopLeft === col) return;
      if (typeof ZENG !== 'undefined') ZENG.tint(o, col); else o.setTint(col); o._pt1227c = col; }); } catch (e) {} };
(function () { if (!ZPT1227.on) return; setTimeout(function () { if (typeof ZHI173 !== 'undefined') ZHI173.on = false;
  if (typeof WorldScene !== 'undefined') { var P = WorldScene.prototype, u0 = P.update; P.update = function () { var r = u0 ? u0.apply(this, arguments) : undefined; ZPT1227.heroTint(this); return r; }; } }, 0); })();
// ═══════════════════════════════════════════════════════════════════════
// ║ 4. NOTHING STANDS IN ANYTHING (Kris, Dec 27: "we need to check for and fix whenever we have overlapping objects, like this lamp and
// ║    the clothing rack"). The village's street lanterns are placed by rule (one by each building, 5 tiles apart); the rule never looked
// ║    at what already stood there, so a lantern could grow out of a clothes rack, a cart, a sign or a building's wall. Now, once the
// ║    lanterns are placed, each is checked against every standing picture near it (their footprints: the bottom of each picture, where
// ║    it meets the ground): a lantern that overlaps one is moved to the nearest clear spot within 2 tiles (its glow and light pool with
// ║    it), or taken away if there is none.  ZPT1227.overlaps(ws) lists what still overlaps (used by tests/test_pt1227.py).  Bible W7.
// ═══════════════════════════════════════════════════════════════════════
ZPT1227.foot = function (o) { var dw = o.displayWidth, dh = o.displayHeight, x0 = o.x - o.originX * dw, bot = o.y + (1 - o.originY) * dh, w = dw * 0.6, h = Math.min(Math.max(10, dh * 0.22), 26);
  return { x: x0 + (dw - w) / 2, y: bot - h, r: x0 + (dw + w) / 2, b: bot }; };
ZPT1227.hit = function (a, b) { return a.x < b.r && a.r > b.x && a.y < b.b && a.b > b.y; };
ZPT1227.standing = function (ws, skip) { var out = []; ws.children.list.forEach(function (o) { if (o.type !== 'Image' || !o.visible || o.blendMode !== 0 || (o.scrollFactorX !== undefined && o.scrollFactorX !== 1)) return; if (skip && skip.indexOf(o) >= 0) return;
    var k = (o.texture && o.texture.key) || ''; if (!o._zcv && !(/^zs_/.test(k) && o.depth > 1 && o.depth < 11.2)) return; if (/^zs_(rn_logo|logo|vt|rug|ed_|gr_|path|road|rd)/.test(k)) return;
    if (o.displayHeight < 18) return; out.push(o); }); return out; };
ZPT1227.overlaps = function (ws, list) { var Q = ws._v160, L = list || (Q && Q.lamps) || [], S = ZPT1227.standing(ws, L), out = [];
  L.forEach(function (im) { if (!im || !im.scene) return; var f = ZPT1227.foot(im); S.forEach(function (o) { if (Math.abs(o.x - im.x) > 400 || Math.abs(o.y - im.y) > 400) return; if (ZPT1227.hit(f, ZPT1227.foot(o))) out.push([im.texture.key, o.texture.key, Math.round(im.x), Math.round(im.y)]); }); });
  return out; };
ZPT1227.unclutter = function (ws) { var Q = ws._v160; if (!Q || !Q.lamps) return; Q.pt1227 = 1;      /* run again every 3 s: the pictures round a lantern stream in as you walk (the Smeltery's came after the lanterns) */ var S = ZPT1227.standing(ws, Q.lamps), moved = 0, gone = 0, T = TILE;
  var clear = function (f, self) { if (S.some(function (o) { return Math.abs(o.x - f.x) < 400 && ZPT1227.hit(f, ZPT1227.foot(o)); })) return false; return Q.lamps.every(function (k) { return k === self || !k.scene || !ZPT1227.hit(f, ZPT1227.foot(k)); }); };
  var OFF = [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [1.5, 0], [-1.5, 0], [1, 1], [-1, 1], [1, -1], [-1, -1], [2, 0], [-2, 0], [0, 2]];
  Q.lamps.slice().forEach(function (im) { if (!im.scene) return;      /* the great gate lamps too (one stood in the Smeltery) */ var f0 = ZPT1227.foot(im); if (clear(f0, im)) return;
    for (var i = 1; i < OFF.length; i++) { var dx = OFF[i][0] * T, dy = OFF[i][1] * T, f = { x: f0.x + dx, y: f0.y + dy, r: f0.r + dx, b: f0.b + dy };
      var ok = clear(f, im) && (typeof Z3 === 'undefined' || !Z3.free || Z3.free(ws, im.x + dx, im.y + dy - 4));
      if (ok) { [im, im._v160g, im._v161p].forEach(function (o) { if (o && o.scene) { o.x += dx; o.y += dy; } }); if (im.setDepth && typeof WR_DEPTH === 'function') im.setDepth(WR_DEPTH(im.y)); moved++; return; } }
    [im._v160g, im._v161p, im].forEach(function (o) { try { if (o) o.destroy(); } catch (e) {} }); Q.lamps.splice(Q.lamps.indexOf(im), 1); gone++; });
  ZPT1227.uncl = { moved: moved, gone: gone }; };
(function () { if (!ZPT1227.on) return; setTimeout(function () { if (typeof ZLAMP1223 === 'undefined' || !ZLAMP1223.thin) return; var t0 = ZLAMP1223.thin;
  ZLAMP1223.thin = function (ws) { var r = t0.apply(this, arguments); try { var Q = ws && ws._v160; if (Q && Q.thin1223) ZPT1227.unclutter(ws); } catch (e) {} return r; }; 
  setInterval(function () { try { var ws = game.scene.getScene('World'); if (ws && ws.sys && ws.sys.isActive() && ws._v160 && ws._v160.thin1223) ZPT1227.unclutter(ws); } catch (e) {} }, 3000); }, 30); })();
// ═══════════════════════════════════════════════════════════════════════
// ║ 5. EVERY SIDE QUEST IN THE QUEST LIST (Kris, Dec 27: "after talking to oswin in the guild hall, we got 3 new side quests at the very
// ║    beginning, but they don't show up anywhere in the quests pop-up"). The map's "Your quests" list took a side quest only when it
// ║    could say where its next step is; a villager's request whose next place was not known yet (a giver not standing in the world, a
// ║    riddle not yet hinted) was left out. Now every side quest you hold is listed — at its place when it has one, otherwise at the
// ║    person who gave it (or the Green), with what to do next.
// ═══════════════════════════════════════════════════════════════════════
(function () { if (!ZPT1227.on) return; setTimeout(function () { if (typeof ZCURQ === 'undefined' || !ZCURQ.side || ZCURQ.side._pt1227) return; var s0 = ZCURQ.side;
  ZCURQ.side = function (ws) { var out = s0.apply(this, arguments); try { var ps = ws.playerState; if (typeof ZNPCQ === 'undefined' || !ps) return out; var have = {}; out.forEach(function (s) { have[s.id] = 1; });
      ZNPCQ.Q.forEach(function (q) { var S = ZNPCQ.st(ps, q.id); if (!S || S.done || have['nq:' + q.id]) return; var G = ZNPCQ.NPC[q.giver] || {}, w = null; try { w = ZNPCQ.whereIs(ws, q.giver); } catch (e) {}
        var st = q.steps[S.s] || {}, x = w ? w.x : (CENTER_X + 0.5) * TILE, y = w ? w.y : (CENTER_Y + 0.5) * TILE;
        out.push({ id: 'nq:' + q.id, x: x, y: y, ic: q.riddle ? '🧩' : '💬', title: q.name, sub: (st.sub || st.remind || 'ask ' + (G.n || 'the one who asked')) + (w ? '' : ' · ' + (G.n || '')) }); }); } catch (e) {} return out; };
  ZCURQ.side._pt1227 = 1; }, 900); })();
// ═══════════════════════════════════════════════════════════════════════
// ║ 6. ONE PLACE FOR QUESTS, ONE FOR THE MAP (Kris, Dec 27: "there are 2 different places for seeing the saga and side quests … lets have
// ║    the 'saga' tab open when first speaking to Oswin, and have 'side-quests' on the left … rename 'Map & Quests' to 'Map & Saga' and
// ║    'Saga' to 'Quests'. The right of 'Quests' should then be named 'The Saga Quests' … these are the ones that show up in the map").
// ║    · The pause strip: "Map & Saga" (the map, with the Saga's steps on it) and "Quests" (the journal).
// ║    · The journal: Side quests on the left (you start with them), "The Saga Quests" on the right.
// ║    · After Oswin's first talk the menu opens on Quests, not the map.
// ═══════════════════════════════════════════════════════════════════════
ZPT1227.NAMES = { map: 'Map & Saga', saga: 'Quests' };
(function () { if (!ZPT1227.on) return;
  var rename = function () { if (typeof ZPAUSE === 'undefined' || !ZPAUSE.TABS) return false; var M = ZPAUSE.tab('map'), S = ZPAUSE.tab('saga'); if (!M || !S) return false; if (M.n === ZPT1227.NAMES.map && S.n === ZPT1227.NAMES.saga) return true;
    M.n = ZPT1227.NAMES.map; S.n = ZPT1227.NAMES.saga; var i = ZPAUSE.TABS.indexOf(S); if (i > 0) { ZPAUSE.TABS.splice(i, 1); ZPAUSE.TABS.splice(ZPAUSE.TABS.indexOf(M) + 1, 0, S); }
    var old = document.getElementById('zpause'); if (old) old.remove(); return true; };
  var tries = 0, iv = setInterval(function () { if (rename() || ++tries > 60) clearInterval(iv); }, 250);
  setTimeout(function () {
    if (typeof ZJOUR !== 'undefined' && ZJOUR.html && !ZJOUR.html._pt1227) { var h0 = ZJOUR.html; ZJOUR.html = function () { return String(h0.apply(this, arguments)).replace('<h3>📜 The Saga</h3>', '<h3>📜 The Saga Quests</h3>'); }; ZJOUR.html._pt1227 = 1; }
    if (typeof ZOSW !== 'undefined' && ZOSW.journal && !ZOSW.journal._pt1227) { var j0 = ZOSW.journal; ZOSW.journal = function (ws) { if (typeof ZPAUSE !== 'undefined' && ZPAUSE.on && ZPAUSE.can && ZPAUSE.can() && ZPAUSE.tab('saga')) { try { ZPAUSE.go('saga'); return; } catch (e) {} } return j0.apply(this, arguments); }; ZOSW.journal._pt1227 = 1; }
    var st = document.createElement('style'); st.textContent = '#quest-list-container .zj{flex-direction:row-reverse}'; document.head.appendChild(st);
  }, 1500); })();
// ═══════════════════════════════════════════════════════════════════════
// ║ 7. THE MUSIC (Kris, Dec 27: "the music stays on battle music the entire time while reading the NPC dialogue (oswin and sigurd) … go
// ║    back to more peaceful, chill music during dialogues"; "when i was in the guild hall for a few minutes, the music stopped. let's make
// ║    sure we have music on a loop so things don't go silent").  Bible K-R1, K-R2.
// ║    · A dialogue pauses the World, and a paused World chose no music at all — so the fight's music played on under the whole talk. Now a
// ║      paused World still chooses, and while anyone is talking (or a fight has been over for 2 s) it is the place's calm music: the
// ║      village's by day or night, the realm's outside. The fight music still comes in fast when a fight starts.
// ║    · A piece that ends or stalls (a cue without a loop point, a stream the browser dropped, a tab that came back) is started again within
// ║      2 s — the same cue, its other take when it has one. ZPT1227.silent counts how often that was needed (tests/test_pt1227.py).
// ═══════════════════════════════════════════════════════════════════════
ZPT1227.silent = 0;
(function () { if (!ZPT1227.on) return; setTimeout(function () { if (typeof ZAUDIO === 'undefined' || !ZAUDIO.decide || ZAUDIO.decide._pt1227) return; var d0 = ZAUDIO.decide;
  ZAUDIO.decide = function () { var r = d0.apply(this, arguments); try { var S = game.scene, ws = S.getScene('World'), talking = (typeof ZDLG !== 'undefined' && ZDLG.open) || (typeof ZF170 !== 'undefined' && ZF170._talk);
      var worldPaused = !r && ws && ws.player && S.isPaused('World') && !S.isActive('Building') && !S.isActive('Dungeon') && !S.isActive('Island');
      if (worldPaused || (r && r.m === 'mu_fight' && (talking || Date.now() - (ZAUDIO._fightT || 0) > 2000 && !talking && !ZPT1227.fightNow(ws)))) {
        var ps = ws.playerState || {}, x = ws.player.x, y = ws.player.y, night = (ws._night || 0) > 0.5;
        if (typeof _inVillagePx === 'function' && _inVillagePx(x, y, 4)) return { m: ps.spiritsHome ? 'mu_green' : night ? 'mu_village_night' : 'mu_village_day', a: night ? 'am_meadow_night' : 'am_village' };
        var q = typeof getTileSection === 'function' ? getTileSection(Math.floor(x / TILE), Math.floor(y / TILE)) || 1 : 1;
        return { m: ZAUDIO.realmCue[q] + (night ? '_night' : '_day'), a: ZAUDIO.realmAmb[q] === 'am_meadow' ? (night ? 'am_meadow_night' : 'am_meadow_day') : ZAUDIO.realmAmb[q] }; } } catch (e) {} return r; };
  ZAUDIO.decide._pt1227 = 1;
  /* a dialogue may hold the game's own tick (a modal): the music is chosen again when a talk starts and ends */
  setInterval(function () { try { var t = typeof ZDLG !== 'undefined' && !!ZDLG.open; if (t !== ZPT1227._wasTalk) { ZPT1227._wasTalk = t; if (ZAUDIO.on && ZAUDIO.idx && !(typeof ZSFX !== 'undefined' && (ZSFX.muted || !ZSFX._unlocked))) { var d = ZAUDIO.decide(); if (d) { ZAUDIO.music(d.m, 2); ZAUDIO.ambience(d.a); } } } } catch (e) {} }, 400);
  /* the watchdog: never silent */
  setInterval(function () { try { var M = ZAUDIO.mus; if (!M || !ZAUDIO.on || (typeof ZSFX !== 'undefined' && (ZSFX.muted || !ZSFX._unlocked)) || (typeof document !== 'undefined' && document.hidden)) return; var e = M.els[M.cur]; if (!e) return;
      var stuck = e.ended || (e.paused && e.readyState >= 2) || (e.duration && e.currentTime >= e.duration - 0.05 && !M.loop);
      if (stuck) { M._stuck = (M._stuck || 0) + 1; if (M._stuck >= 2) { ZPT1227.silent++; var id = M.id; ZAUDIO.cue = null; ZAUDIO.music(id, 1); } } else M._stuck = 0; } catch (e) {} }, 1000);
}, 0); })();
ZPT1227.fightNow = function (ws) { try { var x = ws.player.x, y = ws.player.y; return (ws.worldMonsters || []).some(function (m) { return m && !m.dead && m._engT && Date.now() - m._engT < 5000 && Math.hypot(m.x - x, m.y - y) < 420; }); } catch (e) { return false; } };
// ═══════════════════════════════════════════════════════════════════════
// ║ 8. THINGS PEOPLE USE ARE PEOPLE-SIZED (Kris, Dec 27: "the boots and cloaks rack in oswin's guild hall are too small … make a bible verse
// ║    … that looks for and corrects the size of objects that are related to people, for instance people using boots that are properly
// ║    sized"). The rooms' painted extras (27zn: the trade's pieces ig_*, the season's piece is_*) were fitted to the width of one floor
// ║    tile, so a rack of cloaks stood 36 px tall beside a 54 px hero. Every piece made for people — clothes, cloaks and boots on pegs, racks,
// ║    stands, mannequins, mirrors, chairs, dummies, ladders — now stands at least its share of a person's height (P = the hero's drawn
// ║    figure, 54 px in rooms): Bible M10.  ZPT1227.PEOPLE lists them (share of P); tests/test_pt1227.py walks every room and checks.
// ═══════════════════════════════════════════════════════════════════════
ZPT1227.P = 54;
ZPT1227.PEOPLE = { is_guild_sp: 1.0, is_house_sp: 0.95, is_shop_su: 0.9, is_shop_wi: 0.9, is_forge_sp: 0.95, is_forge_su: 1.0, is_forge_wi: 0.95, is_guild_wi: 0.95, is_guild_bl: 1.0,
  is_stables_su: 0.9, is_stables_wi: 0.95, is_armory_su: 0.95, is_armory_au: 1.0, is_armory_wi: 1.0, is_clothing_sp: 1.0, is_clothing_su: 1.0, is_clothing_au: 0.9, is_clothing_wi: 1.0, is_clothing_bl: 1.0,
  ig_clothing_1: 1.05, ig_clothing_2: 1.15, ig_clothing_3: 1.05, ig_clothing_6: 1.15, ig_armory_1: 1.05, ig_armory_3: 0.9, ig_armory_4: 1.05, ig_armory_5: 1.0, ig_forge_1: 0.95, ig_forge_2: 1.1, ig_forge_5: 1.0,
  ig_guild_2: 1.0, ig_guild_3: 0.95, ig_stables_3: 0.95, ig_tavern_5: 0.95, ig_library_3: 1.2, ig_library_5: 0.9, ig_glimmerhall_6: 1.15, ig_merchant_5: 1.0, if_guild_chair: 1.0 };
ZPT1227.sizeRoom = function (m) { if (!m || !m.sprites || typeof ZScn === 'undefined' || !ZScn.sprite) return 0; var n = 0;
  for (var i = 0; i < m.sprites.length; i++) { var sp = m.sprites[i], k = sp && sp.zid && ZPT1227.PEOPLE[String(sp.zid).replace(/_\d+$/, '')] || (sp && sp.zid && ZPT1227.PEOPLE[sp.zid]); if (!k || !sp.zh) continue;
    var want = Math.round(ZPT1227.P * k); if (sp.zh >= want - 1) continue; var L = m.sprites.length, Z = ZScn.sprite(m, sp.zid, sp.x, sp.y - 4, want, { shw: 0.25 }); if (!Z || m.sprites.length !== L + 1) continue;
    var nw = m.sprites.pop(); Object.keys(sp).forEach(function (kk) { if (!(kk in nw)) nw[kk] = sp[kk]; }); nw.zh = Z.h; m.sprites[i] = nw; n++; }
  return n; };
(function () { if (!ZPT1227.on) return; setTimeout(function () { if (typeof buildInterior === 'undefined' || buildInterior._pt1227) return; var b0 = buildInterior;
  buildInterior = function () { var m = b0.apply(this, arguments); try { ZPT1227.sized = (ZPT1227.sized || 0) + ZPT1227.sizeRoom(m); } catch (e) {} return m; }; buildInterior._pt1227 = 1; }, 0); })();
// ═══════════════════════════════════════════════════════════════════════
// ║ 9. THE ROOT OF THE PALE HERO (Kris, Dec 27, again on the Green: "we really need to fix this … looking for a root cause to this problem
// ║    as it keeps coming up"). Measured: whenever the hero stands just north of the village waystone or a glowing runestone, a teal
// ║    additive glow (the stone's own 'glow', 120–140 px, alpha 0.2–0.5) is depth-sorted by the STONE's foot — one hair above the hero's —
// ║    so it is drawn OVER him and adds teal-white light to every pixel of him: the washed, see-through hero of every report (B6, R-1, run
// ║    4 V12, run 5 V9). The same holds for any additive light in the world's sorted band (lamp pools, crystal glows, rune stones, the
// ║    Green's tree). The rule now (Bible B6-R): no additive light is ever drawn over the hero — a glow in the sorted band that overlaps him
// ║    is put just under him while it does, and goes back when he walks on. Lights still light the ground and the things round him.
// ║    ZPT1227.glowOver(ws) lists any that would still be over him (tests/test_pt1227.py sweeps the village).
// ═══════════════════════════════════════════════════════════════════════
ZPT1227.adds = function (ws) { var f = ws.game.loop.frame, nc = ws.children.list.length; if (ws._pt1227A && f - ws._pt1227A.f < 12 && ws._pt1227A.n === nc) return ws._pt1227A.L; var L = [];      /* n: a chunk just shown brings its lights with it, so the list is read again at once */
  ws.children.list.forEach(function (o) { if (o.blendMode === 1 && o.type !== 'Graphics' && o.depth > 0.5 && o.depth < 11.5 && (o.scrollFactorX === undefined || o.scrollFactorX === 1)) L.push(o); });
  ws._pt1227A = { f: f, L: L, n: nc }; return L; };
ZPT1227.heroBox = function (ws) { var p = ws.player; return { x: p.x - 22, y: p.y - 60, r: p.x + 22, b: p.y + 8 }; };
ZPT1227.glowGuard = function (ws) { try { if (!ws.player || !ws.player.cont) return; var c = ws.player.cont, hd = c.depth, B = ZPT1227.heroBox(ws), P = ws.player;
    ZPT1227.adds(ws).forEach(function (o) { if (!o.scene || !o.visible) return; if (Math.abs(o.x - P.x) > 400 || Math.abs(o.y - P.y) > 400) { if (o._pt1227d !== undefined) { o.setDepth(o._pt1227d); o._pt1227d = undefined; } return; }
      var dw = o.displayWidth, dh = o.displayHeight, x0 = o.x - o.originX * dw, y0 = o.y - o.originY * dh, over = !(x0 + dw < B.x || x0 > B.r || y0 + dh < B.y || y0 > B.b);
      var base = o._pt1227d !== undefined ? o._pt1227d : o.depth;
      if (over && base >= hd - 0.0004) { if (o._pt1227d === undefined) o._pt1227d = o.depth; o.setDepth(hd - 0.0005); }
      else if (o._pt1227d !== undefined && !over) { o.setDepth(o._pt1227d); o._pt1227d = undefined; } }); } catch (e) {} };
ZPT1227.glowOver = function (ws) { var c = ws.player.cont, hd = c.depth, B = ZPT1227.heroBox(ws), L = ws.children.list, ci = L.indexOf(c), out = [];
  L.forEach(function (o, i) { if (o.blendMode !== 1 || !o.visible || o === c) return; if (o.scrollFactorX !== undefined && o.scrollFactorX !== 1) return; var b; try { b = o.getBounds(); } catch (e) { return; }
    if (b.right < B.x || b.x > B.r || b.bottom < B.y || b.y > B.b) return; if (o.depth > hd || (o.depth === hd && i > ci)) out.push([o.texture && o.texture.key, +o.depth.toFixed(4), Math.round(o.alpha * 100) / 100]); }); return out; };
(function () { if (!ZPT1227.on) return; setTimeout(function () { if (typeof WorldScene === 'undefined') return; var P = WorldScene.prototype, u0 = P.update;
  P.update = function () { var r = u0 ? u0.apply(this, arguments) : undefined; ZPT1227.glowGuard(this); return r; }; }, 0); })();
// ═══════════════════════════════════════════════════════════════════════
// ║ 10. VILLAGE FOLK WALK LIKE PEOPLE (Kris, Dec 27: Elder Runa "goes in an unrealistic loop walking to the left … and then popping over to
// ║     the right"; "runa is talking about the waystone, but she is not near it. need to reposition her").  Bible N-M (NPC movement).
// ║     · A villager whose next step is blocked (a wall, a fence, a building's foot) kept its walking pose facing the blocked way, waited a
// ║       second and tried the same step again — or turned on the spot to a new aim the other side: walking in place to the left, then
// ║       snapping round to the right. Now a blocked villager stands still (idle) for a moment and picks a new aim it can actually reach
// ║       (checked along the way), and never aims outside its own patch.
// ║     · Elder Runa's patch is beside the village waystone she teaches you (1–2 tiles from it, never on it), so her lesson about the
// ║       stones is given by the stones.
// ║     · ZPT1227.npcJumps counts any villager moved more than a tile in one step (tests/test_pt1227.py watches for it).
// ═══════════════════════════════════════════════════════════════════════
ZPT1227.npcJumps = 0;
ZPT1227.runaHome = function (ws) { try { var W = (ws.wd.waystones || []).find(function (w) { return w.id === 'ws_village'; }); if (!W) return null; var wx = (W.x + 0.5) * TILE, wy = (W.y + 0.5) * TILE;
    var C = [[-2.5, 1.6], [-2.9, 0.8], [2.6, 1.6], [-1.6, 2.6], [0, 3.0], [2.9, 0.8], [-3.2, 1.8]]; for (var i = 0; i < C.length; i++) { var x = wx + C[i][0] * TILE, y = wy + C[i][1] * TILE; if (ws._canGo(x, y, null)) return { x: x, y: y }; } } catch (e) {} return null; };
(function () { if (!ZPT1227.on) return; setTimeout(function () { if (typeof WorldScene === 'undefined') return; var P = WorldScene.prototype;
  var i0 = P._villageFolkInit; if (i0) P._villageFolkInit = function () { var r = i0.apply(this, arguments); try { var f = (this._folk || []).find(function (q) { return q.F.id === 'vf_elder'; }), H = f && ZPT1227.runaHome(this);
      if (H) { var moved = Math.hypot(f.hx - H.x, f.hy - H.y) > TILE * 3; f.hx = H.x; f.hy = H.y; f._r = 1.0; if (moved || !f._pt1227) { f.x = f.tx = H.x; f.y = f.ty = H.y; f.im.setPosition(H.x, H.y + 12).setDepth(WR_DEPTH(H.y)); f.npc.x = H.x; f.npc.y = H.y; } f._pt1227 = 1; } } catch (e) {} return r; };
  P._villageFolkTick = function (dt) { if (!this._folk || !this._folk.length) return; var self = this, px = this.player.x, py = this.player.y;
    this._folk.forEach(function (f) { var near = Math.hypot(px - f.x, py - f.y) < TILE * 1.8; if (!f.im || !f.im.active) return;
      if (near) { if (f.im.setFlipX) f.im.setFlipX(px < f.x); return; }
      var R = (f._r || f.F.r) * TILE, aim = function () { for (var t = 0; t < 8; t++) { var a = Math.random() * Math.PI * 2, d = (0.3 + Math.random() * 0.7) * R, x = f.hx + Math.cos(a) * d, y = f.hy + Math.sin(a) * d, ok = true;
            /* Dec 27 (Kris: "elder runa goes behind the rune in a very weird way. NPCs should have the same rule as the hero"): never aim for a spot right behind something standing — the ground just below it must be open */
            if (!self._canGo(x, y + TILE * 0.7, null) || !self._canGo(x, y + TILE * 1.2, null)) ok = false;
            for (var s = 1; s <= 4 && ok; s++) { if (!self._canGo(f.x + (x - f.x) * s / 4, f.y + (y - f.y) * s / 4, null)) ok = false; } if (ok) { f.tx = x; f.ty = y; return true; } } f.tx = f.x; f.ty = f.y; return false; };
      if (f.wait > 0) { f.wait -= dt; if (f.wait <= 0 && !aim()) f.wait = 2 + Math.random() * 2; return; }
      var dx = f.tx - f.x, dy = f.ty - f.y, L = Math.hypot(dx, dy); if (L < 2) { f.wait = 2 + Math.random() * 4; CHX.busy(f.im, 1.2); return; }
      var sp = f.F.id.indexOf('kid') > 0 ? 46 : 26, nx = f.x + dx / L * Math.min(L, sp * dt), ny = f.y + dy / L * Math.min(L, sp * dt);
      if (self._canGo(nx, ny, null)) { if (f._lx !== undefined && Math.hypot(nx - f._lx, ny - f._ly) > TILE) ZPT1227.npcJumps++; f._lx = nx; f._ly = ny; f.x = nx; f.y = ny; f.im.setPosition(nx, ny + 12).setDepth(WR_DEPTH(ny)); if (Math.abs(dx) > 1) f.im.setFlipX(dx < 0); f.npc.x = nx; f.npc.y = ny; }
      else { f.tx = f.x; f.ty = f.y; f.wait = 1.2 + Math.random() * 2; CHX.busy(f.im, 1.0); } }); };
}, 0); })();

// ═══════════════════════════════════════════════════════════════════════
// ║ 11. THE OUTLINE BEHIND THE WAYSTONE (Kris, Dec 27: "i'm not getting the light blue outline when behind the waystone like i should").
// ║     The outline (10o ZOL) only answers to pictures marked as able to stand in front (_zcv). Painted pieces placed one by one in the
// ║     village were marked by a list of name prefixes (27zzzzZK STAND) that left out the waystones and runestones (rn_), the street
// ║     lanterns (lt7_), the well and the notice board. Now every painted piece standing in the world's sorted band that is taller than
// ║     the hero's head (60 px) is one that can stand in front — whatever its name.  Bible W4-R; the walk-round sweep (W6) checks it.
// ═══════════════════════════════════════════════════════════════════════
(function () { if (!ZPT1227.on) return; setTimeout(function () { if (typeof ZST1223 === 'undefined') return;
  ZST1223.STAND = /^zs_/; var c0 = ZST1223.cover; ZST1223.cover = function (ws) { try { if (!ws._pt1227cv) { ws._pt1227cv = 1; ws.children.list.forEach(function (o) { o._zcvNo = 0; }); } } catch (e) {} return c0.apply(this, arguments); };
  if (typeof WorldScene !== 'undefined') { var P = WorldScene.prototype, u0 = P.update; P.update = function () { var r = u0 ? u0.apply(this, arguments) : undefined; try { var f = this.game.loop.frame; if (f % 40 === 0) { this.children.list.forEach(function (o) { if (o._zcvNo && o.type === 'Image' && o.texture && /^zs_/.test(o.texture.key) && o.blendMode === 0 && o.depth >= 1 && o.depth <= 10.5 && (o.displayHeight || 0) >= 60) { o._zcvNo = 0; o._zcv = true; } }); } } catch (e) {} return r; }; }
}, 0); })();
// ═══════════════════════════════════════════════════════════════════════
// ║ 12. HALLVARD AND HIS BOARD (Kris, Dec 27: "hallvard doesn't work like a normal NPC, he doesn't move, and you can walk through him …
// ║     we shouldn't have this board at the very beginning of the game, let's only have it come up once you have left the village and got
// ║     to your first adventure site").
// ║     · The board and Hallvard appear only once you have been inside your first adventure site (ps.pt1227Site; an older save that has
// ║       already cleared a site counts).
// ║     · Hallvard walks: a slow pace or two along the board and back, pausing to look it over, turning as he goes, a small step-bob — and he
// ║       is solid: you are kept a body's width from him, as from any villager. Tab beside him or the board opens his board.
// ║     The rune lights on the Green's standing stones no longer flare or dim as you come close (Kris: "when i walk close to the runes at the
// ║     edge of the green, their light turns off") — they keep their own slow breath.
// ═══════════════════════════════════════════════════════════════════════
ZPT1227.siteSeen = function (ps) { return !!(ps && (ps.pt1227Site || (ps.completedQuests || []).length || (ps.castlesDone || []).length || (ps.mageDone || []).length)); };
(function () { if (!ZPT1227.on) return; setTimeout(function () {
  if (typeof DungeonScene !== 'undefined') { var dc = DungeonScene.prototype.create; DungeonScene.prototype.create = function () { var r = dc.apply(this, arguments); try { var ws = this.worldScene || game.scene.getScene('World'); if (ws && ws.playerState) ws.playerState.pt1227Site = 1; } catch (e) {} return r; }; }
  if (typeof ZT172 !== 'undefined') { var d0 = ZT172.draw; ZT172.draw = function (ws) { if (!ZPT1227.siteSeen(ws.playerState)) return; d0.apply(this, arguments); var D = ws._t172d; if (D && D.man && !D.walk) { D.walk = { hx: D.man.x, hy: D.man.y, x: D.man.x, y: D.man.y, tx: D.man.x, wait: 2, t: 0, sy: D.man.scaleY } } };
    var t0 = ZT172.tick; ZT172.tick = function () { t0.apply(this, arguments); try { var ws = game.scene.getScene('World'); if (!ws || !ws.player || !ws.sys.isActive()) return; var D = ws._t172d, W = D && D.walk, M = D && D.man; if (!W || !M || !M.scene) return; var dt = 0.1; W.t += dt;
        var P = ws.player, near = Math.hypot(P.x - W.x, P.y - W.y) < TILE * 1.6;
        if (near) { M.setFlipX(P.x < W.x); } else if (W.wait > 0) { W.wait -= dt; if (W.wait <= 0) { W.tx = W.hx + (Math.random() < 0.5 ? -1 : 1) * TILE * (0.6 + Math.random() * 1.2); if (!ws._canGo(W.tx, W.y, null)) W.tx = W.hx; } }
        else { var dx = W.tx - W.x; if (Math.abs(dx) < 2) { W.wait = 2.5 + Math.random() * 4; M.setFlipX(W.x > W.hx); } else { W.x += Math.sign(dx) * Math.min(Math.abs(dx), 2.4); M.setFlipX(dx < 0); } }
        var bob = W.wait > 0 || near ? 0 : Math.abs(Math.sin(W.t * 7)) * 2; M.setPosition(W.x, W.y - bob); if (typeof WR_DEPTH === 'function') M.setDepth(WR_DEPTH(W.y)); } catch (e) {} };
    setInterval(function () { try { var ws = game.scene.getScene('World'); if (!ws || !ws.player || !ws.sys.isActive()) return; var W = ws._t172d && ws._t172d.walk; if (!W) return; var P = ws.player, dx = P.x - W.x, dy = (P.y - W.y) * 1.6, d = Math.hypot(dx, dy), R = 18;
        if (d < R && d > 0.01) { P.x = W.x + dx / d * R; P.y = W.y + dy / d * R / 1.6; if (P.cont) P.cont.setPosition(P.x, P.y); } } catch (e) {} }, 16); }
  if (typeof WorldScene !== 'undefined') { var W = WorldScene.prototype, m0 = W._wrMount; W._wrMount = function () { var ch = m0.apply(this, arguments); try { if (ch && ch.react) ch.react.forEach(function (o) { var L = o._base; if (L && L.rune && !L.noCut) o._zbig = true; }); } catch (e) {} return ch; }; }
}, 0); })();
// ═══════════════════════════════════════════════════════════════════════
// ║ 13. A FACE FOR EVERYONE WHO SPEAKS (Kris, Dec 27: "sometimes dialogue pop-ups just show the letter for the characters name … we should
// ║     always have the NPC image shown whenever we have an image for them"). A line said without its speaker's picture id (the twin's "In
// ║     here — [Tab] at the door", many story lines) showed the first letter of the name. Now the speaker is found by name — the twins
// ║     (the other twin's painted sheet), every villager, shopkeeper, master and island folk by the name the game gives them — and only a
// ║     speaker with no painting at all keeps the letter. ZPT1227.faceless lists names that still had none (tests/test_pt1227.py).  Bible J7.
// ═══════════════════════════════════════════════════════════════════════
ZPT1227.faceless = {};
ZPT1227.faceOf = function (name) { try { var n = String(name || '').replace(/^[^A-Za-z]+/, '').trim(); if (!n) return null; var ws = game.scene.getScene('World'), ps = ws && ws.playerState, me = ps && ps.hero === 'f' ? 'f' : 'm';
    if (/^(Zola|your twin|Your twin)$/.test(n)) return me === 'f' ? 'hero_f' : 'hero_f';      /* Zola speaking is always Zola's own sheet */
    if (/^Zoldor$/.test(n)) return 'hero_m';
    if (/^(the twin|The twin|Twin)$/.test(n)) return me === 'f' ? 'hero_m' : 'hero_f';
    var M = ZPT1227._byName; if (!M) { M = ZPT1227._byName = {}; if (typeof CHAR_BY_ID !== 'undefined') Object.keys(CHAR_BY_ID).forEach(function (id) { var c = CHAR_BY_ID[id]; if (c && c.name) { M[c.name] = id; M[c.name.split(' ')[0]] = M[c.name.split(' ')[0]] || id; var core = c.name.replace(/^(Master|Elder|Old|Sergeant|Captain|Sister|Ranger|Harbormaster|Tumbler|Watchman)\s+/, ''); M[core] = M[core] || id; M[core.split(' ')[0]] = M[core.split(' ')[0]] || id; } });
      if (typeof ZNPCQ !== 'undefined') Object.keys(ZNPCQ.NPC).forEach(function (k) { var N = ZNPCQ.NPC[k]; if (N.vf && N.n) M[N.n] = M[N.n] || N.vf; });
      M['Master Oswin'] = M['Master Oswin'] || 'npc_guild'; M['Oswin'] = M['Oswin'] || 'npc_guild'; if (typeof ZSHEP !== 'undefined') M[ZSHEP.NAME] = ZSHEP.LOOK; }
    var id = M[n] || M[n.split(' ')[0]] || M[n.replace(/^(Master|Elder|Old|Sergeant|Captain|Sister|Ranger|Harbormaster|Tumbler|Watchman)\s+/, '').split(' ')[0]];
    return id && typeof ZAtlas !== 'undefined' && ZAtlas.has(id) ? id : null; } catch (e) { return null; } };
(function () { if (!ZPT1227.on) return; setTimeout(function () { if (typeof ZDLG === 'undefined' || !ZDLG.say || ZDLG.say._pt1227) return; var s0 = ZDLG.say;
  ZDLG.say = function (name, text, opt) { opt = opt || {}; if (!opt.portrait && !(opt.id && typeof ZAtlas !== 'undefined' && ZAtlas.has(opt.id))) { var id = ZPT1227.faceOf(name); if (id) opt = Object.assign({}, opt, { id: id }); else ZPT1227.faceless[name] = 1; } return s0.call(ZDLG, name, text, opt); };
  ZDLG.say._pt1227 = 1; }, 0); })();
// ═══════════════════════════════════════════════════════════════════════
// ║ 14. PEOPLE ARE SOLID (Kris, Dec 27: "when zola walks out of the library to the hall of deed, she walks directly through you. all NPCs need
// ║     to have impassible boxes, like a person would, as well as yourself, so you can't walk through NPCs, and vis-versa").  Bible W8.
// ║     Every person standing in the world — the village folk, the masters, the shepherd, Hallvard, the other twin (painted hero sheet), the
// ║     island folk — has a body: an ellipse at the feet (18 × 10 px half-axes). The hero is kept out of it as he walks, and a walking
// ║     villager stops and waits rather than step into him. A scripted walk (the twin leading you) goes round you: you are eased aside.
// ║     ZPT1227.bodies(ws) lists them; tests/test_pt1227.py walks the hero into each.
// ═══════════════════════════════════════════════════════════════════════
ZPT1227.BR = { x: 18, y: 10 };
ZPT1227.bodies = function (ws) { var out = [], P = ws.player, C = P && P.cont;
  (ws._folk || []).forEach(function (f) { if (f.im && f.im.active && f.im.visible) out.push({ x: f.x, y: f.y, f: f }); });
  var D = ws._t172d && ws._t172d.walk; if (D) out.push({ x: D.x, y: D.y });
  ws.children.list.forEach(function (o) { if (o === C || !o.visible || o.type !== 'Image' && o.type !== 'Sprite' || !o.texture) return; var k = o.texture.key || ''; if (!/^za_(heroes|village)/.test(k)) return; if (Math.abs(o.x - P.x) > 300 || Math.abs(o.y - P.y) > 300) return;
    var fy = o.y - (1 - o.originY) * o.displayHeight + o.displayHeight * 0.92; if (out.some(function (b) { return Math.abs(b.x - o.x) < 10 && Math.abs(b.y - fy) < 16; })) return; out.push({ x: o.x, y: fy - 4 }); });
  return out; };
ZPT1227.solid = function (ws) { try { var P = ws.player; if (!P || !P.cont || (ws.playerState && ws.playerState.mounted)) return; var R = ZPT1227.BR;
    ZPT1227.bodies(ws).forEach(function (b) { if (Math.abs(b.x - P.x) > 60 || Math.abs(b.y - P.y) > 40) return; var dx = (P.x - b.x) / R.x, dy = (P.y - b.y) / R.y, d = Math.hypot(dx, dy); if (d >= 1) return;
      if (d < 0.01) { dx = 0; dy = 1; d = 1; } var nx = b.x + dx / d * R.x, ny = b.y + dy / d * R.y; if (ws._canGo && !ws._canGo(nx, ny, null)) return; P.x = nx; P.y = ny; P.cont.setPosition(nx, ny); }); } catch (e) {} };
(function () { if (!ZPT1227.on) return; setTimeout(function () { if (typeof WorldScene === 'undefined') return; var Pr = WorldScene.prototype, u0 = Pr.update;
  Pr.update = function () { var r = u0 ? u0.apply(this, arguments) : undefined; ZPT1227.solid(this); return r; };
  var t0 = Pr._villageFolkTick; Pr._villageFolkTick = function (dt) { var P = this.player, R = ZPT1227.BR; if (P) (this._folk || []).forEach(function (f) { if (f.wait > 0 || f.tx === undefined) return; var dx = f.tx - f.x, dy = f.ty - f.y, L = Math.hypot(dx, dy) || 1, nx = f.x + dx / L * 6, ny = f.y + dy / L * 6;
      if (Math.hypot((nx - P.x) / (R.x * 1.4), (ny - P.y) / (R.y * 1.4)) < 1) { f.tx = f.x; f.ty = f.y; f.wait = 1.5; } }); return t0.apply(this, arguments); }; }, 0); })();
// ═══════════════════════════════════════════════════════════════════════
// ║ 15. NO AUTUMN IN THE THAW (Kris, Dec 27: the Hall of Deeds "has orange leaves, which shouldn't be there as its spring"). The world's
// ║     drifting leaves (05d ZWE.CRIT.leaves) were always autumn-orange and red; the page's leaf layer fell back to autumn whenever the
// ║     season was not one it knew. Now both follow the season: green leaves and white petals in the thaw and summer, the reds and golds
// ║     only in autumn, frost in winter, petals in Freya's spring.  Bible C9-R.
// ═══════════════════════════════════════════════════════════════════════
ZPT1227.LEAF = { sp: ['ed_leaf_green', 'air_petal_white'], su: ['ed_leaf_green'], au: ['ed_leaf_autumn', 'ed_leaf_red', 'air_leaf_gold'], wi: ['air_frost'], bl: ['air_petal_pink', 'air_petal_white'] };
(function () { if (!ZPT1227.on) return; setTimeout(function () {
  if (typeof ZAIR1223 !== 'undefined') { var se0 = ZAIR1223.season; ZAIR1223.season = function () { var s = typeof ZSEASON !== 'undefined' && ZSEASON.on ? ZSEASON.cur : null; return ZAIR1223.SETS[s] ? s : 'sp'; }; }
  if (typeof ZWE !== 'undefined' && ZWE.CRIT && ZWE.critTex) { var c0 = ZWE.critTex; ZWE.critTex = function (scene, f) { if (f === 'leaves') { var s = typeof ZSEASON !== 'undefined' && ZSEASON.on ? ZSEASON.cur : 'sp', L = ZPT1227.LEAF[s] || ZPT1227.LEAF.sp, keep = ZWE.CRIT.leaves; ZWE.CRIT.leaves = L; try { return c0.apply(this, arguments); } finally { ZWE.CRIT.leaves = keep; } } return c0.apply(this, arguments); }; }
}, 0); })();
// ═══════════════════════════════════════════════════════════════════════
// ║ 16. NO SMOKE ON THE GREEN (Kris, Dec 27: "the hall of deeds still has weird smoke type stuffs coming off it right below it (which needs to
// ║     be removed)"). The soft gray puffs below the Hall of Deeds are not smoke: they are the world painter's marsh and shallow-water edge
// ║     fog (05d/10c zfx fog, mist and rings) on a few wet cells left in the village ground. Inside the village (30 tiles from the Green) the
// ║     fog and mist drifts are no longer made; the lake shore keeps its ripples.  Bible C3-R.
// ═══════════════════════════════════════════════════════════════════════
(function () { if (!ZPT1227.on) return; setTimeout(function () { if (typeof WorldScene === 'undefined') return; var P = WorldScene.prototype, m0 = P._wrMount;
  P._wrMount = function (out) { try { if (out && out.zfx && typeof CENTER_X !== 'undefined') { var cx = (CENTER_X + 0.5) * TILE, cy = (CENTER_Y + 0.5) * TILE, R = 30 * TILE, keep = function (L) { return (L || []).filter(function (c) { return Math.hypot(c[0] - cx, c[1] - cy) > R; }); };
      ['fog', 'mist'].forEach(function (k) { if (out.zfx[k]) { out.zfx[k] = keep(out.zfx[k]); if (!out.zfx[k].length) delete out.zfx[k]; } });
      /* the ripples (the expanding circles Kris saw): in the village only on real open water — a cell of water with water on 6 of its 8 sides (the lake), not a stray wet cell */
      var tl = this.wd && this.wd.tiles, W = function (x, y) { var t = tl && tl[y] && tl[y][x]; return t === T.SHALLOW_WATER || t === T.DEEP_WATER; };
      if (out.zfx.rings && tl) { out.zfx.rings = out.zfx.rings.filter(function (c) { if (Math.hypot(c[0] - cx, c[1] - cy) > R) return true; var tx = Math.floor(c[0] / TILE), ty = Math.floor(c[1] / TILE), n = 0; for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) if ((dx || dy) && W(tx + dx, ty + dy)) n++; return W(tx, ty) && n >= 6; }); if (!out.zfx.rings.length) delete out.zfx.rings; } } } catch (e) {} return m0.apply(this, arguments); }; }, 0); })();
