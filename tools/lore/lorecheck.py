#!/usr/bin/env python3
"""The lore check — every line the game can say, against the Saga & Lore Book (docs/saga-lore-book.md).

Runs with the plain Python 3 standard library (the cloud workspace, Kris's PC, the desktop build's machine):

  python3 tools/lore/lorecheck.py                         the source: src/js, src/npcs, src/villagers   (web, phone and desktop share it)
  python3 tools/lore/lorecheck.py --bundle dist/play/index.html          a built game (the web build)
  python3 tools/lore/lorecheck.py --bundle ../Zeldara-desktop/game/index.html --head <sha>   the desktop build (and is it current?)
  options: --out docs/lore/lore-report.md (default)  --json docs/lore/lore-report.json  --quiet

What it checks (the rule ids are the book's Part 7 and the Bible's §S):
  S1 stale names            old hero, realm, forge, boss and site names; "thirty-six winters"; "an Cinderheim"
  S2 removed things         the sky ports, the old general shop
  S3 before the end         no god named or titled, no secret, no Pip or Wren before the feast hall
  S4 the timeline           0 gate shuts / Ash Night · 3 Stone-Fall · 6 Black Tide · 9 Gildenmark falls quiet · 12 the storm · 28 now:
                            "N years ago … M years later the gate shut", the Black Tide's winter, ages against what a backstory says,
                            deaths told two ways, "twenty-eight winters" for a spirit who died later
  S5 who is who             "X is one of the forty spirits (realm trade …)" against the forty; a family tie told two ways
  S6 one name, one person   the same name for two different people (spirits, Binders, villagers, Ravens, fairies, mages, wardens …)
  S7 US English             colour, harbour, grey, mould …
  S8 builds agree           a bundle's lines are the source's lines; the desktop build's web commit is the newest
Each finding has a stable id (L-xxxxxx) so the Lab and the nightly play-test can follow it from night to night."""
import argparse, glob, hashlib, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
RULES = json.load(open(os.path.join(HERE, 'lore_rules.json'), encoding='utf-8'))
ORD = {w: i for i, w in enumerate('zeroth first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth thirteenth fourteenth fifteenth sixteenth'.split())}
NUM = {w: i for i, w in enumerate('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split())}
for t, v in (('thirty', 30), ('forty', 40), ('fifty', 50), ('sixty', 60), ('seventy', 70), ('eighty', 80), ('ninety', 90)):
    NUM[t] = v
for w, v in list(NUM.items()):
    if v in (20, 30, 40, 50, 60, 70, 80, 90):
        for u, n in list(NUM.items()):
            if 1 <= n <= 9: NUM[w + '-' + u] = v + n
NUMRX = r'(\d+|' + '|'.join(sorted((re.escape(k) for k in NUM), key=len, reverse=True)) + r')'
def num(s):
    s = s.lower()
    return int(s) if s.isdigit() else NUM.get(s)
ART = re.compile(r'^(07zt|07zs-|07zst|07zv|07zz-boss|07zz-brand|07zh-|07zx|79|lab)')     # painter prompts and Lab files: never shown in the game
REALM = RULES['canon']['realms']; RNAME = {v: int(k) for k, v in REALM.items()}

findings = []
def add(rule, sev, where, text, why, fix=''):
    fid = 'L-' + hashlib.md5((rule + '|' + where + '|' + text[:160]).encode()).hexdigest()[:6]
    if any(f['id'] == fid for f in findings): return
    findings.append({'id': fid, 'rule': rule, 'sev': sev, 'where': where, 'text': text.strip()[:300], 'why': why, 'fix': fix})

# ── reading the game ────────────────────────────────────────────────────────────────────────────────────────────
def js_strings(src):
    src = re.sub(r'/\*.*?\*/', ' ', src, flags=re.S)
    out = []
    for line in src.split('\n'):
        if line.strip().startswith('//'): continue
        line = re.sub(r'(?<![:\'"\\])//(?![^\'"]*[\'"][^\'"]*$).*$', '', line) if '//' in line and 'http' not in line else line
        for m in re.finditer(r"'((?:[^'\\\n]|\\.){6,})'|\"((?:[^\"\\\n]|\\.){6,})\"|`([^`]{6,})`", line):
            t = m.group(1) or m.group(2) or m.group(3)
            if re.search(r'[A-Za-z]{3,} [A-Za-z]{2,}', t) and not re.search(r'[{};]\s*(?:var|function|return)\b', t):
                out.append(t.replace("\\'", "'").replace('\\"', '"'))
    return out

def grab_obj(text, name):
    """the JSON-like object after `var NAME=` (generated files are JSON)"""
    m = re.search(r'\bvar ' + re.escape(name) + r'\s*=\s*', text)
    if not m: return None
    i = m.end(); depth = 0; ins = None; j = i
    while j < len(text):
        c = text[j]
        if ins:
            if c == '\\': j += 2; continue
            if c == ins: ins = None
        elif c in '"\'`': ins = c
        elif c in '{[': depth += 1
        elif c in '}]':
            depth -= 1
            if depth == 0: break
        j += 1
    try: return json.loads(text[i:j + 1])
    except Exception: pass
    try:      # a minified build: keys without quotes, double-quoted strings — let node read the literal
        import subprocess
        r = subprocess.run(['node', '-e', 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{process.stdout.write(JSON.stringify(eval("("+s+")")))})'], input=text[i:j + 1], capture_output=True, text=True, timeout=60)
        return json.loads(r.stdout) if r.returncode == 0 else None
    except Exception: return None

def parse_md(f):
    out, cur, sec = [], None, None
    for line in open(f, encoding='utf-8'):
        line = line.rstrip('\n')
        if line.startswith('# '):
            cur = {'name': line[2:].strip(), 'file': os.path.relpath(f, ROOT).replace('\\', '/'), 'meta': {}, 'sec': {}}; out.append(cur); sec = None; continue
        if cur is None: continue
        if line.startswith('## '): sec = line[3:].strip(); cur['sec'][sec] = []; continue
        m = re.match(r'^([a-z_]+): (.*)$', line)
        if sec is None and m: cur['meta'][m.group(1)] = m.group(2); continue
        if sec is not None: cur['sec'][sec].append(line)
    for c in out:
        for k, v in c['sec'].items(): c['sec'][k] = '\n'.join(v).strip()
    return out

def load_source():
    G = {'strings': [], 'people': [], 'voice': None, 'npc': None, 'sets': None, 'spirit40': [], 'binders': [], 'monarchs': [], 'cast': [], 'great': [], 'tips': []}
    alljs = {}
    for f in sorted(glob.glob(os.path.join(ROOT, 'src', 'js', '*.js'))):
        b = os.path.basename(f); t = open(f, encoding='utf-8', errors='ignore').read(); alljs[b] = t
        if not ART.match(b) and b not in ('21w-0-voice-lines.js', '21w4-0-npc-lines.js'):
            G['strings'] += [(b, s) for s in js_strings(t)]
    G['_js'] = '\n'.join(alljs.values())
    for f in sorted(glob.glob(os.path.join(ROOT, 'src', 'npcs', '*.md')) + glob.glob(os.path.join(ROOT, 'src', 'villagers', '*.md'))):
        if not os.path.basename(f).startswith('_'): G['people'] += parse_md(f)
    G['voice'] = grab_obj(alljs.get('21w-0-voice-lines.js', ''), 'ZVOICE_LINES'); G['npc'] = grab_obj(alljs.get('21w4-0-npc-lines.js', ''), 'ZNPC')
    registries(G, G['_js'])
    return G

def saga_sets(js):
    """the saga cut-scene captions: ZSAGA_SETS and every set added to it later, the same way for the source and a built (minified) game"""
    S = grab_obj(js, 'ZSAGA_SETS') or {}
    for mm in re.finditer(r'\bZSAGA_SETS\.(\w+)\s*=\s*(?=\[)', js):
        v = grab_obj(js[mm.start():].replace('ZSAGA_SETS.' + mm.group(1), 'var ZSAGA_X', 1), 'ZSAGA_X')
        if isinstance(v, list): S[mm.group(1)] = v
    out = {k: [[str(x[0]), str(x[1])] for x in v if isinstance(x, list) and len(x) >= 2 and str(x[0]).startswith('pn_')] for k, v in S.items() if isinstance(v, list)}
    return {k: v for k, v in out.items() if v}

def load_bundle(path):
    html = open(path, encoding='utf-8', errors='ignore').read()
    G = {'strings': [], 'people': [], 'voice': grab_obj(html, 'ZVOICE_LINES'), 'npc': grab_obj(html, 'ZNPC'), '_js': html}
    registries(G, html)
    return G

def registries(G, js):
    m = re.search(r'var ZSPIRIT40=(\[\[.*?\]\]);', js)
    G['spirit40'] = json.loads(m.group(1)) if m else []
    m = re.search(r"BINDER_NAMES:\[([^\]]+)\]", js); G['binders'] = re.findall(r"'([^']+)'", m.group(1)) if m else []
    G['monarchs'] = [(a, int(q), n, t) for a, q, n, t in re.findall(r"\['(\w+)',(\d),'([^']+)','([^']+)'", js) if a.endswith(('queen', 'seraph', 'warden', 'archon', 'oracle', 'sovereign', 'matriarch'))]
    G['cast'] = re.findall(r"CH\('([^']*)','([^']*)','([^']*)','([^']*)'", js)
    G['great'] = re.findall(r"\{n:'([^']+)',was:'([^']+)'\}", js)
    G['sets'] = saga_sets(js)

# ── the lines, with when they can be heard ──────────────────────────────────────────────────────────────────────
def lines(G):
    """(where, line, before_end?) for every registry line; md people carry their sections"""
    out = []
    v = G['voice'] or {}
    for k, o in v.items():
        after_only = k in ('odin', 'freya', 'pip', 'wren')
        for pool in ('talk', 'shop', 'bark', 'gossip'):
            for s in o.get(pool, []) or []: out.append(('villager %s · %s' % (o.get('who', k), pool), s, not after_only))
        for st, L in (o.get('stage') or {}).items():
            for s in L: out.append(('villager %s · stage %s' % (o.get('who', k), st), s, (not after_only) and st != '5'))
    for k, o in (G['npc'] or {}).items():
        for pool, L in (o.get('lines') or {}).items():
            for s in L: out.append(('%s %s · %s' % (o.get('group', ''), o.get('who', k), pool), s, pool != 'stage5'))
    for k, L in (G.get('sets') or {}).items():
        pre = k in ('opening', 'realm1', 'realm2', 'realm3', 'realm4', 'gate', 'orbs')
        for pid, cap in L: out.append(('cut-scene %s · %s' % (k, pid), cap, pre))
    return out

# ── the checks ──────────────────────────────────────────────────────────────────────────────────────────────────
def check_text(G):
    L = lines(G)
    pool = [(w, s) for w, s, _ in L] + [('src/js/' + b, s) for b, s in G['strings']]
    for p in G['people']:
        for sec, txt in p['sec'].items():
            if sec in ('Backstory', 'In the Saga', 'Ties'):
                for para in txt.split('\n'):
                    if para.strip(): pool.append(('%s · %s · %s' % (p['file'], p['name'], sec), para))
    for w, s in pool:
        for r in RULES['stale']:
            if re.search(r['rx'], s): add('S1', r['sev'], w, s, r['why'], r['fix'])
        dead = w.startswith('src/js/') and w[7:] in RULES.get('dead_code', {}).get('files', [])
        for r in RULES['removed']:
            if not dead and re.search(r['rx'], s, re.I): add('S2', r['sev'], w, s, r['why'], r['fix'])
        if re.search(RULES['spelling']['rx'], s, re.I) and not re.search(r'\bGrey[a-z]*[A-Z]|\bGrey(?:hollow|snow|horn|mane|stone)', s):
            for m in re.finditer(RULES['spelling']['rx'], s, re.I):
                if m.group(0)[0].isupper() and m.group(0).lower().startswith('grey'): continue
                add('S7', 'S3', w, s, 'US English (M7): "%s"' % m.group(0), 'US spelling'); break
    BE = RULES['before_end']
    for w, s, pre in L:
        if not pre: continue
        if re.search(BE['gods'], s): add('S3', 'S2', w, s, 'a god named or titled before the feast hall (Kris, Dec 24: no names, no titles)', 'the one on the high seat / the one who brought the spring …')
        if re.search(BE['secrets'], s, re.I): add('S3', 'S1', w, s, 'a secret told before the feast hall', 'keep it for the feast hall')
        if re.search(BE['after_only_people'], s): add('S3', 'S2', w, s, 'Pip and Wren are born after the end (round 87, Kris Dec 24)', 'leave them out before the end')
    for p in G['people']:
        if p['file'].startswith('src/villagers/') and p['name'] in ('Pip', 'Wren', 'Odin', 'Freya'): continue
        for sec in ('In the Saga', 'Ties', 'Backstory'):
            txt = p['sec'].get(sec, '')
            for para in txt.split('\n'):
                if re.search(BE['gods'], para) and re.search(r'"[^"]*\b(?:Odin|Freya|Allfather)\b[^"]*"', para):
                    add('S3', 'S2', '%s · %s · %s' % (p['file'], p['name'], sec), para, 'a quoted line names a god before the feast hall', 'match the spirit\'s own line')

def check_timeline(G):
    C = RULES['canon']['years']; NOW = C['now']
    deaths = {}
    for p in G['people']:
        bs = p['sec'].get('Backstory', ''); flat = ' '.join(bs.split()); where = '%s · %s' % (p['file'], p['name'])
        m1 = re.search(NUMRX + r' years ago', flat, re.I); m2 = re.search(NUMRX + r' years (?:later|after he arrived),? (?:the gate shut|the realms closed)', flat, re.I)
        if m1 and m2 and num(m1.group(1)) is not None and num(m2.group(1)) is not None and num(m1.group(1)) - num(m2.group(1)) != NOW:
            n1, n2 = num(m1.group(1)), num(m2.group(1))
            add('S4', 'S2', where, m2.group(0), 'came %d years ago and the gate shut %d years later = %d years ago, not %d' % (n1, n2, n1 - n2, NOW), '"%s years later the gate shut"' % (n1 - NOW))
        for m in re.finditer(r'(?:in the|the) (\w+) winter,? the Black Tide|Black Tide[^.]{0,40}?in the (\w+) winter|(\w+) years later [^.]{0,80}?the Black Tide', flat, re.I):
            w = (m.group(1) or m.group(2) or m.group(3) or '').lower(); n = ORD.get(w, num(w))
            if n is not None and n != C['black_tide']: add('S4', 'S2', where, m.group(0), 'the Black Tide came in year %d, not %d' % (C['black_tide'], n), 'the sixth winter / six years later')
        age = num(p['meta'].get('age', '').split()[0]) if p['meta'].get('age', '').split() and p['meta'].get('age', '').split()[0].isdigit() else None
        exp = None
        m = re.search(r'was ' + NUMRX + r' (?:on|when) the (?:Ash Night|gate shut|night the sky went red)|' + NUMRX + r' when the (?:Ash Night|gate shut) came|When \w+ was ' + NUMRX + r' the gate shut|turned ' + NUMRX + r'[^.]{0,40}night the sky went red', flat, re.I)
        if m:
            g = next(x for x in m.groups() if x); exp = num(g) + NOW if num(g) is not None else None
        if re.search(r'born [^.]{0,60}weeks? before the gate shut', flat): exp = NOW
        m = re.search(r'When \w+ was ' + NUMRX + r', [^.]{0,80}\. A year later the Ash Night', flat)
        if m and num(m.group(1)) is not None: exp = num(m.group(1)) + 1 + NOW
        if age is not None and exp is not None and abs(age - exp) > 1:
            add('S4', 'S3', where, 'age: %d' % age, 'the backstory makes them %d now (28 years since the gate shut)' % exp, 'age: %d' % exp)
        for m in re.finditer(r'(?:([A-Z][a-z]+) died|died) in the (\w+) (?:winter|year) of the (?:Long )?Quiet', flat):
            who = m.group(1) or p['name'].split(',')[0].split()[0]; n = ORD.get(m.group(2).lower())
            if n is not None: deaths.setdefault(who, []).append((n, where, m.group(0)))
        for m in re.finditer(r'In the (\w+) winter of the (?:Long )?Quiet, ([A-Z][a-z]+) died', flat):
            n = ORD.get(m.group(1).lower())
            if n is not None: deaths.setdefault(m.group(2), []).append((n, where, m.group(0)))
        m = re.search(r'left the year the sky went quiet; she\s+followed them[^,]*, (\w+) winters later', flat)
        if m and num(m.group(1)) is not None: deaths.setdefault(p['name'].split(',')[0], []).append((num(m.group(1)), where, m.group(0)))
        for m in re.finditer(r'in the (\w+) (?:winter|year) of the quiet and', flat):
            n = ORD.get(m.group(1).lower()); who = p['name'].split(',')[0].split()[0]
            if n is not None: deaths.setdefault(who, []).append((n, where, m.group(0)))
        if 'spirits-' in p['file'] or 'fairies-' in p['file']:
            r = int(p['meta'].get('realm', '0') or 0); fell = RULES['canon']['realm_fell_year'].get(str(r))
            if r in (2, 3) and re.search(r'twenty-eight winters', flat):
                add('S4', 'S3', where, re.search(r'[^.]*twenty-eight winters[^.]*', flat).group(0), '%s fell in year %d: a spirit who died then has been bound %d winters, not 28 (28 is right only for what began the night the gate shut)' % (REALM[str(r)], fell, NOW - fell), '"%s winters" (or "since the stones went dark")' % ['', '', 'twenty-two', 'twenty-five'][r])
    for who, L in deaths.items():
        ys = sorted(set(n for n, _, _ in L))
        if len(ys) > 1: add('S4', 'S2', ' / '.join(w for _, w, _ in L), ' · '.join(t for _, _, t in L), '%s dies in two different years (%s)' % (who, ', '.join(map(str, ys))), 'pick one and match the other')

def check_people(G):
    S40 = {r[1]: r for r in G['spirit40']}
    md = {p['name'].split(',')[0].split(' of ')[0]: p for p in G['people'] if '/spirits-' in p['file']}
    for p in G['people']:
        where = '%s · %s' % (p['file'], p['name'])
        txt = ' '.join(' '.join(p['sec'].get(s, '').split()) for s in ('Backstory', 'In the Saga', 'Ties'))
        refs = re.findall(r'\b([A-Z][a-z]+) (?:is|are both|is also) (?:one of|among) the forty (?:bound )?spirits(?:, bound in (\w+))?(?: \((?:an? )?(\w+) ([a-z][\w-]*))?', txt)
        refs += [(n, '', r, t) for n, r, t in re.findall(r'\b([A-Z][a-z]+) \((?:an? )?(Gildenmark|Fernheim|Cragland|Cinderheim) (spirit|[a-z][\w-]*)\b', txt)]
        for name, bound_in, realm, trade in refs:
            if name in ('Her', 'His', 'Their', 'The'): continue
            if name not in S40 and name not in md:
                add('S5', 'S2', where, name, '"%s" is named as one of the forty, but no spirit has that name' % name, 'use one of the forty'); continue
            s = md.get(name); r40 = S40.get(name)
            rr = (realm if realm in RNAME else bound_in) or ''
            sr = int(s['meta'].get('realm', 0)) if s else (r40[3] if r40 else 0)
            if rr in RNAME and RNAME[rr] != sr: add('S5', 'S2', where, '%s (%s)' % (name, rr), '%s is a %s spirit, not %s' % (name, REALM.get(str(sr), '?'), rr), REALM.get(str(sr), ''))
            if trade and trade != 'spirit' and s:
                kind = (s['meta'].get('kind', '') + ' ' + s['meta'].get('who', '') + ' ' + (r40[2] if r40 else '')).lower()
                if trade.lower() not in kind and not (trade == 'child' and re.search(r'child|boy|girl|little', kind)):
                    add('S5', 'S2', where, '%s (%s %s)' % (name, rr, trade), '%s is %s, not a %s' % (name, s['meta'].get('kind', '?'), trade), s['meta'].get('kind', ''))
    # family ties told two ways: "her husband X" here, "husband to Y" there
    for p in G['people']:
        bs = ' '.join(p['sec'].get('Backstory', '').split())
        for rel, name in re.findall(r'\b(?:her|his) (husband|wife) ([A-Z][a-z]+)', bs):
            s = md.get(name)
            if not s: continue
            sb = ' '.join(s['sec'].get('Backstory', '').split())
            m = re.search(r'(?:husband to|married to|wife of|husband of) ([A-Z][a-z]+)', sb)
            me = p['name'].split()[0] if p['name'].split()[0] not in ('Old', 'Elder', 'Master', 'Sister', 'Captain', 'Watchman', 'Harbormaster', 'Ranger', 'Tumbler', 'Sergeant') else p['name'].split()[1]
            if m and m.group(1) != me and me not in sb:
                add('S5', 'S2', '%s · %s / %s' % (p['file'], p['name'], s['file']), '%s: "%s %s" — %s: "%s"' % (p['name'], rel, name, name, m.group(0)), 'a family tie told two ways', 'make the two agree')

def check_names(G):
    roles = {}
    def put(name, role):
        n = name.split(',')[0].strip(); n = re.sub(r'^(?:Old|Elder|Master|Sister|Captain|Watchman|Harbormaster|Ranger|Tumbler|Sergeant|Swift|Wild|Seer|Healer|Lady|Sir|High Priest|Forge-Thane|Roc Lord|Baron|Chronomancer|Stonefist|Blade-dancer|Petal-dancer|Wraithwalker|Starfall Magus|Shade Mistress) ', '', n)
        n = n.split(' the ')[0].split(' of ')[0].strip().split()[0] if n else n
        if n and n[0].isupper() and len(n) > 2: roles.setdefault(n, set()).add(role)
    for r in G['spirit40']: put(r[1], 'spirit (%s %s)' % (REALM[str(r[3])], r[2]))
    for b in G['binders']: put(b, 'Binder')
    for a, q, n, t in G['monarchs']: put(n, 'fairy monarch design (%s)' % t)
    for cat, sub, cid, name in G['cast']:
        if sub in ('Village shops', 'Village folk', 'Craftsmen', 'Harbor islands', 'Gods'): put(name, 'villager')
        elif sub in ('Castle teachers', 'Castle wardens', 'Forge-masters'): put(name, sub)
    for n, was in G['great']: put(n, 'great spirit (%s)' % was)
    for p in G['people']:
        kind = 'villager' if 'villagers/' in p['file'] else ('fairy' if 'fairies-' in p['file'] else ('mage-tower master' if 'mages' in p['file'] else 'spirit'))
        put(p['name'], kind)
        if p['name'] == 'Master Oswin':
            m = re.search(r'The Ravens: ([^—]+)', p['sec'].get('Ties', ''))
            if m:
                for rv in re.findall(r'([A-Z][a-z]+) \(', m.group(1)): put(rv, 'one of the Ravens')
    m = re.search(r"WARDEN:'(\w+)", G['_js']); m and put(m.group(1), 'the gate-keeper of Muspelheim')
    for n in re.findall(r"NAME\s*:\s*'([A-Z][a-z]+ ?[A-Z]?[a-z]*)'", G['_js'])[:0]: put(n, 'named figure')
    same = set(a for a, b in RULES['same_person']) | set(b for a, b in RULES['same_person'])
    for n, R in sorted(roles.items()):
        kinds = set(re.sub(r' \(.*', '', r) for r in R)
        if len(R) > 1 and not (n in same and len(kinds) <= 2) and not kinds <= {'spirit'}:
            add('S6', 'S3', 'names', '%s: %s' % (n, '; '.join(sorted(R))), 'one name for more than one person', 'rename one of them')

def check_bundle(G, src, path, head):
    a, b = (G['voice'] or {}), (src['voice'] or {})
    h = lambda o: hashlib.md5(json.dumps(o, sort_keys=True).encode()).hexdigest()[:10]
    if h(a) != h(b): add('S8', 'S2', path, 'villager lines differ from the source', 'the build carries other lines than src/ (rebuild, or sync the desktop build)', 'node build.mjs / npm run sync')
    if h(G['npc'] or {}) != h(src['npc'] or {}): add('S8', 'S2', path, 'fairy, spirit and mage lines differ from the source', 'the build carries other lines than src/', 'rebuild / sync')
    if (G.get('sets') or {}) != (src.get('sets') or {}): add('S8', 'S2', path, 'cut-scene captions differ from the source', 'the build carries other captions', 'rebuild / sync')
    vf = os.path.join(os.path.dirname(path), 'VERSION.json')
    if head and os.path.exists(vf):
        v = json.load(open(vf)); w = str(v.get('web', ''))
        if w and not (head.startswith(w) or w.startswith(head)): add('S8', 'S2', vf, 'desktop build holds web %s, the game is at %s' % (w, head), 'the desktop build is behind the web game', 'npm run sync in Zeldara-desktop (or the nightly Actions build)')

def report(out_md, out_json, title, quiet):
    order = {'S1': 0, 'S2': 1, 'S3': 2, 'S4': 3}
    findings.sort(key=lambda f: (order.get(f['sev'], 9), f['rule'], f['where']))
    os.makedirs(os.path.dirname(out_md), exist_ok=True)
    by = {}
    for f in findings: by.setdefault(f['rule'], []).append(f)
    names = {'S1': 'Stale names', 'S2': 'Removed things', 'S3': 'Before the end', 'S4': 'The timeline', 'S5': 'Who is who', 'S6': 'One name, one person', 'S7': 'US English', 'S8': 'Builds agree'}
    L = ['# Lore check — %s' % title, '', '%d findings (%s). Rules: tools/lore/lore_rules.json; the book: docs/saga-lore-book.md.' % (len(findings), ', '.join('%s %d' % (k, len(v)) for k, v in sorted(by.items()))), '']
    for k in sorted(by):
        L += ['## %s %s (%d)' % (k, names.get(k, ''), len(by[k])), '', '| id | sev | where | line | why | fix |', '|---|---|---|---|---|---|']
        for f in by[k]: L.append('| %s | %s | %s | %s | %s | %s |' % (f['id'], f['sev'], f['where'].replace('|', '/'), f['text'].replace('|', '/').replace('\n', ' ')[:220], f['why'].replace('|', '/'), f['fix'].replace('|', '/')))
        L.append('')
    open(out_md, 'w', encoding='utf-8').write('\n'.join(L))
    json.dump({'title': title, 'findings': findings}, open(out_json, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    if not quiet:
        print('lore check (%s): %d findings — %s' % (title, len(findings), ', '.join('%s %d' % (k, len(v)) for k, v in sorted(by.items()))))
        print('report:', os.path.relpath(out_md, ROOT))

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--bundle'); ap.add_argument('--head', default=''); ap.add_argument('--out'); ap.add_argument('--json'); ap.add_argument('--quiet', action='store_true')
    a = ap.parse_args()
    src = load_source()
    if a.bundle:
        G = load_bundle(a.bundle); check_bundle(G, src, a.bundle, a.head); title = 'bundle ' + a.bundle
        G['people'] = src['people']; G['strings'] = []
        check_text(G)
        tag = 'desktop' if 'desktop' in a.bundle.lower() else 'web-build'
    else:
        G = src; title = 'source (web, phone and desktop share it)'; tag = 'source'
        check_text(G); check_timeline(G); check_people(G); check_names(G)
    out = a.out or os.path.join(ROOT, 'docs', 'lore', 'lore-report-%s.md' % tag)
    report(out, a.json or out[:-3] + '.json', title, a.quiet)

if __name__ == '__main__':
    main()
