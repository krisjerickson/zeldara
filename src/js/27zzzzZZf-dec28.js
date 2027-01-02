// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZZf-dec28.js — Dec 28: KRIS'S PLAY-TEST NOTES (the first hour, again). Off: ?dec28=0. Each part below has its own switch too.
// ║  1. THE QUEST ARROW AND THE GLOW. "i have made brask at the armory my current quest, but it showed me needing to go to the other side
// ║     of the green … also, the building wasn't lit up in yellow for me". The village row "The iron sword, from Brask" still pointed at
// ║     the general store (the sword moved to Brask's armory on Dec 23, and only the Saga's own arrow was told). Every village row now
// ║     points at its building's door, and the building of your current quest glows gold (the story glow) until that quest is done.
// ║     Bible Q-R4 (where a quest points = where the quest is done); the play-test checks it (tests/test_dec28.py).
// ║  2. THE JOURNAL'S "MAKE CURRENT" ALWAYS TAKES THE CLICK ("when the quests pop up after talking to Oswin, i can't select any"): a
// ║     click that lands on a ☆ button's spot counts for it even when an invisible layer sits over the journal.
// ║  3. BRASK TEACHES ("this needs to be dialogue from brask walking you through and waiting for you to do it right, like oswin at the
// ║     beginning"; "he should welcome you as you come in, and ask if you want to buy a sword and for him to give you lessons"; "ok to
// ║     show the shield tutorial when going into the armory for the first time"; "i should not get the notifications off on the side until
// ║     he talks"). See ZBR below.
// ║  4. THE SWING IN THE ARMORY ("i get this rune ring showing, but i don't see the sword swing animation"): the room's walk animation and
// ║     the drill's swing took turns every frame, so the swing restarted every frame and stood on its first picture. The swing now plays
// ║     whole, facing Sven.
// ║  5. THE RING AND THE SHIELD IN THE WORLD ("in the overworld, i don't see these … to remind you of how to create a combo"): the rune
// ║     ring shines after every swing in the world too (it waited for a blow that landed), and the shield's blue bubble is drawn just under
// ║     the hero (it lay under the painted ground).
// ║  6. ZOLDOR LIVES ("our twin should get the animated versions of movement, including for standing still … he does not occupy space"):
// ║     the other twin plays the Gemini strips (breathing while he stands, walking), everywhere he appears; he is solid in the world, in
// ║     the library and in the Hall of Deeds; and when he leaves the library he walks round you, not through you. Every person inside a
// ║     house (the shopkeepers, Oswin in his guild) is solid too.
// ║  7. THINGS STAND ON THE GROUND ("i was able to walk directly through this lamp post"; "you can walk right through pia's tent, and you
// ║     don't get the blue outline"): every standing painted piece — lamp posts, Pia's tent, the notice board, wells, pieces placed one by
// ║     one — is solid where it meets the ground, and hides you (with your outline) when you walk behind it. Bible W8-R2, W4-R2.
// ║  8. THE LAMPS ("the lamp-post is still in front of the well … and there is a random latern hanging on nothing"): a street lamp is never
// ║     stood in front of another standing thing — it steps aside, or goes; the hanging door lanterns with no wall to hang from are gone.
// ║  9. THE OUTLINE ONLY WHERE YOU ARE HIDDEN ("i got a blue outline from just standing in the middle of nowhere … only have the blue
// ║     outline for the part of your hero's body that is actually behind the object"): the ring is cut to the shape of what stands in
// ║     front, as on the old engine — a tree's empty corners no longer count.
// ║ 10. THE RUNE STONES KEEP THEIR LIGHT ("this rune still had its light turn off when i approached it"): a stone's glow over the hero is
// ║     no longer put under him when that would hide it behind its own stone; it dims while he is there instead.
// ║ 11. THE TAPESTRY FROM THE ALTAR ("i should be able to when i get close to the altar").
// ║ 12. CALM MUSIC WHEN THERE IS NO FIGHT ("when going to tumbler pia, you seem to get skirmish music, but we are not in battle"): a
// ║     monster that has merely noticed you no longer starts the skirmish; a blow given or taken does.
// ║ 13. ONE SIZE IN EVERY MOVE ("the shield animation shows zola slightly larger"; "the roll animation … you get much bigger … the hero
// ║     change sizes, even if a movement causes you to crouch or roll"): each strip was scaled so its FIRST frame stood 160 px tall — a
// ║     crouch or a roll that starts low came out big. Each strip is now scaled by its first painted frame's height against the standing
// ║     frame's, so a crouch is shorter and the hero never grows. Bible E8-R3; the play-test measures it.
// ║ 14. OSWIN'S RAVENS WAIT ("he should focus on … my first side quests and now going onto my real quests. this dialogue should wait
// ║     until later"): his Five Tankards asks only once you have been inside your first adventure site.
// ║ 15. THE BIRDS HELD STEADY ("oscillate up and down awkwardly"): tools/critters/crit1228_steady.py holds each strip's body on one spot.
// ═══════════════════════════════════════════════════════════════════════
var ZD28 = { on: !(typeof location !== 'undefined' && /[?&]dec28=0/.test(location.search || '')), R: { x: 20, y: 11 },
  ws: function () { try { return game.scene.getScene('World'); } catch (e) { return null; } },
  S: function (ps) { return typeof ZF170 !== 'undefined' && ps ? ZF170.st(ps) : {}; },
  hasSword: function (ps) { var S = ZD28.S(ps); return !!(S.sw || (typeof ZF170 !== 'undefined' && ZF170.has && ZF170.has(ps, 'iron_sword'))); },
  /* inside an ellipse round (bx,by), and the step goes further in: blocked (a step out of it is always allowed, so no one is ever stuck) */
  into: function (cx, cy, nx, ny, bx, by, rx, ry) { var d1 = Math.pow((nx - bx) / rx, 2) + Math.pow((ny - by) / ry, 2); if (d1 >= 1) return false; var d0 = Math.pow((cx - bx) / rx, 2) + Math.pow((cy - by) / ry, 2); return d1 < d0 - 1e-6; }
};

// ── 1 · the village rows point at their buildings, and the current quest's building glows ──
(function () { if (!ZD28.on) return; setTimeout(function () {
  if (typeof ZQ1223 !== 'undefined' && ZQ1223.village) { var v0 = ZQ1223.village; ZQ1223.village = function (ws, k) { if (k === 'b:sword') return ZQ1223.door(ws, 'armory', 'Brask at the armory — the iron sword and his lesson'); return v0.apply(this, arguments); }; }
  if (typeof ZSG !== 'undefined') {
    if (ZSG.NOTES) ZSG.NOTES.armory = ['The Armory', 'Brask sells the iron sword — and teaches you to use it.'];
    var w0 = ZSG.want; ZSG.want = function (ps) { var L = w0.apply(this, arguments) || []; try { if (ZSG._forced) return L; var t = ZD28.glowType(ps); if (t && L.indexOf(t) < 0) L = L.concat([t]); } catch (e) {} return L; };
  }
}, 60); })();
ZD28.ROWB = { 'b:sword': 'armory', 'b:twin': 'library', 'b:back': 'guild' };
/* the building your current quest is done at (null if it is not a building) */
ZD28.glowType = function (ps) { if (!ps) return null; var now = Date.now(); if (ZD28._gt && now - ZD28._gt.t < 500 && ZD28._gt.k === ps.tracked) return ZD28._gt.v; var v = null, k = ps.tracked, S = ZD28.S(ps);
  try { if (k && ZD28.ROWB[k]) { var done = { 'b:sword': !!S.arm, 'b:twin': (S.twin || 0) >= 2, 'b:back': !!S.out }[k]; if (!done) v = ZD28.ROWB[k]; }
    else if (k) { var ws = ZD28.ws(), T = ws && typeof ZJOUR !== 'undefined' && ZJOUR.sideT ? ZJOUR.sideT(ws) : null; if (T && ws.buildings) { var b = ws.buildings.find(function (b) { var dx = b.worldX + b.w * TILE / 2, dy = b.worldY + (b.h + 1) * TILE; return Math.hypot(T.x - dx, T.y - dy) < TILE * 2.5; }); if (b) v = b.type; } } } catch (e) {}
  ZD28._gt = { t: now, k: k, v: v }; return v; };

// ── 2 · "☆ Make current" takes the click wherever it lands on the button ──
(function () { if (!ZD28.on || typeof window === 'undefined') return;
  window.addEventListener('pointerup', function (e) { try { var M = document.getElementById('modal-quests'); if (!M || M.style.display === 'none' || getComputedStyle(M).display === 'none') return;
      var L = [].slice.call(M.querySelectorAll('.zj-trk')), x = e.clientX, y = e.clientY, b = L.find(function (b) { var r = b.getBoundingClientRect(); return r.width && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; }); if (!b) return;
      var top = document.elementFromPoint(x, y); if (top && (top === b || b.contains(top))) return;      /* the button takes its own click */
      ZD28._jc = (ZD28._jc || 0) + 1; b.click(); } catch (er) {} }, true); })();

// ── 3 · BRASK TEACHES ──
// First time in the armory on Oswin's errand: Brask welcomes you. With your shield on your arm he walks you through raising it and the
// perfect block on Sven, the training dummy, waiting for each to be done right (the task stays in a line at the top). Then he offers the
// iron sword (35 gold, with his lesson): buy it there and then, or later at his counter — once it is yours he walks you through the swing
// and the combo. Only when he has spoken do the lesson cards come (in the Help list). ZBR.on: the switch.
var ZBR = { on: ZD28.on,
  active: function (sc) { try { var ps = sc.worldScene.playerState, S = ZD28.S(ps); return !!(sc.building && sc.building.type === 'armory' && S.err && !S.arm); } catch (e) { return false; } },
  st: function (sc) { return sc._zbr || (sc._zbr = { step: '', hits: 0, blk: 0, thw: 0, early: 0, held: 0, hintT: 0 }); },
  say: function (L, done, extra) { L = [].concat(L); var i = 0, nx = function () { if (i >= L.length) { if (done) done(); return; } var last = i === L.length - 1, t = L[i++];
      if (typeof ZDLG !== 'undefined' && ZDLG.on) ZDLG.say('Sergeant Brask', t, { id: 'npc_armory', icon: '⚔️', extra: last ? extra : undefined, done: nx }); else { showNotif('⚔️ Brask: ' + t, '#ffe9a8'); nx(); } }; nx(); },
  task: function (t) { var el = document.getElementById('zbr-task'); if (!t) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement('div'); el.id = 'zbr-task'; el.style.cssText = 'position:fixed;left:50%;top:64px;transform:translateX(-50%);z-index:960;padding:8px 16px;border-radius:10px;background:rgba(14,18,26,.9);border:1px solid rgba(127,245,230,.55);color:#e8fbff;font:600 15px "Segoe UI",sans-serif;box-shadow:0 4px 18px rgba(0,0,0,.5);pointer-events:none;max-width:80vw;text-align:center'; document.body.appendChild(el); }
    el.textContent = '⚔️ ' + t; },
  hint: function (sc, t) { var B = ZBR.st(sc), now = Date.now(); if (now - B.hintT < 5000 || (typeof ZDLG !== 'undefined' && ZDLG.open)) return; B.hintT = now; ZBR.say(t); },
  start: function (sc) { var B = ZBR.st(sc); if (B.started) return; B.started = 1; var ps = sc.worldScene.playerState, sh = !!(ps.equip && ps.equip.shield), sw = ZD28.hasSword(ps);
    var L = ['Welcome to my armory! Sergeant Brask — I kept the old Guard\'s blades, and now I keep everyone\'s.'];
    if (sh) { L.push('Oswin sent you, I\'d wager. Before we talk iron — that shield on your arm. Let\'s see you use it. Sven here will help: he\'s my training dummy, and he hits back.'); ZBR.say(L, function () { ZBR.shield(sc); }); }
    /* Jan 1 (Kris: "if you just have the sword but not shield when going to the armory, have brask say something about coming back to him when you have a
       shield to learn how to use it properly") */
    else { L.push('Oswin sent you, I\'d wager.'); if (sw) { ps.brNoShield = 1; } if (sw) L.push('A sword and no shield? Half a fighter, that. Come back to me when you\'ve a shield on your arm, and I\'ll teach you to use it properly — raising it, and the perfect block.'); ZBR.say(L, function () { ZBR.after(sc); }); } },
  shield: function (sc) { var B = ZBR.st(sc); B.step = 'raise'; B.held = 0; ZBR.say('Hold Shift and your shield comes up. Raise it now, and hold it.'); ZBR.task('Hold Shift — raise your shield'); },
  after: function (sc) { var ps = sc.worldScene.playerState; if (ZD28.hasSword(ps)) return ZBR.sword(sc, true); ZBR.offer(sc); },
  offer: function (sc) { var B = ZBR.st(sc), ps = sc.worldScene.playerState, P = (ITEMS.iron_sword && ITEMS.iron_sword.buy) || 35; B.step = 'offer'; ZBR.task('');
    ZBR.say('Now — you\'ll want a proper blade. The iron sword, ' + P + ' gold. Buy it and I\'ll teach you to swing it like a soldier, here and now.', function () { if (B.step === 'offer') { B.step = 'wait'; ZBR.task('Buy the iron sword from Brask ([Tab] at his counter)'); } },
      [{ t: '⚔ Buy the iron sword — ' + P + ' gold', f: function () { setTimeout(function () { ZBR.buy(sc); }, 50); } }, { t: 'Not yet', f: function () { setTimeout(function () { B.step = 'wait'; ZBR.say('The counter\'s right here when you\'re ready — [Tab] at me.'); ZBR.task('Buy the iron sword from Brask ([Tab] at his counter)'); }, 50); } }]); },
  buy: function (sc) { var ps = sc.worldScene.playerState, P = (ITEMS.iron_sword && ITEMS.iron_sword.buy) || 35, B = ZBR.st(sc);
    if ((ps.gold || 0) < P) { B.step = 'wait'; ZBR.say('You\'re ' + (P - (ps.gold || 0)) + ' gold short. Come back when your purse is heavier — the sword will wait.'); ZBR.task('Bring ' + P + ' gold for the iron sword'); return; }
    try { window._buyItem('iron_sword', P); } catch (e) {} if (ZD28.hasSword(ps)) ZBR.sword(sc, false); },
  sword: function (sc, had) { var B = ZBR.st(sc); if (B.step === 'swing' || B.step === 'combo' || B.step === 'done') return; B.step = 'swing'; B.hits = 0; sc._arm && (sc._arm.best = 0);
    ZBR.say([had ? 'And you\'ve the iron already. Good.' : 'There — it\'s yours. Feel the weight? That\'s good iron.', 'Walk up to Sven and swing at him — Space.']); ZBR.task('Walk up to Sven and swing — Space'); },
  done: function (sc) { var B = ZBR.st(sc), ws = sc.worldScene, ps = ws.playerState, S = ZD28.S(ps); B.step = 'done'; ZBR.task('');
    S.arm = 1; S.sw = 1; S.drill = 1; ZBR._teach = 1; try { ['r_sword', 'r_parry'].forEach(function (k) { ZLES.teach(k, true); }); } catch (e) {} ZBR._teach = 0;
    ZBR.say(['That\'s the chain — on the beat, every blow. Sven\'s seen worse, but never from a first-timer.', 'Shield up as the blow lands, and strike on the ring. Now go and show the wolves.'], function () { try { if (ZF170.check) ZF170.check(ws); } catch (e) {} }); },
  /* every frame in the armory, after the drill's own tick */
  tick: function (sc, dt) { if (!ZBR.active(sc)) { if (sc._zbr && sc._zbr.step !== 'done') ZBR.task(''); return; } var B = ZBR.st(sc), A = sc._arm; if (!A) return; if (typeof ZDLG !== 'undefined' && ZDLG.open) return;
    if (!B.started) { B.wait = (B.wait || 0) + dt; if (B.wait > 0.5) ZBR.start(sc); return; }
    if (B.step === 'raise') { if (sc._shielding) B.held += dt; else B.held = 0; if (B.held > 0.6) { B.step = 'block'; B.blk = 0; ZBR.say(['Good — steady. Now Sven swings back. Watch for the gold "!" over him, stand close, and raise the shield as his blow lands.']); ZBR.task('Stand by Sven — block his swing (Shift as the "!" ends)'); } }
    else if (B.step === 'block') { if (A.perfect >= 1) ZBR.blocked(sc, true); else if (B.blk >= 1) { B.step = 'perfect'; ZBR.say('That\'s a block. Now a perfect one: wait… wait… and raise it right as his arm comes down — not before.'); ZBR.task('A perfect block — Shift just as Sven\'s blow lands'); } }
    else if (B.step === 'perfect') { if (A.perfect >= 1) ZBR.blocked(sc, true); }
    else if (B.step === 'wait') { if (ZD28.hasSword(sc.worldScene.playerState)) ZBR.sword(sc, false); }
    else if (B.step === 'swing') { if (B.hits >= 1 && !(A.atk > 0)) { B.step = 'combo'; A.best = 0; ZBR.say(['A clean blow. Now watch: after each swing a ring of runes shines round you, just for a beat.', 'Strike again while it shines — and again. Three blows on the beat is a combo.']); ZBR.task('Three swings on the ring of runes — a combo'); } }
    else if (B.step === 'combo') { if (A.best >= 3 && !(A.atk > 0)) ZBR.done(sc); else if (B.hits >= 7 && B.hits % 4 === 3) ZBR.hint(sc, 'Too quick — or too slow. Swing, wait for the ring to shine, then strike while it does.'); } },
  blocked: function (sc) { var B = ZBR.st(sc); B.step = 'shdone'; ZBR.task(''); ZBR.say('That\'s a perfect block! No hurt to you, the brute stumbles, and your next swing can\'t miss.', function () { ZBR.after(sc); }); }
};
(function () { if (!ZBR.on) return; setTimeout(function () { if (typeof BuildingScene === 'undefined' || typeof ZARM === 'undefined') return; var B = BuildingScene.prototype;
  /* the drill's card and its own ending wait for Brask */
  var cd0 = ZARM.card; ZARM.card = function (sc) { if (ZBR.active(sc)) return; return cd0.apply(this, arguments); };
  var sy0 = ZARM.say; ZARM.say = function (sc, x, y, t) { try { var Z = sc._zbr; if (Z) { t = String(t); if (/^-\d|Combo/.test(t)) Z.hits++; else if (/Blocked/.test(t)) Z.blk++; else if (/Thwack/.test(t)) { Z.thw++; if (Z.step === 'block' || Z.step === 'perfect') ZBR.hint(sc, 'Shield up before his blow lands — hold Shift as the "!" fades.'); } if (/a little later/.test(t) && Z.step === 'perfect') ZBR.hint(sc, 'Too early — a heartbeat later. Raise it just as the blow falls.'); } } catch (e) {} return sy0.apply(this, arguments); };
  var tk0 = ZARM.tick; ZARM.tick = function (sc, dt) { var A = sc._arm, Z = sc._zbr, on = ZBR.active(sc);
    if (A && on) { A.done = true; if (!Z || (Z.step !== 'block' && Z.step !== 'perfect')) { A.blowT = Math.max(A.blowT, 0.6); if (A.tell >= 0) { A.tell = -1; if (A.mark) { A.mark.destroy(); A.mark = null; } } } }
    if (A && A.atk > 0 && typeof ZDLG !== 'undefined' && ZDLG.open) { A.atk = Math.max(0, A.atk - dt); try { _heroAnimate(sc, sc.bSprite, sc.bWalkSt, 0, 0, dt, Math.max(0.01, A.atk), 0); } catch (e) {} }
    var r = tk0.apply(this, arguments); try { if (on) ZBR.tick(sc, dt); } catch (e) { console.warn('ZBR', e); } return r; };
  /* the old entry speech (two lines and done) gives way to the lesson */
  if (typeof ZF170 !== 'undefined' && ZF170.enter) { var en0 = ZF170.enter; ZF170.enter = function (ws, b) { try { var sc = game.scene.getScene('Building'); if (b && b.type === 'armory' && sc && sc._arm && ZBR.active(sc)) { var Z = ZBR.st(sc); if (Z.step === 'wait' || Z.step === 'offer') ZBR.sword(sc, false); return; } } catch (e) {} return en0.apply(this, arguments); }; }
  /* no lesson cards about the sword or the block before Brask has taught them */
  if (typeof ZLES !== 'undefined' && ZLES.teach) { var te0 = ZLES.teach; ZLES.teach = function (id) { try { if ((id === 'r_sword' || id === 'r_parry' || id === 'r_follow') && !ZBR._teach) { var ws = ZD28.ws(), S = ws && ZD28.S(ws.playerState); if (S && S.err && !S.drill && !S.arm) return false; } } catch (e) {} return te0.apply(this, arguments); }; }
  var c0 = B.create; B.create = function () { var r = c0.apply(this, arguments); try { this._zbr = null; if (!(this.building && this.building.type === 'armory')) ZBR.task(''); else this.events.once('shutdown', function () { ZBR.task(''); }); } catch (e) {} return r; };
}, 80); })();

// ── 4 · the swing in the armory plays whole, facing Sven ──
(function () { if (!ZD28.on) return; setTimeout(function () { if (typeof _heroAnimate !== 'function' || typeof ZARM === 'undefined') return;
  var a0 = _heroAnimate; _heroAnimate = function (scene, sprite, st, vx, vy, dt, atk) { if (scene && scene._arm && scene._arm.atk > 0 && !(atk > 0) && sprite === scene.bSprite && !(typeof ZDLG !== 'undefined' && ZDLG.open)) return; return a0.apply(this, arguments); };
  var t0 = ZARM.tick; ZARM.tick = function (sc, dt) { var A = sc._arm, was = A && A.atk; var r = t0.apply(this, arguments); try { if (A && A.atk > 0 && !(was > 0) && sc.bWalkSt) { var dx = A.D.x - sc.bx, dy = A.D.y - sc.by; sc.bWalkSt.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : (dy < 0 ? 'up' : 'down'); sc.bdir = sc.bWalkSt.dir; } } catch (e) {} return r; };
}, 90); })();

// ── 5 · the rune ring after every swing in the world; the shield's bubble under the hero, not under the ground ──
(function () { if (!ZD28.on) return; setTimeout(function () {
  if (typeof ZHit !== 'undefined' && typeof ZRHY !== 'undefined') { var sw0 = ZHit.swing; ZHit.swing = function () { var r = sw0.apply(ZHit, arguments); try { var S = ZRHY.S, C = S.cur; if (C && !C.hit && ZRHY.has(S.kind)) { C.hit = true; S.hitT = C.t; } } catch (e) {} return r; }; }
  if (typeof _heroShieldTick === 'function') { var sh0 = _heroShieldTick; _heroShieldTick = function (scene) { var r = sh0.apply(this, arguments); try { var R = scene._shieldRing, C = scene.player && scene.player.cont; if (R && C && R.visible) R.setDepth(C.depth - 0.0002); } catch (e) {} return r; }; }
}, 90); })();

// ── 6 · ZOLDOR LIVES: the other twin (and anyone drawn from the heroes' sheets who is not you) plays the Gemini strips ──
// ZAtlas.set(img, 'hero_m'|'hero_f', anim, facing, frame) outside the hero's own path registers the picture; a light loop then plays the
// strip of that move on it at the game's clock (idle breathes, walk steps), at the painted picture's size and feet.
ZD28.NPC = [];
ZD28.FACE = { f: 'f', s: 's', b: 'b', q: 'f' };
ZD28.npcSet = function (img, ch, anim, f) { if (!img || !img.scene || typeof ZGEM === 'undefined' || !ZGEM.on || !ZGEM.idx) return; var fc = ZD28.FACE[f]; if (!fc) return; var mv = anim + '_' + fc;
  if (!(ZGEM.idx[ch] && ZGEM.idx[ch][mv])) { if (img._zgN) img._zgN.mv = null; return; }
  var N = img._zgN; if (!N) { N = img._zgN = { img: img, ch: ch }; ZD28.NPC.push(N); } if (N.mv !== mv) { N.mv = mv; N.anim = anim; N.t0 = Date.now(); } N.ch = ch; ZD28.npcDraw(N); };
ZD28.npcDraw = function (N) { var img = N.img; if (!img.scene || !N.mv) return; var E = ZGEM.tex(img.scene, N.ch, N.mv); if (!E) return; var k = ZGEM.key(N.ch, N.mv), t = (Date.now() - N.t0) / 1000, n = E.n, j;
  if (E.loop) { var base = N.anim.split('_')[0], per = ZGEM.CYC[base] || 0.3, c = per * ((typeof ZAtlas !== 'undefined' && ZAtlas.count(N.ch, N.anim, N.mv.slice(-1))) || 4); if (base === 'idle' || base === 'rest' || base === 'sleep') c = Math.max(ZGEM.IDLE_MIN, c); j = Math.floor(t / c * n) % n; }
  else { var a = E.act || [0, n - 1]; j = Math.min(a[1], a[0] + Math.floor(Math.min(1, t / 0.6) * (a[1] - a[0] + 0.999))); }
  var C = ZAtlas.META && ZAtlas.META.chars[N.ch], h0 = (C && C.h0) || 112, K = h0 / (E.body || 160) * ZD28.k(N.ch, N.mv);
  if (img._zgLast === undefined || Math.abs(img.scaleX - img._zgLast) > 1e-6) img._zgBase = img.scaleX;      /* the caller set the painted size: remember it */
  if (img.texture.key !== k || img.frame.name !== j) img.setTexture(k, j);
  var s = img._zgBase * K; img.setScale(s, s * Math.sign(img.scaleY || 1)); img._zgLast = img.scaleX; img.setOrigin(img.flipX ? 1 - E.ax : E.ax, E.ay); img._zgNpc = 1; };
ZD28.npcLoop = function () { try { ZD28.NPC = ZD28.NPC.filter(function (N) { return N.img && N.img.scene; }); ZD28.NPC.forEach(function (N) { if (N.img.visible) ZD28.npcDraw(N); }); } catch (e) {} if (typeof requestAnimationFrame === 'function') requestAnimationFrame(ZD28.npcLoop); else setTimeout(ZD28.npcLoop, 33); };
/* 13 · the strip's size: its first painted frame against the standing one (a crouch, a roll, a low start is shorter; nobody grows) */
ZD28._k = {};
ZD28.k = function (ch, mv) { var key = ch + '|' + mv; if (ZD28._k[key] !== undefined) return ZD28._k[key]; var v = 1;
  try { var F = ZAtlas.META.frames, i = mv.lastIndexOf('_'), a = mv.slice(0, i), f = mv.slice(i + 1), A = F[ch + '/' + a + '/' + f + '/0'], I = F[ch + '/idle/' + f + '/0'] || F[ch + '/idle/f/0']; if (A && I && I[4] > 0) v = Math.max(0.5, Math.min(1.45, A[4] / I[4])); } catch (e) {}
  return (ZD28._k[key] = v); };
(function () { if (!ZD28.on) return; setTimeout(function () { if (typeof ZAtlas === 'undefined' || typeof ZGEM === 'undefined' || !ZGEM.on) return;
  var h0 = ZAtlas.hero; ZAtlas.hero = function () { ZD28._inHero = (ZD28._inHero || 0) + 1; try { return h0.apply(this, arguments); } finally { ZD28._inHero--; } };
  var s0 = ZAtlas.set; ZAtlas.set = function (img, ch, anim, f, i) { var r = s0.apply(this, arguments); try { if (!ZD28._inHero && (ch === 'hero_m' || ch === 'hero_f') && img && img.scene && img.type === 'Image') ZD28.npcSet(img, ch, anim, f); } catch (e) {} return r; };
  /* the hero's own strips: the same size rule */
  var ap0 = ZGEM.apply; ZGEM.apply = function (scene, sprite, st) { var r = ap0.apply(this, arguments); try { if (r && st && st.gem) { var who = typeof _heroWho === 'function' ? _heroWho(scene) : 'm', k = ZD28.k('hero_' + who, st.gem); if (k !== 1) sprite.setScale(sprite.scaleX * k, sprite.scaleY * k); } } catch (e) {} return r; };
  ZD28.npcLoop(); }, 100); })();

// ── 6b · people are solid everywhere: in the houses and the Hall of Deeds as in the world; the twin walks round you ──
ZD28.people = function (sc, skip) { var out = [], P = sc.bCont || (sc.player && sc.player.cont);
  ZD28.NPC.forEach(function (N) { var im = N.img; if (im.scene === sc && im.visible && im.alpha > 0.3 && im !== skip) out.push({ x: im.x, y: im.y - 3 }); });
  sc.children.list.forEach(function (o) { if (o === P || o === skip || !o.visible || o._zgN || (o.type !== 'Image' && o.type !== 'Sprite') || !o.texture) return; var k = o.texture.key || ''; if (!/^(za_heroes|za_village|zgem_)/.test(k)) return;
    var fy = o.y - (o.originY - 1) * 0 ; out.push({ x: o.x, y: fy - 3 }); });
  if (sc.sys && sc.sys.settings.key === 'Building' && sc.npcX !== undefined && sc._npcSolid !== false) out.push({ x: sc.npcX, y: sc.npcY });
  return out; };
(function () { if (!ZD28.on) return; setTimeout(function () { var R = ZD28.R;
  if (typeof BuildingScene !== 'undefined') { var B = BuildingScene.prototype, cg0 = B._canGoB; B._canGoB = function (nx, ny) { if (!cg0.apply(this, arguments)) return false; try { var cx = this.bx, cy = this.by; if (this._zd28T !== this.game.loop.frame) { this._zd28T = this.game.loop.frame; this._zd28P = ZD28.people(this); }
        for (var i = 0; i < this._zd28P.length; i++) { var b = this._zd28P[i]; if (ZD28.into(cx, cy, nx, ny, b.x, b.y, R.x, R.y)) return false; } } catch (e) {} return true; }; }
  if (typeof GloryRoomScene !== 'undefined') { var G = GloryRoomScene.prototype, so0 = G._solid; G._solid = function (x, y) { if (so0.apply(this, arguments)) return true; try { var cx = this.bx, cy = this.by; if (this._zd28T !== this.game.loop.frame) { this._zd28T = this.game.loop.frame; this._zd28P = ZD28.people(this); }
        for (var i = 0; i < this._zd28P.length; i++) { var b = this._zd28P[i]; if (ZD28.into(cx, cy, x, y, b.x, b.y, R.x * 1.6, R.y * 1.6)) return true; } } catch (e) {} return false; }; }      /* the hall is drawn 1.6× larger */
  if (typeof ZPT1227 !== 'undefined' && ZPT1227.bodies) { var bo0 = ZPT1227.bodies; ZPT1227.bodies = function (ws) { var L = bo0.apply(this, arguments); try { ZD28.NPC.forEach(function (N) { var im = N.img; if (im.scene !== ws || !im.visible) return; if (L.some(function (b) { return Math.abs(b.x - im.x) < 10 && Math.abs(b.y - im.y) < 16; })) return; L.push({ x: im.x, y: im.y - 3 }); }); } catch (e) {} return L; }; }
  /* the twin leaving the library: round you, never through you */
  if (typeof ZST1223 !== 'undefined') ZST1223.twinWalk = function (sc, U) { var fin = function () { if (U.done) { var f = U.done; U.done = null; f(); } };
    try { sc.cameras.main.fadeIn(220, 0, 0, 0); var ps = sc.worldScene.playerState, O = typeof ZGR153 !== 'undefined' ? ZGR153.twin(ps) : null, ex = sc._imap && sc._imap.spawn; if (!O || !ex || typeof ZAtlas === 'undefined') return fin();
      var im = sc.add.image(U.x + 18, U.y + 6, '__WHITE').setOrigin(0.5, 1); if (!ZAtlas.set(im, O.ch, 'idle', 'f', 0)) { im.destroy(); return fin(); } im.setScale(ZAtlas.heroK()); im.setDepth(im.y);
      var pts = [{ x: U.x + 18, y: U.y + 30 }, { x: ex.x, y: U.y + 30 }, { x: ex.x, y: ex.y + 40 }], i = 0, t = 0, SP = 110, wait = 0.35, stuck = 0, RX = 30, RY = 16;
      sc.events.on('update', function (tt, dms) { var dt = (dms || 16) / 1000; if (!im.scene) return; if (wait > 0) { wait -= dt; return; } var P = pts[i]; if (!P) return; t += dt;
        var dx = P.x - im.x, dy = P.y - im.y, d = Math.hypot(dx, dy), st = SP * dt; if (d <= st + 1) { im.x = P.x; im.y = P.y; i++; if (i >= pts.length) sc.tweens.add({ targets: im, alpha: 0, duration: 300, onComplete: function () { im.destroy(); fin(); } }); return; }
        var ux = dx / d, uy = dy / d, hx = sc.bx, hy = sc.by, qx = im.x - hx, qy = im.y - hy, e = Math.hypot(qx / RX, qy / RY);
        if (e < 1.9) { var tx = -qy, ty = qx, sgn = (tx * ux + ty * uy) >= 0 ? 1 : -1, w = Math.max(0, (1.9 - e) / 0.9); ux = ux * (1 - w) + (tx / (Math.hypot(tx, ty) || 1)) * sgn * w + (qx / (Math.hypot(qx, qy) || 1)) * w * 0.6; uy = uy * (1 - w) + (ty / (Math.hypot(tx, ty) || 1)) * sgn * w + (qy / (Math.hypot(qx, qy) || 1)) * w * 0.6; var L = Math.hypot(ux, uy) || 1; ux /= L; uy /= L; }
        var nx = im.x + ux * st, ny = im.y + uy * st; if (Math.pow((nx - hx) / RX, 2) + Math.pow((ny - hy) / RY, 2) < 1) { stuck += dt; if (stuck > 2.5 && i === pts.length - 1) { i = pts.length; sc.tweens.add({ targets: im, alpha: 0, duration: 300, onComplete: function () { im.destroy(); fin(); } }); } return; }
        stuck = 0; im.x = nx; im.y = ny; im.setDepth(im.y + 1); var dir = Math.abs(ux) > Math.abs(uy) ? 's' : (uy < 0 ? 'b' : 'f'); ZAtlas.set(im, O.ch, 'walk', dir, Math.floor(t * 8) % 6); im.setFlipX(dir === 's' && ux < 0); });
      sc.events.once('shutdown', function () { try { im.destroy(); } catch (e) {} fin(); });
      if (typeof showNotif === 'function') try { showNotif('💬 ' + O.name + ': "Come on — outside!"', '#ffe9a8'); } catch (e) {} } catch (e) { fin(); } };
}, 110); })();

// ── 7 · standing painted pieces are solid where they meet the ground, and hide you with your outline ──
ZD28.FLAT = /target|rug|carpet|mat_|path|flower|tuft|puddle|glyph|inlay|rn_green|rn_circle|rn_stage|shadow|leaf|grass|dig|toadstool|petal|moss|pebble|plank_floor|floor/;
ZD28.standing = function (o) { if (!o || !o.visible || o.type !== 'Image' || !o.texture || o.blendMode !== 0 || o.alpha < 0.3) return false; var k = o.texture.key || ''; if (!/^(zs_|z3_)/.test(k) || ZD28.FLAT.test(k)) return false;
  return o.depth >= 1 && o.depth <= 11 && (o.displayHeight || 0) >= 40 && o.originY >= 0.85; };
ZD28.foot = function (o) { var dw = o.displayWidth, dh = o.displayHeight, big = dw > 110 && dh > 110, rx = big ? Math.min(150, dw * 0.4) : Math.max(9, Math.min(48, dw * 0.32)), ry = big ? Math.min(44, dh * 0.16) : Math.max(5, Math.min(14, dh * 0.09)); return { x: o.x + (0.5 - o.originX) * dw, y: o.y - ry * 0.7 - (o.originY < 1 ? (1 - o.originY) * dh : 0), rx: rx, ry: ry, o: o }; };
ZD28.solids = function (ws) { var f = ws.game.loop.frame, P = ws.player; if (ws._zd28S && f - ws._zd28S.f < 20 && Math.hypot(P.x - ws._zd28S.x, P.y - ws._zd28S.y) < 120) return ws._zd28S.L; var L = [];
  ws.children.list.forEach(function (o) { if (Math.abs(o.x - P.x) > 320 || Math.abs(o.y - P.y) > 320) return; if (ZD28.standing(o)) L.push(ZD28.foot(o)); });
  ws._zd28S = { f: f, x: P.x, y: P.y, L: L }; return L; };
(function () { if (!ZD28.on) return; setTimeout(function () {
  if (typeof ZST1223 !== 'undefined') { ZST1223.STAND = /^(zs_|z3_)/; var c0 = ZST1223.cover; ZST1223.cover = function (ws) { try { if (!ws._zd28cv) { ws._zd28cv = 1; ws.children.list.forEach(function (o) { if (o.texture && /^z3_/.test(o.texture.key || '')) o._zcvNo = 0; }); } } catch (e) {} return c0.apply(this, arguments); }; }
  if (typeof WorldScene === 'undefined') return; var W = WorldScene.prototype, cg0 = W._canGo;
  W._canGo = function (nx, ny, mount) { if (!cg0.apply(this, arguments)) return false; try { var P = this.player; if (!P || Math.abs(nx - P.x) > 90 || Math.abs(ny - P.y) > 90 || (this.playerState && this.playerState.flying)) return true;      /* run 10: a slow frame's step can be 30-80 px; only a jump (a teleport) skips the footprints */
      var L = ZD28.solids(this); for (var i = 0; i < L.length; i++) { var s = L[i]; if (!s.o.scene || !s.o.visible) continue; if (ZD28.into(P.x, P.y, nx, ny, s.x, s.y, s.rx + 6, s.ry + 3)) return false; } } catch (e) {} return true; };
  var u0 = W.update; W.update = function () { var r = u0 ? u0.apply(this, arguments) : undefined; try { var f = this.game.loop.frame; if (f % 30 === 7) { ZD28.lamps(this); this.children.list.forEach(function (o) { if (o.type === 'Image' && o.texture && /^z3_/.test(o.texture.key || '') && !o._zcv && o.blendMode === 0 && o.depth >= 1 && o.depth <= 10.5 && (o.displayHeight || 0) >= 60 && !ZD28.FLAT.test(o.texture.key)) { o._zcvNo = 0; o._zcv = true; } }); } ZD28.hurtWatch(this); } catch (e) {} return r; };
}, 120); })();

// ── 8 · the lamps: never stood in front of another standing thing; no lantern hanging on nothing ──
ZD28.HANG = /lt7_lanterns_2|vl9_lamp_[1278]/;
ZD28.lampKill = function (Q, im) { [im._v160g, im._v161p, im].forEach(function (o) { try { if (o) o.destroy(); } catch (e) {} }); Q.lamps = Q.lamps.filter(function (x) { return x !== im; }); };
ZD28.lamps = function (ws) { var Q = ws._v160, P = ws.player; if (!Q || !Q.lamps || !P) return; var moved = 0, L = ws.children.list;
  Q.lamps.slice().forEach(function (im) { if (!im.scene || Math.abs(im.x - P.x) > 560 || Math.abs(im.y - P.y) > 420) return; var k = (im.texture && im.texture.key) || '';
    if (im._v160 === 'door' && ZD28.HANG.test(k)) { ZD28.lampKill(Q, im); ZD28.lampLog = (ZD28.lampLog || 0) + 1; return; }
    var hw = Math.max(10, im.displayWidth * 0.3), overAt = function (x, y) { return L.find(function (o) { if (o === im || o === im._v160g || o === im._v161p || !o.visible || o.type !== 'Image' || !o.texture || o.blendMode !== 0) return false; var ok = o.texture.key || ''; if (/lt7_|vl9_lamp|glow/.test(ok)) return false;
        if (!(/^(zs_|z3_|wc\d)/.test(ok)) || ZD28.FLAT.test(ok) || (o.displayHeight || 0) < 56 || o.depth < 1 || o.depth > 11) return false; var ow = o.displayWidth * 0.42, dy = y - o.y; return Math.abs(o.x - x) < ow + hw && dy > -o.displayHeight * 0.45 && dy < 70; }); };
    var over = overAt(im.x, im.y); if (!over) return;
    var C = []; [1, -1].forEach(function (sd) { C.push(over.x + sd * (over.displayWidth * 0.42 + hw + 14)); }); C.sort(function (a, b) { return Math.abs(a - im.x) - Math.abs(b - im.x); });
    [0, 26, -26].forEach(function (dy) { C.slice(0, 2).forEach(function (x) { C.push(x + 0.0001 * dy); }); });
    var done = false; for (var t = 0; t < 2 && !done; t++) { [0, 28, -28].some(function (dy) { var nx = C[t], ny = im.y + dy; if (overAt(nx, ny) || (ws._canGo && !ws._canGo(nx, ny, null))) return false;
        var dx = nx - im.x; [im, im._v160g, im._v161p].forEach(function (o) { if (o) { o.x += dx; o.y += dy; } }); if (im._v161p && im._v161p._base) { im._v161p._base.x = im._v161p.x; im._v161p._base.y = im._v161p.y; } if (dy && typeof WR_DEPTH === 'function') im.setDepth(WR_DEPTH(im.y)); done = true; moved++; return true; }); }
    if (!done) ZD28.lampKill(Q, im); });
  return moved; };

// ── 9 · the outline only where you are hidden (Phaser 4: the ring is cut by the pictures in front, through render textures) ──
(function () { if (!ZD28.on) return; setTimeout(function () { if (typeof ZOL === 'undefined' || typeof ZENG === 'undefined' || !ZENG.v4) return;
  ZOL._covers = function (o, b) { try { if (o._zolPart) return true; return (o.displayHeight || 0) >= (b.bt - b.y) * 0.5; } catch (e) { return false; } };
  var d0 = ZOL._draw; ZOL._draw = function (scene, cont, parts, b, S, depth) { var r = d0.apply(this, arguments); try { if (ZD28.olCutOn === false || !S.rt || !S.rt.visible || S.front.some(function (o) { return o._zolPart; })) return r;
      var rt = S.rt, m = S.mrt, x0 = rt.x, y0 = rt.y, w = rt.width, h = rt.height; if (m.width < w || m.height < h) m.resize(Math.max(w, m.width), Math.max(h, m.height));
      var inv = S.inv4; if (!inv || !inv.scene) { inv = S.inv4 = scene.add.renderTexture(0, 0, w, h).setOrigin(0, 0).setVisible(false); inv._zolSkip = true; } if (inv.width < w || inv.height < h) inv.resize(Math.max(w, inv.width), Math.max(h, inv.height));
      m.clear(); S.front.forEach(function (o) { ZOL._d(m, o, -x0, -y0); });      /* Dec 28 night: a game object drawn into a render texture is moved BY x, y (an offset), not to it — at o.x − x0 the pictures landed off the texture, the mask was empty, and the whole ring was erased (Kris: "the blue outline … got removed") */
      inv.clear(); inv.fill(0xffffff, 1); if (inv.render) inv.render(); ZOL._e(inv, m, 0, 0); ZOL._e(rt, inv, 0, 0); ZD28.olCut = (ZD28.olCut || 0) + 1; } catch (e) { ZD28.olErr = e && e.message; } return r; };
}, 130); })();

// ── 10 · a glowing stone keeps its light: its glow dims over the hero instead of going under its own stone ──
(function () { if (!ZD28.on || typeof ZPT1227 === 'undefined') return; setTimeout(function () {
  ZPT1227.glowGuard = function (ws) { try { if (!ws.player || !ws.player.cont) return; var c = ws.player.cont, hd = c.depth, B = ZPT1227.heroBox(ws), P = ws.player, L = ws.children.list;
    ZPT1227.adds(ws).forEach(function (o) { if (!o.scene || !o.visible || o._zd28isCore) return; var far = Math.abs(o.x - P.x) > 400 || Math.abs(o.y - P.y) > 400;
      var dw = o.displayWidth, dh = o.displayHeight, x0 = o.x - o.originX * dw, y0 = o.y - o.originY * dh, over = !far && !(x0 + dw < B.x || x0 > B.r || y0 + dh < B.y || y0 > B.b), base = o._pt1227d !== undefined ? o._pt1227d : o.depth, K = o._zd28core;
      var coreOff = function () { if (K && K.visible) K.setVisible(false); };
      if (!over || base < hd - 0.0004) { if (o._pt1227d !== undefined) { o.setDepth(o._pt1227d); o._pt1227d = undefined; } coreOff(); return; }
      var lo = hd - 0.0005; if (o._pt1227d === undefined) o._pt1227d = o.depth; o.setDepth(lo);      /* never over the hero (B6-R) */
      /* would that put it under its own stone (or house)? then the stone keeps a small light of its own over it — only where it does not touch the hero */
      var hides = L.some(function (s) { return s !== c && s.visible && s.blendMode === 0 && s.type === 'Image' && s._zcv && s.depth > lo && s.depth < base && Math.abs(s.x - o.x) < s.displayWidth * 0.5 && o.y <= s.y + 4 && o.y >= s.y - s.displayHeight; });
      if (!hides) { coreOff(); return; }
      if (!K || !K.scene) { K = o._zd28core = ws.add.image(o.x, o.y, o.texture.key, o.frame.name).setBlendMode(o.blendMode); K._zd28isCore = 1; if (o.tintTopLeft !== undefined) K.setTint(o.tintTopLeft); }
      var k = 0.42; K.setPosition(o.x, o.y).setOrigin(o.originX, o.originY).setScale(o.scaleX * k, o.scaleY * k).setAlpha(Math.min(1, o.alpha * 1.15)).setDepth(base);
      var kw = K.displayWidth, kh = K.displayHeight, kx = K.x - K.originX * kw, ky = K.y - K.originY * kh, touch = !(kx + kw < B.x || kx > B.r || ky + kh < B.y || ky > B.b); K.setVisible(!touch); ZD28.cores = (ZD28.cores || 0) + (touch ? 0 : 1); }); } catch (e) {} };
  if (ZPT1227.glowOver) { var go0 = ZPT1227.glowOver; ZPT1227.glowOver = function () { var L = go0.apply(this, arguments); return L || []; }; }
}, 140); })();

// ── 11 · the tapestry from in front of the altar ──
(function () { if (!ZD28.on) return; setTimeout(function () { if (typeof GloryRoomScene === 'undefined' || typeof ZGR153 === 'undefined') return; var G = GloryRoomScene.prototype, u0 = G.update;
  G.update = function () { var r = u0.apply(this, arguments); try { if (!this.prompt || !this.sys.isActive()) return r; var A = typeof ZH166 !== 'undefined' && ZH166.ALT, ab = A ? A[1] + (typeof ZDH178 !== 'undefined' ? ZDH178.DY : 0) + 6 : 400;
      var orig = this.by < 400 && this.bx > 460 && this.bx < 1080, near = !orig && this.by < ab + 95 && this.bx > 520 && this.bx < 1020;
      if (near) { this.prompt.setText('[Tab] Look at the tapestry').setPosition(this.bx, this.by - 70).setVisible(true); if (Phaser.Input.Keyboard.JustDown(this.keys.TAB)) ZGR153.view(this.worldScene); } } catch (e) {} return r; };
}, 150); })();

// ── 12 · the skirmish only in a fight: a blow given or taken in the last 8 s, with a roused foe near ──
ZD28.combatT = 0;
ZD28.hurtWatch = function (ws) { var ps = ws.playerState; if (!ps) return; if (ZD28._hp !== undefined && ps.hp < ZD28._hp) ZD28.combatT = Date.now(); ZD28._hp = ps.hp; };
ZD28.fight = function (ws) { return Date.now() - ZD28.combatT < 8000 && typeof ZPT1227 !== 'undefined' && ZPT1227.fightNow(ws); };
(function () { if (!ZD28.on) return; setTimeout(function () {
  if (typeof ZHit !== 'undefined' && ZHit.dmg) { var d0 = ZHit.dmg; ZHit.dmg = function (scene, mon, raw, kind) { try { if (kind === 'melee' || kind === 'ranged' || kind === 'spell' || kind === 'bow') ZD28.combatT = Date.now(); } catch (e) {} return d0.apply(this, arguments); }; }
  if (typeof ZAUDIO === 'undefined' || !ZAUDIO.decide) return; var de0 = ZAUDIO.decide;
  ZAUDIO.decide = function () { var r = de0.apply(this, arguments); try { if (!r || r.m !== 'mu_fight') return r; var S = game.scene, ws = S.getScene('World'); if (!ws || !ws.player || !S.isActive('World') || ZD28.fight(ws)) return r;
      ZAUDIO._fightT = 0; var ps = ws.playerState || {}, x = ws.player.x, y = ws.player.y, night = (ws._night || 0) > 0.5;
      if (typeof _inVillagePx === 'function' && _inVillagePx(x, y, 4)) return { m: ps.spiritsHome ? 'mu_green' : night ? 'mu_village_night' : 'mu_village_day', a: night ? 'am_meadow_night' : 'am_village' };
      var q = typeof getTileSection === 'function' ? getTileSection(Math.floor(x / TILE), Math.floor(y / TILE)) || 1 : 1;
      return { m: ZAUDIO.realmCue[q] + (night ? '_night' : '_day'), a: ZAUDIO.realmAmb[q] === 'am_meadow' ? (night ? 'am_meadow_night' : 'am_meadow_day') : ZAUDIO.realmAmb[q] }; } catch (e) { return r; } };
}, 160); })();

// ── 14 · Oswin's Five Tankards waits for your first adventure site ──
(function () { if (!ZD28.on) return; setTimeout(function () { if (typeof ZNPCQ === 'undefined' || !ZNPCQ.open) return; var o0 = ZNPCQ.open;
  ZNPCQ.open = function (ps, q) { try { if (q && q.giver === 'oswin' && typeof ZPT1227 !== 'undefined' && !ZPT1227.siteSeen(ps)) return false; } catch (e) {} return o0.apply(this, arguments); }; }, 170); })();

// ── 16 · Old Sigurd has his own look (Kris: "old sigurd and tob the farmer are using the same NPC"): his painted sheet (vf_shepherd) is
//    ordered; until it is in, he wears Old Fenwick's (who first appears much later, at stage 4). ──
(function () { if (!ZD28.on) return; setTimeout(function () { if (typeof ZSHEP === 'undefined') return; var has = function (id) { try { return !!(ZAtlas.META.chars[id]); } catch (e) { return false; } };
  try { Object.defineProperty(ZSHEP, 'LOOK', { configurable: true, get: function () { return has('vf_shepherd') ? 'vf_shepherd' : 'vf_lamplighter'; } }); } catch (e) { ZSHEP.LOOK = 'vf_lamplighter'; } }, 180); })();

// ── 17 · the first mount: Hana tells you where it may not go (Kris: "when you get your first mount, the NPC should talk to you about how
//    you can't take it into the village or into adventure sites. make some interesting dialogue"). After the horse is bought at the
//    stables — or, for a mount won elsewhere, the next time you walk into the stables. Once (ps.mountTalk).
ZD28.MOUNT_LINES = ['There — say hello. Sure-footed, eats like a troll, and forgives faster than anyone I know.',
  'One rule from me, and the village will thank you for it: no hooves past the wall. Last spring a lad rode a mule into Benno\'s bakery. We are still finding flour in the rafters.',
  'And never into the adventure sites — the towers, crypts, mines and castles. A stair is no place for a horse, and a spider the size of a cart won\'t wait while you climb down.',
  'Out in the open world she\'s all yours: M to climb up, M to climb down, and M again to whistle — she\'ll come running from wherever you left her. Leave her at the gate; she\'ll be there when you\'re back.'];
ZD28.mountTalk = function (ws) { var ps = ws && ws.playerState; if (!ps || ps.mountTalk || !(ps.ownedMounts && ps.ownedMounts.length)) return false; ps.mountTalk = 1;
  var L = ZD28.MOUNT_LINES.slice(); if (ps.ownedMounts.indexOf('horse') < 0) L[0] = 'I hear you came home with a mount of your own. Let me look at it… fine animal. Treat it well.';
  var nm = 'Hana the Stable Master', i = 0, nx = function () { if (i >= L.length) return; var t = L[i++]; if (typeof ZDLG !== 'undefined' && ZDLG.on) ZDLG.say(nm, t, { id: 'npc_stables', icon: '🐎', done: nx }); else { showNotif('🐎 ' + nm + ': ' + t, '#ffe9a8'); nx(); } };
  setTimeout(nx, 350); return true; };
(function () { if (!ZD28.on) return; setTimeout(function () {
  if (window._buyHorse) { var b0 = window._buyHorse; window._buyHorse = function () { var ws = typeof _owScene === 'function' ? _owScene() : ZD28.ws(), n0 = ws && ws.playerState && (ws.playerState.ownedMounts || []).length; var r = b0.apply(this, arguments);
      try { var ps = ws && ws.playerState; if (ps && (ps.ownedMounts || []).length > n0 && !ps.mountTalk) { try { var M = document.getElementById('modal-mounts'); if (M && M.style.display !== 'none' && typeof closeModal === 'function') closeModal('mounts'); } catch (e) {} ZD28.mountTalk(ws); } } catch (e) {} return r; }; }
  if (typeof BuildingScene !== 'undefined') { var c0 = BuildingScene.prototype.create; BuildingScene.prototype.create = function () { var r = c0.apply(this, arguments); try { if (this.building && this.building.type === 'stables') ZD28.mountTalk(this.worldScene); } catch (e) {} return r; }; }
}, 190); })();

/* tests: put away any dialogue box and its queue */
ZD28.dlgClear = function () { try { if (typeof ZDLG === 'undefined') return; ZDLG._q = []; var r = ZDLG.root && ZDLG.root(); if (r) r.style.display = 'none'; ZDLG.open = false; } catch (e) {} };

// ── 18 · no mist over a narrow stream (Kris: "the mist effect here at the stream is bad. just remove it"): the drifting fog, the mist and
//    the wisps are made only over broad water (a cell with water on 6 of its 8 sides) — never on a stream two tiles wide. ──
(function () { if (!ZD28.on) return; setTimeout(function () { if (typeof WorldScene === 'undefined') return; var P = WorldScene.prototype, m0 = P._wrMount;
  P._wrMount = function (out) { try { var tl = this.wd && this.wd.tiles; if (out && out.zfx && tl) { var W = function (x, y) { var t = tl[y] && tl[y][x]; return t === T.SHALLOW_WATER || t === T.DEEP_WATER; };
      var broad = function (c) { var tx = Math.floor(c[0] / TILE), ty = Math.floor(c[1] / TILE), n = 0; for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) if ((dx || dy) && W(tx + dx, ty + dy)) n++; return n >= 6; };
      ['fog', 'mist', 'wisps'].forEach(function (k) { if (out.zfx[k]) { out.zfx[k] = out.zfx[k].filter(function (c) { return !W(Math.floor(c[0] / TILE), Math.floor(c[1] / TILE)) || broad(c); }); if (!out.zfx[k].length) delete out.zfx[k]; } }); } } catch (e) {} return m0.apply(this, arguments); }; }, 200); })();

// ── 19 · the first side quests done, Oswin turns you to the Saga (Kris: "once you complete the ready in the village and beyond the wall
//    side quests, oswin should say in a dialogue something about focusing now on the saga quests, without you needing to go back to the
//    guild hall, and remind you that this is how you will liberate runeheim"). Once (ps.zd28saga), wherever you are, when no one else is
//    speaking; the Saga's next step becomes your current quest.
ZD28.SAGA_LINES = ['Ah — there you are. Don\'t look so surprised; the ravens in this village gossip worse than Rolf. My purse home, Nell\'s net back on her pier, Brask\'s lesson, Pia\'s roll, the Tome in your hands. Every task I set you, done.',
  'So no more errands. From here on, your journal\'s Saga is your road: the towers, the dungeons, the isles — each one a quarter of a sigil stone, each stone a sealed Tower opened.',
  'That is how Runeheim is won back — one realm at a time, from the Binders\' grip. The side quests will still be there when a villager needs you. But the Saga is the road that matters.',
  'Off you go. And come and tell me about it — the true version, mind. I\'ll make it bigger myself.'];
ZD28.sagaDue = function (ps) { try { if (!ps || ps.zd28saga || typeof ZB175 === 'undefined' || !ZB175.isB(ps)) return false; var S = ZD28.S(ps), R = ZB175.ready(ps), T = ZOSW.tq(ps);
    return !!(R.runa && R.arm && R.roll && R.twin && S.out && T.camp === 3 && T.net === 3); } catch (e) { return false; } };
(function () { if (!ZD28.on) return; setInterval(function () { try { var ws = ZD28.ws(); if (!ws || !ws.player || !ws.sys.isActive()) return; var ps = ws.playerState; if (!ZD28.sagaDue(ps)) return;
    if ((typeof ZDLG !== 'undefined' && ZDLG.open) || (typeof ZPAUSE !== 'undefined' && ZPAUSE.open && ZPAUSE.isOpen && ZPAUSE.isOpen())) return;
    ps.zd28saga = 1; var L = ZD28.SAGA_LINES, i = 0, nx = function () { if (i >= L.length) { try { var st = ZJOUR.steps(ws), c = st.find(function (x) { return x.cur; }); if (c && c.id) ps.tracked = /^s\d_/.test(c.id) ? c.id : ps.tracked; } catch (e) {} return; }
        ZDLG.say(ZOSW.NAME || 'Master Oswin', L[i++], { id: ZOSW.ID || 'npc_guild', icon: '📜', done: nx }); };
    if (typeof ZDLG !== 'undefined' && ZDLG.on) nx(); else showNotif('📜 Master Oswin: ' + L.join(' '), '#ffe9a8'); } catch (e) {} }, 2000); })();

// ── 20 · every piece made for people is people-sized, by what it is (Kris: "this bench and objects on it are too small … resize the helmet
//    such that it would fit on a zola sized person. Also, there was supposed to be a bible verse and testing on this, so check how this was
//    missed"). Missed because M10's list named pieces one by one (27zzzzZZa ZPT1227.PEOPLE), and the home hall's spring piece (a trophy,
//    a helmet and oiling cloths on a bench) was not on it. Now every room piece is read by its own painting's words: a bench, chair, stand,
//    rack, mannequin, dummy, mirror, ladder, pegs of clothes, armour, trophy… sets its share of a person's height (Bible M10-R2).
ZD28.SHARE = [[/mirror/, 1.15], [/mannequin|dummy|armou?r|mail coat|mail shirt|jerkin|gambeson|on a wooden stand|display stand|banner .* on a stand/, 1.05], [/rack|pegs|cloak|tack wall|saddle/, 1.0], [/high-backed chair|chair/, 0.95], [/ladder/, 1.2],
  [/loom|curtain|frame|stove/, 0.95], [/trophy|helmet|shield/, 0.85], [/bench|workbench/, 0.8], [/sled|skates|snowshoes|boots|hats|blankets|quilts/, 0.75]];
(function () { if (!ZD28.on || typeof ZPT1227 === 'undefined' || !ZPT1227.PEOPLE) return; setTimeout(function () { try { var n = 0;
  (typeof ZSCN !== 'undefined' && ZSCN.SHEETS || []).forEach(function (S) { (S.items || []).forEach(function (it) { var id = it[0]; if (!/^i[gsf]_/.test(id) || ZPT1227.PEOPLE[id]) return; var d = String(it[2] || ''), k = d.search(/The object:|seasonal arrangement/); if (k < 0) return; var w = d.slice(k).toLowerCase();
      for (var i = 0; i < ZD28.SHARE.length; i++) if (ZD28.SHARE[i][0].test(w)) { ZPT1227.PEOPLE[id] = ZD28.SHARE[i][1]; n++; break; } }); });
  ZD28.peopleAdded = n; } catch (e) {} }, 50); })();

// ── 21 · signs and names beside their buildings (Kris: "why is the sign for the harbor with the fish and anchor so far away from nell's
//    fishing pier? we should have these signs as close as possible, without it looking bad, for each of the buildings it's connected to").
//    A painted building drawn away from its lot (Nell's hut sits down by her pier) now carries its name over its own roof, and the
//    harbour's carved sign stands at its side (the Heroes' sign by the Hall of Deeds). Bible W9-R2.
ZD28.SIGNB = { sp5_harbor: /vb_fishing_hut/, sp5_heroes: /hall_of_deeds|vb_hall\b|deeds/ };
ZD28.signs = function (ws) { var L = ws.children.list, P = ws.player; if (!P) return;
  if (typeof ZT175G !== 'undefined' && ZT175G.LBL && ws.buildingLabels) { var R = {}; Object.keys(ZT175G.LBL).forEach(function (k) { R[ZT175G.LBL[k]] = k; });
    ws.buildingLabels.forEach(function (o) { if (!o.t175g || !o.el) return; var pid = R[o.el.textContent]; if (!pid) return; var best = null, bd = 1e9;
      L.forEach(function (im) { if (im.type !== 'Image' || !im.visible || !im.texture || (im.texture.key || '').indexOf(pid) < 0) return; var d = Math.hypot(im.x - o.wx, im.y - o.wy); if (d < bd && d < TILE * 14) { bd = d; best = im; } });
      if (best) { o.wx = best.x; o.wy = best.y - best.displayHeight - 6; } }); }
  Object.keys(ZD28.SIGNB).forEach(function (sid) { var sg = L.find(function (o) { return o.type === 'Image' && o.texture && (o.texture.key || '').indexOf(sid) >= 0; }); if (!sg || sg._zd28s) return;
    var b = L.find(function (o) { return o.type === 'Image' && o.visible && o.texture && ZD28.SIGNB[sid].test(o.texture.key || '') && (o.displayHeight || 0) > 60; }); if (!b) return;
    if (Math.hypot(sg.x - b.x, sg.y - b.y) < b.displayWidth * 0.9) { sg._zd28s = 1; return; }
    var sides = [-1, 1]; for (var i = 0; i < 2; i++) { var nx = b.x + sides[i] * (b.displayWidth * 0.5 + sg.displayWidth * 0.45 + 6), ny = b.y + 4; if (ws._canGo && !ws._canGo(nx, ny - 2, null)) continue; sg.x = nx; sg.y = ny; if (typeof WR_DEPTH === 'function') sg.setDepth(WR_DEPTH(ny)); sg._zd28s = 1; ZD28.signMoved = (ZD28.signMoved || 0) + 1; break; } }); };
(function () { if (!ZD28.on) return; setTimeout(function () { if (typeof WorldScene === 'undefined') return; var u0 = WorldScene.prototype.update; WorldScene.prototype.update = function () { var r = u0 ? u0.apply(this, arguments) : undefined; try { if (this.game.loop.frame % 30 === 19) ZD28.signs(this); } catch (e) {} return r; }; }, 210); })();

// ── 22 · PROTOTYPE (off; ?fire28=1): the world's fires move like the feast hall's (Kris: "we should animate any fire objects like this one
//    with simple moving fire like we did for asgards hall at the end with odin and freya. put proposals in the lab"). Over each painted
//    fire (village braziers, cressets, door torches, camp fires, bonfires, the crypt's braziers…) the feast hall's six painted flames are
//    laid where the painting's own flame is — found by its bright orange pixels — and cross-faded at random, each fire on its own time.
var ZFIRE28 = { on: typeof location !== 'undefined' && /[?&]fire28=1/.test(location.search || ''), KEYS: /lm_brazier|vl9_lamp_4|vp_door_torch|fd_night_(torch|brazier)|cp_campfire(?!_out)|ly_(bonfire|torch)|cf_(torch|brazier)|lp_torch|crypt_brazier|ar_brazier|bp_brazier/, L: [], box: {},
  /* the painted flame's box in the picture (fractions of its width and height), measured once per picture */
  flame: function (sc, key) { if (ZFIRE28.box[key] !== undefined) return ZFIRE28.box[key]; var b = null;
    try { var fr = sc.textures.getFrame(key), src = fr.source.image, w = Math.round(fr.cutWidth), h = Math.round(fr.cutHeight), c = document.createElement('canvas'); c.width = w; c.height = h; var g = c.getContext('2d'); g.drawImage(src, fr.cutX, fr.cutY, w, h, 0, 0, w, h); var d = g.getImageData(0, 0, w, h).data, x0 = w, y0 = h, x1 = -1, y1 = -1, n = 0;
      for (var y = 0; y < Math.round(h * 0.55); y++) for (var x = 0; x < w; x++) { var p = (y * w + x) * 4, R = d[p], G = d[p + 1], B = d[p + 2]; if (d[p + 3] > 120 && R > 210 && G > 100 && B < 150 && R - B > 90) { n++; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
      if (n > 12) b = { x: (x0 + x1) / 2 / w, y1: y1 / h, w: (x1 - x0 + 1) / w, h: (y1 - y0 + 1) / h }; } catch (e) {}
    return (ZFIRE28.box[key] = b); },
  mount: function (sc, o) { if (o._f28 || typeof ZFIRE147 === 'undefined' || !ZFIRE147.ready || !ZFIRE147.ready()) return; o._f28 = 1; var B = ZFIRE28.flame(sc, o.texture.key); if (!B) return;
    var T = []; for (var f = 1; f <= ZFIRE147.N; f++) { var t = ZScn.texture(sc, 'mv_feast_flame_' + f, 0, { shadow: false }); if (!t) return; T.push(ZFIRE147.fade(sc, t)); }
    var dw = o.displayWidth, dh = o.displayHeight, left = o.x - o.originX * dw, top = o.y - o.originY * dh, fx = left + B.x * dw, fy = top + B.y1 * dh, fw = B.w * dw * 1.05, fh = Math.max(B.h * dh * 1.25, fw * T[0].h / T[0].w);
    var im = sc.add.image(fx, fy + fh * 0.08, T[0].key).setOrigin(0.5, 1).setDepth(o.depth + 0.00002), nx = sc.add.image(fx, fy + fh * 0.08, T[0].key).setOrigin(0.5, 1).setDepth(o.depth + 0.00003).setAlpha(0); im.setScale(T[0].scale * fh / T[0].h); nx.setScale(im.scaleX);
    ZFIRE28.L.push({ im: im, nx: nx, T: T, o: o }); }
};
(function () { if (!ZFIRE28.on) return; setTimeout(function () { if (typeof WorldScene === 'undefined') return; var u0 = WorldScene.prototype.update, t = 0;
  WorldScene.prototype.update = function (time, dt) { var r = u0 ? u0.apply(this, arguments) : undefined; try { var self = this; t += (dt || 16) / 1000;
      if (this.game.loop.frame % 20 === 3) this.children.list.forEach(function (o) { if (o.type === 'Image' && o.visible && o.texture && ZFIRE28.KEYS.test(o.texture.key || '') && !o._f28) ZFIRE28.mount(self, o); });
      ZFIRE28.L = ZFIRE28.L.filter(function (f) { if (f.o.scene) return true; try { f.im.destroy(); f.nx.destroy(); } catch (e) {} return false; }); ZFIRE147.tick(ZFIRE28.L, t); } catch (e) {} return r; }; }, 220); })();
