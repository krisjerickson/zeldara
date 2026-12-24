"""The cloud driver of the nightly visual tour (tests/vis/tour.py) — software drawing, 1280 x 720 and the phone at 844 x 390.
  python3 tests/vis/sweep.py [--max 180] [--phone 30] [--accept]   (after node build.mjs)
Writes tests/vis/out/<date>/ (shots, tour.json, contact sheets); baselines in tests/vis/baseline/ (kept out of git: large, per machine).
--accept makes this run the new baseline (the nightly does it only for views its reviewer passed)."""
import sys, os, json, datetime
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..')); sys.path.insert(0, HERE)
import harness, tour
def arg(k, d):
    return int(sys.argv[sys.argv.index(k) + 1]) if k in sys.argv else d
def main():
    day = datetime.date.today().isoformat(); out = os.path.join(HERE, 'out', day); base = os.path.join(HERE, 'baseline'); recs = []
    with harness.game(new=True, painted=True, w=1280, h=720) as g:
        g.wait(2500); g.js(tour.CLOSE)
        recs += tour.run(g.page, os.path.join(out, 'desktop'), os.path.join(base, 'desktop'), max_shots=arg('--max', 180))
        print('errors', g.errs[:8])
    n = arg('--phone', 30)
    if n:
        with harness.game(new=True, painted=True, w=844, h=390, query='?lean=1&touch=1') as g:
            g.wait(2500); g.js(tour.CLOSE)
            recs += tour.run(g.page, os.path.join(out, 'phone'), os.path.join(base, 'phone'), modes=('day',), max_shots=n, isles=False)
    flagged = [r for r in recs if r['flags']]; changed = [r for r in recs if (r.get('change') or 0) > 0.01]
    json.dump({'date': day, 'shots': len(recs), 'flagged': len(flagged), 'changed': len(changed)}, open(os.path.join(out, 'summary.json'), 'w'))
    print('%d shots · %d flagged · %d changed > 1 %%' % (len(recs), len(flagged), len(changed)))
    if '--accept' in sys.argv:
        tour.accept([r for r in recs if '/desktop/' in r['shot']], os.path.join(base, 'desktop')); tour.accept([r for r in recs if '/phone/' in r['shot']], os.path.join(base, 'phone'))
main()
