// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzO-mine177.js — round 177e: THE FIRST FJORD MINE — Greyhollow and the Gilded Adit (Kris, Lab "Mine": the plan picked Dec 21).
// ║  The chain for Gildenmark (the other three realms follow, each with its own puzzles):
// ║   T1  Mira's first tray from beach silver cracked in the hearth test — she asks where the old metal came from; Hallvard's ledger names
// ║       Greyhollow (a chart for your pack). (Coral no longer sells Sea-silver: that was the last of the old stock.)
// ║   T2  The harbor's longboat goes straight there: Thornwood Isle is now GREYHOLLOW FJORD — a strip of land under the mountain wall:
// ║       the jetty, turf huts, a cold forge, the waterfall, Ulla's cairn, the ore heap, the switchback track and the old ore lift.
// ║   T3  The ore lift: load its counterweight to match the bucket, ride up to the ledge and the mine's mouth.
// ║   T4  The Gilded Adit (the old castle's floors, dug out: cave walls, rails, carts, lamps, timbering, veins).
// ║   T5  Beat the warden; turn the old winch together to break Ulla Stonehand's chain (she teaches the castle's skill — Sprint).
// ║   T6  Fire and strike: Ulla sets the fire, you quench and strike on the beat — three loads of ore.
// ║   T7  The lift and the longboat home, Ulla with you.
// ║   T8  The Smeltery by the river at the edge of town (painted ruin → working): build and light the charcoal clamp, then keep the furnace
// ║       in its glow band with the bellows — the ingot of Sea-silver (the tray's metal).
// ║   T9  The first tray: Ulla and Mira make it together (a scene); afterwards Mira alone, as before.
// ║   T10 Once per mine: nothing more to do there.
// ║  ps.mine = {1: {s: step 0–8, loads, pure}}.  Switch: ZMINE.on (?mine=0 turns it off).  Realms 2–4: ZMINE.LIVE (later rounds).
// ═══════════════════════════════════════════════════════════════════════
var ZMINE = { on: !/[?&]mine=0/.test((typeof location !== 'undefined' && location.search) || ''), LIVE: [1],
  R: { 1: { castle: 'q1_b', fjord: 'Greyhollow Fjord', mine: 'The Gilded Adit', bm: 'Ulla Stonehand', pic: 'bm_ulla', held: 'bm_ulla_held', ore: 'ore_silver', metal: 'sea_silver' },
       2: { castle: 'q2_c', fjord: 'Mistfall Fjord', mine: 'The Drowned Drift', bm: 'Ivar Deepwater', pic: 'bm_ivar', held: 'bm_ivar_held', ore: 'ore_iron', metal: 'bog_iron' },
       3: { castle: 'q3_b', fjord: 'Ironwall Fjord', mine: 'The Iron Gallery', bm: 'Torvald Deepfell', pic: 'bm_torvald', held: 'bm_torvald_held', ore: 'ore_bronze', metal: 'fire_bronze' },
       4: { castle: 'q4_b', fjord: 'Ashmouth Fjord', mine: 'The Ember Rails', bm: 'Sigrun Emberhand', pic: 'bm_sigrun', held: 'bm_sigrun_held', ore: 'ore_steel', metal: 'rime_steel' } },
  DECOR: ['mn_rail', 'mn_rail_turn', 'mn_cart', 'mn_cart_full', 'mn_lamp_on', 'mn_lamp_off', 'mn_timber', 'mn_vein_silver', 'mn_rubble', 'mn_lamp_on', 'mn_timber', 'mn_rail'],
  ws: function () { try { return game.scene.getScene('World'); } catch (e) { return null; } },
  st: function (ps, q) { ps.mine = ps.mine || {}; return ps.mine[q] || (ps.mine[q] = { s: 0 }); },
  qOf: function (C) { if (!ZMINE.on || !C) return 0; for (var q in ZMINE.R) if (ZMINE.R[q].castle === C.key && ZMINE.LIVE.indexOf(+q) >= 0) return +q; return 0; },
  Z: function () { return typeof _scn === 'function' ? _scn() : (typeof ZScn !== 'undefined' ? ZScn : null); },
  has: function (ps, id) { return (ps.inventory || []).indexOf(id) >= 0; },
  take: function (ps, id) { var i = (ps.inventory || []).indexOf(id); if (i >= 0) ps.inventory.splice(i, 1); return i >= 0; },
  say: function (who, lines, pic, done) { var i = 0, nx = function () { if (i >= lines.length) { if (done) done(); return; } var t = lines[i++];
      if (typeof ZDLG !== 'undefined' && ZDLG.on) ZDLG.say(who, t, { id: pic, icon: '⛏', done: nx }); else { if (typeof showNotif === 'function') showNotif('⛏ ' + who + ': "' + t + '"', '#ffe9a8'); setTimeout(nx, 0); } }; nx(); },
  save: function (why) { try { if (typeof ZSAVE !== 'undefined' && ZSAVE.auto) ZSAVE.auto(why || 'the mine'); } catch (e) {} },
  // ── a small DOM game box ──
  box: function (title, html) { var o = document.getElementById('zmine'); if (o) o.remove(); o = document.createElement('div'); o.id = 'zmine';
    o.innerHTML = '<div class="zm-p"><div class="zm-t">' + title + '</div>' + html + '</div>'; document.body.appendChild(o); return o; },
  close: function () { var o = document.getElementById('zmine'); if (o) o.remove(); if (ZMINE._k) { document.removeEventListener('keydown', ZMINE._k, true); ZMINE._k = null; } if (ZMINE._iv) { clearInterval(ZMINE._iv); ZMINE._iv = null; } },
  keys: function (f) { ZMINE._k = function (e) { if (!document.getElementById('zmine')) return; e.preventDefault(); e.stopPropagation(); f(e); }; document.addEventListener('keydown', ZMINE._k, true); },
  // T3 · the ore lift: the bucket holds a load; put stones in the counterweight until the beam is level
  lift: function (q, done, back) { var W = 3 + Math.floor(Math.random() * 4), n = 0;
    var o = ZMINE.box('The old ore lift', '<p class="zm-x">The bucket at the top still holds old ore — the beam leans its way. Load the counterweight with stones until the beam lies level, then ride up.</p><div class="zm-beam"><i></i></div><div class="zm-row"><button data-a="-">− a stone</button><b class="zm-n">0 stones</b><button data-a="+">+ a stone</button></div><div class="zm-row"><button data-a="go" class="zm-go">Ride up</button><button data-a="x">Not now</button></div><small>← → stones · Enter to ride · Esc</small>');
    var draw = function () { var d = Math.max(-1, Math.min(1, (n - W) / 4)); o.querySelector('.zm-beam i').style.transform = 'rotate(' + (d * 14) + 'deg)'; o.querySelector('.zm-n').textContent = n + ' stone' + (n === 1 ? '' : 's'); o.querySelector('.zm-go').classList.toggle('ok', n === W); };
    var act = function (a) { if (a === '+') n = Math.min(9, n + 1); else if (a === '-') n = Math.max(0, n - 1); else if (a === 'x') { ZMINE.close(); if (back) back(); return; }
      else if (a === 'go') { if (n !== W) { var p = o.querySelector('.zm-x'); p.textContent = n < W ? 'The bucket is heavier — the lift would drop it. More stones.' : 'Too many stones — the bucket would fly up. Fewer.'; return; } ZMINE.close(); done(); return; } draw(); };
    o.addEventListener('click', function (e) { var b = e.target.closest('[data-a]'); if (b) act(b.dataset.a); });
    ZMINE.keys(function (e) { if (e.key === 'ArrowRight' || e.key === '+') act('+'); else if (e.key === 'ArrowLeft' || e.key === '-') act('-'); else if (e.key === 'Enter') act('go'); else if (e.key === 'Escape') act('x'); }); draw(); return o; },
  // T6 · fire and strike: a mark runs across the face; strike (Space / the button) while it is in the hot band — four strikes a load, three loads
  strike: function (q, done) { var R = ZMINE.R[q], load = 0, hits = 0, miss = 0, x = 0, dir = 1, sp = 1.15;
    var o = ZMINE.box('Fire and strike', '<p class="zm-x">' + R.bm.split(' ')[0] + ' sets the fire against the face; when it glows, quench and strike. Strike while the mark is in the gold band.</p><div class="zm-bar"><b></b><i></i></div><div class="zm-row"><button data-a="s" class="zm-go ok">Strike (Space)</button></div><div class="zm-st"></div>');
    var band = [0.42, 0.62], put = function () { o.querySelector('.zm-st').textContent = 'Load ' + Math.min(3, load + 1) + ' of 3 · strikes ' + hits + ' / 4'; o.querySelector('.zm-bar b').style.left = (band[0] * 100) + '%'; o.querySelector('.zm-bar b').style.width = ((band[1] - band[0]) * 100) + '%'; };
    var hit = function () { var ok = x >= band[0] && x <= band[1]; if (ok) { hits++; if (typeof ZSFX !== 'undefined') try { ZSFX.play('hit'); } catch (e) {} } else miss++;
      o.querySelector('.zm-x').textContent = ok ? 'Crack! The rock gives.' : 'Too soon or too late — the rock only rings.';
      if (hits >= 4) { load++; hits = 0; band = [0.3 + Math.random() * 0.35, 0]; band[1] = band[0] + 0.2; sp += 0.12; if (load >= 3) { ZMINE.close(); done(miss); return; } o.querySelector('.zm-x').textContent = 'A load of ore in the cart! ' + R.bm.split(' ')[0] + ' sets the next fire.'; } put(); };
    var lt = Date.now(); ZMINE._iv = setInterval(function () { var dt = Math.min(0.1, (Date.now() - lt) / 1000); lt = Date.now(); x += dir * sp * dt; if (x > 1) { x = 1; dir = -1; } if (x < 0) { x = 0; dir = 1; } var i = o.querySelector('.zm-bar i'); if (i) i.style.left = (x * 100) + '%'; }, 16);
    o.addEventListener('click', function (e) { if (e.target.closest('[data-a]')) hit(); }); ZMINE.keys(function (e) { if (e.key === ' ' || e.key === 'Enter') hit(); }); put(); return o; },
  // T8 · the Smeltery: the charcoal clamp (B), then the bellows (A): keep the heat in the glow band for six seconds in all
  smelt: function (q, done, back) { var R = ZMINE.R[q], stage = 0, heat = 0.25, inBand = 0, out = 0, pump = 0;
    var o = ZMINE.box('The Smeltery', '<p class="zm-x">First the charcoal: stack the wood and turf into a clamp, then light it (press Space five times).</p><div class="zm-heat"><b></b><i></i></div><div class="zm-row"><button data-a="s" class="zm-go ok">Space</button><button data-a="x">Not now</button></div><div class="zm-st"></div>');
    var heatBox = o.querySelector('.zm-heat'); heatBox.style.display = 'none'; var B = [0.55, 0.78];
    var put = function () { o.querySelector('.zm-st').textContent = stage === 0 ? 'The clamp: ' + pump + ' / 5' : 'In the glow band: ' + inBand.toFixed(1) + ' s of 6' + (out > 0.5 ? ' · too hot ' + out.toFixed(1) + ' s' : ''); };
    var press = function () { if (stage === 0) { pump++; if (pump >= 5) { stage = 1; heatBox.style.display = ''; o.querySelector('.zm-x').textContent = 'The clamp smoulders into charcoal; into the furnace with it and the ore. Now the bellows: each press blows the fire hotter — keep the heat in the gold band.'; } put(); return; } heat = Math.min(1, heat + 0.07); };
    o.addEventListener('click', function (e) { var b = e.target.closest('[data-a]'); if (!b) return; if (b.dataset.a === 'x') { ZMINE.close(); if (back) back(); } else press(); });
    ZMINE.keys(function (e) { if (e.key === ' ' || e.key === 'Enter') press(); else if (e.key === 'Escape') { ZMINE.close(); if (back) back(); } });
    var lt = Date.now(); ZMINE._iv = setInterval(function () { var dt = Math.min(0.1, (Date.now() - lt) / 1000); lt = Date.now(); if (stage !== 1) return; heat = Math.max(0, heat - 0.28 * dt); var ok = heat >= B[0] && heat <= B[1]; if (ok) inBand += dt; else if (heat > B[1]) out += dt;
      var i = o.querySelector('.zm-heat i'), b = o.querySelector('.zm-heat b'); if (i) i.style.width = (heat * 100) + '%'; if (b) { b.style.left = (B[0] * 100) + '%'; b.style.width = ((B[1] - B[0]) * 100) + '%'; } put();
      if (inBand >= 6) { ZMINE.close(); done(out < 1.5); } }, 16); put(); return o; },
  // ── the fjord: Thornwood Isle dressed as Greyhollow ──
  dress: function (sc, q) { var Z = ZMINE.Z(); if (!Z || !Z.image) return; var at = function (a, dx, dy) { var P = _islAt(a); return { x: (P.x + dx) * TILE + TILE / 2, y: (P.y + dy) * TILE + TILE }; };
    var put = function (id, p, mult) { try { var im = Z.image(sc, id, p.x, p.y, mult || 1, WR_DEPTH(p.y)); if (im) (sc._zmineIm = sc._zmineIm || []).push(im); return im; } catch (e) { return null; } };
    var A = ISL_ANCH; put('fj_jetty', at(A.dock, 3, 1)); put('fj_shore', at(A.dock, -6, 0)); put('fj_hut_a', at(A.village, -9, -4)); put('fj_hut_b', at(A.village, 9, -3)); put('fj_forge', at(A.village, 12, 3));
    put('fj_cairn', at(A.waystone, -3, 1)); put('fj_fall', at(A.adv, -9, -5), 1.4); put('fj_cliff', at(A.adv, 8, -5), 1.4); put('fj_lift', at(A.adv, 4, 2)); put('fj_ore_pile', at(A.adv, 7, 3)); put('fj_track', at(A.adv, -5, 4)); },
  // ── the Smeltery in the village: a free patch of land by water at the edge of town ──
  spot: function (ws) { if (ZMINE._spot) return ZMINE._spot; var wd = ws.wd; if (!wd || !wd.tiles) return null; var land = {}; [T.GRASS, T.GRASS2, T.DIRT, T.FLOWER, T.DRY_GRASS, T.GRAVEL].forEach(function (t) { land[t] = 1; });
    var wet = function (t) { return t === T.SHALLOW_WATER || t === T.DEEP_WATER || t === T.REED || t === T.LILY; }, B = wd.buildings || [], best = null;
    for (var r = VILLAGE_RADIUS - 6; r <= VILLAGE_RADIUS + 6 && !best; r += 2) for (var a = 0; a < 72 && !best; a++) { var an = a / 72 * Math.PI * 2, cx = Math.round(CENTER_X + Math.cos(an) * r), cy = Math.round(CENTER_Y + Math.sin(an) * r), ok = true, nearWet = false;
      for (var y = cy - 3; y <= cy + 1 && ok; y++) for (var x = cx - 3; x <= cx + 3; x++) { var row = wd.tiles[y]; if (!row || !land[row[x]]) { ok = false; break; } }
      if (!ok) continue; for (var y2 = cy - 5; y2 <= cy + 4; y2++) for (var x2 = cx - 6; x2 <= cx + 6; x2++) { var r2 = wd.tiles[y2]; if (r2 && wet(r2[x2])) nearWet = true; }
      if (!nearWet) continue; if (B.some(function (b) { var bx = b.worldX / TILE, by = b.worldY / TILE; return cx + 4 > bx - 2 && cx - 4 < bx + b.w + 2 && cy + 2 > by - 2 && cy - 4 < by + b.h + 3; })) continue;
      best = { x: cx, y: cy }; }
    if (!best) best = { x: CENTER_X + VILLAGE_RADIUS - 4, y: CENTER_Y + 6 }; ZMINE._spot = best; return best; },
  smeltery: function (ws) { var ps = ws.playerState; if (!ps || !ZMINE.on) return; var S = ZMINE.st(ps, 1), Z = ZMINE.Z(); if (!Z || !Z.image || !Z.has('vb_smelt')) return;
    var want = S.s >= 6 ? (ws._zmSmelting ? 'vb_smelt_lit' : 'vb_smelt') : 'vb_smelt_ruin'; if (ws._zmSm && ws._zmSm.active && ws._zmSm._zid === want) return;
    try { if (ws._zmSm) ws._zmSm.destroy(); } catch (e) {} var P = ZMINE.spot(ws); if (!P) return; var x = (P.x + 0.5) * TILE, fy = (P.y + 1) * TILE;
    var im = Z.image(ws, want, x, fy, 1.15, WR_DEPTH(fy)); if (im) { im._zid = want; ws._zmSm = im; ws._zmSmAt = { x: x, y: fy + TILE * 0.6 }; } },
  near: function (ws) { var D = ws._zmSmAt; if (!D || !ws.player) return false; return Math.hypot(ws.player.x - D.x, ws.player.y - D.y) < TILE * 2.4; },
  // ── T1: Mira's cracked tray ──
  hear: function (ws) { var ps = ws.playerState, S = ZMINE.st(ps, 1); if (S.s >= 1) return false; S.s = 2; ps.inventory = ps.inventory || []; if (!ZMINE.has(ps, 'chart')) ps.inventory.push('chart');
    ZMINE.say('Mira', ['Look at this — my first tray from beach silver. It cracked clean through in the hearth test.', 'The old trays were made from mountain silver, from the fjord mines — before the walls. Hallvard\'s ledger still lists the shipments: "Greyhollow, under the Thornwood shore."',
      'Take Hallvard\'s old chart. The harbor\'s longboat knows the way — the isle they call Thornwood is Greyhollow\'s landing now. Find the Bergmaster, if anyone is left.'], 'npc_mira', function () { ZMINE.save('the fjord mines'); });
    return true; }
};
// ── the items ──
(function () { if (typeof ITEMS === 'undefined') return; var add = function (id, name, icon, desc) { if (!ITEMS[id]) ITEMS[id] = { name: name, icon: icon, slot: 'key', sell: 0, buy: 0, desc: desc }; };
  add('ore_silver', 'Silver ore', '🪨', 'Three loads of silver ore from the Gilded Adit. The Smeltery by the river turns it into Sea-silver.');
  add('ore_iron', 'Iron ore', '🪨', 'Iron ore from the Drowned Drift.'); add('ore_bronze', 'Copper and tin ore', '🪨', 'Ore from the Iron Gallery.'); add('ore_steel', 'Rime-iron ore', '🪨', 'Ore from the Ember Rails.');
  add('charcoal', 'Charcoal', '⚫', 'From the charcoal clamp. The furnace needs it.'); add('pick', 'Bergmaster\'s pick', '⛏', 'Ulla\'s spare pick.'); add('minelamp', 'Mine lamp', '🏮', 'A brass lamp for the galleries.');
  add('ore_sack', 'Sack of ore', '💰', 'Ore for the Smeltery.'); add('bergseal', 'The Bergmaster\'s seal', '🔱', 'The seal of the four Bergmasters.'); add('chart', 'Hallvard\'s mine chart', '🗺', 'The old shipping chart of the four fjord mines. Greyhollow: "under the Thornwood shore".');
  // Coral no longer sells the metal of a realm whose mine is open: "that was the last of the old stock"
  setTimeout(function () { if (!ZMINE.on || typeof HARBOR_ISLANDS === 'undefined' || typeof ZMIRA === 'undefined') return; ZMINE.LIVE.forEach(function (q) { var I = HARBOR_ISLANDS[q], m = ZMIRA.METAL[q]; if (I && I.shopItems) { var k = I.shopItems.indexOf(m); if (k >= 0) I.shopItems.splice(k, 1); } if (ITEMS[m]) ITEMS[m].tomeHint = 'Smelted at the Smeltery from ' + ZMINE.R[q].mine + '\'s ore'; }); }, 60);
})();
// ── the fjord and the mine ──
setTimeout(function () { if (!ZMINE.on) return;
  if (typeof _islName === 'function') { var n0 = _islName; _islName = function (key) { var q = +key[0], C = typeof CASTLE_ISLANDS !== 'undefined' && CASTLE_ISLANDS['q' + q + '_' + key[1]]; if (C && ZMINE.qOf(C)) return ZMINE.R[q].fjord; return n0.apply(this, arguments); }; }
  if (typeof _castleIslandData === 'function') { var cd0 = _castleIslandData; _castleIslandData = function (C, base) { var r = cd0.apply(this, arguments), q = ZMINE.qOf(C); if (q) r = Object.assign({}, r, { name: ZMINE.R[q].fjord, questText: 'Find the old ore lift at the foot of the mountain, ride up to ' + ZMINE.R[q].mine + ', and free the Bergmaster held there.' }); return r; }; }
  if (typeof _wsCastleId === 'function') { var c0 = _wsCastleId; _wsCastleId = function (C) { var q = ZMINE.qOf(CASTLE_ISLANDS[C && C.castle] || C); if (q) return 'fj_mouth'; return c0.apply(this, arguments); }; }
  if (typeof CastleRun !== 'undefined') {
    var s0 = CastleRun.site; CastleRun.site = function (key) { var s = s0.apply(this, arguments), q = ZMINE.qOf(CASTLE_ISLANDS[key]); if (q) { s.name = ZMINE.R[q].mine; s.mine = q; } return s; };
    var p0 = CastleRun.placeTeacher; CastleRun.placeTeacher = function (scene, C) { var r = p0.apply(this, arguments), q = ZMINE.qOf(C); if (q && scene._captive) { try { var R = ZMINE.R[q], cap = scene._captive, Z = ZMINE.Z();
        cap.lbl.setText('⛓ ' + R.bm); cap.C.n = R.bm; cap.C.freed = R.bm + ' is free! Open the portal chest — she will teach you ' + ((ITEMS[C.skill] || {}).name || 'her skill') + '.';
        if (Z && Z.has && Z.has(R.held)) { if (cap.spr) cap.spr.setVisible(false); var t = Z.texture(scene, R.held, 46); if (t) { var im = scene.add.image(0, 16, t.key).setOrigin(0.5, 1); cap.cont.addAt(im, 1); cap.held = im; } }
        if (Z && Z.has && Z.has('mn_winch')) { var tw = Z.texture(scene, 'mn_winch', 34); if (tw) cap.cont.add(scene.add.image(24, 16, tw.key).setOrigin(0.5, 1)); } } catch (e) {} } return r; };
    var k0 = CastleRun.claim; CastleRun.claim = function (scene) { var C = scene._castle, q = ZMINE.qOf(C), ps = scene.worldScene && scene.worldScene.playerState, me = this, args = arguments;
      if (!q || !ps) return k0.apply(me, args); var S = ZMINE.st(ps, q), R = ZMINE.R[q]; if (S.s >= 5) return k0.apply(me, args);
      S.s = 4; ZMINE.save('the Bergmaster freed');
      try { var cap = scene._captive, Z = ZMINE.Z(); if (cap && cap.held && Z && Z.has(R.pic)) { var t = Z.texture(scene, R.pic, 46); if (t) cap.held.setTexture(t.key); } if (cap && cap.bars) cap.bars.setVisible(false); } catch (e) {}
      ZMINE.say(R.bm, ['The chain — on the old winch! Turn it with me… heave… HEAVE!', 'Free. Sixteen years in the dark of my own mine, and you walk in with a sword and a smile. I am ' + R.bm + ', Bergmaster of Greyhollow.',
        'The lamps are lighting themselves — the mountain knows me. Now: the vein. I set the fire, you quench and strike. Three loads, and we sail.'], R.pic, function () {
        ZMINE.strike(q, function (miss) { S.s = 5; S.loads = 3; ps.inventory = ps.inventory || []; if (!ZMINE.has(ps, R.ore)) ps.inventory.push(R.ore);
          ZMINE.say(R.bm, [miss <= 3 ? 'Clean strikes. You have done this before — or you were born to it.' : 'The rock argued, but we won. Three loads!', 'Down the lift, onto your longboat — I am coming with you. The old Smeltery by your river has waited long enough.'], R.pic, function () { S.home = 1; k0.apply(me, args); }); }); }); };
  }
  if (typeof IslandScene !== 'undefined') { var I = IslandScene.prototype, ic = I.create, ie = I._enterSite;
    I.create = function () { var r = ic.apply(this, arguments); try { var q = ZMINE.qOf(this.castle); if (q) { this._zmine = q; ZMINE.dress(this, q); } } catch (e) { console.warn('mine dress', e); } return r; };
    I._enterSite = function (site) { var q = this._zmine, me = this, args = arguments; if (!q) return ie.apply(me, args); var ps = this.playerState, S = ZMINE.st(ps, q); if (S.s >= 3) return ie.apply(me, args);
      try { me.scene.pause(); } catch (e) {} ZMINE.lift(q, function () { S.s = Math.max(S.s, 3); ZMINE.save('the ore lift'); try { me.scene.resume(); } catch (e) {} if (typeof showNotif === 'function') showNotif('⛏ The lift creaks up the cliff to the ledge — the mine\'s mouth.', '#ffe9a8'); ie.apply(me, args); }, function () { try { me.scene.resume(); } catch (e) {} }); }; }
  if (typeof DungeonScene !== 'undefined') { var D = DungeonScene.prototype, di = D.init, dc = D.create;
    D.init = function (data) { try { if (data && data.site && data.site.mine) data.theme = 'cave_dungeon'; } catch (e) {} return di.apply(this, arguments); };
    D.create = function () { var r = dc.apply(this, arguments); try { if (this._site && this._site.mine) ZMINE.decor(this); } catch (e) { console.warn('mine decor', e); } return r; }; }
  // back home: Ulla comes too; the Smeltery wakes; the village shows it
  if (typeof WorldScene !== 'undefined') { var Wp = WorldScene.prototype, wu = Wp.update;
    Wp.update = function () { var r = wu.apply(this, arguments); try { if (this.sys.settings.key === 'World' && ZMINE.on) ZMINE.tick(this); } catch (e) { if (!ZMINE._err) { ZMINE._err = 1; console.warn('mine', e); } } return r; }; }
  if (typeof ZMIRA !== 'undefined') { var t0 = ZMIRA.talk; ZMIRA.talk = function (ws) { var ps = ws.playerState; if (ZMINE.on && ps && ZMINE.st(ps, 1).s < 1 && !ZMINE.has(ps, ZMIRA.METAL[1]) && !((ps.traysMade || {})[1])) { ZMINE.hear(ws); return; } return t0.apply(this, arguments); };
    var m0 = ZMIRA.make; ZMIRA.make = function (ws, q) { var ps = ws.playerState, me = this, args = arguments, S = ps && ZMINE.st(ps, q); if (ZMINE.on && S && S.s >= 7 && S.s < 8 && ZMINE.LIVE.indexOf(q) >= 0) { S.s = 8; var R = ZMINE.R[q];
        ZMINE.say(R.bm, ['Mira! Look at this ingot — the first pour of Greyhollow silver in sixteen years.', 'Hold the mould steady, Mira — I will pour, you hammer. Mountain silver needs both.'], R.pic, function () { ZMINE.say('Mira', ['It rings like a bell. This one will hold against any hearth.'], 'npc_mira', function () { m0.apply(me, args); }); }); return; }
      return m0.apply(me, args); }; }
}, 0);
ZMINE.decor = function (sc) { var Z = ZMINE.Z(); if (!Z || !Z.image || !sc.dtiles) return; var rng = new PRNG(4177 + sc.floor * 31), L = [], n = 0;
  for (var y = 2; y < DH - 2; y++) for (var x = 2; x < DW - 2; x++) if (sc.dtiles[y][x] === DNG.FLOOR && sc.dtiles[y - 1][x] !== DNG.FLOOR && (!sc._labReach || sc._labReach[y * DW + x])) L.push({ x: x, y: y });
  for (var i = 0; i < Math.min(14, L.length) && n < 14; i++) { var p = L[Math.floor(rng.next() * L.length)], id = ZMINE.DECOR[Math.floor(rng.next() * ZMINE.DECOR.length)];
    if (Math.hypot(p.x * TILE - sc.px, p.y * TILE - sc.py) < TILE * 3) continue; try { var fy = (p.y + 1) * TILE; if (Z.image(sc, id, p.x * TILE + TILE / 2, fy - 4, 0.6, sc._yDepth ? sc._yDepth(fy) : 5)) n++; } catch (e) {} } sc._zmDecor = n; };
ZMINE.tick = function (ws) { var ps = ws.playerState; if (!ps) return; var S = ZMINE.st(ps, 1);
  if (S.home === 1 && S.s === 5) { S.s = 6; S.home = 2; ZMINE.save('Ulla is home'); setTimeout(function () { ZMINE.say(ZMINE.R[1].bm, ['So this is your village. And there — by the river — the old Smeltery. Roof\'s gone, wheel\'s stuck… give me a night.', 'Bring the ore to the Smeltery when you are ready. We will need a charcoal clamp and a strong pair of arms on the bellows.'], ZMINE.R[1].pic); }, 1200); }
  if (!ws._zmT || Date.now() - ws._zmT > 1500) { ws._zmT = Date.now(); ZMINE.smeltery(ws); }
  if (!ZMINE.near(ws)) { if (ws._interactPrompt && ws._interactPrompt._zsp === 'smelt') { ws._interactPrompt.destroy(); ws._interactPrompt = null; } return; }
  var D = ws._zmSmAt, t = S.s >= 6 ? (ZMINE.has(ps, ZMINE.R[1].ore) ? '[Tab] Smelt the ore' : '[Tab] The Smeltery') : 'The old Smeltery (ruined)';
  if (!ws._interactPrompt || ws._interactPrompt._zsp !== 'smelt') { if (ws._interactPrompt) ws._interactPrompt.destroy(); ws._interactPrompt = domText(ws, D.x, D.y - 120, t, { fontSize: '10px', color: '#ffd890', fontFamily: 'Segoe UI', stroke: '#000', strokeThickness: 3, align: 'center' }).setOrigin(.5, 1).setDepth(20); ws._interactPrompt._zsp = 'smelt'; }
  if (ws.keys && ws.keys.TAB && Phaser.Input.Keyboard.JustDown(ws.keys.TAB)) ZMINE.use(ws); };
ZMINE.use = function (ws) { var ps = ws.playerState, S = ZMINE.st(ps, 1), R = ZMINE.R[1];
  if (S.s < 6) { showNotif('⛏ The old Smeltery: a cold furnace, a stuck water wheel, a roof open to the sky. It needs a Bergmaster.', '#ffd890'); return; }
  if (!ZMINE.has(ps, R.ore)) { showNotif('⛏ ' + R.bm + ': "' + (S.s >= 7 ? 'The furnace is banked. Bring ore when the mountain gives more."' : 'Bring the ore, and we will fire her up."'), '#ffd890'); return; }
  try { ws.scene.pause(); } catch (e) {} ws._zmSmelting = true; ZMINE.smeltery(ws);
  ZMINE.smelt(1, function (pure) { try { ws.scene.resume(); } catch (e) {} ws._zmSmelting = false; ZMINE.take(ps, R.ore); ps.inventory.push(R.metal); S.s = 7; S.pure = pure ? 1 : 0; ZMINE.smeltery(ws); if (ws._emitUI) ws._emitUI(); ZMINE.save('the first ingot');
    ZMINE.say(R.bm, [pure ? 'Look at that pour — not a speck of slag. Pure Greyhollow silver.' : 'A little slag, but it will cast. Sea-silver, they called it on the coast.', 'Take it to your Mira. A tray of mountain silver will not crack.'], R.pic); }, function () { try { ws.scene.resume(); } catch (e) {} ws._zmSmelting = false; ZMINE.smeltery(ws); }); };
(function () { if (typeof document === 'undefined') return; var st = document.createElement('style');
  st.textContent = '#zmine{position:fixed;inset:0;z-index:2100;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;font-family:"Segoe UI",sans-serif}#zmine .zm-p{width:min(480px,94vw);background:#121820;border:2px solid #c8a050;border-radius:16px;padding:18px;color:#e8e4d8;box-shadow:0 10px 40px #000}' +
    '#zmine .zm-t{font:600 21px Georgia,serif;color:#ffe9a8;margin-bottom:6px}#zmine .zm-x{font-size:13.5px;line-height:1.45;min-height:40px}#zmine .zm-row{display:flex;gap:10px;align-items:center;justify-content:center;margin:10px 0}#zmine button{background:#2a2f3a;color:#fff;border:1px solid #556;border-radius:9px;padding:8px 14px;font-size:14px;cursor:pointer}#zmine button.zm-go.ok{background:#2a5a3a;border-color:#9fe8a0}#zmine small{color:#889}#zmine .zm-st{text-align:center;color:#c8b8ff;font-size:13px}' +
    '#zmine .zm-beam{height:70px;display:flex;align-items:center;justify-content:center}#zmine .zm-beam i{display:block;width:80%;height:10px;background:linear-gradient(#a07040,#6a4520);border-radius:5px;transition:transform .25s}' +
    '#zmine .zm-bar,#zmine .zm-heat{position:relative;height:26px;border-radius:13px;background:#222833;border:1px solid #445;overflow:hidden;margin:10px 0}#zmine .zm-bar b,#zmine .zm-heat b{position:absolute;top:0;bottom:0;background:rgba(255,200,80,.35);border-left:2px solid #ffd25a;border-right:2px solid #ffd25a}#zmine .zm-bar i{position:absolute;top:2px;bottom:2px;width:6px;margin-left:-3px;background:#fff;border-radius:3px;box-shadow:0 0 8px #fff}#zmine .zm-heat i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,#802010,#ff7020,#ffd060);opacity:.85}';
  document.head.appendChild(st); if (typeof PAUSE_OVERLAYS !== 'undefined' && PAUSE_OVERLAYS.indexOf('zmine') < 0) PAUSE_OVERLAYS.push('zmine'); })();
// ── the sandbox (Kris: "add in a place in the sandbox for me to go directly to the current mine to test it out"): Spirit saga → Ⅹ The fjord mines ──
ZMINE.sb = function (what) { if (typeof SBSAGA === 'undefined') return; SBSAGA.go(function (ws, ps) { try { if (game.scene.isActive('Island') || game.scene.isSleeping('Island') || game.scene.isPaused('Island')) { game.scene.stop('Island'); if (game.scene.isSleeping('World')) game.scene.wake('World'); document.getElementById('hud').style.display = ''; } if (game.scene.isPaused('World') && !(typeof _anyModalOpen === 'function' && _anyModalOpen())) game.scene.resume('World'); } catch (e) {} var S = ZMINE.st(ps, 1), R = ZMINE.R[1]; ps.castlesDone = ps.castlesDone || []; if (ps.castlesDone.indexOf('q1_c') < 0) ps.castlesDone.push('q1_c'); ps.inventory = ps.inventory || [];
    var sail = function (then) { ws._sailTo('1b', 'dock'); var n = 0, iv = setInterval(function () { var I = game.scene.getScene('Island'); if (game.scene.isActive('Island') && I && I.player && I._zmine) { clearInterval(iv); if (then) then(I); } else if (++n > 60) clearInterval(iv); }, 250); };
    if (what === 'mira') { S.s = 0; var D = ZMIRA.door(); if (D) SBSAGA.tp(ws, D.x, D.y + TILE * 1.2); showNotif('⚙ Mira\'s workshop is open — [Tab] at the door and talk to her: her cracked tray starts the mine.', '#ffd890'); return; }
    if (what === 'fjord') { S.s = Math.max(S.s, 2); if (!ZMINE.has(ps, 'chart')) ps.inventory.push('chart'); S.s = Math.min(S.s, 2); sail(function () { showNotif('⛏ Greyhollow Fjord — the ore lift is at the foot of the mountain, north of the landing.', '#ffe9a8'); }); return; }
    if (what === 'adit') { S.s = 3; sail(function (I) { setTimeout(function () { I._enterSite(I.wd.sites[0]); }, 500); }); return; }
    if (what === 'ulla') { S.s = 3; sail(function (I) { setTimeout(function () { var s = I.wd.sites[0], mf = s.floors || 2; I._saveFog && I._saveFog(); I.scene.sleep('Island'); ZD177._through = true; try { I.scene.launch('Dungeon', { site: s, floor: mf - 1, maxFloors: mf, worldScene: I.worldScene, returnScene: 'Island', theme: 'tower' }); } finally { ZD177._through = false; }
        document.getElementById('hud').style.display = 'none'; document.getElementById('dungeon-hud').style.display = 'block'; showNotif('⛓ The deep hall: beat the warden, then free Ulla.', '#ffe9a8'); }, 500); }); return; }
    if (what === 'smelt') { S.s = 6; S.home = 2; if (!ZMINE.has(ps, R.ore)) ps.inventory.push(R.ore); ZMINE.smeltery(ws); setTimeout(function () { var P = ws._zmSmAt; if (P) SBSAGA.tp(ws, P.x, P.y + 24); showNotif('⛏ Three loads of silver ore in your pack — [Tab] at the Smeltery.', '#ffd890'); if (ws._emitUI) ws._emitUI(); }, 400); return; }
    if (what === 'tray') { S.s = 7; if (!ZMINE.has(ps, R.metal)) ps.inventory.push(R.metal); if (!ZMINE.has(ps, ZMIRA.GEM[1])) ps.inventory.push(ZMIRA.GEM[1]); ps.gold = Math.max(ps.gold || 0, ZMIRA.COST + 50); if (ps.traysMade) delete ps.traysMade[1]; var i = ps.inventory.indexOf('hearth_tray_1'); if (i >= 0) ps.inventory.splice(i, 1);
      var D2 = ZMIRA.door(); if (D2) SBSAGA.tp(ws, D2.x, D2.y + TILE * 1.2); showNotif('⚙ Sea-silver and the Grovesoul in your pack — [Tab] into the workshop and ask Mira for the Ember tray: Ulla comes too.', '#ffd890'); if (ws._emitUI) ws._emitUI(); } }); };
setTimeout(function () { if (typeof SBSAGA === 'undefined' || !SBSAGA.ARCS) return; var a0 = SBSAGA.ARCS; SBSAGA.ARCS = function () { var A = a0.apply(this, arguments); if (!ZMINE.on) return A;
    var B = function (t, f, tip) { return { t: t, f: f, tip: tip }; }, T = function (t, what, r) { return { t: t, todo: [what, r] }; };
    A.push({ n: 'Ⅹ', name: 'The fjord mines', col: '#e8c890', sub: 'Greyhollow and the Gilded Adit (Gildenmark) — the other three mines come next', rows: [
      { l: '⛏ Greyhollow', b: [B('Mira', function () { ZMINE.sb('mira'); }, 'T1 · from the start: Mira\'s workshop open — talk to her (her cracked tray, Hallvard\'s chart)'), B('Fjord', function () { ZMINE.sb('fjord'); }, 'T2 · sail to Greyhollow Fjord (the landing; the lift not yet ridden)'),
        B('Adit', function () { ZMINE.sb('adit'); }, 'T4 · the lift ridden: straight into the Gilded Adit, floor 1'), B('Ulla', function () { ZMINE.sb('ulla'); }, 'T5 · the deep hall: the warden and Ulla in her chain (then fire and strike)')] },
      { l: '🔥 Home', b: [B('Smeltery', function () { ZMINE.sb('smelt'); }, 'T8 · home with Ulla and three loads of ore: to the Smeltery (clamp, bellows)'), B('Tray', function () { ZMINE.sb('tray'); }, 'T9 · the ingot and the gem in hand: to Mira — the first tray, with Ulla')] },
      { l: '🏔 The others', b: [T('Mistfall', 'Mistfall Fjord (Fernheim)', 'round 178+'), T('Ironwall', 'Ironwall Fjord (Cragland)', 'round 178+'), T('Ashmouth', 'Ashmouth Fjord (Cinderheim)', 'round 178+')] }] });
    return A; }; }, 0);
