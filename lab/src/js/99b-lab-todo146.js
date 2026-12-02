// 99b-lab-todo146.js — round 146 (Kris: "i dont' see where the items you need … float these in the lab, or highlight in waiting for picks at the top.
// i can't scroll down if they are lower in that drop down"): the open decisions of this round lead the "Waiting for your picks" list, each with
// "Go →" straight to it; the list itself now scrolls when it is taller than the screen.
(function(){ if(typeof LTODO==='undefined')return;
  var P=function(k){ return (typeof LabApp!=='undefined'&&LabApp.picks&&LabApp.picks[k])||{}; }, picked=function(k){ var v=P(k).verdict; return v==='pick'||v==='cut'; };
  var go=function(tab,k){ return function(){ LTODO.goTo(tab,k.indexOf('flow146-')===0?'.w4-c':'[data-k="'+k+'"]',0); }; };
  var A=[      /* round 151: this round's tabs lead */
    ['t151_in','⭐ The paintings that came in — zoom in and comment (title layers: switch on?)','Round 151 tab → "The paintings that came in"','r151','r151-in_title',['r151-in_pz','r151-in_title','r151-in_toila','r151-in_toilb','r151-in_flee','r151-in_gs']],
    ['t151_eco','⭐ The economy, deeper: an in-between gold option and the replay rules','Economy, deeper tab','eco151','eco151-purse',['eco151-light','eco151-purse','eco151-mid','eco151-ab','eco151-rep_twice','eco151-rep_purse','eco151-rep_world','eco151-rep_xp']],
    ['t151_seq','⭐ The sites remade again + the sequence puzzles (winches, bridges, mirrors, rune grid)','Round 151 tab → "The sites, remade again"','r151','r151-lay_v2',['r151-lay_v2','r151-sq_winch','r151-sq_bridges','r151-sq_mirror','r151-sq_grid','r151-sq_big']],
    ['t151_built','Round 151: try what was built (XP, speed, sprint, chase, the stairs, glory tally)','Round 151 tab → "Built this round"','r151','r151-spd',['r151-xp','r151-spd','r151-sprint','r151-notice','r151-stairs','r151-glory','r151-tome','r151-notes']],
    ['t150_fire','⭐ The feast hall fire: all seven takes — now 🔍 zoom + comment on each','Round 150 tab → "every take side by side"','r150','r150-fire_t7',['r150-fire_t1','r150-fire_t2','r150-fire_t3','r150-fire_t4','r150-fire_t5','r150-fire_t6','r150-fire_t7']],
    ['t146_flow','Flow: review every prompt before making the rest','Flow: every prompt tab → top (open each cut-scene)','flow138','flow146-01_opening_both',['flow146-01_opening_both']]];
  var mine=A.map(function(a){ return {id:a[0],label:a[1],where:a[2],done:function(){ return a[5].some(picked); },go:go(a[3],a[4])}; });
  var ids=mine.map(function(o){ return o.id; }); LTODO.L=mine.concat(LTODO.L.filter(function(o){ return ids.indexOf(o.id)<0; }));
  var st=document.createElement('style'); st.textContent='#lab-todo-pop{max-height:calc(100vh - 120px);overflow-y:auto;overscroll-behavior:contain}'; document.head.appendChild(st);
  setTimeout(function(){ try{ if(LabApp&&LabApp.renderTabs)LabApp.renderTabs(); }catch(e){} },500); })();
