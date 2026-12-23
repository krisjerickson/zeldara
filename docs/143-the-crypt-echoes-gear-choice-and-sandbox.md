# 143 — Round 178: the crypt's echoes, a gear choice and a sandbox

Kris, Dec 21: "for the crypt and playing echoes of the bosses, we should: 1. allow a choice before entering the boss echo for what equipment to use … previous gear … current gear … other setup … with a special button to press for "ready!" … 2. echo's should be sandboxed … items … should come back to your inventory when complete. Anything you gain during the echo, like gold, experience, etc., should be lost."

Code: `src/js/27zzzzQ-echogear.js` (switches `ZEG.on`, `ZEG.gear`, `ZEG.sandbox`, `ZEG.RUNE_GOLD`). Logic test: `node tests/test_echo_gear.js`.

## What changed

- **First-defeat gear.** When a guardian falls for the first time, everything worn goes into `ps.bossGear[site]` (`{eq, lv, at, src:'first'}`). It is never overwritten.
- **Older saves.** Guardians beaten before this round have no record. "Previous gear" is greyed with a line saying why, and the next win against that guardian (a rematch at its site, or an echo) sets it (`src:'later'` or `'echo'`).
- **The gear card.** Every way into an echo (an alcove, the rune well's list, a friend's challenge code) shows: 1 Previous gear, 2 Current gear, 3 Other setup. Keys 1, 2, 3 and Esc work. The alcove no longer puts the crypt away before the card; the room goes when the echo starts.
- **Other setup.** The pack opens with a "⚔ Ready!" bar on top. Closing the pack without Ready puts the gear back and the echo waits.
- **The sandbox.** Before any gear changes, the playerState is copied into `ps._echoSnap`. When the echo ends (win, fall, or any other way out of the arena, watched every 0.6 s), every key goes back and keys the echo made are dropped. Kept: `medals`, `medalNames`, `echoBest`, `bossGear`, `gday`. So food, potions, ammo and gear come back; gold, XP, levels, Valour and loot fade.
- **The rune's gold bonus** (20 / 40 / 80 for a better rune) is kept: Kris, Dec 21, "Keep the bonus". It is the one gain that survives the sandbox. `ZEG.RUNE_GOLD=false` would let it fade too.
- **A save made mid-echo** (tab closed in the arena) is put back on its next load (`_migrateSave` wrapper), with a one-line notice.
- **The Saga Retold** carries `bossGear` with the runes.

No save version bump: `bossGear` is a new optional key, and `_echoSnap` only exists during an echo.
