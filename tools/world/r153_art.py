#!/usr/bin/env python3
"""Round 153 — paintings asked (Kris on title take 2: "not make the animals move much, but have 2 realistic movements, like eating or grooming
themselves, or flapping their wings. and then they for the most part stay still … the birds don't have enough frames"; and "remake the library
main room as needed for the trophy room. probably an entry door at the back of the library").
 · The title's three animals, each two small movements of 8 frames, held to ONE size and ONE place in every cell (the game will not rescale them).
 · The birds: a 12-frame flight loop.
 · The library's back door to the Glory room (closed, open), in the library's carved timber.
Writes src/js/07zt53-art-r153.js and sprites/requests/r153.txt."""
import json, os
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
HOLD = (" STRICT: every cell shows the SAME animal at EXACTLY the same size, in exactly the same place in its cell, its feet (or body) on the same line —"
        " like frames of one animation filmed with a locked camera; only the moving part changes (head, ears, paw, tail, wings). Match the attached title"
        " painting's animal exactly (same look, colours and light). Alone on a transparent background, no ground, no branch, no shadow, no text, no pixel art.")
S = []
def sheet(sid, title, items, cols, rows, refs=('sc_title2_c',), fam='title'):
    S.append({'id': sid, 'wave': 153, 'fam': fam, 'kind': 'obj', 'cols': cols, 'rows': rows, 'size': '1536x1024', 'refs': list(refs), 'title': title, 'items': [list(x) for x in items]})
AN = [('hare', 'the small white snow hare sitting on the snowy rocks (lower left of the painting)', 'nibbling: it lowers its head to the snow, nibbles a sprig, chews and lifts its head again', 'grooming: it sits up and washes its face and ears with its front paws'),
      ('fox', 'the small orange fox sitting in the grass (lower right)', 'grooming: it turns its head and licks its shoulder, then its paw', 'looking about: it lifts its nose, turns its head toward a sound, its tail curling round its feet'),
      ('owl', 'the small brown owl perched on its branch (far right) — draw ONLY the owl, NOT the branch (the branch is in the painting)', 'blinking and turning its head slowly to one side and back', 'stretching: it spreads its wings half open, gives them two slow beats and folds them again')]
for k, who, m1, m2 in AN:
    items = [('tl3_%s_a%d' % (k, i + 1), '%s — %s %d' % (k, m1.split(':')[0], i + 1), 'Only %s: frame %d of 8 of %s.%s' % (who, i + 1, m1, HOLD), 64, 64) for i in range(8)] + \
            [('tl3_%s_b%d' % (k, i + 1), '%s — %s %d' % (k, m2.split(':')[0], i + 1), 'Only %s: frame %d of 8 of %s.%s' % (who, i + 1, m2, HOLD), 64, 64) for i in range(8)]
    sheet('sc_tl153_%s' % k, 'The title\'s %s: two small movements, 8 frames each (top two rows: the first, bottom two: the second), one size, one place.' % k, items, 4, 4)
sheet('sc_tl153_birds', 'The title\'s birds: one 12-frame flight loop, the same five birds in the same places in every frame (only the wings move).',
      [('tl3_birds_%d' % (i + 1), 'Birds %d' % (i + 1), 'A small flock of five dark birds flying to the right in a loose V, frame %d of 12 of one smooth wingbeat cycle (down-stroke frames 1–6, up-stroke 7–12).%s' % (i + 1, HOLD.replace('animal', 'flock')), 120, 50) for i in range(12)], 4, 3)
sheet('sc_glory_door153', 'The library\'s back door to the Glory room — closed and open, each alone in its cell.', [
    ('int_glory_door', 'Glory door — closed', 'A carved Norse timber double door set in a short wall arch, for the back wall of the village library seen from the game\'s slight three-quarter top-down view: dark oak with iron bands, a gold five-pointed star in a laurel carved over the arch, a small lantern either side, CLOSED. Hand-painted Norse storybook style, crisp edges, alone and centered on a transparent background, no text, no pixel art.', 96, 128),
    ('int_glory_door_open', 'Glory door — open', 'The same carved door, both leaves swung OPEN, warm golden light and a glimpse of a red tapestry beyond. Hand-painted Norse storybook style, crisp edges, alone and centered on a transparent background, no text, no pixel art.', 96, 128)], 2, 1, refs=('sc_int_library_grow',), fam='interior')
open(os.path.join(R, 'src', 'js', '07zt53-art-r153.js'), 'w', encoding='utf-8').write('// 07zt53-art-r153.js — round 153 (made by tools/world/r153_art.py).\n(function(){ if(typeof ZSCN==="undefined")return; ZSCN.WAVES[153]=ZSCN.WAVES[153]||"Round 153"; ZSCN.SHEETS=ZSCN.SHEETS.concat(' + json.dumps(S, ensure_ascii=False) + '); })();\n')
open(os.path.join(R, 'sprites', 'requests', 'r153.txt'), 'w').write('\n'.join(x['id'] for x in S) + '\n')
print(len(S), 'sheets,', sum(len(x['items']) for x in S), 'pictures')
