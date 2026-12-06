#!/usr/bin/env python3
"""Round 164 — the Lab: its own tab ("Round 164"): your round-163 notes, the village plan picks (the deep dive is its own Lab page), every
adventure site counted by realm, every site's proposal in one go (layouts, sizes, puzzles), four ways to need four sites before the next
realm (with the bosses' words), the title birds, the Gemini limit. Reads tools/lab/r164_blobs.json. Writes lab/src/js/79n9-zg-lab-r164.js."""
import json, os
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(os.path.join(H, '..', '..'))
B = json.load(open(os.path.join(H, 'r164_blobs.json')))
VLAB = 'https://claude.ai/artifact/YMmdqfbwPtX7HECLs7iaoi'
FIX = [['harbour ?: "the actual docks need to grow … ships should only be docked where there is space on the dock … still have a place for the notch"', 'Finger jetties now grow off the long pier: 2 at stage 3, 4 at stage 4, 6 at stage 5, four boards each, never within six tiles of the pier\'s end (the notch stays clear). Every ship lies alongside a jetty or the pier; a ship with no berth is simply not there (no more anchoring out in the lake).'],
       ['hsites ?: "the boat should look like it\'s attached or at least right next to the dock … longer docks"', 'The longboat moors in the nearest open water beside the dock (1–3 tiles, was 2–4 beyond its end), and the docks are drawn 30 % bigger (longer boards).'],
       ['watch ?: "the light seems to light him up instead of backlighting him"', 'Each lamp\'s glow now sits at its lamp\'s own depth, so whoever walks in front of a lit doorway is drawn over the glow (backlit) instead of under it. Corr\'s own lantern glow sits just in front of him.'],
       ['watch ?: "the lanterns added to the village shops are way too big … some should be a mirror image to not block the door"', 'Door lanterns are about two thirds the size (0.38, were 0.6), set a little further from the door, and turned to face away from it.'],
       ['clips ?: "a different bird … like a goose … migratory birds that fly in a v shape … in scandinavia … propose 2 different types"', 'Two proposals below (the greylag goose and the common crane); both are on the paint list so you can see them painted before picking; then their clips.'],
       ['title ?: "we still need to moving things in here"', 'Your 30 new clips are cut in (39 in all): the hare and the fox have all four takes of every movement, the owl two of its turn and tilt so far. To keep the title light, the strips are stored at half size (the title draws them about that big) and each animal loads a random six takes per visit — a full-size set decoded to about 780 MB of memory and could crash a tab.'],
       ['Your ask: "add a windmill to the town, as we have one in the title screen"', 'The windmill stood in the plan only from stage 2; it is there from the start now (the plan\'s mills 1, 1, 2, 2, 3).']]
GEM = ('<b>The Gemini error.</b> The model allows 40 clips a day on your Tier 1 key; 30 went through, then the limit stopped the rest ("retry in 8 h 28 min"). Nothing was lost and nothing was charged for the refused ones. '
       '<b>To go on:</b> run <code>.\\tools\\title\\title_gemini.ps1</code> again tomorrow (any time after the 8½ hours): it skips what is made and asks only for the 13 left — the owl\'s 8 and the bird\'s 3. '
       'Or raise the tier at ai.dev/rate-limit (Google bills by use; not financial advice). I have taken the bird\'s takes out of the list for now, since you want a goose or a crane instead — so 10 are left (the owl\'s), within one day\'s limit.')
BIRDS = [['r164-bird_goose', 'Greylag goose', 'The goose of the north: grey-brown with pale grey forewings, an orange bill. Flocks cross Scandinavia in spring and autumn in long, honking V\'s, low over lakes — the most familiar V in the Nordic sky. Reads clearly at the title\'s small size.', 1],
         ['r164-bird_crane', 'Common crane', 'Tall, slate-grey, a long neck with a black-and-white face and a red crown, legs trailing. Cranes gather in thousands at Swedish lakes (Hornborgasjön) each spring and fly in great V\'s with their trumpeting call — more stately and storybook. A little harder to read at small size.', 0],
         ['r164-bird_both', 'Both', 'Geese low over the lake, a crane V high and far away, now and then.', 0]]
COUNT = [['Realm tower (the craftsman)', '1', '1', '1', '1', '3–4 floors'], ['Realm dungeon', '1', '1', '1', '1', '3–4 floors'], ['Side sites (relics, armour)', '3', '3', '3', '3', '1–2 floors'],
         ['Mage towers (spells)', '4', '4', '4', '4', '2–3 floors'], ['Castle isles, by harbour (skills)', '3', '3', '3', '3', '2–3 floors'], ['Familiar isle, by harbour (adventure + guardian)', '1', '1', '1', '1', '2–3 floors'],
         ['<b>Adventure sites</b>', '<b>13</b>', '<b>13</b>', '<b>13</b>', '<b>13</b>', '<b>52 in all</b>'], ['Camps, skyports, harbours (not sites)', '1 + 1 + 4', '1 + 1 + 4', '1 + 1 + 4', '1 + 1 + 4', ''], ['Also: the Ember Cave, the forges, Muspelheim, Asgard', '', '', '', '', 'their own rules']]
ARCH = [['A · Wings and long halls', 'Buildings of two to four wings (each a hall with rooms off it) joined by long galleries; courtyards between the wings open to the sky. Like the great castles of the top-down adventure classics, where each wing is a chapter.'],
        ['B · Galleries and raised walkways', 'A great hall with a gallery round it a level up: you see the floor below, drop down, climb stairs back; bridges cross the hall. The raised walk is its own route with its own fights.'],
        ['C · Keep and courtyards', 'A ring of courtyards round a keep, curtain walls and gatehouses, the way in through one gate and shortcuts back through others (loops that open as you go, as in the best souls-like castles).'],
        ['D · Tower round a shaft', 'Each floor a ring of rooms round an open shaft; bridges across it; on the top floor the shaft is the arena.'],
        ['E · Ant-hill warren', 'Many chambers of different sizes joined by winding tunnels, two or three hub caverns where tunnels meet, dead ends that hide treasure — the cave as a living nest.'],
        ['F · Hill in the cave', 'A great mound or terrace in the middle of the cave, ramps and ledges up it, a view over the rest; foes above and below.'],
        ['G · Chasm and bridges', 'Islands of rock over a void, rope bridges and drawbridges between them; the way is always visible but not always open.'],
        ['H · Flooded halls', 'Water channels through halls, plank walkways that rise and fall, sluices that change the water\'s level.']]
PZ = [['Drawbridge winches (r163, built)', 'Winches in order lower a bridge (2/3/4/4 by difficulty; a wrong one wakes 1/2/2).'], ['Plank walkways (r151 painted)', 'Each lever lowers the next plank and raises an earlier one — a sequence to cross water.'],
      ['Mirror hall (r151 painted)', 'A sun-font, 3–5 turning mirrors, a light door at the end.'], ['Rune grid (r151 painted)', '3×3 or 4×4 turning runes matched to a tapestry hint elsewhere on the floor.'],
      ['Brazier slits (r160 painted)', 'Light the right braziers so their light through wall slits makes the pattern; douse wrong ones with water.'], ['Light thieves (r160 painted)', 'The Lampwight and the shades steal your light; find your way by the braziers.'],
      ['Kept from r147', 'Wake, verses, in order, pick one, plates and blocks, traps with a switch, secret walls, the site key.']]
SITES = [
 [1, 'Silverwood Palace', 'realm tower', 'A', '3', 'Wings: the birch hall, the moth gallery and the throne wing; drawbridge winches; brazier slits on the top floor'],
 [1, 'The Sunken Courtyard', 'realm dungeon', 'E', '3', 'A buried warren of courtyard chambers round two fountain hubs; plank walkways over the old pools; the dancers'],
 [1, 'The Leafbound Library', 'side', 'B', '1', 'The reading hall with a gallery of stacks above; the rune grid matched to a tapestry'],
 [1, 'The Pale Keep', 'side', 'C', '1', 'Eight courtyards, winch gates, a loop back to the gate'],
 [1, 'The Toadstool Deep', 'side', 'F', '1', 'A great cap-hill in the middle, ramps of shelf fungus; singing caps in order'],
 [2, 'Rimehall', 'realm tower', 'B', '3', 'Nave with a frozen gallery; mirror hall of ice; the bells'],
 [2, 'The Ringmere', 'realm dungeon', 'H', '3', 'Halls round a drowned ring; sluices and plank walkways; the water level the puzzle'],
 [2, 'Moonglass Spire', 'side', 'D', '1', 'A glass tower round a moonlit shaft; mirrors carry moonlight'],
 [2, 'Glimmerdeep', 'side', 'E', '1', 'A warren of crystal chambers; tune the crystals in order'],
 [2, 'Root Hollow', 'side', 'F', '1', 'A root-mound in a cave; bind the gnawed roots; light thieves'],
 [3, 'The Starlit Observatory', 'realm tower', 'D', '4', 'A tower round its telescope shaft; star lenses (mirror hall) and the rune grid of constellations'],
 [3, 'Bonedeep', 'realm dungeon', 'G', '4', 'Rock islands over the pit, drawbridges and rope bridges; the bones'],
 [3, 'The Sky Cloister', 'side', 'A', '2', 'Two cloister wings joined by a long bridge-gallery in the wind'],
 [3, 'The Dusk Hall', 'side', 'C', '2', 'Terraced courts down a valley, waterfalls, a loop back up'],
 [3, 'The Hundred Pillars', 'side', 'B', '2', 'A forest of pillars with a walkway on their tops'],
 [4, 'The Dawn Sanctum', 'realm tower', 'A', '4', 'Three wings round a sun court; the mirror hall of dawn; brazier slits'],
 [4, 'The Molten Isles', 'realm dungeon', 'G', '4', 'Islands in lava, drawbridges and stepping stones; vents'],
 [4, 'The Still Hall', 'side', 'H', '2', 'Halls of still black water, walkways, reflections that show the way'],
 [4, 'Tumblestone', 'side', 'F', '2', 'A hill of boulders in a crater; push them into place'],
 [4, 'The Winding Deep', 'side', 'G', '2', 'A chasm descending in a spiral of ledges and bridges'],
 [0, 'The 16 mage towers (4 a realm)', 'unique', 'D', '2–3', 'Each a tower round a shaft in its element; one puzzle each from the set above, matched to its spell (e.g. the Rime Spire: ice mirrors; the Hearthfire: braziers)'],
 [0, 'The 12 castle isles (3 a realm)', 'unique', 'C', '2–3', 'A keep and courtyards on a rock in the sea, a dock and longboat outside; winch gates, the castle\'s skill'],
 [0, 'The 4 familiar isles', 'unique', 'E/F', '2–3', 'A cave warren under the island rising to a hill at its heart where the guardian waits']]
SIZE = ('<b>Size:</b> you said another 50 % is fine. Targets: towers about 3,900 walkable tiles a floor (r163: 2,600), dungeons about 7,500 (r163: 5,100), side and unique sites the same as their kind; every site, one floor or four, gets its archetype — none left in the old format. '
        '<b>Order:</b> on your ✓, a realm a round for the realm and side sites (Gildenmark again first, to the new archetypes), then the mage towers, then the isles.')
GATE = [['r164-gate_key', '1 · The Builder\'s Key (your idea)', 'The realm tower (where the craftsman is held) is shut by a lock. Its key is carried by the boss of one of the realm\'s other sites — a different one each realm, never the same kind. To find which, you must beat sites: each defeated boss you ask gives a clue (or a lie). Four sites at least: the key-holder is always the fourth site you would naturally reach.',
         ['The Pale Keep\'s warden, falling: "You came for the Tower Key? Hah. the Toadstool Deep\'s guardian wears it — and that one has never fallen. Never will. Your builder rots in that tower."',
          'The Library\'s guardian: "The key… is with the one who sleeps beneath the toadstools. No hand has woken him and lived. Turn back."',
          'The Toadstool Deep\'s guardian, at last: "Impossible… The key… take it, then. The tower is yours."']],
        ['r164-gate_sigils', '2 · Four sigil stones', 'The tower\'s door has four empty sockets. Every boss in the realm (the dungeon, the three side sites, the mage towers, the isles) drops one sigil stone; any four open the door, but one socket is shaped like a wave and only an island\'s stone fits it — so one of the four must come from across the sea.',
         ['At the door, three stones in: "Three sockets glow. The fourth is cut like a wave. Only something from the sea will fit."',
          'A side boss, falling: "Take the stone, then. But the wave-stone lies past the harbour — and the sea keeps what it takes."']],
        ['r164-gate_chain', '3 · The guardians\' chain', 'A chain of four: each boss holds the map to the next site\'s hidden lair, and the last link is the familiar isle\'s guardian, who holds the tower key. A fixed order, a story told along the way.',
         ['The dungeon\'s boss: "You\'ll never find the next lair. Only I knew the way… and I\'ll take it to the grave." (The map falls from its hand.)',
          'The isle\'s guardian: "So the chain ends with me. The key was always here, across the water."']],
        ['r164-gate_lanterns', '4 · Four spirit lanterns', 'Every adventure site frees one villager spirit. Four lanterns stand at the tower\'s gate; each freed spirit goes to light one. The fourth lantern is the sea lantern: it lights only for a spirit freed on an island. No key to find — the tower opens when the four lanterns burn.',
         ['A spirit, freed: "I\'ll go to the tower gate and light a lantern for you. Three more, and the door will know you."',
          'At the gate, three lit: "The sea lantern is still dark. A spirit from the islands must light it."']]]
GATE_REC = ('<i>The bosses\' own names go into these lines when they are written; the sites here are the Gildenmark\'s.</i> <b>My pick:</b> 2 (four sigil stones) with 1\'s boasting bosses: four sites of your choosing keeps freedom, the wave socket makes an island required, and a boss that does not hold what you want can still taunt you that the one who does "can never be defeated". '
            'It needs only a small painting set (the door with 4 sockets, 5 stones) and the words.')
VIL = [['r164-v_layout', 'The six quarters round the Green'], ['r164-v_growth', 'The growth by stage and season'], ['r164-v_balance', 'The balance of activities'], ['r164-v_landmarks', 'The windmill, the clock tower, the Relic Hall'],
       ['r164-v_roads', 'The roads, dirt to grand paving'], ['r164-v_night', 'The lights by quarter'], ['r164-v_festivals', 'Festivals and seasonal dressing'], ['r164-v_rich', 'The wealthy town by stage 5']]
PAINT = [['sc_vb164_clock', 'The clock tower, by day and lit'], ['sc_vb164_relic', 'Zola and Zoldor\'s Relic Hall'], ['sc_rm164_relic', 'The Relic Hall\'s room'], ['sc_vt164_gravel / cobble / setts', 'Three road textures'], ['sc_tl164_goose / crane', 'The two birds, wings up and down']]
KEPT = [['The plank walkways, the mirror hall, the rune grid; the wrong step waking 1/2/2', 'with the sites, on your ✓ of the proposals'], ['Every site to its archetype, +50 %', 'a realm a round from r165'],
        ['Realm gating', 'r165, on your pick'], ['The village re-laid by quarter; roads by stage; festivals', 'r165–r166, on your picks'], ['The end: rising, isle, hand-off; the water mount; the open sea', 'r165–r166'],
        ['Frames batch; familiars\' light; sun- and moon-position shadows; Phaser 4 follow-ups', 'later rounds']]
CMD = [['Push round 164', '<code>cd C:\\Claude\\games\\Zeldara-v4</code> then <code>git push origin main</code>'], ['The paintings', '<code>.\\tools\\sprites\\paint.ps1 -List r164</code> (8 sheets, 11 pictures)'],
       ['The last 10 title clips (tomorrow, after the daily limit)', '<code>.\\tools\\title\\title_gemini.ps1</code>'], ['The benchmark (still owed)', 'Ctrl+F5 on the game, then <code>?bench=1</code>']]
D = dict(B=B, VLAB=VLAB, FIX=FIX, GEM=GEM, BIRDS=BIRDS, COUNT=COUNT, ARCH=ARCH, PZ=PZ, SITES=SITES, SIZE=SIZE, GATE=GATE, GATE_REC=GATE_REC, VIL=VIL, PAINT=PAINT, KEPT=KEPT, CMD=CMD)
js = r"""(function(){ if(typeof LAB_TABS==='undefined'||typeof R164==='undefined')return;
  var esc=function(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'); }, P=function(k){ return LabApp.picks[k]||{}; };
  var tag=function(k){ var v=P(k).verdict; return '<span class="wl-seg" data-k="'+k+'">'+[['pick','✓'],['maybe','?'],['cut','✗']].map(function(b){ return '<button class="vbtn wl-sg'+(v===b[0]?' on '+b[0]:'')+'" data-v="'+b[0]+'">'+b[1]+'</button>'; }).join('')+'</span>'; };
  var note=function(k,ph){ return '<input class="tl-n wl-n" data-k="'+k+'" value="'+esc(P(k).notes||'')+'" placeholder="'+(ph||'Note…')+'">'; };
  var B=R164.B, p=function(t){ return '<p class="w4-p">'+t+'</p>'; }, box=function(inner,bc){ return '<div class="w4-c" style="border-color:'+(bc||'#c8b8ff')+'">'+inner+'</div>'; };
  var tbl=function(head,rows){ return '<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:12px;margin:6px 0">'+(head?'<tr style="color:#9aa0b4;text-align:left">'+head.map(function(h){ return '<th style="padding:3px 6px">'+h+'</th>'; }).join('')+'</tr>':'')+rows.map(function(r){ return '<tr style="border-top:1px solid #2a2f3a">'+r.map(function(c){ return '<td style="padding:4px 6px;vertical-align:top">'+c+'</td>'; }).join('')+'</tr>'; }).join('')+'</table></div>'; };
  var img=function(b,alt){ return b?'<img loading="lazy" src="/_blob/'+b+'" alt="'+esc(alt||'')+'" style="width:100%;border-radius:8px;border:1px solid #333;display:block;margin:6px 0">':''; };
  var row=function(k,t,d,rec){ return '<div style="margin:8px 0;padding:8px 10px;border:1px solid '+(rec?'#9fe8a0':'#2a2f3a')+';border-radius:8px"><b>'+t+(rec?' <span style="color:#9fe8a0;font-weight:400">(recommended)</span>':'')+'</b><p class="w4-p" style="margin:4px 0;font-size:12px">'+d+'</p><div class="w4-a">'+tag(k)+note(k)+'</div></div>'; };
  var r164=function(){ var h='';
    h+=box('<h3>⭐ Round 164 — your notes on round 163, done</h3>'+tbl(['Your note','Done'],R164.FIX.map(function(r){ return ['<b>'+esc(r[0])+'</b>',r[1]]; }))+(B.harb?img(B.harb,'The harbour at stage 5, with its jetties'):'')+(B.hsite?img(B.hsite,'A harbour site'):'')+'<div class="w4-a">'+tag('r164-fixes')+note('r164-fixes')+'</div>','#9fe8a0');
    h+=box('<h3>⭐ The village plan — the deep dive is its own Lab page</h3>'+p('Kris: "a full deep dive proposal of how the town should be reconfigured, laid out, how it grows … have as a separate lab". It is here: <a href="'+R164.VLAB+'" target="_blank" rel="noopener" style="color:#8fd8ff">Runeheim, replanned (the Village Lab)</a> — the town plan with a stage slider and a night switch, the six quarters, the balance, the three new landmarks, the roads, the lights and the festivals. Pick each part here:')+R164.VIL.map(function(v){ return '<div style="margin:6px 0"><b>'+esc(v[1])+'</b><div class="w4-a">'+tag(v[0])+note(v[0])+'</div></div>'; }).join(''),'#ffb070');
    h+=box('<h3>How many adventure sites each realm has</h3>'+tbl(['Kind','Gildenmark','Fernheim','Cragland','Cinderheim','Floors'],R164.COUNT),'#9aa0b4');
    h+=box('<h3>⭐ Every adventure site, proposed in one go</h3>'+p('Kris: "make proposals for all of the adventure sites in one go for me to consider holistically, including all of the puzzle mechanics … study different building and cave or dungeon layouts from similar games". Eight layouts, from the great top-down adventure dungeons (wings as chapters, raised blocks and galleries), souls-like castles (loops and shortcuts that open back to the start), ant-nest caves and isometric games with true height (ledges, ramps, a hill you climb) — never their characters or art, only the shape of the space:')
      +tbl(['Layout','What it is'],R164.ARCH.map(function(r){ return ['<b>'+esc(r[0])+'</b>',esc(r[1])]; }))+p('<b>The puzzles they use:</b>')+tbl(null,R164.PZ.map(function(r){ return ['<b>'+esc(r[0])+'</b>',esc(r[1])]; }))
      +tbl(['Realm','Site','Kind','Layout','Floors','The design'],R164.SITES.map(function(r){ return [r[0]?['','Gildenmark','Fernheim','Cragland','Cinderheim'][r[0]]:'all',esc(r[1]),esc(r[2]),r[3],r[4],esc(r[5])]; }))+p(R164.SIZE)+(B.sites?img(B.sites,'The layouts'):'')+'<div class="w4-a">'+tag('r164-sites')+note('r164-sites','Which to change?')+'</div>','#ffb070');
    h+=box('<h3>⭐ Four sites before the next realm — four ways</h3>'+p('Kris: "at-least 4 adventure sites before you progress on to the next realm … a key that unlocks the tower … the boss when defeated says something about how the boss that protects whichever place has the key can never be defeated … something on the island required, too. Come up with 4 different ways".')
      +R164.GATE.map(function(g){ return '<div style="margin:8px 0;padding:8px 10px;border:1px solid #2a2f3a;border-radius:8px"><b>'+esc(g[1])+'</b><p class="w4-p" style="font-size:12px">'+esc(g[2])+'</p><p class="w4-p" style="font-size:12px"><i>The words:</i></p><ul style="font-size:12px;margin:0 0 6px 18px">'+g[3].map(function(w){ return '<li>'+esc(w)+'</li>'; }).join('')+'</ul><div class="w4-a">'+tag(g[0])+note(g[0])+'</div></div>'; }).join('')+p(R164.GATE_REC),'#ffb070');
    h+=box('<h3>⭐ The title\'s birds — a V of the north</h3>'+R164.BIRDS.map(function(r){ return row(r[0],esc(r[1]),esc(r[2]),r[3]); }).join(''),'#ffb070');
    h+=box('<h3>The Gemini clips — the daily limit</h3>'+p(R164.GEM)+(B.title?'<video src="/_blob/'+B.title+'" autoplay loop muted playsinline controls style="width:100%;border-radius:8px"></video>':''),'#9aa0b4');
    h+=box('<h3>Paintings asked (paint list r164)</h3>'+tbl(['Sheet','What'],R164.PAINT.map(function(r){ return ['<code>'+esc(r[0])+'</code>',esc(r[1])]; })),'#9aa0b4');
    h+=box('<h3>Kept for the next rounds — nothing dropped</h3>'+tbl(['What','When'],R164.KEPT.map(function(r){ return ['<b>'+esc(r[0])+'</b>',esc(r[1])]; })),'#9aa0b4');
    h+=box('<h3>⭐ For you to run</h3>'+tbl(['','how'],R164.CMD.map(function(r){ return ['<b>'+esc(r[0])+'</b>',r[1]]; })),'#ffb070');
    return h; };
  LAB_TABS.push({ id:'r164', name:'Round 164: the village plan, every site, four sites per realm',
    blurb:'<b>This round.</b> Your round-163 notes (the docks grow, ships only at berths, the lanterns smaller, backlighting, the windmill), the village deep dive (its own Lab page) to pick from, every adventure site proposed at once with its counts, four ways to need four sites before the next realm, and the title\'s birds.',
    designs:[{id:'r164',name:'Round 164'}], render:function(){ return r164(); } });
})();
"""
out = '// 79n9-zg-lab-r164.js — round 164 (made by tools/lab/r164_lab.py — edit there). Picks: r164-<id>.\nvar R164=' + json.dumps(D, ensure_ascii=False, separators=(',', ':')) + ';\n' + js
open(os.path.join(R, 'lab', 'src', 'js', '79n9-zg-lab-r164.js'), 'w', encoding='utf-8').write(out); print('ok', len(out) // 1024, 'KB')
