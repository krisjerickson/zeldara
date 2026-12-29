#!/usr/bin/env python3
"""Dec 28 — EVERY NPC MOVING LIKE THE HEROES (Kris ✓ Lab npcanim1228: "Go ahead with waves N1 and N2"). The same road as the heroes'
Gemini moves: each NPC's painted frames become the start pictures, Gemini turns each into a smooth 4-second move, anim_cut.py cuts it.

    N1  the 10 shopkeepers, the 13 village folk, the 4 craftsmen, the 4 island folk — idle, talk, work (and the folk walk: front, side, back)
    N2  the 13 castle teachers (Pia and the skill masters) — idle, talk, and the move they teach (their painted "work" frame)

    python3 tools/anim/anim_npc.py            the request folders (sprites/anim/requests/N1|N2/<char>/<move>_<facing>/start.jpg + PROMPT.txt)
    python3 tools/anim/anim_npc.py --count    only the counts and the estimate
Then, one character at a time or a whole wave:  .\\tools\\anim\\anim_run.ps1 -Wave N1 -Char npc_guild    (or -Wave N1)
A folder that already has its start picture keeps it. The entries are added to sprites/anim/plan.json (anim_plan.py keeps them)."""
import os, sys, json, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import anim_plan as AP

SHOPS = ['npc_guild', 'npc_armory', 'npc_shop', 'npc_forge', 'npc_tavern', 'npc_stables', 'npc_clothing', 'npc_jeweler', 'npc_apothecary', 'npc_merchant']
FOLK = ['vf_elder', 'vf_farmer', 'vf_fisher', 'vf_boatwright', 'vf_guard', 'vf_miller', 'vf_vendor', 'vf_lamplighter', 'vf_keeper', 'vf_glass', 'vf_shepherd', 'vf_kid1', 'vf_kid2']
CRAFTS = ['crafts_1', 'crafts_2', 'crafts_3', 'crafts_4']
ISLE = ['isl_harbor', 'isl_trader', 'isl_well', 'isl_guide']
TEACH = ['tc_roll', 'tc_sprint', 'tc_petal', 'tc_whirlwind', 'tc_smokebomb', 'tc_shieldbash', 'tc_blink', 'tc_warstomp', 'tc_secondwind', 'tc_berserker', 'tc_phantom', 'tc_timeslow', 'tc_meteor']
WAVES = collections.OrderedDict([('N1', SHOPS + FOLK + CRAFTS + ISLE), ('N2', TEACH)])
WORDS = {
 'idle': AP.WORDS['idle'],
 'talk': 'talks in a friendly way: the mouth moving a little, one hand gesturing gently as they speak, a small nod',
 'work': 'goes about their trade with a small, repeating working motion, as the picture suggests (the tools and things they hold stay in their hands)',
 'teach': 'shows the move they teach, as the picture suggests, once and clearly, and returns to the same pose as the picture',
 'move': 'walks in place, one full smooth walk cycle repeating: legs stepping, arms swinging gently, the head bobbing slightly'}
LOOP = {'idle', 'talk', 'work', 'move'}

def plan():
    L = []
    for w, chars in WAVES.items():
        for c in chars:
            for (mv, fc), n in AP.moves(c).items():
                if mv not in WORDS: continue
                L.append({'wave': w, 'char': c, 'move': mv, 'face': fc, 'now': n, 'loop': mv in LOOP and not (w == 'N2' and mv == 'work'), 'id': '%s/%s/%s_%s' % (w, c, mv, fc)})
    return L

if __name__ == '__main__':
    L = plan(); C = collections.Counter(q['wave'] for q in L)
    for w in WAVES: print('  %s  %3d characters  %3d clips  ~$%.0f' % (w, len(WAVES[w]), C[w], C[w] * AP.SECS * AP.COST_S))
    print('  all            %3d clips  ~$%.0f   (estimates, not financial advice)' % (len(L), len(L) * AP.SECS * AP.COST_S))
    if '--count' in sys.argv: sys.exit(0)
    made = 0
    for q in L:
        d = os.path.join(AP.REQ, q['wave'], q['char'], q['move'] + '_' + q['face']); os.makedirs(d, exist_ok=True); sp = os.path.join(d, 'start.jpg')
        kn = AP.start(q['char'], q['move'], q['face'], sp) if not os.path.isfile(sp) else None
        if kn: made += 1
        else:
            import numpy as np
            from PIL import Image
            im = np.asarray(Image.open(sp).convert('RGB'))[:4, :4].reshape(-1, 3).mean(0); kn = min(AP.KEYS, key=lambda k: np.linalg.norm(im - np.array(AP.KEYS[k])))
        q['key'] = kn
        words = WORDS['teach'] if (q['wave'] == 'N2' and q['move'] == 'work') else WORDS[q['move']]
        txt = ('The character ' + (AP.FACE.get(q['face']) + ' ' if AP.FACE.get(q['face']) else '') + words + '. ' +
               AP.STYLE.format(key=kn, loop=', ending exactly as it began so it loops seamlessly' if q['loop'] else ', starting and ending in the same pose as the picture'))
        open(os.path.join(d, 'PROMPT.txt'), 'w', encoding='utf-8').write(txt + '\n')
    p = os.path.join(AP.OUT, 'plan.json')
    try: P = json.load(open(p))
    except Exception: P = {'requests': []}
    ids = {q['id'] for q in L}
    P['requests'] = [q for q in P.get('requests', []) if q.get('id') not in ids] + L
    json.dump(P, open(p, 'w'), indent=1)
    print('%d start pictures made, %d N requests in sprites/anim/requests' % (made, len(L)))
