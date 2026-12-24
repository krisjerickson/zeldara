#!/usr/bin/env python3
"""Builds docs/saga-lore-book.md — the Saga & Lore Book — from:
  docs/lore/saga-core.md      the story, the world, the timeline, the engine, the rules (written by hand; Parts 1–5 and 7)
  the game's own captions     every cut-scene line in src/js (Part 6)
  docs/lore/register.md       the inconsistency register (Part 8), plus the newest lore check's counts
  src/villagers, src/npcs     everyone's own file, and the registries in src/js (Part 9: the cast)
Run after any story change:  python3 tools/lore/lorecheck.py && python3 tools/lore/build_book.py"""
import glob, json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lorecheck as LC
R = LC.ROOT
REALM = LC.REALM

def captions(js_by_file):
    out = []
    for b, t in sorted(js_by_file.items()):
        if LC.ART.match(b): continue
        for pid, cap in re.findall(r"\[\s*'((?:pn|mc178)_[a-z0-9_{}]+)'\s*,\s*'((?:[^'\\]|\\.){12,})'\s*\]", t):
            if ' ' in cap: out.append((b, pid, cap.replace("\\'", "'")))
        for pid, cap in re.findall(r"\[\s*'(pn_[a-z0-9_{}]+)'\s*,\s*\"([^\"]{12,})\"\s*\]", t):
            out.append((b, pid, cap))
    seen, res = set(), []
    for b, pid, cap in out:
        if (pid, cap) in seen: continue
        seen.add((pid, cap)); res.append((b, pid, cap))
    return res

def part6(G, js):
    L = ['## Part 6 · Every cut-scene line (from the game)', '', 'Generated from the game\'s files; `{w}` is the twin you play, `{H}`/`{O}` the twin you play / the other.', '']
    by = {}
    for b, pid, cap in captions(js): by.setdefault(b, []).append((pid, cap))
    names = {'07zsg-saga-sets.js': 'The saga sets (opening, the realms, the glimpses, the feast hall, the end)', '16p-cutscenes.js': 'Boss panels (Surtharn, Solmyrk)',
             '27zzzz3-tale173.js': 'The Glasswrights\' Tale', '27zzzzZB-minecut178.js': 'The Bergmasters', '27zzzzB-end175.js': 'The World Tree rises', '16s-the-last-saga.js': 'The last saga'}
    for b in sorted(by, key=lambda k: (k not in names, k)):
        L += ['### %s (`%s`)' % (names.get(b, b), b), '', '| panel | line |', '|---|---|']
        L += ['| `%s` | %s |' % (p, c.replace('|', '/')) for p, c in by[b]]
        L.append('')
    return '\n'.join(L)

def sec(p, k):
    return p['sec'].get(k, '').strip()

def oneline(t):
    return ' '.join(t.split())

def part9(G, js):
    P = G['people']
    L = ['## Part 9 · The cast', '', 'Everyone the game gives a story to, from their own files (`src/villagers/*.md`, `src/npcs/*.md`) and the game\'s registries. To change someone, change their file and rebuild (`python tools/voices/build_voices.py --game`, `python tools/voices/build_npcs.py`, then this book).', '']
    # the gods and the enemies
    L += ['### 9.1 The gods, the false god and the fire', '',
          '- **Odin, the Allfather** — very tall, a long silver-white beard braided with gold rings, one eye under a plain leather patch and the other glowing rune-blue, a wide grey traveler\'s hat, a deep blue wolf-fur cloak, mail, the spear **Gungnir**, a raven on his shoulder. Kind, wise, weary. Blue-white lightning.',
          '- **Freya, the Lady of the Fields** — tall and radiant, warm golden-brown skin, long red-gold braids woven with flowers, a green-and-gold gown, a cloak of falcon feathers, **Brísingamen**, vine bracelets. Warm, strong, joyful. Green vines and the spring.',
          '- **Solmyrk, the Black Sun** — three forms: **the Allfather\'s Mask** (gold and white, a golden mask, wings of light, a crown of spikes), **the Cracked Mask** (half radiant, half void, Gungnir stolen and still shining), **the Storm That Ends the World** (a colossus of thunderheads, a pale one-eyed mask, an eclipsed sun). Radiant = shielded, black = open to hits.',
          '- **Surtharn, Tyrant of Muspelheim** — six forms: the Molten Colossus, the Forge-king, the Ash Tyrant, the Horned Jötunn (the Sword of Flame), the Obsidian Warlord, the Living Volcano. "The bright one gave me the land for the sky. Every gem of Runeheim is mine by right!"',
          '- **The forge-masters** — **Brokk, the Bellows-Wyrm** (Ember Forge), **Hissa, the Quench-Hag** (Cinder Forge), **Krag, the Slag Troll** (Clinker Forge), **Sinda, the Chainmistress** (Ash Forge).',
          '- **The Binders** — chain-keepers of fire, one at each bindstone, by name: ' + ', '.join(G['binders']) + '.',
          '- **Hjalti, chained at the gate** — a spirit Surtharn chained to Muspelheim\'s gate to turn back the brave and the foolish; he gives the checklist.', '']
    # the twins and the village
    vil = [p for p in P if p['file'].startswith('src/villagers/')]
    def villager(p):
        m = p['meta']; head = '#### %s' % p['name']
        facts = ' · '.join(x for x in ['age %s' % m['age'] if m.get('age') else '', m.get('home', ''), '*%s*' % m['pick'] if m.get('pick') else ''] if x)
        out = [head, '', facts, '']
        if m.get('voice'): out += ['*Voice:* ' + m['voice'], '']
        if sec(p, 'Backstory'): out += [sec(p, 'Backstory'), '']
        if sec(p, 'In the Saga'): out += ['**In the saga**', '', sec(p, 'In the Saga'), '']
        if sec(p, 'Ties'): out += ['**Ties**', '', sec(p, 'Ties'), '']
        return out
    order = ['Your twin', 'Master Oswin', 'Elder Runa']
    L += ['### 9.2 The twins, and the village of Mirrowby', '',
          '- **Zola** (the girl) — long auburn braids with silver clasps, a braided headband with a small glowing teal gem, big teal eyes, a short teal-green mantle with a pale fur collar. "Found in the storm-basket on Mirror Lake. The old runes wake for her."',
          '- **Zoldor** (the boy, ZOL-dor) — spiky tousled brown hair streaked with teal, big teal eyes, a moss-green hooded short cape. "Found beside her on the same dawn tide. The old stones answer his hand."',
          '- Both sixteen, the same height, cream tunics, leather belts, big boots. Their eyes glowed rune-blue on the lake; goat\'s milk "put the light out — or hid it".', '']
    for nm in order:
        for p in vil:
            if p['name'] == nm: L += villager(p)
    groups = [('builders-isles.md', '9.3 The master builders, the glasswright, the harbor islands and the meadow'), ('shops.md', '9.4 The shopkeepers'), ('folk.md', '9.5 The village folk')]
    for f, title in groups:
        L += ['### ' + title, '']
        for p in vil:
            if p['file'].endswith(f) and p['name'] not in order and p['name'] not in ('Odin', 'Freya', 'Pip', 'Wren'): L += villager(p)
    L += ['### 9.6 After the end only', '']
    for p in vil:
        if p['name'] in ('Odin', 'Freya', 'Pip', 'Wren'): L += villager(p)
    L += ['#### Others in and around the village', '',
          '- **Old Sigurd**, the shepherd (Dec 23) — hides behind the sheep pen\'s wall while the first wolf is about, then climbs out, walks up, thanks you in the dialogue box and pays 40 gold, and goes back to his flock. (Tob\'s great turnip is also called Sigurd — the shepherd says it is a fine name for both.)',
          '- **Hallvard the Town Planner** — keeps the Town Ledger and the Planning Board by the Hall of Deeds: a slate of village projects each season, paid in gold.',
          '- **Sven** — the straw-and-sackcloth practice dummy in Brask\'s armory (named by Brask).',
          '- **The Ravens** (Oswin\'s lost company; renamed Dec 24): **Astrid** (her shield, drummed before every fight), **Erik** (his horn, played badly and loudly), **Halla** (her ring; she arm-wrestled trolls and sewed the feather cloaks), **Bo** (his hood; he laughed at all of them). Lost beyond the Ember Wall at the Emberford on the Ash Night.', '']
    # bergmasters, castles
    L += ['### 9.7 The fjords\' Bergmasters', '', '| Realm | Fjord | Bergmaster |', '|---|---|---|',
          '| Gildenmark | Greyhollow (the Gilded Adit) | **Ulla Stonehand** — teaches Sprint; she and Mira make the first tray together |',
          '| Fernheim | Mistfall | **Ivar Deepwater** |', '| Cragland | Ironwall | **Torvald Deepfell** — gives you the seal of the four hammers |', '| Cinderheim | Ashmouth | **Sigrun Emberhand** |', '',
          'Before the walls, the four masters kept the mines; when the masked wardens came up the fjords they sealed the richest veins and were led away in chains (the cut-scenes *Before the walls*, *The mountain wakes*, *The first smelt*, *The four masters*).', '']
    wardens = [c for c in G['cast'] if c[1] == 'Castle wardens']; teachers = [c for c in G['cast'] if c[1] == 'Castle teachers']
    cast_desc = dict(((m.group(3), (m.group(5), m.group(6), m.group(7)))) for m in re.finditer(r"CH\('([^']*)','([^']*)','([^']*)','([^']*)',\[[^\]]*\],'([^']*)','([^']*)','([^']*)'", js_all(js)))
    L += ['### 9.8 The castle isles: wardens and teachers', '', '| Teacher | Where | Who | Teaches |', '|---|---|---|---|']
    for c in teachers:
        d = cast_desc.get(c[2], ('', '', '')); L.append('| **%s** | %s | %s | %s |' % (c[3], d[0], d[1], d[2]))
    L += ['', 'Wardens: ' + ', '.join('**%s**' % c[3] for c in wardens) + '.', '']
    # fairies, monarchs, familiars
    L += ['### 9.9 The fairies — the keepers of the stones', '', LC_lore('_lore-fairies.md'), '']
    for p in P:
        if '/fairies-' in p['file']:
            m = p['meta']; L += ['#### %s — %s' % (p['name'], REALM.get(m.get('realm', ''), '')), '', sec(p, 'Backstory'), '']
            if sec(p, 'Tale'): L += ['*Her tale:* ' + oneline(sec(p, 'Tale'))[:900], '']
    mon = [m for m in G['monarchs'] if m[0] in ('mere_queen', 'crystal_archon', 'phoenix_sovereign')]
    L += ['#### The fairy monarchs', '', 'Angelic and old; they remember the gods but never name them, and their trial lets one more familiar fly with you. ' + '; '.join('**%s, %s** (%s)' % (n, t, REALM[str(q)]) for a, q, n, t in mon) + '. Gildenmark has no monarch.', '']
    fam = re.search(r"FAMILIAR_PICK=\{([^}]*)\}", js_all(js))
    L += ['### 9.10 The familiars', '', 'One per realm, won in its familiar isle\'s dungeon; each learns five skills from its realm\'s fairies; at the end they go home with the spirits, into legend (the Tome tells of them). The four: **Thornback Stag** (grass — a great stag with vine antlers), **Tide Serpent** (water — a sea dragon that swims through the air), **Stone Colossus** (earth — a walking mountain of amber light), **Phoenix** (fire — the firebird reborn). Never called spirits.', '']
    # the forty
    mem = {}
    m = re.search(r'MEMORY:(\{.*?\}),\s*\n', js_all(js), re.S)
    if m:
        try: mem = json.loads(m.group(1))
        except Exception: mem = {}
    keepers = {}
    for p in P:
        if '/fairies-' in p['file']:
            for nm in re.findall(r'\b([A-Z][a-z]+)\b', ' '.join(p['sec'].get('Backstory', '').split())[:600]): keepers.setdefault(nm, p['name'])
    L += ['### 9.11 The forty spirits', '', LC_lore('_lore-spirits.md'), '', '**The great spirits** (one in each realm\'s boss dungeon; each gives the realm\'s soul gem): ' + '; '.join('**%s** — %s' % (n, w) for n, w in G['great']) + '.', '']
    for r in ('1', '2', '3', '4'):
        L += ['#### %s' % REALM[r], '', '| Spirit | Who | Their keeper | The memory they give when freed |', '|---|---|---|---|']
        for p in P:
            if '/spirits-' in p['file'] and p['meta'].get('realm') == r:
                nm = p['name']; L.append('| **%s** | %s — %s | %s | %s |' % (nm, p['meta'].get('who', ''), oneline(sec(p, 'Backstory')).replace('|', '/'), keepers.get(nm, ''), (mem.get(nm, '') or '').replace('|', '/')))
        L.append('')
    # mages
    L += ['### 9.12 The mage-tower masters (sixteen; all beaten → the Sovereign staff)', '']
    for p in P:
        if p['file'].endswith('mages.md'):
            L += ['#### %s' % p['name'], '', sec(p, 'Backstory'), '']
            if sec(p, 'After'): L += ['*After the fight:* ' + oneline(sec(p, 'After')), '']
    # guardians
    gd = [(c[1], c[3]) for c in G['cast'] if c[1] in ('Dungeon guardians', 'Tower guardians', 'Island guardians')]
    L += ['### 9.13 Guardians', '', '; '.join('%s: %s' % (k, ', '.join(n for kk, n in gd if kk == k)) for k in ('Dungeon guardians', 'Tower guardians', 'Island guardians')) + '. (Their painted names and forms: the Tome.)', '']
    return '\n'.join(L)

_JS = {}
def js_all(js): return '\n'.join(js.values())
def LC_lore(f):
    p = os.path.join(R, 'src', 'npcs', f)
    if not os.path.exists(p): return ''
    t = open(p, encoding='utf-8').read().split('\n', 1)[1].strip()
    return t

def part8():
    p = os.path.join(R, 'docs', 'lore', 'register.md'); body = open(p, encoding='utf-8').read() if os.path.exists(p) else ''
    jp = os.path.join(R, 'docs', 'lore', 'lore-report-source.json'); extra = ''
    if os.path.exists(jp):
        F = json.load(open(jp, encoding='utf-8'))['findings']; by = {}
        for f in F: by.setdefault(f['rule'], 0); by[f['rule']] += 1
        extra = '\n\n**The newest lore check** (`docs/lore/lore-report-source.md`): %d findings — %s.' % (len(F), ', '.join('%s %d' % kv for kv in sorted(by.items())) or 'none')
    return '## Part 8 · The inconsistency register\n\n' + body.strip() + extra + '\n'

def main():
    js = {}
    for f in sorted(glob.glob(os.path.join(R, 'src', 'js', '*.js'))): js[os.path.basename(f)] = open(f, encoding='utf-8', errors='ignore').read()
    G = LC.load_source()
    core = open(os.path.join(R, 'docs', 'lore', 'saga-core.md'), encoding='utf-8').read()
    core = core.replace('<!--PART6-->', part6(G, js))
    book = core.rstrip() + '\n\n---\n\n' + part8() + '\n---\n\n' + part9(G, js) + '\n'
    out = os.path.join(R, 'docs', 'saga-lore-book.md'); open(out, 'w', encoding='utf-8').write(book)
    print('book:', os.path.relpath(out, R), '%d lines, %d words' % (book.count('\n'), len(book.split())))

if __name__ == '__main__':
    main()
