// ═══════════════════════════════════════════════════════════════════════
// ║ 07zt3-art-r64d.js — round 64d: painted art ordered (scenery wave 67; tools/sprites/round65.ps1).
// ║  · MONSTER SHOTS (Kris, fighting Xal'zor: "a mix of of updated painted images for the attacks and old pixel effects, like a circle with a
// ║    plus sign in the middle … create new requests for painted art"): every monster shot was still a small drawn picture (09g ZShot) — the
// ║    "circle with a plus" is the drawn orb/bolt in its red warning ring. Eight painted shots, flying to the right; the three marked WHITE are
// ║    painted white and pale grey so the game colours them (a void orb purple, a frost orb blue).
// ║  · THE COLLAPSE OF MUSPELHEIM (Kris: the falling rocks "should be improved such that they put up barriers … we might need new sprite images
// ║    for this"): three heaps of fallen rubble with lava glowing in the cracks, and the boulder as it falls.
// ═══════════════════════════════════════════════════════════════════════
(function(){ if(typeof ZSCN==='undefined')return;
  ZSCN.WAVES[67]='Round 64d — painted monster shots, the collapse rubble';
  ZSCN.SHEETS=ZSCN.SHEETS.concat([
    {id:'sc_pj_shots',wave:67,fam:'fx',kind:'obj',cols:4,rows:2,size:'1536x1024',refs:['sc_fx_solids'],title:'Painted monster shots — magic and missiles in flight, each one alone and centred, FLYING TO THE RIGHT (its head to the right, any trail streaming off to the left), seen from above at a slight angle like the game; transparent background, no text. The three marked WHITE are painted in white and very pale grey only (the game colours them)',items:[
      ['pj_orb','Magic orb (WHITE)','a round orb of swirling magic light with a bright core and a short soft comet tail to the left — WHITE and pale grey only',64,48],
      ['pj_bolt','Magic bolt (WHITE)','a sharp elongated bolt of magic like a glowing crystal dart, with crackling wisps trailing to the left — WHITE and pale grey only',72,36],
      ['pj_spit','Spit glob (WHITE)','a wobbling glob of thick spit or venom with drips flying off the back — WHITE and pale grey only',56,40],
      ['pj_bone_arrow','Bone arrow','a crude arrow with a bone shaft, a jagged bone head pointing right and black crow-feather fletching',80,24],
      ['pj_fireball','Fireball','a blazing ball of fire, white-hot at the front, orange flames and smoke streaming to the left',72,48],
      ['pj_frost','Frost shard','a spinning shard of blue ice with frost glittering off the back',64,32],
      ['pj_lightning','Lightning ball','a crackling ball of yellow-white lightning with forked sparks',56,56],
      ['pj_void','Void orb','an orb of deep purple-black void with a violet rim of light and dark wisps dragging behind it',64,48]]},
    {id:'sc_es_rubble',wave:67,fam:'es_props',kind:'obj',cols:2,rows:2,size:'1024x1024',refs:['sc_fr_props'],title:'Muspelheim collapsing — fallen rock from the cavern roof, seen from above-front like the game scenery, each piece alone and centred, transparent background, no text',items:[
      ['es_rubble_a','Rubble heap','a heap of three or four broken black-basalt boulders fallen together, thin orange lava glowing in the cracks, dust round its foot',64,52],
      ['es_rubble_b','Rubble heap, long','a long low pile of shattered dark rock slabs with glowing cracks, a little smoke rising',72,46],
      ['es_rubble_c','Boulder, cracked','one big round cracked boulder half-sunk in the floor, lava light in its cracks and loose stones round it',60,54],
      ['es_rock_fall','Falling boulder','a jagged black boulder falling, seen from the side, trailing embers and dust upward, glowing at its cracks',56,64]]}]);
  // round 64e (Kris: "asgard needs to be filled up with other buildings and things in the city to match some of the pictures we have" — card:
  // "A living city"): the city of Asgard, in the look of the Lab's picked keeps, towers and walls (white stone, gold roofs)
  ZSCN.WAVES[68]='Round 64e — the city of Asgard';
  var ASG='Asgard, the city of the gods — white stone and cream marble, roofs of beaten gold, gold trim and carved Norse knotwork, in the look of the reference sheet; seen from above-front like the game scenery, each piece alone and centred, transparent background, no text';
  ZSCN.SHEETS=ZSCN.SHEETS.concat([
    {id:'sc_asg_city_a',wave:68,fam:'asc',kind:'obj',cols:4,rows:2,size:'1536x1024',refs:['sc_asg_keep_opts'],title:ASG+' — its buildings',items:[
      ['asc_longhouse','Longhouse','a long white-stone Norse longhouse with a steep roof of gold shingles, carved dragon-head gable ends, a wooden door with gold bands',224,150],
      ['asc_house','Home','a small white-stone house with a gold roof, a round window, flower boxes, a little chimney',160,130],
      ['asc_meadhall','Mead hall','a great mead hall: tall gold roof with crossed antlers on the gable, carved pillars at the door, shields along the walls',288,220],
      ['asc_temple','Temple','a round temple of white marble columns under a gold dome, a gold rune-disc on top',224,200],
      ['asc_market','Market','three market stalls with striped awnings (red, blue, gold) and baskets of golden apples, bread and cloth',224,130],
      ['asc_smithy','Smithy','a white-stone smithy with a gold roof, an open front with a glowing forge and an anvil, a tall chimney',170,170],
      ['asc_stable','Stable','a stable of white stone and dark wood with a gold roof, stalls with half-doors, hay',224,150],
      ['asc_garden','Iðunn\'s garden','a walled garden of white stone round a tree heavy with golden apples, flowers and a small gold gate',224,170]]},
    {id:'sc_asg_city_b',wave:68,fam:'asc',kind:'obj',cols:4,rows:2,size:'1536x1024',refs:['sc_asg_keep_opts'],title:ASG+' — towers, fountains and statues',items:[
      ['asc_tower','Watchtower','a slender round white tower with a pointed gold roof and a blue window',70,190],
      ['asc_fountain','Fountain','a round white-marble fountain with a gold basin on a column, water spraying',96,90],
      ['asc_well','Well','a round stone well with a little gold-roofed frame and a bucket',70,90],
      ['asc_banner','Banner','a tall pole with a long red banner bearing a gold rune',50,150],
      ['asc_lamp','Lamp-post','a tall gold lamp-post with a glowing white-gold lantern',40,120],
      ['asc_statue_thor','Statue of Thor','a white marble statue of Thor raising his hammer, on a plinth',80,170],
      ['asc_statue_freyja','Statue of Freyja','a white marble statue of Freyja with a falcon-feather cloak, on a plinth',80,170],
      ['asc_statue_tyr','Statue of Tyr','a white marble statue of one-handed Tyr with a sword and shield, on a plinth',80,170]]},
    {id:'sc_asg_city_c',wave:68,fam:'asc',kind:'obj',cols:2,rows:2,size:'1024x1024',refs:['sc_asg_keep_opts'],title:ASG+' — little pieces of the streets',items:[
      ['asc_tree','Golden-apple tree','a small round tree with golden apples in a white-stone ring',90,110],
      ['asc_bench','Bench','a carved wooden bench with gold trim between two flowering bushes',100,60],
      ['asc_runestone','Runestone','a tall carved runestone of pale stone, its runes inlaid with gold',50,110],
      ['asc_cart','Cart','a small wooden hand-cart with gold bands, heaped with golden apples',90,70]]}]);
  if(ZSCN.expand)ZSCN.expand();
})();

// ═══ round 65 (Kris, Oct 18): SOLMYRK REMADE — painted options for all three phases (card: "Options first"), scenery wave 69 ═══
// Kris: phase 1 "white angels … but for any coloration, make it golden, not blue"; keep "the robes … bishop-like. the scepter is fantastic. i love
// the single eye aspect like odin and all the runic … elements and the glowing eye … no legs, and flying/hovering. the massive golden helmet";
// Lab note: "wings should be longer and taller … more well defined and faceted. outfit should be more grand, long and flowing and ethereal".
// Phase 2 "the dark armor with white wings … the ravens are great, and the golden mask should start to be broken, showing the dark demon underneath
// … the black sinuous arms should start to come out", "a combo between the 2 extremes", and it pulses light ↔ black (so radiant + black versions).
// Phase 3 "the black spirit images are for the final phase … make sure to make at least 6 new forms"; Lab note: "darker … like the void … deep
// shadowy nothingness with long binding arms". His inspiration pictures are described in words only (none is sent to the painter); the
// paintings he already liked (sc_gd_grim_*) are the reference for the helmet, scepter and eye.
(function(){ if(typeof ZSCN==='undefined')return; ZSCN.WAVES[69]='Round 65 — Solmyrk remade: options for his three phases';
  var WHO='Solmyrk, the Black Sun — an impostor wearing Odin\'s stolen mask, the false god of Asgard, the final boss of a Norse fantasy game; HE HAS NO LEGS: his body ends in long trailing robes, mist or smoke and he floats above the ground; a full figure, front-facing with a slight three-quarter turn, alone on a transparent background, painted in the same style as the reference sheet, no text';
  var P1=function(id,name,desc){ return [id,name,desc+' — golden angel: white and gold only (gold where there would be colour, NO blue or purple), wings very long and tall (taller than him), well-defined faceted feathers like blades of gold-white light; grand, long, flowing, ethereal bishop-like robes and vestments in layers of white and gold with gold runic embroidery; a massive golden helmet; ONE glowing eye only, like Odin (the other covered); holding a tall golden scepter-spear (Gungnir)',260,440]; };
  var P2=function(id,name,desc){ return [[id,name+' (radiant)',desc+' — ONE glowing eye like Odin — RADIANT: blazing with golden-white light',260,300],[id+'_dk',name+' (black)',desc+' — ONE glowing eye like Odin — the SAME figure in its black pulse: turned to a black silhouette drinking the light, only the eye and the cracks burning white',260,300]]; };
  var P3=function(id,name,desc){ return [id,name,desc+' — the final form: deep shadowy nothingness like the void, black smoke and darkness, no armour and no robes any more, LONG BINDING ARMS, eyes of burning white slashes of light; ominous, godlike, Norse; NOT an insect, not a bug',300,420]; };
  var s2=[].concat(P2('gd_sol_2_a','Wings of Ash','dark ornate black-steel armour with gold filigree under torn white-and-gold robes, white feathered wings whose tips are burning black, the golden helmet-mask cracked across one side and behind the crack a black demon face with white slit eyes, two thin black sinuous clawed arms unfurling from the cracks in his back, two ravens circling him, golden scepter'),
    P2('gd_sol_2_b','The Eclipse Mask','a hooded figure in dark plate armour and a long dark cloak, the golden mask split down the middle (one half gold, one half black void with white slit eyes), a black sun with a ring of golden fire behind his head, white wings, ravens perched on both shoulders, black tendril-arms coiling out from under the cloak round the scepter'),
    P2('gd_sol_2_c','The Fallen Allfather','a white-winged dark knight, hood up, golden helmet shattering — shards of the golden mask floating away from a face of black nothing with one burning white eye; long black sinuous arms wrapped round his golden scepter and reaching out; ravens bursting from the cracks; robes ragged gold and black'));
  ZSCN.SHEETS=ZSCN.SHEETS.concat([
    {id:'sc_gd_sol_1',wave:69,fam:'gd_sol',kind:'obj',cols:3,rows:1,size:'1536x1024',refs:['sc_gd_grim_1'],title:'Concept options for the final boss, PHASE 1 — the golden angel. '+WHO,items:[
      P1('gd_sol_1_a','The Gilded Seraph','three pairs of wings (two rising high above, one sweeping down), a full-face golden helm with a single eye-slit glowing white and a tall mitre-like crest, a cope of white and gold like a bishop\'s'),
      P1('gd_sol_1_b','The High Seat\'s Herald','two enormous wings rising twice his height, each feather a faceted plate of gold; a golden helm with raven-wing cheek-guards and a short crown of spear points; a golden rune-disc halo behind; robes falling into a long train of light'),
      P1('gd_sol_1_c','The Sun-Crowned Allfather','wings of crystalline golden light-shards, a golden helm crowned with sun-rays, a long beard of white light flowing from under it, the scepter topped with a radiant sun-stone, robes billowing upward as if in a wind of light')]},
    {id:'sc_gd_sol_2',wave:69,fam:'gd_sol',kind:'obj',cols:3,rows:2,size:'1536x1024',refs:['sc_gd_grim_2','sc_gd_grim_1'],title:'Concept options for the final boss, PHASE 2 — the cracked mask: half god of light, half the dark beneath; top row radiant, bottom row the same three in their black pulse. '+WHO,items:[s2[0],s2[2],s2[4],s2[1],s2[3],s2[5]]},
    {id:'sc_gd_sol_3a',wave:69,fam:'gd_sol',kind:'obj',cols:4,rows:1,size:'1536x1024',refs:['sc_gd_grim_2'],title:'Concept options for the final boss, PHASE 3 — what is left when the mask is gone (1 of 2). '+WHO,items:[
      P3('gd_sol_3_a','The Hollow King','a towering shape of black smoke with a crown of black flame-horns, a face that is only five curved white slashes of light, four long arms ending in hooked claws reaching out, the body dissolving into black mist below'),
      P3('gd_sol_3_b','The Binding Dark','a void-black body like a torn cloak of night, six long thin arms spreading like roots and chains, each ending in clawed fingers, one huge white eye in the middle'),
      P3('gd_sol_3_c','The Wolf of the Last Night','a hunched towering shadow with a long wolf-like head, white slit eyes along the muzzle, a mane of black flame, very long clawed forelimbs, its hind body trailing away into smoke'),
      P3('gd_sol_3_d','The Black Sun','a gaunt shadow figure inside a black eclipse ringed with white fire, arms stretched wide into many black tendrils, white slashes for eyes')]},
    {id:'sc_gd_sol_3b',wave:69,fam:'gd_sol',kind:'obj',cols:4,rows:1,size:'1536x1024',refs:['sc_gd_grim_2'],title:'Concept options for the final boss, PHASE 3 — what is left when the mask is gone (2 of 2). '+WHO,items:[
      P3('gd_sol_3_e','The Raven Storm','a storm of black feathers and smoke forming a giant figure, a raven-skull mask with white eye-slits, wings of smoke, long clawed arms'),
      P3('gd_sol_3_f','The Unmasked One','shards of the broken golden mask circling a faceless void, a crown of black dead branches like antlers, arms like long dead branches ending in claws'),
      P3('gd_sol_3_g','The Shroud','a vast hooded shape of black cloth and smoke, no face but white slit eyes and a thin white crescent of a grin, long ribbon-like arms that wrap and bind'),
      P3('gd_sol_3_h','The Fimbul Shade','black ice and void, frost-white eye slits, a crown of jagged black ice, many long thin arms trailing frost and darkness')]}]);
  // ═══ wave 70: Surtharn's phase changes — one story panel each (Kris: "we should also do cut-scenes for sutharns different forms") ═══
  ZSCN.WAVES[70]='Round 65 — cut-scene panels: Surtharn changes form';
  var SP=function(id,name,desc){ return {id:'sc_'+id,wave:70,fam:'panels',kind:'room',panel:true,cols:1,rows:1,size:'1536x1024',refs:['sc_surth_phases','sc_pn_musp_sink_a'],title:'Cut-scene panel — '+name,items:[[id,name,'a wide cinematic painting in the same style as the reference panel: inside the burning throne cavern of Muspelheim, '+desc+'. The young hero in a green cloak small in the foreground facing him; no text',1536,1024]]}; };
  ZSCN.SHEETS=ZSCN.SHEETS.concat([
    SP('pn_surt_2','The Forge-king','the Molten Colossus (as in the reference) drives his burning greatsword into the floor; it melts and reforges into a giant hammer as his body hardens into an armoured forge-king with an anvil-crown'),
    SP('pn_surt_3','The Ash Tyrant','the Forge-king bursts into a storm of ash; out of it strides the Ash Tyrant, chains of pale-blue spirit-light trailing from his hands to bound spirits'),
    SP('pn_surt_4','The Horned Jötunn','the ash swirls up and the giant grows huge, great curling horns bursting from his head, the Sword of Flame igniting in his fist'),
    SP('pn_surt_5','The Obsidian Warlord','the Jötunn is plunged into lava and climbs out in black obsidian armour, his molten heart glowing behind a plate of glass'),
    SP('pn_surt_6','The Living Volcano','the obsidian shatters and Surtharn swells into a living volcano, lava pouring from his shoulders and crown, the whole cavern erupting')]);
  // ═══ wave 71: Surtharn's intro panel (Kris: "Yes, an intro too"); Solmyrk's comes with his picks ═══
  ZSCN.WAVES[71]='Round 65b — cut-scene panel: Surtharn rises';
  var s71=SP('pn_surt_1','Surtharn Rises','the obsidian throne splits open and the Molten Colossus (as in the reference) rises out of the lava for the first time, huge, his burning greatsword dragged up out of the fire, embers and chains swinging; the hero stands his ground'); s71.wave=71; ZSCN.SHEETS.push(s71);
  // ═══ wave 72: Solmyrk's cut-scene panels from Kris's picks (the intro and his two changes; Kris: "Yes, straight away") ═══
  ZSCN.WAVES[72]='Round 65d — cut-scene panels: Solmyrk (intro, phase 1 → 2, phase 2 → 3)';
  var SOLP=function(id,name,refs,roles,desc){ var R=refs.concat(['sc_pn_surt_2']); return {id:'sc_'+id,wave:72,fam:'panels',kind:'room',panel:true,cols:1,rows:1,size:'1536x1024',refs:R,title:'Cut-scene panel — '+name,items:[[id,name,
    'a wide cinematic painting. '+roles.map(function(t,k){ return 'Reference image '+(k+3)+' = '+t+'.'; }).join(' ')+' Reference image '+(R.length+2)+' = an approved cut-scene panel: paint in exactly its style, light and finish (but NOT its place or its boss). The place: the great throne hall at the top of the white-and-gold citadel of Asgard — tall white pillars, gold rune-carvings, a high seat on a stepped dais, a world-tree mosaic on the floor. '+desc+'. The young hero in a green cloak small in the foreground, seen from behind, facing him; no text',1536,1024]]}; };
  var S1='the approved painting of Solmyrk\'s first form, the Gilded Seraph: copy him exactly', S2='the approved painting of his second form, the Cracked Seraph (radiant): copy his body, wings, ravens and scepter exactly, but his helm is the tall crested golden helm of the first form, cracked open', S2D='the same second form in its black pulse', S3='the approved painting of his last form, the Hollow King: copy him exactly';
  ZSCN.SHEETS=ZSCN.SHEETS.concat([
    SOLP('pn_sol_0','Solmyrk Rises',['sol_ref_1'],[S1],'above the high seat Solmyrk, the Gilded Seraph, rises for the first time — no legs, hovering — unfolding his four huge golden wings, light pouring off him across the hall, the sun-star scepter raised, his one eye burning in the visor of the tall crested helm'),
    SOLP('pn_sol_12_a','The Golden Mask Splits',['sol_ref_1','sol_ref_2'],[S1,S2],'the Gilded Seraph reels in the air: a jagged crack runs down his tall crested golden helm and black light pours out of it, black ash creeping into the edges of his golden wings and robes'),
    SOLP('pn_sol_12_b','Behind the Mask',['sol_ref_2','sol_ref_2d','sol_ref_1'],[S2,S2D,'his first form, for the helm: the cracked helm is this same crested golden helm'],'close on him: behind the broken gold of the crested helm a black demon face with one burning white eye looks out; long black sinuous clawed arms of shadow uncoil from under his robes and black ravens burst up around him'),
    SOLP('pn_sol_23_a','The Light Drains Away',['sol_ref_2','sol_ref_3'],[S2,S3],'the cracked helm shatters into spinning gold shards; all the light of the hall streams into him in long golden streaks and his wings burn away into black ash, the white pillars going grey behind him'),
    SOLP('pn_sol_23_b','The Hollow King',['sol_ref_3'],[S3],'what is left looms over the hero: the Hollow King, a towering void of black smoke with a tall jagged black crown, a split of white light for its one eye and four long binding arms reaching out; the hall has gone dark, lit only by thin teal and violet edges of light')]);
  // ═══ wave 73: Asgard's golden roads painted (Kris: "the golden road in asgard looks too simple and weird … possible with painted sprites";
  //     cards: gold-inlaid flagstones, rune medallions, straight into the game) ═══
  ZSCN.WAVES[73]='Round 66 — Asgard\'s golden roads: the paving, its rune border, the medallions';
  ZSCN.SHEETS=ZSCN.SHEETS.concat([
    {id:'sc_asg_road_tex',wave:73,fam:'asg_ground',kind:'tex',cols:3,rows:1,size:'1536x1024',refs:['sc_asg_ground_opts'],title:'Asgard — the golden roads, three tileable textures seen straight from above, in the same style as the cream rune-paving in the reference',items:[
      ['tx_asg_road','Gold-inlaid flagstones','the paving of a royal road: large cream-white flagstones of slightly different sizes laid in staggered rows, every seam between them inlaid with a thin strip of polished gold, a few stones carrying a small faint gold rune; warm, clean and bright',256,256],
      ['tx_asg_rim','Gold rune border','a band of polished gold kerb-stone densely engraved with a running line of Norse runes and knot-work, darker gold in the grooves, bright gold on the raised parts (it is tiled to edge the roads)',256,256],
      ['tx_asg_plaza','Gold and white mosaic','a ring-road paving of small white and gold mosaic tiles in a pattern of interlaced knots and tiny leaves of the world-tree, gold-dominant',256,256]]},
    {id:'sc_asg_road_med',wave:73,fam:'asg_circle',kind:'flat',cols:4,rows:1,size:'1536x1024',refs:['sc_asg_circle_opts'],title:'Asgard — round rune medallions set flush into the golden roads every few steps, seen from straight above, in the same style as the world-tree circle in the reference; original designs, no text',items:[
      ['asr_med_a','Medallion — Sowilo','a round medallion of polished gold set flush in white stone, a raised rim of knot-work, in the middle the sun rune ᛋ inlaid in white-gold, softly glowing',200,200],
      ['asr_med_b','Medallion — Raidho','a round medallion of polished gold set flush in white stone, a raised rim of tiny leaves, in the middle the journey rune ᚱ inlaid in white-gold, softly glowing',200,200],
      ['asr_med_c','Medallion — Dagaz','a round medallion of polished gold set flush in white stone, a raised rim of interlaced rings, in the middle the dawn rune ᛞ inlaid in white-gold, softly glowing',200,200],
      ['asr_med_d','Medallion — the world-tree','a round medallion of polished gold set flush in white stone, a raised rim of runes, in the middle a small white-gold world-tree, softly glowing',200,200]]}]);
  // ═══ wave 74: the soul-lines painted (Lab round C, doc 30 §2) — Kris's picks: the World-Tree design, drawn as the rune vein with a wave of
  //     light motes running along it (round 68); the ring round each runestone is also the outline of an end-game hamlet ═══
  ZSCN.WAVES[74]='Round 68 — the soul-lines painted: rune stamps, knots, ends, motes and the runestone ring';
  var SLV='a thin bright vein of calm rune-blue light (#6fe3f5, white-hot in its core) inlaid flush in the ground like a glowing crack, as on the freed bindstone in the reference';
  var SLR=function(id,name,rn){ return [id,'Rune — '+name,'the rune '+rn+' cut shallow into the ground and glowing rune-blue from inside, a soft halo round it',28,28]; };
  ZSCN.SHEETS=ZSCN.SHEETS.concat([
    {id:'sc_soul_runes',wave:74,fam:'soullines',kind:'flat',cols:4,rows:2,size:'1536x1024',refs:['sc_spirit_sets','sc_rune_green'],title:'Soul-lines — small rune stamps that glow beside a line of light running over the land, seen from straight above, each one alone on a transparent background; the rune-blue light of the freed bindstone in the reference; no text, no letters other than the rune itself',items:[
      SLR('sl_rune_a','Fehu','ᚠ'),SLR('sl_rune_b','Uruz','ᚢ'),SLR('sl_rune_c','Ansuz','ᚨ'),SLR('sl_rune_d','Raidho','ᚱ'),
      SLR('sl_rune_e','Kenaz','ᚲ'),SLR('sl_rune_f','Gebo','ᚷ'),SLR('sl_rune_g','Wunjo','ᚹ'),SLR('sl_rune_h','Algiz','ᛉ')]},
    {id:'sc_soul_knots',wave:74,fam:'soullines',kind:'flat',cols:4,rows:2,size:'1536x1024',refs:['sc_spirit_sets','sc_rune_green'],title:'Soul-lines — the joins of a line of light over the land: '+SLV+'; seen from straight above, each piece alone on a transparent background, no ground painted round it',items:[
      ['sl_cross_a','Crossing — over and under','two veins of light crossing in an X; one passes over the other, which breaks for it on both sides like knot-work; a small bloom of light where they meet',72,72],
      ['sl_cross_b','Crossing — clasp','two veins of light crossing, bound where they meet by a small round clasp of interlaced light',72,72],
      ['sl_fork','Fork — a bough splits','one vein of light coming in from the bottom and splitting into two that curve away like the boughs of a tree, a bud of light at the split',72,72],
      ['sl_end_a','Line end — curl','the end of a vein of light curling in on itself like a fern frond, the tip brightest',56,56],
      ['sl_end_b','Line end — leaf','the end of a vein of light opening into a small leaf of the world-tree drawn in light',56,56],
      ['sl_seed','The seed at the runestone','where a line is born: a small round socket of light set in the ground, three short veins leaving it, a tiny world-tree drawn in its middle',96,96],
      ['sl_mote_a','Light mote','one soft round mote of rune-blue light with a white core and a faint four-point glint',20,20],
      ['sl_mote_b','Light mote, small','one smaller mote of rune-blue light with a white core',16,16]]},
    {id:'sc_soul_ring',wave:74,fam:'soullines',kind:'flat',cols:2,rows:1,size:'1536x1024',refs:['sc_spirit_sets','sc_rune_green'],title:'Soul-lines — the ring of light round a freed runestone, seen from straight above, alone on a transparent background with nothing painted inside or outside it (the runestone and the ground are added by the game)',items:[
      ['sl_ring_a','The runestone ring','a large perfect ring made of '+SLV+', small glowing runes stamped at even steps round it, four short veins leaving it at the four quarters like roots',360,360],
      ['sl_ring_b','The runestone ring, knotted','a large ring made of '+SLV+', woven from two veins that cross over and under each other in a loose knot-work braid all the way round, the four quarters marked by small blooms of light',360,360]]}]);
  // ═══ wave 75: the hamlets in the runestone rings (Kris, round 68: "the circles around the runestone … mini settlements at the very end";
  //     answers: each spirit's craft, standing after the credits; "Order now: 20 workshops + cottages") ═══
  ZSCN.WAVES[75]='Round 68 — the end-game hamlets: a workshop for each of the 20 trades, cottages and yards';
  var HB=function(n,title,items){ return {id:'sc_hamlet_'+n,wave:75,fam:'village',kind:'bld',cols:2,rows:2,size:'1024x1024',refs:['sc_vill_core_2','sc_vill_houses'],title:'Hamlet workshops '+n+' — '+title+'; small, homely buildings of a newly settled hamlet, in the same style, size and view as the village buildings in the reference, each alone on a transparent background, no text, no signs with letters',items:items}; };
  var HW=function(id,name,desc){ return ['hw_'+id,name,desc,200,260]; };
  ZSCN.SHEETS=ZSCN.SHEETS.concat([
    HB(1,'cloth and sea',[HW('weaver','Weaver\'s house','a timber cottage with a wide open front: a big wooden loom inside, skeins of coloured wool hanging under the eave, a finished rug over the rail'),
      HW('shipwright','Shipwright\'s shed','a long open-sided plank boat shed with a half-built little boat on trestles, curled wood shavings, a coil of rope and a pot of pitch'),
      HW('netmender','Net-mender\'s hut','a small plank hut by a drying rack hung with fishing nets, glass floats and a basket of cork floats, a stool by the door'),
      HW('fisher','Fisher\'s cottage','a little cottage on low stilts with a short jetty, a small rowing boat tied up, a rack of drying fish and a lobster pot')]),
    HB(2,'field and hive',[HW('beekeeper','Beekeeper\'s cottage','a thatched cottage with a row of straw bee-skeps on a bench in a little flower garden, a honey pot by the door, a few bees'),
      HW('carver','Carver\'s workshop','a wooden workshop with a carved dragon-head gable, a big log half-carved into a figure on the porch, chisels on the wall'),
      HW('cooper','Cooper\'s shed','a stone shed with barrels stacked outside, iron hoops leaning on the wall, a half-made barrel with a fire basket inside it'),
      HW('tanner','Tanner\'s yard','a low plank workshop with hides stretched on wooden frames outside, two big wooden vats, a scraping beam')]),
    HB(3,'colour and flock',[HW('dyer','Dyer\'s house','a cottage with big dye vats steaming outside, lengths of blue, red and yellow cloth hung on poles to dry'),
      HW('herder','Herder\'s steading','a turf-roofed longhouse with a wattle cattle pen beside it, a hay rick and a milking stool'),
      HW('miller','The little mill','a small round stone windmill with four sails and a cart of flour sacks at its door'),
      HW('stonemason','Stonemason\'s yard','an open stone yard with a lean-to roof: blocks of cut stone, a half-carved runestone, mallets and chisels on a bench')]),
    HB(4,'home and hearth',[HW('midwife','Midwife\'s house','a warm, welcoming timber cottage with a herb garden, a cradle on the porch, clean linen on the line and a lantern by the door'),
      HW('potter','Potter\'s house','a cottage with a round brick kiln beside it, shelves of pots drying in the sun, a potter\'s wheel under a little roof'),
      HW('shepherd','Shepherd\'s cot','a small stone shepherd\'s hut with a dry-stone sheep fold, a crook by the door, three sheep'),
      HW('smith','The little smithy','a stone smithy with an open front: a glowing forge, an anvil, horseshoes and tools on the wall, a water trough')]),
    HB(5,'wood, ale, song and bread',[HW('forester','Forester\'s lodge','a log lodge with a stacked woodpile, an axe in a chopping block, a cart of logs and young trees planted in a row'),
      HW('brewer','Brewhouse','a timber brewhouse with a copper kettle chimney, barrels and a bench with drinking horns out front, a hop vine on the wall'),
      HW('skald','Skald\'s hall','a small carved hall with painted doorposts, a harp leaning by the door, benches round a fire pit outside for telling sagas'),
      HW('baker','Bakehouse','a cottage with a big domed stone bread oven beside it, loaves cooling on a board, a wheelbarrow of firewood')]),
    {id:'sc_hamlet_homes',wave:75,fam:'village',kind:'bld',cols:3,rows:2,size:'1536x1024',refs:['sc_vill_houses'],title:'Hamlet homes and yards — the cottages of a newly settled hamlet, fresh and new, in the same style, size and view as the village houses in the reference, each alone on a transparent background, no text',items:[
      ['hh_new_a','New cottage','a small new timber cottage, fresh pale wood and a bright turf roof, flowers just planted by the door',136,240],
      ['hh_new_b','New longhouse','a short new longhouse with a turf roof and smoke from the roof hole, a bench by the door',200,240],
      ['hh_new_c','New stone cottage','a small new stone cottage with a thatched roof and a little vegetable patch',136,240],
      ['hh_well','Hamlet well','a round stone well with a little roof and a bucket, a few flowers round it',90,120],
      ['hh_yard','Children\'s play yard','a swing hung from a wooden frame, a seesaw and a little straw target with wooden toy swords, on grass',150,120],
      ['hh_cart','Settler\'s cart','a wooden handcart loaded with bundles, a basket, a chicken coop and a child\'s doll on top',110,90]]}]);
  // ═══ wave 76: the saga panels, first 11 of doc 30 §11 (answer: "Order the first 11") — the opening (the twins) and the old disasters ═══
  ZSCN.WAVES[76]='Round 68 — saga panels: the opening (the twins) and the old disasters';
  // round 70 (Kris: "anytime we show a group of people, let's make them more mixed or blended race as opposed to all white folks, but OK to have about half that are racially white")
  var MIX=' The villagers are people of many backgrounds: about half white, the rest a mix of Black, East Asian, South Asian, Middle Eastern, Indigenous, Latino and mixed heritage — varied skin tones, hair and features, all one community';
  var ADULT=' IMPORTANT (round 173): the two twins are the ONLY children in this picture. Every other person is a clearly grown adult — bearded men, grown women, grey-haired elders; nobody small, no teenagers, no young-looking or childlike faces, no children on anyone\'s lap or at anyone\'s side. Keep the bold-outlined, hand-painted storybook cartoon style of the reference panels: never photographic or realistic';
  var SG=function(id,name,desc){ return {id:'sc_'+id,wave:76,fam:'panels',kind:'room',panel:true,cols:1,rows:1,size:'1536x1024',refs:['sc_pn_end_dawn_b','sc_pn_end_home_b'],title:'Saga panel — '+name,items:[[id,name,'a wide cinematic painting in exactly the style, light and finish of the reference panels (but NOT their scene). The land of Runeheim, a Norse fantasy world; '+desc+'. No text',1536,1024]]}; };
  ZSCN.SHEETS=ZSCN.SHEETS.concat([
    SG('pn_saga_cradles','The Empty Cradles','the Long Quiet: inside a dim timber longhouse, a row of empty wooden cradles, a grey-haired woman sitting beside them with her head bowed, cold ash in the hearth, grey light through the smoke-hole'),
    SG('pn_saga_storm','The Storm on the Runestones','the worst storm anyone remembered, at night over green rolling grasslands: forks of blue-white lightning striking a line of tall grey runestones one after another, each one flaring rune-blue where it is struck'),
    SG('pn_saga_basket','The Basket on the Lake','dawn after the storm: a woven reed basket drifting out of the mist on a calm wide lake toward a little wooden harbour, two tiny swaddled babies asleep in it (the twins: one with a little tuft of AUBURN hair, the other with dark brown hair — neither baby has white, gray or blond hair), a soft rune-blue glow from the basket; on the pier a few grown fishermen and two old women pointing and holding their hands to their faces — only adults on the pier.'+MIX+'.'+ADULT),
    SG('pn_saga_raised','The Village Raises the Twins','a warm cosy scene in a small Norse lakeside village: two toddlers, a girl and a boy (the ONLY children in the picture — no other children at all), being fed goat\'s milk from a horn by kind grown-up and old villagers round a hearth, a goat looking on, the whole village fond of them.'+MIX+'.'+ADULT),
    SG('pn_saga_eyes','Eyes Like Runes','the twins as children, a girl and a boy, sitting in the grass of a village green ringed with tall runestones; their eyes glow rune-blue and the runes on the nearest stone light up to answer them while the old villagers watch amazed (the twins are the only children; the watchers are grown-ups and elders).'+MIX+'.'+ADULT),
    SG('pn_saga_sendoff','The Send-off','the village gate at morning, the whole village gathered: one twin (the hero in a green cloak, a staff in hand) setting out down the road, the other twin staying at the gate waving, the elders blessing them.'+MIX),
    SG('pn_saga_ashnight','The Ash Night','long ago: a night of fire and ash over a land of villages, a great fire giant\'s shadow rising out of a volcano on the horizon, burning ash falling like snow, people fleeing, a wall of fire beginning to rise on one side'),
    SG('pn_saga_stonefall','The Stone-Fall','long ago in rocky highlands: the mountains breaking apart around deep mines, a huge cliff tearing open across the land, miners running from the dust, a faint glow deep in the broken stone'),
    SG('pn_saga_blacktide','The Black Tide','long ago in green wetlands: a broad river rising black and swollen from the south, flooding the marsh villages, reed roofs and boats swept away, the black water standing up like a wall'),
    SG('pn_saga_quiet','The Long Quiet','long ago: the last lakeside village in green grasslands in a grey dusk, few lights, old people at their doors, and at the edge of the fields faint pale-blue ghostly figures of the dead drifting at the edge of the lantern light'),
    SG('pn_saga_gate','The Gate Shut','a glimpse, dark and mysterious: high in a white-and-gold citadel in the clouds, a great golden gate swinging shut, and through the narrowing gap a masked figure in a golden mask with one burning eye seated on a high throne; seen only in part')]);
  // ═══ wave 77: five saga panels again, without the hero (round 69, answer Q1: "Redo the 5 without the hero") — they happen long before
  //     the twins were born; the six good panels of wave 76 are the style reference ═══
  ZSCN.WAVES[77]='Round 69 — saga panels redone without the hero: the storm, the Ash Night, the Stone-Fall, the Black Tide, the Long Quiet';
  var NOH='IMPORTANT: this happened long before the twins were born — there is NO hero in this picture: no boy or girl in a green cloak, no young adventurer with a sword, nobody seen from behind in the foreground';
  var SG2=function(id,name,desc){ return {id:'sc_'+id,wave:77,fam:'panels',kind:'room',panel:true,cols:1,rows:1,size:'1536x1024',refs:['sc_pn_saga_cradles','sc_pn_saga_storm_b'],title:'Saga panel — '+name,items:[[id,name,'a wide cinematic painting in exactly the style, light and finish of the reference panels (but NOT their scene). The land of Runeheim, a Norse fantasy world, long ago; '+desc+'. '+NOH+'.'+(/storm/.test(id)?'':MIX)+' No text',1536,1024]]}; };
  ZSCN.SHEETS=ZSCN.SHEETS.concat([
    SG2('pn_saga_storm_b','The Storm on the Runestones','the worst storm anyone remembered, at night over green rolling grasslands: forks of blue-white lightning striking a line of tall grey runestones one after another, each one flaring rune-blue where it is struck; an empty landscape, no people at all'),
    SG2('pn_saga_ashnight_b','The Ash Night','a night of fire and ash over a land of villages: a great fire giant\'s shadow rising out of a volcano on the horizon, burning ash falling like snow, villagers (grown men and women, old folk) fleeing with bundles and carts, a wall of fire beginning to rise on one side'),
    SG2('pn_saga_stonefall_b','The Stone-Fall','rocky highlands: the mountains breaking apart around deep mines, a huge cliff tearing open across the land, bearded miners with lamps and picks running from the dust, a faint glow deep in the broken stone'),
    SG2('pn_saga_blacktide_b','The Black Tide','green wetlands: a broad river rising black and swollen from the south, flooding the marsh villages, reed roofs and boats swept away, the black water standing up like a wall, a few marsh folk on a stilt walkway looking on in horror'),
    SG2('pn_saga_quiet_b','The Long Quiet','the last lakeside village in green grasslands in a grey dusk, few lights, old people at their doors, and at the edge of the fields faint pale-blue ghostly figures of the dead drifting at the edge of the lantern light; quiet and sad, an empty village road')]);
  // ═══ wave 78: the hamlet workshops' furniture, one sheet per trade (round 69, answer H4: "New trade furniture") ═══
  // ═══ wave 79: each freed spirit's keepsake, hung on the back wall of their workshop ═══
  if(typeof ZHAM!=='undefined'){
    ZSCN.WAVES[78]='Round 69 — the hamlet workshops\' furniture: one sheet for each of the twenty trades';
    ZSCN.WAVES[79]='Round 69 — the forty keepsakes on the workshops\' walls';
    ZHAM.ORDER.forEach(function(t){ var T=ZHAM.TRADES[t]; ZSCN.SHEETS.push({id:'sc_hf_'+t,wave:78,fam:'interior',kind:'obj',cols:2,rows:2,size:'1024x1024',refs:['sc_int_1','sc_int_3'],
      title:'Interior furniture — the '+ZHAM.tradeName(t)+'\'s workshop in a little Norse hamlet; the same style, size and view as the interior furniture in the reference, each piece alone on a transparent background, no people, no text',
      items:T.f.map(function(f){ return ['hf_'+t+'_'+f[0],f[1],f[2],f[3],f[4]]; })}); });
    for(var kq=0;kq<5;kq++)ZSCN.SHEETS.push({id:'sc_hk_'+(kq+1),wave:79,fam:'interior',kind:'wall',cols:4,rows:2,size:'1536x1024',refs:['sc_int_wall'],
      title:'Keepsakes on a workshop\'s back wall — small treasured things of people long gone, hung or framed on a wooden wall, seen straight from the front; the same style as the wall decorations in the reference, each alone on a transparent background, no people, no text',
      items:ZHAM.KIN.slice(kq*8,kq*8+8).map(function(K){ return ['hk_'+K[0],'Keepsake of '+K[0].charAt(0).toUpperCase()+K[0].slice(1),K[6],40,40]; })});
  }
  // ═══ wave 80 (round 70): the hamlet homes in more colours (Kris: "only have one cottage, longhouse or stone cottage per hamlet, and we should
  //     change some of the coloration for variety"), and newborns in the midwives' cradles (answer C1) ═══
  ZSCN.WAVES[80]='Round 70 — the hamlet homes in more colours; newborns in their cradles';
  ZSCN.SHEETS=ZSCN.SHEETS.concat([
    {id:'sc_hamlet_homes2',wave:80,fam:'village',kind:'bld',cols:3,rows:2,size:'1536x1024',refs:['sc_hamlet_homes','sc_vill_houses'],title:'Hamlet homes in other colours — EXACTLY the same three buildings as the reference (the new cottage, the new longhouse, the new stone cottage), same shapes, size and view, only their colours changed; each alone on a transparent background, no text',items:[
      ['hh_new_a2','New cottage, blue','the same new timber cottage, but with a slate-blue shingle roof and whitewashed walls with blue shutters',136,240],
      ['hh_new_b2','New longhouse, red','the same new longhouse, but with a red-brown wooden shingle roof and dark tarred plank walls',200,240],
      ['hh_new_c2','New stone cottage, golden','the same new stone cottage, but of warm golden sandstone with a dark green turf roof',136,240],
      ['hh_new_a3','New cottage, ochre','the same new timber cottage, but with ochre-yellow painted walls and a red tile roof',136,240],
      ['hh_new_b3','New longhouse, green','the same new longhouse, but with a moss-green turf roof and pale silvered plank walls',200,240],
      ['hh_new_c3','New stone cottage, grey','the same new stone cottage, but of grey granite with a blue slate roof and a red door',136,240]]},
    {id:'sc_babies',wave:80,fam:'interior',kind:'obj',cols:4,rows:1,size:'1536x1024',refs:['sc_int_1','sc_hf_midwife'],title:'Newborns — the first babies of a new age, in the same style, size and view as the interior furniture in the reference, each alone on a transparent background, no text',items:[
      ['hb_cradle_a','Cradle with a sleeping baby','a carved wooden cradle with a sleeping newborn baby with light skin, wrapped in a blue blanket',48,36],
      ['hb_cradle_b','Cradle with a sleeping baby','a carved wooden cradle with a sleeping newborn baby with dark brown skin, wrapped in a yellow blanket',48,36],
      ['hb_cradle_c','Cradle with a waking baby','a woven basket cradle with a newborn baby with warm light-brown skin waving a tiny fist, a green blanket',48,36],
      ['hb_cradle_d','Cradle with twins','a wide wooden cradle with two sleeping newborn babies with olive skin under one red blanket',56,38]]}]);
  if(ZSCN.expand)ZSCN.expand();
})();

