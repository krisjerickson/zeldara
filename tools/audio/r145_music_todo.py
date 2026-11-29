#!/usr/bin/env python3
"""Round 145c — every piece of music still to make or bring in, in one Lab tab (Kris: "i'm confused on what i need to do in the music lab.
There are songs you have that don't show up in this lab, but i'm not certain which ones i requested to be redone as part of the music speed
analysis we did. there was also a request for additional boss fight music for different phases, and we probably need even more boss music to make
it not repetitive. make a new lab for all the remaining music we need to develop").
Reads sprites/requests/audio.json (the prompts) and writes lab/src/js/79n9-i-lab-music145.js.   python tools/audio/r145_music_todo.py
"""
import json, os, re
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
CUES = {q['id']: q for q in json.load(open(os.path.join(R, 'sprites', 'requests', 'audio.json'), encoding='utf-8'))['cues'] if isinstance(q, dict) and q.get('id')}
# 1 · Kris's picks in "The music's pace" (round 138): speed only — done by Claude, nothing to make
SPEED = [('mu_asgard', 92), ('mu_ash_night', 92), ('mu_dungeon', 92), ('mu_gods_free', 92), ('mu_green', 85), ('mu_high_day', 92), ('mu_high_night', 92),
         ('mu_shops', 85), ('mu_sky', 92), ('mu_tower', 92), ('mu_village_night', 92)]
# 2 · his "remake" picks: make again in Suno, calmer
REMAKE = ['mu_asgard_down', 'mu_ash_day', 'mu_feast_hall', 'mu_home', 'mu_mage', 'mu_wet_night']
CALM = (' CALMER THAN BEFORE: a slow, steady felt pulse — half-time, sparse drums on the main beats only, no busy hi-hats, no fast arpeggios or '
        'running sixteenth notes; the melody unhurried; it sits under exploring, not fighting.')
def remake(id):
    q = CUES.get(id, {}); t = q.get('request', '')
    m = re.search(r'about (\d+) bpm', t); bpm = int(m.group(1)) if m else 90; nb = max(60, round(bpm * 0.88))
    t = re.sub(r'about \d+ bpm', 'about %d bpm' % nb, t) if m else t + '; about %d bpm' % nb
    return {'id': id, 'name': q.get('name', id), 'where': q.get('where', ''), 'bpm': [bpm, nb], 'prompt': t + CALM}
# 3 · made already, not in the game yet — Claude brings them in
IN = [('mu_citadel', 'Asgard\'s citadel', 'in the code since round 140 but never brought in — the citadel plays nothing today'),
      ('mu_citadel2', 'Asgard\'s citadel, take 2', 'a second take; rotates with the first'),
      ('mu_solmyrk', 'The golden mask (final boss)', 'in the code but never brought in — the last fight falls back to the realm boss music'),
      ('mu_boss_realm2', 'The bane of the realm, take 2', 'rotates with the first so the four realm bosses don\'t all sound the same'),
      ('mu_ash_day2', 'Cinderheim by day, take 2', 'your ✓ "take 2" in the Audio tab — replaces the first'),
      ('mu_castle2', 'The castles, take 2', 'your ✓ "take 2" in the Audio tab — replaces the first'),
      ('mu_fight.b / .b2 / .d / .e', 'Fights, four more takes', 'rotate with the fight music so ordinary fights vary')]
# 4 · new boss music (fit-and-finish #12 ✓ "boss phase-2 music layers", and "more boss music to make it not repetitive")
BOSS_STYLE = ('epic fantasy RPG boss battle, medieval midcore EDM: folk instruments over mid-tempo electronic drops, punchy and cinematic, never harsh; '
              'about 5 minutes, steady so it can loop, no fade-out')
NEW = [('mu_boss_gild', 'The Gildenmark\'s bosses — phase 1', 'goblin king, dark warlock', 112, 'bright brass fanfares and a bold fiddle over a bouncing drop, a mischievous low clarinet answering, golden and sunlit but dangerous'),
       ('mu_boss_gild_p2', 'The Gildenmark\'s bosses — the last phase', 'when the boss is nearly down', 118, 'the same theme as the Gildenmark bosses, now with full choir, war drums doubled and a rising key change — a heroic push to the end'),
       ('mu_boss_fern', 'Fernheim\'s bosses — phase 1', 'swamp witch, storm mage', 108, 'murky marsh: hand drums, a reedy bagpipe drone, a whispering women\'s choir, a wobbling sub bass like deep water, rain-like percussion'),
       ('mu_boss_fern_p2', 'Fernheim\'s bosses — the last phase', 'the new arena after she flees', 116, 'the Fernheim boss theme rising into a storm: thunder drums, lightning-bright synth stabs, the choir crying out over the drop'),
       ('mu_boss_crag', 'Cragland\'s bosses — phase 1', 'rock dragon, iron sentinel', 110, 'stone and iron: anvil hits, deep throat singing, low brass, a grinding distorted bass, a slow mechanical march'),
       ('mu_boss_crag_p2', 'Cragland\'s bosses — the last phase', 'the summit / the star forge', 120, 'the Cragland boss theme at full height: a soaring soprano over huge drums, war horns, the march breaking into a gallop'),
       ('mu_boss_cind', 'Cinderheim\'s bosses — phase 1', 'shadow lord, lava titan', 106, 'dark and volcanic: slow pounding taiko, a crackling fire-like synth, low male choir chanting, a menacing tritone horn'),
       ('mu_boss_cind_p2', 'Cinderheim\'s bosses — the last phase', 'the volcano\'s heart / the dawn altar', 118, 'the Cinderheim boss theme erupting: double-time drums only in the drops, a blazing electric fiddle, full choir, the horn now heroic'),
       ('mu_boss_forge', 'The forge-masters of Muspelheim', 'the four forges', 114, 'hammer-on-anvil rhythm, bellows-like synth swells, a dwarven work-song choir, molten fuzz bass'),
       ('mu_boss_grimnir', 'Grimnir', 'Asgard\'s guardian', 110, 'ancient and cold: a lone bowed lyre, a ghostly choir, slow heavy drums, an icy bell motif, building to a grand final drop'),
       ('mu_boss_alpha', 'The Alphas', 'the leaders of the packs', 116, 'a wild hunt: galloping frame drums, howling horn calls, a fierce fiddle, short and punchy'),
       ('mu_boss_castle', 'The castle lords', 'the twelve castles', 108, 'a castle siege: marching snare, a pipe organ over a deep drop, banners-in-the-wind strings')]
D = {'speed': [{'id': i, 'name': CUES.get(i, {}).get('name', i), 'pct': p} for i, p in SPEED], 'remake': [remake(i) for i in REMAKE],
     'bring': [{'id': i, 'name': n, 'why': w} for i, n, w in IN],
     'new': [{'id': i, 'name': n, 'where': w, 'bpm': b, 'prompt': d + '; about %d bpm; ' % b + BOSS_STYLE} for i, n, w, b, d in NEW]}
js = ('// 79n9-i-lab-music145.js — round 145c: all the music still to make or bring in (made by tools/audio/r145_music_todo.py — edit there).\n'
      'var MU145=' + json.dumps(D, ensure_ascii=False) + ';\n' + open(os.path.join(R, 'tools', 'audio', 'r145_music_tab.js'), encoding='utf-8').read())
open(os.path.join(R, 'lab', 'src', 'js', '79n9-i-lab-music145.js'), 'w', encoding='utf-8').write(js)
print(len(SPEED), 'speed,', len(REMAKE), 'remakes,', len(IN), 'to bring in,', len(NEW), 'new')
