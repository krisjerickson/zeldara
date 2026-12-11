#!/usr/bin/env python3
"""Round 174 — the Lab tab "Round 174": the opening as Flow and as the Gemini API side by side (the API version ready to make), the title with its
kept takes, the Flow sets (one folder, one prompt), the hero/boss videos' progress and the next steps, your picture notes built or asked again,
the town (before / after), and the honest pending list. Writes lab/src/js/79n9-zr-lab-r174.js."""
import json, os
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(os.path.join(H, '..', '..'))
B = {"flow_shot01": "452be9c3a88257ea08d810a938e9c2f3", "game_opening_p1": "4cf1b5b7fe9effac57bd73726b6c7ecd", "title": "c00fc18cf3530fb466f89c8e3ff3e772",
     "title_animals": "b0107637fc11ec3a124ec372c635f5c4", "hero_box": "4da700032000febe298d44401fc89117", "crypt": "6a950830e1aa46b8d072483aabd69071",
     "crypt_tanks": "357c97a95baa89efaaf2204a41fb617d", "old_s3_all": "e24b9bd3b8a7458038bc7d717f31d85f", "old_s3_market": "9b33bbc2da9257a43324a2c010561ec9",
     "town_s3_all": "240fbc303c95e554bfb47c3430c75e90", "town_s3_market": "cc4b2471226c8d9be4eaeac83cf7b429", "town_s3_west": "284ca51c77090ff3379e89a298250b8c",
     "town_s5_market": "532417219558c97d70a72184189dd7d4", "town_s5_west": "efd28f46c2860963c0731dc5a3d92bb1", "flow_starts": "5adc005747bf4105c5d50af0c275aea9",
     "api_r171": "e608574f0d56c52c86a72023266be9c6"}
X = os.path.join(H, 'r174_extra.json')
if os.path.isfile(X): B.update(json.load(open(X)))
COMPARE = [
 ['The plan both follow', 'The opening as planned for Flow (round 141): 10 shots — the souls rising up the World Tree, the gate shutting, the empty cradles, the edge of the light, the storm, the basket, the babes\' eyes, raised with the goats, the runestone, the choice — about 55 s. The ten paintings are below.'],
 ['The Flow version', 'Made in Flow so far: shot 1 (the souls rising). The game\'s opening part 1 (in the game now, made from six of the same paintings in one go) is shown too.'],
 ['The Gemini API version', 'tools/video/omni_flow.ps1 sends each of the ten shots — the same painting, the same words, the same length — to Gemini Omni Flash, with one guard added (a hand-painted cartoon from first frame to last; nobody new; no children but the twins). Each clip lands beside the Flow one (<shot>/api.mp4); the ten are cut to their planned lengths and joined: 01_opening_both_api.mp4. Checked with -Dry: 10 shots, about 57 s of video, roughly $4.00–5.70 at 720p (an estimate; Google bills the real length — not financial advice).'],
 ['How they meet', 'When you have run it, tell me: both go here side by side, shot by shot (and the whole cut), so you can pick per shot or per scene. If you make more of the Flow shots, drop each into its shot folder and the Flow version is joined the same way.']]
SETS = [
 ['Were the 34 folders ready?', 'Partly. video_requests\\<NN>_<scene>_<who>_pK (90 folders, made for Kling in round 97) already had up to six pictures and one prompt naming each (@image1…) — but with the 4 November paintings (before the round 138–141 repaints), the old names Zeldara and Zeldor, and the words from before the shots were rewritten.'],
 ['Updated', 'video_requests\\sets\\ — 93 folders, all 34 cut-scenes, written from the current plan: image1.jpg … image6.jpg (the current paintings, in order; the parts balanced, e.g. 10 shots → 5 + 5), one PROMPT.txt in the Locked Shot List form that made the good Bram video (the rules, then SHOT 1 — @image1 … with each mini-scene: its picture, its actions in order, its camera, its end frame, its length), and the SAVE AS name. Every prompt names Zola and Zoldor, keeps it a hand-painted cartoon, and says the twins are the only children. README.txt has the four steps. Made by tools/video/flow_sets.py (run it again after any repaint). The old folders are left as they were (they hold your Kling downloads).'],
 ['Runa\'s third arm', 'The choice (opening shot 11): its words now say both her hands are on the pack and her staff leans on the runestone behind her; painted again with redo174.txt. After that, python tools/video/flow_sets.py --scene opening refreshes the opening\'s sets.']]
FRAMES = [
 ['Where it stands', 'The pilot (round 155–156): 10 Gemini clips — the hero and the heroine (idle, walk), the clover slime, the cliff harpy, the cinder hounds — cut into loops and compared with today\'s frames. The slime\'s re-run (magenta key) was asked in round 156. The batch (start pictures, a 4-at-a-time runner, the cutter, the game\'s loader) was planned for round 160 and has not been built — the sites, the town and the rebalance came first.'],
 ['What the batch gives', 'Smooth painted motion (8–16 frames a move instead of 2) for the characters you see most. Cost estimates (gemini-omni-1.2-flash ≈ $0.07/s at 720p, 4-s clips; not financial advice): the heroes ≈ 128 clips ≈ $36; the bosses (44, about 8 moves each) ≈ 350 clips ≈ $100; companions and familiars ≈ 60 clips ≈ $17. Time: 1–2 min a clip (estimate), 4 at a time.'],
 ['Proposed next steps', 'F1 (next round): build the batch — start pictures for every move of the two heroes, the runner (like omni_flow, with resume and a log), the cutter (frames_from_video for many), and the game\'s motion loader behind a switch, the hero first. F2: you run the heroes (~$36); I cut them in and show before/after. F3: the bosses, a realm at a time (~$25 a realm). F4: companions and familiars. Monsters stay on today\'s frames unless you want them after.']]
NOTES = [
 ['The crypt: tanks of blue light (your note)', 'Each guardian in its window now hangs in a tall tank of bright rune-blue light — lit from behind and below, the figure a dark silhouette in it, a sheen of glass, slow bubbles, a dark frame and a glowing base (below). The six plinths keep their spirits.'],
 ['The new-player box', 'The heroes\' pictures are cut to the hero (the empty space above them gone) and the cards are tighter: the whole box is 618 px tall, fits a 720-px screen without scrolling (below).'],
 ['The journal', 'The last line reads "- 42 more steps in your journey", in italic. Quarter 3 reads "one of Gildenmark\'s three additional sites holds it — a secret their guardians hold". The Dragon\'s line counts the twelve great quests. "☆ Make current" on the side quests: in my test the button did set a side quest current, so the likely cause on your screen is the corner pieces that float over the game (the cards, the forge banner, the little map) sitting over that right-hand column; the journal now lies above all of them while it is open. Tell me if it still will not take the click.'],
 ['Oswin and the sigil stones', 'On your first visit he now says: "When you feel at home with your blade and your kit, your true quests begin. Each realm\'s Tower is sealed, and only that realm\'s sigil stone opens it. No one will hand you one: the stone lies broken in four, and each quarter is won by the realm\'s other challenges. Find them, and the Tower is yours."'],
 ['The title (your note: "nothing we worked on previously was shown, and no animated animals")', 'Found: the living title (the glowing runes, the volcano\'s bursts, the fish, the animals playing their Gemini takes, the birds) was still switched off in the game — it only ever showed in the Lab\'s recordings, so my first recording showed the plain painting. It is on in the game now, and the recording above is of it. Only your 34 kept takes play (the 14 you left unticked are out). The birds crossing the sky are your geese (a V of five) and cranes (a line of three), in turn, wings beating — they join once their page has loaded.'],
 ['Asked again (r174.txt, 21 sheets)', 'The four realms\' sigil stones (each quarter holds a quarter of ONE big leaf / wave / mountain / flame); the sigil door with one great round socket; the World-Tree longship with a tree for its head and five glowing gems at its breast; two more sets of road pieces (earth, kerbed cobble — curves and 45° bends with no steps); nine road surfaces made to look three-dimensional (three cobble, three gravel, three setts); the harbour as ONE painting per stage (the long pier with the notch from the start, side jetties and boats added stage by stage); four larger houses of their own (townhouse, longhouse, merchant\'s, corner house).']]
TOWN = [
 ['Organic streets', 'Every street now wanders: the axes and lanes bow and sway along their length, and each ring\'s radius rises and falls round the town (two slow waves) — compare round 170\'s town and today\'s below. The windmills stand inside the wall (within 36 tiles; the wall\'s flat sides are at 40.6).'],
 ['Still to do (proposed)', 'T1 · Smooth streets: draw each street as a soft painted band over the ground (from the new road pieces once painted) instead of whole tiles, so a 45° street is a clean diagonal, not a staircase. T2 · The harbour from its single paintings (one per stage) once painted, the boats where they are now. T3 · The larger houses in place of the scaled-up small ones. T4 · The training grounds: the Masters\' Yard is there, west outside the wall (the rune circles, west picture), filling as castles are won — shall it move inside the wall, by the Craft Yards?']]
SITES = [
 ['The 20 realm sites (towers, dungeons, side sites)', 'Remade: each on the layout you picked in round 170, every floor with its interactions (round 171), at their bigger sizes (rounds 163 and 169).'],
 ['The 16 mage towers, 12 castles, 4 familiar isles', 'On the designs you picked in round 159, and since round 173 every floor 1.32× bigger. Not yet remade the way the twenty were: three layouts each for your picks (your notes from round 159, such as the abbey castle\'s wings joined through the turrets, go into them). Next.'],
 ['The forges, Muspelheim, Asgard\'s citadel, the Ember Cave, the trials', 'Their own designs (rounds 146–170); not part of the layout remake.']]
PEND = [
 ['The Flow / API comparison', 'Waiting on your run of omni_flow.ps1 (below).'],
 ['The opening\'s three panels and clips (round 173)', 'Waiting on redo173 (and then clips.ps1).'],
 ['B8 (the shield and the roll) with its lesson', 'Next round.'],
 ['The frames batch (heroes and bosses)', 'F1 above, on your ✓.'],
 ['Three layouts each for the 32 bigger sites', 'Not started.'],
 ['The 8-relic blessing; the World Tree rising, Dunn\'s longboat, the open sea; the thin white lines', 'Not started / needs a screenshot.']
]
D = dict(SITES=SITES, B=B, CMP=COMPARE, SETS=SETS, FR=FRAMES, NOTES=NOTES, TOWN=TOWN, PEND=PEND)
src = open(os.path.join(H, 'r168_lab.py')).read()
i = src.index('(function(){ if(typeof LAB_TABS'); j = src.index('  var r168=function')
helpers = src[i:j].replace('R168', 'R174').replace("'r168-'+k", "'r174-'+k")
js = helpers + r"""  var vid=function(b){ return b?'<video src="/_blob/'+b+'" autoplay loop muted playsinline controls style="width:100%;border-radius:8px;display:block;margin:6px 0"></video>':''; };
  var tb=function(L){ return tbl(['',''],L.map(function(r){ return ['<b>'+esc(r[0])+'</b>',esc(r[1])]; })); };
  var r174=function(){ var h='', S=R174, b=S.B;
    h+=box('<h3>⭐ The opening: Flow and the Gemini API, side by side</h3>'+tb(S.CMP)+
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:10px"><div><b>Flow — shot 1</b>'+vid(b.flow_shot01)+'</div><div><b>Gemini API — shot 1</b>'+(b.api_shot01?vid(b.api_shot01):'<p class="w4-p" style="color:#9aa0b4">waiting for your run</p>')+'</div></div>'+
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:10px"><div><b>The opening in the game now (part 1)</b>'+vid(b.game_opening_p1)+'</div><div><b>The whole API cut</b>'+(b.api_all?vid(b.api_all):'<p class="w4-p" style="color:#9aa0b4">waiting for your run</p>')+'</div></div>'+
      '<b>The ten shots\' first frames</b>'+img(b.flow_starts,'the ten shots')+'<div class="w4-a">'+tag('r174-cmp')+note('r174-cmp','Which way for the cut-scenes?')+'</div>','#ffd86b');
    h+=box('<h3>⭐ The title, with the animals\' takes you kept</h3>'+p('The living title, now on in the game: a minute as it plays (my recording, software-drawn, so a little slower than on your PC), then the hare, the fox and the owl close up — each resting, then playing one of your kept takes.')+vid(b.title)+vid(b.title_animals)+'<div class="w4-a">'+tag('r174-title')+note('r174-title','Anything to change?')+'</div>','#ffd86b');
    h+=box('<h3>The Flow folders: one folder, one prompt (your ask)</h3>'+tb(S.SETS)+'<div class="w4-a">'+tag('r174-sets')+note('r174-sets')+'</div>','#2a2f3a');
    h+=box('<h3>⭐ The hero and boss videos (the more-frames plan) — progress and next steps</h3>'+tb(S.FR)+'<div class="w4-a">'+tag('r174-frames')+note('r174-frames','F1 go? Heroes first, or heroes and bosses together?')+'</div>','#ffd86b');
    h+=box('<h3>Your notes on the pictures — built, or asked again</h3>'+tb(S.NOTES)+'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:10px">'+img(b.crypt_tanks,'the tanks')+img(b.crypt,'the crypt')+img(b.hero_box,'the new-player box')+'</div><div class="w4-a">'+tag('r174-notes')+note('r174-notes')+'</div>','#2a2f3a');
    h+=box('<h3>⭐ The town: before (round 170) and now</h3>'+tb(S.TOWN)+'<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><div><b>Round 170</b>'+img(b.old_s3_all)+img(b.old_s3_market)+'</div><div><b>Now</b>'+img(b.town_s3_all)+img(b.town_s3_market)+'</div></div>'+
      img(b.town_s5_all,'stage 5 now')+'<b>Stage 5 now: the market, the west (the windmills inside the wall; the Masters\' Yard outside it)</b><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">'+img(b.town_s5_market)+img(b.town_s5_west)+'</div>'+img(b.town_s3_west,'stage 3, west')+
      '<div class="w4-a">'+tag('r174-town')+note('r174-town','T1–T4: go? The yard inside the wall?')+'</div>','#ffd86b');
    h+=box('<h3>Are all the adventure sites remade? (your question)</h3>'+tb(S.SITES),'#2a2f3a');
    h+=box('<h3>Still pending — the honest list</h3>'+tb(S.PEND),'#c8b8ff');
    return h; };
  LAB_TABS.push({ id:'r174', name:'Round 174: Flow vs the Gemini API, the title\'s takes, the Flow sets, hero and boss videos, the town before and after',
    blurb:'<b>This round.</b> The opening side by side (the API version ready to make), the title with your kept takes, the cut-scene folders as one-prompt sets, where the hero and boss videos stand, your picture notes built or asked again, and the town before and after.',
    designs:[{id:'r174',name:'Round 174'}], render:function(){ return r174(); } });
})();
"""
out = '// 79n9-zr-lab-r174.js — round 174 (made by tools/lab/r174_lab.py — edit there). Picks: r174-<id>.\nvar R174=' + json.dumps(D, ensure_ascii=False, separators=(',', ':')) + ';\n' + js
open(os.path.join(R, 'lab', 'src', 'js', '79n9-zr-lab-r174.js'), 'w', encoding='utf-8').write(out); print('ok', len(out) // 1024, 'KB')
