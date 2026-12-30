"""Dec 28 — Kris's notes (src/js/27zzzzZZf-dec28.js). Run after node build.mjs:  QOZ_INDEX=dist/play/index.html python3 tests/test_dec28.py
The play-test rules it carries (Bible Q-R4, W8-R2, W4-R2, W9-R1, E8-R3): every quest arrow lands on the place the quest is done; every
standing piece is solid at its foot; no street lamp stands in front of another standing thing, no lantern hangs on nothing; the hero
is one size in every move; people (the twin too) are solid."""
import os, sys, json
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import harness
res = []
def check(n, ok, info=''):
    res.append(bool(ok)); print(('  \u2713 ' if ok else '  \u2717 ') + n + (('  ' + str(info)[:300]) if info != '' else ''), flush=True)
PAGE = os.environ.get('QOZ_INDEX', '')
with harness.game(painted=True, w=1280, h=760) as g:
    g.wait(5000)
    check('the module is on', g.js("typeof ZD28!=='undefined'&&ZD28.on&&typeof ZBR!=='undefined'"))
    # 1 · the village rows point at their buildings (Q-R4), and the current quest's building glows
    r = g.js("""(()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState, S=ZF170.st(ps); S.err=1; S.b=1; var o={}; ['b:sword','b:twin','b:back'].forEach(function(k){ var T=ZQ1223.village(ws,k), t={'b:sword':'armory','b:twin':'library','b:back':'guild'}[k], b=ws.buildings.find(function(b){ return b.type===t; }); o[k]=T&&b?Math.round(Math.hypot(T.x-(b.worldX+b.w*TILE/2),T.y-(b.worldY+(b.h+1)*TILE))/TILE):null; });
      ps.tracked='b:sword'; ZD28._gt=null; o.glow=ZSG.want(ps); o.say=ZQ1223.village(ws,'b:sword').t; return o; })()""")
    check('every village row points at its own building\'s door (Q-R4)', all(r[k] is not None and r[k] <= 1 for k in ['b:sword', 'b:twin', 'b:back']), r)
    check('the current quest\'s building glows gold (Brask → the armory)', 'armory' in (r['glow'] or []) and 'shop' not in r['say'].lower(), r)
    # 14 · Oswin's Five Tankards waits for the first adventure site
    r = g.js("(()=>{ var ps=game.scene.getScene('World').playerState, q=(ZNPCQ.Q||ZNPCQ.LIST||[]).find?((ZNPCQ.Q||ZNPCQ.LIST).find(function(q){ return q.id==='tankards'; })):null; q=q||{id:'tankards',giver:'oswin'}; ps.pt1227Site=0; ps.completedQuests=[]; var a=ZNPCQ.open(ps,q); return {before:a}; })()")
    check('Oswin does not ask about his Ravens before your first adventure site', r['before'] is False, r)
    # 7 / 8 · the village swept: lamps clear of other standing things, no hanging lanterns, standing pieces solid at the foot (W8-R2, W9-R1)
    spots = [(dx, dy) for dx in range(-24, 25, 8) for dy in range(-18, 19, 6)]
    bad, hang, solid, tried = [], 0, 0, 0
    for dx, dy in spots:
        o = g.js("""((dx,dy)=>{ var ws=game.scene.getScene('World'), wd=ws.wd, p=ws.player; p.x=wd.spawnX+dx*TILE; p.y=wd.spawnY+dy*TILE; p.cont.setPosition(p.x,p.y); ws.cameras.main.centerOn(p.x,p.y); return 1; })(%d,%d)""" % (dx, dy))
        g.wait(650)
        o = g.js("""(()=>{ var ws=game.scene.getScene('World'), Q=ws._v160, P=ws.player; ZD28.lamps(ws); ZD28.lamps(ws); var out={bad:[],hang:0,solid:0,tried:0};
          (Q&&Q.lamps||[]).forEach(function(im){ if(!im.scene||Math.abs(im.x-P.x)>500||Math.abs(im.y-P.y)>380)return; var k=im.texture.key; if(im._v160==='door'&&ZD28.HANG.test(k))out.hang++;
            var hw=Math.max(10,im.displayWidth*0.3); ws.children.list.forEach(function(o){ if(o===im||o===im._v160g||o===im._v161p||!o.visible||o.type!=='Image'||!o.texture||o.blendMode!==0)return; var ok=o.texture.key||''; if(/lt7_|vl9_lamp|glow/.test(ok)||!(/^(zs_|z3_|wc\\d)/.test(ok))||ZD28.FLAT.test(ok)||(o.displayHeight||0)<56||o.depth<1||o.depth>11)return;
              var dy=im.y-o.y; if(Math.abs(o.x-im.x)<o.displayWidth*0.42+hw&&dy>-o.displayHeight*0.45&&dy<70)out.bad.push([k.slice(3,16),ok.slice(0,16),Math.round(im.x),Math.round(im.y)]); }); });
          ZD28.solids(ws).slice(0,6).forEach(function(s){ out.tried++; var x=s.x, y=s.y+s.ry+5; if(!ws._canGo(x,y))return; P.x=x; P.y=y; var ok=ws._canGo(x,s.y); if(!ok)out.solid++; }); return out; })()""")
        bad += o['bad']; hang += o['hang']; solid += o['solid']; tried += o['tried']
    uniq = sorted(set(tuple(b) for b in bad))
    check('no street lamp stands in front of another standing thing, anywhere in the village (W9-R1)', not uniq, uniq[:6])
    check('no lantern hangs on nothing (W9-R1)', hang == 0, hang)
    check('standing pieces are solid where they meet the ground — a step from below into their foot is refused (W8-R2)', tried > 0 and solid >= tried * 0.8, {'solid': solid, 'tried': tried})
    # 9 · the outline is cut to what stands in front (no error from the cut)
    check('the outline cut runs without error', g.js("!ZD28.olErr"), g.js("ZD28.olErr||''"))
    # 12 · no skirmish music for a monster that has only noticed you
    r = g.js("(()=>{ var ws=game.scene.getScene('World'); ZD28.combatT=0; return ZD28.fight(ws); })()")
    check('a roused monster alone does not start the skirmish', r is False, r)
    # 6 · the twin plays the strips and is solid
    r = g.js("""(()=>{ var ws=game.scene.getScene('World'), P=ws.player, im=ws.add.image(P.x+60,P.y,'__WHITE').setOrigin(0.5,1); ZAtlas.set(im,'hero_m','idle','f',0); im.setScale(ZAtlas.heroK()); window._tw=im; return 1; })()""")
    g.wait(1500)
    r = g.js("""(()=>{ var ws=game.scene.getScene('World'), im=window._tw, f0=im.frame.name; return {key:im.texture.key, f0:f0, h:Math.round(im.displayHeight), body:ZPT1227.bodies(ws).some(function(b){ return Math.abs(b.x-im.x)<4; })}; })()""")
    g.wait(900); f1 = g.js("window._tw.frame.name")
    check('the other twin breathes on the Gemini strip (idle), at a hero\'s size', r['key'].startswith('zgem_hero_m_idle') and f1 != r['f0'] and 50 < r['h'] < 100, [r, f1])
    check('the other twin is a solid body', r['body'], r)
    # 13 · one size in every move (E8-R3): a crouch or a roll is never taller than standing
    r = g.js("(()=>{ var o={}; ['block_f','block_s','roll_s','roll_f','shieldbash_s','idle_f','walk_f'].forEach(function(m){ o[m]=+ZD28.k('hero_f',m).toFixed(2); }); return o; })()")
    check('the strips are scaled by their first painted frame — crouch and roll shorter, standing 1 (E8-R3)', r['idle_f'] == 1 and r['roll_s'] < 0.8 and r['block_s'] < 0.9, r)
    errs = [e for e in g.errs if 'favicon' not in e and 'GL Driver' not in e and '404' not in e]
    check('no page errors', not errs, errs[:3])
with harness.game(painted=True, w=1280, h=760) as g:
    g.wait(4500)
    # 3 / 4 · Brask: the welcome, the shield lesson, the offer, the sword lesson; the swing plays whole
    r = g.js("""(()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState, S=ZF170.st(ps); S.err=1; S.arm=0; S.drill=0; S.sw=0; S.stab=1; S.pia=2;      /* Dec 30: Hana's 200-gold line and Pia's call are not this check's */ ps.inventory=(ps.inventory||[]).filter(function(i){ return i!=='iron_sword'; }); ps.equip.shield=ps.equip.shield||'wood_shield'; ps.gold=200; ZLES.seen(ps).equip=1; ps.eqLine={npc_armory:1}; ZD28.dlgClear(); window._said=[]; var s0=ZDLG.say; ZDLG.say=function(n,t){ window._said.push(n+': '+t); return s0.apply(this,arguments); };
      var b=ws.buildings.find(function(b){ return b.type==='armory'; }); ws._enterBuilding(b); return 1; })()""")
    g.wait(2500)
    said = g.js("(window._said||[]).join(' | ')")
    check('Brask welcomes you as you come in', 'Welcome to my armory' in said, said[:120])
    cards = g.js("(()=>{ var L=ZLES.seen(game.scene.getScene('World').playerState); return [!!L.r_sword,!!L.r_parry]; })()")
    check('no sword or block lesson card before Brask has taught it', cards == [False, False], cards)
    def adv(n=6):
        for _ in range(n):
            g.js("(()=>{ try{ if(ZDLG.open){ var d=document.getElementById('zdlg'); if(document.querySelector('#zdlg .zd-extra button'))return; var b=document.querySelector('#zdlg .zd-box'); if(b){ b.click(); b.click(); } } }catch(e){} })()"); g.wait(450)
    adv(8)
    st = g.js("game.scene.getScene('Building')._zbr.step")
    g.page.keyboard.down('Shift'); g.wait(1200); g.page.keyboard.up('Shift'); adv(4)
    st2 = g.js("game.scene.getScene('Building')._zbr.step")
    g.js("(()=>{ var sc=game.scene.getScene('Building'); sc._arm.perfect=1; })()"); g.wait(400); adv(6)
    st3 = g.js("game.scene.getScene('Building')._zbr.step")
    check('the shield lesson waits for each step: raise it, then the block, then the perfect block', st == 'raise' and st2 in ('block', 'perfect') and st3 in ('offer', 'shdone'), [st, st2, st3])
    g.wait(600)
    g.js("(()=>{ var bs=[].slice.call(document.querySelectorAll('#zdlg .zd-extra button')); var b=bs.find(function(x){ return /Buy the iron sword/.test(x.textContent); }); if(b)b.click(); })()"); g.wait(900); adv(4)
    st4 = g.js("(()=>{ var sc=game.scene.getScene('Building'); return [sc._zbr.step, ZD28.hasSword(sc.worldScene.playerState), sc.worldScene.playerState.gold]; })()")
    check('Brask offers the iron sword; bought, the sword lesson starts', st4[0] == 'swing' and st4[1], st4)
    g.js("(()=>{ var sc=game.scene.getScene('Building'), D=sc._arm.D; sc.bx=D.x-28; sc.by=D.y; })()"); g.wait(300)
    g.page.keyboard.press('Space'); fr = []
    for _ in range(5):
        g.wait(70); fr.append(g.js("(()=>{ var sc=game.scene.getScene('Building'); return [sc.bWalkSt.anim, sc.bSprite.frame.name]; })()"))
    check('the swing plays in the armory (its frames move on)', all(f[0].startswith('melee') for f in fr[:3]) and len(set(str(f[1]) for f in fr[:4])) > 1, fr)
    adv(4)
    g.js("(()=>{ var sc=game.scene.getScene('Building'); sc._arm.best=3; })()"); g.wait(500); adv(8)
    st5 = g.js("(()=>{ var sc=game.scene.getScene('Building'), S=ZF170.st(sc.worldScene.playerState), L=ZLES.seen(sc.worldScene.playerState); return [sc._zbr.step, !!S.arm, !!S.drill, !!L.r_sword]; })()")
    check('three on the beat: Brask is done, the errand is done, the lessons are in the Help list', st5 == ['done', True, True, True], st5)
    errs = [e for e in g.errs if 'favicon' not in e and 'GL Driver' not in e and '404' not in e]
    check('no page errors (the armory)', not errs, errs[:3])
print('%d passed, %d failed' % (sum(res), len(res) - sum(res))); sys.exit(0 if all(res) else 1)
