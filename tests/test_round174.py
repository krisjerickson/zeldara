"""Round 174 — the crypt's tanks, the windmills inside the wall, the organic streets, the title's kept takes and its geese and cranes, the
shorter new-player box, the journal's last line, the Flow sets' prompts.
    python3 tests/test_round174.py"""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import game
res = []
def check(n, ok, info=''):
    res.append(bool(ok)); print(('PASS ' if ok else 'FAIL ') + n + ('  ' + str(info)[:600] if info != '' else ''), flush=True)
with game(new=False, painted=False, w=1000, h=700, save=json.dumps({"rescued": [1, 2, 3, 4], "unlockedSections": [1, 2, 3, 4], "gold": 10})) as g:
    g.wait(6000)
    r = g.js(r"""(()=>{ var o={r175:!!(typeof VR!=='undefined'&&VR.f175)}; var P=villagePlan(5); o.mills=(P.props||[]).filter(function(p){ return p.prop==='windmill'; }).map(function(p){ var x=(p.x!==undefined?p.x:p[1]), y=(p.y!==undefined?p.y:p[2]); return Math.round(Math.hypot(x+1,y+1)*10)/10; });
      o.organic=VR.organic; o.houses=P.houses; var K=P.kinds||{}, off=0, n=0; Object.keys(K).forEach(function(k){ if(!/^v(rd_|lane)/.test(K[k]))return; var a=k.split(','), d=Math.hypot(+a[0]+0.5,+a[1]+0.5); if(d>24&&d<28){ n++; if(Math.abs(d-26)>1.2)off++; } }); o.ring26=[n,off];
      var M={vids:{ears:1,ears2:1,ears3:1,ears4:1,groom:1,groom3:1}}, seen={}; for(var i=0;i<20;i++){ var Q={im:{}}; try{ ZT162.vids('hare',M,Q); }catch(e){} (Q._pickhare||[]).forEach(function(v){ seen[v]=1; }); } o.hare=Object.keys(seen);
      o.journal=typeof ZJOUR!=='undefined'; o.tank=typeof ZR174!=='undefined'&&ZR174.tank; o.birds=typeof ZT174!=='undefined'&&ZT174.GEESE.length; return o; })()""")
    if not r.get('r175'): check('the windmills stand inside the wall (every one within 37 tiles of the centre)', r['mills'] and all(d <= 37 for d in r['mills']), r['mills'])
    if not r.get('r175'): check('the streets wander: the ring at 26 rises and falls round the town (cells off the true circle)', r['organic'] and r['ring26'][1] > r['ring26'][0] * 0.2, r['ring26'])
    check('the title plays only the kept takes (a hare given ears…ears4, groom, groom3 picks only ears, ears4, groom)', r['hare'] and set(r['hare']) <= {'ears', 'ears4', 'groom'}, r['hare'])
    check('the crypt\'s tanks and the title\'s geese and cranes are on', r['tank'] and r['birds'] == 5, r)
    r = g.js(r"""(()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState, a=/The Dragon/.test(ZJOUR.html(ws)); ps.completedQuests=['s1_tower','s1_dungeon','s1_harbor']; var b=ZJOUR.html(ws); return {early:a, later:/The Dragon/.test(b), line:(b.match(/Every boss tower[^<]*/)||[''])[0]}; })()""")
    check('the journal leaves the Dragon out at first; it joins once a realm\'s three great quests are done (3 / 12)', not r['early'] and r['later'] and '3 / 12' in r['line'], r)
    check('no page errors', not g.errs, g.errs[:3])
with game(new=None, painted=True, w=1280, h=720) as g:
    g.wait(6000)
    g.js("(()=>{ ZProfilesUI.newGame(function(){}); })()"); g.wait(4000)
    r = g.js("(()=>{ var b=document.querySelector('.zp-box'), r=b&&b.getBoundingClientRect(); return {h:r&&Math.round(r.height), cv:[].map.call(document.querySelectorAll('.zp-hero canvas'),function(c){ return c.height; })}; })()")
    check('the new-player box fits a 720-px screen: the heroes\' pictures cut to the hero', r['h'] and r['h'] <= 700 and all(h < 150 for h in r['cv']), r)
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
src = open(os.path.join(ROOT, 'src', 'js', '21q2-journal.js'), encoding='utf-8').read()
check('the journal\'s last line reads "- N more steps in your journey", in italic', "more steps in your journey" in src and 'font-style:italic' in src)
print('%d / %d passed' % (sum(res), len(res)))
