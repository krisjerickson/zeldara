"""Round 170e — Asgard after a load: the pier's end kept in the save and used before the village is planned, the Bifröst laid again; if it
cannot be, you are set down off the island; Asgard dressed again once its paintings arrive.
    python3 tests/test_round170e.py"""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import game
res = []
def check(n, ok, info=''):
    res.append(bool(ok)); print(('PASS ' if ok else 'FAIL ') + n + ('  ' + str(info)[:600] if info != '' else ''), flush=True)
W = "var w=function(ms){ return new Promise(function(r){ setTimeout(r,ms); }); };"
SAVE = json.dumps({"rescued": [1,2,3,4], "unlockedSections": [1,2,3,4], "gold": 500, "asgardDown":1, "bifrost":1, "godsbane":1, "muspSunk":1, "inventory":["lodestar"], "r173runa":{"2":1,"3":1,"4":1}, "ownedMounts":["horse"]})      # round 173: Runa's realm cards seen and the horse owned (their words would pause the scene the test watches)
with game(new=False, painted=True, save=SAVE) as g:
    g.wait(9000)
    g.js("(()=>{ try{ if(typeof FairyTalk!=='undefined')FairyTalk.close(); }catch(e){} var ft=document.getElementById('fairy-talk'); if(ft)ft.style.display='none'; for(var q=0;q<20&&ZDLG.cur;q++)ZDLG.cur.close(); })()"); g.wait(800)
    r = g.js("""(async()=>{ %s var ws=game.scene.getScene('World'), ps=ws.playerState, wd=ws.wd, o={kept:!!ps._pierEnd, dressed:(ws._asgDress||[]).length};
      var keep=VR_EXTRA.pierEnd; VR_EXTRA.pierEnd=null; (wd._bifCells||[]).forEach(function(c){ }); wd._bifDone=false; if(ws._bifRb){ ws._bifRb.destroy(); ws._bifRb=null; }
      await w(2500); o.rebuilt=!!wd._bifDone; o.pe=VR_EXTRA.pierEnd; o.rb=!!(ws._bifRb&&ws._bifRb.list.length);
      /* no pier end at all and no bridge: standing on Asgard, you are set down off the island */
      VR_EXTRA.pierEnd=null; ps._pierEnd=null; wd._bifDone=false; var P=ZASG.plan(ws); ws.player.x=P.cx*TILE+16; ws.player.y=(P.cy+3)*TILE+16; ws.player.cont.setPosition(ws.player.x,ws.player.y);
      var stopRoad=ZASG.road; ZASG.road=function(){}; await w(6000); ZASG.road=stopRoad; var tx=Math.floor(ws.player.x/TILE), ty=Math.floor(ws.player.y/TILE); o.off=!P.isl[ty*WORLD_W+tx]; VR_EXTRA.pierEnd=keep; return o; })()""" % W)
    check("the pier's end is kept in the save; with the village not yet planned, the Bifröst is laid again from it", r['kept'] and r['rebuilt'] and r['pe'] and r['rb'], r)
    check('with no way to lay the bridge, someone standing on Asgard is set down off the island', r['off'], r)
    check('no page errors', not g.errs, g.errs[:3])
print('%d/%d' % (sum(res), len(res)))
