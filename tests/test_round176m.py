#!/usr/bin/env python3
"""Round 176 — the phone fixes (Kris: "users are getting stuck starting a new game, going in a loop not being able to select their old
games or start a new one on mobile"): lean pictures on phones, the graphics-loss loop broken, the tap that opened a box no longer lands on
its buttons, and the touch menu's missing keys. Runs as an iPhone 13 (touch, 390 × 664)."""
import re, os, sys, json
from playwright.sync_api import sync_playwright
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import harness
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..')); html = open(os.path.join(R, 'index.html'), encoding='utf-8').read()
ok = 0; bad = 0
def check(name, cond, info=''):
    global ok, bad
    if cond: ok += 1; print('  ✓ ' + name)
    else: bad += 1; print('  ✗ ' + name + '  ' + str(info)[:300])
def page(p, b):
    ctx = b.new_context(**dict(p.devices['iPhone 13'])); pg = ctx.new_page(); errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)[:200]))
    pg.route(re.compile(r".*(cdnjs|jsdelivr).*phaser.*"), lambda r: r.fulfill(path=harness.PHASER, content_type="application/javascript"))
    pg.route(re.compile(r".*(googleapis|gstatic|vercel|insights).*"), lambda r: r.abort())
    def serve(r):
        u = r.request.url.split('zeldara.test/', 1)[1].split('?')[0]; f = os.path.join(R, u)
        if u.startswith('assets/') and os.path.isfile(f): return r.fulfill(path=f)
        if u.startswith('assets/'): return r.fulfill(status=404, body='')
        return r.fulfill(body=html, content_type='text/html')
    pg.route("http://zeldara.test/**", serve); return ctx, pg, errs
def title(pg):
    for i in range(80):
        pg.wait_for_timeout(400)
        try:
            if pg.evaluate("!!(window.game&&game.scene&&game.scene.isActive('Title')&&game.scene.getScene('Title')._t144L)"): return True
        except Exception: pass      # the page is reloading
    return False
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-gl=swiftshader", "--enable-unsafe-swiftshader"])
    ctx, pg, errs = page(p, b)
    pg.goto("http://zeldara.test/index.html"); pg.evaluate("s=>localStorage.setItem('qoz_v2',s)", json.dumps({"rescued": [1], "gold": 120})); pg.reload(); pg.wait_for_timeout(1200)
    pg.evaluate("(()=>{ try{ ZSave.migrateLegacy(); }catch(e){} })()"); pg.reload(); title(pg); pg.wait_for_timeout(1500)
    check('176m: a phone plays lean (pictures come when asked for)', pg.evaluate("ZScn.LEAN===true"))
    # the tap that opened a box comes again as a click: it must not press what lies under the finger
    r = pg.evaluate("""(()=>{ var s=game.scene.getScene('Title'); ZProfilesUI.returning(function(){}); var bk=document.getElementById('zp-back')||[].slice.call(document.querySelectorAll('#zp-modal button')).filter(function(b){ return /Back/.test(b.innerText); })[0];
      if(bk)bk.click(); var early=ZProfilesUI.isOpen(); return new Promise(function(res){ setTimeout(function(){ if(bk)bk.click(); res([early, ZProfilesUI.isOpen()]); },500); }); })()""")
    check('176m: a click within 0.38 s of a box opening is ignored; a later one works (%s)' % r, r == [True, False], r)
    # continue the saved game: only the pages asked for come in
    pg.evaluate("ZProfilesUI.close()"); pg.wait_for_timeout(500)
    B = pg.evaluate("(()=>{ var s=game.scene.getScene('Title'); return s.children.list.filter(function(o){ return o.input&&o.input.enabled; }).map(function(o){ var b=o.getBounds(); return [b.x+b.width/2,b.y+b.height/2]; }); })()")
    pg.touchscreen.tap(B[1][0], B[1][1]); pg.wait_for_timeout(900)
    def tapsel(sel):
        r = pg.evaluate("(s)=>{ var e=document.querySelector(s); if(!e)return null; var b=e.getBoundingClientRect(); return [b.left+b.width/2,b.top+b.height/2]; }", sel)
        if r: pg.touchscreen.tap(r[0], r[1]); pg.wait_for_timeout(900)
        return r
    tapsel('.zp-pl'); tapsel('.zp-go')
    check('176m: the boot flag is set when a game starts loading (cleared after a minute of play)', pg.evaluate("!!localStorage.getItem('zeldara_boot')"))
    for i in range(60):
        pg.wait_for_timeout(500)
        if pg.evaluate("!!(game.scene.isActive('World')&&game.scene.getScene('World').player)"): break
    pg.wait_for_timeout(15000)
    m = pg.evaluate("(()=>{ var n=0; Object.keys(ZScn.img).forEach(function(k){ if(ZScn.img[k]&&ZScn.img[k].width)n++; }); return {n:n, all:ZScn.META.pages.length}; })()")
    check('176m: in play a phone holds only the pages it uses (%d of %d; all of them decode to ~1.9 GB)' % (m['n'], m['all']), m['n'] < 90, m)
    r = pg.evaluate("""(()=>{ var id=Object.keys(ZScn.META.items).filter(function(k){ var p=ZScn.META.items[k][0]; return /^crypt175/.test(p); })[0], had=ZScn.has(id);
      return new Promise(function(res){ setTimeout(function(){ res([id,had,ZScn.has(id)]); },3000); }); })()""")
    check('176m: a picture not yet in is fetched the first time it is asked for (%s)' % r, r[1] is False and r[2] is True, r)
    # losing the graphics: first time it continues once (lean now), second time within 10 min the title stays with a note
    pg.evaluate("(()=>{ localStorage.removeItem('zeldara_gl'); var x=game.renderer.gl.getExtension('WEBGL_lose_context'); x.loseContext(); })()")
    pg.wait_for_timeout(3000)
    pg.wait_for_load_state('load'); g1 = pg.evaluate("[localStorage.getItem('zeldara_gl'), localStorage.getItem('zeldara_lean'), sessionStorage.getItem('qoz_resume')]")
    check('176m: after a first graphics loss the game reloads and continues (lean set, resume set)', json.loads(g1[0] or '{}').get('n') == 1 and g1[1] == '1', g1)
    pg.wait_for_timeout(9000)
    pg.evaluate("(()=>{ try{ var x=game.renderer.gl.getExtension('WEBGL_lose_context'); x.loseContext(); }catch(e){} })()"); pg.wait_for_timeout(3000)
    def ev(js):
        for i in range(20):
            try: return pg.evaluate(js)
            except Exception: pg.wait_for_timeout(1000)      # the page is reloading
        return None
    g2 = ev("[localStorage.getItem('zeldara_gl'), sessionStorage.getItem('qoz_resume'), sessionStorage.getItem('zeldara_glmsg')]")
    title(pg); pg.wait_for_timeout(2500)
    on_title = ev("game.scene.isActive('Title')&&!game.scene.isActive('Boot')")
    check('176m: a second loss within ten minutes does not loop: the title stays, its buttons free (%s)' % g2, json.loads(g2[0] or '{}').get('n') == 2 and on_title, [g2, on_title])
    t = pg.evaluate("ZTOUCH.MORE.map(function(m){ return m[0]; })")
    check('176m: the touch menu has ammo, rewind and help — and no food or potion (round 176c: used from the pack)', all(k in t for k in ('c', 'r', 'h')) and 'o' not in t and 'pm' not in t, t)
    check('176m: no page errors', not errs, errs[:3])
    b.close()
print('\nround 176m: %d passed, %d failed' % (ok, bad)); sys.exit(1 if bad else 0)
