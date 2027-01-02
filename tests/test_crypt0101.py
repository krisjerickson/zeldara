"""Jan 1 (Kris): the twin waits at the crypt door and explains the crypt inside; an echo is faced only at a difficulty you beat it at; the
crypt's braziers burn. QOZ_INDEX=dist/play/index.html python3 tests/test_crypt0101.py"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import harness as H
ok = []; bad = []
def chk(n, c, info=''):
    (ok if c else bad).append(n); print(('  ✓ ' if c else '  ✗ ') + n + ('  ' + str(info) if info else ''))
with H.game(new=True, painted=True, w=1280, h=800) as g:
    g.wait(5000); g.js("()=>{ try{ ZDLG._q=[]; for(var i=0;i<6&&ZDLG.open&&ZDLG.cur;i++)ZDLG.cur.close(); }catch(e){} }")
    g.js("()=>{ window._said=[]; const s0=ZDLG.say; ZDLG.say=function(n,t,o){ _said.push(n+': '+t); return s0.apply(this,arguments); }; }")
    g.js("()=>{ const ws=game.scene.getScene('World'); ws.playerState.cryptTw=1; ZP01.cryptWalk(ws); }"); g.wait(600)
    d = g.js("()=>_said.join(' | ')")
    chk('the twin says where the crypt is', 'crypt of echoes' in (d or ''), d)
    g.js("()=>{ for(var i=0;i<6&&ZDLG.open&&ZDLG.cur;i++)ZDLG.cur.close(); }")
    g.js("()=>{ const ws=game.scene.getScene('World'); const T=ws._p01c; T.im.x=T.path[T.path.length-1].x||T.path[T.path.length-1][0]; T.im.y=T.path[T.path.length-1].y||T.path[T.path.length-1][1]; T.i=T.path.length; T.wait=true; ws.player.x=T.im.x-40; ws.player.y=T.im.y+10; if(ws.player.cont){ws.player.cont.x=ws.player.x;ws.player.cont.y=ws.player.y;} }")
    g.wait(1500)
    st = g.js("()=>{ const ws=game.scene.getScene('World'); const P=ZECHO.spot(ws), T=ws._p01c; return [ws.playerState.cryptTw, T&&Math.round(Math.hypot(T.im.x-P.x,T.im.y-P.y))]; }")
    chk('she waits at the crypt door and says go in', st[0] == 2 and st[1] is not None and st[1] < 80, st)
    g.shot('/tmp/claude-0/s/048052590541/scratchpad/crypt_out.png')
    g.js("()=>{ for(var i=0;i<6&&ZDLG.open&&ZDLG.cur;i++)ZDLG.cur.close(); const ws=game.scene.getScene('World'); const ps=ws.playerState; ps.bossSites=ps.bossSites||{}; const s=ws.wd.sites.find(x=>x.type==='tower'); ps.bossSites[s.id]='Test guardian'; ps.glory=ps.glory||{}; ps.glory[s.id]=[1,2]; window._sid=s.id; ZCRYPT.enter(ws); }")
    g.wait(3500)
    c = g.js("()=>{ const C=game.scene.getScene('CryptRoom'); return [!!(C&&C.sys&&C.sys.settings.status>=5), ZP01.cryptFlames, !!(C&&C._p01tw), _said.slice(-1)[0]||'' ]; }")
    said = g.js("()=>_said.join(' | ')")
    chk('inside, the twin stands there and explains', c[0] and c[2] and 'This is the crypt of echoes' in said, c[:3])
    chk('the crypt braziers burn (flames mounted)', (c[1] or 0) >= 2, c[1])
    g.js("()=>{ for(var i=0;i<6&&ZDLG.open&&ZDLG.cur;i++)ZDLG.cur.close(); }"); g.wait(800)
    g.shot('/tmp/claude-0/s/048052590541/scratchpad/crypt_in.png')
    g.js("()=>{ ZDLG._q=[]; for(var i=0;i<8&&ZDLG.open&&ZDLG.cur;i++)ZDLG.cur.close(); const C=game.scene.getScene('CryptRoom'); const a=C._al.find(a=>a.k===_sid)||{k:_sid}; C._wake(a); }"); g.wait(600)
    b = g.js("()=>Array.from(document.querySelectorAll('#zdlg button')).map(b=>b.innerText)")
    chk('the echo offers only the difficulties beaten (Wayfarer, Shieldbearer)', any('Wayfarer' in x for x in b) and any('Shieldbearer' in x for x in b) and not any('Ragnar' in x or 'Hearthside' in x for x in b), b)
    chk('no page errors', not g.errs, g.errs[:2])
print('%d passed, %d failed' % (len(ok), len(bad)))
