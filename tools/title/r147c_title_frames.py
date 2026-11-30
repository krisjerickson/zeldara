#!/usr/bin/env python3
"""Round 147c — the title as a painted series (Kris on the round-146 frame loop: "this is bad, it needs to be multiple images compiled into a
video, not just weird moving things"). Twelve full paintings of the title he picked (title2_c), each the SAME picture a twelfth of a loop
further on; the game plays them one after another, cross-fading, as a slow living painting (27zzj ZT147), and the Lab gets them as a video.
Writes src/js/07zt46-art-r147c.js and sprites/requests/r147c.txt."""
import json, os, math
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
N = 12
KEEP = ("Repaint the reference title painting EXACTLY: the very same picture — the same bird's-eye view of Mirror Lake at twilight with the World "
        "Tree on its island in the middle, the same four realms in the same places round the shore, every mountain, tree, building, river, road, "
        "rock and the logo-free sky in exactly the same place, size, shape and color, the same light and the same brushwork. Do NOT move the camera, "
        "do NOT crop, zoom, add or remove anything, do NOT change the style. This is frame %d of %d of a short looping animation; ONLY these small "
        "living things are different from the reference, as described: ")
def frame(k):
    t = k / N; ang = 7.5 * k; bob = ['up a little', 'at rest', 'down a little', 'at rest'][k % 4]
    fish = {3: 'a small silver fish just breaking the lake surface near the island, a tiny ring of ripples', 4: 'the same small silver fish at the top of a little leap above the water, droplets falling from it',
            5: 'the small silver fish diving back in, a small splash', 6: 'only fading rings of ripples where the fish went in'}.get(k, 'the lake surface calm near the island, no fish')
    parts = [
        'every waterfall (in every realm, including the glowing lava fall in Cinderheim) shows its falling streaks and the foam at its foot a twelfth of the way further down its endless fall than in the previous frame (frame %d: the bright streaks at %d%% of their way down)' % (k + 1, round(t * 100)),
        'the lava rivers of Cinderheim glow with their bright ripples moved a little further along their course',
        'the village windmill\'s four sails turned %.1f degrees clockwise from the reference' % ang,
        'the green and violet aurora ribbons in the sky have drifted and rippled a little (phase %d of %d), and their reflection in the lake has moved the same way' % (k + 1, N),
        'the ice floes at the bottom left float %s' % bob,
        'the small animals breathe and stir: the hare\'s ears %s, the fox\'s tail %s, the owl\'s head turned %s' % (['up', 'half down', 'down', 'half down'][k % 4], ['curled', 'lifted', 'swishing left', 'lifted'][k % 4], ['left', 'forward', 'right', 'forward'][k % 4]),
        fish,
        'a few small leaves, each no bigger than a fingertip at this scale, drift from the trees at different heights than in the previous frame, and the tiny glowing motes round the World Tree have floated a little higher',
        'the crystals glint with a highlight in a slightly different place']
    return KEEP % (k + 1, N) + '; '.join(parts) + '. Everything else stays exactly as in the reference.'
S = []
for k in range(N):
    sid = 'sc_title3_f%02d' % (k + 1)
    S.append({'id': sid, 'wave': 147, 'fam': 'backdrops', 'kind': 'room', 'cols': 1, 'rows': 1, 'size': '1536x1024', 'refs': ['sc_title2_c'],
              'title': 'The title as a living painting — frame %d of %d' % (k + 1, N), 'items': [['title3_f%02d' % (k + 1), 'Title, frame %d of %d' % (k + 1, N), frame(k), 1536, 1024]]})
open(os.path.join(R, 'src', 'js', '07zt46-art-r147c.js'), 'w', encoding='utf-8').write('// 07zt46-art-r147c.js — round 147c: the title as a painted series of twelve frames (made by tools/title/r147c_title_frames.py).\n(function(){ if(typeof ZSCN==="undefined")return; ZSCN.SHEETS=ZSCN.SHEETS.concat(' + json.dumps(S) + '); })();\n')
open(os.path.join(R, 'sprites', 'requests', 'r147c.txt'), 'w').write('\n'.join(x['id'] for x in S) + '\n')
print(len(S), 'frames')
