"""Deep play-test run 6 (Dec 27) — the checks for that night's fixes (src/js/27zzzzZZ1-nt1227.js and the files it names).
Run after node build.mjs:  python3 tests/test_nt1227.py"""
import os, sys, time
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from harness import game
res = []
def check(n, ok, info=''):
    res.append(bool(ok)); print(('  ✓ ' if ok else '  ✗ ') + n + (('  ' + str(info)[:240]) if info != '' else ''), flush=True)
WAY = "(q=>{ var ws=game.scene.getScene('World'), w=ws.wd.waystones.find(x=>x.region===q); ws.playerState.godMode=true; ws.player.x=w.x*TILE+16; ws.player.y=(w.y+2)*TILE+16; ws.player.cont.setPosition(ws.player.x,ws.player.y); return true; })"
def arrive(g, q, ms=16000):
    """the seconds from arriving to a painted screen; the welcome that opens on the way is left open, as a reader leaves it"""
    g.js('(' + WAY + ')(%d)' % q); g.wait(250); t = time.time(); ok = g.chunks(ms); return round(time.time() - t, 1), ok, g.js("({box:!!ZDLG.open, paused:game.scene.isPaused('World')})")
with game(new=True, painted=True, w=1280, h=720) as g:
    g.wait(4000)
    check('the module is on', g.js("typeof ZNT1227!=='undefined'&&ZNT1227.on"))
    for q in (3, 4):
        s, ok, st = arrive(g, q)
        check('realm %d is painted behind its welcome (L-v22, R-401)' % q, ok, {'s': s, **st})
        g.js("(()=>{ ZDLG._q=[]; for(var i=0;i<6&&ZDLG.open&&ZDLG.cur;i++)ZDLG.cur.close(); })()"); g.wait(1500)
    # the side card stays on the screen (R-403)
    c = g.js("""(async()=>{ if(typeof ZCARD==='undefined'||!ZCARD.show)return null; ZCARD.show({who:'Runa',icon:'📜',text:Array(12).fill('one more line of what this realm holds').join('<br>'),btns:[{t:'Good'}]}); await new Promise(r=>setTimeout(r,600)); var d=ZCARD.cur; if(!d)return null; var r=d.getBoundingClientRect(); return {top:Math.round(r.top),bot:Math.round(r.bottom),H:innerHeight}; })()""")
    check("a side card stays inside a 1280 x 720 window (R-403)", c is None or c['bot'] <= c['H'], c if c else 'no card shown')
    # the sigil door: the first time into a realm's tower takes you in (R-411)
    g.js("""(()=>{ try{ if(ZCARD.cur)ZCARD.cur.remove(); }catch(e){} var ws=game.scene.getScene('World'), ps=ws.playerState; ps.godMode=true; ps.unlockedSections=[1,2,3,4]; ZSIG.st(ps,2).q=[1,1,1,1]; window.__in=0; ZSIG.door(2,function(){ window.__in=1; ZSS152._through=true; ZD177._through=true; try{ var s=ws.wd.sites.find(x=>x.id==='s2_tower'); ws.scene.sleep('World'); ws.scene.launch('Dungeon',{site:s,floor:0,maxFloors:s.floors,worldScene:ws,theme:'tower'}); }finally{ ZSS152._through=ZD177._through=false; } }); })()""")
    for _ in range(24):      # the scene plays to its end (Space skips it); on a slow test browser it takes a while
        g.wait(900)
        if g.js("!!window.__in&&game.scene.isActive('Dungeon')"): break
        if g.js("!!ZDLG.open"): g.page.keyboard.press('Space')      # Runa may have a word on the new realm: read it, then the door takes you in
    g.wait(1500); st = g.js("({in:window.__in, dungeon:game.scene.isActive('Dungeon')||game.scene.isPaused('Dungeon'), asleep:game.scene.isSleeping('World')})")
    check("after a tower's sigil scene you are inside and the World sleeps (R-411)", st['in'] and st['dungeon'] and st['asleep'], st)
    w = g.js("(()=>{ var W=game.scene.getScene('World')._wr; return W?{parked:W.parked.size,cap:WR_PARK}:null; })()")
    check('the parked ground is let go inside a site (L-v23)', w and w['parked'] == 0 and w['cap'] <= 8, w)
    # a phase is not a clear (R-402)
    g.js("(()=>{ var d=game.scene.getScene('Dungeon'), s=d._site; d.scene.restart(Object.assign({},d._initData,{floor:s.floors-1,floorStates:{},arriveAt:null,bossPhase:1})); })()"); g.wait(6000)
    for _ in range(40):      # the boss waits out of sight until you walk into the arena (27zzzzZZb): a word on the way is read first
        if g.js("!!ZDLG.open"): g.page.keyboard.press('Space')
        if g.js("(()=>{ var d=game.scene.getScene('Dungeon'); if((d.monsters||[]).some(m=>m.isBoss))return true; if(typeof ZS147G!=='undefined'&&ZS147G.pz&&ZS147G.pz(d))ZS147G.st(d).solved=true; if(typeof ZAR!=='undefined'&&d._zarDorm&&d.pCont){ var R=ZAR.rect(d); d.px=d.pCont.x=(R.x0+R.x1+1)/2*TILE; d.py=d.pCont.y=(R.y0+R.y1+1)/2*TILE; } return false; })()"): break
        g.wait(500)
    f = g.js("""(()=>{ var d=game.scene.getScene('Dungeon'), ws=d.worldScene, s=d._site, ps=ws.playerState, sum=()=>[(ps.siteClears||{})[s.id]||0,((ps.glory||{})[s.id]||[]).reduce((a,b)=>a+(+b||0),0)], n=BossPhases.count(d._bossKey||d._getBossKey())||1, a=sum(), b=d.monsters.find(m=>m.isBoss); if(!b||n<2)return {skip:1,n:n,open:!!ZDLG.open,dorm:!!d._zarDorm,active:game.scene.isActive('Dungeon'),down:false,before:0,after:1}; b.hp=0; d._onBossDefeated(b); return {phases:n,before:a,after:sum(),down:!!d._bossDefeated}; })()""")
    check('the first phase of a many-phase boss is not a clear (R-402)', f.get('phases', 0) > 1 and not f['down'] and f['before'] == f['after'], f)
    # the mine's game windows hold what they show (R-430, R-431, R-432)
    g.js("(()=>{ game.scene.getScene('Dungeon')._exitToWorld(null); })()"); g.wait(3000)
    INSIDE = "(sel=>{ var p=document.querySelector('#zmine .zm-p').getBoundingClientRect(), L=[...document.querySelectorAll(sel)]; return {n:L.length, out:L.filter(e=>{ var r=e.getBoundingClientRect(); return r.left<p.left+40||r.right>p.right-40||r.top<p.top+30||r.bottom>p.bottom-30; }).length, scr:p.top>=0&&p.bottom<=innerHeight}; })"
    for k, q, sel, n in (('knock', 2, '#zmine .zf-k', 24), ('prop', 3, '#zmine .zf-b', 5)):
        g.js("([k,q])=>{ var o=document.getElementById('zmine'); if(o)o.remove(); try{ clearInterval(ZMINE._iv); }catch(e){} ZFJ[k](q,function(){}); }", [k, q]); g.wait(1200); r = g.js(INSIDE, sel)
        check('the mine game "%s": every piece inside its window' % k, r['n'] == n and r['out'] == 0 and r['scr'], r)
    g.js("(()=>{ var o=document.getElementById('zmine'); if(o)o.remove(); try{ clearInterval(ZMINE._iv); }catch(e){} ZFJ.rockfall(4,function(){}); })()"); g.wait(1500)
    check('Fire and strike shows its rock and its fire', g.js("document.querySelectorAll('#zmine img.mg-rock, #zmine img.mg-fire').length") == 2)
    g.js("(()=>{ var o=document.getElementById('zmine'); if(o)o.remove(); try{ clearInterval(ZMINE._iv); }catch(e){} })()")
    # a side guardian wears its own painting (R-433)
    g.js("(()=>{ ['Dungeon','Island'].forEach(function(k){ try{ if(game.scene.isActive(k)||game.scene.isPaused(k)||game.scene.isSleeping(k))game.scene.stop(k); }catch(e){} }); try{ game.scene.wake('World'); }catch(e){} })()"); g.wait(2500)      # run 8: the last floor's Dungeon could still be closing, and a launch over it was dropped
    g.js("""(()=>{ var ws=game.scene.getScene('World'), s=ws.wd.sites.find(x=>x.id==='s2_b_moonglass'); ZD177._through=true; ws.scene.sleep('World'); ws.scene.launch('Dungeon',{site:s,floor:s.floors-1,maxFloors:s.floors,worldScene:ws,theme:'dungeon'}); ZD177._through=false; })()"""); g.wait(9000)
    g.js("(()=>{ var d=game.scene.getScene('Dungeon'); if(typeof ZS147G!=='undefined'&&ZS147G.pz&&ZS147G.pz(d))ZS147G.st(d).solved=true; if(typeof ZAR!=='undefined'&&d._zarDorm){ var R=ZAR.rect(d); d.px=d.pCont.x=(R.x0+R.x1+1)/2*TILE; d.py=d.pCont.y=(R.y0+R.y1+1)/2*TILE; } })()"); g.wait(3500)
    G = "(()=>{ var d=game.scene.getScene('Dungeon'), m=d.monsters.find(m=>m.isBoss); if(!m){ if(d._zarDorm&&d.pCont){ var R=ZAR.rect(d); d.px=d.pCont.x=(R.x0+R.x1+1)/2*TILE; d.py=d.pCont.y=(R.y0+R.y1+1)/2*TILE; } return {id:null,standin:false}; } return {id:m._g1227id,standin:m.cont.list.some(o=>o.type==='Image'&&o.visible&&/^za_/.test(o.texture.key))}; })()"
    def form(want):
        for _ in range(20):
            if g.js("!!ZDLG.open"): g.page.keyboard.press('Space')
            x = g.js(G)
            if x['id'] == want and not x['standin']: break
            g.wait(500)
        return x
    a = form('s2g5_moonglass')
    if not a['id']: print('  DEBUG', g.js("(()=>{ var d=game.scene.getScene('Dungeon'); return {act:game.scene.getScenes(true).map(s=>s.sys.settings.key), dorm:!!(d&&d._zarDorm), mons:d&&d.monsters&&d.monsters.length, dlg:ZDLG.open, ov:_openOverlays(), paused:isGamePaused(), solved:d&&typeof ZS147G!=='undefined'?ZS147G.st(d).solved:null, zcut:!!document.getElementById('zcut'), scene:!!document.querySelector('.zmage-scene')}; })()"))
    g.js("(()=>{ var d=game.scene.getScene('Dungeon'), m=d.monsters.find(m=>m.isBoss); m.hp=m.maxHp*0.4; })()"); b = form('s2g5_moonglass_2'); r = {'first': a['id'], 'second': b['id'], 'standin': a['standin'] or b['standin']}
    check('the Glass Heron is her own painting, and her second form from half health (R-433)', r['first'] == 's2g5_moonglass' and r['second'] == 's2g5_moonglass_2' and not r['standin'], r)
    g.js("(()=>{ game.scene.getScene('Dungeon')._exitToWorld(null); })()"); g.wait(3000)
    # every isle: water round the outer dock, the boat afloat, the lighthouse off the dock (R-274, R-436)
    r = g.js("""(()=>{ var bad=[]; ISLAND_DESIGNS.forEach(function(Z){ var c=buildWorld(Z,Z.seed,{layoutOnly:true}), K=c.K, id=(x,y)=>K[c.t[y*96+x]].id; [[44,90],[53,90],[50,90],[51,91],[50,88]].forEach(p=>{ if(!/sea|shallow/.test(id(p[0],p[1])))bad.push([Z.id,p,id(p[0],p[1])]); }); }); return bad; })()""")
    check("every isle's dock and boat stand in water (R-436)", r == [], r[:4])
    errs = [e for e in g.errs if 'favicon' not in e and 'GL Driver' not in e]
    check('no page errors', not errs, errs[:3])
print('%d passed, %d failed' % (sum(res), len(res) - sum(res)))
sys.exit(0 if all(res) else 1)
