"""Round 174: THE CUT-SCENES AS FLOW SETS — up to six pictures in one folder and ONE prompt that names each picture and its mini-scene
(Kris: "for the flow video requests, it helps to just have all 6 images in 1 folder and 1 prompt to use that references each image and the
mini-scene to make").

The older folders video_requests/<NN>_<scene>_<who>_pK (round 97, made for Kling) hold the paintings as they were on 4 Nov and the old names
(Zeldara/Zeldor); the shots were repainted in rounds 138-141 and their actions rewritten then (tools/video/flow.py, one shot a folder). This
writes every cut-scene again from that current plan, in the format that gave the good Bram video in Flow (THE LOCKED SHOT LIST):

  video_requests/sets/<NN>_<scene>_<who>_pK/   image1.jpg … imageN.jpg   the shots' paintings in order (N ≤ 6, the parts balanced: 10 → 5+5)
                                               PROMPT.txt                one prompt: the rules, then SHOT 1 — @image1 … with each mini-scene
                                               SAVE AS <name>.mp4        the name to give Flow's download
  video_requests/sets/README.txt                                         the steps
  video_requests/sets/manifest.json                                      the sets in order, with each shot's planned length

    python tools/video/flow_sets.py                 every cut-scene (34)
    python tools/video/flow_sets.py --scene bram     one
A picture already written is kept unless its painting is newer; the prompt is always written again."""
import os, sys, json, re, argparse
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import flow as F      # the plan: the shots, their paintings, their actions (round 141), their lengths
from PIL import Image

OUT = os.path.join(F.ROOT, 'video_requests', 'sets')
CHILD = 'The two twins are the only children anywhere; every other person is a grown adult.'
STYLE = 'It stays a hand-painted storybook cartoon from the first frame to the last — the same bold outlines, painted colours and faces as the pictures: never photographic, never live action, no real-looking people, no 3D render.'

def parts(n):
    """split n shots into the fewest parts of at most six, as even as can be (10 → 5+5, 7 → 4+3, 12 → 6+6)"""
    k = (n + 5) // 6; base, extra = divmod(n, k); out, i = [], 0
    for j in range(k): m = base + (1 if j < extra else 0); out.append((i, i + m)); i += m
    return out

def shot_bits(sc, b, who):
    """the shot's own words from flow.py's prompt: the actions, the end frame, the camera, the length, any special rule"""
    P = F.prompt(sc, b, who if who != 'all' else 'zeldor')
    get = lambda pat: (re.search(pat, P, re.S) or [None, ''])[1].strip()
    acts = [a.strip().rstrip('.') for a in get(r'What happens, in order: (.*?)\n').split('; then ') if a.strip()]
    rules = [l.strip() for l in P.split('\n\n')[1:] if l.strip() and not re.match(r'(What happens|It ends on|Camera|Length|Clear, strong)', l.strip())]
    return {'acts': acts, 'end': get(r'It ends on: (.*?)\n').rstrip('.'), 'cam': get(r'Camera: (.*?)\n').rstrip('.'),
            'secs': float(get(r'Length: ([\d.]+) seconds') or 5), 'rules': rules}

def start_of(b, who):
    d = b.get('f' if who == 'zeldara' else 'm') or b.get('m') or ''
    return re.sub(r'\s*\((exactly )?as in the character reference\)', '', d).replace('Zeldara', 'Zola').replace('Zeldor', 'Zoldor')

def prompt(sc, shots, who, name):
    n = len(shots); B = [shot_bits(sc, s['beat'], who) for s in shots]; t = 0.0; total = sum(x['secs'] for x in B)
    events = ', '.join('%d (%s)' % (i + 1, (s['beat'].get('title') or '').lower()) for i, s in enumerate(shots))
    rules = []
    for x in B:
        for r in x['rules']:
            if r not in rules: rules.append(r)
    L = ['THE LOCKED SHOT LIST. A cinematic story montage of about %d seconds, 16:9, made of %d shots that follow this shot list exactly — like a storyboard turned into film. Strong, clear, energetic motion; no improvisation.' % (round(total), n),
         '',
         'SCENE LOCK — THE MOST IMPORTANT RULES:',
         '1. %d separate mini-scenes, one per picture, in order: %s. Each begins exactly on its picture and stays in that place for its whole time. Then a HARD CUT to the next. Never dissolve, blend or morph one picture into another.' % (n, ', '.join('@image%d' % (i + 1) for i in range(n))),
         '2. In each scene ONLY the numbered actions written for it happen, in that order. Everything else in the picture stays as painted, alive only in small ways (cloth and hair stirring, flames flickering, mist, light, aurora rippling).',
         '3. Nothing travels between things: no beams, pulses, sparks or streams of light flowing from one object to another, unless an action says so.',
         '4. Every event belongs to ONE shot only: %s. Never show one of them in another shot.' % events,
         '5. Do not reinterpret the story. Do not add people, creatures, places or objects that are not in that picture. Same faces, hair, clothes and colours as painted. ' + CHILD,
         '6. CARRIED THINGS STAY PUT: whatever a person holds, wears or is given stays with that same person for the rest of the shot and into the next shots, unless an action says so.']
    L += [str(7 + i) + '. ' + r for i, r in enumerate(rules)]
    L += ['', 'LOOK: the hand-painted Norse fantasy storybook style of the pictures — painterly, deep colour, glowing neon rune-blue magic, aurora borealis. ' + STYLE,
          'CAMERA: one unbroken shot per picture with the ONE move written for it. No cuts inside a shot. Each shot ends on its END FRAME, then a hard cut.',
          '', 'THE SHOTS:']
    for i, (s, x) in enumerate(zip(shots, B)):
        t1 = t + x['secs']; st = start_of(s['beat'], who)
        L.append('SHOT %d — @image%d, %g–%g s — %s. START: exactly @image%d%s. ACTION, in order: %s. CAMERA: %s. END FRAME: %s.' % (
            i + 1, i + 1, round(t, 1), round(t1, 1), (s['beat'].get('title') or 'Shot %d' % (i + 1)).upper(), i + 1, (' (' + st + ')') if st else '',
            ' '.join('(%d) %s;' % (j + 1, a) for j, a in enumerate(x['acts'])).rstrip(';'), x['cam'] or 'slow push-in', x['end']))
        t = t1
    L += ['', 'End on @image%d, held for a moment.' % n, '',
          'AVOID (everywhere): any picture shown out of order or skipped; events from one picture appearing in another; morphing between pictures; light or energy flowing between objects; new people or creatures; children other than the two twins; changed faces, hair or clothes; anything modern (umbrellas, glasses, phones, guns, cars, street lamps); text, letters, captions, logos or watermarks; photorealism, live action or a 3D-render look; extra fingers or limbs; flicker. No speech or lip-sync.']
    return '\n'.join(L) + '\n', [x['secs'] for x in B]

README = """MAKING THE CUT-SCENES IN GOOGLE FLOW — ONE FOLDER, ONE PROMPT  (round 174)
Each folder here is one part of one cut-scene: up to six pictures (image1 … image6, in order) and PROMPT.txt.
  1. In Flow, start a new video and add the folder's pictures as ingredients IN ORDER (image1 first).
  2. Paste the whole PROMPT.txt. Each picture is named in it as @image1, @image2 … with its own mini-scene.
  3. Download the video and name it as the folder's "SAVE AS" file says; put it in the folder.
  4. Tell Claude: the intake joins the parts of a cut-scene and puts them in the game.
The folders are written by python tools/video/flow_sets.py from the current paintings and the shot plan (tools/video/flow.py). The older
folders one level up (made for Kling in round 97) have the 4 November paintings and the old names; use these instead.
"""

def make(only=None):
    os.makedirs(OUT, exist_ok=True); MF = os.path.join(OUT, 'manifest.json'); M = json.load(open(MF)) if only and os.path.isfile(MF) else {}
    nset = npic = nwait = 0
    for p in F.plan():
        if only and p['id'] not in only.split(','): continue
        M[p['id']] = {}
        for who, shots in p['versions'].items():
            label = F.LABEL[who]; num = shots[0]['folder'][:2]
            for k, (a, b) in enumerate(parts(len(shots))):
                part = shots[a:b]; name = '%s_%s_%s%s' % (num, p['id'], label, ('_p%d' % (k + 1)) if len(parts(len(shots))) > 1 else '')
                d = os.path.join(OUT, name); os.makedirs(d, exist_ok=True); miss = 0
                for i, s in enumerate(part):
                    dst = os.path.join(d, 'image%d.jpg' % (i + 1))
                    if not os.path.isfile(s['img']): miss += 1; continue
                    if not os.path.isfile(dst) or os.path.getmtime(dst) < os.path.getmtime(s['img']):
                        Image.open(s['img']).convert('RGB').save(dst, quality=93); npic += 1
                txt, secs = prompt(p['sc'], part, who, name)
                open(os.path.join(d, 'PROMPT.txt'), 'w', encoding='utf-8').write(txt)
                sv = os.path.join(d, 'SAVE AS %s.mp4' % name)
                if not os.path.isfile(sv): open(sv, 'w').close()
                if miss: open(os.path.join(d, 'WAIT - %d picture(s) not painted yet.txt' % miss), 'w').close(); nwait += 1
                M[p['id']].setdefault(who, []).append({'set': name, 'shots': [s['n'] for s in part], 'secs': secs})
                nset += 1
    json.dump(M, open(MF, 'w'), indent=1); open(os.path.join(OUT, 'README.txt'), 'w', encoding='utf-8').write(README)
    print('%d sets written (%d pictures new or newer, %d sets waiting for a painting)  ->  %s' % (nset, npic, nwait, OUT))

if __name__ == '__main__':
    ap = argparse.ArgumentParser(); ap.add_argument('--scene', help='one cut-scene, or several: a,b,c'); a = ap.parse_args(); make(a.scene)
