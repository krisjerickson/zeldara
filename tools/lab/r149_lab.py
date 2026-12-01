# tools/lab/r149_lab.py — round 149: writes lab/src/js/79n9-s-lab-r149.js (the tab "Round 149: built, checks and proposals"). Data: r149_eco.json
# (tools/economy/eco149.py), r149_blobs.json (the Lab assets). Run from the repo root.
import json, os
H = os.path.dirname(os.path.abspath(__file__)); J = lambda n: json.load(open(os.path.join(H, n)))
ECO = J('r149_eco.json'); BL = J('r149_blobs.json')
BUILT = [
 ['nokey', 'The forges open without a key', 'Each forge opens as soon as it has risen. Each forge-master still gives its forge\'s key, and the gate of Muspelheim still wants all four. The words that said "the way to the next forge" now say "one of the four that open the gate".', None],
 ['map', 'A risen forge is on the map at once', 'A forge rises out at sea, past the explored edge, so the map showed only its glow ring in the dark. Now every risen forge (and Muspelheim when it wakes) is drawn with the painted volcano marker and its name, explored or not, over everything else. The map\'s compass logo is smaller and moves to the first corner where no site, forge or the hero lies under it.', None],
 ['toil', 'The bound spirits toil alone, spread out', 'The two painted chain-gang loops per floor are gone from the forges and Muspelheim\'s halls. In their place: seven single bound spirits per floor, each one of the forty as themselves, swinging a pick at the rock (one shared update per scene moves them all; their dust only flies on screen), at least nine tiles apart and away from the stairs.', ['forge_toilers', 'musp_toilers']],
 ['rugs', 'Rugs in 2.5D', 'Every rug, runner and carpet laid in a building, your home or an adventure site is drawn as a gentle trapezoid: the back edge 86 % of the front, the rows 94 % as tall, so it lies on the floor in the same view as the walls and furniture. Left as painted, right as the game now draws it.', ['rugs_2p5d']],
 ['saves', 'Six games per player, scrolling', 'Each player now has six save slots (was three). The slot list scrolls inside the window, so the Back, Rename and Remove buttons stay in view.', None],
 ['faces', 'No drawn spirit in a talk box', 'Old Grimmar\'s face was the code-drawn figure of round 52. Why it was missed: three talks never told the box which spirit was talking (the four great spirits the dungeon bosses held, the freed spirits on the Green, the bound spirit\'s plea), so away from a bindstone it fell back to the drawing; and the rules audit never reaches those moments. Now: the spirit on the Green shows as themselves; the four great spirits have their own portraits asked for (r149) with a painted spirit standing in; anywhere else a painted spirit, never the drawing. The audit opens all eight kinds of spirit talk every round (check 11).', None],
 ['gauges', 'The inventory always shows three gauges', 'Health, mana and experience. The mana gauge no longer waits for your first spell (round 140c); it shows your pool, 50 at the start and 3 more a level.', ['inv_gauges']],
 ['slotfilter', 'A gear slot shows only what fits it', 'Clicking the ranged slot shows bows and crossbows; melee, swords and axes; the staff slot, staffs; every armour and accessory slot its own kind. Picking a tab or sub-tab yourself shows the wider list again.', None],
 ['titlehold', 'The title picture alone, at the start and on the way in', 'The picture plays alone for 1.3 s, then the logo and buttons fade in (they answer only once there). After you choose a game they fade back out and the picture stands alone for a second before the loading screen. (Coming from the home page\'s buttons skips the first wait.)', ['title_t0', 'title_t1', 'title_t2']],
 ['skyport', 'Sky ports: kept as they are, and said clearly', 'Your answer: keep them. The reward card now says which flying mount the port gave (and the Sky Eagle once all four stand), and the Tome\'s page for each port lists its reward.', None],
 ['xp', 'XP for the new format', 'See the economy check below: the puzzle, the hidden room and the trap now pay XP once each per floor.', None]]
FAIRY = [
 ['f1_1', 'Primrose (Gildenmark)', 'Sunlit Stars — run to rune stars before they fade', 'Hold the Gate — send your familiar onto a lever plate to hold a gate open while you pass; three gates, then the gate holds for the familiar while it follows (the familiar-held lever, planned for the sites)', 'replace'],
 ['f1_4', 'Linnet (Gildenmark)', 'The Seedling\'s Walk — escort', 'Keep the escort, add the new trap run: rune-stones ahead of the seedling still the traps on its way; reach each one before it does', 'grow'],
 ['f1_5', 'Sorrel (Gildenmark)', 'Guard the Old Stone — hold off wisps', 'The True Stone — four standing stones, one true (its shadow falls the right way); your familiar sniffs the closest. Pick wrong and wisps rise; pick right and the gate opens (pick-the-true-one, from the sites)', 'replace'],
 ['f2_3', 'Ripple (Fernheim)', 'The Drowned Lock — turn rune stones to a pattern', 'Tune the Drowned Bells — three bells with one, two and three marks; ring them in order, later rounds hide the marks and your familiar hums the first (tune-in-order, from Glimmerdeep)', 'replace'],
 ['f2_5', 'Fenna (Fernheim)', 'Moonlit Targets — the second rune-target trial', 'The Ferry Rafts — ride drifting rafts across a moonlit lake to gather moon-runes before they sink (the rafts of Muspelheim, gentle)', 'replace'],
 ['f3_3', 'Quartz (Cragland)', 'The Dark Mine — a dark maze, find wisps', 'The Mine Carts — ride ore carts on rails and throw the switches to reach the lost wisps in the dark (the Clinker Forge\'s rails)', 'replace'],
 ['f4_2', 'Cinder (Cinderheim)', 'Obsidian Push — the second boulder push', 'Heat and Quench — carry a stone across a floor of lava channels that rise and fall; pump the bellows to hold a channel drained, cool at the quench troughs before the heat fills (the Cinder Forge\'s tide and the heat)', 'replace'],
 ['f4_4', 'Soot (Cinderheim)', 'The Forge Beams — the second beam gauntlet', 'Brokkr\'s Little Anvil — three timed hammer strokes while your familiar swats Loki\'s fly; a perfect key opens the realm (the Ember Forge\'s anvil, in a pop-up that pauses)', 'replace'],
 ['f4_5', 'Pyra (Cinderheim)', 'The Ashen Labyrinth — the second dark maze', 'The Cracked Wall — a dark ash maze with a hidden room; find its trick (a key in a cabinet, or a block onto a plate) to free the last wisp (the hidden room, from the sites)', 'replace'],
 ['mon', 'The three Fairy Monarchs', 'Three stages each, ending in the shadow duel', 'Keep the three stages, and make the middle one each monarch\'s own new mechanic: Fernheim — the rafts, Cragland — the rails, Cinderheim — heat and quench', 'grow']]
KEEP = 'Kept as they are (they already use what the sites now use, or are distinct): Bramble\'s Meadow Echo, Clover\'s First Light, Lily\'s Sinking Stepstones, Marsh\'s Reflecting Pool, Nixie\'s Lily-Stone Push, Flint\'s Ridge of Beams, Aster\'s Crystal Prism, Heather\'s Harp Echo, Tor\'s Shadow on the Peak, Ember\'s Cinder Bridge, Ashe\'s Ember Mirror.'
SIM = None
try:
    R0 = os.path.join(H, '..', '..', 'tests', 'out'); A0 = json.load(open(os.path.join(R0, 'sim149_now.json'))); A1 = json.load(open(os.path.join(R0, 'sim_b149.json')))
    rows = []
    for dname, dn in [('hearthside', 'Hearthside'), ('wayfarer', 'Wayfarer'), ('shieldbearer', 'Shieldbearer'), ('ragnarok', 'Ragnarök')]:
        for pn in ('novice', 'average', 'expert'):
            for era, A in (('now', A0), ('proposed', A1)):
                if dname == 'hearthside' and era == 'proposed': continue
                rows.append([dn, pn, era, [[r['bossDeathRate'], r['bossSeconds']] for r in A['runs'][dname][pn]]])
    SIM = dict(rows=rows)
except Exception as e: print('sim', e)
data = dict(B=BL, BUILT=BUILT, ECO=ECO, FAIRY=FAIRY, KEEP=KEEP, SIM=SIM)
out = '// 79n9-s-lab-r149.js — round 149 (made by tools/lab/r149_lab.py — edit there): built this round, the checks, and the proposals. Picks: r149-<id>.\nvar R149=' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n' + open(os.path.join(H, 'r149_lab_render.js'), encoding='utf-8').read()
open(os.path.join(H, '..', '..', 'lab', 'src', 'js', '79n9-s-lab-r149.js'), 'w', encoding='utf-8').write(out)
print('r149 lab', len(out))
