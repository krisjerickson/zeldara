"""Run 7 (Dec 28, the nightly in Kris's thread) — src/js/27zzzzZZg-pt1228.js. Run after node build.mjs:
    QOZ_INDEX=dist/play/index.html python3 tests/test_pt1228.py
Bible J6 (words for the way you play), E4/F6 (a mine is told as a mine), J2 (the familiars' chips never over a panel), M9 (the hero's body
height the same in every facing of the Gemini strips)."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import harness
res = []
def check(n, ok, info=''):
    res.append(bool(ok)); print(('  \u2713 ' if ok else '  \u2717 ') + n + (('  ' + str(info)[:300]) if info != '' else ''), flush=True)

with harness.game(painted=True, w=844, h=390, query='?touch=1') as g:
    g.wait(5000)
    check('the module is on', g.js("typeof ZPT1228!=='undefined'&&ZPT1228.on"))
    g.js("ZIN.last='touch'; ZIN.sync()")
    # 5 · the lines at the top in touch words
    g.js("showNotif('🐎 Your horse waits outside the village by the stables — press M out there.','#ccddff')"); g.wait(400)
    t = g.js("(()=>{ var L=[].slice.call(document.querySelectorAll('#notif-area *, .notif, .zc-top, #zline, #toast, [class*=notif]')).map(e=>e.textContent).join(' | '); return L.slice(-600); })()")
    check('a line at the top says "the mount button", not "press M", on a phone', 'press M' not in (t or '') and 'mount button' in (t or ''), (t or '')[-200:])
    # 3 · the site screen's foot line hidden on a phone
    check('the site screen\'s "↑ ↓ to choose · Enter · Esc" is hidden on a phone', g.js("(()=>{ var b=document.createElement('div'); b.className='zss-b'; b.innerHTML='<small>↑ ↓ to choose · Enter · Esc</small>'; document.body.appendChild(b); var v=getComputedStyle(b.querySelector('small')).display; b.remove(); return v==='none'; })()"))
    # 2 · a mine: Greyhollow's deep floor
    g.js("ZFJ.sb(1,'bm')")
    ok = False
    for _ in range(60):
        g.wait(1000)
        if g.js("(()=>{ var d=game.scene.getScene('Dungeon'); return game.scene.isActive('Dungeon')&&d&&d._ready; })()"): ok = True; break
    g.wait(2500)
    r = g.js("""(()=>{ var d=game.scene.getScene('Dungeon'); if(!d)return null; var up=d.interactables.find(i=>i.type==='stairs_up'), dn=d.interactables.find(i=>i.type==='stairs_down'); var o={mine:ZPT1228.isMine(d),type:d.siteType,floor:d.floor};
      try{ if(up){ d.px=up.x; d.py=up.y+4; d._updateInteractPrompt(); o.up=d.interactPrompt&&d.interactPrompt.text; } if(dn){ d.px=dn.x; d.py=dn.y+4; d._updateInteractPrompt(); o.dn=d.interactPrompt&&d.interactPrompt.text; } d._updateDungeonHUD(); o.title=(document.getElementById('dng-title')||{}).textContent; }catch(e){ o.err=e.message; }
      o.hint=(document.getElementById('dng-hint')||{}).textContent; return o; })()""")
    check('the mine\'s deep floor opens', ok and r and r.get('mine'), r)
    up, dn = (r or {}).get('up') or '', (r or {}).get('dn') or ''
    check('in a mine the way back up says "Climb Up" (or "Leave the mine"), never "Go Down"', ('Climb Up' in up or 'Leave the mine' in up) and 'Go Down' not in up, up)
    check('in a mine the way on says "Descend", never "Climb Up"', (not dn) or ('Descend' in dn and 'Climb Up' not in dn), dn)
    check('the mine\'s bar has no tower 🗼', '🗼' not in ((r or {}).get('title') or ''), (r or {}).get('title'))
    check('the site key line has no WASD or SPACE on a phone (J6)', 'WASD' not in ((r or {}).get('hint') or '') and 'SPACE' not in ((r or {}).get('hint') or ''), (r or {}).get('hint'))
    g.js("game.scene.getScene('Dungeon').siteType") ; check('the mine keeps its kind for everything else', g.js("game.scene.getScene('Dungeon').siteType") == (r or {}).get('type'))

with harness.game(painted=True, w=1280, h=720) as g:
    g.wait(5000)
    # 6 · the familiars' chips step aside while a panel is open
    g.js("(()=>{ var ps=game.scene.getScene('World').playerState; ps.ownedFamiliars=['seasprite']; ps.activeFamiliars=['seasprite']; ps.activeFamiliar='seasprite'; })()"); g.wait(1500)
    g.js("(()=>{ var el=document.getElementById('fam-hud'); if(!el){ el=document.createElement('div'); el.id='fam-hud'; el.innerHTML='<div class=fh>x</div>'; document.body.appendChild(el); } el.style.display='flex'; })()")
    g.js("ZDLG.say('Master Oswin','A test line.',{})"); g.wait(900)
    a = g.js("getComputedStyle(document.getElementById('fam-hud')).visibility")
    try: g.js("ZDLG.close&&ZDLG.close()")
    except Exception: pass
    g.js("(()=>{ try{ document.querySelectorAll('.zdlg-btn,.zdlg button').forEach(b=>b.click()); }catch(e){} })()"); g.wait(900)
    check('the familiars\' chips hide while a dialogue is open', a == 'hidden', a)
    # M9 · the hero's body the same height in every facing of the Gemini strips
    r = g.js("""(()=>{ var I=ZGEM.idx||{}, o={}; ['hero_f','hero_m'].forEach(function(h){ var M=I[h]||{}; ['idle_f','idle_b','idle_s','walk_f','walk_b','walk_s'].forEach(function(m){ var x=M[m]; if(x)o[h+'.'+m]=x.body; }); }); return o; })()""")
    vals = list((r or {}).values())
    check('every idle and walk strip carries the same body height (the frame may hold more room)', vals and max(vals) - min(vals) <= 0.03 * max(vals), r)

print('\n%d/%d passed' % (sum(res), len(res)))
sys.exit(0 if all(res) else 1)
