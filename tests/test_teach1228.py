"""Dec 28, evening — src/js/27zzzzZZh-teach1228.js (Kris's Lab answers). Run after node build.mjs:
    QOZ_INDEX=dist/play/index.html python3 tests/test_teach1228.py
Bible T-R1 (every key element taught by a person, in their own voice; a lesson about doing waits for you to do it), T-R2 (equipping),
the fjord folk (names, four greetings, ten lines each), the fires (the feast hall's option C)."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import harness
res = []
OUT = os.environ.get('QOZ_SHOTS', '/tmp/claude-0/t1228')
os.makedirs(OUT, exist_ok=True)
def check(n, ok, info=''):
    res.append(bool(ok)); print(('  \u2713 ' if ok else '  \u2717 ') + n + (('  ' + str(info)[:300]) if info != '' else ''), flush=True)
SPY = "(()=>{ window._said=window._said||[]; if(!ZDLG._spy){ var s0=ZDLG.say; ZDLG.say=function(n,t){ window._said.push(n+': '+t); return s0.apply(this,arguments); }; ZDLG._spy=1; } })()"
def adv(g, n=6):
    for _ in range(n):
        g.js("(()=>{ try{ if(ZDLG.open){ var gi=[].slice.call(document.querySelectorAll('#zdlg .zd-extra button')).find(x=>/Got it/.test(x.textContent)); if(gi){ gi.click(); return; } if(document.querySelector('#zdlg .zd-extra button'))return; var b=document.querySelector('#zdlg .zd-box'); if(b){ b.click(); b.click(); } } }catch(e){} })()"); g.wait(420)
def said(g): return g.js("(window._said||[]).join(' | ')") or ''

with harness.game(painted=True, w=1280, h=760) as g:
    g.wait(4500)
    check('the module is on', g.js("typeof ZT28!=='undefined'&&ZT28.on&&typeof ZFJF!=='undefined'&&typeof ZFIRE1228!=='undefined'"))
    g.js(SPY)
    # ── 1 · the equip lesson in the armory ──
    g.js("""(()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState, S=ZF170.st(ps); S.err=1; S.arm=0; S.drill=0; S.sw=0; ps.inventory=(ps.inventory||[]).filter(function(i){ return i!=='iron_sword'; }); ps.equip.lHand=null; ps.equip.shield=null; ps.gold=200; var L=ZLES.seen(ps); delete L.equip; ps.eqLine={}; ZD28.dlgClear(); window._said=[];
      var b=ws.buildings.find(function(b){ return b.type==='armory'; }); ws._enterBuilding(b); return 1; })()""")
    g.wait(2500); adv(g, 6); g.wait(600)
    g.js("(()=>{ var bs=[].slice.call(document.querySelectorAll('#zdlg .zd-extra button')); var b=bs.find(function(x){ return /Buy the iron sword/.test(x.textContent); }); if(b)b.click(); })()"); g.wait(900)
    for _ in range(6):
        if 'Iron does nothing' in said(g): break
        adv(g, 1)
    s = said(g)
    check('bought and not worn: the seller says "Iron does nothing in a pack"', 'Iron does nothing in a pack' in s, s[-160:])
    adv(g, 2); g.wait(900)
    r = g.js("(()=>{ var a=document.getElementById('zt28-arrow'); return {inv:ZT28.invOpen(), pulse:!!document.querySelector('#modal-inventory .zt28-pulse'), slot:!!document.querySelector('#modal-inventory .zt28-slot'), arrow:a&&a.style.display!=='none'?a.textContent:'', step:game.scene.getScene('Building')._zbr.step, task:(document.getElementById('zt28-task')||{}).textContent||''}; })()")
    check('the pack opens by itself; the sword pulses gold with "Click it, then Equip"; its slot glows', r['inv'] and r['pulse'] and r['slot'] and 'Click it, then Equip' in r['arrow'], r)
    check('Brask waits: no swing lesson while the sword is in the pack', r['step'] != 'swing', r['step'])
    g.shot(OUT + '/equip_pack.png')
    for _ in range(4):
        g.js("ZINV.pick('iron_sword')"); g.wait(600)
        if g.js("!!document.querySelector('#modal-inventory .ir-equip.zt28-btn')"): break
    r = g.js("(()=>{ var a=document.getElementById('zt28-arrow'); return {arrow:a?a.textContent:'', btn:!!document.querySelector('#modal-inventory .ir-equip.zt28-btn')}; })()")
    check('the sword picked: the arrow moves to the Equip button', 'Click Equip' in r['arrow'] and r['btn'], r)
    g.shot(OUT + '/equip_button.png')
    g.js("(()=>{ var b=document.querySelector('#modal-inventory .ir-equip.zt28-btn'); if(b)b.click(); })()"); g.wait(900)
    s = said(g); worn = g.js("game.scene.getScene('World').playerState.equip.lHand")
    check('worn: "There — that\'s how it\'s done …"; the gold marks are gone', worn == 'iron_sword' and 'how it\'s done' in s and not g.js("!!document.querySelector('.zt28-pulse,#zt28-arrow')"), [worn, s[-120:]])
    adv(g, 2); g.wait(800)
    st = g.js("game.scene.getScene('Building')._zbr.step")
    check('the pack stays open, and Brask still waits until it is closed', g.js("ZT28.invOpen()") and st != 'swing', st)
    g.js("closeModal('inventory')"); g.wait(1500); adv(g, 1)
    r = g.js("(()=>{ var ps=game.scene.getScene('World').playerState; return [game.scene.getScene('Building')._zbr.step, !!ZLES.seen(ps).equip]; })()"); s = said(g)
    check('the pack closed: Brask goes on to the swing ("Now you look like a soldier"); the lesson is in Training', r == ['swing', True] and 'look like a soldier' in s, [r, s[-120:]])
    # a later first buy at another counter: one line from its keeper
    g.js("(()=>{ var ps=game.scene.getScene('World').playerState; ZDLG._q=[]; if(ZDLG.open&&ZDLG.close)ZDLG.close(); window._said=[]; ps.gold=500; ps.eqLine={}; })()"); g.wait(400)
    g.js("(()=>{ var id=Object.keys(ITEMS).find(function(k){ var I=ITEMS[k]; return I.slot==='shield'&&I.buy; }); window._buyItem(id, ITEMS[id].buy); })()"); g.wait(900)
    s = said(g)
    check('a later first piece: one line from the keeper, no second walkthrough', 'Remember — iron does nothing in a pack' in s and not g.js("!!ZT28.eq"), s[-120:])
    g.js("(()=>{ ZDLG._q=[]; try{ if(ZDLG.open&&ZDLG.close)ZDLG.close(); }catch(e){} var B=game.scene.getScene('Building'); if(B&&[5,6].indexOf(B.sys.settings.status)>=0&&B._exitBuilding){ B.scene.resume(); B._exitBuilding(); } })()"); g.wait(2500)
    g.js("ZD28.dlgClear()"); g.wait(1000)
    check('back outdoors for the next part', g.js("(()=>{ var B=game.scene.getScene('Building'); return !B||[5,6].indexOf(B.sys.settings.status)<0; })()"), g.js("game.scene.getScenes(true).map(s=>s.sys.settings.key)"))
    # ── 2 · the voices ──
    r = g.js("(()=>{ var o={}; ZT28.VOICE.forEach(function(V){ var L=ZLES.byId(V[0]); o[V[0]]=L?(L[6]||L[7]):null; }); return o; })()")
    want = {'potion': 'npc_apothecary', 'rest': 'npc_tavern', 'camp': 'vf_guard', 'bow': 'npc_armory', 'elements': 'npc_apothecary', 'season': 'vf_elder', 'waystone': 'vf_elder', 'glimmer': 'vf_glass', 'spell': 'npc_apothecary', 'mount': 'npc_stables', 'sky': 'crafts_4', 'forges': 'crafts_3', 'hearth': 'crafts_3'}
    check('every lesson that fell to Oswin has its own teacher', all(r.get(k) == v for k, v in want.items()), {k: r.get(k) for k in want})
    nos = g.js("ZLES.L.filter(function(L){ return !L[6]&&!L[7]; }).map(function(L){ return L[0]; })")
    check('only the guild\'s own lessons are still Oswin\'s', set(nos) <= {'move', 'map', 'guild', 'bed', 'bed_fall', 'sites', 'inside', 'death', 'ward', 'level', 'shield', 'roll', 'godsbane', 'asgard', 'mira', 'shop', 'crafts'}, nos)
    # a doing lesson waits: the spell
    g.js("(()=>{ ZLES.on=true; var ps=game.scene.getScene('World').playerState; ps.equip.spell=ps.equip.spell||'frost_bolt'; ps.mana=50; delete ZLES.seen(ps).spell; ZLES._lastT=0; ZLES._hurtT=0; ps.lesQ=[]; ZD28.dlgClear(); window._said=[]; ZLES.teach('spell'); })()"); g.wait(900)
    s = said(g)
    check('Morwen teaches the spell', 'Morwen' in s and 'X casts' in s, s[-140:])
    adv(g, 2); g.wait(700)
    t = g.js("(document.getElementById('zt28-task')||{}).textContent||''")
    check('it waits for you: "Cast your spell — X" stays at the top', 'Cast your spell' in t and g.js("ZT28.waitOn&&ZT28.waitOn.id") == 'spell', t)
    g.js("game.scene.getScene('World').playerState.mana-=10"); g.wait(900)
    s = said(g)
    check('cast: Morwen answers, and the task line goes', 'Feel that tingle' in s and not g.js("!!document.getElementById('zt28-task')"), s[-100:])
    adv(g, 2)
    # the new lessons
    def lesson(prep, key, who, word):
        g.js("(()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState; delete ZLES.seen(ps)['" + key + "']; ZLES._lastT=0; ZLES._hurtT=0; ps.lesQ=[]; ZD28.dlgClear(); window._said=[]; " + prep + " })()")
        for _ in range(8):
            g.wait(600)
            if g.js("!!ZLES.seen(game.scene.getScene('World').playerState)['" + key + "']"): break
        s = said(g); adv(g, 2); return s
    s = lesson("ps.seasNow=ps.seasNow||'sp'; ps.seasStart=Math.floor(ps.gday||0);", 'festival', 'Elder Runa', 'ribbon')
    check('a festival: Elder Runa says what it is for (the board, the games, the ribbon)', 'Elder Runa' in s and 'ribbon' in s and 'board by the well' in s, s[-160:])
    g.js("(()=>{ var ps=game.scene.getScene('World').playerState; ps.seasStart=null; })()")
    s = lesson("ZLES.seen(ps).mount=1; ps.ownedMounts=(ps.ownedMounts||[]).concat(['alligator']);", 'keymount', 'Hana', 'Fernheim')
    check('a mount from a boss dungeon: Hana says which ground of the next realm it crosses', 'Hana' in s and 'Alligator' in s and 'Fernheim' in s, s[-200:])
    s = lesson("ps.secrets={x1:1};", 'secrets', 'Fenwick', 'glint')
    check('the first secret: Old Fenwick explains the secrets', 'Fenwick' in s and 'glint' in s, s[-120:])
    # ── 3 · the fires: the feast hall's drawn flames on the village's fires ──
    g.js("ZLES.on=false; ZD28.dlgClear()")
    g.js("(()=>{ var ws=game.scene.getScene('World'), p=ws.player; var A=ws.children.list.filter(function(o){ return o.type==='Image'&&o.texture&&ZFIRE28.KEYS.test(o.texture.key||'')&&o.visible; }); A.sort(function(a,b){ return Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y); }); var o=A[0]; if(o){ p.x=o.x+40; p.y=o.y+230; window._fireAt=[o.x,o.y,o.texture.key]; } })()")
    for _ in range(8):
        g.wait(600); g.js("ZD28.dlgClear()")
    r = g.js("(()=>{ var F=ZFIRE1228.L.filter(function(f){ return f.parts[0].o.visible; }); var f=F[0]; if(!f)return {n:ZFIRE1228.L.length, at:window._fireAt}; var t=f.parts.filter(function(e){ return e.k==='f'; })[0]; return {n:ZFIRE1228.L.length, vis:F.length, key:f.src.texture.key, sy:t.o.scaleY, at:window._fireAt}; })()")
    g.wait(500); sy2 = g.js("(()=>{ var F=ZFIRE1228.L.filter(function(f){ return f.parts[0].o.visible; }); var f=F[0]; if(!f)return null; return f.parts.filter(function(e){ return e.k==='f'; })[0].o.scaleY; })()")
    check('the fires burn with drawn flames that move (the feast hall\'s option C)', r.get('vis', 0) > 0 and sy2 is not None and abs(sy2 - r['sy']) > 1e-4, [r, sy2])
    g.shot(OUT + '/fire.png')
    # ── 4 · the fjord folk ──
    g.js("ZFJ.sb(3,'fjord')")
    for _ in range(40):
        g.wait(1000)
        if g.js("(()=>{ var I=game.scene.getScene('Island'); return !!(I&&I._islNPCs&&I._islNPCs.length); })()"): break
    for _ in range(5):
        g.wait(600); g.js("ZD28.dlgClear()")
    r = g.js("(()=>{ var L=[].slice.call(document.querySelectorAll('.dtx')).map(e=>e.textContent); return L.filter(t=>/Halvor|Gyda|Trader|Well-keeper/.test(t)); })()")
    check('Ironwall\'s trader and well-keeper wear their names (Halvor, Gyda)', 'Halvor' in r and 'Gyda' in r and 'Trader' not in r, r)
    g.js("ZD28.dlgClear(); ZLES.on=false")
    g.js("(()=>{ window._said=[]; var I=game.scene.getScene('Island'), n=I._islNPCs.find(function(n){ return n.kind==='trader'; }); I.player.x=n.x; I.player.y=n.y+38; })()")
    for _ in range(3):
        g.wait(500); g.js("(()=>{ ZD28.dlgClear(); var I=game.scene.getScene('Island'); if(I.sys.settings.status===6)I.scene.resume(); })()")
    p = g.js("(()=>{ var I=game.scene.getScene('Island'), n=I._islNPCs.find(function(n){ return n.kind==='trader'; }); var L=[].slice.call(document.querySelectorAll('.dtx')).map(e=>e.textContent); return L.filter(t=>/\\[Tab\\]/.test(t)).concat([[I.player.x|0,I.player.y|0,n.x|0,n.y|0].join(',')]); })()")
    check('the prompt says "[Tab] Talk to Halvor"', any('Talk to Halvor' in t for t in p), p)
    lines = []
    for i in range(3):
        g.js("(()=>{ var I=game.scene.getScene('Island'); ZFJF.talk(I,3,'trader'); })()"); g.wait(700)
        lines.append(g.js("(window._said||[]).slice(-1)[0]||''"))
        opts = g.js("[].slice.call(document.querySelectorAll('#zdlg .zd-extra button')).map(b=>b.textContent)")
        if i == 0: check('he talks first, then offers Trade or Goodbye', any('Trade' in o for o in opts) and any('Goodbye' in o for o in opts), opts)
        g.js("(()=>{ var b=[].slice.call(document.querySelectorAll('#zdlg .zd-extra button')).find(x=>/Goodbye/.test(x.textContent)); if(b)b.click(); })()"); g.wait(500); adv(g, 1)
    D = g.js("ZFJF.P[3].trader")
    check('a greeting first, then a line of his story each time you talk again', lines[0].endswith(D['g'][0]) and lines[1].endswith(D['s'][0]) and lines[2].endswith(D['s'][1]), lines)
    n = g.js("(()=>{ var o={}; [1,2,3,4].forEach(function(q){ ['trader','well'].forEach(function(k){ var d=ZFJF.P[q][k]; o[d.n]=[d.g.length,d.s.length]; }); }); return o; })()")
    check('eight fjord folk, each with 4 greetings and 10 lines of their own', len(n) == 8 and all(v == [4, 10] for v in n.values()) and 'Svala' in n and 'Kolfinna' in n, n)
    g.shot(OUT + '/fjord.png')
    errs = [e for e in g.errs if 'favicon' not in e and 'GL Driver' not in e and '404' not in e]
    check('no page errors', not errs, errs[:3])
print('%d passed, %d failed' % (sum(res), len(res) - sum(res))); sys.exit(0 if all(res) else 1)
