"""Dec 27 — the boss arenas reworked (src/js/27zzzzZZb-arena1227.js). Run after node build.mjs: python3 tests/test_arena1227.py [--realm 1]"""
import os, sys, json
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import harness
res = []
def check(n, ok, info=''):
    res.append(bool(ok)); print(('  \u2713 ' if ok else '  \u2717 ') + n + (('  ' + str(info)[:300]) if info != '' else ''), flush=True)
SEC = int(sys.argv[sys.argv.index('--realm') + 1]) if '--realm' in sys.argv else 1
LAUNCH = """((sec)=>{ var ws=game.scene.getScene('World'), ps=ws.playerState; ps.godMode=true; ps.completedQuests=[];
  var site=ws.wd.sites.find(s=>s.type==='dungeon'&&s.section===sec); var mf=site.floors||{1:3,2:4,3:5,4:6}[sec];
  ws.scene.sleep('World'); ws.scene.launch('Dungeon',{site:site,floor:mf-1,maxFloors:mf,worldScene:ws,theme:'dungeon'}); return site.name||site.type; })(%d)"""
D = "game.scene.getScene('Dungeon')"
with harness.game(new=True, painted=True, w=1280, h=800) as g:
    g.wait(3500)
    check('the module is on', g.js("typeof ZAR!=='undefined'&&ZAR.on"))
    # 4 · sizes (Kris: C)
    s = g.js("({gk:ZAR.heroTimes('boss_goblin_king'), surt:ZAR.heroTimes('surt_6'), grim:ZAR.heroTimes('grim_1'), drake:ZAR.heroTimes('bf_drakeling'), all:BOSS_SLOT_LIST.map(function(k){ return [k,ZAR.heroTimes(k)]; })})")
    bad = [a for a in s['all'] if a[1] and (a[1] > (4.51 if a[0].startswith(('surt_', 'grim_')) else 3.51))]
    check('every boss at most 3.5x the hero (the final forms at most 4.5x)', not bad, bad[:6])
    check('Surtharn\'s last form 4.5x, Grubnash 3.5x or less', 4.4 < s['surt'] <= 4.51 and s['gk'] <= 3.51, {k: round(v, 2) for k, v in s.items() if k != 'all'})
    # 6 · rectangular second-phase arenas
    sh = g.js("(()=>{ var out={}; ['round','ring','moat','islands','bridge','cross','terraces','hall'].forEach(function(k){ var W=30,H=26,c={W:W,H:H,g:new Uint8Array(W*H),hazard:new Uint8Array(W*H),R:rngOf?{i:function(a,b){ return a+Math.floor(Math.random()*(b-a+1)); }}:null}; for(var y=0;y<H;y++)for(var x=0;x<W;x++)if(x<2||y<2||x>=W-2||y>=H-2)c.g[y*W+x]=1; _BP_SHAPES[k](c); var x0=99,y0=99,x1=-1,y1=-1,n=0; for(var y=0;y<H;y++)for(var x=0;x<W;x++)if(!c.g[y*W+x]){ n++; x0=Math.min(x0,x); y0=Math.min(y0,y); x1=Math.max(x1,x); y1=Math.max(y1,y); } out[k]={rect:n===(x1-x0+1)*(y1-y0+1), box:[x0,y0,x1,y1]}; }); return out; })()")
    check('second-phase arenas have rectangular borders (all eight shapes)', all(v['rect'] for v in sh.values()), sh)
    # the site's last floor
    print('  site:', g.js(LAUNCH % SEC)); g.wait(6000)
    st = g.js("(()=>{ var d=%s; var R=ZAR.rect(d); var P=R&&ZAR.px(R); var other=(d.monsters||[]).filter(m=>!m.dead&&!ZAR.fight(m)&&P&&m.x>P.x0-64&&m.x<P.x1+64&&m.y>P.y0-64&&m.y<P.y1+64).length; return {R:R, dorm:(d._zarDorm||[]).length, visBoss:(d.monsters||[]).filter(m=>m.isBoss&&!m.dead).length, other:other, hud:(document.getElementById('boss-hud')||{style:{}}).style.display, lock:!!d._zarLock, zoom:d.cameras.main.zoom}; })()" % D)
    check('the floor knows its arena rectangle', st['R'], st)
    check('at most 3 other monsters in the arena (point 1)', st['other'] <= 3, st['other'])
    check('the boss is not there before you walk in (point 2)', st['dorm'] >= 1 and st['visBoss'] == 0 and st['hud'] in ('none', ''), st)
    check('not locked, normal zoom before you walk in', not st['lock'] and abs(st['zoom'] - 1.6) < 0.05, st)
    # walk in: put the hero just inside the arena's middle
    g.js("(()=>{ var d=%s; if(typeof ZS147G!=='undefined'&&ZS147G.pz&&ZS147G.pz(d))ZS147G.st(d).solved=true; })()" % D)      # Dec 29 (E-R12): the boss waits for the floor's puzzle — solved first
    g.js("(()=>{ var d=%s, R=ZAR.rect(d), P=ZAR.px(R); d.px=(P.x0+P.x1)/2; d.py=(P.y0+P.y1)/2+TILE*2; d.pCont.setPosition(d.px,d.py); })()" % D)
    g.wait(400)
    a = g.js("(()=>{ var d=%s; return {dorm:!!d._zarDorm, lock:!!d._zarLock, wall:(d._zarWall||[]).length}; })()" % D)
    check('walking in: the boss appears, the arena locks, the rune wall rises (points 2, 3)', not a['dorm'] and a['lock'] and a['wall'] >= 3, a)
    g.wait(2600)
    b = g.js("(()=>{ var d=%s, b=d.monsters.find(m=>m.isBoss&&!m.dead), R=ZAR.rect(d), F=d._dngFogExplored, hid=0; for(var y=R.y0;y<=R.y1;y++)for(var x=R.x0;x<=R.x1;x++)if(!F[y*DW+x])hid++; return {boss:b?b.def.name:null, alpha:b&&b.cont.alpha, zoom:d.cameras.main.zoom, hidden:hid, intro:!!d._bmIntro}; })()" % D)
    check('the boss is in the fight, fully shown, with its title card', b['boss'] and b['alpha'] > 0.95 and b['intro'], b)
    check('the camera 25% closer (2.0) (point 3)', abs(b['zoom'] - 2.0) < 0.06, b['zoom'])
    check('the whole arena revealed (point 5)', b['hidden'] == 0, b['hidden'])
    g.shot('/tmp/claude-0/arena/locked.png')
    # nobody crosses the wall
    w = g.js("(()=>{ var d=%s, L=d._zarLock; return {out:d._heroGoD(L.x0-20,(L.y0+L.y1)/2), outR:d._heroGoD(L.x1+20,(L.y0+L.y1)/2), monOut:d._canGoD(L.x1+16,(L.y0+L.y1)/2), inn:d._heroGoD((L.x0+L.x1)/2,(L.y0+L.y1)/2)}; })()" % D)
    check('the rune wall stops the hero and the monsters; inside is free', not w['out'] and not w['outR'] and not w['monOut'] and w['inn'], w)
    # the boss falls: the lock lifts
    g.js("(()=>{ var d=%s; d._bossDefeated=true; })()" % D); g.wait(1200)
    u = g.js("(()=>{ var d=%s; return {lock:!!d._zarLock}; })()" % D)
    check('when the boss falls, the wall fades and the lock lifts', not u['lock'], u)
    errs = [e for e in g.errs if 'favicon' not in e][:5]
    check('no page errors', not errs, errs)
print('\n%d/%d passed' % (sum(res), len(res)))
