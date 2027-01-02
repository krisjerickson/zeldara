"""Jan 1 (Kris: "now benno has nothing to sell you?? ... make sure that we have something that benno sells") — the Food picks F1, F3, F5:
Benno's daily batch, Tilda's provisions only, Rolf's hot meals to go. QOZ_INDEX=dist/play/index.html python3 tests/test_bake0101.py"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import harness as H
ok = []; bad = []
def chk(n, c, info=''):
    (ok if c else bad).append(n); print(('  ✓ ' if c else '  ✗ ') + n + ('  ' + str(info)[:300] if info else ''))
with H.game(new=True, painted=True, w=1280, h=800) as g:
    g.wait(5000); g.js("()=>{ try{ ZDLG._q=[]; for(var i=0;i<6&&ZDLG.open&&ZDLG.cur;i++)ZDLG.cur.close(); }catch(e){} }")
    g.js("()=>{ const ps=game.scene.getScene('World').playerState; ps.gold=500; openBuildingShop('merchant',ps,game.scene.getScene('World')); }"); g.wait(400)
    t = g.js("()=>document.getElementById('camp-content').innerText")
    chk("Benno's counter sells Bread, 6 left today", 'Bread' in t and '6 left today' in t, t[:160])
    chk('Runeloaf waits for Old Mother', 'once Old Mother is well' in t)
    g.js("()=>ZBAKE.buy('bread',7)"); g.wait(300)
    t2 = g.js("()=>[document.getElementById('camp-content').innerText, game.scene.getScene('World').playerState.inventory.filter(x=>x==='bread').length]")
    chk('buying a loaf puts it in the pack and leaves 5', '5 left today' in t2[0] and t2[1] >= 1, t2[1])
    g.js("()=>{ const ps=game.scene.getScene('World').playerState; ps.bake.bread=0; ZBAKE.open(ps); }"); g.wait(200)
    chk('sold out until dawn', 'sold out' in g.js("()=>document.getElementById('camp-content').innerText"))
    g.js("()=>{ const ps=game.scene.getScene('World').playerState; ps.gday=(ps.gday||0)+1; ZBAKE.open(ps); }"); g.wait(200)
    chk('a new day brings a new batch', '6 left today' in g.js("()=>document.getElementById('camp-content').innerText"))
    g.js("()=>{ closeModal('camp'); const ws=game.scene.getScene('World'); ZSHOP1223.tilda(ws.playerState, ws); }"); g.wait(500)
    t3 = g.js("()=>document.getElementById('camp-content').innerText")
    chk("Tilda's food is provisions only (no Bread, Fish or Stew)", 'Wild Berries' in t3 and 'Bread' not in t3 and 'Grilled Fish' not in t3, t3[:200])
    g.js("()=>{ closeModal('camp'); const ws=game.scene.getScene('World'); _showTavernMenu(ws.playerState, ws); }"); g.wait(300)
    t4 = g.js("()=>document.getElementById('tavern-menu-overlay').innerText")
    chk("Rolf's tavern sells hot meals to go", 'Grilled Fish' in t4 and 'Hot meals' in t4, t4[:200])
    g.js("()=>ZBAKE.meal('grilled_fish')"); g.wait(200)
    chk('a meal goes in the pack', g.js("()=>game.scene.getScene('World').playerState.inventory.indexOf('grilled_fish')>=0"))
    chk('no page errors', not g.errs, g.errs[:2])
print('%d passed, %d failed' % (len(ok), len(bad)))
