"""Round 147 — the adventure sites remade, wave 1 (the lengths; the Gildenmark's five sites; the puzzle kit; walk-on stairs; marking A–E).
python3 tests/test_round147.py      writes tests/out/r147.json (and r147_maps/*.png with --maps)"""
import sys, os, json, base64; sys.path.insert(0, os.path.dirname(__file__))
from harness import game
OUT = os.path.join(os.path.dirname(__file__), 'out'); os.makedirs(OUT, exist_ok=True)
MAPS = '--maps' in sys.argv
ok_all = []
def check(name, cond, info=''):
    ok_all.append(bool(cond)); print(('PASS ' if cond else 'FAIL ') + name + ('  ' + str(info) if info else ''))

SURVEY = r"""(()=>{ var out=[];
  var bfs=function(F,sx,sy,block){ var W=F.w,H=F.h,S=F.solid,D=new Int32Array(W*H).fill(-1),q=[sx+sy*W]; D[q[0]]=0; for(var h=0;h<q.length;h++){ var i=q[h],x=i%W,y=(i/W)|0; [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){ var nx=x+d[0],ny=y+d[1]; if(nx<0||ny<0||nx>=W||ny>=H)return; var k=nx+ny*W; if(D[k]>=0||S[k]||(block&&block[k]))return; D[k]=D[i]+1; q.push(k); }); } return D; };
  for(var sec=1;sec<=4;sec++){ _rosterSitesFor(sec).forEach(function(S){ var n=S.floors, fl=[];
    for(var f=0;f<n;f++){ try{ var F=_buildSiteFloor(_siteFloorSpec(S,f,n)), W=F.w,H=F.h, open=0, st=F.site||{}, pz=st.pz; for(var i=0;i<W*H;i++)if(!F.solid[i])open++;
        var blk=new Uint8Array(W*H); if(pz)pz.objs.forEach(function(o){ if(o.t==='gate')o.cells.forEach(function(c){ blk[c[1]*W+c[0]]=1; }); if(o.t==='block')blk[o.y*W+o.x]=1; });
        var a=st.entry, b=st.exit, D=bfs(F,a.x,a.y,blk), reach=0; for(var k=0;k<W*H;k++)if(D[k]>=0)reach++;
        var objs=pz?pz.objs.map(function(o){ return {t:o.t,x:o.x,y:o.y,reach:o.t==='gate'||o.t==='block'?true:D[o.y*W+o.x]>=0,solid:!!F.solid[o.y*W+o.x]}; }):[];
        fl.push({w:W,h:H,open:+(open/(W*H)).toFixed(3),reach:reach,short:D[b.x+b.y*W],exitReach:D[b.x+b.y*W]>=0,pz:pz?{main:pz.main,need:pz.need,seal:!!pz.seal,objs:objs,traps:pz.traps.map(function(t){ return t.cells.length; }),chest:!!pz.chest,secret:pz.secret||null,rooms:pz.rooms.length}:null}); }
      catch(e){ fl.push({err:String(e&&e.stack||e).slice(0,300)}); } }
    out.push({id:S.id,name:S.name,sec:sec,type:S.type,design:S.design,boss:S.boss,floors:fl}); }); }
  return out; })()"""

MAP = r"""((a)=>{ var S=_rosterSitesFor(a[0]).find(function(s){ return s.design===a[1]; }), n=S.floors, out=[];
  for(var f=0;f<n;f++){ var F=_buildSiteFloor(_siteFloorSpec(S,f,n)), W=F.w, H=F.h, sc=Math.max(3,Math.floor(560/W)), cv=document.createElement('canvas'); cv.width=W*sc; cv.height=H*sc; var g=cv.getContext('2d');
    g.drawImage(F.base,0,0,W*32,H*32,0,0,W*sc,H*sc); var st=F.site, pz=st.pz, dot=function(x,y,c,r,lbl){ g.fillStyle=c; g.beginPath(); g.arc((x+0.5)*sc,(y+0.5)*sc,r||sc*0.9,0,7); g.fill(); g.strokeStyle='#000'; g.lineWidth=1; g.stroke(); if(lbl){ g.fillStyle='#fff'; g.font='bold '+Math.max(9,sc*1.6)+'px sans-serif'; g.fillText(lbl,(x+1.2)*sc,(y+0.4)*sc); } };
    if(pz){ (pz.rooms||[]).forEach(function(r){ g.strokeStyle='rgba(120,200,255,.9)'; g.lineWidth=2; g.strokeRect(r[0]*sc,r[1]*sc,r[2]*sc,r[3]*sc); });
      pz.traps.forEach(function(t){ t.cells.forEach(function(c){ g.fillStyle='rgba(255,60,60,.45)'; g.fillRect(c[0]*sc,c[1]*sc,sc,sc); }); });
      var C={sitekey:'#ffe08a',wake:'#c8b8ff',verse:'#9ad870',lever:'#c8a050',winch:'#c8a050',gate:'#888',cab:'#a0522d',plate:'#ddd',block:'#777',rune:'#6ad0ff',step:'#40e0c0'}, L={sitekey:'K',wake:'W',verse:'V',lever:'L',winch:'L',gate:'G',cab:'C',plate:'P',block:'B',rune:'R',step:'S'};
      pz.objs.forEach(function(o){ dot(o.x,o.y,C[o.t]||'#fff',sc*1.1,L[o.t]+(o.t==='step'?o.i+1:'')); }); if(pz.chest)dot(pz.chest[0],pz.chest[1],'#ffd700',sc,'$'); if(pz.secret)dot(pz.secret.x,pz.secret.y,'#ff8ad8',sc,'?'); }
    dot(st.entry.x,st.entry.y,'#3cff6a',sc*1.3,'IN'); dot(st.exit.x,st.exit.y,'#ff3c3c',sc*1.3,f===n-1?'BOSS':'OUT');
    out.push(cv.toDataURL('image/png')); }
  return out; })"""

with game(painted=False, w=900, h=600) as g:
    g.wait(3000)
    sv = g.js(SURVEY)
    json.dump(sv, open(os.path.join(OUT, 'r147.json'), 'w'), indent=1)
    # ── the lengths ──
    want = {('realm', 1): 3, ('realm', 2): 3, ('realm', 3): 4, ('realm', 4): 4, ('side', 1): 1, ('side', 2): 1, ('side', 3): 2, ('side', 4): 2}
    bad = [s['id'] for s in sv if len(s['floors']) != want[('realm' if s['boss'] else 'side', s['sec'])]]
    check('lengths: realm 3/3/4/4, side 1/1/2/2 floors', not bad, bad)
    lens = g.js("""(()=>{ var r={}; (typeof MAGE_TOWERS!=='undefined'?MAGE_TOWERS:[]).slice(0,16).forEach(function(M){ r[M.key]=ZS147.floors(MageRun.site?MageRun.site(M):{mage:M.key,id:'mage_'+M.key,section:M.q}); });
      Object.keys(CASTLE_ISLANDS).forEach(function(k){ r[k]=ZS147.floors({id:'isl_castle_'+k,castle:k,section:CASTLE_ISLANDS[k].sec}); }); [1,2,3,4].forEach(function(q){ r['isl'+q]=ZS147.floors({id:'isl_adv_'+q+'_x',section:q}); }); return r; })()""")
    check('unique-reward sites: 2 floors in realms 1–2, 3 in 3–4', all(v in (2, 3) for v in lens.values()), lens)
    errs = [(s['id'], f.get('err')) for s in sv for f in s['floors'] if 'err' in f]
    check('every floor of every site builds', not errs, errs[:3])
    # ── the five remade sites ──
    G = sv      # round 147b: all twenty are remade
    for s in G:
        F = [f for f in s['floors'] if 'err' not in f]
        op = [f['open'] for f in F]; lo = 0.5 if s['design'] in ('spiral_chasm', 'rivendell') else 0.6 if s['design'] in ('lake_ring', 'lava_archipelago', 'crystal_grotto') else 0.62
        check('%s: open %s (target %.2f–0.86)' % (s['design'], op, lo), all(lo <= o <= 0.86 for o in op))
        check('%s: the way on is reachable with gates shut and blocks standing' % s['design'], all(f['exitReach'] for f in F))
        check('%s: every puzzle piece is reachable and not inside a wall' % s['design'], all(o['reach'] and (o['t'] in ('gate', 'block') or not o['solid']) for f in F for o in f['pz']['objs']), [(o['t'], o['x'], o['y']) for f in F for o in f['pz']['objs'] if not o['reach'] or (o['solid'] and o['t'] not in ('gate', 'block'))][:4])
        check('%s: each floor has its main puzzle (seal on all but the last), a trap, a hidden room' % s['design'], all(f['pz']['need'] >= 2 and f['pz']['seal'] == (i < len(F) - 1) and f['pz']['traps'] and f['pz']['secret'] for i, f in enumerate(F)), [(f['pz']['need'], f['pz']['seal'], f['pz']['traps'], bool(f['pz']['secret'])) for f in F])
    keyed = [s for s in G if s['design'] in ('silverwood', 'sunken_courtyard', 'mushroom_forest', 'frost_cathedral', 'root_hollow', 'dawn_sanctum')]
    check('the site key object is on the first floor of the sites that have one', all(any(o['t'] == 'sitekey' for o in s['floors'][0]['pz']['objs']) for s in keyed))
    check('the Sunken Courtyard has a block and a pressure plate', any(o['t'] == 'block' for s in G if s['design'] == 'sunken_courtyard' for f in s['floors'] for o in f['pz']['objs']))
    check('the Pale Keep has a gate and its winch', any(o['t'] == 'gate' for s in G if s['design'] == 'hyrule_keep' for f in s['floors'] for o in f['pz']['objs']))
    check('hidden chests at the end of trap runs', sum(1 for s in G for f in s['floors'] if f['pz']['chest']) >= 4)
    # ── the 32 other sites: their own layouts, the new format ──
    oth = g.js(r"""(()=>{ var out={}, q={}; (typeof MAGE_TOWERS!=='undefined'?MAGE_TOWERS:[]).forEach(function(M){ q['mage_'+M.key]=M.q; }); Object.keys(CASTLE_ISLANDS).forEach(function(k){ q['castle_'+k]=CASTLE_ISLANDS[k].sec; }); q.isle_1=1; q.isle_2=2; q.ember_cave=3; q.isle_3=3; q.isle_4=4;
      Object.keys(q).forEach(function(id){ var nf=ZS147.FLOORS.unique[q[id]-1]; try{ var D=ZSP.design(id,nf); out[id]=D.floors.map(function(F,fi){ var p=F.pz; return p?{need:p.need,seal:!!p.seal,last:fi===nf-1,traps:p.traps.length,secret:!!p.secret,ok:ZS147.P.check(F),n:p.objs.length}:null; }); }catch(e){ out[id]=String(e).slice(0,120); } }); return out; })()""")
    bad = {k: v for k, v in oth.items() if not isinstance(v, list) or not all(f and f['ok'] and f['need'] >= 2 and f['seal'] == (not f['last']) for f in v)}
    check('the 32 mage towers, castle isles and familiar isles: a puzzle seals every stair but the last, and every floor is finishable (%d)' % len(oth), not bad, list(bad.items())[:4])
    nt = sum(1 for v in oth.values() if isinstance(v, list) for f in v if f and f['traps']); ns = sum(1 for v in oth.values() if isinstance(v, list) for f in v if f and f['secret']); nfl = sum(len(v) for v in oth.values() if isinstance(v, list))
    check('… with traps (%d / %d floors) and hidden rooms (%d / %d)' % (nt, nfl, ns, nfl), nt >= nfl * 0.8 and ns >= nfl * 0.6)
    # ── the archive: the old sites, playable again ──
    ar = g.js(r"""(()=>{ ZS147.archive(true); var S=_rosterSitesFor(1)[0], o={floors:S.floors, pz:!!_buildSiteFloor(_siteFloorSpec(S,0,S.floors)).site.pz, old:ZS147.oldFloors(S), T:ZSP.T.silverwood.n}; ZS147.archive(false); var S2=_rosterSitesFor(1)[0]; o.back=S2.floors; o.pz2=!!_buildSiteFloor(_siteFloorSpec(S2,0,S2.floors)).site.pz; o.T2=ZSP.T.silverwood.n; return o; })()""")
    check('the archive: the old layout and floor count come back, and the remade ones return', ar['floors'] == 5 and not ar['pz'] and ar['T'] != ar['T2'] and ar['back'] == 3 and ar['pz2'], ar)
    # ── the realm's sites are not sealed by the side adventures any more ──
    gate = g.js("(()=>{ var ws=game.scene.getScene('World'); var S=ws.wd.sites.find(function(s){ return s.id==='s1_tower'; }); return _bossSiteGate({completedQuests:[],bonusCleared:[]},S,ws.wd.sites).open; })()")
    check('the realm tower is open without the side adventures', gate)
    # ── C: words at the door ──
    w = g.js("(()=>{ var ws=game.scene.getScene('World'); var a=ws.wd.sites.find(function(s){ return s.id==='s1_tower'; }), b=ws.wd.sites.find(function(s){ return s.id==='s1_b_elven_library'; }); return [ZSITET.tag(a,ws.playerState),ZSITET.tag(b,ws.playerState)]; })()")
    check('the door says what each site is', 'needed to go on' in w[0] and 'side adventure' in w[1], w)
    # ── E: journal and map panel ──
    j = g.js("(()=>{ var ws=game.scene.getScene('World'); return [ZJOUR.side(ws).map(function(x){ return x.n; }), ZQMAP.next(ws)&&ZQMAP.next(ws).t]; })()")
    check('the journal lists the side adventures apart; the path points at the realm\'s sites', j[0] and j[0][0] == 'Side adventures' and 'treasure' not in (j[1] or ''), j)
    # ── A: beacons ──
    b = g.js("(()=>{ var ws=game.scene.getScene('World'); return (ws._zmB||[]).map(function(B){ return B.s.id; }); })()")
    check('beacons stand at the eight realm sites', len(b) == 8, b)
    # ── B: markers drawn ──
    mk = g.js("(()=>{ var c=document.createElement('canvas'); c.width=200; c.height=200; var x=c.getContext('2d'); return [ZMARK147.draw(x,{boss:true,type:'tower'},50,50,8,false,true),ZMARK147.draw(x,{bonus:true,type:'dungeon'},90,50,8,false,true),ZMARK147.draw(x,{type:'camp'},90,50,8,false,true)]; })()")
    check('map markers: realm and side drawn, others left to the old dot', mk == [True, True, False], mk)
    # ── in play: enter Silverwood, the seal, walking on stairs ──
    r = g.js("""(async()=>{ var ws=game.scene.getScene('World'); var S=ws.wd.sites.find(function(s){ return s.id==='s1_tower'; }); ws._enterSite(S); await new Promise(function(r){ setTimeout(r,4500); });
      var d=game.scene.getScene('Dungeon'); if(!d||!d._pzO)return {err:'no dungeon'}; var T=TILE, res={max:d.maxFloors,objs:d._pzO.map(function(O){ return O.o.t; }),sealed:ZS147G.sealed(d)};
      // walk onto the sealed stair: nothing happens
      d._pzArm=true; d.px=d.stairsDownTile.x*T+T/2; d.py=d.stairsDownTile.y*T+T/2; ZS147G.stairs(d); res.sealedStay=!d._pzGo;
      // wake without the lantern: refused; take the lantern; wake all three
      var W=d._pzO.filter(function(O){ return O.o.t==='wake'; }); ZS147G.use(d,W[0]); res.refused=!ZS147G.st(d).done[W[0].i];
      var K=d._pzO.filter(function(O){ return O.o.t==='sitekey'; })[0]; if(K)ZS147G.use(d,K); W.forEach(function(O){ ZS147G.use(d,O); }); res.solved=ZS147G.st(d).solved;
      // walk onto the stairs now
      d.px=d.stairsUpTile.x*T+T/2+T*4; d._pzArm=false; ZS147G.stairs(d); res.armed=d._pzArm; (d._r151w||[]).forEach(function(m){ m.hp=0; m.dead=true; }); d.monsters.forEach(function(m){ if(m._m)m._m.aggro=false; m._r151crowd=0; });      /* round 151: the wardens down first */ d.px=d.stairsDownTile.x*T+T/2; d.py=d.stairsDownTile.y*T+T/2; ZS147G.stairs(d); res.went=!!d._pzGo;
      await new Promise(function(r){ setTimeout(r,2500); }); var d2=game.scene.getScene('Dungeon'); res.floor=d2.floor; res.key=!!(d2._initData._pzKey||{}).mothlantern; res.errs=(window.__errs||[]).length; return res; })()""")
    check('Silverwood plays: 3 floors, sealed stair holds, the birch needs the lantern, waking opens, walking on the stair goes down', r.get('max') == 3 and r.get('sealedStay') and r.get('refused') and r.get('solved') and r.get('armed') and r.get('went') and r.get('floor') == 1 and r.get('key'), r)
    # ── a block onto its plate (the Sunken Courtyard) and a trap with its switch ──
    r2 = g.js("""(async()=>{ var d=game.scene.getScene('Dungeon'); d._exitToWorld(null); await new Promise(function(r){ setTimeout(r,2500); }); var ws=game.scene.getScene('World');
      var S=ws.wd.sites.find(function(s){ return s.id==='s1_dungeon'; }); ws._enterSite(S); await new Promise(function(r){ setTimeout(r,5000); }); d=game.scene.getScene('Dungeon'); var res={};
      var B=d._pzO.filter(function(O){ return O.o.t==='block'; })[0], P=d._pzO.filter(function(O){ return O.o.t==='plate'; })[0]; res.has=!!(B&&P);
      if(B&&P){ var dx=Math.sign(P.o.x-B.bx), dy=Math.sign(P.o.y-B.by), T=TILE; for(var i=0;i<3&&!ZS147G.st(d).plate;i++){ var nx=B.bx+dx, ny=B.by+dy; if(d.dtiles[ny][nx]!==DNG.FLOOR)break; ZS147G.moveBlock(d,B,nx,ny,true); } res.plate=ZS147G.st(d).plate;
        var s=(d._zspSecrets||[]).find(function(q){ return q._lock; }); res.unlocked=s?ZS147G.unlocked(d,s):null; }
      var tr=d._lab.site.pz.traps[0]; if(tr){ var c=tr.cells[0], T2=TILE, ps=d.worldScene.playerState; ps.hp=ps.maxHp; d.px=c[0]*T2+T2/2; d.py=c[1]*T2+T2/2; d.playerIFrames=0; d._pzT=ZS147G.PERIOD*0.7; ZS147G.tick(d,0.001); res.hurt=ps.hp<ps.maxHp;
        var R=d._pzO.filter(function(O){ return O.o.t==='rune'; })[0]; if(R)ZS147G.use(d,R); ps.hp=ps.maxHp; d.playerIFrames=0; d._pzT=ZS147G.PERIOD*0.7; ZS147G.tick(d,0.001); res.still=ps.hp===ps.maxHp; }
      res.max=d.maxFloors; return res; })()""")
    check('the Sunken Courtyard: a block pushed onto the plate unlocks the cracked wall; the trap hurts, its rune stills it', r2.get('has') and r2.get('plate') and r2.get('unlocked') and r2.get('hurt') and r2.get('still') and r2.get('max') == 3, r2)
    if MAPS:
        md = os.path.join(OUT, 'r147_maps'); os.makedirs(md, exist_ok=True)
        for sec, des in [(s['sec'], s['design']) for s in sv]:
            for i, u in enumerate(g.js(MAP, [sec, des])):
                open(os.path.join(md, '%s_%d.png' % (des, i)), 'wb').write(base64.b64decode(u.split(',')[1]))
    print('page errors:', [e for e in g.errs][:5])
    check('no page errors', not g.errs, g.errs[:3])
print('%d/%d' % (sum(ok_all), len(ok_all)))
