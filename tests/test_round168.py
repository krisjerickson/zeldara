"""Round 168 — only the boss dungeon is needed for a realm's mount (no gate, the mount at once), the lessons and the Saga say so;
the harbour docks use the paintings facing each way.
    python3 tests/test_round168.py  (ZELDARA_ENGINE=4 for v4)"""
import sys, os, json; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import game
ok_all = []
def check(name, cond, info=''):
    ok_all.append(bool(cond)); print(('PASS ' if cond else 'FAIL ') + name + ('  ' + str(info) if info else ''))
with game(new=False, painted=True, w=1280, h=720, save=json.dumps({"rescued": [1], "unlockedSections": [1, 2], "gold": 10})) as g:
    g.wait(9000)
    r = g.js("""(()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState; ZSIG.on=true; ZJOUR.on=true; ps.completedQuests=[]; ps.bonusCleared=[]; ps.sig={};
      var out={}; [1,2,3,4].forEach(function(q){ var D=ws.wd.sites.find(function(s){ return s.id==='s'+q+'_dungeon'; }), G=_bossSiteGate(ps,D,ws.wd.sites); out[q]={open:!!(G&&G.open), mount:BOSS_REWARDS['s'+q+'_dungeon'].mount, only:Object.keys(BOSS_REWARDS['s'+q+'_dungeon']).join(',')}; });
      var T=ws.wd.sites.find(function(s){ return s.id==='s1_tower'; }), GT=_bossSiteGate(ps,T,ws.wd.sites); out.towerShut=!!(GT&&!GT.open);
      var L=ZLES.L.find(function(l){ return l[0]==='sites'; }); out.lesson=L[5]; var st=ZJOUR.steps(ws).find(function(s){ return s.id==='sig1_1'; }); out.step=st&&st.t; return out; })()""")
    check('each realm\'s boss dungeon is open with nothing done and its reward is the mount (the tower alone waits for the sigil)', all(r[k]['open'] and r[k]['mount'] for k in ('1', '2', '3', '4')) and r['towerShut'], {k: r[k] for k in ('1', '4', 'towerShut')})
    check('the first-site lesson says the dungeon is open and wins the mount at once (the old "three treasure sites" rule is gone)', 'wins the realm' in r['lesson'] and 'three treasure' not in r['lesson'], r['lesson'][:90])
    check('the Saga\'s quarter-1 step names the mount', r['step'] and 'alligator' in r['step'], r['step'])
    r = g.js("""(()=>{ var ws=game.scene.getScene('World'); ws._h163&&(ws._h163.t=-1e9); ZH163.place(ws); ZR167.docks(ws); var M=ws._r167d||{}; var keys=Object.keys(M).map(function(k){ var im=M[k].im; return im&&im.texture?im.texture.key:''; }); return {n:keys.length, n_:keys.filter(function(k){ return /dk3_long_n/.test(k); }).length, side:keys.filter(function(k){ return /dk3_long_side/.test(k); }).length, turned:keys.filter(function(k){ return /dk3_long_\\d|dk3_long$/.test(k.replace(/^zs_/,'').replace(/_\\d+n?$/,'')); }).length}; })()""")
    check('the harbour docks use the north and side paintings where they face that way', r['n'] > 0 and (r['n_'] + r['side']) > 0, r)
    r = g.js("""(()=>{ var F=ZLES.L.find(function(l){ return l[0]==='forges'; })[5], H=ZLES.L.find(function(l){ return l[0]==='hearth'; })[5]; return {nokey:ZF149.nokey, need:[_forgeNeeds('volcano_n'),_forgeNeeds('volcano_e'),_forgeNeeds('volcano_s'),_forgeNeeds('volcano_w')], keys3:(function(){ var ps={inventory:['volcano_key_n','volcano_key_e','volcano_key_s']}; return _hasAllVolcanoKeys(ps); })(), F:F, H:H}; })()""")
    check('no forge needs another forge\'s key; only Muspelheim\'s gate wants all four; the lessons say so (and name both roads to the Sovereign staff)', r['nokey'] and r['need'] == [None] * 4 and not r['keys3'] and 'any order' in r['F'] and 'each opening the next' not in r['F'] and 'sixteen mage-tower' in r['H'], {k: r[k] for k in ('need', 'keys3')})
    check('no page errors', not g.errs, g.errs[:3])
print('%d/%d' % (sum(ok_all), len(ok_all)))
