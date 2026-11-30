# tools/lab/r148_lab.py — round 148: writes lab/src/js/79n9-q-lab-sites148.js (the Adventure sites tab's new top: every site checked,
# the six one-floor sites, every realm site in the game, and the puzzles explained with their pop-ups) and 79n9-r-lab-review147.js (the
# new paintings to review). Data: r148_recs.json (ZS147.REC / LAB / TRAPS from the game), r148_oth.json (the 32 other sites, measured),
# r148_shots.json and r148_blobs.json (the Lab assets). Run from the repo root: python3 tools/lab/r148_lab.py
import json, os
H = os.path.dirname(os.path.abspath(__file__)); J = lambda n: json.load(open(os.path.join(H, n)))
REC = J('r148_recs.json'); OTH = J('r148_oth.json'); BL = J('r148_blobs.json'); SH = J('r148_shots.json')
SV = json.load(open(os.path.join(H, '..', '..', 'tests', 'out', 'r147.json')))
REALM = ['Gildenmark', 'Fernheim', 'Cragland', 'Cinderheim']
ORDER = ['silverwood', 'sunken_courtyard', 'elven_library', 'hyrule_keep', 'mushroom_forest', 'frost_cathedral', 'lake_ring', 'moonglass', 'crystal_grotto', 'root_hollow',
         'observatory', 'bone_pit', 'sky_cloister', 'rivendell', 'pillared_hall', 'dawn_sanctum', 'lava_archipelago', 'reflecting_hall', 'boulder_field', 'spiral_chasm']
ONE = ['elven_library', 'hyrule_keep', 'mushroom_forest', 'moonglass', 'crystal_grotto', 'root_hollow']
KIND = {'wake': 'use each piece', 'verse': 'find and take', 'lever': 'turn each one', 'order': 'step in order', 'tune': 'use in order', 'pick': 'pick the true one of four', 'plates': 'push the stones onto their marks'}
TRAPN = {'shade': 'shade pools', 'bog': 'the bog', 'spikes': 'spike floors', 'rubble': 'falling rubble', 'icicles': 'falling icicles', 'spark': 'lightning runes', 'spores': 'dream spores', 'flame': 'fire vents'}
sv = {s['design']: s for s in SV}
rows = []
for i, k in enumerate(ORDER):
    s = sv[k]; r = REC['R'][k]; fl = s['floors']
    ok = all(f.get('pz') and f['pz']['traps'] and f['pz']['secret'] and f['pz']['chest'] and f['exitReach'] for f in fl)
    rows.append([k, s['name'], REALM[i // 5], ('realm ' + s['type']) if s['boss'] else 'side', len(fl), r['main'], r['obj'], fl[0]['pz']['need'], r['key']['n'] if r['key'] else '',
                 'block onto a plate' if r['sub'] == 'plate' else 'cabinet key', TRAPN.get(r['trap'], r['trap']), ok])
oth = []
for k, v in OTH.items():
    r = REC['R'].get(k, {}); fl = v['fl']
    oth.append([k, v['name'] if v['name'] != k else {'isle_1': 'Corsair Isle', 'isle_2': 'Bog Isle', 'ember_cave': 'The Ember Cave', 'isle_3': 'The Ember Crypt', 'isle_4': 'Frost Isle'}.get(k, k),
                v['sec'], len(fl), r.get('obj'), fl[0]['need'], TRAPN.get(r.get('trap'), r.get('trap')), sum(1 for f in fl if f['traps']), sum(1 for f in fl if f['secret']), sum(1 for f in fl if f['chest']), all(f['ok'] for f in fl)])
say = {k: REC['R'][k]['say'] for k in REC['R']}
KEYS = {k: REC['R'][k]['key'] for k in REC['R'] if REC['R'][k]['key']}
data = {'B': BL, 'ROWS': rows, 'OTH': oth, 'SAY': say, 'KEYS': KEYS, 'LAB': REC['LAB'], 'TR': REC['TR'], 'MAIN': {k: REC['R'][k]['main'] for k in REC['R']}, 'OBJ': {k: REC['R'][k]['obj'] for k in REC['R']},
        'SUB': {k: REC['R'][k]['sub'] for k in REC['R']}, 'TRAP': {k: REC['R'][k]['trap'] for k in REC['R']}, 'SHOTS': {k: [[os.path.splitext(s[0])[0], s[1]] for s in v['shots']] for k, v in SH.items()}, 'ONE': ONE, 'KIND': KIND, 'TRAPN': TRAPN}
out = '// 79n9-q-lab-sites148.js — round 148 (made by tools/lab/r148_lab.py — edit there). The Adventure sites tab leads with: every site checked\n' \
      '// complete, the six one-floor sites, every realm site in the game, and the puzzles explained with their pop-ups. Picks: sites148-<id>.\n' \
      'var SITES148=' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n' + open(os.path.join(H, 'r148_lab_render.js')).read()
open(os.path.join(H, '..', '..', 'lab', 'src', 'js', '79n9-q-lab-sites148.js'), 'w').write(out)
print('sites148', len(out), 'bytes;', sum(1 for r in rows if r[-1]), '/ 20 realm sites complete;', sum(1 for o in oth if o[-1]), '/', len(oth), 'others finishable')

# ── the review tab: the new paintings (feast fire, the eight bosses' retreat, the varieties) ──
VN = {'trees_1_1': 'Gildenmark trees (1 of 2)', 'trees_1_2': 'Gildenmark trees (2 of 2)', 'trees_2_1': 'Fernheim trees (1 of 2)', 'trees_2_2': 'Fernheim trees (2 of 2)', 'trees_3_1': 'Cragland trees (1 of 2)',
      'trees_3_2': 'Cragland trees (2 of 2)', 'trees_4_1': 'Cinderheim trees (1 of 2)', 'trees_4_2': 'Cinderheim trees (2 of 2)', 'trees_4_3': 'Burnt stumps', 'rocks_1_1': 'Mossy rocks and boulders',
      'rocks_1_2': 'Snowy rocks and teal crystals', 'rocks_1_3': 'Pebbles', 'plants_1_1': 'Tall grass and ferns', 'plants_1_2': 'Yellow flowers', 'plants_1_3': 'Red flowers and flowering bushes', 'edge_3_1': 'Fallen logs',
      'plants_2_1': 'Mushrooms and reeds', 'plants_2_2': 'Heather and cattails', 'plants_2_3': 'Emberflowers', 'plants_2_4': 'Lily pads', 'vprops_2_1': 'Barrels and crates', 'rocks_2_1': 'Basalt columns', 'rocks_2_2': 'Lava rock'}
rev = {'B': BL, 'V': [[k, v] for k, v in VN.items()]}
out = '// 79n9-r-lab-review147.js — round 148 (made by tools/lab/r148_lab.py — edit there): to review — the painted feast fire, all eight bosses\n' \
      '// fleeing, the new varieties of trees and common pieces; and what is still to be painted. Picks: rev147-<id>.\n' \
      'var REV147=' + json.dumps(rev, ensure_ascii=False, separators=(',', ':')) + ';\n' + open(os.path.join(H, 'r148_review_render.js')).read()
open(os.path.join(H, '..', '..', 'lab', 'src', 'js', '79n9-r-lab-review147.js'), 'w').write(out)
print('review147', len(out), 'bytes')
