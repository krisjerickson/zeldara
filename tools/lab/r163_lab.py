#!/usr/bin/env python3
"""Round 163 — the Lab: its own tab ("Round 163"): your round-162 notes done (the hare's ear, four takes of every movement, the Returning Player
button, the logo's hover glow, the watchman's lantern), the paintings and the title clips in, the harbour growing by stage, the harbour sites'
docks and longboats, and the bigger Gildenmark sites (maps and snapshots) with the first sequence puzzle, the drawbridge winches.
Reads tools/lab/r163_blobs.json. Writes lab/src/js/79n9-zf-lab-r163.js.      python3 tools/lab/r163_lab.py"""
import json, os
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(os.path.join(H, '..', '..'))
B = json.load(open(os.path.join(H, 'r163_blobs.json')))
FIX = [['clips ?: "current hare sprite has 1 ear cut off"', 'The title\'s painted hare had the tip of an ear cut by its frame (round 155\'s strips cut every frame to one box). The hare\'s start picture is now made straight from its round-160 painting, both ears whole, and all of the hare\'s clips are asked again from it. The title also rests on the clips\' own first frame now (not the cut strip), and a clip may be taller than its old frame, so nothing is cut again.'],
       ['clips ?: "make sure we make 4 videos for each of their movements, and then we can iterate between them, in an unsequenced manner"', 'Four takes of every movement: the first as before, three more each told a little differently (the other side, up at a passing bird, a quick glance at a sound, both paws behind the ears, one slow wink…). 52 clips in all; 13 are in, 43 to make. The title picks a take at random each time, never the same one twice in a row, at a random pause (hare every 4–8 s, fox 3–6.5 s, owl 2.5–5.5 s).'],
       ['title ?: "returning player disappeared, needs to go back in"', 'It shows whenever there is a saved game — the round-162 recording was made in a fresh browser with no save, so it had only New Player. Recorded again with a save: both buttons, on the blank painted button (in now), the words the same size; the Returning Player button is the longer painting and stretches a little more where the words need it.'],
       ['title ?: "when you hover over the logo, it should slightly glow teal blue"', 'Over the logo, its halo eases up to a teal blue (about half a second), with a second wider teal glow, and eases back when you move away.'],
       ['watch ?: "the night watchman is supposed to also carry a lantern for more light"', 'Corr carries an iron lantern in his hand (the market\'s iron lantern, small), swinging a little as he walks, still at his stops. His light is stronger: the glow 150 px across (was 120), the pool at his feet 5 tiles (was 4), the night cut more round him.'],
       ['Your ✓: districts, the Green, the village, the fixes', 'Kept as they are.']]
HARB = [['1', 'The first pier, the fishing hut, one rune-fisher (faering).'],
        ['2', 'The long pier and boathouse; the shipwright\'s slipway with the keel on its blocks; two faerings.'],
        ['3', 'The slipway\'s ship has its ribs; Zola\'s karve "the Wing", Zoldor\'s karve "the Stride" and Quill\'s knarr moored; mooring posts along the boards.'],
        ['4', 'The ship planked; the sail loft and the harbour crane (where the shore has room); the karves, the knarr and two faerings.'],
        ['5', 'After the end: the World-Tree longship (its soul gems glowing), the twins\' two dragonships, the karves, the knarr, a faering; the slipway\'s finished ship dressed for its launch; festival flags on the pier.']]
SITES = [['Silverwood (the realm\'s tower)', '48 × 42 → 64 × 56', '1,300–1,600 → 2,560–2,630', 'The hall now has a building\'s outline: a T on floor 1 (a wing down the middle), an H on floor 2 (two wings), a T on floor 3; pillared galleries along the wings. Floor 2: the drawbridge and its three rope winches.'],
         ['The Sunken Courtyard (the realm\'s dungeon)', '74 × 56 → 98 × 74', '≈2,900 → 5,080–5,270', 'The great buried hollow, bigger; three mine galleries (timbered tunnels to chambers in the rock); a terrace of second ground along one side on the first two floors.'],
         ['The Leafbound Library', '50 × 42 → 66 × 56', '→ 2,610', 'The reading hall as an H: two wings with their stack-rooms.'],
         ['The Pale Keep', '48 × 39 → 63 × 51', '→ 2,570', 'The eight courtyards bigger (19 × 15, were 14 × 11); the meadow back through the flagstones.'],
         ['The Toadstool Deep', '62 × 48 → 90 × 68', '→ 4,400', 'The glowing cave, bigger; two mine galleries to the fairies\' chambers.']]
BRIDGE = ('<b>The drawbridge winches — the first of round 151\'s sequence puzzles.</b> On Silverwood\'s middle floor the stair down stands behind a raised drawbridge. '
          'Three rope winches stand round the floor, each with its notches (I, II, III) above it. Turned in the order of their notches, each pays out its rope and the bridge creaks lower; '
          'the last brings it down with a thud (the screen shakes a little) and the stair opens. A winch out of order lets every rope run out again: start from the one with one notch. '
          'Painted pieces from round 151 (the winch, the bridge up and down). Not yet: your table\'s "a wrong step wakes 1 / 2 / 2" (the ropes running out is the cost for now), and 2 / 3 / 4 / 4 winches by difficulty (3 at every difficulty for now) — both next round with the other three puzzles.')
GEM = ('<b>The title clips:</b> the 13 round-162 clips are in and cut into the title (the fox\'s tail and the owl\'s wings keep their whole swing — a clip\'s frame may now be wider and taller than the painting\'s; the bird keeps just its one strong wingbeat as a loop, played at a beat about every 1.3 s). '
       'The 43 new takes are ready to ask (the hare\'s from its whole-eared picture). <b>Cost:</b> 43 × 4 s × about $0.07 a second ≈ $12 (third-party price, to confirm; not financial advice).')
KEPT = [['The other three sequence puzzles: plank walkways, the mirror hall, the rune grid with its tapestry hint (all painted, r151)', 'r164'],
        ['The wrong step waking 1 / 2 / 2; 2 / 3 / 4 / 4 winches by difficulty', 'r164'],
        ['The brazier slits, the Lampwight and the shades into the new floors', 'r164'],
        ['Fernheim\'s, Cragland\'s and Cinderheim\'s sites made bigger', 'a realm a round from r164'],
        ['The end: the rising (three panels painted r146 + Dunn\'s gift, in), the isle in the lake, the hand-off at the pier; then the boat as a water mount and the open sea', 'r164–r165'],
        ['The twins\' karve visiting the harbour islands; Quill\'s knarr sailing between them', 'r165'],
        ['The frames batch (heroes, ~$36); familiars\' light; sun- and moon-position shadows', 'r164–r165'],
        ['Picked puzzles, trials, drama; the layer decisions; interiors and the Hall of Deeds lighting; Phaser 4 follow-ups', 'r164–r166']]
CMD = [['Push round 163', '<code>cd C:\\Claude\\games\\Zeldara-v4</code> then <code>git push origin main</code>'],
       ['The 43 new title clips (~$12)', '<code>.\\tools\\title\\title_gemini.ps1</code> — the 13 made already are skipped; paste your Gemini key when it asks; then tell Claude "the title clips are in"'],
       ['No paintings this round', 'Everything used this round was painted already.'],
       ['The benchmark (still owed)', 'Ctrl+F5 on the game, then <code>?bench=1</code>; paste the result']]
D = dict(B=B, FIX=FIX, HARB=HARB, SITES=SITES, BRIDGE=BRIDGE, GEM=GEM, KEPT=KEPT, CMD=CMD)
js = r"""(function(){ if(typeof LAB_TABS==='undefined'||typeof R163==='undefined')return;
  var esc=function(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'); }, P=function(k){ return LabApp.picks[k]||{}; };
  var tag=function(k){ var v=P(k).verdict; return '<span class="wl-seg" data-k="'+k+'">'+[['pick','✓'],['maybe','?'],['cut','✗']].map(function(b){ return '<button class="vbtn wl-sg'+(v===b[0]?' on '+b[0]:'')+'" data-v="'+b[0]+'">'+b[1]+'</button>'; }).join('')+'</span>'; };
  var note=function(k,ph){ return '<input class="tl-n wl-n" data-k="'+k+'" value="'+esc(P(k).notes||'')+'" placeholder="'+(ph||'Note…')+'">'; };
  var B=R163.B, p=function(t){ return '<p class="w4-p">'+t+'</p>'; }, box=function(inner,bc){ return '<div class="w4-c" style="border-color:'+(bc||'#c8b8ff')+'">'+inner+'</div>'; };
  var tbl=function(head,rows){ return '<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:12px;margin:6px 0">'+(head?'<tr style="color:#9aa0b4;text-align:left">'+head.map(function(h){ return '<th style="padding:3px 6px">'+h+'</th>'; }).join('')+'</tr>':'')+rows.map(function(r){ return '<tr style="border-top:1px solid #2a2f3a">'+r.map(function(c){ return '<td style="padding:4px 6px;vertical-align:top">'+c+'</td>'; }).join('')+'</tr>'; }).join('')+'</table></div>'; };
  var img=function(b,alt){ return b?'<img loading="lazy" src="/_blob/'+b+'" alt="'+esc(alt||'')+'" style="width:100%;border-radius:8px;border:1px solid #333;display:block;margin:6px 0">':''; };
  var vid=function(b){ return b?'<video src="/_blob/'+b+'" autoplay loop muted playsinline controls style="width:100%;border-radius:8px;display:block;margin:6px 0"></video>':''; };
  var ab=function(k,t,d,ph){ return box('<h3>'+t+'</h3>'+d+'<div class="w4-a">'+tag(k)+note(k,ph)+'</div>','#ffb070'); };
  var r163=function(){ var h='';
    h+=box('<h3>⭐ Round 163 — your notes on round 162, done</h3>'+tbl(['Your note','Done'],R163.FIX.map(function(r){ return ['<b>'+esc(r[0])+'</b>',r[1]]; }))+'<div class="w4-a">'+tag('r163-fixes')+note('r163-fixes')+'</div>','#9fe8a0');
    if(B.title)h+=box('<h3>The title now (game speed): the creatures as video clips, both buttons, the logo glowing teal when the pointer is over it (from 10 s)</h3>'+vid(B.title)+'<div class="w4-a">'+tag('r163-title')+note('r163-title')+'</div>','#9fe8a0');
    h+=box('<h3>⭐ The title clips — four takes of every movement</h3>'+p(R163.GEM)+img(B.keys,'The start pictures')+'<div class="w4-a">'+tag('r163-clips')+note('r163-clips')+'</div>','#ffb070');
    if(B.watch)h+=box('<h3>Watchman Corr with his lantern (game speed, game zoom)</h3>'+vid(B.watch)+'<div class="w4-a">'+tag('r163-watch')+note('r163-watch')+'</div>','#9fe8a0');
    h+=ab('r163-harbour','⭐ The harbour grows with the village — built (your picks, round 161)',p('The boats and the shipyard you picked, painted in round 162, now in the village by stage:')+tbl(['Stage','What is there'],R163.HARB.map(function(r){ return ['<b>'+r[0]+'</b>',esc(r[1])]; }))+img(B.harb3,'Stage 3')+img(B.harb5,'Stage 5')+p('The bay is small, so the bigger ships that do not fit beside the pier ride at anchor out in the lake. The harbour crane needs a shore spot with water on two sides; the village\'s shore has none yet, so it waits for the harbour islands\' docks (r165).'));
    h+=ab('r163-hsites','⭐ The harbour sites: a dock and the realm\'s longboat at each',p('At each of the sixteen harbours where the boat leaves for an island: a short jetty at first; the longer dock with its boathouse once that island (or its castle) is won; the stone landing with its lanterns once the realm\'s tower and dungeon guardians are beaten. Beside it the realm\'s own longboat: Gildenmark green (the Grovesoul), Fernheim sea-blue (the Tidesoul), Cragland amber (the Stonesoul), Cinderheim red (the Embersoul), each with its rune on the sail. Every harbour has its dock (laid over the harbour\'s own boards, so it joins the harbour house); 15 of the 16 have open water beside it for the longboat.')+img(B.hsite,'A harbour site'));
    h+=ab('r163-sites','⭐ The adventure sites — the Gildenmark\'s five, bigger (round 151\'s design)',p('Every floor about 1.32 × as wide and tall — about 1.75 × the ground. Measured from the game\'s own generator:')+tbl(['Site','Floor size','Walkable tiles','What is new'],R163.SITES.map(function(r){ return ['<b>'+esc(r[0])+'</b>',esc(r[1]),esc(r[2]),esc(r[3])]; }))+(B.maps||[]).map(function(b){ return img(b,'Map'); }).join('')+p('Maps: walls dark, ground light; ▲ the way in, ▼ the stairs, ◆ treasure, R/K/C the puzzle pieces, the hatched bands traps, the green rings calm places.')+(B.shots||[]).map(function(b){ return img(b,'In the game'); }).join(''),'Bigger enough? Shapes right?');
    h+=ab('r163-bridge','⭐ The drawbridge winches (Silverwood, floor 2)',p(R163.BRIDGE)+img(B.bridge,'The drawbridge'));
    h+=box('<h3>Kept for the next rounds — nothing dropped</h3>'+tbl(['What','When'],R163.KEPT.map(function(r){ return ['<b>'+esc(r[0])+'</b>',esc(r[1])]; })),'#9aa0b4');
    h+=box('<h3>⭐ For you to run</h3>'+tbl(['','how'],R163.CMD.map(function(r){ return ['<b>'+esc(r[0])+'</b>',r[1]]; })),'#ffb070');
    return h; };
  LAB_TABS.push({ id:'r163', name:'Round 163: bigger sites, the harbour built, the title clips',
    blurb:'<b>This round.</b> Your round-162 notes (the hare\'s ear, four takes per movement, the buttons, the logo\'s hover glow, the watchman\'s lantern), the paintings and the first title clips in, the harbour growing by stage with the ships you picked, a dock and longboat at every harbour site, and the Gildenmark\'s five sites made bigger with building shapes and the drawbridge winches.',
    designs:[{id:'r163',name:'Round 163'}], render:function(){ return r163(); } });
})();
"""
out = '// 79n9-zf-lab-r163.js — round 163 (made by tools/lab/r163_lab.py — edit there). Picks: r163-<id>.\nvar R163=' + json.dumps(D, ensure_ascii=False, separators=(',', ':')) + ';\n' + js
open(os.path.join(R, 'lab', 'src', 'js', '79n9-zf-lab-r163.js'), 'w', encoding='utf-8').write(out); print('ok', len(out) // 1024, 'KB')
