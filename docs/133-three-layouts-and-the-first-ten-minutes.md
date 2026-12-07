# 133 — Round 170: three layouts for every site, the first ten minutes built, the reproposals

Kris, this round:
- "i liked all the first 10 minutes proposals, let's go for them. other game mechanic proposals i have mixed feedback on - see these and then repropose for some";
- "new adventure site layouts need to be remade with three total proposals … the 2nd ones should go back and see the additional ideas … hallways to connect entire wings … dungeon hallways that open up entirely separate cavern rooms, raised hills and walkways elevated above … come up with more ideas";
- "let's keep the soul gem in there, as its nice and thematic".

Lab: the new **"Round 170"** tab.

## The first ten minutes (built, `27zzzo-first170.js`)

| Step | Now |
|---|---|
| Oswin on the Green | Walk, three swings — and the wolf at the sheep pen at once (≈2:30, was ≈4:30). Oswin then walks you from the pen to his guild. |
| The guild | Three errands, each through a building: <br>– the iron sword at the shop, then Brask at the armory (combo, perfect block); <br>– Oswin's purse and a goblin's ring at the east camp, then Iva the jeweler (an emerald); <br>– Nell's net, then Rolf's free cup at the tavern. <br>Then the first goal card (the four sigil quarters). |
| Runa | Her words, then you Tab at the Runestone yourself. |
| Errands done (or 25 min) | Your twin at the library (the Tome, the Saga), then the walk to the Hall of Deeds. |
| Leaving the village | Pia waves from her meadow. |
| Every place | – Hana at 200 g; <br>– Corr on night 1; <br>– the Relic Keeper with your first relic; <br>– your twin at the crypt after your first guardian; <br>– a fairy at the Runestone with your first familiar; <br>– Hallvard and the fund's first slate after tower 1. |

The arrow on the little map follows each step.

## Small picks (built)

- **Gold by kind of site:** first clears pay ×1.5 at boss sites, ×1 at side sites and isles, ×0.75 at mage towers and castles.
- **Mira's workshop** opens when Mira is freed. She is the second builder (realm 2's tower); before, it opened with the first castle.
- **After the end,** Odin and Freya name the souls still bound and the great deeds still undone.
- **Docks:** a dock is laid only over open water along its full width. Otherwise it faces right (0°) from the first clear spot down the coast.
- **The Heartglass** stays as it is, soul gem included (Kris).
- **The opening** is now one whole cut-scene: five panels, wave 4 of the clips list, ready for Kris's run. One take costs about $4 at 720p (estimate, not financial advice).

## Three layouts per site (`27zzzp-sites170.js`)

| Proposal | What it is |
|---|---|
| **A** | Today's floors. |
| **B** | The round-164 archetype from doc 127's table:<br>A wings, B galleries and raised walkways, C keep and courtyards, D tower round a shaft, E ant-hill warren, F hill in the cave, G chasm and bridges, H flooded halls. |
| **C** | A new shape:<br>I ruin fallen into the earth, J spiral descent, K towers and sky-bridges, L hub, spokes and the loop back, M underground river, N mirrored halves, O terraces and switchbacks, P sinkholes and far caverns, Q the stacks, R root web. |

**Size:**
- B and C are built at the agreed size: about 3,900 walkable tiles a floor for towers and 7,500 for dungeons.
- The open-air shapes are capped at about 21,000 tiles a floor, so they come in under that.
- Every floor of all 40 is joined, with the way on reachable.

**Status:** off until Kris picks (`ZS170.PICK`).

**More ideas, not drawn yet:**
- the collapsing floor;
- rising and falling water;
- the lift shaft;
- one-way drops;
- the dark copy;
- moving platforms;
- the outside walk;
- doors that open from one side.

## Reproposed (Lab, each with Kris's note)

- **Runa's card:** each new realm's waystone gives a card of its four quarters.
- **The sky ports:** each port opens with its realm's tower. Flyers fly only over opened realms.
- **The village fund:** realm slates of 4–6 big projects at about 80 % of a realm's spare gold, plus seasonal projects and a crown project per realm.
- **The Relic Hall:** three blessings at 4, 8 and 12 relics, each once a day.
- **Realm armor:** head, gauntlets and feet in the realm's element, set on the arms wheel.
- **Castle skill ranks:** rank 2 and rank 3 through trials at the masters' practice rings.
- **Elder familiars.**
- **Outposts:** one per realm; small pennants on cleared camps; no banners on the Green.
- **Bounty marks,** explained.
- **The crypt** stays rewards-free.
- **The Dragon:** the reward for completing the game, given by Odin and Freya.

## Next

- Kris's picks: the layouts, the reproposals, the more ideas.
- From round 168: x_alpha, x_villager, sky ships at the harbour, the Hall of Deeds crown.
- Still pending:
  - the realm passes wired;
  - the white lines;
  - the hero out of the realm grade;
  - the title clips into the Lab;
  - mage/castle/isle layouts;
  - the town at size B.

## Tests

- `test_round170`:
  - the wolf, errands, card and Runa;
  - errands → twin;
  - the moments;
  - gold by kind;
  - Mira;
  - docks over water;
  - all 40 proposals joined;
  - no errors.
