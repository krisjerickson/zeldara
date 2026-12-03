// 99b-lab-todo146.js — round 146 (Kris: "i dont' see where the items you need … float these in the lab, or highlight in waiting for picks at the top.
// i can't scroll down if they are lower in that drop down"): the open decisions of this round lead the "Waiting for your picks" list, each with
// "Go →" straight to it; the list itself now scrolls when it is taller than the screen.
(function(){ if(typeof LTODO==='undefined')return;
  var P=function(k){ return (typeof LabApp!=='undefined'&&LabApp.picks&&LabApp.picks[k])||{}; }, picked=function(k){ var v=P(k).verdict; return v==='pick'||v==='cut'; };
  var go=function(tab,k){ return function(){ LTODO.goTo(tab,k.indexOf('flow146-')===0?'.w4-c':'[data-k="'+k+'"]',0); }; };
  var A=[      /* round 151: this round's tabs lead */
    ['t152_title','⭐ The title, take 2 — switch it on? (and which glory marks stay)','Round 152 tab → top','r152','r152-title',['r152-title','r152-marks']],
    ['t152_built','Round 152: try the site screen (Tab at a site), the sprint by kind, the wardens, the gold','Round 152 tab','r152','r152-site',['r152-site','r152-sprint','r152-wardens','r152-gold']],
    ['t150_fire','⭐ The feast hall fire: all seven takes — now 🔍 zoom + comment on each','Round 150 tab → "every take side by side"','r150','r150-fire_t7',['r150-fire_t1','r150-fire_t2','r150-fire_t3','r150-fire_t4','r150-fire_t5','r150-fire_t6','r150-fire_t7']],
    ['t146_flow','Flow: review every prompt before making the rest','Flow: every prompt tab → top (open each cut-scene)','flow138','flow146-01_opening_both',['flow146-01_opening_both']]];
  var mine=A.map(function(a){ return {id:a[0],label:a[1],where:a[2],done:function(){ return a[5].some(picked); },go:go(a[3],a[4])}; });
  var ids=mine.map(function(o){ return o.id; }); LTODO.L=mine.concat(LTODO.L.filter(function(o){ return ids.indexOf(o.id)<0; }));
  var st=document.createElement('style'); st.textContent='#lab-todo-pop{max-height:calc(100vh - 120px);overflow-y:auto;overscroll-behavior:contain}'; document.head.appendChild(st);
  setTimeout(function(){ try{ if(LabApp&&LabApp.renderTabs)LabApp.renderTabs(); }catch(e){} },500); })();
