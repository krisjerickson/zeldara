// ═══════════════════════════════════════════════════════════════════════
// ║ 79n9-g1-lab-intplan.js — round 145c: THE INTERIORS STUDY (Kris: "study all of the different types of businesses and what their interior
// ║ should look like to make sure we get unique proposals for how each of these building interiors should progress for both seasons and
// ║ seasonal decorations as well as progress to show a more prosperous and developed store of each type"). Data: 79n9-g0-intplan-data.js.
// ║ Per building: ✓ / ? / ↻ on each prosperity step and each season, a note on each. Your ✓ ones are painted next.
// ═══════════════════════════════════════════════════════════════════════
(function(){ if(typeof LAB_TABS==='undefined'||typeof INTPLAN==='undefined')return;
  var esc=function(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'); }, P=function(k){ return LabApp.picks[k]||{}; };
  var tag=function(k){ var v=P(k).verdict; return '<span class="wl-seg" data-k="'+k+'">'+[['pick','✓'],['maybe','?'],['cut','↻']].map(function(b){ return '<button class="vbtn wl-sg'+(v===b[0]?' on '+b[0]:'')+'" data-v="'+b[0]+'">'+b[1]+'</button>'; }).join('')+'</span>'; };
  var note=function(k,ph){ return '<input class="tl-n wl-n" data-k="'+k+'" value="'+esc(P(k).notes||'')+'" placeholder="'+(ph||'Note…')+'">'; };
  var row=function(k,lab,txt){ return '<div class="ip-r"><b>'+esc(lab)+'</b><span>'+esc(txt)+'</span><div class="ip-a">'+tag(k)+note(k)+'</div></div>'; };
  if(!window.__ip145){ window.__ip145=1; var st=document.createElement('style'); st.textContent='.ip-r{display:grid;grid-template-columns:150px 1fr;gap:4px 12px;padding:6px 0;border-top:1px solid rgba(255,255,255,.07)}.ip-r b{color:#cfe;font-weight:600;font-size:13px}.ip-r span{font-size:13px;line-height:1.45}.ip-a{grid-column:2;display:flex;gap:8px;align-items:center}.ip-a input{flex:1}.ip-h{font:600 12px Segoe UI;letter-spacing:.06em;text-transform:uppercase;color:#9fb6cc;margin:12px 0 2px}@media (max-width:700px){.ip-r{grid-template-columns:1fr}.ip-a{grid-column:1}}'; document.head.appendChild(st); }
  LAB_TABS.push({ id:'intplan', name:'Interiors study',
    blurb:'<b>Every trade\'s room — how it grows more prosperous through the story, and what each season brings inside.</b> Nothing from outdoors comes in; the season shows in what the trade itself would bring in (produce, wares, cloth, candles, greenery from the beams), and prosperity shows as more stock, helpers and customers\' traces, and finer things. ✓ what you like, ↻ what should change (say how in the note); the ✓ ones are painted next, building by building.',
    designs:[{id:'intplan',name:'Interiors study'}],
    render:function(){ var h=''; INTPLAN.b.forEach(function(B){ h+='<div class="w4-c"><h3>'+esc(B.n)+'</h3><p class="w4-p"><i>'+esc(B.role)+'</i> Today: '+esc(B.today)+'</p><div class="ip-h">Prosperity, through the story</div>';
        B.st.forEach(function(t,i){ h+=row('intp-'+B.k+'-p'+(i+1),INTPLAN.stages[i],t); }); h+='<div class="ip-h">The seasons, inside</div>';
        B.se.forEach(function(t,i){ h+=row('intp-'+B.k+'-s'+(i+1),INTPLAN.seas[i],t); }); h+='<div class="w4-a" style="margin-top:6px">'+note('intp-'+B.k,'Anything else for '+B.n.toLowerCase()+'…')+'</div></div>'; });
      return h; } });
  if(typeof LTODO!=='undefined')LTODO.add({id:'intplan',label:'🏠 Interiors study: ✓ each trade\'s prosperity steps and seasons',where:'Interiors study tab',done:function(){ return INTPLAN.b.every(function(B){ return !!P('intp-'+B.k+'-p1').verdict; }); },go:function(){ LTODO.goTo('intplan',null,0); }});
})();
