#!/usr/bin/env python3
"""Round 164 (from r162_art.py's helpers) — paintings asked.
 · The title's buttons without lettering (Kris: "remake the 'returning player' button, as the text is much smaller than the 'new player' button. the
   returning player one should be a bit longer and have the same text size, and still the same overall button height"): the gilded runestone
   button blank (the game sets the words in, the same size on both), and a longer one for "Returning player".
 · The boats Kris picked (r161, all ✓): the rune-fisher faering; Zola's karve "the Wing"; Zoldor's karve "the Stride"; Quill's knarr; the twins'
   two dragonships; the World-Tree longship (moored, and in eight directions to sail); the slipway at four stages; the harbour's crane, sail
   loft, stone quay and mooring posts; each harbour island's dock at three stages and its realm longboat.
 · The end of the game (Kris ✓ r161-endboat): one story panel, Dunn's gift at the pier (the isle, its rising and the open sea's islets were
   all painted in round 146 and are used as they are).
Writes src/js/07zt61-art-r162.js and sprites/requests/r162.txt."""
import json, os
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
S = []
def sheet(sid, fam, title, items, cols, rows, refs, kind='obj', extra=None):
    d = {'id': sid, 'wave': 164, 'fam': fam, 'kind': kind, 'cols': cols, 'rows': rows, 'size': '1536x1024', 'refs': list(refs), 'title': title, 'items': [list(x) for x in items]}
    if extra: d.update(extra)
    S.append(d)
ST = (' Hand-painted Norse storybook style matching the attached pictures (teal rune-light on upper-left edges, a thin magenta-violet rim on the lower-right),'
      ' seen from the game\'s slight three-quarter top-down view, alone on a transparent background, no text, no pixel art.')
ZOLA = 'Zola\'s colours: teal-green sail with a wine-red knotwork border and a white World Tree sigil, a small glowing teal gem set at the prow'
ZOLD = 'Zoldor\'s colours: moss-green sail with a cream border and a white diamond rune streaked with teal'
RUNE = 'a band of carved runes along the top plank that glows soft rune-blue'

# the village (Kris: "add a clock tower" and "a separate building of zola and zoldor's shop … for seeing your artifacts and alpha trophies")
sheet('sc_vb164_clock', 'village164', 'The clock tower, by day and lit at night.',
      [('vb_clocktower', 'Clock tower', 'A tall square Norse stone clock tower with a timber-framed top storey and a steep shingled spire, a large round rune-ring clock face (the World Tree in its middle, twelve rune marks for the hours), an open belfry with a bronze bell, carved dragon-head corbels, a heavy oak door at its foot.' + ST, 300, 640),
       ('vb_clocktower_lit', 'Clock tower at night', 'The same clock tower at night: the clock face glowing soft rune-teal from behind, warm lamplight in the belfry and the small windows, the door lantern lit.' + ST, 300, 640)], 2, 1, ('sc_vill_core_1',))
sheet('sc_vb164_relic', 'village164', 'Zola and Zoldor\'s Relic Hall, outside, and its room.',
      [('vb_relic_hall', 'The twins\' Relic Hall', 'A two-storey Viking timber hall on a stone footing, its two gable ends topped with carved prows (a curling fern-serpent on one, a stag\'s head on the other), a wide double door under a carved lintel, tall windows showing glass display cases inside, banners in Zola\'s teal with wine-red knotwork and Zoldor\'s moss-green with a white diamond rune, a shop sign of two crossed axes over a rune ring.' + ST, 520, 460)], 1, 1, ('sc_vill_core_1',))
sheet('sc_rm164_relic', 'rooms', 'The Relic Hall\'s room (one painted room, like the other interiors).',
      [('rm_relic_hall', 'Inside the Relic Hall', 'A cosy painted interior seen from the game\'s three-quarter top-down view: a timber hall with glass display cases on carved stands along the walls holding glowing relics, mounted trophies of great beasts (horns, a wolf pelt, a serpent skull) on the walls, a long counter at the back, a rune-lit hearth, a woven rug in teal and moss green, lanterns hanging from the beams. No people, no text.', 1536, 1024)], 1, 1, ('sc_int_1',), kind='room')
# the roads (Kris: "the town to get better roads and start to look like a wealthy medieval town by the end of the game")
for k, d in [('vt_gravel', 'packed gravel with a few flat stones, timber-edged'), ('vt_cobble', 'rounded cobblestones, warm grey with moss in the joints'), ('vt_setts', 'dressed granite setts laid in neat fans, a fine stone gutter line')]:
    sheet('sc_vt164_' + k[3:], 'tex', 'Road surface: ' + d + ' (a ground texture, made to repeat).', [(k, 'Road — ' + d, 'A seamless top-down ground texture of ' + d + ', even light, the game\'s painted storybook style, no objects, no text.', 1024, 1024)], 1, 1, (), kind='tex')
# the title's birds (Kris: "a different bird … like a goose … migratory birds that fly in a v shape … in scandinavia … propose 2 different types")
for k, d in [('goose', 'a greylag goose (grey-brown body, pale grey forewings, orange bill and pink legs, white under the tail)'), ('crane', 'a common crane (slate-grey body, long black-and-white neck with a small red crown, a bushy tail of drooping feathers, long dark legs trailing)')]:
    sheet('sc_tl164_' + k, 'title164', 'The title\'s V of migrating birds: ' + d + ', in flight.',
          [('tl_' + k + '_up', d + ' — wings up', 'One ' + d + ' flying to the right, seen from the side and a little below, wings raised high.' + ST, 340, 300),
           ('tl_' + k + '_down', d + ' — wings down', 'The same bird, wings swept fully down below the body.' + ST, 340, 300)], 2, 1, ('sc_tl157_birds',))
open(os.path.join(R, 'src', 'js', '07zt62-art-r164.js'), 'w', encoding='utf-8').write('// 07zt62-art-r164.js — round 164 (made by tools/world/r164_art.py).\n(function(){ if(typeof ZSCN==="undefined")return; ZSCN.WAVES[164]=ZSCN.WAVES[164]||"Round 164"; ZSCN.SHEETS=ZSCN.SHEETS.concat(' + json.dumps(S, ensure_ascii=False) + '); })();\n')
open(os.path.join(R, 'sprites', 'requests', 'r164.txt'), 'w').write('\n'.join(x['id'] for x in S) + '\n')
print(len(S), 'sheets,', sum(len(x['items']) for x in S), 'pictures')
