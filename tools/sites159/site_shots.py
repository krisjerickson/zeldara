#!/usr/bin/env python3
"""Round 159 — snapshots from the game for the site maps: each site's first floor, at its main puzzle piece and at a second feature
(the cabinet, the key-piece, a rune or a lever), fog lifted. Also measures how bright each shot is (luma median).
    python3 tools/sites159/site_shots.py <out_dir>"""
import sys, os, json; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); sys.path.insert(0, os.path.join(R, 'tests'))
from harness import game
from PIL import Image
import numpy as np
OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True); ONLY = sys.argv[2].split(',') if len(sys.argv) > 2 else None      # a few sites a run: the browser runs out of memory after ~10
S = [s for s in json.load(open(os.path.join(R, 'tests', 'out', 'sites159.json'))) if not ONLY or s['id'] in ONLY]
HIDE = "(()=>{ ['minimap-canvas','minimap-hud-canvas','zhelp','zhelp-btn'].forEach(function(id){ var e=document.getElementById(id); if(e)e.style.display='none'; }); try{ ZDLG._q=[]; ZDLG.open=false; }catch(e){} document.querySelectorAll('.zdlg,.dialog,#dialog').forEach(function(e){ e.style.display='none'; }); return 1; })()"
ORDER = ['wake', 'rune', 'pick', 'verse', 'step', 'tune', 'lever', 'winch', 'plate', 'block', 'cab', 'sitekey']
SP = os.path.join(OUT, 'shots.json'); res = json.load(open(SP)) if os.path.exists(SP) else {}
with game(painted=True, w=1280, h=720) as g:
    g.wait(5000); g.js("(()=>{ ZLOOK.watch=function(){}; return 1; })()")
    for s in S:
        f0 = s['floors'][0]; P = f0.get('pz') or []
        pick = []
        for t in ORDER:
            for o in P:
                if o['t'] == t and len(pick) < 2 and all(abs(o['x'] - q['x']) + abs(o['y'] - q['y']) > 8 for q in pick): pick.append(o)
        r = g.js("""(async()=>{ var ws=game.scene.getScene('World'); if(game.scene.isActive('Dungeon')){ var d0=game.scene.getScene('Dungeon'); try{ d0._exitToWorld(); }catch(e){} await new Promise(r=>setTimeout(r,3000)); }
          ws.playerState.difficulty=0; ws.playerState.hp=ws.playerState.maxHp=9999; var S=ws.wd.sites.find(function(s){ return s.id==='%s'; }); if(!S)return 'no site'; ws._enterSite(S); await new Promise(r=>setTimeout(r,6500)); var d=game.scene.getScene('Dungeon');
          d._dngFogExplored.fill(1); if(d._dngFogGfx)d._dngFogGfx.setVisible(false); d._dngRevealFog(true); return [d.dtiles[0].length,d.dtiles.length]; })()""" % s['id'])
        res[s['id']] = {'size': r, 'shots': []}; print(s['id'], r, flush=True)
        for k, o in enumerate(pick):
            g.js("(()=>{ var d=game.scene.getScene('Dungeon'); d.px=(%d+0.5)*32; d.py=(%d+2.2)*32; if(d.player){ d.player.x=d.px; d.player.y=d.py; } return 1; })()" % (o['x'], o['y']))
            g.wait(3200); g.js(HIDE); p = os.path.join(OUT, '%s_%d.jpg' % (s['id'], k + 1)); g.page.screenshot(path=p, type='jpeg', quality=82)
            a = np.asarray(Image.open(p).convert('RGB')).astype(float); L = 0.2126 * a[..., 0] + 0.7152 * a[..., 1] + 0.0722 * a[..., 2]
            res[s['id']]['shots'].append({'t': o['t'], 'x': o['x'], 'y': o['y'], 'median': round(float(np.median(L)), 1)}); print('  ', o['t'], round(float(np.median(L)), 1), flush=True)
        json.dump(res, open(SP, 'w'), indent=1)
    print(g.errs[:5])
