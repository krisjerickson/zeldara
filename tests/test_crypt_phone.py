"""Dec 23 (Kris: "crypt on mobile needs to be updated to painted image"): on a phone the crypt's door on the Green is its painting, even when the
painting arrives late, and a stand-in arch that was drawn first gives way to it.
Run after node build.mjs:  python tests/test_crypt_phone.py [folder for pictures]"""
import os, sys, re, time
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import harness
R = os.path.join(HERE, '..'); OUT = sys.argv[1] if len(sys.argv) > 1 else None; ok = bad = 0
def check(n, c, x=None):
    global ok, bad
    if c: ok += 1; print('  ok  ', n)
    else: bad += 1; print('  FAIL', n, x)
ST = """(()=>{ var ws=game.scene.getScene('World'), o=ws._zcryptO; return {lean:ZScn.LEAN, page:!!ZScn.img['engage-0'], up:!!(o&&o.scene), key:o&&o.scene&&o.texture?o.texture.key:null, rune:!!(ws._zcryptR&&ws._zcryptR.scene), solids:(ws.wd._r140S||[]).filter(function(r){ return r.tag==='crypt'; }).map(function(r){ return Math.round(r[2]-r[0])+'x'+Math.round(r[3]-r[1]); })}; })()"""
html = open(os.path.join(R, 'index.html'), encoding='utf-8').read()
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-gl=swiftshader", "--enable-unsafe-swiftshader"]); ctx = b.new_context(**dict(p.devices['iPhone 13 landscape'])); pg = ctx.new_page(); errs = []; held = []; hold = [True]
    pg.on("pageerror", lambda e: errs.append(str(e)[:200]))
    pg.route(re.compile(r".*(cdnjs|jsdelivr).*phaser.*"), lambda r: r.fulfill(path=harness.PHASER, content_type="application/javascript"))
    pg.route(re.compile(r".*(googleapis|gstatic|vercel|insights).*"), lambda r: r.abort())
    def serve(r):
        u = r.request.url.split('zola.test/', 1)[1].split('?')[0]; f = os.path.join(R, u)
        if u.endswith('/engage-0.webp') and hold[0]: held.append((r, f)); return      # the slow signal
        if u.startswith('assets/') and os.path.isfile(f): return r.fulfill(path=f)
        if u.startswith('assets/'): return r.fulfill(status=404, body='')
        return r.fulfill(body=html, content_type='text/html')
    pg.route("http://zola.test/**", serve); pg.goto("http://zola.test/index.html"); pg.wait_for_timeout(2500)
    pg.evaluate("(()=>{ ['ZCUT','ZLES','ZWALK','ZFT','ZWARM','ZLEAVE'].forEach(function(k){ if(window[k])window[k].on=false; }); game.scene.getScene('Title').scene.start('Boot',{newGame:true}); })()")
    pg.wait_for_function("!!(game.scene.isActive('World')&&game.scene.getScene('World').player)", timeout=120000)
    for _ in range(60):
        if held: break
        pg.wait_for_timeout(500)
    pg.wait_for_timeout(2500); a = pg.evaluate(ST)
    check('a phone, the painting still on its way: no grey arch, and the ground is held for the door', a['lean'] and not a['page'] and not a['up'] and not a['rune'] and len(a['solids']) == 1, a)
    # stand in front of it, then let 20 s pass: the stand-in comes, so there is always a door to use
    pg.evaluate("(()=>{ var ws=game.scene.getScene('World'), P=ZECHO.spot(ws); ws.player.x=P.x+70; ws.player.y=P.y+50; if(ws._zcryptW)ws._zcryptW-=21000; })()"); pg.wait_for_timeout(5000); c = pg.evaluate(ST)
    check('a painting that never comes: the stand-in arch after 20 s', c['up'] and c['rune'], c)
    if OUT: pg.screenshot(path=os.path.join(OUT, 'crypt_before.png'))
    hold[0] = False
    for r, f in held: r.fulfill(path=f)
    for _ in range(40):
        pg.wait_for_timeout(500); d = pg.evaluate(ST)
        if d['key']: break
    check('the painting comes in: it takes the arch\'s place, one solid foot, the arch\'s rune gone (%s)' % d, (d['key'] or '').startswith('z3_crypt_door') and not d['rune'] and len(d['solids']) == 1, d)
    pg.wait_for_timeout(5000)
    m = pg.evaluate("(()=>{ var ws=game.scene.getScene('World'), x0=ws.player.x, y0=ws.player.y, S=ws.wd._r140S.filter(function(r){ return r.tag==='crypt'; })[0]; return {inside:x0>S[0]&&x0<S[2]&&y0>S[1]&&y0<S[3], n:ws.children.list.filter(function(o){ return o.texture&&/^z3_crypt_door/.test(o.texture.key)&&!o.blendMode; }).length, all:ws.children.list.filter(function(o){ return o.texture&&/^z3_crypt_door/.test(o.texture.key); }).map(function(o){ return [o.blendMode,o.alpha,o.x,o.y,o.depth]; })}; })()")
    check('one door only (and its glow), and the hero is outside its foot (%s)' % m, m['n'] == 1 and not m['inside'], m)
    if OUT: pg.screenshot(path=os.path.join(OUT, 'crypt_after.png'))
    check('no page errors', not errs, errs[:3]); b.close()
print('\ncrypt on a phone: %d passed, %d failed' % (ok, bad)); sys.exit(1 if bad else 0)
