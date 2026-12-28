"""Dec 24 (Kris: "lag happening even just when walking around the map") — the walking probe. The game's own work per frame while walking
(the drawing switched off, as in probe_js.py), through the village and a realm, with EVERY method of the World scene timed, a count of the
calls that make the browser recompute styles or read the GPU, and a CPU profile. Uses tests/harness.py (so the lessons, cut-scenes and
first-walk dialogues that pause the world are off — the round-72 probe_js.py was measuring a paused world).
Run: python tests/probe_walk.py        Writes PROBE_OUT (json) if set."""
import os, sys, json, collections
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import harness
OUT = os.environ.get('PROBE_OUT', '')
HOOK = r"""(()=>{ var ws=game.scene.getScene('World'), P=window.__W={steps:[],parts:{},on:false};
  var cb=game.loop.callback; if(!cb._w){ game.loop.callback=function(t,dt){ var a=performance.now(); var r=cb.call(this,t,dt); if(P.on)P.steps.push(performance.now()-a); return r; }; game.loop.callback._w=1; }
  var wrap=function(o,k,label){ var f; try{ f=o[k]; }catch(e){ return; } if(typeof f!=='function'||f._w||/^(constructor|sys|add|make)$/.test(k))return; var g=function(){ var a=performance.now(); try{ return f.apply(this,arguments); } finally { if(P.on){ var d=performance.now()-a, T=P.parts[label]||(P.parts[label]={n:0,ms:0,max:0}); T.n++; T.ms+=d; if(d>T.max)T.max=d; } } }; g._w=1; try{ o[k]=g; }catch(e){} };
  var seen={}, proto=Object.getPrototypeOf(ws); while(proto&&proto!==Phaser.Scene.prototype){ Object.getOwnPropertyNames(proto).forEach(function(k){ if(seen[k])return; seen[k]=1; wrap(ws,k,'World.'+k); }); proto=Object.getPrototypeOf(proto); }
  wrap(ws.sys,'sceneUpdate','scene update: World (all of it)');
  game.scene.scenes.forEach(function(s){ if(s!==ws)wrap(s.sys,'sceneUpdate','scene update: '+s.sys.settings.key); });
  ['MX','ZOL','ZScn','ZWE','ZWP','ZR166','ZEND175','ZSMA','ZSM178','ZMINE','ZPERF','ZQUAL','ZSPIRIT','ZHUD'].forEach(function(n){ var o=window[n]; if(!o||typeof o!=='object')return; Object.keys(o).forEach(function(k){ wrap(o,k,n+'.'+k); }); });
  ['_isOverlayShown','_openOverlays','_anyModalOpen','_heroStatusTick','WR_CULL','domText'].forEach(function(k){ if(typeof window[k]==='function')wrap(window,k,k+'()'); });
  /* the costly browser calls, counted */
  var C=P.calls={gcs:0,gid:0,rpx:0,tex:0}; var gcs=window.getComputedStyle; window.getComputedStyle=function(){ if(P.on)C.gcs++; return gcs.apply(this,arguments); };
  var gid=document.getElementById.bind(document); document.getElementById=function(id){ if(P.on)C.gid++; return gid(id); };
  try{ var gl=game.renderer.gl; if(gl){ var rp=gl.readPixels.bind(gl), ti=gl.texImage2D.bind(gl), ts=gl.texSubImage2D.bind(gl); gl.readPixels=function(){ if(P.on)C.rpx++; return rp.apply(null,arguments); }; gl.texImage2D=function(){ if(P.on)C.tex++; return ti.apply(null,arguments); }; gl.texSubImage2D=function(){ if(P.on)C.tex++; return ts.apply(null,arguments); }; } }catch(e){}
  return Object.keys(seen).length; })()"""
RESET = "(()=>{ var P=window.__W; P.steps=[]; Object.keys(P.parts).forEach(function(k){ P.parts[k]={n:0,ms:0,max:0}; }); Object.keys(P.calls).forEach(function(k){ P.calls[k]=0; }); P.t0=performance.now(); P.on=true; })()"
REPORT = r"""(()=>{ var P=window.__W; P.on=false; var S=P.steps.slice().sort(function(a,b){ return a-b; }), q=function(p){ return S.length?Math.round(S[Math.min(S.length-1,Math.floor(S.length*p))]*10)/10:null; }, secs=(performance.now()-P.t0)/1000;
  var parts=Object.keys(P.parts).map(function(k){ var T=P.parts[k]; return {what:k,msPerFrame:Math.round(T.ms/Math.max(1,S.length)*100)/100,max:Math.round(T.max*10)/10,calls:T.n}; }).filter(function(x){ return x.calls; }).sort(function(a,b){ return b.msPerFrame-a.msPerFrame; });
  var perF=function(n){ return Math.round(n/Math.max(1,S.length)*10)/10; };
  return {frames:S.length, fps:Math.round(S.length/secs), stepP50:q(0.5), stepP95:q(0.95), stepMax:q(1), over16:S.filter(function(d){ return d>16.7; }).length, over33:S.filter(function(d){ return d>33.4; }).length,
    perFrame:{getComputedStyle:perF(P.calls.gcs), getElementById:perF(P.calls.gid), readPixels:perF(P.calls.rpx), textureUploads:perF(P.calls.tex)}, parts:parts.slice(0,25)}; })()"""
TP_WAY = "(r=>{ var ws=game.scene.getScene('World'), w=ws.wd.waystones.find(function(q){ return q.region===r; }); if(!w)return false; ws.player.x=w.x*TILE+16; ws.player.y=(w.y+2)*TILE+16; ws.player.cont.setPosition(ws.player.x,ws.player.y); return true; })"
with harness.game(new=True, painted=True, w=1280, h=720, query=os.environ.get('QUERY', '')) as g:
    pg = g.page; g.wait(4000); res = {}
    cdp = pg.context.new_cdp_session(pg)
    res['wrapped'] = g.js(HOOK); g.js("(()=>{ window.__render=game.renderer.render; game.renderer.render=function(){}; })()")
    g.js("(()=>{ try{ var gl=game.renderer.gl; gl.finish(); var b=new Uint8Array(4); gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,b); }catch(e){} })()"); g.wait(1500)      # Dec 27: the last frames drawn in software are still being painted; the first picture handed over waited for them (up to 400 ms, not the game's)
    def walk(keys):
        for k, ms in keys: pg.keyboard.down(k); pg.wait_for_timeout(ms); pg.keyboard.up(k)
    def phase(label, keys, setup=None, settle=0, profile=False):
        if setup: g.js(setup)
        if settle: g.wait(settle)
        # Dec 25 (run 4, L-v16): a realm's first welcome (Runa's "Welcome to Cinderheim!") pauses the World — close it before timing
        # Dec 27 (run 6, L-P13): the welcome opens a second or two after the arrival, after this check — wait for it, close it and its queue, time only a live World
        for _ in range(20):
            if g.js("(()=>{ try{ if(typeof ZDLG!=='undefined'&&(ZDLG.open||(ZDLG._q||[]).length)){ ZDLG._q=[]; if(ZDLG.cur)ZDLG.cur.close(); return true; } return game.scene.isPaused('World'); }catch(e){ return false; } })()"): g.wait(300); continue
            if _ > 7 or not setup: break
            g.wait(300)
        g.js("(()=>{ try{ if(game.scene.isPaused('World'))game.scene.resume('World'); }catch(e){} })()")
        if profile: cdp.send("Profiler.enable"); cdp.send("Profiler.setSamplingInterval", {"interval": 500}); cdp.send("Profiler.start")
        g.js(RESET); walk(keys); r = g.js(REPORT); res[label] = r
        r['worldRunning'] = g.js("(()=>{ try{ return game.scene.isActive('World')&&!game.scene.isPaused('World'); }catch(e){ return null; } })()")
        if profile:
            prof = cdp.send("Profiler.stop")['profile']; nodes = {n['id']: n for n in prof['nodes']}; cnt = collections.Counter(prof.get('samples', []))
            dt = (prof['endTime'] - prof['startTime']) / 1000 / max(1, len(prof.get('samples', []))); st = collections.Counter()
            for nid, c in cnt.items(): cf = nodes[nid]['callFrame']; st[(cf['functionName'] or '(anon)') + ' :' + str(cf.get('lineNumber', 0) + 1)] += c * dt
            tot = sum(v for k, v in st.items() if not k.startswith('(idle)')) or 1
            r['cpu'] = [[k, round(v), round(100 * v / tot, 1)] for k, v in st.most_common(22) if not k.startswith('(idle)')]
        print('\n==', label, {k: r[k] for k in ['frames', 'fps', 'stepP50', 'stepP95', 'stepMax', 'over16', 'over33', 'perFrame', 'worldRunning']}, flush=True)
        for x in r['parts'][:14]: print('    ', x, flush=True)
        for x in r.get('cpu', [])[:14]: print('     cpu', x, flush=True)
    phase('village (walking)', (('ArrowRight', 2500), ('ArrowDown', 2500), ('ArrowLeft', 3000), ('ArrowUp', 3000)), profile=True)
    for reg in (1, 4):
        phase('realm %d — just arrived, walking (streaming)' % reg, (('ArrowRight', 3000), ('ArrowDown', 1500)), setup='(' + TP_WAY + ')(%d)' % reg, settle=600)
    res['errors'] = g.errs[:5]
    if OUT: open(OUT, 'w').write(json.dumps(res, indent=1))
