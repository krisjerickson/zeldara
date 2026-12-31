"""Bible W11 (Dec 31): every object is flat, a low plant, standing, a low wall, hanging, a building or a person — and stays so.
QOZ_INDEX=dist/play/index.html python3 tests/test_w11.py
Checks, at the Green, the shepherd's field and a building front: nothing upright lies flat; upright chunk pieces and walls take up room;
people are sorted against standing pieces by their feet; the outline is cut from the frame on screen; you cannot walk into a rune stone."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import harness
res = []
def check(n, ok, info=''):
    res.append(bool(ok)); print(('  \u2713 ' if ok else '  \u2717 ') + n + (('  ' + str(info)[:300]) if info != '' else ''), flush=True)
FLATBAD = """(()=>{ var ws=game.scene.getScene('World'), p=ws.player; return ws.children.list.filter(o=>o.type==='Image'&&o.visible&&o.texture&&o._p28fl&&!ZD28.FLAT.test(o.texture.key||'')&&Math.hypot(o.x-p.x,o.y-p.y)<700).map(o=>[o.texture.key,String(o.frame.name),Math.round(o.displayWidth),Math.round(o.displayHeight)]); })()"""
UPRIGHT = """(()=>{ var ws=game.scene.getScene('World'), p=ws.player, n=0, bad=[]; ws.children.list.forEach(o=>{ if(o.type!=='Image'||!o.visible||!o.texture||!/^wc\\d/.test(o.texture.key)||!o._zcv||Math.hypot(o.x-p.x,o.y-p.y)>700)return; var dh=o.displayHeight, dw=o.displayWidth; if(dh>=40&&dh>=dw*1.1&&o.originY>=0.85&&o.depth>=1&&o.depth<=11.5){ n++; if(!ZD28.standing(o))bad.push([o.texture.key,o.frame.name,Math.round(dw),Math.round(dh)]); } }); return [n,bad]; })()"""
with harness.game(painted=True, w=1280, h=720) as g:
    g.wait(7000); g.js("ZD28&&ZD28.dlgClear&&ZD28.dlgClear()")
    for where, js in (('the Green', "(()=>{ var ws=game.scene.getScene('World'), c=ZGREEN.center(ws); ws.player.x=c.x; ws.player.y=c.y+200; })()"),
                      ("the shepherd's field", "(()=>{ var ws=game.scene.getScene('World'), P=ZFWIN.pen(ws); ws.player.x=P.x+90; ws.player.y=P.y+120; })()"),
                      ('the library front', "(()=>{ var ws=game.scene.getScene('World'), b=ws.wd.buildings.find(b=>b.type==='library'); ws.player.x=b.worldX+b.w*16; ws.player.y=b.worldY+b.h*32+40; })()")):
        g.js(js); g.wait(9000); g.js("(()=>{ var ws=game.scene.getScene('World'); ZP28.flat(ws); })()")
        r = g.js(FLATBAD); check('at %s nothing upright lies flat under everyone (W11-R1)' % where, r == [], r)
        r = g.js(UPRIGHT); check('at %s every upright piece takes up room (W11-R1)' % where, r[1] == [], r)
    # you cannot walk into a rune stone
    r = g.js("""(()=>{ var ws=game.scene.getScene('World'), c=ZGREEN.center(ws), L=ws.children.list.filter(o=>o.type==='Image'&&o.visible&&o.texture&&/^wc\\d/.test(o.texture.key)&&ZD28.standing(o)&&Math.hypot(o.x-c.x,o.y-c.y)<420); if(!L.length)return null; var o=L[0]; ws.player.x=o.x; ws.player.y=o.y+40; return [Math.round(o.x),Math.round(o.y)]; })()""")
    if r:
        g.wait(800); g.page.keyboard.down('ArrowUp'); g.wait(1400); g.page.keyboard.up('ArrowUp'); g.wait(300)
        y = g.js("game.scene.getScene('World').player.y")
        check('walking up into a standing stone stops at its foot (W11 standing)', y > r[1] - 8, [r, round(y)])
    else: check('a standing stone near the Green to walk into', False, 'none found')
    # the outline is cut from the frame on screen
    g.js("(()=>{ var ws=game.scene.getScene('World'); var b=ws.wd.buildings.find(b=>b.type==='shop'||b.type==='merchant'); ws.player.x=b.worldX+b.w*16+20; ws.player.y=b.worldY+b.h*32-40; })()"); g.wait(4000)
    seen = []
    for k in ('ArrowLeft', 'ArrowRight'):
        g.page.keyboard.down(k); g.wait(400)
        seen.append(g.js("(()=>{ var ws=game.scene.getScene('World'), S=ws._zol, sp=ws.player.sprite; return S&&S.rt&&S.rt.visible&&S.stamp?[sp.texture.key, String(sp.frame.name), S.stamp.texture.key, String(S.stamp.frame.name)]:null; })()"))
        g.page.keyboard.up(k)
    ok = all(s and s[0] == s[2] and s[1] == s[3] for s in seen)
    check('behind a building the outline is cut from the hero\'s own frame (W4-R6)', ok, seen)
print('%d passed, %d failed' % (sum(res), len(res) - sum(res)))
