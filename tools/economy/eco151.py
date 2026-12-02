#!/usr/bin/env python3
"""Round 151 (Kris on eco_gold_a: "too dramatic, let's do something in between as proposals"; on eco_gold_b: "i need to see a deeper proposal
and more analysis to support this. make it its own lab"; on site_replay: "i'm worried you will get too much gold and experience from farming a
single site … you can only get rewards twice in total for any single adventure site"). Gold measured against EVERYTHING it can buy, not only
the kit: every item in the realm's shops, the village fund, the saddles, Brokkr's tempering. Story gold is estimated as the story path's share
of the realm's XP (the model gives gold for everything once). Reads tests/out/eco149.json + /tmp shop data (tools/lab/r151_shop.json).
→ tests/out/eco151.json"""
import json, os
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
E = {r['q']: r for r in json.load(open(os.path.join(R, 'tests', 'out', 'eco149.json'))) if r['era'] == 'now'}
SH = json.load(open(os.path.join(R, 'tools', 'lab', 'r151_shop.json')))
KIT = {1: 600, 2: 1700, 3: 2600, 4: 5000}
FUND = {1: 1500, 2: 6000, 3: 7000, 4: 14000}; SADDLE = {1: 200, 2: 800, 3: 1500, 4: 3000}; END = {4: 14000 + 5000}      # tempering ×3 levels, the great feast year
shops = {q: 0 for q in (1, 2, 3, 4)}
for k, v in SH['items'].items():
    q = int(k.split('|')[0])
    if q in shops: shops[q] += v['sum']
OPT = {'now': {}, 'light': {'all': 0.75}, 'mid': {'all': 0.6}, 'purse': {'world (one sweep)': 0.5, 'side sites': 0.55, 'castle isles': 0.7, 'mage towers': 0.7},
       'ab': {'all': 0.5}}
out = {'realms': [], 'opts': list(OPT)}
for q in (1, 2, 3, 4):
    r = E[q]; P = r['parts']; share = r['xpStory'] / r['xpAll']
    buy = shops[q] + FUND[q] + SADDLE[q]; buyAll = buy + END.get(q, 0)
    row = {'q': q, 'gold': r['gold'], 'story': round(r['gold'] * share), 'share': round(share, 2), 'kit': KIT[q], 'shops': shops[q], 'fund': FUND[q], 'saddle': SADDLE[q], 'end': END.get(q, 0), 'buy': buy, 'buyAll': buyAll,
           'parts': {k: [v[1], v[2]] for k, v in P.items() if v[1]}, 'gpm': {k: round(v[1] / v[2]) for k, v in P.items() if v[1] and v[2]}, 'opt': {}}
    for o, M in OPT.items():
        g = sum(v[1] * M.get(k, M.get('all', 1)) for k, v in P.items())
        row['opt'][o] = {'gold': round(g), 'story': round(g * share), 'xBuy': round(g / buyAll, 2), 'xBuyStory': round(g * share / buyAll, 2), 'xKitStory': round(g * share / KIT[q], 1)}
    # farming one side site: its gold per clear and per minute; with "rewards twice" its total is capped at 1.5 clears
    side = P.get('side sites', [0, 0, 0]); n_side = 7      # 4 side sites + 3 bonus sites a realm (eco149_raw)
    per = side[1] / n_side; mins = side[2] / n_side
    row['farm'] = {'perClear': round(per), 'min': round(mins, 1), 'perHourNow': round(per / mins * 60) if mins else 0, 'capTwice': round(per * 1.5)}
    out['realms'].append(row)
json.dump(out, open(os.path.join(R, 'tests', 'out', 'eco151.json'), 'w'), indent=1)
for r in out['realms']:
    print(r['q'], 'gold', r['gold'], 'story', r['story'], 'buyAll', r['buyAll'], 'x', {o: (v['xBuy'], v['xBuyStory'], v['xKitStory']) for o, v in r['opt'].items()}, 'farm', r['farm'])
