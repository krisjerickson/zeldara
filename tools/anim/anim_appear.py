#!/usr/bin/env python3
"""Dec 27 — WAVE A: THE BOSSES APPEARING (Kris: "you should have to walk into the arena area before the boss shows up … we might want to add in
sprite visuals for the bosses appearing"; his pick: a code effect now, Gemini clips later, the guardians first).
Gemini keeps a clip true to its first picture, so each request starts from the boss's own idle picture and asks it to DISSOLVE into motes
of light; the game plays the cut strip BACKWARDS, so the boss gathers out of the light inside the arena's rune circle (27zzzzZZb-arena1227.js).
One request per boss: sprites/anim/requests/A/<boss>/appear_<facing>/ (start.jpg from its idle request, PROMPT.txt) and a line in
sprites/anim/plan.json (wave A, reverse: true).
    python3 tools/anim/anim_appear.py                       the eight realm guardians (wave G's characters)
    python3 tools/anim/anim_appear.py --from M              the sixteen mage masters (or C, I, F, E — once those waves' idle pictures exist)"""
import os, sys, json, shutil, argparse
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
AN = os.path.join(R, 'sprites', 'anim'); PLAN = os.path.join(AN, 'plan.json')
FACE = {'f': 'facing the viewer', 'b': 'seen from behind', 's': 'seen from the side', 'q': 'in its three-quarter view', 'x': ''}
WORDS = ('The character {face} stands still for a moment, then slowly dissolves, from the feet upward, into glowing motes of light in its own '
         'colors, which drift gently upward and fade away, until nothing is left. Keep the flat plain {key} background exactly as it is, with no '
         'shadow, floor, ground ring, scenery or text. Keep the hand-painted storybook-cartoon look of the picture: the same face, clothes, colors '
         'and proportions, flat painted colors. The character does not move, turn or change size while it dissolves; the camera is locked and does '
         'not move or zoom. Smooth motion, about 4 seconds, ending on the empty plain background.')

if __name__ == '__main__':
    ap = argparse.ArgumentParser(); ap.add_argument('--from', dest='src', default='G'); a = ap.parse_args()
    P = json.load(open(PLAN)); have = {q['id'] for q in P['requests']}; n = 0
    idle = [q for q in P['requests'] if q['wave'] == a.src and q['move'] in ('idle', 'float', 'still')]
    seen = set()
    for q in idle:
        if q['char'] in seen: continue
        seen.add(q['char']); src = os.path.join(AN, 'requests', q['wave'], q['char'], q['move'] + '_' + q['face'], 'start.jpg')
        if not os.path.exists(src): print('no start picture yet:', src); continue
        rid = 'A/%s/appear_%s' % (q['char'], q['face']); d = os.path.join(AN, 'requests', 'A', q['char'], 'appear_' + q['face']); os.makedirs(d, exist_ok=True)
        if not os.path.exists(os.path.join(d, 'start.jpg')): shutil.copyfile(src, os.path.join(d, 'start.jpg'))
        open(os.path.join(d, 'PROMPT.txt'), 'w').write(WORDS.format(face=FACE.get(q['face'], ''), key=q['key']))
        if rid not in have: P['requests'].append({'wave': 'A', 'char': q['char'], 'move': 'appear', 'face': q['face'], 'now': 0, 'loop': False, 'id': rid, 'key': q['key'], 'reverse': True}); n += 1
    json.dump(P, open(PLAN, 'w'), indent=1); print(len(seen), 'bosses;', n, 'new requests in wave A (about $%.2f at 4 s and $0.07 a second — an estimate, not financial advice)' % (len(seen) * 0.28))
