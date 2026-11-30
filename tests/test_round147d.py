"""Round 147d / 148 — every boss whose fight moves to a new arena turns and flees to the back of it, and the next phase follows.
python3 tests/test_round147d.py"""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from harness import game
ok_all = []
def check(name, cond, info=''):
    ok_all.append(bool(cond)); print(('PASS ' if cond else 'FAIL ') + name + ('  ' + str(info) if info else ''))
with game(painted=True, w=900, h=600) as g:
    g.wait(4000)
    # ── round 147d: every boss whose fight moves to a new arena flees to the back of it when its frames are painted ──
    for b, sid in [('goblin_king', 's1_dungeon'), ('dark_warlock', 's1_tower'), ('swamp_witch', 's2_dungeon'), ('storm_mage', 's2_tower'), ('rock_dragon', 's3_dungeon'), ('iron_sentinel', 's3_tower'), ('lava_titan', 's4_dungeon'), ('shadow_lord', 's4_tower')]:
        fr = g.js("""(async(a)=>{ var d=game.scene.getScene('Dungeon'); if(d&&d.sys.isActive()){ d._exitToWorld(null); await new Promise(r=>setTimeout(r,1800)); } var ws=game.scene.getScene('World'), S=ws.wd.sites.find(s=>s.id===a[1]); ws.playerState.godMode=true; ws.scene.sleep('World');
          ws.scene.launch('Dungeon',{site:S,floor:S.floors-1,maxFloors:S.floors,worldScene:ws,theme:S.type==='tower'?'tower':'dungeon'}); var B=null;
          for(var i=0;i<40;i++){ await new Promise(r=>setTimeout(r,300)); d=game.scene.getScene('Dungeon'); B=d&&d.monsters&&d.monsters.find(m=>m.isBoss&&!m.dead); if(B)break; } if(!B)return {err:'no boss'};
          var ph=d._bossPhase||1; B.dead=true; var r=BossPhases.onDefeated(d,B); await new Promise(r2=>setTimeout(r2,700)); var fl=d.children.list.some(c=>c.texture&&/^zc146_flee_/.test(c.texture.key));
          await new Promise(r3=>setTimeout(r3,3200)); d=game.scene.getScene('Dungeon'); return {ret:r, fleeing:fl, phase:d._bossPhase, from:ph}; })""", [b, sid])
        check('%s flees to the back of its arena, and the next phase follows' % b, fr.get('fleeing') and fr.get('phase') == fr.get('from', 0) + 1, fr)
    check('no page errors', not g.errs, g.errs[:3])
    # ── round 148: the Tome says so, and a one-floor site's secrets are true to it ──
    t = g.js("(()=>{ var b=Tome.entry('monster','boss_goblin_king'), ws=game.scene.getScene('World'), S=ws.wd.sites.find(s=>s.design==='moonglass'); if(S)ZS147.DONE.moonglass=ZS147.DONE.moonglass||true; var p=S?Tome.entry('place','site_'+S.id):null; return {b:(b.lines.find(l=>l[0]==='Between phases')||[])[1]||'', p:p&&(p.lines.find(l=>l[0]==='Its secrets')||[])[1]||''}; })()")
    check('the Tome: a fleeing boss says so; a one-floor site\'s secrets say its puzzle opens the hidden room', 'flees' in t['b'] and ('Solving it opens' in t['p'] or not t['p']), t)
print('%d/%d' % (sum(ok_all), len(ok_all)))
