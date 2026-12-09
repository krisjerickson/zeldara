#!/usr/bin/env python3
"""Round 171b — the Lab tab "Round 171b". Kris (Dec 8): "before i select the strength damage and armor rebalances, i want to check on the other mechanic
i added of different types of health bars for bosses, including sutharn and solmyrk … separate bars for ranged attacks as well as for spells … balance it into
your proposals. i would also like solmyrk to only be able to take magic damage from godsbane spell, and at-least 5 hits from godsbane to take out his magic
health, increasing to 7 for his final form."
Reads r171b_bars.json (r171b_bars_measure.py), r171_bal_prof.json / r171_bal_ttk.json (round 171) and the round-171 numbers in r171_lab.py.
Writes lab/src/js/79n9-zo-lab-r171b.js. The round-171 tab's B/S boxes are superseded by this tab."""
import json, os
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(os.path.join(H, '..', '..'))
p171 = os.path.join(H, 'r171_lab.py'); ns = {'__file__': p171}; exec(open(p171).read().split("D = dict(")[0], ns)
BARS = json.load(open(os.path.join(H, 'r171b_bars.json')))
KN = {'ward': '✨ Ward (spells)', 'guard': '🏹 Guard (arrows)', 'plate': '🛡 Plate (sword, axe)'}
RN = {1: 'Gildenmark', 2: 'Fernheim', 3: 'Cragland', 4: 'Cinderheim / Muspelheim / Asgard'}
def when(at):
    a = float(at); return 'from the start of the form' if a >= 1 else 'at %d %% health' % round(a * 100)
ROWS = []
for r in BARS['rows']:
    if not r[4]: continue
    full = [b.split(':') for b in r[4].split()]; w = [x for x in r[5][1].split('+') if x]
    desc = '; '.join('%s, %d %% of the form\'s health, %s' % (KN[k], round(float(fa.split('@')[0]) * 100), when(fa.split('@')[1])) for k, fa in full)
    cut = [KN[k].split(' (')[0] for k, _ in full if k not in w]
    ROWS.append([r[1], str(r[3]), desc, ('cut on Wayfarer: ' + ', '.join(cut)) if cut else 'all play'])
NB = sum(len(r[4].split()) for r in BARS['rows'] if r[4]); NW = sum(len([x for x in r[5][1].split('+') if x]) for r in BARS['rows'] if r[4]); NH = sum(len([x for x in r[5][0].split('+') if x]) for r in BARS['rows'] if r[4])
NF = len([r for r in BARS['rows'] if r[4]]); NP = len(BARS['rows'])
HOW = ('Yes, it is built and in the game. Three bars: ✨ Ward, broken by spells (and familiars), 🏹 Guard, broken by arrows and bolts, '
       '🛡 Plate, broken by the sword and the axe (the crossbow\'s bolt counts as a blow on plate). Each bar is a share of its form\'s health and wakes at a set point (from the start, or at 60 %%, 50 %%, 30 %% …). '
       'While a bar is awake it takes every blow and his health takes nothing; the right tool hits the bar in full, the wrong tool does 15 %% to it ("Use arrows! (resisted)"). '
       'Broken, the bar flashes and his health takes blows again. %d bars on %d of the %d boss forms: none in Gildenmark, 4 forms in Fernheim, 6 in Cragland, 13 in Cinderheim, the forges, Muspelheim and Asgard.') % (NB, NF, NP)
FOUND = [
 ['The difficulty cut takes nine of them away', 'The boss plan plays 70 %% of each form\'s ranked list on Wayfarer (Hearthside half, Shieldbearer 85 %%), and bars sit near the end of the lists. On Wayfarer %d of the %d bars play (Hearthside %d). Surtharn loses both of his (the Ward of form 3 and the Plate of form 5: they play only on Ragnarök), so on Wayfarer he has none. Also cut: Grauldr\'s two Wards, Brokkrun\'s Guard and Ward, Surtvald\'s Plate and Guard, Malgorath\'s Guard.' % (NW, NB, NH)],
 ['The wrong tool still breaks a bar', 'The 15 % leak grows with your gear. Solmyrk\'s one bar (the Ward of his second form, 1,188) falls to 22 blows of the Sovereign axe (54 a blow from 361). So the bar does not ask for spells at all late in the game.'],
 ['On the warded bosses the spell bar punishes spells', 'Against Muspelheim\'s ward (the forge-masters, Surtharn, Solmyrk) everything but a Sovereign weapon does ×0.35. Your best spell with the Lodestar (Inferno, 190) does 54 to Solmyrk\'s Ward bar, 33 from far off: no more than the axe\'s leak. Sinda\'s Ward (her forge) and Surtharn\'s Ward have the same problem.'],
 ['Familiars count as spells on the Ward', 'Four familiars chew the Ward bar on their own, so you can break it without casting.'],
 ['Skills and Godsbane are the wrong tool on every bar', 'War stomp, whirlwind, shield bash and meteor, and Godsbane itself, count as "skill", which no bar lists, so they do 15 %.'],
 ['Solmyrk has one bar in his whole fight', 'Only his second form (the Ward). Godsbane is just a big blow: 484 a cast with the Sovereign axe in hand, ×3 in his last form (1,386, a third of that form), once every 20 s. Your other spells hurt him (×0.35).']]
BARP = [
 ['c_leak', 'C1 · No leak: the wrong tool does nothing to a bar (recommended)', 'On Wayfarer and up the wrong tool does 0 to a bar (the bar flashes its hint and the right slot on the action bar glows). Hearthside keeps 15 %. Then a bar truly asks for its tool.'],
 ['c_full', 'C2 · The right tool bites in full on its bar (recommended)', 'Muspelheim\'s ward (×0.35 for anything not Sovereign) and the Sovereign ×2 do not reach the bars: a bar is its own thing. Your Inferno does 157 to a Ward bar on Surtharn, not 55; the Sovereign axe does its plain 180 to a Plate, not 361.'],
 ['c_fam', 'C3 · Familiars do a quarter to a Ward', 'They still help (and they own the adds), but the Ward is broken by your casting.'],
 ['c_skill', 'C4 · Skills count', 'War stomp, whirlwind and shield bash count as blows on Plate; meteor counts as a spell on Ward. Godsbane has its own bar (Solmyrk\'s Light, below).'],
 ['c_all', 'C5 · Every bar plays from Wayfarer up (recommended)', 'Bars are no longer in the ranked list that the difficulty cuts: all %d play on Wayfarer, Shieldbearer and Ragnarök. Surtharn gets his two back. Hearthside plays one bar a form.' % NB],
 ['c_more', 'C6 · Bars in every late form, and a first lesson in Gildenmark', 'Gildenmark: the last form of Grubnash and Morvane gets one bar at 30 % health (Grubnash a Guard, "Use arrows!"; Morvane a Ward), so the idea is taught before Fernheim. Cragland on: every form has at least two different bars; Cinderheim, the forges and Surtharn: all three in each later form. A boss\'s first form (on the dungeon\'s last floor) stays plain; the arena forms carry the bars.'],
 ['c_order', 'C7 · Bars in order, with a short window', 'A woken bar that is not hit for 6 s heals 10 % of itself a second, so you switch tools when it wakes, not after you finish the health.'],
 ['c_size', 'C8 · Sizes stay (22–35 % of a form\'s health each)', 'They grow with the form. Today a late Guard (a quarter of a Cinderheim form, about 650) is 4–5 s of arrows; after B1–B2 about 7 s, and the form\'s own health about 30 s (estimates). With C1 you cannot skip them, so each late form becomes three or four tool changes.']]
GOD = [
 ['g_two', 'G1 · Two kinds of health: ❤ Health and ✦ Light (your ask)', 'Each of his forms has ❤ Health, hurt by blows, arrows, bolts and skills (the Sovereign weapons still ×2), and ✦ Light, his magic health, which only Godsbane touches. No other spell does anything to him at all ("the Black Sun drinks the spell", in grey). A form falls only when both are empty; with Health gone first he kneels, wreathed in light, and only Godsbane goes on.'],
 ['g_pips', 'G2 · Godsbane takes one pip a cast: 5 in each of his first two forms, 7 in the last (your ask)', 'Light is pips, not a number, so the count holds whatever you wear: five casts that land in the Golden Mask and the Cracked Mask, seven in the Storm. The last form\'s ×3 goes (the pips do its job). Each pip that breaks flashes the screen and staggers him 1 s.'],
 ['g_cd', 'G3 · The recharge sets the pace: 20 s', 'Godsbane recharges in 20 s, so the Light alone takes at least 1:20, 1:20 and 2:00: 4:40 for the fight with perfect aim. With his host, the bars and dodging, about 6–9 minutes (estimate). (If that is too long, 15 s in the throne room makes it 3:30 at least.)'],
 ['g_block', 'G4 · His host shields him from the beam', 'An Einherjar shield-maiden in the beam\'s line catches Godsbane on her shield: she falls, the pip is not taken, and the 20 s start again. Clear a lane before you cast.'],
 ['g_bars', 'G5 · His bars: arrows and blades, not spells', 'Golden Mask: a 🏹 Guard of 25 % at 60 % health (he rises to the high seat; only arrows reach). Cracked Mask: the two halves, the gold one on the high seat (🏹 Guard) and the black one on the floor (🛡 Plate), both brought down within 12 s of each other (the Ward he has today goes: spells no longer touch him). The Storm: 🛡 Plate 25 % from the start, 🏹 Guard 25 % at 50 %.'],
 ['g_hp', 'G6 · His numbers', 'Health 3,600 / 3,960 / 4,500 today → 4,500 / 5,000 / 7,000, defence 15, attack 36 → 44. With B1–B2 your Sovereign axe does about 211 a blow to his Health and your Sovereign bow about 73 an arrow to a Guard (bars without the ×2): roughly 35 s of pure damage in the first form, under the 80 s its five casts need, so Godsbane sets the pace and the blades and arrows fill the gaps (estimates).'],
 ['g_host', 'G7 · The host that mobs you (from round 171, kept)', 'Every 12 s / 9 s / 7 s a wave of 2–4 walks in from four doors and two balconies and stays: shield-maidens (a shield wall in front; spells and blows from the side break it; they block Godsbane), berserkers (a perfect block fells one), archers on the balconies (arrows, spells), Valkyrie ravens (fliers: arrows, spells, familiars). Up to 6 / 9 / 12. Each living one ties a gold thread to him: 8 % less damage to his Health per thread, up to 60 %. A slain Einherjar leaves a mote: step on it or burn it with a spell within 6 s or it rises as a Light-draugr (once). So your other spells have a job: his host.'],
 ['g_mask', 'G8 · The last pip through the cracked mask', 'In the Storm the storm walls close in a ring every 30 s, and the seventh Godsbane lands only on the cracked mask, open for 4 s after a perfect block or a shield bash.'],
 ['g_full', 'G9 · Everything made for him comes back', 'His Einherjar summons, the spears of light, the feather fans, the blink and the pull, the white beam, the charge and the gale, cut by the 70 % rule on Wayfarer today.']]
TOOLS = [['Sword or axe', 'his Health; the Plate bars; the black half'], ['Bow or crossbow', 'the Guard bars; the gold half on the high seat; archers and ravens'], ['Godsbane', 'his Light: 5, 5 and 7 casts'],
         ['Other spells', 'his host: shield walls, motes, archers and ravens (nothing on him)'], ['Shield', 'perfect blocks: berserkers fall, the cracked mask opens'], ['Roll', 'the gale, the charge, the rings of light, the closing storm'],
         ['Skills', 'Plate (stomp, whirlwind, bash), the mask (bash)'], ['Familiars', 'ravens, motes, the host']]
BALR = [
 ['b_cut', 'B1 · Your 30 %: gear past the starters ×0.7', 'As in round 171: the starters keep their numbers (wooden sword, short bow and the first shop set); every other weapon, armor piece, ring and amulet, the Sovereign set included: attack, defence and element ×0.7. With the bars it matters more than it did: each bar is fought with one tool, so a weak bow or staff is felt.'],
 ['b_lv', 'B2 · Levels give half the attack (recommended)', 'Health per level kept. Level 23 gives 47 attack, not 80. With B1 and two rings: about a third weaker by Cragland, 43 % at the end of Cinderheim and with the Sovereign set. Spells: your level adds 3 % spell power a level (+66 % at 23); halve it to 1.5 % too, so all three tools fall alike.'],
 ['b_ring', 'B3 · Rings: two slots, one more per realm boss (max 6)', 'As in round 171.'],
 ['b_cd', 'B4 · Cooldown cut capped at 40 % (was 80 %)', 'As in round 171. Godsbane\'s 20 s is not cut by gear.'],
 ['b_floor', 'B5 · Boss hits cost more, and armor counts against them again', 'Floor 12 % of your health in Gildenmark and Fernheim, 16 % from Cragland on (Shieldbearer +2, Ragnarök +4); every 25 defence takes 1 point off, never below 10 %. 7–8 plain hits fell you at the end of Cinderheim, not 10.'],
 ['b_fam', 'B6 · Familiars in a boss arena: one heal or ward at a time, heals halved', 'And a quarter on a Ward bar (C3). Their damage is unchanged.'],
 ['b_pot', 'B7 · Potions in a boss arena: 3 s between drinks, 0.6 s to drink', 'As in round 171.'],
 ['b_moments', 'B8 · The shield and roll moments', 'The bars (C1–C6) now carry the "every tool" rule for blades, arrows and spells. What is left from round 171\'s B8: from Cragland on each boss has one blow you cannot roll through, only block (a perfect block staggers him), and one too heavy to block (a blocked hit lands in full).']]
NUM = [['Bars on Wayfarer', '%d of %d' % (NW, NB), '%d of %d (C5) + 4 new in Gildenmark and more late (C6)' % (NB, NB)],
       ['Wrong tool on a bar', '15 %', '0 (C1); Hearthside 15 %'],
       ['Your Inferno on Surtharn\'s Ward (on Ragnarök only, today)', '55 (×0.35), 33 from far', '157 on every level (C2, C5)'],
       ['Sovereign axe on Solmyrk\'s Ward', '54 a blow (leak): 22 blows break it', '0; the Ward is gone (G5)'],
       ['Godsbane on Solmyrk', '484 a cast, 1,386 in the last form', 'one pip a cast: 5 / 5 / 7 (G2)'],
       ['Solmyrk, least time', 'about 30 s of swinging', '4:40 of casting at the least; 6–9 min in all (estimate)']]
D = dict(HOW=HOW, ROWS=ROWS, FOUND=FOUND, BARP=BARP, GOD=GOD, TOOLS=TOOLS, BALR=BALR, NUM=NUM, BWHY=ns['BAL_WHY'], BST=ns['BAL_STAGE'], BBO=ns['BAL_BOSS'])
src = open(os.path.join(H, 'r168_lab.py')).read()
i = src.index('(function(){ if(typeof LAB_TABS'); j = src.index('  var r168=function')
helpers = src[i:j].replace('R168', 'R171B').replace("'r168-'+k", "'r171b-'+k")
js = helpers + r"""  var pk=function(k,t,d,rec){ return box('<h3>'+esc(t)+'</h3>'+p(esc(d))+'<div class="w4-a">'+tag('r171b-'+k)+note('r171b-'+k)+'</div>',rec||/recommended|your ask/.test(t)?'#9fe8a0':'#2a2f3a'); };
  var r171b=function(){ var h='', S=R171B;
    h+=box('<h3>⭐ The boss bars, Godsbane, and the rebalance reproposed</h3>'+p('You: <i>"check on the other mechanic i added of different types of health bars for bosses, including sutharn and solmyrk … balance it into your proposals … solmyrk to only be able to take magic damage from godsbane spell, and at-least 5 hits from godsbane to take out his magic health, increasing to 7 for his final form"</i>. This tab replaces round 171\'s B and S boxes (not picked yet). Measured in the game, Wayfarer.'),'#ffd86b');
    h+=box('<h3>How the bars work today</h3>'+p(esc(S.HOW))+tbl(['Boss','Form','Bars','On Wayfarer'],S.ROWS.map(function(r){ return [esc(r[0]),r[1],esc(r[2]),/cut/.test(r[3])?'<b style="color:#e8808a">'+esc(r[3])+'</b>':esc(r[3])]; })),'#2a2f3a');
    h+=box('<h3>What I found</h3>'+tbl(['What','In numbers'],S.FOUND.map(function(r){ return ['<b>'+esc(r[0])+'</b>',esc(r[1])]; })),'#2a2f3a');
    h+=box('<h3>⭐ The bars, reproposed (C1–C8)</h3>','#ffd86b'); S.BARP.forEach(function(r){ h+=pk(r[0],r[1],r[2]); });
    h+=box('<h3>⭐ Solmyrk: Godsbane for his Light, everything else for the rest (G1–G9)</h3>'+p('Every tool has a job in his throne room:')+tbl(['Tool','Its job against Solmyrk'],S.TOOLS.map(function(r){ return ['<b>'+esc(r[0])+'</b>',esc(r[1])]; })),'#ffd86b'); S.GOD.forEach(function(r){ h+=pk(r[0],r[1],r[2]); });
    h+=box('<h3>⭐ The rebalance, reproposed with the bars (B1–B8)</h3>'+p('Why it is easy today (round 171\'s numbers):')+tbl(['What','In numbers'],S.BWHY.map(function(r){ return ['<b>'+esc(r[0])+'</b>',esc(r[1])]; }))+tbl(['When','Attack · defence now','Your 30 % (B1)','B1 + B2, two rings','Of it from levels, now'],S.BST)+tbl(['Boss','Health','Now','B1','B1 + B2, two rings','Plain hits to fall you: now → B5'],S.BBO)+p('The boss times are pure swinging without the bars; with C1–C5 every bar adds its share fought with its own tool (22–35 % of a form each, two or three a late form).'),'#ffd86b');
    S.BALR.forEach(function(r){ h+=pk(r[0],r[1],r[2]); });
    h+=box('<h3>Before and after, in numbers</h3>'+tbl(['','Today','Reproposed'],S.NUM.map(function(r){ return ['<b>'+esc(r[0])+'</b>',esc(r[1]),esc(r[2])]; })),'#c8b8ff');
    return h; };
  LAB_TABS.push({ id:'r171b', name:'Round 171b: the boss bars, Godsbane for Solmyrk, the rebalance reproposed',
    blurb:'<b>Your bars checked.</b> How the Ward, Guard and Plate bars work today and what weakens them; the bars reproposed; Solmyrk with Light that only Godsbane breaks (5 / 5 / 7); the strength, damage and armor rebalance reproposed with them. ⭐ boxes want your ✓.',
    designs:[{id:'r171b',name:'Round 171b'}], render:function(){ return r171b(); } });
})();
"""
out = '// 79n9-zo-lab-r171b.js — round 171b (made by tools/lab/r171b_lab.py — edit there). Picks: r171b-<id>.\nvar R171B=' + json.dumps(D, ensure_ascii=False, separators=(',', ':')) + ';\n' + js
open(os.path.join(R, 'lab', 'src', 'js', '79n9-zo-lab-r171b.js'), 'w', encoding='utf-8').write(out); print('ok', len(out) // 1024, 'KB', NB, NW, NH, NF, NP)
