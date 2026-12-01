"""Round 149 (Kris: "recheck the economy and playability (including scaling for level) for the game, given all the updates to the adventure
sites"). Reads the live game (sites with their new and old floor counts, every foe's XP and purse, the world's monsters, the caps, the XP curve,
the clear prize, chests) and models a story player and an explorer, realm by realm, BEFORE (the round-146 lengths) and NOW.
python3 tools/economy/eco149.py  (after node build.mjs)  → tests/out/eco149.json"""
import sys, os, json, math
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); sys.path.insert(0, os.path.join(R, 'tests'))
from harness import game
JS = r"""(()=>{ var ws=game.scene.getScene('World'), wd=ws.wd, o={};
  var A={}; MON_ROSTER.forEach(function(Rr){ try{ var s=MX.stats(Rr), k=Rr.q+'_'+Rr.seg; (A[k]=A[k]||{n:0,xp:0,g:0,lv:0}); A[k].n++; A[k].xp+=s.xp; A[k].g+=(s.gMin+s.gMax)/2; A[k].lv+=s.lv; }catch(e){} }); o.avg=A;
  var W={}; ws.worldMonsters.forEach(function(m){ var s=m.section||0, B=W[s]||(W[s]={n:0,xp:0,g:0,alpha:0}); B.n++; B.xp+=m.def.xp*0.33*(m.alpha?2:1); B.g+=(m.def.gMin+m.def.gMax)/2*0.5*(m.alpha?2.5:1); if(m.alpha)B.alpha++; }); o.world=W;
  o.sites=wd.sites.filter(function(s){ return s.type==='tower'||s.type==='dungeon'; }).map(function(s){ var old=null; try{ old=ZS147.oldFloors(s); }catch(e){} return {id:s.id,name:s.name,q:s.section,type:s.type,boss:!!s.boss,bonus:!!s.bonus,floors:s.floors,old:old}; });
  o.castles=Object.keys(CASTLE_ISLANDS).map(function(k){ var C=CASTLE_ISLANDS[k], n=null; try{ n=ZS147.FLOORS.unique[C.sec-1]; }catch(e){} return {id:k,q:C.sec,old:C.floors,floors:n}; });
  o.mages=MAGE_TOWERS.map(function(M){ var key=M.key||M[0], q=M.q||M[1], n=null; try{ n=ZS147.FLOORS.unique[q-1]; }catch(e){} var old=M.floors||null; return {id:key,q:q,floors:n,old:old}; });
  o.bosses=Object.keys(MDEFS).filter(function(k){ return MDEFS[k].boss&&MDEFS[k].sec; }).map(function(k){ var B=MDEFS[k], P=typeof BOSS_PHASES!=='undefined'&&BOSS_PHASES[k]; return {id:k,q:B.sec,xp:B.xp,g:((B.gMin||0)+(B.gMax||0))/2,phases:P&&P.phases?P.phases.length:1}; });
  o.caps=ZF145.CAPS; o.need=[]; for(var L=1;L<=30;L++)o.need.push(_xpNeed(L));
  o.floor=ZECO.FLOOR; o.share=ZECO.SHARE; o.kit=ZECO.KIT; o.valour=ZECO.VALOUR; o.valourG=ZECO.VALOUR_G;
  o.zones=(typeof WORLD_ZONES!=='undefined'?WORLD_ZONES:[]).length; o.fl=ZS147.FLOORS;
  return o; })()"""
with game(painted=False, w=900, h=600) as g:
    g.wait(3500); d = g.js(JS)
json.dump(d, open(os.path.join(R, 'tests', 'out', 'eco149_raw.json'), 'w'), indent=1)
Q = [1, 2, 3, 4]; av = lambda q, seg, k: d['avg'][f'{q}_{seg}'][k] / d['avg'][f'{q}_{seg}']['n']
def mons(kind, f):
    return sum(round(7 + 1.5 * i) if kind == 'tower' else max(8, round(10 + 2 * i)) for i in range(f))
CH = {1: (10, 50), 2: (25, 75), 3: (50, 100), 4: (75, 150)}
def chestEV(q, fl):
    mn, mx = CH[q]; base = (mn + mx) / 2 + fl * mx * 0.1; return 0.70 * base + 0.25 * base * 2 + 0.05 * base * 5
def site(q, kind, f, chests_per_floor):
    seg = 'tow' if kind == 'tower' else 'dun'; n = mons(kind, f)
    xp = n * av(q, seg, 'xp'); purse = n * av(q, seg, 'g')
    prize = max(d['floor'][str(q)], round(purse * d['share'][str(q)] / 5) * 5)
    ch = sum(chestEV(q, i) for i in range(f)) * chests_per_floor
    return dict(n=n, xp=xp, g=purse + prize + ch, prize=prize, chests=ch, purse=purse, mins=(n * 0.25 + f * 1.6 + 1.5))
cum = {'before': 0, 'now': 0}; rows = []
def mid(q): lo = 1 if q == 1 else d['caps'][q - 2]; return (lo + d['caps'][q - 1]) // 2
for q in Q:
    for era in ('before', 'now'):
        X = G = M = 0; parts = {}
        def add(k, x, gg, mm): parts[k] = parts.get(k, [0, 0, 0]); parts[k][0] += x; parts[k][1] += gg; parts[k][2] += mm
        Wd = d['world'].get(str(q), {'n': 0, 'xp': 0, 'g': 0})
        for style in ('story',):
            pass
        add('world (one sweep)', Wd['xp'], Wd['g'], Wd['n'] * 0.12)
        for s in d['sites']:
            if s['q'] != q: continue
            f = s['floors'] if era == 'now' else (s['old'] or s['floors'])
            r = site(q, s['type'], f, 2 if era == 'now' else 0.6)
            k = 'realm boss sites' if s['boss'] else 'side sites'
            add(k, r['xp'], r['g'], r['mins'])
            if era == 'now' and s['boss']: add('puzzles, hidden rooms, traps (round 149)', f * 0.14 * d['need'][mid(q) - 1], 0, 0)
            elif era == 'now': add('puzzles, hidden rooms, traps (side sites)', f * 0.14 * d['need'][mid(q) - 1], 0, 0)
        for c in d['castles']:
            if c['q'] != q: continue
            f = (c['floors'] if era == 'now' else c['old']) or c['old']; r = site(q, 'tower', f, 2 if era == 'now' else 0.6); add('castle isles', r['xp'], r['g'], r['mins'])
        for m in d['mages']:
            if m['q'] != q: continue
            f = (m['floors'] if era == 'now' else (m['old'] or m['floors'])) or 2; r = site(q, 'tower', f, 2 if era == 'now' else 0.6); add('mage towers', r['xp'], r['g'], r['mins'])
        for b in d['bosses']:
            if b['q'] == q: add('bosses', b['xp'] * b['phases'], b['g'], 1.5)
        add('Binders (10)', 150 * q * 10, d['floor'][str(q)] * 0.4 * 10, 10 * 0.8)
        X = sum(v[0] for v in parts.values()); G = sum(v[1] for v in parts.values()); M = sum(v[2] for v in parts.values())
        story = {k: v for k, v in parts.items() if k in ('world (one sweep)', 'realm boss sites', 'bosses', 'Binders (10)', 'puzzles, hidden rooms, traps (round 149)')}
        Xs = sum(v[0] for v in story.values()) * 1.0
        lo = 1 if q == 1 else d['caps'][q - 2]; hi = d['caps'][q - 1]
        needR = sum(d['need'][L - 1] for L in range(lo, hi))
        rows.append(dict(q=q, era=era, xpAll=round(X), xpStory=round(Xs), needToCap=needR, capAt=round(needR / X * 100) if X else None, storyReach=round(Xs / needR * 100), gold=round(G), minutes=round(M), kit=d['kit'][str(q)], parts={k: [round(v[0]), round(v[1]), round(v[2], 1)] for k, v in parts.items()}))
json.dump(rows, open(os.path.join(R, 'tests', 'out', 'eco149.json'), 'w'), indent=1)
for r in rows: print(r['q'], r['era'], 'XP all', r['xpAll'], 'story', r['xpStory'], 'need', r['needToCap'], 'story reaches %d%% of the cap' % r['storyReach'], 'gold', r['gold'], 'min', r['minutes'], 'kit', r['kit'])
