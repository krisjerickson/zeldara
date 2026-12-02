"""Round 149 — the forges open without a key, risen forges on the map, single toilers, rugs in 2.5D, six saves, painted talk faces, three
inventory gauges, the gear-slot filter, the title hold, XP for the new format, the feast fire take 5.   python3 tests/test_round149.py"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import game
ok_all = []
def check(name, cond, info=''):
    ok_all.append(bool(cond)); print(('PASS ' if cond else 'FAIL ') + name + ('  ' + str(info) if info else ''))
with game(painted=True, w=1280, h=720) as g:
    g.wait(4000)
    g.js("(async()=>{ for(var i=0;i<120;i++){ if(ZScn.has('sp_u_asa_bound')&&ZScn.has('ir_rug_red'))return i; await new Promise(r=>setTimeout(r,500)); } return -1; })()")
    r = g.js("(()=>{ var ps=game.scene.getScene('World').playerState; ps.inventory=(ps.inventory||[]).filter(function(i){ return !/^volcano_key/.test(i); }); return {needs:VOLC_ORDER.map(function(id){ return _forgeNeeds(id); }), can:VOLC_ORDER.map(function(id){ return ZFR146.canEnter(ps,id); }), gate:_hasAllVolcanoKeys(ps)}; })()")
    check('no forge needs a key; all four can be entered; the gate of Muspelheim still wants four', all(n is None for n in r['needs']) and all(r['can']) and not r['gate'], r)
    r = g.js("(()=>{ var ps=game.scene.getScene('World').playerState, old=ps.completedQuests.slice(); ps.completedQuests=['s1_tower','s2_tower','s3_tower','s4_tower']; var a=ZFR146.ids(ps).slice(); ps.completedQuests=old.concat(['s1_tower','s1_dungeon']); var b=ZFR146.ids(ps).slice(); ps.completedQuests=old; return {towersOnly:a, realm1:b}; })()")
    check('check 2 (round 150 rule): four towers alone raise the first three forges by the safety net only; the Gildenmark\'s two alone (no island) raise none', r['towersOnly'] == ['volcano_n', 'volcano_e', 'volcano_s'] and r['realm1'] == [], r)
    r = g.js("(()=>{ var ws=game.scene.getScene('World'), c=document.createElement('canvas'); c.width=600; c.height=600; var ps=ws.playerState, old=ps.completedQuests.slice(); ps.completedQuests=old.concat(['s1_tower','s1_dungeon']); var err=null; try{ _wmDrawView(c.getContext('2d'),600,600,ws,{x:0,y:0,w:typeof W_COLS!=='undefined'?W_COLS:1200,h:typeof W_ROWS!=='undefined'?W_ROWS:1200},{full:true}); }catch(e){ err=String(e); } ps.completedQuests=old; return {err:err}; })()")
    check('the map draws risen forges without error', not r['err'], r)
    r = g.js("(()=>{ var c=document.createElement('canvas'); c.width=100; c.height=100; var g=c.getContext('2d'), s=document.createElement('canvas'); s.width=100; s.height=100; var x=s.getContext('2d'); x.fillStyle='#f00'; x.fillRect(0,0,100,100); ZPERSP.warp(g,s,0,0,100,100); var top=g.getImageData(3,10,1,1).data[3], bot=g.getImageData(3,98,1,1).data[3], mid=g.getImageData(50,10,1,1).data[3]; return {isRug:ZPERSP.is('ir_rug_red')&&ZPERSP.is('tf_royal_carpet')&&!ZPERSP.is('tr_round_a'), top:top, bot:bot, mid:mid}; })()")
    check('rugs in 2.5D: rug ids warp, the back edge narrower than the front', r['isRug'] and r['top'] == 0 and r['bot'] > 0 and r['mid'] > 0, r)
    check('six saves per player', g.js("ZSave.SLOTS") == 6)
    r = g.js("(()=>{ var d=ZSPIRIT._drawSpirit(true); return {big:!!(d&&d.big)}; })()")
    check('a spirit face away from a bindstone is a painted picture, not the drawing', r['big'], r)
    check('round 149b: the mana gauge waits for the first spell again', g.js("(()=>{ var ps=game.scene.getScene('World').playerState; ps.spellsLearned=[]; if(ps.equip)ps.equip.spell=null; return ZVIT.spell(ps); })()") is False)
    r = g.js("(()=>{ var ps=game.scene.getScene('World').playerState; ps.inventory=(ps.inventory||[]).concat(['short_bow','iron_sword','crossbow']); toggleModal('inventory'); ZINV.pickSlot('rHand'); var ids=[].slice.call(document.querySelectorAll('.zv-grid [data-id],.zv-grid [onclick*=\"ZINV.pick(\"]')).map(function(e){ return e.getAttribute('data-id')||(e.getAttribute('onclick').match(/'([^']+)'/)||[])[1]; }); var sl=ids.filter(Boolean).map(function(i){ return ITEMS[i]&&ITEMS[i].slot; }); toggleModal('inventory'); return {only:ZINV.only, slots:sl}; })()")
    check('clicking the ranged slot shows ranged weapons only', r['only'] == 'rHand' and r['slots'] and all(s == 'rHand' for s in r['slots']), r)
    r = g.js("(()=>{ var ps=game.scene.getScene('World').playerState, l=ps.level, x0=ps.xp; var sc={worldScene:{playerState:ps},siteId:'t149',floor:0,px:0,py:0}; var a=ZXP149.give(sc,'puzzle'), b=ZXP149.give(sc,'puzzle'), c=ZXP149.give(sc,'room'); return {a:a,b:b,c:c,need:_xpNeed(l)}; })()")
    k = g.js("ZR151.XPK[ZR151.q(game.scene.getScene('World'))]") or 1      # round 151: every XP × its realm's share
    check('XP for the new format: the puzzle pays 8 % of the level once, the hidden room 4 % (× the realm\'s XP share, round 151)', r['a'] >= round(r['need'] * 0.08 * k) - 1 and r['b'] == 0 and r['c'] >= round(r['need'] * 0.04 * k) - 1, [r, k])
    r = g.js("({tones:ZFIRE147.TONGUES, ztp:ZTP149.on&&ZTP149.HOLD>=1})")
    check('the feast fire: no trench tongues over the orbs; the title hold is on', r['tones'] is False and r['ztp'], r)
    check('no page errors', not g.errs, g.errs[:3])
print('%d/%d' % (sum(ok_all), len(ok_all)))
