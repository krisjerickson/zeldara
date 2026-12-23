"""Dec 23 (Kris: "The doorway of the left edge of the relic hall needs to be removed"): no side doorway in the Relic Hall, and you walk out at the
bottom into the village, by its door.  python tests/test_relic_door.py [picture.png]"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import harness
bad = 0
def check(n, c, x=None):
    global bad; print('  ok  ' if c else '  FAIL', n, '' if c else x); bad += not c
with harness.game(painted=True) as g:
    g.wait(6000)
    r = g.js("(()=>{ var ws=game.scene.getScene('World'); var b=ws.buildings.find(b=>b._relic); if(!b)return null; ws.player.x=b.worldX+b.w*TILE/2; ws.player.y=b.worldY+(b.h+1)*TILE; ws.scene.sleep('World'); ws.scene.launch('Building',{building:b,worldScene:ws}); return [ws.player.x,ws.player.y]; })()")
    check('the Relic Hall stands in the village', r)
    for _ in range(30):
        g.wait(500)
        if g.js("(()=>{ var s=game.scene.getScene('Building'); return !!(s&&s.sys.isActive()&&s._imap); })()"): break
    g.wait(4000)
    d = g.js("(()=>{ var s=game.scene.getScene('Building'), m=s._imap; return {side:!!m.hallDoor, pic:(m.sprites||[]).some(p=>p.zid==='if_inner_door'), labels:ZHOME2.objects(s).map(o=>o.label), shut:INT_DOOR.map(x=>!!m.solid[(m.h-1)*m.w+x])}; })()")
    check('no side doorway: no picture, no "Back to the bedroom"', not d['side'] and not d['pic'] and not [l for l in d['labels'] if l and 'bedroom' in l], d)
    check('the bottom doorway is open', d['shut'] == [False, False], d)
    if len(sys.argv) > 1: g.shot(sys.argv[1])
    g.js("(()=>{ var s=game.scene.getScene('Building'); s.bx=7*TILE; s.by=(INT_H-2)*TILE; })()")
    for _ in range(12):
        g.key('ArrowDown', 900)
        if 'Building' not in g.active(): break
    g.wait(1500); a = g.active(); p = g.ws("[ws.player.x,ws.player.y]")
    check('walking down leaves for the village, by the hall', 'World' in a and 'Building' not in a and abs(p[0]-r[0]) < 100 and abs(p[1]-r[1]) < 130, [a, p, r])
    e = [x for x in g.errs if 'Failed to load' not in x]; check('no page errors', not e, e[:3])
sys.exit(1 if bad else 0)
