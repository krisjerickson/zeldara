"""Deep play-test run 6 (Dec 27) — the checks for that night's fixes (src/js/27zzzzZZ1-pt1227.js and the files it names).
Run after node build.mjs:  python3 tests/test_pt1227.py"""
import os, sys, time
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from harness import game
res = []
def check(n, ok, info=''):
    res.append(bool(ok)); print(('  ✓ ' if ok else '  ✗ ') + n + (('  ' + str(info)[:240]) if info != '' else ''), flush=True)
WAY = "(q=>{ var ws=game.scene.getScene('World'), w=ws.wd.waystones.find(x=>x.region===q); ws.playerState.godMode=true; ws.player.x=w.x*TILE+16; ws.player.y=(w.y+2)*TILE+16; ws.player.cont.setPosition(ws.player.x,ws.player.y); return true; })"
def arrive(g, q, ms=16000):
    """the seconds from arriving to a painted screen; the welcome that opens on the way is left open, as a reader leaves it"""
    g.js('(' + WAY + ')(%d)' % q); g.wait(250); t = time.time(); ok = g.chunks(ms); return round(time.time() - t, 1), ok, g.js("({box:!!ZDLG.open, paused:game.scene.isPaused('World')})")
with game(new=True, painted=True, w=1280, h=720) as g:
    g.wait(4000)
    check('the module is on', g.js("typeof ZPT1227!=='undefined'&&ZPT1227.on"))
    for q in (3, 4):
        s, ok, st = arrive(g, q)
        check('realm %d is painted behind its welcome (L-v22, R-285)' % q, ok, {'s': s, **st})
        g.js("(()=>{ ZDLG._q=[]; for(var i=0;i<6&&ZDLG.open&&ZDLG.cur;i++)ZDLG.cur.close(); })()"); g.wait(1500)
    errs = [e for e in g.errs if 'favicon' not in e and 'GL Driver' not in e]
    check('no page errors', not errs, errs[:3])
print('%d passed, %d failed' % (sum(res), len(res) - sum(res)))
sys.exit(0 if all(res) else 1)
