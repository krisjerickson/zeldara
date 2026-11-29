# 101 — Fit and finish: the whole game, arc by arc

Round 145. Kris asked for a full fit-and-finish analysis: a thesis of the game's arcs, the improvement vectors, combat and economy in depth, the game played many times at every difficulty, and a study of similar and different games.

**How it was measured.**

- **Rules audit** (`tests/audit_rules.py`, run after every round from now on). It tours the village, every window, the Tome, a site floor change and a pop-up pile-up. It counts:
  - emoji on screen;
  - old pixel characters;
  - paintings that were asked for but never made;
  - Tome entries without a name, picture or words, or with stale text or a story secret;
  - a loading card between floors;
  - pop-ups covering each other;
  - instructions said twice.
- **Playthrough model** (`tests/sim_playthrough.py`). It runs the game's real numbers from inside the page (ITEMS, MDEFS, ZDIFF, the level caps, the foe levels and the boss table) through a fight model.
  - Scope: 4 difficulties × 3 player skills (novice, average, expert) × 6 stages (the four realms, Muspelheim, Asgard), 120 runs each. That is about 8,600 simulated site and boss runs.
  - **These are model estimates, not recorded human play.** The skill profiles are assumptions:
    - hit rate 62 / 76 / 90 %;
    - foe attacks dodged 35 / 55 / 75 %;
    - spells used 0 / 35 / 60 %;
    - blocks 10 / 30 / 55 %.
  - Where the model and real play disagree, trust play.
- **Hands-on passes** in the game itself: floor changes timed, the home and hall walked, the dialogue portraits, the inventory, the Tome opened page by page.

---

## 1. The thesis: what the game is made of

The game is a **story-first Norse adventure for two twins**. It has three layers:

1. **A world loop.** Explore four realms → clear adventure sites → beat the Alphas and the bosses → free spirits and gods.
2. **A village loop.** Spirits come home → the village grows through five story seasons → the feast hall and the end.
3. **A collection loop.** The Tome, trophies, relics, familiars and mounts.

The game is strongest where the three layers touch: a freed spirit walks into the village and tells you their tale, a trophy goes on your wall, a season changes the rooms. It is weakest where a layer runs alone. Combat in the late realms is a numbers wall, and some help text repeats what you already know.

| Arc | What is strong | The gap | The move |
|---|---|---|---|
| **Visual** | The painted storybook look is consistent: characters, scenery, loading screens, story panels | Pixel leftovers (fixed this round: the hero pick, dialogue letters, the inventory fallback). Interiors were static across the seasons (now: a garland and a floor piece per season) | Finish the painted mounts on the lift. Add seasonal variants of interior props for the busiest rooms (tavern, shop, library) |
| **Help and story support** | Oswin's lessons, the ? panel, rule cards, the Tome | Loading tips repeated the lessons (now site lore). Some keys were taught wrong (B map, Q journal, H help: fixed) | Keep the audit's "said twice" check at 0. Teach new things in the moment, once, and file them in ? |
| **Overall story** | The twins, the golden mask, gods freed one by one, the feast and the first cry | Story secrets leaked in a few places (Odin and Allfather in spirit memories, the basket hint, "false god": fixed) | Story gate: the audit's secret check runs every round (0 now) |
| **Unique mechanics** | Element matchups, the Lodestar and Godsbane, familiars that fight with you, the twin who reads sagas | Elements matter less than they should for average players (the model has them using the right element 40 % of the time) | Show the matchup on the target ring (a small ▲ or ▼). Make familiars nudge you toward the right element |
| **Familiars** | One per element, with skills | Little reason to swap mid-site | Swap on a key with a one-line bark that names the foe's weakness |
| **Monsters and Alphas** | 80 Alphas, each with a trophy | Alphas are found by chance | Mark one wanted Alpha per realm on the quest board, with a bounty. Show trophies in the hall (built this round) |
| **Bosses** | Phase plans, tells, arenas | Boss HP outscales the hero at Cragland and Cinderheim; fights get long, not harder (§4) | Fewer HP, more pattern: add a mechanic per phase rather than HP |
| **Adventure sites** | 36 sites with painted loading art and lore | The floor-change card (removed, replaced by a 0.14 s blink). Same-feeling floors in mid-realm sites | One named room per site (a set piece: a collapsing bridge, a flooded hall). Preload near the stairs (done) |
| **Villager stories** | 40 spirits, 20 fairies, 16 mages with backstories, voices and requests | Hard to find who has something new | The quest mark (done) plus a "new tale" glow on the Tome page. The twin can point you there at home |
| **Economy** | Shops by trade, gold by realm, crafting at the forge | Late gold exceeds what there is to buy (§5) | Gold sinks that matter: hall upgrades, mount gear, the Alpha bounty board |
| **Home and trophies** | New: two rooms, trophies on the wall, tables for relics, the twin talks | The rooms change only with the story stage | Seasonal props and painted rugs (requested, `r145`) |
| **Seasons** | Five story seasons across the village, the world and now the interiors | Seasons are mostly visual | One small seasonal mechanic each: thaw floods, summer festivals, autumn harvest prices, winter ice paths, the blossom feast |
| **Music and sound** | ≤125 BPM medieval midcore, per realm and time | Boss music repeats across phases | A phase-2 layer per boss theme |

---

## 2. The improvement vectors

| Vector | Where it hurts today | Measured | Target | Done this round / next |
|---|---|---|---|---|
| **Latency** | Floor changes, entering buildings, first pictures of a site | 0.6–1.1 s per floor change on the build server's software renderer (0.3 s uploading the floor canvas, 0.17 s first-time drifters). Estimated 0.1–0.3 s on a real GPU | < 0.3 s, no card | Card removed; 0.14 s blink; preload within 5 tiles of the stairs. Next: build the next floor's canvas in idle time |
| **Legibility** | Pop-ups over each other; the letter in place of a face; the bars over the inventory | Overlaps: 0. Portrait letters: fixed (by-name lookup plus retry while the picture loads) | 0 overlaps, every face painted | Health and mana moved beside the inventory (5 looks to pick) |
| **Friction** | Repeated instructions; walking back for potions | "Said twice": 0. Novice Wayfarer uses 11–16 potions per Fernheim–Cragland site (model) | Each instruction once; potions scale | Per-difficulty fixes in §6 |
| **Interest and excitement** | Mid-realm sameness; long boss fights | Boss fights 26–49 s for average players; Cragland and Cinderheim fights get longer at higher difficulty without new patterns (model) | Each boss ≤ 45 s with a new pattern per phase | Bosses: more pattern, less HP |
| **Fairness** | The spikes at Cragland and Cinderheim | Foe level gap +2.6 (Cragland) and +5.3 (Cinderheim) over the level cap (§4) | Gap ≤ +2 at every cap | Raise the caps, or lower the foes (§6) |
| **Consistency** | Rules applied in one place, missed in another | Audit 7/10 → target 10/10 this round | 10/10 every round | Audit is now standing |
| **Reward and collection** | Relics with nowhere to go; trophies invisible | — | Every collectible shown somewhere | The hall's tables and wall; the Tome's Trophies page (80) |
| **Accessibility** | Hearthside is the only safety net | — | Assist toggles on top of difficulty | Hades and Celeste style assists (§7) |

---

## 3. Combat, in depth

**Melee.**
- A swing every 0.45 s (model).
- Damage is ATK against DEF with the difficulty's HP multiplier on the foe.
- Melee carries the game for novices: in the model they never cast.
- *Finish:*
  - a 3-hit combo with a heavier third hit;
  - a short pause on hit (40–60 ms) on Alphas and bosses only.

**Ranged and projectiles.**
- Bows and thrown weapons share the melee ATK curve.
- Foe projectiles are the main source of chip damage in Cinderheim.
- *Finish:*
  - give every foe projectile a 0.3 s readable tell;
  - make ranged weapons the answer to fliers (bonus vs flying).

**Spells and mana.**
- *Correction (round 145c):* the mana pool **already grows 3 a level** (50 at level 1, 107 at level 20, since round 102); the model read it at level 1. Gear adds +15 to +25 a piece (Mage Hood +15, Arcane Focus +20, Arcane Circlet +25).
- Regeneration is 1.5/s in a fight and 4/s at rest (plus gear).
- Spells cost **16–68**, so the top spells need gear just to be castable once.
- *Finish:*
  - show the cast cost on the spell bar, greyed when short.

**Blocking and rolling.**
- Blocks cut damage (the model credits 10 / 30 / 55 % of hits blocked by skill).
- The roll is its own move now (the old Roll scroll is out of the Tome).
- *Finish:*
  - the **perfect block** already exists (round 103: Shift within 0.2 s of the blow — no damage, the striker staggers, the next swing is a sure critical); round 145c adds 5 mana back;
  - roll i-frames shown by a brief afterimage (already in the sprite set).

**Potions and food.**
- The potion heals **25** and the elixir **60**, flat. A level-20 hero has 215 HP, so a potion is 12 % of the bar — this is the main driver of the late "potion spam" (novice Cinderheim: 30–55 potions per site, model).
- *Finish:* make potions heal the larger of their flat amount or a share of max HP:
  - potion 25 HP or 30 %;
  - elixir 60 HP or 60 %;
  - food 10–20 % over time.

**Elements.**
- The matchup table is rich, but players use it only when it is visible.
- *Finish:* the ring's ▲ or ▼, and the familiar's bark.

**Bosses (from the game's table).**

| Realm | Bosses (level, HP at Wayfarer) |
|---|---|
| Gildenmark | Goblin king (lv 4, 718), dark warlock (lv 5, 567) |
| Fernheim | Swamp witch (lv 6, 1,739), storm mage (lv 8, 1,490) |
| Cragland | Iron sentinel (lv 10, 3,078), rock dragon (lv 12, 3,420) |
| Cinderheim | Shadow lord (lv 16, 5,616), lava titan (lv 14, 6,264) |
| Muspelheim | Four forge-masters (lv 19, 2,706–3,300), four guardians (lv 18, 720–960), Surtharn (lv 22, 10,200) |
| Asgard | Grimnir (lv 23, 6,030) and the golden mask |

- Muspelheim's forge-masters are **easier than Cinderheim's bosses** (model: 0 % boss deaths for average players on Wayfarer, fights of about 10 s).
- *Finish:*
  - raise the forge-masters to about 4,000 HP and give each one a second phase;
  - cut Cinderheim boss HP by about 20 % and add a pattern instead.

---

## 4. The playthroughs, per difficulty (model estimates)

Each cell: **site death rate / boss death rate / potions per site / boss fight seconds.**

### Hearthside

| | Gildenmark | Fernheim | Cragland | Cinderheim | Muspelheim | Asgard |
|---|---|---|---|---|---|---|
| Novice | 0/0/3/26 | 0/1/6/33 | 0/**44**/10/39 | **63**/25/**30**/26 | **60**/0/8/11 | **62/73**/12/47 |
| Average | 0/0/0/18 | 0/0/1/23 | 0/0/2/29 | 0/2/7/21 | 0/0/0/7 | 0/0/2/39 |
| Expert | 0/0/0/12 | 0/0/0/14 | 0/0/0/16 | 0/0/0/12 | 0/0/0/4 | 0/0/0/22 |

### Wayfarer

| | Gildenmark | Fernheim | Cragland | Cinderheim | Muspelheim | Asgard |
|---|---|---|---|---|---|---|
| Novice | 0/25/8/34 | 0/**67**/11/38 | **93/96**/16/34 | **100**/46/39/26 | **100**/0/12/14 | **100/100**/12/33 |
| Average | 0/0/3/24 | 0/0/3/31 | 2/14/8/39 | **64**/15/21/26 | **52**/0/5/10 | **70**/33/8/46 |
| Expert | 0/0/0/17 | 0/0/0/19 | 0/0/0/23 | 0/0/1/17 | 0/0/0/6 | 0/0/0/30 |

### Shieldbearer

| | Gildenmark | Fernheim | Cragland | Cinderheim | Muspelheim | Asgard |
|---|---|---|---|---|---|---|
| Novice | 0/**99**/10/27 | **96/100** | **100/100** | **100**/67 | **100**/22 | **100/100** |
| Average | 0/35/7/34 | 8/**52**/11/41 | **98/82**/13/43 | **100**/41/34/28 | **100**/0/8/15 | **100/100**/9/36 |
| Expert | 0/0/2/25 | 0/0/1/30 | 0/0/2/37 | 0/2/7/26 | 0/0/0/9 | 0/2/2/46 |

### Ragnarök

| | Gildenmark | Fernheim | Cragland | Cinderheim | Muspelheim | Asgard |
|---|---|---|---|---|---|---|
| Novice | 15/**100** | **100/100** | **100/100** | **100**/83 | **100/96** | **100/100** |
| Average | 0/**99**/9/27 | **98/100** | **100/100** | **100**/67 | **100**/26 | **100/100** |
| Expert | 0/24/7/37 | 0/18/7/44 | 25/39/11/49 | **67**/23/25/33 | **70**/0/5/13 | **67/72**/9/54 |

**What the tables say.**

1. **The wall is structural, not difficulty-specific.** The foe level ranges are:
   - Gildenmark 1–5 (cap 5);
   - Fernheim 8–12 (cap 10);
   - Cragland 16–19 (cap 15);
   - Cinderheim 23–26 (cap 20).

   The gap grows from −2.5 to +5.3 levels. On top of it, flat potions and fixed base mana fall behind the hero's 215 HP. Every difficulty shows the same knee at Cragland and Cinderheim; the multipliers only move where it bites.
2. **Expert players are fine everywhere but Ragnarök.** Ragnarök is meant to be brutal, but 67–70 % site deaths for experts from Cinderheim on means even the best players stall.
3. **Hearthside novices still hit the wall** at Cinderheim and Asgard (60–73 %). Hearthside should be the "everyone sees the end" mode.
4. **Muspelheim is a breather** at every difficulty: easier bosses than the realm before it.

### Per-difficulty recommendations — modeled, not guessed

The shared package was run through the same model (`VARIANT=1 python3 tests/sim_playthrough.py` → `tests/out/sim_v.json`):

- level caps **5 / 11 / 17 / 23**;
- potions heal **the larger of 25 HP or 30 %** of max health, elixirs the larger of 60 HP or 60 %;
- +3 mana per level, modeled as spells used 15 points more often by players who cast;
- Hearthside monster damage 0.65;
- Shieldbearer boss HP 1.3;
- Ragnarök count 1.35.

**Site deaths at Cinderheim, before → after (model):**

| | Hearthside | Wayfarer | Shieldbearer | Ragnarök |
|---|---|---|---|---|
| Novice | 63 % → **0 %** | 100 % → **58 %** | 100 % → 100 % | 100 % → 100 % |
| Average | 0 % → 0 % | 64 % → **0 %** | 100 % → **82 %** | 100 % → 100 % |
| Expert | 0 % → 0 % | 0 % → 0 % | 0 % → 0 % | 67 % → **0 %** |

**Boss deaths at Asgard:**
- Wayfarer novice: 100 % → 52 %;
- Shieldbearer average: 100 % → 18 %;
- Ragnarök expert: 72 % → 0 %.

**What it means per difficulty:**

| Difficulty | Verdict | Recommendation |
|---|---|---|
| **Hearthside** | The package fixes it: every skill reaches the end with almost no deaths | Take the package. Add the assist toggles (§6) for players who want even less |
| **Wayfarer** | Average and expert players are fine. Novices still fall at Cinderheim (58 %), Muspelheim (62 %) and Asgard (55 %) | Take the package, plus a one-time offer of Hearthside or assists after two deaths in a row at the same site |
| **Shieldbearer** | Better through Cragland; average players still hit a wall from Cinderheim on (80–87 %) | Package, plus monster damage 1.2 → 1.1 from Cinderheim on and the perfect block. Re-run the model; target 20–35 % |
| **Ragnarök** | The level-cap change makes experts unkillable (0 %), which is too easy for the hardest mode | Keep Ragnarök on the **old caps** (or foes +2 levels) so experts sit around 25–40 %. Add Ragnarök rewards (a trophy frame per Alpha, a hall banner) |

**Two side effects the model caught:**

1. A potion healing only 30 % would heal *less* than today's 25 HP in the Gildenmark (30 % of 54 = 16). Wayfarer novice boss deaths there jumped from 25 % to 69 % in the first run, hence "the larger of".
2. The breather at Muspelheim remains at every difficulty: the forge-masters need their HP and a second phase.

## 5. Economy, shops and trophies

**Gold per site (model, average player, Wayfarer):**

| Realm | Gold per site | Best-in-slot gear |
|---|---|---|
| Gildenmark | about 290 | 560 |
| Fernheim | about 900 | 835 |
| Cragland | about 1,800 | 1,675 |
| Cinderheim | about 3,300 | 2,320 |

- From Fernheim on, **one site pays for a realm's full gear.** Gold piles up with nothing to buy.
- *Gold sinks that fit the story:*
  - hall upgrades (rugs, banners, a bigger trophy wall, 500–3,000);
  - mount tack and dyes (300–1,500);
  - the Alpha bounty board (a fee to reveal where the wanted Alpha is);
  - feast contributions that change the celebration (cosmetic);
  - relic restoration at Mira's workshop (turns a found relic into a usable charm).
- **Where you buy:** each trade has its shop (armory, clothier, jeweler, apothecary, merchant, forge). A shop that names what it does not sell ("the apothecary has brews; armor is at the armory") would save trips.
- **Trophies:**
  - 80 Alpha trophies;
  - the hall shows up to 22 on the wall at once (you pick which);
  - the Tome has a Trophies page.
  - *Next:* a set bonus per realm (all 20 Alphas of a realm → that realm's banner in the hall and +5 % damage there).

---

## 6. Similar and different games — what to borrow

*From general knowledge of these games.*

| Game | Why it is relevant | What to borrow |
|---|---|---|
| **Zelda: A Link to the Past / The Minish Cap** | Top-down adventure, dungeons, items that open the world | One signature item per realm that changes how you move. The Lodestar already does this; give each realm one |
| **Tunic** | Secrets, a manual found in pieces | The Tome as a found book: pages with hand-drawn margins, lore unlocked by finding things |
| **Hades** | Story told through dying and returning; God Mode | **Assist that grows**: +2 % damage reduction per death, capped at 40 %, toggled in settings — no shame and no difficulty switch |
| **Celeste** | Assist Mode | Separate toggles: game speed 80 %, unlimited mana, invulnerability — under "Assist", apart from difficulty |
| **Stardew Valley** | Seasons, a museum of finds | Seasons that change what you do (§1); the museum is your hall's tables and wall |
| **Spiritfarer** | Spirits with stories, a home that grows | Each spirit asks for one thing for the village (requests exist), and the village visibly changes when it is done |
| **Animal Crossing** | A home that reflects what you collected | Trophies, relics and seasonal decor in the home (built) |
| **Dead Cells** | Fast, readable combat | Hit pause, clear tells, a perfect-block reward |
| **Moonlighter** | Shop and dungeon economy | A gold sink you enjoy: selling found relics in your own stall |
| **Sea of Stars** | Painted look, timed hits | Timed actions (the perfect block) |
| **Elden Ring** | Optional difficulty through spirit summons | Familiars as the difficulty valve: stronger familiars when you struggle |
| **Diablo IV** | World tiers | Ragnarök as an end-game tier with its own rewards |

---

## 7. The rules audit (this round)

**Before:** 6/10. **After this round's fixes:** see the round-145 tracker.

**Fixed:**
- DOM emoji 0; old pixel characters 0.
- The Tome: no unnamed entries, every entry has a picture.
- Stale words: realm names; the sky port spelling; the old Roll scroll.
- Story secrets 0.
- The floor loading card is gone.
- Pop-up overlaps 0; instructions said twice 0.

**Still open:** 31 picture sheets requested (`r145`) that stand in with existing art until painted.

---

## 8. The next twelve, in order

| # | Change | Effort | Expected effect |
|---|---|---|---|
| 1 | Level caps 5/11/17/23 (Ragnarök keeps the old ones) | Small (data) | Removes the Cragland and Cinderheim wall (model: Wayfarer average 64 % → 0 % at Cinderheim) |
| 2 | Potions heal the larger of flat or share | Small | Novice Cinderheim potions per site 30 → 14 on Hearthside (model) |
| 3 | +3 mana per level; spell cost shown on the bar | Small | Spells become part of the late game for average players |
| 4 | Assist toggles (Hades and Celeste style) | Medium | Everyone can see the end |
| 5 | Per-difficulty tuning (§4) | Small | Each difficulty lands on its target |
| 6 | Muspelheim forge-masters: HP and a second phase | Medium | No breather after Cinderheim |
| 7 | Element ▲ or ▼ on the target ring; the familiar's bark | Small | Elements used about twice as often (estimate) |
| 8 | Perfect block | Medium | An expert's skill reward |
| 9 | Gold sinks: hall upgrades, tack, the bounty board | Medium | Gold means something after Fernheim |
| 10 | One set piece per site | Large | Sites feel distinct |
| 11 | A seasonal mechanic per season | Medium | Seasons you play, not only see |
| 12 | Boss phase-2 music layers | Medium (music lab) | Fights escalate |

---

## 9. Kris's decisions (round 145c)

| # | Change | Verdict | Built |
|---|---|---|---|
| 1 | Level caps 5/11/17/23, Ragnarök keeps 5/10/15/20 | ✓ | Yes (`27zl-fit145.js`) |
| 2 | Potions by share | ? — "stronger potions … needed for higher levels … a minimum of 15 % is OK, but not 30 %" | Floor of 15 % for healing potions; the old Elixir at least 30 %. Five gap-filling ideas re-proposed in the Lab |
| 3 | Mana per level; cost on the bar | ✓ | The cost on the X slot, dimmed when short (the +3 a level was already in) |
| 4 | Assist toggles | ✗ | — |
| 5 | Per-difficulty tuning | ? — "do all this, but see my note for the potions — elixirs at least 30 %" | Hearthside 0.65 from Cragland, Shieldbearer boss HP 1.3 and 1.1 from Cinderheim, Ragnarök count 1.35 |
| 6 | Forge-masters | ✓ | +35 % health (their three phases already stand) |
| 7 | Element ▲/▼ and the familiar's word | ✓ | Yes |
| 8 | Perfect block | ✓ | Already in (round 103); +5 mana back |
| 9–12 | Gold sinks, set pieces, seasonal mechanics, phase-2 music | ✓ | Next round |
