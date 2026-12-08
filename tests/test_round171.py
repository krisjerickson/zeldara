"""Round 171 — Kris's layout picks are the game's (ZS170.PICK), and every floor of every one of the twenty realm sites carries its interactions again:
the main puzzle, the trap run and its chest, the hidden treasure room, the site key on the first floor; the keep's portcullises; the side caverns,
the lava islands, the river, the bone heaps; bigger rooms in the halls. Every floor builds in the game and is joined end to end.
    python3 tests/test_round171.py"""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import game
res = []
def check(n, ok, info=''):
    res.append(bool(ok)); print(('PASS ' if ok else 'FAIL ') + n + ('  ' + str(info)[:700] if info != '' else ''), flush=True)
WANT = {'silverwood':'B','sunken_courtyard':'A+','elven_library':'B','hyrule_keep':'B','mushroom_forest':'B','frost_cathedral':'C','lake_ring':'HM','moonglass':'B','crystal_grotto':'C','root_hollow':'C',
        'observatory':'A','bone_pit':'C','sky_cloister':'A','rivendell':'A','pillared_hall':'A','dawn_sanctum':'B','lava_archipelago':'A+','reflecting_hall':'C','boulder_field':'B','spiral_chasm':'C'}
with game(new=False, painted=False, w=1000, h=700, save=json.dumps({"rescued":[1,2,3,4],"unlockedSections":[1,2,3,4],"gold":10})) as g:
    g.wait(6000)
    r = g.js(r"""(()=>{ var out={}, D={s1_tower:'silverwood',s1_dungeon:'sunken_courtyard',s2_tower:'frost_cathedral',s2_dungeon:'lake_ring',s3_tower:'observatory',s3_dungeon:'bone_pit',s4_tower:'dawn_sanctum',s4_dungeon:'lava_archipelago'};
      ZS170.force=null; [1,2,3,4].forEach(function(q){ _rosterSitesFor(q).forEach(function(S){ var id=D[S.id]||S.id.split('_b_')[1], F=[]; ZSP._d={};
        try{ var Des=ZSP.design(id,S.floors); for(var f=0;f<S.floors;f++){ var Fl=_buildSiteFloor(_siteFloorSpec(S,f,S.floors)), st=Fl.site||{}, pz=st.pz||{}, objs=pz.objs||[], G=Des.floors[f], B=ZSP.bfs(G,G.up), n=0, ok=0;
            for(var k=0;k<G.w*G.h;k++){ var v=G.g[k]; if(v===1||v===4||v===5){ n++; if(B[k]>=0)ok++; } } var t=G.goal||G.down;
            F.push({main:pz.main||null, need:pz.need||0, objs:objs.length, key:objs.some(function(o){ return o.t==='sitekey'; }), trap:!!(pz.traps&&pz.traps.length), chest:!!pz.chest, sec:(st.secrets||[]).length, gates:objs.filter(function(o){ return o.t==='gate'; }).length, joined:ok>=n*0.97&&!!t&&B[t[1]*G.w+t[0]]>=0, hints:Object.keys(G.hints||{}).filter(function(h){ return /^(islets|lakes|sidecaves|bones|river)$/.test(h); }).map(function(h){ return h+':'+G.hints[h]; }).join(',')}); } }catch(e){ F.push('ERR '+e.message); }
        out[id]={pick:ZS170.pick(id), floors:F}; }); }); ZSP._d={}; return out; })()""")
    picks = {k: v['pick'] for k, v in r.items()}
    check('the twenty realm sites use Kris\'s round-170 picks', picks == WANT, {k: (picks.get(k), WANT[k]) for k in WANT if picks.get(k) != WANT[k]})
    bad = {k: v['floors'] for k, v in r.items() if any(isinstance(f, str) or not (f['main'] and f['need'] and f['objs'] >= 2 and f['sec'] >= 1 and f['joined']) for f in v['floors'])}
    check('every floor of every site builds, is joined end to end, and has its main puzzle, its objects and a hidden treasure room', not bad, bad)
    nokey = [k for k, v in r.items() if not isinstance(v['floors'][0], str) and not v['floors'][0]['key'] and k in ('silverwood','sunken_courtyard')]
    trap = sum(1 for v in r.values() for f in v['floors'] if isinstance(f, dict) and (f['trap'] or f['chest'])); tot = sum(len(v['floors']) for v in r.values())
    check('the Gildenmark\'s site keys lie on their first floors; traps and their chests on %d of %d floors' % (trap, tot), not nokey and trap >= tot * 0.9, {'nokey': nokey})
    check('the keep\'s gates are portcullises again (Pale Keep)', any(f['gates'] for f in r['hyrule_keep']['floors']), r['hyrule_keep'])
    extra = {k: [f['hints'] for f in r[k]['floors']] for k in ('sunken_courtyard', 'lava_archipelago', 'lake_ring', 'bone_pit')}
    check('the additions are there: side caverns (Sunken Courtyard), lava islands (Molten Isles), the river (Ringmere), bone heaps (Bonedeep)', all(any(h for h in v) for v in extra.values()), extra)
    check('no page errors', not g.errs, g.errs[:3])
with game(new=False, painted=True, save=json.dumps({"rescued":[1,2,3,4],"unlockedSections":[1,2,3,4],"gold":10})) as g:
    g.wait(7000)
    out = {}
    for sid in ('s1_tower', 's2_dungeon', 's1_b_hyrule_keep'):
        r = g.js("""(async()=>{ var w=function(ms){ return new Promise(function(r){ setTimeout(r,ms); }); }; try{ var D0=game.scene.getScene('Dungeon'); if(D0&&D0.sys.settings.status>=5&&D0.sys.settings.status<=6)D0._exitToWorld(null); }catch(e){} await w(1500);
          var ws=game.scene.getScene('World'), S=ws.wd.sites.find(function(s){ return s.id==='%s'; }); ws._enterSite(S); for(var k=0;k<24;k++){ await w(500); var D=game.scene.getScene('Dungeon'); if(D&&D._site&&D.sys.settings.status>=5&&D.interactables&&D.interactables.length)break; }
          var D=game.scene.getScene('Dungeon'); return D?{floor:D.floor, n:D.interactables.length, pz:!!(D._pzO&&D._pzO.length), mons:(D.monsters||[]).length}:null; })()""" % sid)
        out[sid] = r
    check('the picked layouts play: a site entered, its floor built with its puzzle pieces and monsters (%s)' % ', '.join(out), all(v and v['n'] > 0 and v['pz'] and v['mons'] > 0 for v in out.values()), out)
    check('no page errors (playing)', not g.errs, g.errs[:3])
print('%d/%d' % (sum(res), len(res)))
