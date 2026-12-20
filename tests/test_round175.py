#!/usr/bin/env python3
"""Round 175: the 33 other sites in three layouts (and the forges, Muspelheim and the citadel), the title's two buttons with no save, Oswin's
sigil-stone line in a new game, the crypt's paint list, the animation requests, the Lab by theme."""
import sys, os, json, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import game
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
ok = 0; bad = 0
def check(name, cond, info=''):
    global ok, bad
    if cond: ok += 1; print('  ✓ ' + name)
    else: bad += 1; print('  ✗ ' + name + '  ' + str(info)[:300])

IDS = ['mage_rime_spire', 'mage_conductor', 'mage_monolith', 'mage_crimson_spire', 'castle_q2_c', 'castle_q3_d', 'isle_3', 'ember_cave', 'forge_ember', 'muspelheim', 'asgard_citadel']
with game(painted=False, w=1280, h=720) as g:
    g.wait(7000)
    r = g.js("""((ids)=>{ var NF={forge_ember:4,muspelheim:5,asgard_citadel:5}, out={};
      ids.forEach(function(id){ var o={}; ['A','B','C'].forEach(function(p){ ZS170.force=p; ZSP._d={}; var D=ZSP.design(id,NF[id]||3); o[p]=D?D.floors.map(function(F){ return [F.ok?1:0,F.w,F.h,F.hints&&F.hints.r170||null]; }):null; }); out[id]=o; });
      ZS170.force=null; ZSP._d={}; var a=ZSP.design('mage_monolith',3);
      return {out:out, pickA:ZS170.pick('mage_monolith'), aKind:a.floors[0].hints&&a.floors[0].hints.r170||null}; })(%s)""" % json.dumps(IDS))
    O = r['out']
    check('every floor of A, B and C has a path from the way in to the way on (%d sites)' % len(IDS), all(all(f[0] for f in O[i][p]) for i in IDS for p in 'ABC'), {i: {p: [f[0] for f in O[i][p]] for p in 'ABC'} for i in IDS})
    check('B and C are their own shapes (Monolith B = wings, C = the stacks)', O['mage_monolith']['B'][0][3] == 'BA' and O['mage_monolith']['C'][0][3] == 'CQ', O['mage_monolith'])
    check('per-floor shapes: Muspelheim B = chasm, river, keep, towers, hill', [f[3] for f in O['muspelheim']['B']] == ['BG', 'BM', 'BC', 'BK', 'BF'], [f[3] for f in O['muspelheim']['B']])
    check('the Monolith is a long rectangle in B (w ≥ 2 × h)', O['mage_monolith']['B'][0][1] >= 2 * O['mage_monolith']['B'][0][2], O['mage_monolith']['B'][0])
    check('the Crimson Spire narrows as you climb (B)', O['mage_crimson_spire']['B'][2][1] < O['mage_crimson_spire']['B'][0][1], O['mage_crimson_spire']['B'])
    check('the game keeps today\'s floors (A) until a pick', r['pickA'] == 'A' and r['aKind'] is None, r)
    print('errs', g.errs[:3])

with game(new=None, painted=False, w=1280, h=720) as g:
    g.wait(5000)
    t = g.js("(()=>{ var s=game.scene.getScene('Title'); return {btns:s&&(s._t144?s._t144Labels:s._opts&&s._opts.btns), painted:!!(s&&s._t144), saves:ZSave.players().length}; })()")
    check('the title shows both buttons with no save (%s)' % t, t and t['btns'] == ['NEW PLAYER', 'RETURNING PLAYER'] and t['saves'] == 0, t)

with game(painted=False, w=1280, h=720) as g:
    g.wait(7000)
    r = g.js("""(()=>{ var o={}; o.rmax=VILLAGE_RMAX; o.f175=!!VR.f175; var P=villagePlan(5); o.lm=VR_EXTRA._lm165; o.yard=(VR_EXTRA.yard||[]).length; o.yardSpots=(P.props||[]).length;
      var k={keyCode:9,isDown:true,_justDown:true}; o.stale=Phaser.Input.Keyboard.JustDown(k);
      document.dispatchEvent(new KeyboardEvent('keydown',{key:'Tab',bubbles:true})); var k2={keyCode:9,isDown:true,_justDown:true}; o.fresh=Phaser.Input.Keyboard.JustDown(k2);
      var ws=game.scene.getScene('World'); ws.player.cont.setVisible(false); o.ride=!!ws._p173ride; return o; })()""")
    check('the town is the round-163 layout again (radius 48), with the Relic Hall and the clock tower kept (%s)' % r.get('lm'), r['rmax'] == 48 and r['f175'] and r['lm'] and r['lm'].get('relic') and r['lm'].get('clock'), r)
    check('a stale Tab press no longer walks you into a site; a fresh one does', r['stale'] is False and r['fresh'] is True, r)
    g.wait(2600)
    v = g.js("game.scene.getScene('World').player.cont.visible")
    check('a hidden hero (outside a lift ride) is shown again within 2 s', v is True, v)
    print('errs', g.errs[:3])
s1 = open(os.path.join(R, 'src', 'js', '27zzzo-first170.js'), encoding='utf-8').read(); s2 = open(os.path.join(R, 'src', 'js', '21t-lessons.js'), encoding='utf-8').read()
check('Oswin tells you about Tumbler Pia in his first talk; her lessons are in her own voice', 'Tumbler Pia keeps her meadow' in s1 and "L[0]==='roll'" in s2)

src = open(os.path.join(R, 'src', 'js', '27zzzo-first170.js'), encoding='utf-8').read()
check('a new game\'s first talk with Oswin has the sigil-stone line', 'your true quests begin' in src and 'sigil stone opens it' in src)
L = [l.strip() for l in open(os.path.join(R, 'sprites', 'requests', 'crypt175.txt')) if l.strip() and not l.startswith('#')]
art = open(os.path.join(R, 'src', 'js', '07zt68-art-r175.js'), encoding='utf-8').read()
check('the crypt paint list: 8 guardians in alcoves and the hall, each sheet defined', len(L) == 9 and all(('"' + i + '"') in art for i in L), L)
P = json.load(open(os.path.join(R, 'sprites', 'anim', 'plan.json')))['requests'] if os.path.isfile(os.path.join(R, 'sprites', 'anim', 'plan.json')) else []
check('the animation requests: 126 hero moves, 680 in all (or the plan is made on the PC)', (len(P) == 680 and sum(1 for q in P if q['wave'] == 'H') == 126) or not P, len(P))
th = open(os.path.join(R, 'lab', 'src', 'js', '79t0-lab-themes.js'), encoding='utf-8').read()
m = re.search(r'var TH175=(\{.*?\});\n', th, re.S); T = json.loads(m.group(1))
check('the Lab by theme: %d tabs (20 in round 175, + Numbers and Difficulty in 176b), short names, every picture has its blob' % len(T['T']), len(T['T']) >= 20 and all(len(t['s']) <= 9 for t in T['T']) and all(i[0] in T['B'] for t in T['T'] for s in t['sec'] for k in ('imgs', 'vids') for i in s.get(k, [])))
sets = open(os.path.join(R, 'lab', 'src', 'js', '99-lab-sets.js'), encoding='utf-8').read()
check('the theme tabs are the Lab\'s buttons; the rounds are in the drop-down', "var LAB_NOW=['tRun'" in sets)
# ── round 175f: the play-test and the town audit on the old village ──
with game(painted=False, w=1280, h=720) as g:
    g.wait(2500)
    r = g.js("""(()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState, o={};
      o.side=ZJOUR.side(ws).map(function(G){ return G.L.map(function(x){ return x.id; }).join(','); }).join('|');
      ps.unlockedSections=[1,2]; o.s2=ZT172.season(ps); o.n0=ZT172.SEASONS[0][1]; ps.unlockedSections=[1,2,3,4]; ps.grimnirDown=1; o.s4g=ZT172.season(ps); ps.spiritsHome=1; o.s5=ZT172.season(ps); ps.grimnirDown=0; ps.spiritsHome=0; ps.unlockedSections=[1];
      ps.town172={}; o.f0=ZR175F.funded(ps,'sp'); ps.gold=500; ZT172.fund('sp_fest'); o.f1=ZR175F.funded(ps,'sp'); o.vis=!!ZT172.SLATES.sp.filter(function(P){ return P[0]==='sp_fest'; })[0][3].fest; try{ ZT172.close(); }catch(e){}
      ws._ss166={s:'au',day:null,lit:null}; ZSEASON.cur='au'; ZR166.ssTick(); o.cleared=ws._ss166===null; ZSEASON.cur='sp';
      return o; })()""")
    check('175f: a new game\'s journal has no Tumbler\'s Lesson before Oswin names her (%s)' % r['side'], 'roll' not in r['side'], r)
    check('175f: Hallvard\'s slate follows the world\'s season and its name (Summer with Fernheim; Winter after Solmyrk; Freya\'s spring with the spirits home)', r['s2'] == 1 and r['n0'] == 'The thaw' and r['s4g'] == 3 and r['s5'] == 4, r)
    check('175f: a festival\'s set piece waits for its slate; funding it shows in the town', r['f0'] is False and r['f1'] is True and r['vis'] and r['cleared'], r)
f1 = open(os.path.join(R, 'src', 'js', '27zzzo-first170.js'), encoding='utf-8').read(); fw = open(os.path.join(R, 'src', 'js', '21v2-first-win.js'), encoding='utf-8').read(); wk = open(os.path.join(R, 'src', 'js', '21v-first-walk.js'), encoding='utf-8').read()
check('175f: Oswin sends you for the purse first (you have 6 gold after the wolf), then the sword at the shop\'s real price', "'One: '+cn" in f1 and 'ITEMS.iron_sword.buy' in f1 and 'go next door' not in f1)
check('175f: the wolf fight no longer asks for a roll you have not learned; the gold arrow stays on Oswin through the first lessons', 'Alt' not in fw.split('ZFWIN.card(')[1][:200] and "ps.walk==='move'||ps.walk==='attack')&&ZWALK._ow" in wk)
# ── round 175g: Proposal B, P1–P3, G1 and the town picks ──
with game(painted=False, w=1280, h=720) as g:
    g.wait(3000)
    r = g.js("""(()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState, S=ZF170.st(ps), o={}; ws._newGame=true; S.n=1; ps.walk='attack'; ZFWIN.on=true; ZWALK.on=true; ps.firstWin=undefined;
      o.wolf=ZF170.wolfNow(ws); o.lead=!!(ZWALK._ow&&ZWALK._ow.path&&ZWALK._ow.path.length>3); o.walk=ps.walk;
      ps.firstWin=4; var g0=ps.gold||0; ZB175.tick(); o.shep=(ps.gold||0)-g0;
      ps.walk='guild'; try{ ZDLG.on=false; }catch(e){} ZF170.first(ws); o.b=S.b; o.tq0=JSON.stringify(ZOSW.tq(ps)); ps.walk='runa'; var t=ZJOUR.target(ws); o.runaArrow=t&&t.t;
      var G=ZJOUR.side(ws); o.groups=G.map(function(x){ return x.n+':'+x.L.length; }).join('|');
      ps.walk='done'; ZOSW.talk(ws); o.early=JSON.stringify(ZOSW.tq(ps));
      S.sw=1; S.arm=1; ps.canRoll=true; S.twin=2; ZOSW.talk(ws); o.out=S.out; o.tq=ZOSW.tq(ps).camp; var C=ZOSW.camp(ws); o.camp=C&&C.id; o.campD=C?Math.round(Math.hypot(C.tx-CENTER_X,C.ty-CENTER_Y)):null;
      var P=ZROLL.spot(ws); o.pia=[Math.round(P.x/TILE-CENTER_X),Math.round(P.y/TILE-CENTER_Y)];
      var st=ZJOUR.steps(ws), cur=st.find(function(x){ return x.cur; }); o.cur=cur&&cur.id;
      var k=ZG175.key('s1_b_elven_library',1); o.g1=k&&MDEFS[k].name; o.g1hp=k&&MDEFS[k].hp>MDEFS[_bonusMiniBossKey(1)].hp;
      o.f175=JSON.stringify(VR.f175); var Pl=villagePlan(5); o.heroes=Pl.landmarks.some(function(L){ return /Heroes/.test(L.text); }); o.yard=(VR_EXTRA.yard||[]).length;
      o.q=[ZT175G.quarter(12,-8),ZT175G.quarter(-40,0),ZT175G.quarter(0,0)].join('|'); return o; })()""")
    check('175g: after the three swings Oswin leads you to the pen; the shepherd pays 40 gold', r['wolf'] and r['lead'] and r['walk'] == 'wolf' and r['shep'] == 40, r)
    check('175g (B): the first talk sends no one out — "Ready in the village" (5 rows) leads the journal; Runa first on the arrow', r['b'] == 1 and '"camp":0' in r['tq0'] and r['groups'].startswith('Ready in the village:5') and r['runaArrow'] == 'Elder Runa, by the Runestone', r)
    check('175g (B): not ready → Oswin reminds you; ready → beyond the wall (the purse and the net)', '"camp":0' in r['early'] and r['out'] == 1 and r['tq'] == 1, r)
    check('175g P1: Oswin\'s camp is the one on the east road, about 46 tiles out (%s)' % r['campD'], r['camp'] == 'c1_osw' and 40 <= r['campD'] <= 58, r)
    check('175g P2 + P3: the boss dungeon is not the first quarter on the arrow; Pia stands at her fixed spot (%s)' % r['pia'], r['cur'] != 'sig1_1' and abs(r['pia'][0] - 3) <= 6 and abs(r['pia'][1] + 29) <= 6, r)
    check('175g G1: each side site has a guardian of its own (Quillmoth, the Page Warden), stronger than the elite', r['g1'] == 'Quillmoth, the Page Warden' and r['g1hp'], r)
    check('175g town: the mill from the start, roads by stage, the yard wall, the squares; the Heroes\' Square; the quarters', all(k in r['f175'] for k in ('"mills0":true', '"roads":true', '"yardWall":true', '"squares":true')) and r['heroes'] and r['q'] == "The Market|The Masters' Yard|The Green", r)
L2 = [l.strip() for l in open(os.path.join(R, 'sprites', 'requests', 'r175g.txt')) if l.strip() and not l.startswith('#')]
art2 = open(os.path.join(R, 'src', 'js', '07zt69-art-r175g.js'), encoding='utf-8').read()
check('175g: the r175g paint list (the long pier, jetties, Pia\'s meadow, signposts, the Heroes\' Square, 12 guardians in 6 sheets), each sheet defined', len(L2) == 11 and all(('"' + i + '"') in art2 for i in L2), L2)
# ── round 175h: the sites by your notes, the end at sea, the slates' pieces ──
with game(painted=False, w=1280, h=720) as g:
    g.wait(3000)
    r = g.js("""(()=>{ var o={bad:[]}, ws=game.scene.getScene('World'); Object.keys(ZS175H.OPS).forEach(function(id){ ZSP._d={}; var D=ZSP.design(id,3); (D&&D.floors||[]).forEach(function(F,i){ if(F&&F.g&&!ZS175H.reach(F))o.bad.push(id+':'+(i+1)); }); });
      o.n=Object.keys(ZS175H.OPS).length; var S=ZEND175.sea(ws); o.sea=!!(S&&S.wreck&&S.lighthouse); o.isle=ZEND175.ISLE_R>3;
      o.pieces=typeof ZT175H!=='undefined'; return o; })()""")
    check('175h: all %d sites changed by your notes keep a way through on every floor (%s)' % (r['n'], r['bad'] or 'none cut'), r['n'] == 14 and not r['bad'], r)
    check('175h: the open sea is found from Mirror Lake (lighthouse, wreck), the isle blocks the boat', r['sea'] and r['isle'], r)
    check('175h: the painted slate pieces are wired', r['pieces'], r)
t144 = open(os.path.join(R, 'src', 'js', '27zc-title144.js'), encoding='utf-8').read()
check('175h: the painted title draws both buttons with no save too (the video showed one)', 'var has=true' in t144)
mi = open(os.path.join(R, 'src', 'js', '10x-mira.js'), encoding='utf-8').read()
check('175h: the freed spirits say "Cinderheim\'s cruelest Binder" (no stray apostrophe, US spelling)', "'\\'s cruelest Binder" in mi and 'cruellest' not in mi)
print('\nround 175: %d passed, %d failed' % (ok, bad)); sys.exit(1 if bad else 0)
