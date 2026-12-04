"""Round 154 — fire C is the hall's fire, the Keeper grows each floor, the library's candelabras beside the great book, the title's rune glow and
volcano burst, the looks held off (and doing nothing on Phaser 3), the paintings asked.   python3 tests/test_round154.py  (ZELDARA_ENGINE=4 for v4)"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import game
ok_all = []
def check(name, cond, info=''):
    ok_all.append(bool(cond)); print(('PASS ' if cond else 'FAIL ') + name + ('  ' + str(info) if info else ''))
with game(painted=True, w=1280, h=720) as g:
    g.wait(4000)
    r = g.js("({opt:ZFIRE153.opt, k0:ZK153.k(0), k4:ZK153.k(4), k9:ZK153.k(9)})")
    check('fire C is the hall\'s fire; the Keeper grows each floor (health, hit, size to 1.35, at most two more guards)', r['opt'] == 'C' and r['k0']['hp'] == 1.6 and abs(r['k4']['hp'] - 2.6) < 1e-9 and r['k9']['sc'] == 1.35 and r['k9']['g'] == 2 and r['k4']['atk'] > 1.39, r)
    r = g.js("(()=>{ var L=INTERIOR_LAYOUTS.library.props.filter(function(p){ return p[5]&&p[5].pid==='if_lib_candles'; }).map(function(p){ return [p[1],p[2]]; }); return L; })()")
    check('the library\'s candelabras stand beside the lectern (5,3) and (8,3), off the rug', r == [[5, 3], [8, 3]], r)
    r = g.js("""(async()=>{ ZT153.load(); for(var i=0;i<40;i++){ if(ZT153.idx&&ZT146.img&&ZT153.glowI&&ZT153.glowJ)break; ZT146.load&&ZT146.load(); var c0=document.createElement('canvas'); c0.width=64; c0.height=40; try{ ZT153.more(c0.getContext('2d'),0,0,0.04,1); }catch(e){} await new Promise(r=>setTimeout(r,300)); }
      var c=document.createElement('canvas'); c.width=640; c.height=400; var x=c.getContext('2d'), err=null; try{ ZT153.draw(x,640,400,7.3); }catch(e){ err=String(e); }
      var d=x.getImageData(0,0,640,400).data, n=0; for(var i=0;i<d.length;i+=4)if(d[i+3])n++; return {glow:!!ZT153.glowI, mouth:ZT153.glowJ&&ZT153.glowJ.mouth, err:err, drawn:n>100000}; })()""")
    check('the title: the rune glow loads, the volcano\'s mouth is known, a frame mid-burst draws', r['glow'] and r['mouth'] == [311, 37] and not r['err'] and r['drawn'], r)
    r = g.js("({on:ZLOOK.on, v4:ZLOOK.v4(), g:ZLOOK.v4()?'v4':ZLOOK.grade(game.scene.getScene('World').cameras.main)})")
    check('round 155: the looks are on (Kris ✓) and do nothing on Phaser 3', r['on'] is True and (r['v4'] or r['g'] is None), r)
    check('the paintings asked for (2 sheets: the title without its animals, the great hall)', g.js("ZSCN.SHEETS.filter(function(s){ return s.wave===154; }).length") == 2)
    check('no page errors', not g.errs, g.errs[:3])
print('%d/%d' % (sum(ok_all), len(ok_all)))
