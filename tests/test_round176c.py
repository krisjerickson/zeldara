#!/usr/bin/env python3
"""Round 176c — the title's birds and fish, the phone fixes (round two), the trophy shelf, the low-resolution pieces, the story-glow prototype,
the touch lessons, the sheep-pen wolf. Desktop checks first, then an iPhone 13 (touch, landscape)."""
import re, os, sys, json
from playwright.sync_api import sync_playwright
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import harness
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
ok = 0; bad = 0
def check(name, cond, info=''):
    global ok, bad
    if cond: ok += 1; print('  ✓ ' + name)
    else: bad += 1; print('  ✗ ' + name + '  ' + str(info)[:300])
src = lambda f: open(os.path.join(R, 'src', 'js', f), encoding='utf-8').read()
check('176c: the windmill turns clockwise on the title', 'c.rotate((t%12)/12*Math.PI*2)' in src('27zzs-r153.js'))
check('176c: the geese and cranes strips are in (assets/title/t176)', all(os.path.isfile(os.path.join(R, 'assets', 'title', 't176', f)) for f in ('goose.webp', 'goose.json', 'crane.webp', 'crane.json')))
J = json.load(open(os.path.join(R, 'sprites', 'frames_pilot', 'in', 'title', 'title.json')))
check('176c: five fish-jump clips are asked (title_gemini.ps1)', sorted(c['id'] for c in J if c.get('who') == 'fish') == sorted('title_fish_' + k for k in ('hop', 'arc', 'twist', 'skip', 'flop')))
check('176c: no food or potion button on a phone', "['p','🧪','Potion']" not in src('24v-click-touch.js') and "['o','🍖','Eat']" not in src('24t-touch.js'))
check('176c: the trophy shelf is out of the home', "'[Tab] The trophy shelf'" not in src('27zg-home145.js') and "if_showcase','shelfunit'" not in src('27zg-home145.js'))
with harness.game(new=True, painted=True) as g:
    r = g.js("""(()=>{ var out={}; out.zb=typeof ZB176!=='undefined'; out.zf=typeof ZF176!=='undefined'; out.low=(typeof ZLOW176!=='undefined')?ZLOW176.out.length:-1; out.skip=!!(ZScn.SKIP['forest2_small']||!ZScn.META.items['forest2_small']);
      out.pick=(function(){ var K=['arc','flop','hop','skip','twist'],o=[],rep=0; for(var n=0;n<30;n++)o.push(ZF176.pick(K,n)); for(var i=1;i<o.length;i++)if(o[i]===o[i-1])rep++; return rep; })();
      var ws=game.scene.getScene('World'), m=MX.spawn(ws,'bramble_wolf',ws.player.x+60,ws.player.y,{q:1,temp:true}); out.sec=m?m.section:null; return out; })()""")
    check('176c: the birds and fish modules are loaded', r['zb'] and r['zf'], r)
    check('176c: the fish jumps never play the same one twice running (30 jumps)', r['pick'] == 0, r)
    check('176c: the soft painted pieces are left out of the world (%d)' % r['low'], r['low'] >= 0 and r['skip'], r)
    check('176c: a monster made by a story moment has a realm, so it is drawn (the sheep-pen wolf)', r['sec'] == 1, r)
    t = g.js("(()=>{ ZTOUCH.force=true; ZTOUCH.tick&&ZTOUCH.tick(); var a=ZTT176.conv('Hold Shift and your shield takes the blow. Swing (Space), then Tab at the door.'); ZTOUCH.force=false; return a; })()")
    check('176c: on a touch screen the lesson names the buttons, not the keys (%s)' % t['t'], 'Shift' not in t['t'] and 'Space' not in t['t'] and '🛡' in t['t'] and set(['shift', 'space', 'tab']) <= set(t['k']), t)
    for _i in range(30):
        if g.js("ZScn.has('pz_ember')&&ZScn.has('pz_mist')"): break
        g.wait(500)
    g.js('ZPZ.miss={}')
    k = g.js("""(()=>{ var o={}; o.w=['embers','ash','snow','motes','petals','mist','wind','dust','fireflies'].map(function(n){ return WPART[n]({}).kind; });
      o.c=[ZPZ.kindOf({col:'#ffb040',vy:{min:-40,max:-20}}), ZPZ.kindOf({col:'#b8b0a8',vy:{min:6,max:12}}), ZPZ.kindOf({col:'#ffffff',vy:{min:10,max:20}}), ZPZ.kindOf({col:'#80ff60',vy:{min:-20,max:-8}}), ZPZ.kindOf({col:'#fff6d8'})];
      var ws=game.scene.getScene('World'); o.fb=ZPZ.tex(ws,{kind:'ember'}); o.fb2=ZPZ.tex(ws,{kind:'fog',tex:'glow'}); o.sheet=ZSCN.SHEETS.some(function(s){ return s.id==='sc_fx176_kinds'&&s.items.length===10; }); return o; })()""")
    check('176c: every realm drift has its kind (%s)' % k['w'], k['w'] == ['ember', 'ash', 'snow', 'mote', 'petal', 'mist', 'wind', 'dust', 'firefly'], k)
    check('176c: the sites\' drifts are sorted by colour and drift: ember, ash, snow, spore, mote (%s)' % k['c'], k['c'] == ['ember', 'ash', 'snow', 'spore', 'mote'], k)
    check('176c: the drifting kinds use their painted pieces (in since Dec 21): an ember, the fog puff (%s, %s)' % (k['fb'], k['fb2']), k['fb'] == 'pz_ember_12' and k['fb2'] == 'pz_fog_128' and k['sheet'], k)
    h = g.js("""(()=>{ var o={pos:ZHN.POS, lab:ZHN.label({kind:'perfect'})+'|'+ZHN.label({kind:'dmg',crit:true,combo:'CHAIN ×2',tier:2}), badge:ZHN.badge({kind:'status'},12)}; return o; })()""")
    check('177: hit numbers in lower case (two big moments capitalised), no drawn symbols, above by default (%s)' % h, h['pos'] == 'above' and h['lab'].startswith('Perfect block|') and 'CRIT' not in h['lab'] and 'chain ×2' in h['lab'] and h['badge'] == '', h)
    check('176c: no page errors (desktop)', not [e for e in g.errs if 'Failed to load resource' not in e], g.errs[:3])
html = open(os.path.join(R, 'index.html'), encoding='utf-8').read()
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-gl=swiftshader", "--enable-unsafe-swiftshader"]); ctx = b.new_context(**dict(p.devices['iPhone 13 landscape'])); pg = ctx.new_page(); errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)[:200]))
    pg.route(re.compile(r".*(cdnjs|jsdelivr).*phaser.*"), lambda r: r.fulfill(path=harness.PHASER, content_type="application/javascript"))
    pg.route(re.compile(r".*(googleapis|gstatic|vercel|insights).*"), lambda r: r.abort())
    def serve(r):
        u = r.request.url.split('zeldara.test/', 1)[1].split('?')[0]; f = os.path.join(R, u)
        if u.startswith('assets/') and os.path.isfile(f): return r.fulfill(path=f)
        if u.startswith('assets/'): return r.fulfill(status=404, body='')
        return r.fulfill(body=html, content_type='text/html')
    pg.route("http://zeldara.test/**", serve); pg.goto("http://zeldara.test/index.html"); pg.wait_for_timeout(2500)
    check('176c: the title waits for its painting (no round-144 backdrop first)', pg.evaluate("!game.scene.getScene('Title')._t144 || ZT146.ok"))
    pg.evaluate("(()=>{ try{ ['ZCUT','ZLES','ZWALK','ZFT','ZWARM','ZLEAVE'].forEach(function(k){ if(window[k])window[k].on=false; }); }catch(e){} game.scene.getScene('Title').scene.start('Boot',{newGame:true}); })()")
    for i in range(60):
        pg.wait_for_timeout(500)
        if pg.evaluate("!!(game.scene.isActive('World')&&game.scene.getScene('World').player)"): break
    pg.wait_for_timeout(9000)
    r = pg.evaluate("""(()=>{ var f=document.querySelector('.zpz-mfs'); return {lean:ZScn.LEAN, kept:ZScn._leanKept||0, trees:!!(ZScn.img['trees-0']&&ZScn.img['trees-1']), village:!!ZScn.img['village164-0'], fs:!!(f&&f.querySelector('svg')), mini:[].slice.call(document.querySelectorAll('.zt-mini .zt-sm')).map(function(b){ return b.dataset.k; })}; })()""")
    check('176c: a lean phone takes the world\'s own pages with the start: the trees and the Relic Hall\'s page (%s)' % r, r['lean'] and r['kept'] >= 19 and r['trees'] and r['village'], r)
    check('176c: the full-screen button is a plain full-screen mark', r['fs'], r)
    check('176c: the small button column has no food or potion (%s)' % r['mini'], 'p' not in r['mini'] and 'o' not in r['mini'], r)
    nb = pg.evaluate("(()=>{ var b=document.querySelector('#ztouch .zt-atk')||document.querySelector('#ztouch .zt-b'); if(!b)return null; var r=b.getBoundingClientRect(); return [ZMOB176.nearBtn(r.left-20,r.top+r.height/2), ZMOB176.nearBtn(40,40)]; })()")
    check('176c: a tap just beside a fight button is not a walk; one in the open is (%s)' % nb, nb == [True, False], nb)
    card = pg.evaluate("(()=>{ ZPAUSE.fullscreen(); var c=!!document.getElementById('zmob-fs'); var d=document.getElementById('zmob-fs'); if(d)d.remove(); return c; })()")
    check('176c: on an iPhone the full-screen button explains Add to Home Screen', card)
    check('176c: no page errors (phone)', not errs, errs[:3])
    b.close()
print('\nround 176c: %d passed, %d failed' % (ok, bad)); sys.exit(1 if bad else 0)
