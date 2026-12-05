#!/usr/bin/env python3
"""Round 162 — paintings asked.
 · The title's buttons without lettering (Kris: "remake the 'returning player' button, as the text is much smaller than the 'new player' button. the
   returning player one should be a bit longer and have the same text size, and still the same overall button height"): the gilded runestone
   button blank (the game sets the words in, the same size on both), and a longer one for "Returning player".
 · The boats Kris picked (r161, all ✓): the rune-fisher faering; Zola's karve "the Wing"; Zoldor's karve "the Stride"; Quill's knarr; the twins'
   two dragonships; the World-Tree longship (moored, and in eight directions to sail); the slipway at four stages; the harbour's crane, sail
   loft, stone quay and mooring posts; each harbour island's dock at three stages and its realm longboat.
 · The end of the game (Kris ✓ r161-endboat): the World Tree isle as it stands in Mirror Lake, three story panels of its rising, and three
   islets of the open sea (the lighthouse rock, the whale, the shipwreck).
Writes src/js/07zt61-art-r162.js and sprites/requests/r162.txt."""
import json, os
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
S = []
def sheet(sid, fam, title, items, cols, rows, refs, kind='obj', extra=None):
    d = {'id': sid, 'wave': 162, 'fam': fam, 'kind': kind, 'cols': cols, 'rows': rows, 'size': '1536x1024', 'refs': list(refs), 'title': title, 'items': [list(x) for x in items]}
    if extra: d.update(extra)
    S.append(d)
ST = (' Hand-painted Norse storybook style matching the attached pictures (teal rune-light on upper-left edges, a thin magenta-violet rim on the lower-right),'
      ' seen from the game\'s slight three-quarter top-down view, alone on a transparent background, no text, no pixel art.')
ZOLA = 'Zola\'s colours: teal-green sail with a wine-red knotwork border and a white World Tree sigil, a small glowing teal gem set at the prow'
ZOLD = 'Zoldor\'s colours: moss-green sail with a cream border and a white diamond rune streaked with teal'
RUNE = 'a band of carved runes along the top plank that glows soft rune-blue'
# the buttons
sheet('sc_bt162_buttons', 'logo162', 'The title\'s buttons with no lettering: the gilded runestone button, and the same 30 % longer.',
      [('btn_02_blank', 'Button, blank', 'The same gilded runestone title button as the attached one (dark carved stone plate, gilded knotwork frame, small teal runes at both ends), with NO words on it — the middle a plain dark polished stone band where words will be set.' + ST, 680, 320),
       ('btn_02_blank_long', 'Button, blank, long', 'The same button, 30 percent longer (the middle stone band longer, the ends identical), with NO words on it.' + ST, 880, 320)], 2, 1, ('sc_btn_01',))
# the boats, moored (one side view each; the game mirrors them)
B1 = [('bo2_faering', 'Rune-fisher (faering)', 'A small four-oared Viking rowing boat, moored, ' + RUNE + ', a lantern on a short post at the stern, nets and a basket aboard.' + ST, 220, 120),
      ('bo2_zola', 'Zola\'s karve "the Wing"', 'A mid-sized Viking longboat with twelve oars, moored, sail furled half-up: ' + ZOLA + '; the prow a curling fern-serpent; round shields teal and cream along the side; ' + RUNE + '.' + ST, 420, 260),
      ('bo2_zoldor', 'Zoldor\'s karve "the Stride"', 'Her sister longboat, twelve oars, moored, sail half-up: ' + ZOLD + '; the prow a stag\'s head with antlers of carved knotwork; shields moss-green and tan; ' + RUNE + '.' + ST, 420, 260),
      ('bo2_knarr', 'Quill\'s knarr', 'A wide-bellied Norse cargo ship, moored, a patched sail hung with little signal flags, barrels, crates and a goat on deck.' + ST, 420, 280)]
sheet('sc_bo162_boats', 'boats162', 'The harbour\'s boats (moored): the rune-fisher, Zola\'s and Zoldor\'s karves, Quill\'s knarr.', B1, 2, 2, ('sc_wt_boat', 'sc_vprops_1'))
B2 = [('bo2_drakkar_zola', 'Zola\'s dragonship', 'A long Viking warship (drakkar), moored, a fierce dragon prow; a row of shields in teal and wine-red; ' + ZOLA + '; ' + RUNE + '.' + ST, 520, 260),
      ('bo2_drakkar_zoldor', 'Zoldor\'s dragonship', 'A long Viking warship (drakkar), moored, a great serpent prow; a row of shields in moss-green and cream; ' + ZOLD + '; ' + RUNE + '.' + ST, 520, 260),
      ('bo2_worldtree', 'The World-Tree longship', 'A graceful longship of pale ash wood, moored: the World Tree carved along its hull, its roots running along the keel; the prow a carved tree crown holding four small gems (green, sea-blue, amber, red) round a white star; a white sail with a glowing rune ring; small lanterns at bow and stern.' + ST, 460, 280),
      ('bo2_crane', 'Harbour crane', 'A timber harbour crane on the quay: a tall post and swinging arm, a rope, a hanging net of crates.' + ST, 200, 260)]
sheet('sc_bo162_ships', 'boats162', 'The twins\' dragonships, the World-Tree longship, the harbour crane.', B2, 2, 2, ('sc_wt_boat',))
SL = [('sl2_slip_%d' % (i + 1), 'Slipway — %s' % n, 'A shipwright\'s slipway on the shore (wooden blocks and rails down to the water) with a Viking longship %s.%s' % (d, ST), 460, 220) for i, (n, d) in enumerate(
      [('keel', 'just begun: only its long keel laid on the blocks'), ('ribs', 'half built: the keel and its curved ribs standing up like a skeleton'), ('planked', 'nearly done: the hull fully planked, no mast yet, tools and planks about'), ('ready', 'finished and gleaming, mast up, ready to launch, garlands on the prow')])]
H = [('hb2_loft', 'Sail loft', 'A timber sail loft by the harbour: a long two-storey shed with big shutters open, a striped sail hanging out to dry.' + ST, 300, 260),
     ('hb2_quay', 'Stone quay (piece)', 'A piece of stone harbour quay, 3 tiles wide: dressed stone blocks, iron mooring rings, a bollard; seen from above at the game\'s angle; tiles in a row.' + ST, 192, 96),
     ('hb2_posts', 'Mooring posts', 'Two thick wooden mooring posts with coiled rope.' + ST, 96, 96),
     ('hb2_flags', 'Harbour banners', 'Two tall banner poles with long pennants in teal and moss-green with white runes (the twins\' colours), for the harbour after the end.' + ST, 120, 260)]
sheet('sc_sl162_slipway', 'boats162', 'The slipway at four stages, the sail loft, the stone quay, mooring posts, harbour banners.', SL + H, 4, 2, ('sc_wt_boat', 'sc_vprops_1'))
# the harbour islands' docks and longboats
REALMS = [('grove', 'Grovesoul green', 'Gildenmark'), ('tide', 'Tidesoul sea-blue', 'Fernheim'), ('stone', 'Stonesoul amber', 'Cragland'), ('ember', 'Embersoul red', 'Cinderheim')]
D = [('dk2_jetty', 'Island dock — jetty', 'A short rough wooden jetty on stilts for a small island, a single lantern post.' + ST, 260, 160), ('dk2_dock', 'Island dock — dock and boathouse', 'A longer timber dock with a small boathouse at its root and two lanterns.' + ST, 360, 220),
     ('dk2_landing', 'Island dock — stone landing', 'A stone landing with steps down to the water, iron rings, lanterns on posts, a small rune stone.' + ST, 360, 220)] + \
    [('dk2_boat_%s' % k, 'Island longboat — %s' % realm, 'A small Viking longboat for the %s harbour island, moored, its sail %s with that realm\'s rune in white; %s.%s' % (realm, col, RUNE, ST), 300, 180) for k, col, realm in REALMS]
sheet('sc_dk162_islands', 'boats162', 'The harbour islands: the dock at three stages, and each realm\'s longboat in its soul-gem colour.', D, 4, 2, ('sc_wt_boat',))
# the World-Tree longship in eight directions (sailed like a mount)
DIRS = [('e', 'sailing to the right (east), side view'), ('se', 'sailing down and to the right (south-east)'), ('s', 'sailing toward the viewer (south)'), ('sw', 'sailing down and to the left (south-west)'),
        ('w', 'sailing to the left (west), side view'), ('nw', 'sailing up and to the left (north-west), seen from behind at an angle'), ('n', 'sailing away from the viewer (north), seen from behind'), ('ne', 'sailing up and to the right (north-east), seen from behind at an angle')]
sheet('sc_wl162_longship', 'boats162', 'The World-Tree longship in eight directions, sail full, for sailing (the end of the game).',
      [('wl2_%s' % k, 'World-Tree longship — %s' % k, 'The World-Tree longship (pale ash hull carved with the World Tree, tree-crown prow with four small gems round a white star, white sail with a glowing rune ring), %s, sail full of wind, small wake.%s STRICT: the same ship at the same size in every cell.' % (d, ST), 300, 240) for k, d in DIRS], 4, 2, ('sc_wt_boat',))
# the end of the game: the isle, its rising, the open sea
sheet('sc_wt162_isle', 'end162', 'The World Tree isle in Mirror Lake (top-down for the world) and three islets of the open sea.',
      [('wt2_isle', 'The World Tree isle', 'A round green island in a calm lake, seen from the game\'s top-down three-quarter view: the great World Tree growing in its middle, its glowing teal crown and roots, rune-stones in a ring, a small landing stage on one side.' + ST, 640, 560),
       ('wt2_islet_light', 'Islet — lighthouse rock', 'A small rocky islet in the open sea with a tiny old lighthouse.' + ST, 300, 260), ('wt2_islet_whale', 'Islet — the whale', 'A great grey whale surfacing in the open sea beside a little skerry, its back and spout.' + ST, 320, 220),
       ('wt2_islet_wreck', 'Islet — the shipwreck', 'An old Viking shipwreck run aground on a sandbar, a half-buried chest by it.' + ST, 320, 240)], 2, 2, ('sc_wt_boat', 'sc_pn_world_tree'))
PN = ('A wide cinematic story painting (16:9 framing inside the sheet), the game\'s storybook style, light from the upper left, teal rune-light highlights. ')
for i, d in enumerate(['Mirror Lake at dusk, the water stirring and glowing teal in a great ring; the freed spirits stand along the shore watching; the twins (Zola and Zoldor, the same height) small in the foreground, seen from behind.',
                       'An island rising out of the middle of the lake, water pouring off its rocks, the first glowing roots of the World Tree breaking the surface; the spirits\' lights reflected in the water.',
                       'The World Tree standing on its isle in full glowing leaf under the aurora, its reflection in the still lake; Dunn the boatwright at the village pier presenting the pale World-Tree longship to the twins.']):
    sheet('sc_pn162_rise_%d' % (i + 1), 'panels', 'The World Tree rises — story panel %d of 3.' % (i + 1), [('pn_wt_rise_%d' % (i + 1), 'The rising %d' % (i + 1), PN + d + ' No text.', 1536, 1024)], 1, 1, ('sc_pn_world_tree', 'sc_title2_c'), kind='room', extra={'panel': True})
open(os.path.join(R, 'src', 'js', '07zt61-art-r162.js'), 'w', encoding='utf-8').write('// 07zt61-art-r162.js — round 162 (made by tools/world/r162_art.py).\n(function(){ if(typeof ZSCN==="undefined")return; ZSCN.WAVES[162]=ZSCN.WAVES[162]||"Round 162"; ZSCN.SHEETS=ZSCN.SHEETS.concat(' + json.dumps(S, ensure_ascii=False) + '); })();\n')
open(os.path.join(R, 'sprites', 'requests', 'r162.txt'), 'w').write('\n'.join(x['id'] for x in S) + '\n')
print(len(S), 'sheets,', sum(len(x['items']) for x in S), 'pictures')
