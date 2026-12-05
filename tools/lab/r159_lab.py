#!/usr/bin/env python3
"""Round 159 — the Lab: adds round 159 to the top of the "Rounds 157–159" tab (renamed) and the atlas of every site to the top of the
"Adventure sites, remade" tab (both updated in place, no new tabs). Reads tools/lab/r159_blobs.json, tests/out/sites159.json and
/tmp-free inputs only. Writes lab/src/js/79n9-zb-lab-r159.js.      python3 tools/lab/r159_lab.py"""
import json, os, subprocess, sys
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(os.path.join(H, '..', '..'))
B = json.load(open(os.path.join(H, 'r159_blobs.json')))
SV = json.load(open(os.path.join(R, 'tests', 'out', 'sites159.json')))
SH = json.load(open(os.path.join(H, 'r159_shots.json'))) if os.path.exists(os.path.join(H, 'r159_shots.json')) else {}
SZ = json.loads(subprocess.run([sys.executable, os.path.join(R, 'tools', 'size', 'size_budget.py'), '--json'], capture_output=True, text=True).stdout)
FIX = [['braziers ?: "i still see some light leaking through the walls where the walls meet as you walk around"',
        'Tested: every light in a sample of rooms, the light it reaches against the true line of sight — the light shapes have no gaps. What you see is the Phaser lights themselves (they light walls and floor without knowing about walls) showing through where the dark is thinnest. That dark is now deeper (0.76, was 0.6): what creeps round a corner falls to about a third.'],
       ['qf_cragland ?: "let\'s only have the aurora reflect off water, not at the top of the screen by default at night"', 'No curtains in the sky. The aurora is drawn only into the water you can see — lakes, rivers, sea, reeds — upside down, rippled, soft at the edges (≈0.2 ms a frame). Video below.'],
       ['qf_dungeon ?: "half way in between … you are also emitting too much light … we just need to balance the default light properly"', 'Auto-exposure aims at 29 (was 52); the dark is deeper; your light smaller and softer (r 280, was 320; 0.75, was 1.0). Brightness (median): round 156 → 7, round 157 → 43.5, now → see the site snapshots (each shows its number).'],
       ['qf_village ?: "the lights are pulsing way too quick, too much, and not diffuse enough, and should have different cadences and rhythms"', 'Each light breathes on two slow rhythms of its own (4–12 s and 2–5 s), about a fifth as deep; its glow 1.35× wider and fainter. Dungeon torches the same, a little livelier.'],
       ['title ?: "still need to incorporate in my previous feedback"', 'Six movements each; between them they rest looking away. The owl moves mostly its head, every 2–5 s; the fox looks round every 2–6 s; the birds\' new wingbeat, faster; fog drifting in the lower right; the volcano\'s smoke rising and flowing like the falls. (The birds\' sheet still never brings the wings fully down — one bird asked again, below.)'],
       ['dancer ✓ / the paintings', 'Her painted frames are in: 8 bound frames, slowly to and fro; the 4 freed frames when you free her. The 80 light sources and 48 wall fronts are cut — pick below.']]
SIZE_ROWS = [[k, '%.0f MB' % v] for k, v in SZ['now'].items()]
RED_ROWS = [[k, '%.0f MB' % v] for k, v in SZ['redundant'].items()]
PLAN_ROWS = [[k.lstrip('~ '), '~%.0f MB' % v] for k, v in list(SZ['plan'].items()) + list(SZ['save'].items())]
VIDEO = [['r159-v720av1', '720p, AV1/VP9 ~1.5 Mbps', '~310 MB', '~1.06 GB', 1], ['r159-v720h264', '720p, H.264 2.9 Mbps (the test clips today)', '~600 MB', '~1.35 GB', 0],
         ['r159-v1080av1', '1080p, AV1 ~3 Mbps', '~620 MB', '~1.37 GB', 0], ['r159-v1080h264', '1080p, H.264 ~6 Mbps', '~1.25 GB', '~2.0 GB (over)', 0]]
RULES = ['Review candidates live in their own families and never ship until picked (this round: light157, light159, wall157; the logo takes already).',
         'One sound format per build: .ogg on desktop (music as Opus 96 kbps); .mp3 only for the web version.',
         'Cut-scenes at 720p AV1/VP9 ~1.5 Mbps (1080p only for a few big moments if you want); every clip capped at its line\'s time.',
         'Paintings cut and packed at the size the game shows them.',
         'Every round the size ledger runs and the Lab shows the total against the 1.5 GB budget; anything adding more than 25 MB is called out before it is made.',
         'Pictures packed per family, so a Steam patch re-sends only the changed family (keep it — no single giant atlas).']
LIGHTS = [('sc_lt157_lamps', 'Street lamps and lamp posts'), ('sc_lt157_sconces', 'Wall torches and sconces'), ('sc_lt157_braziers', 'Braziers'), ('sc_lt157_runelamps', 'Rune lamps and rune-stones'),
          ('sc_lt157_lanterns', 'Lanterns'), ('sc_lt157_crystals', 'Glowing crystals'), ('sc_lt157_plants', 'Glowing plants and fungi'), ('sc_lt157_lava', 'Lava cracks, vents, fire pits'),
          ('sc_lt157_candles', 'Candles and candelabras'), ('sc_lt157_magic', 'Magic lights'),
          ('sc_wf157_stone', 'Wall fronts — stone'), ('sc_wf157_ice', 'Wall fronts — ice'), ('sc_wf157_ember', 'Wall fronts — ember rock'), ('sc_wf157_timber', 'Wall fronts — timber'), ('sc_wf157_crystal', 'Wall fronts — crystal cave'), ('sc_wf157_roots', 'Wall fronts — roots')]
RESEARCH = ('<b>How northern towns were lit</b> (sources at the bottom): lighting was the <b>householder\'s</b> job. Stockholm\'s first lighting decree is 1697; in 1749 every property owner had to keep a lantern lit from dusk to midnight in the dark season — <b>except on bright moon nights</b>. '
            'Torches and open fires in the streets were <b>forbidden</b> (wooden towns burn); the call before going out was "Don\'t forget the lantern!"; the lamps were dim oil lights nicknamed "wolf eyes". '
            'Amsterdam, the northern model: 1505 anyone out after 9 pm carried a lantern; 1544 lanterns in the busiest streets; 1579 inns kept a light until 10 pm; 1595 every twelfth house hung a candle lantern; 1597 lamplighters, and the night watch with rattles. Fuel: rapeseed and linseed oil; wax only for church and hall. '
            'Elsewhere, link-boys (torch bearers) walked people home; Paris put a torch at each crossing in 1588, lanterns in 1594.')
VL = [['r159-vl_homes', 'Light comes from the homes', 'Every lived-in house: warm shutters (built) and a householder\'s lantern on an iron arm by its door — lit at dusk, out at midnight game-time.', 1],
      ['r159-vl_inn', 'The inn, the hall and the temple keep theirs all night', 'The bright anchors you steer by: the inn\'s lantern under its sign, the hall\'s door lamps, the temple lamp.', 1],
      ['r159-vl_posts', 'A lantern post in about every fourth house', 'Along the main ways only (the 1595 rule, scaled): no lamp posts out in the meadows.', 1],
      ['r159-vl_watch', 'The night watch', 'A watchman (a villager spirit) walks the lanes with a lantern on a pole — a moving light — calling the hours; he can light your way home a stretch.', 1],
      ['r159-vl_fire', 'Fire only where it is safe', 'Cressets on the gate pillars; the bonfire and braziers only on the green on feast nights; the forge\'s glow. No torches along the timber lanes.', 1],
      ['r159-vl_harbour', 'The harbour and the river', 'Pier lantern, ship\'s stern lanterns, the lighthouse at the river mouth (your ✓) and small light posts along both banks.', 1],
      ['r159-vl_moon', 'Moon nights', 'On bright-moon nights fewer lanterns are lit (the 1749 rule); on dark-moon nights every one — the moon starts to matter.', 0],
      ['r159-vl_warm', 'Dim, warm, steady', 'Oil and tallow light: small soft amber pools that breathe slowly — no fast flicker (as you asked).', 1]]
PROP = [['r159-p_slits', 'Brazier slits — light patterns (your g_brazier note)', 'A dark hall with a wall of carved slits and 4–6 braziers before it. Each lit brazier throws its own shafts (real cone lights + the shadow map) through its slits; together they draw a pattern — a rune, a constellation, a key — shown on a plaque by the door. Complete it and the door in the pattern opens. A wrong brazier spoils it with a stray shaft: fill your bucket at the room\'s basin (2 douses a fill) and douse it — it hisses out in steam that briefly blurs the shafts. Harder: two walls, braziers that burn down, a slit ring you turn. Where: Dawn Sanctum, the Hundred Pillars, the Observatory. Paint: a slit wall and plaque, a bucket and basin (2 sheets).'],
        ['r159-g_thief', 'Light thieves — the Lampwight (your g_shades note)', 'A small quick creature of soot and smoke darts in and snatches your light: for 8–12 s you carry none, and see only by the room\'s braziers, sconces and glows (your fairy keeps a faint glow — never blind). Get it back by hitting the Lampwight (it flees to the darkest corner, glowing with your light — follow it) or standing 3 s in a lit brazier\'s pool. Fair: never in a boss fight, one at a time, a sound and a flicker warn you a second before. Where: the brazier and lamp sites, as a Keeper\'s guard, and the Lights-Out trial.'],
        ['r159-shades', 'The shades — asked (your p_shades ✓)', '4 frames creeping, 4 shrinking back from light (sc_sh159_shades). They live in the shade-trap sites and shrink from any light you carry or kindle.'],
        ['r159-lighthouse', 'The lighthouse and the river lights — asked (your d_beam ✓)', 'Where the village\'s river meets the sea; its beam sweeps at night as a real cone light (about 1 ms); small light posts along both banks. Two lit takes and one by day, five posts. Built in r160.']]
KEPT = [['The frames batch (heroes 128 clips, ~$36)', 'r160: batch start pictures, the runner (4 at a time, resume, log), the cutter, the game\'s motion loader behind a switch — then you run the heroes'],
        ['Slime', 'the new Gemini clips cut and compared (r160)'], ['Fairy familiars give light; Plan B with sun- and moon-position shadows', 'r160'],
        ['Puzzles, trials and drama you picked', 'order, mirror, shadow, relay, lens, moon, shades; rebuild, kindle, moth, prism, eclipse, stealth, duel; intro, Solmyrk, hall ceremony, photosafe storm — r160–r162'],
        ['The layer decisions (all ✓)', 'monsters lit + a rim in the dark; fire self-lit; text and bars above the dark — r160'],
        ['Scene lighting', 'interiors and the Hall of Deeds (r160), islands and sky (r161), volcano games (r162)'], ['The rig', 'more hero positions and its lag (r160)'],
        ['Phaser 4 follow-ups', 'outline ring, retiring ?engine=3, the sweep of the other scenes, the test_round151 failure']]
CMD = [['Push round 159', '<code>cd C:\\Claude\\games\\Zeldara-v4</code> then <code>git push origin main</code>'],
       ['Paint round 159 (5 sheets, 44 pictures)', '<code>.\\tools\\sprites\\paint.ps1 -List r159</code> — village lanterns, torches, the lighthouse and river posts, the shades, one bird'],
       ['The benchmark, once more', 'the game with <code>?bench=1</code> on the laptop; paste the result in the top box'],
       ['Gemini slime (from round 157, if not done yet)', '<code>.\\tools\\sprites\\frames_pilot.ps1 -Service gemini -Only clover_slime</code> — the new clips are in, so only if you want another take']]
# the atlas of every site
MAIN = {'wake': 'Wake / free / light the floor\'s %s', 'lever': 'Work the floor\'s %s', 'verse': 'Find the lost %ss and read them', 'order': 'Step on the %ss in their order', 'pick': 'Find the one true %s',
        'tune': 'Ring the %ss low to high', 'plates': 'Push the %ss onto their marks'}
SITES = []
for s in SV:
    r = s['rec'] or {}; obj = r.get('obj') or 'piece'; floors = []
    for k, f in enumerate(s['floors']):
        c = {}
        for o in f.get('pz') or []: c[o['t']] = c.get(o['t'], 0) + 1
        floors.append({'n': k + 1, 'pieces': c, 'chests': len([t for t in f.get('treasure') or [] if t and t[0] == t[0]]) + (1 if (f.get('pzx') or {}).get('chest') else 0),
                       'secrets': len(f.get('secrets') or []), 'calm': len(f.get('calm') or []), 'rooms': len(f.get('rooms') or []), 'lights': len(f.get('lights') or []),
                       'traps': len((f.get('pzx') or {}).get('traps') or []), 'size': '%d×%d' % (f['w'], f['h'])})
    SITES.append({'id': s['id'], 'name': s['name'], 'sec': s['sec'], 'type': s['type'], 'boss': bool(s['boss']), 'd': (s.get('design_info') or {}).get('d', ''),
                  'deed': (MAIN.get(r.get('main'), '%s') % obj) + (' (%d a floor)' % r['n'] if r.get('n') else ''), 'seal': (r.get('say') or {}).get('seal', ''),
                  'key': (r.get('key') or {}).get('n'), 'sub': {'cab': 'a locked cabinet (the Keeper carries its key)', 'plate': 'a plate-locked vault'}.get(r.get('sub'), r.get('sub')),
                  'trap': r.get('trap'), 'floors': floors, 'map': B.get('map_' + s['id']), 'shots': [dict(x, b=B.get('shot_%s_%d' % (s['id'], i + 1))) for i, x in enumerate((SH.get(s['id']) or {}).get('shots', []))]})
REALM = {1: 'Gildenmark', 2: 'Fernheim', 3: 'Cragland', 4: 'Cinderheim'}
D = dict(B=B, FIX=FIX, SIZE=SIZE_ROWS, RED=RED_ROWS, PLAN=PLAN_ROWS, TOTAL=round(SZ['total_mb']), BUDGET=SZ['budget_mb'], VIDEO=VIDEO, RULES=RULES, LIGHTS=LIGHTS, RESEARCH=RESEARCH, VL=VL, PROP=PROP, KEPT=KEPT, CMD=CMD, SITES=SITES, REALM=REALM)
out = ('// 79n9-zb-lab-r159.js — round 159 (made by tools/lab/r159_lab.py — edit there). Picks: r159-<id>.\nvar R159=' + json.dumps(D, ensure_ascii=False, separators=(',', ':')) + ';\n'
       + open(os.path.join(H, 'r159_lab_render.js'), encoding='utf-8').read())
open(os.path.join(R, 'lab', 'src', 'js', '79n9-zb-lab-r159.js'), 'w', encoding='utf-8').write(out); print('ok', len(out) // 1024, 'KB')
