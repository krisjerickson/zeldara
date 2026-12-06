#!/usr/bin/env python3
"""Round 159 — the download-size ledger (Kris: "make an estimate on the total file size for the game, if we were to complete everything
including the flow requests, and also not include any redundant files. thinking about how large the file would be as a download on steam.
and make sure that we are thinking about this as we continue to design the game").

Measures what the game ships today (assets/ and the built game code), splits out what is redundant for a desktop (Steam) build, adds the
planned work (the Flow cut-scenes, the frames plan, the paintings still to come, the desktop runtime) and compares the total with the budget.
Run it after any round that adds art, sound or video:      python3 tools/size/size_budget.py [--json]
Every planned figure is an ESTIMATE (marked ~); the measured ones are exact for this checkout."""
import os, sys, json, glob, hashlib, re, collections
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
MB = 1024 * 1024
BUDGET_MB = 2500      # the target for the whole Steam install (game + runtime); round 160, Kris: "let's set the target to be under 2.5 GB total"
def size(paths): return sum(os.path.getsize(p) for p in paths if os.path.isfile(p))
def files(pat): return [p for p in glob.glob(os.path.join(R, pat), recursive=True) if os.path.isfile(p)]
L = collections.OrderedDict(); red = collections.OrderedDict()
# sound: the game reads one format; a desktop build needs only .ogg (Chromium plays Vorbis/Opus everywhere)
ogg = files('assets/audio/*.ogg'); mp3 = files('assets/audio/*.mp3')
music = [p for p in ogg if os.path.getsize(p) > 1_000_000]; sfx = [p for p in ogg if os.path.getsize(p) <= 1_000_000]
L['music (.ogg, %d tracks)' % len(music)] = size(music); L['sound effects and voices (.ogg, %d)' % len(sfx)] = size(sfx)
red['.mp3 copies of every sound (web fallback only)'] = size(mp3)
# paintings: scenery pages (minus review-only and unpicked pages), rooms, textures, characters, story, title, ui, world
src = open(os.path.join(R, 'src', 'js', '04h-scenery.js'), encoding='utf-8').read(); m = re.search(r"SKIPPG:/(.+?)/,", src)
skip = re.compile(m.group(1)) if m else re.compile(r'^logo-')
pages = files('assets/scenery/*.webp'); keep = [p for p in pages if not skip.search(os.path.basename(p))]
L['scenery pages (%d)' % len(keep)] = size(keep); red['review-only scenery pages (logo takes, light and wall candidates)'] = size(pages) - size(keep)
L['painted rooms (%d)' % len(files('assets/scenery/rooms/*'))] = size(files('assets/scenery/rooms/*')); L['ground textures'] = size(files('assets/scenery/tex/*'))
L['characters (atlas)'] = size(files('assets/atlas/*')); L['story paintings'] = size(files('assets/story/*'))
L['title'] = size(files('assets/title/**/*')); L['ui, hero, world data'] = size(files('assets/ui/**/*') + files('assets/hero/**/*') + files('assets/world/**/*') + files('assets/manifest.json'))
vid = files('assets/video/*'); red['test cut-scene videos (to be replaced by the Flow cut)'] = size(vid)
code = files('dist/play/**/*.js') or files('src/js/*.js'); L['game code (built)'] = size(code)
# exact duplicates anywhere in assets
H = collections.defaultdict(list)
for p in files('assets/**/*'):
    if os.path.getsize(p) > 20000: H[hashlib.md5(open(p, 'rb').read()).hexdigest()].append(p)
dup = sum(os.path.getsize(v[0]) * (len(v) - 1) for v in H.values() if len(v) > 1)
red['exact duplicate files'] = dup
now = sum(L.values())
# the plan (estimates)
FLOW_MIN = 29.0      # 368 shots × ~4.3 s + 22 panel clips × 8 s
PLAN = collections.OrderedDict([
 ('~ Flow cut-scenes, 29 min at 720p, AV1/VP9 ~1.5 Mbps', FLOW_MIN * 60 * 1.5e6 / 8),
 ('~ frames plan (heroes, bosses, fairies, familiars, mounts)', 30 * MB),
 ('~ paintings still to come (rooms, light sources, sites, crypt, shades …)', 40 * MB),
 ('~ title creature clips still to come (r164: 10 owl takes × ~0.5 MB; the 39 in are counted above; the new birds about 2 MB)', 7 * MB),
 ('~ more music and sound (≈ +15 %)', 22 * MB),
 ('~ desktop runtime (Electron/Chromium, one platform)', 105 * MB)])
SAVE = collections.OrderedDict([('~ music re-encoded to Opus 96 kbps (from Vorbis ~110 kbps)', -0.13 * L[[k for k in L if k.startswith('music')][0]])])
total = now + sum(PLAN.values()) + sum(SAVE.values())
def fmt(b): return '%7.1f MB' % (b / MB)
if '--json' in sys.argv:
    print(json.dumps({'now': {k: v / MB for k, v in L.items()}, 'redundant': {k: v / MB for k, v in red.items()}, 'plan': {k: v / MB for k, v in PLAN.items()}, 'save': {k: v / MB for k, v in SAVE.items()}, 'total_mb': total / MB, 'budget_mb': BUDGET_MB}, indent=1)); sys.exit()
print('SHIPPED TODAY (no redundancy)'); [print(fmt(v), k) for k, v in L.items()]; print(fmt(now), 'TOTAL TODAY\n')
print('REDUNDANT (left out of the Steam build)'); [print(fmt(v), k) for k, v in red.items()]; print()
print('STILL TO COME (estimates)'); [print(fmt(v), k) for k, v in list(PLAN.items()) + list(SAVE.items())]
print('\n%s  the whole game installed (≈ the Steam download: these files are already compressed)\n%s  budget  →  %s' % (fmt(total), fmt(BUDGET_MB * MB), 'within' if total <= BUDGET_MB * MB else 'OVER by %.0f MB' % ((total - BUDGET_MB * MB) / MB)))
