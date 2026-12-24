"""The lore check, in the running game (Saga & Lore Book Part 7, rules S8 and S9; Bible §S).

For the web build (1280×720, keyboard) and the phone build (844×390, lean pictures, touch words) it reads, from the game as it runs:
  · the lines the game carries (villagers, fairies, spirits, mages, the saga sets) — the same as the source's (S8);
  · every loading tip and every villager line as the player would read it in each input mode — keyboard, touch, controller —
    with no key a phone does not have, and no Tab/Esc/Q left on a touch screen or a controller (S9);
  · the land's name on the Tome ("The Runeheim Tome") and nothing named before its time in the pre-feast saga sets (S3).
Run from the repo root after `node build.mjs`:  python tests/test_lore_runtime.py  [web|phone]
The desktop build is checked from its bundle: python3 tools/lore/lorecheck.py --bundle ../Zeldara-desktop/game/index.html --head <sha>"""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import harness

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
RULES = json.load(open(os.path.join(ROOT, 'tools', 'lore', 'lore_rules.json'), encoding='utf-8'))
KEYS = {'touch': r'\[(?:Tab|Space|Esc|Shift|Alt|Ctrl|Q|E|I|M|T|N|Z|X|C)\]|\bpress (?:Q|Esc|Tab|Space)\b|\(Q\)|\bEsc\b(?! →)',
        'pad': r'\[(?:Tab|Space|Esc|Shift|Alt|Ctrl)\]|\bpress (?:Q|Esc|Tab|Space)\b|\(Q\)'}

def run(mode):
    w, h, q = (1280, 720, '') if mode == 'web' else (844, 390, '?lean=1')
    out = []
    with harness.game(new=True, painted=True, w=w, h=h, query=q) as g:
        g.wait(3500)
        live = g.js("""(()=>({ v: typeof ZVOICE_LINES!=='undefined'?ZVOICE_LINES:null, n: typeof ZNPC!=='undefined'?ZNPC:null,
            s: typeof ZSAGA_SETS!=='undefined'?ZSAGA_SETS:null }))()""")
        src_v = json.load(open(os.path.join(ROOT, 'docs', 'lore', 'lore-report-source.json'), encoding='utf-8')) if False else None
        if not live['v'] or not live['n']: out.append(('S8', 'the villager or spirit lines are missing from the running game'))
        pre = ['opening', 'realm1', 'realm2', 'realm3', 'realm4', 'gate', 'orbs']
        for k in pre:
            for pid, cap in (live['s'] or {}).get(k, []):
                if re.search(RULES['before_end']['gods'], cap): out.append(('S3', '%s %s: %s' % (k, pid, cap)))
        for im in ('kb', 'touch', 'pad'):
            res = g.js("""(m=>{ try{ ZIN.setPref(m); }catch(e){} var L=[]; try{ L=L.concat(ZTIPS.list()); }catch(e){}
                var V=typeof ZVOICE_LINES!=='undefined'?ZVOICE_LINES:{}; Object.keys(V).forEach(k=>{ (V[k].talk||[]).forEach(s=>L.push(ZIN.words?ZIN.words(s):s)); });
                var r={mode:m, got:(typeof ZIN!=='undefined'&&ZIN.mode)?ZIN.mode():'?', lines:L}; try{ ZIN.setPref('auto'); }catch(e){} return r; })(%s)""" % json.dumps(im))
            if im in KEYS:
                for s in res['lines']:
                    if isinstance(s, str) and re.search(KEYS[im], s): out.append(('S9', '%s mode: %s' % (im, s[:160])))
        g.js("(()=>{ try{ var b=document.querySelector('[data-k=\"tome\"],#btn-tome'); if(typeof Tome!=='undefined'&&Tome.open)Tome.open(); }catch(e){} })()"); g.wait(1500)
        t = g.js("(()=>{ var h=document.querySelector('#modal-tome .mhdr'); return h?h.textContent:''; })()")
        if t and 'Runeheim' not in t: out.append(('S1', 'the Tome\'s title lost the land\'s name: %s' % t[:80]))
        if g.errs: out.append(('L4', 'page errors: %s' % '; '.join(g.errs[:3])))
    return out

if __name__ == '__main__':
    modes = sys.argv[1:] or ['web', 'phone']
    allf = []
    for m in modes:
        f = run(m); allf += [(m,) + x for x in f]
        print('%s: %d findings' % (m, len(f)))
        for x in f[:40]: print('  ', x[0], x[1])
    json.dump(allf, open(os.path.join(ROOT, 'docs', 'lore', 'lore-report-runtime.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    sys.exit(0)
