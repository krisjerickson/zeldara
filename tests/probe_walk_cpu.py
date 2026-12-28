"""Dec 27 (Kris: "further reduce latency in the village for worst step to below 100 ms") — the village walk, read from the browser's own trace:
each step's PROCESSOR time beside its clock time, and what the longest pieces of work on the game's thread were. The clock time holds waits for
other programs (this test machine has two processors, shared by the drawing, the painters and the game); the processor time is the game's own work.
Run: python tests/probe_walk_cpu.py   (RT=<another checkout> compares two builds in the same hour). One browser at a time."""
import os, sys, json, tempfile
sys.path.insert(0, os.path.join(os.environ.get('RT', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')), 'tests'))
import harness
OUT = os.path.join(tempfile.mkdtemp(), 'trace.json')
CATS = ['devtools.timeline', 'v8', 'blink', 'disabled-by-default-devtools.timeline', 'toplevel']
with harness.game(new=True, painted=True, w=1280, h=720) as g:
    pg = g.page; g.wait(4000)
    g.js("(()=>{ game.renderer.render=function(){}; var gl=game.renderer.gl; gl.finish(); gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4)); })()"); g.wait(1500)
    g.js("(()=>{ try{ ZDLG._q=[]; if(ZDLG.cur)ZDLG.cur.close(); }catch(e){} })()")
    b = pg.context.browser; b.start_tracing(page=pg, path=OUT, screenshots=False, categories=CATS)
    for k, ms in (('ArrowRight', 2500), ('ArrowDown', 2500), ('ArrowLeft', 3000), ('ArrowUp', 3000)): pg.keyboard.down(k); pg.wait_for_timeout(ms); pg.keyboard.up(k)
    b.stop_tracing()
E = [e for e in json.load(open(OUT))['traceEvents']]
main = [(e['pid'], e['tid']) for e in E if e.get('name') == 'thread_name' and e['args']['name'] == 'CrRendererMain']
n = {}
for e in E:
    if e.get('ph') == 'X' and e['name'] == 'FireAnimationFrame': n[(e['pid'], e['tid'])] = n.get((e['pid'], e['tid']), 0) + 1
m = max((k for k in n if k in main), key=lambda k: n[k]); X = [e for e in E if e.get('ph') == 'X' and (e['pid'], e['tid']) == m]
def q(name, k):
    a = sorted(e.get(k, 0) / 1000 for e in X if e['name'] == name); return 'median %.1f, 95th %.1f, worst %.1f ms' % (a[len(a) // 2], a[int(len(a) * .95)], a[-1])
print('game step, processor time:', q('FireAnimationFrame', 'tdur')); print('game step, clock time:    ', q('FireAnimationFrame', 'dur'))
for t in sorted((e for e in X if e['name'] == 'RunTask'), key=lambda e: -e.get('tdur', 0))[:5]:
    inner = sorted((e for e in X if e['ts'] >= t['ts'] and e['ts'] + e['dur'] <= t['ts'] + t['dur'] and 'RunTask' not in e['name'] and e.get('tdur', 0) > 5000), key=lambda e: -e['tdur'])
    print('  longest work: %d ms processor, %d ms clock:' % (t.get('tdur', 0) / 1000, t['dur'] / 1000), ', '.join(dict.fromkeys(e['name'] for e in inner[:12])))
