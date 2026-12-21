"""Round 177e — the first fjord mine, Greyhollow (Kris's plan picks): Mira's cracked tray and the chart; Thornwood Isle as Greyhollow Fjord;
the ore lift; the Gilded Adit (cave, mine pieces); Ulla Stonehand in the warden's chain, the winch, fire and strike; home with her; the
Smeltery (clamp, bellows) → Sea-silver; the first tray with Ulla and Mira. Run: python tests/test_round177m.py [shots]"""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import game
res = []
def check(n, ok, info=''):
    res.append(bool(ok)); print(('PASS ' if ok else 'FAIL ') + n + ('' if ok else '  ' + str(info)[:500]), flush=True)
SH = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out', 'r177m'); os.makedirs(SH, exist_ok=True)
DLG = "(()=>{ var n=0; for(var i=0;i<40&&typeof ZDLG!=='undefined'&&ZDLG.open&&ZDLG.cur;i++){ ZDLG.cur.next(); ZDLG.cur.next(); n++; } return n; })()"
def until(g, expr, ms=12000, step=250, dlg=True):
    t = 0
    while t < ms:
        if dlg: g.js(DLG)
        v = g.js(expr)
        if v: return v
        g.wait(step); t += step
    return None
with game(painted=True, w=1280, h=800) as g:
    g.wait(2500)
    r = g.js("(()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState; ps.castlesDone=['q1_c']; ps.gold=900; ps.inventory=ps.inventory||[]; ZMIRA.talk(ws); return {s:ps.mine&&ps.mine[1]&&ps.mine[1].s, chart:ps.inventory.indexOf('chart')>=0, sold:HARBOR_ISLANDS[1].shopItems.indexOf('sea_silver')}; })()")
    g.js(DLG)
    check('T1: Mira\'s cracked tray — the thread begins, Hallvard\'s chart in your pack; Coral sells no Sea-silver (%s)' % r, r['s'] == 2 and r['chart'] and r['sold'] < 0, r)
    g.js("(()=>{ var ws=game.scene.getScene('World'); ws._sailTo('1b','dock'); })()")
    i = until(g, "(()=>{ var s=game.scene.getScene('Island'); return game.scene.isActive('Island')&&s&&s.islData&&{name:s.islData.name, dressed:(s._zmineIm||[]).length, q:s._zmine}; })()", 15000)
    check('T2: Thornwood Isle is Greyhollow Fjord, dressed with its painted pieces (%s)' % i, i and i['name'] == 'Greyhollow Fjord' and i['dressed'] >= 8, i)
    g.js("(()=>{ var s=game.scene.getScene('Island'), A=_islAt(ISL_ANCH.adv); s.player.x=(A.x+1)*TILE; s.player.y=(A.y+4)*TILE; })()"); g.wait(7000)
    g.shot(os.path.join(SH, '1_fjord.png'))
    g.js("(()=>{ var s=game.scene.getScene('Island'); s._enterSite(s.wd.sites[0]); })()"); g.wait(600)
    lift = g.js("!!document.querySelector('#zmine .zm-beam')")
    g.shot(os.path.join(SH, '2_lift.png'))
    for k in range(12):
        g.js("document.querySelector('#zmine [data-a=\"+\"]').click()")
        g.js("document.querySelector('#zmine [data-a=go]').click()")
        if not g.js("!!document.getElementById('zmine')"): break
    g.wait(500); g.js("(()=>{ var b=document.querySelector('#zd177 [data-a=go]'); if(b)b.click(); })()")
    d = until(g, "(()=>{ var d=game.scene.getScene('Dungeon'); return game.scene.isActive('Dungeon')&&d&&{theme:d._theme, name:d._site.name, decor:d._zmDecor, floor:d.floor, max:d.maxFloors}; })()", 15000)
    s3 = g.js("(()=>{ var ps=game.scene.getScene('World').playerState; return ps.mine[1].s; })()")
    check('T3: the ore lift balanced, ridden up (step %s) — the Gilded Adit opens: a cave with the mine\'s pieces (%s)' % (s3, d), lift and s3 >= 3 and d and d['theme'] == 'cave_dungeon' and d['name'] == 'The Gilded Adit' and (d['decor'] or 0) >= 6, d)
    g.wait(7000); g.shot(os.path.join(SH, '3_adit.png'))
    # the last floor: the warden, Ulla in her chain
    g.js("(()=>{ var d=game.scene.getScene('Dungeon'), ws=d.worldScene; d.scene.stop('Dungeon'); ws.scene.launch('Dungeon',{site:d._site,floor:d.maxFloors-1,maxFloors:d.maxFloors,worldScene:ws,returnScene:'Island',theme:'tower'}); })()")
    c = until(g, "(()=>{ var d=game.scene.getScene('Dungeon'); return game.scene.isActive('Dungeon')&&d&&d.isLastFloor&&d._captive&&{lbl:d._captive.lbl.text, held:!!d._captive.held}; })()", 15000)
    check('T5: in the deep hall Ulla Stonehand is held, painted in her chain, the winch beside her (%s)' % c, c and 'Ulla' in c['lbl'] and c['held'], c)
    g.js("(()=>{ var d=game.scene.getScene('Dungeon'), c=d._captive; if(c)d.cameras.main.centerOn(c.cont.x,c.cont.y); })()"); g.wait(5000); g.shot(os.path.join(SH, '4_ulla_held.png'))
    g.js("(()=>{ var d=game.scene.getScene('Dungeon'); CastleRun.claim(d); })()")
    st = until(g, "!!document.querySelector('#zmine .zm-bar')", 10000)
    g.shot(os.path.join(SH, '5_strike.png'))
    g.js("(()=>{ window._zmAuto=setInterval(function(){ var o=document.querySelector('#zmine .zm-bar'); if(!o){ clearInterval(window._zmAuto); return; } var i=o.querySelector('i'), b=o.querySelector('b'), x=parseFloat(i.style.left), a=parseFloat(b.style.left), w=parseFloat(b.style.width); if(x>a+2&&x<a+w-2)document.dispatchEvent(new KeyboardEvent('keydown',{key:' ',bubbles:true})); },60); })()")
    w = until(g, "(()=>{ var ps=game.scene.getScene('World').playerState; return ps.mine[1].s>=5&&!document.getElementById('zmine')&&(ps.skillsLearned||[]).indexOf('sp_sprint')>=0&&{s:ps.mine[1].s, ore:ps.inventory.indexOf('ore_silver')>=0, sprint:(ps.skillsLearned||[]).indexOf('sp_sprint')>=0}; })()", 40000)
    check('T5–T6: the winch, then fire and strike — three loads of silver ore; Ulla teaches Sprint (%s)' % w, st and w and w['ore'] and w['sprint'], w)
    back = until(g, "game.scene.isActive('Island')&&!game.scene.isActive('Dungeon')", 12000)
    g.js("(()=>{ var s=game.scene.getScene('Island'); if(s&&s._exitToWorld)s._exitToWorld(); })()")
    h = until(g, "(()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState; return game.scene.isActive('World')&&!game.scene.isSleeping('World')&&ps.mine[1].s>=6&&ws._zmSm&&{s:ps.mine[1].s, sm:ws._zmSm._zid, at:ws._zmSmAt}; })()", 15000)
    check('T7–T8: home with Ulla; the Smeltery by the river is working again (%s)' % h, h and h['sm'] == 'vb_smelt', h)
    g.js("(()=>{ var ws=game.scene.getScene('World'), D=ws._zmSmAt; ws.player.x=D.x; ws.player.y=D.y+20; ws.cameras.main.centerOn(D.x,D.y-60); })()"); g.wait(6000); g.js(DLG); g.shot(os.path.join(SH, '6_smeltery.png'))
    g.js("(()=>{ ZMINE.use(game.scene.getScene('World')); })()"); g.wait(400)
    g.js("(()=>{ for(var i=0;i<5;i++)document.dispatchEvent(new KeyboardEvent('keydown',{key:' ',bubbles:true})); window._zmB=setInterval(function(){ var o=document.querySelector('#zmine .zm-heat i'); if(!o){ clearInterval(window._zmB); return; } if(parseFloat(o.style.width)<64)document.dispatchEvent(new KeyboardEvent('keydown',{key:' ',bubbles:true})); },110); })()")
    g.wait(1500); g.shot(os.path.join(SH, '7_bellows.png'))
    m = until(g, "(()=>{ var ps=game.scene.getScene('World').playerState; return ps.mine[1].s>=7&&!document.getElementById('zmine')&&{s:ps.mine[1].s, ingot:ps.inventory.indexOf('sea_silver')>=0, ore:ps.inventory.indexOf('ore_silver')>=0, pure:ps.mine[1].pure}; })()", 25000)
    check('T8: the charcoal clamp, the bellows in the glow band — an ingot of Sea-silver (%s)' % m, m and m['ingot'] and not m['ore'], m)
    t = g.js("(()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState; ps.inventory.push('grovesoul'); ps.gold=900; ZMIRA.make(ws,1); return ps.mine[1].s; })()")
    tr = until(g, "(()=>{ var ps=game.scene.getScene('World').playerState; return (ps.inventory.indexOf('hearth_tray_1')>=0||((ps.traysMade||{})[1]))&&ps.mine[1].s; })()", 15000)
    check('T9: the first tray — Ulla and Mira together (step %s), the tray made' % tr, t == 8 and tr == 8, (t, tr))
    E = [x for x in g.errs if '404' not in x and 'decode audio' not in x]
    check('No script errors', not E, E[:4])
print('%d / %d passed' % (sum(res), len(res)))
sys.exit(0 if all(res) else 1)
