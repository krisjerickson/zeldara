#!/usr/bin/env python3
"""Round 165 (from r162_art.py's helpers) — paintings asked.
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
    d = {'id': sid, 'wave': 165, 'fam': fam, 'kind': kind, 'cols': cols, 'rows': rows, 'size': '1536x1024', 'refs': list(refs), 'title': title, 'items': [list(x) for x in items]}
    if extra: d.update(extra)
    S.append(d)
ST = (' Hand-painted Norse storybook style matching the attached pictures (teal rune-light on upper-left edges, a thin magenta-violet rim on the lower-right),'
      ' seen from the game\'s slight three-quarter top-down view, alone on a transparent background, no text, no pixel art.')
ZOLA = 'Zola\'s colours: teal-green sail with a wine-red knotwork border and a white World Tree sigil, a small glowing teal gem set at the prow'
ZOLD = 'Zoldor\'s colours: moss-green sail with a cream border and a white diamond rune streaked with teal'
RUNE = 'a band of carved runes along the top plank that glows soft rune-blue'


# the clock tower without hands (the game draws the hands, set by the day's time — Kris: "the clock needs to change time with the game")
sheet('sc_vb165_clock', 'village165', 'The clock tower again, its face with NO hands (the game draws them).',
      [('vb_clock_nh', 'Clock tower, no hands', 'The same clock tower as the attached one, identical in every way, but the rune clock face has NO hands at all — only the rune ring and the World Tree in the middle.' + ST, 300, 640),
       ('vb_clock_nh_lit', 'Clock tower at night, no hands', 'The same clock tower at night as attached, the face glowing teal, with NO hands at all.' + ST, 300, 640)], 2, 1, ('sc_vb164_clock',))
# the sigil stones (Kris ✓ r164 gate_sigils: four stones open each realm's tower; "show how each stone fits together towards a whole")
REALM = {1: ('Gildenmark', 'the Grovesoul', 'leaf-green jade with gold veins, a birch-leaf rune'), 2: ('Fernheim', 'the Tidesoul', 'sea-blue glass-stone with silver veins, a wave rune'),
         3: ('Cragland', 'the Stonesoul', 'amber granite with copper veins, a mountain rune'), 4: ('Cinderheim', 'the Embersoul', 'ember-red obsidian with molten veins, a flame rune')}
for q, (rn, soul, look) in REALM.items():
    sheet('sc_sg165_stones_%d' % q, 'sigil165', 'The four sigil stones of ' + rn + ' and the whole sigil they make.',
          [('sg_%d_%d' % (q, i), rn + ' sigil stone %d of 4' % i, 'One quarter of a round carved sigil disc (a quarter-circle wedge, the curved edge outward), ' + look + ', carved with a quarter of a knotwork ring and part of the realm\'s rune, glowing softly at its carved lines; quarter number %d (the %s quarter).' % (i, ['top-left', 'top-right', 'bottom-right', 'bottom-left'][i - 1]) + ST, 300, 300) for i in range(1, 5)]
          + [('sg_%d_whole' % q, rn + ' sigil, whole', 'The four quarters joined into one round sigil disc of ' + look + ', the knotwork ring complete and the realm\'s rune whole in the middle, blazing with light where the quarters meet.' + ST, 420, 420)], 3, 2, ())
sheet('sc_sg165_door', 'sigil165', 'The realm tower\'s sigil door: four sockets, and open.',
      [('sg_door', 'The sigil door', 'A massive round-arched stone door set in a tower wall, carved with a great ring; in the ring four empty quarter-circle sockets round a dark centre, one socket shaped like a breaking wave; faint rune-light in the carving.' + ST, 520, 600),
       ('sg_door_open', 'The sigil door, opened', 'The same door with all four sigil stones in their sockets, the ring blazing with light, the door swung open onto a lit stair.' + ST, 520, 600)], 2, 1, ())

# the season pieces (Kris: "a place for a christmas tree during the first real winter season … zola and zoldor themed … other signature pieces like this for the different seasons")
TW = 'themed on the twins Zola and Zoldor: Zola\'s teal and wine-red, Zoldor\'s moss-green and cream, a fern-serpent and a stag as their emblems'
for k, t, d in [('maypole', 'The Twins\' Maypole (spring)', 'a tall birch maypole crowned with a small carved World Tree, long teal and moss-green ribbons wound down it, flower garlands and a ring of short dancers\' posts round its foot'),
                ('firewship', 'The Midsummer Fire Ship (summer)', 'a bonfire stack of driftwood built in the shape of a Viking boat, a carved fern-serpent prow at one end and a stag head at the other, ready to be lit'),
                ('harvestarch', 'The Harvest Arch (autumn)', 'an arch of wheat sheaves, apples and gourds over a town gateway, held up by two carved wooden figures of the twins, small lanterns strung from it'),
                ('yuletree', 'The Twins\' Yule Tree (winter)', 'a great fir tree hung with teal and moss-green ribbons, carved wooden dragon and stag ornaments, small rune-lanterns, a star on top made of the twins\' sigil (the World Tree inside a diamond rune), wrapped gifts under it, snow on its boughs'),
                ('lanternarch', 'The Spirits\' Lantern Arch (bloom)', 'a tall arch hung with hundreds of small glowing spirit lanterns, banners of the freed gods along it')]:
    sheet('sc_ss165_' + k, 'season165', t + ', by day and lit at night.',
          [('ss_' + k, t, 'A signature town piece for the village square, ' + TW + ': ' + d + '.' + ST, 420, 560),
           ('ss_' + k + '_lit', t + ' — at night', 'The same piece at night, every lantern and light on it glowing warm and teal, a soft glow round it.' + ST, 420, 560)], 2, 1, ('sc_vill_core_1',))
open(os.path.join(R, 'src', 'js', '07zt63-art-r165.js'), 'w', encoding='utf-8').write('// 07zt63-art-r165.js — round 165 (made by tools/world/r165_art.py).\n(function(){ if(typeof ZSCN==="undefined")return; ZSCN.WAVES[165]=ZSCN.WAVES[165]||"Round 165"; ZSCN.SHEETS=ZSCN.SHEETS.concat(' + json.dumps(S, ensure_ascii=False) + '); })();\n')
open(os.path.join(R, 'sprites', 'requests', 'r165.txt'), 'w').write('\n'.join(x['id'] for x in S) + '\n')
print(len(S), 'sheets,', sum(len(x['items']) for x in S), 'pictures')
