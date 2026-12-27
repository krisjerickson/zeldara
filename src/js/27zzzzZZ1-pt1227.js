// Deep play-test run 6 (Dec 27). ?pt1227=0 switches all of it off.
//   L-P8 / L-v22 (R-285): "the ground never paints" at realms 2–4 (bridge_2, site_tower_2_54, Rimehall, the Ringmere; Kris's PC: 15 s to a painted
//   screen in realms 3 and 4). It was not the painter: the first time you arrive in a realm Runa's welcome ("Welcome to Fernheim! …") opens, a box
//   pauses the World, and a paused World does not run _updateChunks — so the ground behind the words stayed blank or blocky for as long as the box
//   was open. Now the painter goes on while a box holds the World (or an isle): the same _updateChunks, at most every third game step, and only while
//   a chunk on screen is still missing. Nothing else in the World moves.
var ZPT1227 = { on: !(typeof location !== 'undefined' && /[?&]pt1227=0/.test(location.search)), n: 0, painted: 0,
  missing: function (s) { try { var W = s._wr; if (!W) return false; return s._wrNeeded().some(function (n) { return n.vis && !W.chunks.has(n.key); }); } catch (e) { return false; } },
  step: function () { if (!ZPT1227.on || (++ZPT1227.n % 3)) return;
    ['World', 'Island'].forEach(function (k) { var s = game.scene.getScene(k); if (!s || !s._wr || !s.player || !game.scene.isPaused(k)) return;      /* asleep (inside a site or a building) is not paused */
      if (!ZPT1227.missing(s)) return; try { s._updateChunks(false); ZPT1227.painted++; } catch (e) { if (!ZPT1227._err) { ZPT1227._err = 1; console.warn('pt1227 paint', e); } } }); } };
if (typeof window !== 'undefined' && typeof document !== 'undefined' && typeof ZWP_IN_WORKER === 'undefined') window.addEventListener('load', function () { try { if (typeof game !== 'undefined' && game.events) game.events.on('step', ZPT1227.step); } catch (e) {} });
//   L-P15 / L-v23 (L-B5, L12): the World keeps its painted ground while you are inside a site or on an isle — every chunk on screen, the ring round it
//   and up to 14 parked ones, each up to 4 MB of ground + 4 of moving water + 4 of lava mask + its pieces. Run 6 measured 250–340 MB of it asleep
//   under a boss floor. A second and a half into a site or an isle (never a room: you are out again in a moment) the parked ones go; walking
//   back over them they are painted again in the workers, as any new ground is. And at most 8 are kept parked while you walk.
var ZMEM1227 = { on: ZPT1227.on, PARK: 8, freed: 0,
  drop: function (ws) { var W = ws && ws._wr; if (!W || !W.parked || !W.parked.size) return 0; var n = 0; W.parked.forEach(function (c, k) { try { ws._wrUnmount(c); } catch (e) {} n++; }); W.parked.clear(); ZMEM1227.freed += n; return n; },
  asleep: function () { try { var ws = game.scene.getScene('World'); if (ws && game.scene.isSleeping('World') && (game.scene.isActive('Dungeon') || game.scene.isPaused('Dungeon') || game.scene.isActive('Island') || game.scene.isPaused('Island'))) ZMEM1227.drop(ws); } catch (e) {} } };
if (ZMEM1227.on && typeof WR_PARK !== 'undefined') WR_PARK = Math.min(WR_PARK, ZMEM1227.PARK);
setTimeout(function () { if (!ZMEM1227.on || typeof WorldScene === 'undefined' || typeof ZWP_IN_WORKER !== 'undefined') return; var P = WorldScene.prototype, c0 = P.create;
  P.create = function () { var r = c0.apply(this, arguments); try { if (this.sys.settings.key === 'World') this.events.on('sleep', function () { setTimeout(ZMEM1227.asleep, 1500); }); } catch (e) {} return r; }; }, 0);
//   Small things on screen (found in run 6's playthroughs):
//   R-287  the side card (Runa's "what this realm holds", the lessons) sits under the little map; on a 1280 × 720 screen the map is in the bottom
//          corner and the card ran off the bottom edge, its list unreadable. When it does not fit under the map it goes above it.
//   R-288  the "Day 2 · Yule" chip lay over the season's name on the little map during a festival: the festival's chip gets its own line.
//   R-289  the quest banner ("The Adventurers' Guild …") and the place banner opened in the same spot: the quest banner waits under it.
//   R-271  the boss card lay under the hotbar and the [Tab] prompt: it is drawn over them while it shows (a second and a half).
//   R-292  a card's icon (Runa's map, the lesson's sword) was stretched into a strip of ten little icons off the icon sheet.
//   R-275  a boss's next arena set you down inside the arch of its stairs, hidden: you arrive beside it, on open floor.
//   R-278  "Sealed Exit" under a boss's name plate: the label steps aside while the boss stands within five tiles of it.
//   R-290  the castles' and forges' door ("How hard, this time?") had a bare dark box where every other door has its realm's painting.
(function () { if (!ZPT1227.on || typeof document === 'undefined' || typeof ZWP_IN_WORKER !== 'undefined') return;
  var st = document.createElement('style'); st.textContent = '#zday.fest{right:auto;left:6px;top:27px}#boss-card{z-index:320}body:has(#boss-card.on) #action-bar,body:has(#boss-card.on) #action-icon-bar,body:has(#boss-card.on) #ctrl-hint{opacity:0;transition:opacity .3s}#zq-banner.z1227{top:calc(14% + 78px)}#zd177 .zd-p{background-size:cover;background-position:center}.zc-h .zemo{flex:0 0 auto!important}';
  (document.head || document.documentElement).appendChild(st);
  setTimeout(function () {
    if (typeof ZCARD !== 'undefined' && ZCARD.show) { var s0 = ZCARD.show; ZCARD.show = function () { var d = s0.apply(this, arguments); try { var c = ZCARD.cur, m = document.getElementById('minimap-hud'); if (c && !c.classList.contains('zc-verse')) { var H = window.innerHeight, h = c.offsetHeight, t = c.getBoundingClientRect().top - (c.offsetTop - (parseFloat(c.style.top) || 0)), r = m && m.style.display !== 'none' ? m.getBoundingClientRect() : null, top = parseFloat(c.style.top) || 0;
          if (top + h > H - 8) { var up = r && r.height ? r.top - h - 8 : H - h - 8; c.style.top = Math.max(8, Math.round(up)) + 'px'; } } } catch (e) {} return d; }; }
    if (typeof ZJOUR !== 'undefined' && ZJOUR.banner) { var b0 = ZJOUR.banner; ZJOUR.banner = function () { var r = b0.apply(this, arguments); try { var z = document.getElementById('zone-banner'), q = document.getElementById('zq-banner'); if (q) q.classList.toggle('z1227', !!(z && z.classList.contains('on'))); } catch (e) {} return r; }; }
    if (typeof ZD177 !== 'undefined' && ZD177.ask) { var a0 = ZD177.ask; ZD177.ask = function (W) { var o = a0.apply(this, arguments); try { var q = 0, m = /q?([1-4])_/.exec(String(W.k || '').replace(/^isl_castle_/, '')); if (m) q = +m[1]; if (!q && /^volcano|^forge/i.test(String(W.k || ''))) q = 4; var u = q && typeof ZCUT !== 'undefined' && ZCUT.painted && ZCUT.painted('gs_back_' + q), p = o && o.querySelector && o.querySelector('.zd-p'); if (u && p) p.style.backgroundImage = 'linear-gradient(rgba(8,10,16,.55),rgba(8,10,16,.85)),url(' + u + ')'; } catch (e) {} return o; }; }
    if (typeof DungeonScene !== 'undefined') { var u0 = DungeonScene.prototype.update; DungeonScene.prototype.update = function () { var r = u0.apply(this, arguments); try { var L = this._portalLbl; if (L && L.scene && (this._z1227 = (this._z1227 || 0) + 1) % 12 === 0) { var b = this._bossDefeated ? null : (this.monsters || []).find(function (m) { return m.isBoss && !m.dead && Math.abs(m.x - L.x) < TILE * 5 && Math.abs(m.y - L.y) < TILE * 5; }); L.setVisible(!b); } } catch (e) {} return r; }; }
    if (typeof DungeonScene !== 'undefined' && DungeonScene.prototype._buildLabFloor) { var f0 = DungeonScene.prototype._buildLabFloor; DungeonScene.prototype._buildLabFloor = function () { var r = f0.apply(this, arguments); try { ZPT1227.beside(this); } catch (e) { console.warn('pt1227 beside', e); } return r; }; }
  }, 0);
  /* the arch is about two and a half tiles wide and stands at the arena's foot: two or three tiles to a side, level with it or a step up */
  ZPT1227.beside = function (sc) { var st = sc.stairsUpTile, P = sc._spawnPt, t = sc.dtiles; if (!st || !P || !t || sc._arriveAt === 'exit') return; var dx = Math.abs(P.x - (st.x * TILE + TILE / 2)), dy = P.y - (st.y * TILE + TILE / 2);
    if (dx >= TILE * 1.6 || dy > TILE * 0.75) return;      /* already clear of it, or in front of it */
    var ok = function (x, y) { return t[y] && t[y][x] === DNG.FLOOR && t[y - 1] && t[y - 1][x] !== undefined; }, C = [[2, 0], [-2, 0], [3, 0], [-3, 0], [2, -1], [-2, -1], [3, -1], [-3, -1], [2, -2], [-2, -2], [3, -2], [-3, -2], [4, -1], [-4, -1], [4, -2], [-4, -2]];
    for (var i = 0; i < C.length; i++) { var x = st.x + C[i][0], y = st.y + C[i][1]; if (!ok(x, y)) continue; var px = x * TILE + TILE / 2, py = y * TILE + TILE / 2; if (sc._canGoD && !sc._canGoD(px, py)) continue; sc._spawnPt = { x: px, y: py }; sc._beside1227 = [x, y]; return; } };
})();
//   L-P3 (second half; L-v24): the first swaying plant and the first moving critter on screen cut a strip of frames from a scenery page the browser had
//   not decoded yet: ZWE.animTex 344–385 ms in one frame of the village walk. As with the critters' still pictures (pt1226), their pages are decoded
//   off the main thread when the World starts, then one strip is cut every second frame.
setTimeout(function () { if (!ZPT1227.on || typeof WorldScene === 'undefined' || typeof ZWE === 'undefined' || !ZWE.animTex || typeof ZWP_IN_WORKER !== 'undefined') return;
  var P = WorldScene.prototype, c0 = P.create;
  P.create = function () { var r = c0.apply(this, arguments), sc = this;
    try { if (typeof ZScn === 'undefined' || !ZScn.META || (sc.wd && sc.wd.islKey)) return r; var I = ZScn.META.items || {}, B = {};
      Object.keys(ZWE.ANIM || {}).forEach(function (k) { B[ZWE.ANIM[k]] = 1; }); Object.keys(ZWE.CRITANIM || {}).forEach(function (k) { B[ZWE.CRITANIM[k]] = 1; }); if (typeof ZCRIT !== 'undefined' && ZCRIT.SMOOTH) Object.keys(ZCRIT.SMOOTH).forEach(function (k) { if (typeof ZCRIT.SMOOTH[k] === 'string') B[ZCRIT.SMOOTH[k]] = 1; });
      var L = Object.keys(B).filter(function (b) { return ZWE.frames(b) > 1; }), pages = {}; L.forEach(function (b) { for (var i = 1; i <= ZWE.frames(b); i++) { var e = I[b + '_' + i]; if (e && e[0] !== undefined) pages[e[0]] = 1; } });
      var D = Object.keys(pages).map(function (p) { var im = ZScn.img && ZScn.img[p]; return im && im.decode ? im.decode().catch(function () {}) : null; }).filter(Boolean), n = 0;
      ZPT1227.animQ = L; var go = function () { if (!sc.sys || !sc.sys.isActive() || !L.length) { sc.events.off('update', go); return; } if (++n % 2) return; try { ZWE.animTex(sc, L.shift()); } catch (e) {} };
      Promise.all(D).then(function () { if (sc.sys) sc.events.on('update', go); });
    } catch (e) {} return r; }; }, 0);
