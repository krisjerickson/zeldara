"""Dec 25 — deep play-test run 4's fixes, redone on main (doc 161): R-231 (fjord harbors' words), R-232 (the dialogue hint follows
"Controls shown for"), L-v12 (no hidden darkness drawn under the light map), L-v13 (the light map at a quarter size).
Run: python tests/test_pt1225.py"""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import harness
ok = 0; bad = 0
def check(name, cond, info=''):
    global ok, bad
    if cond: ok += 1; print('  \u2713', name)
    else: bad += 1; print('  \u2717', name, info)
with harness.game(new=True, painted=True, w=1280, h=720) as g:
    g.wait(3000)
    r = g.js("""(()=>{ var o={}; o.on=typeof ZPT1225!=='undefined'&&ZPT1225.on; o.live=ZMINE.LIVE.slice();
      o.fj=[1,2,3,4].map(function(q){ return ZPT1225.fjordOf(ZMINE.R[q].castle); });
      var s={type:'harbor',castle:ZMINE.R[2].castle,section:2}; o.label=_siteLabel(s);
      o.word=ZS147.WORD.unique({castle:ZMINE.R[2].castle,section:2});
      var other=Object.keys(CASTLE_ISLANDS).filter(function(k){ return !ZPT1225.fjordOf(k); })[0]; o.otherLabel=other?_siteLabel({type:'harbor',castle:other,section:1}):'none';
      o.otherWord=other?ZS147.WORD.unique({castle:other,section:1}):'none';
      var keys={}; ['touch','kb','pad'].forEach(function(m){ ZIN.setPref(m); keys[m]=ZDLG_KEY(); }); ZIN.setPref('auto'); o.keys=keys; return o; })()""")
    check('ZY loads and is on', r['on'])
    check('all four fjords live', r['live'] == [1, 2, 3, 4], r['live'])
    check('each fjord castle key maps to its fjord', all(r['fj']), r['fj'])
    check('fjord harbor label names the fjord', r['label'] == 'Harbor \u2192 Mistfall Fjord', r['label'])
    check('fjord door words', r['word'] == 'a fjord: its mine and its Bergmaster', r['word'])
    check('a real castle isle keeps "(castle)"', r['otherLabel'] == 'none' or '(castle)' in r['otherLabel'], r['otherLabel'])
    check('a real castle isle keeps its words', r['otherWord'] == 'none' or 'castle isle' in r['otherWord'], r['otherWord'])
    check('hint follows Touch / Keyboard', r['keys']['touch'] == 'Tap' and r['keys']['kb'] == 'Space', r['keys'])
    check('hint follows Controller with no pad', r['keys']['pad'] not in ('Space', 'Tap', None), r['keys'])
    src = open(os.path.join(HERE, '..', 'src', 'js', '27zzw-fx156.js'), encoding='utf-8').read()
    dsrc = open(os.path.join(HERE, '..', 'src', 'js', '12-scene-dungeon.js'), encoding='utf-8').read()
    check('light map quarter size and darkness skip in source', 'S.mapQ=q' in src and '_dkSkip' in dsrc)
    check('no page errors', not g.errs, g.errs[:3])
print('%d passed, %d failed' % (ok, bad)); sys.exit(1 if bad else 0)
