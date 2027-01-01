// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZZl-play1228.js — Dec 28, night: Kris's notes from playing the first hour (Zoldor). ?play1228=0 turns all of it off.
// ║  1. Brask: "we don't have a shield yet, needs to wait for this line until you have a shield" — his closing line names the shield only
// ║     when one is on your arm.
// ║  2. "there's some other pop-up that says something about you're on your way for quests after talking to runa. remove this" — gone.
// ║  3. "i can't walk behind my house now": a building's solid band is its front half (Bible: impassable front, walk-behind back) — it was
// ║     60 % of the painting's height (round 46), which with the taller paintings reached past the walls into the roof; and a street lamp
// ║     keeps a walking gap of a tile from a building's solid band (the one by your Home closed the way round its corner).
// ║  4. "we need to label whom sven is in the armory" — "Sven" over the training dummy.
// ║  5. The Hall of Deeds: "this line is wrong, they have not yet woven the first quest" — before any saga quest is won your twin says
// ║     the tapestry will carry them; after the first, the old words.
// ║  6. The saga book: "we have 2 different ways the saga's tell us stuff, we need to only have 1 … just the blue dialogue box at the
// ║     bottom, and have an image of the saga book" — reading the great saga speaks only in the dialogue box, as "The oldest saga", with
// ║     the saga's own picture (the lectern's book until the painted book in r1228h arrives); no line at the top.
// ║  8. The small warm light at the front of every building ("goes away when you get close enough … needs to be removed") is hidden.
// ║ 10. The crypt of echoes stands behind the guild hall ("the crypt shouldn't be placed on the road").
// ║ 11. No standing piece is hidden more than half by a taller one in front (the tree over the tavern's lamp): the smaller one steps aside.
// ║ 12. Brazier fire follows its bowl every frame and is painted in the brazier's orange and gold (was white light, left behind).
// ║ 13. All three of Pia's pins glow (the glint sat a band under its pin).  14. Pia's meadow plays the gentle village day tune.
// ║ 15. Monster walls and traps expire after a fight too (the 'pixel waystone and green flag' by Oswin's purse).  16. Flat pieces (Pia's mat) always lie under the hero.
// ║ 17. The twins' beds on opposite sides of the Home; the rug between, clear of all.  18. No room piece straddles a wall (apothecary bench, wands).
// ║ 19. A side card that is a person speaking (Oswin's "come back to my guild", the twin's call) is said in the bottom dialogue box instead.
// ║ 20. No fog, mist or wisps beside narrow streams (they were seeded on the bank's reeds and mud, which the Dec 28 rule never looked at).
// ║ 25. Calm music under every cut-scene (a cut-scene without its own tune kept the skirmish that played before it).
// ║ 26. Calm music after a Binder falls: his called-up helpers fade with him; the skirmish counts only foes you can see.
// ║ 27. No breathing dark lines on dry grass: a chunk's moving-water flipbook is cleared everywhere more than a tile from open water.
// ║ 28. No play-time guesses for adventure sites anywhere (door prompts, the little map, side-site lists, welcome-back goals).
// ║ 29. The Saga's teal arrow shows paces too; both arrows keep below the little map's season line.
// ║ 30. Always drawn on top of a site's stairs when near them (was only while standing on the stair tile itself).
// ║  7. "when your twin exits the library, they go right first, the wrong way, and then go left" — the twin's way out starts left.
// ═══════════════════════════════════════════════════════════════════════
var ZP28 = { on: !/[?&]play1228=0/.test(location.search || ''),
  ps: function () { try { var ws = game.scene.getScene('World'); return ws && ws.playerState; } catch (e) { return null; } },
  shield: function (ps) { return !!(ps && ps.equip && ps.equip.shield); },
  /* the saga book's picture for the dialogue box: the painted book (pt_saga_book) when it is in, else the lectern's open book */
  bookImg: null,
  book: function () { if (ZP28.bookImg) return ZP28.bookImg; var u = null; try { u = (typeof Z2 !== 'undefined' && Z2.pic) ? (Z2.pic('pt_saga_book') || Z2.pic('if_saga_lectern')) : null; } catch (e) {}
    if (!u) return null; var im = new Image(); im.src = u; ZP28.bookImg = im; return im; },
  portrait: function (x, t) { var im = ZP28.book(); if (!im || !im.complete || !im.naturalWidth) return false; var k = Math.min(88 / im.naturalWidth, 88 / im.naturalHeight), w = im.naturalWidth * k, h = im.naturalHeight * k;
    x.drawImage(im, (96 - w) / 2, (96 - h) / 2 + Math.sin(t * 0.25) * 0.6, w, h); return true; } };
(function () { if (!ZP28.on) return;
  // 3 · the front half of a building is solid (set before the first world is drawn; the rectangles are cached per world)
  if (typeof VB_FRAC !== 'undefined') VB_FRAC = 0.5;
  setTimeout(function () {
    // 1 · Brask's closing words
    if (typeof ZBR !== 'undefined' && ZBR.say) { var bs0 = ZBR.say; ZBR.say = function (L, d, x) { try { if (!ZP28.shield(ZP28.ps())) { L = [].concat(L).map(function (t) { return t === 'Shield up as the blow lands, and strike on the ring. Now go and show the wolves.' ? 'Strike on the ring, every time. Now go and show the wolves.' : t; }); } } catch (e) {} return bs0.call(this, L, d, x); }; }
    // 2 · no "You're on your way" banner
    if (typeof ZJOUR !== 'undefined' && ZJOUR.banner) { var bn0 = ZJOUR.banner; ZJOUR.banner = function (a) { if (/^You're on your way/.test(String(a || ''))) return; return bn0.apply(this, arguments); }; }
    // 5 · the tapestry's first words
    if (typeof ZDLG !== 'undefined' && ZDLG.say) { var ds0 = ZDLG.say; ZDLG.say = function (name, text, opt) { try { if (text === 'Look — the tapestry. They wove our first quest into it!') { var ps = ZP28.ps(), G = (ps && ps.glory) || {}, any = Object.keys(G).some(function (k) { return (G[k] || []).length; });
            if (!any) arguments[1] = 'Look — the tapestry. Every saga quest we finish, they will weave into it. Ours are still to come!'; }
          if (/woven our first quest into the tapestry/.test(String(text || ''))) { var ps2 = ZP28.ps(), G2 = (ps2 && ps2.glory) || {}; if (!Object.keys(G2).some(function (k) { return (G2[k] || []).length; })) arguments[1] = String(text).replace(/They've woven our first quest into the tapestry\./, 'Every saga quest we finish gets woven into its tapestry.'); } } catch (e) {} return ds0.apply(this, arguments); }; }
    // 6 · the saga book speaks in the dialogue box only
    if (typeof ZLIB !== 'undefined' && ZLIB.read) { ZLIB.read = function () { ZLIB._r = ((ZLIB._r || 0) + 1) % ZLIB.READ.length; var t = ZLIB.READ[ZLIB._r];
        if (typeof ZDLG !== 'undefined' && ZDLG.on) ZDLG.say('The oldest saga', t, { icon: '📖', portrait: ZP28.portrait }); else if (typeof showNotif === 'function') showNotif('📖 ' + t, '#cfeaff'); }; }
    // 3 · lamps keep a tile's gap from a building's solid band
    if (typeof WorldScene !== 'undefined') { var u0 = WorldScene.prototype.update; WorldScene.prototype.update = function () { var r = u0 ? u0.apply(this, arguments) : undefined; try { if (this.game.loop.frame % 45 === 11) { ZP28.lampGap(this); ZP28.noFront(this); ZP28.unhide(this); ZP28.fxAge(this); ZP28.flat(this); ZP28.offRoad(this); } } catch (e) {} return r; }; }
    // 4 · Sven's name
    if (typeof ZARM !== 'undefined' && ZARM.init) { var in0 = ZARM.init; ZARM.init = function (sc) { var had = !!sc._arm, r = in0.apply(this, arguments); try { if (!had && sc._arm && sc._arm.D && !sc._armSven && typeof domText === 'function') { var D = sc._arm.D;
            sc._armSven = domText(sc, D.x, D.y - 78, 'Sven', { fontSize: '11px', color: '#ffe9a8', fontFamily: 'Segoe UI', stroke: '#000', strokeThickness: 3 }).setOrigin(0.5).setDepth(9400); } } catch (e) {} return r; }; }
    // 7 · the twin's way to the Hall of Deeds starts to the left: road points to the right of where the twin stands are skipped
    if (typeof ZHALL155 !== 'undefined' && ZHALL155.walk) { var hw0 = ZHALL155.walk; ZHALL155.walk = function (ws) { var r = hw0.apply(this, arguments); try { var T = ws._h155t; if (T && T.path && T.im) { var x0 = T.im.x, n = T.path.length; T.path = T.path.filter(function (p, i) { return i === n - 1 || p[0] <= x0 + 4; }); } } catch (e) {} return r; }; }
    // 9 · the page's falling leaves follow the season too (Kris: "i'm still getting orange leaves next to the relic hall … we talked about
    //     this earlier, so check into why this wasn't fixed yet"). Why: Dec 27 made the world's drifting leaves seasonal, but the page's own
    //     leaf layer (round 178, ZAIR178) still painted its leaves from a fixed autumn list in every season. Now it takes the season's list
    //     (green leaves and white petals in the thaw, petals in the Blossom Feast, frost in winter, reds and golds only in autumn) and
    //     repaints when the season turns.
    if (typeof ZAIR178 !== 'undefined' && ZAIR178.paint) { var pa0 = ZAIR178.paint; ZAIR178.paint = function (el) { try { var s = typeof ZSEASON !== 'undefined' && ZSEASON.on && ZSEASON.cur ? ZSEASON.cur : 'sp', L = (typeof ZPT1227 !== 'undefined' && ZPT1227.LEAF && ZPT1227.LEAF[s]) || ['ed_leaf_green', 'air_petal_white'];
          if (ZP28._leafS !== s) { ZP28._leafS = s; ZAIR178.LEAVES = [0, 1, 2, 3, 4, 5].map(function (i) { return L[i % L.length]; }); [].slice.call(el.children).forEach(function (d) { d._air178 = 0; }); } } catch (e) {} return pa0.apply(this, arguments); }; }
    // 10 · the crypt of echoes behind the guild hall (Kris: "the crypt shouldn't be placed on the road. let's put it behind the guild hall"):
    //      its foot a tile behind the hall's back wall, centred on the hall, when that ground is clear (5 × 4 tiles); else round 140's search.
    if (typeof ZECHO !== 'undefined' && ZECHO.spot) { var sp0 = ZECHO.spot; ZECHO.spot = function (ws) { if (ws._zcrypt) return ws._zcrypt; try { var gb = (ws.buildings || []).find(function (b) { return b.type === 'guild'; });
          if (gb && typeof Z3 !== 'undefined') { var cx = gb.worldX + gb.w * TILE / 2; for (var k = 0; k < 5; k++) { var x = cx + [0, -TILE, TILE, -2 * TILE, 2 * TILE][k], y = gb.worldY - TILE * 0.6, ok = true;
              for (var j = 0; j <= 3 && ok; j++) for (var i = -2; i <= 2; i++) if (!Z3.free(ws, x + i * TILE, y - j * TILE)) { ok = false; break; }
              if (ok) return (ws._zcrypt = { x: x, y: y, behind: 'guild' }); } } } catch (e) {} return sp0.apply(this, arguments); }; }
    // 12 · the braziers' moving fire stays on its bowl and takes the painting's colors (Kris: "the fire animations here are not lined up
    //      properly, and the coloration does not match the painted image" · "the fire location also changed when i talked to pia … look into
    //      correcting this for all fires that we have added in"). Each fire was placed once, where its brazier stood when first seen, as
    //      light added on top (white-yellow on a GPU at night); it now re-reads its brazier's place and size every frame (so nothing that
    //      moves, scales or re-sorts the brazier can leave the fire behind), keeps scroll 1, and is painted in the brazier's own orange and
    //      gold (normal blending, with only a faint warm glow added). ZP28.fireOff(ws) lists any fire more than 3 px off its bowl.
    if (typeof ZFIRE1228 !== 'undefined' && ZFIRE1228.mount) { var fm0 = ZFIRE1228.mount, ft0 = ZFIRE1228.tick;
      ZFIRE1228.mount = function (sc, o) { var n0 = ZFIRE1228.L.length, r = fm0.apply(this, arguments); var F = ZFIRE1228.L[ZFIRE1228.L.length - 1]; if (ZFIRE1228.L.length > n0 && F && F.src === o) { try {
            F.rel = F.parts.map(function (e) { return { dx: e.o.x - F.x, dy: e.o.y - F.y }; }); F.ow = o.displayWidth; F.oh = o.displayHeight; F.fx = (F.x - (o.x - o.originX * o.displayWidth)) / o.displayWidth; F.fy = (F.y - (o.y - o.originY * o.displayHeight)) / o.displayHeight;
            F.parts.forEach(function (e, i) { e.o.setScrollFactor(1); if (e.k === 'f') { var front = i === F.parts.length - 1; e.o.setBlendMode(Phaser.BlendModes.NORMAL).setTint(front ? 0xffc43c : 0xff7a1e, front ? 0xffd860 : 0xff8c28, front ? 0xff9a2a : 0xe8561a, front ? 0xff9a2a : 0xe8561a); e.sx = e.o.scaleX * (front ? 0.62 : 0.8); e.sy = e.o.scaleY * (front ? 0.66 : 0.86); }
              else if (e.k === 'c') { e.o.setTint(0xff9a40); e.a = 0.3; } else if (e.k === 'g') { e.o.setTint(0xff8a30); e.a = 0.14; } }); } catch (e) {} } return r; };
      ZFIRE1228.tick = function (sc, t) { try { ZFIRE1228.L.forEach(function (F) { if (F.sc !== sc || !F.rel || !F.src.scene) return; var o = F.src, dw = o.displayWidth, dh = o.displayHeight, k = F.ow ? dw / F.ow : 1;
              var cx = o.x - o.originX * dw + F.fx * dw, cy = o.y - o.originY * dh + F.fy * dh; if (Math.abs(cx - F.x) < 0.01 && Math.abs(cy - F.y) < 0.01 && Math.abs(k - 1) < 0.001) return;
              F.parts.forEach(function (e, i) { var R = F.rel[i]; e.o.x = cx + R.dx * k; e.o.y = cy + R.dy * k; if (Math.abs(k - 1) > 0.001 && e.sx) { e.sx *= k; e.sy *= k; } if (e.o.depth < o.depth) e.o.setDepth(o.depth + 0.00002); });
              F.parts.forEach(function (e) { if (e.k !== 'f' && Math.abs(k - 1) > 0.001) e.o.setScale(e.o.scaleX * k, e.o.scaleY * k); }); F.x = cx; F.y = cy; F.ow = dw; F.oh = dh; }); } catch (e) {} return ft0.apply(this, arguments); }; }
    ZP28.fireOff = function (ws) { var out = []; (typeof ZFIRE1228 !== 'undefined' ? ZFIRE1228.L : []).forEach(function (F) { if (F.sc !== ws || !F.rel || !F.src.scene) return; var o = F.src, cx = o.x - o.originX * o.displayWidth + F.fx * o.displayWidth, cy = o.y - o.originY * o.displayHeight + F.fy * o.displayHeight, e = F.parts[F.parts.length - 1].o, R = F.rel[F.parts.length - 1];
        var d = Math.hypot(e.x - (cx + R.dx), e.y - (cy + R.dy)); if (d > 3 || e.scrollFactorX !== 1) out.push([o.texture.key, Math.round(o.x), Math.round(o.y), Math.round(d)]); }); return out; };
    // 13 · Pia's pins all glow alike (Kris: "2 out of 3 juggling pins had a glow behind them. this should be all 3"): each pin's glint sat a
    //      whole band below its pin (WR_DEPTH − 0.01), so grass, flowers or a ground piece sorted between them covered one; it now sits a
    //      hair under its own pin and is re-shown with it.
    if (typeof ZROLL !== 'undefined' && ZROLL.pinImage) { var pi0 = ZROLL.pinImage; ZROLL.pinImage = function (ws, k, x, y) { var im = pi0.apply(this, arguments); try { if (im && im._glow) { im._glow.setDepth(im.depth - 0.0001); im._glow._zp28pin = 1; } } catch (e) {} return im; }; }
    // 14 · gentle music for Pia's meadow (Kris: "while doing pia's pin pickup, it sounds like skirmish music, which is too intense, this needs
    //      to be updated to simpler music"): within 20 tiles of her camp, no fight on, the meadow plays the village's day tune (lute, flute,
    //      light hand drum) instead of the Gildenmark's driving fiddle-and-drum theme; at night, the Gildenmark's own calm night tune.
    if (typeof ZAUDIO !== 'undefined' && ZAUDIO.decide) { var dz0 = ZAUDIO.decide; ZAUDIO.decide = function () { var r = dz0.apply(this, arguments); try { if (!r || !/^mu_grass_day$/.test(r.m)) return r; var ws = game.scene.getScene('World'), N = typeof ZROLL !== 'undefined' && ZROLL.npc;
          if (ws && ws.player && N && Math.hypot(ws.player.x - N.x, ws.player.y - N.y) < TILE * 20) return { m: 'mu_village_day', a: r.a }; } catch (e) {} return r; }; }
    // 25 · calm music under every cut-scene (Kris: "when doing the cut-scenes, you should go back to calm music, not the intense skirmish
    //      music"): a cut-scene with no tune of its own used to fall through to whatever played before it — the skirmish, when it followed a
    //      fight. While a cut-scene (or a story card that pauses the world) is up, the skirmish gives way to the place's calm tune.
    if (typeof ZAUDIO !== 'undefined' && ZAUDIO.decide) { var dc0 = ZAUDIO.decide; ZAUDIO.decide = function () { var r = dc0.apply(this, arguments); try { if (!r || r.m !== 'mu_fight') return r;
          var cut = (typeof ZCUT !== 'undefined' && ZCUT.isOpen && ZCUT.isOpen()) || (typeof ZSTORY !== 'undefined' && ZSTORY.open) || !!document.querySelector('.zcut-on, #zcut[style*="block"], #cutscene[style*="block"]'); if (!cut) return r;
          ZAUDIO._fightT = 0; var ws = game.scene.getScene('World'), ps = ws && ws.playerState || {}, x = ws && ws.player ? ws.player.x : 0, y = ws && ws.player ? ws.player.y : 0, night = ws && (ws._night || 0) > 0.5;
          if (typeof _inVillagePx === 'function' && _inVillagePx(x, y, 4)) return { m: ps.spiritsHome ? 'mu_green' : night ? 'mu_village_night' : 'mu_village_day', a: null };
          var q = typeof getTileSection === 'function' ? getTileSection(Math.floor(x / TILE), Math.floor(y / TILE)) || 1 : 1; return { m: ZAUDIO.realmCue[q] + (night ? '_night' : '_day'), a: null }; } catch (e) { return r; } }; }
    // 17 · the twins' beds on opposite sides of the Home, the rug clear of both (Kris: "i tried to go to sleep, and just woke zola instead. move
    //      the twins beds to different sides of the room in your home, and reposition the rug so nothing overlaps"): your bed stays by the
    //      west wall; your twin's goes to the east side, below the bookshelf (its headboard clear of it), and the rug lies between them, clear
    //      of the beds, the table, the chest and the hearth.
    if (typeof INTERIOR_LAYOUTS !== 'undefined' && INTERIOR_LAYOUTS.house) { var H = INTERIOR_LAYOUTS.house; H.props = H.props.map(function (p) { if (p[5] && p[5].twinBed) { p = p.slice(); p[1] = 11; p[2] = 4; } return p; }); H.rug = [4, 4, 4, 3]; }
    // 18 · nothing straddles a wall inside (Kris, the apothecary: "the bench on the far left … is straddled between the wall and the room. needs
    //      to be brought into the room. also the wands on the back wall … look like they are somewhat mounted on the wall, somewhat on the
    //      floor. make them smaller so they fit just on the wall"). In every room: a floor piece poking past a side wall steps in; a wall piece
    //      hanging down past the wall's foot is made smaller (from its top) until it fits on the wall. ZP28.roomCheck(sc) lists any left.
    if (typeof BuildingScene !== 'undefined') { var BP = BuildingScene.prototype, cr0 = BP.create; BP.create = function () { var r = cr0.apply(this, arguments); var self = this; try { ZP28.room(self); } catch (e) {} if (this.time) this.time.delayedCall(300, function () { try { ZP28.room(self); } catch (e) {} }); return r; }; }
    // 19 · spoken words come in the dialogue box (Kris: "important pop-ups like oswin telling you to come back should not be a text box on
    //      the side, this should be a dialogue box from oswin, like when you talk to him. anything that is important like this needs to be
    //      updated to be a dialogue box that pop-ups on the bottom middle"). A side card that is a person speaking (a name, words in quotes,
    //      no buttons or keys to learn) — Oswin's "you are ready", your twin's "come to the library", and the like — is said in the blue
    //      dialogue box at the bottom middle with that person's portrait instead. Drills, lessons with keys and cards with buttons stay cards.
    if (typeof ZCARD !== 'undefined' && ZCARD.show) { var cs0 = ZCARD.show; ZCARD.show = function (o) { try { if (o && o.who && !o.btns && !o.keys && typeof o.text === 'string' && /^["“]/.test(o.text) && typeof ZDLG !== 'undefined' && ZDLG.on && ZDLG.say) {
          var who = String(o.who), txt = o.text.replace(/^["“]|["”]$/g, ''), go = function () { if (ZDLG.open) return setTimeout(go, 500); ZDLG.say(who, txt, { icon: o.icon }); }; go(); ZP28.spoken = (ZP28.spoken || 0) + 1; return; } } catch (e) {} return cs0.apply(this, arguments); }; }      /* never over someone already speaking: it waits for that talk to end */
    // 20 · no mist on streams, for real (Kris: "the mist from the stream is still here, even though we talked about removing it. get rid of it,
    //      and look into why this didn't happen already"). Why: Dec 28's rule dropped the mist only on points that were themselves water
    //      tiles; the drifting fog, the mist puffs and the teal marsh wisps are seeded on the reeds, mud and lily cells along the banks, so all
    //      of them stayed. Now fog, mist and wisps are made only out on broad water or a true marsh: at least 15 wet cells (water, reeds, mud,
    //      lilies) among the 24 round the point. ZP28.streamMist(ws) counts any emitter still standing by narrow water.
    if (typeof WorldScene !== 'undefined') { var WP = WorldScene.prototype, wm0 = WP._wrMount; WP._wrMount = function (out) { try { var tl = this.wd && this.wd.tiles; if (out && out.zfx && tl) { var wet = function (x, y) { var t = tl[y] && tl[y][x]; return t === T.SHALLOW_WATER || t === T.DEEP_WATER || t === T.REED || t === T.MUD || t === T.LILY || t === T.OCEAN; };
          var broad = function (c) { var tx = Math.floor(c[0] / TILE), ty = Math.floor(c[1] / TILE), n = 0; for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++) if ((dx || dy) && wet(tx + dx, ty + dy)) n++; return n >= 15; };
          ['fog', 'mist', 'wisps'].forEach(function (k) { if (out.zfx[k]) { var n0 = out.zfx[k].length; out.zfx[k] = out.zfx[k].filter(broad); ZP28.mistCut = (ZP28.mistCut || 0) + n0 - out.zfx[k].length; if (!out.zfx[k].length) delete out.zfx[k]; } }); } } catch (e) {} return wm0.apply(this, arguments); }; }
    // 21 · Oswin's Saga talk keeps to the Saga (Kris: "once completing the quest for the fishing net, oswin can pop-up to talk about doing
    //      main saga quests, but he should not pop up to talk about other things like the ravens"): its opening no longer jokes about the
    //      ravens' gossip; he simply finds you and names the errands you finished.
    if (typeof ZD28 !== 'undefined' && ZD28.SAGA_LINES) ZD28.SAGA_LINES[0] = 'Ah — there you are. My purse home, Nell\'s net back on her pier, Brask\'s lesson, Pia\'s roll, the Tome in your hands. Every task I set you, done.';
    // 22 · the stables picture with the doorway clear (vb_stables2 and its seasons, ordered Dec 28) is used as soon as it is in
    // 23 · after Oswin's Saga talk, the Quests open with the first Saga quest made current (Kris: "your quests should pop-up and the first saga
    //      quest should turn into your main quest after his dialogue"). Once (ps.zp28saga), as soon as his last line closes.
    setInterval(function () { try { var ws = game.scene.getScene('World'), ps = ws && ws.playerState; if (!ps || ps.zd28saga !== 1 || ps.zp28saga) return; if (typeof ZDLG !== 'undefined' && ZDLG.open) { ZP28._sq = 0; return; } if ((ZP28._sq = (ZP28._sq || 0) + 1) < 3) return; ps.zp28saga = 1;
        var st = typeof ZJOUR !== 'undefined' && ZJOUR.steps ? ZJOUR.steps(ws) : [], c = st.find(function (x) { return x.cur && /^s\d_/.test(x.id || ''); }) || st.find(function (x) { return /^s\d_/.test(x.id || '') && !x.done; });
        if (c && c.id) ps.tracked = c.id; if (ws._emitUI) ws._emitUI(); if (typeof ZG28 !== 'undefined' && ZG28.openQuests) ZG28.openQuests(); } catch (e) {} }, 700);
    // 26 · the fight music ends with the Binder (Kris: "even after freeing the spirit and defeating the binder, intense skirmish music is still
    //      going. needs to be chill music again"). When a spirit goes free, whatever the Binder had called up (bound to that stone) fades away
    //      with him; and the skirmish only counts a foe you can see — alive, shown, and inside the view.
    if (typeof ZSPIRIT !== 'undefined' && ZSPIRIT.free) { var fr0 = ZSPIRIT.free; ZSPIRIT.free = function (ws, sp) { var r = fr0.apply(this, arguments); try { (ws.worldMonsters || []).slice().forEach(function (m) { if (!m || m.dead || m._binder !== sp.id) return;
            try { var c = ws.add.circle(m.x, m.y, 10, 0x6fe3f5, 0.5).setDepth(WR_DEPTH(m.y)); ws.tweens.add({ targets: c, radius: 46, alpha: 0, duration: 500, onComplete: function () { c.destroy(); } }); } catch (e) {} ZSPIRIT._drop(ws, m); });
          if (typeof ZAUDIO !== 'undefined') ZAUDIO._fightT = 0; if (typeof ZD28 !== 'undefined') ZD28.combatT = 0; } catch (e) {} return r; }; }
    if (typeof ZPT1227 !== 'undefined' && ZPT1227.fightNow) { ZPT1227.fightNow = function (ws) { try { var x = ws.player.x, y = ws.player.y, V = ws.cameras.main.worldView;
          return (ws.worldMonsters || []).some(function (m) { if (!m || m.dead || !(m._engT && Date.now() - m._engT < 5000) || Math.hypot(m.x - x, m.y - y) >= 420) return false; if ((m.hp !== undefined && m.hp <= 0)) return false; var c = m.cont || m.spr; if (c && (c.visible === false || c.alpha < 0.05 || !c.scene)) return false;
            return !V || (m.x > V.x - 40 && m.x < V.right + 40 && m.y > V.y - 40 && m.y < V.bottom + 60); }); } catch (e) { return false; } }; }
    // 27 · no breathing lines on dry grass (Kris: "these dark black lines in the middle of the grass that breathe darker and lighter need to be
    //      removed"). They were drawn into a chunk's moving-water flipbook (05d) — water-edge strokes along a thin wet trace — and that layer
    //      cross-fades between its frames, so they pulsed. The flipbook is now kept only over open water (shallow, deep, sea, lilies, reeds):
    //      every other tile's square is cleared from all of its frames before the chunk is shown.
    if (typeof WorldScene !== 'undefined') { var WP2 = WorldScene.prototype, wf0 = WP2._wrMount; WP2._wrMount = function (o) { try { var tl = this.wd && this.wd.tiles; if (o && o.flip && o.flip.canvas && tl && !o.flip._p28) { o.flip._p28 = 1;
          var FL = o.flip.L, nf = o.flip.nf, cv = o.flip.canvas, g = cv.getContext('2d'), k = FL / WCH, tx0 = o.cx * WCH, ty0 = o.cy * WCH, wet = function (x, y) { var t = tl[y] && tl[y][x]; return t === T.SHALLOW_WATER || t === T.DEEP_WATER || t === T.OCEAN || t === T.LILY || t === T.REED || t === T.REEF; }, n = 0;
          for (var ty = 0; ty < WCH; ty++) for (var tx = 0; tx < WCH; tx++) { if (wet(tx0 + tx, ty0 + ty)) continue; var near = false; for (var dy = -1; dy <= 1 && !near; dy++) for (var dx = -1; dx <= 1; dx++) if (wet(tx0 + tx + dx, ty0 + ty + dy)) { near = true; break; } if (near) continue;
            for (var q = 0; q < nf; q++) g.clearRect(Math.floor(tx * k), q * FL + Math.floor(ty * k), Math.ceil(k), Math.ceil(k)); n++; } ZP28.flipCut = (ZP28.flipCut || 0) + n; } } catch (e) {} return wf0.apply(this, arguments); }; }
    // 28 · no play-time guesses anywhere (Kris: "i don't like the reference to amount of time the adventure site will take, let's remove all of
    //      these"): the "⏱ ≈ 8 min (yours: …)" on a site's door prompt and the little map's line, the "about 8 min" in the side-site lists and
    //      a site's notes, and the "≈ 8 min" under "Clear …" in the welcome-back goals are gone.
    if (typeof ZSITET !== 'undefined') ZSITET.on = false;
    if (typeof ZS147 !== 'undefined' && ZS147.est) ZS147.est = function () { return null; };
    if (typeof ZRECAP !== 'undefined' && ZRECAP.goals) { var rg0 = ZRECAP.goals; ZRECAP.goals = function () { var G = rg0.apply(this, arguments); try { (G || []).forEach(function (g) { if (/^≈ .* min$/.test(g[2] || '')) g[2] = 'the nearest adventure site'; }); } catch (e) {} return G; }; }
    // 29 · the Saga's teal arrow shows its paces, and both arrows keep clear of the season line (Kris: "the blue arrow for showing main saga
    //      quests needs to have a number to show proximity, and not be overlapping with the season, as you can hardly see it"). The arrows
    //      now ride a box inside the little map's edge whose top sits below the season-and-day line, and each shows the paces left beside it.
    if (typeof ZJOUR !== 'undefined' && ZJOUR.mark) { ZJOUR.mark = function (ctx, cv, ws, T, kind) { var C = ZJOUR.COL[kind], cw = cv.width, ch = cv.height, dx = T.x - ws.player.x, dy = T.y - ws.player.y, d = Math.hypot(dx, dy) / TILE, a = Math.atan2(dy, dx), t = Date.now() / 1000;
        ctx.save(); ctx.translate(cw / 2, ch / 2);
        if (d < 3) { ctx.strokeStyle = 'rgba(' + C.r + ',' + (0.6 + 0.3 * Math.sin(t * 5)) + ')'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, kind === 'main' ? 18 : 13, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); return; }
        var inset = kind === 'main' ? 22 : 30, top = ch * 0.22 + (kind === 'main' ? 0 : 8), hx = cw / 2 - inset, hyU = ch / 2 - top, hyD = ch / 2 - inset, c = Math.cos(a), sn = Math.sin(a), hy = sn < 0 ? hyU : hyD;
        var k = Math.min(Math.abs(c) > 1e-6 ? hx / Math.abs(c) : 1e9, Math.abs(sn) > 1e-6 ? hy / Math.abs(sn) : 1e9), px = c * k, py = sn * k;
        ctx.translate(px, py); ctx.rotate(a); ctx.fillStyle = C.f; ctx.strokeStyle = C.s; ctx.lineWidth = 3; ctx.shadowColor = C.g; ctx.shadowBlur = 10 + 4 * Math.sin(t * 4);
        if (kind === 'main') { ctx.beginPath(); ctx.moveTo(18, 0); ctx.lineTo(2, -11); ctx.lineTo(-12, 0); ctx.lineTo(2, 11); ctx.closePath(); ctx.stroke(); ctx.fill();
          ctx.shadowBlur = 0; ctx.strokeStyle = C.s; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(10, 0); ctx.moveTo(3, 0); ctx.lineTo(-2, -5); ctx.moveTo(3, 0); ctx.lineTo(-2, 5); ctx.stroke(); }
        else { ctx.beginPath(); ctx.moveTo(16, 0); ctx.lineTo(-10, -12); ctx.lineTo(-4, 0); ctx.lineTo(-10, 12); ctx.closePath(); ctx.stroke(); ctx.fill(); }
        ctx.restore();
        var n = Math.round(d), lbl = n >= 1000 ? (Math.round(n / 100) / 10) + 'k' : String(n), k2 = Math.max(0, k - 26), tx = cw / 2 + c * k2, ty = ch / 2 + sn * k2;
        ctx.save(); ctx.font = 'bold 15px "Segoe UI",sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = 4; ctx.strokeStyle = kind === 'main' ? 'rgba(0,30,28,.92)' : 'rgba(30,18,0,.9)'; ctx.strokeText(lbl, tx, ty); ctx.fillStyle = kind === 'main' ? '#7ff8e6' : '#ffe27a'; ctx.fillText(lbl, tx, ty); ctx.restore(); }; }
    // 30 · always on top of the stairs (Kris, at a tower's exit: "issue with sometimes being on top of, sometime below an object, in this
    //      instance stairs. needs to be fixed"). Dec 24 drew the hero over the stairs picture only while his feet were ON the stair tile; the
    //      picture hangs a tile or more below that tile, so standing just in front of it (where you arrive and where you press Tab) he went
    //      behind it. The ground behind the stairs is blocked, so any overlap is you in front: within a tile to either side and from a tile
    //      above to two tiles below the stair, you are drawn over it.  Bible W10-R.
    if (typeof ZPK1223 !== 'undefined' && ZPK1223.onStair) { ZPK1223.onStair = function (sc) { var t = sc.dtiles; if (!t) return false; var x = Math.floor(sc.px / TILE), y = Math.floor((sc.py + ((typeof ZFEET !== 'undefined' && ZFEET.D) || 0)) / TILE);
        for (var dy = -2; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) { var v = t[y + dy] && t[y + dy][x + dx]; if (v === DNG.UP || v === DNG.DOWN) return true; } return false; }; }
  }, 160);
  ZP28.roomBox = function (sc) { var L = sc.children.list.filter(function (o) { return o.type === 'Image' && o.texture && /^spr_/.test(o.texture.key); }), fl = null, wb = null;
    L.forEach(function (o) { if (o.displayWidth > 300 && o.displayHeight > 150 && (!fl || o.displayWidth * o.displayHeight > fl.displayWidth * fl.displayHeight)) fl = o; });
    if (!fl) return null; var fx0 = fl.x - fl.originX * fl.displayWidth, fy0 = fl.y - fl.originY * fl.displayHeight;
    L.forEach(function (o) { if (o !== fl && o.displayWidth > 300 && o.displayHeight < 80 && o.y < fy0 + 4 && (!wb || o.y < wb.y)) wb = o; });
    var wy = wb ? wb.y - wb.originY * wb.displayHeight + wb.displayHeight : fy0; return { L: L, fl: fl, x0: fx0, x1: fx0 + fl.displayWidth, y0: fy0, wall: wy }; };
  ZP28.room = function (sc) { var R = ZP28.roomBox(sc); if (!R) return; R.L.forEach(function (o) { if (o === R.fl || o._p28r || o.originY < 0.9 || o.displayWidth > 300) return; var w = o.displayWidth, h = o.displayHeight, l = o.x - o.originX * w, rr = l + w, top = o.y - h;
      if (o.y > R.y0 + 10) { if (l < R.x0 - 2) { o.x += R.x0 - l + 2; o._p28r = 1; } else if (rr > R.x1 + 2) { o.x -= rr - R.x1 + 2; o._p28r = 1; } return; }
      if (R.wall < R.y0 - 6 && top < R.wall - 4 && o.y > R.wall + 2 && o.y <= R.y0 + 6) { var k = (R.wall - 1 - top) / h; if (k > 0.4) { o.setScale(o.scaleX * k, o.scaleY * k); o.y = R.wall - 1; o._p28r = 1; } } }); };
  ZP28.roomCheck = function (sc) { var R = ZP28.roomBox(sc), out = []; if (!R) return out; R.L.forEach(function (o) { if (o === R.fl || o.originY < 0.9 || o.displayWidth > 300) return; var w = o.displayWidth, l = o.x - o.originX * w, top = o.y - o.displayHeight;
      if (o.y > R.y0 + 10 && (l < R.x0 - 2 || l + w > R.x1 + 2)) out.push(['side', o.texture.key, Math.round(o.x), Math.round(o.y)]); else if (o.y <= R.y0 + 6 && R.wall < R.y0 - 6 && top < R.wall - 4 && o.y > R.wall + 2) out.push(['wall', o.texture.key, Math.round(o.x), Math.round(o.y)]); }); return out; };
  /* 8 · "when you approach them, there's a slight glowing light at the front of the building that goes away when you get close enough. this
     glow needs to be removed for consistent lighting": each painted building carried a small warm light at its front (07k's vbuild light, from
     before the windows were lit from the paintings). It is hidden; the windows' own light and the street lamps stay. */
  ZP28.noFront = function (ws) { var B = ws.buildings || [], P = ws.player; if (!B.length || !P) return;
    ws.children.list.forEach(function (o) { if ((o._p28f && !o.visible) || o.blendMode !== 1 || o.type !== 'Image' || !o.texture || o.texture.key !== 'glow' || Math.abs(o.x - P.x) > 700 || Math.abs(o.y - P.y) > 500) return;
      var tc = o.tintTopLeft, warm = tc === 0xffc870 || tc === 0xffc871; if (!warm) return;
      for (var i = 0; i < B.length; i++) { var b = B[i], cx = b.worldX + b.w * TILE / 2, foot = b.worldY + b.h * TILE; if (Math.abs(o.x - cx) < 26 && o.y > foot - 60 && o.y < foot - 12) { if (!o._p28f) ZP28.fronts = (ZP28.fronts || 0) + 1; o._p28f = 1; o.setVisible(false); o.setAlpha(0); return;      /* Dec 30: and again if the night's lights show it once more */ } } }); };
  /* 11 · "this tree here covers up the lamp post as well as something else behind it … its OK for them to partially overlap, but still
     considering their keep-out zones, but they should never fully obscure or obscure more than 50% of other objects" (Bible W9-R3): a
     standing piece hidden more than half by a taller one in front of it steps sideways (the smaller one moves; a building never does),
     just far enough to show at least half, onto clear ground; if there is no such spot near, it is taken away (a lamp, a sign, a prop). */
  ZP28.box = function (o) { var dw = o.displayWidth, dh = o.displayHeight; return { x: o.x - o.originX * dw, y: o.y - o.originY * dh, w: dw, h: dh }; };
  ZP28.cov = function (A, B) { var x0 = Math.max(A.x, B.x), y0 = Math.max(A.y, B.y), x1 = Math.min(A.x + A.w, B.x + B.w), y1 = Math.min(A.y + A.h, B.y + B.h); return x1 <= x0 || y1 <= y0 ? 0 : (x1 - x0) * (y1 - y0) / (B.w * B.h); };
  ZP28.unhide = function (ws) { if (typeof ZD28 === 'undefined' || !ZD28.standing) return; var P = ws.player; if (!P) return; var L = ws.children.list.filter(function (o) { return !o._p28u && ZD28.standing(o) && Math.abs(o.x - P.x) < 640 && Math.abs(o.y - P.y) < 460; });
    var LA = ws.children.list.filter(function (o) { return o.type === 'Image' && o.visible && o.blendMode === 0 && (o._zcv || ZD28.standing(o)) && o.depth >= 1 && o.depth <= 11 && Math.abs(o.x - P.x) < 700 && Math.abs(o.y - P.y) < 520; });
    var isBld = function (o) { return /^z3_sp\d|^vb_|_homes|house|hall/.test(o.texture.key || '') && o.displayWidth > 120; };
    L.forEach(function (B) { if (isBld(B) || B.displayHeight > 200) return; var bb = ZP28.box(B), worst = null, wc = 0;
      LA.forEach(function (A) { if (A === B || A.depth <= B.depth || A.displayHeight < B.displayHeight * 0.8) return; var c = ZP28.cov(ZP28.box(A), bb); if (c > wc) { wc = c; worst = A; } });
      if (!worst || wc <= 0.5) return; B._p28u = 1; var ab = ZP28.box(worst), parts = [B, B._v160g, B._v161p, B._glow];
      var need = function (dx) { var b2 = { x: bb.x + dx, y: bb.y, w: bb.w, h: bb.h }; return ZP28.cov(ab, b2) <= 0.45 && (typeof Z3 === 'undefined' || Z3.free(ws, B.x + dx, B.y - 4)); };
      var dx = null; for (var st = 8; st <= 160 && dx === null; st += 8) { if (need(-st)) dx = -st; else if (need(st)) dx = st; }
      if (dx === null) { parts.forEach(function (o) { if (o && o !== B) try { o.destroy(); } catch (e) {} }); B.setVisible(false); ZP28.gone = (ZP28.gone || 0) + 1; return; }
      parts.forEach(function (o) { if (o) o.x += dx; }); if (B._v161p && B._v161p._base) B._v161p._base.x = B._v161p.x; ZP28.shifted = (ZP28.shifted || 0) + 1; }); };
  /* 15 · a monster's stone wall and trap go when their time is up, fight or no fight (Kris: "we still have the pixel art image of the waystone
     and a pixel green flag here. both need to be removed" — beside the camp chest of Oswin's purse). They were a guard's raised stone wall
     and mine trap: their timers only ran while the monster engine ran its fight, so once the guards were beaten they stayed for good. */
  ZP28.fxAge = function (ws) { var F = ws._mxFx; if (!F) return; var now = ws.time.now; ['walls', 'traps'].forEach(function (k) { F[k] = (F[k] || []).filter(function (w) { if (!w.g || !w.g.scene) return false; if (!w._p28t) w._p28t = now;
      if (now - w._p28t > ((w.t || 6) + 2) * 1000) { try { w.g.destroy(); } catch (e) {} ZP28.fxGone = (ZP28.fxGone || 0) + 1; return false; } return true; }); }); };
  /* 16 · on top of a flat thing, always (Kris: "there's weird overlap going on for pia's objects. i sometimes am on top of, sometime behind
     this mat and pins. needs to be consistent, and should be on top of. check for any other objects that have inconsistency"). Pia's
     target mat with its little pin stand was a flat piece (W-rules: you stand on it) but sorted by its foot like a standing one, so the hero
     went behind it when north of that line. Every painted piece the walk rules call flat but that sat in the sorted band now lies under
     everyone (Bible W10-R); ZP28.flatSorted(ws) lists any still sorted. */
  ZP28.FLAT_D = 0.95;
  ZP28.flat = function (ws) { if (typeof ZD28 === 'undefined' || !ZD28.standing) return; ws.children.list.forEach(function (o) { if (o._p28fl || o.type !== 'Image' || !o._zcv || o.blendMode !== 0 || o.depth < 1 || o.depth > 11.5) return;
      if (/_tent|_hut|_lamp|_tree|_sign|_house|_hall|_wall|_rack$/.test(o.texture.key || '')) return; if (o.displayHeight > 90 || ZD28.standing(o)) return; o._p28fl = 1; (ZP28.flatL = ZP28.flatL || []).push(o.texture.key); o.setDepth(ZP28.FLAT_D); ZP28.flats = (ZP28.flats || 0) + 1; }); };
  ZP28.flatSorted = function (ws) { return ws.children.list.filter(function (o) { return o.type === 'Image' && o._zcv && o.visible && o.blendMode === 0 && o.depth >= 1 && o.depth <= 11.5 && o.displayHeight <= 90 && !/_tent|_hut|_lamp|_tree|_sign|_house|_hall|_wall|_rack$|gate/.test(o.texture.key || '') && !ZD28.standing(o); }).map(function (o) { return o.texture.key; }); };
  ZP28.lampGap = function (ws) { var Q = ws._v160, P = ws.player; if (!Q || !Q.lamps || !P || typeof _vbBlockRects !== 'function') return; var R = _vbBlockRects(ws.wd), G = (typeof TILE !== 'undefined' ? TILE : 32);
    Q.lamps.forEach(function (im) { if (!im.scene || im._p28g || Math.abs(im.x - P.x) > 600 || Math.abs(im.y - P.y) > 450) return; im._p28g = 1; var hw = Math.max(10, im.displayWidth * 0.3);
      for (var i = 0; i < R.length; i++) { var r = R[i]; if (im.y < r[1] - 16 || im.y > r[3] + 16) continue; var gapL = r[0] - (im.x + hw), gapR = (im.x - hw) - r[2]; if (gapL >= G || gapR >= G || (im.x > r[0] && im.x < r[2])) continue;
        var dx = gapL > gapR ? -(G - gapL + 2) : (G - gapR + 2); [im, im._v160g, im._v161p].forEach(function (o) { if (o) o.x += dx; }); if (im._v161p && im._v161p._base) im._v161p._base.x = im._v161p.x; ZP28.moved = (ZP28.moved || 0) + 1; break; } }); };
})();

// ── 24 · Tob walks you to the stables, and Hana gives you the horse for his crows (Kris: "when defeating the scarecrows for the farmer, he says
//    to come with him to get your mount. he should lead you to the stables after this"; Kris's pick, Dec 28 night: "Hana gives it as his
//    reward"). When Tob's "Crows and Goblins" is done: Tob says Hana owes him, walks ahead to the stables door (waiting when you fall behind,
//    like Oswin's walk), and at the door Hana gives you the horse as Tob's thanks, then her talk about where a horse may not go.
//    Switch: ?tob1228=0.
var ZTOB = { on: !/[?&]tob1228=0/.test(location.search || ''), SPD: 88,
  LINE: 'And you two — Hana at the stables owes me a cartload of carrots. Come with me; I\'ll see you get a horse for this. Stay close!',
  door: function (ws) { var b = (ws.buildings || []).find(function (b) { return b.type === 'stables'; }); if (!b) return null; var x = b.worldX + b.w * TILE / 2, y = b.worldY + b.h * TILE + TILE * 0.8;
    for (var r = 0; r < 5; r++) for (var dx = -r; dx <= r; dx++) if (ws._canGo(x + dx * TILE, y + r * TILE, null)) return { x: x + dx * TILE, y: y + r * TILE }; return { x: x, y: y }; },
  start: function (ws) { var ps = ws.playerState; if (!ZTOB.on || !ps || ps.tobLead || (ps.ownedMounts || []).indexOf('horse') >= 0) return; ps.tobLead = 1; var d = ZTOB.door(ws); if (!d || typeof CHX === 'undefined' || typeof ZWALK === 'undefined') return ZTOB.give(ws);
    var P = ws.player, at = { x: P.x + TILE * 1.5, y: P.y }; if (!ws._canGo(at.x, at.y, null)) at = { x: P.x - TILE * 1.5, y: P.y };
    var im = CHX.sprite(ws, 'vf_farmer', at.x, at.y + 12, 1.45); if (!im) return ZTOB.give(ws); var tag = typeof domText === 'function' ? domText(ws, at.x, at.y - 44, 'Tob the Farmer', { fontSize: '9px', color: '#ffe9a8', fontFamily: 'Segoe UI', stroke: '#000', strokeThickness: 3 }).setOrigin(0.5).setDepth(20) : null;
    ZTOB.T = { ws: ws, im: im, tag: tag, x: at.x, y: at.y, path: ZWALK.route(ws, at, d), i: 0, wait: false, t: 0 };
    if (!ws._tobHook) { ws._tobHook = 1; ws.events.on('update', function (t, dt) { try { ZTOB.step(ws, (dt || 16) / 1000); } catch (e) {} }); ws.events.once('shutdown', function () { ws._tobHook = 0; if (ZTOB.T) { ZTOB.T = null; ps.tobLead = 0; } }); } },
  step: function (ws, dt) { var O = ZTOB.T; if (!O || O.ws !== ws || !O.im.active) return; if (typeof ZDLG !== 'undefined' && ZDLG.open) return; var P = ws.player, dP = Math.hypot(P.x - O.x, P.y - O.y), moving = false;
    if (dP > TILE * 5) O.wait = true; else if (dP < TILE * 3) O.wait = false;
    if (O.wait) { O.t += dt; if (O.t > 7) { O.t = 0; showNotif('Tob waits for you — walk up to him and he leads on to the stables', '#ffe9a8'); } O.im.setFlipX(P.x < O.x); }
    else { var tg = O.path[O.i]; if (tg) { var dx = tg.x - O.x, dy = tg.y - O.y, L = Math.hypot(dx, dy), st = ZTOB.SPD * dt; if (L <= st) { O.x = tg.x; O.y = tg.y; O.i++; } else { O.x += dx / L * st; O.y += dy / L * st; O.im.setFlipX(dx < 0); } moving = true; }
      else { ZTOB.end(ws); return; } }
    var bob = moving ? Math.abs(Math.sin(Date.now() / 110)) * 2 : 0; O.im.setPosition(O.x, O.y + 12 - bob).setDepth(WR_DEPTH(O.y)); if (O.tag) O.tag.setPosition(O.x, O.y - 44 - bob); },
  end: function (ws) { var O = ZTOB.T; ZTOB.T = null; var say = function (n, id, t, done) { if (typeof ZDLG !== 'undefined' && ZDLG.on) ZDLG.say(n, t, { id: id, done: done }); else { showNotif(n + ': ' + t, '#ffe9a8'); if (done) done(); } };
    say('Tob the Farmer', 'vf_farmer', 'Hana! These two saved Sigurd and Gudrun from the crows. That squares the carrots, I reckon.', function () {
      try { if (O) { O.im.destroy(); if (O.tag) O.tag.destroy(); } } catch (e) {}
      say('Hana the Stable Master', 'npc_stables', 'Saved the scarecrows, did you? Then Tob\'s carrots buy you this — she\'s yours, no gold asked.', function () { ZTOB.give(ws); }); }); },
  give: function (ws) { var ps = ws.playerState; if (!ps) return; ps.ownedMounts = ps.ownedMounts || []; if (ps.ownedMounts.indexOf('horse') < 0) ps.ownedMounts.push('horse'); if (!ps.activeMount) ps.activeMount = 'horse';
    try { var at = typeof _stablesEdgePx === 'function' ? _stablesEdgePx(ws) : null; if (at && !ps.parkedMount) { ps.parkedMount = { id: 'horse', x: at.x, y: at.y, map: 'world' }; if (ws._pmBuild) ws._pmBuild(); } } catch (e) {}
    showNotif('🐎 A horse of your own — M to ride, out past the wall', '#88ffcc'); if (ws._emitUI) ws._emitUI(); if (ws._save) ws._save();
    if (typeof ZD28 !== 'undefined' && ZD28.mountTalk) ZD28.mountTalk(ws); } };
(function () { if (!ZTOB.on) return; setTimeout(function () { if (typeof ZNPCQ === 'undefined' || !ZNPCQ.finish) return; var f0 = ZNPCQ.finish, p0 = ZNPCQ.pay;
  ZNPCQ.finish = function (ws, q) { if (q && q.id === 'crows' && q.end && q.end.indexOf(ZTOB.LINE) < 0) { var keep = q.end; q.end = keep.concat([ZTOB.LINE]); try { return f0.apply(this, arguments); } finally { q.end = keep; } } return f0.apply(this, arguments); };
  ZNPCQ.pay = function (ws, rw, q) { var r = p0.apply(this, arguments); try { if (q && q.id === 'crows') setTimeout(function () { ZTOB.start(ws); }, 300); } catch (e) {} return r; }; }, 200); })();

// ── 31 · the level-up moment (Kris: "i like the little pop-up for acheiving the next level, but let's make it bigger, and dissapate in a cool
//    way, and pause the game momentarily so you can appreciate it and not worry about things in the game. let's center the visual, and also
//    add in one of the banner frames we developed like when you discover a new area"). The level banner is now the saga banner frame (the
//    painted frames Kris picked for a new realm), large in the middle of the screen; the world holds still for 1.8 s while it shows (no foe
//    moves, no blow lands), then it rises, flares gold and breaks into drifting rune-sparks as play resumes. Switch: ?lvl1228=0.
var ZLVL = { on: !/[?&]lvl1228=0/.test(location.search || ''), HOLD: 1800,
  css: function () { if (document.getElementById('zlvl-css')) return; var st = document.createElement('style'); st.id = 'zlvl-css'; st.textContent =
    '#zlvl{position:fixed;inset:0;z-index:9800;display:flex;align-items:center;justify-content:center;pointer-events:none;background:radial-gradient(ellipse at center,rgba(255,214,110,.16),rgba(4,6,10,.35) 60%,rgba(4,6,10,.5));animation:zlvlBg .4s ease-out}' +
    '#zlvl .zl-b{position:relative;width:min(760px,88vw);animation:zlvlIn .55s cubic-bezier(.2,1.4,.4,1) both}#zlvl .zl-b img{width:100%;display:block;filter:drop-shadow(0 0 22px rgba(255,210,90,.55)) drop-shadow(0 10px 30px rgba(0,0,0,.7))}' +
    '#zlvl .zl-t{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}#zlvl .zl-t b{font:700 clamp(40px,6vw,72px) "Eagle Lake",Georgia,serif;color:#ffe9a8;letter-spacing:2px;text-shadow:0 0 18px rgba(255,200,80,.9),0 4px 10px #000}' +
    '#zlvl .zl-t small{margin-top:6px;font:600 clamp(15px,1.8vw,22px) Georgia,serif;color:#f4f0e2;text-shadow:0 2px 6px #000}#zlvl .zl-k{position:absolute;left:50%;top:50%;width:6px;height:6px;border-radius:50%;background:#ffe27a;box-shadow:0 0 10px #ffd24a;opacity:0}' +
    '#zlvl.out{animation:zlvlBgOut .9s ease-in forwards}#zlvl.out .zl-b{animation:zlvlOut .9s ease-in forwards}#zlvl.out .zl-k{animation:zlvlK 1.1s ease-out forwards}' +
    '@keyframes zlvlBg{from{opacity:0}to{opacity:1}}@keyframes zlvlBgOut{to{opacity:0}}@keyframes zlvlIn{0%{opacity:0;transform:scale(.55) translateY(30px)}100%{opacity:1;transform:none}}' +
    '@keyframes zlvlOut{0%{opacity:1;transform:none;filter:none}35%{opacity:1;transform:scale(1.06) translateY(-8px);filter:brightness(1.8)}100%{opacity:0;transform:scale(1.18) translateY(-60px);filter:brightness(2.4) blur(6px)}}' +
    '@keyframes zlvlK{0%{opacity:1;transform:translate(0,0) scale(1)}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.3)}}';
    document.head.appendChild(st); },
  show: function (title, sub) { if (!ZLVL.on || typeof document === 'undefined') return false; ZLVL.css(); var old = document.getElementById('zlvl'); if (old) old.remove();
    var I = typeof ZBANNER !== 'undefined' && ZBANNER.ids ? ZBANNER.ids() : [], pic = I.length && typeof Z2 !== 'undefined' ? Z2.pic(I[0]) : null;
    var d = document.createElement('div'); d.id = 'zlvl'; var sparks = ''; for (var i = 0; i < 26; i++) { var a = i / 26 * Math.PI * 2, r = 160 + (i % 5) * 50; sparks += '<i class="zl-k" style="--dx:' + Math.round(Math.cos(a) * r) + 'px;--dy:' + Math.round(Math.sin(a) * r * 0.6 - 40) + 'px;animation-delay:' + (i % 6) * 0.04 + 's"></i>'; }
    d.innerHTML = '<div class="zl-b">' + (pic ? '<img src="' + pic + '" alt="">' : '<div style="height:200px;border:2px solid #ffe27a;border-radius:14px;background:linear-gradient(180deg,#1c1a28,#0e0c16)"></div>') + '<div class="zl-t"><b></b><small></small></div>' + sparks + '</div>';
    d.querySelector('b').textContent = title || ''; d.querySelector('small').textContent = sub || ''; (document.getElementById('app') || document.body).appendChild(d);
    var sc = null; try { sc = typeof _activePlayScene === 'function' ? _activePlayScene(false) : game.scene.getScene('World'); } catch (e) {} var held = false;
    try { if (sc && sc.scene && sc.scene.isActive() && !sc.scene.isPaused()) { sc.scene.pause(); held = true; ZLVL._sc = sc; } } catch (e) {}
    setTimeout(function () { try { if (held && sc && sc.scene && sc.scene.isPaused() && ZLVL._sc === sc) sc.scene.resume(); } catch (e) {} ZLVL._sc = null; d.classList.add('out'); setTimeout(function () { d.remove(); }, 1150); }, ZLVL.HOLD);
    return true; } };
(function () { if (!ZLVL.on) return; setTimeout(function () { if (typeof ZLogo === 'undefined' || !ZLogo.banner) return; var b0 = ZLogo.banner;
  ZLogo.banner = function (id, title, sub) { try { if (/^Level \d+/.test(String(title || '')) && ZLVL.show(title, sub)) return; } catch (e) {} return b0.apply(this, arguments); }; }, 200); })();

// ── 32 · the boss waits for the floor's puzzle (Kris, the Rime Spire's top floor: "the boss should not have appeared until i solved the floor,
//    and the door became accessible"). On a last floor that has a puzzle (a sealed door), the boss's rune circle does not wake until the
//    puzzle is solved; walking into the arena before that only shows the sealed door.  Bible E-R12.
(function () { setTimeout(function () { if (typeof ZAR === 'undefined' || !ZAR.appear || typeof ZS147G === 'undefined') return; var ap0 = ZAR.appear;
  ZAR.appear = function (S) { try { var p = ZS147G.pz && ZS147G.pz(S); if (p && p.seal && !ZS147G.st(S).solved) {      /* a floor sealed by its puzzle (its door locked until solved); a puzzle that only hides a treasure does not hold the boss */ if (!S._p28seal || S.time.now - S._p28seal > 9000) { S._p28seal = S.time.now; showNotif('The arena is sealed — solve this floor first', '#cfe8ff'); } return; } } catch (e) {} return ap0.apply(this, arguments); }; }, 220); })();

// ── 33 · the arena's rune wall, painted (Kris: "the rune wall is nice, but we need to update to painted images, instead of just this pixel
//    art"). Ordered Dec 28 night (sc_rw1228: a straight wall piece, its upright, and a corner runestone); when they are in, the wall is built
//    from them along the arena's border (pieces repeat along each side, a runestone at each corner, glowing and breathing as before).
(function () { setTimeout(function () { if (typeof ZAR === 'undefined' || !ZAR.wall) return; var w0 = ZAR.wall;
  ZAR.wall = function (S, P) { var Zs = typeof _scn === 'function' ? _scn() : null; if (!Zs || !Zs.has || !Zs.has('rw_wall_h') || !Zs.has('rw_wall_v') || !Zs.has('rw_post')) return w0.apply(this, arguments);
    try { var L = [], kH = Zs.texture(S, 'rw_wall_h', 40), kV = Zs.texture(S, 'rw_wall_v', 96), kP = Zs.texture(S, 'rw_post', 56); if (!kH || !kV || !kP) return w0.apply(this, arguments);
      var put = function (k, x, y, d, sx, sy) { var o = S.add.image(x, y, k.key).setOrigin(0.5, 1).setScale(k.scale * (sx || 1), k.scale * (sy || 1)).setDepth(d); L.push(o); return o; };
      var wH = kH.w || 128, hV = kV.h || 128, x, y;
      for (x = P.x0 + wH / 2; x < P.x1; x += wH) { put(kH, x, P.y0 + 10, 4.95); put(kH, x, P.y1 + 4, 12.2); }
      for (y = P.y0 + hV; y < P.y1 + hV / 2; y += hV) { put(kV, P.x0, Math.min(y, P.y1 + 4), 4.96); put(kV, P.x1, Math.min(y, P.y1 + 4), 4.96); }
      [[P.x0, P.y0 + 10, 4.97], [P.x1, P.y0 + 10, 4.97], [P.x0, P.y1 + 6, 12.3], [P.x1, P.y1 + 6, 12.3]].forEach(function (c) { put(kP, c[0], c[1], c[2]); });
      L.forEach(function (o) { o.setAlpha(0); S.tweens.add({ targets: o, alpha: 1, duration: 700 }); }); S.tweens.add({ targets: L, alpha: { from: 1, to: 0.8 }, delay: 800, duration: 1300, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
      S._zarWall = L; } catch (e) { return w0.apply(this, arguments); } }; }, 220); })();

// ── 34 · no words under the buttons (Kris, the Rime Witch's scene after her tower: "the words are obscured by my buttons on the bottom, so
//    this needs to be updated. also bible verse to make sure we don't have words under these buttons"). While a full-screen story scene is
//    up (a master's "before the dark", a story card, a cut-scene caption), the action bar and the button row step out of sight, and the
//    scene's words sit in a dark band well above where the buttons were.  Bible J-R8; ZP28.underHud() lists any shown text under a button.
(function () { if (typeof document === 'undefined') return; var st = document.createElement('style'); st.textContent =
  'body.zp28-scene #action-icon-bar,body.zp28-scene #action-bar{visibility:hidden!important}' +
  '.zmage-scene{z-index:9700!important}.zms-cap{bottom:16%!important;background:linear-gradient(180deg,rgba(6,8,14,.55),rgba(6,8,14,.8));padding:12px 26px 14px;border-radius:14px;box-shadow:0 8px 30px rgba(0,0,0,.5)}';
  document.head.appendChild(st);
  setInterval(function () { var on = !!document.querySelector('.zmage-scene:not(.out), .zbanner, #zlvl, .zcut-on'); if (document.body.classList.contains('zp28-scene') !== on) document.body.classList.toggle('zp28-scene', on);
    /* run 8: a shop or other window's last rows sat under the round skill buttons (the apothecary's "Bramble Oil") — while a window is open the skill row steps out of sight */
    var md = false; try { md = typeof _openOverlays === 'function' && _openOverlays().length > 0; } catch (e) {} if (document.body.classList.contains('zp28-modal') !== md) document.body.classList.toggle('zp28-modal', md); }, 150);
  var st2 = document.createElement('style'); st2.textContent = 'body.zp28-modal #action-icon-bar,body.zp28-modal #zt28-task{visibility:hidden!important}';  /* the lesson pill sat over the shopkeeper's greeting (run 8: Tilda, the tailor) */ document.head.appendChild(st2); })();
ZP28.underHud = function () { var B = [].slice.call(document.querySelectorAll('#action-bar button, #action-icon-bar .aib-slot')).filter(function (b) { var r = b.getBoundingClientRect(), cs = getComputedStyle(b); return r.width > 20 && r.top > innerHeight * 0.7 && cs.visibility !== 'hidden' && cs.display !== 'none'; }).map(function (b) { return b.getBoundingClientRect(); }), out = [];
  [].slice.call(document.querySelectorAll('p, .zms-cap, .zb-t, .zd-text, small')).forEach(function (t) { var r = t.getBoundingClientRect(); if (!r.width || getComputedStyle(t).visibility === 'hidden') return; if (B.some(function (b) { return !(b.right < r.left || b.left > r.right || b.bottom < r.top || b.top > r.bottom); })) out.push((t.textContent || '').slice(0, 40)); }); return out; };

// ── 35 · the pond at the foot of the spring (Kris: "the larger pond at the foot of the spring was not made. fix this, and look into why this
//    wasn't done"). Why: the two painted pools were made on Dec 24 (sm_pool_a, sm_pool_b) and R-335 said "go under the spring next", but no
//    round placed them. Kris's pick (Dec 28 night): see both in the Lab first. ?pool1228=a puts Pool A at the spring's foot (the rock spring
//    pours into it); ?pool1228=b puts Pool B in the spring's place (its bubbling middle is the spring). Until he picks, neither shows.
//    The stream takes the spring's turquoise (Kris ✓ "whole stream, spring turquoise"): ZP28.TURQ tints the stream's water there.
ZP28.POOL = (function () { var m = /[?&]pool1228=([ab])/.exec(typeof location !== 'undefined' ? location.search : ''); return m ? m[1] : (typeof localStorage !== 'undefined' && (function () { try { return localStorage.getItem('zp28pool'); } catch (e) { return null; } })()) || ''; })();
ZP28.pool = function (ws) { if (!ZP28.POOL || ws._p28pool) return; var sp = ws.children.list.find(function (o) { return o.type === 'Image' && o.texture && /^zs_sm_spring/.test(o.texture.key); }); if (!sp || typeof ZScn === 'undefined' || !ZScn.has) return;
  var id = ZP28.POOL === 'b' ? 'sm_pool_b' : 'sm_pool_a'; if (!ZScn.has(id)) return; ws._p28pool = 1;
  if (ZP28.POOL === 'b') { var k = ZScn.texture(ws, id, sp.displayHeight * 1.15); if (!k) return; var im = ws.add.image(sp.x, sp.y + 6, k.key).setOrigin(0.5, 1).setScale(k.scale).setDepth(sp.depth); im._zcv = true; sp.setVisible(false); ws._p28poolIm = im; }
  else { var k2 = ZScn.texture(ws, id, sp.displayHeight * 1.05); if (!k2) return; var im2 = ws.add.image(sp.x + 6, sp.y + sp.displayHeight * 0.85, k2.key).setOrigin(0.5, 1).setScale(k2.scale).setDepth(-3.2); ws._p28poolIm = im2; } };
(function () { setTimeout(function () { if (typeof WorldScene === 'undefined') return; var u0 = WorldScene.prototype.update; WorldScene.prototype.update = function () { var r = u0.apply(this, arguments); try { if (ZP28.POOL && this.game.loop.frame % 60 === 31) ZP28.pool(this); } catch (e) {} return r; }; }, 240); })();

// ── 36 · no "rest to the title" after a site (Kris: "when you rest to the title screen after defeating an adventure site, it says you may lose
//    progress, and then you go all the way back to the title screen! this needs to be removed. i should not have an option to rest by the
//    hearth"). The site's end screen keeps Onward (and the saga card); "🔥 Rest by the hearth" is gone. What it was for and what else could
//    replace it is in the Lab (rest1228).
// ── 37 · a still loading picture (Kris: "when we are loading, the title image should not move in and out, as lag causes it to pulse at
//    different levels of zoom"): the loading screen's background no longer drifts and zooms; it holds still at one size.
(function () { if (typeof document === 'undefined') return; var st = document.createElement('style'); st.textContent = '.zhh-b .zh-rest{display:none!important}#zload .zl-bg{animation:none!important;transform:scale(1.04)!important}'; document.head.appendChild(st);
  setTimeout(function () { if (typeof ZHEARTH !== 'undefined') ZHEARTH.rest = function () { var ws = typeof Z2 !== 'undefined' ? Z2.ws() : null; try { if (ws && ws._save) ws._save(); } catch (e) {} }; }, 200); })();

// ── 38 · nothing small stands on the road (Kris: "these objects need to be removed from the road" — a rune stone, two mossy logs and a pebble
//    stack on the Waystone Road). Any little ground piece (under 90 px: stones, logs, tufts, pebble stacks, small rune stones) whose foot
//    lands on a road's stones is taken away; lamps, signs, posts and anything a quest uses are left. Bible W9-R5; ZP28.onRoad(ws) lists any.
ZP28.ROADKEEP = /lamp|sign|post|well|board|stone_wp|waystone|crypt|chest|camp|npc|pin|gate|fence|bridge|harbor|dock|pier|boat|tent|stall|cart/;
ZP28.offRoad = function (ws) { if (typeof ZR140 === 'undefined' || !ZR140.road || !ws.wd) return; var P = ws.player; if (!P) return;
  ws.children.list.forEach(function (o) { if (o._p28rd || o.type !== 'Image' || !o.visible || !o.texture || o.blendMode !== 0 || o.depth < -7 || o.depth > 11.5) return; if (Math.abs(o.x - P.x) > 900 || Math.abs(o.y - P.y) > 700) return;
    var k = o.texture.key || ''; if (!/^(zs_|zan_)/.test(k) || ZP28.ROADKEEP.test(k) || o.displayHeight > 90 || o.displayWidth > 140) return; o._p28rd = 1;
    var fy = o.y - o.originY * o.displayHeight + o.displayHeight - 4; if (ZR140.road(ws.wd, o.x, fy, 0)) { o.setVisible(false); ZP28.roadGone = (ZP28.roadGone || 0) + 1; (ZP28.roadL = ZP28.roadL || []).push(k); } }); };
ZP28.onRoad = function (ws) { var P = ws.player; return ws.children.list.filter(function (o) { if (P && (Math.abs(o.x - P.x) > 900 || Math.abs(o.y - P.y) > 700)) return false; if (o.type !== 'Image' || !o.visible || !o.texture || o.blendMode !== 0 || o.displayHeight > 90) return false; var k = o.texture.key || ''; if (!/^(zs_|zan_)/.test(k) || ZP28.ROADKEEP.test(k)) return false; return ZR140.road(ws.wd, o.x, o.y - o.originY * o.displayHeight + o.displayHeight - 4, 0); }).map(function (o) { return o.texture.key; }); };
// ── 39 · a voice from outside waits until you are outside (found by the Dec 28 test: Hana's "two hundred gold … come to the stables" spoke over
//    Brask's welcome inside the armory). A line from someone who is not in the room you are in waits until you are back out in the world and
//    nobody else is talking.
(function () { setTimeout(function () { if (typeof ZF170 === 'undefined' || !ZF170.say) return; var s0 = ZF170.say, HERE = { 'Brask the Armorer': 'armory', 'Sergeant Brask': 'armory' };
  ZF170.say = function (who, t, o, done) { var self = this, args = arguments; try { var inB = game.scene.isActive('Building'), bt = inB && game.scene.getScene('Building').building && game.scene.getScene('Building').building.type;
      if (/Hana/.test(String(who)) && (inB || (typeof ZDLG !== 'undefined' && ZDLG.open))) { var go = function () { var b = game.scene.isActive('Building'); if (b || (typeof ZDLG !== 'undefined' && ZDLG.open)) return setTimeout(go, 700); s0.apply(self, args); }; setTimeout(go, 700); return; } } catch (e) {} return s0.apply(this, arguments); }; }, 210); })();

// ── 40 · walking folk keep one size (Kris: "the fair gal here was getting smaller and then larger while walking across the green. need to be
//    consistent size … a bible verse to keep the same size for moving NPCs as well as a check during play testing"). A villager's frames are
//    separate paintings; a few are painted a little smaller or larger than the others, so the figure seemed to breathe in size as it walked.
//    Each frame's drawn height (its opaque pixels, read once) is now evened out against the character's own median frame (within ±18 %),
//    so the figure stays one size whatever frame it shows.  Bible M9-R3; ZP28.folkSize(ws) lists any villager whose drawn height still
//    swings by more than 4 %.
ZP28._fh = {};
ZP28.frameH = function (o) { var key = o.texture.key + '|' + o.frame.name; if (ZP28._fh[key] !== undefined) return ZP28._fh[key]; var h = 0;
  try { var fr = o.frame, src = fr.source.image, w = fr.cutWidth, hh = fr.cutHeight, c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w / 2)); c.height = Math.max(1, Math.round(hh / 2)); var g = c.getContext('2d'); g.drawImage(src, fr.cutX, fr.cutY, w, hh, 0, 0, c.width, c.height);
    var d = g.getImageData(0, 0, c.width, c.height).data, top = -1, bot = -1; for (var y = 0; y < c.height && top < 0; y++) for (var x = 0; x < c.width; x++) if (d[(y * c.width + x) * 4 + 3] > 100) { top = y; break; }
    for (var y2 = c.height - 1; y2 >= 0 && bot < 0; y2--) for (var x2 = 0; x2 < c.width; x2++) if (d[(y2 * c.width + x2) * 4 + 3] > 100) { bot = y2; break; } h = top >= 0 ? (bot - top + 1) * 2 : 0; } catch (e) { h = 0; }
  return (ZP28._fh[key] = h); };
/* a walking frame painted noticeably smaller or larger than the villager's own standing frame (measured from the atlas, Dec 29): the factor that
   brings it back to the standing height. The same table in every build (no pixels are read in the game). Marta's (vf_vendor) one 86-px stride
   frame against her 113-px stance was the fair gal "getting smaller and then larger" on the Green. */
ZP28.FOLK_K = {"vf_boatwright/move/s/1":0.934,"vf_elder/move/b/0":0.916,"vf_elder/move/b/2":0.916,"vf_elder/move/f/0":0.916,"vf_elder/move/f/2":0.924,"vf_fisher/move/s/0":1.068,"vf_glass/move/s/2":1.067,"vf_lamplighter/move/s/0":1.069,"vf_lamplighter/move/s/3":1.08,"vf_vendor/move/s/0":1.314};
ZP28.folkEven = function (ws) { (ws._folk || []).forEach(function (f) { var o = f.im; if (!o || !o.scene || o.type !== 'Image' || o._zgNpc || !/^za_/.test(o.texture.key)) return; var R = o._p28fe || (o._p28fe = {});
    var k = ZP28.FOLK_K[o.frame.name] || 1, base = (o._zo && ZAtlas.kIm) ? ZAtlas.kIm(o, o._ch && o._ch.id) : (R.base0 || (R.base0 = Math.abs(o.scaleX))), s = base * k; if (Math.abs(Math.abs(o.scaleX) - s) > 1e-4) o.setScale(s * Math.sign(o.scaleX || 1), s * Math.sign(o.scaleY || 1)); }); };
ZP28.folkSize = function (ws) { var out = []; (ws._folk || []).forEach(function (f) { var o = f.im; if (!o || !o.scene || !/^za_/.test(o.texture.key)) return; var ch = o._ch && o._ch.id, hh = ZP28.FOLK_H && ZP28.FOLK_H[o.frame.name]; if (!hh) return; var d = Math.abs(o.scaleY) * hh, R2 = f._p28d || (f._p28d = []); R2.push(d); if (R2.length > 60) R2.shift(); var mx = Math.max.apply(null, R2), mn = Math.min.apply(null, R2); if (R2.length > 5 && (mx - mn) / mx > 0.07) out.push([f.F.id, Math.round(mn), Math.round(mx)]); }); return out; };
ZP28.FOLK_H = {"vf_boatwright/idle/f/0":113,"vf_boatwright/idle/f/1":113,"vf_boatwright/move/b/0":114,"vf_boatwright/move/b/2":116,"vf_boatwright/move/f/0":115,"vf_boatwright/move/f/2":116,"vf_boatwright/move/s/0":116,"vf_boatwright/move/s/1":121,"vf_boatwright/move/s/2":116,"vf_boatwright/move/s/3":118,"vf_boatwright/talk/f/0":113,"vf_boatwright/talk/f/1":112,"vf_boatwright/work/f/0":109,"vf_boatwright/work/f/1":110,"vf_boatwright/work/f/2":108,"vf_boatwright/work/f/3":107,"vf_elder/idle/f/0":109,"vf_elder/idle/f/1":109,"vf_elder/move/b/0":119,"vf_elder/move/b/2":119,"vf_elder/move/f/0":119,"vf_elder/move/f/2":118,"vf_elder/move/s/0":110,"vf_elder/move/s/1":114,"vf_elder/move/s/2":113,"vf_elder/move/s/3":113,"vf_elder/talk/f/0":109,"vf_elder/talk/f/1":109,"vf_elder/work/f/0":118,"vf_elder/work/f/1":117,"vf_elder/work/f/2":118,"vf_elder/work/f/3":117,"vf_farmer/idle/f/0":108,"vf_farmer/idle/f/1":108,"vf_farmer/move/b/0":111,"vf_farmer/move/b/2":113,"vf_farmer/move/f/0":114,"vf_farmer/move/f/2":112,"vf_farmer/move/s/0":107,"vf_farmer/move/s/1":107,"vf_farmer/move/s/2":109,"vf_farmer/move/s/3":108,"vf_farmer/talk/f/0":107,"vf_farmer/talk/f/1":108,"vf_farmer/work/f/0":117,"vf_farmer/work/f/1":114,"vf_farmer/work/f/2":113,"vf_farmer/work/f/3":111,"vf_fisher/idle/f/0":110,"vf_fisher/idle/f/1":110,"vf_fisher/move/b/0":115,"vf_fisher/move/b/2":116,"vf_fisher/move/f/0":116,"vf_fisher/move/f/2":115,"vf_fisher/move/s/0":103,"vf_fisher/move/s/1":105,"vf_fisher/move/s/2":105,"vf_fisher/move/s/3":105,"vf_fisher/talk/f/0":109,"vf_fisher/talk/f/1":109,"vf_fisher/work/f/0":116,"vf_fisher/work/f/1":103,"vf_fisher/work/f/2":106,"vf_fisher/work/f/3":107,"vf_glass/idle/f/0":112,"vf_glass/idle/f/1":112,"vf_glass/move/b/0":111,"vf_glass/move/b/2":111,"vf_glass/move/f/0":112,"vf_glass/move/f/2":112,"vf_glass/move/s/0":106,"vf_glass/move/s/1":106,"vf_glass/move/s/2":105,"vf_glass/move/s/3":106,"vf_glass/talk/f/0":110,"vf_glass/talk/f/1":112,"vf_glass/work/f/0":114,"vf_glass/work/f/1":114,"vf_glass/work/f/2":112,"vf_glass/work/f/3":112,"vf_guard/idle/f/0":116,"vf_guard/idle/f/1":115,"vf_guard/move/b/0":118,"vf_guard/move/b/2":119,"vf_guard/move/f/0":120,"vf_guard/move/f/2":118,"vf_guard/move/s/0":116,"vf_guard/move/s/1":121,"vf_guard/move/s/2":115,"vf_guard/move/s/3":114,"vf_guard/talk/f/0":115,"vf_guard/talk/f/1":115,"vf_guard/work/f/0":116,"vf_guard/work/f/1":114,"vf_guard/work/f/2":116,"vf_guard/work/f/3":116,"vf_keeper/idle/f/0":113,"vf_keeper/idle/f/1":111,"vf_keeper/move/b/0":117,"vf_keeper/move/b/2":117,"vf_keeper/move/f/0":117,"vf_keeper/move/f/2":115,"vf_keeper/move/s/0":116,"vf_keeper/move/s/1":117,"vf_keeper/move/s/2":117,"vf_keeper/move/s/3":115,"vf_keeper/talk/f/0":113,"vf_keeper/talk/f/1":115,"vf_keeper/work/f/0":113,"vf_keeper/work/f/1":112,"vf_keeper/work/f/2":114,"vf_keeper/work/f/3":113,"vf_kid1/idle/f/0":104,"vf_kid1/idle/f/1":104,"vf_kid1/move/b/0":109,"vf_kid1/move/b/2":107,"vf_kid1/move/f/0":108,"vf_kid1/move/f/2":108,"vf_kid1/move/s/0":106,"vf_kid1/move/s/1":107,"vf_kid1/move/s/2":109,"vf_kid1/move/s/3":109,"vf_kid1/talk/f/0":103,"vf_kid1/talk/f/1":104,"vf_kid1/work/f/0":116,"vf_kid1/work/f/1":119,"vf_kid1/work/f/2":101,"vf_kid1/work/f/3":100,"vf_kid2/idle/f/0":106,"vf_kid2/idle/f/1":106,"vf_kid2/move/b/0":108,"vf_kid2/move/b/2":108,"vf_kid2/move/f/0":110,"vf_kid2/move/f/2":110,"vf_kid2/move/s/0":105,"vf_kid2/move/s/1":105,"vf_kid2/move/s/2":104,"vf_kid2/move/s/3":108,"vf_kid2/talk/f/0":105,"vf_kid2/talk/f/1":109,"vf_kid2/work/f/0":109,"vf_kid2/work/f/1":109,"vf_kid2/work/f/2":111,"vf_kid2/work/f/3":108,"vf_lamplighter/idle/f/0":108,"vf_lamplighter/idle/f/1":108,"vf_lamplighter/move/b/0":104,"vf_lamplighter/move/b/2":104,"vf_lamplighter/move/f/0":103,"vf_lamplighter/move/f/2":103,"vf_lamplighter/move/s/0":101,"vf_lamplighter/move/s/1":108,"vf_lamplighter/move/s/2":108,"vf_lamplighter/move/s/3":100,"vf_lamplighter/talk/f/0":105,"vf_lamplighter/talk/f/1":108,"vf_lamplighter/work/f/0":114,"vf_lamplighter/work/f/1":114,"vf_lamplighter/work/f/2":117,"vf_lamplighter/work/f/3":114,"vf_miller/idle/f/0":112,"vf_miller/idle/f/1":111,"vf_miller/move/b/0":115,"vf_miller/move/b/2":115,"vf_miller/move/f/0":115,"vf_miller/move/f/2":115,"vf_miller/move/s/0":112,"vf_miller/move/s/1":114,"vf_miller/move/s/2":114,"vf_miller/move/s/3":115,"vf_miller/talk/f/0":110,"vf_miller/talk/f/1":113,"vf_miller/work/f/0":109,"vf_miller/work/f/1":108,"vf_miller/work/f/2":108,"vf_miller/work/f/3":111,"vf_shepherd/idle/f/0":111,"vf_shepherd/idle/f/1":112,"vf_shepherd/move/b/0":116,"vf_shepherd/move/b/2":117,"vf_shepherd/move/f/0":116,"vf_shepherd/move/f/2":117,"vf_shepherd/move/s/0":114,"vf_shepherd/move/s/1":114,"vf_shepherd/move/s/2":113,"vf_shepherd/move/s/3":114,"vf_shepherd/talk/f/0":112,"vf_shepherd/talk/f/1":113,"vf_shepherd/work/f/0":113,"vf_shepherd/work/f/1":115,"vf_shepherd/work/f/2":110,"vf_shepherd/work/f/3":115,"vf_vendor/idle/f/0":113,"vf_vendor/idle/f/1":113,"vf_vendor/move/b/0":115,"vf_vendor/move/b/2":115,"vf_vendor/move/f/0":118,"vf_vendor/move/f/2":116,"vf_vendor/move/s/0":86,"vf_vendor/move/s/1":115,"vf_vendor/move/s/2":114,"vf_vendor/move/s/3":115,"vf_vendor/talk/f/0":112,"vf_vendor/talk/f/1":114,"vf_vendor/work/f/0":109,"vf_vendor/work/f/1":108,"vf_vendor/work/f/2":110,"vf_vendor/work/f/3":112};
(function () { setTimeout(function () { if (typeof WorldScene === 'undefined') return; var u0 = WorldScene.prototype.update; WorldScene.prototype.update = function () { var r = u0.apply(this, arguments); try { ZP28.folkEven(this); } catch (e) {} return r; }; }, 250); })();

// ── 41 · straight to the pack after the first buy (Kris, Lab equip_b1228: "you need to pop directly to the inventory once buying the sword,
//    and right now you need to close the window that shows what you can buy at the armory"). The shop's window closes by itself and the
//    inventory opens at once, with the keeper's line said over it (no waiting for the line to end first).
(function () { setTimeout(function () { if (typeof ZT28 === 'undefined' || !ZT28.eqStart) return; ZT28.eqStart = function () { var E = ZT28.eq; if (!E) return;
    try { if (typeof ZSHOP !== 'undefined') ZSHOP.last = null; if (typeof closeModal === 'function') closeModal('camp'); var m = document.getElementById('modal-camp'); if (m) m.style.display = 'none'; } catch (e) {}
    var first = E.kp === 'npc_armory' && /sword|axe|shield|mace|spear/i.test(E.id) ? 'Iron does nothing in a pack. Let\'s put it on you.' : 'That does nothing in a pack. Let\'s put it on you.';
    setTimeout(function () { ZT28.eqOpen(); }, 60); ZT28.say(E.kp, first); }; }, 230); })();

// ── 22b · the doorway-clear stables, read whenever a building is painted (in the page and in the world painter alike): vb_stables2 (and its
//    seasons) once its painting is in, else the old one; a later round setting VB_PAINTED.stables still wins over the old picture.
(function () { if (typeof VB_PAINTED === 'undefined') return; var keep = VB_PAINTED.stables;
  try { Object.defineProperty(VB_PAINTED, 'stables', { configurable: true, enumerable: true, get: function () { var Zs = typeof _scn === 'function' ? _scn() : (typeof ZScn !== 'undefined' ? ZScn : null); return (keep === 'vb_stables' && Zs && Zs.has && Zs.has('vb_stables2')) ? 'vb_stables2' : keep; }, set: function (v) { keep = v; } }); } catch (e) {} })();

// ── 42 · the villagers and teachers move like the heroes (Kris, Lab an1228_npc ✓: "The first villagers and teachers moving (25 of 174
//    clips)"). Oswin (idle, talk, work, walking three ways), Brask, the smith, Tilda, Pia, and the castle teachers of petal, roll, sprint
//    and whirlwind now play their Gemini strips (assets/anim/<who>/) wherever their painted figure shows — idle breathing, talking, at their
//    work, and walking — at the painted figure's own size and feet (the same rule as the twin's strips). Anyone without a strip yet keeps
//    the painted frames. ?npcanim1229=0 turns it off.
(function () { if (/[?&]npcanim1229=0/.test(typeof location !== 'undefined' ? location.search : '')) return; setTimeout(function () { if (typeof ZAtlas === 'undefined' || typeof ZD28 === 'undefined' || !ZD28.npcSet) return; var s0 = ZAtlas.set;
  ZAtlas.set = function (img, ch, anim, f, i) { var r = s0.apply(this, arguments); try { if (ch !== 'hero_m' && ch !== 'hero_f' && img && img.scene && img.type === 'Image' && typeof ZGEM !== 'undefined' && ZGEM.idx && ZGEM.idx[ch]) ZD28.npcSet(img, ch, anim, f); } catch (e) {} return r; }; }, 120); })();

// ── 43 · the freed master teaches you her spell, in person (Kris: "whom teaches me the spell? was it the defeated boss? … make proposals of
//    how to close these understanding gaps"; his pick: "the freed master should … but we need to show the freed master, and create an NPC
//    with pixel art for them. we can make a generic one that just changes color to make less images and animations"). When her "before
//    the dark" scene closes, the master stands there in the tower, freed — one robed master figure (the apothecary sorcerer's) washed in her
//    own tower's colors — and teaches the spell in the dialogue box: what it is, the key, and the mana. Then she stays until you leave.
ZP28.MASTER_CH = 'npc_apothecary';
ZP28.masterCol = function (M) { try { var sp = M.spec || M[8], C = String(sp && sp[2] || '').split(','), c = C[3] || C[1] || C[0]; if (!c) return 0x8fb8ff; var v = parseInt(c.replace('#', ''), 16), r = v >> 16 & 255, g = v >> 8 & 255, bl = v & 255, k = 0.35; r = Math.round(r + (255 - r) * k); g = Math.round(g + (255 - g) * k); bl = Math.round(bl + (255 - bl) * k); return (r << 16) | (g << 8) | bl; } catch (e) { return 0xbfe8ff; } };
ZP28.masterTint = function (im, col) { try { im._p28col = col; if (typeof ZENG !== 'undefined' && ZENG.tint) ZENG.tint(im, col); else im.setTint(col); } catch (e) {} if (im.scene && !im._p28tk) { im._p28tk = 1; im.scene.events.on('update', function () { if (im.scene && im.tintTopLeft !== col) try { im.setTint(col); } catch (e) {} }); } };
ZP28.master = function (M, tome) { var sc = typeof _activePlayScene === 'function' ? _activePlayScene(false) : null; if (!sc || !sc.add) { try { sc = ['Dungeon', 'Island', 'World'].map(function (k) { return game.scene.getScene(k); }).find(function (s) { return s && (s.sys.isActive() || s.sys.isPaused()) && !s.sys.isSleeping() && (s.pCont || s.player); }); } catch (e) {} } if (!sc || !sc.add || typeof CHX === 'undefined') return;
  var x = (typeof sc.px === 'number' ? sc.px : sc.player && sc.player.x) + 42, y = (typeof sc.py === 'number' ? sc.py : sc.player && sc.player.y); if (isNaN(x) || isNaN(y)) { ZP28.masterWhy = 'no hero'; return; }
  var im = CHX.sprite(sc, ZP28.MASTER_CH, x, y + 12, 1.3, { face: false, act: false }); if (!im) return; var col = ZP28.masterCol(M);
  ZP28.masterTint(im, col); im.setFlipX(true).setAlpha(0).setDepth((sc.pCont ? sc.pCont.depth : 10) - 0.001);
  var gl = sc.add.image(x, y - 10, 'glow').setBlendMode(Phaser.BlendModes.ADD).setTint(col).setAlpha(0).setScale(0.9).setDepth(im.depth - 0.001);
  sc.tweens.add({ targets: im, alpha: 1, duration: 900 }); sc.tweens.add({ targets: gl, alpha: 0.5, duration: 900, yoyo: true, hold: 600 });
  var nm = (M.bossName || M[6] || 'The master') + ', freed', it = typeof ITEMS !== 'undefined' && ITEMS[tome], sp = it ? it.name.replace(/\s*(tome|scroll)$/i, '') : 'spell', touch = typeof ZT28 !== 'undefined' && ZT28.touch && ZT28.touch();
  var L = ['You broke the chains I could not. For the first time in twenty-eight winters, my tower is quiet — and so am I.',
    'This is mine to give, and now it is yours: the ' + sp + '. ' + (touch ? 'Tap the spell button' : 'Press X') + ' to cast it at whatever stands before you.',
    'It drinks your mana — the blue bar. Let it fill again between casts, and choose your moment. Go on. Show the dark what it taught me.'];
  var i = 0, nx = function () { if (i >= L.length) return; var t = L[i++]; if (typeof ZDLG !== 'undefined' && ZDLG.on) ZDLG.say(nm, t, { id: ZP28.MASTER_CH, icon: '✦', done: nx }); else { showNotif('✦ ' + nm + ': ' + t, '#cfe8ff'); nx(); } };
  setTimeout(nx, 950); ZP28.masterIm = im; };
(function () { setTimeout(function () { if (typeof ZMSCENE === 'undefined' || !ZMSCENE.show || typeof MAGE_TOWERS === 'undefined') return; var s0 = ZMSCENE.show;
  ZMSCENE.show = function (k) { var r = s0.apply(this, arguments); try { if (r) { var M = MAGE_TOWERS.find(function (m) { return 'mg_' + (m.key || m[0]) === k; }); if (M) { var tome = M.spell || M[3], w = function () { if (document.querySelector('.zmage-scene')) return setTimeout(w, 300); ZP28.master(M, tome); }; setTimeout(w, 800); } } } catch (e) {} return r; }; }, 220); })();

// ── 44 · the spring's little pond and the turquoise stream (Kris, Dec 28 night: "the current spring needs to be kept, and then use pixel art
//    to show a little pond that connects to the pixel art streams"; ✓ "whole stream, spring turquoise"). When the world is made (so the
//    baked world and a fresh one agree), a small round pond of wadeable water is cut at the spring, opening into the stream; the pond and
//    the whole stream down to the wheel and the lake take their own water look — the spring's clear turquoise — instead of the lake's
//    green-gray shallows. The painted spring stays as it is, at the pond's head.
var ZPOND = { on: !/[?&]pond1229=0/.test(typeof location !== 'undefined' ? location.search : ''), K: null, RX: 3.0, RY: 2.0 };
if (ZPOND.on && typeof _wkInit === 'function' && typeof W_SHALLOW === 'function') { var _p28wk = _wkInit; _wkInit = function () { var first = !WK_REG.ready, r = _p28wk.apply(this, arguments);
    if (first && !ZPOND.K) { try { var K = W_SHALLOW('#1e8db8', '#29a6d0'); K.shore = '#dff8f4'; ZPOND.K = K; _wkReg(K); } catch (e) {} } return r; }; }
ZPOND.cut = function (wd) { var S = wd && wd.smelt178; if (!ZPOND.on || !S || !S.head || !wd.tiles || wd._pond1229) return; wd._pond1229 = 1; if (typeof _wkInit === 'function') _wkInit();
  var T0 = wd.tiles, W = WORLD_W, h = S.head, p = S.prev || S.wheel, dx = p[0] - h[0], dy = p[1] - h[1], L = Math.hypot(dx, dy) || 1, cx = h[0] + dx / L * 1.2, cy = h[1] + dy / L * 1.2 + 1.0;
  var bad = function (t) { return t === T.BUILDING_WALL || t === T.DOOR || t === T.VILLAGE_FLOOR || t === T.STONE_FLOOR || t === T.STABLES_FLOOR || t === T.CLIFF || t === T.OCEAN || t === T.PATH || t === T.BRIDGE; }, cells = [];
  for (var y = Math.floor(cy - ZPOND.RY - 1); y <= Math.ceil(cy + ZPOND.RY + 1); y++) for (var x = Math.floor(cx - ZPOND.RX - 1); x <= Math.ceil(cx + ZPOND.RX + 1); x++) { var row = T0[y]; if (!row) continue;
    var e = ((x + 0.5 - cx - 0.5) / ZPOND.RX) * ((x + 0.5 - cx - 0.5) / ZPOND.RX) + ((y + 0.5 - cy - 0.5) / ZPOND.RY) * ((y + 0.5 - cy - 0.5) / ZPOND.RY); if (e > 1 || bad(row[x])) continue;
    if ((wd.buildings || []).some(function (b) { var bx = b.worldX / TILE, by = b.worldY / TILE; return x >= bx - 1 && x <= bx + b.w && y >= by - 1 && y <= by + b.h; })) continue;
    if (row[x] !== T.SHALLOW_WATER && row[x] !== T.DEEP_WATER) row[x] = T.SHALLOW_WATER; cells.push([x, y]); }
  /* the stream: every shallow cell joined to the pond (stops at the lake's broad water) */
  var seen = {}, q = cells.slice(), wet = function (x, y) { var r = T0[y]; return r && (r[x] === T.SHALLOW_WATER); }, broad = function (x, y) { var n = 0; for (var j = -2; j <= 2; j++) for (var i = -2; i <= 2; i++) { var r = T0[y + j]; if (r && (r[x + i] === T.SHALLOW_WATER || r[x + i] === T.DEEP_WATER)) n++; } return n > 14; };
  cells.forEach(function (c) { seen[c[1] * W + c[0]] = 1; }); var all = cells.slice();
  while (q.length && all.length < 400) { var c = q.pop(); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var x = c[0] + d[0], y = c[1] + d[1], k = y * W + x; if (seen[k] || !wet(x, y)) return; seen[k] = 1; if (broad(x, y) && Math.hypot(x - cx, y - cy) > 4) return; all.push([x, y]); q.push([x, y]); }); }
  if (wd.kind && ZPOND.K && ZPOND.K._gi !== undefined) all.forEach(function (c) { wd.kind[c[1] * W + c[0]] = ZPOND.K._gi; });
  var cutK = {}; cells.forEach(function (c) { cutK[c[1] * W + c[0]] = 1; }); var wetP = function (o) { var ox = o.x !== undefined ? Math.floor(o.x) : o.tx, oy = o.y !== undefined ? Math.floor(o.y) : o.ty; if (ox === undefined) return false; for (var yy = 0; yy < (o.h || 1); yy++) for (var xx = 0; xx < (o.w || 1); xx++) if (cutK[(oy + yy) * W + ox + xx]) return true; return false; };
  if (Array.isArray(wd.props)) wd.props = wd.props.filter(function (o) { return !(o && !o.vill && wetP(o)); });
  if (wd.propsByChunk) for (var ck in wd.propsByChunk) { var Lc = wd.propsByChunk[ck]; if (Array.isArray(Lc)) wd.propsByChunk[ck] = Lc.filter(function (o) { return !(o && !o.vill && wetP(o)); }); }
  S.pond = { x: cx, y: cy, n: cells.length, turq: all.length }; return wd; };
if (ZPOND.on && typeof generateWorld === 'function') { var _p28gw = generateWorld; generateWorld = function () { var wd = _p28gw.apply(this, arguments); try { ZPOND.cut(wd); } catch (e) { if (typeof console !== 'undefined') console.warn('pond1229', e); } return wd; }; }

// ── 45 · no stray white spikes on an isle (run 7, R-505: "two flat white spikes on Ironwall's landing" — sprite wi3b_1_0_a s12, a pale ice
//    shard cut from the isle's own art, standing in autumn on a copper fjord). An isle's small cut-out pieces that are almost all bare white
//    or pale violet (ice shards, frost) are hidden outside winter. ZP28.whiteBits(sc) lists any still shown.
ZP28._wh = {};
ZP28.HIDE_ISLE = { 'wi3b_1_0_a|s12': 1 };      /* the isle's cut-out kept its pixels only on the graphics card (its canvas freed), so it is named here: Ironwall's two white spikes */
ZP28.isWhite = function (o) { var key = o.texture.key + '|' + o.frame.name; if (ZP28._wh[key] !== undefined) return ZP28._wh[key]; var w = false;
  try { var fr = o.frame, c = document.createElement('canvas'); c.width = Math.max(1, fr.cutWidth >> 1); c.height = Math.max(1, fr.cutHeight >> 1); var g = c.getContext('2d'); g.drawImage(fr.source.image, fr.cutX, fr.cutY, fr.cutWidth, fr.cutHeight, 0, 0, c.width, c.height);
    var d = g.getImageData(0, 0, c.width, c.height).data, n = 0, wn = 0; for (var i = 0; i < d.length; i += 4) { if (d[i + 3] < 60) continue; n++; var mx = Math.max(d[i], d[i + 1], d[i + 2]), mn = Math.min(d[i], d[i + 1], d[i + 2]); if (mn > 170 && mx - mn < 70) wn++; } w = n > 30 && wn / n > 0.7; } catch (e) { w = false; }
  return (ZP28._wh[key] = w); };
ZP28.whiteSweep = function (sc, hide) { var out = []; var s = typeof ZSEASON !== 'undefined' && ZSEASON.cur; if (s === 'wi') return out;
  sc.children.list.forEach(function (o) { if (o.type !== 'Image' || !o.visible || !o.texture || !/_a$/.test(o.texture.key) || o.displayHeight > 140) return; if (ZP28.HIDE_ISLE[o.texture.key + '|' + o.frame.name] || ZP28.isWhite(o)) { out.push([o.texture.key, String(o.frame.name)]); if (hide) o.setVisible(false); } }); return out; };
ZP28.whiteBits = function (sc) { return ZP28.whiteSweep(sc, false); };
(function () { setTimeout(function () { if (typeof IslandScene === 'undefined') return; var u0 = IslandScene.prototype.update; IslandScene.prototype.update = function () { var r = u0 ? u0.apply(this, arguments) : undefined; try { if (this.game.loop.frame % 90 === 17) ZP28.whiteSweep(this, true); } catch (e) {} return r; }; }, 250); })();

// ── 46 · no bridge ends in open water (run 7, R-503: "a plank strip across a Gildenmark lake, stair-stepped, ending in open water"). When the
//    world is made, every run of bridge boards is measured along its own length: the boards that reach out past the last place it touches
//    land are taken back into the water (they led nowhere), so every bridge reaches land at both ends or stops at the shore it starts from.
//    Bible C2-R2; ZBRIDGE.dead(wd) lists any still hanging over water.
var ZBRIDGE = { on: !/[?&]bridge1229=0/.test(typeof location !== 'undefined' ? location.search : ''), MIN: 6,
  comps: function (wd) { var Tt = wd.tiles, H = Tt.length, W = Tt[0].length, seen = new Uint8Array(W * H), out = [];
    for (var y = 1; y < H - 1; y++) for (var x = 1; x < W - 1; x++) { if (Tt[y][x] !== T.BRIDGE || seen[y * W + x]) continue; var q = [[x, y]], cells = []; seen[y * W + x] = 1;
      while (q.length) { var c = q.pop(); cells.push(c); for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) { var nx = c[0] + dx, ny = c[1] + dy; if (Tt[ny] && Tt[ny][nx] === T.BRIDGE && !seen[ny * W + nx]) { seen[ny * W + nx] = 1; q.push([nx, ny]); } } }
      out.push(cells); } return out; },
  water: function (t) { return t === T.SHALLOW_WATER || t === T.DEEP_WATER || t === T.OCEAN || t === T.LILY || t === T.REED || t === T.REEF; },
  land: function (t) { return t !== undefined && !ZBRIDGE.water(t) && t !== T.BRIDGE && t !== T.CLIFF && t !== T.DEEP_MAGMA && t !== T.THIN_MAGMA; },
  axis: function (cells) { var n = cells.length, mx = 0, my = 0; cells.forEach(function (c) { mx += c[0]; my += c[1]; }); mx /= n; my /= n; var a = 0, b = 0, d = 0; cells.forEach(function (c) { var X = c[0] - mx, Y = c[1] - my; a += X * X; b += X * Y; d += Y * Y; });
    var th = 0.5 * Math.atan2(2 * b, a - d); return { mx: mx, my: my, ux: Math.cos(th), uy: Math.sin(th) }; },
  overhang: function (wd, cells) { var Tt = wd.tiles, A = ZBRIDGE.axis(cells), pr = function (c) { return (c[0] - A.mx) * A.ux + (c[1] - A.my) * A.uy; }, lo = 1e9, hi = -1e9, clo = 1e9, chi = -1e9;
    cells.forEach(function (c) { var p = pr(c); if (p < lo) lo = p; if (p > hi) hi = p; var touch = false; for (var dy = -1; dy <= 1 && !touch; dy++) for (var dx = -1; dx <= 1; dx++) { var r = Tt[c[1] + dy]; if (r && ZBRIDGE.land(r[c[0] + dx])) { touch = true; break; } } if (touch) { if (p < clo) clo = p; if (p > chi) chi = p; } });
    var o = clo > chi ? cells.slice() : cells.filter(function (c) { var p = pr(c); return p > chi + 1.2 || p < clo - 1.2; });
    /* only boards with open water all round them: a run that ends against a cliff, lava or anything else (a stair, a ledge) is a way somewhere */
    var open = o.every(function (c) { for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) { var r = Tt[c[1] + dy], t = r && r[c[0] + dx]; if (t !== undefined && t !== T.BRIDGE && t !== T.DEEP_WATER && t !== T.OCEAN && t !== T.REEF) return false; } return true; });      /* shallow water can be waded: a walk that ends in it still goes on */
    return open ? o : []; },
  dead: function (wd) { var out = []; ZBRIDGE.comps(wd).forEach(function (C) { if (C.length < ZBRIDGE.MIN || ZBRIDGE.keep(wd, C)) return; var o = ZBRIDGE.overhang(wd, C); if (o.length >= 3) out.push([C[0], C.length, o.length]); }); return out; },
  /* piers and docks run into the water on purpose: the village's (inside the walls and a little beyond) and every harbor's or landing's are left alone */
  keep: function (wd, C) { var c = C[0], R = (typeof VILLAGE_RADIUS !== 'undefined' ? VILLAGE_RADIUS : 40) + 14; if (Math.hypot(c[0] - CENTER_X, c[1] - CENTER_Y) < R) return true;
    return (wd.sites || []).some(function (s) { var sx = s.tx !== undefined ? s.tx : s.x, sy = s.ty !== undefined ? s.ty : s.y; return /harbor|harbour|dock|isle|fjord|landing/.test(String(s.type || '') + String(s.kind || '')) && Math.hypot(c[0] - sx, c[1] - sy) < 30; }); },
  fix: function (wd) { if (!ZBRIDGE.on || !wd || !wd.tiles || wd._bridge1229) return; wd._bridge1229 = 1; var Tt = wd.tiles, W = WORLD_W, n = 0, gone = {};
    ZBRIDGE.comps(wd).forEach(function (C) { if (C.length < ZBRIDGE.MIN || ZBRIDGE.keep(wd, C)) return; var o = ZBRIDGE.overhang(wd, C); if (o.length < 3) return;
      o.forEach(function (c) { var best = null, bk = null; for (var r = 1; r <= 4 && best === null; r++) for (var dy = -r; dy <= r && best === null; dy++) for (var dx = -r; dx <= r; dx++) { var row = Tt[c[1] + dy]; if (row && ZBRIDGE.water(row[c[0] + dx])) { best = row[c[0] + dx]; bk = wd.kind ? wd.kind[(c[1] + dy) * W + c[0] + dx] : null; break; } }
        if (best === null) return; (wd._bridgeLog = wd._bridgeLog || []).push(c); Tt[c[1]][c[0]] = best; if (wd.kind && bk !== null) wd.kind[c[1] * W + c[0]] = bk; gone[c[1] * W + c[0]] = 1; n++; }); });
    if (n) { var wet = function (o) { var ox = o.x !== undefined ? Math.floor(o.x) : o.tx, oy = o.y !== undefined ? Math.floor(o.y) : o.ty; return ox !== undefined && gone[oy * W + ox]; };
      if (Array.isArray(wd.props)) wd.props = wd.props.filter(function (o) { return !(o && !o.vill && wet(o)); });
      if (wd.propsByChunk) for (var ck in wd.propsByChunk) { var Lc = wd.propsByChunk[ck]; if (Array.isArray(Lc)) wd.propsByChunk[ck] = Lc.filter(function (o) { return !(o && !o.vill && wet(o)); }); } }
    wd._bridgeCut = n; return wd; } };
if (ZBRIDGE.on && typeof generateWorld === 'function') { var _p28gb = generateWorld; generateWorld = function () { var wd = _p28gb.apply(this, arguments); try { ZBRIDGE.fix(wd); } catch (e) { if (typeof console !== 'undefined') console.warn('bridge1229', e); } return wd; }; }
// ── 42b · the villagers' strips at their painted size (found by test_n1228: Brask's strip drew 94 px where his painted figure is 66 — the
//    strips were sized by the heroes' body height, 112, not by the villager's own). Each villager's strip body now matches the height of his
//    own painted standing frame, and no move of a villager draws him taller than he stands (Bible M9-R3).
(function () { setTimeout(function () { if (typeof ZAtlas === 'undefined' || !ZAtlas.META || typeof ZD28 === 'undefined') return; var F = ZAtlas.META.frames || {}, C = ZAtlas.META.chars || {};
  ['npc_armory', 'npc_forge', 'npc_guild', 'npc_shop', 'tc_petal', 'tc_roll', 'tc_sprint', 'tc_whirlwind', 'npc_stables', 'npc_tavern', 'npc_clothing', 'npc_jeweler', 'npc_apothecary', 'npc_merchant'].forEach(function (ch) { var I = F[ch + '/idle/f/0']; if (C[ch] && I && I[4] > 0) C[ch].h0 = I[4]; });
  /* the painted size of a villager is ZAtlas's own measure (kIm), read every draw — not the last scale seen, which another path may have just set */
  var nd0 = ZD28.npcDraw; ZD28.npcDraw = function (N) { try { var img = N && N.img; if (img && /^(npc_|tc_)/.test(N.ch) && img._zo && ZAtlas.kIm) { img._zgBase = ZAtlas.kIm(img, N.ch); img._zgLast = img.scaleX; } } catch (e) {} return nd0.apply(this, arguments); };
  var k0 = ZD28.k; ZD28.k = function (ch, mv) { var v = k0.apply(this, arguments); return /^(npc_|tc_)/.test(ch) ? Math.min(1, v) : v; }; ZD28._k = {}; }, 300); })();
var ZP28R8 = !(typeof location !== 'undefined' && /[?&]run8=0/.test(location.search));      /* ?run8=0 turns off the run-8 fixes below (to compare) */
/* 47 (run 8, P6): the "Put on the Iron Sword" pill rode along into Cinderheim after the hero had put on other gear in that hand. The lesson is learned once anything new is worn in the bought piece's slot; and away from the village (a realm or a site) the pill is put away quietly, so the next purchase teaches again. */
(function () { if (!ZP28R8) return; setTimeout(function () { if (typeof ZT28 === 'undefined' || !ZT28.eqTick) return;
  var S0 = ZT28.eqStart; ZT28.eqStart = function () { var E = ZT28.eq, ps = ZT28.ps && ZT28.ps(); if (E && ps && !E.was) E.was = JSON.stringify(ps.equip || {}); return S0.apply(this, arguments); };
  var t0 = ZT28.eqTick; ZT28.eqTick = function () { var E = ZT28.eq, ps = ZT28.ps && ZT28.ps();
    if (E && ps && E.step === 'inv' && E.was && !ZT28.worn(ps, E.id)) { var now = JSON.stringify(ps.equip || {});
      if (now !== E.was && !ZT28.invOpen()) { var L = ps.lessons || (ps.lessons = {}); L.equip = L.equip || Date.now(); try { ZLES.teach('equip', true); } catch (e) {} ZT28.eqClean(); ZT28.task(''); ZT28.eq = null; return; }
      var ws = game.scene.getScene('World'), away = typeof _activePlayScene === 'function' && (function () { var s = _activePlayScene(false), k = s && s.sys.settings.key; if (k && k !== 'World' && k !== 'Building') return true; return !!(k === 'World' && ws && ws.player && ws.wd && Math.hypot(ws.player.x - ws.wd.spawnX, ws.player.y - ws.wd.spawnY) > TILE * 60); })();
      if (away) { ZT28.eqClean(); ZT28.task(''); ZT28.eq = null; return; } }
    return t0.apply(this, arguments); };
  ZP28.eqWatch = true; }, 400); })();
/* 48 (run 8, P5): after a defeat the village showed for about a second half black and half flat green while its painted ground streamed in. A dark veil now covers the move home and lifts as soon as every ground piece on screen is painted (at most 3 s). */
(function () { if (!ZP28R8) return; var V = null; ZP28.homeVeil = function (ws) { try { if (!V) { V = document.createElement('div'); V.id = 'zp28-veil'; V.style.cssText = 'position:fixed;inset:0;z-index:390;background:#05070b;opacity:0;pointer-events:none;transition:opacity .35s ease'; document.body.appendChild(V); }
    V.style.transition = 'none'; V.style.opacity = '1'; var t0 = Date.now();
    var ready = function () { try { return ws._wrNeeded().filter(function (n) { return n.vis; }).every(function (n) { return ws._wr.chunks.has(n.key); }); } catch (e) { return true; } };
    var ok = 0; ZP28.veilAt = t0; (function poll() { ok = (Date.now() - t0 > 450 && ready()) ? ok + 1 : 0; if (Date.now() - t0 > 3000 || ok >= 2) {      /* the camera's new view counts only from the frames after the move */ V.style.transition = 'opacity .45s ease'; V.style.opacity = '0'; ZP28.veilMs = Date.now() - t0; return; } setTimeout(poll, 90); })(); } catch (e) {} };
  var tries = 0; (function hook() { var ws = typeof game !== 'undefined' && game.scene && game.scene.getScene('World'); if (!ws || !ws._worldPlayerDiedNow) { if (tries++ < 200) setTimeout(hook, 300); return; }
    if (ws._zp28veil) return; ws._zp28veil = 1; var d0 = ws._worldPlayerDiedNow; ws._worldPlayerDiedNow = function () { var r = d0.apply(this, arguments); ZP28.homeVeil(this); return r; }; })(); })();
/* 49 (run 8, P5 at the crypt door): with someone talking in the box, Q (and M, I, T, B…) still opened their windows over the words, and the first Esc then closed the talk instead of the window. While the box is open only its own keys work (Space/Enter/E/Tab go on, Esc closes it). */
(function () { if (!ZP28R8) return; setTimeout(function () { if (typeof ZKEYS === 'undefined' || !ZKEYS.synth) return; var BLOCK = { map: 1, quests: 1, inventory: 1, tome: 1, familiar: 1, mount: 1, roll: 1, bow: 1, spell: 1, skill: 1, defend: 1, potion: 1, godsbane: 1, ammo: 1 };
  var s0 = ZKEYS.synth; ZKEYS.synth = function (act, down) { try { if (down && BLOCK[act] && typeof ZDLG !== 'undefined' && ZDLG.open && !(typeof ZDeath !== 'undefined' && ZDeath.busy)) { ZP28.dlgBlocked = (ZP28.dlgBlocked || 0) + 1; return; } } catch (e) {} return s0.apply(this, arguments); }; }, 500); })();
/* 49b: the pause panel's own letter keys (Q quests, M map, I pack, T tome …) listen on the document's capture ahead of the talk box — while it is open they are held back here, on the window, before any document listener */
if (typeof window !== 'undefined') window.addEventListener('keydown', function (e) { try { if (!ZP28R8 || typeof ZDLG === 'undefined' || !ZDLG.open || (typeof ZDeath !== 'undefined' && ZDeath.busy)) return; var k = e.key || '';
  if (k.length === 1 && /[a-df-z0-9]/i.test(k) && !e.ctrlKey && !e.metaKey && !e.altKey) { e.stopImmediatePropagation(); e.preventDefault(); ZP28.dlgBlocked = (ZP28.dlgBlocked || 0) + 1; } } catch (x) {} }, true);
/* 50 (Dec 30, Kris: "when walking away from the screen, i always saw zeldor with his feet slightly off to the right. if he is facing left, we should see the feet slightly off to the left … think of other places where a mirror image of the animation could be used").
   Every clip seen from the front or the back (walk, run, idle, block, roll, the attacks, spells, shield bash, Godsbane) is drawn turned a little to the right. It is now mirrored whenever the one moving last headed left —
   the hero, the twin who follows, every villager and teacher on a Gemini strip, and the painted atlas frames of anyone walking toward you or away. The bed, sleep and fixed scenes are not mirrored. ?mirror=0 turns it off. */
var ZMIR = { on: !(typeof location !== 'undefined' && /[?&]mirror=0/.test(location.search)), MV: /^(walk|run|idle|block|roll|melee_\w+|ranged_\w+|magic_\w+|shieldbash|godsbane|talk|work|move|still)_[bf]$/, n: 0,
  /* the side someone last headed: from their own movement, or from a side-facing frame */
  track: function (o, wx, sideFlip) { if (sideFlip !== undefined) { o._zmH = sideFlip ? 'l' : 'r'; o._zmX = wx; return; } if (o._zmX !== undefined) { var d = wx - o._zmX; if (Math.abs(d) > 0.35) o._zmH = d < 0 ? 'l' : 'r'; } o._zmX = wx; },
  wx: function (o) { var P = o.parentContainer; return (P ? P.x : 0) + o.x; },
  flip: function (o, ax, ay) { if (o._zmH === undefined) return; var fl = o._zmH === 'l';      /* never moved yet: leave it as its caller set it */ if (o.flipX !== fl) o.setFlipX(fl); if (ax !== undefined) o.setOrigin(fl ? 1 - ax : ax, ay); if (fl) ZMIR.n++; } };
(function () { if (!ZMIR.on) return; setTimeout(function () {
  if (typeof ZGEM !== 'undefined' && ZGEM.apply) { var a0 = ZGEM.apply; ZGEM.apply = function (scene, sprite, st) { var r = a0.apply(this, arguments); try { if (!r || !sprite || !st || !st.gem) return r; var fc = st.gem.slice(-1), wx = ZMIR.wx(sprite);
      if (fc === 's') ZMIR.track(sprite, wx, !!sprite.flipX); else { ZMIR.track(sprite, wx); if (ZMIR.MV.test(st.gem)) { var ch = 'hero_' + (typeof _heroWho === 'function' ? _heroWho(scene) : 'm'), E = ZGEM.idx && ZGEM.idx[ch] && ZGEM.idx[ch][st.gem]; if (E) ZMIR.flip(sprite, E.ax, E.ay); } } } catch (e) {} return r; }; }
  if (typeof ZD28 !== 'undefined' && ZD28.npcDraw) { var d0 = ZD28.npcDraw; ZD28.npcDraw = function (N) { var r = d0.apply(this, arguments); try { var img = N && N.img; if (!img || !img.scene || !N.mv) return r; var fc = N.mv.slice(-1), wx = ZMIR.wx(img);
      if (fc === 's') ZMIR.track(img, wx, !!img.flipX); else { ZMIR.track(img, wx); if (ZMIR.MV.test(N.mv)) { var E = ZGEM.idx && ZGEM.idx[N.ch] && ZGEM.idx[N.ch][N.mv]; if (E) ZMIR.flip(img, E.ax, E.ay); } } } catch (e) {} return r; }; }
  if (typeof ZAtlas !== 'undefined' && ZAtlas.set) { var s0 = ZAtlas.set; ZAtlas.set = function (img, ch, anim, f, i) { var r = s0.apply(this, arguments); try { if (!r || !img || !img.scene || img._zgOn || img._zgNpc || !/^(walk|move|idle|still|talk)$/.test(anim || '')) return r; var wx = ZMIR.wx(img);
      if (f === 's') ZMIR.track(img, wx, !!img.flipX); else if (f === 'b' || f === 'f') { ZMIR.track(img, wx); if (Math.abs(img.originX - 0.5) < 0.06) ZMIR.flip(img); } } catch (e) {} return r; }; }
}, 700); })();
/* 51 (Dec 30, Kris: "i picked zola, and the first image shows zoldor, once oswin stopped talking it snapped to zola" · "the small version of the hero still shows up when oswin talks … and it shows zoldor"). The opening's talk pauses the World before its first frame has run, so the hero kept the sprite he was made with — the boy's old, smaller painted frame — until the talk ended. While the World is paused or asleep (a talk, a cut-scene, a window), the hero is now drawn by the same painter every 120 ms, standing still: the chosen twin, at the one size of every move (M9). */
(function () { setInterval(function () { try { if (typeof game === 'undefined' || !game.scene) return; var ws = game.scene.getScene('World'); if (!ws || !ws.sys || !ws.player || !ws.player.sprite || !ws.player.sprite.scene || !ws.playerState) return;
    if (!game.scene.isPaused('World') && ws._zp51ok) return;      /* running and already drawn once: its own update draws him */
    var p = ws.player; if (typeof ZAtlas !== 'undefined' && ZAtlas.hero) { if (ZAtlas.hero(ws, p.sprite, p, 0, 0, 0, 0, 0)) { p.sprite._zpOK = 1; if (p.sprite._zpHid) { p.sprite._zpHid = 0; p.sprite.setAlpha(1); } } else if (!p.sprite._zpOK && !p.sprite._zpHid) { p.sprite._zpHid = 1; p.sprite.setAlpha(0); ZP28.hid62 = (ZP28.hid62 || 0) + 1; } }      /* 62 (Dec 31): never the old small drawn hero while the World waits for his painted page */ if (game.scene.isActive('World') && !game.scene.isPaused('World')) ws._zp51ok = 1; ZP28.heroDrawnPaused = (ZP28.heroDrawnPaused || 0) + 1; } catch (e) {} }, 120); })();
/* 52 (Dec 30, Kris: "when attacking, the animation is now totally messed up, and cut very wrong" · "the blue outline … around a small version of zoldor"). When a move's painted page was not loaded yet (the first sword swing, the first steps after a load), the hero fell back for a moment to the old drawn hero — a small figure in the boy's colors — and the outline was cut from it. Once the hero has been painted he now holds his last painted frame until the new one is in, and before his first painted frame he waits unseen (at most 6 s), so the old drawn hero is never shown. ?heldframe=0 turns it off. */
(function () { if (typeof location !== 'undefined' && /[?&]heldframe=0/.test(location.search)) return; setTimeout(function () { if (typeof _heroAnimate !== 'function' || typeof ZAtlas === 'undefined' || !ZAtlas.hero) return;
  var hA = _heroAnimate, t0 = Date.now();
  window._heroAnimate = function (scene, sprite, st, vx, vy, dt, a, b) { if (!sprite || !sprite.scene) return;
    var ok = false; try { ok = ZAtlas.hero(scene, sprite, st, vx, vy, dt, a, b); } catch (e) { ok = false; }
    if (ok) { sprite._zpOK = 1; if (sprite._zpHid) { sprite._zpHid = 0; sprite.setAlpha(1); } return; }
    if (sprite._zpOK) { ZP28.held = (ZP28.held || 0) + 1; return; }      /* painted before: hold the last painted frame */
    if (Date.now() - t0 < 6000) { if (!sprite._zpHid) { sprite._zpHid = 1; sprite.setAlpha(0); } return; }      /* not painted yet: wait unseen */
    if (sprite._zpHid) { sprite._zpHid = 0; sprite.setAlpha(1); } return hA.apply(this, arguments); };
  ZP28.heldOn = true; }, 50); })();
/* 53 (Dec 30, Kris: "still have the issue of the lamp not being cut properly in the deed hall and obscuring too much of the hero"). The two front pillars' outlines took in a box round their hanging lanterns, so a slab of the wall behind each lantern was drawn over the hero. The pillars now end at their own edge, and each lantern (its arm, chain and body) is cut along its own outline, traced on the painting, standing at the pillar's depth — only the lantern itself covers you. */
(function () { if (typeof ZDH178 === 'undefined' || !ZDH178.PIL) return;
  var P0 = ZDH178.PIL[0].pts, P2 = ZDH178.PIL[2].pts, eq = function (a, b) { return a[0] === b[0] && a[1] === b[1]; }, at = function (L, p) { for (var i = 0; i < L.length; i++) if (eq(L[i], p)) return i; return -1; };
  var i0 = at(P0, [390, 580]), j0 = at(P0, [385, 740]); if (i0 >= 0 && j0 > i0) P0.splice(i0, j0 - i0, [388, 580], [381, 600], [381, 700]);
  var i2 = at(P2, [1150, 697]); if (i2 >= 0) P2.splice(i2, P2.length - i2, [1155, 600]);
  ZDH178.LANT = [{ b: 878, pts: [[379,581],[406,582],[411,590],[411,601],[405,604],[404,620],[412,625],[422,637],[421,648],[420,682],[416,689],[410,695],[393,695],[387,689],[383,682],[382,648],[380,637],[390,625],[397,620],[396,605],[380,605]] },
                 { b: 878, pts: [[1156,581],[1130,582],[1125,590],[1125,604],[1131,607],[1131,621],[1124,626],[1114,638],[1115,648],[1116,684],[1121,690],[1127,697],[1144,697],[1150,690],[1154,684],[1155,648],[1157,640],[1145,626],[1140,621],[1140,607],[1156,607]] }];
  var s0 = ZDH178.stand; ZDH178.stand = function (sc) { var r = s0.apply(this, arguments); try { if (r) ZDH178.LANT.forEach(function (L, i) { var key = ZDH178.cut(sc, 'dh1230_lan' + i, L.pts); if (!key) return; var t = sc.textures.get(key); sc.add.image(t._x0, t._y0, key).setOrigin(0, 0).setScale(1 / t._k).setDepth(L.b)._zcv = true; }); } catch (e) {} return r; }; })();
/* 54 (Dec 30, Kris: "the fire still doesn't line-up to these braziers, it needs to be higher"): the Green's stone brazier pillars (vl9_lamp_4) burn their flames higher in the cage — the measured rim sat at the cage's floor. And (Kris, 3rd note: "i still have the orange fall leaves next to the hall of deeds") the drifting leaves' painted flipbook (an_leaf, orange) bypassed the season's leaf list; outside autumn it is not used, so the season's own leaves (green in the thaw, petals in the Blossom Feast, frost in winter) drift instead. */
ZP28.FIRE_DY = { vl9_lamp_4: -0.22 };      /* Dec 31 (Kris: "the fire in the braziers at pia's area … need to be higher on top of the fire portion"): -0.12 still sat mid-cage */
(function () { setTimeout(function () {
  if (typeof ZFIRE1228 !== 'undefined' && ZFIRE1228.mount) { var fm1 = ZFIRE1228.mount; ZFIRE1228.mount = function (sc, o) { var n0 = ZFIRE1228.L.length, r = fm1.apply(this, arguments); try { var F = ZFIRE1228.L[ZFIRE1228.L.length - 1]; if (ZFIRE1228.L.length > n0 && F && F.src === o && F.fy !== undefined) { var k = String(o.texture.key || '').replace(/^zs_/, '').replace(/_\d+$/, ''), d = ZP28.FIRE_DY[k]; if (d) F.fy += d; } } catch (e) {} return r; }; }
  if (typeof ZWE !== 'undefined') { var autumn = function () { return typeof ZSEASON !== 'undefined' && ZSEASON.on && ZSEASON.cur === 'au'; };
    if (ZWE.frames) { var f0 = ZWE.frames; ZWE.frames = function (id) { if (/^an_leaf/.test(id || '') && !autumn()) return 0; return f0.apply(this, arguments); }; }
    if (ZWE.animTex) { var a0 = ZWE.animTex; ZWE.animTex = function (scene, id) { if (/^an_leaf/.test(id || '') && !autumn()) return null; return a0.apply(this, arguments); }; } }
}, 260); })();
/* 55 (Dec 30, Kris: "this line from oswin needs to wait until i've tried rolling, pressing alt, after learning it from pia, waiting at least 2 seconds until after i've rolled for the first time"). The first roll after Pia's lesson is remembered (ps.firstRollAt); Oswin's "you are ready" waits until 2 s after it. */
(function () { setTimeout(function () {
  if (typeof ZROLL !== 'undefined' && ZROLL.go) { var g0 = ZROLL.go; ZROLL.go = function (sc) { var cd = ZROLL._cdUntil || 0, r = g0.apply(this, arguments); try { var ps = ZROLL.ps && ZROLL.ps(); if (ps && ps.canRoll && !ps.firstRollAt && (ZROLL._cdUntil || 0) > cd) ps.firstRollAt = Date.now(); } catch (e) {} return r; }; }
  if (typeof ZB175 !== 'undefined' && ZB175.allReady) { var a0 = ZB175.allReady; ZB175.allReady = function (ps) { var r = a0.apply(this, arguments); if (!r || !ps) return r; if (ps.canRoll && !(ps.firstRollAt && Date.now() - ps.firstRollAt > 2000)) return false; return r; }; }
}, 300); })();
/* 56 (Dec 30, Kris: "when i went to the runestone with elder runa and pressed tab, the quests popped up first instead of the map and the waystone movement. it should be opposite: waystone map first, then the quests pops up to allow me to go to next quest"). Waking the Runestone now opens the waystone map at once (the travel map from the village stone); when you close it, the walk's step completes — the quests pop up with the next one — and Runa says her line. */
(function () { setTimeout(function () { if (typeof ZF170 === 'undefined' || !ZF170.stoneTab || typeof ZWALK === 'undefined') return;
  ZF170.stoneTab = function (ws) { var ps = ws.playerState; if (ps.walk !== 'stone' || ZF170._stoneBusy) return false; var R = (ws._villageNPCs || []).find(function (n) { return n.id === 'vf_elder'; }), P = R ? { x: R.x, y: R.y } : ZF170._stone; if (!P || Math.hypot(ws.player.x - P.x, ws.player.y - P.y) > TILE * 3.2) return false;
    ZF170._stoneBusy = 1; if (ws._floatText) ws._floatText(ws.player.x, ws.player.y - 40, 'ᛟ The Runestone hums under your hand', '#b8fff2'); if (typeof ZSFX !== 'undefined') try { ZSFX.play('sfx_waystone'); } catch (e) {}
    if (typeof ZLES !== 'undefined') ZLES.teach('waystone', true);
    var W = (ws.wd.waystones || []).slice().sort(function (a, b) { return Math.hypot(a.x * TILE - ws.player.x, a.y * TILE - ws.player.y) - Math.hypot(b.x * TILE - ws.player.x, b.y * TILE - ws.player.y); })[0], opened = false;
    try { if (W && ws._openTravel) { ws._openTravel(W); opened = true; } } catch (e) {}
    var finish = function () { ZF170._stoneBusy = 0; if (ZWALK.done) ZWALK.done(ps); ZWALK.go(ws, 'done'); setTimeout(function () { ZF170.say('Elder Runa', 'There — it knows your hand. From any waystone you have woken, the stones carry you to the others. Now go: Oswin\'s errands are in your journal, and the stones will always bring you home.', { id: 'vf_elder' }); }, 400); };
    if (!opened) { finish(); return true; }
    var t0 = Date.now(); (function wait() { var open = typeof _openOverlays === 'function' && _openOverlays().indexOf('modal-map') >= 0; if ((!open && Date.now() - t0 > 600) || Date.now() - t0 > 120000) { finish(); return; } setTimeout(wait, 200); })(); return true; };
  ZP28.stoneMapFirst = true; }, 300); })();

// ── 57 · Run 9 (Kris, Dec 30: "something is wrong with the bush, it looks like its burning, there's some moving smoke thing on it"): the
// first village's chimney smoke (10-scene-world _initVillageEffects) puffs from the top-right corner of the OLD drawn tavern, forge, houses
// and armory, where their chimneys were. The painted buildings have their chimneys elsewhere (the Blacksmith's on its left), so the forge's
// thick grey puffs rose from the bush standing at that corner, and thinner ones from bare roofs and grass by every house. With the
// buildings painted those old puffs are gone; a painted chimney piece (lm_chimney) keeps its own smoke, and that smoke now also follows its
// chimney every frame (no chimney showing, no smoke). ?smoke57=0 turns both off.
(function () { if (typeof window === 'undefined' || /[?&]smoke57=0/.test(location.search)) return;
  setTimeout(function () { if (typeof WorldScene !== 'undefined' && WorldScene.prototype._initVillageEffects) { var iv0 = WorldScene.prototype._initVillageEffects;
      WorldScene.prototype._initVillageEffects = function () { var r = iv0.apply(this, arguments); try { var painted = typeof ZScn !== 'undefined' && ZScn.has && (ZScn.has('vb_forge') || ZScn.has('vb_tavern') || typeof VB_PAINTED !== 'undefined');
          if (painted && this._smokeEmitters && this._smokeEmitters.length) { ZP28.smokeOff = this._smokeEmitters.length; this._smokeEmitters.length = 0; if (this._smokeParticles) this._smokeParticles.length = 0; } } catch (e) {} return r; }; }
    if (typeof ZMOVE === 'undefined' || !ZMOVE.CODE || !ZMOVE.CODE.lm_chimney || ZMOVE.CODE.lm_chimney._z57) return;
    var shown = function (im) { if (!im || !im.scene || !im.visible || im.alpha < 0.15) return false; var p = im.parentContainer; while (p) { if (!p.visible || p.alpha < 0.15) return false; p = p.parentContainer; } return true; };
    var f = ZMOVE.CODE.lm_chimney, g = function (scene, im) { var before = scene && scene.children ? scene.children.list.length : 0; var r = f.apply(this, arguments);
      try { var L = scene.children.list, E = []; for (var i = before; i < L.length; i++) if (L[i] && L[i].type === 'ParticleEmitter') E.push(L[i]);
        if (E.length) { var tick = function () { if (!im.scene) { scene.events.off('postupdate', tick); return; } var on = shown(im); E.forEach(function (e) { if (!e.scene) return; if (e.visible !== on) e.setVisible(on); if (e.emitting !== on) { if (on) e.start(); else e.stop(); } }); };
          scene.events.on('postupdate', tick); im.once('destroy', function () { scene.events.off('postupdate', tick); }); ZP28.smokeTied = (ZP28.smokeTied || 0) + E.length; tick(); } } catch (e) {} return r; };
    g._z57 = 1; ZMOVE.CODE.lm_chimney = g; }, 0); ZP28.smoke57 = true; })();

// ── 58 · Run 9 (Kris, Dec 30: "clicking on quests in your quest journal still takes about a second before it processes the click and
// updates"): the test browser handles the click in 3–28 ms and shows the lit button in 21–54 ms, with nothing re-drawing the list while it is
// open, so the second is lost before the click arrives (a click only counts when the press and the release land on the same element, and a
// busy frame on a slower graphics card stretches the gap between them). The button now answers the PRESS: "☆ Make current" changes on
// pointerdown, and the click that follows the same press is swallowed so it never toggles twice. Each press is timed (ZP28.clk: the wait
// before the game saw it, the work, the time to the lit button) and anything over 300 ms is written to the console. ?press58=0 turns it off.
(function () { if (typeof window === 'undefined' || /[?&]press58=0/.test(location.search)) return;
  var last = null, own = false;
  window.addEventListener('pointerdown', function (e) { try { if (e.button !== 0) return; var b = e.target && e.target.closest && e.target.closest('#modal-quests .zj-trk'); if (!b) return;
      var t0 = performance.now(), wait = e.timeStamp ? Math.max(0, t0 - e.timeStamp) : 0, id = b.dataset.trk; last = { id: id, t: t0 };
      own = true; try { b.click(); } finally { own = false; } var t1 = performance.now();
      requestAnimationFrame(function () { var t2 = performance.now(), r = { id: id, wait: Math.round(wait), work: Math.round(t1 - t0), shown: Math.round(t2 - t0 + wait) }; (ZP28.clk = ZP28.clk || []).push(r); if (ZP28.clk.length > 10) ZP28.clk.shift();
        if (r.shown > 300) console.warn('journal press slow', JSON.stringify(r)); }); } catch (er) {} }, true);
  window.addEventListener('click', function (e) { try { if (own) return; var b = e.target && e.target.closest && e.target.closest('#modal-quests .zj-trk'); if (!b || !last) return;
      if (performance.now() - last.t < 1500) { e.stopImmediatePropagation(); e.preventDefault(); ZP28.swallowed = (ZP28.swallowed || 0) + 1; } } catch (er) {} }, true);
  ZP28.press58 = true; })();

// ── 59 · Run 9 (P8 on the phone, 844 × 390): the notices stack at the top middle, and on a short screen two of them (the quest's line
// and the fjord's) reach down to the middle of the screen — over the hero. On a screen 500 px tall or less they now sit at the left under
// the hearts, narrower and smaller, two at most (the newest), so the hero in the middle stays in sight. Bible K-R5. ?notif59=0 turns it off.
(function () { if (typeof document === 'undefined' || /[?&]notif59=0/.test(location.search)) return;
  try { var st = document.createElement('style'); st.textContent = '@media (max-height:500px){#notif-area{left:8px!important;top:80px!important;transform:none!important;min-width:0!important;max-width:min(44vw,360px);align-items:flex-start}' +
      '#notif-area .notif{font-size:12px!important;padding:5px 10px!important;text-align:left}#notif-area .notif:nth-last-child(n+3){display:none}#notif-area.below-boss{top:118px!important}}'; document.head.appendChild(st); ZP28.notif59 = true; } catch (e) {} })();

// ── 60 · Dec 31 (Kris, live: "oswin started too large, about 2x normal size, for just a few frames" · "both he and Runa got large for a few
// frames" · "NPCs go back and forth getting large and small as they move around" · the outline "is the same wrong size outline of a single
// pose that is not the right pose"). Measured: Oswin's walking strip drew 99 px at his painted scale (0.592) where his strip's own size is
// 69 px (0.411): something in the frame's update writes the painted scale back, and the strip loop that corrects it ran on its own timer,
// after the frame was already drawn. Likewise the outline was cut from the hero's frame of the update before (frame 4 drawn while he showed
// frame 9). Now both run last, just before each frame is drawn (the game's prerender): every Gemini figure is set to its strip's size, and
// the outline is redrawn from the frame actually on screen. Bible M9-R6, W4-R6. ?last60=0 turns it off.
(function () { if (typeof window === 'undefined' || /[?&]last60=0/.test(location.search)) return; var bound = false, lastOL = {};
  var bind = function () { if (bound || typeof game === 'undefined' || !game.events) return; bound = true;
    if (typeof ZOL !== 'undefined' && ZOL.tick) { var t0 = ZOL.tick; ZOL.tick = function (scene, cont, depth) { if (scene && scene.sys) lastOL[scene.sys.settings.key] = [scene, cont, depth]; return t0.apply(this, arguments); }; ZOL._t60 = t0; }
    game.events.on('prerender', function () { try { if (typeof ZD28 !== 'undefined' && ZD28.NPC && ZD28.npcDraw) ZD28.NPC.forEach(function (N) { if (N.img && N.img.scene && N.img.visible) ZD28.npcDraw(N); }); } catch (e) {}
      try { for (var k in lastOL) { var a = lastOL[k], sc = a[0]; if (!sc.sys || !sc.sys.isActive() || !a[1] || !a[1].scene) { delete lastOL[k]; continue; } if (sc._zol && sc._zol.rt && sc._zol.rt.visible) ZOL._t60.call(ZOL, sc, a[1], a[2]); } } catch (e) {}
      ZP28.pre60 = (ZP28.pre60 || 0) + 1; }); ZP28.last60 = true; };
  var tryBind = function () { if (typeof game !== 'undefined' && game.events && typeof ZD28 !== 'undefined') bind(); else setTimeout(tryBind, 200); }; setTimeout(tryBind, 800); })();

// ── 61 · Dec 31 (Kris: "while oswin is talking, he is stuck in a walking animation instead of the resting animation. when NPCs talk, they
// should always be in the resting animation"): a villager's walking strip played whenever his walk set it, even standing still at the end
// of a walk and through a whole talk. Standing still for a fifth of a second, or while the talk box is open, he plays his talking strip
// (or his standing one) facing you. ?rest61=0 turns it off.
(function () { if (typeof window === 'undefined' || /[?&]rest61=0/.test(location.search)) return; setTimeout(function () { if (typeof ZD28 === 'undefined' || !ZD28.npcSet || typeof ZGEM === 'undefined') return;
  var s0 = ZD28.npcSet; ZD28.npcSet = function (img, ch, anim, f) { try { if (img && /^(move|walk|run)$/.test(anim || '')) { var now = Date.now(), wx = img.x + (img.parentContainer ? img.parentContainer.x : 0), wy = img.y + (img.parentContainer ? img.parentContainer.y : 0);
        if (img._r61x === undefined || Math.abs(wx - img._r61x) > 0.6 || Math.abs(wy - img._r61y) > 0.6) { img._r61x = wx; img._r61y = wy; img._r61t = now; }
        var talking = typeof ZDLG !== 'undefined' && ZDLG.open, still = now - (img._r61t || now) > 200, I = ZGEM.idx && ZGEM.idx[ch] || {};
        if (talking || still) { var a2 = talking && (I.talk_f || I.talk_s) ? 'talk' : 'idle', f2 = I[a2 + '_' + (ZD28.FACE[f] || 'f')] ? f : 'f'; if (I[a2 + '_' + (ZD28.FACE[f2] || 'f')]) { ZP28.rest61 = (ZP28.rest61 || 0) + 1; return s0.call(this, img, ch, a2, f2); } } } } catch (e) {} return s0.apply(this, arguments); }; }, 400); })();

// ── 63 · Dec 31 (Kris: "the shepard is on top of the wall instead of behind it" · "zoldor should be behind the rune, not on top of it" · "i also
// am now walking on top of the well"). Cause: run 8's flat-piece rule (item 16) laid every piece under everyone unless ZD28.standing called it
// standing — and that knew only named pictures 40 px or taller. Every piece baked into the world's chunks (wc… pages: rune stones, wells,
// stumps, bushes) and every low named piece (the shepherd's stone wall) went under the hero: 81 near the Green alone, none taking up room.
// Now, per Kris's answers (Dec 31): only pieces that ARE flat by name (mats, rugs, targets, paths, flowers… ZD28.FLAT) lie under you; all
// others are sorted by their foot (you pass behind them). Taking up room: upright chunk pieces (rune stones, wells: at least 40 px and 1.1 ×
// as tall as wide) and low walls and fences along their length; knee-high plants and bushes do not (walk through, drawn over you). Bible W11.
// ?stand63=0 turns it off.
(function () { if (typeof window === 'undefined' || /[?&]stand63=0/.test(location.search)) return; setTimeout(function () { if (typeof ZD28 === 'undefined' || !ZD28.standing || typeof ZP28.flat !== 'function') return;
  var st0 = ZD28.standing; ZD28.standing = function (o) { if (st0(o)) return true; try { if (!o || !o.visible || o.type !== 'Image' || !o.texture || o.blendMode !== 0 || o.alpha < 0.3 || !o._zcv) return false; var k = o.texture.key || '', dh = o.displayHeight || 0, dw = o.displayWidth || 1, d = o._p63d !== undefined ? o._p63d : o.depth;
      if (d < 1 || d > 11.5 || o.originY < 0.85) return false; if (/^wc\d/.test(k)) return dh >= 40 && dh >= dw * 1.1; if (/^(zs_|z3_)/.test(k) && /wall|fence/.test(k) && !ZD28.FLAT.test(k)) return dh >= 18; return false; } catch (e) { return false; } };
  ZP28.flat = function (ws) { ws.children.list.forEach(function (o) { if (o.type !== 'Image' || !o.texture) return; var k = o.texture.key || '';
      if (o._p28fl && !ZD28.FLAT.test(k)) { o._p28fl = 0; if (typeof WR_DEPTH === 'function') { o.setDepth(WR_DEPTH(o.y)); o._p63d = o.depth; } ZP28.unflat63 = (ZP28.unflat63 || 0) + 1; return; }      /* run 8's rule laid it flat: back to its foot */
      if (o._p28fl || !o._zcv || o.blendMode !== 0 || o.depth < 1 || o.depth > 11.5 || !/^(zs_|z3_)/.test(k) || !ZD28.FLAT.test(k)) return; o._p28fl = 1; o.setDepth(ZP28.FLAT_D); ZP28.flats = (ZP28.flats || 0) + 1; }); };
  ZP28.flatSorted = function (ws) { return ws.children.list.filter(function (o) { return o.type === 'Image' && o._zcv && o.visible && o.blendMode === 0 && o.depth >= 1 && o.depth <= 11.5 && /^(zs_|z3_)/.test(o.texture.key || '') && ZD28.FLAT.test(o.texture.key || ''); }).map(function (o) { return o.texture.key; }); }; }, 500); })();

// ── 64 · Dec 31 (Kris: "the burning bush still hasn't been fixed!! … make sure we figure out why these issues are not getting closed"). A tab
// left open keeps the game it loaded, so a push never reaches it until the page is reloaded. The game now reads the build's version
// (play/version.json, written by build.mjs) when it starts and every five minutes; when a newer build is out it says so at the top
// ("A new version is ready — reload to play it; your progress is saved"). The build's commit shows small in the title's corner. ?ver64=0 off.
(function () { if (typeof window === 'undefined' || /[?&]ver64=0/.test(location.search) || typeof fetch !== 'function') return; var mine = null;
  var get = function (cb) { fetch('version.json?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(cb).catch(function () {}); };
  var show = function (v) { if (document.getElementById('zver64')) return; var d = document.createElement('div'); d.id = 'zver64'; d.textContent = 'A new version of the game is ready \u2014 reload the page to play it (your progress is saved).';
    d.style.cssText = 'position:fixed;top:8px;left:50%;transform:translateX(-50%);z-index:99999;background:#14303a;color:#e8fbff;border:1px solid #6fe3f5;border-radius:8px;padding:7px 14px;font:600 13px Segoe UI,sans-serif;cursor:pointer';
    d.onclick = function () { location.reload(); }; document.body.appendChild(d); };
  var stamp = function (v) { try { var s = document.getElementById('zbuild64') || document.createElement('div'); s.id = 'zbuild64'; s.textContent = 'build ' + (v.c || v.v || '?'); s.style.cssText = 'position:fixed;right:6px;bottom:4px;z-index:9;color:rgba(255,255,255,.35);font:10px Segoe UI,sans-serif;pointer-events:none'; if (!s.parentNode) document.body.appendChild(s);
      var tick = function () { var on = typeof game !== 'undefined' && game.scene && game.scene.isActive('Title'); s.style.display = on ? '' : 'none'; }; tick(); setInterval(tick, 1000); } catch (e) {} };
  setTimeout(function () { get(function (v) { if (!v) return; mine = v; ZP28.build64 = v; stamp(v); setInterval(function () { get(function (n) { if (n && mine && n.v && n.v !== mine.v) show(n); }); }, 300000); }); }, 3000); })();

// ── 65 · Dec 31: with the old chimney puffs (57), the first village's other drawn leftovers go too — the door torches flanking every old door
// tile and the laundry line by the old tavern — drawn on the same layer at the old buildings' places; the painted buildings carry their own
// lamps and the drying rack. ?old65=0 keeps them.
(function () { if (typeof window === 'undefined' || /[?&]old65=0/.test(location.search)) return; setTimeout(function () { if (typeof WorldScene === 'undefined' || !WorldScene.prototype._initVillageEffects) return; var iv = WorldScene.prototype._initVillageEffects;
  WorldScene.prototype._initVillageEffects = function () { var r = iv.apply(this, arguments); try { if (typeof VB_PAINTED !== 'undefined') { ZP28.old65 = [(this._torchData || []).length, (this._laundryItems || []).length]; if (this._torchData) this._torchData.length = 0; if (this._laundryItems) this._laundryItems.length = 0; } } catch (e) {} return r; }; }, 0); })();

// ── 66 · Dec 31 (Kris: "the guild hall is too small compared to other buildings, make sure that the door size sets the scale for the
// buildings, as guild hall is a larger building overall" · "the library also needs to be bigger. check the size of its doors"). Each
// painting is sized to its plot's width, so the guild's narrow 4-tile plot drew its door about two thirds of the others' (≈45 px where the
// tavern's, the armory's and the store's are ≈55 against a 64 px hero). By the door rule (Bible D-R10: every building's door the same share
// of a person's height), the guild is drawn 1.3 ×, the library 1.12 ×; the door stays on its plot's door tile, and the footprint you walk
// round follows the picture. ?door66=0 turns it off (with a re-bake).
var ZDOOR66 = { on: !(typeof location !== 'undefined' && /[?&]door66=0/.test(location.search)), K: { guild: 1.3, library: 1.12 } };
/* every painted building's picture as a box (its plot's foot, centred, at its drawn size), grown by a tile — for things placed near buildings */
ZDOOR66.hitsPic = function (ws, Zs, x0, y0, x1, y1) { try { var wd = ws.wd; if (!wd || !wd.props || typeof _vbPaintedId !== 'function') return false; var G = typeof LT !== 'undefined' ? LT : 32;
    return wd.props.some(function (p) { if (p.prop !== 'vbuild') return false; var w = p.w * G, o = p.o || {}, id = _vbPaintedId(Zs, o, w); if (!id) return false; var Z = Zs.size(id, 0, { w: _vbPicW(Zs, o, w) }); if (!Z) return false;
      var cx = (p.x + p.w / 2) * G, foot = (p.y + p.h) * G, L = cx - Z.w / 2 - G, R = cx + Z.w / 2 + G, T = foot - Z.h - G, B = foot + G * 0.5; return !(x1 < L || x0 > R || y1 < T || y0 > B); }); } catch (e) { return false; } };
if (ZDOOR66.on && typeof _vbPicW === 'function') { var _p66w = _vbPicW; _vbPicW = function (Zs, o, w) { var v = _p66w.apply(this, arguments); var k = o && o.core && ZDOOR66.K[o.core]; return k ? v * k : v; }; }

// ── 67 · Dec 31 (Kris: "crypt needs to be pushed back away from the guild hall so you can easily walk between them"). The crypt stood with
// its foot half a tile behind the guild's plot — under the guild's own roof, as painted. It now stands two tiles clear of the guild
// PICTURE's top (its painted height, at item 66's size), on free ground, trying a little further back and to the sides if needed.
(function () { setTimeout(function () { if (typeof ZECHO === 'undefined' || !ZECHO.spot) return; var sp1 = ZECHO.spot;
  ZECHO.spot = function (ws) { if (ws._zcrypt67) return ws._zcrypt67; try { var gb = (ws.buildings || []).find(function (b) { return b.type === 'guild'; }), Zs = typeof _scn === 'function' ? _scn() : null;
      if (gb && Zs && typeof Z3 !== 'undefined' && typeof VB_PAINTED !== 'undefined') { var w = gb.w * TILE, Z = Zs.size(VB_PAINTED.guild, 0, { w: _vbPicW(Zs, { core: 'guild' }, w) }), top = gb.worldY + gb.h * TILE - (Z ? Z.h : gb.h * TILE), cx = gb.worldX + w / 2;
        for (var back = 0; back < 5; back++) for (var k = 0; k < 5; k++) { var x = cx + [0, -TILE, TILE, -2 * TILE, 2 * TILE][k], y = top - TILE * (2 + back), ok = true;
          for (var j = 0; j <= 3 && ok; j++) for (var i = -2; i <= 2; i++) if (!Z3.free(ws, x + i * TILE, y - j * TILE)) { ok = false; break; }
          if (ok && ZDOOR66.hitsPic(ws, Zs, x - 1.8 * TILE, y - 3.6 * TILE, x + 1.8 * TILE, y + 0.4 * TILE)) ok = false;      /* run 10: never inside another building's picture (it stood behind the Glimmerhall) */
          if (ok) { ws._zcrypt = ws._zcrypt67 = { x: x, y: y, behind: "guild" }; ZP28.crypt67 = [Math.round((y - top) / TILE), k]; return ws._zcrypt67; } } } } catch (e) {} return sp1.apply(this, arguments); }; }, 1200); })();

// ── 68 · Dec 31 (Kris: "start the wolf closer to the sheep and make it somewhat chasing them around"). The lesson wolf came out at the lamb,
// but the world's wander moved it off while you were still on your way (in Kris's picture it stood ~11 tiles right of the flock). Until
// you are 4 tiles from it, the wolf now prowls the lamb by the pen — circling a tile or two off it, darting in, the lamb skittering away
// and back toward the flock — and only then turns on you as before. ?prowl68=0 turns it off.
(function () { if (typeof window === 'undefined' || /[?&]prowl68=0/.test(location.search)) return; setTimeout(function () { if (typeof WorldScene === 'undefined' || typeof ZFWIN === 'undefined') return; var u0 = WorldScene.prototype.update, t = 0;
  WorldScene.prototype.update = function (time, dt) { var r = u0.apply(this, arguments); try { var W = ZFWIN.W, m = W && W.m, P = this.player; if (!m || m.dead || !P || !m.cont || !m.cont.scene) return r;
      var L = ZFWIN.lamb && ZFWIN.lamb.active ? ZFWIN.lamb : null, A = L ? { x: L._p68x !== undefined ? L._p68x : L.x, y: L._p68y !== undefined ? L._p68y : L.y } : (typeof ZFW178 !== 'undefined' ? ZFW178.at(this) : null); if (!A) return r;
      if (L && L._p68x === undefined) { L._p68x = L.x; L._p68y = L.y; }
      if (Math.hypot(P.x - m.x, P.y - m.y) < TILE * 4) { if (L) { L.x += (L._p68x - L.x) * 0.1; L.y += (L._p68y - L.y) * 0.1; } return r; }      /* you are here: the fight is yours */
      t += (dt || 16) / 1000; var ph = t * 0.9, dart = Math.max(0, Math.sin(t * 1.7)) * 0.6, rad = TILE * (1.9 - dart), tx = A.x + Math.cos(ph) * rad, ty = A.y + Math.sin(ph) * rad * 0.55;
      var nx = m.x + (tx - m.x) * 0.08, ny = m.y + (ty - m.y) * 0.08; if (m.spr && Math.abs(nx - m.x) > 0.2) m.spr.setFlipX(nx < m.x); m.x = nx; m.y = ny; m.cont.setPosition(nx, ny);
      if (L) { var ax = L._p68x - (tx - A.x) * 0.18, ay = L._p68y - (ty - A.y) * 0.12; L.x += (ax - L.x) * 0.12; L.y += (ay - L.y) * 0.12; }      /* the lamb shies away from where the wolf is */
      ZP28.prowl68 = (ZP28.prowl68 || 0) + 1; } catch (e) {} return r; }; }, 900); })();

// ── 69 · run 10 (test_w11): at a low frame rate one step can carry you clean across a standing piece's thin foot ellipse (its depth is a
// tenth of its height), so on a slow device — and in the test browser — you walked through a rune stone. A step now counts as entering a
// footprint if any point along it lies inside, not only where it ends.
(function () { setTimeout(function () { if (typeof ZD28 === 'undefined' || !ZD28.into) return; var in0 = ZD28.into;
  ZD28.into = function (cx, cy, nx, ny, bx, by, rx, ry) { if (in0(cx, cy, nx, ny, bx, by, rx, ry)) return true; var L = Math.hypot(nx - cx, ny - cy); if (L < Math.min(rx, ry)) return false;
    var d0 = Math.pow((cx - bx) / rx, 2) + Math.pow((cy - by) / ry, 2); if (d0 < 1) return false;      /* already inside: let him walk out */
    for (var k = 1; k < 8; k++) { var t = k / 8, x = cx + (nx - cx) * t, y = cy + (ny - cy) * t; if (Math.pow((x - bx) / rx, 2) + Math.pow((y - by) / ry, 2) < 1) { ZP28.tunnel69 = (ZP28.tunnel69 || 0) + 1; return true; } } return false; }; }, 400); })();

// ── 70 · run 10, on Kris's own graphics card (the desktop app's browser, 75ccf65): Oswin held 66–69 px through the opening (was 99), but
// Elder Runa's walking-toward-you and working strips drew 76 px against her standing 68 (+12 %): item 42b's "no move draws a villager
// taller than he stands" and its own-height rule only named the first fourteen villagers (npc_ / tc_). Every non-hero character on a
// Gemini strip now gets both: his standing frame's height as his strip's body, and no move taller than that. Bible M9-R3.
(function () { setTimeout(function () { if (typeof ZAtlas === 'undefined' || !ZAtlas.META || typeof ZD28 === 'undefined' || !ZD28.k) return; var F = ZAtlas.META.frames || {}, C = ZAtlas.META.chars || {};
  var setH0 = function () { if (typeof ZGEM === 'undefined' || !ZGEM.idx) return false; var n = 0; Object.keys(ZGEM.idx).forEach(function (ch) { if (/^hero_/.test(ch)) return; var I = F[ch + '/idle/f/0']; if (C[ch] && I && I[4] > 0 && C[ch].h0 !== I[4]) { C[ch].h0 = I[4]; n++; } }); ZP28.h070 = n; ZD28._k = {}; return true; };
  if (!setH0()) { var tries = 0, iv = setInterval(function () { if (setH0() || ++tries > 60) clearInterval(iv); }, 500); }
  var k1 = ZD28.k; ZD28.k = function (ch, mv) { var v = k1.apply(this, arguments); return /^hero_/.test(ch) ? v : Math.min(1, v); }; ZD28._k = {}; }, 900); })();

// ── 71 · Dec 31 (Kris: "i didn't see the updated smelter as a scene … making sure it looks right and positioned correctly with the stream
// inlet and outlet as well as how the spring with the little pond looks"). The scene showed two faults: the stream below the Smeltery's
// outlet took the lake's pale shallow water (its own colour lost: Kris chose "whole stream, spring turquoise"), so it hardly read as water;
// and the spring's painting reached a tile onto the road. Now the stream from the outlet down to the lake is the spring's turquoise too,
// and the spring's painting steps off the road, its spout still in its pond. Bible W-R (nothing on a road), C10-R. ?sm71=0 turns it off.
var ZSM71 = { on: !/[?&]sm71=0/.test(typeof location !== 'undefined' ? location.search : ''), n: 0, shift: 0 };
if (ZSM71.on && typeof ZPOND !== 'undefined' && ZPOND.cut) { var _p71cut = ZPOND.cut; ZPOND.cut = function (wd) { var r = _p71cut.apply(this, arguments);
  try { var S = wd && wd.smelt178, T0 = wd && wd.tiles, W = WORLD_W; if (!S || !S.outlet || !T0 || !wd.kind || !ZPOND.K || ZPOND.K._gi === undefined) return r;
    var wet = function (x, y) { var q = T0[y]; return q && q[x] === T.SHALLOW_WATER; }, broad = function (x, y) { var n = 0; for (var j = -2; j <= 2; j++) for (var i = -2; i <= 2; i++) { var q = T0[y + j]; if (q && (q[x + i] === T.SHALLOW_WATER || q[x + i] === T.DEEP_WATER)) n++; } return n > 14; };
    var seen = {}, q = [], all = []; [S.outlet, S.wheel, [S.outlet[0], S.outlet[1] + 1], [S.outlet[0] - 1, S.outlet[1]]].forEach(function (p) { if (p && wet(p[0], p[1]) && !seen[p[1] * W + p[0]]) { seen[p[1] * W + p[0]] = 1; q.push(p); all.push(p); } });
    while (q.length && all.length < 200) { var c = q.pop(); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var x = c[0] + d[0], y = c[1] + d[1], k = y * W + x; if (seen[k] || !wet(x, y)) return; seen[k] = 1; if (broad(x, y)) return; all.push([x, y]); q.push([x, y]); }); }
    /* one tile wide, the painter's shore swallows it: the stream below the outlet is two tiles wide, and nothing grows in it or at its edge */
    var add = []; all.forEach(function (c) { var y = c[1]; if (y < S.outlet[1]) return; [1, -1].some(function (sx) { var x = c[0] + sx, q = T0[y]; if (!q || seen[y * W + x]) return false; if (q[x] === T.GRASS) { q[x] = T.SHALLOW_WATER; seen[y * W + x] = 1; add.push([x, y]); return true; } return false; }); });
    all = all.concat(add); var near = {}; all.forEach(function (c) { for (var j = -1; j <= 1; j++) for (var i = -1; i <= 1; i++) near[(c[1] + j) * W + c[0] + i] = 1; });
    var dry = function (o) { if (!o || o.vill) return true; var ox = o.x !== undefined ? Math.floor(o.x) : o.tx, oy = o.y !== undefined ? Math.floor(o.y) : o.ty; if (ox === undefined) return true; return !near[(oy + (o.h || 1) - 1) * W + ox]; };
    if (Array.isArray(wd.props)) wd.props = wd.props.filter(dry); if (wd.propsByChunk) for (var ck in wd.propsByChunk) if (Array.isArray(wd.propsByChunk[ck])) wd.propsByChunk[ck] = wd.propsByChunk[ck].filter(dry);
    all.forEach(function (c) { wd.kind[c[1] * W + c[0]] = ZPOND.K._gi; }); ZSM71.n = all.length; } catch (e) { if (typeof console !== 'undefined') console.warn('sm71', e); } return r; }; }
ZSM71.spring = function (ws) { if (!ZSM71.on || !ws || !ws.wd || !ws.wd.smelt178 || ws._zsm71) return; var sp = null; ws.children.list.forEach(function (o) { if (!sp && o && o.texture && /sm_spring/.test(o.texture.key) && o.active) sp = o; }); if (!sp) return; ws._zsm71 = 1;
  var T0 = ws.wd.tiles, road = function (o, dx) { var x0 = Math.floor((o.x + dx - o.displayWidth * o.originX) / TILE), x1 = Math.floor((o.x + dx + o.displayWidth * (1 - o.originX) - 1) / TILE), y1 = Math.floor((o.y + o.displayHeight * (1 - o.originY) - 1) / TILE), y0 = Math.floor(y1 - o.displayHeight * 0.45 / TILE), n = 0;
    for (var y = y0; y <= y1; y++) for (var x = x0; x <= x1; x++) { var v = T0[y] && T0[y][x]; if (v === T.PATH || v === T.BRIDGE) n++; } return n; };
  var road2 = function (dx, dy) { sp.y += dy; var n = road(sp, dx); sp.y -= dy; return n; }, spout = function (dx, dy) { var sx = sp.x + dx + (sp.flipX ? -1 : 1) * sp.displayWidth * 0.17, sy = sp.y + dy - sp.displayHeight * 0.06 - TILE * 0.2, q = T0[Math.floor(sy / TILE)]; return q && q[Math.floor(sx / TILE)] === T.SHALLOW_WATER; };
  var best = null; if (road(sp, 0) > 0) { for (var dy = 0; dy <= 96; dy += 8) for (var dx = -96; dx <= 64; dx += 8) { if (road2(dx, dy) || !spout(dx, dy)) continue; var c = Math.abs(dx) + Math.abs(dy); if (!best || c < best[2]) best = [dx, dy, c]; } }
  if (best) { sp.x += best[0]; sp.y += best[1]; if (sp.setDepth && typeof WR_DEPTH === 'function') sp.setDepth(WR_DEPTH(sp.y)); ZSM71.shift = best; } ZSM71.left = road(sp, 0); };
(function () { var tick = function () { try { var ws = typeof game !== 'undefined' && game.scene && game.scene.getScene('World'); if (ws && ws.sys && ws.sys.isActive()) ZSM71.spring(ws); } catch (e) {} }; setInterval(tick, 1000); })();

// ── 72 · Dec 31 (found making the Lab's check pictures; Kris, Dec 28: "a slight glowing light at the front of the building that goes away
// when you get close"): item 8 hides each building's old front light, but it ran every 45th frame, so when the night's lights showed one
// again it could glow for up to a second (a third of the time in the test). Each front light it has found is now held hidden every frame.
(function () { if (typeof ZP28 === 'undefined' || !ZP28.noFront) return; var nf = ZP28.noFront; ZP28._fl = [];
  ZP28.noFront = function (ws) { var r = nf.apply(this, arguments); try { ws.children.list.forEach(function (o) { if (o._p28f && !o._p72) { o._p72 = 1; ZP28._fl.push(o); } }); } catch (e) {} return r; };
  var hook = function () { if (typeof game === 'undefined' || !game.events) return setTimeout(hook, 500); game.events.on('prerender', function () { var L = ZP28._fl; for (var i = L.length - 1; i >= 0; i--) { var o = L[i]; if (!o.scene) { L.splice(i, 1); continue; } if (o.visible || o.alpha > 0) { o.setVisible(false); o.setAlpha(0); } } }); };
  hook(); })();

// ── 73 · Dec 31 (Kris, Lab chk_lvl: "close, but we should expand it out to the entire screen, and rotate which screen banner to use"). The
// level-up banner now fills the screen (as large as fits, its words grown to match), and each level-up takes the next of the 19 painted
// banners Kris picked (round 140), in turn, remembered between sessions.
(function () { if (typeof ZLVL === 'undefined' || !ZLVL.show) return; ZLVL.pick = function () { var I = typeof ZBANNER !== 'undefined' && ZBANNER.ids ? ZBANNER.ids() : []; if (!I.length) return null;
    var n = 0; try { n = (parseInt(localStorage.getItem('zlvl_n') || '0', 10) || 0); localStorage.setItem('zlvl_n', String(n + 1)); } catch (e) { n = (ZLVL._n = (ZLVL._n || 0) + 1); } return I[n % I.length]; };
  var s0 = ZLVL.show; ZLVL.show = function (title, sub) { var ok = s0.apply(this, arguments); if (!ok) return ok;
    try { if (!document.getElementById('zlvl73-css')) { var st = document.createElement('style'); st.id = 'zlvl73-css'; st.textContent = '#zlvl .zl-b{width:100vw;height:100vh;display:flex;align-items:center;justify-content:center}#zlvl .zl-b img{width:98vw;height:96vh;object-fit:contain}#zlvl .zl-t b{font-size:clamp(56px,10vw,150px)}#zlvl .zl-t small{font-size:clamp(20px,2.6vw,38px);margin-top:14px}'; document.head.appendChild(st); }
      var id = ZLVL.pick(), im = document.querySelector('#zlvl .zl-b img'); if (id && im && typeof Z2 !== 'undefined' && Z2.pic) { var u = Z2.pic(id); if (u) im.src = u; ZLVL.last = id; } } catch (e) {} return ok; }; })();

// ── 74 · R-614 (Kris, Dec 30: "the light from the runes in the town center is still going on and off when you are close to it. notice the
// difference in the light for the lower rune (it turned off when i went close to it)"). The guard of 27zzzzZZj keeps a light over its own
// stone when the hero is near — but it finds "its own stone" only among pictures flagged as painted buildings and props (_zcv). A stone
// that came in with the ground's chunk pieces has no flag, so near it the guard found no stone and set the light just under the hero —
// and with the hero standing behind that stone (north of the lower rune), that is under the stone: the rune went dark. Chunk and scenery
// pieces (wc*, zs_, z3_, lm_, vb_) now count as a light's stone too. ?rune74=0 turns it off.
(function () { if (/[?&]rune74=0/.test(typeof location !== 'undefined' ? location.search : '') || typeof ZGLOW28 === 'undefined') return;
  var PICT = /^(wc\d|zs_|z3_|lm_|vb_|zr_)/;
  ZGLOW28.owner = function (L, o, base) { var best = null; L.forEach(function (s) { if (s === o || !s.visible || s.type !== 'Image' || s.blendMode !== 0 || s.depth >= base) return;
      if (!s._zcv && !(s.texture && PICT.test(s.texture.key) && s.displayHeight > 20)) return;
      if (Math.abs(s.x - o.x) > s.displayWidth * 0.55) return; if (o.y > s.y + 6 || o.y < s.y - s.displayHeight - 6) return; if (!best || s.depth > best.depth) best = s; }); return best; }; })();

// ── 75 · run 11 (both playthroughs, and run 10's too: "the voyage to q2_d / q3_d / q3_c did not land"). Three castle isles' own harbors
// (Fernheim's Tangle Isle, Cragland's two) stand with their doors facing the sea: the row in front of the door is reef, which no one can
// stand on. Sailing to one of those isles from another harbor's voyage list set you down on that reef first ("the longboat takes you round
// the coast"), and coming home from the isle put you back there — stuck in the dark with the ground unpainted under you. Now the longboat
// sets you down on the nearest ground you can stand on beside that harbor, and on coming home from any isle or site, a hero standing on
// reef, rock or wall is moved to the nearest open ground. Bible F4-R (every voyage lands and comes home on open ground). ?shore75=0.
var ZSHORE75 = { on: !/[?&]shore75=0/.test(typeof location !== 'undefined' ? location.search : ''), n: 0,
  ok: function (ws, tx, ty) { var r = ws.wd.tiles[ty], t = r && r[tx]; if (t === undefined) return false; try { return canPassTile(t, null) && t !== T.SHALLOW_WATER && t !== T.DEEP_WATER && t !== T.DOOR; } catch (e) { return !ALWAYS_BLOCKED.has(t); } },
  /* open ground: a tile you can stand on that joins the wide world (not a harbor's own little dock cut off by reef) */
  wide: function (ws, x0, y0, bad) { var seen = {}, q = [[x0, y0]], n = 0; seen[x0 + ',' + y0] = 1; while (q.length && n < 300) { var c = q.shift(); n++; [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (o) { var x = c[0] + o[0], y = c[1] + o[1], k = x + ',' + y; if (seen[k] || !ZSHORE75.ok(ws, x, y)) return; seen[k] = 1; q.push([x, y]); }); }
    if (n < 300) for (var k in seen) bad[k] = 1; return n >= 300; },
  near: function (ws, tx, ty, R) { var bad = {}; for (var r = 0; r <= (R || 14); r++) for (var dy = -r; dy <= r; dy++) for (var dx = -r; dx <= r; dx++) { if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue; var x = tx + dx, y = ty + dy; if (bad[x + ',' + y] || !ZSHORE75.ok(ws, x, y)) continue; if (ZSHORE75.wide(ws, x, y, bad)) return [x, y]; } return null; },
  put: function (ws) { if (!ZSHORE75.on || !ws || !ws.player || !ws.wd || ws.wd.islKey) return false; var tx = Math.floor(ws.player.x / TILE), ty = Math.floor(ws.player.y / TILE); if (ZSHORE75.ok(ws, tx, ty) && ZSHORE75.wide(ws, tx, ty, {})) return false;
    var t = ws.wd.tiles[ty] && ws.wd.tiles[ty][tx]; if (t === T.SHALLOW_WATER || t === T.DEEP_WATER || t === T.OCEAN) return false;      /* on water the longboat or a swimmer's own rules hold */
    var p = ZSHORE75.near(ws, tx, ty, 14); if (!p) return false; ws.player.x = (p[0] + 0.5) * TILE; ws.player.y = (p[1] + 0.5) * TILE; if (ws.player.cont && ws.player.cont.setPosition) ws.player.cont.setPosition(ws.player.x, ws.player.y); ZSHORE75.n++; return true; } };
(function () { if (!ZSHORE75.on) return; setTimeout(function () {
  if (typeof ZHB178 !== 'undefined' && ZHB178.go) { var g0 = ZHB178.go; ZHB178.go = function () { var ws = ZHB178.ws, s = ZHB178.list[ZHB178.pick], here = ZHB178.here, r = g0.apply(this, arguments);
      try { if (s && s !== here && ws && ws.player && !ws.wd.islKey) { var p = ZSHORE75.near(ws, s.tx + 1, s.ty + 3, 14); if (p) { ws.player.x = (p[0] + 0.5) * TILE; ws.player.y = (p[1] + 0.5) * TILE; } } } catch (e) {} return r; }; }
  var hook = function () { try { var ws = game.scene.getScene('World'); if (!ws || !ws.events) return setTimeout(hook, 800); ws.events.on('wake', function () { setTimeout(function () { ZSHORE75.put(ws); }, 60); }); } catch (e) { setTimeout(hook, 800); } };
  hook(); }, 600); })();
