"""Round 144 (Kris: "complete all of the lines for them without needing me to ratify them … we still need to get to the numbers of lines
discussed"): puts the lines written in tools/voices/lines/*.txt into each villager's section of src/villagers/*.md, then
tools/voices/build_voices.py --game makes src/js/21w-0-voice-lines.js for the game.

lines/*.txt format:
  @benno            a villager (key)
  #talk             a pool: talk | shop | bark | gossip | stage1 … stage5
  one line per line (blank lines and lines starting // are skipped)
  #append           (optional, right after @key) keep the villager's existing lines and add these to them

python tools/voices/add_lines.py && python tools/voices/build_voices.py --game"""
import os, re, glob
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
SRC = os.path.join(R, 'src', 'villagers')
HEAD = {'talk': 'Talk', 'shop': 'Shop', 'bark': 'Bark', 'gossip': 'Gossip'}
ORDER = ['talk', 'shop', 'bark', 'gossip', 'stage1', 'stage2', 'stage3', 'stage4', 'stage5']

def read_lines():
    out = {}
    for f in sorted(glob.glob(os.path.join(R, 'tools', 'voices', 'lines', '*.txt'))):
        k = pool = None
        for raw in open(f, encoding='utf-8'):
            t = raw.strip()
            if not t or t.startswith('//'): continue
            if t.startswith('@'): k = t[1:].strip(); out.setdefault(k, {'append': False, 'pools': {}}); pool = None; continue
            if t == '#append': out[k]['append'] = True; continue
            if t.startswith('#'): pool = t[1:].strip().lower(); continue
            out[k]['pools'].setdefault(pool, []).append(t)
    return out

def head(p): return '## ' + (HEAD.get(p) or ('Stage ' + p[5:]))

def main():
    L = read_lines()
    for f in glob.glob(os.path.join(SRC, '*.md')):
        txt = open(f, encoding='utf-8').read()
        parts = re.split(r'(?m)^(?=# )', txt)
        changed = False
        for i, part in enumerate(parts):
            m = re.search(r'(?m)^key:\s*(\w+)', part)
            if not m or m.group(1) not in L: continue
            k = m.group(1); W = L[k]
            # split the villager's block into its sections
            secs = re.split(r'(?m)^(?=## )', part)
            keep, have = [], {}
            for s in secs:
                h = re.match(r'## (.*)', s)
                name = h.group(1).strip().lower() if h else ''
                key = {'talk': 'talk', 'shop': 'shop', 'bark': 'bark', 'gossip': 'gossip'}.get(name) or ('stage' + name[6:] if name.startswith('stage ') else None)
                if key:
                    have[key] = [x[2:].strip() for x in s.split('\n') if x.startswith('- ')]
                else: keep.append(s.rstrip('\n') + '\n')
            pools = {}
            for p in ORDER:
                old = have.get(p, []) if W['append'] else []
                new = W['pools'].get(p, [])
                seen = set(); allp = []
                for t in old + new:
                    n = re.sub(r'\W+', ' ', t.lower()).strip()
                    if n in seen: continue
                    seen.add(n); allp.append(t)
                if allp: pools[p] = allp
            body = ''.join(keep).rstrip('\n') + '\n'
            for p in ORDER:
                if p in pools: body += '\n' + head(p) + '\n' + '\n'.join('- ' + t for t in pools[p]) + '\n'
            parts[i] = body + '\n'; changed = True
        if changed: open(f, 'w', encoding='utf-8').write(''.join(parts).rstrip('\n') + '\n')
    print('lines for', len(L), 'villagers:', ', '.join('%s %d' % (k, sum(len(v) for v in W['pools'].values())) for k, W in L.items()))

if __name__ == '__main__':
    main()
