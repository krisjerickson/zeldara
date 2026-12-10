#!/usr/bin/env python3
"""Round 173 — the Lab tab "Round 173": everything to look at (the opening's three bad panels and clips and what was changed; the harbours; the
crypt; the town through the seasons; every painting since round 162 that never had its own look), your round-172 picks built (the sky ports
out, the town's ring streets, the Glasswrights' Tale), the rest of round 173 built, and the honest pending list.
Writes lab/src/js/79n9-zq-lab-r173.js."""
import json, os
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(os.path.join(H, '..', '..'))
B = json.load(open(os.path.join(H, 'r173_blobs.json')))
S = json.load(open(os.path.join(H, 'r173_shots.json'))) if os.path.isfile(os.path.join(H, 'r173_shots.json')) else {}
B.update(S)
SEAS = ['Spring · Gildenmark (stage 2)', 'Summer · Fernheim (stage 3)', 'Autumn · Cragland (stage 4)', 'Winter · Cinderheim (stage 5)', 'Bloom · after the end (stage 5)']
LOOK = [
 ['harbour', '⚓ The harbours', 'The village harbour as it grows, the four realms\' harbour docks with their longboats, and the paintings they are built from.',
  [['town_s1_harbour', 'The village harbour, stage 2 (spring)'], ['town_s2_harbour', 'Stage 3 (summer): the jetties, the boathouse, the slipway'], ['town_s3_harbour', 'Stage 4 (autumn)'],
   ['town_s4_harbour', 'Stage 5 (winter): the lighthouse, the World-Tree longship'], ['town_s5_harbour', 'Stage 5 after the end'],
   ['dock_s1_harbor', 'Gildenmark\'s harbour dock'], ['dock_s2_harbor', 'Fernheim\'s harbour dock'], ['dock_s3_harbor', 'Cragland\'s harbour dock'], ['dock_s4_harbor', 'Cinderheim\'s harbour dock'],
   ['sc_hb166_pier', 'Painted: the pier pieces (steps, lengths, jetty, end)'], ['sc_hb166_isledock', 'Painted: the long island dock'], ['sc_dk167_docks', 'Painted: the long dock facing north and sideways'],
   ['sc_dk162_islands', 'Painted: the islands\' docks'], ['sc_sl162_slipway', 'Painted: the slipway and keel'], ['sc_bo162_ships', 'Painted: the ships'], ['sc_bo162_boats', 'Painted: the boats'],
   ['sc_wl162_longship', 'Painted: the World-Tree longship'], ['sc_wl166_worldtree', 'Painted: the World-Tree longship, the dragon prow']]],
 ['crypt', '🕯 The crypt', 'The crypt under the Hall of Deeds: each guardian you beat stands in its window as a pale-blue spirit (round 172), and the six plinths down the middle wait for the forge keepers, Surtharn and Solmyrk.',
  [['crypt_s3', 'The crypt, after the first realms'], ['crypt_s3_near', 'Closer: the windows and the plinths'], ['crypt_s5', 'The crypt late in the game'], ['crypt_s5_near', 'Late in the game, closer']]],
 ['seasons', '🌸 The town through the seasons (Hallvard\'s slates funded)', 'Each season the town is shown with every project on its slate funded (the slates add up: winter has spring\'s, summer\'s and autumn\'s too). Then the season pieces as painted.',
  [['town_s1_all', SEAS[0]], ['town_s1_market', SEAS[0] + ': Market Square'], ['town_s2_all', SEAS[1]], ['town_s2_market', SEAS[1] + ': Market Square'], ['town_s3_all', SEAS[2]], ['town_s3_market', SEAS[2] + ': Market Square'],
   ['town_s4_all', SEAS[3]], ['town_s4_market', SEAS[3] + ': Market Square'], ['town_s4_outer', SEAS[3] + ': the outer ring'], ['town_s5_all', SEAS[4]], ['town_s5_market', SEAS[4] + ': Market Square'], ['town_s5_outer', SEAS[4] + ': the outer ring'],
   ['sc_ss165_maypole', 'Painted: the Maypole (spring)'], ['sc_ss165_firewship', 'Painted: the Midsummer fire-ship'], ['sc_ss165_harvestarch', 'Painted: the Harvest Arch (autumn)'],
   ['sc_ss165_lanternarch', 'Painted: the lantern arch'], ['sc_ss165_yuletree', 'Painted: the Twins\' Yule Tree (winter)'], ['sc_fd167_fund', 'Painted: Hallvard, the Planning Board, the Ledger, the seal'],
   ['sc_vt164_gravel', 'Painted: gravel'], ['sc_vt164_cobble', 'Painted: cobbles'], ['sc_vt164_setts', 'Painted: setts'], ['sc_rd166_roads', 'Painted: six road pieces'],
   ['sc_vb164_clock', 'Painted: the clock tower'], ['sc_vb165_clock', 'Painted: the clock tower without hands'], ['sc_vb164_relic', 'Painted: the Relic Hall'], ['sc_rm164_relic', 'Painted: the Relic Hall\'s room']]],
 ['other', '🎨 Everything else painted since round 162', 'Painted and taken in, but never given its own look in the Lab.',
  [['sc_sg165_stones_1', 'The sigil stones, Gildenmark'], ['sc_sg165_stones_2', 'Fernheim'], ['sc_sg165_stones_3', 'Cragland'], ['sc_sg165_stones_4', 'Cinderheim'], ['sc_sg165_door', 'The sigil door'],
   ['sc_gl166_altar', 'The Glimmerhall\'s altar'], ['sc_gl166_cups_1', 'The soulglass cups 1'], ['sc_gl166_cups_2', 'Cups 2'], ['sc_gl166_cups_3', 'Cups 3'], ['sc_gl166_cups_4', 'Cups 4'],
   ['sc_ui166_help', 'The help button'], ['sc_bt162_buttons', 'The buttons'], ['sc_pn162_gift', 'The gift panel'], ['sc_tl164_goose', 'The greylag goose'], ['sc_tl164_crane', 'The common crane']]]]
OPEN = [['basket', 'The basket on the lake', 'The clip turned realistic (real-looking people), and the painting itself has two children on the pier.'],
        ['raised', 'Raised by the village', 'The painting has young-looking faces among the villagers, and the clip\'s words asked for "the youngest villagers" — my mistake.'],
        ['eyes', 'The glowing eyes, the runes', 'Two young-looking girls among the villagers watching.']]
BUILT = [
 ['The sky ports, out (your ✓ S4)', 'The four sky ports are gone from the world (the four places stay as scenery). The fliers go with them; a save that had one gets the horse. The Dragon now asks for the twelve great quests (each realm\'s boss dungeon, boss tower and isle). The Sovereign Bow: six island castles won (the crown still asks for all twelve). A skystone from each Cinderheim mage tower, first win. Vela\'s Sky Dock in the town is Vela\'s Lookout. Switch: ZSKY173.cut.'],
 ['The town: two more ring streets, a denser end (your note on the town)', 'Rings at 19, 26 (from stage 3), 32 and 39 (stage 5), so every band of buildings has a street on both sides; the four diagonal lanes run out to the outer ring at stage 5. Buildings by stage 14 · 20 · 29 · 38 · 50 (was 13 · 20 · 28 · 34 · 38).'],
 ['The Glasswrights\' Tale (your note on the gate)', 'The night the first forge rises, Sólveig sends word. At the Glimmerhall\'s door she tells it, six pages: the first glasswrights; the Heartglass (her lattice + Mira\'s tray + the forge\'s hearth); the gate that wants all four Heartglasses, the four forge keys and the Sovereign staff; the song etched on a pane, master to apprentice; "now it is passed to you". Then the five-panel cut-scene plays (once painted: r173.txt). It goes to the ? list; ask her again any time (Tab).'],
 ['The opening\'s three panels and clips, asked again', 'The three panels\' words now say the twins are the only children and every other person a grown adult, in the storybook cartoon style, never photographic. Every clip\'s words now say it stays a hand-painted cartoon from first frame to last (never realistic, no real-looking people, no new people, no children but the twins), and the negative words add photograph, live action, realistic people, children. The old clips are moved aside (sprites\\_replaced_redo\\video173).'],
 ['The mage towers, castles and familiar isles, bigger', 'All 32: every floor 1.32× as wide and tall (≈1.75× the ground; the largest capped at 104 tiles a side). The isles get side galleries, the castles a building outline per floor (T, H or L); the mage towers keep their shapes. Every floor builds and is joined as before (the Lightning Rod\'s first floors were already short of their goal — to fix with its layouts).'],
 ['The realm passes, wired', 'Each crossing, once its builder is free, shows the builder\'s painted work: Bram\'s bridge, Dunn\'s iron chain bridge, Vela\'s pass through the Ember Wall, Mira\'s lift — which you ride: step on and the cage carries you across.'],
 ['The hero out of the realm\'s colour grade', 'The hero (and his mount) is drawn with the inverse of the realm\'s grade, so the realm keeps its look and the hero keeps his own colours.'],
 ['Runa\'s realm card; camps → rune-posts → outposts; the Relic Hall\'s blessings', 'Your ✓ from round 171: Runa\'s card the first time you enter Fernheim, Cragland, Cinderheim (the four sigil quarters, the realm\'s part of the Lodestar); every cleared camp gets a rune-post, a realm with every camp cleared gets an Outpost waystone; 4 relics keep your gold in an open-world fall, 12 relics give the Last Stand once a floor.']]
PEND = [
 ['The opening\'s panels and clips', 'Waiting on the paint run (three panels), then my look, then the Gemini run (three clips). Commands below.'],
 ['The village pier', 'Since the town grew, the pier\'s finger jetties cross each other and the main pier, and the lake house sits on it (see the harbour pictures). Next round: lay the fingers along the pier\'s own line, one jetty piece each, and keep the lake house off it.'],
 ['B8 (the shield and the roll)', 'Your "yes, but we would need to teach this": next round I build it with its lesson — Corr shows it at the Training yard the first time you meet a marked blow, and the Tome\'s roll entry changes from "untouchable" to "untouchable, except a red-ringed blow".'],
 ['Three layouts for each of the 32 bigger sites', 'Now that they are bigger: three layouts each for your picks, as for the twenty.'],
 ['The 8-relic blessing', 'Waking at the floor\'s stairs: still to build.'],
 ['The World Tree rising, Dunn\'s longboat, the open sea', 'Not built.'],
 ['The thin white lines', 'A screenshot with the spot circled would settle it.'],
 ['The title\'s takes', 'Your 41 kept takes are in; the ones you left unticked are dropped from the pool.']]
D = dict(B=B, LOOK=LOOK, OPEN=OPEN, BUILT=BUILT, PEND=PEND)
src = open(os.path.join(H, 'r168_lab.py')).read()
i = src.index('(function(){ if(typeof LAB_TABS'); j = src.index('  var r168=function')
helpers = src[i:j].replace('R168', 'R173').replace("'r168-'+k", "'r173-'+k")
js = helpers + r"""  var r173=function(){ var h='', S=R173, bl=function(k){ return S.B[k]||''; };
    h+=box('<h3>⭐ For you to look at</h3>'+p('You: <i>"i want to make sure any new images i have a chance to review. i\'m expecting images for the updated harbors, i want to see what the new crypt looks like, i think i still need to see the images for all of the seasonal village upgrades and anything else that has been missed recently"</i>. Below: every one, in the game (screenshots of this build) and as painted. ✓ / ? / ✗ and a note on any picture.'),'#ffd86b');
    h+=box('<h3>The opening: what went wrong, and what changes</h3>'+p('You: one clip came back realistic, with real-looking people, and some had children other than Zola and Zoldor. Found: the basket clip went realistic, and the three paintings the clips start from already had other children in them (the basket\'s pier, the raised-by-the-village hearth, the runestones). So the paintings are painted again first, then the clips are made again from them.')+
      S.OPEN.map(function(o){ return '<div style="margin:10px 0"><b>'+esc(o[1])+'</b>'+p(esc(o[2]))+'<div style="display:grid;grid-template-columns:1fr 2fr;gap:8px">'+img(bl('old_panel_'+o[0]),'old panel')+img(bl('old_clip_'+o[0]),'old clip')+'</div></div>'; }).join('')+
      '<div class="w4-a">'+tag('r173-opening')+note('r173-opening','Anything else the new paintings should keep or change?')+'</div>','#ff9a9a');
    S.LOOK.forEach(function(G){ h+=box('<h3>'+esc(G[1])+'</h3>'+p(esc(G[2]))+'<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:10px">'+G[3].map(function(it){ var b=bl(it[0]); if(!b)return ''; return '<div style="background:#182030;border:1px solid #2a3458;border-radius:8px;padding:6px"><div style="font-size:12px;color:#cfd6ea;margin-bottom:4px">'+esc(it[1])+'</div>'+img(b,it[1])+'<div class="w4-a">'+tag('r173-i_'+it[0])+note('r173-i_'+it[0])+'</div></div>'; }).join('')+'</div>','#2a2f3a'); });
    h+=box('<h3>Built this round</h3>'+tbl(['What','How it works now'],S.BUILT.map(function(r){ return ['<b>'+esc(r[0])+'</b>',esc(r[1])]; }))+'<div class="w4-a">'+tag('r173-built')+note('r173-built')+'</div>','#9fe8a0');
    h+=box('<h3>Still pending — the honest list</h3>'+tbl(['What','Where it stands'],S.PEND.map(function(r){ return ['<b>'+esc(r[0])+'</b>',esc(r[1])]; })),'#c8b8ff');
    return h; };
  LAB_TABS.push({ id:'r173', name:'Round 173: everything to look at (harbours, crypt, seasons), the sky ports out, the Glasswrights\' Tale',
    blurb:'<b>This round.</b> Every picture you asked to see — the harbours, the crypt, the town through the seasons, the paintings since round 162 — and the opening\'s three panels and clips found and asked again. Your round-172 picks built: the sky ports out, two more ring streets, Sólveig\'s tale. And the rest of round 173.',
    designs:[{id:'r173',name:'Round 173'}], render:function(){ return r173(); } });
})();
"""
out = '// 79n9-zq-lab-r173.js — round 173 (made by tools/lab/r173_lab.py — edit there). Picks: r173-<id>.\nvar R173=' + json.dumps(D, ensure_ascii=False, separators=(',', ':')) + ';\n' + js
open(os.path.join(R, 'lab', 'src', 'js', '79n9-zq-lab-r173.js'), 'w', encoding='utf-8').write(out); print('ok', len(out) // 1024, 'KB')
