"""Round 173 — the mage towers, castles and isles grown (×1.32), the realm passes wired (Mira's lift ridden), the hero lifted out of the realm's
colour grade, Runa's realm card, camps → rune-posts → outposts, the Relic Hall's blessings, the sky ports taken out (Kris ✓ S4), the town's two
new ring streets and denser end, the Glasswrights' Tale, and the opening's three panels and clips asked again (cartoon only, the twins the only
children).
    python3 tests/test_round173.py"""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import game
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
res = []
def check(n, ok, info=''):
    res.append(bool(ok)); print(('PASS ' if ok else 'FAIL ') + n + ('  ' + str(info)[:700] if info != '' else ''), flush=True)

# the words sent for the opening's panels and clips (no browser)
V = json.load(open(os.path.join(ROOT, 'sprites', 'requests', 'video.json'), encoding='utf-8'))['clips']
cl = {c['id']: c for c in V}
check('the opening\'s clips ask to stay a hand-painted cartoon with no new children, and "the youngest villagers" is gone',
      all('never photorealistic' in cl[k]['request'] and 'no children except the two twins' in cl[k]['request'] and 'live action' in cl[k]['neg'] for k in ('pn_saga_basket', 'pn_saga_raised', 'pn_saga_eyes'))
      and 'youngest' not in cl['pn_saga_raised']['request'], {k: cl[k]['request'][-160:] for k in ('pn_saga_raised',)})
SC = {q['id']: q for q in json.load(open(os.path.join(ROOT, 'sprites', 'requests', 'scenery.json'), encoding='utf-8'))['requests']}
words = {k: json.dumps(SC.get(k, {})) for k in ('sc_pn_saga_basket', 'sc_pn_saga_raised', 'sc_pn_saga_eyes')}
check('the three panels asked again say the twins are the only children (every other person a grown adult), in the cartoon style',
      all('ONLY children' in w and 'never photographic' in w for w in words.values()), {k: len(v) for k, v in words.items()})
check('the five panels of the Glasswrights\' Tale are on the paint list (r173.txt) and in the requests', all(('sc_pn_gt173_%d' % i) in SC for i in range(1, 6)), [k for k in SC if 'gt173' in k])

with game(new=False, painted=False, w=1000, h=700, save=json.dumps({"rescued": [1, 2, 3, 4], "unlockedSections": [1, 2, 3, 4], "gold": 10, "ownedMounts": ["storm_drake", "boar"], "activeMount": "storm_drake"})) as g:
    g.wait(7000)
    r = g.js(r"""(()=>{ var o={done:(ZS173.done||[]).length, bad:[]}; var chk=function(id,nf){ ZSP._d={}; return ZSP.design(id,nf).floors.map(function(G){ ZSP.check(G); return [G.w,G.h,G.ok]; }); };
      ZS173.done.forEach(function(id){ var D=ZSP.T[id], nf=(ZSP.zsdSite(id)||{}).floors||3, a=chk(id,nf), s=D.s, gn=D.gen; if(D._o173.s)D.s=D._o173.s; else delete D.s; D.gen=D._o173.gen; var b=chk(id,nf); D.s=s; D.gen=gn;
        var grown=a.every(function(x,i){ return x[0]*x[1]>=b[i][0]*b[i][1]; }), worse=a.some(function(x,i){ return !x[2]&&b[i][2]; }); if(!grown||worse)o.bad.push([id,a,b]); });
      ZSP._d={}; return o; })()""")
    check('all 32 mage towers, castles and familiar isles have their floors grown, and none is less joined than before (%d)' % r['done'], r['done'] == 32 and not r['bad'], r['bad'][:3])
    r = g.js(r"""(()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState; return {sky:ws.wd.sites.filter(function(s){ return s.type==='skyport'||/_skyport$/.test(s.id); }).length, q:ALL_MAIN_QUESTS.length, qsky:ALL_MAIN_QUESTS.filter(function(k){ return /sky/.test(k); }).length,
      fliers:['sky_glider','storm_drake','ember_phoenix','void_serpent','sky_eagle'].filter(function(k){ return MOUNTS[k]; }), owned:ps.ownedMounts, act:ps.activeMount, bow:ZSov.SETS.filter(function(S){ return S.piece==='sov_bow'; })[0].how, dragon:MOUNTS.dragon.src}; })()""")
    check('the sky ports are out: no sky port in the world, the Dragon at twelve great quests, the fliers gone (a save\'s flier → the horse), the bow at six castles',
          r['sky'] == 0 and r['q'] == 12 and r['qsky'] == 0 and not r['fliers'] and 'storm_drake' not in r['owned'] and 'horse' in r['owned'] and r['act'] != 'storm_drake' and 'castles' in r['bow'] and 'twelve' in r['dragon'], r)
    r = g.js(r"""(()=>{ var p=villagePlan(5), p4=villagePlan(4), st=(p.streets||p.street||[]); var ring=function(P,r){ var n=0; Object.keys(P.kinds||{}).forEach(function(k){ var a=k.split(','), d=Math.hypot(+a[0]+0.5,+a[1]+0.5); if(Math.abs(d-r)<0.7&&/^v(rd_|lane|street)/.test(P.kinds[k]))n++; }); return n; };
      return {houses5:p.houses&&p.houses.length||p.houses, houses4:p4.houses&&p4.houses.length||p4.houses, r26:ring(p,26), r39:ring(p,39), r39at4:ring(p4,39), lookout:(p.landmarks||[]).some(function(L){ return /Lookout/.test(L.text); }), dock:(p.landmarks||[]).some(function(L){ return /Sky Dock/.test(L.text); }), keys:Object.keys(p).slice(0,20)}; })()""")
    check('the town: rings at 26 (from stage 3) and 39 (stage 5) laid, 50 buildings at the end (was 38), Vela\'s Lookout instead of the Sky Dock',
          r['houses5'] >= 48 and r['r26'] > 60 and r['r39'] - r['r39at4'] > 100 and r['lookout'] and not r['dock'], r)
    check('no page errors', not g.errs, g.errs[:3])

with game(new=False, painted=True, w=1280, h=720, save=json.dumps({"rescued": [1, 2, 3, 4], "unlockedSections": [1, 2, 3, 4], "gold": 10, "relics": ["a"] * 12,
                                                                    "completedQuests": ["s1_tower", "s1_dungeon", "s2_tower", "s2_dungeon", "s3_tower", "s3_dungeon", "s4_tower", "s4_dungeon"]})) as g:
    g.wait(9000)
    g.js("(()=>{ try{ ZMIRA.on=false; FairyTalk.close(); }catch(e){} try{ ZDLG._q=[]; for(var i=0;i<8&&ZDLG.open&&ZDLG.cur;i++)ZDLG.cur.close(); }catch(e){} })()")
    r = g.js(r"""(()=>{ var ws=game.scene.getScene('World'), G=ws.wd.gates||[]; G.forEach(function(g){ g.open=true; ZP173.draw(ws,g); }); var Q=ws._p173||{}; return {gates:G.length, kinds:G.map(function(g){ return g.kind; }), drawn:Object.keys(Q).filter(function(k){ return Q[k].im&&Q[k].im.scene; }).map(function(k){ return Q[k].g.kind; })}; })()""")
    check('the realm passes: every open crossing shows its builder\'s painted work (%s)' % ', '.join(sorted(set(r['drawn']))), r['gates'] > 0 and len(r['drawn']) == r['gates'], r)
    r = g.js(r"""(async()=>{ var ws=game.scene.getScene('World'), Q=ws._p173||{}, k=Object.keys(Q).filter(function(k){ return Q[k].g&&Q[k].g.kind==='lift'; })[0]; if(!k)return {lift:false}; var q=Q[k], b=q.box, g=q.g, P=ws.player, vert=g.dir==='v', S=ZP173.span(g);
      var a=(S.lo-2.5)*TILE; P.x=vert?g.x*TILE+TILE/2:g.x*TILE+TILE/2+a; P.y=vert?g.y*TILE+TILE/2+a:g.y*TILE+TILE/2; var x0=P.x, y0=P.y; ws._p173cool=0; ZP173.ride(ws,g,b); await new Promise(r=>setTimeout(r,ZP173.RIDE_MS+800));
      return {lift:true, moved:Math.round(Math.hypot(P.x-x0,P.y-y0)/TILE), span:S.hi-S.lo, riding:!!ws._p173ride, vis:P.cont.visible}; })()""")
    check('Mira\'s lift carries you across the Great Scar and sets you down', r.get('lift') and r['moved'] >= r['span'] + 3 and not r['riding'] and r['vis'], r)
    r = g.js(r"""(()=>{ var ws=game.scene.getScene('World'); return {f:!!(ws.player&&ws.player.cont&&ws.player.cont.filters&&(ws.player.cont.filters.internal&&ws.player.cont.filters.internal.list.length||ws.player.cont._zhi173)), on:ZHI173.on, grade:!!(ws.cameras.main._zlr&&ws.cameras.main._zlr.cm)}; })()""")
    check('the hero is lifted out of the realm\'s colour grade when a grade is on (the inverse filter on the hero)', r['on'] and (r['f'] or not r['grade']), r)
    r = g.js(r"""(()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState, o=ZR173.card(ws,2); var C=ws._camps||[], mine=C.filter(function(c){ return c.sec===1&&/^c1_/.test(c.id); }); ps.campsCleared=ps.campsCleared||{}; mine.forEach(function(c){ ps.campsCleared[c.id]=1; }); ZR173.outposts(ws);
      return {title:o.title, lines:o.text.split('\n').length, heart:/Heartglass|Lodestar/.test(o.text), camps:mine.length, out:(ws.wd.waystones||[]).filter(function(w){ return w.id==='ws_outpost_1'; }).length}; })()""")
    check('Runa\'s card for Fernheim lists the four sigil quarters and its part of the Lodestar; clearing every Gildenmark camp grows the Outpost waystone', 'Fernheim' in r['title'] and r['lines'] >= 5 and r['heart'] and r['camps'] > 0 and r['out'] == 1, r)
    r = g.js(r"""(async()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState; ps.gt173=0; VR_EXTRA.glimmer=true; var D=ZGT173.door(); if(!D)return {door:false}; ZFR146.ids=function(){ return ['forge_x']; }; await new Promise(r=>setTimeout(r,1000)); var s1=ps.gt173;
      ws.player.x=D.x; ws.player.y=D.y+TILE; await new Promise(r=>setTimeout(r,1600)); var el=document.getElementById('fairy-talk'), t=el&&el.style.display!=='none'?el.textContent:''; for(var i=0;i<8;i++){ var b=el&&[].slice.call(el.querySelectorAll('button')).filter(function(b){ return /Go on|carry/.test(b.textContent); })[0]; if(!b)break; b.click(); await new Promise(r=>setTimeout(r,200)); }
      return {door:true, sent:s1, open:/glasswright/i.test(t), end:ps.gt173, help:(ZHELP.L||[]).some(function(h){ return /Glasswrights/.test(h.title); }), saga:!!ZSAGA_SETS.glasswright&&ZSAGA_SETS.glasswright.length}; })()""")
    check('the Glasswrights\' Tale: word comes when a forge rises; at the Glimmerhall\'s door Sólveig tells it page by page; it goes to the Help list; the cut-scene set waits for its panels',
          r.get('door') and r['sent'] == 1 and r['open'] and r['end'] == 2 and r['help'] and r['saga'] == 5, r)
    r = g.js(r"""(()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState, D=game.scene.getScene('Dungeon'); var sc={sys:{settings:{key:'Dungeon'}},_site:{id:'x'},cameras:{main:{flash:function(){}}}}; ps.hp=0; ps._r173ls=null; _heroDied(sc); var a=ps.hp; ps.hp=0; var called=false; return {first:a, relics:ZR173.relics(ps)}; })()""")
    check('12 relics: the Last Stand leaves you at 1 health the first time on a floor', r['first'] == 1 and r['relics'] >= 12, r)
    check('no page errors', not g.errs, g.errs[:3])
print('%d / %d passed' % (sum(res), len(res)))
