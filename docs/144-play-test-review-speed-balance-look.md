# 144 — Round 177g: the play-test review (speed, balance, the look)

Kris, Dec 21: every play-test also assesses lag, latency and load times; playability and balance (difficulty, gold and other commodities, items, levelling); and visuals, with a deep look at lighting by day, at night and in the adventure sites. Plain speed fixes and plainly wrong visuals are fixed at once; balance only as suggestions unless broken; visual improvements as suggestions with their load cost. Everything that needs his choice goes in the Lab (tab **Play-test**, `tPlay` in 79t0-lab-themes.js).

## How the passes run
- Web, cloud browser (1440 × 813, software drawing: its fps are not real).
- PC (Hermodr): a standing loop of passes on origin/main in a clean worktree, 1920 × 1080, 1280 × 800 and 390 × 844 touch, plus the Electron app; results in Zeldara-desktop\test-results\<date>\pass-NN.

## Fixed (round 177g, PR #5)
| # | Was | Where |
|---|---|---|
| 1 | Village lamp posts and lanterns placed only on the first night, so they popped in at dusk | 27zzzc-r160.js (place on the first tick) |
| 2 | Oswin could spawn on a lamp post | 21v-first-walk.js |
| 3 | Recap and share cards said "our hero" (save keeps hero 'f' / 'm') | 21z2-wave2.js `Z2.hero` |
| 4 | Save slot line broke in two in the flex column | 04d-profiles.js `slotLine` |
| 5 | HUD XP banners and tip used 100 × level, a third of `_xpNeed` | 21w-hud102.js |
| 6 | Pause badge on the area banner | styles.css (top 84 px) |
| 7 | F9 readout counted 0 draw calls under Phaser 4 (instanced draws) | 04i-perf.js |

world.bin.gz was restamped with the new hash (header only); none of these touch world generation.

## Measured (build of 32e4424)
Game page 9.38 MB (2.81 MB gzip): code ≈ 2.49 MB gzip, atlas + scenery indexes 1.04 MB (0.23 gzip), inline pictures and fonts 0.32 MB gzip. Phaser 4.2.1 1.38 MB (0.35 gzip). Baked world 0.91 MB gzip, 12.3 MB raw. dist 784 MB. vercel.json: max-age=0 on everything.

## Open in the Lab
Bake goes stale on any code change (A GitHub Action / B narrow hash / C as now); splitting the page for a faster first screen; XP pacing (world kill 5–9 XP vs 300 × level; S1–S3); look V1–V4 (title note, lamp placement vs props, one dialog face, dusk pools on pale ground); lighting checks per pass.
