#!/usr/bin/env python3
"""Round 147f — more varieties (Kris: "trees should not look all the same. we need about 20 different tree variations for each realm. other
common things need at least 5 variations. and then each of these need their seasonal variants").
Wave A (this file): the new shapes. Each realm reaches 20 kinds of tree (its existing trees and varieties plus new kinds of its own), and every
common piece reaches 5 (the piece and 4 varieties). They are painted as varieties (<id>_xN) of the realm's trees and pieces, so the world, the
village and the sites pick them by place (04h ZScn.vary) with no other change. Wave B (r147g, once these are in): their seasonal paintings.
Writes src/js/07zt49-art-r147f.js and sprites/requests/r147f.txt."""
import json, os, re
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
T = open(os.path.join(R, 'src', 'js', '07zt-scenery.js')).read(); IDX = open(os.path.join(R, 'assets', 'scenery', 'index.json')).read()
SHEETS = [(m.start(), m.group(1)) for m in re.finditer(r"\{id:'(sc_[a-z0-9_]+)'", T)]
def base(i):
    m = re.search(r"\['%s','((?:[^'\\]|\\.)*)','(?:[^'\\]|\\.)*',(\d+),(\d+)" % i, T); sh = [s for p, s in SHEETS if p < m.start()][-1]
    return {'sheet': sh, 'title': m.group(1).replace("\\'", "'"), 'w': int(m.group(2)), 'h': int(m.group(3))}
def have(i): return sorted(int(k) for k in re.findall(r'"%s_x(\d+)"' % i, IDX))
ST = (" Hand-painted Norse storybook style exactly like the reference: the same outline weight, colors, light and the same slight three-quarter "
      "top-down view and scale. Alone and centered in its cell on a transparent background, its base at the bottom of the cell, no ground, no "
      "shadow, no text, no pixel art.")
# ── the new trees, each its own kind (Kris: "trees should not look all the same"), as varieties of the realm's trees ──
TREES = {
  'Gildenmark (green meadows)': [('tr_round_a', s) for s in ['a silver birch with white bark and dark marks, light airy leaves', 'a beech with smooth grey bark and a broad dense crown', 'a linden with a heart-leaved rounded crown',
      'an elm with a tall vase-shaped crown', 'a maple with a full round crown of five-pointed leaves', 'a rowan with clusters of red berries']] +
      [('tr_round_b', s) for s in ['an apple tree with a few red apples', 'a hazel with several thin trunks from one root', 'a young oak sapling, slim and small', 'an ancient gnarled oak with a hollow in its trunk',
      'a lone hawthorn with white blossom, wind-shaped', 'an oak with twin trunks from one root']],
  'Fernheim (marshes)': [('tr_willow_a', s) for s in ['an alder with dark cones and a narrow crown', 'a swamp birch, crooked, with pale bark', 'a young weeping willow, thin and graceful', 'a black poplar, tall and rough-barked',
      'a goat willow (sallow) with fluffy catkins', 'a mossy swamp oak hung with ferns']] +
      [('tr_cypress', s) for s in ['a bald cypress with knees rising round its flared base', 'a cypress hung with grey trailing moss', 'a tupelo with a swollen base and glossy leaves', 'a marsh ash with feathery leaves',
      'a dead snag in the reeds, pale and broken', 'a drowned stump with new shoots growing from it']],
  'Cragland (highlands)': [('tr_pine_a', s) for s in ['a silver fir, neat and conical', 'a larch with soft pale-green needles', 'a tall spruce with drooping branches', 'a wind-bent pine leaning hard to one side',
      'a mountain hemlock with a nodding tip']] +
      [('tr_pine_b', s) for s in ['a juniper, low and twisted', 'a mountain rowan with red berries among the rocks', 'a dwarf birch, small and shrubby', 'a stone pine with an umbrella-shaped crown', 'a lone pine growing from a split boulder']],
  'Cinderheim (ash and fire)': [('tr_ash_a', s) for s in ['a tree with ember-red leaves that glow faintly at the edges', 'a charred oak, black-barked, with a few living leaves', 'a tree with glossy black obsidian-like bark',
      'a cinder pine, its needles rust-red', 'a white ash-birch dusted grey', 'a twin tree, one trunk scorched, the other alive']] +
      [('tr_dead_a', s) for s in ['a dead tree with glowing orange veins in its cracks', 'a fire-thorn tree, low and spiky with red thorns', 'a smoking snag with a thin curl of smoke', 'a petrified tree turned to basalt columns',
      'a tree with lava-orange roots spreading on the ground']]}
COMMON = ['rk_rock_moss', 'rk_boulder', 'pl_tallgrass', 'ed_log_fallen', 'pl_mushrooms', 'pl_reeds', 'vp_barrels', 'vp_crates', 'pl_fern', 'pl_flowers_yellow', 'pl_flowers_red', 'pl_bush_flower', 'pl_heather', 'pl_cattails',
          'rk_rock_snow', 'rk_crystal_teal', 'rk_basalt_a', 'rk_lava_rock', 'pl_emberflower', 'rk_pebbles', 'tr_burnt_stump', 'pl_lilypad']
HINT = ['leaning a little to the left, its outline lumpier and less even', 'wider and lower, with a gap or a broken part on one side', 'narrower and taller, with one feature that sets it apart (a split, a knot, a nest, a crack, a patch of moss — whatever suits it)',
        'smaller and rounder, a slightly lighter shade', 'older and more weathered, with a different silhouette from every other one']
items = {}
nxt = {}
def nid(b):
    n = nxt.get(b) or (max(have(b) or [1]) + 1); nxt[b] = n + 1; return '%s_x%d' % (b, n)
for realm, L in TREES.items():
    for b, desc in L:
        B = base(b); i = nid(b)
        items.setdefault((B['sheet'], 'trees'), []).append([i, '%s — %s' % (realm.split(' ')[0], desc.split(',')[0]), "A NEW KIND of tree for %s, painted to stand among the reference's trees: %s. A clearly different tree from every tree in the reference, about the same height as the reference's \"%s\"." % (realm, desc, B['title']) + ST, B['w'], B['h']])
for b in COMMON:
    if '"%s"' % b not in IDX: continue
    B = base(b); n0 = len(have(b)); need = max(0, 4 - n0)
    for k in range(need):
        i = nid(b); fam = 'rocks' if b.startswith('rk_') else 'plants' if b.startswith('pl_') else 'trees' if b.startswith('tr_') else 'props'
        items.setdefault((B['sheet'], fam), []).append([i, '%s — variety %s' % (B['title'], i.split('_x')[1]), "A new variety of the reference's \"%s\" — the same kind of thing, the same size and colors, but a clearly DIFFERENT shape: %s." % (B['title'], HINT[(n0 + k) % len(HINT)]) + ST, B['w'], B['h']])
S = []; n = 0
for (sh, fam), L in items.items():
    for k in range(0, len(L), 6):
        n += 1; S.append({'id': 'sc_var147_%s_%d' % (sh[3:], k // 6 + 1), 'wave': 147, 'fam': fam, 'kind': 'obj', 'cols': 3, 'rows': 2, 'size': '1536x1024', 'refs': [sh],
                          'title': 'New kinds and varieties for the world — each alone in its cell on a transparent background, in the same style, scale and viewpoint as the reference.', 'items': L[k:k + 6]})
open(os.path.join(R, 'src', 'js', '07zt49-art-r147f.js'), 'w', encoding='utf-8').write('// 07zt49-art-r147f.js — round 147f: more kinds of tree for each realm and more varieties of the common pieces (made by tools/world/r147f_varieties.py).\n(function(){ if(typeof ZSCN==="undefined")return; ZSCN.SHEETS=ZSCN.SHEETS.concat(' + json.dumps(S) + '); })();\n')
open(os.path.join(R, 'sprites', 'requests', 'r147f.txt'), 'w').write('\n'.join(x['id'] for x in S) + '\n')
print(len(S), 'sheets,', sum(len(x['items']) for x in S), 'pictures')
