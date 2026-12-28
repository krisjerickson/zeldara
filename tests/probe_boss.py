"""Dec 24 (Kris: lag "also comes up when doing complex battles like boss fights, and matters the most then") — the boss-fight probe.
Like probe_js.py: the drawing is switched off (headless Chromium draws WebGL on the CPU, which swamps everything) and the game's own work per
frame is timed — the part that is the same on any machine, only scaled by CPU speed — while a boss fight runs: the hero walks up to the boss and
fights (sword, bow, spell, familiar), the boss uses its phases. Every method of the fight scene is timed, and a CPU profile names the hottest
functions (the game's and Phaser's). Then, with drawing on, it counts the drawing load (objects, visible, glows, particles, textures).
Run: python tests/probe_boss.py [phone] [--site dungeon --realm 4]      Writes PROBE_OUT (json) if set."""
import re, os, sys, json, collections
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from harness import PHASER, INDEX
PHONE = 'phone' in sys.argv
arg = lambda k, d: sys.argv[sys.argv.index(k) + 1] if k in sys.argv else d
TYP, SEC = arg('--site', 'dungeon'), int(arg('--realm', '4'))
OUT = os.environ.get('PROBE_OUT', '')

LAUNCH = """(([typ,sec])=>{ var ws=game.scene.getScene('World'), ps=ws.playerState; ps.godMode=true; ps.completedQuests=[];
  var site=ws.wd.sites.find(s=>s.type===typ&&s.section===sec); var mf=site.floors||{1:3,2:4,3:5,4:6}[sec];
  ws.scene.sleep('World'); ws.scene.launch('Dungeon',{site:site,floor:mf-1,maxFloors:mf,worldScene:ws,theme:typ==='tower'?'tower':'dungeon'}); return site.name||site.type; })"""
# every function of the fight scene (own and prototype chain up to Phaser.Scene), wrapped with a timer
HOOK = r"""(()=>{ var d=game.scene.getScene('Dungeon'), P=window.__B={steps:[],parts:{},on:false};
  var cb=game.loop.callback; if(!cb._b){ game.loop.callback=function(t,dt){ var a=performance.now(); var r=cb.call(this,t,dt); if(P.on)P.steps.push(performance.now()-a); return r; }; game.loop.callback._b=1; }
  var wrap=function(o,k,label){ var f=o[k]; if(typeof f!=='function'||f._b||/^(constructor|update|sys|add|make)$/.test(k))return; var g=function(){ var a=performance.now(); try{ return f.apply(this,arguments); } finally { if(P.on){ var dd=performance.now()-a, T=P.parts[label]||(P.parts[label]={n:0,ms:0,max:0}); T.n++; T.ms+=dd; if(dd>T.max)T.max=dd; } } }; g._b=1; try{ o[k]=g; }catch(e){} };
  var seen={}, proto=Object.getPrototypeOf(d);
  while(proto&&proto!==Phaser.Scene.prototype){ Object.getOwnPropertyNames(proto).forEach(function(k){ if(seen[k])return; seen[k]=1; try{ if(typeof proto[k]==='function')wrap(d,k,'Dungeon.'+k); }catch(e){} }); proto=Object.getPrototypeOf(proto); }
  Object.keys(d).forEach(function(k){ if(typeof d[k]==='function'&&!seen[k])wrap(d,k,'Dungeon.'+k); });
  wrap(d.sys,'sceneUpdate','scene update: Dungeon (all of it)');
  ['MX','ZOL','BossPhases','ZFX','ZPART','ZDMG','ZHIT'].forEach(function(n){ var o=window[n]; if(!o||typeof o!=='object')return; Object.keys(o).forEach(function(k){ if(typeof o[k]==='function')wrap(o,k,n+'.'+k); }); });
  return Object.keys(seen).length; })()"""
RESET = "(()=>{ var P=window.__B; P.steps=[]; Object.keys(P.parts).forEach(function(k){ P.parts[k]={n:0,ms:0,max:0}; }); P.t0=performance.now(); P.on=true; })()"
REPORT = r"""(()=>{ var P=window.__B; P.on=false; var S=P.steps.slice().sort(function(a,b){ return a-b; }), q=function(p){ return S.length?Math.round(S[Math.min(S.length-1,Math.floor(S.length*p))]*10)/10:null; }, secs=(performance.now()-P.t0)/1000;
  var parts=Object.keys(P.parts).map(function(k){ var T=P.parts[k]; return {what:k,msPerFrame:Math.round(T.ms/Math.max(1,S.length)*100)/100,max:Math.round(T.max*10)/10,calls:T.n}; }).filter(function(x){ return x.calls; }).sort(function(a,b){ return b.msPerFrame-a.msPerFrame; });
  return {frames:S.length, fps:Math.round(S.length/secs), stepP50:q(0.5), stepP95:q(0.95), stepMax:q(1), over16:S.filter(function(x){ return x>16.7; }).length, over33:S.filter(function(x){ return x>33.4; }).length, parts:parts.slice(0,22)}; })()"""
STATE = r"""(()=>{ var d=game.scene.getScene('Dungeon'); if(!d||!d.monsters)return null; var b=d.monsters.find(m=>m.isBoss&&!m.dead); return {boss:b?b.def.name:null, hp:b?Math.round(b.hp)+'/'+b.maxHp:null, phase:b?(b.phase||b._phase||0):null, monsters:d.monsters.filter(m=>!m.dead).length, px:Math.round(d.px), py:Math.round(d.py), bx:b?Math.round(b.x):null, by:b?Math.round(b.y):null}; })()"""
TOWARD = r"""(()=>{ var d=game.scene.getScene('Dungeon'), b=d&&d.monsters.find(m=>m.isBoss&&!m.dead); if(!b)return null; var dx=b.x-d.px, dy=b.y-d.py; return Math.hypot(dx,dy)<70?'':(Math.abs(dx)>Math.abs(dy)?(dx>0?'ArrowRight':'ArrowLeft'):(dy>0?'ArrowDown':'ArrowUp')); })()"""
DRAW = r"""(async()=>{ var d=game.scene.getScene('Dungeon'); var n=0, t0=performance.now(); await new Promise(function(r){ var f=function(){ n++; if(performance.now()-t0<2000)requestAnimationFrame(f); else r(); }; requestAnimationFrame(f); });
  var L=d.children.list, vis=0, add=0, txt=0, gfx=0, emit=0, parts=0, cont=0, rt=0; var walk=function(A){ A.forEach(function(o){ if(o.type==='Container'){ cont++; if(o.visible)walk(o.list||[]); return; } if(!o.visible||o.alpha===0)return; vis++; if(o.blendMode===1)add++; if(o.type==='Text')txt++; if(o.type==='Graphics')gfx++; if(o.type==='RenderTexture')rt++; if(o.type==='ParticleEmitter'||o.type==='ParticleEmitterManager'){ emit++; try{ parts+=o.getAliveParticleCount?o.getAliveParticleCount():0; }catch(e){} } }); }; walk(L);
  var mem=0, nt=0; Object.keys(game.textures.list).forEach(function(k){ var T=game.textures.list[k]; (T.source||[]).forEach(function(s){ mem+=(s.width||0)*(s.height||0)*4; nt++; }); });
  return {objects:L.length, containers:cont, visible:vis, addGlow:add, texts:txt, graphics:gfx, renderTextures:rt, emitters:emit, particles:parts, textures:nt, textureMB:Math.round(mem/1048576), rafPerSec:Math.round(n/2)}; })()"""

with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-gl=swiftshader", "--enable-unsafe-swiftshader"])
    ctx = b.new_context(viewport={"width": 844, "height": 390} if PHONE else {"width": 1280, "height": 720}, device_scale_factor=3 if PHONE else 1, is_mobile=PHONE, has_touch=PHONE)
    pg = ctx.new_page(); cdp = ctx.new_cdp_session(pg); errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)[:200]))
    pg.route(re.compile(r".*(cdnjs|jsdelivr).*phaser.*"), lambda r: r.fulfill(path=PHASER, content_type="application/javascript"))
    html = open(INDEX, encoding='utf-8').read(); root = os.path.dirname(os.path.abspath(INDEX))
    def _serve(r):
        u = r.request.url.split('zola.test/', 1)[1].split('?')[0]; f = os.path.join(root, u)
        if u.startswith('assets/'): return r.fulfill(path=f) if os.path.isfile(f) else r.fulfill(status=404, body='')
        return r.fulfill(body=html, content_type="text/html")
    pg.route("http://zola.test/**", _serve)
    if PHONE: cdp.send("Emulation.setCPUThrottlingRate", {"rate": 4})
    pg.goto("http://zola.test/index.html" + ("?touch=1" if PHONE else "") + (("&" if PHONE else "?") + os.environ["QUERY"].lstrip("?") if os.environ.get("QUERY") else ""), wait_until="domcontentloaded", timeout=180000); pg.wait_for_function("typeof game!=='undefined'&&game.scene&&game.scene.isActive('Title')", timeout=240000)
    pg.evaluate("(()=>{ try{ ZFT.on=false; ZLEAVE.on=false; ZDeath.auto=true; ZCUT.on=false; }catch(e){} game.scene.getScene('Title').scene.start('Boot',{newGame:true}); })()")
    pg.wait_for_function("game.scene.isActive('World')&&!!game.scene.getScene('World').player", timeout=300000); pg.wait_for_timeout(4000)
    res = {'mode': 'phone' if PHONE else 'desktop', 'site': pg.evaluate(LAUNCH, [TYP, SEC])}
    pg.wait_for_function("game.scene.isActive('Dungeon')&&game.scene.getScene('Dungeon').monsters&&(function(d){ if(d.monsters.some(m=>m.isBoss))return true; if(typeof ZAR!=='undefined'&&d._zarDorm&&d.pCont){ var R=ZAR.rect(d); d.px=d.pCont.x=(R.x0+R.x1+1)/2*TILE; d.py=d.pCont.y=(R.y0+R.y1+1)/2*TILE; } return false; })(game.scene.getScene('Dungeon'))", timeout=120000)
    pg.wait_for_timeout(5000); print('fight:', res['site'], pg.evaluate(STATE), flush=True)
    # stand the hero a few tiles from the boss (the floor's way to it is not the probe's business)
    pg.evaluate("(()=>{ var d=game.scene.getScene('Dungeon'), b=d.monsters.find(m=>m.isBoss&&!m.dead); if(!b)return; var x=b.x, y=b.y+TILE*3; for(var k=0;k<24;k++){ var a=k/24*Math.PI*2, xx=b.x+Math.cos(a)*TILE*3, yy=b.y+Math.sin(a)*TILE*3; if(!d._canGoD||d._canGoD(xx,yy)){ x=xx; y=yy; break; } } d.px=x; d.py=y; if(d.pCont)d.pCont.setPosition(x,y); if(d.player&&d.player.cont)d.player.cont.setPosition(x,y); })()")
    pg.wait_for_timeout(2500); print('next to the boss:', pg.evaluate(STATE), flush=True)
    res['wrapped'] = pg.evaluate(HOOK)
    # who uploads textures and reads pixels back during the fight (size, and the game function that asked)
    pg.evaluate(r"""(()=>{ var gl=game.renderer.gl, U=window.__UP={n:0,px:0,by:{},rp:0,rpBy:{}}; var who=function(){ var s=(new Error().stack||'').split('\n').slice(3,9).map(function(l){ return l.trim().replace(/^at /,'').split(' (')[0]; }).filter(function(n){ return n&&!/^(Object\.|eval|new |t\.|e\.|o\.|i\.|n\.|r\.|s\.|a\.)/.test(n)||/[A-Z]{2}/.test(n); }); return s.slice(0,3).join(' < ')||'?'; };
      var ti=gl.texImage2D.bind(gl), ts=gl.texSubImage2D.bind(gl), rp=gl.readPixels.bind(gl);
      var rec=function(a){ if(!U.on)return; U.n++; var src=a[a.length-1], w=(src&&src.width)||a[3]||0, h=(src&&src.height)||a[4]||0; U.px+=w*h; var k=who()+' ['+w+'x'+h+']'; U.by[k]=(U.by[k]||0)+1; };
      gl.texImage2D=function(){ rec(arguments); return ti.apply(null,arguments); }; gl.texSubImage2D=function(){ rec(arguments); return ts.apply(null,arguments); };
      gl.readPixels=function(){ if(U.on){ U.rp++; var k=who(); U.rpBy[k]=(U.rpBy[k]||0)+1; } return rp.apply(null,arguments); }; })()""")
    pg.evaluate("(()=>{ window.__render=game.renderer.render; game.renderer.render=function(){}; })()")
    def fight(ms, attack=True):
        t, held = 0, None
        while t < ms:
            k = pg.evaluate(TOWARD)
            if k is None: break
            if k != held:
                if held: pg.keyboard.up(held)
                if k: pg.keyboard.down(k)
                held = k or None
            if attack:
                for key in ('Space', 'Space', 'x', 'Control', 'n'): pg.keyboard.press(key); pg.wait_for_timeout(60); t += 60
            else: pg.wait_for_timeout(300); t += 300
        if held: pg.keyboard.up(held)
    # 1 · the approach and the fight, game work only, with a CPU profile
    cdp.send("Profiler.enable"); cdp.send("Profiler.setSamplingInterval", {"interval": 500}); cdp.send("Profiler.start")
    pg.evaluate("(()=>{ window.__UP.on=true; })()"); pg.evaluate(RESET); fight(9000); r = pg.evaluate(REPORT); res['fight (game work, drawing off)'] = r
    up = pg.evaluate("(()=>{ var U=window.__UP; U.on=false; return {uploads:U.n, mpix:Math.round(U.px/1e5)/10, top:Object.entries(U.by).sort((a,b)=>b[1]-a[1]).slice(0,12), readPixels:U.rp, rpBy:Object.entries(U.rpBy).sort((a,b)=>b[1]-a[1]).slice(0,6)}; })()")
    res['uploads during the fight'] = up; print('\n== texture uploads during the fight:', up['uploads'], 'uploads,', up['mpix'], 'Mpx; readPixels', up['readPixels'], flush=True)
    for x in up['top']: print('     up', x, flush=True)
    for x in up['rpBy']: print('     readPixels', x, flush=True)
    prof = cdp.send("Profiler.stop")['profile']
    # self time per function (game files and Phaser), from the samples
    nodes = {n['id']: n for n in prof['nodes']}; cnt = collections.Counter(prof.get('samples', [])); dt = (prof['endTime'] - prof['startTime']) / 1000 / max(1, len(prof.get('samples', [])))
    selft = collections.Counter()
    for nid, c in cnt.items():
        cf = nodes[nid]['callFrame']; nm = cf['functionName'] or '(anon)'; selft[nm + ' :' + str(cf.get('lineNumber', 0) + 1)] += c * dt
    tot = sum(selft.values()) or 1
    res['cpu top (self ms over the fight)'] = [[k, round(v), round(100 * v / tot, 1)] for k, v in selft.most_common(25)]
    print('\n== fight, game work per frame:', {k: r[k] for k in ['frames', 'fps', 'stepP50', 'stepP95', 'stepMax', 'over16', 'over33']}, flush=True)
    for x in r['parts'][:16]: print('    ', x, flush=True)
    print('\n== CPU profile, self time (top 25):', flush=True)
    for x in res['cpu top (self ms over the fight)']: print('    ', x, flush=True)
    print('state after:', pg.evaluate(STATE), flush=True)
    # 2 · the drawing load, drawing on
    pg.evaluate("(()=>{ if(window.__render)game.renderer.render=window.__render; })()"); pg.wait_for_timeout(1500)
    res['draw (boss floor, mid-fight)'] = pg.evaluate(DRAW); print('\n== drawing load:', res['draw (boss floor, mid-fight)'], flush=True)
    res['errors'] = errs[:5]; print('errors:', errs[:5], flush=True)
    if OUT: open(OUT, 'w').write(json.dumps(res, indent=1))
    b.close()
