#!/usr/bin/env python3
"""Round 145c — THE BOSS CHASE, storyboarded (Kris: "as you defeat a boss that has multiple phases whenever we have a different arena for the
different phase of the boss, i'd like to add in a visual where the boss that is defeated crawls, or teleports (but in a defeated version) to a
door or stairs that lead to the next level, and that you automatically chase it to that next level, where the new form is at. let's prep a lab
for this which chooses 5 bosses … we likely will need to request new painted images for this before making the lab").
Five bosses (the multi-arena ones but the Shadow Lord, kept for the end), four painted frames each, in one sheet per boss:
  1 beaten in the first arena · 2 fleeing to the way out (each in its own manner) · 3 slipping through, the hero running after · 4 the new form
  waiting in the next arena.
Writes src/js/07zt41-art-r145-chase.js and sprites/requests/r145_chase.txt.      python tools/world/r145_chase.py
"""
import json, os
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
B = [('swamp_witch', 'the Swamp Witch', 'bf_swamp_witch_2.core.s', 'boss_swamp_witch.core.s', 'a sunken grotto of green water and roots', 'a bubbling cauldron pit, a ring of black mud and witch-lights',
      'she staggers to a root-choked archway and tries to vanish in a sputtering, failing teleport — her green mist flickers and tears, she half-fades and stumbles through'),
     ('storm_mage', 'the Storm Mage', 'bf_storm_mage_2.core.s', 'boss_storm_mage.core.s', 'a broken cathedral roof in the rain', 'the eye of the storm, a ring of black clouds and lightning around a floating stone',
      'he flickers in a broken blink — weak, sputtering sparks instead of a clean flash — reappearing slumped by the bell-tower stair, then lurching up it'),
     ('rock_dragon', 'the Rock Dragon', 'bf_rock_dragon_2.core.q', 'boss_rock_dragon.core.q', 'a geode hollow of glittering crystal walls', 'a narrow chasm bridge over a deep glowing gorge',
      'it drags itself on its belly, one wing broken and trailing, claws scraping the crystal, towards a dark tunnel mouth'),
     ('iron_sentinel', 'the Iron Sentinel', 'bf_iron_sentinel_2.core.q', 'boss_iron_sentinel.core.s', 'a hall of great turning gears and pistons', 'an observatory dome of brass rings and star-charts',
      'it limps and staggers, one leg dragging, plates hanging loose, sparks and steam bursting from its joints, towards a great iron lift-gate'),
     ('lava_titan', 'the Lava Titan', 'bf_lava_titan_2.core.s', 'boss_lava_titan.core.s', 'a cracked crust field of cooling black rock over red lava', 'a roaring wall of lava falls',
      'it collapses and sinks into a wide glowing crack in the ground, its body melting and flowing away down the crack like a river of fire')]
S = []
for k, name, nxt, cur, a1, a2, how in B:
    F = [(1, 'Beaten', "%s beaten in its first arena (%s): sagging, cracked, its glow dimmed, down on one knee; the young hero stands ready in the foreground, seen from behind, small" % (name, a1)),
         (2, 'Fleeing', "the same arena: %s — heading for the way out at the arena's far edge; the hero (small, from behind) starts to run after it" % how),
         (3, 'Through the way out', "the way out of the arena close up: %s disappearing through it, the light of the next arena (%s) glowing beyond; the hero running after, mid-stride" % (name, a2)),
         (4, 'The new form', "the next arena (%s): %s risen again in its new, stronger form (as in the reference), facing the hero who has just arrived from the doorway behind" % (a2, name))]
    S.append({'id': 'sc_chase_' + k, 'wave': 145, 'fam': 'panels', 'kind': 'room', 'panel': True, 'cols': 2, 'rows': 2, 'size': '1536x1024', 'refs': [cur, nxt, 'hero_m.model'],
              'title': 'The boss chase — %s, four story frames in a 2×2 grid (left to right, top to bottom), each frame a whole painted scene.' % name,
              'items': [['chase_%s_%d' % (k, i), 'Chase — %s — %s' % (name, t), "%s. One frame of four in a storyboard grid, each frame a complete scene filling its quarter edge to edge, a thin dark gap between "
                         "frames. The boss looks exactly like the reference. Hand-painted Norse storybook style, dramatic light, readable at a glance. No text, no letters." % d, 768, 512] for i, t, d in F]})
js = ('// 07zt41-art-r145-chase.js — round 145c: the boss chase, storyboarded (made by tools/world/r145_chase.py — edit there).\n'
      '//   .\\tools\\sprites\\paint.ps1 -List r145_chase\n'
      '(function(){ if(typeof ZSCN==="undefined")return; ZSCN.WAVES[145]=ZSCN.WAVES[145]||"Round 145"; ZSCN.SHEETS=ZSCN.SHEETS.concat(' + json.dumps(S, ensure_ascii=False) + '); })();\n')
open(os.path.join(R, 'src', 'js', '07zt41-art-r145-chase.js'), 'w', encoding='utf-8').write(js)
open(os.path.join(R, 'sprites', 'requests', 'r145_chase.txt'), 'w', encoding='utf-8').write('\n'.join(s['id'] for s in S) + '\n')
print(len(S), 'sheets,', sum(len(s['items']) for s in S), 'frames')
