"""Dec 28 night + Dec 29 (src/js/27zzzzZZi..n, 27zzzzZZl-play1228.js). Run after node build.mjs:
QOZ_INDEX=dist/play/index.html python3 tests/test_n1228.py
The play-test rules it carries (Bible W4-R3, B6-R3, W10-R, W9-R5, M9-R3, J-R8, S-R6, K-R4, C10-R, C8-R2, T-R4, E-R12):
the outline shows behind a covering picture; no light sinks under its own picture; no warm pool at a building's front; flat pieces lie
under everyone; nothing small on a road; walking folk keep one size; no words under the buttons; no site-time guesses; fires sit on
their bowls; the freed master teaches the spell; the spring's pond and turquoise stream; Brask plays his Gemini strip."""
import os, sys, json
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import harness
res = []
def check(n, ok, info=''):
    res.append(bool(ok)); print(('  \u2713 ' if ok else '  \u2717 ') + n + (('  ' + str(info)[:300]) if info != '' else ''), flush=True)
with harness.game(painted=True, w=1280, h=760) as g:
    g.wait(6000); g.js("ZD28.dlgClear()")
    check('the modules are on', g.js("[typeof ZP28,typeof ZGLOW28,typeof ZOL28,typeof ZCOMBO,typeof ZG28,typeof ZORD,typeof ZLVL,typeof ZTOB,typeof ZPOND].every(function(t){return t==='object'})"))
    # the outline behind a tall picture (W4-R3)
    g.js("""(()=>{ var ws=game.scene.getScene('World'); var t=ws.children.list.filter(o=>o._zcv&&o.visible&&o.displayHeight>95&&/waystone|vb_/.test(o.texture.key)&&Math.abs(o.x-ws.player.x)<1500&&Math.abs(o.y-ws.player.y)<1200).sort((a,b)=>b.displayHeight-a.displayHeight)[0]; ws.player.x=t.x; ws.player.y=t.y-24; })()""")
    g.wait(1800); g.chunks(20000); g.wait(900)
    r = g.js("(()=>{ var ws=game.scene.getScene('World'), S=ws._zol; return [!!(S&&S.rt&&S.rt.visible), S&&S.front&&S.front.length]; })()")
    check('the light-blue outline shows behind a tall standing picture (W4-R3)', r[0], r)
    # lights never sink under their own picture (B6-R3) on the Green
    r = g.js("(()=>{ var ws=game.scene.getScene('World'); ws.player.x=CENTER_X*TILE+40; ws.player.y=(CENTER_Y+2)*TILE; return 1; })()"); g.wait(1500); g.chunks(20000); g.wait(800)
    r = g.js("ZGLOW28.dark(game.scene.getScene('World'))")
    check('no light is sunk under its own stone, lamp or house on the Green (B6-R3)', len(r) == 0, r)
    # no warm pool at a building front (B6-R3); flat pieces under everyone (W10-R); nothing small on the road (W9-R5)
    g.js("(()=>{ var ws=game.scene.getScene('World'); var b=ws.buildings.find(b=>b.type==='armory'); ws.player.x=b.worldX+b.w*TILE/2; ws.player.y=b.worldY+(b.h+4)*TILE; })()"); g.wait(2000); g.chunks(20000); g.wait(2500)
    r = g.js("(()=>{ var ws=game.scene.getScene('World'); var b=ws.buildings.find(b=>b.type==='armory'); var dx=b.worldX+b.w*TILE/2, dy=b.worldY+b.h*TILE; return ws.children.list.filter(o=>o.texture&&o.texture.key==='glow'&&o.visible&&o.blendMode===1&&Math.abs(o.x-dx)<26&&o.y>dy-60&&o.y<dy-12&&(o.tintTopLeft===0xffc870||o.tintTopLeft===0xffc871)&&!o._p72).length; })()")      # item 72 hides a found front light before every frame is drawn
    check('no warm light pool at the armory\'s front', r == 0, r)
    g.js("(()=>{ var ws=game.scene.getScene('World'); ZP28.flat(ws); ZP28.offRoad(ws); })()")
    r = g.js("[ZP28.flatSorted(game.scene.getScene('World')).filter(function(k){ return !/gate|wall/.test(k); }), ZP28.onRoad(game.scene.getScene('World'))]")
    check('no flat piece sorted in the standing band, nothing small on a road here (W10-R, W9-R5)', len(r[0]) == 0 and len(r[1]) == 0, r)
    # Pia's mat lies under the hero
    g.js("(()=>{ var ws=game.scene.getScene('World'); ws.player.x=21961+150; ws.player.y=15692+120; })()"); g.wait(2000); g.chunks(20000); g.wait(1500)
    r = g.js("(()=>{ var ws=game.scene.getScene('World'); var m=ws.children.list.find(o=>o.texture&&o.texture.key==='z3_pm5_target'); return m?[+m.depth.toFixed(3), ws.player.cont.depth]:null; })()")
    check('Pia\'s target mat always lies under the hero (W10-R)', r is None or r[0] < 1, r)
    r = g.js("ZP28.fireOff(game.scene.getScene('World'))")
    check('every brazier fire sits on its bowl (C8-R2)', len(r) == 0, r)
    # walking folk keep one size (M9-R3)
    g.js("(()=>{ var ws=game.scene.getScene('World'); ws.player.x=CENTER_X*TILE; ws.player.y=(CENTER_Y+6)*TILE; })()"); g.wait(1500)
    for _ in range(12):
        g.wait(400); g.js("ZP28.folkSize(game.scene.getScene('World'))")
    r = g.js("ZP28.folkSize(game.scene.getScene('World'))")
    check('walking villagers keep one size, within 4 % (M9-R3)', len(r) == 0, r)
    # no site time anywhere (S-R6)
    r = g.js("(()=>{ var s=(game.scene.getScene('World').wd.sites||[])[0]; return [ZSITET.on, typeof ZSITET.tag==='function'?ZSITET.tag(s,game.scene.getScene('World').playerState):'']; })()")
    check('no play-time guess for an adventure site (S-R6)', r[0] is False and 'min' not in (r[1] or ''), r)
    # the spring's pond and the turquoise stream
    r = g.js("(()=>{ var wd=game.scene.getScene('World').wd, S=wd.smelt178; return [S&&S.pond, ZPOND.K&&ZPOND.K._gi, S&&S.pond&&wd.kind[Math.round(S.pond.y)*WORLD_W+Math.round(S.pond.x)]]; })()")
    check('the spring has its little pond, and the stream its own turquoise water', bool(r[0]) and r[0]['n'] >= 6 and r[1] is not None and r[2] == r[1], r)
    # the freed master teaches the spell (T-R4)
    g.js("ZMSCENE.on=true; ZD28.dlgClear()"); print('   master:', g.js("(()=>{ try{ ZP28.masterIm=null; ZP28.master(MAGE_TOWERS[0],'frost_bolt_tome'); return [!!ZP28.masterIm, ZP28.masterWhy||'', String(_activePlayScene&&_activePlayScene(false)&&_activePlayScene(false).sys.settings.key)]; }catch(e){ return String(e.stack).slice(0,300); } })()")); g.wait(1800)
    r = g.js("[!!ZP28.masterIm, document.querySelector('#zdlg')?document.querySelector('#zdlg').innerText.slice(0,400):'']")
    check('the freed master stands there and teaches her spell in the dialogue box (T-R4)', r[0] and 'Frostwhisper' in r[1], r)
    g.js("ZD28.dlgClear()")
    # no words under the buttons in a story scene (J-R8)
    g.js("ZMSCENE.show('mg_rime_spire')"); g.wait(900)
    r = g.js("[document.body.classList.contains('zp28-scene'), ZP28.underHud()]")
    check('a story scene hides the button bar and keeps its words clear of it (J-R8)', r[0] and len(r[1]) == 0, r)
    g.js("var b=document.querySelector('.zmage-scene button'); if(b)b.click()"); g.wait(1500); g.js("ZD28.dlgClear()")
    # the combo beat (G)
    r = g.js("[ZCOMBO.BEAT.sword, ZCOMBO.BEAT.axe, ZCOMBO.HALF, ZARM.RING]")
    check('the combo beat: sword 0.55 s, axe 0.80 s, \u00b10.1 s; Brask\'s ring the same', r[0] == 0.55 and r[1] == 0.8 and abs(r[2] - 0.1) < 1e-9 and abs(r[3][0] - 0.45) < 1e-9, r)
    # Brask plays his Gemini strip
    g.js("(()=>{ var ws=game.scene.getScene('World'); var b=ws.buildings.find(b=>b.type==='armory'); ws._enterBuilding(b); })()"); g.wait(4000); g.js("ZD28.dlgClear()")
    hs = []
    for _ in range(8):
        g.wait(300); hs.append(g.js("(()=>{ var sc=game.scene.getScene('Building'), o=sc._npcSpr; return o?[o.texture.key, Math.round(o.displayHeight)]:null; })()"))
    print("    brask heights", hs)
    r = [hs[-1][0], max(h[1] for h in hs), min(h[1] for h in hs)] if hs[-1] else None
    check('Brask moves on his own Gemini strip, at a person\'s size', r and r[0].startswith('zgem_npc_armory') and 60 <= r[2] and r[1] <= 120 and (r[1] - r[2]) / r[1] < 0.2, r)
    # run 8: inside the armory, the shop window hides the skill row and the lesson pill (no words under or over a window)
    g.js("(()=>{ ZT28.task('Open your pack (I) and double-click a potion or food'); toggleModal('camp'); })()"); g.wait(600)
    r = g.js("(()=>{ var a=document.getElementById('action-icon-bar'), t=document.getElementById('zt28-task'); return [_openOverlays(), a&&getComputedStyle(a).visibility, t&&getComputedStyle(t).visibility]; })()")
    check('an open shop window hides the round skill buttons and the lesson pill (run 8)', r[0] and r[1] == 'hidden' and r[2] == 'hidden', r)
    g.js("(()=>{ try{ _closeAllOverlays(); }catch(e){ toggleModal('camp'); } ZT28.task(''); })()"); g.wait(400)
    g.js("(()=>{ var sc=game.scene.getScene('Building'); try{ sc._exitBuilding?sc._exitBuilding():sc._leave&&sc._leave(); }catch(e){} })()"); g.wait(3000)
    # run 8: with someone talking, Q does not open the quests over the words
    g.js("ZDLG.say('Sólveig the Glasswright','Sit. The forges have woken — I felt it in every pane of this hall.')"); g.wait(900); g.key('q'); g.wait(800)
    r = g.js("[ZDLG.open, _openOverlays()]")
    check('while the talk box is open, Q opens nothing over it (run 8)', r[0] and 'modal-quests' not in r[1], r)
    g.key('Escape'); g.wait(600); r = g.js("[ZDLG.open, isGamePaused(), _openOverlays()]")
    check('… and one Esc closes the talk and the game runs again', not r[0] and not r[1], r)
    # run 8: after a defeat a dark veil covers the move home until the ground is painted
    g.js("(()=>{ var ws=game.scene.getScene('World'); if(!game.scene.isActive('World'))return; ws.player.x=ws.wd.spawnX+TILE*90; ws.player.y=ws.wd.spawnY+TILE*40; })()"); g.wait(2500); g.chunks(15000)
    g.js("(()=>{ ZDeath.auto=true; var ws=game.scene.getScene('World'); ws.playerState.hp=0; ws._dying=false; ws._worldPlayerDied(); })()")
    v = []
    for _ in range(14):
        g.wait(300); v.append(g.js("(()=>{ var b=document.getElementById('zdeath-btn'); if(b&&b.offsetParent)b.click(); var V=document.getElementById('zp28-veil'); return [V?+V.style.opacity:null, ZP28.veilMs||null]; })()"))
    check('after a defeat the move home is under a dark veil that lifts once the ground is painted (run 8)', g.js('!!ZP28.veilAt') and v[-1][0] == 0 and v[-1][1] and 500 <= v[-1][1] <= 3100, v[-4:])
    # run 8: the "Put on …" pill goes once anything new is worn in that slot, and away from the village
    r = g.js("""(()=>{ var ps=ZT28.ps(); ZT28.eq={id:'iron_sword',slot:'lHand',kp:'npc_armory',step:'inv',t0:Date.now(),nag:1,was:JSON.stringify(ps.equip||{})}; ZT28.task('Put on the Iron Sword — click it in your pack, then Equip');
        var e=ps.equip||(ps.equip={}); var k=Object.keys(e).find(k=>/hand|weapon/i.test(k))||'lHand'; e[k]='steel_sword_test'; return k; })()"""); g.wait(700)
    r = [r, g.js("[!!ZT28.eq, !!document.getElementById('zt28-task')]")]
    check('the "Put on the Iron Sword" pill goes once other gear is worn in that hand (run 8)', r[1] == [False, False], r)
    # Dec 30 (Kris, Lab Mine smelt1229 + smeltwall1229 A): the new whole Smeltery, mirrored, outside the largest wall, its stream meeting the inlet and outlet
    r = g.js("""(()=>{ var ws=game.scene.getScene('World'), S=ws.wd.smelt178, t=ws.wd.tiles; if(!S)return null; var ps=ws.playerState; ZMINE.st(ps,1).s=6; ZMINE.smeltery(ws); var im=ws._zmSm;
        var outW=true; for(var y=S.y-S.ht-2;y<=S.y+3;y++)for(var x=S.x-S.hw-2;x<=S.x+S.hw+2;x++)if(ZSM30.inWall(x-CENTER_X,y-CENTER_Y))outW=false;
        var wet=function(p){ var v=t[p[1]]&&t[p[1]][p[0]]; return v===T.SHALLOW_WATER||v===T.DEEP_WATER||v===T.BRIDGE; };
        return {v2:!!S.v2, outside:outW, pic:im&&im.texture.key, mirrored:!!(im&&im.flipX), inlet:wet([S.inlet[0]-1,S.inlet[1]])&&wet(S.inlet), outlet:wet(S.outlet)}; })()""")
    check('the Smeltery is the new whole painting, mirrored, outside the largest town wall, its stream at the inlet and the outlet (Dec 30)', r and r['v2'] and r['outside'] and 'vb_smelt2' in (r['pic'] or '') and r['mirrored'] and r['inlet'] and r['outlet'], r)
    # Dec 31 (Kris: "i didn't see the updated smelter as a scene"): the stream below the outlet is the spring's turquoise down to the lake
    r = g.js("(()=>{ var wd=game.scene.getScene('World').wd, S=wd.smelt178, W=WORLD_W, n=0, t=0; for(var y=S.outlet[1];y<S.outlet[1]+4;y++)for(var x=S.outlet[0]-2;x<=S.outlet[0]+3;x++){ if(wd.tiles[y][x]===T.SHALLOW_WATER){ t++; if(wd.kind[y*W+x]===ZPOND.K._gi)n++; } } return [n,t]; })()")
    check('the stream below the Smeltery\'s outlet is the spring\'s turquoise, two tiles wide (Dec 31)', r and r[1] >= 7 and r[0] == r[1], r)
    # Dec 31 (Kris: "birds are still flying weird, and bouncing up and down"): only the calm flying moves, at 24 pictures a second
    r = g.js("(()=>{ var j=ZC178.j||{}, o={}; ['butterfly','dragonfly','crow','gull'].forEach(function(w){ var M=(j[w]&&j[w].moves)||{}; o[w]=Object.keys(M).map(function(m){ return m+':'+M[m].fps; }); }); return o; })()")
    check('the flyers keep only their calm moves, each at 24 pictures a second (Dec 31)', r and not any(m.split(':')[0] in ('flap', 'dart') or float(m.split(':')[1]) < 20 for L in r.values() for m in L) and len(r.get('crow', [])) == 2, r)
    # Dec 30 (Kris): clips seen from the back or front are mirrored when the hero last headed left
    g.js("(()=>{ var ws=game.scene.getScene('World'); ws.player.x=(CENTER_X+0.5)*TILE; ws.player.y=(CENTER_Y+6)*TILE; })()"); g.wait(1500)
    def head(side):
        g.hold('ArrowLeft' if side == 'l' else 'ArrowRight', 500); g.page.keyboard.down('ArrowUp'); g.wait(700)
        v = g.js("(()=>{ var ws=game.scene.getScene('World'); var o=null; (ws.children.list.concat(ws.player.cont?ws.player.cont.list:[])).forEach(function(c){ if(c&&c.texture&&/^zgem_hero_/.test(c.texture.key))o=c; }); return o?[o.texture.key, o.flipX, o._zmH]:null; })()")
        g.page.keyboard.up('ArrowUp'); g.wait(300); return v
    a1, a2 = head('l'), head('r')
    check('walking away after heading left plays the back walk mirrored; after heading right, as painted (Dec 30)', a1 and a2 and a1[0].endswith('_b') and a1[1] is True and a2[0].endswith('_b') and a2[1] is False, [a1, a2])
    check('no page errors', len([e for e in g.errs if 'PAGEERR' in e]) == 0, [e for e in g.errs if 'PAGEERR' in e][:3])
print('%d passed, %d failed' % (sum(res), len(res) - sum(res)))
