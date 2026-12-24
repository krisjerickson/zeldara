// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZK-story1223.js — Dec 23 play-test (Kris, on his phone):
// ║  1. "In the guild hall, oswin tells you to speak to elder runa, but when I got to her, she is not lit up yellow, and doesn't seem to have
// ║     anything to say or teach me at the beginning."
// ║     · Runa's step no longer runs out (it ended by itself after four minutes, or as soon as you went 40 tiles from the Green — Pia's meadow
// ║       is that far — and her lesson became a line at the top of the screen). In the village-errands flow she waits for you.
// ║     · A game where it already ran out (on the errands, before Oswin's second talk, never spoken to her): she has her lesson for you again.
// ║     · She stands in the gold story glow with a "?" while she has it.
// ║  2. "Nell has a question mark above her, but no golden halo. Let's do both if she has something to tell me": every villager with a
// ║     "!" or "?" now also stands in the gold glow.
// ║  3. Standing by a villager on a named place (the Green, the fishing pier) the tap / Tab went to the place's story ("Tap: The fishing
// ║     pier"), not to her. A villager at arm's length is answered first.
// ║  4. "Anytime a popup comes up from the top center, I should be able to click on it to immediately dismiss it."
// ║  5. "If I leave the browser and go back to the game on mobile, I lose the full-screen button": in full screen the page counted as an
// ║     installed app (display-mode: fullscreen) and the button was hidden for good. It comes back whenever the page is not full screen.
// ║  6. The journal (the Saga, in order) is a tab of the one menu: "📜 Saga". After Oswin's first talk the menu opens on Map & Quests (it was
// ║     the journal on its own, which looked like a stray pop-up). The twin's line says where it is for the way you play.
// ║  7. "When behind the smelter, I don't see the blue outline for my hero": the Smeltery (and other painted standing pictures put in the
// ║     world by later rounds) now count as something you can be behind.
// ║  Switch: ?story1223=0.
// ═══════════════════════════════════════════════════════════════════════
var ZST1223 = { on: !/[?&]story1223=0/.test(location.search || ''),
  ws: function () { try { return game.scene.getScene('World'); } catch (e) { return null; } },
  touch: function () { try { return document.body.classList.contains('zpz-touch') || (window.matchMedia && matchMedia('(pointer:coarse)').matches); } catch (e) { return false; } },
  runa: function (ws) { return (ws._villageNPCs || []).find(function (n) { return n.id === 'vf_elder'; }); },
  bflow: function (ps) { try { return typeof ZB175 !== 'undefined' && ZB175.isB(ps); } catch (e) { return false; } },
  /* ── 1 · Runa ── */
  runaTick: function (ws) { var ps = ws.playerState; if (typeof ZF170 === 'undefined') return; var S = ZF170.st(ps);
    if (ZST1223.bflow(ps) && typeof ZWALK !== 'undefined') { ZWALK.RUNA_FAR = 1e9; ZWALK.RUNA_MS = 1e13; if (ps.walk === 'stone') S.stoneT = Date.now(); }
    if (S.runaDue === undefined && ZST1223.bflow(ps) && ps.walk === 'done' && !S.runaMet && !S.out) S.runaDue = 1;      /* her step ran out before you met her */
    if (S.runaDue === 1 && (S.runaMet || S.out)) S.runaDue = 0;
    var R = ZST1223.runa(ws); if (R && S.runaDue === 1 && !R._walk) { R._walk = 1; R.talk = function () { S.runaDue = 0; ps.walk = 'runa'; ZF170.runa(ws, R); }; } },
  /* ── 2 · the gold glow for anyone with something to tell you ── */
  folkIm: function (ws, n) { var f = (ws._folk || []).find(function (q) { return q.npc === n; }); return f && f.im && f.im.active ? f.im : null; },
  /* ── 7 · standing pictures ── */
  STAND: /^zs_(vb_|lm_|bld|sm_|rh_|mine|mn_|ore|smelt|relic|deed|tower|keep|hall)/,
  cover: function (ws) { try { if (ws._zmSm && ws._zmSm.active) ws._zmSm._zcv = true;
      var P = ws.player; if (!P) return; ws.children.list.forEach(function (o) { if (o._zcv || o._zcvNo || o.type !== 'Image' || !o.texture) return; var k = o.texture.key || '';
        if (!ZST1223.STAND.test(k) || o.blendMode !== 0 || o.depth < 1 || o.depth > 10.5 || (o.displayHeight || 0) < 60) { o._zcvNo = 1; return; } o._zcv = true; }); } catch (e) {} }
};
(function () { if (!ZST1223.on) return;
  /* the steady checks */
  setInterval(function () { try { var ws = ZST1223.ws(); if (!ws || !ws.player || !ws.playerState || !ws.sys || !ws.sys.isActive()) return; ZST1223.runaTick(ws); ZST1223.cover(ws); } catch (e) {} }, 400);
  /* Runa met (any way): remember it */
  setTimeout(function () { if (typeof ZF170 !== 'undefined' && ZF170.runa) { var r0 = ZF170.runa; ZF170.runa = function (ws) { try { var S = ZF170.st(ws.playerState); S.runaMet = 1; S.runaDue = 0; } catch (e) {} return r0.apply(this, arguments); }; }
    /* while her lesson is still to come, the journal's row is not ticked */
    if (typeof ZB175 !== 'undefined' && ZB175.ready) { var rd0 = ZB175.ready; ZB175.ready = function (ps) { var r = rd0.apply(this, arguments); try { if (ZF170.st(ps).runaDue === 1) r.runa = false; } catch (e) {} return r; }; }
    if (typeof ZB175 !== 'undefined' && ZB175.target) { var tg0 = ZB175.target; ZB175.target = function (ws) { try { var ps = ws.playerState; if (ZF170.st(ps).runaDue === 1) { var R = ZST1223.runa(ws); if (R) return { x: R.x, y: R.y, t: 'Elder Runa, by the Runestone' }; } } catch (e) {} return tg0.apply(this, arguments); }; }
    if (typeof ZJOUR !== 'undefined' && ZJOUR.sideT) { var sd0 = ZJOUR.sideT; ZJOUR.sideT = function (ws) { ws = ws || ZJOUR.ws(); try { var ps = ws && ws.playerState; if (ps && !ps.tracked && ZF170.st(ps).runaDue === 1) { var R = ZST1223.runa(ws); if (R) return { x: R.x, y: R.y, t: 'Elder Runa, by the Runestone' }; } } catch (e) {} return sd0.apply(this, arguments); }; }
    /* 2 · the glow */
    if (typeof ZSG !== 'undefined' && ZSG.npcs) { var n0 = ZSG.npcs; ZSG.npcs = function (scene) { var L = n0.apply(this, arguments); try { if (!scene || !scene._villageNPCs || scene.sys.settings.key !== 'World') return L; var ps = scene.playerState, S = typeof ZF170 !== 'undefined' ? ZF170.st(ps) : {}, M = scene._zvMk || {};
          scene._villageNPCs.forEach(function (n) { var im = n.id === 'shep1223' ? null : ZST1223.folkIm(scene, n); if (!im) return;
            var story = n.id === 'vf_elder' && (n._walk || ps.walk === 'runa' || ps.walk === 'stone' || S.runaDue === 1), mk = M[n.id] && M[n.id].active;
            if (story || mk) L.push({ im: im, key: 'v:' + n.id, noQ: !!mk }); }); } catch (e) {} return L; };
      var nt0 = ZSG.npcTick; ZSG.npcTick = function (scene) { var r = nt0.apply(this, arguments); try { var S = scene._sgN || {}, L = ZSG.npcs(scene); L.forEach(function (n) { var X = S[n.key]; if (X && X.q) X.q.setVisible(!n.noQ); }); } catch (e) {} return r; }; }
    /* 6 · the twin's line, for the way you play */
    if (typeof ZF170 !== 'undefined' && ZF170.says) { var sy0 = ZF170.says; ZF170.says = function (who, L) { try { if (L && L.map) { var t = ZST1223.touch(); arguments[1] = L.map(function (s) { return String(s)
          .replace('This is the Tome — Esc, then the Tome.', 'This is the Tome — ' + (t ? 'the ☰ menu' : 'Esc') + ', then Tome.')
          .replace('And this is the Saga — your journal, Q.', 'And this is the Saga — your journal: ' + (t ? 'the ☰ menu' : 'Esc') + ', then Saga.' + (t ? '' : ' (Q opens the map and your quests.)')); }); } } catch (e) {} return sy0.apply(this, arguments); }; }
    /* 6 · after Oswin's first talk: the menu, on Map & Quests */
    if (typeof ZOSW !== 'undefined' && ZOSW.journal) { var j0 = ZOSW.journal; ZOSW.journal = function (ws) { if (typeof ZPAUSE !== 'undefined' && ZPAUSE.on && ZPAUSE.can && ZPAUSE.can()) { try { ZPAUSE.go('map'); return; } catch (e) {} } return j0.apply(this, arguments); }; }
  }, 900);
  /* 6 · the Saga tab */
  if (typeof ZPAUSE !== 'undefined' && ZPAUSE.TABS && !ZPAUSE.tab('saga')) { var M = ZPAUSE.tab('map'); if (M) M.el = ['modal-map'];
    ZPAUSE.TABS.splice(1, 0, { id: 'saga', ic: '📜', n: 'Saga', el: ['modal-quests'], open: function () { var ws = ZPAUSE.ws(), ps = ws && ws.playerState; if (ps && typeof renderQuestList === 'function') renderQuestList(ps.unlockedSections, ps.completedQuests, ps.activeQuest, ws);
        var e = document.getElementById('modal-quests'); if ((!e || e.style.display === 'none') && typeof toggleModal === 'function') toggleModal('quests'); } });
    var old = document.getElementById('zpause'); if (old) old.remove(); }
  /* 8 · "The hall of deeds has a weird smoke thing going on around it": a chimney's smoke rose from where the chimney's foot is when the
     picture was still its stand-in (phones load pictures as they are needed) — puffs on the bare grass. Smoke only from a painted chimney. */
  if (typeof ZMOVE !== 'undefined' && ZMOVE.CODE && ZMOVE.CODE.lm_chimney) { var sm0 = ZMOVE.CODE.lm_chimney; ZMOVE.CODE.lm_chimney = function (scene, im) { try { if (!im || (im.displayHeight || 0) < 100 || (typeof ZScn !== 'undefined' && ZScn.has && !ZScn.has('lm_chimney'))) return; } catch (e) { return; } return sm0.apply(this, arguments); }; }
  /* 9 · "When your twin says they want to show you the hall of deeds, they should pop up from their seat in the library and start to walk
     outside": after the last line the room is redrawn with the desk empty, your twin stands beside it and walks out of the door; then the
     Tome opens (as before), and outside they come up beside you and lead you to the hall (round 155). */
  setTimeout(function () { if (typeof ZF170 === 'undefined' || !ZF170.says || typeof BuildingScene === 'undefined') return;
    var sy1 = ZF170.says; ZF170.says = function (who, L, o, done) { try { if (L && L.join && /show you the Hall of Deeds/.test(L.join(' ')) && typeof done === 'function') { var d0 = done; arguments[3] = function () { ZST1223.twinUp(d0); }; } } catch (e) {} return sy1.apply(this, arguments); };
    if (typeof ZLIB !== 'undefined' && ZLIB.where) { var w0 = ZLIB.where; ZLIB.where = function () { try { var ws = ZLIB.ws(), ps = ws && ws.playerState, S = ps && ZF170.st(ps); if (S && S.twinOut === 1) { if ((S.hallGo || 0) < 2) return 'out'; S.twinOut = 2; } } catch (e) {} return w0.apply(this, arguments); }; }
    var c0 = BuildingScene.prototype.create; BuildingScene.prototype.create = function () { var r = c0.apply(this, arguments); try { var U = ZST1223._up; var cv = document.getElementById('zph-cover'), coming = cv && cv.style.display !== 'none' && cv.style.opacity !== '0'; if (U && !coming && this.building && this.building.type === 'library') { ZST1223._up = null; ZST1223.twinWalk(this, U); } } catch (e) {} return r; }; }, 0);
  ZST1223.twinUp = function (done) { try { var sc = game.scene.getScene('Building'), ws = ZST1223.ws(), ps = ws.playerState, S = ZF170.st(ps); if (!sc || !(sc.sys.isActive() || sc.sys.isPaused()) || !sc.building || sc.building.type !== 'library') return done();
      S.twinOut = 1; ZST1223._up = { x: sc.npcX, y: sc.npcY, done: done }; sc.cameras.main.fadeOut(220, 0, 0, 0); sc.time.delayedCall(240, function () { try { sc.scene.restart(sc.sys.settings.data); } catch (e) { ZST1223._up = null; done(); } }); } catch (e) { done(); } };
  ZST1223.twinWalk = function (sc, U) { var fin = function () { if (U.done) { var f = U.done; U.done = null; f(); } };
    try { sc.cameras.main.fadeIn(220, 0, 0, 0); var ps = sc.worldScene.playerState, O = typeof ZGR153 !== 'undefined' ? ZGR153.twin(ps) : null, ex = sc._imap && sc._imap.spawn; if (!O || !ex || typeof ZAtlas === 'undefined') return fin();
      var im = sc.add.image(U.x + 18, U.y + 6, '__WHITE').setOrigin(0.5, 1); if (!ZAtlas.set(im, O.ch, 'idle', 'f', 0)) { im.destroy(); return fin(); } im.setScale(ZAtlas.heroK()); im.setDepth(im.y);
      var pts = [{ x: U.x + 18, y: U.y + 30 }, { x: ex.x, y: U.y + 30 }, { x: ex.x, y: ex.y + 40 }], i = 0, t = 0, SP = 120, wait = 0.35;
      var ev = sc.events.on('update', function (tt, dms) { var dt = (dms || 16) / 1000; if (!im.scene) return; if (wait > 0) { wait -= dt; return; } var P = pts[i]; if (!P) return; var dx = P.x - im.x, dy = P.y - im.y, d = Math.hypot(dx, dy), st = SP * dt; t += dt;
        if (d <= st) { im.x = P.x; im.y = P.y; i++; if (i >= pts.length) { sc.tweens.add({ targets: im, alpha: 0, duration: 300, onComplete: function () { im.destroy(); fin(); } }); } return; }
        im.x += dx / d * st; im.y += dy / d * st; im.setDepth(im.y + 1); var dir = Math.abs(dx) > Math.abs(dy) ? 's' : (dy < 0 ? 'b' : 'f'); ZAtlas.set(im, O.ch, 'walk', dir, Math.floor(t * 8) % 6); im.setFlipX(dir === 's' && dx < 0); });
      sc.events.once('shutdown', function () { try { im.destroy(); } catch (e) {} fin(); });
      if (typeof showNotif === 'function') try { showNotif('💬 ' + O.name + ': "Come on — outside!"', '#ffe9a8'); } catch (e) {} } catch (e) { fin(); } };
  /* 10 · "When going to brask and buying the sword, it seems like he should teach you something": his lesson came only as you walked in
     with the sword already. Bought there, it now comes as soon as the sword is yours.
     "there should be a brief tutorial on how to equip things in your inventory": the first time a piece of gear is yours and not worn,
     a card says how, for the way you play (once). */
  setInterval(function () { try { var ws = ZST1223.ws(), ps = ws && ws.playerState; if (!ps || typeof ZF170 === 'undefined') return; var S = ZF170.st(ps), sc = game.scene.getScene('Building');
      if (sc && sc.sys && (sc.sys.isActive()) && sc.building && sc.building.type === 'armory' && S.err && !S.arm && ZF170.has(ps, 'iron_sword') && !(typeof ZDLG !== 'undefined' && ZDLG.open) && ZF170.enter) ZF170.enter(ws, sc.building);
      if (!ps.tutEquip && typeof ITEMS !== 'undefined' && typeof ZCARD !== 'undefined' && !(typeof ZDLG !== 'undefined' && ZDLG.open)) { var E = ps.equip || {}, worn = Object.keys(E).map(function (k) { return E[k]; });
        var g = (ps.inventory || []).find(function (id) { var it = ITEMS[id]; return it && it.slot && /^(lHand|rHand|mWeapon|head|body|pants|feet|gauntlets|ring|neck|back|shield)$/.test(it.slot) && worn.indexOf(id) < 0; });
        if (g) { ps.tutEquip = 1; var t = ZST1223.touch(), nm = ITEMS[g].name;
          ZCARD.show({ who: 'New gear', icon: ITEMS[g].icon || '🎒', title: 'Wear your ' + nm, text: t ? 'Open the ☰ menu → Inventory, tap the ' + nm + ', then tap Equip. What you wear shows in the slots around your hero.' : 'Press I (or Esc → Inventory), click the ' + nm + ', then Equip — or double-click it. What you wear shows in the slots around your hero.', cls: 'zc-hint zc-drill', ms: 14000, now: true }); } } } catch (e) {} }, 700);
  /* the Tome's title still said Runeheim, the land's old name */
  setInterval(function () { try { var h = document.querySelector('#modal-tome .mhdr'); if (h && /Runeheim Tome/.test(h.innerHTML)) h.innerHTML = h.innerHTML.replace('The Runeheim Tome', 'The Tome'); } catch (e) {} }, 600);
  /* 3 · a villager at arm's length before a place's story */
  setTimeout(function () { if (typeof WorldScene === 'undefined' || !WorldScene.prototype._checkLandmark) return; var lm0 = WorldScene.prototype._checkLandmark;
    WorldScene.prototype._checkLandmark = function () { try { var px = this.player.x, py = this.player.y; if ((this._villageNPCs || []).some(function (n) { return Math.hypot(px - n.x, py - n.y) < TILE * 1.6; })) { if (this._interactPrompt && this._interactPrompt._lm) { this._interactPrompt.destroy(); this._interactPrompt = null; } return false; } } catch (e) {} return lm0.apply(this, arguments); }; }, 0);
  /* 4 · a tap on a line at the top clears it */
  document.addEventListener('pointerdown', function (e) { var d = e.target && e.target.closest && e.target.closest('#notif-area .notif'); if (!d) return; e.stopPropagation(); e.preventDefault(); clearTimeout(d._t1); clearTimeout(d._t2); d._gone = true; d.style.transition = 'opacity .15s'; d.style.opacity = '0'; setTimeout(function () { d.remove(); }, 160); }, true);
  try { var st = document.createElement('style'); st.textContent = '#notif-area .notif{pointer-events:auto;cursor:pointer}'; document.head.appendChild(st); } catch (e) {}
  /* 5 · the full-screen button comes back */
  var fsBack = function () { try { var m = document.querySelector('.zpz-mfs'); if (!m) return; var inst = !!navigator.standalone || (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || (window.matchMedia && matchMedia('(display-mode: fullscreen)').matches && !document.fullscreenElement && !document.webkitFullscreenElement && !ZST1223._wasFS);
      m.style.display = inst ? 'none' : ''; } catch (e) {} };
  document.addEventListener('fullscreenchange', function () { if (document.fullscreenElement) ZST1223._wasFS = 1; setTimeout(fsBack, 300); });
  document.addEventListener('webkitfullscreenchange', function () { setTimeout(fsBack, 300); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) { setTimeout(fsBack, 300); setTimeout(fsBack, 1500); } });
  setInterval(fsBack, 3000);
})();
// ── 11 · The village lamps, thinned and spaced (Kris, Dec 23: "At night there are light spots that overlap each other … Lets not make lanterns
//    too dense, so suggest removing some and then also spacing out ones if they overlap"; ✓ pop-up "Space + thin"): the buildings' own door
//    lanterns stay (one door lantern every 3 tiles at most); a street post is kept only 5 tiles or more from every lamp already kept, and none
//    within 3 tiles of a door lantern; the town's gate lamps stay as they are. ?lamps1223=0 for the old set.
var ZLAMP1223 = { on: !/[?&]lamps1223=0/.test(location.search || ''), POST: 5, DOOR: 3, NEAR_DOOR: 3,
  thin: function (ws) { var Q = ws._v160; if (!Q || !Q.lamps || Q.thin1223) return; Q.thin1223 = 1; var TL = TILE, keep = [], drop = [];
    var far = function (im, d) { return keep.every(function (k) { return Math.hypot(k.x - im.x, k.y - im.y) >= TL * d; }); };
    Q.lamps.filter(function (im) { return im._d162 === 'gate'; }).forEach(function (im) { keep.push(im); });
    Q.lamps.filter(function (im) { return im._v160 === 'door' && im._d162 !== 'gate'; }).forEach(function (im) { if (keep.filter(function (k) { return k._v160 === 'door'; }).every(function (k) { return Math.hypot(k.x - im.x, k.y - im.y) >= TL * ZLAMP1223.DOOR; })) keep.push(im); else drop.push(im); });
    Q.lamps.filter(function (im) { return im._v160 !== 'door' && im._d162 !== 'gate'; }).forEach(function (im) { var nearDoor = keep.some(function (k) { return k._v160 === 'door' && Math.hypot(k.x - im.x, k.y - im.y) < TL * ZLAMP1223.NEAR_DOOR; });
      if (!nearDoor && far(im, ZLAMP1223.POST)) keep.push(im); else drop.push(im); });
    drop.forEach(function (im) { [im._v160g, im._v161p, im].forEach(function (o) { try { if (o) o.destroy(); } catch (e) {} }); });
    Q.lamps = Q.lamps.filter(function (im) { return drop.indexOf(im) < 0; }); ZLAMP1223.last = { kept: Q.lamps.length, dropped: drop.length }; }
};
(function () { if (!ZLAMP1223.on) return; setTimeout(function () { if (typeof ZV160 === 'undefined' || !ZV160.place) return; var p0 = ZV160.place; ZV160.place = function (ws) { var r = p0.apply(this, arguments); try { if (ws._v160 && ws._v160.placed) ZLAMP1223.thin(ws); } catch (e) {} return r; }; }, 0); })();
