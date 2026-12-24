*Each finding of a lore review: its id, severity (S1 blocks or spoils · S2 contradicts the story · S3 a slip a player could notice · S4 polish), what was wrong, the fix, and its state. The nightly play-test adds to it (`zola-lore-check`); Kris's choices are asked in the Lab (Saga & lore) or by quick question.*

### Review 1 — Dec 24, 2026 (the whole book against the game)

**Fixed the same day**

| id | sev | What was wrong | Fix |
|---|---|---|---|
| L-01 | S2 | Dec 23 took "Runeheim" off the Tome's title and the first-load screen, and two Bible rows (R-119, R-129) said to remove it — but Runeheim is still the land's name (Kris, Dec 24) | "The Runeheim Tome" back; the Bible rows corrected |
| L-02 | S2 | Morwen and Brask came north forty years ago and "four years later the gate shut" — 36 years, the old timeline | "twelve years later" |
| L-03 | S2 | The Black Tide "in the eighth winter" (Sólveig, Sister Mael, Marta, Greta) and "eight years later" (Benno) — it is year 6 | sixth / six years |
| L-04 | S3 | Ages left on the 36-year timeline: Mira 36, Vela 47, Corr 44, Benno 57, Garrick 59, Iva 52 | 28, 39, 36, 49, 52, 44 (from their own backstories) |
| L-05 | S2 | Hana: Ketil died in the second winter, then "fourteen winters later" the babes came — the storm is year 12 | "ten winters later" |
| L-06 | S2 | Runa: Geir died in the eleventh winter, she saw the tree dim the next spring and "for twelve years said nothing" before the storm — the storm would be year 24 | Geir died in the first winter |
| L-07 | S3 | Corr joined the watch at sixteen (year 8) yet "watched that light for twenty-eight years"; Ilsa's "twenty-eight years of poems" | twenty years |
| L-08 | S4 | Brask writes one letter every winter since the realms closed — "thirty-five of them" | twenty-eight |
| L-09 | S2 | Nell: "her husband Eyvind" — but Eyvind is Dagny's husband; and Dagny "watched his light for twenty-eight winters" though they died in years 5 and 7 | Nell's sister Dagny and Dagny's husband Eyvind; Dagny and Bramble: twenty-one winters |
| L-10 | S2 | Hallveig died two ways: a fever in the eighth winter (Rolf) / lost on the Downs road in the second year (her own file and memories) | the Downs road (her memories); Rolf's backstory follows; Linnet sang to her twenty-six winters |
| L-11 | S2 | Frida died two ways: the ninth winter (Tob) / "three winters later" (her file) | the ninth winter, when Gildenmark fell quiet |
| L-12 | S2 | Yrsa is Benno's mother (Benno) but "Benno was my apprentice for one summer" (Yrsa) | his mother, who married into the village from Millbrook |
| L-13 | S3 | "Only Hallveig lived in the last village" — yet Geir is Runa's husband, Ketil Hana's brother, Frida Tob's wife, Yrsa Benno's mother | the spirits' shared story names all five; Geir's, Ketil's and Frida's files tie them to their families |
| L-14 | S3 | Njal is a carter in his own file, a stonemason in three others; "drove the ore road for twenty years" though he was young | a young stonemason who drove his father's ore wagon |
| L-15 | S3 | Fernheim's fairies and spirits waited "twenty-eight winters" since the Black Tide (22); Cragland's since the Stone-Fall (25; Joreid died in it) | twenty-two / twenty-five |
| L-16 | S1 | A god named or titled before the feast hall: the 20th-spirit caption ("On Odin's high seat"), Brand and Pyra ("the Lady of the Fields", ×5), Holt's quote of Torvi ("Not Odin's") | "the high seat of the gods"; "the one who brought the spring"; "Not a god's name" |
| L-17 | S2 | Captain Vela and the sky ports (gone since round 173): her backstory, saga line, six lines, Hesk's, Brask's and Wren's lines, her two rescue lines | longboats, wind-kites, Vela's Lookout |
| L-18 | S3 | The Ravens Sigrid, Ulf and Kettil shared names with three of the forty | Astrid, Erik, Bo (Kris: easy to say) |
| L-19 | S3 | Two Binders shared names: Mord (the spirit Mord) and Ulfar (Wild Ulfar, a castle teacher) | Skorri, Brodd |
| L-20 | S2 | One seller per item (Dec 23) not in the stories: Tilda "supplies and ammunition", Brask "armor", Benno "the merchant", Coral's metal; the building label "General Shop" | Tilda's General Store; Brask's weapons; Benno's bakery; Coral's last crate |
| L-21 | S2 | The Glasswrights' Tale: "a forge beneath its mountains" (the forges rise from the sea) and "Mira's tray from the isle trader's metal" (Gildenmark's comes from the mine) | reworded |
| L-22 | S3 | Hjalti: "the forge keys in any order" — each key opens the next forge (round 146) | "each key opens the next forge" |
| L-23 | S3 | British spelling in 50 lines (colour, harbour, grey, favourite, mould, traveller, plough), the credits ("story draughts"), the Tome ("The Armourer"), "smoulder" | US English |
| L-24 | S3 | "an Cinderheim" ×3, left by a name swap | "a Cinderheim" |

**Open (Kris's choice, or next round)**

| id | sev | What | Proposal |
|---|---|---|---|
| L-30 | S2 | Sky-port leftovers in 17 game files: the Tome's realm road and Vela's entry, the old lessons, the journal's "Sky ports", the sky mounts' texts, the Sovereign Bow's "Defend all four Sky Ports", the Skysilk quest, the sandbox | **Kris, Dec 24: clean them all** — done Dec 24: the live lines reworded (Vela's spyglass, the eagle, the Tome's road, the Skysilk line, the realm list behind ZSKY173.cut); the code that no longer runs since round 173 (the sky scene, its shop, lessons, sandbox rows, music notes) is listed in `lore_rules.json` `dead_code` and skipped by S2 |
| L-31 | S4 | Vela's crossing has no cut-scene (Bram, Mira and Dunn have theirs) | **Kris: paint it** — request next round |
| L-32 | S3 | Two Hjaltis: the spirit chained at Muspelheim's gate, and spirit Sigrid's living apprentice in a hamlet after the end | rename the apprentice (Toki) |
| L-33 | S4 | Two unused fairy-monarch designs carry taken names (Hallvard, Cindra) | rename them if they are ever used |
| L-34 | S4 | The Lab's saga map still plans a Gildenmark fairy monarch; the game has monarchs only in Fernheim, Cragland, Cinderheim | drop it from the map |
| L-35 | S3 | The child spirits (Bersi, Ragna, Joreid, Mord) and the rule that no child but the twins is pictured before the end | **Kris: child spirits are fine** — only living children are kept out until the spirit cycle is restored (the twins excepted). Closed |
| L-36 | S4 | The painting list gives the spirits other trades than their files: Joreid "a tanner" (she was three), Mord "a miller", Bersi "a shipwright" | match the files |
| L-37 | S3 | Benno's bakery has no counter since Dec 23, and his story is the merchant's | **Kris: keep it, story-only** — Benno the baker with Old Mother and his quest; the bakery sells nothing |
| L-38 | S3 | An old notice "four forges rise from the sea, and Muspelheim wakes" (all at once) vs one forge per realm (round 146) | check it never shows; remove |
| L-39 | S4 | The 40th-spirit caption "above the lake, the clouds begin to open" plays after the end, when Asgard is already in the lake | **Kris: change it** — done ("…and under the lake, something old begins to shine.") |
| L-40 | S4 | The opening says "No child had been born alive in a lifetime" — it was twelve years | keep (the village's feeling), or "in twelve long winters" |
| L-42 | S3 | Asgard's two other gate styles have no open painting | **Kris: paint them** (asgB/asgC_gate_open); the great gate's open painting stands in |
| L-41 | S4 | The agent context files (`docs/agent-context/zola-saga.md`, the project's `claude/agent-context/zeldara-saga.md`) are older than this book ("Cinderheim burn", Zeldara) | this book replaces them; they point here |
| L-43 | S3 | Runa's old village fund called the Thaw's festival "the Blossom Feast" (that is the true spring's, after the end) | done Dec 24: "Fund the Thaw-fair" |
| L-44 | S3 | Mira's tray rows still said the metal comes from the isle traders ("Sea-silver (the Corsair Isle trader)") | done Dec 24: with every mine open they name the mine and the Smeltery (27zzzzZS) |
| L-45 | S4 | The paired gems Phoenix Ember and Lodestone name castle wardens q1_d and q2_d that do not exist (only three castle isles per realm) | check `03c-arms-r45.js` GEMS2 sources; give those gems another warden or a mage tower |
