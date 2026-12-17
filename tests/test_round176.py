#!/usr/bin/env python3
"""Round 176: the paintings of Dec 16–17 taken in (only the new families packed), the video scripts' answer reading fixed, and the paintings
wired where their place was decided: the sigil stones, the crypt's alcove statues, Dunn's World-Tree longship, Pia's meadow, the quarters'
signposts and the Heroes' Square monument."""
import sys, os, json, re, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import game
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
ok = 0; bad = 0
def check(name, cond, info=''):
    global ok, bad
    if cond: ok += 1; print('  ✓ ' + name)
    else: bad += 1; print('  ✗ ' + name + '  ' + str(info)[:300])

# ── the video scripts find the video where the API puts it (steps[].content[] of type "video") ──
probe = r'''
const fs=require('fs'); const src=fs.readFileSync(process.argv[1],'utf8'); const a=src.indexOf('function findVideo'), b=src.indexOf('function answerNote');
eval(src.slice(a,b)); const S={steps:[{type:'model_output',content:[{type:'text',text:'x'},{type:'video',data:'QUJD',mime_type:'video/mp4'}]}]};
const T={steps:[{type:'model_output',content:[{type:'text',text:'no'}]}]};
console.log(JSON.stringify([!!findVideo(S), findVideo(T)===null, !!findVideo({outputs:[{type:'video',uri:'u'}]})]));'''
for f in ('tools/anim/anim_run.mjs', 'tools/video/omni.mjs', 'tools/video/omni_flow.mjs'):
    try: out = json.loads(subprocess.check_output(['node', '-e', probe, os.path.join(R, f)], text=True).strip())
    except Exception as e: out = str(e)
    check('176: %s finds the video in steps[].content[] (the answer the title and frames scripts read), and none in a text-only answer' % f, out == [True, True, True], out)
an = open(os.path.join(R, 'tools/anim/anim_run.mjs'), encoding='utf-8').read()
check('176: a clip that comes back without a video keeps the answer (answer.json) and says what came back', 'answer.json' in an and 'answerNote(it)' in an)
it = open(os.path.join(R, 'tools/sprites/intake_scenery.py'), encoding='utf-8').read()
check('176: the scenery intake can list (--fams) and pack one family at a time (--fam), and keeps a texture a stopped run saved', "'--fams'" in it and "'--fam'" in it and '_tex0' in it)
# ── the pictures are in the index, and only new families were packed ──
idx = json.load(open(os.path.join(R, 'assets/scenery/index.json')))
need = ['sg4_1_whole', 'sg4_door', 'cr5_goblin_king', 'cr5_hall', 'bo4_worldtree', 'bo4_worldtree_lit', 'dk5_pier', 'pm5_tent', 'sp5_heart', 'mn5_center', 'sl5_barn', 'rg5_m_side_head', 's1g5_elven_library_2', 'vh4_longhouse', 'rd4a_straight']
check('176: the new paintings are in the scenery index (%d items, %d textures)' % (len(idx['items']), len(idx['tex'])), all(k in idx['items'] for k in need) and all(('vt4_%s_%d' % (a, n)) in idx['tex'] for a in ('gravel', 'cobble', 'setts') for n in (1, 2, 3)), [k for k in need if k not in idx['items']])
with game(new=False, painted=True, w=1280, h=720, save=json.dumps({"rescued": [1, 2, 3, 4], "unlockedSections": [1, 2, 3, 4], "town172": {"bl_statues": 1}, "gloryInvite": 1, "gloryShown": 1})) as g:
    g.wait(9000)
    r = g.js("""(()=>{ var ws=game.scene.getScene('World'), o={}; o.sig=Object.keys(ZA176.SIG0).length; o.alias=ZScn.META.items.sg_door===ZScn.META.items.sg4_door; o.mon=ZA176.monIn();
      o.L=ZA176.village(ws).map(function(D){ return D[0]; }); o.has=o.L.filter(function(k){ return !ZScn.META.items[k]; });
      var P=villagePlan(5); o.statue=(P.props||P.list||[]).filter?null:null; o.crypt=ZCRYPT.boss.toString().indexOf('cr5_')>=0; return o; })()""")
    check('176: the sigil stones and the door show the r174 paintings (22 pictures under the old names)', r['sig'] == 22 and r['alias'], r)
    check('176: Pia\'s meadow, the six signposts and the Heroes\' Square monument with its two statues (bloom) are placed, each picture in the index (%d)' % len(r['L']), len(r['L']) == 11 and not r['has'] and r['mon'], r)
    check('176: the crypt draws each guardian\'s painted alcove statue', r['crypt'], r)
    r = g.js("""(async()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState, K=ZCRYPT.order(ws), ids=['goblin_king','dark_warlock','swamp_witch','storm_mage','rock_dragon','iron_sentinel','lava_titan','shadow_lord'], N={};
      CHAR_ROSTER.forEach(function(r){ var k=r.id.replace(/^boss_/,''); if(ids.indexOf(k)>=0)N[k]=r.name; }); ps.bossSites={}; K.forEach(function(k,i){ if(k&&N[ids[i]])ps.bossSites[k]=N[ids[i]]; }); ps.cryptIn=1;
      try{ ZDLG._q=[]; }catch(e){} ZCRYPT.enter(ws); await new Promise(r=>setTimeout(r,5000)); var c=game.scene.getScene('CryptRoom'); return c&&c._al?c._al.map(function(o){ return o.statue?o.fig:'-'; }):'no crypt'; })()""")
    check('176: in the crypt, all eight windows hold their statue (%s)' % r, isinstance(r, list) and len([x for x in r if x.startswith('cr5_')]) == 8, r)
    check('176: no page errors', not g.errs, g.errs[:3])
print('\nround 176: %d passed, %d failed' % (ok, bad)); sys.exit(1 if bad else 0)
