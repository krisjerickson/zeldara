// 99b-lab-todo146.js — round 146 (Kris: "i dont' see where the items you need … float these in the lab, or highlight in waiting for picks at the top.
// i can't scroll down if they are lower in that drop down"): the open decisions of this round lead the "Waiting for your picks" list, each with
// "Go →" straight to it; the list itself now scrolls when it is taller than the screen.
(function(){ if(typeof LTODO==='undefined')return;
  var P=function(k){ return (typeof LabApp!=='undefined'&&LabApp.picks&&LabApp.picks[k])||{}; }, picked=function(k){ var v=P(k).verdict; return v==='pick'||v==='cut'; };
  var go=function(tab,k){ return function(){ LTODO.goTo(tab,k.indexOf('flow146-')===0?'.w4-c':'[data-k="'+k+'"]',0); }; };
  var A=[      /* round 154: this round's tab leads */
    ['t154_hall','⭐ The great hall for your glory: pick its name and where it goes','Round 154 tab','r154','r154-name_1',['r154-name_1','r154-name_2','r154-name_3','r154-name_4','r154-name_5']],
    ['t154_looks','⭐ The looks deep dive: Phaser 4, light, motion, Godot — pick what to do','Round 154 tab → the looks','r154','r154-look_v4',['r154-look_v4','r154-look_light','r154-look_alive','r154-look_frames','r154-look_spine','r154-look_normals','r154-look_godot']],
    ['t154_title','The title, take 3b — switch it on?','Round 154 tab','r154','r154-title',['r154-title']],
    ['t154_built','Round 154: the Keeper per floor, the library\'s candelabras','Round 154 tab','r154','r154-keeper',['r154-keeper','r154-library']],
    ['t146_flow','Flow: review every prompt before making the rest','Flow: every prompt tab → top (open each cut-scene)','flow138','flow146-01_opening_both',['flow146-01_opening_both']]];
  var mine=A.map(function(a){ return {id:a[0],label:a[1],where:a[2],done:function(){ return a[5].some(picked); },go:go(a[3],a[4])}; });
  var ids=mine.map(function(o){ return o.id; }); LTODO.L=mine.concat(LTODO.L.filter(function(o){ return ids.indexOf(o.id)<0; }));
  var st=document.createElement('style'); st.textContent='#lab-todo-pop{max-height:calc(100vh - 120px);overflow-y:auto;overscroll-behavior:contain}'; document.head.appendChild(st);
  setTimeout(function(){ try{ if(LabApp&&LabApp.renderTabs)LabApp.renderTabs(); }catch(e){} },500); })();
