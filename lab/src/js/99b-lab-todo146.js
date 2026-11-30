// 99b-lab-todo146.js — round 146 (Kris: "i dont' see where the items you need … float these in the lab, or highlight in waiting for picks at the top.
// i can't scroll down if they are lower in that drop down"): the open decisions of this round lead the "Waiting for your picks" list, each with
// "Go →" straight to it; the list itself now scrolls when it is taller than the screen.
(function(){ if(typeof LTODO==='undefined')return;
  var P=function(k){ return (typeof LabApp!=='undefined'&&LabApp.picks&&LabApp.picks[k])||{}; }, picked=function(k){ var v=P(k).verdict; return v==='pick'||v==='cut'; };
  var go=function(tab,k){ return function(){ LTODO.goTo(tab,k.indexOf('flow146-')===0?'.w4-c':'[data-k="'+k+'"]',0); }; };
  var A=[
    ['t147b_sites','⭐ Sites: Fernheim, Cragland and Cinderheim remade — play them, ✓ or note each','Adventure sites tab → top box','sites145','sites147b-frost_cathedral',['sites147b-frost_cathedral','sites147b-lake_ring','sites147b-observatory','sites147b-bone_pit','sites147b-dawn_sanctum','sites147b-lava_archipelago']],
    ['t147b_others','Sites: the 32 mage towers, castles and isles in the new format','Adventure sites tab → top box','sites145','sites147b-others',['sites147b-others']],
    ['t147b_arch','Sites: the archive of the old sites','Adventure sites tab → top box','sites145','sites147b-archive',['sites147b-archive']],
    ['t147_gate','Sites: the side adventures no longer seal the boss sites — ✓ or ✗','Adventure sites tab → top box','sites145','sites147-sidegate',['sites147-sidegate']],
    ['t146_len','⭐ Sites: ✓ the lengths by realm and importance','Adventure sites tab → top box, item 1','sites145','sites146-len',['sites146-len']],
    ['t146_out','⭐ Sites: pick an outside-the-walls concept (layered depth / the walls are the world)','Adventure sites tab → top box, item 2','sites145','sites146-out2',['sites146-out2','sites146-out4']],
    ['t146_mark','⭐ Sites: how to tell the realm\'s sites from the bonus sites (A–E)','Rewards map tab → top','rewards146','rewards146-mark_a',['rewards146-mark_a','rewards146-mark_b','rewards146-mark_c','rewards146-mark_d','rewards146-mark_e']],
    ['t146_slim','Gauges: S1 / S2 / S3 slimness (your rune obelisk re-cut)','Health, mana & experience bars tab → top','hud145','hud146-slim_s1',['hud146-slim_s1','hud146-slim_s2','hud146-slim_s3','hud146-slim_orig']],
    ['t146_xp','Gauges: the gold experience gauge','Health, mana & experience bars tab → top','hud145','hud146-xpgauge',['hud146-xpgauge']],
    ['t146_title','The moving title in frames','Title screen tab → top','title145','title146-frames',['title146-frames']],
    ['t146_fire','The feast hall fire, take 3','To review tab → first card','rev146','rev146-fire3',['rev146-fire3']],
    ['t146_flow','Flow: review every prompt before making the rest','Flow: every prompt tab → top (open each cut-scene)','flow138','flow146-01_opening_both',['flow146-01_opening_both']]];
  A=A.filter(function(a){ return ['t146_len','t146_out','t146_mark'].indexOf(a[0])<0; });      /* round 147: those three are decided */
  var mine=A.map(function(a){ return {id:a[0],label:a[1],where:a[2],done:function(){ return a[5].some(picked); },go:go(a[3],a[4])}; });
  var ids=mine.map(function(o){ return o.id; }); LTODO.L=mine.concat(LTODO.L.filter(function(o){ return ids.indexOf(o.id)<0; }));
  var st=document.createElement('style'); st.textContent='#lab-todo-pop{max-height:calc(100vh - 120px);overflow-y:auto;overscroll-behavior:contain}'; document.head.appendChild(st);
  setTimeout(function(){ try{ if(LabApp&&LabApp.renderTabs)LabApp.renderTabs(); }catch(e){} },500); })();
