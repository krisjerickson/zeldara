"""Round 177c — Kris's desktop notes: the opening's video that would not move falls back to the paintings; the sheep-pen wolf is seen and
fights by day; on Phaser 4 a bush at the hero's feet no longer draws the outline stamp over him; the quest arrow smaller; the desktop Quit.
Run: python tests/test_round177c.py"""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import game
res = []
def check(n, ok, info=''):
    res.append(bool(ok)); print(('PASS ' if ok else 'FAIL ') + n + ('' if ok else '  ' + str(info)[:400]), flush=True)
ST = """(()=>{ var el=document.getElementById('zcut'); if(!el)return null; var v=el.querySelector('.zsc-vid'), img=el.querySelector('.zcut-img'), sb=el.querySelector('.zcut-sb');
  return {n:(el.querySelector('.zcut-n')||{}).textContent, vid:!!(v&&v.style.display!=='none'&&v.style.opacity==='1'), t:v?v.currentTime:null, stalls:ZSC.stalls||0, bad:Object.keys(ZSC.bad||{}).length,
    pic:!!((img&&img.style.display!=='none'&&img.style.opacity!=='0')||(sb&&sb.style.display!=='none'))}; })()"""
# 1 · the opening with a video that never moves (as in the desktop app before its fix): the paintings take over, the story goes on
with game(painted=True, w=1280, h=720) as g:
    g.wait(3000)
    g.js("(()=>{ HTMLMediaElement.prototype.play=function(){ return Promise.resolve(); }; ZCUT.on=true; var ps=game.scene.getScene('World').playerState; ps.sagaSeen=[]; ps.sagaQ=[]; ZSQ.now(ps,'opening'); })()")
    seen = []
    for i in range(16):
        g.wait(1500); s = g.js(ST); seen.append(s)
    first = [s for s in seen if s and s['n'] and s['n'].startswith('1 /')]
    later = [s for s in seen if s and s['n'] and s['n'][:2] in ('2 ', '3 ')]
    check('A frozen opening video gives way to the paintings (%s stall)' % (seen[-1] or {}).get('stalls'), seen[-1] and seen[-1]['stalls'] >= 1 and seen[-1]['bad'] == 1, seen[-3:])
    check('…and the next frames go straight to their paintings, the lines moving on (%s)' % [s and s['n'][:6] for s in seen[::3]], later and all(not s['vid'] for s in later), later[:2])
    E = [x for x in g.errs if '404' not in x and 'decode audio' not in x]
    check('No script errors (opening)', not E, E[:3])
# 2 · the sheep-pen wolf by day; 3 · the outline on Phaser 4; 4 · the desktop Quit
with game(real=True, painted=True, w=1600, h=900) as g:
    CLR = "(()=>{ try{ ZCUT.on=false; if(document.getElementById('zcut'))document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true})); if(ZDLG.cur){ ZDLG.cur.next(); ZDLG.cur.next(); } }catch(e){} var ws=game.scene.getScene('World'); return ws.sys.isActive()&&!_openOverlays().length; })()"
    g.js("(()=>{ ZCUT.on=false; var ps=game.scene.getScene('World').playerState; ps.sagaSeen=['opening']; ps.sagaQ=[]; })()")
    for i in range(30):
        if g.js(CLR): break
        g.wait(300)
    g.js("(()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState; try{ if(ps.equip)ps.equip.shield=null; }catch(e){} ZF170.wolfNow(ws); var P=ZFWIN.pen(ws); ws.player.x=P.x+TILE*4; ws.player.y=P.y+TILE*3; })()")
    xs = []
    for i in range(9):
        g.wait(1000); g.js(CLR)
        r = g.js("(()=>{ var W=ZFWIN.W, m=W&&W.m; return m?{vis:m.cont.visible, x:Math.round(m.x), night:(m.tags||[]).indexOf('night')}:null; })()")
        xs.append(r)
    ok = [r for r in xs if r]
    check('The sheep-pen wolf is out by day, seen, and comes at you (%s)' % [r and r['x'] for r in xs], ok and all(r['vis'] for r in ok[-4:]) and ok[0]['night'] < 0 and len(set(r['x'] for r in ok)) > 1, xs)
    r = g.js("(()=>{ var b={x:0,y:0,r:40,bt:90}; var bush={x:20,y:110,originX:0.5,originY:1,displayWidth:40,displayHeight:36}, tree={x:20,y:120,originX:0.5,originY:1,displayWidth:120,displayHeight:200}; return {v4:ZENG.v4, bush:ZOL._covers(bush,b), tree:ZOL._covers(tree,b)}; })()")
    check('On Phaser 4 a bush at his feet does not count as standing in front; a tree does (%s)' % r, r['v4'] and not r['bush'] and r['tree'], r)
    q = g.js("(()=>{ window.ZDESK={platform:'desktop'}; try{ ZPAUSE.open&&ZPAUSE.open(); }catch(e){} var s=document.getElementById('zpause'); if(s&&s.parentNode)s.parentNode.removeChild(s); try{ ZPAUSE.go('sound'); }catch(e){} var b=document.querySelector('#zpause .zpz-quit'); var out={quit:!!b}; try{ ZPAUSE.resume(); }catch(e){} delete window.ZDESK; return out; })()")
    check("The desktop app's menu has a Quit (%s)" % q, q['quit'], q)
    E = [x for x in g.errs if '404' not in x and 'decode audio' not in x]
    check('No script errors (wolf)', not E, E[:3])
print('%d / %d passed' % (sum(res), len(res)))
sys.exit(0 if all(res) else 1)
