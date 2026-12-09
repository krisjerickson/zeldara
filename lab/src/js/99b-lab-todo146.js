// 99b-lab-todo146.js — round 146 (Kris: "i dont' see where the items you need … float these in the lab, or highlight in waiting for picks at the top.
// i can't scroll down if they are lower in that drop down"): the open decisions of this round lead the "Waiting for your picks" list, each with
// "Go →" straight to it; the list itself now scrolls when it is taller than the screen.
(function(){ if(typeof LTODO==='undefined')return;
  var P=function(k){ return (typeof LabApp!=='undefined'&&LabApp.picks&&LabApp.picks[k])||{}; }, picked=function(k){ var v=P(k).verdict; return v==='pick'||v==='cut'; };
  var go=function(tab,k){ return function(){ LTODO.goTo(tab,k.indexOf('flow146-')===0?'.w4-c':'[data-k="'+k+'"]',0); }; };
  var A=[      /* round 157: the lighting plan leads, then round 156's open asks */
    ['t171_video','⭐ Round 171: the opening as one cut-scene (Gemini video) — good?','Round 171 tab → top','r171','r171-video',["r171-video", "r171-v_pn_saga_cradles", "r171-v_pn_saga_storm_b", "r171-v_pn_saga_basket", "r171-v_pn_saga_raised", "r171-v_pn_saga_eyes"]],
    ['t171_sites','⭐ Round 171: your twenty layouts built, every interaction back — ✓ each','Round 171 tab → the sites','r171','r171-silverwood',["r171-silverwood", "r171-sunken_courtyard", "r171-elven_library", "r171-hyrule_keep", "r171-mushroom_forest", "r171-frost_cathedral", "r171-lake_ring", "r171-moonglass", "r171-crystal_grotto", "r171-root_hollow", "r171-observatory", "r171-bone_pit", "r171-sky_cloister", "r171-rivendell", "r171-pillared_hall", "r171-dawn_sanctum", "r171-lava_archipelago", "r171-reflecting_hall", "r171-boulder_field", "r171-spiral_chasm"]],
    ['t171_re','⭐ Round 171: your round-170 notes, reproposed','Round 171 tab → the reproposals','r171','r171-re_p_runa',["r171-re_p_runa", "r171-re_p_sky", "r171-re_so14___x_relic", "r171-re_x_camp", "r171-re_x_castle", "r171-re_gate"]],
    ['t171b_bars','⭐ Round 171b: the boss bars reproposed (C1–C8)','Round 171b tab → the bars','r171b','r171b-c_leak',["r171b-c_leak", "r171b-c_full", "r171b-c_fam", "r171b-c_skill", "r171b-c_all", "r171b-c_more", "r171b-c_order", "r171b-c_size"]],
    ['t171b_sol','⭐ Round 171b: Solmyrk — Light only Godsbane breaks (5 / 5 / 7), his host (G1–G9)','Round 171b tab → Solmyrk','r171b','r171b-g_two',["r171b-g_two", "r171b-g_pips", "r171b-g_cd", "r171b-g_block", "r171b-g_bars", "r171b-g_hp", "r171b-g_host", "r171b-g_mask", "r171b-g_full"]],
    ['t171b_bal','⭐ Round 171b: the strength, damage and armor rebalance (B1–B8)','Round 171b tab → the rebalance','r171b','r171b-b_cut',["r171b-b_cut", "r171b-b_lv", "r171b-b_ring", "r171b-b_cd", "r171b-b_floor", "r171b-b_fam", "r171b-b_pot", "r171b-b_moments"]],
    ['t171_done','Round 171: the fixes (Muspelheim, forges, trials, bow, crypt, overworld, Asgard)','Round 171 tab → Built and fixed','r171','r171-done',['r171-done']],
    ['t169_sites','⭐ Round 169: all twenty realm sites on bigger floors — every floor mapped','Round 169 tab → top','r169','r169-sites',['r169-sites']],
    ['t169_video','⭐ Round 169: a whole cut-scene with the Gemini video API — go?','Round 169 tab → the cut-scene plan','r169','r169-video',['r169-video']],
    ['t168_sites','⭐ Round 168: the sites and the whole road to the end — simpler, better side rewards (✓ each)','Round 168 tab → Map 1','r168','r168-p_gold',['r168-entry','r168-p_gold','r168-p_heart','r168-p_sky','r168-p_dragon','r168-p_mira','r168-p_runa','r168-p_clean','r168-x_armor','r168-x_castle','r168-x_fairy','r168-x_camp','r168-x_alpha','r168-x_bounty','r168-x_villager','r168-x_crypt','r168-x_relic','r168-x_sky','r168-x_deeds']],
    ['t168_first','⭐ Round 168: the first ten minutes and every place — the recommendations','Round 168 tab → Map 2','r168','r168-f_wolf',['r168-f_wolf','r168-f_errands','r168-f_twin','r168-f_goal','r168-f_pia','r168-f_stable','r168-f_places','r168-f_hallvard']],
    ['t167_props','⭐ Round 167: re-save the pages? the road pieces, the town at size B with funding','Round 167 tab → This round\'s proposals','r167','r167-roads',['r167-resave','r167-roads','r167-town']],
    ['t167_fixes','Round 167: the docks, the crypt\'s guardians, the Yule Tree, the loads — check','Round 167 tab → top','r167','r167-fixes',['r167-fixes','r167-pier','r167-docks','r167-crypt1','r167-yule','r167-loads']],
    ['t166_loads','⭐ Round 166: the load audit — faster still (✓ the proposals)','Round 166 tab → Faster still','r166','r166-l_area',['r166-l_area','r166-l_boss','r166-l_logo','r166-l_site','r166-l_cache','r166-l_small']],
    ['t166_size','⭐ The town\'s size: as planned, a quarter wider, or half again','Round 166 tab → The town\'s size','r166','r166-v_b',['r166-v_a','r166-v_b','r166-v_c']],
    ['t166_sigil','⭐ The sigil stones — the video','Round 166 tab → The sigil stones','r166','r166-sigil',['r166-sigil']],
    ['t166_fixes','Round 166: your asks this round — check','Round 166 tab → top','r166','r166-fixes',['r166-fixes']],
    ['t165_town','⭐ Round 165: the season pieces and funding the town (Village Lab) — pick','Round 165 tab → The season pieces and funding','r165','r165-season',['r165-season','r165-fund']],
    ['t165_sigil','⭐ The sigil stones — the rules as planned','Round 165 tab → The sigil stones','r165','r165-sigil',['r165-sigil']],
    ['t165_fixes','Round 165: the clock tower, the Relic Hall, the long pier — check','Round 165 tab → top','r165','r165-fixes',['r165-fixes']],
    ['t164_village','⭐ Round 164: the village plan — pick each part (the deep dive is the Village Lab)','Round 164 tab → The village plan','r164','r164-v_layout',['r164-v_layout','r164-v_growth','r164-v_balance','r164-v_landmarks','r164-v_roads','r164-v_night','r164-v_festivals','r164-v_rich']],
    ['t164_sites','⭐ Every adventure site proposed in one go — layouts, puzzles, sizes','Round 164 tab → Every adventure site','r164','r164-sites',['r164-sites']],
    ['t164_gate','⭐ Four sites before the next realm — pick one of four ways','Round 164 tab → Four sites','r164','r164-gate_key',['r164-gate_key','r164-gate_sigils','r164-gate_chain','r164-gate_lanterns']],
    ['t164_birds','⭐ The title\'s birds: greylag goose or common crane','Round 164 tab → The birds','r164','r164-bird_goose',['r164-bird_goose','r164-bird_crane','r164-bird_both']],
    ['t164_fixes','Round 164: your round-163 notes done — check','Round 164 tab → top','r164','r164-fixes',['r164-fixes']],
    ['t163_sites','⭐ Round 163: the Gildenmark sites made bigger — maps, snapshots, the drawbridge winches','Round 163 tab → The adventure sites','r163','r163-sites',['r163-sites','r163-bridge']],
    ['t163_harbour','⭐ The harbour by stage and the harbour sites\' docks — built, check','Round 163 tab → The harbour','r163','r163-harbour',['r163-harbour','r163-hsites']],
    ['t163_clips','⭐ The title: 43 more clips to make (title_gemini.ps1, ~$12); check the buttons and the logo glow','Round 163 tab → The title clips','r163','r163-clips',['r163-clips','r163-title']],
    ['t163_fixes','Round 163: your round-162 notes done (the hare\'s ear, the watchman\'s lantern…) — check','Round 163 tab → top','r163','r163-fixes',['r163-fixes','r163-watch']],
    ['t162_districts','⭐ Round 162: the lanterns by district — the thesis and the map; the watchman on his round','Round 162 tab → The lanterns by district','r162','r162-districts',['r162-districts','r162-watch']],
    ['t162_clips','⭐ The title\'s creatures as Gemini videos — run title_gemini.ps1 (13 clips, ~$3.64)','Round 162 tab → The title\'s creatures','r162','r162-clips',['r162-clips']],
    ['t162_fixes','Round 162: your round-161 notes done (game speed now, even tree, breath halfway, buttons, logo) — check','Round 162 tab → top','r162','r162-fixes',['r162-fixes','r162-green','r162-village','r162-title']],
    ['t161_boats','⭐ Round 161: the Zola and Zoldor longboats — pick the designs','Round 161 tab → The longboats','r161','r161-b_zola',['r161-b_faering','r161-b_zola','r161-b_zoldor','r161-b_knarr','r161-b_drakkar','r161-b_worldtree','r161-b_build']],
    ['t161_harbour','⭐ The harbour growing each season, and the boat at the end — pick','Round 161 tab → The harbour','r161','r161-h_1',['r161-h_1','r161-h_2','r161-h_3','r161-h_4','r161-h_5','r161-endboat']],
    ['t161_fixes','Round 161: the calmer village at night, the watchman, the title — check','Round 161 tab → top','r161','r161-fixes',['r161-fixes']],
    ['t160_fixes','⭐ Round 160: your round-159 notes done — the village at night, the title; rerun the benchmark (Ctrl+F5 first)','Rounds 157–160 tab → top','r157','r160-fixes',['r160-fixes']],
    ['t160_pick','⭐ Pick from the new paintings: village lanterns, torches, the lighthouse, the shades','Rounds 157–160 tab → Pick','r157','r160-vl159_lamps',['r160-vl159_lamps','r160-vl159_torches','r160-lh159','r160-sh159']],
    ['t159_size','⭐ Round 159: the game\'s download size (~1.06 GB) — keep the rules? which cut-scene quality?','Rounds 157–160 tab → The download size','r157','r159-size',['r159-size','r159-v720av1','r159-v720h264','r159-v1080av1','r159-v1080h264']],
    ['t159_lights','⭐ Pick the light sources and wall fronts (128 pictures, by number)','Rounds 157–160 tab → Pick the light sources','r157','r159-lt157_lamps',['r159-lt157_lamps','r159-lt157_sconces','r159-lt157_braziers','r159-wf157_stone']],
    ['t159_village','⭐ The village\'s lights, the northern way — pick the parts','Rounds 157–160 tab → The village\'s lights','r157','r159-vl_homes',['r159-vl_homes','r159-vl_inn','r159-vl_posts','r159-vl_watch','r159-vl_moon']],
    ['t159_fixes','⭐ Round 159 fixes: wall leaks, aurora in water, dungeons halfway, softer lights, the title','Rounds 157–160 tab → top','r157','r159-fixes',['r159-fixes']],
    ['t159_sites','Every site\'s layout — ✓ or notes per site','Adventure sites tab → top','sites145','r159-site_s1_tower',['r159-site_s1_tower','r159-site_s1_dungeon','r159-site_s2_tower']],
    ['t159_prop','Brazier slits, light thieves — proposals','Rounds 157–160 tab → Proposals','r157','r159-p_slits',['r159-p_slits','r159-g_thief']],
    ['t158_bench','⭐ Round 158: run ?bench=1 once more (it now counts hitches) and check the fixes','Rounds 157–160 tab → top','r157','r158-fixes',['r158-fixes']],
    ['t158_layers','⭐ What takes light and what doesn\'t — one decision per layer','Rounds 157–160 tab → Decisions','r157','r158-l_world',['r158-l_mon','r158-l_part','r158-l_shot','r158-l_loot']],
    ['t158_scenes','Lighting for interiors, the Hall of Deeds, islands, sky, volcano games — the plan','Rounds 157–160 tab','r157','r158-sc_int',['r158-sc_int','r158-sc_glory','r158-sc_island','r158-sc_sky','r158-sc_volcano']],
    ['t158_frames','More frames: the plan for the heroes, companions and bosses (504 clips, ~$141) — go?','Rounds 157–160 tab → More frames','r157','r158-frames_go',['r158-frames_go']],
    ['t157_plan','⭐ The lighting plan: A (light), B (medium) or C (comprehensive)?','Round 157 tab','r157','r157-plan_a',['r157-plan_a','r157-plan_b','r157-plan_c']],
    ['t157_qf','⭐ The lighting quick fixes (built): still too dark or too bright anywhere?','Round 157 tab → top','r157','r157-qf',['r157-qf']],
    ['t157_spine','Spine trial: open the heroes (Import Data) — our rig, Essential or Professional?','Round 157 tab → Spine','r157','r157-spine',['r157-spine']],
    ['t157_ideas','Gameplay and drama from light — pick any','Round 157 tab','r157','r157-g_brazier',['r157-g_brazier','r157-g_hints','r157-g_shades','r157-g_lantern','r157-g_night','r157-g_tele','r157-d_intro','r157-d_solmyrk','r157-d_hall','r157-d_aurora','r157-d_storm','r157-d_beam']],
    ['t146_flow','Flow: review every prompt before making the rest','Flow: every prompt tab → top (open each cut-scene)','flow138','flow146-01_opening_both',['flow146-01_opening_both']]];
  var mine=A.map(function(a){ return {id:a[0],label:a[1],where:a[2],done:function(){ return a[5].some(picked); },go:go(a[3],a[4])}; });
  var ids=mine.map(function(o){ return o.id; }); LTODO.L=mine.concat(LTODO.L.filter(function(o){ return ids.indexOf(o.id)<0; }));
  var st=document.createElement('style'); st.textContent='#lab-todo-pop{max-height:calc(100vh - 120px);overflow-y:auto;overscroll-behavior:contain}'; document.head.appendChild(st);
  setTimeout(function(){ try{ if(LabApp&&LabApp.renderTabs)LabApp.renderTabs(); }catch(e){} },500); })();
