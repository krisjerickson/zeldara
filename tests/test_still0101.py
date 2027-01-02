"""Jan 1 (Kris: "this lamppost moved when i went close to it!" — Bible W9-R4): nothing placed moves once it can be seen; and no standing
piece stands on a road (W9-R5). QOZ_INDEX=dist/play/index.html python3 tests/test_still0101.py"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import harness as H
ok = []; bad = []
def chk(n, c, info=''):
    (ok if c else bad).append(n); print(('  ✓ ' if c else '  ✗ ') + n + ('  ' + str(info) if info else ''))
SNAP = """()=>{ const ws=game.scene.getScene('World'), V=ws.cameras.main.worldView, R={};
  ws.children.list.forEach((o,i)=>{ if(o.type!=='Image'||!o.visible||!o.texture||o.blendMode!==0||o.depth<1||o.depth>11.5) return; const k=o.texture.key||''; if(/^zgem_|^__WHITE|^crit|^zfly|^za_|^zf_|^fam/.test(k)||o._zgN||o._p01fig) return;
    if(o.x<V.x||o.x>V.right||o.y<V.y||o.y>V.bottom) return; if(!o._t01) o._t01='t'+Math.random().toString(36).slice(2,8); R[o._t01]=[k.slice(0,24),Math.round(o.x),Math.round(o.y)]; }); return R; }"""
GO = "(t)=>{ const ws=game.scene.getScene('World'); ws.player.x=t[0]; ws.player.y=t[1]; if(ws.player.cont){ws.player.cont.x=t[0];ws.player.cont.y=t[1];} }"
with H.game(new=True, painted=True, w=1280, h=800) as g:
    g.wait(5000); g.js("()=>{ try{ ZDLG._q=[]; for(var i=0;i<6&&ZDLG.open&&ZDLG.cur;i++)ZDLG.cur.close(); }catch(e){} }")
    moved = []; seen = {}
    spots = g.js("()=>{ const ws=game.scene.getScene('World'); return ['shop','forge','tavern','guild','stables','library'].map(t=>{ const b=ws.wd.buildings.find(b=>b.type===t); return b?[b.worldX+b.w*16,b.worldY+b.h*32+90]:null; }).filter(Boolean); }")
    for s in spots:
        g.js(GO, s); g.wait(2500)
        for step in range(4):
            A = g.js(SNAP)
            for k, v in A.items():
                if k in seen and (abs(seen[k][1] - v[1]) > 2 or abs(seen[k][2] - v[2]) > 2): moved.append((seen[k], v))
                seen.setdefault(k, v)
            g.js(GO, [s[0] + 60 * (step + 1), s[1] + 20 * step]); g.wait(1200)
    chk('nothing in view moved as the hero walked up (6 spots, %d pieces)' % len(seen), not moved, moved[:4])
    r = g.js("()=>{ const ws=game.scene.getScene('World'); const out=[]; ws.children.list.forEach(o=>{ if(!o._p28rd||o.type!=='Image'||!o.visible||!o.texture||o.blendMode!==0||o.depth<1||o.depth>11.5) return; const k=o._zid||o.texture.key||''; if(!(/^(zs_|zan_|z3_)/.test(k)||o._zid)||ZP01.KEEP.test(k)||/^(z3_sp\\d|vb_)/.test(k)||(ZD28.FLAT&&ZD28.FLAT.test(k))||o.displayWidth>200||o.displayHeight>260) return; const fy=o.y-o.originY*o.displayHeight+o.displayHeight-4; if(ZR140.road(ws.wd,o.x,fy,0)) out.push(k); }); return [out, ZP01.roadMoved||0, ZP01.roadGone||0, (ZP01.roadL||[]).slice(0,8)]; }")
    chk('no standing piece on a road near the places walked', not r[0], r)
    chk('no page errors', not g.errs, g.errs[:2])
print('%d passed, %d failed' % (len(ok), len(bad)))
