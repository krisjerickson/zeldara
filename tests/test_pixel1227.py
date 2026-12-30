"""Dec 27 — the pixel art retired from the play build (src/js/27zzzzZZd-pixel1227.js, build.mjs playHtml).
Runs the play build (dist/play/index.html) and the test build (index.html, pixel art kept) and compares: every painted figure the same
size, no pixel picture drawn, the hero and villagers painted. Run after node build.mjs: python3 tests/test_pixel1227.py"""
import os, sys, json, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
PROBE = r"""(()=>{ var ws=game.scene.getScene('World'), s=ws._zHeroSpr, out={on:typeof ZPX1227!=='undefined'&&ZPX1227.on, retired:typeof ZPIX_RETIRED!=='undefined'};
  out.hero=s?Math.round(s.displayHeight*10)/10:null; out.heroKey=s&&s.texture.key;
  var m=window.__w; var b=m.spr||m.body; ZAtlas.mon(ws,m,null,0.016,0,0); out.wolfK=m._zs?Math.round(m._zs.k*1000)/1000:null; out.wolfKey=b.texture.key;
  var imgs=[]; (ws._villageNPCs||[]).concat(ws._folk||[]).forEach(function(n){ if(!n)return; Object.keys(n).forEach(function(k){ var o=n[k]; if(o&&o.type==='Image'&&o.texture&&imgs.indexOf(o)<0)imgs.push(o); }); }); out.folk=imgs.slice(0,8).map(function(im){ var hh=(typeof ZP28!=='undefined'&&ZP28.FOLK_H&&im.frame&&ZP28.FOLK_H[im.frame.name])||0; return [im.texture.key.slice(0,12), hh?Math.round(Math.abs(im.scaleY)*hh*10)/10:Math.round(im.displayHeight*10)/10]; });      /* run 8: the painted person's own height (opaque rows × scale, to 3 px), not the frame box — two builds can catch a villager on different frames */
  var near=0; Object.keys(game.textures.list).forEach(function(k){ if(/^mx_|^ch_|^hero_(front|side|back|attack|bow|horse)/.test(k)){ var T=game.textures.list[k], src=T.source&&T.source[0]&&T.source[0].image; if(src&&src.getContext){ var d=src.getContext('2d').getImageData(0,0,Math.min(32,src.width),Math.min(32,src.height)).data, a=0; for(var i=3;i<d.length;i+=4)a+=d[i]; if(a)near++; } } }); out.pixelDrawn=near;
  out.kept=typeof ZPX1227!=='undefined'?ZPX1227.kept.length:null; return out; })()"""
def run(index):
    code = """import sys, json; sys.path.insert(0, %r); import os; os.environ['QOZ_INDEX']=%r
import harness
with harness.game(new=True, painted=True, w=1280, h=800) as g:
    g.wait(4500); g.chunks(); g.wait(800)
    g.js("(()=>{ var ws=game.scene.getScene('World'); window.__w=MX.spawn(ws,'bramble_wolf',ws.player.x+140,ws.player.y,{q:1,temp:true}); })()")
    for _ in range(12):
        g.js("(()=>{ var ws=game.scene.getScene('World'), m=window.__w; ZAtlas.mon(ws,m,null,0.016,0,0); })()"); g.wait(400)
    r = g.js(%r); r['errs'] = [e for e in g.errs if 'favicon' not in e and '404' not in e][:3]      # the bed clips stay out of the play build (404 by design)
    g.shot(%r)
    print('JSON' + json.dumps(r))
""" % (HERE, index, PROBE, '/tmp/pixel1227_%s.png' % ('play' if 'dist' in index else 'test'))
    o = subprocess.run([sys.executable, '-c', code], capture_output=True, text=True, timeout=200, env=dict(os.environ, QOZ_INDEX=index)).stdout
    line = [l for l in o.split('\n') if l.startswith('JSON')]
    return json.loads(line[-1][4:]) if line else {'fail': o[-600:]}
R = os.path.join(HERE, '..')
play = run(os.path.join(R, 'dist', 'play', 'index.html')); test = run(os.path.join(R, 'index.html'))
res = []
def check(n, ok, info=''):
    res.append(bool(ok)); print(('  \u2713 ' if ok else '  \u2717 ') + n + (('  ' + str(info)[:300]) if info != '' else ''), flush=True)
check('the play build retires the pixel art; the test build keeps it', play.get('on') and play.get('retired') and not test.get('on'), [play.get('on'), test.get('on')])
check('the hero the same size in both builds (M9)', play.get('hero') and abs(play['hero'] - test['hero']) <= 0.5, [play.get('hero'), test.get('hero')])
check('a painted wolf the same size in both builds', play.get('wolfK') and abs(play['wolfK'] - test['wolfK']) < 0.002, [play.get('wolfK'), test.get('wolfK')])
PF, TF = [f[1] for f in play.get('folk', [])], [f[1] for f in test.get('folk', [])]
check('the villagers the same size in both builds (within 8 %, M9-R3: frames within 6 % of the stance are not evened)', PF and len(PF) == len(TF) and all(abs(a - b) <= 0.08 * max(a, b) for a, b in zip(PF, TF)), [play.get('folk'), test.get('folk')])
check('no pixel picture drawn in the play build', play.get('pixelDrawn') == 0, play.get('pixelDrawn'))
check('no page errors', not play.get('errs') and not test.get('errs'), [play.get('errs'), test.get('errs'), play.get('fail')])
print('\n%d/%d passed' % (sum(res), len(res)))
