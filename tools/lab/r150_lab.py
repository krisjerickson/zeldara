# tools/lab/r150_lab.py — round 150: writes lab/src/js/79n9-t-lab-r150.js (the tab "Round 150: built, the site screen and glory, proposals").
# Data: r150_blobs.json (the Lab assets), tests/out/eco150.json (tools/economy/eco150.py), /tmp speeds (copied into r150_speeds.json).
# Run from the repo root.
import json, os, statistics as ST
H = os.path.dirname(os.path.abspath(__file__)); J = lambda n: json.load(open(os.path.join(H, n)))
R = os.path.abspath(os.path.join(H, '..', '..'))
BL = J('r150_blobs.json'); ECO = json.load(open(os.path.join(R, 'tests', 'out', 'eco150.json'))); SPD = J('r150_speeds.json')

# ── the monsters' speeds: today, and the proposed spread ──
rows = [r for r in SPD['rows'] if r[9] > 0]
eff = sorted(r[9] for r in rows); M0 = ST.mean(eff)
HERO = 150; ROLL = SPD['roll']; HR = HERO + (ROLL[0] - HERO * ROLL[1]) / (ROLL[2] + ROLL[1])
TARGET = round(HR * 1.05)      # "slightly higher than the hero with roll"
CAL = [1.0]
def remap(v, k=1.0): return max(90, min(320, round(TARGET * CAL[0] * (v / M0) ** 0.6 * k)))
for _ in range(6): CAL[0] *= TARGET / ST.mean(remap(v) for v in eff)      # the average lands on the target despite the floor and ceiling
new = sorted(remap(v) for v in eff)
pct = lambda a, p: a[int(p * (len(a) - 1))]
hist = lambda a, step: [[b, sum(1 for x in a if b <= x < b + step)] for b in range(0, 340, step)]
DIFF = [['Hearthside', 0.62], ['Wayfarer', 0.85], ['Shieldbearer', 1.0], ['Ragnarök', 1.1]]
SPEED = {'hero': HERO, 'roll': ROLL, 'heroRoll': round(HR), 'target': TARGET, 'n': len(eff), 'still': len(SPD['rows']) - len(eff),
         'now': {'mean': round(M0, 1), 'p10': pct(eff, .1), 'p50': pct(eff, .5), 'p90': pct(eff, .9), 'min': eff[0], 'max': eff[-1]},
         'new': {'mean': round(ST.mean(new)), 'p10': pct(new, .1), 'p50': pct(new, .5), 'p90': pct(new, .9), 'min': new[0], 'max': new[-1]},
         'histNow': hist(eff, 20), 'histNew': hist(new, 20),
         'diff': [[d, k, round(ST.mean(remap(v, k) for v in eff))] for d, k in DIFF],
         'ex': [[r[0], r[4], r[6], r[9], remap(r[9])] for r in sorted(rows, key=lambda r: r[9])[::max(1, len(rows) // 12)]][:13]}

BUILT = [
 ['stamps', 'The map stamps now look the same on the map as in the bar', 'The bar showed the painted stamps; the map still drew the old emoji. The map now draws the same painted stamp (in a small dark disc so it reads on any ground).', 'stamps'],
 ['gauges', 'The gauges on a small screen', 'With room left of the inventory, the gauges shrink to fit it (down to 60 %). On a narrow screen, where the inventory filled the width, the gauges go down to 55 % and the inventory steps aside by their width, so they never overlap. (860 × 540 below.)', 'inv'],
 ['hold', 'The title\'s picture-alone moment: 1.0 s', 'As you asked.', None],
 ['rise', 'When a forge rises: the tower, the dungeon and an island', 'A realm\'s forge rises once its boss tower AND boss dungeon are done AND you have set foot on one of its islands (its familiar isle or a castle isle). Safety net (the B you picked): at the latest, when the next realm\'s tower falls — so a forge is never left behind. The Tome\'s entry for each forge says so.', None],
 ['strength', 'The forges\' strength: 0.7 / 0.8 / 0.9 / 1 by realm, and the foes too', 'Each forge-master is 70 / 80 / 90 / 100 % of its full (Cinderheim) strength by the realm it rose in, and every foe inside stands at Cinderheim\'s level scaled the same (their health, attack, armour, level). A Gildenmark hero who sails to the Ember Forge meets level-17-ish foes and a master at 70 % of the last realm\'s — too hard to finish, as you asked. The Tome entry says this too.', None],
 ['floors', '2.5D for the floor pieces (your ✓)', 'Mosaics, star-map floors, rune circles, stage floors, pools and daises now lie in the same gentle view as the rugs.', None],
 ['bodies', 'The monsters\' bodies: bigger to walk into, a core you cannot roll through', 'Walking: every monster\'s oval at its feet is about a quarter bigger (0.75 → 0.95 of its radius across, 0.42 → 0.52 deep; a boss 0.55 → 0.68 of its body). Rolling: a roll still slips past the edge, but the middle 45 % of that oval (its hard core) stops the roll — you tumble into it and stop, still with the roll\'s moment of safety. Diagram below.', 'bodies'],
 ['pzpaint', 'The puzzle pieces will use their paintings the moment they are in', 'Ordered this round: every trap\'s tile in three states (quiet, about to fire, firing) — the lightning runes, the shade pools, the bog, the spikes, the rubble, the icicles, the spores, the fire vents — and the pressure plate (up, pressed), the step tile (dark, lit), the portcullis and the stair\'s seal. The game is ready for them: each replaces its drawn version as soon as it is painted.', None],
 ['title', 'The title in layers is wired, waiting for its paintings', 'Everything you ✓ in round 149 is ordered (below) and the title already knows where each piece goes (the boxes on the painting). Each piece joins when all its frames are in; until the base is in, your still painting shows. The floes wait to be placed once painted (their exact spots are measured from the pieces).', 'tl_boxes'],
]
FIRE = [['t1', 'Take 1 (round 145)', 'The drawn flames: glow shapes over each brazier, ember motes rising. (Recorded again today.)'],
        ['t2', 'Take 2 (round 146)', 'The painted hall; the other painted frames faded in over it at most a quarter, ~3 s a cycle. You: "way too subtle". (Recorded again today.)'],
        ['t3', 'Take 3 (round 146)', 'Same, faster and fully, only inside the flames. You: still too much / pixel fire.'],
        ['t4', 'Take 4 (round 147)', 'Six painted flame frames over each brazier, five a second. You: too fast, embers, the trench tongues over the orbs.'],
        ['t5', 'Take 5 (round 149)', 'Slow, uneven flicker; no tongues. You: "hover awkwardly above the braziers".'],
        ['t6', 'Take 6 (round 149b)', 'Sunk a fifth into the bowls, foot faded. You: embers again, middle braziers off, choppy, the orbs\' dark square, Zola at the door, the coals\' glow gone.'],
        ['t7', 'Take 7 (now)', 'Every flame box measured again by hand (the middle four had taken in the glow round them and stood up to 40 px too tall, so the flames sat off their bowls and too big). The "embers" were a loose spark painted into one of the six frames — cut away, with the frames\' cyan/pink fringe. Each frame now cross-fades into the next (0.2–0.3 s) instead of jumping. The coals of the hearth glimmer again (round 146\'s painted frames, cut down to the hearth only, slowly) with a low warm light along it. The dark square under Odin and Freya was the soft ground shadow every painted prop gets, cut flat by its picture\'s edge — the orbs float, so it is gone. You and Zola now start inside the hall, past the gate posts.']]
PAINT = [['The puzzle pieces', '3 sheets · 30', 'Each trap\'s tile ×3 states (24), plate up/pressed, step dark/lit, portcullis, stair seal'],
         ['The title in layers', '12 sheets · 147', 'The base without animals and sails (1); hare, fox, owl (10 frames each); the sails; 5 floes; 8 falls × 6; aurora + reflection × 4; birds, fish, deer × 6'],
         ['Toil loops A', '4 sheets · 32', 'Eight tasks × 4 frames: pick, haul, cart, bellows, anvil, bucket, winch, slag'],
         ['Toil B — the forty at their trades', '10 sheets · 40', 'Each spirit at the task of their old trade (the weaver at the bellows, the shipwright at the winch, the smith at the anvil…); the children spirits hold a lantern for the workers instead'],
         ['The retreats', '15 sheets · 120', 'Every form that is not the last: the four forge-masters (2 forms each), Surtharn (5), Solmyrk (2) — side and going-away, 4 frames each'],
         ['The great boss stairs', '2 sheets · 14', 'The 8 realm bosses, the 4 forges, Surtharn, Solmyrk']]
data = dict(B=BL, ECO=ECO, SPEED=SPEED, BUILT=BUILT, FIRE=FIRE, PAINT=PAINT)
out = ('// 79n9-t-lab-r150.js — round 150 (made by tools/lab/r150_lab.py — edit there): built this round, the feast fire\'s takes side by side, the new site screen and the glory marks, '
       'and the proposals (harder sites, layouts, the stairs, the monsters\' speed, the economy). Picks: r150-<id>.\nvar R150=' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n'
       + open(os.path.join(H, 'labzv.js'), encoding='utf-8').read() + '\n' + open(os.path.join(H, 'r150_lab_render.js'), encoding='utf-8').read())
open(os.path.join(R, 'lab', 'src', 'js', '79n9-t-lab-r150.js'), 'w', encoding='utf-8').write(out)
print('speeds now', SPEED['now'], 'new', SPEED['new'], 'diff', SPEED['diff'], 'heroRoll', SPEED['heroRoll'])
