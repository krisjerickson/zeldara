# 105 — Spawns, respawns, chests, weapons and scenery variety: the proposal

Round 146.

## 0. Fixed this round

- **Killed foes coming back white.** A timer brought 30 % of slain overworld foes back after any 60 s away, including a building visit. They came back with the white death-flash tint still on. The timer is off now, and any foe brought back is cleared of the tint. The new rules in §2 replace it.
- **No foe engages you as you arrive in a site.** Foes within 9 tiles of where you arrive are moved 12–20 tiles away. If no free spot is found, the foe is left idle until you come close.

## 1. Fixed spawns: every foe has its place (proposal)

The only random things that stay random are the overworld search spots and other chance finds.

**The overworld:**
- Each realm is cut into 6–10 hunting grounds (meadow, forest edge, marsh, crag pass…).
- Each ground has a fixed roster: which kinds, how many, and where they stand.
- Every kind of the realm appears in at least 2 grounds, so no kind can be missed. This is the basis for 100 % completion.
- Alphas keep their fixed lairs.

**Adventure sites:**
- Each floor's foes are written into the floor plan: the kinds and the fight zones, from the puzzle/fight split in doc 104.
- Every site kind appears in at least 2 floors across its realm's sites.

**The Tome** gains a "Where" line for every foe, naming the grounds and sites where it lives.

## 2. Respawning (proposal, Kris's rules)

**Overworld, per realm:**
- **Finishing an adventure site in that realm:** about 25 % of the realm's slain foes come back, as whole groups (2–3 hunting grounds refill), not spread thinly.
- **Clearing the realm** (its boss sites done): about 50 % more come back.
- **Beating the realm's mini-volcano** stops overworld respawning in that realm for good.

**Adventure sites:**
- Each time you enter, 40–60 % of the slain foes are back, chosen by floor zone.
- **Beating Surtharn** stops site respawning everywhere.

**For everyone:**
- A foe never yet beaten stays until you beat it, so 100 % completion is always reachable.
- Respawned foes come back clean: full health, no tint, at their own spot.

## 3. Chests: planned, not random (proposal)

**Every chest has a fixed content, written into the site or ground plan:**
- gold;
- a potion of the realm's tier;
- materials for the forge;
- one named piece of gear per site;
- relics for the hall;
- the occasional spell tome or skill scroll.

**A chest once opened stays empty.** Unopened chests keep their loot through respawns.

**Rarer and harder to reach** (doc 104): behind secret walls, lever gates, traps or puzzle rooms.

**The balance is kept with the numbers already tuned:**
- gold per site (§5 of doc 101);
- experience per realm against the level caps 5/11/17/23;
- potion supply against the 15 % minimum heal;
- forge materials against the recipes.

A spreadsheet of every chest's contents is built first and checked against the playthrough model at all four difficulties before any change goes in.

## 4. Weapons: slower growth (done in part, proposal for the rest)

**Done:** the forged elemental blades now wait for their realm:
- Frost/Flame/Thunder Iron (tier 1): from the start;
- Glacier Sword (tier 2) and its two partners: Fernheim;
- Permafrost (tier 3) and its two partners: Cragland;
- Absolute Zero (tier 4) and its two partners: Cinderheim.

**Why:** before this, a Glacier Sword (14 attack + 7 element) could be forged in the Gildenmark, against an Iron Sword's 5. That's why first-realm foes fell in one or two hits.

**Proposal:**
- **Realm attack bands:**

  | Realm | Weapon attack |
  |---|---|
  | Gildenmark | 1–8 |
  | Fernheim | 8–14 |
  | Cragland | 14–22 |
  | Cinderheim | 22–32 |
  | Muspelheim / Asgard | 32–45 |

- **Element damage counts only against foes weak to it** (today it adds to every hit).
- The playthrough model is re-run to confirm average first-realm foes take 3–5 hits.

## 5. Scenery variety (proposal)

**Very common things** get at least 5 painted varieties each, chosen by a stable hash of the spot so the world doesn't shimmer:
- birch, oak and pine trees;
- bushes;
- rocks;
- grass tufts;
- flowers;
- stumps.

**Fairly common things** get 3 each:
- fallen logs;
- mushrooms;
- reeds;
- fences;
- barrels;
- crates.

**Per realm, its own versions:** Fernheim's willows, Cragland's snow pines, Cinderheim's charred trees.

A paint wave of about 12 sheets (6 pieces each) follows Kris's ✓.
