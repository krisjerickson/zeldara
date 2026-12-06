"""Round 166 — one load (the title first, one loading screen, the paint workers asking for pages), the sigil stones, the crypt you walk into,
the Hall of Deeds' altar, the rugs, the dialogue layer letting clicks through, the snow melt and the ley lines gone.
    python3 tests/test_round166.py  (ZELDARA_ENGINE=4 for v4)"""
import sys, os, json; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import game
ok_all = []
def check(name, cond, info=''):
    ok_all.append(bool(cond)); print(('PASS ' if cond else 'FAIL ') + name + ('  ' + str(info) if info else ''))
with game(new=False, painted=True, w=1280, h=720, save=json.dumps({"rescued": [1], "unlockedSections": [1, 2], "gold": 10, "completedQuests": ["s1_tower"]})) as g:
    g.wait(9000)
    g.js("(()=>{ var ps=game.scene.getScene('World').playerState; ps.gloryInvite=1; ps.gloryShown=1; ZJOUR.on=true; ZSIG.on=true; try{ ZDLG._q=[]; for(var i=0;i<6&&ZDLG.open&&ZDLG.cur;i++)ZDLG.cur.close(); }catch(e){} })()")
    g.wait(1500)
    r = g.js("""(()=>{ var zl=document.getElementById('zload'); return {lazy:ZWP.LAZY, state:ZWP.state, fed:ZWP.stats.fed||0, pages:Object.keys(ZScn.img).length, up:ZR166.one.up, zl:zl?zl.style.display:'none'}; })()""")
    check('the paint workers take only the pages they use (fewer than a fifth of those loaded), and the one loading screen has lifted', r['lazy'] and (r['state'] != 'ready' or r['fed'] < r['pages'] / 5) and not r['up'] and r['zl'] != 'block', r)
    r = g.js("""(()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState, L=ZJOUR.steps(ws).map(function(s){ return s.id; }), T=ws.wd.sites.find(function(s){ return s.id==='s2_tower'; }), G=_bossSiteGate(ps,T,ws.wd.sites);
      return {sig:L.filter(function(i){ return /^sig2_/.test(i); }).length, unseal:L.filter(function(i){ return /^unseal/.test(i); }).length, gate:G, won1:ZSIG.count(ps,1)}; })()""")
    check('the Saga lists the four sigil quarters (no "clear its three treasure sites"); Fernheim\'s tower is shut until all four; a won realm counts as whole', r['sig'] == 4 and r['unseal'] == 0 and r['gate'] and not r['gate']['open'] and r['gate']['need'] == 4 and r['won1'] == 4, r)
    r = g.js("""(async()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState, S=ZSIG.st(ps,2); S.q[0]=1; ZSIG.pop(ps,2,0); await new Promise(r=>setTimeout(r,1500)); var d=document.getElementById('zsig166'), n=d&&d.querySelector('.zs-n').textContent; if(d)d.querySelector('button').click(); await new Promise(r=>setTimeout(r,600)); return {n:n, gone:!document.getElementById('zsig166')}; })()""")
    check('a quarter\'s pop-up: "1 of 4", and it closes', r['n'] == '1 of 4' and r['gone'], r)
    r = g.js("""(async()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState; ps.bossSites={s1_tower:'A',s1_dungeon:'B'}; ps.cryptIn=1; ZCRYPT.enter(ws); await new Promise(r=>setTimeout(r,3000)); var c=game.scene.getScene('CryptRoom'), on=!!(c&&c.sys.isActive()), al=on?c._al.filter(function(a){ return a.has; }).length:-1; if(on)ZCRYPT.leave(c); await new Promise(r=>setTimeout(r,1500)); return {on:on, lit:al, back:game.scene.isActive('World'), st:game.scene.getScenes(false).filter(function(s){ return s.sys.settings.status>1&&s.sys.settings.status<8; }).map(function(s){ return s.sys.settings.key+':'+s.sys.settings.status; }), dlg:ZDLG.open, txt:(document.getElementById('zdlg')||{}).innerText, ov:PAUSE_OVERLAYS.filter(function(id){ var e=document.getElementById(id); return e&&e.offsetParent!==null; })}; })()""")
    check('the crypt: Tab at its door walks you into the chamber, the beaten guardians in their alcoves, and back up to the Green', r['on'] and r['lit'] == 2 and r['back'], r)
    r = g.js("""(()=>{ var L=INTERIOR_LAYOUTS.guild, R=L.rug, cx=R[0]+R[2]/2, bad=(L.props||[]).filter(function(p){ var x0=p[1],y0=p[2],w=p[3]||1,h=p[4]||1; return x0<R[0]+R[2]&&x0+w>R[0]&&y0<R[1]+R[3]&&y0+h>R[1]&&Math.abs(x0+w/2-cx)>=0.3&&!/chair|stool|bench|bed/.test(p[0]); }); return {rug:R, bad:bad.map(function(p){ return p[0]; })}; })()""")
    check('the rugs are smaller and nothing off-centre stands on them', not r['bad'], r)
    r = g.js("""(()=>{ var d=document.getElementById('zdlg'); return {pe:d?getComputedStyle(d).pointerEvents:'none', ley:typeof ZLEY_OFF!=='undefined'&&ZLEY_OFF, snow:ZSLAND.SET.sp.indexOf('lt_snow_a')<0&&ZSLAND.SET.sp.indexOf('lt_snow_b')<0, mill:ZSEASON.cur!=='sp'||!ZSEASON.item('vb_windmill'), tier:[0,1,4,5,9,10,20,99].map(ZH166.tier)}; })()""")
    check('the dialogue layer lets clicks through; no ley lines, no snow melt; trophy sizes at 1, 5, 10, 15, 20', r['pe'] == 'none' and r['ley'] and r['snow'] and r['mill'] and r['tier'] == [0, 1, 1, 2, 2, 3, 5, 5], r)
    r = g.js("""(async()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState, S=ZGLORY.sites(ws.wd); ps.glory={}; ps.glory[S[0].id]=[0,3]; ps.gloryShown=1; ws.scene.sleep('World'); ws.scene.launch('GloryRoom',{building:{type:'hall'},worldScene:ws}); await new Promise(r=>setTimeout(r,3000));
      var gr=game.scene.getScene('GloryRoom'), on=!!(gr&&gr.sys.isActive()); ZH166.card(ws,S[0]); var c=document.getElementById('zh166c'), h=c?c.querySelector('.zhd-b').offsetHeight:0; if(c)c.remove(); if(on){ gr.scene.stop('GloryRoom'); ws.scene.wake('World'); } return {on:on, h:h}; })()""")
    check('the Hall of Deeds opens with its altar, and a site\'s card opens full size', r['on'] and r['h'] > 120, r)
    check('no page errors', not g.errs, g.errs[:3])
print('%d/%d' % (sum(ok_all), len(ok_all)))
