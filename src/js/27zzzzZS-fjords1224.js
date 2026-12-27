// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZS-fjords1224.js — Dec 24: THE OTHER THREE FJORDS (Kris: "lets also build the additional fjords for the other realms now that
// ║ i've play tested the first fjord enough").
// ║ Greyhollow (27zzzzO, 27zzzzZ5, 27zzzzT) stays as Kris tested it. Mistfall, Ironwall and Ashmouth go live with the same chain, each
// ║ with its own puzzles — the round-177 Lab ideas Greyhollow did not use, one realm each:
// ║               T1 how you hear        T5 freeing the Bergmaster        T6 mining                    T8 smelting
// ║   Mistfall    the Bog Isle trader's  pump the sump dry (his lock is   knock for the hollow veins   the bellows (the clamp is built)
// ║   (Ivar)      last bar, rusted       under the water)                 (T4 idea b)
// ║   Ironwall    Hallvard's ledger      prop the roof before the beams   sort ore from waste          pour at the right color
// ║   (Torvald)                          fall (timbering, T4 idea c)
// ║   Ashmouth    Garrick's ingot mark   fire-set the rockfall together   the cart switches (T4 a)      white heat: a hotter, narrower band
// ║   (Sigrun)
// ║ T2 the harbor's longboat (the castle isle is the fjord) · T3 the lift (no game, Kris) · T4 the mine's floors, with the realm's own
// ║ pieces (its vein; pumps and the wheel at Mistfall; timbering at Ironwall; fire-setting at Ashmouth) · T7 lift and longboat home ·
// ║ T9 the tray with the Bergmaster and Mira. When all four are home: "The four masters" (27zzzzZB) and the seal of the four hammers.
// ║ Paintings asked (r1224, waves 180): each fjord's landing in its realm's look and the six new games' pieces; until they come the
// ║ Greyhollow pieces stand in, tinted. Switch: ?fjords1224=0 (only Greyhollow, as before).
// ═══════════════════════════════════════════════════════════════════════
var ZFJ = { on: !/[?&]fjords1224=0/.test((typeof location !== 'undefined' && location.search) || ''),
  F: { 2: { he: 'he', his: 'his', tint: 0xcfe2ea, vein: 'mn_vein_iron', fam: 'fjm', t5: 'pump', t6: 'knock', t8: 'bellows', band: [0.50, 0.74], decay: 0.28,
            order: ['mn_cart_full', 'mn_rail', 'mn_pump', 'mn_lamp_on', 'mn_wheel', 'mn_vein_iron', 'mn_timber', 'mn_rail_turn', 'mn_pump', 'mn_cart', 'mn_lamp_off', 'mn_vein_iron'] },
       3: { he: 'he', his: 'his', tint: 0xe6eaf0, vein: 'mn_vein_bronze', fam: 'fji', t5: 'prop', t6: 'sort', t8: 'pour',
            order: ['mn_timber', 'mn_cart_full', 'mn_rail', 'mn_timber', 'mn_vein_bronze', 'mn_lamp_on', 'mn_rubble', 'mn_timber', 'mn_rail_turn', 'mn_vein_bronze', 'mn_cart', 'mn_lamp_on'] },
       4: { he: 'she', his: 'her', tint: 0xffd6c0, vein: 'mn_vein_steel', fam: 'fja', t5: 'rockfall', t6: 'switch', t8: 'bellows', band: [0.72, 0.88], decay: 0.34,
            order: ['mn_rail', 'mn_cart_full', 'mn_fireset', 'mn_rail_turn', 'mn_lamp_on', 'mn_vein_steel', 'mn_rail', 'mn_fireset', 'mn_cart', 'mn_rubble', 'mn_vein_steel', 'mn_rail'] } },
  /* what each one says */
  L: {
    2: { hear: ['The Bog Isle trader\'s last bar of bog-iron came in today — rust right through. It would never hold in a forge\'s hearth.',
                'The good iron came out of a fjord mine, like the old silver. Hallvard\'s chart marks it: Mistfall, in Fernheim — the Abbey Isle shore is its landing now.',
                'Take the longboat from Fernheim\'s harbor. If the Bergmaster is still alive, he will know the drift.'],
         t5: ['Up here! My chain runs down into the sump, and the lock is under the water. Work the old pump — steady, left and right — and I will reach it.'],
         free: ['Free! I am Ivar Deepwater, Bergmaster of Mistfall. They chained me where the water rises every night. I have not been dry in years.',
                'Now the iron. Knock on the walls with me — where the rock rings hollow, the vein runs behind it. Three good veins, and we sail.'],
         mined: ['Three veins of good iron. Down the lift and into your longboat — your village\'s Smeltery will taste Fernheim iron again.'],
         home: ['So this is your village — and that is the Smeltery wheel I heard about. Iron wants a steady bellows. Bring the ore when you are ready.'],
         smelt: 'Iron needs a steady fire, not a wild one. Keep the heat in the band.',
         ingot: ['Bog-iron, they called it on the coast. This is Mistfall iron, and it will never rust through.', 'Take it to your Mira.'],
         tray: ['Mira! The first pour of Fernheim iron in years. Hold it in the tongs — I will quench, you shape.'], mira: ['Heavy and true. This tray will drink the Cinder Forge\'s heat and never warp.'] },
    3: { hear: ['Hallvard came by with his old ledger. Every bronze shipment before the walls was stamped with one name: Ironwall, in Cragland.',
                'The Anvil Isle landing is Ironwall Fjord now. Fire-bronze from a trader cracks in the hearth — but bronze from the mountain rings.',
                'Take the longboat from Cragland\'s harbor and find the Bergmaster of the Iron Gallery.'],
         t5: ['Listen — the roof! It has groaned ever since the warden fell. Prop the beams before they drop, then we deal with this chain.'],
         free: ['I am Torvald Deepfell, Bergmaster of Ironwall. The Iron Gallery was the deepest mine in Runeheim. It still is.',
                'Copper and tin: the green-streaked stone and the bright gray. Ore to the cart, waste to the tip. Quick now.'],
         mined: ['Three carts of good stone. Bronze wants both metals — we will mix them in your Smeltery.'],
         home: ['A good village, and a working Smeltery. Bring the ore — I will show you how to pour bronze.'],
         smelt: 'Watch the melt\'s color. Too dark and it will not run; white and it burns. Pour when it glows straw-gold.',
         ingot: ['Fire-bronze, pure as a bell. Strike it and listen.', 'Take it to your Mira.'],
         tray: ['Mira! Cragland bronze, cast in your own village. Let it ring.'], mira: ['It sings. The Clinker Forge can roar all it likes.'] },
    4: { hear: ['Garrick found a bar of rime-steel in his scrap, with a mark stamped in it: a flame over a pick. That is Ashmouth\'s mark, in Cinderheim.',
                'The Obsidian Isle landing hides the fjord. The trader\'s steel is old and brittle — the Bergmaster\'s would not be.',
                'Take the longboat from Cinderheim\'s harbor. Mind the heat on the rails.'],
         t5: ['The warden brought the roof down on my chain. Fire-set the rockfall with me — I light, you strike.'],
         free: ['Sigrun Emberhand, Bergmaster of Ashmouth. Fire is an old friend — it kept me warm all these years.',
                'The Ember Rails still run. I will load the carts; you throw the switches — glowing ore to the lift, slag to the tip.'],
         mined: ['Three carts of rime-iron. Strange ore — it comes out of the fire mountain cold as frost.'],
         home: ['Your Smeltery has a good wheel. Rime-iron melts only at white heat — we will need every breath of those bellows.'],
         smelt: 'White heat — higher than you think, and hold it there.',
         ingot: ['Rime-steel. It frosts the mold even as it cools.', 'Take it to your Mira.'],
         tray: ['Mira! The last of the four metals. Rime-steel, from the fire mountain itself.'], mira: ['Cold to the touch, even out of the fire. It is perfect for the Ash Forge.'] } },
  ps: function () { var ws = ZMINE.ws(); return ws && ws.playerState; },
  pic: function (id) { try { return typeof ZHUD !== 'undefined' && ZHUD.pic ? ZHUD.pic(id) : null; } catch (e) { return null; } },
  img: function (id, w, alt) { var u = ZFJ.pic(id); return u ? '<img src="' + u + '" alt="" style="width:' + w + 'px;height:auto;display:block;margin:0 auto">' : (alt || ''); },
  sfx: function (n) { try { if (typeof ZSFX !== 'undefined') ZSFX.play(n || 'hit'); } catch (e) {} },
  /* the clock all the games share (stopped by ZMINE.close) */
  loop: function (f) { var lt = Date.now(); ZMINE._iv = setInterval(function () { var dt = Math.min(0.1, (Date.now() - lt) / 1000); lt = Date.now(); f(dt); }, 16); },
  // ── T5 · Mistfall: pump the sump dry — left and right in turn lowers the water; stop and it rises ──
  pump: function (q, done) { var w = 1, last = '', o = ZMINE.box('The old pump', '<p class="zm-x">Ivar\'s lock is under the sump water. Work the pump handle left and right, in turn — the water falls. Stop, and it rises again.</p>' + ZFJ.img('mg_pump_handle', 110, '') +
      '<div class="zm-heat zf-water"><b style="display:none"></b><i style="background:linear-gradient(90deg,#103a5a,#2a7ab0,#7ad0f0)"></i></div><div class="zm-row"><button data-a="L">◀ Left</button><button data-a="R">Right ▶</button></div><div class="zm-st"></div><small>← → in turn (or the two buttons)</small>');
    var put = function () { var i = o.querySelector('.zf-water i'); if (i) i.style.width = (w * 100) + '%'; o.querySelector('.zm-st').textContent = 'The water: ' + Math.round(w * 100) + ' %'; };
    var act = function (k) { if (k === last) return; last = k; w = Math.max(0, w - 0.05); ZFJ.sfx('step'); if (w <= 0) { ZMINE.close(); done(); return; } put(); };
    o.addEventListener('click', function (e) { var b = e.target.closest('[data-a]'); if (b) act(b.dataset.a); });
    ZMINE.keys(function (e) { if (e.key === 'ArrowLeft' || e.key === 'a') act('L'); else if (e.key === 'ArrowRight' || e.key === 'd') act('R'); });
    ZFJ.loop(function (dt) { w = Math.min(1, w + 0.055 * dt); put(); }); put(); return o; },
  // ── T6 · Mistfall: knock for the hollow veins — each knock tells how near a vein is; three veins ──
  knock: function (q, done) { var C = 6, Rr = 4, cur = 0, found = 0, veins = [], knocks = 0, seen = {};
    var pick = function () { veins = []; seen = {}; while (veins.length < 3) { var v = Math.floor(Math.random() * C * Rr); if (veins.indexOf(v) < 0) veins.push(v); } };
    var cells = ''; for (var i = 0; i < C * Rr; i++) cells += '<button class="zf-k" data-k="' + i + '"></button>';
    var o = ZMINE.box('Knock for the veins', '<p class="zm-x">Knock on the rock. Where it rings hollow, the iron runs behind it — and the nearer you are, the brighter it rings.</p><div class="zf-grid">' + cells + '</div><div class="zm-st"></div><small>Click a stone · or ← ↑ → ↓ and Space</small>');
    var rock = ZFJ.pic('mg_knock_rock') || ZFJ.pic('mg_rock_0'), hol = ZFJ.pic('mg_knock_hollow') || ZFJ.pic(ZFJ.F[q].vein);
    var B = o.querySelectorAll('.zf-k'); [].forEach.call(B, function (b) { if (rock) b.style.backgroundImage = 'url(' + rock + ')'; });
    var put = function () { [].forEach.call(B, function (b, i) { b.classList.toggle('cur', i === cur); }); o.querySelector('.zm-st').textContent = 'Veins found: ' + found + ' / 3 · knocks ' + knocks; };
    var dist = function (i) { var x = i % C, y = Math.floor(i / C), d = 99; veins.forEach(function (v) { if (seen[v]) return; d = Math.min(d, Math.abs(v % C - x) + Math.abs(Math.floor(v / C) - y)); }); return d; };
    var hit = function (i) { if (seen[i]) return; knocks++; var b = B[i], d = dist(i);
      if (veins.indexOf(i) >= 0) { seen[i] = 1; found++; b.classList.add('vein'); if (hol) b.style.backgroundImage = 'url(' + hol + ')'; ZFJ.sfx('hit'); o.querySelector('.zm-x').textContent = 'Hollow! Ivar drives his wedge in — the iron is there.';
        if (found >= 3) { put(); setTimeout(function () { ZMINE.close(); done(knocks); }, 500); return; } }
      else { b.classList.add(d <= 1 ? 'k1' : d === 2 ? 'k2' : 'k3'); b.dataset.d = d <= 1 ? 'rings' : d === 2 ? 'hums' : 'dull';
        o.querySelector('.zm-x').textContent = d <= 1 ? 'It rings bright — a vein is right beside this stone.' : d === 2 ? 'A hum in the rock — a vein is close.' : 'Dull. Nothing behind this one.'; }
      if (knocks >= 30 && found < 3) { knocks = 0; var keep = veins.filter(function (v) { return seen[v]; }); while (keep.length < 3) { var v2 = Math.floor(Math.random() * C * Rr); if (keep.indexOf(v2) < 0) keep.push(v2); } veins = keep; o.querySelector('.zm-x').textContent = 'The water shifts the stones — Ivar listens again. Knock once more.'; [].forEach.call(B, function (bb, j) { if (seen[j]) return; bb.className = 'zf-k'; bb.dataset.d = ''; if (rock) bb.style.backgroundImage = 'url(' + rock + ')'; }); }
      put(); };
    o.addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (b) { cur = +b.dataset.k; hit(cur); } });
    ZMINE.keys(function (e) { var x = cur % C, y = Math.floor(cur / C); if (e.key === 'ArrowLeft') x = Math.max(0, x - 1); else if (e.key === 'ArrowRight') x = Math.min(C - 1, x + 1); else if (e.key === 'ArrowUp') y = Math.max(0, y - 1); else if (e.key === 'ArrowDown') y = Math.min(Rr - 1, y + 1); else if (e.key === ' ' || e.key === 'Enter') { hit(cur); return; } cur = y * C + x; put(); });
    pick(); put(); return o; },
  // ── T5 · Ironwall: prop the roof — a beam cracks; prop it (its number or a click) before it falls; eight props ──
  prop: function (q, done) { var N = 5, props = 0, falls = 0, crk = {}, next = 0.8, beams = '';
    for (var i = 0; i < N; i++) beams += '<button class="zf-b" data-b="' + i + '"><span>' + (i + 1) + '</span></button>';
    var o = ZMINE.box('Prop the roof', '<p class="zm-x">When a beam cracks, set a prop under it before it falls — press its number, or click it.</p><div class="zf-beams">' + beams + '</div><div class="zm-st"></div><small>1 – 5 · or click</small>');
    var Bs = o.querySelectorAll('.zf-b'), bp = ZFJ.pic('mg_beam') || ZFJ.pic('mn_timber'), bc = ZFJ.pic('mg_beam_crack'), pp = ZFJ.pic('mg_prop');
    var look = function (i) { var b = Bs[i], c = crk[i] !== undefined; b.classList.toggle('crk', c); var u = c && bc ? bc : bp; if (u) b.style.backgroundImage = 'url(' + u + ')' + (b._prop && pp ? ',url(' + pp + ')' : ''); };
    var put = function () { o.querySelector('.zm-st').textContent = 'Props set: ' + props + ' / 8' + (falls ? ' · stones fallen ' + falls : ''); for (var i = 0; i < N; i++) look(i); };
    var set = function (i) { if (crk[i] === undefined) return; delete crk[i]; props++; Bs[i]._prop = 1; ZFJ.sfx('hit'); o.querySelector('.zm-x').textContent = 'Thunk — the prop holds.'; if (props >= 8) { put(); ZMINE.close(); done(falls); return; } put(); };
    o.addEventListener('click', function (e) { var b = e.target.closest('[data-b]'); if (b) set(+b.dataset.b); });
    ZMINE.keys(function (e) { var k = +e.key; if (k >= 1 && k <= N) set(k - 1); });
    ZFJ.loop(function (dt) { next -= dt; var sp = 1.7 - props * 0.08; for (var j in crk) { crk[j] -= dt; if (crk[j] <= 0) { delete crk[j]; falls++; o.querySelector('.zm-x').textContent = 'Crack — dust and stones! Torvald pulls you clear. Watch the next one.'; } }
      if (next <= 0) { next = 1.05 - props * 0.05; var free = []; for (var i = 0; i < N; i++) if (crk[i] === undefined) free.push(i); if (free.length) crk[free[Math.floor(Math.random() * free.length)]] = sp; } put(); }); put(); return o; },
  // ── T6 · Ironwall: sort ore from waste — ← to the tip, → to the cart; six good stones a load, three loads ──
  sort: function (q, done) { var load = 0, good = 0, miss = 0, cur = null, t = 0, ore = ZFJ.pic('mn_vein_bronze'), waste = ZFJ.pic('mn_rubble');
    var o = ZMINE.box('Ore or waste?', '<p class="zm-x">Green-streaked and bright gray: ore, to the cart (→). Plain rock: waste, to the tip (←).</p><div class="zf-stone"></div><div class="zm-bar zf-t"><i style="left:0"></i></div><div class="zm-row"><button data-a="L">◀ Tip</button><button data-a="R">Cart ▶</button></div><div class="zm-st"></div>');
    var newStone = function () { cur = Math.random() < 0.55 ? 'ore' : 'waste'; t = 1.9 - load * 0.25; var u = cur === 'ore' ? ore : waste;
      o.querySelector('.zf-stone').innerHTML = u ? '<img src="' + u + '" alt="">' : '<b>' + (cur === 'ore' ? '🟩 streaked stone' : '🪨 plain rock') + '</b>'; };
    var put = function () { o.querySelector('.zm-st').textContent = 'Load ' + Math.min(3, load + 1) + ' of 3 · good stones ' + good + ' / 6'; };
    var send = function (side) { if (!cur) return; var ok = (side === 'R') === (cur === 'ore');
      if (ok && cur === 'ore') { good++; ZFJ.sfx('hit'); o.querySelector('.zm-x').textContent = 'Ore in the cart.'; } else if (ok) o.querySelector('.zm-x').textContent = 'Waste to the tip.'; else { miss++; if (side === 'R' && good > 0) good--; o.querySelector('.zm-x').textContent = side === 'R' ? 'Waste in the cart — Torvald tips it out.' : 'Good ore on the tip! Torvald fishes it back.'; }
      if (good >= 6) { load++; good = 0; if (load >= 3) { ZMINE.close(); done(miss); return; } o.querySelector('.zm-x').textContent = 'A full cart! Torvald wheels it to the lift.'; } newStone(); put(); };
    o.addEventListener('click', function (e) { var b = e.target.closest('[data-a]'); if (b) send(b.dataset.a); });
    ZMINE.keys(function (e) { if (e.key === 'ArrowLeft' || e.key === 'a') send('L'); else if (e.key === 'ArrowRight' || e.key === 'd') send('R'); });
    ZFJ.loop(function (dt) { t -= dt; var i = o.querySelector('.zf-t i'); if (i) i.style.left = Math.max(0, Math.min(100, (1 - t / (1.9 - load * 0.25)) * 100)) + '%'; if (t <= 0) { if (cur === 'ore') { miss++; o.querySelector('.zm-x').textContent = 'Too slow — that one rolled off the chute.'; } newStone(); put(); } });
    newStone(); put(); return o; },
  // ── T5 · Ashmouth: fire-set the rockfall — one load of fire and strike (four strikes) ──
  rockfall: function (q, done) { var hits = 0, miss = 0, x = 0, dir = 1, sp = 1.25, band = [0.44, 0.64];
    var o = ZMINE.box('Fire and strike', '<p class="zm-x">Sigrun lights the fire against the rockfall; when it glows, quench and strike. Strike while the mark is in the gold band.</p><div class="zm-bar"><b></b><i></i></div><div class="zm-row"><button data-a="s" class="zm-go ok">Strike (Space)</button></div><div class="zm-st"></div>');
    var put = function () { o.querySelector('.zm-st').textContent = 'The rockfall · strikes ' + hits + ' / 4'; var b = o.querySelector('.zm-bar b'); b.style.left = (band[0] * 100) + '%'; b.style.width = ((band[1] - band[0]) * 100) + '%'; };
    var hit = function () { var ok = x >= band[0] && x <= band[1]; if (ok) { hits++; ZFJ.sfx('hit'); } else miss++; o.querySelector('.zm-x').textContent = ok ? 'Crack! The rockfall shifts.' : 'Too soon or too late — the rock only rings.';
      if (hits >= 4) { put(); ZMINE.close(); done(miss); return; } put(); };
    ZFJ.loop(function (dt) { x += dir * sp * dt; if (x > 1) { x = 1; dir = -1; } if (x < 0) { x = 0; dir = 1; } var i = o.querySelector('.zm-bar i'); if (i) i.style.left = (x * 100) + '%'; });
    o.addEventListener('click', function (e) { if (e.target.closest('[data-a]')) hit(); }); ZMINE.keys(function (e) { if (e.key === ' ' || e.key === 'Enter') hit(); }); put(); return o; },
  // ── T6 · Ashmouth: the cart switches — a cart rolls to the fork; throw the switch (← tip, → lift) before it gets there ──
  switch: function (q, done) { var load = 0, n = 0, miss = 0, x = 0, kind = 'ore', sw = 'R', sp = 0.55, full = ZFJ.pic('mn_cart_full'), empty = ZFJ.pic('mn_cart');
    var o = ZMINE.box('The Ember Rails', '<p class="zm-x">Glowing ore goes up the lift (→); gray slag goes to the tip (←). Throw the switch before the cart reaches the fork.</p>' +
      '<div class="zf-rail"><div class="zf-cart"></div><div class="zf-fork"></div><span class="zf-l">tip</span><span class="zf-r">lift</span></div><div class="zm-row"><button data-a="L">◀ To the tip</button><button data-a="R">To the lift ▶</button></div><div class="zm-st"></div>');
    var cart = o.querySelector('.zf-cart'), fork = o.querySelector('.zf-fork');
    var nextCart = function () { x = 0; kind = Math.random() < 0.6 ? 'ore' : 'slag'; var u = kind === 'ore' ? full : empty; cart.innerHTML = u ? '<img src="' + u + '" alt="">' : (kind === 'ore' ? '🔶' : '⬛'); cart.classList.toggle('ore', kind === 'ore'); };
    var put = function () { fork.textContent = sw === 'R' ? '↗' : '↘'; fork.classList.toggle('l', sw === 'L'); o.querySelector('.zm-st').textContent = 'Load ' + Math.min(3, load + 1) + ' of 3 · ore carts up ' + n + ' / 4'; };
    var setSw = function (s) { sw = s; ZFJ.sfx('click'); put(); };
    o.addEventListener('click', function (e) { var b = e.target.closest('[data-a]'); if (b) setSw(b.dataset.a); });
    ZMINE.keys(function (e) { if (e.key === 'ArrowLeft' || e.key === 'a') setSw('L'); else if (e.key === 'ArrowRight' || e.key === 'd') setSw('R'); });
    ZFJ.loop(function (dt) { x += sp * dt; cart.style.left = (Math.min(1, x) * 72) + '%'; if (x < 1) return;
      var ok = (sw === 'R') === (kind === 'ore'); if (ok && kind === 'ore') { n++; ZFJ.sfx('hit'); o.querySelector('.zm-x').textContent = 'Up the lift it goes!'; } else if (ok) o.querySelector('.zm-x').textContent = 'Slag on the tip.'; else { miss++; o.querySelector('.zm-x').textContent = kind === 'ore' ? 'Good ore on the tip — Sigrun sighs and shovels it back.' : 'Slag in the lift — Sigrun sends it back down.'; }
      if (n >= 4) { load++; n = 0; sp += 0.07; if (load >= 3) { ZMINE.close(); done(miss); return; } o.querySelector('.zm-x').textContent = 'A full load at the top! The next carts are coming.'; } nextCart(); put(); });
    nextCart(); put(); return o; },
  // ── T8 · the bellows alone (the clamp has been built since Greyhollow, or Ulla's way is not needed): keep the heat in the band six seconds ──
  bellows: function (q, done, back) { var F = ZFJ.F[q], heat = 0.25, inBand = 0, out = 0, B = F.band || [0.55, 0.78], lines = ZFJ.L[q];
    var o = ZMINE.box('The Smeltery', '<p class="zm-x">' + lines.smelt + ' Each press of the bellows blows the fire hotter; the fire cools on its own.</p>' + ZFJ.img('mg_bellows', 90, '') + '<div class="zm-heat"><b></b><i></i></div><div class="zm-row"><button data-a="s" class="zm-go ok">Bellows (Space)</button><button data-a="x">Not now</button></div><div class="zm-st"></div>');
    var put = function () { o.querySelector('.zm-st').textContent = 'In the band: ' + inBand.toFixed(1) + ' s of 6' + (out > 0.5 ? ' · too hot ' + out.toFixed(1) + ' s' : ''); };
    var press = function () { heat = Math.min(1, heat + 0.075); };
    o.addEventListener('click', function (e) { var b = e.target.closest('[data-a]'); if (!b) return; if (b.dataset.a === 'x') { ZMINE.close(); if (back) back(); } else press(); });
    ZMINE.keys(function (e) { if (e.key === ' ' || e.key === 'Enter') press(); else if (e.key === 'Escape') { ZMINE.close(); if (back) back(); } });
    ZFJ.loop(function (dt) { heat = Math.max(0, heat - F.decay * dt); var ok = heat >= B[0] && heat <= B[1]; if (ok) inBand += dt; else if (heat > B[1]) out += dt;
      var i = o.querySelector('.zm-heat i'), b = o.querySelector('.zm-heat b'); if (i) i.style.width = (heat * 100) + '%'; if (b) { b.style.left = (B[0] * 100) + '%'; b.style.width = ((B[1] - B[0]) * 100) + '%'; } put();
      if (inBand >= 6) { ZMINE.close(); done(out < 1.5); } }); put(); return o; },
  // ── T8 · Ironwall: pour at the right color — the melt glows darker and brighter; pour three molds at straw-gold ──
  pour: function (q, done, back) { var t = 0, pours = 0, bad = 0, lines = ZFJ.L[q];
    var COL = [[0, '#3a0a06', 'dull red'], [0.3, '#a8200c', 'cherry red'], [0.5, '#f06a14', 'orange'], [0.66, '#ffc040', 'straw-gold'], [0.8, '#fff4c8', 'white'], [1, '#ffffff', 'white']];
    var o = ZMINE.box('Pour the bronze', '<p class="zm-x">' + lines.smelt + '</p><div class="zf-melt">' + (ZFJ.pic('mg_crucible') ? '<img src="' + ZFJ.pic('mg_crucible') + '" alt="">' : '') + '<i></i></div><div class="zf-name"></div><div class="zm-row"><button data-a="s" class="zm-go ok">Pour (Space)</button><button data-a="x">Not now</button></div><div class="zm-st"></div>');
    var col = function (v) { for (var i = 1; i < COL.length; i++) if (v <= COL[i][0]) { var a = COL[i - 1], b = COL[i]; return v - a[0] < b[0] - v ? a : b; } return COL[COL.length - 1]; };
    var heat = function () { return 0.5 - 0.5 * Math.cos(t * 1.9); };
    var put = function () { var c = col(heat()); o.querySelector('.zf-melt i').style.background = 'radial-gradient(circle,' + c[1] + ' 30%,rgba(0,0,0,0) 72%)'; o.querySelector('.zf-name').textContent = c[2]; o.querySelector('.zm-st').textContent = 'Molds poured: ' + pours + ' / 3'; };
    var pour = function () { var h = heat(); if (h >= 0.6 && h <= 0.74) { pours++; ZFJ.sfx('hit'); o.querySelector('.zm-x').textContent = 'A clean pour — it runs like honey.'; if (pours >= 3) { ZMINE.close(); done(bad < 3); return; } }
      else { bad++; o.querySelector('.zm-x').textContent = h < 0.6 ? 'Too cold — it clots at the lip. Wait for straw-gold.' : 'Too hot — it spits and burns. Let it cool to straw-gold.'; } put(); };
    o.addEventListener('click', function (e) { var b = e.target.closest('[data-a]'); if (!b) return; if (b.dataset.a === 'x') { ZMINE.close(); if (back) back(); } else pour(); });
    ZMINE.keys(function (e) { if (e.key === ' ' || e.key === 'Enter') pour(); else if (e.key === 'Escape') { ZMINE.close(); if (back) back(); } });
    ZFJ.loop(function (dt) { t += dt * (1 + pours * 0.15); put(); }); put(); return o; },
  /* the realm whose Bergmaster is home and whose ore is in the pack (the Smeltery's next job), else any one home */
  smeltQ: function (ps) { var L = ZMINE.LIVE, q0 = 0; for (var i = 0; i < L.length; i++) { var q = L[i], S = ZMINE.st(ps, q); if (S.s >= 6) { if (ZMINE.has(ps, ZMINE.R[q].ore)) return q; if (!q0) q0 = q; } } return q0; },
  maxS: function (ps) { var m = 0; ZMINE.LIVE.forEach(function (q) { m = Math.max(m, (ps.mine && ps.mine[q] && ps.mine[q].s) || 0); }); return m; },
  // ── the sandbox: any step of any fjord ──
  sb: function (q, what) { if (q === 1) return ZMINE.sb(what === 'mine' ? 'adit' : what === 'bm' ? 'ulla' : what); if (typeof SBSAGA === 'undefined') return;
    SBSAGA.go(function (ws, ps) { try { if (game.scene.isActive('Island') || game.scene.isSleeping('Island') || game.scene.isPaused('Island')) { game.scene.stop('Island'); if (game.scene.isSleeping('World')) game.scene.wake('World'); document.getElementById('hud').style.display = ''; } if (game.scene.isPaused('World') && !(typeof _anyModalOpen === 'function' && _anyModalOpen())) game.scene.resume('World'); } catch (e) {}
      var S = ZMINE.st(ps, q), R = ZMINE.R[q], key = R.castle.slice(1).replace('_', ''); ps.inventory = ps.inventory || []; ps.unlockedSections = ps.unlockedSections || [1]; for (var k = 1; k <= q; k++) if (ps.unlockedSections.indexOf(k) < 0) ps.unlockedSections.push(k);
      var sail = function (then) { ws._sailTo(key, 'dock'); var n = 0, iv = setInterval(function () { var I = game.scene.getScene('Island'); if (game.scene.isActive('Island') && I && I.player && I._zmine) { clearInterval(iv); if (then) then(I); } else if (++n > 60) clearInterval(iv); }, 250); };
      if (what === 'mira') { S.s = 0; var D = ZMIRA.door(); if (D) SBSAGA.tp(ws, D.x, D.y + TILE * 1.2); showNotif('⚙ ' + R.fjord + ': talk to Mira at her workshop — she has heard of the mine.', '#ffd890'); return; }
      if (what === 'fjord') { S.s = 2; if (!ZMINE.has(ps, 'chart')) ps.inventory.push('chart'); sail(function () { showNotif('⛏ ' + R.fjord + ' — the ore lift is at the foot of the mountain, north of the landing.', '#ffe9a8'); }); return; }
      if (what === 'mine') { S.s = 3; sail(function (I) { setTimeout(function () { I._enterSite(I.wd.sites[0]); }, 500); }); return; }
      if (what === 'bm') { S.s = 3; sail(function (I) { setTimeout(function () { var s = I.wd.sites[0], mf = s.floors || 2; I._saveFog && I._saveFog(); I.scene.sleep('Island'); if (typeof ZD177 !== 'undefined') ZD177._through = true; try { I.scene.launch('Dungeon', { site: s, floor: mf - 1, maxFloors: mf, worldScene: I.worldScene, returnScene: 'Island', theme: 'tower' }); } finally { if (typeof ZD177 !== 'undefined') ZD177._through = false; }
          document.getElementById('hud').style.display = 'none'; document.getElementById('dungeon-hud').style.display = 'block'; showNotif('⛓ The deep hall: beat the warden, then free ' + R.bm.split(' ')[0] + '.', '#ffe9a8'); }, 500); }); return; }
      if (what === 'smelt') { S.s = 6; S.home = 2; if (!ZMINE.has(ps, R.ore)) ps.inventory.push(R.ore); ZMINE.smeltery(ws); setTimeout(function () { var P = ws._zmSmAt; if (P) SBSAGA.tp(ws, P.x, P.y + 24); showNotif('⛏ ' + (ITEMS[R.ore] || {}).name + ' in your pack — [Tab] at the Smeltery.', '#ffd890'); if (ws._emitUI) ws._emitUI(); }, 400); return; }
      if (what === 'tray') { S.s = 7; if (!ZMINE.has(ps, R.metal)) ps.inventory.push(R.metal); if (!ZMINE.has(ps, ZMIRA.GEM[q])) ps.inventory.push(ZMIRA.GEM[q]); ps.gold = Math.max(ps.gold || 0, ZMIRA.COST + 50); if (ps.traysMade) delete ps.traysMade[q]; var j = ps.inventory.indexOf('hearth_tray_' + q); if (j >= 0) ps.inventory.splice(j, 1);
        var D2 = ZMIRA.door(); if (D2) SBSAGA.tp(ws, D2.x, D2.y + TILE * 1.2); showNotif('⚙ The metal and the soul gem in your pack — [Tab] into the workshop and ask Mira for the tray: ' + R.bm.split(' ')[0] + ' comes too.', '#ffd890'); if (ws._emitUI) ws._emitUI(); } }); }
};
(function () { if (!ZFJ.on || typeof ZMINE === 'undefined') return;
  ZMINE.LIVE = [1, 2, 3, 4];      /* before mine177's 60 ms timer reads it: the traders no longer sell the metal of any realm */
  /* each realm's pieces in its mine (27zzzzZ5 lays them) */
  if (typeof ZMN178 !== 'undefined') { ['mn_vein_iron', 'mn_vein_bronze', 'mn_vein_steel'].forEach(function (id) { ZMN178.STAND[id] = [1.6, 1]; }); ZMN178.STAND.mn_pump = [1.6, 1]; ZMN178.STAND.mn_wheel = [2.3, 1]; ZMN178.STAND.mn_fireset = [1.4, 1]; }
  var dc0 = ZMINE.decor; ZMINE.decor = function (sc) { var q = sc && sc._site && sc._site.mine, F = ZFJ.F[q]; if (!F || typeof ZMN178 === 'undefined') return dc0.apply(this, arguments); var o0 = ZMN178.ORDER; ZMN178.ORDER = F.order; try { return dc0.apply(this, arguments); } finally { ZMN178.ORDER = o0; } };
  /* each fjord's landing: its own paintings when they come (fjm_ / fji_ / fja_ ids), the Greyhollow ones tinted until then */
  setTimeout(function () { var dr = ZMINE.dress; ZMINE.dress = function (sc, q) { var F = ZFJ.F[q], Z = ZMINE.Z(); if (!F || !Z || !Z.image) return dr.apply(this, arguments); var i0 = Z.image, own = [];
      Z.image = function (s, id, x, y, m, d, o) { var id2 = /^fj_/.test(id) ? id.replace(/^fj_/, F.fam + '_') : id, mine = id2 !== id && Z.has(id2); var im = i0.call(this, s, mine ? id2 : id, x, y, m, d, o); if (im && !mine && /^fj_/.test(id)) own.push(im); return im; };
      try { return dr.apply(this, arguments); } finally { Z.image = i0; own.forEach(function (im) { try { im.setTint(F.tint); } catch (e) {} }); } }; }, 80);
  /* the door's picture: each mine's own backdrop when painted */
  if (typeof ZMN178 !== 'undefined') { var bk0 = ZMN178.backId; ZMN178.backId = function () { var Z = ZMINE.Z(), q = ZFJ._door; var F = ZFJ.F[q]; if (F && Z && Z.has && Z.has(F.fam + '_back')) return F.fam + '_back'; return bk0.apply(this, arguments); }; }
  if (typeof IslandScene !== 'undefined') { var ie = IslandScene.prototype._enterSite; IslandScene.prototype._enterSite = function () { ZFJ._door = this._zmine || 0; return ie.apply(this, arguments); }; }
})();
setTimeout(function () { if (!ZFJ.on || typeof ZMINE === 'undefined') return;
  // T1 · Mira hears of the next mine once its realm is open
  if (typeof ZMIRA !== 'undefined') { var t0 = ZMIRA.talk; ZMIRA.talk = function (ws) { var ps = ws.playerState; if (ps && ZMINE.on) { var un = ps.unlockedSections || [1];
        for (var q = 2; q <= 4; q++) { var S = ZMINE.st(ps, q); if (un.indexOf(q) < 0 || S.s >= 1 || ZMINE.has(ps, ZMIRA.METAL[q]) || (ps.traysMade || {})[q]) continue;
          if (ZMINE.st(ps, 1).s < 1 && !ZMINE.has(ps, ZMIRA.METAL[1]) && !((ps.traysMade || {})[1])) break;      /* Greyhollow's own first talk comes first */
          S.s = 2; ps.inventory = ps.inventory || []; if (!ZMINE.has(ps, 'chart')) ps.inventory.push('chart'); var qq = q; ZMINE.say('Mira', ZFJ.L[q].hear, 'npc_mira', function () { ZMINE.save(ZMINE.R[qq].fjord); }); return; } }
      return t0.apply(this, arguments); };
    // T9 · the tray, with the Bergmaster
    var m0 = ZMIRA.make; ZMIRA.make = function (ws, q) { var ps = ws.playerState, me = this, args = arguments, S = ps && ZMINE.st(ps, q), L = ZFJ.L[q];
      if (L && ZMINE.on && S && S.s >= 7 && S.s < 8 && (ps.gold || 0) >= ZMIRA.COST && ZMINE.has(ps, ZMIRA.METAL[q]) && ZMINE.has(ps, ZMIRA.GEM[q])) { S.s = 8; var R = ZMINE.R[q];
        ZMINE.say(R.bm, L.tray, R.pic, function () { ZMINE.say('Mira', L.mira, 'npc_mira', function () { m0.apply(me, args); }); }); return; }
      return m0.apply(me, args); }; }
  // T5 · T6 · the Bergmaster freed, the ore mined
  if (typeof CastleRun !== 'undefined') {
    var p0 = CastleRun.placeTeacher; CastleRun.placeTeacher = function (scene, C) { var r = p0.apply(this, arguments), q = ZMINE.qOf(C), F = ZFJ.F[q]; if (F && scene._captive && scene._captive.C) { var R = ZMINE.R[q];
        scene._captive.C.freed = R.bm + ' is free! Open the portal chest — ' + F.he + ' will teach you ' + ((ITEMS[C.skill] || {}).name || F.his + ' skill') + '.'; } return r; };
    var k0 = CastleRun.claim; CastleRun.claim = function (scene) { var C = scene._castle, q = ZMINE.qOf(C), F = ZFJ.F[q], ps = scene.worldScene && scene.worldScene.playerState, me = this, args = arguments;
      if (!F || !ps) return k0.apply(me, args); var S = ZMINE.st(ps, q), R = ZMINE.R[q], L = ZFJ.L[q]; if (S.s >= 5) return k0.apply(me, args);
      S.s = 4; ZMINE.save(R.bm + ' freed');
      var freePic = function () { try { var cap = scene._captive, Z = ZMINE.Z(); if (cap && cap.held && Z && Z.has(R.pic)) { var t = Z.texture(scene, R.pic, 46); if (t) cap.held.setTexture(t.key); } if (cap && cap.bars) cap.bars.setVisible(false); } catch (e) {} };
      ZMINE.say(R.bm, L.t5, R.held, function () { ZFJ[F.t5](q, function () { freePic(); ZFJ.sfx('levelup');
        ZMINE.say(R.bm, L.free, R.pic, function () { ZFJ[F.t6](q, function (miss) { S.s = 5; S.loads = 3; ps.inventory = ps.inventory || []; if (!ZMINE.has(ps, R.ore)) ps.inventory.push(R.ore); if (ps.inventory.indexOf('minelamp') < 0) ps.inventory.push('minelamp');
          ZMINE.say(R.bm, L.mined, R.pic, function () { S.home = 1; k0.apply(me, args); }); }); }); }); }); };
  }
  // T7 · T8 · home, and the Smeltery for every realm
  var ux = ZMINE.use; ZMINE.tick = function (ws) { var ps = ws.playerState; if (!ps) return;
    ZMINE.LIVE.forEach(function (q) { var S = ZMINE.st(ps, q); if (S.home === 1 && S.s === 5) { S.s = 6; S.home = 2; ZMINE.save(ZMINE.R[q].bm + ' is home'); var R = ZMINE.R[q];
        var lines = q === 1 ? ['So this is your village. And there — by the river — the old Smeltery. Roof\'s gone, wheel\'s stuck… give me a night.', 'Bring the ore to the Smeltery when you are ready. We will need a charcoal clamp and a strong pair of arms on the bellows.'] : ZFJ.L[q].home;
        setTimeout(function () { ZMINE.say(R.bm, lines, R.pic); }, 1200); } });
    if (!ws._zmT || Date.now() - ws._zmT > 1500) { ws._zmT = Date.now(); ZMINE.smeltery(ws); }
    if (!ZMINE.near(ws)) { if (ws._interactPrompt && ws._interactPrompt._zsp === 'smelt') { ws._interactPrompt.destroy(); ws._interactPrompt = null; } return; }
    var q = ZFJ.smeltQ(ps), D = ws._zmSmAt, t = q ? (ZMINE.has(ps, ZMINE.R[q].ore) ? '[Tab] Smelt the ' + ((ITEMS[ZMINE.R[q].ore] || {}).name || 'ore').toLowerCase() : '[Tab] The Smeltery') : 'The old Smeltery (ruined)';
    if (!ws._interactPrompt || ws._interactPrompt._zsp !== 'smelt' || ws._interactPrompt._zt !== t) { if (ws._interactPrompt) ws._interactPrompt.destroy(); ws._interactPrompt = domText(ws, D.x, D.y - 120, t, { fontSize: '10px', color: '#ffd890', fontFamily: 'Segoe UI', stroke: '#000', strokeThickness: 3, align: 'center' }).setOrigin(.5, 1).setDepth(20); ws._interactPrompt._zsp = 'smelt'; ws._interactPrompt._zt = t; }
    if (ws.keys && ws.keys.TAB && Phaser.Input.Keyboard.JustDown(ws.keys.TAB)) ZMINE.use(ws); };
  ZMINE.use = function (ws) { var ps = ws.playerState, q = ZFJ.smeltQ(ps); if (!q || q === 1 || !ZMINE.has(ps, ZMINE.R[q].ore)) return ux.apply(this, arguments);
    var S = ZMINE.st(ps, q), R = ZMINE.R[q], F = ZFJ.F[q], L = ZFJ.L[q];
    try { ws.scene.pause(); } catch (e) {} ws._zmSmelting = true; ZMINE.smeltery(ws);
    ZFJ[F.t8](q, function (pure) { try { ws.scene.resume(); } catch (e) {} ws._zmSmelting = false; ZMINE.take(ps, R.ore); ps.inventory.push(R.metal); S.s = 7; S.pure = pure ? 1 : 0; ZMINE.smeltery(ws); if (ws._emitUI) ws._emitUI(); ZMINE.save('the ingot of ' + R.fjord);
      ZMINE.say(R.bm, L.ingot, R.pic); }, function () { try { ws.scene.resume(); } catch (e) {} ws._zmSmelting = false; ZMINE.smeltery(ws); }); };
  /* the Smeltery stands repaired once any Bergmaster is home */
  var sm1 = ZMINE.smeltery; ZMINE.smeltery = function (ws) { var ps = ws && ws.playerState; if (!ps) return sm1.apply(this, arguments); var m = ZFJ.maxS(ps), st0 = ZMINE.st;
    if (m >= 6 && st0(ps, 1).s < 6) ZMINE.st = function (p, q) { var S = st0(p, q); return q === 1 ? { s: m } : S; }; try { return sm1.apply(this, arguments); } finally { ZMINE.st = st0; } };
  // the cut-scenes: "Before the walls" at whichever fjord you land on first; the seal of the four hammers with "The four masters"
  if (typeof ZMC178 !== 'undefined') { var due0 = ZMC178.due; ZMC178.due = function (ps) { var r = due0.apply(this, arguments); if (r || !ps || !ps.mine) return r; var C = ps.mine.cut || {};
      if (!C.before && ZFJ.maxS(ps) >= 2) { var I = game.scene.getScene('Island'); if (I && game.scene.isActive('Island') && I._zmine) return 'before'; } return null; };
    var pl0 = ZMC178.play; ZMC178.play = function (what) { if (what === 'four') { var ps = ZMC178.ps(); if (ps) { ps.inventory = ps.inventory || []; if (ps.inventory.indexOf('bergseal') < 0) ps.inventory.push('bergseal'); } } return pl0.apply(this, arguments); }; }
  if (typeof ITEMS !== 'undefined') { var d = { ore_iron: 'Three veins of iron ore from the Drowned Drift. The Smeltery by the river turns it into iron that never rusts through.', ore_bronze: 'Three carts of copper and tin ore from the Iron Gallery. The Smeltery mixes them into Fire-bronze.', ore_steel: 'Three carts of rime-iron ore from the Ember Rails — cold as frost, out of the fire mountain. Only white heat melts it.' };
    for (var k in d) if (ITEMS[k]) ITEMS[k].desc = d[k]; if (ITEMS.chart) ITEMS.chart.desc = 'The old shipping chart of the four fjord mines: Greyhollow (Thornwood shore), Mistfall (Abbey shore), Ironwall (Anvil shore) and Ashmouth (Obsidian shore).'; if (ITEMS.pick) ITEMS.pick.desc = 'A Bergmaster\'s spare pick.'; }
  // the sandbox: Spirit saga → Ⅹ The fjord mines, one row per fjord
  if (typeof SBSAGA !== 'undefined' && SBSAGA.ARCS) { var a0 = SBSAGA.ARCS; SBSAGA.ARCS = function () { var A = a0.apply(this, arguments); var X = A.find(function (a) { return a && a.n === 'Ⅹ'; }); if (!X) return A;
      X.sub = 'All four fjords: Greyhollow, Mistfall, Ironwall and Ashmouth'; var B = function (t, f, tip) { return { t: t, f: f, tip: tip }; };
      X.rows = X.rows.filter(function (r) { return !/The others/.test(r.l); });
      [2, 3, 4].forEach(function (q) { var R = ZMINE.R[q], n = R.bm.split(' ')[0];
        X.rows.push({ l: '⛏ ' + R.fjord.replace(' Fjord', ''), b: [B('Mira', function () { ZFJ.sb(q, 'mira'); }, 'T1 · Mira has heard of the mine'), B('Fjord', function () { ZFJ.sb(q, 'fjord'); }, 'T2 · sail to ' + R.fjord), B('Mine', function () { ZFJ.sb(q, 'mine'); }, 'T4 · into ' + R.mine + ', floor 1'),
          B(n, function () { ZFJ.sb(q, 'bm'); }, 'T5 · the deep hall: the warden and ' + n + ' (then ' + ZFJ.F[q].t5 + ' and ' + ZFJ.F[q].t6 + ')'), B('Smeltery', function () { ZFJ.sb(q, 'smelt'); }, 'T8 · home with the ore: the Smeltery (' + ZFJ.F[q].t8 + ')'), B('Tray', function () { ZFJ.sb(q, 'tray'); }, 'T9 · the tray with ' + n + ' and Mira')] }); });
      return A; }; }
  (function () { if (typeof document === 'undefined') return; var add = function () { var row = document.getElementById('sb-fjord178-row'); if (!row || document.getElementById('sb-fjords1224')) return; var b0 = document.getElementById('sb-fjord178'); if (b0) b0.textContent = '⛏ Fjords & mines — go straight to any step of any of the four fjords';
      var box = document.createElement('div'); box.id = 'sb-fjords1224'; box.style.cssText = 'display:flex;flex-direction:column;gap:4px;width:100%';
      [2, 3, 4].forEach(function (q) { var R = ZMINE.R[q], line = document.createElement('div'); line.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px'; line.innerHTML = '<b style="color:#e8c890;min-width:90px">' + R.fjord.replace(' Fjord', '') + '</b>';
        [['mira', 'T1 Mira'], ['fjord', 'T2 Sail there'], ['mine', 'T4 The mine'], ['bm', 'T5 ' + R.bm.split(' ')[0]], ['smelt', 'T8 Smeltery'], ['tray', 'T9 The tray']].forEach(function (S) { var x = document.createElement('button'); x.className = 'sb-btn'; x.textContent = S[1];
          x.onclick = function () { try { if (typeof toggleModal === 'function') toggleModal('sandbox'); } catch (e) {} setTimeout(function () { try { ZFJ.sb(q, S[0]); } catch (e) { console.warn('sb fjords', e); } }, 120); }; line.appendChild(x); }); box.appendChild(line); });
      row.appendChild(box); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add(); setTimeout(add, 1700); })();
  // the games' look
  var st = document.createElement('style'); st.textContent = '#zmine .zf-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:5px;margin:10px auto;max-width:max(230px,calc((100vh - 270px)*1.5))}#zmine .zf-k{aspect-ratio:1;padding:0;background:#3a3a40 center/cover no-repeat;border:2px solid #555;border-radius:8px;position:relative}#zmine .zf-k.cur{border-color:#9fe8ff;box-shadow:0 0 8px #9fe8ff}' +
    '#zmine .zf-k.k3{filter:brightness(.55)}#zmine .zf-k.k2{box-shadow:inset 0 0 12px #c8a050}#zmine .zf-k.k1{box-shadow:inset 0 0 18px #ffd25a}#zmine .zf-k.vein{border-color:#ffd25a;box-shadow:0 0 12px #ffd25a}#zmine .zf-k[data-d]:not([data-d=""])::after{content:attr(data-d);position:absolute;left:0;right:0;bottom:2px;font-size:10px;color:#fff;text-shadow:0 0 3px #000}' +
    '#zmine .zf-beams{display:flex;gap:8px;justify-content:center;margin:12px 0}#zmine .zf-b{width:72px;height:min(110px,26vh);padding:0;background:#6a4a2a center/contain no-repeat;border:2px solid #7a5a3a;border-radius:8px;position:relative}#zmine .zf-b span{position:absolute;top:4px;left:6px;color:#fff;text-shadow:0 0 3px #000}#zmine .zf-b.crk{border-color:#ff7050;animation:zfShake .18s infinite}' +
    '@keyframes zfShake{0%{transform:translateX(-2px)}50%{transform:translateX(2px)}100%{transform:translateX(-2px)}}' +
    '#zmine .zf-stone{height:120px;display:flex;align-items:center;justify-content:center}#zmine .zf-stone img{max-height:110px;max-width:160px}#zmine .zf-stone b{font-size:22px}' +
    '#zmine .zf-rail{position:relative;height:80px;margin:12px 0;border-bottom:4px solid #6a5a4a}#zmine .zf-cart{position:absolute;bottom:2px;left:0;width:70px;height:56px;display:flex;align-items:flex-end;justify-content:center;font-size:34px}#zmine .zf-cart img{max-width:70px;max-height:56px}#zmine .zf-cart.ore img{filter:drop-shadow(0 0 8px #ff9030)}' +
    '#zmine .zf-fork{position:absolute;right:8%;bottom:6px;font-size:30px;color:#ffd25a}#zmine .zf-fork.l{color:#aab}#zmine .zf-l,#zmine .zf-r{position:absolute;bottom:-22px;font-size:11px;color:#889}#zmine .zf-l{right:16%}#zmine .zf-r{right:0}' +
    '#zmine .zf-melt{position:relative;height:120px;display:flex;align-items:center;justify-content:center}#zmine .zf-melt i{position:absolute;width:120px;height:120px;border-radius:50%}#zmine .zf-melt img{position:relative;max-height:110px;z-index:1;mix-blend-mode:normal}#zmine .zf-name{text-align:center;font:600 15px Georgia,serif;color:#ffe9a8}';
  document.head.appendChild(st);
}, 30);
/* Mira's tray rows still said where the metal was once bought ("Sea-silver (the Corsair Isle trader)"): with every mine open, they name the
   mine and the Smeltery instead — wherever such a line is drawn (Mira's window, her talk card, the Saga, the Tome). */
(function () { if (!ZFJ.on || typeof document === 'undefined' || typeof MutationObserver === 'undefined') return;
  var M = { 'Corsair Isle': 1, 'Bog Isle': 2, 'Ember Isle': 3, 'Frost Isle': 4 }, RX = /the (Corsair|Bog|Ember|Frost) Isle trader/g;
  var fix = function (root) { if (!root || !root.textContent || root.textContent.indexOf('Isle trader') < 0 || typeof ZMINE === 'undefined') return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false), n; while ((n = w.nextNode())) if (n.nodeValue.indexOf('Isle trader') >= 0) n.nodeValue = n.nodeValue.replace(RX, function (a, k) { var q = M[k + ' Isle'], R = ZMINE.R[q]; return R && ZMINE.LIVE.indexOf(q) >= 0 ? 'the ' + R.mine.replace(/^The /, '') + ', smelted at the Smeltery' : a; }); };
  var go = function () { new MutationObserver(function (L) { for (var i = 0; i < L.length; i++) for (var j = 0; j < L[i].addedNodes.length; j++) { var a = L[i].addedNodes[j]; if (a.nodeType === 1) fix(a); else if (a.nodeType === 3 && a.parentNode) fix(a.parentNode); } }).observe(document.body, { childList: true, subtree: true }); };
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go); })();
