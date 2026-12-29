#!/usr/bin/env python3
"""Round 175 — THE ANIMATED HEROES AND BOSSES, the batch (Kris ✓ r174-frames F1: "keep on progressing on the animated hero and bosses gemini
images, i don't see these requests"). The round-155 pilot (10 clips: the two heroes idle and walking, three monsters) showed that Gemini Omni
Flash turns one painted frame into a smooth 4-second move, cut into 8–24 frames (today a move has 2–6). This makes the requests for all of them.

For every move the game draws (the atlas: <char>/<move>/<facing>/<n>), one request folder:
    sprites/anim/requests/<wave>/<char>/<move>_<facing>/start.jpg    1280×720: the move's first painted frame, centered, on a flat key color
                                                                      (the color farthest from the character's own, as in the pilot)
                                                     .../PROMPT.txt   what the move does, the camera locked, the style kept, the loop or not
and sprites/anim/plan.json (every request: wave, character, move, facing, today's frame count, the key color, loop or one-shot).
tools/anim/anim_run.mjs sends them (anim_run.ps1 asks for the key); tools/anim/anim_cut.py cuts each clip into a strip for the game.

Waves (made in order; each is its own run so you judge a wave before paying for the next):
    H   the heroes (Zoldor and Zola): every move, every facing                       — the ones you see most
    G   the realm guardians (Grubnash, Morvane, Greenteeth, Tharnwald, Grauldr, Brokkrun, Surtvald, Malgorath) — idle, move, attacks, hurt, death
    M   the sixteen mage-tower masters                                                — the same moves
    C   the twelve castle wardens                                                     — the same
    I   the four island guardians and the nine volcano bosses
    F   the forge-masters, Surtharn's six forms and Solmyrk
    E   the evolved forms (later forms of the guardians)                             — the same moves
A boss's transform and enrage are left out (they play as short flashes in the game); every boss move is asked facing the way the game
shows it most (front, or its one painted facing).
    python3 tools/anim/anim_plan.py            (writes the folders; a folder already there keeps its start picture)
    python3 tools/anim/anim_plan.py --count    (only the counts and the estimate)"""
import os, sys, json, collections
import numpy as np
from PIL import Image
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(R, 'sprites', 'anim'); REQ = os.path.join(OUT, 'requests')
AT = json.load(open(os.path.join(R, 'assets', 'atlas', 'index.json')))['frames']
RQ = json.load(open(os.path.join(R, 'sprites', 'requests', 'requests.json')))['requests']
KEYS = {'green': (0, 177, 64), 'magenta': (230, 0, 190), 'blue': (0, 70, 230)}
COST_S = 0.07; SECS = 4      # gemini-omni-1.2-flash at 720p, about $0.07 a second (an estimate — Google bills the real length; not financial advice)

# what each move does (the words; the character's own look comes from the picture)
LOOP = {'idle', 'walk', 'run', 'move', 'float', 'block', 'blink', 'still', 'rest', 'guard'}
WORDS = {
 'idle': 'stands at rest and breathes slowly: a gentle rise and fall of the chest and shoulders, a small blink, hair and cloth stirring slightly',
 'walk': 'walks in place, one full smooth walk cycle repeating: legs stepping, arms swinging gently, the head bobbing slightly',
 'run': 'runs in place, one full smooth running cycle repeating: long strides, arms pumping, leaning a little forward',
 'move': 'moves in place the way this creature moves (walking, stalking, hovering or slithering, as its body suggests), one smooth repeating cycle',
 'float': 'hovers in place, rising and sinking gently, robes or wings stirring, one smooth repeating cycle',
 'block': 'holds a shield raised in guard, bracing, shifting weight slightly, ready',
 'blink': 'stands and blinks, a small natural movement of the head',
 'rest': 'sits resting, breathing slowly', 'still': 'stays almost still, breathing', 'guard': 'holds a guarded stance, shifting weight slightly',
 'melee_sword': 'swings the sword in one strong, clean arc and returns to the ready stance', 'melee_axe': 'swings the axe in one heavy overhead chop and returns to the ready stance',
 'ranged_bow': 'draws the bow, aims, looses one arrow (the arrow leaves the frame) and lowers the bow', 'ranged_xbow': 'raises the crossbow, aims, shoots one bolt and lowers it',
 'magic_hand': 'raises one open hand and casts: a small burst of glowing light at the palm, then lowers the hand', 'magic_wand': 'flicks the wand forward and casts a small spark of light',
 'magic_staff': 'raises the staff and casts: the head of the staff glows brightly, then fades as the staff lowers', 'magic_lodestar': 'raises the star-crowned staff; its star flares white and fades',
 'roll': 'tumbles forward in one quick dodge-roll and comes up ready, in place', 'hurt': 'flinches back from a blow, then recovers', 'death': 'staggers and falls to the ground, and lies still',
 'cheer': 'raises a fist and cheers', 'drink': 'drinks from a small flask and lowers it', 'eat': 'takes a bite of bread', 'pickup': 'bends down, picks something up and stands',
 'shieldbash': 'drives the shield forward in a hard bash and steps back', 'war_stomp': 'stamps the ground hard; dust bursts out round the feet', 'whirlwind': 'spins once with the blade held out in a full circle',
 'berserker': 'roars and tenses with fury, a red glow round the body', 'secondwind': 'takes a deep breath, a soft green glow rises round the body', 'smokebomb': 'throws down a small bomb; a puff of gray smoke',
 'timeslow': 'holds the staff up in front; a ring of pale blue light ripples outward from the head of the staff; the staff stays in the hand the whole time', 'phantom': 'a pale see-through copy of the character steps out sideways and fades', 'meteor': 'points the staff up to the sky, then brings the staff down hard toward the ground; the staff stays in the hand the whole time',
 'godsbane': 'raises the glowing staff high with both hands; a beam of white-gold light bursts upward', 'lodestar_raise': 'lifts the Lodestar high', 'lodestar_set': 'sets the Lodestar down gently',
 'melee': 'attacks with its main blow (claw, weapon or slam, as its body suggests) and returns to its stance', 'cast': 'casts its spell: its hands, staff or eyes glow and a burst of magic light, then it settles',
 'ranged': 'hurls or shoots its missile forward (it leaves the frame) and settles', 'slam': 'slams down with a heavy blow that shakes the ground, then rises', 'beam': 'opens its mouth or hands and fires a steady beam of light forward, then stops',
 'charge': 'lowers itself and lunges forward a short way, then pulls back', 'breath': 'breathes out a gust of fire, frost or smoke as its kind suggests', 'sweep': 'sweeps an arm or tail in a wide arc', 'lunge': 'lunges forward and back',
 'leap': 'crouches and leaps up, and lands in place', 'grab': 'reaches forward and grabs, then pulls back', 'model': None, 'transform': None, 'enrage': None }
STYLE = ('Keep the flat plain {key} background exactly as it is, with no shadow, floor, scenery or text. Keep the hand-painted storybook-cartoon look of the '
         'picture: the same face, clothes, colors and proportions, flat painted colors. The character stays exactly the same size and in the same '
         'place in the frame; the camera is locked and does not move or zoom. Smooth natural motion, about 4 seconds{loop}. Nothing new appears.')
FACE = {'f': 'facing the viewer', 'b': 'seen from behind', 's': 'seen from the side, facing the same way as in the picture', 'q': 'in its usual three-quarter view', 'x': ''}

def moves(cid):
    P = collections.OrderedDict()
    for k in AT:
        if not k.startswith(cid + '/'): continue
        a = k.split('/'); mv, fc = a[1], a[2]
        if WORDS.get(mv, '') is None: continue
        P.setdefault((mv, fc), 0); P[(mv, fc)] += 1
    return P

def waves():
    W = collections.OrderedDict((w, []) for w in 'HGMCIFE')
    W['H'] = ['hero_m', 'hero_f']
    seen = set()
    for q in RQ:
        if q['group'] != 'boss' or q['char'] in seen: continue
        seen.add(q['char']); s = q.get('sub') or ''; c = q['char']
        w = {'Guardians': 'G', 'Mage-tower masters': 'M', 'Castle wardens': 'C', 'Island guardians': 'I', 'Volcano bosses': 'I', 'Forge-masters': 'F', 'Surtharn': 'F', 'Solmyrk': 'F', 'Evolved boss forms': 'E'}.get(s)
        if w: W[w].append(c)
    return W

def plan():
    L = []
    for w, chars in waves().items():
        for c in chars:
            P = moves(c)
            if not P: continue
            if w != 'H':      # a boss: each move once, in its most-painted facing (front first)
                best = collections.OrderedDict()
                for (mv, fc), n in P.items():
                    o = best.get(mv)
                    if o is None or (fc == 'f' and o[0] != 'f') or (n > o[1] and o[0] != 'f'): best[mv] = (fc, n)
                P = collections.OrderedDict(((mv, v[0]), v[1]) for mv, v in best.items())
            for (mv, fc), n in P.items(): L.append({'wave': w, 'char': c, 'move': mv, 'face': fc, 'now': n, 'loop': mv in LOOP, 'id': '%s/%s/%s_%s' % (w, c, mv, fc)})
    return L

# round 177c (Kris: "a few spells where zoldor doesn't have a staff, though, so those should be remade" — Meteor and Time-slow): these start
# from the staff-casting picture, so the staff is in his hand from the first frame
START_FROM = {'meteor': 'magic_staff', 'timeslow': 'magic_staff'}
def start(cid, mv, fc, dst):
    if cid.startswith('hero_'): mv = START_FROM.get(mv, mv)
    ks = sorted((k for k in AT if k.startswith('%s/%s/%s/' % (cid, mv, fc))), key=lambda k: int(k.rsplit('/', 1)[1]) if k.rsplit('/', 1)[1].isdigit() else 99)
    if not ks: return None
    f = AT[ks[0]]
    pg, x, y, w, h, sw, sh, ox, oy = f[:9]
    im = Image.open(os.path.join(R, 'assets', 'atlas', pg + '.webp')).convert('RGBA')
    L, T = min(0, ox), min(0, oy); cell = Image.new('RGBA', (max(sw, ox + w) - L, max(sh, oy + h) - T)); cell.alpha_composite(im.crop((x, y, x + w, y + h)), (ox - L, oy - T))
    bb = cell.getbbox(); cell = cell.crop(bb)
    px = np.asarray(cell).reshape(-1, 4); px = px[px[:, 3] > 128][:, :3].astype(float)
    kn = max(KEYS, key=lambda k: np.percentile(np.linalg.norm(px - np.array(KEYS[k]), axis=1), 2)) if len(px) else 'green'
    k = 520 / max(cell.size); big = cell.resize((max(1, round(cell.width * k)), max(1, round(cell.height * k))), Image.LANCZOS)
    g = Image.new('RGBA', (1280, 720), KEYS[kn] + (255,)); g.alpha_composite(big, ((1280 - big.width) // 2, max(0, 720 - 70 - big.height)))
    g.convert('RGB').save(dst, quality=93); return kn

if __name__ == '__main__':
    L = plan(); C = collections.Counter(q['wave'] for q in L); N = collections.Counter(q['wave'] for q in L for _ in [0])
    chars = collections.defaultdict(set)
    for q in L: chars[q['wave']].add(q['char'])
    print('wave  characters  clips   est. cost (%ds each, ~$%.2f/s)' % (SECS, COST_S))
    for w in 'HGMCIFE': print('  %s   %4d      %4d    ~$%.0f' % (w, len(chars[w]), C[w], C[w] * SECS * COST_S))
    print('  all  %4d      %4d    ~$%.0f   (estimates, not financial advice)' % (sum(len(v) for v in chars.values()), len(L), len(L) * SECS * COST_S))
    if '--count' in sys.argv: sys.exit(0)
    made = 0
    for q in L:
        d = os.path.join(REQ, q['wave'], q['char'], q['move'] + '_' + q['face']); os.makedirs(d, exist_ok=True)
        sp = os.path.join(d, 'start.jpg')
        kn = q.get('key')
        if not os.path.isfile(sp): kn = start(q['char'], q['move'], q['face'], sp); made += 1
        if not kn:
            im = np.asarray(Image.open(sp).convert('RGB'))[:4, :4].reshape(-1, 3).mean(0); kn = min(KEYS, key=lambda k: np.linalg.norm(im - np.array(KEYS[k])))
        q['key'] = kn
        words = WORDS.get(q['move']) or 'moves naturally'
        txt = ('The character ' + (FACE.get(q['face']) + ' ' if FACE.get(q['face']) else '') + words + '. ' +
               STYLE.format(key={'green': 'green', 'magenta': 'magenta', 'blue': 'blue'}[kn], loop=', ending exactly as it began so it loops seamlessly' if q['loop'] else ', starting and ending in the same pose as the picture'))
        open(os.path.join(d, 'PROMPT.txt'), 'w', encoding='utf-8').write(txt + '\n')
    try: L += [q for q in json.load(open(os.path.join(OUT, 'plan.json')))['requests'] if q.get('wave') not in set('HGMCIFE')]      # round 178: the bed clips (anim_bed.py) are kept; Dec 28: and every other wave made by its own tool (A, S, N1, N2)
    except Exception: pass
    json.dump({'made': 'tools/anim/anim_plan.py', 'secs': SECS, 'cost_s': COST_S, 'requests': L}, open(os.path.join(OUT, 'plan.json'), 'w'), indent=0)
    print('%d start pictures made, %d requests in sprites/anim/requests' % (made, len(L)))
