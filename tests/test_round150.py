"""Round 150 — the map stamps, the gauges on a narrow screen, the title hold, when the forges rise and how strong they are, 2.5D floor
pieces, the feast fire take 7 (boxes, clean frames, cross-fade, the coals' glow, the orbs without a shadow, the start inside the hall), the
monsters' bodies (walk box and roll core), the painted puzzle pieces and the title layers (ready for their paintings).   python3 tests/test_round150.py"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import game
ok_all = []
def check(name, cond, info=''):
    ok_all.append(bool(cond)); print(('PASS ' if cond else 'FAIL ') + name + ('  ' + str(info) if info else ''))
with game(painted=True, w=1280, h=720) as g:
    g.wait(4000)
    r = g.js("""(()=>{ ZSTAMP.on=true; var ws=game.scene.getScene('World'), ps=ws.playerState; ps.stamps=[{k:'chest',x:10,y:10}]; var c=document.createElement('canvas'); c.width=200; c.height=200; var x=c.getContext('2d'), n=0, d0=x.drawImage.bind(x); x.drawImage=function(){ n++; return d0.apply(null,arguments); }; var t=0, f0=x.fillText.bind(x); x.fillText=function(){ t++; return f0.apply(null,arguments); };
      ZSTAMP.draw(x,{x:0,y:0,w:100,h:100},200,ws); return {pic:!!Z2.pic('stamp_chest'), img:n, txt:t}; })()""")
    g.wait(600)
    r2 = g.js("""(()=>{ var ws=game.scene.getScene('World'); var c=document.createElement('canvas'); c.width=200; c.height=200; var x=c.getContext('2d'), n=0, d0=x.drawImage.bind(x); x.drawImage=function(){ n++; return d0.apply(null,arguments); }; ZSTAMP.draw(x,{x:0,y:0,w:100,h:100},200,ws); return n; })()""")
    check('the map draws the painted stamp (the same picture as the bar)', r['pic'] and (r['img'] + r2) >= 1, [r, r2])
    check('the title\'s picture-alone hold is 1.0 s', g.js("ZTP149.HOLD") == 1.0)
    r = g.js("""(()=>{ var ps=game.scene.getScene('World').playerState, C0=ps.completedQuests.slice(), I0=(ps.completedIslands||[]).slice(), F0=ps.islFog; var out={};
      ps.completedQuests=['s1_tower','s1_dungeon']; ps.completedIslands=[]; ps.islFog={}; out.noIsle=ZFR146.risen(ps,'volcano_n');
      ps.completedIslands=[1]; out.isle=ZFR146.risen(ps,'volcano_n');
      ps.completedQuests=['s2_tower']; ps.completedIslands=[]; out.net=ZFR146.risen(ps,'volcano_n');
      ps.completedQuests=C0; ps.completedIslands=I0; ps.islFog=F0; out.K=ZFR146.K; return out; })()""")
    check('a forge rises with its tower, its dungeon and an island — or at the latest with the next realm\'s tower', r['noIsle'] is False and r['isle'] is True and r['net'] is True and r['K'][1:] == [0.7, 0.8, 0.9, 1], r)
    r = g.js("(()=>{ var E=Tome.entry('place','volcano_n'); return E&&E.lines?E.lines.filter(function(l){ return l[0]==='Rises'||l[0]==='Strength'; }).map(function(l){ return l[1]; }):null; })()")
    check('the Tome says when a forge rises and how strong it is', r and len(r) == 2 and 'islands' in r[0], r)
    check('2.5D for the floor pieces', g.js("ZPERSP.is('ir_mosaic_a')&&ZPERSP.is('tf_starmap')&&ZPERSP.is('rune_circle_x')&&!ZPERSP.is('tr_round_a')"))
    r = g.js("({K:ZMB.K,KY:ZMB.KY,B:ZMB.BOSS,core:ZMB.CORE,fn:typeof ZMB.rollStop})")
    check('the monsters\' walk box is a quarter bigger; a roll core exists', r['K'] == 0.95 and r['KY'] == 0.52 and r['fn'] == 'function', r)
    r = g.js("""(()=>{ var ws=game.scene.getScene('World'), m={x:500,y:500,def:{r:12},cont:{scaleY:1,visible:true,alpha:1,scene:1},hp:10}; var L0=ws.worldMonsters; ws.worldMonsters=[m];
      var b=ZMB.box(m), inCore=ZMB.rollStop(ws,b.x,b.y,[b.x-60,b.y]), edge=ZMB.rollStop(ws,b.x+b.rx*0.8,b.y,[b.x+60,b.y]), out=ZMB.rollStop(ws,b.x-60,b.y,[b.x-70,b.y]), leave=ZMB.rollStop(ws,b.x+2,b.y,[b.x+1,b.y]); ws.worldMonsters=L0; return {inCore:inCore,edge:edge,out:out,leave:leave}; })()""")
    check('a roll stops at a monster\'s core, slips past its edge, and is never trapped inside', r['inCore'] and not r['edge'] and not r['out'] and not r['leave'], r)
    check('the Tome: a roll does not pass through a body', g.js("(()=>{ var E=Tome.entry('item','sp_roll'); return !!(E&&E.lines&&E.lines.some(function(l){ return l[0]==='Through a crowd'; })); })()"))
    r = g.js("(()=>{ var t={kinds:['shade','bog','spikes','rubble','icicles','spark','spores','flame']}; return {fn:typeof ZPZ150.trapReady, req:typeof ZSCN!=='undefined'&&ZSCN.SHEETS.filter(function(s){ return s.wave===150; }).length, box:typeof ZTL150_BOX!=='undefined'&&!!ZTL150_BOX.hare, tl:typeof ZTL150.draw}; })()")
    check('the paintings asked for (46 sheets) and the game ready for them (puzzle pieces, title layers)', r['fn'] == 'function' and r['req'] == 46 and r['box'] and r['tl'] == 'function', r)
    # the feast hall
    g.js("(()=>{ var ws=game.scene.getScene('World'); ZFEAST.enter(ws,'World'); })()"); g.wait(5000)
    g.js("(()=>{ var fh=game.scene.getScene('FeastHall'); fh._bg(true); return 1; })()"); g.wait(3500)
    r = g.js("""(()=>{ var fh=game.scene.getScene('FeastHall'), L=fh._f147||[]; var o=L[0]; var src=o&&o.T[2]&&fh.textures.get(o.T[2].key).getSourceImage(); var blobs=-1;
      if(src){ var c=document.createElement('canvas'); c.width=src.width; c.height=src.height; var x=c.getContext('2d'); x.drawImage(src,0,0); var d=x.getImageData(0,0,c.width,c.height).data, w=c.width, h=c.height, lab=new Int32Array(w*h), n=0;
        for(var p=0;p<w*h;p++){ if(lab[p]||d[p*4+3]<24)continue; n++; var st=[p]; lab[p]=n; while(st.length){ var v=st.pop(), X=v%w, Y=(v-X)/w; for(var dy=-1;dy<=1;dy++)for(var dx=-1;dx<=1;dx++){ var a=X+dx, b=Y+dy; if(a<0||b<0||a>=w||b>=h)continue; var u=b*w+a; if(!lab[u]&&d[u*4+3]>=24){ lab[u]=n; st.push(u); } } } } blobs=n; }
      return {n:L.length, xf:!!(o&&o.nx), glow:(fh._f150g||[]).length, blobs:blobs, orb:fh._orbIm&&fh._orbIm.texture&&fh._orbIm.texture.key, by:fh.by/ZFEAST.H, tw:fh._twin?fh._twin.y/ZFEAST.H:null, B6:ZFIRE147.B[6]}; })()""")
    check('the feast fire: 14 flames with a cross-fade layer, the coals\' glow, frame 3\'s loose spark gone (one shape)', r['n'] == 14 and r['xf'] and r['glow'] == 4 and r['blobs'] == 1, r)
    check('the middle braziers measured again (smaller boxes on their bowls)', r['B6'] == [515, 518, 32, 40], r['B6'])
    check('Odin and Freya\'s orbs float without the cut-off shadow; you and Zola start inside the hall', str(r['orb']).endswith('n') and abs(r['by'] - 0.70) < 0.01 and r['tw'] is not None and r['tw'] < 0.75, r)
    g.wait(1500)
    r = g.js("(()=>{ var fh=game.scene.getScene('FeastHall'), S=fh._f146s; return S?{h:!!S._h150, k:S.keys[1]}:null; })()")
    check('the coals glimmer with the painted frames cut down to the hearth', r and r['h'] and str(r['k']).endswith('_h150'), r)
    check('no page errors', not g.errs, g.errs[:3])
print('%d/%d' % (sum(ok_all), len(ok_all)))
