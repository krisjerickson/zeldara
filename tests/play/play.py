"""The steps of a full playthrough (see robot.py).   python3 tests/play/play.py P1 [--from step] [--only a,b] [--budget minutes]"""
import sys, os, json, time, traceback
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from robot import *

def arg(k, d=None): return sys.argv[sys.argv.index(k) + 1] if k in sys.argv else d

# ── the beginning ──
def s_title(b):
    c = b.cfg; b.wait(2500); b.shot('title'); b.el('A1', 'I3')
    if c['start'] == 'title':
        b.g.page.mouse.click(980, 290); b.wait(900); b.g.page.keyboard.type('Robot'); b.shot('newplayer'); b.key('Enter'); b.wait(900)
        for i in range(12):      # name → slot → hero → difficulty, each by its own button
            if b.js("game.scene.isActive('World')||game.scene.isActive('Boot')"): break
            t = b.js("(f=>{ var m=document.getElementById('zp-modal'), B=[...document.querySelectorAll('#zp-modal button, #zp-modal .zp-slot, #zp-modal [data-hero], #zp-modal .zp-hero')].filter(b=>b.offsetParent&&!b.disabled&&!/cancel|back|delete|import|export|rename/i.test(b.textContent)); if(!B.length)return null; var w=B.find(b=>/begin quest/i.test(b.textContent))||B.find(b=>(f?/Zola/:/Zoldor/).test(b.textContent)&&!/and/.test(b.textContent))||B.find(b=>/wayfarer/i.test(b.textContent))||B.find(b=>/start|begin|next|play|new game/i.test(b.textContent))||B[0]; w.click(); return w.textContent.trim().slice(0,40); })", c['hero'] == 'f')
            b.say('title-click', what=t); b.wait(900)
            if i in (1, 2, 3): b.shot('title_step%d' % i)
        b.el('A2', 'A3', 'B1')
    if not b.until("game.scene.isActive('World')||game.scene.isPaused('World')", 6):
        b.js("(()=>{ var r=ZSave.addPlayer('Robot'), p=r.player||ZSave.players()[0]; ZSave.choose(p.id,1); })()")
        b.js("(h=>{ try{ localStorage.setItem('qoz_hero',h); }catch(e){} game.scene.getScene('Title').scene.start('Boot',{newGame:true,hero:h}); })", c['hero']); b.until("!!(game.scene.getScene('World').player)", 40)
    b.wait(3000); b.js(JSLIB); b.shot('opening')
    seen = b.settle(60, quiet=2500); b.say('opening', ui=seen); b.js("(h=>{ var ps=RB.ps(); ps.hero=h; ps.difficulty=1; })", c['hero']); b.el('H1', 'I1', 'A4', 'A5'); b.draw(False)
def s_firstwalk(b):
    """Oswin on the Green: walk, three swings, the map, to the guild, Runa"""
    if b.cfg['start'] != 'title': b.js("(()=>{ try{ ZWALK.done(RB.ps()); }catch(e){} })()"); return
    b.js("(()=>{ ZWALK._born=Date.now()-20000; })()"); b.until("RB.ps().walk==='hi'||ZDLG.open", 40); b.shot('oswin_hello'); b.settle(20)
    st = [b.js("RB.ps().walk")]; b.g.hold('ArrowRight', 900); b.g.hold('ArrowDown', 700); b.wait(900); b.settle(15); st.append(b.js("RB.ps().walk"))
    for _ in range(4): b.key('Space'); b.wait(650)
    b.wait(800); b.settle(15); st.append(b.js("RB.ps().walk"))
    if st[-1] == 'wolf':      # the wolf at the sheep: three hits, the shield, the second wolf
        for _ in range(4):
            W = b.js("(()=>{ var W=ZFWIN.W, m=W&&W.m; if(m&&!m.dead)return [m.x,m.y]; var P=ZFWIN.pen(game.scene.getScene('World')); return [P.x+100,P.y+90]; })()"); b.go(W[0], W[1], 'pen', 3); b.wait(700); b.shot('wolf') if _ == 0 else None; b.fight(12); b.settle(10); b.wait(1500)
            st.append(b.js("RB.ps().walk+'/'+RB.ps().firstWin"))
            if b.js("RB.ps().walk") != 'wolf': break
    t = time.time()
    while time.time() - t < 75 and b.js("RB.ps().walk") == 'follow':
        p = b.js("ZWALK._ow?[ZWALK._ow.x,ZWALK._ow.y]:null")
        if p: b.walk(p[0], p[1], 4, 60)
        b.wait(300); b.settle(8, quiet=250)
    st.append(b.js("RB.ps().walk")); b.shot('at_the_guild'); b.tab(1500); b.settle(25); st.append(b.scene())
    if b.scene().startswith('Building'): b.room_visit('guild')
    st.append(b.js("RB.ps().walk")); r = b.js("(()=>{ var R=(RB.sc()._villageNPCs||[]).find(n=>n.id==='vf_elder'); return R?[R.x,R.y]:null; })()")
    if r and st[-1] == 'runa': b.go(r[0], r[1] + 26, 'runa'); b.tab(900); b.shot('runa'); b.settle(20)
    st.append(b.js("RB.ps().walk")); b.say('firstwalk', steps=st)
    if st[-1] != 'done': b.finding('S3', 'H1', 'robot: the first walk ended at "%s" (steps %s)' % (st[-1], st)); b.js("(()=>{ try{ ZWALK.done(RB.ps()); ZWALK.unspawn(RB.sc()); }catch(e){} })()")
    b.el('B2', 'B3', 'H1', 'D11')

# ── the village ──
def room_visit(b, t):
    """inside: to the keeper, Tab, buy the first thing you can pay, close, out by the door"""
    rec = dict(room=t); b.wait(500); b.settle(12); rec['size'] = b.size('room ' + t); b.shot('room_' + t)
    n = b.js("(()=>{ var s=RB.sc(); return [s.npcX,s.npcY]; })()")
    if n and n[0] and n[0] > 0:
        w = b.walk(n[0], n[1] + 40, 9, 22); rec['walk'] = w['ok']; rec['prompt'] = b.js("RB.prompt()"); g0 = b.js("RB.ps().gold"); b.tab(700)
        t0 = time.time(); said = 0
        while time.time() - t0 < 14 and b.js("ZDLG.open"):
            o = b.js("(()=>{ var B=[...document.querySelectorAll('#zdlg button,.zd button,.zd-x')].filter(b=>b.offsetParent&&/shop|wares|buy|trade|show|forge|see|rest|browse|look/i.test(b.textContent)); if(B[0]){ var t=B[0].textContent; B[0].click(); return t; } return null; })()"); rec['counter'] = o or rec.get('counter')
            if not o: b.key('Space'); 
            said += 1; b.wait(380)
        b.wait(500); ui = b.js("RB.ui()"); rec['ui'] = ui
        if any(u.startswith('modal') for u in ui):
            b.shot('counter_' + t); bought = b.js("(()=>{ var B=[...document.querySelectorAll('.si-buy')].filter(b=>b.offsetParent&&!b.disabled&&/buy/i.test(b.textContent)); if(!B[0])return null; var r=B[0].closest('.shop-item'), n=r&&r.textContent.trim().slice(0,40); B[0].click(); return n||'bought'; })()"); b.wait(350)
            rec['bought'] = bought; rec['paid'] = g0 - b.js("RB.ps().gold"); b.el('G9')
            if bought and rec['paid'] <= 0: b.finding('S2', 'G9', 'buying in the %s took no gold (%s)' % (t, bought))
        b.settle(12)
    if t == 'house':
        bed = b.js("(()=>{ var s=RB.sc(), m=s._imap; return m&&(m.bed||m.npc)?{b:m.bed,n:[s.npcX,s.npcY]}:null; })()"); rec['bed'] = bed
        for i in range(8):
            p = b.js("RB.prompt()")
            if 'Rest' in p or 'Sleep' in p or 'bed' in p.lower(): break
            q = b.js("i=>{ var s=RB.sc(), a=i/8*6.283, f=RB.free(s.npcX+Math.cos(a)*44,s.npcY+Math.sin(a)*40,0,2); if(f)RB.set(f[0],f[1]); return f; }", i); b.wait(300)
        rec['bedprompt'] = b.js("RB.prompt()"); sl = b.js("RB.ps().slept||0"); b.js("RB.ps().hp=1"); b.key('Tab', 90); b.wait(900); b.shot('bed_in'); b.wait(2200); b.shot('bed_sleep'); b.until("!RB.sc()._resting", 20); b.shot('bed_out')
        rec['slept'] = b.js("RB.ps().slept||0") > sl; rec['healed'] = b.js("RB.ps().hp===RB.ps().maxHp"); b.el('B12', 'D4'); b.size('after the bed')
        if not rec['slept']: b.finding('S3', 'B12', 'robot: the bed did not answer (prompt "%s")' % rec['bedprompt'])
    for _ in range(3):
        if not b.scene().startswith('Building'): break
        b.settle(8); e = b.js("[RB.sc()._imap.spawn.x, 300]"); b.walk(e[0], 262, 6, 14); b.g.hold('ArrowDown', 900); b.wait(400)
    rec['out'] = b.js("game.scene.isActive('World')||game.scene.isPaused('World')")
    if not rec['out']: b.finding('S2', 'D2', 'could not walk out of the ' + t); b.shot('stuck_' + t); b.home_world()
    b.settle(10); b.say('room', **{k: v for k, v in rec.items() if k != 'size'}); b.done.setdefault('rooms', []).append(t); b.el('D2', 'D3', 'E10' if 0 else 'D3'); return rec
Bot.room_visit = room_visit
def s_village(b):
    b.js("(()=>{ var ps=RB.ps(); ps.gold=Math.max(ps.gold,6000); })()"); b.jump('gold')
    B = b.js("game.scene.getScene('World').wd.buildings.map((x,i)=>({t:x.type,x:x.worldX+Math.floor(x.w/2)*TILE+16,y:x.worldY+x.h*TILE+18,i:i}))")
    if b.cfg['hero'] == 'm': B.reverse()
    for q in B:
        r = b.go(q['x'], q['y'], q['t'], 4); pr = b.js("RB.prompt()"); b.size('street'); b.tab(400)
        IN = "game.scene.isActive('Building')||game.scene.isPaused('Building')||game.scene.isActive('GloryRoom')||game.scene.isPaused('GloryRoom')"
        if not b.until(IN, 9): 
            b.settle(8)
            b.js("([x,y])=>RB.set(x,y)", [q['x'], q['y']]); b.wait(500); pr = b.js("RB.prompt()"); b.tab(400)
            if not b.until(IN, 7): b.finding('S3', 'D2', 'robot: Tab at the %s did not enter (prompt "%s", ui %s)' % (q['t'], pr, b.js("RB.ui()"))); b.shot('nodoor_' + q['t']); continue
        if b.js("game.scene.isActive('GloryRoom')||game.scene.isPaused('GloryRoom')"): deeds_room(b); continue
        b.until("!!(RB.sc()&&RB.sc()._imap)", 6); room_visit(b, q['t'])
def deeds_room(b):
    """the Hall of Deeds: up the carpet, the altar, the tapestry's Tab, behind a pillar, out by the door"""
    b.wait(1200); b.settle(20, quiet=1800); rec = dict(size=b.size('Hall of Deeds')); b.shot('hall_of_deeds'); W = b.js("[ZGR153.W,ZGR153.H]"); rec['up'] = b.walk(W[0] / 2, 380, 16, 30); rec['prompt'] = b.js("RB.prompt()"); b.tab(800); rec['ui'] = b.js("RB.ui()"); b.shot('hall_tapestry'); b.key('Escape'); b.wait(400); b.settle(8)
    rec['pillar'] = b.walk(W[0] * .24, W[1] * .5, 8, 20); b.shot('hall_pillar'); b.walk(W[0] / 2, W[1] * .8, 12, 30); b.g.hold('ArrowDown', 2600); b.wait(700); rec['out'] = b.js("game.scene.isActive('World')")
    if not rec['out']: b.finding('S3', 'D6', 'robot: walking down did not leave the Hall of Deeds'); b.shot('hall_held'); b.home_world()
    b.say('deeds', **rec); b.done.setdefault('rooms', []).append('hall'); b.el('D6', 'M9')
def s_people(b):
    N = b.js("(RB.sc()._villageNPCs||[]).map(n=>({id:n.id,n:n.n,x:n.x,y:n.y}))"); said = {}; k = b.cfg['half']
    for i, n in enumerate(N):
        if i % 2 != k: continue
        b.go(n['x'], n['y'] + 30, n['id'], 2); b.tab(500); t = b.js("ZDLG.open?(document.querySelector('.zd-name')||{}).textContent:null"); said[n['id']] = t
        if i in (0, 1, 6, 7): b.shot('talk_' + str(n['id']))
        b.settle(12)
    b.say('people', said=said); b.el('D11', 'D15', 'D16', 'J2')
def s_walk_round(b):
    """W6, on foot: a building, a tall prop, the crypt door — four sides"""
    out = {}
    for nm, e in {'tavern': "(()=>{ var b=RB.sc().wd.buildings.find(b=>b.type==='tavern'); return [b.worldX,b.worldY,b.w*TILE,b.h*TILE]; })()", 'relic hall': "(()=>{ var b=RB.sc().wd.buildings.find(b=>b.type==='house_hall'); return [b.worldX,b.worldY,b.w*TILE,b.h*TILE]; })()", 'crypt door': "(()=>{ var P=ZECHO.spot(RB.sc()); return [P.x-30,P.y-50,60,50]; })()", 'lamp': "(()=>{ var L=(RB.sc()._v160||{}).lamps||[], o=L.find(o=>o._d162!=='gate'); return o?[o.x-8,o.y-70,16,70]:null; })()"}.items():
        r = b.js(e)
        if not r: continue
        cx, cy = r[0] + r[2] / 2, r[1] + r[3] / 2; o = {}
        for side, (x, y, k) in {'front': (cx, r[1] + r[3] + 26, 'ArrowUp'), 'behind': (cx, r[1] - 12, 'ArrowDown'), 'left': (r[0] - 26, cy, 'ArrowRight'), 'right': (r[0] + r[2] + 26, cy, 'ArrowLeft')}.items():
            f = b.js("([x,y])=>{ var f=RB.free(x,y,0,5); if(f)RB.set(f[0],f[1]); return f; }", [x, y])
            if not f: o[side] = 'no ground'; continue
            b.wait(400); p0 = b.js("RB.pos()"); b.g.hold(k, 700); b.wait(200); p1 = b.js("RB.pos()"); z = b.js("(()=>{ var Z=RB.sc()._zol||{}; return {front:(Z.front||[]).length,ring:!!(Z.rt&&Z.rt.visible)}; })()")
            o[side] = dict(moved=round(abs(p1[0] - p0[0]) + abs(p1[1] - p0[1])), **z)
        out[nm] = o; b.settle(6)
    b.say('walkround', **out); b.done['walkround'] = out; b.el('B7', 'C6', 'C7')

# ── a realm ──
def s_realm(b, q):
    c = b.cfg; S = b.js("(q=>{ var ps=RB.ps(), ws=game.scene.getScene('World'); for(var i=1;i<=q;i++)if(ps.unlockedSections.indexOf(i)<0)ps.unlockedSections.push(i); return ws.wd.sites.filter(s=>s.section===q).map(s=>({id:s.id,t:s.type,b:!!s.bonus,m:!!s.mage,boss:!!s.boss})); })", q)
    b.jump('realm opened')
    # the waystone, on foot from beside it; the welcome read
    w = b.js("(q=>{ var w=game.scene.getScene('World').wd.waystones.find(w=>w.region===q); return [w.x*TILE+16,w.y*TILE+16]; })", q); b.go(w[0], w[1] + 50, 'waystone', 1); t = time.time(); p = b.until("(()=>{ var ws=game.scene.getScene('World'); return ws._wrNeeded().filter(n=>n.vis).every(n=>ws._wr.chunks.has(n.key)); })()", 30); b.shot('realm%d_arrive' % q); b.say('arrive', realm=q, painted=p, sec=round(time.time() - t, 1)); b.settle(20); b.tab(700); b.settle(10); b.el('C13', 'C17', 'C1', 'C2'); b.size('realm %d on foot' % q)
    b.js("(q=>{ var ps=RB.ps(), L=[0,6,12,18,22][q]; while(ps.level<L){ ps.level++; ps.maxHp+=9; ps.atk+=3; } ps.hp=ps.maxHp; ps.gold+=3000*q; })", q); b.jump('levels'); gear(b)
    # an open-world fight, a camp, a bindstone and its Binder
    b.fight(12); b.settle(8); b.el('C15')
    camp = [s for s in S if s['t'] == 'camp']
    r = b.js("(id=>{ var ws=game.scene.getScene('World'), C=(ws._camps||[]).find(c=>c.q===%d||c.sec===%d)||null; return C?[C.x||C.tx*TILE,C.y||C.ty*TILE]:null; })('x')" % (q, q))
    if r: b.go(r[0], r[1], 'camp', 5); b.fight(12); b.shot('camp_%d' % q); b.settle(8)
    st = b.js("(q=>{ var ws=game.scene.getScene('World'), L=ZSPIRIT.shrines(ws).filter(s=>s.q===q&&!ZSPIRIT.freed(RB.ps(),s.id)); var s=L[%d%%Math.max(1,L.length)]; return s?{id:s.id,x:s.x,y:s.y}:null; })" % (c['half'] * 3 + q), q)
    if st:
        b.go(st['x'], st['y'] + 60, 'bindstone', 2); b.wait(1500); b.shot('bindstone_%d' % q); t = time.time(); freed = False
        while time.time() - t < 45 and not freed:
            b.fight(9); b.settle(6); freed = b.js("(id=>ZSPIRIT.freed(RB.ps(),id))", st['id'])
            if not freed and time.time() - t > 22: b.jump('binder weakened'); b.js("(()=>{ (game.scene.getScene('World').worldMonsters||[]).filter(m=>!m.dead&&Math.hypot((m.x||m.cont&&m.cont.x)-RB.pos()[0],(m.y||m.cont&&m.cont.y)-RB.pos()[1])<420).forEach(m=>{ m.hp=Math.min(m.hp,3); }); })()")
        b.settle(20); b.shot('spirit_freed_%d' % q if freed else 'spirit_held_%d' % q); b.say('bindstone', realm=q, id=st['id'], freed=freed); b.el('H3')
        if not freed: b.finding('S3', 'H3', 'robot: the spirit of %s not freed in 45 s' % st['id'])
    b.save()
def s_sides(b, q):
    S = b.js("(q=>game.scene.getScene('World').wd.sites.filter(s=>s.section===q&&(s.bonus||s.mage)).map(s=>[s.id,!!s.mage]))", q); side = [x[0] for x in S if not x[1]]; mage = [x[0] for x in S if x[1]]
    L = side + mage[b.cfg['half'] * 2:b.cfg['half'] * 2 + 2]
    if b.cfg['half'] == 1: L = L[::-1]
    for i, sid in enumerate(L): b.guard(lambda: b.site(sid, quick=True), sid); b.save()
def s_dungeon(b, q): b.site('s%d_dungeon' % q); G = b.js("(q=>[((RB.ps().glory||{})['s'+q+'_dungeon']||[]).length,(RB.ps().siteClears||{})['s'+q+'_dungeon']])", q); b.say('glory', realm=q, glory=G); b.settle(20, quiet=2500); m = b.js("RB.ps().ownedMounts"); b.say('mounts', own=m); b.el('G6', 'H5'); b.save()
def s_isle(b, q):
    """Tab at the harbor, the voyage screen, the crossing, the isle: trader, well, captain's den, the familiar, home by the dock"""
    e = b.enter_site('s%d_harbor' % q); rec = dict(realm=q, screen=e)
    if e == 'screen': b.shot('harbor_%d' % q); b.key('ArrowDown'); b.wait(150); b.key('ArrowUp'); b.key('Enter'); b.el('F1')
    ok = b.until("(()=>{ var I=game.scene.getScene('Island'); return game.scene.isActive('Island')&&!!I.player&&I._ready||game.scene.isPaused('Island'); })()", 45); rec['sailed'] = ok
    if not ok: b.finding('S2', 'F2', 'robot: the voyage to realm %d\'s isle did not land (%s)' % (q, b.scene())); b.shot('novoyage'); b.home_world(); return
    b.wait(1500); b.settle(15); b.shot('isle_%d_landing' % q); b.size('isle %d' % q); b.el('F2', 'F3')
    for k in ('guide', 'trader', 'well'):
        n = b.js("k=>{ var n=(game.scene.getScene('Island')._islNPCs||[]).find(n=>n.kind===k); return n?[n.x,n.y]:null; }", k)
        if n: b.js("(()=>{ RB.ps().hp=Math.ceil(RB.ps().maxHp/2); })()"); b.go(n[0], n[1] + 30, k, 2); rec[k] = b.js("RB.prompt()"); b.tab(600); b.shot('isle_%d_%s' % (q, k)) if k == 'trader' else None; b.settle(8)
    b.fight(8); isle_site(b, rec, q); fam = b.js("RB.ps().ownedFamiliars"); rec['fam'] = fam; b.say('isle', **rec); b.el('F4' if 0 else 'F3', 'G5'); isle_home(b); b.settle(25, quiet=2500); b.save()
def isle_site(b, rec, q, quick=False):
    s = b.js("(()=>{ var I=game.scene.getScene('Island'), s=I.sites[0]; return [ (s.tx+1.5)*TILE,(s.ty+3.2)*TILE,s.id,s.name]; })()"); b.go(s[0], s[1], 'site', 3); pr = b.js("RB.prompt()"); rec['door'] = pr
    for i in range(3):
        b.tab(900)
        if b.js("!!document.getElementById('zss152')||!!document.querySelector('#zmine')||game.scene.isActive('Dungeon')||ZDLG.open"): break
        b.js("([x,y,i])=>{ var f=RB.free(x+i*12,y-16-i*10,0,3); if(f)RB.set(f[0],f[1]); }", [s[0], s[1], i]); b.wait(400)
    for _ in range(8):
        if b.js("game.scene.isActive('Dungeon')"): break
        if b.js("!!document.getElementById('zss152')"): b.shot('isle_door_%s' % s[2]); b.key('Enter'); b.wait(900)
        else: b.settle(5, leave=('zss152',)); b.wait(900)
    if b.js("game.scene.isActive('Dungeon')||game.scene.isPaused('Dungeon')"): rec['site'] = bool(b.site(s[2], quick=quick, inside=True))
    else: b.finding('S3', 'F3', 'robot: the door of %s did not open (prompt "%s", ui %s)' % (s[2], pr, b.js("RB.ui()"))); b.shot('isle_nodoor')
def isle_home(b):
    b.settle(15)
    if not b.js("game.scene.isActive('Island')"): return b.home_world()
    n = b.js("(()=>{ var n=(game.scene.getScene('Island')._islNPCs||[]).find(n=>n.kind==='dock'); return n?[n.x,n.y]:null; })()")
    for _ in range(3):      # the harbor master may have something to say first
        if not n or not b.js("game.scene.isActive('Island')||game.scene.isPaused('Island')"): break
        b.settle(12); b.go(n[0], n[1] + 26, 'dock', 2); b.tab(1500)
    if not b.until("game.scene.isActive('World')", 15): b.finding('S3', 'F2', 'robot: "Sail home" did not leave the isle (%s)' % b.js("RB.prompt()")); b.shot('dock_held'); b.home_world()
def s_castles(b, q):
    """the castle isles (not the fjord): by the voyage screen, the castle, the teacher's skill"""
    mine = {1: 'q1_b', 2: 'q2_c', 3: 'q3_b', 4: 'q4_b'}[q]; K = [k for k in b.js("Object.keys(CASTLE_ISLANDS)") if k.startswith('q%d' % q) and k != mine]
    for k in K[b.cfg['half']:b.cfg['half'] + 1]:
        def go():
            sid = 's%d_harbor_%s' % (q, k[-1]); e = b.enter_site(sid); rec = dict(castle=k, screen=e)
            if e == 'screen': b.key('Enter')
            if not b.until("game.scene.isActive('Island')||game.scene.isPaused('Island')", 45): b.finding('S2', 'F4', 'robot: the voyage to %s did not land' % k); b.home_world(); return
            b.wait(1500); b.settle(12); b.shot('castle_isle_' + k); isle_site(b, rec, q, True); rec['skills'] = b.js("(RB.ps().inventory||[]).filter(i=>/^sp_/.test(i))"); b.say('castle', **rec); b.el('F4', 'B5'); isle_home(b); b.save()
        b.guard(go, k)
def s_tower(b, q):
    n = b.js("(q=>ZSIG.count(RB.ps(),q))", q); b.wait(4000); b.settle(30, quiet=3000); n2 = b.js("(q=>ZSIG.count(RB.ps(),q))", q); b.say('sigil', realm=q, quarters=[n, n2])
    if n2 < 4: b.jump('sigil quarters given'); b.js("(q=>{ var S=ZSIG.st(RB.ps(),q); S.q=[1,1,1,1]; })", q)
    b.site('s%d_tower' % q); b.settle(30, quiet=3000); b.say('tower', realm=q, rescued=b.js("RB.ps().rescued"), stage=b.js("game.scene.getScene('World').wd.villageStage")); b.el('H4', 'H5')
    b.go(*b.js("[(CENTER_X+0.5)*TILE,(CENTER_Y+5)*TILE]"), 'green', 1); b.wait(2500); b.settle(25, quiet=2500); st = b.js("game.scene.getScene('World').wd.villageStage"); b.shot('village_stage%s' % st); b.done.setdefault('stages', []).append(st); b.el('D1', 'D17'); b.save()
def gear(b):
    lane = b.cfg['lane']; ids = list(GEAR[lane]); 
    if b.cfg['spells'] != 'none': ids += ['fireball_tome', 'arc_lightning', 'thorn_tome', 'ice_storm_tome'][:1 if b.cfg['spells'] == 'one element' else 4] + ['storm_staff']
    r = b.js("""(ids=>{ var ps=RB.ps(), out=[]; ids.forEach(function(id){ if(!ITEMS[id])return; if(/^(arrow|dart)/.test(id)){ ps.ammo=ps.ammo||{}; ps.ammo[id]=(ps.ammo[id]||0)+200; return; } if((ps.inventory||[]).indexOf(id)<0&&Object.values(ps.equip||{}).indexOf(id)<0)ps.inventory.push(id); var i=ps.inventory.indexOf(id), sl=ITEMS[id].slot; if(i>=0){ try{ window._equipItem(i,sl); }catch(e){ out.push(id+': '+e.message); } } }); return {eq:ps.equip,out:out,ammo:ps.ammo}; })""", ids); b.jump('gear given'); b.say('gear', eq=r['eq'], err=r['out']); b.el('B4', 'B11', 'G7')

# ── the fjords, every step, every game played to its end ──
def s_fjord(b, q):
    rec = dict(fjord=q); J = lambda w: (b.jump('fjord step (sandbox)'), b.js("([q,w])=>ZFJ.sb(q,w)", [q, w]))
    J('mira'); b.wait(2500); b.settle(8); D = b.js("(()=>{ var D=ZMIRA.door(); return D?[D.x,D.y]:null; })()")
    if not D: b.jump('Mira freed'); b.js("SBSAGA.mira()"); b.wait(5000); b.settle(8); J('mira'); b.wait(3000); D = b.js("(()=>{ var D=ZMIRA.door(); return D?[D.x,D.y]:null; })()")
    if D:
        b.go(D[0], D[1] + 30, 'workshop', 1); rec['door'] = b.js("RB.prompt()")
        if '(shut)' in (rec['door'] or ''):      # run 7: on a fjords-first road Mira is not home yet — the sandbox frees her (realm 2's builder), then in by her door
            b.jump('Mira freed'); b.js("SBSAGA.mira()"); b.wait(5000); b.settle(8); J('mira'); b.wait(3000); b.go(D[0], D[1] + 30, 'workshop', 1); rec['door'] = b.js("RB.prompt()")
        b.tab(500)
        if b.until("game.scene.isActive('Building')", 8): b.settle(8); n = b.js("[RB.sc().npcX,RB.sc().npcY]"); b.walk(n[0], n[1] + 36, 8, 44); b.tab(500); b.shot('mira_hears_%d' % q); b.settle(25); room_visit(b, 'workshop')
        else: b.finding('S3', 'D9', 'robot: Tab at the workshop did not enter (prompt "%s")' % rec['door']); b.shot('workshop_door')
        rec['heard'] = b.js("(q=>ZMINE.st(RB.ps(),q).s)", q)
    J('fjord'); b.until("game.scene.isActive('Island')||game.scene.isPaused('Island')", 30); b.wait(3500); b.settle(40, quiet=1500); b.shot('fjord_%d_landing' % q); b.size('fjord %d' % q); s = b.js("(()=>{ var I=game.scene.getScene('Island'), s=I.sites&&I.sites[0]; return s?[(s.tx+1.5)*TILE,(s.ty+3.2)*TILE]:null; })()")
    if s:
        b.go(s[0], s[1], 'lift', 3); b.shot('fjord_%d_mine' % q); rec['lift'] = b.js("RB.prompt()"); b.tab(1200)
        for _ in range(8):
            if b.js("game.scene.isActive('Dungeon')"): break
            if b.js("!!(document.getElementById('zss152')||document.getElementById('zd177'))"): b.shot('fjord_%d_door' % q); b.key('Enter'); b.wait(1500)
            else: b.settle(6, leave=('zss152', 'zd177')); b.tab(900) if not b.js("!!document.getElementById('zss152')") else None
        if b.floor_ready(25):
            b.shot('fjord_%d_floor1' % q); b.size('mine floor'); b.fight(8); b.settle(6); I = b.js("(()=>{ var d=game.scene.getScene('Dungeon'), i=d.interactables.find(i=>i.type==='stairs_down'); return i?[i.x,i.y]:null; })()"); rec['floor1'] = b.walk(I[0], I[1], 20, 40) if I else None
        else: b.finding('S3', 'F6', 'robot: fjord %d, the lift did not reach the mine (prompt "%s")' % (q, rec['lift'])); b.shot('fjord_nolift')
    b.home_world(); J('bm'); 
    # run 7: since Dec 27 (E13) a boss is not in its arena until you walk in — walk to its chest first, then wait for the warden
    if b.until("(()=>{ var d=game.scene.getScene('Dungeon'); return game.scene.isActive('Dungeon')&&d&&d._ready; })()", 45):
        b.wait(1500); b.settle(10); c0 = b.js("(()=>{ var d=game.scene.getScene('Dungeon'), c=d.interactables.find(i=>i.type==='boss_chest'); return c?[c.x,c.y]:null; })()")
        if c0: b.js("([x,y])=>{ var f=RB.free(x,y+90,0,8); if(f)RB.set(f[0],f[1]); }", c0); b.jump('teleport in a site'); b.wait(800); b.go(c0[0], c0[1] + 60, 'the warden\'s arena', 2)
    if b.until("(()=>{ var d=game.scene.getScene('Dungeon'); return game.scene.isActive('Dungeon')&&d&&d._ready&&d.monsters.some(m=>m.isBoss); })()", 25):
        b.wait(1500); b.settle(10); b.js("RB.ps().godMode=true"); rec['warden'] = b.boss(12, 'mine%d' % q); b.settle(10); c = b.js("(()=>{ var d=game.scene.getScene('Dungeon'), c=d.interactables.find(i=>i.type==='boss_chest'); return c?[c.x,c.y]:null; })()")
        if c: b.go(c[0], c[1] + 26, 'chest', 1); b.tab(900); t = time.time(); 
        while time.time() - t < 240 and b.js("game.scene.isActive('Dungeon')||game.scene.isPaused('Dungeon')"):
            b.settle(200, quiet=1500); b.wait(700)
            if not b.js("RB.ui().length") and time.time() - t > 45: break
        rec['s'] = b.js("(q=>ZMINE.st(RB.ps(),q))", q); b.shot('fjord_%d_freed' % q)
        if (rec['s'] or {}).get('s', 0) < 5: b.finding('S2', 'F6', 'fjord %d: the Bergmaster\'s games did not end at step 5 (%s)' % (q, rec['s']))
    else: b.finding('S2', 'F6', 'fjord %d: the deep hall did not open' % q); b.shot('nodeep')
    b.home_world(); J('smelt'); b.wait(2500); b.settle(10); P = b.js("(()=>{ var P=game.scene.getScene('World')._zmSmAt; return P?[P.x,P.y]:null; })()")
    if P: b.go(P[0], P[1] + 20, 'smeltery', 1); b.shot('smeltery_%d' % q); rec['smelt'] = b.js("RB.prompt()"); b.tab(700); b.settle(160, quiet=2500); rec['metal'] = b.js("(q=>RB.ps().inventory.indexOf(ZMINE.R[q].metal)>=0)", q); b.el('D8')
    if P and not rec.get('metal'): b.finding('S2', 'F7', 'fjord %d: no ingot after the Smeltery' % q)
    J('tray'); b.wait(2500); b.settle(8); D = b.js("(()=>{ var D=ZMIRA.door(); return D?[D.x,D.y]:null; })()")
    if D:
        b.go(D[0], D[1] + 30, 'workshop', 1); b.tab(500)
        if b.until("game.scene.isActive('Building')", 8):
            b.settle(8); n = b.js("[RB.sc().npcX,RB.sc().npcY]"); b.walk(n[0], n[1] + 36, 8, 44); b.tab(800); t = time.time()
            while time.time() - t < 40 and not b.js("(q=>RB.ps().inventory.indexOf('hearth_tray_'+q)>=0||!!(RB.ps().traysMade||{})[q])", q):
                o = b.js("(()=>{ var B=[...document.querySelectorAll('button')].filter(b=>b.offsetParent&&!b.disabled&&/tray|make|forge it|yes|craft/i.test(b.textContent)&&!b.closest('#hud')); if(B[0]){ B[0].click(); return B[0].textContent.slice(0,40); } return null; })()"); b.wait(500)
                if o: rec['traybtn'] = o
                elif not b.js("RB.ui().length") and not b.js("ZDLG.open"): b.walk(n[0], n[1] + 36, 6, 34); b.tab(800); rec['tabs'] = rec.get('tabs', 0) + 1      # nobody is talking: step up to her and Tab again
                else: b.key('Space'); b.wait(400)
            rec['tray'] = b.js("(q=>RB.ps().inventory.indexOf('hearth_tray_'+q)>=0||!!(RB.ps().traysMade||{})[q])", q); b.shot('tray_%d' % q); b.settle(20); room_visit(b, 'workshop')
            if not rec['tray']: b.finding('S3', 'F7', 'robot: tray %d not made with Mira' % q)
    b.settle(20, quiet=2500); b.say('fjord', **rec); b.done.setdefault('fjords', []).append(rec); b.el('F5', 'F6', 'F7', 'D9', 'H11'); b.home_world(); b.save()

# ── what you carry and ride ──
def s_kit(b):
    b.go(*b.js("(()=>{ var w=game.scene.getScene('World').wd.waystones.find(w=>w.region===1); return [w.x*TILE+16,(w.y+5)*TILE]; })()"), 'meadow', 2); b.jump('mounts, familiars, tomes given'); b.js("(()=>{ try{ sbAllMountsAndFamiliars(); }catch(e){} })()"); b.wait(700); b.settle(10); rec = {}
    M = b.js("RB.ps().ownedMounts"); base = b.js("(()=>{ RB.ps().mount=null; return 1; })()"); b.wait(500); foot = b.size('on foot'); rec['foot'] = foot and foot['h']; rec['mounts'] = {}
    for i, m in enumerate(M):
        b.js("m=>{ try{ window._chooseMount(m); }catch(e){ RB.ps().mount=m; } }", m); b.wait(700); b.settle(6)
        if b.js("RB.ps().mount") != m: b.key('m'); b.wait(1500)
        h = b.size('mount ' + m); rec['mounts'][m] = [b.js("RB.ps().mount"), h and h['h'], h and h['foot']]
        p0 = b.js("RB.pos()"); b.g.hold('ArrowRight', 500); p1 = b.js("RB.pos()"); rec['mounts'][m].append(round(abs(p1[0] - p0[0]) + abs(p1[1] - p0[1])))
        b.shot('mount_' + m)
    b.key('m'); b.wait(900); rec['dismount'] = b.js("RB.ps().mount"); b.js("(()=>{ RB.ps().mount=null; })()"); b.el('G6', 'M9')
    n = b.cfg['fam']; F = b.js("RB.ps().ownedFamiliars"); rec['fam'] = F[:n]; b.js("([F,n])=>{ var ps=RB.ps(); ['familiar','familiar2','familiar3','familiar4'].forEach((k,i)=>{ ps[k]=i<n?F[i]||null:null; }); }", [F, n]); b.wait(900); b.key('n'); b.wait(500); b.shot('familiar_pick'); b.settle(6); b.el('G5')
    sp = b.js("Object.keys(ITEMS).filter(k=>ITEMS[k].slot==='spell')"); rec['spells'] = {}
    for i, s in enumerate(sp):
        if i % 2 != b.cfg['half']: continue
        b.js("s=>{ var ps=RB.ps(); if(ps.inventory.indexOf(s)<0&&ps.equip.spell!==s)ps.inventory.push(s); if(!ps.equip.mWeapon&&ps.inventory.indexOf('storm_staff')<0)ps.inventory.push('storm_staff'); var j=ps.inventory.indexOf('storm_staff'); if(!ps.equip.mWeapon&&j>=0)window._equipItem(j,'mWeapon'); var i=ps.inventory.indexOf(s); if(i>=0)window._equipItem(i,'spell'); ps.mana=ps.maxMana; }", s); b.wait(300); m0 = b.js("RB.ps().mana"); b.key('x'); b.wait(200); b.key('x'); b.wait(350)
        if i % 6 < 2: b.shot('spell_' + s)
        b.wait(900); rec['spells'][s] = round(m0 - b.js("RB.ps().mana")); b.settle(5)
    no = [s for s, v in rec['spells'].items() if v <= 0]
    if no: b.say('spells-nomana', spells=no)
    sk = b.js("Object.keys(ITEMS).filter(k=>ITEMS[k].slot==='special')"); rec['skills'] = {}
    for i, s in enumerate(sk):
        if i % 2 != b.cfg['half']: continue
        b.js("s=>{ var ps=RB.ps(); if(ps.inventory.indexOf(s)<0&&ps.equip.special!==s)ps.inventory.push(s); var i=ps.inventory.indexOf(s); if(i>=0)window._equipItem(i,'special'); }", s); b.wait(350); p0 = b.js("RB.pos()"); b.g.page.keyboard.down('ArrowRight'); b.key('z'); b.wait(500); b.g.page.keyboard.up('ArrowRight'); p1 = b.js("RB.pos()"); rec['skills'][s] = [b.js("RB.ps().equip.special"), round(p1[0] - p0[0])]; b.wait(500); b.settle(5)
    for k in ('ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'a', 'd'):      # R-65: the roll with each key held
        p0 = b.js("RB.pos()"); b.g.page.keyboard.down(k); b.wait(150); b.key('Alt'); b.wait(450); b.g.page.keyboard.up(k); p1 = b.js("RB.pos()"); rec.setdefault('roll', {})[k] = [round(p1[0] - p0[0]), round(p1[1] - p0[1])]; b.wait(900)
    b.say('kit', **rec); b.done['kit'] = rec; b.el('G12', 'B5', 'B4')
def s_season(b):
    out = {}
    for s in (['au', 'bl'] if b.cfg['half'] == 0 else ['wi', 'su', 'sp']):
        b.jump('season set'); b.js("s=>{ ZSEASON.force=s; try{ ZSEASON.turn(game.scene.getScene('World'),s); }catch(e){ try{ ZSEASON.set(s); }catch(e2){} } RB.ps().seasStart=null; }", s); b.go(*b.js("[(CENTER_X+0.5)*TILE,(CENTER_Y+4)*TILE]"), 'green', 1); b.wait(2500); b.settle(15); b.until("(()=>{ var ws=game.scene.getScene('World'); return ws._wrNeeded().filter(n=>n.vis).every(n=>ws._wr.chunks.has(n.key))&&!ws._wr.jobs.size; })()", 40); b.shot('season_' + s)
        b.js("s=>{ var d=ZDAY.fest; ZDAY.fest=function(){ return s; }; ZFEST.tick(); ZDAY._f0=ZDAY._f0||d; }", s); b.wait(1500); B = b.js("(()=>{ var B=game.scene.getScene('World')._zfestBoard; return B?[B.x,B.y]:null; })()"); rec = {}
        if B:
            b.go(B[0], B[1] + 24, 'festival', 1); b.wait(900); b.tab(800); b.shot('festival_' + s); rec['open'] = b.js("RB.ui()"); g = ['toss', 'memory', 'run'][len(out) % 3]
            if b.js("g=>{ var e=document.querySelector('.zf-g[data-g=\"'+g+'\"]'); if(e){ e.click(); return true; } return false; }", g):
                b.wait(700); b.shot('festgame_' + g); t = time.time()
                while time.time() - t < 45:
                    if g == 'toss':
                        st = b.js("(()=>{ var d=document.querySelector('.zf-bar'); if(!d)return null; var i=d.querySelector('i')||d.lastElementChild; return [parseFloat(i&&i.style.left)||0, d.innerHTML.slice(0,200)]; })()")
                        if not st: break
                        if 44 < st[0] < 56: b.key('Space', 30); b.wait(500)
                        b.wait(15)
                    elif g == 'memory':
                        r = b.js("(()=>{ var C=[...document.querySelectorAll('.zfest-ui button,.zfest-ui [data-i]')].filter(e=>e.offsetParent&&!/close/i.test(e.textContent)&&!e.disabled&&!/done|open|won|up/.test(e.className)); if(!C.length)return null; C[Math.floor(Math.random()*C.length)].click(); return C.length; })()")
                        if not r: break
                        b.wait(260)
                    else:
                        P = b.js("(()=>{ var R=ZFEST.race; if(!R)return null; var L=R.posts||R.p||R.P||[]; var n=L.find(o=>!o.hit&&!o.done&&!o.ok); return n?[n.x,n.y]:null; })()")
                        if not P: break
                        b.walk(P[0], P[1], 8, 20)
                b.wait(900); rec['ribbon'] = b.js("s=>!!(RB.ps().ribbons||{})[s]", s); rec['game'] = g
        out[s] = rec; b.settle(12); b.js("(()=>{ if(ZDAY._f0){ ZDAY.fest=ZDAY._f0; ZDAY._f0=null; } })()")
    b.js("(()=>{ ZSEASON.force=null; })()"); b.say('seasons', **out); b.done['seasons'] = out; b.el('C9', 'D13')
def s_deeds(b):
    """the Hall of Deeds, the crypt, the Tome, the journal, the map, the pause panel"""
    P = b.js("(()=>{ var P=ZECHO.spot(game.scene.getScene('World')); return [P.x,P.y]; })()"); b.go(P[0], P[1] + 22, 'crypt', 1); b.shot('crypt_door'); b.size('crypt door'); b.tab(1500); act = b.js("game.scene.getScenes(true).map(s=>s.sys.settings.key)"); b.settle(12); b.wait(700); b.shot('crypt'); rec = dict(crypt=act)
    b.g.hold('ArrowUp', 700); b.tab(600); rec['cryptui'] = b.js("RB.ui()"); b.settle(6)
    for _ in range(4):
        if b.js("game.scene.isActive('World')"): break
        b.g.hold('ArrowDown', 1600); b.wait(500); b.settle(4)
    if not b.js("game.scene.isActive('World')"): b.finding('S3', 'D7', 'robot: walking down did not leave the crypt'); b.js("(()=>{ try{ var c=game.scene.getScene('CryptRoom'); c&&(c._exit?c._exit():game.scene.stop('CryptRoom')); game.scene.wake('World'); }catch(e){} })()"); b.wait(900)
    for k, n in (('b', 'map'), ('i', 'inventory'), ('q', 'quests'), ('t', 'tome')):
        b.key(k); b.wait(900); b.shot('panel_' + n); rec[n] = b.js("RB.ui()"); b.key('Escape'); b.wait(500)
        if b.js("RB.ui().length"): b.settle(6)
    b.key('Escape'); b.wait(700); b.shot('pause'); rec['pause'] = b.js("RB.ui()"); b.key('Escape'); b.wait(500); b.settle(6); rec['paused after'] = b.js("isGamePaused()")
    if rec['paused after']: b.finding('S2', 'A9', 'the game is still paused after the panel closed')
    b.say('panels', **rec); b.el('D6', 'D7', 'J1', 'J3', 'A6', 'A7', 'A9', 'A10', 'H2', 'C14')
def s_night(b):
    b.js("(()=>{ game.scene.getScene('World')._forceNight=1; })()"); b.wait(3500)
    for n, e in (('green', "[(CENTER_X+0.5)*TILE,(CENTER_Y+4)*TILE]"), ('guild', "(()=>{ var b=game.scene.getScene('World').wd.buildings.find(b=>b.type==='guild'); return [b.worldX+60,b.worldY+b.h*TILE+40]; })()"), ('pier', "[(CENTER_X+VR_EXTRA.pierStart[0])*TILE,(CENTER_Y+VR_EXTRA.pierStart[1])*TILE]")):
        b.go(*b.js(e), n, 1); b.wait(1200); b.shot('night_' + n)
    b.js("(()=>{ game.scene.getScene('World')._forceNight=0.5; })()"); b.wait(2500); b.shot('dusk'); b.js("(()=>{ game.scene.getScene('World')._forceNight=undefined; })()"); b.el('C11', 'C12', 'D14')
def s_saves(b):
    """save, export, import into another slot, load it"""
    b.save(); c = b.code or ''; r = b.js("(c=>{ var p=ZSave.players()[0]; if(!p||c.indexOf('ZLD1:'))return {code:c.slice(0,8)}; var ok=ZSave.importCode(p.id,3,c), a=ZSave.info(p.id,1), z=ZSave.info(p.id,3); return {ok:ok,a:a,b:z,len:c.length}; })", c); b.say('saves', **(r or {})); b.el('A3', 'A5'); b.done['saves'] = r
    if not (r or {}).get('ok') or r['a']['level'] != r['b']['level']: b.finding('S2', 'A3', 'export → import: %s' % r)
def s_death(b):
    b.go(*b.js("(()=>{ var w=game.scene.getScene('World').wd.waystones.find(w=>w.region===1); return [w.x*TILE+16,(w.y+8)*TILE]; })()"), 'field', 3); b.js("(()=>{ var ps=RB.ps(); ps.godMode=false; ZDeath.auto=false; ps.hp=0; try{ _heroDied(game.scene.getScene('World')); }catch(e){} })()"); b.wait(2500); b.shot('death'); ui = b.js("RB.ui()"); T = b.js("(()=>{ var e=document.getElementById('modal-death')||document.getElementById('zdeath'); return e?e.innerText.slice(0,200):null; })()")
    for _ in range(12):
        if not b.js("!!ZDeath.busy"): break
        c = b.js("(()=>{ var c=document.querySelector('#modal-death canvas,#zdeath canvas'); if(!c)return null; var r=c.getBoundingClientRect(); return [r.x,r.y,r.width,r.height]; })()"); b.key('Space'); b.wait(700); b.key('Enter'); b.wait(500)
        b.js("(()=>{ var x=document.getElementById('zdeath-btn'); if(x&&x.offsetParent)x.click(); })()"); b.wait(500)
    b.wait(1500); b.say('death', ui=ui, text=T, hp=b.js("RB.ps().hp"), scene=b.scene(), still=b.js("!!ZDeath.busy")); b.el('B9', 'J4')
    if b.js("!!ZDeath.busy"): b.finding('S3', 'B9', 'robot: the death pop-up was not closed by Space, Enter or its button'); b.js("(()=>{ ZDeath.auto=true; ZDeath.busy=false; var e=document.getElementById('modal-death'); if(e)e.style.display='none'; _pauseSync(); })()")
    b.js("(()=>{ ZDeath.auto=true; RB.ps().hp=RB.ps().maxHp; })()"); b.settle(12)

# ── the late saga ──
def s_forge(b, i):
    rec = dict(forge=i + 1, floors=[])
    for f in ((1, 2, 4) if b.cfg['half'] == i % 2 else (3, 4)):
        if f == 1 or (f == 3 and b.cfg['half'] != i % 2):      # in by its own door first
            b.jump('forges risen (sandbox)'); b.js("(i=>SBSAGA.go(function(ws,ps){ SBSAGA.rise(ws,ps); for(var j=0;j<i;j++)SBSAGA.add(ps.inventory,SBSAGA.KEYS[j]); }))", i); b.wait(4000); b.settle(12); d = b.js("(i=>{ var d=_volcanoSiteDefs().find(d=>d.id===SBSAGA.VIDS[i]); return d?[(d.tx+1.5)*TILE,(d.ty+3.6)*TILE]:null; })", i)
            if d:
                b.go(d[0], d[1], 'forge door', 2); b.wait(500); b.shot('forge%d_door' % (i + 1)); pr = b.js("RB.prompt()"); b.tab(1500); b.settle(25, quiet=1500); b.wait(1500); b.settle(10); rec['door'] = [pr, b.scene()]
                if not b.js("game.scene.isActive('Dungeon')"): b.finding('S3', 'H6', 'robot: Tab at forge %d (prompt "%s") did not go in' % (i + 1, pr))
                b.home_world()
        b.jump('forge floor (sandbox)'); b.js("([i,f])=>SBSAGA.forge(i,f)", [i, f])
        if not b.until("(f=>{ var d=game.scene.getScene('Dungeon'); return game.scene.isActive('Dungeon')&&d._ready&&d.floor===f; })(%d)" % (f - 1), 50): b.settle(15); 
        if not b.js("game.scene.isActive('Dungeon')||game.scene.isPaused('Dungeon')"): b.finding('S2', 'H6', 'forge %d floor %d did not open (%s)' % (i + 1, f, b.scene())); b.home_world(); continue
        b.wait(1500); b.settle(25); b.js("RB.ps().godMode=true"); b.shot('forge%d_f%d' % (i + 1, f)); b.size('forge floor')
        sp = b.js("(game.scene.getScene('Dungeon').interactables||[]).filter(o=>!/stairs/.test(o.type)).map(o=>[o.type,o.x,o.y]).slice(0,4)"); got = []
        if f < 4:
            b.fight(8)
            for o in sp[:2]: b.js("([x,y])=>{ var f=RB.free(x,y+30,0,6); if(f)RB.set(f[0],f[1]); }", o[1:]); b.wait(350); pr = b.js("RB.prompt()"); b.tab(600); got.append([o[0], pr]); b.settle(10)
        else:
            rec['boss'] = b.boss(12, 'forge%d' % (i + 1)); b.settle(15); b.jump('lattice and tray given'); b.js("(q=>{ var ps=RB.ps(); ['soulglass_lattice_'+q,'hearth_tray_'+q].forEach(k=>{ if(ps.inventory.indexOf(k)<0)ps.inventory.push(k); }); })", i + 1)
            h = b.js("(()=>{ var o=game.scene.getScene('Dungeon')._forgeHearth; return o?[o.x,o.y]:null; })()")
            if h: b.go(h[0], h[1] + 40, 'hearth', 1); pr = b.js("RB.prompt()"); b.tab(900); b.settle(40, quiet=2500); b.shot('forge%d_hearth' % (i + 1)); rec['hearth'] = [pr, b.js("(q=>[RB.ps().inventory.indexOf('heartglass_'+q)>=0,(RB.ps().forgesDone||[]).length])", i + 1)]
        rec['floors'].append([f, got]); b.home_world()
    b.say('forge', **rec); b.done.setdefault('forges', []).append(rec); b.el('H6'); b.save()
def s_musp(b):
    rec = {}
    for f in range(5):
        b.jump('Muspelheim hall (sandbox)'); b.js("f=>SBSAGA.musp(f,true)", f); b.until("(f=>{ var d=game.scene.getScene('Dungeon'); return game.scene.isActive('Dungeon')&&d._ready&&d.floor===f; })(%d)" % f, 50); b.wait(1500); b.settle(30, quiet=1500); b.js("RB.ps().godMode=true"); b.shot('musp_hall%d' % (f + 1)); b.size('Muspelheim')
        if f < 4: b.fight(8); b.settle(8)
        else:
            rec['surtharn'] = b.boss(12, 'Surtharn'); b.settle(20, quiet=2500); h = b.js("(()=>{ var o=game.scene.getScene('Dungeon')._muspHearth; return o?[o.x,o.y]:null; })()")
            if h: b.go(h[0], h[1] + 44, 'great hearth', 1); pr = b.js("RB.prompt()"); b.tab(900); b.settle(60, quiet=3000); rec['lodestar'] = [pr, b.js("RB.ps().inventory.indexOf('lodestar')>=0||(RB.ps().equip||{}).mWeapon==='lodestar'")]; b.shot('lodestar')
        b.home_world() if f < 4 else None
    b.say('muspelheim', **rec); b.done['musp'] = rec; b.home_world(); b.el('H6'); b.save()
def s_collapse(b):
    rec = {}; b.jump('collapse (sandbox)'); b.js("SBSAGA.esc('climb')"); b.wait(6000); b.settle(20); b.shot('collapse'); rec['scene'] = b.scene(); t = time.time()
    while time.time() - t < 25 and b.js("game.scene.isActive('VolcanoEscape')||game.scene.isActive('Dungeon')"):
        b.g.hold('ArrowUp', 500); b.g.hold('ArrowRight', 300)
        if b.js("RB.ui().length"): b.settle(10)
    b.home_world(); b.js("SBSAGA.esc('cw')"); b.wait(5000); b.settle(15); b.shot('causeway'); b.g.hold('ArrowDown', 3000); b.wait(3000); b.settle(20)
    b.js("SBSAGA.esc('sink')"); b.wait(6000); b.settle(60, quiet=5000); b.shot('asgard_down'); b.js("SBSAGA.esc('notch')"); b.wait(4000); b.settle(15); b.js("(()=>{ var ps=RB.ps(), i=ps.inventory.indexOf('lodestar'); if(i>=0)window._equipItem(i,'mWeapon'); })()"); N = b.js("(()=>{ var N=ZASG.notchAt(); return N?[N.x,N.y]:null; })()"); b.wait(500); rec['notch'] = b.js("RB.prompt()"); b.shot('notch')
    if N: b.go(N[0], N[1], 'notch', 1)
    b.tab(1500); b.settle(60, quiet=4000); rec['bifrost'] = b.js("!!RB.ps().bifrost"); b.shot('bifrost')
    if not rec['bifrost']: b.finding('S3', 'H7', 'robot: Tab at the notch did not raise the Bifröst (prompt "%s")' % rec['notch'])
    b.js("SBSAGA.esc('gods')"); b.wait(5000); b.settle(20); b.key('v'); b.wait(1500); b.shot('godsbane'); b.size('Bifröst'); b.settle(10); b.say('collapse', **rec); b.el('H7'); b.home_world(); b.save()
def s_asgard(b):
    rec = {}; b.js("SBSAGA.asg('city')"); b.wait(8500); b.settle(25); b.shot('asgard_city'); b.g.hold('ArrowUp', 1500); b.size('Asgard')
    for f in range(5):
        b.home_world(); b.jump('citadel floor (sandbox)'); b.js("f=>SBSAGA.asg('floor',f)", f); ok = b.until("(f=>{ var d=game.scene.getScene('Dungeon'); return game.scene.isActive('Dungeon')&&d._ready&&d.floor===f; })(%d)" % f, 60); b.wait(1500); b.settle(30, quiet=1500); b.js("RB.ps().godMode=true"); b.shot('citadel_f%d' % (f + 1)); b.size('citadel')
        if not ok: b.finding('S2', 'H7', 'citadel floor %d did not open (%s)' % (f + 1, b.scene())); continue
        if f < 4:
            b.fight(8)
            for o in b.js("(game.scene.getScene('Dungeon').interactables||[]).filter(o=>!/stairs/.test(o.type)).map(o=>[o.type,o.x,o.y]).slice(0,2)"): b.js("([x,y])=>{ var f=RB.free(x,y+30,0,6); if(f)RB.set(f[0],f[1]); }", o[1:]); b.wait(300); b.tab(500); b.settle(6)
        else: rec['solmyrk'] = b.boss(12, 'Solmyrk')
    b.settle(40, quiet=4000); b.wait(2500); b.settle(30, quiet=3000); b.shot('after_solmyrk'); d = b.js("(()=>{ var d=game.scene.getScene('Dungeon'), o=d&&d._fhDoor; return o?[o.x,o.y]:null; })()"); rec['doors'] = bool(d)
    if d: b.go(d[0], d[1] + 34, 'feast doors', 1); rec['doorprompt'] = b.js("RB.prompt()"); b.tab(1500)
    b.say('asgard', **rec); b.done['asgard'] = rec; b.el('H7', 'E8')
def s_end(b):
    """the feast hall, the gods freed, the rune circle, the village, the credits, free roam"""
    rec = {}
    if not b.until("game.scene.isActive('FeastHall')", 12):
        if b.done.get('asgard', {}).get('doors'): b.finding('S3', 'H8', 'robot: the golden doors did not open the feast hall'); b.shot('feast_doors')
        b.home_world(); b.jump('feast hall (sandbox)'); b.js("SBSAGA.last('hall')"); b.until("game.scene.isActive('FeastHall')", 40)
    b.wait(1500); b.settle(20); b.js("(()=>{ var ps=RB.ps(); if((ps.equip||{}).mWeapon!=='lodestar'){ var i=ps.inventory.indexOf('lodestar'); if(i>=0)window._equipItem(i,'mWeapon'); } })()"); b.shot('feast_hall'); b.size('feast hall'); o = b.js("(()=>{ var s=game.scene.getScene('FeastHall'); return [s.ox,s.oy+60]; })()")
    b.walk(o[0], o[1] + 60, 12, 30); rec['orbs'] = b.js("RB.prompt()"); b.tab(1500); b.wait(3000); b.settle(60, quiet=4500); rec['free'] = b.js("!!RB.ps().godsFree"); b.shot('gods_free'); g = b.js("(()=>{ var s=game.scene.getScene('FeastHall'); return [s.gx,s.gy]; })()")
    if g and g[0]: b.walk(g[0], g[1] + 60, 14, 50); rec['talk'] = b.js("RB.prompt()"); b.tab(900); b.settle(120, quiet=3500); rec['told'] = b.js("!!RB.ps().godsTold"); b.shot('gods_told')
    if not rec['free'] or not rec.get('told'): b.finding('S2', 'H8', 'the feast hall did not finish by its own keys: %s' % rec)
    b.home_world(); b.jump('rune circle (sandbox)'); b.js("SBSAGA.last('circle')"); b.wait(7500); b.settle(15); rec['circle'] = b.js("RB.prompt()"); H = b.js("(()=>{ var H=ZASG.heart(game.scene.getScene('World')); return [H.x,H.y]; })()"); b.go(H[0], H[1] + 20, 'rune circle', 1); b.shot('rune_circle'); b.tab(1500); t = time.time()
    while time.time() - t < 240 and not b.js("!!RB.ps().creditsSeen"): 
        b.settle(20, leave=('credits',)); b.wait(700)
        if b.js("!!document.getElementById('zls-credits')"): b.shot('credits'); b.wait(2000); b.settle(40); break
    b.settle(40, quiet=4000); rec['home'] = b.js("[RB.ps().spiritsHome,RB.ps().creditsSeen]"); 
    if not rec['home'][0] or not rec['home'][1]: b.jump('credits and free roam (sandbox)'); b.say('end-held', state=rec['home'], scene=b.scene(), ui=b.js("RB.ui()")); b.shot('end_held'); b.home_world(); b.js("SBSAGA.last('credits')"); b.wait(5000); b.shot('credits'); b.settle(60, quiet=3000); b.js("SBSAGA.last('roam')"); b.wait(5000); b.settle(20)
    b.shot('after_the_end'); b.say('end', **rec); b.done['end'] = rec; b.el('H8'); b.home_world(); b.save()
def s_boat(b):
    rec = {}; b.home_world(); b.jump('all spirits home (sandbox)'); b.js("ZEND1224.rising()"); b.wait(3500); b.until("RB.ps().wtRise", 45); b.settle(60, quiet=3000); rec['risen'] = b.js("!!RB.ps().wtRise"); b.wait(1500); b.shot('tree_risen'); P = b.js("(()=>{ var P=ZEND175.pier(); return [P.x,P.y]; })()"); b.go(P[0], P[1], 'pier end', 1); b.wait(700); b.shot('longboat'); b.tab(1200); rec['sailing'] = b.js("!!game.scene.getScene('World')._sail"); b.size('longboat')
    if not rec['sailing']: b.finding('S2', 'H8', 'Tab at the pier did not board Dunn\'s longboat'); b.js("ZEND1224.isle()"); b.wait(3000)
    L = b.js("(()=>{ var L=ZEND175.lake(); return [L.x,L.y]; })()"); w = b.walk(L[0], L[1], 70, 225); rec['isle'] = w
    if not w['ok']: b.jump('sailed by script'); b.js("ZEND1224.isle()"); b.wait(3000)
    b.wait(600); b.shot('tree_isle'); b.tab(900); b.settle(30); rec['visit'] = b.js("!!RB.ps().wtVisit"); b.shot('under_tree')
    G = b.js("(()=>{ var S=ZEND175.sea(game.scene.getScene('World')); return S?{g:S.gate,m:S.mouth,w:S.wreck,h:S.lighthouse}:null; })()"); rec['gate'] = bool(G and G['g'])
    if G and G['g']:
        w = b.walk(G['g']['out'][0], G['g']['out'][1], 60, 60); rec['outlet'] = w
        if not w['ok']: b.jump('sailed by script'); b.js("([x,y])=>RB.set(x,y)", G['g']['out']); b.wait(700)
        b.tab(1500); b.wait(1200)
    elif G: b.jump('to the sea mouth'); b.js("([x,y])=>RB.set(x,y)", G['m']); b.wait(900)
    b.shot('open_sea'); rec['sea'] = b.js("[!!RB.ps().seaSeen,Math.round(RB.pos()[0]/32),Math.round(RB.pos()[1]/32)]")
    if G:
        w = b.walk(G['w'][0], G['w'][1], 45, 90); rec['wreck'] = w
        if not w['ok']: b.jump('sailed by script'); b.js("([x,y])=>{ var f=RB.free(x,y,0,8); if(f)RB.set(f[0],f[1]); }", G['w']); b.wait(900)
        g0 = b.js("RB.ps().gold"); b.shot('wreck'); b.tab(900); rec['chest'] = b.js("RB.ps().gold") - g0
        if rec['chest'] < 2000: b.finding('S3', 'H8', 'robot: the wreck gave %s gold' % rec['chest'])
    b.settle(10); b.say('boat', **rec); b.done['boat'] = rec; b.el('H8', 'F2'); b.save()
def s_phone(b):
    """the phone's and the pad's words, swept over the panels"""
    b.home_world(); R = b.js("""(()=>{ var out=[]; document.body.classList.add('ztouch-on'); var bad=/\\b(Space|Esc|Tab|Enter|Ctrl|Shift|WASD|W A S D)\\b|\\[(Tab|E|Q|M|I|B|Space)\\]/; document.querySelectorAll('body *').forEach(function(e){ if(e.children.length===0&&e.offsetParent&&bad.test(e.textContent||''))out.push((e.id||e.className||e.tagName)+': '+e.textContent.trim().slice(0,70)); }); return out.slice(0,20); })()"""); b.say('phone-words', on_screen=R); b.done['phone'] = R; b.js("document.body.classList.remove('ztouch-on')"); b.el('J5', 'J6')

def plan(c):
    S = [('title', s_title), ('firstwalk', s_firstwalk), ('village', s_village), ('walkround', s_walk_round), ('people', s_people)]
    fj = [('fjord%d' % q, lambda b, q=q: s_fjord(b, q)) for q in c['fjords']]
    if c['order'] == 'fjords first': S += fj
    for i, q in enumerate(c['realms']):
        S += [('realm%d' % q, lambda b, q=q: s_realm(b, q))]; sides = ('sides%d' % q, lambda b, q=q: s_sides(b, q)); dun = ('dungeon%d' % q, lambda b, q=q: s_dungeon(b, q)); isle = ('isle%d' % q, lambda b, q=q: s_isle(b, q)); cas = ('castle%d' % q, lambda b, q=q: s_castles(b, q)); tow = ('tower%d' % q, lambda b, q=q: s_tower(b, q))
        if c['order'] == 'towers first': S += [tow, dun, sides, isle, cas] if i % 2 == 0 else [tow, isle, cas, dun, sides]      # run 8: the realm's tower before anything else (its sigil gate decides what the robot can open)
        else: S += [sides, dun, isle, cas, tow] if i % 2 == 0 else [isle, dun, cas, sides, tow]
        if i == 1: S += [('kit', s_kit), ('deeds', s_deeds)]
        if i == 2: S += [('season', s_season), ('night', s_night), ('death', s_death)]
    if c['order'] != 'fjords first': S += fj
    S += [('saves', s_saves)] + [('forge%d' % (i + 1), lambda b, i=i: s_forge(b, i)) for i in ((0, 1, 2, 3) if not c['half'] else (0, 1, 2, 3))] + [('musp', s_musp), ('collapse', s_collapse), ('asgard', s_asgard), ('end', s_end), ('boat', s_boat), ('phone', s_phone)]
    return S

def guard(self, f, name):
    try: return f()
    except Dead: raise
    except Exception as e: self.say('step-error', step=name, e=str(e)[:300], tb=traceback.format_exc()[-500:]); self.finding('S4', 'robot', 'step %s: %s' % (name, str(e)[:160])); self.home_world()
Bot.guard = guard

def main():
    name = sys.argv[1]; cfg = PATHS[name]; out = os.environ.get('PLAY_OUT', os.path.join(HERE, 'out')) + '/' + name; b = Bot(name, cfg, out); S = plan(cfg); only = arg('--only'); frm = arg('--from'); budget = float(arg('--budget', '999')) * 60
    if only: S = [s for s in S if s[0] in only.split(',')]
    if frm: S = S[[s[0] for s in S].index(frm):]
    i = 0; state = dict(steps={}); w, h = (844, 390) if cfg.get('phone') else (1280, 720); q = ('?touch=1' if cfg.get('phone') else ''); 
    if cfg.get('season'): q += ('&' if q else '?') + 'x=1'
    tries = 0; first = only is None and frm is None
    if not first and os.path.isfile(out + '/save.txt'): b.code = open(out + '/save.txt').read()
    while i < len(S) and time.time() - b.t0 < budget:
        try:
            with harness.game(new=None, painted=True, w=w, h=h, query=q, real=True) as g:
                b.adopt(g)
                if not (first and i == 0):      # a fresh browser: the last save's code imported, and on
                    b.restarts += 1
                    if b.code and b.code.startswith('ZLD1:'):
                        r = b.js("(c=>{ var r=ZSave.addPlayer('Robot'), p=r.player||ZSave.players()[0]; var ok=ZSave.importCode(p.id,1,c); ZSave.choose(p.id,1); game.scene.getScene('Title').scene.start('Boot',{newGame:false}); return ok; })", b.code); b.say('restart', step=S[i][0], imported=r)
                    else: b.js("(h=>{ var r=ZSave.addPlayer('Robot'), p=r.player||ZSave.players()[0]; ZSave.choose(p.id,1); game.scene.getScene('Title').scene.start('Boot',{newGame:true,hero:h}); })", cfg['hero'])
                    b.until("!!(game.scene.getScene('World').player)", 60); b.wait(4000); b.js(JSLIB); b.settle(40, quiet=2500); b.js("(()=>{ try{ ZWALK.done(RB.ps()); }catch(e){} RB.ps().godMode=true; })()"); b.draw(False)
                while i < len(S) and time.time() - b.t0 < budget:
                    n, f = S[i]; t = time.time(); e0 = len(g.errs); b.say('step', name=n)
                    b.guard(lambda: f(b), n)
                    if n not in ('title', 'asgard'): b.home_world()
                    er = [e for e in g.errs[e0:] if 'favicon' not in e and 'GL Driver' not in e and 'ERR_' not in e]; mem = b.js("RB.mem()"); state['steps'][n] = dict(sec=round(time.time() - t), mem=mem[0], tex=mem[1], errs=er[:4]); b.errs += er[:4]
                    b.say('step-end', name=n, sec=round(time.time() - t), mem=mem, errs=er[:3], zwp=b.js("[ZWP.state,ZWP.stats.fb]")); 
                    if n not in ('title', 'asgard'): b.save()
                    i += 1; tries = 0; dump(b, state, S, i)
                    if i < len(S) and n not in ('title', 'asgard', 'collapse') and rss() > 2650 and b.code: b.say('fresh-browser', rss=rss()); break      # the cloud's memory: on in a new browser, from the save
        except Exception as e:
            tries += 1; b.say('browser-died', step=S[i][0] if i < len(S) else 'end', e=str(e)[:200], tries=tries)
            if tries >= 3: b.finding('S3', 'robot', 'step %s given up after 3 browsers: %s' % (S[i][0], str(e)[:120])); i += 1; tries = 0
        dump(b, state, S, i)
    b.say('END', reached=S[i - 1][0] if i else None, steps='%d/%d' % (i, len(S)), minutes=round((time.time() - b.t0) / 60), findings=len(b.find)); dump(b, state, S, i)
def rss():
    m = 0
    for p in os.listdir('/proc'):
        if p.isdigit():
            try:
                if b'type=renderer' in open('/proc/%s/cmdline' % p, 'rb').read(): m = max(m, int(open('/proc/%s/statm' % p).read().split()[1]) * 4 // 1024)
            except Exception: pass
    return m
def dump(b, state, S, i):
    json.dump(dict(path=b.name, cfg=b.cfg, minutes=round((time.time() - b.t0) / 60, 1), reached=S[i - 1][0] if i else None, steps_done=i, steps=len(S), restarts=b.restarts, jumps=b.jumps, touched=sorted(b.touched), sizes=b.sizes, stuck=b.stuck, findings=b.find, errors=b.errs[:40], done=b.done, timing=state['steps']), open(b.out + '/result.json', 'w'), indent=1, default=str)
if __name__ == '__main__': main()
