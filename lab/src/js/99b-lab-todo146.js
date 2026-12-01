// 99b-lab-todo146.js — round 146 (Kris: "i dont' see where the items you need … float these in the lab, or highlight in waiting for picks at the top.
// i can't scroll down if they are lower in that drop down"): the open decisions of this round lead the "Waiting for your picks" list, each with
// "Go →" straight to it; the list itself now scrolls when it is taller than the screen.
(function(){ if(typeof LTODO==='undefined')return;
  var P=function(k){ return (typeof LabApp!=='undefined'&&LabApp.picks&&LabApp.picks[k])||{}; }, picked=function(k){ var v=P(k).verdict; return v==='pick'||v==='cut'; };
  var go=function(tab,k){ return function(){ LTODO.goTo(tab,k.indexOf('flow146-')===0?'.w4-c':'[data-k="'+k+'"]',0); }; };
  var A=[      /* round 149: this round's tab leads */
    ['t149b_title','⭐ The title moving in layers (one still painting + small painted loops) — pick the parts','Round 149 tab → top, "The title moving in layers"','r149','r149-tl_base',['r149-tl_base','r149-tl_animals','r149-tl_mill','r149-tl_floes','r149-tl_falls','r149-tl_aurora','r149-tl_new']],
    ['t149b_fire','The feast hall fire, take 6 (rising out of the bowls)','Round 149 tab → top','r149','r149b-fire',['r149b-fire']],
    ['t149b_cab','In: every site\'s own cabinet and rune-stone, and the great spirits','Round 149 tab → top','r149','r149b-cab_realm',['r149b-cab_realm','r149b-cab_others','r149b-great']],
    ['t149_boss','⭐ Harder bosses: open windows, per difficulty, the forge-masters, Surtharn and Solmyrk','Round 149 tab → "Harder bosses"','r149','r149-boss_open',['r149-boss_open','r149-boss_diff','r149-boss_pattern','r149-boss_forge','r149-boss_forge_b','r149-boss_surt']],
    ['t149_arena','⭐ Every phase in its own arena + the great boss stair','Round 149 tab → "Every phase in its own arena"','r149','r149-arena_stair',['r149-arena_stair','r149-arena_build','r149-arena_flee']],
    ['t149_rise','⭐ Forges: how should they rise? (A / B / C)','Round 149 tab → Check 2','r149','r149-rise_a',['r149-rise_a','r149-rise_b','r149-rise_c']],
    ['t149_forge','⭐ Forges and Muspelheim in the new format — pick each part','Round 149 tab → "The forges and Muspelheim"','r149','r149-forge_len',['r149-forge_len','r149-forge_layout','r149-forge_trial','r149-forge_secret','r149-musp_halls','r149-forge_ent']],
    ['t149_toil','⭐ The toiling spirits: their painted look (A / B / C)','Round 149 tab → "The spirits toiling"','r149','r149-toil_a',['r149-toil_a','r149-toil_b','r149-toil_c']],
    ['t149_trials','⭐ The fairy trials re-proposed (10)','Round 149 tab → "The fairy trials"','r149','r149-trial_f1_1',['r149-trial_f1_1','r149-trial_f1_4','r149-trial_f1_5','r149-trial_f2_3','r149-trial_f2_5','r149-trial_f3_3','r149-trial_f4_2','r149-trial_f4_4','r149-trial_f4_5','r149-trial_mon']],
    ['t149_flat','2.5D: where else (floor pieces, puzzle tiles, world, shadows)','Round 149 tab → "Where else the 2.5D view"','r149','r149-flat_floor',['r149-flat_floor','r149-flat_pz','r149-flat_world','r149-flat_shadow','r149-flat_title']],
    ['t149_flee','Retreats for the forge-masters, Surtharn and Solmyrk?','Round 149 tab → Check 3','r149','r149-flee_more',['r149-flee_more']],
    ['t149_film','The title film: your 12 frames — ✓, or the steadier layered way','Round 149 tab → "The title film"','r149','r149-film',['r149-film','r149-film_b']],
    ['t149_built','Round 149: try what was built (rugs, keys, map, saves, gauges, slots, title, XP)','Round 149 tab → top','r149','r149-rugs',['r149-nokey','r149-map','r149-toil','r149-rugs','r149-saves','r149-faces','r149-gauges','r149-slotfilter','r149-titlehold','r149-skyport','r149-xp','r149-eco']],
    ['t146_flow','Flow: review every prompt before making the rest','Flow: every prompt tab → top (open each cut-scene)','flow138','flow146-01_opening_both',['flow146-01_opening_both']]];
  var mine=A.map(function(a){ return {id:a[0],label:a[1],where:a[2],done:function(){ return a[5].some(picked); },go:go(a[3],a[4])}; });
  var ids=mine.map(function(o){ return o.id; }); LTODO.L=mine.concat(LTODO.L.filter(function(o){ return ids.indexOf(o.id)<0; }));
  var st=document.createElement('style'); st.textContent='#lab-todo-pop{max-height:calc(100vh - 120px);overflow-y:auto;overscroll-behavior:contain}'; document.head.appendChild(st);
  setTimeout(function(){ try{ if(LabApp&&LabApp.renderTabs)LabApp.renderTabs(); }catch(e){} },500); })();
