// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZZh-teach1228.js — Dec 28, evening: Kris's Lab answers.
// ║  1. equip1228 — "A": the first time something you bought is not worn, its seller says so, the pack opens by itself, the new piece
// ║     pulses gold with an arrow ("Click it, then Equip" — on a phone "Tap it, then Equip"), the slot it goes to glows, and the seller
// ║     waits. Once it is on: "There — that's how it's done …". The pack stays open (I or ✕ closes it as always). Once only; a later
// ║     first piece from another shop gets one line from that shop's keeper. In the armory, Brask's sword drill waits until the iron
// ║     sword is on and the pack is closed.
// ║  2. teach1228 — "execute this plan, but also think about how to expand for other game elements, like what the festivals do, how
// ║     mounts help you move around the next unlocked region, and anything else we may have forgotten needs a little lesson":
// ║     · every lesson that had no speaker (it fell to Oswin) is spoken by the person it belongs to, in their own words: Tilda / Pell /
// ║       Benno / Brask for the shops (by the shop you are in), Rolf at the tavern, Garrick / Iva / Morwen for the crafts, Morwen for
// ║       potions, elements and spells, Watchman Corr for camps, Elder Runa for the seasons, waystones and bindstones, Sólveig for
// ║       soulglass, a fairy of your familiar's realm, the castle master for skills, Hana for mounts, Captain Vela for the sky ports,
// ║       Dunn for the forges and the great hearth;
// ║     · the lessons about a thing you do wait for you to do it, like Brask's: the bow (loose an arrow), the spell (cast it), the skill
// ║       (use it), the familiar (choose it), a potion when you are hurt (drink or eat) — a task line at the top until you have;
// ║     · new lessons: equipping; the festivals (Elder Runa: three days at each turn of the year, the board's three games, the ribbon for
// ║       your shelf and the Tome); the mount a boss dungeon gives you and the ground of the next realm it crosses (Hana); the secrets
// ║       (Old Fenwick). (The crypt's echoes are already told when you beat your first guardian.)
// ║  3. fire1228 — "i want the pixel art version for these … look back at the development of the fire we did for the feast hall and see
// ║     what we landed on": the feast hall landed on option C (round 154): drawn flames growing from a semicircle in the bowl, a tight
// ║     glow, a gentle sway. Every fire on the list (braziers, cressets, door and festival torches, camp fires, the Thaw bonfire, the
// ║     castles', crypt's and arenas' braziers) now burns with those flames, each on its own time.
// ║  4. fjnames1228 — "yes, these are great, but make sure we have 4 different variations of these lines. And then another 10
// ║     individual lines related to their backstory": the fjord folk have names (over their heads too), a greeting in four versions,
// ║     and ten lines of their own story, one more each time you talk to them again; then their trade or their well.
// ║     On every isle the people at the landing now win over the village's story stone, whose "[Tab] … village" prompt stood over them.
// ║     Two names changed: "Bersa" and "Rannveig" were too close to the hamlet's Bersi and Ranveig — Svala and Kolfinna instead.
// ║  Switches: ?teach1228=0 (1, 2), ?fire1228=0 (3), ?fjfolk=0 (4).
// ═══════════════════════════════════════════════════════════════════════
var ZT28 = { on: !/[?&]teach1228=0/.test(location.search || ''),
  ws: function () { try { return game.scene.getScene('World'); } catch (e) { return null; } },
  ps: function () { var w = ZT28.ws(); return w && w.playerState; },
  touch: function () { try { return typeof ZIN !== 'undefined' && ZIN.mode && ZIN.mode() === 'touch'; } catch (e) { return false; } },
  pad: function () { try { return typeof ZIN !== 'undefined' && ZIN.mode && ZIN.mode() === 'pad'; } catch (e) { return false; } },
  name: function (id, fb) { return typeof CHAR_BY_ID !== 'undefined' && CHAR_BY_ID[id] ? CHAR_BY_ID[id].name : (fb || 'Master Oswin'); },
  say: function (id, L, done, extra, nm) { L = [].concat(L); var who = nm || ZT28.name(id), i = 0, nx = function () { if (i >= L.length) { if (done) done(); return; } var last = i === L.length - 1, t = L[i++];
      if (typeof ZDLG !== 'undefined' && ZDLG.on) ZDLG.say(who, t, { id: id || undefined, icon: '💬', extra: last ? extra : undefined, done: nx }); else { showNotif('💬 ' + who + ': ' + t, '#ffe9a8'); nx(); } }; nx(); },
  /* the task line at the top (Brask's style), hidden while someone speaks */
  task: function (t) { var el = document.getElementById('zt28-task'); if (!t) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement('div'); el.id = 'zt28-task'; el.style.cssText = 'position:fixed;left:50%;top:64px;transform:translateX(-50%);z-index:960;padding:8px 16px;border-radius:10px;background:rgba(14,18,26,.9);border:1px solid rgba(255,214,110,.6);color:#fff6dc;font:600 15px "Segoe UI",sans-serif;box-shadow:0 4px 18px rgba(0,0,0,.5);pointer-events:none;max-width:80vw;text-align:center'; document.body.appendChild(el); }
    el.textContent = '📜 ' + t; el.style.visibility = (typeof ZDLG !== 'undefined' && ZDLG.open) ? 'hidden' : ''; },
  invOpen: function () { var e = document.getElementById('modal-inventory'); try { return !!e && (typeof _isOverlayShown === 'function' ? _isOverlayShown(e) : e.style.display !== 'none'); } catch (x) { return !!e && e.style.display !== 'none'; } },
  /* the shop you are standing in (the Building scene pauses while a panel is open, so a paused one counts) */
  bType: function () { try { var B = game.scene.getScene('Building'), st = B && B.sys.settings.status; return B && B.building && (st === 5 || st === 6) ? B.building.type : ''; } catch (e) { return ''; } }
};

// ── 1 · equipping what you buy ─────────────────────────────────────────
ZT28.KEEPER = { armory: 'npc_armory', shop: 'npc_shop', merchant: 'npc_shop', clothing: 'npc_clothing', jeweler: 'npc_jeweler', apothecary: 'npc_apothecary', forge: 'npc_forge', stables: 'npc_stables', tavern: 'npc_tavern' };
ZT28.EQ_ONE = { npc_shop: 'It waits in your pack until you put it on, love — I, then Equip.', npc_clothing: 'Mind — it waits in your pack until you put it on. I, click it, then Equip.',
  npc_jeweler: 'It shines brighter on you than in a pack — I, click it, then Equip.', npc_apothecary: 'A staff does nothing in a pack. I, click it, then Equip.', npc_armory: 'Remember — iron does nothing in a pack. I, click it, then Equip.' };
ZT28.slotBase = function (it) { var s = it && (it.slot || it.type); if (!s) return ''; if (s === 'ring') return 'ring'; return (typeof ZINV !== 'undefined' && ZINV.SLOT_NAME && ZINV.SLOT_NAME[s]) ? s : ''; };
ZT28.worn = function (ps, id) { var E = ps.equip || {}; return Object.keys(E).some(function (k) { return E[k] === id; }); };
ZT28.eq = null;
ZT28.bought = function (id) { if (!ZT28.on) return; var ps = ZT28.ps(); if (!ps) return; var it = typeof ITEMS !== 'undefined' && ITEMS[id], sl = ZT28.slotBase(it);
  if (!sl || sl === 'spell' || sl === 'special' || (ps.inventory || []).indexOf(id) < 0 || ZT28.worn(ps, id)) return;
  var S = ps.lessons || (ps.lessons = {}), t = ZT28.bType(), kp = ZT28.KEEPER[t] || 'npc_shop';
  if (!S.equip && !ZT28.eq) { ZT28.eq = { id: id, slot: sl, kp: kp, step: 'say', t0: Date.now(), nag: 0 }; if (typeof ZBR !== 'undefined') try { ZBR.task(''); } catch (e) {} setTimeout(ZT28.eqStart, 120); return; }
  var O = ps.eqLine || (ps.eqLine = {}); if (S.equip && !O[kp]) { O[kp] = 1; setTimeout(function () { ZT28.say(kp, ZT28.EQ_ONE[kp] || ZT28.EQ_ONE.npc_shop); }, 200); } };
ZT28.eqStart = function () { var E = ZT28.eq; if (!E) return; var it = ITEMS[E.id], first = E.kp === 'npc_armory' && /sword|axe|shield|mace|spear/i.test(E.id) ? 'Iron does nothing in a pack. Let\'s put it on you.' : 'That does nothing in a pack. Let\'s put it on you.';
  ZT28.say(E.kp, first, function () { ZT28.eqOpen(); }); };
ZT28.eqOpen = function () { var E = ZT28.eq, ps = ZT28.ps(); if (!E || !ps) return; E.step = 'inv';
  try { if (typeof ZSAVE !== 'undefined' && ZSAVE.openInv) ZSAVE.openInv(); else { updateInventoryModal(ps); toggleModal('inventory'); } } catch (e) {}
  try { if (typeof ZINV !== 'undefined') { if (ZINV.pickSlot) ZINV.pickSlot(E.slot === 'ring' ? 'ring1' : E.slot); ZINV.sel = null; ZINV.render(ps); } } catch (e) {}
  ZT28.task('Put on the ' + (ITEMS[E.id] ? ITEMS[E.id].name : 'new piece') + (ZT28.touch() ? ' — tap it in your pack, then Equip' : ' — click it in your pack, then Equip')); };
ZT28.eqClean = function () { var a = document.getElementById('zt28-arrow'); if (a) a.remove(); document.querySelectorAll('.zt28-pulse,.zt28-slot,.zt28-btn').forEach(function (n) { n.classList.remove('zt28-pulse', 'zt28-slot', 'zt28-btn'); }); };
ZT28.eqMark = function () { var E = ZT28.eq; if (!E) return; var m = document.getElementById('modal-inventory'); if (!m || !ZT28.invOpen()) { ZT28.eqClean(); return; }
  var sel = typeof ZINV !== 'undefined' && ZINV.sel && ZINV.sel.k === 'inv' && ZINV.sel.id === E.id, tile = null, btn = null;
  m.querySelectorAll('[onclick]').forEach(function (n) { var oc = n.getAttribute('onclick') || ''; if (!tile && oc.indexOf("ZINV.pick('" + E.id + "')") >= 0) tile = n;
    if (!btn && n.classList.contains('ir-equip') && (oc.indexOf("ZINV.act('" + E.id + "')") >= 0 || oc.indexOf("ZINV.put('" + E.id + "')") >= 0)) btn = n;
    if (oc.indexOf("pickSlot('" + (E.slot === 'ring' ? 'ring1' : E.slot) + "')") >= 0) n.classList.add('zt28-slot'); });
  if (tile) tile.classList.add('zt28-pulse'); if (btn) btn.classList.add('zt28-btn');
  var tgt = sel && btn ? btn : tile, a = document.getElementById('zt28-arrow'); if (!tgt) { if (a) a.style.display = 'none'; return; }
  if (!a) { a = document.createElement('div'); a.id = 'zt28-arrow'; document.body.appendChild(a); }
  var tc = ZT28.touch(), txt = sel && btn ? (tc ? 'Tap Equip' : 'Click Equip') : (tc ? 'Tap it, then Equip' : 'Click it, then Equip'), r = tgt.getBoundingClientRect();
  if (a._t !== txt) { a._t = txt; a.innerHTML = '<span>' + txt + '</span><b>▼</b>'; }
  a.style.display = ''; a.style.left = Math.round(r.left + r.width / 2) + 'px'; a.style.top = Math.round(r.top - 6) + 'px'; };
ZT28.eqTick = function () { var E = ZT28.eq, ps = ZT28.ps(); if (!E || !ps) return; if (typeof ZDLG !== 'undefined' && ZDLG.open && E.step !== 'inv') return;
  var tt = document.getElementById('zt28-task'); if (tt) tt.style.visibility = ((typeof ZDLG !== 'undefined' && ZDLG.open) || ZT28.invOpen()) ? 'hidden' : '';      /* with the pack open, the arrow says it */
  if (E.step === 'inv') {
    if (ZT28.worn(ps, E.id)) { E.step = 'done'; ZT28.eqClean(); ZT28.task(''); var S = ps.lessons || (ps.lessons = {});
      try { ZLES.teach('equip', true); } catch (e) {} S.equip = S.equip || Date.now();
      ZT28.say(E.kp, 'There — that\'s how it\'s done. Whatever you buy waits in your pack until you put it on.', function () { E.said = 1; }); return; }
    if (!ZT28.invOpen()) { ZT28.eqClean(); if (!E.nag && !(typeof ZDLG !== 'undefined' && ZDLG.open)) { E.nag = 1; ZT28.say(E.kp, 'Not yet — open your pack with ' + (ZT28.touch() ? 'the 🎒 button' : 'I') + ', ' + (ZT28.touch() ? 'tap' : 'click') + ' the ' + (ITEMS[E.id] ? ITEMS[E.id].name : 'new piece') + ', then Equip.'); }
      if (E.nag && ps.inventory.indexOf(E.id) < 0 && !ZT28.worn(ps, E.id)) { ZT28.eq = null; ZT28.task(''); } return; }
    ZT28.eqMark(); return; }
  if (E.step === 'done' && E.said && !ZT28.invOpen() && !(typeof ZDLG !== 'undefined' && ZDLG.open)) { var R = E.resume; if (R) try { R(); } catch (e) {} ZT28.eq = null; } };
ZT28.css = function () { if (document.getElementById('zt28-css')) return; var s = document.createElement('style'); s.id = 'zt28-css';
  s.textContent = '@keyframes zt28p{0%,100%{box-shadow:0 0 0 2px rgba(255,210,90,.95),0 0 10px 3px rgba(255,196,60,.55)}50%{box-shadow:0 0 0 3px rgba(255,236,150,1),0 0 22px 8px rgba(255,200,70,.85)}}' +
    '.zt28-pulse,.zt28-btn{animation:zt28p 1s ease-in-out infinite;border-radius:8px;position:relative;z-index:2}.zt28-slot{box-shadow:0 0 0 2px rgba(255,214,110,.85),0 0 16px 4px rgba(255,200,80,.6)!important;border-radius:8px}' +
    '#zt28-arrow{position:fixed;z-index:430;transform:translate(-50%,-100%);pointer-events:none;text-align:center;color:#ffe9a0;font:700 14px "Segoe UI",sans-serif;text-shadow:0 1px 3px #000,0 0 6px #000;animation:zt28a .9s ease-in-out infinite}' +
    '#zt28-arrow span{display:block;padding:3px 9px;border-radius:8px;background:rgba(20,16,8,.88);border:1px solid rgba(255,214,110,.8);white-space:nowrap}#zt28-arrow b{display:block;font-size:20px;line-height:18px;color:#ffd25a}' +
    '@keyframes zt28a{0%,100%{margin-top:0}50%{margin-top:-6px}}';
  document.head.appendChild(s); };

// ── 2 · every lesson spoken by its own teacher ─────────────────────────
// [id, speaker id, speaker name (when no painting), the words]; null words keep the row's own
ZT28.VOICE = [
  ['potion', 'npc_apothecary', '', 'A potion in your pack — good. Open the pack (I) and double-click it, and the world waits while you choose. Food mends too; my potions mend more.'],
  ['rest', 'npc_tavern', '', 'Sit, sit! A cup from me heals you and lends you strength for a while. Cures everything, my cup. Well — nearly everything. It has never once cured me.'],
  ['camp', 'vf_guard', '', 'See that fire out there? Two of every three beasts guard something — a fire, a chest, a well, a shrine. Beat every guard and it\'s yours. Food and wells come back; chests don\'t. I\'d know — I\'ve counted.'],
  ['bow', 'npc_armory', '', 'A bow! Hold Ctrl to draw and let go to loose — a full draw hits hardest. C changes the arrows you nock, and the arrows come off my racks: a bow without them is a stick. Loose one now.'],
  ['elements', 'npc_apothecary', '', 'That flare? You found a weakness. Water beats fire, fire beats grass, grass beats earth, earth beats water; storm and shadow bite each other. A faded number means it resisted you. The Tome shows every beast\'s.'],
  ['season', 'vf_elder', '', null],
  ['waystone', 'vf_elder', '', 'Tab wakes a waystone. From any waystone you can travel to every one you have woken — and the village stone never sleeps.'],
  ['binder', 'vf_elder', '', 'That chained shade by the bindstone is one of our dead, held there by a Binder. Beat the Binder and the spirit goes free — and it leaves you a shard of soulglass in thanks.'],
  ['glimmer', 'vf_glass', '', 'Soulglass! Six shards of one realm make its lattice, and I fuse them in the Glimmerhall once it stands on the Green. The forges will need all four lattices.'],
  ['familiar', '', 'A fairy', 'Choose which familiar fights beside you — N, now. We fairies by the waystones teach familiars new skills, one errand at a time.'],
  ['skill', '', 'The castle master', 'Z uses the skill I taught you — try it now. Each master held in the island castles teaches one.'],
  ['spell', 'npc_apothecary', '', 'X casts the spell in your tome — go on, try it. Spells drink mana; it comes back on its own, or faster from a mana draught.'],
  ['mount', 'npc_stables', '', null],
  ['sky', 'crafts_4', '', 'Captain Vela, at your service. My sky ports send you up to defend a city in the clouds, wave after wave. Win, and the port\'s flying mount is yours.'],
  ['forges', 'crafts_3', '', 'A forge has risen off the coast! One for each realm, once its tower and dungeon bosses fall — each opens the next. Heat climbs as you go down; cool it at the troughs. At the hearth, the realm\'s lattice in its tray becomes its Heartglass.'],
  ['hearth', 'crafts_3', '', 'Muspelheim\'s great hearth wants two things: the Sovereign staff from Morwen — six thousand gold, so start saving — and all four Heartglasses. Together they make the Lodestar.'],
  ['r_weave', '', 'The tower\'s master', null], ['r_together', '', 'A fairy', null]];
/* the shop and crafts lessons: the keeper of the shop you are in */
ZT28.SHOP = { shop: ['npc_shop', 'Welcome to the General Store! Food, body armor — and I\'m the one place in the village that buys what you find: Tab at my counter, then Sell. Mark things in your pack with 🪙 and they go in one go. Your first coin, mind, belongs on Brask\'s iron sword.'],
  merchant: ['npc_merchant', 'No counter in here any more — Tilda sells my bread now, and she buys whatever you drag home from the wilds. The General Store, just up the lane. Tell her Benno sent you; she\'ll give you a look.'],
  clothing: ['npc_clothing', 'Boots, trousers, gloves and cloaks — that\'s my trade. Whatever you buy waits in your pack until you put it on. And if you want to sell, Tilda is the one who buys.'],
  armory: ['npc_armory', 'Every weapon, every shield and every arrow in the village comes off my racks. Selling? Tilda buys. I only sell — and teach.'] };
ZT28.CRAFT = { forge: ['npc_forge', 'Welcome to the forge. I take a weapon and a gem and make something better of them, up a tree of tiers — and more of the tree opens as the realms open. Bring me an iron sword, a ruby and two hundred gold, and you walk out with Flame Iron.'],
  jeweler: ['npc_jeweler', 'Rings, amulets, gems — all mine. I set gems for you, and a gem in the right place lends its element. Bring me what you dig up and I\'ll make it shine.'],
  apothecary: ['npc_apothecary', 'Potions for the body and staffs for the mind. I work any staff up, tier by tier, all the way to the Sovereign staff — six thousand gold, and worth every coin of it.'] };
/* the new lessons */
ZT28.KEYMOUNT = { alligator: [2, 'Fernheim', 'its water, reeds and marsh'], boar: [3, 'Cragland', 'its boulder fields'], lava_unicorn: [4, 'Cinderheim', 'its lava crust'], ash_salamander: [0, 'every realm', 'water, marsh, boulders and lava alike'] };
ZT28.ROWS = [
  ['equip', 'Putting on what you buy', 'I — your pack → Equip — touch: tap it, then Equip', 0, 'your first piece of gear bought', 'Whatever you buy waits in your pack until you put it on. Open the pack (I), click the new piece, then Equip — or double-click it.', 'npc_armory', ''],
  ['festival', 'Festivals on the Green', 'Tab at the board by the well', 0, 'your first festival', 'When the year turns, the Green keeps a festival for three days — the Thaw-fair, the Midsummer Fires, the Harvest Fires, Yule, the Blossom Feast. Tab at the board by the well for its games: the rune toss, rune memory and the race round the Green. One game wins the festival\'s ribbon, for the Tome and the shelf in your Home. Miss one and it comes round again with its season.', 'vf_elder', ''],
  ['keymount', 'Mounts for the next realm', 'M — ride · the stables — choose', 0, 'a mount from a boss dungeon', 'A boss dungeon\'s mount crosses the ground of the next realm at full speed — on foot that ground is slow going, and its deepest parts are closed to you. Choose which mount rides with you at the stables; M to climb on.', 'npc_stables', ''],
  ['secrets', 'Secrets', 'walk over the glint', 0, 'your first secret', 'Forty years lighting lamps teaches you to notice a glint. There are small hidden things all over Runeheim — lost runes, huldra stones, nests, old carvings, mushroom rings, coin pouches, map scraps, even a fox that leads somewhere. Thirty in each realm. When something glints faintly, walk over it and it\'s yours.', 'vf_lamplighter', '']];
ZT28.WAIT = {
  bow: { task: function () { return ZT28.touch() ? 'Loose an arrow — 🏹' : 'Loose an arrow — Ctrl'; }, start: function (ps) { return ZT28.ammo(ps); }, ok: function (ps, s0) { return ZT28.ammo(ps) < s0 || ZT28.flag.shot; }, done: 'That\'s the way. When the quiver runs dry, my counter has more.' },
  spell: { task: function () { return ZT28.touch() ? 'Cast your spell — ✨' : 'Cast your spell — X'; }, start: function (ps) { return ps.mana || 0; }, ok: function (ps, s0) { return (ps.mana || 0) < s0 - 0.5 || ZT28.flag.cast; }, done: 'Feel that tingle? That\'s your mana going. It fills again by itself.' },
  skill: { task: function () { return ZT28.touch() ? 'Use your skill — 💥' : 'Use your skill — Z'; }, start: function () { return 0; }, ok: function () { return ZT28.flag.skill; }, done: 'Good. It needs a moment before it is ready again — keep it for when it counts.' },
  familiar: { task: function () { return ZT28.touch() ? 'Choose your familiar — ≡ More' : 'Choose your familiar — N'; }, start: function (ps) { return ps.familiar || ''; }, ok: function (ps, s0) { var pop = document.getElementById('quick-pick-popup'); return (ps.familiar || '') !== s0 || ZT28.flag.fam || (pop && pop.style.display !== 'none' && pop.offsetParent !== null); }, done: 'There — it flies with you now. Come and find us by the waystones when you want it to learn more.' },
  potion: { when: function (ps) { return ps.hp < (ps.maxHp || 30); }, task: function () { return ZT28.touch() ? 'Open your pack and double-tap a potion or food' : 'Open your pack (I) and double-click a potion or food'; }, start: function (ps) { return ZT28.eats(ps); }, ok: function (ps, s0) { return ZT28.eats(ps) < s0; }, done: 'Better? That\'s what they\'re for — don\'t save them for a rainy day you never see.' } };
ZT28.flag = {};
ZT28.ammo = function (ps) { var A = ps.ammo || {}; return Object.keys(A).reduce(function (s, k) { return s + (A[k] || 0); }, 0); };
ZT28.eats = function (ps) { return (ps.inventory || []).filter(function (i) { var I = ITEMS[i]; return I && (I.slot === 'use' || I.slot === 'food' || I.heal); }).length; };
ZT28.waitOn = null;
ZT28.waitTick = function () { var W = ZT28.waitOn, ps = ZT28.ps(); if (!W || !ps) return; if (typeof ZDLG !== 'undefined' && ZDLG.open) { var tt = document.getElementById('zt28-task'); if (tt) tt.style.visibility = 'hidden'; return; }
  if (!W.shown) { W.shown = 1; W.s0 = W.D.start(ps); ZT28.flag = {}; W.t0 = Date.now(); }
  ZT28.task(W.D.task());
  if (W.D.ok(ps, W.s0)) { ZT28.task(''); ZT28.waitOn = null; ZT28.say(W.who[0], W.D.done, null, null, W.who[1]); return; }
  if (Date.now() - W.t0 > 150000) { ZT28.task(''); ZT28.waitOn = null; } };
/* wire the rows in */
(function () { if (!ZT28.on || typeof ZLES === 'undefined' || !ZLES.L) return;
  ZT28.VOICE.forEach(function (V) { var L = ZLES.byId(V[0]); if (!L) return; L[6] = V[1]; L[7] = V[2] || ''; if (V[3]) L[5] = V[3]; });
  ZT28.ROWS.forEach(function (R) { if (!ZLES.byId(R[0])) ZLES.L.push(R.slice()); });
  ['festival', 'keymount', 'secrets'].forEach(function (k) { ZLES.auto[k] = 1; });
  var c0 = ZLES.cond; ZLES.cond = function (id, ws, ps) { var act = function (k) { try { return game.scene.isActive(k); } catch (e) { return false; } }, inW = act('World') && !act('Building') && !act('Dungeon') && !act('Island');
    switch (id) {
      case 'festival': return inW && typeof ZDAY !== 'undefined' && !!ZDAY.fest(ps);
      case 'keymount': return inW && (ps.ownedMounts || []).some(function (m) { return !!ZT28.KEYMOUNT[m]; });
      case 'secrets': return Object.keys(ps.secrets || {}).length > 0;
      case 'equip': return false;
    } return c0.apply(this, arguments); };
  var t0 = ZLES.teach; ZLES.teach = function (id, quiet) { var ps = ZLES.ps(), L = ZLES.byId(id), keep = null;
    try { if (L && ps && !(ps.lessons || {})[id]) {
      var bt = ZT28.bType();
      if (id === 'bow' && (bt || !(ps.equip && ps.equip.rHand))) return false;      /* the bow lesson waits until the bow is in your hand and you are outdoors */
      if (id === 'shop') { if (bt === 'armory' && typeof ZD28 !== 'undefined' && !ZD28.S(ps).arm) return false; var K = ZT28.SHOP[bt]; if (K) { keep = [L[5], L[6], L[7]]; L[6] = K[0]; L[5] = K[1]; L[7] = ''; } }
      if (id === 'crafts') { var C = ZT28.CRAFT[bt]; if (C) { keep = [L[5], L[6], L[7]]; L[6] = C[0]; L[5] = C[1]; L[7] = ''; } }
      if (id === 'familiar' || id === 'r_together') { var f = ps.familiar || (ps.ownedFamiliars || [])[0], q = 1; try { var sec = Object.keys(FAM_BY_SEC).filter(function (s) { return FAM_BY_SEC[s] === f; })[0]; q = +(String(sec || '1').charAt(0)) || 1; } catch (e) {}
        try { L[7] = FAIRY_NAMES[q][0] + ' the fairy'; } catch (e) {} }
      if (id === 'keymount') { var m = (ps.ownedMounts || []).filter(function (k) { return ZT28.KEYMOUNT[k]; }).pop(), M = ZT28.KEYMOUNT[m], nm = MOUNTS[m] ? MOUNTS[m].n : 'mount';
        if (M) { keep = [L[5], L[6], L[7]]; L[5] = 'Word came up the road ahead of you — the ' + nm + ' is yours! ' + (M[0] ? 'It crosses ' + M[1] + ' — ' + M[2] + ' — at full speed. On foot that ground is slow going, and its deepest parts are closed to you.' : 'It crosses ' + M[2] + ', in ' + M[1] + ', at full speed.') + ' Choose which mount rides with you at my stables, and M to climb on.'; } }
    } } catch (e) {}
    var r = t0.apply(this, arguments); if (keep && !r) { L[5] = keep[0]; L[6] = keep[1]; L[7] = keep[2]; }
    if (r && !quiet && ZT28.WAIT[id] && L) { var D = ZT28.WAIT[id]; if (!D.when || D.when(ps)) ZT28.waitOn = { id: id, D: D, who: [L[6] || '', L[6] ? '' : (L[7] || ZLES.NAME)] }; }
    if (r && id === 'keymount' && ps) { var S2 = ps.lessons || (ps.lessons = {}); S2.mount = S2.mount || Date.now(); }      /* Hana's key-mount talk says M too */
    return r; };
  /* Hana's first-mount talk already says M — the mount lesson counts as taught */
  if (typeof ZD28 !== 'undefined' && ZD28.mountTalk) { var mt0 = ZD28.mountTalk; ZD28.mountTalk = function (ws) { var r = mt0.apply(this, arguments); try { if (r) { var S = ws.playerState.lessons || (ws.playerState.lessons = {}); S.mount = S.mount || Date.now(); } } catch (e) {} return r; }; }
})();

// hooks: buying, Brask's drill, the deeds that end a waiting lesson
setTimeout(function () { if (!ZT28.on) return; ZT28.css();
  if (typeof window._buyItem === 'function') { var b0 = window._buyItem; window._buyItem = function (id) { var r = b0.apply(this, arguments); try { ZT28.bought(id); } catch (e) {} return r; }; }
  if (typeof ZBR !== 'undefined' && ZBR.sword) { var sw0 = ZBR.sword; ZBR.sword = function (sc, had) { var E = ZT28.eq, self = this, args = arguments;
      if (E && E.step !== 'done' || E && E.step === 'done' && !E.ran) { if (E) E.resume = function () { if (E.ran) return; E.ran = 1; var s0 = ZBR.say; ZBR.say = function (L, d, x) { L = [].concat(L); if (L.length === 2 && /^(There — it|And you)/.test(L[0])) L[0] = 'Now you look like a soldier. Feel the weight? That\'s good iron.'; ZBR.say = s0; return s0.call(ZBR, L, d, x); }; try { sw0.apply(self, args); } finally { ZBR.say = s0; } }; return; }
      return sw0.apply(this, arguments); }; }
  if (typeof WorldScene !== 'undefined') { var P = WorldScene.prototype;
    if (P._useSpecial) { var u0 = P._useSpecial; P._useSpecial = function () { ZT28.flag.skill = 1; return u0.apply(this, arguments); }; }
    if (P._castSpell) { var c0 = P._castSpell; P._castSpell = function () { ZT28.flag.cast = 1; return c0.apply(this, arguments); }; } }
  document.addEventListener('keydown', function (e) { var k = (e.key || '').toLowerCase(); if (k === 'n') ZT28.flag.fam = 1; if (e.key === 'Control') ZT28.flag.ctl = 1; }, true);
  setInterval(function () { try { ZT28.eqTick(); ZT28.waitTick(); } catch (e) { if (!ZT28._err) { ZT28._err = 1; console.warn('teach1228', e); } } }, 200);
}, 60);

// ── 3 · the feast hall's fire (option C) on every fire in the world ────
var ZFIRE1228 = { on: !/[?&]fire1228=0/.test(location.search || '') && !(typeof ZFIRE28 !== 'undefined' && ZFIRE28.on), L: [], N: 0,
  mount: function (sc, o) { if (o._f1228) return; o._f1228 = 1; if (typeof ZFIRE28 === 'undefined' || typeof ZFIRE153 === 'undefined') return; var B = ZFIRE28.flame(sc, o.texture.key); if (!B) return; ZFIRE153.tex(sc);
    var dw = o.displayWidth, dh = o.displayHeight, left = o.x - o.originX * dw, top = o.y - o.originY * dh, cx = left + B.x * dw, rim = top + B.y1 * dh, fw = Math.max(6, B.w * dw), fh = Math.max(fw * 1.2, B.h * dh),
      w = fw * 0.95, d0 = o.depth, ph = (ZFIRE1228.N++ * 2.399) % 6.28, L = [];
    var cup = sc.add.image(cx, rim - 1, 'f153_cup').setOrigin(0.5, 0).setBlendMode(Phaser.BlendModes.ADD).setDepth(d0 + 0.00001).setDisplaySize(w, w * 0.31); L.push({ o: cup, k: 'c', a: 0.55, ph: ph });
    if (sc.textures.exists('r145_glow')) { var gl = sc.add.image(cx, rim - fh * 0.35, 'r145_glow').setBlendMode(Phaser.BlendModes.ADD).setDepth(d0 + 0.00001); gl.setDisplaySize(w * 1.5, fh * 1.1); L.push({ o: gl, k: 'g', a: 0.22, ph: ph * 1.3 }); }
    for (var n = 0; n < 2; n++) { var f = sc.add.image(cx + (n - 0.5) * w * 0.16, rim + w * 0.18, 'f153_tear_' + ((ZFIRE1228.N + n) % 4)).setOrigin(0.5, 1).setBlendMode(Phaser.BlendModes.ADD).setDepth(d0 + 0.00002 + n * 0.00001);
      f.setDisplaySize(w * (n ? 0.86 : 1), fh * 1.12 + w * 0.18); L.push({ o: f, k: 'f', sx: f.scaleX, sy: f.scaleY, ph: ph + n * 2.4, sp: 2.2 + ((ZFIRE1228.N * 7 + n * 3) % 5) * 0.35 }); }
    ZFIRE1228.L.push({ src: o, sc: sc, parts: L, x: cx, y: rim }); },
  tick: function (sc, t) { var cam = sc.cameras && sc.cameras.main, V = cam && cam.worldView, pad = 160;
    ZFIRE1228.L = ZFIRE1228.L.filter(function (F) { if (F.sc !== sc) return true; if (F.src.scene) return true; F.parts.forEach(function (e) { try { e.o.destroy(); } catch (x) {} }); return false; });
    ZFIRE1228.L.forEach(function (F) { if (F.sc !== sc) return; var vis = F.src.visible && F.src.alpha > 0.05 && (!V || (F.x > V.x - pad && F.x < V.right + pad && F.y > V.y - pad && F.y < V.bottom + pad));
      F.parts.forEach(function (e) { if (e.o.visible !== vis) e.o.setVisible(vis); }); if (vis) ZFIRE153.tickC(F.parts, t); }); } };
(function () { if (!ZFIRE1228.on) return; setTimeout(function () { if (typeof WorldScene === 'undefined' || typeof ZFIRE28 === 'undefined' || typeof ZFIRE153 === 'undefined') return; var u0 = WorldScene.prototype.update, t = 0;
  WorldScene.prototype.update = function (time, dt) { var r = u0 ? u0.apply(this, arguments) : undefined; try { var self = this; t += (dt || 16) / 1000;
      if (this.game.loop.frame % 20 === 7) this.children.list.forEach(function (o) { if (o.type === 'Image' && o.visible && o.texture && !o._f1228 && ZFIRE28.KEYS.test(o.texture.key || '')) ZFIRE1228.mount(self, o); });
      ZFIRE1228.tick(this, t); } catch (e) { if (!ZFIRE1228._err) { ZFIRE1228._err = 1; console.warn('fire1228', e); } } return r; }; }, 230); })();

// ── 4 · the fjord folk: names, four greetings, ten lines of their own ──
var ZFJF = { on: !/[?&]fjfolk=0/.test(location.search || ''),
  /* per fjord (1 Greyhollow, 2 Mistfall, 3 Ironwall, 4 Ashmouth): the trader, then the well-keeper */
  P: {
    1: { trader: { n: 'Asgeir', g: ['Silver from the drift, salt from the sea. I\'ll trade either for news of home.', 'Back again? The drift gave up a little more silver this week. So did my knees.', 'Greyhollow\'s finest goods — also Greyhollow\'s only goods. Have a look.', 'Mind the ice on the planks. Now — what do you need, and what will you give?'],
        s: ['I drove a cart on the Guard\'s road before the long winter came down. When the roads closed, the fjord was the only place still trading.', 'Twenty-eight winters I kept this stall. Some years the only customer was Torunn, and she paid in soup.', 'The Bergmaster and I don\'t speak. He says I sell his silver too cheap. I say he digs it too slow.', 'My father swore the drift ran with silver once, bright as a river. I\'ve found enough to believe him, and not enough to be rich.', 'When the boats stopped coming, I learned to mend nets, boots, lamps — anything that would buy a meal.', 'There\'s a cairn up on the ridge. Every winter I added a stone for every friend who went south and didn\'t come back.', 'The gulls know me. They wait on the roof for the fish heads. We have an understanding.', 'I kept a coin from every place that traded here. The jar is half empty — or half full, Torunn says.', 'You\'re the first from the village in years who walks like the road ahead is open. It does a man good to see.', 'If you\'re ever in the drift and hear a bell, that\'s mine. I hung it there to find my way back.'] },
      well: { n: 'Torunn', g: ['Drink. The spring under the mountain never froze, not even in the long winter.', 'Sit a while. The water\'s cold, but it warms you from the inside out.', 'You\'ve been in the drift, I can tell. Drink, and leave the gray on the step.', 'The mountain gives this water for nothing. I only ask ten gold for the cup and the company.'],
        s: ['My mother kept this well, and hers before her. I was born the winter the frost came and never left.', 'When the miners came up coughing gray, I gave them this water. Most of them got better. Some didn\'t. I remember all their names.', 'The spring runs warm a hand\'s width below the stone. I\'ve never known why — and I\'ve stopped needing to.', 'Asgeir pays me in news. Most of it is wrong, but he tells it well.', 'I used to sing at the well-mouth to hear the echo. Now I mostly hum. The echo still answers.', 'In the worst winter the ice came right up to the step, and stopped there. As if it knew.', 'I keep a tally on the doorpost — every traveler who drank here. You\'re near the bottom now. Mind your height.', 'They say the old Guard watered their horses here on the way north. One left a horseshoe in the wall. I left it there.', 'I\'ve never been as far as your village. I\'ve heard there\'s a great tree on the Green. Is it true it glows?', 'When you go back down the mountain, take some of this quiet with you. It\'s the one thing here I can spare.'] } },
    2: { trader: { n: 'Eydis', g: ['Bog iron, dried fish, dry socks. The socks go first.', 'Mist again! Good for the fish, bad for the socks. I have more socks.', 'Welcome to the driest stall in Mistfall. That isn\'t saying much.', 'You found me in the fog — that\'s half the bargain done. Now, the other half.'],
        s: ['I pull bog iron out of the marsh with my own hands. It\'s ugly stuff until the smith gets it, and then it\'s beautiful.', 'My boat is older than I am, and it leaks more than I do. We get along.', 'Arne thinks the mist is a blessing. I think it\'s a cloud that got lost and won\'t ask for directions.', 'I traded a pair of socks to a wandering bard once. He wrote a song about them. It\'s terrible. I sing it every day.', 'In the long winter the marsh froze solid. You could walk to the far islands. I did, once, and I never want to again.', 'The frogs here are louder than any tavern. You learn to sleep through anything.', 'I keep my coin in a pickle jar under the floor. Don\'t tell Arne. He\'d tell the frogs.', 'The Bergmaster comes down twice a year to buy fish and complain. I\'ve started charging him for the complaining.', 'My grandfather said the mist was the breath of something sleeping under the fjord. I\'ve listened. It snores.', 'You\'re welcome here any time. Bring news, bring coin — bring socks, even. I\'ll always buy socks.'] },
      well: { n: 'Arne', g: ['The mist keeps the well sweet. Sit; it mends what the marsh takes out of you.', 'Ah, a wet traveler. The well doesn\'t mind — it\'s wetter than you.', 'Drink slowly. Good water, like good news, is better when it lasts.', 'The marsh takes, the well gives back. Ten gold, and you\'re whole again.'],
        s: ['I came here to rest for one summer. That was forty years ago. The well is very convincing.', 'The water rises through moss older than the village. I think the moss is what makes it taste of rain.', 'Eydis says I talk to the well. I do. It\'s the best listener in Mistfall.', 'I was a shepherd once, up on the high ground. The fog took my sheep, one by one. Now I keep water instead — it doesn\'t wander.', 'In the long winter the well steamed like a kettle. Folk came from across the marsh just to warm their hands.', 'I carved a little rune on every stone of the well-ring. The newest ones are crooked. My hands aren\'t what they were.', 'The herons come every morning and stand there like old men waiting for the tavern. I\'ve named them all.', 'Once a pike got into the well — no one knows how. I kept him a week, then carried him back to the fjord. He didn\'t thank me.', 'The miners bring me bruises and blisters, and I send them back with neither. It\'s honest work.', 'When you\'ve finished your road, come and sit here a summer. Just one. I promise nothing about leaving.'] } },
    3: { trader: { n: 'Halvor', g: ['Bronze-men pay in copper and complaints. You look like neither.', 'Copper ore, rope, lamp oil — the mountain\'s needs and mine. Buy something.', 'Watch your head — the roof\'s low and the prices are lower.', 'Ironwall\'s trader, at your service. The wall\'s iron; I\'m merely reasonable.'],
        s: ['The wind up here could peel a turnip. I\'ve built this stall three times. The third one is mostly rope.', 'I came up as a miner. Broke my leg on the second day. The Bergmaster said I could trade or go home. I traded.', 'Gyda\'s grandmother dug the well. Gyda will remind you of it. Gyda will remind you of it twice.', 'I keep a ledger of every debt owed on this fjord. If the mountain ever pays its share, I\'ll be the richest man in Runeheim.', 'In the long winter the copper went green and the men went quiet. We sang down in the drifts to keep the dark off.', 'There\'s a goat that climbs to the top of the cliff every evening. I don\'t know why. I respect it.', 'The bronze-men down the lower drifts buy my oil and never say thank you. I sell them the smoky kind.', 'I sent letters home every season. None came back. When the roads open, I suppose I\'ll find out why.', 'My lamp has burned every night for twenty years. People say you can see it from the sea. I hope someone looked.', 'You\'ve got the look of someone who finishes what they start. Good. This mountain has a lot of unfinished things.'] },
      well: { n: 'Gyda', g: ['My grandmother dug this well with the first miners. Rest — the mountain waits.', 'Sit. Iron in the rock, iron in the water — you\'ll leave stronger than you came.', 'You\'re limping on the left. Drink, and we\'ll see about that.', 'Ten gold for the cup, and the mountain throws in the cold for free.'],
        s: ['Grandmother dug this well with a pick and a song. She said the song did most of the work.', 'The water tastes of iron. Halvor says it tastes of rust. Halvor is wrong about most things.', 'When I was small I fell in. Grandmother hauled me out by my braid and told me the well had spat me back because I talked too much.', 'The miners say a drink from here keeps the dust out of your lungs. I can\'t promise that. I can promise it\'s cold.', 'In the long winter the well froze over every night, and every morning I broke the ice with grandmother\'s pick.', 'I keep her pick on the wall. It\'s the heaviest thing I own and the lightest to carry.', 'Halvor and I have been arguing for twenty years. If he ever agrees with me, I\'ll know he\'s ill.', 'There are names scratched in the stone at the bottom of the shaft. I\'ve never read them all. Some things are for the mountain.', 'I trained as a healer in the lowlands, a long time ago. Then the passes closed, and this was where I could help.', 'Go carefully in the deep drifts. The mountain is fair, but it isn\'t kind. Come back up, and I\'ll have water waiting.'] } },
    4: { trader: { n: 'Svala', g: ['Everything here is warm, even the bargains. Mind your fingers.', 'Back from the hot rocks? Your boots are smoking. I sell boots.', 'Ash on the counter, coin in the jar. That\'s how Ashmouth does business.', 'Come in out of the heat — well, out of the worst of it. What do you need?'],
        s: ['I sell glass the mountain made — black, sharp and pretty. Folk on the coast pay well for it, when they can reach me.', 'My hair was brown when I came here. It\'s mostly ash now. I\'ve stopped fighting it.', 'Kolfinna says I should move further from the fire-mountain. I say then I\'d have to sell cold things, and who wants those?', 'The Bergmaster here sweats so much he leaves puddles. In Ashmouth that counts as a fortune.', 'In the long winter Ashmouth was the warmest place in Runeheim. Half the north came here to thaw. I sold a lot of soup.', 'I cooked an egg on a rock outside once, just to see. Then I cooked twenty, and sold them. It\'s on the sign now.', 'The ash makes beautiful sunsets. Every evening I stop and look. It\'s the only thing here I don\'t charge for.', 'I keep a bucket of water by the door at all times. You learn that the first time your stall catches fire.', 'My brother runs a stall in the lowlands. He sends me letters about the rain. I think he does it to be cruel.', 'You\'ve fire in you, I can tell. Just don\'t stand too close to the mountain — it gets jealous.'] },
      well: { n: 'Kolfinna', g: ['Cold water at the foot of a fire-mountain. Every sip is a small miracle.', 'You look baked. Drink, and let the mountain cool you down.', 'The ash can\'t touch this water. Neither can the heat. Sit.', 'Ten gold, and you leave cooler than you came. That\'s Ashmouth\'s best bargain.'],
        s: ['The spring comes up from somewhere deep and cold. Down there, under all this fire, there\'s winter still. I find that comforting.', 'I came to Ashmouth to fetch my sister home. She married the smith instead. I stayed for the well.', 'Svala calls me an old worrier. Somebody has to worry, with the mountain grumbling every night.', 'When the ash falls thick, I cover the well with a lid my husband made. He\'s gone now, but the lid still fits.', 'In the long winter folk said Ashmouth was the lucky fjord. They didn\'t live with the smoke.', 'Every morning I skim the ash off the water with a willow sieve. It takes an hour. It\'s the best hour of the day.', 'The miners come up red as boiled crabs. I send them back down a little paler and a lot happier.', 'There\'s a little fern that grows by the well-ring, the only green for a mile. I talk to it. It\'s doing well.', 'I\'ve seen the mountain throw fire into the sky three times. Each time the well ran colder, as if it was standing guard.', 'Come back whole, that\'s all I ask. The mountain has taken enough brave young folk. It doesn\'t get you.'] } } },
  st: function (ps) { return ps.fjFolk || (ps.fjFolk = {}); },
  talk: function (sc, q, kind) { var D = ZFJF.P[q] && ZFJF.P[q][kind]; if (!D) return false; var ps = sc.playerState, S = ZFJF.st(ps), key = q + kind, R = S[key] || (S[key] = { v: 0, s: 0 }), visit = sc._fjfVisit || (sc._fjfVisit = {});
    var line; if (!visit[key]) { visit[key] = 1; line = D.g[R.v % D.g.length]; R.v++; } else if (R.s < D.s.length) { line = D.s[R.s]; R.s++; } else { line = D.g[R.v % D.g.length]; R.v++; }
    var id = kind === 'trader' ? 'isl_trader' : 'isl_well';
    var act = kind === 'trader' ? { t: '🪙 Trade', f: function () { setTimeout(function () { try { openIslandShop(sc.islData, sc.playerState, sc); } catch (e) {} }, 60); } } : { t: '💧 Drink (heal, 10g)', f: function () { setTimeout(function () { try { sc._useWell(); } catch (e) {} }, 60); } };
    var opts = [act, { t: 'Goodbye', f: function () {} }];
    if (typeof ZDLG !== 'undefined' && ZDLG.on) ZDLG.say(D.n, line, { id: id, icon: kind === 'trader' ? '🪙' : '💧', extra: opts }); else { showNotif(D.n + ': ' + line, '#ffe9a8'); act.f(); }
    return true; } };
(function () { if (!ZFJF.on) return; setTimeout(function () { if (typeof IslandScene === 'undefined' || typeof ZMINE === 'undefined' || !ZMINE.qOf) return; var P = IslandScene.prototype, f0 = P._placeIslandNPCs, c0 = P._checkInteraction;
  var qOf = function (sc) { try { return ZMINE.qOf(sc.castle); } catch (e) { return null; } };
  if (f0) P._placeIslandNPCs = function () { var q = qOf(this); if (!q || !ZFJF.P[q]) return f0.apply(this, arguments); var D = ZFJF.P[q], dt0 = window.domText;
    window.domText = function (sc, x, y, label) { if (label === 'Trader') arguments[3] = D.trader.n; if (label === 'Well-keeper' || label === 'Healing well') arguments[3] = D.well.n; return dt0.apply(this, arguments); };
    try { return f0.apply(this, arguments); } finally { window.domText = dt0; } };
  /* every isle: the people at the landing win over the village's story stone — "[Tab] Geode village" stood over the trader and the well */
  if (P._checkLandmark) { var lm0 = P._checkLandmark; P._checkLandmark = function () { try { var p = this.player, self = this; if (p && (this._islNPCs || []).some(function (n) { return Math.hypot(p.x - n.x, p.y - n.y) < TILE * 1.7; })) { if (this._interactPrompt && this._interactPrompt._lm) { this._interactPrompt.destroy(); this._interactPrompt = null; } return false; } } catch (e) {} return lm0.apply(this, arguments); }; }
  if (c0) P._checkInteraction = function () { var q = qOf(this); if (!q || !ZFJF.P[q] || !this.player || (typeof ZDLG !== 'undefined' && ZDLG.open)) return c0.apply(this, arguments);
    var px = this.player.x, py = this.player.y, near = null, D = ZFJF.P[q]; (this._islNPCs || []).forEach(function (n) { if (!near && Math.hypot(px - n.x, py - n.y) < TILE * 1.7) near = n; });
    if (near && (near.kind === 'trader' || near.kind === 'well')) { var dt0 = window.domText, nm = near.kind === 'trader' ? D.trader.n : D.well.n;
      window.domText = function (sc, x, y, label) { if (label === '[Tab] Trade' || /^\[Tab\] Drink from the well/.test(label)) arguments[3] = '[Tab] Talk to ' + nm; return dt0.apply(this, arguments); };
      var tab = this.keys && this.keys.TAB, hit = false; try { if (tab && Phaser.Input.Keyboard.JustDown(tab)) hit = true; } catch (e) {}
      try { c0.apply(this, arguments); } finally { window.domText = dt0; }
      if (hit) ZFJF.talk(this, q, near.kind); return; }
    return c0.apply(this, arguments); };
}, 40); })();
