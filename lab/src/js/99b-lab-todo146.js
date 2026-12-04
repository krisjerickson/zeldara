// 99b-lab-todo146.js — round 146 (Kris: "i dont' see where the items you need … float these in the lab, or highlight in waiting for picks at the top.
// i can't scroll down if they are lower in that drop down"): the open decisions of this round lead the "Waiting for your picks" list, each with
// "Go →" straight to it; the list itself now scrolls when it is taller than the screen.
(function(){ if(typeof LTODO==='undefined')return;
  var P=function(k){ return (typeof LabApp!=='undefined'&&LabApp.picks&&LabApp.picks[k])||{}; }, picked=function(k){ var v=P(k).verdict; return v==='pick'||v==='cut'; };
  var go=function(tab,k){ return function(){ LTODO.goTo(tab,k.indexOf('flow146-')===0?'.w4-c':'[data-k="'+k+'"]',0); }; };
  var A=[      /* round 156: this round's tab leads */
    ['t156_light','⭐ The light plan: six little scenes, walls with height — switch it on?','Round 156 tab','r156','r156-s_braziers',['r156-fx_on','r156-fx_part']],
    ['t156_walls','Walls with height — painted fronts, taller, or keep?','Round 156 tab','r156','r156-walls',['r156-wall_paint','r156-wall_tall','r156-wall_keep']],
    ['t156_title','The title, take 5 (60 s, three movements) — switch it on?','Round 156 tab','r156','r156-title',['r156-title']],
    ['t156_spine','Spine: wait, Essential or Professional?','Round 156 tab','r156','r156-spine_wait',['r156-spine_wait','r156-spine_ess','r156-spine_pro']],
    ['t156_built','Round 156: the feast hall lighter, the village at night, the smooth rig, your Gemini frames','Round 156 tab','r156','r156-feast',['r156-feast','r156-village','r156-rig','r156-frames']],
    ['t146_flow','Flow: review every prompt before making the rest','Flow: every prompt tab → top (open each cut-scene)','flow138','flow146-01_opening_both',['flow146-01_opening_both']]];
  var mine=A.map(function(a){ return {id:a[0],label:a[1],where:a[2],done:function(){ return a[5].some(picked); },go:go(a[3],a[4])}; });
  var ids=mine.map(function(o){ return o.id; }); LTODO.L=mine.concat(LTODO.L.filter(function(o){ return ids.indexOf(o.id)<0; }));
  var st=document.createElement('style'); st.textContent='#lab-todo-pop{max-height:calc(100vh - 120px);overflow-y:auto;overscroll-behavior:contain}'; document.head.appendChild(st);
  setTimeout(function(){ try{ if(LabApp&&LabApp.renderTabs)LabApp.renderTabs(); }catch(e){} },500); })();
