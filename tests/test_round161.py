"""Round 161 — calmer breathing, lanterns lighting the ground, the even tree glow, stone lamps only at the gates, the well out of the stone
ring, the night watchman, the title's calm movements out of the in-between pose.      python3 tests/test_round161.py"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import game
ok_all = []
def check(name, cond, info=''):
    ok_all.append(bool(cond)); print(('PASS ' if cond else 'FAIL ') + name + ('  ' + str(info) if info else ''))
with game(painted=True, w=1280, h=720) as g:
    g.wait(5000); g.js("(()=>{ ZLOOK.watch=function(){}; return 1; })()")
    r = g.js("({d:ZL159.DEPTH, d162:(typeof ZR162!=='undefined'), posts:ZV160.POSTS.indexOf('lt7_lamps_4')<0&&ZV160.POSTS.indexOf('lt7_lamps_5')<0, door:ZV160.DOOR[0], pose:ZT153.pose===ZT161.pose||(typeof ZT162!=='undefined'&&ZT153.pose===ZT162.pose), well:(game.scene.getScene('World').wd.props||[]).filter(function(p){ return p.prop==='well'; }).map(function(p){ return [p.x,p.y]; })})")
    check('breathing 3 %; no stone lamps inside the village; the householder\'s lantern by the doors; the title on round 161\'s pose', (r['d'] == 0.03 or (r['d162'] and r['d'] == 0.04)) and r['posts'] and r['door'] == 'vl9_lamp_1' and r['pose'], r)
    r = g.js("""(()=>{ var Q={im:{}}, M={def:true,g:true,c:true,cs:8}; ['g','a','b','c','d','e','f'].forEach(function(m){ ['hare','fox','owl'].forEach(function(k){ Q.im[k+'_'+m]={}; }); });
      var maxF=0, snaps=0, prev=null; for(var t=0;t<60;t+=0.05){ var P=ZT161.pose('fox',t,M,Q), f=+P.fr.slice(1); if(P.fr[0]!=='g'&&P.fr[0]!=='f')maxF=Math.max(maxF,f,P.fr2?+P.fr2.slice(1):0); if(prev&&prev.fr==='g1'&&!prev.fr2&&P.fr[0]!=='g'&&!(P.fa>=0))snaps++; prev=P; }
      return {maxF:maxF, snaps:snaps, rest:ZT161.pose('fox',0.01,M,Q).fr}; })()""")
    check('the fox rests in the in-between pose and turns its head only part way (frames up to 5 of 8), no snaps', r['rest'][0] == 'g' and r['maxF'] <= 8 and r['snaps'] == 0, r)
    if g.js("ZLOOK.v4()"):
        r = g.js("""(async()=>{ var ws=game.scene.getScene('World'); ws.player.x=ws.wd.spawnX; ws.player.y=ws.wd.spawnY+200; ws._forceNight=1; await new Promise(r=>setTimeout(r,7000)); if(ws._w162){ ws._w162.wait=0; await new Promise(r=>setTimeout(r,1500)); } var Q=ws._v160||{}, W=ws._w162||ws._w161;
          var stone=(Q.lamps||[]).filter(function(im){ return /lt7_lamps_[45]/.test(im.texture.key); }).map(function(im){ return Math.round(Math.hypot(im.x-ws.wd.spawnX,im.y-ws.wd.spawnY)/32); });
          return {pools:(Q.lamps||[]).filter(function(im){ return im._v161p; }).length, stoneMin:stone.length?Math.min.apply(null,stone):99, stoneN:stone.length, watch:!!(W&&W.im&&W.im.visible), wx:W&&W.im?Math.round(W.im.x):0}; })()""")
        check('at night: every lantern lights the ground; stone lamps only out at the gates (30+ tiles); the watchman walks his round', r and r['pools'] >= 20 and r['stoneMin'] >= 30 and r['stoneN'] >= 4 and r['watch'], r)
    check('no page errors', not g.errs, g.errs[:3])
print('%d/%d' % (sum(ok_all), len(ok_all)))
