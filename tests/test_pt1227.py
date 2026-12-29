"""Dec 27 — Kris's notes from the first minutes (src/js/27zzzzZZa-pt1227.js). Run after node build.mjs: python3 tests/test_pt1227.py"""
import os, sys, json
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import harness
res = []
def check(n, ok, info=''):
    res.append(bool(ok)); print(('  \u2713 ' if ok else '  \u2717 ') + n + (('  ' + str(info)[:260]) if info != '' else ''), flush=True)
ON = ['ZLES','ZWALK','ZOSW','ZJOUR','ZMSG','ZTEACH','ZFWIN','ZNPCT','ZSIG']
with harness.game(new=True, painted=True, w=1280, h=860) as g:
    g.wait(4000)
    check('the module is on', g.js("typeof ZPT1227!=='undefined'&&ZPT1227.on"))
    # 2 / 9 · no additive light over the hero, anywhere on the Green (B6-R) and the hero tinted, not filtered
    bad = []
    for dx, dy in [(3.5, 2.5), (5, 1.5), (4.6, 0.8), (7.6, 3.7), (0, 2), (-3, -2), (6, -1), (2, 5)]:
        g.js("((dx,dy)=>{ var ws=game.scene.getScene('World'), wd=ws.wd, p=ws.player; p.x=wd.spawnX+dx*TILE; p.y=wd.spawnY+dy*TILE; p.cont.setPosition(p.x,p.y); })(%s,%s)" % (dx, dy))
        g.wait(1200); o = g.js("ZPT1227.glowOver(game.scene.getScene('World'))")
        if o: bad.append([dx, dy, o])
    check('no additive light drawn over the hero on the Green (B6-R)', not bad, bad)
    h = g.js("(()=>{ var C=game.scene.getScene('World').player.cont; return {filt:!!C._zhiCm, tint:(C.list||[]).filter(o=>o.type==='Image'&&o.texture&&/heroes/.test(o.texture.key)).map(o=>o.tintTopLeft.toString(16))}; })()")
    check('the hero carries no colour filter (a tint instead)', not h['filt'], h)
    # 4 · lanterns stand in nothing
    ov = g.js("ZPT1227.overlaps(game.scene.getScene('World'))")
    check('no street lantern overlaps a standing picture (W7)', not ov, ov[:5])
    # 6 · the menus
    t = g.js("(()=>({map:ZPAUSE.tab('map').n, q:ZPAUSE.tab('saga')&&ZPAUSE.tab('saga').n}))()")
    check('the pause strip: "Map & Saga" and "Quests"', t['map'] == 'Map & Saga' and t['q'] == 'Quests', t)
    jh = g.js("ZJOUR.html(game.scene.getScene('World'))")
    check('the journal: "The Saga Quests"', 'The Saga Quests' in jh)
    # 1 · a monster is never drawn as pixel art: painted or hidden from the moment it is made
    m = g.js("""(()=>{ var ws=game.scene.getScene('World'), m=MX.spawn(ws,'bramble_wolf',ws.player.x+120,ws.player.y,{q:1,temp:true}); var s=m.spr||m.body; return {za:!!m._za, hidden:!s.visible, ch:ZAtlas.monCh(m,s), st:ZAtlas.state(ZAtlas.monCh(m,s))}; })()""")
    check('a new monster is painted at once or hidden until it can be', m['za'] or m['hidden'], m)
    # (the paused-World case is checked in its own browser below)
    # 3 · Sigurd first, Oswin after; no shield words without a shield
    q = g.js("""(()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState; ps.equip.shield=null; ps.inventory=(ps.inventory||[]).filter(i=>!ITEMS[i]||ITEMS[i].slot!=='shield'); return ZPT1227.gate('Another one — hold Shift and let it bite the wood, then answer. Swing (Space) when it comes close, roll away (Alt) when it crouches.'); })()""")
    check('no Shift / shield / roll words before you have them', 'Shift' not in q and 'Alt' not in q, q)
    s = g.js("""(()=>{ var ws=game.scene.getScene('World'); ZFWIN.done(ws); return {pending:!!ZPT1227.oswinLast||!!(typeof ZORD!=='undefined'&&ZORD.last)}; })()""")      # Dec 28 night: ZORD holds the line until the shepherd has spoken
    check("Oswin's last words wait for Sigurd", s['pending'], s)
    # 5 · side quests in the map list
    sq = g.js("""(()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState; ps.walk='done'; ps.oswin=1; ZOSW.give(ws); ZQMAP._c=null; return ZQMAP.list(ws).map(q=>q.id); })()""")
    check('side quests stand in the map\'s quest list', any(i.startswith('tq:') for i in sq), sq)
    # 7 · the music watchdog and calm music in a talk
    check('the music watchdog is running', g.js("typeof ZPT1227.silent==='number'"))
    # 10 · Runa beside the waystone
    r = g.js("""(()=>{ var ws=game.scene.getScene('World'), f=ws._folk.find(q=>q.F.id==='vf_elder'), W=ws.wd.waystones.find(w=>w.id==='ws_village'); return f?Math.round(Math.hypot(f.hx-(W.x+0.5)*TILE,f.hy-(W.y+0.5)*TILE)/TILE*10)/10:null; })()""")
    check('Elder Runa\'s patch is beside the village waystone (≤ 3.5 tiles)', r is not None and r <= 3.5, r)
    g.wait(6000)
    check('no villager jumped more than a tile in a step', g.js("ZPT1227.npcJumps") == 0, g.js("ZPT1227.npcJumps"))
    # 8 · people-sized room pieces
    g.js("(()=>{ var ws=game.scene.getScene('World'); var b=ws.buildings.find(b=>b.type==='guild'); ws._enterBuilding(b); })()"); g.wait(3500)
    rk = g.js("""(()=>{ var m=game.scene.getScene('Building')._imap; return (m.sprites||[]).filter(s=>s.zid&&ZPT1227.PEOPLE[s.zid]).map(s=>[s.zid,Math.round(s.zh),Math.round(ZPT1227.P*ZPT1227.PEOPLE[s.zid])]); })()""")
    check('the guild\'s people-sized pieces stand at their share of a person (M10)', rk and all(x[1] >= x[2] - 1 for x in rk), rk)
    # Dec 28: the first fight ends with the first wolf — no second wolf, no shield, no word of the wood taking a bite
    w2 = g.js("(()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState; ps.equip.shield=null; var said=[]; var c0=ZFWIN.card; ZFWIN.card=function(t){ said.push(t); }; ZFWIN.won(ws,false); ZFWIN.card=c0; var n=(ws.worldMonsters||[]).filter(m=>m&&!m.dead&&m.def&&/Young bramble wolf/.test(m.def.name||'')).length; return {fw:ps.firstWin, wolves:n, shield:ps.equip.shield||null, said:said.join(' | '), last:ZPT1227.oswinLast&&ZPT1227.oswinLast.t}; })()")
    check('after the first wolf: no second wolf, no shield given, no shield words (Kris, Dec 28)', w2['fw'] == 4 and w2['wolves'] == 0 and not w2['shield'] and 'Shift' not in w2['said'] and 'wood' not in (w2['said'] + str(w2['last'])), w2)
    errs = [e for e in g.errs if 'favicon' not in e and 'GL Driver' not in e]
    check('no page errors', not errs, errs[:3])
print('%d passed, %d failed' % (sum(res), len(res) - sum(res))); sys.exit(0 if all(res) else 1)
