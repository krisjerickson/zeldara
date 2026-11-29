// The Lab tab "Adventure sites, remade" (round 145g): the measurements, then each proposal with ✓ ? ✗ and a note. Picks: sites145-<part>.
(function(){ if(typeof LAB_TABS==='undefined'||typeof SITES145==='undefined')return;
  var esc=function(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'); }, P=function(k){ return LabApp.picks[k]||{}; };
  var tag=function(k){ var v=P(k).verdict; return '<span class="wl-seg" data-k="'+k+'">'+[['pick','✓'],['maybe','?'],['cut','✗']].map(function(b){ return '<button class="vbtn wl-sg'+(v===b[0]?' on '+b[0]:'')+'" data-v="'+b[0]+'">'+b[1]+'</button>'; }).join('')+'</span>'; };
  var note=function(k,ph){ return '<input class="tl-n wl-n" data-k="'+k+'" value="'+esc(P(k).notes||'')+'" placeholder="'+(ph||'Note…')+'">'; };
  var card=function(k,t,b){ return '<div class="w4-c"><h3>'+esc(t)+'</h3><p class="w4-p">'+esc(b)+'</p><div class="w4-a">'+tag(k)+note(k)+'</div></div>'; };
  LAB_TABS.push({ id:'sites145', name:'Adventure sites, remade',
    blurb:'<b>Every adventure site, measured from the game, and the proposals to remake them: open floors like the overworld, contrast, what lies outside the walls, lengths, puzzles, traps, stairs and a saga for each site.</b> Times are estimates (walking speed plus about 9 s of fighting a room). ✓ what to build; the remade layouts and their paintings come next.',
    designs:[{id:'sites145',name:'Adventure sites'}],
    render:function(){ var S=SITES145, h='<div class="w4-c"><h3>Today, measured</h3><table class="fit145" style="width:100%;font-size:12px;border-collapse:collapse"><tr><th>Site</th><th>Realm</th><th>Floors</th><th>Open</th><th>Shortest</th><th>Full clear</th></tr>';
      S.rows.forEach(function(r){ h+='<tr><td>'+esc(r.name)+(r.boss?' ★':'')+'</td><td>'+r.sec+'</td><td>'+r.floors+'</td><td style="color:'+(r.open<45?'#ff8a8a':r.open<65?'#ffd27a':'#9fe8a0')+'">'+r.open+' %</td><td>'+r.short_min+' min</td><td>'+r.long_min+' min</td></tr>'; });
      h+='</table><p class="w4-p">★ = a realm boss site (needed to finish the game). Open = the walkable share of each floor; the target is 65–80 %.</p></div>';
      h+=card('sites145-matter','Which sites matter — and making every one worth it','Today the eight ★ realm-boss sites are needed to finish; the twelve others can be passed by. Proposal: every site gives one thing you want — the twelve bonus sites each hold one of: a realm builder\'s lost tool (frees the builder sooner), a familiar\'s egg, a mount, an Alpha\'s lair, a spell tome, or a relic for your hall — and two or three of the weakest sites are folded into others (20 → 17), each keeping its best floors. The full site-by-site reward map comes with the layouts.');
      h+='<div class="w4-c"><h3>Layouts — open by default</h3></div>'; S.layouts.forEach(function(l,i){ h+=card('sites145-lay'+i,l[0]+' — '+l[1],l[2]); });
      h+='<div class="w4-c"><h3>Outside the walls — five new ways (✓ one or more)</h3></div>'; S.outside.forEach(function(o,i){ h+=card('sites145-out'+i,(i+1)+'. '+o[0],o[1]); });
      h+=card('sites145-contrast','Floor and wall contrast','Walls get a darker cap and a light rim at their base; floors half a step brighter and calmer; a soft shadow from every wall onto the floor; at least 30 % brightness difference on every site.');
      h+='<div class="w4-c"><h3>Length — four sizes</h3></div>'; S.times.forEach(function(t,i){ h+=card('sites145-len'+i,t[0]+' ('+t[1]+')',t[2]); });
      h+='<div class="w4-c"><h3>Puzzles, secrets and traps</h3></div>'; S.mech.forEach(function(m,i){ h+=card('sites145-mech'+i,m[0],m[1]); });
      h+=card('sites145-stairs','Stairs',S.stairs);
      h+='<div class="w4-c"><h3>A saga for every site — first drafts</h3><p class="w4-p">Written to each site\'s look and boss; ✓ or say what to change, and they get fitted to the stories each site already has (the mage towers come next).</p></div>'; S.saga.forEach(function(s){ h+=card('sites145-saga-'+s[0],s[1],s[2]); });
      return h; } });
  if(typeof LTODO!=='undefined')LTODO.add({id:'sites145',label:'🏰 Adventure sites, remade: ✓ the layouts, outside view, lengths, puzzles and sagas',where:'Adventure sites, remade tab',done:function(){ return !!P('sites145-lay0').verdict; },go:function(){ LTODO.goTo('sites145',null,0); }});
})();
