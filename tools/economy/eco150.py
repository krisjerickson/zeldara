#!/usr/bin/env python3
"""Round 150 (Kris: "i'm worried you are able to level up and get gold too easily now. let's do a deeper analysis and repropose, similar to how
we analyzed the full economy in a previous lab"). Reads round 149's model of the live game (tests/out/eco149.json, eco149_raw.json: every
source of XP and gold per realm, story player vs explorer) and models three proposals side by side. → tests/out/eco150.json
Estimates: the shares of each source are the model's; the "explorer" is everything in the realm once; the "story player" is the round-149 path."""
import json, os
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
E = [r for r in json.load(open(os.path.join(R, 'tests', 'out', 'eco149.json'))) if r['era'] == 'now']
RAW = json.load(open(os.path.join(R, 'tests', 'out', 'eco149_raw.json')))
TARGET_STORY_XP, TARGET_EXPL_XP = 1.15, 1.6      # reach of the realm's cap: a story player hits it near the end of the realm, an explorer early in the next
TARGET_GOLD = {'A': 3.0, 'B': 4.5, 'C': None}      # story gold as a multiple of the realm's kit
SINKS = {1: 500, 2: 1600, 3: 3200, 4: 6500}       # option B/C: what the new sinks would take from a story player per realm (reforge, potions, spirits, hall)
out = {'realms': [], 'sinks': SINKS}
for r in E:
    q = r['q']; need = r['needToCap']; kit = r['kit']
    xs = r['xpStory'] / need; xa = r['xpAll'] / need; g = r['gold']; gk = g / kit
    # gold of an explorer ~ the realm's full purse (the model's parts summed)
    gall = sum(v[1] for v in r['parts'].values())
    mx = TARGET_STORY_XP / xs
    row = {'q': q, 'need': need, 'xpStory': r['xpStory'], 'xpAll': r['xpAll'], 'reachStory': round(xs * 100), 'reachAll': round(xa * 100), 'gold': g, 'goldAll': gall, 'kit': kit,
           'goldKit': round(gk, 1), 'goldKitAll': round(gall / kit, 1), 'parts': r['parts'], 'minutes': r['minutes'],
           'xpMult': round(mx, 2), 'reachStoryNew': round(xs * mx * 100), 'reachAllNew': round(xa * mx * 100)}
    for opt in ('A', 'B'):
        k = TARGET_GOLD[opt] * kit / g; row['gold' + opt] = round(k, 2); row['goldKit' + opt] = round(g * k / kit, 1); row['goldKitAll' + opt] = round(gall * k / kit, 1)
    row['goldC_left'] = round((g - SINKS[q]) / kit, 1); row['goldB_left'] = round((g * row['goldB'] - SINKS[q]) / kit, 1)
    out['realms'].append(row)
out['need'] = RAW['need']; out['caps'] = RAW['caps']; out['kitG'] = RAW['kit']
json.dump(out, open(os.path.join(R, 'tests', 'out', 'eco150.json'), 'w'), indent=1)
for x in out['realms']:
    print(x['q'], 'reach story %d%% all %d%% → xp×%.2f → %d%% / %d%%;  gold %d (%.1f× kit, all %.1f×) → A ×%.2f (%.1f×)  B ×%.2f (%.1f×, after sinks %.1f×)  C sinks only → %.1f×' % (
        x['reachStory'], x['reachAll'], x['xpMult'], x['reachStoryNew'], x['reachAllNew'], x['gold'], x['goldKit'], x['goldKitAll'], x['goldA'], x['goldKitA'], x['goldB'], x['goldKitB'], x['goldB_left'], x['goldC_left']))
