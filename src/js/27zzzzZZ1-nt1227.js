// Deep play-test run 6 (Dec 27). ?nt1227=0 switches all of it off.
//   L-P8 / L-v22 (R-401): "the ground never paints" at realms 2–4 (bridge_2, site_tower_2_54, Rimehall, the Ringmere; Kris's PC: 15 s to a painted
//   screen in realms 3 and 4). It was not the painter: the first time you arrive in a realm Runa's welcome ("Welcome to Fernheim! …") opens, a box
//   pauses the World, and a paused World does not run _updateChunks — so the ground behind the words stayed blank or blocky for as long as the box
//   was open. Now the painter goes on while a box holds the World (or an isle): the same _updateChunks, at most every third game step, and only while
//   a chunk on screen is still missing. Nothing else in the World moves.
var ZNT1227 = { on: !(typeof location !== 'undefined' && /[?&]nt1227=0/.test(location.search)), n: 0, painted: 0,
  missing: function (s) { try { var W = s._wr; if (!W) return false; return s._wrNeeded().some(function (n) { return n.vis && !W.chunks.has(n.key); }); } catch (e) { return false; } },
  step: function () { if (!ZNT1227.on || (++ZNT1227.n % 3)) return;
    ['World', 'Island'].forEach(function (k) { var s = game.scene.getScene(k); if (!s || !s._wr || !s.player || !game.scene.isPaused(k)) return;      /* asleep (inside a site or a building) is not paused */
      if (!ZNT1227.missing(s)) return; try { s._updateChunks(false); ZNT1227.painted++; } catch (e) { if (!ZNT1227._err) { ZNT1227._err = 1; console.warn('nt1227 paint', e); } } }); } };
if (typeof window !== 'undefined' && typeof document !== 'undefined' && typeof ZWP_IN_WORKER === 'undefined') window.addEventListener('load', function () { try { if (typeof game !== 'undefined' && game.events) game.events.on('step', ZNT1227.step); } catch (e) {} });
//   L-P15 / L-v23 (L-B5, L12): the World keeps its painted ground while you are inside a site or on an isle — every chunk on screen, the ring round it
//   and up to 14 parked ones, each up to 4 MB of ground + 4 of moving water + 4 of lava mask + its pieces. Run 6 measured 250–340 MB of it asleep
//   under a boss floor. A second and a half into a site or an isle (never a room: you are out again in a moment) the parked ones go; walking
//   back over them they are painted again in the workers, as any new ground is. And at most 8 are kept parked while you walk.
var ZMEM1227 = { on: ZNT1227.on, PARK: 8, freed: 0,
  drop: function (ws) { var W = ws && ws._wr; if (!W || !W.parked || !W.parked.size) return 0; var n = 0; W.parked.forEach(function (c, k) { try { ws._wrUnmount(c); } catch (e) {} n++; }); W.parked.clear(); ZMEM1227.freed += n; return n; },
  asleep: function () { try { var ws = game.scene.getScene('World'); if (ws && game.scene.isSleeping('World') && (game.scene.isActive('Dungeon') || game.scene.isPaused('Dungeon') || game.scene.isActive('Island') || game.scene.isPaused('Island'))) ZMEM1227.drop(ws); } catch (e) {} } };
if (ZMEM1227.on && typeof WR_PARK !== 'undefined') WR_PARK = Math.min(WR_PARK, ZMEM1227.PARK);
setTimeout(function () { if (!ZMEM1227.on || typeof WorldScene === 'undefined' || typeof ZWP_IN_WORKER !== 'undefined') return; var P = WorldScene.prototype, c0 = P.create;
  P.create = function () { var r = c0.apply(this, arguments); try { if (this.sys.settings.key === 'World') this.events.on('sleep', function () { setTimeout(ZMEM1227.asleep, 1500); }); } catch (e) {} return r; }; }, 0);
//   Small things on screen (found in run 6's playthroughs):
//   R-403  the side card (Runa's "what this realm holds", the lessons) sits under the little map; on a 1280 × 720 screen the map is in the bottom
//          corner and the card ran off the bottom edge, its list unreadable. When it does not fit under the map it goes above it.
//   R-404  the "Day 2 · Yule" chip lay over the season's name on the little map during a festival: the festival's chip gets its own line.
//   R-405  the quest banner ("The Adventurers' Guild …") and the place banner opened in the same spot: the quest banner waits under it.
//   R-271  the boss card lay under the hotbar and the [Tab] prompt: it is drawn over them while it shows (a second and a half).
//   R-408  a card's icon (Runa's map, the lesson's sword) was stretched into a strip of ten little icons off the icon sheet.
//   R-275  a boss's next arena set you down inside the arch of its stairs, hidden: you arrive beside it, on open floor.
//   R-278  "Sealed Exit" under a boss's name plate: the label steps aside while the boss stands within five tiles of it.
//   R-406  the castles' and forges' door ("How hard, this time?") had a bare dark box where every other door has its realm's painting.
(function () { if (!ZNT1227.on || typeof document === 'undefined' || typeof ZWP_IN_WORKER !== 'undefined') return;
  var st = document.createElement('style'); st.textContent = '#zday.fest{right:auto;left:6px;top:27px}#boss-card{z-index:320}body:has(#boss-card.on) #action-bar,body:has(#boss-card.on) #action-icon-bar,body:has(#boss-card.on) #ctrl-hint{opacity:0;transition:opacity .3s}#zq-banner.z1227{top:calc(14% + 78px)}#zd177 .zd-p{background-size:cover;background-position:center}.zc-h .zemo{flex:0 0 auto!important}' +
    /* R-437: the jeweler's counter shares the class .zj with the journal, whose rule laid its headings, coins and gems side by side: six gems in one thin column. R-438: the sigil quarter's Onward button lay under the hotbar */
    '#camp-content .zj{display:block}#camp-content .zj-coins{margin:4px 0 8px}body:has(#zsig166) #action-bar,body:has(#zsig166) #action-icon-bar,body:has(#zsig166) #fam-hud,body:has(#zsig166) #ctrl-hint{opacity:0;pointer-events:none}';
  (document.head || document.documentElement).appendChild(st);
  setTimeout(function () {
    if (typeof ZCARD !== 'undefined' && ZCARD.show) { var s0 = ZCARD.show; ZCARD.show = function () { var d = s0.apply(this, arguments); try { var c = ZCARD.cur, m = document.getElementById('minimap-hud'); if (c && !c.classList.contains('zc-verse')) { var H = window.innerHeight, h = c.offsetHeight, t = c.getBoundingClientRect().top - (c.offsetTop - (parseFloat(c.style.top) || 0)), r = m && m.style.display !== 'none' ? m.getBoundingClientRect() : null, top = parseFloat(c.style.top) || 0;
          if (top + h > H - 8) { var up = r && r.height ? r.top - h - 8 : H - h - 8; c.style.top = Math.max(8, Math.round(up)) + 'px'; } } } catch (e) {} return d; }; }
    if (typeof ZJOUR !== 'undefined' && ZJOUR.banner) { var b0 = ZJOUR.banner; ZJOUR.banner = function () { var r = b0.apply(this, arguments); try { var z = document.getElementById('zone-banner'), q = document.getElementById('zq-banner'); if (q) q.classList.toggle('z1227', !!(z && z.classList.contains('on'))); } catch (e) {} return r; }; }
    if (typeof ZD177 !== 'undefined' && ZD177.ask) { var a0 = ZD177.ask; ZD177.ask = function (W) { var o = a0.apply(this, arguments); try { var q = 0, m = /q?([1-4])_/.exec(String(W.k || '').replace(/^isl_castle_/, '')); if (m) q = +m[1]; if (!q && /^volcano|^forge/i.test(String(W.k || ''))) q = 4; var u = q && typeof ZCUT !== 'undefined' && ZCUT.painted && ZCUT.painted('gs_back_' + q), p = o && o.querySelector && o.querySelector('.zd-p'); if (u && p) p.style.backgroundImage = 'linear-gradient(rgba(8,10,16,.55),rgba(8,10,16,.85)),url(' + u + ')'; } catch (e) {} return o; }; }
    if (typeof DungeonScene !== 'undefined') { var u0 = DungeonScene.prototype.update; DungeonScene.prototype.update = function () { var r = u0.apply(this, arguments); try { var L = this._portalLbl; if (L && L.scene && (this._z1227 = (this._z1227 || 0) + 1) % 12 === 0) { var b = this._bossDefeated ? null : (this.monsters || []).find(function (m) { return m.isBoss && !m.dead && Math.abs(m.x - L.x) < TILE * 5 && Math.abs(m.y - L.y) < TILE * 5; }); L.setVisible(!b); } } catch (e) {} return r; }; }
    if (typeof DungeonScene !== 'undefined' && DungeonScene.prototype._buildLabFloor) { var f0 = DungeonScene.prototype._buildLabFloor; DungeonScene.prototype._buildLabFloor = function () { var r = f0.apply(this, arguments); try { ZNT1227.beside(this); } catch (e) { console.warn('nt1227 beside', e); } return r; }; }
  }, 0);
  /* the arch is about two and a half tiles wide and stands at the arena's foot: two or three tiles to a side, level with it or a step up */
  ZNT1227.beside = function (sc) { var st = sc.stairsUpTile, P = sc._spawnPt, t = sc.dtiles; if (!st || !P || !t || sc._arriveAt === 'exit') return; var dx = Math.abs(P.x - (st.x * TILE + TILE / 2)), dy = P.y - (st.y * TILE + TILE / 2);
    if (dx >= TILE * 1.6 || dy > TILE * 0.75) return;      /* already clear of it, or in front of it */
    var ok = function (x, y) { return t[y] && t[y][x] === DNG.FLOOR && t[y - 1] && t[y - 1][x] !== undefined; }, C = [[2, 0], [-2, 0], [3, 0], [-3, 0], [2, -1], [-2, -1], [3, -1], [-3, -1], [2, -2], [-2, -2], [3, -2], [-3, -2], [4, -1], [-4, -1], [4, -2], [-4, -2]];
    for (var i = 0; i < C.length; i++) { var x = st.x + C[i][0], y = st.y + C[i][1]; if (!ok(x, y)) continue; var px = x * TILE + TILE / 2, py = y * TILE + TILE / 2; if (sc._canGoD && !sc._canGoD(px, py)) continue; sc._spawnPt = { x: px, y: py }; sc._beside1227 = [x, y]; return; } };
})();
//   L-P3 (second half; L-v24): the first swaying plant and the first moving critter on screen cut a strip of frames from a scenery page the browser had
//   not decoded yet: ZWE.animTex 344–385 ms in one frame of the village walk. As with the critters' still pictures (pt1226), their pages are decoded
//   off the main thread when the World starts, then one strip is cut every second frame.
setTimeout(function () { if (!ZNT1227.on || typeof WorldScene === 'undefined' || typeof ZWE === 'undefined' || !ZWE.animTex || typeof ZWP_IN_WORKER !== 'undefined') return;
  var P = WorldScene.prototype, c0 = P.create;
  P.create = function () { var r = c0.apply(this, arguments), sc = this;
    try { if (typeof ZScn === 'undefined' || !ZScn.META || (sc.wd && sc.wd.islKey)) return r; var I = ZScn.META.items || {}, B = {};
      if (typeof ZCRIT !== 'undefined' && ZCRIT.SMOOTH) Object.keys(ZCRIT.SMOOTH).forEach(function (k) { if (typeof ZCRIT.SMOOTH[k] === 'string') B[ZCRIT.SMOOTH[k]] = 1; }); Object.keys(ZWE.ANIM || {}).forEach(function (k) { B[ZWE.ANIM[k]] = 1; }); Object.keys(ZWE.CRITANIM || {}).forEach(function (k) { B[ZWE.CRITANIM[k]] = 1; });
      var L = Object.keys(B).filter(function (b) { return ZWE.frames(b) > 1; }), pages = {}; L.forEach(function (b) { for (var i = 1; i <= ZWE.frames(b); i++) { var e = I[b + '_' + i]; if (e && e[0] !== undefined) pages[e[0]] = 1; } });
      var D = Object.keys(pages).map(function (p) { var im = ZScn.img && ZScn.img[p]; return im ? ZDEC.page(p) : null; }).filter(Boolean), n = 0;
      ZNT1227.animQ = L; var go = function () { if (!sc.sys || !sc.sys.isActive() || !L.length) { sc.events.off('update', go); return; } if (++n % 2) return; var k = L.shift(); try { ZDEC.cut(function () { ZWE.animTex(sc, k); }); } catch (e) {} };
      Promise.all(D).then(function () { if (sc.sys) sc.events.on('update', go); });
    } catch (e) {} return r; }; }, 0);
//   R-433 (found by run 6's fresh eyes: "the Glass Heron, the Crystal Crab and the Hollow King are all the same brown troll"): the side sites' twelve
//   guardians were painted (sc_sg175_1–6, two forms each, taken in on Dec 17), but the elite's figure that stood in for them was never taken away.
//   Now each wears its own painting: the first form, and the second from half health; it faces you, breathes, and leans as it walks. The stand-in
//   stays underneath, unseen, for its moves, its flashes and its hit box.
var ZG1227 = { on: ZNT1227.on, H: 150, K: 1.5,
  id: function (m) { var g = m && m.def && m.def.sideGuardian; if (!g) return null; var two = g + '_2'; return m.maxHp && m.hp <= m.maxHp * 0.5 && ZScn.has(two) ? two : g; },
  dress: function (sc, m) { var id = ZG1227.id(m), c = m.cont, b = m.spr; if (!id || !c || !c.scene || !c.list || !ZScn.has(id)) return; var g = m._g1227;
    if (!g || !g.scene || m._g1227id !== id) { var one = ZScn.size(m.def.sideGuardian, 0).h, t = ZScn.texture(sc, id, 220, { shadow: false }); if (!t) return; if (g && g.scene) g.destroy();
      g = m._g1227 = sc.add.image(0, 0, t.key).setOrigin(0.5, 1); m._g1227id = id; m._g1227h = ZG1227.H * Math.min(1.25, ZScn.size(id, 0).h / one); var at = b ? c.list.indexOf(b) : -1; c.addAt(g, at >= 0 ? at + 1 : c.list.length); m._g1227t = Math.random() * 6; }
    /* the stand-in out of sight (its rig switches its layers on again when it re-lays them) */
    var R = b && b._rig, z = c.list.find(function (o) { return o !== g && o.type === 'Image' && o.texture && /^za_/.test(o.texture.key); }); [z, b, R && R.back, R && R.wb, R && R.wf, R && R.pupil].forEach(function (o) { if (o && o !== g && o.visible) o.setVisible(false); });
    var big = m._sg178 ? ZG1227.K : 1, h = m._g1227h / big, s = h / g.height, now = performance.now() / 1000 + m._g1227t, mv = Math.hypot(c.x - (m._g1227x || c.x), c.y - (m._g1227y || c.y)) > 0.2; m._g1227x = c.x; m._g1227y = c.y;
    var br = Math.sin(now * 2.1) * 0.015; g.setScale(s * (1 - br), s * (1 + br)); g.y = (R ? R.fy : (m.def.r || 14) * 0.6) + 5; m._g1227r = (m._g1227r || 0) + ((mv ? Math.sin(now * 5) * 0.035 : 0) - (m._g1227r || 0)) * 0.12; g.rotation = m._g1227r; if (z || b) g.setAlpha((z || b).alpha);
    var dx = sc.px - m.x; if (Math.abs(dx) > 14) g.setFlipX(dx > 0);      /* they are painted facing left */
    var fl = !!(b && b._zfl && Date.now() - b._zfl < 90) || !!(z && z.isTinted && z.tintTopLeft === 0xffffff); if (fl !== !!g._fl) { g._fl = fl; if (fl) ZENG.tintFill(g, 0xffffff); else g.clearTint(); }
    if (!m._g1227lay) { m._g1227lay = 1; var L = c.list.filter(function (o) { return o !== b && o !== g && o.y < -4 && o.type !== 'Image' && !(R && (o === R.back || o === R.body)); }); if (L.length) { var low = Math.max.apply(null, L.map(function (o) { return o.y; })), up = g.y - ZG1227.H / ZG1227.K - 12; if (up < low) L.forEach(function (o) { o.y += up - low; }); } } } };
setTimeout(function () { if (!ZG1227.on || typeof DungeonScene === 'undefined' || typeof ZScn === 'undefined' || typeof ZWP_IN_WORKER !== 'undefined') return; var u0 = DungeonScene.prototype.update;
  DungeonScene.prototype.update = function () { var r = u0.apply(this, arguments); if (ZG1227.on && this.monsters) for (var i = 0; i < this.monsters.length; i++) { var m = this.monsters[i]; if (m && !m.dead && m.def && m.def.sideGuardian) try { ZG1227.dress(this, m); } catch (e) { if (!ZG1227._e) { ZG1227._e = 1; console.warn('nt1227 guardian', e); } } } return r; }; }, 0);
//   L-R24 (Dec 27; Kris: "ways to further reduce latency in the village for worst step to below 100 ms"): a scenery page is an <img>; the first cut from
//   one the browser has not decoded (or has let go again) decodes the whole 2048 px page on the game's thread, 40–190 ms on the test machine. The small
//   pictures made ahead (critters, swaying plants, steam) are now cut from bitmaps decoded in the background; the bitmaps are closed when nothing has
//   been cut for five seconds.
var ZDEC = { b: {}, w: {}, page: function (p) { if (ZDEC.b[p]) return Promise.resolve(); if (ZDEC.w[p]) return ZDEC.w[p]; var im = typeof ZScn !== 'undefined' && ZScn.img && ZScn.img[p]; if (!im || typeof ZWP === 'undefined' || !ZWP.bmp || typeof createImageBitmap !== 'function') return Promise.resolve();
    return (ZDEC.w[p] = ZWP.bmp(im).then(function (b) { ZDEC.b[p] = b; delete ZDEC.w[p]; ZDEC.later(); }, function () { delete ZDEC.w[p]; })); },
  cut: function (f) { var I = ZScn.img, keep = {}; Object.keys(ZDEC.b).forEach(function (p) { if (I[p]) { keep[p] = I[p]; I[p] = ZDEC.b[p]; } }); try { f(); } finally { Object.keys(keep).forEach(function (p) { I[p] = keep[p]; }); ZDEC.later(); } },
  later: function () { clearTimeout(ZDEC.t); ZDEC.t = setTimeout(function () { Object.keys(ZDEC.b).forEach(function (p) { try { ZDEC.b[p].close(); } catch (e) {} }); ZDEC.b = {}; }, 5000); } };
