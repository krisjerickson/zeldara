#!/usr/bin/env python3
"""Round 147b — the paintings for the fifteen sites remade in wave 2 (doc 109): each site's own stairs, its puzzle pieces (off and on) and key
objects, and the shared pieces for the mage towers (rune-wards), castle isles (levers) and familiar isles (bells, roots, braziers, crystals).
Writes src/js/07zt45-art-r147b.js and sprites/requests/r147b.txt."""
import json, os
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
ST = (" Hand-painted Norse storybook style, crisp edges, the same slight three-quarter top-down view as the reference, alone and centered in its "
      "cell on a transparent background, its base at the bottom of the cell, no ground, no cast shadow, no text, no pixel art.")
S = []
def sheet(sid, title, items, cols=3, rows=2, refs=('sc_pz147_a',)):
    S.append({'id': sid, 'wave': 147, 'fam': 'dungeon', 'kind': 'obj', 'cols': cols, 'rows': rows, 'size': '1536x1024', 'refs': list(refs), 'title': title,
              'items': [[i, t, p + ST, w, h] for i, t, p, w, h in items]})
def chunks(L, n): return [L[i:i + n] for i in range(0, len(L), n)]
STAIRS = [('frost_cathedral', 'Rimehall', 'steps of blue ice with frost along the edges and a thin brass rail', 'climbing up the bell tower'),
          ('lake_ring', 'the Ringmere', 'wet stone steps with reeds and a little standing water, an old mooring ring', 'leading down into the drowned halls'),
          ('moonglass', 'Moonglass Spire', 'pale glass steps over dark water, faint moonlight inside them', 'climbing up the spire'),
          ('crystal_grotto', 'Glimmerdeep', 'rough rock steps with small blue crystals growing from the sides, dripping water', 'leading down into the grotto'),
          ('root_hollow', 'Root Hollow', 'steps cut into a giant root, amber sap glowing in the grooves', 'leading down along the root'),
          ('observatory', 'the Starlit Observatory', 'brass-edged stone steps with copper coils along the rail', 'climbing up to the lens floors'),
          ('bone_pit', 'Bonedeep', 'steps made of great old dragon vertebrae set in the rock', 'leading down into the bone maze'),
          ('sky_cloister', 'the Sky Cloister', 'white stone steps with wisps of cloud curling over them', 'climbing up above the clouds'),
          ('rivendell', 'the Dusk Hall', 'mossy stone steps beside a little waterfall, a carved wooden rail', 'climbing up the vale'),
          ('pillared_hall', 'the Hundred Pillars', 'dwarven granite steps between two short carved pillars', 'leading down between the pillars'),
          ('dawn_sanctum', 'the Dawn Sanctum', 'black obsidian steps with a small brazier at the top', 'climbing up the tower'),
          ('lava_archipelago', 'the Molten Isles', 'basalt steps with glowing cracks of lava between them', 'leading down toward the lava'),
          ('reflecting_hall', 'the Still Hall', 'black mirror-glass steps reflecting a dim violet light', 'climbing up through the hall'),
          ('boulder_field', 'Tumblestone', 'huge rough stone blocks set as steps, embers in the cracks', 'leading down onto the board'),
          ('spiral_chasm', 'the Winding Deep', 'a narrow rock ledge-stair along a cliff, sparks rising past it', 'leading down the chasm')]
it = []
for d, n, look, on in STAIRS:
    it.append(('st_%s_up' % d, 'Stairs back — %s' % n, 'A short flight of stairs for %s, the way back: %s.' % (n, look), 96, 84))
    it.append(('st_%s_down' % d, 'Stairs on — %s' % n, 'A short flight of stairs for %s, %s: %s, a soft glow from beyond.' % (n, on, look), 96, 84))
for k, c in enumerate(chunks(it, 6)):
    sheet('sc_st147b_%d' % (k + 1), 'The remade sites\' own stairs (%d) — each alone in its cell on a transparent background.' % (k + 1), c, refs=('sc_st147_a',))
P = [('pz_wake_frost_cathedral', 'A frozen bell', 'A bronze bell hanging in a small wooden frame, crusted over with blue ice, silent', 64, 96),
     ('pz_wake_frost_cathedral_on', 'The bell rung', 'The same bronze bell in its wooden frame, the ice cracked off it, swinging and ringing, a faint white shimmer', 64, 96),
     ('pz_lever_lake_ring', 'An old sluice', 'A wooden sluice wheel on a stone sluice gate set in a channel, the gate shut, weed on the wood', 72, 80),
     ('pz_lever_lake_ring_on', 'The sluice turned', 'The same sluice wheel turned and the wooden gate raised, water running through below', 72, 80),
     ('pz_pick_moonglass', 'A moonglass mirror', 'A tall standing mirror in a pale glass frame shaped like a crescent moon, the glass silvery', 56, 100),
     ('pz_pick_moonglass_on', 'A dimmed mirror', 'The same tall crescent-framed mirror, its glass gone dark and dull', 56, 100),
     ('pz_tune_crystal_grotto', 'A humming crystal', 'A tall six-sided blue crystal column growing from a rock, water dripping on it', 48, 96),
     ('pz_tune_crystal_grotto_on', 'The crystal tuned', 'The same tall blue crystal column glowing brightly from inside, ringing', 48, 96),
     ('pz_wake_root_hollow', 'A gnawed root', 'A thick section of tree root with deep fresh gnaw marks in it, bark torn', 72, 56),
     ('pz_wake_root_hollow_on', 'The root sealed', 'The same thick root with its gnaw marks filled and sealed with glowing amber sap', 72, 56),
     ('pz_lever_observatory', 'A star lens', 'A brass lens on a tall swiveling stand with gears, the lens turned aside, dim', 56, 100),
     ('pz_lever_observatory_on', 'The lens aligned', 'The same brass lens on its stand turned upright and aligned, the lens glowing with starlight', 56, 100),
     ('pz_verse_bone_pit', 'A lost bone', 'A large old dragon bone lying on a low flat stone, grey and cracked', 72, 56),
     ('pz_verse_bone_pit_on', 'The stone, empty', 'The same low flat stone, empty, the dust marked where a bone lay', 72, 56),
     ('pz_tune_sky_cloister', 'A wind-bell', 'A tall carved post with a small bronze wind-bell hanging from a crossbar, prayer ribbons', 48, 100),
     ('pz_tune_sky_cloister_on', 'The wind-bell rung', 'The same post and bronze wind-bell swinging and ringing, the ribbons lifted', 48, 100),
     ('pz_lever_rivendell', 'A bridge winch', 'A wooden winch with a rope running off toward a pulled-up bridge, beside a stone post', 64, 80),
     ('pz_lever_rivendell_on', 'The bridge winch, let down', 'The same wooden winch with its rope paid out, locked', 64, 80),
     ('pz_pick_pillared_hall', 'A carved pillar', 'A short dwarven granite pillar carved all over with scenes of a king\'s deeds, a little cracked', 56, 110),
     ('pz_pick_pillared_hall_on', 'A read pillar', 'The same carved dwarven pillar, dimmer, dust fallen from its carvings', 56, 110),
     ('pz_wake_dawn_sanctum', 'A cold brazier', 'A tall black iron brazier on three legs, cold, full of dead ash', 56, 96),
     ('pz_wake_dawn_sanctum_on', 'The brazier lit', 'The same tall black iron brazier burning brightly with a golden flame', 56, 96),
     ('pz_lever_lava_archipelago', 'A lava vent', 'A round vent in basalt glowing with lava, an iron valve wheel beside it on a pipe', 72, 64),
     ('pz_lever_lava_archipelago_on', 'The vent closed', 'The same vent with an iron lid closed over it, the basalt around it cooled dark, the valve turned', 72, 64),
     ('pz_block_boulder_field', 'A giant\'s game stone', 'A huge round-edged carved game stone, as big as a cart, with a rune on top', 64, 64),
     ('pz_wake_spiral_chasm', 'A ledge beacon', 'An iron beacon cage on a short stone post at a cliff edge, unlit', 48, 88),
     ('pz_wake_spiral_chasm_on', 'The beacon lit', 'The same iron beacon cage burning with orange fire, sparks rising', 48, 88),
     ('pz_sitekey_frost_cathedral', 'The bell-hammer', 'An iron bell-hammer wrapped in storm-blue cloth, resting on a small stone ledge', 48, 64),
     ('pz_sitekey_root_hollow', 'The sap-pot', 'A little clay pot full of warm glowing amber sap, a wooden spoon in it, on a root stump', 48, 64),
     ('pz_sitekey_dawn_sanctum', 'The living flame', 'A small iron cup holding a bright living flame, on a black stone pedestal', 48, 72)]
for k, c in enumerate(chunks(P, 6)):
    sheet('sc_pz147b_%d' % (k + 1), 'Puzzle pieces for the remade sites (%d) — each alone in its cell on a transparent background.' % (k + 1), c)
G = [('pz_ward', 'A rune-ward', 'A waist-high pointed stone pylon with a glowing violet rune carved in it, a shimmer of light around it', 48, 96),
     ('pz_ward_on', 'The ward broken', 'The same pointed stone pylon cracked through, its rune dark, chips of stone at its foot', 48, 96),
     ('pz_lever', 'A castle lever', 'A big iron lever on a stone base set against a wall, pushed up', 56, 80),
     ('pz_lever_on', 'The lever pulled', 'The same big iron lever on its stone base pulled down', 56, 80),
     ('pz_bell', 'A tide-bell', 'A ship\'s bell on a weathered wooden post, barnacles on its base', 48, 96),
     ('pz_bell_on', 'The tide-bell rung', 'The same ship\'s bell on its post swinging and ringing', 48, 96),
     ('pz_root', 'A bog-root', 'A thick gnarled bog root with gnaw marks, muddy', 72, 56),
     ('pz_root_on', 'The bog-root bound', 'The same bog root bound with fresh green vine, healed', 72, 56),
     ('pz_brazier', 'A grave-lamp', 'A squat stone grave-lamp, cold', 48, 72),
     ('pz_brazier_on', 'The grave-lamp lit', 'The same squat stone grave-lamp burning with a warm flame', 48, 72),
     ('pz_crystal', 'An ice crystal', 'A tall pale-blue ice crystal standing on frozen ground', 48, 96),
     ('pz_crystal_on', 'The ice crystal tuned', 'The same tall ice crystal glowing white-blue from inside', 48, 96)]
for k, c in enumerate(chunks(G, 6)):
    sheet('sc_pz147c_%d' % (k + 1), 'Shared puzzle pieces for the mage towers, castles and isles (%d) — each alone in its cell on a transparent background.' % (k + 1), c)
open(os.path.join(R, 'src', 'js', '07zt45-art-r147b.js'), 'w', encoding='utf-8').write('// 07zt45-art-r147b.js — round 147b (made by tools/world/r147b_art.py).\n(function(){ if(typeof ZSCN==="undefined")return; ZSCN.SHEETS=ZSCN.SHEETS.concat(' + json.dumps(S) + '); })();\n')
open(os.path.join(R, 'sprites', 'requests', 'r147b.txt'), 'w').write('\n'.join(x['id'] for x in S) + '\n')
print(len(S), 'sheets,', sum(len(x['items']) for x in S), 'pictures')
