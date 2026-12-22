// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZE-spells1222.js — Dec 22: the spells rebalance (Kris: "arcane burst is overpowered and seems like many spells are overpowered …
// ║ right now they are too powerful with letting u always hit monsters"; his picks in Lab → Deep test → spells1222: "P1, P2, but have the
// ║ first bolt do the most damage; P3; P4; P6").
// ║  P1  Aim, not homing: a bolt flies straight where you aim (the facing, or the X-twice rune circle); nothing steers it in flight.
// ║      Arcane Burst keeps a gentle curve — a quarter of the old turn — as its own trait.
// ║  P2  A multi-bolt spell's bolts share its power instead of each carrying all of it, and the first does the most:
// ║      three bolts 1.5 × in all — a burst (Arcane Burst) ¾ · ½ · ¼ in the order they fly; a fan (Ice Shards, Stone Spikes) the middle
// ║      bolt 0.7, the two sides 0.4; two bolts (Soul Drain) 1.25 × — ¾ then ½.
// ║  P3  One damage-per-mana line per realm: single-target bolts about 2 per mana, spells that hit several foes about 1.55, Starfall
// ║      (the big finisher) about 4. Each spell's power is scaled to its line (the numbers are in SPOW, from the Lab's table).
// ║  P4  Arcane is its own element: nothing is weak to it, and guardians and bosses resist a quarter of Arcane Burst.
// ║  P6  Mana is the limit: in a fight it comes back at 1 a second (was 1.5); gear still adds up to +2.5.
// ║  (P5, a short cast time, was not picked.)  ?spells1222=0 plays the old way.
// ═══════════════════════════════════════════════════════════════════════
var ZSP1222 = { on: !/[?&]spells1222=0/.test(location.search || ''), ARC_TURN: 0.25, ARC_BOSS: 0.75, FIGHT_MANA: 1.0,
  /* P3 — each spell's power to its line (damage per mana after P2: today → aim) */
  SPOW: { arcane_burst: 1.18,      /* 1.7 → 2.0 (single) */      fireball: 1.22,      /* 1.27 → 1.55 (area) */
          thorn_snare: 1.09,       /* 1.65 → 1.8 (single, with a root) */      frost_bolt: 1.0,      /* 1.9 (single, with a freeze) */
          ice_shards: 0.6,         /* 2.57 → 1.55 (a fan, several foes) */      chain_lightning: 1.0,      /* 1.9 a foe */      tidal_wave: 0.92,      /* 1.7 → 1.55 */
          stone_spikes: 0.57,      /* 2.8 → 1.6 */      void_orb: 0.82,      /* 1.94 → 1.6 (it pierces) */
          starfall: 0.49,          /* 8.1 → 4 */      spirit_drain: 0.78      /* 2.56 → 2.0, and it heals */ },
  /* P2 — the share of a bolt: id, its index, how many, fired in a burst (one after another) or as a fan */
  w: function (id, i, n, burst) { if (!ZSP1222.on || !(n > 1)) return 1;
    if (n === 2) return i === 0 ? 0.75 : 0.5;
    if (n === 3) return burst ? [0.75, 0.45, 0.3][i] || 0.3 : (i === 1 ? 0.7 : 0.4);
    var tot = 1 + 0.25 * (n - 1), wsum = 0, k; for (k = 0; k < n; k++) wsum += (n - k); return tot * (n - i) / wsum; }
};
(function () { if (!ZSP1222.on) return;
  /* P3 */
  if (typeof ZHit !== 'undefined' && ZHit.spellPow) { var sp0 = ZHit.spellPow; ZHit.spellPow = function (ps, tome) { var v = sp0.apply(ZHit, arguments), m = tome && ZSP1222.SPOW[tome.spellId]; return m ? Math.max(1, Math.round(v * m)) : v; }; }
  /* P4 */
  if (typeof ZHit !== 'undefined' && ZHit.dmg) { var d0 = ZHit.dmg; ZHit.dmg = function (scene, mon, raw, kind, o) { if (kind === 'spell' && o && o.spell === 'arcane_burst' && ZHit.isBoss(mon)) raw = raw * ZSP1222.ARC_BOSS; return d0.call(ZHit, scene, mon, raw, kind, o); }; }
  /* P1 */
  if (typeof ZSEEK !== 'undefined' && ZSEEK.steer) { var st0 = ZSEEK.steer; ZSEEK.steer = function (scene, p, dt, mons) { if (!p || p.spellId !== 'arcane_burst') return; return st0.call(ZSEEK, scene, p, dt * ZSP1222.ARC_TURN, mons); }; }
  /* P6 */
  if (typeof ZMREGEN !== 'undefined') ZMREGEN.FIGHT = ZSP1222.FIGHT_MANA;
})();
