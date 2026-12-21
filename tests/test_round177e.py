"""Round 177e — difficulty only at the doors (Kris, Challenge: "A"). New Game has no difficulty; the world plays at Wayfarer whatever an
old save held; a forge asks at its door and its choice holds inside only; Not now puts you back; the site screen offers "last time here".
Run: python tests/test_round177e.py"""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import game
res = []
def check(n, ok, info=''):
    res.append(bool(ok)); print(('PASS ' if ok else 'FAIL ') + n + ('' if ok else '  ' + str(info)[:400]), flush=True)
with game(new=None, painted=False, w=1280, h=800, query='?start=new') as g:
    g.wait(3000)
    for i in range(10):
        b = g.js("(()=>[...document.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>b.textContent.trim().slice(0,30)))()")
        if any('Zoldor' in x for x in b): break
        g.js("(()=>{ var n=document.getElementById('zp-next'); if(n)n.click(); })()"); g.wait(500)
    t = g.js("(()=>{ var E=document.querySelector('.zp-heroes'); return {cards:document.querySelectorAll('.zdiff-b').length, note:[...document.querySelectorAll('.zp-note')].map(x=>x.textContent).join(' | ')}; })()")
    check('New Game: no difficulty cards, and the note says each door asks (%s)' % t['note'][-90:], t['cards'] == 0 and 'door' in t['note'], t)
with game(painted=False, w=1280, h=800) as g:
    g.wait(1500)
    r = g.js("(()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState; ps.difficulty=3; return {lv:ZDiff.lv(ps), box:(document.getElementById('zdiff-box')||{}).innerHTML}; })()")
    check('The world plays at Wayfarer even on an old Ragnarök save (%s)' % r['lv'], r['lv'] == 1, r)
    g.js("(()=>{ var ws=game.scene.getScene('World'); ws.playerState.lastDiff={}; ws.scene.sleep('World'); ws.scene.launch('VolcanoMaze',{site:{id:'volcano_n',section:1},worldScene:ws,keyId:'k',keyName:'Ember Key'}); })()")
    g.wait(700)
    a = g.js("(()=>({open:!!document.getElementById('zd177'), on:(document.querySelector('#zd177 .zd-o.on b')||{}).textContent, maze:game.scene.isActive('VolcanoMaze')}))()")
    check('A forge asks at its door, Wayfarer offered first (%s)' % a, a['open'] and a['on'] and a['on'].startswith('Wayfarer') and not a['maze'], a)
    g.js("document.querySelector('#zd177 [data-a=x]').click()"); g.wait(700)
    b = g.js("(()=>({open:!!document.getElementById('zd177'), world:game.scene.isActive('World')&&!game.scene.isSleeping('World'), maze:game.scene.isActive('VolcanoMaze')}))()")
    check('"Not now" puts you back in the world (%s)' % b, not b['open'] and b['world'] and not b['maze'], b)
    g.js("(()=>{ var ws=game.scene.getScene('World'); ws.scene.sleep('World'); ws.scene.launch('VolcanoMaze',{site:{id:'volcano_n',section:1},worldScene:ws,keyId:'k',keyName:'Ember Key'}); })()")
    g.wait(700); g.js("document.querySelector('#zd177 .zd-o[data-i=\"3\"]').click()"); g.js("document.querySelector('#zd177 [data-a=go]').click()"); g.wait(1500)
    c = g.js("(()=>{ var ps=game.scene.getScene('World').playerState; return {maze:game.scene.isActive('VolcanoMaze'), lv:ZDiff.lv(ps), last:ps.lastDiff&&ps.lastDiff.volcano_n}; })()")
    check('Ragnarök picked: inside the forge the game plays at it (%s)' % c, c['maze'] and c['lv'] == 3 and c['last'] == 3, c)
    g.js("(()=>{ try{ game.scene.stop('VolcanoMaze'); }catch(e){} game.scene.wake('World'); })()"); g.wait(2500)
    d = g.js("(()=>{ var ps=game.scene.getScene('World').playerState; return {lv:ZDiff.lv(ps), v:ps._cVisit}; })()")
    check('Back in the world: Wayfarer again (%s)' % d, d['lv'] == 1 and not d['v'], d)
    g.js("(()=>{ var ws=game.scene.getScene('World'); ws.scene.sleep('World'); ws.scene.launch('VolcanoMaze',{site:{id:'volcano_n',section:1},worldScene:ws,keyId:'k',keyName:'Ember Key'}); })()"); g.wait(700)
    e = g.js("(document.querySelector('#zd177 .zd-o.on b')||{}).textContent")
    check('Next time at that door: Ragnarök offered, "last time here" (%s)' % e, e and 'Ragnar' in e and 'last time' in e, e)
    g.js("document.querySelector('#zd177 [data-a=x]').click()"); g.wait(500)
    s = g.js("(()=>{ var ws=game.scene.getScene('World'), S=(ws.wd.sites||[]).find(x=>x.type==='dungeon'&&!x.bonus)||(ws.wd.sites||[]).find(x=>x.type==='tower'); ws.playerState.lastDiff=ws.playerState.lastDiff||{}; ws.playerState.lastDiff[S.id]=2; ZSS152.open(ws,S); var on=document.querySelector('#zss152 .zss-o.on b'); var r={on:on&&on.textContent, pick:ZSS152.pick}; ZSS152.close(); return r; })()")
    check('The site screen offers the level picked there last time (%s)' % s, s['pick'] == 2 and 'last time here' in (s['on'] or ''), s)
    E = [x for x in g.errs if '404' not in x and 'decode audio' not in x]
    check('No script errors', not E, E[:3])
print('%d / %d passed' % (sum(res), len(res)))
sys.exit(0 if all(res) else 1)
