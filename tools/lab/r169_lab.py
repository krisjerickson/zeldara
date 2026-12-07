#!/usr/bin/env python3
"""Round 169 — the Lab tab "Round 169: every adventure site, bigger": all twenty realm sites on their bigger floors (round 163's Gildenmark five
and this round's other fifteen), every floor drawn from the game's own generator, plus everything still in progress and the cut-scene plan.
Reads tools/lab/r169_blobs.json and r169_sites.json. Writes lab/src/js/79n9-zl-lab-r169.js."""
import json, os, re
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(os.path.join(H, '..', '..'))
B = json.load(open(os.path.join(H, 'r169_blobs.json'))); S = json.load(open(os.path.join(H, 'r169_sites.json')))
RN = {1: 'Gildenmark', 2: 'Fernheim', 3: 'Cragland', 4: 'Cinderheim'}
SITES = [[s['id'], s['name'], RN[s['q']], s['type'], s['floors'], s['walk'], 'round 163' if s['q'] == 1 else 'round 169 (new)'] for s in S]
PROG = [  # what, state, next
 ['Bigger floors — the 20 realm sites', 'Done: Gildenmark\'s five (round 163) and the other fifteen (this round). Towers ≈ 2,400–2,600 walkable tiles a floor, dungeons ≈ 4,900–5,300, side sites 2,100–4,400 (the Sky Cloister\'s floating platforms ≈ 1,350).', 'Your review below'],
 ['Bigger floors — mage towers (16), castles (12), the four isles', 'Not started (each has its own generator, several without a set size)', 'Next, once you are happy with the twenty'],
 ['The new title screen', 'All 55 Gemini clips are on your PC (the last two, the goose and the crane, today). Not yet brought in: cutting the takes, a pick for each movement, then the title built from them.', 'Mine: the takes in the Lab for your picks, then the title'],
 ['The realm passes (Bram\'s bridge, Mira\'s lift and its ride, Dunn\'s iron bridge, Vela\'s pass)', 'Painted in rounds 134–142 and in the atlas, but never wired: the crossings still show only the rune-gates on each bank.', 'Mine: wire the painted crossings (next round, with shots for you)'],
 ['Structures on the passes', 'Fixed this round: no camp is set within about 9 tiles of a crossing (the one you saw moves elsewhere).', '—'],
 ['The harbour', 'The painted pier (round 167) and the harbour sites\' long docks (167–168) are in. The new harbour layout comes with the wider town (size B).', 'Mine: with the town at size B'],
 ['The town at size B · Hallvard, the Planning Board, the Town Ledger', 'Paintings in (round 167). Not built.', 'Mine, after this review'],
 ['The World Tree rising · Dunn\'s longboat · the sea', 'Not built (the rising frames and the longboat are painted).', 'Mine, after the town'],
 ['The end over Mirror Lake', 'Fixed this round: the World-Tree glow under the water is about a third as bright and washed with the lake\'s blue; it no longer stops dead at a hard edge; Asgard\'s sunken spires sit lower, paler and half see-through. The aurora in the water is gone (your note — it was most of the big green glow).', 'Your look'],
 ['"Next tip" on the loading screens', 'Done this round: a "Next tip ›" button on every loading screen.', '—'],
 ['The thin white lines (your two shots)', 'Not yet found for certain. Likely: the lake\'s lapping foam drawn round the pier\'s walk cells, which since round 167 are water under the painted pier. Your second shot (a realm border) suggests the same kind of line along the border\'s edge.', 'Mine: next — tell me where else you see them'],
 ['The hero tinted at realm borders', 'The realm\'s colour grade is a camera filter, so it tints everything, the hero too.', 'Mine: keep the hero out of the grade (a second camera for the hero)'],
 ['Round 168 maps', 'Waiting for your ✓ and notes.', 'You']]
VIDEO = [  # step, detail
 ['What we have', 'tools/video/clips.py already does it: the painted story panel → an image-to-video request to Gemini Omni Flash → sprites/video_incoming/<id>.mp4. 22 clips are written (src/js/07zvc-video-clips.js); 1 has been made. The title used the newer gemini-omni-1.2-flash; the cut-scenes would use it too.'],
 ['The test: one whole cut-scene', 'The opening (the Quiet, the storm, the basket in Mirror Lake, the twins): its painted panels, one clip per panel, 4–8 s each, cut together with cross-fades, the music and the narration lines as subtitles — about 45–60 s in all.'],
 ['Cost (estimate)', 'At 720p about $0.10 a second (the price clips.py assumes; to confirm on Google\'s page — not financial advice): 8 panels × 6 s ≈ $5 a take; two takes of each ≈ $10.'],
 ['How you run it', 'One PowerShell line like the title\'s (your key stays in the window); I write the eight requests and the stitch script, and put the result in the Lab beside the still panels.'],
 ['What decides "good"', 'Faces and clothes stay the same panel to panel; no warping hands; the motion is slow and calm; it matches the painted style. Shown side by side with the stills so you can judge.']]
D = dict(B=B, SITES=SITES, PROG=PROG, VIDEO=VIDEO)
src = open(os.path.join(H, 'r168_lab.py')).read()
i = src.index('(function(){ if(typeof LAB_TABS'); j = src.index('  var r168=function')
helpers = src[i:j].replace('R168', 'R169').replace("'r168-'+k", "'r169-'+k")
js = helpers + r"""  var r169=function(){ var h='', S=R169;
    h+=box('<h3>⭐ Every adventure site, bigger — all twenty realm sites</h3>'+p('Each floor drawn from the game\'s own generator (the layout is the same each time you go in). Green dot: the way in · red: the way down or out · cyan: the floor\'s puzzle pieces · gold: the site\'s key · violet: a secret · gold boxes: rooms · pale green: calm spots. Click any map to zoom.')+tbl(['Site','Realm','Kind','Floors','Walkable tiles a floor','Made bigger'],S.SITES.map(function(r){ return ['<b>'+esc(r[1])+'</b>',esc(r[2]),esc(r[3]),r[4],r[5].join(' · '),esc(r[6])]; }))+'<div class="w4-a">'+tag('r169-sites')+note('r169-sites','Your notes on the twenty…')+'</div>','#ffb070');
    S.SITES.forEach(function(r){ h+=box('<h3>'+esc(r[1])+' <span style="font-weight:400;color:#9aa0b4">· '+esc(r[2])+' · '+esc(r[3])+' · '+r[4]+' floor'+(r[4]>1?'s':'')+'</span></h3>'+img(B[r[0]],r[1])+'<div class="w4-a">'+tag('r169-'+r[0])+note('r169-'+r[0])+'</div>','#c8b8ff'); });
    h+=box('<h3>⭐ Everything still in progress</h3>'+tbl(['What','Where it stands','Next'],S.PROG.map(function(r){ return ['<b>'+esc(r[0])+'</b>',esc(r[1]),esc(r[2])]; }))+'<div class="w4-a">'+tag('r169-progress')+note('r169-progress')+'</div>','#9fe8a0');
    h+=box('<h3>⭐ A whole cut-scene with the Gemini video API — the plan</h3>'+tbl(['','Plan'],S.VIDEO.map(function(r){ return ['<b>'+esc(r[0])+'</b>',esc(r[1])]; }))+'<div class="w4-a">'+tag('r169-video')+note('r169-video','Go ahead with the opening? Another scene?')+'</div>','#ffb070');
    return h; };
  LAB_TABS.push({ id:'r169', name:'Round 169: every adventure site, bigger — and what is in progress',
    blurb:'<b>This round.</b> All twenty realm sites on their bigger floors, every floor mapped (click to zoom); everything still in progress; the plan for a whole cut-scene made with the Gemini video API. ⭐ boxes want your ✓.',
    designs:[{id:'r169',name:'Round 169'}], render:function(){ return r169(); } });
})();
"""
out = '// 79n9-zl-lab-r169.js — round 169 (made by tools/lab/r169_lab.py — edit there). Picks: r169-<id>.\nvar R169=' + json.dumps(D, ensure_ascii=False, separators=(',', ':')) + ';\n' + js
open(os.path.join(R, 'lab', 'src', 'js', '79n9-zl-lab-r169.js'), 'w', encoding='utf-8').write(out); print('ok', len(out) // 1024, 'KB')
