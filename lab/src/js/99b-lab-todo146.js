// 99b-lab-todo146.js — round 146 (Kris: "i dont' see where the items you need … float these in the lab, or highlight in waiting for picks at the top.
// i can't scroll down if they are lower in that drop down"): the open decisions of this round lead the "Waiting for your picks" list, each with
// "Go →" straight to it; the list itself now scrolls when it is taller than the screen.
(function(){ if(typeof LTODO==='undefined')return;
  var P=function(k){ return (typeof LabApp!=='undefined'&&LabApp.picks&&LabApp.picks[k])||{}; }, picked=function(k){ var v=P(k).verdict; return v==='pick'||v==='cut'; };
  var go=function(tab,k){ return function(){ LTODO.goTo(tab,k.indexOf('flow146-')===0?'.w4-c':'[data-k="'+k+'"]',0); }; };
  var A=[      /* round 150: this round's tab leads */
    ['t150_fire','⭐ The feast hall fire: all seven takes side by side — say what you like in each','Round 150 tab → "every take side by side"','r150','r150-fire_t7',['r150-fire_t1','r150-fire_t2','r150-fire_t3','r150-fire_t4','r150-fire_t5','r150-fire_t6','r150-fire_t7']],
    ['t150_site','⭐ The new site screen (Tab) and the replay rewards','Round 150 tab → "The new screen at an adventure site"','r150','r150-site_screen',['r150-site_screen','r150-site_replay','r150-site_lock']],
    ['t150_glory','⭐ Glory: the marks (A / B / C), the load-screen tally, the Glory room','Round 150 tab → "Glory"','r150','r150-glory_a',['r150-glory_a','r150-glory_b','r150-glory_c','r150-glory_load','r150-glory_room']],
    ['t150_hard','⭐ Harder sites and puzzles — pick the ideas','Round 150 tab → "harder adventure sites"','r150','r150-hard_alpha',['r150-hard_alpha','r150-hard_multi','r150-hard_combo','r150-hard_state','r150-hard_timed','r150-hard_quiet','r150-hard_wardens']],
    ['t150_lay','⭐ Layouts: building shapes, the deep, bigger floors','Round 150 tab → "larger, more complex floors"','r150','r150-lay_build',['r150-lay_build','r150-lay_deep','r150-lay_size']],
    ['t150_stair','⭐ The crowd at the stairs (A / B / C)','Round 150 tab → "The crowd at the stairs"','r150','r150-stair_crowd',['r150-stair_crowd','r150-stair_warden','r150-stair_horn']],
    ['t150_spd','⭐ Monsters\' speed, sprint and chase','Round 150 tab → "faster monsters"','r150','r150-spd_spread',['r150-spd_spread','r150-spd_sprint','r150-spd_notice','r150-spd_wildkeep']],
    ['t150_eco','⭐ The economy: XP by realm, falloff, gold A / B / C, new things to buy','Round 150 tab → "The economy looked at again"','r150','r150-eco_xp',['r150-eco_xp','r150-eco_falloff','r150-eco_gold_a','r150-eco_gold_b','r150-eco_gold_c','r150-eco_sinks']],
    ['t150_built','Round 150: try what was built (stamps, gauges, forges, bodies, the title, the pieces)','Round 150 tab → top','r150','r150-stamps',['r150-stamps','r150-gauges','r150-hold','r150-rise','r150-strength','r150-floors','r150-bodies','r150-pzpaint','r150-title']],
    ['t146_flow','Flow: review every prompt before making the rest','Flow: every prompt tab → top (open each cut-scene)','flow138','flow146-01_opening_both',['flow146-01_opening_both']]];
  var mine=A.map(function(a){ return {id:a[0],label:a[1],where:a[2],done:function(){ return a[5].some(picked); },go:go(a[3],a[4])}; });
  var ids=mine.map(function(o){ return o.id; }); LTODO.L=mine.concat(LTODO.L.filter(function(o){ return ids.indexOf(o.id)<0; }));
  var st=document.createElement('style'); st.textContent='#lab-todo-pop{max-height:calc(100vh - 120px);overflow-y:auto;overscroll-behavior:contain}'; document.head.appendChild(st);
  setTimeout(function(){ try{ if(LabApp&&LabApp.renderTabs)LabApp.renderTabs(); }catch(e){} },500); })();
