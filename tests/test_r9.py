"""Run 9 (Dec 30) fixes in src/js/27zzzzZZl-play1228.js items 57-58. Run after node build.mjs:
QOZ_INDEX=dist/play/index.html python3 tests/test_r9.py
Rules: C3-R4 (no smoke where no painted chimney stands), L-R13 (a journal button answers the press, once)."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import harness
res = []
def check(n, ok, info=''):
    res.append(bool(ok)); print(('  \u2713 ' if ok else '  \u2717 ') + n + (('  ' + str(info)[:300]) if info != '' else ''), flush=True)
with harness.game(painted=True, w=1280, h=720) as g:
    g.wait(6000); g.js("ZD28&&ZD28.dlgClear&&ZD28.dlgClear()")
    r = g.js("(()=>{ var ws=game.scene.getScene('World'); return [ZP28.smoke57, ZP28.press58, (ws._smokeEmitters||[]).length, ZP28.smokeOff||0]; })()")
    check('items 57 and 58 are on', r[0] and r[1], r)
    check('no old chimney puffs over the painted village (the bush by the Blacksmith)', r[2] == 0 and r[3] > 0, r)
    g.js("(()=>{ var ws=game.scene.getScene('World'); var b=ws.wd.buildings.find(b=>b.type==='forge'); ws.player.x=b.worldX+b.w*32-16; ws.player.y=b.worldY+120; })()"); g.wait(4000)
    r = g.js("(()=>{ var ws=game.scene.getScene('World'); return (ws._smokeParticles||[]).length; })()")
    check('no smoke drawn by the Blacksmith', r == 0, r)
    g.js("(()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState; ZJOUR.on=true; ZOSW.on=true; try{ ZWALK.done(ps); }catch(e){} ZOSW.give(ws); ZOSW.journal(ws); })()"); g.wait(1500)
    r = g.js("""(async()=>{ var ws=game.scene.getScene('World'), out=[]; for (var k=0;k<3;k++){ var L=[...document.querySelectorAll('#modal-quests .zj-trk')].filter(b=>b.offsetParent); if(!L.length)return 'no buttons'; var b=L[k%L.length], id=b.dataset.trk, was=ws.playerState.tracked, r=b.getBoundingClientRect();
      var ev={clientX:r.left+r.width/2,clientY:r.top+r.height/2,bubbles:true,cancelable:true,pointerId:1,isPrimary:true,button:0};
      b.dispatchEvent(new PointerEvent('pointerdown',ev)); var now=ws.playerState.tracked; var nb=document.elementFromPoint(ev.clientX,ev.clientY); nb=nb&&nb.closest&&nb.closest('.zj-trk')||b;
      nb.dispatchEvent(new PointerEvent('pointerup',ev)); nb.dispatchEvent(new MouseEvent('click',ev)); out.push([id, was, now, ws.playerState.tracked]); await new Promise(r=>setTimeout(r,1700)); } return out; })()""")
    ok = isinstance(r, list) and all(x[2] == (None if x[1] == x[0] else x[0]) and x[3] == x[2] for x in r)
    check('"Make current" answers the press and the click after it does not undo it', ok, r)
    r = g.js("ZP28.clk")
    check('each press is timed (ZP28.clk)', isinstance(r, list) and len(r) >= 3, r)
print('%d passed, %d failed' % (sum(res), len(res) - sum(res)))
