"""Jan 1 live notes (27zzzzZZp-play0101, 27zzzzZZo-talk0101, r175g's Oswin, dec28's Brask). Each check is one of Kris's notes."""
import sys, os, json
sys.path.insert(0, os.path.dirname(__file__)); import harness as H
R = []
def check(name, ok, info=''):
    R.append((name, bool(ok))); print(('  ✓ ' if ok else '  ✗ ') + name + ('  ' + str(info)[:500] if info else ''))
CLOSE = "()=>{ try{ ZDLG._q=[]; for(var i=0;i<8&&ZDLG.open&&ZDLG.cur;i++)ZDLG.cur.close(); }catch(e){} }"
with H.game(new=True, painted=True, w=1280, h=800) as g:
    g.wait(6000); g.js(CLOSE)
    g.js("()=>{ ZDLG.say('Master Oswin','Testing the talking portrait, one two three four five six seven eight.',{id:'npc_guild'}); }"); g.wait(2000)
    n = g.js("()=>ZTALK01.n"); check('the speaker plays his talking clip in the dialogue box ("NPCs when talking to you in the dialogue box should now have their animations")', n and n >= 2, n)
    g.js(CLOSE)
    g.js("()=>{ const ws=game.scene.getScene('World'); ws.playerState.firstWin=3; ZSHEP.come(ws); }"); got = None
    for i in range(30):
        g.wait(500); r = g.js("()=>{ const S=ZSHEP.S; return S&&S.im&&ZDLG.open?[S.im._zgN&&S.im._zgN.mv]:null; }")
        if r: g.wait(700); got = g.js("()=>ZSHEP.S.im._zgN&&ZSHEP.S.im._zgN.mv"); break
    check('Old Sigurd rests and talks while he speaks ("the shepard keeps walking near you when talking")', got in ('talk_f', 'idle_f'), got)
    g.js(CLOSE); g.wait(300); g.js(CLOSE)
    q = g.js("""()=>{ const fake=[1,2,3,4].map(k=>({id:'sig1_'+k,t:(k===1?'Sigil stone, quarter 1: defeat X\\'s guardian':k===4?'Quarter 4, the wave quarter: find it':'Quarter '+k+': thing'),done:false,r:1}));
        const src=ZJOUR.steps; return null; }""")
    lab = g.js("()=>{ const ws=game.scene.getScene('World'); const L=ZSIG.steps(ws,1,()=>false); return L.map(s=>s.id); }")
    check('the sigil steps exist for the realm', lab and len(lab) == 4, lab)
    # Tob: one of him, and his thanks inside the stables
    r = g.js("""()=>{ const ws=game.scene.getScene('World'), ps=ws.playerState; ps.tobLead=0; ps.ownedMounts=[]; ZTOB.start(ws);
        const vis=ws.children.list.filter(o=>o.visible&&o._ch&&o._ch.id==='vf_farmer').length; const away=(ws._villageNPCs||[]).filter(n=>n.id==='vf_farmer'&&n._p01away).length; return {walker:!!ZTOB.T, vis, away}; }""")
    check('Tob walking to the stables is the only Tob ("he duplicates himself!")', r['walker'] and r['vis'] <= 1, r)
    g.js("()=>{ const ws=game.scene.getScene('World'); ZTOB.end(ws); }"); g.wait(800)
    r = g.js("()=>{ const ws=game.scene.getScene('World'), ps=ws.playerState; return {tobIn:ps.tobIn, dlg:!!ZDLG.open, horse:(ps.ownedMounts||[]).indexOf('horse')>=0}; }")
    check('no talk outside the stables: Tob steps in ("needs to only happen once you\'ve entered the stables")', r['tobIn'] == 1 and not r['dlg'] and not r['horse'], r)
    g.js("()=>{ const ws=game.scene.getScene('World'); const b=(ws.buildings||ws.wd.buildings).find(b=>b.type==='stables'); ws._enterBuilding(b); }"); g.wait(3500)
    r = g.js("()=>({dlg:ZDLG.open&&ZDLG.cur?ZDLG.cur.el.textContent.slice(0,40):null})")
    check('inside the stables Tob speaks first', r['dlg'] and 'Tob' in r['dlg'], r)
    check('no page errors', not g.errs, g.errs[:3])
print('%d passed, %d failed' % (sum(1 for _, o in R if o), sum(1 for _, o in R if not o)))
