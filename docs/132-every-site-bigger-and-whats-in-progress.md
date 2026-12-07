# 132 — Round 169: every adventure site bigger, the end over Mirror Lake, and what is in progress

Kris, this round:
- "update all of these and put into a single lab for me to review" (the bigger floors for every site);
- the title screen;
- the harbour design;
- "check in on everything still in-progress";
- a whole cut-scene with the Gemini video API;
- "Next tip" on the loading screens;
- the realm passes painted rounds ago;
- thin white lines;
- the end over Mirror Lake (the World Tree under the water, the old piece of Asgard, a hard cut-off, then "remove the aurora reflecting");
- no structures on the passages between realms;
- the hero tinted at realm borders.

Lab: the new **"Round 169"** tab. It shows all twenty realm sites with every floor mapped (click a map to zoom), everything in progress, and the cut-scene plan.

## Done

| Ask | Done |
|---|---|
| The bigger floors | The other 15 realm sites (Fernheim, Cragland, Cinderheim) are now 1.32× wide and tall, about 1.75× the ground, like Gildenmark's five in round 163 (`27zzzn-sites169.js`). Towers get T, H or L building outlines; dungeons get mine galleries and a cliff terrace. Every floor's open ground is 98–100 % connected. Boss towers have about 2,400–2,600 walkable tiles a floor and boss dungeons about 4,900–5,300. |
| Next tip | A "Next tip ›" button on every loading screen. |
| The end over Mirror Lake | The aurora is no longer drawn in the water. Where the World-Tree tattoo crosses water it is laid under it: a third of the light, washed blue. Its glow no longer stops at a chunk's edge (the hard cut-off). Asgard's sunken spires (the planned crown and wall-tower tops) sit lower, paler and half see-through. |
| Passages between realms | No camp is set within about 9 tiles of a crossing. |

## In progress — the honest list

| Item | Status |
|---|---|
| Mage towers, castles, isles: bigger floors | Not started |
| The title screen | All 55 Gemini clips are on the PC (the last two today). Next: the takes in the Lab for picks, then the title. |
| The realm passes | Painted in rounds 134–142 (Bram's bridge, Mira's lift and its ride frames, Dunn's iron bridge, Vela's pass) and never wired. Next round, with shots. |
| The harbour layout | Comes with the town at size B |
| Town size B, Hallvard, the board, the Ledger | Not built |
| World Tree rising, Dunn's longboat, the sea | Not built |
| Thin white lines | Likely the lapping foam drawn round the pier's walk cells, which became water under the painted pier in round 167. To find. |
| The hero tinted at realm borders | The grade is a camera filter. Fix: the hero on a camera of its own. |

## Cut-scenes with the Gemini video API

`tools/video/clips.py` already does it: painted panel → Gemini Omni Flash → clip. 22 clips are written; 1 has been made.

The proposed test is the opening, one clip per panel, stitched with cross-fades, music and subtitles. The cost is about $5 a take at 720p. This is an estimate, not financial advice.
