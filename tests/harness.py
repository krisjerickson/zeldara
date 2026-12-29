"""Headless test harness for Zola (Playwright + Chromium).

Setup once:  pip install playwright && playwright install chromium
             cd tests && mkdir .phaser && cd .phaser && npm pack phaser@3.60.0 && tar xzf phaser-3.60.0.tgz
Run:         python tests/test_phase1_core.py   (from the repo root, after node build.mjs)
"""
import re, contextlib, os, sys
from playwright.sync_api import sync_playwright

import os
HERE = os.path.dirname(os.path.abspath(__file__))
# Phaser 3.60 UMD build (npm pack phaser@3.60.0) — served in place of the cdnjs URL
# Engine switch: QOZ_ENGINE=4 runs the suites on Phaser 4 (npm pack phaser@4.2.1 into tests/.phaser4)
ENGINE = os.environ.get('QOZ_ENGINE', '4')      # round 155: Phaser 4 is the game's default (QOZ_ENGINE=3 for 3.60)
PHASER = os.environ.get('PHASER_JS', os.path.join(HERE, '.phaser4' if ENGINE == '4' else '.phaser', 'package', 'dist', 'phaser.min.js'))
INDEX = os.environ.get('QOZ_INDEX', os.path.join(HERE, '..', 'index.html'))

class G:
    def __init__(self, page, errs):
        self.page, self.errs = page, errs
    def js(self, expr, arg=None):
        return self.page.evaluate(expr, arg) if arg is not None else self.page.evaluate(expr)
    def wait(self, ms): self.page.wait_for_timeout(ms)
    def key(self, k, hold=60):
        self.page.keyboard.down(k); self.wait(hold); self.page.keyboard.up(k)
    def hold(self, k, ms): self.key(k, ms)
    def shot(self, path): self.page.screenshot(path=path)
    def ws(self, expr):  # evaluate with ws = World scene
        return self.js(f"(()=>{{var ws=game.scene.getScene('World');var ps=ws.playerState;return ({expr});}})()")
    def chunks(self, ms=20000):  # wait until the ground chunks on screen are painted and mounted (round 40: the finer terrain edges paint a little slower)
        for _ in range(ms // 200):
            if self.js("(()=>{ try{ var ws=game.scene.getScene('World'); if(!ws||!ws._wr)return false; return ws._wrNeeded().filter(n=>n.vis).every(n=>ws._wr.chunks.has(n.key)); }catch(e){ return false; } })()"): return True
            self.wait(200)
        return False
    def active(self):
        return self.js("game.scene.getScenes(true).map(s=>s.sys.settings.key)")

@contextlib.contextmanager
def game(new=True, w=1280, h=800, save=None, painted=False, query='', lead=False, args=(), real=False):   # real=True (round 107): keep the cut-scenes, lessons and first walk on, as a player meets them   # lead=False: familiars attack anything in range, as the suites written before round 34 expect   # painted=False: the suites written for the stand-ins run with the painted sprites off (round 23)
    with sync_playwright() as p:
        b = p.chromium.launch(args=["--use-gl=swiftshader", "--enable-unsafe-swiftshader"] + list(args))
        pg = b.new_page(viewport={"width": w, "height": h})
        errs = []
        pg.on("pageerror", lambda e: errs.append("PAGEERR " + str(e) + ((" @ " + " < ".join(l.strip()[3:60] for l in (getattr(e,"stack","") or "").split("\n")[1:5])) if (getattr(e,"stack","") or "").count("\n") else "")))
        pg.on("console", lambda m: errs.append("console.error: " + m.text) if m.type == "error" else None)
        pg.route(re.compile(r".*(cdnjs|jsdelivr).*phaser.*"), lambda r: r.fulfill(path=PHASER, content_type="application/javascript"))
        html = open(INDEX, encoding='utf-8').read()
        def _serve(r):   # the page itself, and the files beside it (painted-sprite atlases under assets/)
            u = r.request.url.split('zola.test/', 1)[1].split('?')[0]
            f = os.path.join(os.path.dirname(os.path.abspath(INDEX)), u)
            if u.startswith('assets/') and os.path.isfile(f) and f.endswith('.mp4'):      # round 97: videos answer byte ranges (as a real server does), so they can seek
                rg = r.request.headers.get('range'); n = os.path.getsize(f)
                if rg:
                    a0, _, b0 = rg.replace('bytes=', '').partition('-'); a0 = int(a0 or 0); b0 = min(int(b0) if b0 else n - 1, a0 + (4 << 20) - 1, n - 1)
                    with open(f, 'rb') as fh: fh.seek(a0); body = fh.read(b0 - a0 + 1)
                    return r.fulfill(status=206, body=body, headers={'Content-Type': 'video/mp4', 'Accept-Ranges': 'bytes', 'Content-Range': 'bytes %d-%d/%d' % (a0, b0, n), 'Content-Length': str(len(body))})
                return r.fulfill(path=f, headers={'Accept-Ranges': 'bytes', 'Content-Type': 'video/mp4'})
            if u.startswith('assets/') and os.path.isfile(f): return r.fulfill(path=f)
            if u.startswith('assets/'):
                if os.environ.get('QOZ_404'): print('404:', u, file=sys.stderr, flush=True)      # run 7: name the missing file
                return r.fulfill(status=404, body='')
            return r.fulfill(body=html, content_type="text/html")
        pg.route("http://zola.test/**", _serve)
        query = query + ((("&" if query else "?") + os.environ["QOZ_QUERY"]) if os.environ.get("QOZ_QUERY") else "")      # run 8: extra switches for any suite (QOZ_QUERY=run8=0)
        pg.goto("http://zola.test/index.html" + query)   # query: e.g. ?scenery=fake (stand-in pictures for scenery not painted yet)
        if save is not None:
            pg.evaluate("s=>localStorage.setItem('qoz_v2',s)", save)
            pg.reload()
            pg.wait_for_timeout(800)
            # the title moves an old single save into "Player 1", slot 1 (04d-profiles.js) — play that slot
            pg.evaluate("(()=>{ if(typeof ZSave==='undefined')return; ZSave.migrateLegacy(); var p=ZSave.players()[0]; if(p)ZSave.choose(p.id,1); })()")
        pg.wait_for_timeout(1500)
        if not painted: pg.evaluate("(()=>{ try{ if(typeof ZAtlas!=='undefined')ZAtlas.off=true; if(typeof ZScn!==\'undefined\')ZScn.off=true; }catch(e){} })()")
        pg.evaluate("(()=>{ try{ if(typeof ZDeath!=='undefined')ZDeath.auto=true; }catch(e){} })()")
        pg.evaluate("(()=>{ try{ if(typeof ZFT!=='undefined')ZFT.on=false; }catch(e){} })()")
        pg.evaluate("(()=>{ try{ if(typeof ZWARM!=='undefined')ZWARM.on=false; }catch(e){} })()")   # round 72: the start curtain (10c3) stays off in the suites (test_round72c turns it on)
        pg.evaluate("(()=>{ try{ if(typeof ZLEAVE!=='undefined')ZLEAVE.on=false; }catch(e){} })()")
        if not real: pg.evaluate("(()=>{ try{ if(typeof ZCUT!=='undefined')ZCUT.on=false; ['ZLES','ZWALK','ZOSW','ZJOUR','ZMSG','ZAIM','ZDRAW','ZAIM129','ZCER','ZTEACH','ZFWIN','ZNPCT','ZMSCENE','ZSTUCK','ZHOOK','ZLESOFT','BMOVE','BCAM','ZEV','ZRECAP','ZLETTER','ZHEARTH','ZFEST','ZSECRET','ZBANNER','ZECHO','ZBOND','ZDSTORY','ZAURORA','ZSHARE','ZSTAMP','ZBOOK','ZDAY','ZNGP','ZSLAND','ZSPT','ZSIG'].forEach(function(k){ if(window[k])window[k].on=false; }); if(window.SKY)SKY.noBrief=true; }catch(e){} })()")   # round 65: the bosses' cut-scenes stay off in the suites (test_round65 plays them)   # round 64d: the leave-page guard stays off in the suites (they reload pages)   # round 64d: the forge rules pop-ups stay shut in the suites (test_round64 opens them)   # deaths apply at once in the suites (no effect, no pop-up to click); test_round33 switches it back on
        if not lead: pg.evaluate("(()=>{ try{ if(typeof FAM_LEAD!=='undefined')FAM_LEAD.on=false; }catch(e){} })()")
        pg.evaluate("game.loop.smoothStep=false")  # headless runs at low FPS; use real elapsed time
        g = G(pg, errs)
        if new is not None:
            if new:
                g.js("game.scene.getScene('Title').scene.start('Boot',{newGame:true})")
            else:
                g.js("game.scene.getScene('Title').scene.start('Boot',{newGame:false})")
            for _ in range(40):
                g.wait(250)
                if g.js("!!(game.scene.isActive('World') && game.scene.getScene('World').player)"): break
            g.wait(500)
        try:
            yield g
        finally:
            b.close()
