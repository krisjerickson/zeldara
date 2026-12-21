// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzN-glow177.js — round 177e: THE STORY GLOW, ON (Kris, Lab "Glow": look A, "with the people's halo and ? and every moment listed").
// ║  Look A — a soft gold halo round the building's own outline and a faint gold wash, breathing — with the short note on hover (or near,
// ║  on a phone). People with something that matters to say get the gold halo and the gold "?" over the head.
// ║  The moments wired now (the buildings drawn from the village's paintings): the guild until Oswin's first words; the armory while the
//  sword errand points there; the jeweler while the gem does; the tavern while Nell's cup does; the library while your twin waits there.
// ║  Places drawn on their own (the Hall of Deeds, the Relic Hall, the Glimmerhall, Mira's workshop, the Town Hall, the Smeltery) join as
// ║  their moments come (round 178+). ?sglow=B|C still shows the other looks; ?sglow=0 turns it off.  Switch: ZSG.on.
// ═══════════════════════════════════════════════════════════════════════
(function () { if (typeof ZSG === 'undefined') return;
  var q = (typeof location !== 'undefined' && location.search) || '';
  if (!/[?&]sglow=/.test(q)) { ZSG.on = true; ZSG.look = 'A'; } else if (/[?&]sglow=0/.test(q)) ZSG.on = false;
  Object.assign(ZSG.NOTES, { armory: ['The Armory', 'Brask is waiting to see what Tilda\'s blade can do.'], jeweler: ['The Jeweler', 'Iva has her loupe out. A gem wants prising free.'],
    tavern: ['The Tavern', 'Rolf owes Old Nell a cup. He knows it.'] });
  var w0 = ZSG.want; ZSG.want = function (ps) { if (ZSG._forced) return w0.apply(this, arguments); var L = [];
    if (ps && !ps.oswin) L.push('guild');
    var S = ps && ps.f170;
    if (S) { if (S.err && S.sw && !S.arm) L.push('armory'); if (S.gem === 1) L.push('jeweler'); if (S.cup === 1) L.push('tavern'); if (S.twin === 1) L.push('library'); }
    return L; };
})();
