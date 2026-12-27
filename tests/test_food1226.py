"""Dec 26 (Kris: "update from merchant to bakery for Benno") — Benno's building is the Bakery everywhere a player reads it,
and two small food fixes: the sandbox's "All food" gives real items; the pack's food and potion tiles drop their old keys.
Run after node build.mjs:  python3 tests/test_food1226.py"""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from harness import game
ROOT = os.path.join(HERE, '..'); res = []
def check(n, ok, info=''):
    res.append(bool(ok)); print(('  ✓ ' if ok else '  ✗ ') + n + (('  ' + str(info)[:240]) if info != '' else ''), flush=True)
src = lambda p: open(os.path.join(ROOT, 'src', 'js', p), encoding='utf-8').read()
check('the door prompt says "[Tab] Bakery"', "merchant:'[Tab] Bakery'" in src('11-scene-building.js'))
check('the Tome calls it "The Baker"', "merchant:'The Baker'" in src('26-tome.js'))
check('the character sheet calls it "The Bakery"', "'The Bakery'" in src('07s-char-sprites.js') and 'The Merchant (bakery' not in src('07s-char-sprites.js'))
check('the pack tiles no longer name the old keys O and P', "' [O]'" not in src('22c-inventory.js') and "' [P]'" not in src('22c-inventory.js'))
with game(new=True, painted=True, w=1280, h=720) as g:
    g.wait(3500)
    r = g.js("""(()=>{ var ws=game.scene.getScene('World'), out=[].slice.call(document.querySelectorAll('.wlbl.building')).map(e=>e.textContent).filter(t=>/Bakery|Merchant/.test(t)), b=ws.buildings.find(b=>b.type==='merchant');
        if(b&&b.name)out.push('name:'+b.name); return {labels:out, bak:!!b}; })()""")
    check('the bakery stands in the village', r['bak'], r)
    check('its sign in the world says "Bakery", nowhere "Merchant"', any('Bakery' in t for t in r['labels']) and not any('Merchant' in t for t in r['labels']), r['labels'])
    f = g.js("['bread','grilled_fish','roast_meat','feast_platter'].map(function(id){ return !!(ITEMS[id]&&ITEMS[id].heal>0); })")
    check("the sandbox's All food ids are real foods", all(f), f)
    errs = [e for e in g.errs if 'favicon' not in e and 'GL Driver' not in e]
    check('no page errors', not errs, errs[:3])
print('%d passed, %d failed' % (sum(res), len(res) - sum(res)))
sys.exit(0 if all(res) else 1)
