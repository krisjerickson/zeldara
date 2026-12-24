#!/usr/bin/env python3
"""Dec 24 — the first lore review's fixes (docs/saga-lore-book.md, Part 8). Each (file, old, new) must match exactly once;
run once, then rebuild the lines: python tools/voices/build_voices.py && python tools/voices/build_npcs.py"""
import os, sys
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
V, N = 'src/villagers/', 'src/npcs/'
FIX = [
 # ── Captain Vela: her age on the 28-year timeline; the sky ports left the game in round 173 (Vela's Lookout) ──
 (V+'builders-isles.md', 'age: 47\nhome: an Cinderheim tower; then the sky ports', 'age: 39\nhome: a Cinderheim tower; then Vela\'s Lookout on the harbor cliffs'),
 (V+'builders-isles.md', 'sky-sailing, wind-kites, a fleet of three small sky-ships out of the harbor islands, and a long feud', 'wind-kites, gliders, a fleet of three small longboats out of the harbor islands, and a long feud'),
 (V+'builders-isles.md', 'locked her in an Cinderheim tower, where she narrated', 'locked her in a Cinderheim tower, where she narrated'),
 (V+'builders-isles.md', 'she builds the passes over the Ember Wall, opens the sky ports, and announces', 'she builds the passes over the Ember Wall, raises Vela\'s Lookout on the harbor cliffs, and announces'),
 (V+'builders-isles.md', 'builds the passes through the Ember Wall; opens the sky ports.', 'builds the passes through the Ember Wall; keeps Vela\'s Lookout above the harbor.'),
 (V+'builders-isles.md', '- Three small sky-ships out of the harbor islands. The smallest fleet in the world.', '- Three small longboats out of the harbor islands. The smallest fleet in the world.'),
 (V+'builders-isles.md', '- Wind-kites, sky-sailing, gliders and nerve.', '- Wind-kites, gliders, longboats and nerve.'),
 (V+'builders-isles.md', '- Sky-ships sing in a strong wind. Hesk says it\'s the rigging.', '- Longboats sing in a strong wind. Hesk says it\'s the rigging.'),
 (V+'builders-isles.md', '- A sky-ship\'s sail is like a lung.', '- A longboat\'s sail is like a lung.'),
 (V+'builders-isles.md', '- My sky-ships sail where birds fear to flap. The sky ports are open, hero. Fly if you dare.', '- From my Lookout I can see every pass over the Ember Wall. They are open, hero. Walk them if you dare.'),
 (V+'builders-isles.md', '- The sky docks, I\'m calling them. Defend them, and my ships will carry you between them. A captain\'s promise.', '- Vela\'s Lookout, I\'m calling it. Modest. Climb it and you\'ll see the whole of Cinderheim. A captain\'s promise.'),
 (V+'builders-isles.md', '- The ports are busy! Sky-ships loading cheese, honey and Pip, who keeps stowing away. Pip asks why we fly. Because we can, Pip.', '- The harbor\'s busy! Longboats loading cheese, honey and Pip, who keeps stowing away. Pip asks why we sail. Because we can, Pip.'),
 (V+'folk.md', 'She said the hull sang better than her sky-ships.', 'She said the hull sang better than her longboats.'),
 (V+'folk.md', '- I want to sail on Vela\'s sky-ship.', '- I want to sail on Vela\'s longboat.'),
 (V+'folk.md', '- Vela\'s taking me up in a sky-ship next spring.', '- Vela\'s taking me out in her longboat next spring.'),
 (V+'shops.md', '- Captain Vela\'s sky-ships fly south, they say.', '- Captain Vela\'s longboats sail south, they say.'),
 # ── the timeline: 0 gate · 3 Stone-Fall · 6 Black Tide · 12 the storm · 28 now ──
 (V+'builders-isles.md', 'age: 36\nhome: a Fernheim tower', 'age: 28\nhome: a Fernheim tower'),
 (V+'builders-isles.md', 'At eight the Black Tide drowned that valley too.', 'At six the Black Tide drowned that valley too.'),
 (V+'builders-isles.md', 'and in the eighth winter the Black Tide drowned Glerhavn', 'and in the sixth winter the Black Tide drowned Glerhavn'),
 (V+'builders-isles.md', 'The Black Tide took Nanna in the eighth winter.', 'The Black Tide took Nanna in the sixth winter.'),
 (V+'builders-isles.md', 'For eight years they had nothing to hold.', 'For six years they had nothing to hold.'),
 (V+'folk.md', 'In the eighth winter of the Quiet the Silverrun rose black from the south.', 'In the sixth winter of the Quiet the Silverrun rose black from the south.'),
 (V+'folk.md', 'In the eighth winter of the Quiet the Silverrun ran black from the south', 'In the sixth winter of the Quiet the Silverrun ran black from the south'),
 (V+'shops.md', 'Eight years later Yrsa went home to Fernheim', 'Six years later Yrsa went home to Fernheim'),
 (V+'shops.md', 'Four years later the gate shut, the Ash Night came', 'Twelve years later the gate shut, the Ash Night came'),
 (V+'shops.md', 'Four years after he arrived, the realms closed.', 'Twelve years after he arrived, the realms closed.'),
 (V+'shops.md', 'There are thirty-five of them in the chest.', 'There are twenty-eight of them in the chest.'),
 (V+'shops.md', 'then, fourteen winters later, two babes'.capitalize(), 'Then, ten winters later, two babes'),
 # ages that follow from their own backstories
 (V+'shops.md', 'age: 57\nhome: the bakery-merchant on the market square', 'age: 49\nhome: the bakery on the market square'),
 (V+'folk.md', 'age: 44\nhome: the village gate', 'age: 36\nhome: the village gate'),
 (V+'shops.md', 'age: 59\nhome: the forge', 'age: 52\nhome: the forge'),
 (V+'shops.md', 'age: 52\nhome: the jeweler\'s', 'age: 44\nhome: the jeweler\'s'),
 (V+'folk.md', 'Geir died in the eleventh winter of the Quiet.', 'Geir died in the first winter of the Quiet.'),
 (V+'folk.md', 'He has watched that light from the gate for twenty-eight years.', 'He has watched that light from the gate for twenty years.'),
 (V+'folk.md', '- The sea-chest\'s nearly full. Twenty-eight years of poems.', '- The sea-chest\'s nearly full. Twenty years of poems.'),
 # ── who is who ──
 (V+'folk.md', 'She and her husband Eyvind and her sister Dagny worked the lake together — Eyvind on the water, Dagny mending the nets on the pier', 'She and her sister Dagny and Dagny\'s husband Eyvind worked the lake together — Eyvind on the water, Dagny mending the nets on the pier'),
 (V+'builders-isles.md', '(Fernheim forester: "The marsh trees whispered a name. Not Odin\'s. A name that sounded like a sun going out.")', '(Fernheim forester: "The marsh trees whispered a name. Not a god\'s name. A name that sounded like a sun going out.")'),
 (V+'shops.md', 'His sister Thora (an Cinderheim spirit)', 'His sister Thora (a Cinderheim spirit)'),
 (V+'shops.md', 'Hallveig died in the eighth winter of the Long Quiet, of a fever Morwen could not break.', 'In the second winter of the Long Quiet Hallveig walked up the Downs road for oak staves and never came home; Rolf searched the Barrow Downs for a month.'),
 (N+'spirits-1-grasslands.md', 'in the second year of the quiet and did not come back; Linnet sang to her for twenty-eight winters.', 'in the second year of the quiet and did not come back; Linnet sang to her for twenty-six winters.'),
 (N+'spirits-1-grasslands.md', 'followed them in a way, three winters later, and was bound', 'followed them in a way, nine winters later, and was bound'),
 (N+'spirits-1-grasslands.md', 'where Primrose kept her to a schedule for twenty-eight winters.', 'where Primrose has kept her to a schedule ever since.'),
 (N+'spirits-1-grasslands.md', '- For twenty-eight winters I watched his light on the next hill.', '- For twenty-one winters I watched his light on the next hill.'),
 (N+'fairies-1-grasslands.md', 'For twenty-eight winters Bramble flew', 'For twenty-one winters Bramble flew'),
 (N+'fairies-1-grasslands.md', 'For twenty-eight winters I flew over it.', 'For twenty-one winters I flew over it.'),
 (N+'spirits-2-wetlands.md', '- Benno in the last village was my apprentice for one summer. He laughed at every joke I made. They were not good jokes. He is a good man.', '- Benno in the last village is my boy. He laughed at every joke I made. They were not good jokes. He is a good man, and he still feeds Old Mother.'),
 (N+'spirits-4-ashlands.md', 'who: Njal of Emberhold', 'who: Njal of Emberhold'),
 (N+'spirits-4-ashlands.md', 'kind: a carter\n', 'kind: a stonemason\n'),
 (N+'spirits-4-ashlands.md', 'A carter of Emberhold who drove ore wagons between the mines and the ember-cities.', 'A young stonemason of Emberhold, building the city wall, who drove his father\'s ore wagon between the mines and the ember-cities.'),
 (N+'spirits-4-ashlands.md', '- I drove the ore road for twenty years. Emberhold to Askvald and back', '- I drove my father\'s ore road every summer since I was ten. Emberhold to Askvald and back'),
 # ── no god named or titled before the feast hall (Kris, Dec 24) ──
 (N+'spirits-4-ashlands.md', 'if you find the Lady of the Fields,', 'if you find the one who brought the spring,'),
 (N+'spirits-4-ashlands.md', '- Ask the Lady of the Fields where the spring went. If you ever find her.', '- If you ever find the one who brought the spring, ask her where it went.'),
 (N+'fairies-4-ashlands.md', 'who wants you to ask the Lady of the Fields where the spring went', 'who wants you to ask the one who brought the spring where it went'),
 (N+'fairies-4-ashlands.md', '- Brand says to ask the Lady of the Fields where the spring went. I do not know who the Lady is.', '- Brand says to ask the one who brought the spring where it went. I do not know who she is.'),
 (N+'fairies-4-ashlands.md', '- Brand asked me if anyone has found the Lady of the Fields yet.', '- Brand asked me if anyone has found the one who brought the spring yet.'),
 (N+'fairies-4-ashlands.md', '- Brand found the Lady of the Fields. He asked her where the spring went.', '- Brand found the one who brought the spring. He asked her where it went.'),
 # ── one seller per item (Dec 23) ──
 (V+'shops.md', '- The merchant: buys your loot after almost every trip home; sells bread and food.', '- The bakery: bread for the village. (Since Dec 23 Tilda\'s General Store sells the food and buys your finds.)'),
 (V+'shops.md', 'home: the general shop', 'home: Tilda\'s General Store'),
 (V+'shops.md', 'Tilda took over the general shop from her father', 'Tilda took over the general store from her father'),
 (V+'shops.md', '- The general shop: supplies and ammunition all game.', '- Tilda\'s General Store: food and body armor all game, and the one place that buys your finds.'),
 (V+'shops.md', '- The armory: armor all game.', '- The armory: weapons, shields and arrows all game; Brask teaches the combo and the perfect block on Sven the dummy.'),
 (V+'builders-isles.md', '- Sells each realm\'s metal for Mira\'s hearth trays, and supplies on every isle.', '- Sells each realm\'s metal for Mira\'s hearth trays (Gildenmark\'s last crate is gone — its silver now comes from the Greyhollow mine), and supplies on every isle.'),
]
def main():
    bad = 0; cache = {}
    for f, old, new in FIX:
        p = os.path.join(R, f); s = cache.get(p) or open(p, encoding='utf-8').read()
        n = s.count(old)
        if n != 1:
            print('SKIP (%d matches) %s :: %s' % (n, f, old[:80])); bad += 1; continue
        cache[p] = s.replace(old, new)
    for p, s in cache.items(): open(p, 'w', encoding='utf-8').write(s)
    print('applied %d of %d' % (len(FIX) - bad, len(FIX)))
if __name__ == '__main__': main()
