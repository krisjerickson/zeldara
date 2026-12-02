"""Round 146: the boss flees in its own arena; you sit when Oswin talks; Tab acts only for the shown prompt; a stall per owned mount; the hall door
on the side; the Glimmerhall's painted stand-ins; potions by realm and brewing; respawning by progress; weapon bands.   python tests/test_round146.py"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import game
res = []
def check(n, ok, info=''):
    res.append(bool(ok)); print(('PASS ' if ok else 'FAIL ') + n + ('' if ok else '  ' + str(info)[:600]))
WS = "game.scene.getScene('World')"
def enter(g, t):
    g.js("(()=>{ var ws=%s; var B=ws.wd.buildings.find(b=>b.type==='%s'); ws._enterBuilding(B); return 1; })()" % (WS, t)); g.wait(2200)
def leave(g):
    g.js("(()=>{ try{ ZDLG.open&&ZDLG.close&&ZDLG.close(); }catch(e){} game.scene.stop('Building'); game.scene.wake('World'); document.getElementById('hud').style.display=''; })()"); g.wait(1200)
with game(painted=True, w=1280, h=720) as g:
    g.wait(3500)
    w = g.js("(()=>({glacier:ITEMS.glacier_sword.atk, frost:ITEMS.frost_iron.atk, perma:ITEMS.permafrost.atk, zero:ITEMS.absolute_zero.atk, granite:ITEMS.granite_axe.atk, top:ITEMS.elemental_sovereign.atk}))()")
    check('Forged weapons sit in their realm bands (%s)' % w, w['frost'] <= 8 and w['granite'] <= 8 and 12 <= w['glacier'] <= 14 and 19 <= w['perma'] <= 22 and 29 <= w['zero'] <= 32 and w['top'] >= 32, w)
    e = g.js("""(()=>{ var ws=%s, ps=ws.playerState; var eq=Object.assign({},ps.equip); ps.equip.lHand='glacier_sword';
        var mk=function(el){ return {x:0,y:0,hp:999,maxHp:999,def:{def:0,el:el},R:{el:el?[el]:[]},monDef:0}; };
        var a=ZHit.dmg(null,{x:0,y:0,hp:999,maxHp:999,monDef:0,def:{def:0}},20,'melee',{pure:false}); ps.equip=eq; return {plain:a, add:ITEMS.glacier_sword.elementDmg}; })()""" % WS)
    check('A plain foe takes no element bonus from an element blade (%s)' % e, e['plain'] <= 21, e)
    cmp_ = g.js("(()=>{ var n=0, bad=[]; Object.keys(CAMP_TYPES).forEach(q=>CAMP_TYPES[q].forEach(C=>{ (C.r&&C.r.items||[]).forEach(id=>{ if(/^pot_heal/.test(id)){ n++; if(id!=='pot_heal'+Math.min(4,+q))bad.push(q+':'+C.id+':'+id); } }); })); return {n:n,bad:bad}; })()")
    check('Every healing potion in a camp chest is its realm\'s tier (%s)' % cmp_, cmp_['n'] > 0 and not cmp_['bad'], cmp_)
    br = g.js("""(()=>{ var ws=%s, ps=ws.playerState; ps.unlockedSections=[1,2]; ps.gold=100; ps.inventory=(ps.inventory||[]).filter(x=>x!=='pot_heal1'&&x!=='pot_heal2').concat(['pot_heal1','pot_heal1','pot_heal1']);
        var h=ZPOT146.html(ps); ZPOT146.brew(0); var n1=ps.inventory.filter(x=>x==='pot_heal1').length, n2=ps.inventory.filter(x=>x==='pot_heal2').length; try{ closeModal('camp'); }catch(e){} return {html:/Brewing/.test(h), n1:n1, n2:n2, gold:ps.gold}; })()""" % WS)
    check('Brewing: three Minor make one Healing for 10 gold (%s)' % br, br['html'] and br['n1'] == 0 and br['n2'] == 1 and br['gold'] == 90, br)
    # the guild: sit while Oswin talks
    enter(g, 'guild')
    s = g.js("(()=>{ var B=game.scene.getScene('Building'); var seat=B._imap.seat146; ZDLG.on=true; B._npcInteract(); return {seat:!!seat, sat:!!B._sit146, hidden:B.bCont.visible===false, dlg:ZDLG.open, ov:_openOverlays()}; })()")
    g.wait(1600); s['still'] = g.js("(()=>!!game.scene.getScene('Building')._sit146)()")
    check('In the guild you sit in the chair while Oswin talks (%s)' % s, s['seat'] and s['sat'] and s['hidden'] and (s['dlg'] or s['ov']) and s['still'], s)
    g.js("(()=>{ var r=document.getElementById('zdlg'); for(var i=0;i<12;i++){ try{ ZDLG._q=[]; if(ZDLG.close)ZDLG.close(); }catch(e){} } ZDLG.open=false; if(r)r.style.display='none'; try{ closeModal('quests'); }catch(e){} _openOverlays().forEach(function(k){ try{ closeModal(k.replace('modal-','')); }catch(e){} var el=document.getElementById(k); if(el)el.style.display='none'; }); })()"); g.wait(1600)
    s2 = g.js("(()=>{ var B=game.scene.getScene('Building'); return {sat:!!B._sit146, vis:B.bCont.visible}; })()")
    check('When the talk ends you stand up (%s)' % s2, not s2['sat'] and s2['vis'], s2)
    leave(g)
    # the stables: a stall per owned mount
    g.js("(()=>{ var ps=%s.playerState; ps.ownedMounts=['horse','sky_eagle','dragon']; })()" % WS)
    enter(g, 'stables')
    st = g.js("(()=>{ var B=game.scene.getScene('Building'); var m=B._imap; return {stalls:(m.stalls146||[]).length, mounts:B.children.list.filter(o=>o.type==='Image'&&/^ch_|mt_|chx/.test(String(o.texture&&o.texture.key))).length}; })()")
    check('The stables show one stall per owned mount (%s)' % st, st['stalls'] == 3, st)
    leave(g)
    # the Glimmerhall: no pixel furnace or bench
    gl = g.js("(()=>{ var Zs=_scn(); var m=buildInterior('glimmerhall'); return {forge:Zs.has('if_forgehearth'), lt:Zs.has('if_longtable'), sprites:m.sprites.length}; })()")
    check('The Glimmerhall has painted stand-ins for its furnace and bench (%s)' % gl, gl['forge'] and gl['lt'], gl)
    # the hall: its door on the left wall, no front door
    hd = g.js("(()=>{ var m=buildInterior('house_hall'); var bot=INT_DOOR.every(x=>m.solid[(m.h-1)*m.w+x]); return {door:m.hallDoor, bottomShut:bot}; })()")
    check('Your hall: its door on the left wall and no front door (%s)' % hd, hd['door'] and hd['door']['x'] < 2 * 32 + 1 and hd['bottomShut'], hd)
    # Tab acts only for the shown prompt
    tb = g.js("""(()=>{ var ws=%s; var a=domText(ws,ws.player.x+400,ws.player.y,'[Tab] Far',{}), b=domText(ws,ws.player.x+10,ws.player.y,'[Tab] Near',{}); a.setVisible(true); b.setVisible(true); _dtxProject(ws);
        var key={keyCode:9,_justDown:true}; ZTAB146.last=a; a._f146=ZTAB146.frame(); var far=Phaser.Input.Keyboard.JustDown(key); ZTAB146.last=b; b._f146=ZTAB146.frame(); var near=Phaser.Input.Keyboard.JustDown(key);
        a.destroy&&a.destroy(); b.destroy&&b.destroy(); return {win:ZTAB146.win&&ZTAB146.win.text, far:far, near:near}; })()""" % WS)
    check('Tab goes to the shown (nearest) prompt only (%s)' % tb, tb['win'] == '[Tab] Near' and not tb['far'] and tb['near'], tb)
    # the boss chase: the fleeing frames are there for all six
    ch = g.js("(()=>ZCHASE.B.map(b=>[b,[1,2,3,4].every(i=>_scn().has('flee_'+b+'_r'+i)&&_scn().has('flee_'+b+'_b'+i))]))()")
    check('The six multi-arena bosses painted in r146 have their fleeing frames (%s)' % ch, all(x[1] for x in ch if x[0] not in ('goblin_king', 'dark_warlock')) and len(ch) == 8, ch)      # round 147d: the Gildenmark's two are asked for
    # respawn by progress: a site finished brings back a share of the realm's slain, as groups
    rs = g.js("""(()=>{ var ws=%s; var L=(ws.worldMonsters||[]).filter(m=>(m.section===1)&&!m.alpha&&m.cont&&m.cont.scene).slice(0,20); L.forEach(m=>{ m.dead=true; }); var before=L.filter(m=>m.dead).length;
        ZRESP146.world(ws,['s1_b_elven_library']); var back=L.filter(m=>!m.dead).length; L.forEach(m=>{ if(m.dead)ZRESP146.revive(ws,m); }); return {before:before, back:back}; })()""" % WS)
    check('Finishing a Gildenmark site brings back about a quarter of its slain (%s)' % rs, rs['before'] >= 8 and 0 < rs['back'] <= rs['before'] * 0.4, rs)
    el = g.js("""(()=>{ var out={sites:{},camps:{}}; var rng={next:Math.random};
        var share=function(q,seg,th){ var w=ZELT146.weight(th,q,seg), a=0, b=0, N=3000; for(var i=0;i<N;i++){ var R=monPick(rng,q,seg,w).R, E=ZELT146.els(R); if(E.indexOf(th[0])>=0)a++; else if(E.indexOf(th[1])>=0)b++; } return [Math.round(a/N*100),Math.round((a+b)/N*100)]; };
        [1,2,3,4].forEach(q=>SITE_ROSTER[q].forEach(r=>{ out.sites[r.design]=share(q,r.kind==='tower'?'tow':'dun',ZELT146.SITES[r.design]); }));
        [1,2,3,4].forEach(q=>CAMP_TYPES[q].forEach(C=>{ out.camps[C.id]=share(q,'main',ZELT146.CAMPS[C.id]); })); return out; })()""")
    import json; json.dump(el, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out', 'elem146.json'), 'w'), indent=1)
    allv = list(el['sites'].values()) + list(el['camps'].values())
    avg = sum(v[1] for v in allv) / len(allv)
    check('Camps and sites lean to their elements: about half to two thirds themed on average, none all one element (avg %d%%, max %d%%, min %d%%)' % (avg, max(v[1] for v in allv), min(v[1] for v in allv)), 48 <= avg <= 68 and max(v[1] for v in allv) <= 82, el)
    fr = g.js("""(()=>{ var ws=%s, ps=ws.playerState; ps.completedQuests=(ps.completedQuests||[]).concat(['s1_tower','s1_dungeon']); ps.completedIslands=(ps.completedIslands||[]).concat([1]);      /* round 150: and an island of the realm */ ws._zfrLock=false; try{ ZDLG._q=[]; ZDLG.open=false; var zr=document.getElementById('zdlg'); if(zr)zr.style.display='none'; }catch(e){} [].forEach.call(document.querySelectorAll('.modal-overlay,.modal'),function(m){ if(m.id&&/^modal-/.test(m.id))m.style.display='none'; }); _openOverlays().forEach(function(k){ var el=document.getElementById(k)||document.querySelector('.'+k); if(el)el.style.display='none'; }); try{ FairyTalk.close(); FairyTalk.show=function(){}; if(ZSPIRIT)ZSPIRIT.talk=function(){}; }catch(e){} if(game.scene.isActive('Building'))game.scene.stop('Building'); game.scene.wake('World'); game.scene.resume('World'); return _openOverlays(); })()""" % WS); g.wait(9000)
    fr = g.js("""(()=>{ var ws=%s, ps=ws.playerState, ids=(ws.wd.sites||[]).filter(s=>/^volcano/.test(s.id)).map(s=>s.id); var N=ZQMAP.next(ws); return {ids:ids, next:N&&N.t, follow:!!ws.cameras.main._follow, carved:Object.keys(ws.wd._volcCarvedIds||{}), dbg:{modal:typeof _anyModalOpen==='function'&&_anyModalOpen(), dlg:ZDLG.open, risen:ZFR146.ids(ps), calm:ZFR146.calm(ws), busy:ZFR146._busy, have:ws.wd._volcIds, ov:_openOverlays(), paused:ws.sys.isPaused(), active:ws.sys.isActive(), so:!!ws.siteObjs, seen:ps._forgeSeen, lock:ws._zfrLock}}; })()""" % WS)
    check('One forge per realm: the Ember Forge rises after the Gildenmark bosses and an island (round 150), alone, and is next on the path (%s)' % fr, fr['ids'] == ['volcano_n'] and 'Ember Forge' in (fr['next'] or '') and fr['follow'] and fr['carved'] == ['volcano_n'], fr)
    hl = g.js("""(()=>{ var ps=%s.playerState; var all=Object.keys(ZECO.RELIC||ZECO.relics()).filter(id=>ITEMS[id]).slice(0,8); all.forEach(id=>ps.inventory.push(id)); var T=ZHOME2.shown(ps); return T.map(L=>L.length); })()""" % WS)
    check('Your artifacts stand on the hall tables by themselves, six to a table (%s)' % hl, hl[0] == 6 and hl[1] >= 2, hl)
    gv = g.js("""(()=>{ var ws=%s; updateInventoryModal(ws.playerState); toggleModal('inventory'); return 1; })()""" % WS); g.wait(2000)
    gv = g.js("(()=>{ var v=document.getElementById('zvs'); return {paint:ZVIT.PAINT, xp:!!(v&&v.querySelector('.zvs-xp')), ring:!!(v&&v.querySelector('.zv146-ring'))}; })()")
    check('The slim rune obelisk with the numbers in the ring, and an experience gauge beside it (%s)' % gv, gv['paint'] == 'rune_obelisk_s1' and gv['xp'] and gv['ring'], gv)
    g.js("(()=>{ try{ toggleModal('inventory'); }catch(e){} })()")
    tt = g.js("(()=>{ ZT146.load(); return 1; })()"); g.wait(3000)
    tt = g.js("(()=>({ok:ZT146.ok, boxes:ZT146.idx&&ZT146.idx.boxes.length, n:ZT146.idx&&ZT146.idx.n}))()")
    check('The moving title: the picked painting and its 20 frames of moving parts load (%s)' % tt, tt['ok'] and tt['boxes'] and tt['n'] == 20, tt)
    E = [x for x in g.errs if 'Failed to load resource' not in x and 'decode audio' not in x and 'test fault' not in x and 'frame fault' not in x]
    check('No game errors', not E, E[:3])
print('%d/%d passed' % (sum(res), len(res)))
