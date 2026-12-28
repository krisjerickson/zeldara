"""Dec 24 (Kris: "lag happening even just when walking around the map … also … complex battles like boss fights, and matters the most then")
— the lag pass, shared by the cloud play-test and the PC's GPU tour (Zeldara-desktop/playtest/gpu_tour.py).

Unlike tests/probe_js.py / probe_boss.py (which switch the drawing off to time the game's own work), this measures REAL frames — the game's
work plus the drawing — so its numbers mean something only on a real graphics card (Kris's PC). In the cloud's software browser use it only
to compare against the cloud's own earlier runs.

    walk(page)   a fixed loop: the village (Green → harbor → walls), then the realm-4 waystone and 6 s of walking there
    boss(page)   the realm-4 dungeon's boss floor: walk up and fight for ~10 s (sword, bow, spell, familiar), god mode on
    arrive(page) waystone jumps: the time until every chunk on screen is painted, per realm
Each returns {fps, p50, p95, p99, worst, over33, over50, hitches:[[t_ms, frame_ms, cause]...], draws, objects, glows, textureMB}.
The rules these are judged by are the Game Bible's chapter L (Latency, loading and lag)."""
import json, time

# frame times from requestAnimationFrame (what the player sees), plus ZPERF's per-frame cause when the readout is on
START = r"""(()=>{ var R=window.__LAG={f:[],t0:performance.now(),last:performance.now(),on:true,cause:[]};
  try{ if(typeof ZPERF!=='undefined'){ ZPERF.hookGL(); ZPERF.dc=0; } }catch(e){}
  var tick=function(){ if(!R.on)return; var n=performance.now(), d=n-R.last; R.last=n; R.f.push(d);
    if(d>50){ var c=''; try{ var h=ZPERF&&ZPERF.hist&&ZPERF.hist[ZPERF.hist.length-1]; c=h&&h.cause?h.cause:''; }catch(e){} R.cause.push([Math.round(n-R.t0),Math.round(d),c]); }
    requestAnimationFrame(tick); }; requestAnimationFrame(tick); return 1; })()"""
STOP = r"""(()=>{ var R=window.__LAG; R.on=false; var S=R.f.slice(1).sort(function(a,b){ return a-b; }), q=function(p){ return S.length?Math.round(S[Math.min(S.length-1,Math.floor(S.length*p))]*10)/10:null; }, secs=(performance.now()-R.t0)/1000;
  var sc=null; try{ sc=(game.scene.isActive('Dungeon')&&game.scene.getScene('Dungeon'))||game.scene.getScenes(true).find(function(s){ return s.children&&s.sys.settings.key!=='UI'; }); }catch(e){}
  var vis=0, add=0; if(sc){ sc.children.list.forEach(function(o){ if(o.visible&&o.alpha>0){ vis++; if(o.blendMode===1)add++; } }); }
  var mem=0; try{ Object.keys(game.textures.list).forEach(function(k){ (game.textures.list[k].source||[]).forEach(function(s){ mem+=(s.width||0)*(s.height||0)*4; }); }); }catch(e){}
  var dc=null; try{ dc=typeof ZPERF!=='undefined'&&ZPERF.gl?Math.round(ZPERF.dc/Math.max(1,S.length)):null; }catch(e){}
  return {frames:S.length, secs:Math.round(secs*10)/10, fps:Math.round(S.length/secs), p50:q(0.5), p95:q(0.95), p99:q(0.99), worst:q(1),
    over33:S.filter(function(d){ return d>33.4; }).length, over50:S.filter(function(d){ return d>50; }).length, hitches:R.cause.slice(0,12),
    scene:sc?sc.sys.settings.key:null, objects:sc?sc.children.list.length:null, visible:vis, glows:add, draws:dc, textureMB:Math.round(mem/1048576)}; })()"""
TP_WAY = "(r=>{ var ws=game.scene.getScene('World'), w=ws.wd.waystones.find(function(q){ return q.region===r; }); if(!w)return false; ws.player.x=w.x*TILE+16; ws.player.y=(w.y+2)*TILE+16; ws.player.cont.setPosition(ws.player.x,ws.player.y); return true; })"
TP_XY = "(([x,y])=>{ var ws=game.scene.getScene('World'); ws.player.x=x*TILE; ws.player.y=y*TILE; ws.player.cont.setPosition(ws.player.x,ws.player.y); })"
PAINTED = "(()=>{ try{ var ws=game.scene.getScene('World'); if(!ws||!ws._wr)return true; return ws._wrNeeded().filter(n=>n.vis).every(n=>ws._wr.chunks.has(n.key)); }catch(e){ return true; } })()"
GOD = "(()=>{ try{ var ws=game.scene.getScene('World'); ws.playerState.godMode=true; ws.playerState.hp=ws.playerState.maxHp; }catch(e){} })()"

def _hold(page, key, ms):
    page.keyboard.down(key); page.wait_for_timeout(ms); page.keyboard.up(key)

def walk(page, realm=4):
    """the fixed walking loop; returns {'village': stats, 'realm': stats}"""
    out = {}
    page.evaluate(GOD); page.evaluate(TP_XY, [600.5, 605]); page.wait_for_timeout(2500)
    page.evaluate(START)
    for k, ms in (('ArrowRight', 2500), ('ArrowDown', 2500), ('ArrowLeft', 3000), ('ArrowUp', 3000), ('ArrowRight', 1500)): _hold(page, k, ms)
    out['village'] = page.evaluate(STOP)
    if page.evaluate(TP_WAY, realm):
        page.wait_for_timeout(1500); page.evaluate(START)
        for k, ms in (('ArrowRight', 3000), ('ArrowDown', 1500), ('ArrowLeft', 3000)): _hold(page, k, ms)
        out['realm %d (just arrived, walking)' % realm] = page.evaluate(STOP)
    return out

def arrive(page, realms=(1, 2, 3, 4)):
    """waystone jumps: ms until the screen is painted"""
    out = {}
    for r in realms:
        if not page.evaluate(TP_WAY, r): continue
        t0 = time.time()
        while time.time() - t0 < 15:
            page.wait_for_timeout(100)
            if page.evaluate(PAINTED) is True: break
        out['realm %d' % r] = round((time.time() - t0) * 1000)
    return out

LAUNCH = """((sec)=>{ var ws=game.scene.getScene('World'), ps=ws.playerState; ps.godMode=true; var site=ws.wd.sites.find(s=>s.type==='dungeon'&&s.section===sec); if(!site)return null;
  var mf=site.floors||{1:3,2:4,3:5,4:6}[sec]; ws.scene.sleep('World'); ws.scene.launch('Dungeon',{site:site,floor:mf-1,maxFloors:mf,worldScene:ws,theme:'dungeon'}); return site.name||'dungeon'; })"""
TOWARD = r"""(()=>{ var d=game.scene.getScene('Dungeon'), b=d&&d.monsters&&d.monsters.find(m=>m.isBoss&&!m.dead); if(!b)return null; var dx=b.x-d.px, dy=b.y-d.py; return Math.hypot(dx,dy)<70?'':(Math.abs(dx)>Math.abs(dy)?(dx>0?'ArrowRight':'ArrowLeft'):(dy>0?'ArrowDown':'ArrowUp')); })()"""
BACK = "(()=>{ try{ var d=game.scene.getScene('Dungeon'); d._exitToWorld(null); }catch(e){} })()"

def boss(page, realm=4, ms=10000):
    """a boss fight on the realm's dungeon boss floor (god mode); returns stats for the approach+fight"""
    name = page.evaluate(LAUNCH, realm)
    if not name: return {'error': 'no dungeon in realm %d' % realm}
    HAS = "!!(game.scene.isActive('Dungeon')&&game.scene.getScene('Dungeon').monsters&&game.scene.getScene('Dungeon').monsters.some(m=>m.isBoss))"
    for i in range(240):
        page.wait_for_timeout(250)
        if page.evaluate(HAS): break
        # run 7: since Dec 27 (E13) the boss gathers only when you walk into its arena — step in by its chest once the floor is up
        if i in (16, 60, 120): page.evaluate("(()=>{ var d=game.scene.getScene('Dungeon'); if(!d||!d.pCont||typeof ZAR==='undefined'||!d._zarDorm)return; var R=ZAR.rect(d); d.px=d.pCont.x=(R.x0+R.x1+1)/2*TILE; d.py=d.pCont.y=(R.y0+R.y1+1)/2*TILE; })()")      # as probe_boss.py does
    # stand a few tiles from the boss, as a player would at the fight's start
    page.evaluate("(()=>{ var d=game.scene.getScene('Dungeon'), b=d&&d.monsters.find(m=>m.isBoss&&!m.dead); if(!b)return; var x=b.x, y=b.y+TILE*3; for(var k=0;k<24;k++){ var a=k/24*Math.PI*2, xx=b.x+Math.cos(a)*TILE*3, yy=b.y+Math.sin(a)*TILE*3; if(!d._canGoD||d._canGoD(xx,yy)){ x=xx; y=yy; break; } } d.px=x; d.py=y; if(d.pCont)d.pCont.setPosition(x,y); })()")
    page.wait_for_timeout(3000); page.evaluate(START); t, held = 0, None
    while t < ms:
        k = page.evaluate(TOWARD)
        if k is None: break
        if k != held:
            if held: page.keyboard.up(held)
            if k: page.keyboard.down(k)
            held = k or None
        for key in ('Space', 'Space', 'x', 'Control', 'n'): page.keyboard.press(key); page.wait_for_timeout(60); t += 60
    if held: page.keyboard.up(held)
    r = page.evaluate(STOP); r['site'] = name
    page.evaluate(BACK); page.wait_for_timeout(2000)
    return r

def judge(res):
    """the Bible's L rules as pass/fail lines (L-V1: walking p95 ≤ 20 ms and no frame over 50 ms; L-V2: boss p95 ≤ 25 ms, worst ≤ 50 ms;
    L-V3: a waystone arrival painted in ≤ 1.5 s)"""
    out = []
    for k, v in (res.get('walk') or {}).items():
        if isinstance(v, dict) and v.get('p95') is not None: out.append(['walk · ' + k, v['p95'] <= 20 and v['over50'] == 0, 'p95 %s ms, worst %s, %d frames > 50 ms' % (v['p95'], v['worst'], v['over50'])])
    v = res.get('boss') or {}
    if v.get('p95') is not None: out.append(['boss · ' + str(v.get('site')), v['p95'] <= 25 and v['worst'] <= 50, 'p95 %s ms, worst %s, %d > 50 ms, %s glows, %s objects' % (v['p95'], v['worst'], v['over50'], v.get('glows'), v.get('objects'))])
    for k, ms in (res.get('arrive') or {}).items(): out.append(['arrive · ' + k, ms <= 1500, '%d ms to a painted screen' % ms])
    return out
