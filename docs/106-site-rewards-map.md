# 106 — What every place gives you (from the game's code), and a proposal

Round 146, take 2. Kris on take 1: "this was not a holistic proposal, as it didn't consider things on island. remake this considering the harbors and things on islands". Take 1 was wrong in a second way: five of its "new" skills (Shield Bash, Time Slow, Sprint, War Stomp, Meteor) already come from the island castles.

## Today: the mainland sites

| Site group | Count | Needed to finish? | What finishing it gives |
|---|---|---|---|
| Realm towers (Silverwood, Frost Cathedral, Observatory, Ember Spire) | 4 | **Yes** | Opens the next realm, plus 2 rings each (the last tower gives 2 legendary rings) |
| Realm dungeons (Sunken Courtyard, Lake Ring, Bone Pit, Ember Deep) | 4 | **Yes** | A mount each: Alligator, Battle Boar, Lava Unicorn, Ash Dragon (which crosses water, boulders and lava) |
| Bonus towers and dungeons | 12 | No | A relic for your hall (e.g. the Leaf-bound Codex, the Singing Crystal) and chest loot — **nothing for spells, skills, familiars or mounts** |
| Mage towers | 16 | No | A spell tome each, from beating the mage |
| Sky ports | 4 | No | That port's mount; all four together give the Sky Eagle |
| Muspelheim forges, Surtharn, Asgard | — | **Yes** | The story's end |


## Today: the harbors and the islands

Every realm has four harbors. Each takes a boat to an island with a small harbor village (a trader, a healing well, a waystone), two monster camps and one adventure.

| Island | Count | Adventure | What it gives |
|---|---|---|---|
| **The familiar island** (Corsair, Bog, Ember, Frost Isle) | 4 | A cave or spire with the island's guardian | **The realm's familiar** (grass, water, earth, fire). Finishing it completes the realm's harbor quest, and the first one brings the Glimmerhall. The trader sells the island's gear and **the metal and soul gem for Mira's hearth tray**. |
| **The castle islands** (Thornwood, Sunflower, Millwind, Lotus, Abbey, Tangle, Anvil, Glacier, Eyrie, Obsidian, Cinder, Bonefall) | 12 | A castle with a warden holding a captive teacher | **A skill** each: Sprint, Petal Step, Whirlwind, Smoke Bomb, Shield Bash, Blink, War Stomp, Second Wind, Berserker, Phantom, Time Slow, Meteor. Some wardens also give a **rare material** (the phoenix ember and its kin). |

## Today: everything else

| Place or thing | Count | What it gives |
|---|---|---|
| Mage towers | 16 | **A spell** each (the only source of spells) |
| Sky ports | 4 | **A flying mount** each; all four together give the **Sky Eagle** |
| The fairies | by realm | **The familiar's skills** |
| The bound spirits | 40 | **Soulglass**, for Sólveig's lattices |
| The forges | 4 | **The realm's Heartglass** and the key to the next forge |
| Alphas | 80 | **Trophies**, the named Alpha's gear, rare materials |
| Camps | 60 | Food, gems, potions, wells, chests (renewable) |
| Stables | — | The Horse (bought), saddles and barding |
| Everything above together | — | The **Dragon** mount |

**What's wrong today:**
- **The twelve bonus sites hand out only a relic and gold.** They are the only kind of place with no reward of its own.
- **Nothing ties what a place gives to what it is.** Its elements (doc 107) say nothing about its reward.

## Proposal (take 2): one kind of reward per kind of place, and the bonus sites get theirs

**The rule:** every kind of place gives its own kind of thing, so nothing comes from two places.

| Kind of place | Its own reward |
|---|---|
| Realm towers | the builder and the way on |
| Realm dungeons | mounts |
| Mage towers | spells |
| Castle islands | skills |
| Familiar islands | the familiar |
| Fairies | the familiar's skills |
| Sky ports | flying mounts |
| Forges | the Heartglass |
| Spirits | soulglass |
| Alphas | trophies and Alpha keys |
| **Bonus sites (new)** | **the realm's armor** |

**The bonus sites: a realm's armor set, piece by piece.**
- Each realm's three bonus sites each give **one named piece of that realm's set**: a helm, a chest piece and boots. The piece is in the **site's own elements** (doc 107), as a resistance to its main element and a small bonus of its second.
- All three together give a **set bonus**:
  - Gildenmark: +10 % health;
  - Fernheim: +10 % mana;
  - Cragland: +1 armor per hit taken, up to 5;
  - Cinderheim: burning ground does not hurt you.
- The pieces sit in the realm's attack/defense band (doc 105 §4), a step above what the realm's shops sell, so they are worth the detour without breaking the balance.
- **The relic stays**, as the vault's extra, for the hall.

| Realm | Bonus site → piece |
|---|---|
| Gildenmark | Leafbound Library → helm (grass/storm), the Pale Keep → chest (earth/shadow), the Toadstool Deep → boots (grass/shadow) |
| Fernheim | Moonglass Spire → helm (water/shadow), Glimmerdeep → chest (water/earth), Root Hollow → boots (grass/earth) |
| Cragland | Sky Cloister → helm (storm/water), the Dusk Hall → chest (water/grass), the Hundred Pillars → boots (earth/shadow) |
| Cinderheim | the Still Hall → helm (shadow/earth), Tumblestone → chest (earth/fire), the Winding Deep → boots (fire/storm) |

**The islands, made part of the road:**
- The familiar island's trader names, the first time, which forge its tray metal is for. The metal then shows on the map's "Next on your path" once that realm's forge has risen, so the tray isn't missed.
- The castle islands keep the skills. A castle's warden is in the castle's elements, like the sites.
- **The harbor villages:** each sells one thing found nowhere else in its realm — the island's own gear, as today.

**The Tome:** every place's page names its reward before you go in, once you've heard of it.

**Paintings needed:** 12 armor pieces (icons), and the three set looks on the hero would come later, if wanted.

## Telling the realm's own sites from the bonus sites (Kris: "we also need a way to distinguish between the main dungeon and tower, that are needed for the realm, vs. the bonus sites. open to proposals")

Today, only the name in the map's list gets a ★. Five ways, which can be combined (my pick: A + B + C + E):

| | How | Where you see it |
|---|---|---|
| **A** | **A beacon.** The realm's tower and dungeon each fly the realm's great banner and send up a soft column of light at night, visible from far across the realm. Bonus sites have neither. | In the world, from afar |
| **B** | **Map markers.** The two realm sites get a large gold crowned marker. Bonus sites get a small silver rune marker; mage towers a violet one; harbors an anchor. A legend on the map. | The map and minimap |
| **C** | **Words at the door.** The entry prompt says "[Tab] Enter Silverwood Palace — the realm's tower: needed to go on" or "… — a side adventure". The loading card says the same. | At the entrance |
| **D** | **Grander entrances.** The eight realm sites get bigger, gilded painted entrances (a paint wave of 8). | In the world |
| **E** | **The journal.** "Next on your path" only ever points at the realm's sites. Bonus sites are listed apart, under "Side adventures", each with its reward (the armor piece). | The journal and the map's side panel |
