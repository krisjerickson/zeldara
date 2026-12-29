// ── Round 178 · The loading tips, in one place and kept true (Kris: "whenever we update, we need to update the tips as well … so they don't
//    get out of date, including the number of save slots is now 6 (tells you 3)").
//    The tips had grown in four places (27z8 ZLOADS.TIPS, 27ze ZR145.TIPS, 27zzzi ZR166.TIPS, 27zzzm's edits) and some had gone stale. This
//    file is now THE list: every loading screen (the first load, a site, a forge) draws from ZTIPS. Each round, the tips skill (tools/tips/
//    SKILL.md) checks the round's changes against this list and the test tests/test_tips.py checks the facts it can read from the game.
//    Facts that change with the game are read from it, not written in: the number of save slots (ZSave.SLOTS).
//    Fixed this round: three save slots → six; Esc's panel (Map & Quests, pack, skills and familiars, mounts, Tome, sound, controls — Training
//    and saving are not on it); the elements (six, not a four-way circle); Mira's trays (mountain metal from the fjord mines, smelted at home);
//    plus the new rules: difficulty is chosen at each door, the Relic Hall holds your trophies and relics.
var ZTIPS = { on: true,
  slots: function () { var n = (typeof ZSave !== 'undefined' && ZSave.SLOTS) || 6, W = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']; return W[n] || String(n); },
  list: function () { return [
    'Your game saves itself as you go — on a new floor, when you sleep, when a spirit goes free. To start over, choose NEW PLAYER on the title; your saves stay safe under RETURNING PLAYER.',
    'Each player has ' + ZTIPS.slots() + ' save slots. A new slot is a fresh start without losing the others.',
    'Fall in battle and you wake in the village at full health. A tenth of your gold stays where you fell — walk back for it.',
    'Away from a site for a while? It fills up again — a good place to come back to for gold and practice.',
    'Esc opens the pause panel: Map & Saga, Quests, your pack, skills and familiars, mounts, the Tome, sound and controls.',
    'Hold Shift and your shield takes the blow. A shield foe turns slowly — get behind it.',
    'Alt rolls you three paces. Nothing touches you while you tumble.',
    'The gold ring marks the foe you will hit. Hold the attack to charge it; press a direction while holding to switch.',
    'Below ground, the dark hides the rooms until you walk them. Find the stairs down.',
    'Monsters give chase — if too many come, lead them to a doorway and fight them one at a time.',
    'Six elements: fire, water, grass, earth, storm and shadow. Every foe has a weakness — the Tome shows it.',
    'Potions and food are in your pack (I) — the world waits while you choose. Your own bed heals everything.',
    'Every realm holds you at its level cap until its master builder is free. Bram, Mira, Dunn and Vela open the way.',
    'Each realm\'s boss dungeon is open from the start and wins its mount. Its tower wants the four quarters of the sigil stone — your journal lists them.',
    'Each site, forge and trial asks how hard you want it at its door. The open roads are always Wayfarer.',
    'Camps guard something: a fire, a chest, a well, a shrine. Beat every guard and it is yours.',
    'Familiars fight beside you. N chooses which; the fairies by the waystones teach them new tricks.',
    'Waystones carry you to any waystone you have woken. The village stone is always open.',
    'Lost? Press ? at the top right: your next step, and every tip you have been given.',
    'The journal (Q) holds the Saga in order and every side quest. ☆ Make current points the gold arrow at it.',
    'Tab talks, opens doors and reads signs. Stand close and face what you want.',
    'Bindstones chain the dead. Beat the Binder and the spirit goes free — with a shard of soulglass for you.',
    'Six shards of one realm make its lattice. Sólveig fuses them in the Glimmerhall.',
    'Mira\'s hearth trays want mountain metal: sail to the fjord mine, free its master and smelt the ore at the village Smeltery.',
    'Free a fjord mine\'s Bergmaster and the mountain wakes: the lamps catch one by one, all the way down into the dark.',
    'Spells fly where you aim them. Tap X to cast at the foe in the gold ring, or hold X to gather power — and watch your mana, it comes back slowly in a fight.',
    'The Relic Hall beside your home keeps your trophies on its wall and your relics on its tables — Tab at each to choose.',
    'Tab at a harbor to choose your voyage: the isles, the castles and the fjord mines, each with what waits there.',
    'Stairs in a site wait for Tab — nothing takes you down before you choose.',
    'The Hall of Deeds weaves every place you clear into its tapestry.',
    'Runa\'s board on the Green lists the village\'s work and what it pays.',
    'The forges rise one by one as each realm\'s tower and dungeon fall — go in any order. Muspelheim\'s gate wants all four forge keys.',
    'The Sovereign staff: beat all sixteen mage-tower masters — or have the apothecary work an Arcane staff up into one once the forges rise.',
    'Gems come from chests and camps (each realm its own), a guardian\'s first defeat, elites and Alphas — and the jeweler, for gold and Dungeon Coins.',
    'Sold the wrong thing? The shopkeeper keeps it a while — buy it back from the same shop.',
    'Sleep in your bed and the day moves on — the seasons turn with the roads you open.',
    'Whatever you buy waits in your pack until you put it on: I, click it, then Equip.',
    'A boss dungeon\'s mount crosses the next realm\'s hard ground at full speed — choose which rides with you at the stables.',
    'The fjord folk have stories of their own — talk to them again, and again.',
    'Festivals come with the seasons: three days of games on the Green, and a ribbon to keep.',
    'Night falls and the watchman walks his round; the lamps keep the streets bright.',
    'After the end, the Saga can be told again — your Tome, runes and trophies come with you, and the world grows teeth.',
    'Full screen (⛶) keeps the Windows key and Esc in the game. Hold Esc to leave full screen.'
  ]; },
  apply: function () { if (!ZTIPS.on) return; var L = ZTIPS.list();
    if (typeof ZLOADS !== 'undefined') ZLOADS.TIPS = L;
    if (typeof ZR145 !== 'undefined') ZR145.TIPS = L;      /* the site and forge loads drew from a stale list of four */
    if (typeof ZR166 !== 'undefined') ZR166.TIPS = []; }      /* the first load joins ZLOADS.TIPS and this: everything is in ZLOADS.TIPS now */
};
ZTIPS.apply();
