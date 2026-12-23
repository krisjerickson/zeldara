"""Dec 23: an echo started from the gear card puts the village to sleep (no village signs over the arena), from the Green and from the crypt's room,
with each choice of gear, and brings you back with your pack as it was.  python tests/test_echo_flow.py [picture.png]"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import harness
bad = 0
def check(n, c, x=None):
    global bad; print('  ok  ' if c else '  FAIL', n, '' if c else x); bad += not c
ST = "['World','Dungeon','CryptRoom'].map(k=>{ var s=game.scene.getScene(k); return s?k+':'+s.sys.settings.status+':'+s.sys.settings.visible:k; })"
CALM = "(()=>{ var d=document.getElementById('zcut'); if(d)d.click(); return !_PAUSE.active; })()"
def calm(g):
    for _ in range(40):
        if g.js(CALM): return True
        g.key('Space', 60); g.wait(400)
    return False
with harness.game(painted=True, real=True) as g:
    g.js("(()=>{ ['ZCUT','ZLES','ZWALK','ZOSW'].forEach(k=>{ if(window[k])window[k].on=false; }); })()"); g.wait(5000); calm(g)
    g.js("(()=>{ var ps=game.scene.getScene('World').playerState; ps.bossSites={s1_tower:'Old Grum'}; })()")
    for where, pick in (('the Green', 'cur'), ('the crypt', 'cur'), ('the crypt', 'set')):
        name = '%s, %s' % (where, pick)
        if where == 'the crypt': g.js("ZCRYPT.enter(game.scene.getScene('World'))"); g.wait(3000); calm(g); g.wait(800); calm(g)
        inv = g.ws("JSON.stringify([ps.gold,ps.inventory,ps.equip])")
        g.js("ZECHO.go('s1_tower')"); g.wait(1500); g.js("document.querySelector('#zecho-gear [data-c=%s]').click()" % pick)
        if pick == 'set': g.wait(1500); g.js("document.querySelector('#zeg-ready .zeg-go').click()")
        for _ in range(30):
            g.wait(500)
            if 'Dungeon' in g.active(): break
        g.wait(4000); s = g.js(ST)
        check(name + ': the arena runs, the village and the crypt do not show', s[0] == 'World:7:false' and s[1].startswith('Dungeon:5:true') and s[2].split(':')[1] not in ('5','6'), s)
        if len(sys.argv) > 1: g.shot(sys.argv[1])
        g.ws("(ps.gold+=500, ps.inventory.push('bread'), 1)"); g.js("ZECHO.leave()"); g.wait(4500)
        calm(g); a = g.active(); check(name + ': back out, the pack as it was', 'Dungeon' not in a and g.ws("JSON.stringify([ps.gold,ps.inventory,ps.equip])") == inv, a)
        if 'CryptRoom' in a: g.js("ZCRYPT.leave(game.scene.getScene('CryptRoom'))"); g.wait(3000)
        check(name + ': the village is awake again', g.js(ST)[0] == 'World:5:true', g.js(ST))
    e = [x for x in g.errs if 'Failed to load' not in x]; check('no page errors', not e, e[:3])
sys.exit(1 if bad else 0)
