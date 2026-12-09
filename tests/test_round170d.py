"""Round 170d — the Sovereign bow strengthened; the crypt's echoes come home to the crypt; no site/island scene left alive behind the World
(the stuck roll, mount and waystones); a called mount that cannot reach you comes to the nearest ground.
    python3 tests/test_round170d.py"""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import game
res = []
def check(n, ok, info=''):
    res.append(bool(ok)); print(('PASS ' if ok else 'FAIL ') + n + ('  ' + str(info)[:600] if info != '' else ''), flush=True)
W = "var w=function(ms){ return new Promise(function(r){ setTimeout(r,ms); }); };"
SAVE = json.dumps({"rescued": [1], "unlockedSections": [1, 2], "gold": 500, "completedQuests": ["s1_dungeon"], "canRoll": True, "ownedMounts": ["horse"], "bossSites": {"s1_dungeon": "Grim"}})
with game(new=False, painted=False, save=SAVE) as g:
    g.wait(7000)
    g.js("(()=>{ try{ if(typeof FairyTalk!=='undefined')FairyTalk.close(); }catch(e){} var ft=document.getElementById('fairy-talk'); if(ft)ft.style.display='none'; for(var q=0;q<20&&ZDLG.cur;q++)ZDLG.cur.close(); })()"); g.wait(1500)
    r = g.js("""(async()=>{ %s var ws=game.scene.getScene('World'), ps=ws.playerState, o={}; try{ if(ws.sys.isPaused())ws.sys.resume(); }catch(e){}
      ps.equip.rHand='sov_bow'; ps.ammo={arrow_normal:50}; ws.worldAtkTimer=0; ws._playerProj=[]; _fireWorldBow(ws); var a=ws._playerProj[ws._playerProj.length-1]; o.sov=a&&a.dmg; o.pierce=a&&a.pierceN;
      ps.equip.rHand='barrow_warbow'; ws.worldAtkTimer=0; ws._playerProj=[]; _fireWorldBow(ws); var b=ws._playerProj[ws._playerProj.length-1]; o.best=b&&b.dmg; o.atk=ITEMS.sov_bow.atk; return o; })()""" % W)
    check('the Sovereign bow: 46 ×0.7 since round 172 (×1.4 the best bow), half your attack on top, its arrows through the first foe', r['atk'] == round(46 * 0.7) and r['sov'] and r['best'] and r['sov'] >= r['best'] * 1.4 and r['pierce'] >= 1, r)
    r = g.js("""(async()=>{ %s var ws=game.scene.getScene('World'), ps=ws.playerState, o={}; ps.siteExitTimes={s1_dungeon:12345};
      ZCRYPT.enter(ws); await w(2500); var C=game.scene.getScene('CryptRoom'); C.scene.stop('CryptRoom'); ZECHO.go('s1_dungeon'); await w(6000);
      ZECHO.cur={k:'s1_dungeon',name:'Grim'}; ZECHO.done({hits:0,t:30}); await w(500); var b=document.querySelector('.zh-on'); if(b)b.click(); await w(3000);
      var C2=game.scene.getScene('CryptRoom'), D=game.scene.getScene('Dungeon'); o.crypt=C2&&C2.sys.settings.status; o.dng=D&&D.sys.settings.status; o.world=game.scene.isSleeping('World')?7:ws.sys.settings.status; o.exitT=ps.siteExitTimes.s1_dungeon; o.at=C2&&[Math.round(C2.bx),Math.round(C2.by)];
      ZCRYPT.leave(C2); await w(1500); o.back=ws.sys.settings.status; return o; })()""" % W)
    check("an echo woken in the crypt brings you back into the crypt beside its alcove (the real site's records untouched); the crypt's stairs still lead to the Green", r['crypt'] in (5, 6) and r['dng'] == 8 and r['world'] in (6, 7) and r['exitT'] == 12345 and r['at'][1] < 900 and r['back'] in (5, 6), r)
    r = g.js("""(async()=>{ %s var ws=game.scene.getScene('World'), ps=ws.playerState, o={}; for(var q=0;q<20;q++){ if(ZDLG.cur)ZDLG.cur.close(); var ft=document.getElementById('fairy-talk'); if(ft)ft.style.display='none'; await w(100); } o.ov=_openOverlays().join(','); try{ if(ws.sys.isPaused())ws.sys.resume(); }catch(e){}
      ws.scene.launch('Dungeon',{site:ws.wd.sites.find(function(s){ return s.id==='s1_dungeon'; }),floor:0,maxFloors:3,worldScene:ws}); await w(4000); var D=game.scene.getScene('Dungeon'); D.scene.pause(); ws.scene.wake('World'); try{ if(ws.sys.isPaused())ws.sys.resume(); }catch(e){} await w(300);
      o.before=_activePlayScene(true).sys.settings.key; await w(2500); o.after=_activePlayScene(true).sys.settings.key; o.dng=D.sys.settings.status; o.log=ZX170.log.length; o.wst=ws.sys.settings.status; o.ov2=_openOverlays().join(','); return o; })()""" % W)
    check('a site scene left paused behind the running World is put away, so the roll, the mount and the waystones work in the World again', r['after'] == 'World' and r['dng'] == 8 and r['log'] >= 1, r)
    check('no page errors', not g.errs, g.errs[:3])
print('%d/%d' % (sum(res), len(res)))
