// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZB-minecut178.js — round 178d: the Bergmaster cut-scenes in the game (Kris picked all four in Lab → Mine: "all of these";
// ║ the 18 panels painted in round 178, tools/sprites/paint.ps1 -List r178; Game Bible H11).
// ║   Before the walls (3)   the first time you land on Greyhollow Fjord: the fjords before the walls were raised
// ║   The mountain wakes (4) once Ulla Stonehand is free (mine step 4): the runes, the lamps, the wheel, the hum
// ║   The first smelt (5)    once the first ingot is poured at the Smeltery (step 7)
// ║   The four masters (6)   once all four Bergmasters are free and home (every realm's mine at step 8) — later rounds
// ║ Each plays once (ps.mine.cut), with the boss cut-scenes' player (16p ZCUT: click or Space to go on, Skip), when no dialogue,
// ║ menu or other cut-scene is up; the game waits underneath. ?minecut=0 turns them off.
// ═══════════════════════════════════════════════════════════════════════
var ZMC178 = { on: !/[?&]minecut=0/.test(location.search),
  SETS: {
    before: [['mc178_before_1', 'Long ago, before the walls, the fjords were busy: longboats heavy with ore, lamps burning on every mountainside.'],
             ['mc178_before_2', 'Silver, iron, bronze and steel changed hands on every quay, and all four realms traded freely.'],
             ['mc178_before_3', 'Four realms, four fjords, four mines — and a Bergmaster to keep each one. No wall stood between them then.']],
    wake: [['mc178_wake_1', 'Ulla lays her hand on the old lintel. Under her palm, the runes remember her.'],
           ['mc178_wake_2', 'One by one the lamps of the Gilded Adit catch, all the way down into the dark.'],
           ['mc178_wake_3', 'The great wheel shudders, then turns — the stream is pumping the deep galleries again.'],
           ['mc178_wake_4', 'Above the fjord the mine mouth glows. The mountain is awake.']],
    smelt: [['mc178_smelt_1', 'At dawn by the river you build the charcoal clamp together, turf over wood, and light it.'],
            ['mc178_smelt_2', 'The wheel drives the bellows. Ulla watches the glow — not too hot, not too cold.'],
            ['mc178_smelt_3', 'She tips the crucible, and bright silver runs into the mould.'],
            ['mc178_smelt_4', 'By evening half the village is at the door, lanterns in hand, to see the Smeltery alive.'],
            ['mc178_smelt_5', 'The first ingot, still warm, stamped with the Bergmaster\'s crossed hammers.']],
    four: [['mc178_four_1', 'At last the four Bergmasters sit together by the Smeltery fire.'],
           ['mc178_four_2', 'They remember the night the masked wardens came up the fjords, and the mine lamps went out one by one.'],
           ['mc178_four_3', 'Before they were taken, they sealed the richest veins deep in the rock, where no warden would find them.'],
           ['mc178_four_4', 'Then they were led away in chains, and the walls rose between the realms.'],
           ['mc178_four_5', 'Torvald presses the old seal of the four hammers into your hands: "The mines answer to you now."'],
           ['mc178_four_6', 'Four mountains glow again, their light joined across the sky — all the way home to the lake.']] },
  busy: function () { try { return ZCUT.isOpen() || (typeof ZDLG !== 'undefined' && ZDLG.open) || (typeof _anyModalOpen === 'function' && _anyModalOpen()) || (typeof _PAUSE !== 'undefined' && _PAUSE.active)
      || game.scene.isActive('Title') || game.scene.isActive('Boot') || !!document.getElementById('zcut-closing'); } catch (e) { return true; } },
  /* which one is due now (or null) */
  due: function (ps) { if (!ps || !ps.mine || typeof ZMINE === 'undefined') return null; var C = ps.mine.cut || {}, S1 = ps.mine[1] || {};
    if (!C.before && (S1.s || 0) >= 2) { var I = game.scene.getScene('Island'); if (I && game.scene.isActive('Island') && I._zmine) return 'before'; }
    if (!C.wake && (S1.s || 0) >= 4) return 'wake';
    if (!C.smelt && (S1.s || 0) >= 7) return 'smelt';
    if (!C.four && [1, 2, 3, 4].every(function (q) { return ((ps.mine[q] || {}).s || 0) >= 8; })) return 'four';
    return null; },
  play: function (what, done) { var ps = ZMC178.ps(); if (!ps) return; (ps.mine.cut || (ps.mine.cut = {}))[what] = 1;
    ZCUT.SETS['mine_' + what] = ZMC178.SETS[what];
    var sc = typeof _activePlayScene === 'function' ? _activePlayScene() : null, paused = false; try { if (sc && sc.scene && !sc.scene.isPaused()) { sc.scene.pause(); paused = true; } } catch (e) {}
    ZCUT.play('mine', what, function () { try { if (paused) sc.scene.resume(); } catch (e) {} if (typeof ZMINE !== 'undefined' && ZMINE.save) try { ZMINE.save(); } catch (e) {} if (done) done(); }); },
  ps: function () { try { var ws = game.scene.getScene('World'); return ws && ws.playerState; } catch (e) { return null; } },
  tick: function () { if (!ZMC178.on || typeof ZCUT === 'undefined' || !ZCUT.on) return; var ps = ZMC178.ps(); if (!ps || ZMC178.busy()) { ZMC178._t = 0; return; }
    var w = ZMC178.due(ps); if (!w) { ZMC178._t = 0; return; }
    ZMC178._t = (ZMC178._t || 0) + 1; if (ZMC178._t >= 2) { ZMC178._t = 0; ZMC178.play(w); } }      /* clear for two ticks running (1.6 s) — after the dialogue that comes with the moment */
};
setInterval(function () { try { ZMC178.tick(); } catch (e) {} }, 800);
