"""The night budget (Bible §P, P3/P4): the village at night is night, its lamps light pools, and nothing washes it to day.
Stands at the guild (the busiest street, by the Green) at full night in winter (pale snow ground: the hardest case) and measures the screen:
  mean brightness 60–115 (day is ~150; Kris's Dec 24 screenshot measured ~145 at night), under 8 % of the view brighter than 150,
  and the lamps still light: the 90th percentile at least 20 above the mean.
Run after `node build.mjs`:  python tests/test_night_budget.py   (prints the numbers; exit 1 when out of budget)"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import harness
from PIL import Image, ImageStat
import numpy as np
CLOSE = "(()=>{ try{ if(typeof _closeAllModals==='function')_closeAllModals(); }catch(e){} try{ document.querySelectorAll('.zdlg,#zdlg').forEach(e=>e.style.display='none'); }catch(e){} })()"
def main():
    with harness.game(new=True, painted=True, w=1280, h=720, query='?season=winter') as g:
        g.wait(3000); g.js(CLOSE); g.wait(500)
        g.js("(()=>{ var ws=game.scene.getScene('World'); ws._forceNight=1; var b=ws.wd.buildings.find(b=>b.type==='guild'); ws.player.x=b.worldX+b.w*16; ws.player.y=b.worldY+(b.h+3)*32; })()")
        g.wait(2000); g.chunks(60000); g.wait(10000); g.chunks(30000); g.js(CLOSE); g.wait(1500)
        p = os.path.join(os.path.dirname(__file__), 'night_budget.png'); g.shot(p)
        a = np.array(Image.open(p).convert('L').crop((0, 90, 1280, 600)))
        mean, p90, hi = float(a.mean()), float(np.percentile(a, 90)), float((a > 150).mean())
        ok = 60 <= mean <= 115 and hi < 0.08 and p90 - mean >= 20
        print('night %.2f  mean %.1f  p90 %.0f  share>150 %.3f  →  %s' % (g.js("game.scene.getScene('World')._night"), mean, p90, hi, 'OK' if ok else 'OUT OF BUDGET'))
        return 0 if ok else 1
if __name__ == '__main__':
    sys.exit(main())
