#!/usr/bin/env python3
"""The loading tips stay true (round 178, Kris: "whenever we update, we need to update the tips as well"). Run every round with the
round's own suite: it checks what can be read from the game itself; the tips skill (tools/tips/SKILL.md) covers the rest by reading."""
import os, sys, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import harness
ok = 0; bad = 0
def check(name, cond, info=''):
    global ok, bad
    if cond: ok += 1; print('  ✓ ' + name)
    else: bad += 1; print('  ✗ ' + name + '  ' + str(info)[:300])
with harness.game(new=None) as g:
    r = g.js("""(()=>{ var W=['no','one','two','three','four','five','six','seven','eight','nine','ten'], L=ZLOADS.TIPS, o={};
      o.n=L.length; o.same145=(typeof ZR145==='undefined')||ZR145.TIPS===L; o.r166=(typeof ZR166==='undefined')||ZR166.TIPS.length===0;
      o.slots=L.filter(function(t){ return /save slots/.test(t); }); o.want=W[ZSave.SLOTS]||String(ZSave.SLOTS);
      o.els=ZEL.LIST.slice(); o.elTip=L.filter(function(t){ return /elements/i.test(t); });
      o.tabs=(typeof ZPAUSE!=='undefined'&&ZPAUSE.TABS?ZPAUSE.TABS.map(function(x){ return x.n; }):[]); o.escTip=L.filter(function(t){ return /^Esc opens/.test(t); });
      o.long=L.filter(function(t){ return t.length>210; }); o.dup=L.filter(function(t,i){ return L.indexOf(t)!==i; });
      o.shown=ZLOADS.tip(); return o; })()""")
    check('one list of tips (%d) feeds every loading screen' % r['n'], r['n'] >= 20 and r['same145'] and r['r166'], r)
    check('the save-slot tip says %s (ZSave.SLOTS)' % r['want'], len(r['slots']) == 1 and (' ' + r['want'] + ' save slots') in r['slots'][0], r['slots'])
    check('the elements tip names every element (%s)' % ', '.join(r['els']), len(r['elTip']) == 1 and all(e in r['elTip'][0] for e in r['els']), r['elTip'])
    check('the Esc tip names no pause tab that is gone', len(r['escTip']) == 1 and 'Training' not in r['escTip'][0] and 'saving' not in r['escTip'][0], r['escTip'])
    check('no tip too long for the box, none twice', not r['long'] and not r['dup'], (r['long'], r['dup']))
    check('a loading screen shows one of them', bool(r['shown']), r['shown'])
    check('no page errors', not g.errs, g.errs[:3])
print('%d passed, %d failed' % (ok, bad)); sys.exit(1 if bad else 0)
