// 99b-lab-todo146.js — round 146 (Kris: "i dont' see where the items you need … float these in the lab, or highlight in waiting for picks at the top.
// i can't scroll down if they are lower in that drop down"): the open decisions of this round lead the "Waiting for your picks" list, each with
// "Go →" straight to it; the list itself now scrolls when it is taller than the screen.
(function(){ if(typeof LTODO==='undefined')return;
  var P=function(k){ return (typeof LabApp!=='undefined'&&LabApp.picks&&LabApp.picks[k])||{}; }, picked=function(k){ var v=P(k).verdict; return v==='pick'||v==='cut'; };
  var go=function(tab,k){ return function(){ LTODO.goTo(tab,k.indexOf('flow146-')===0?'.w4-c':'[data-k="'+k+'"]',0); }; };
  var A=[      /* round 155: this round's tab leads */
    ['t155_godot','⭐ Godot or Phaser 4: four scenes side by side — your verdict','Round 155 tab','r155','r155-g_feast',['r155-g_verdict','r155-g_port']],
    ['t155_v4','⭐ The game on Phaser 4 now: try it (?fps=1), anything different?','Round 155 tab → top','r155','r155-v4',['r155-v4']],
    ['t155_title','The title, take 4 (the animals moving) — switch it on?','Round 155 tab','r155','r155-title',['r155-title']],
    ['t155_built','Round 155: the Hall of Deeds, the library, the hall lit, normal maps, the cut-out rig','Round 155 tab','r155','r155-hall',['r155-hall','r155-library','r155-look_hall','r155-normals','r155-rig']],
    ['t146_flow','Flow: review every prompt before making the rest','Flow: every prompt tab → top (open each cut-scene)','flow138','flow146-01_opening_both',['flow146-01_opening_both']]];
  var mine=A.map(function(a){ return {id:a[0],label:a[1],where:a[2],done:function(){ return a[5].some(picked); },go:go(a[3],a[4])}; });
  var ids=mine.map(function(o){ return o.id; }); LTODO.L=mine.concat(LTODO.L.filter(function(o){ return ids.indexOf(o.id)<0; }));
  var st=document.createElement('style'); st.textContent='#lab-todo-pop{max-height:calc(100vh - 120px);overflow-y:auto;overscroll-behavior:contain}'; document.head.appendChild(st);
  setTimeout(function(){ try{ if(LabApp&&LabApp.renderTabs)LabApp.renderTabs(); }catch(e){} },500); })();
