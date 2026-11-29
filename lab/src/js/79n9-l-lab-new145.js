// 79n9-l-lab-new145.js — round 145h: the new paintings to look at — the feast-hall fire (painted frames, A/C), the boss chase storyboards, the
// crypt room's three looks. Picks: new145-<id>.
(function(){ if(typeof LAB_TABS==='undefined')return;
  var esc=function(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'); }, P=function(k){ return LabApp.picks[k]||{}; };
  var tag=function(k){ var v=P(k).verdict; return '<span class="wl-seg" data-k="'+k+'">'+[['pick','✓'],['maybe','?'],['cut','✗']].map(function(b){ return '<button class="vbtn wl-sg'+(v===b[0]?' on '+b[0]:'')+'" data-v="'+b[0]+'">'+b[1]+'</button>'; }).join('')+'</span>'; };
  var note=function(k,ph){ return '<input class="tl-n wl-n" data-k="'+k+'" value="'+esc(P(k).notes||'')+'" placeholder="'+(ph||'Note…')+'">'; };
  var C=[['h','The feast hall\'s fire — painted frames (the fire to compare with B in the game)'],
    ['fire','The feast hall, fire painted into the picture (4 frames, playing)','/_blob/e02fab3225d8f41f92fb4f2ff4571652','Every brazier and the trench painted burning, the four frames flickering. Compare with fire B (the flames drawn over the painting, in the game now). ✓ this to use the painted frames instead.'],
    ['h','The boss chase — storyboards (beaten · fleeing · through the way out · the new form)'],
    ['chase_swamp_witch','The Swamp Witch','/_blob/fcc46c0a6d3a11ab7c5e02feed6a4166','A failing, sputtering teleport.'],
    ['chase_storm_mage','The Storm Mage','/_blob/acc8234e91daff3055cad3e21b4f6cb2','A broken blink, then up the bell-tower stair.'],
    ['chase_rock_dragon','The Rock Dragon','/_blob/43ca3d8a09e7c4d0c7e9aa87ee9fb46e','Dragging a broken wing to the tunnel.'],
    ['chase_iron_sentinel','The Iron Sentinel','/_blob/5c442b2db9cd57993c617d5e37576ff9','Limping and sparking to the lift-gate.'],
    ['chase_lava_titan','The Lava Titan','/_blob/7b4dae955f2ad10eeb84c45ae5a7afbf','Sinking into a lava crack.'],
    ['h','The crypt of echoes as a room — three looks'],
    ['crypt_a','A · The long vaulted hall','/_blob/a75ca851a969e1460a7d21a97640fe6a',''],['crypt_b','B · The round crypt of four wings','/_blob/7f13454315289452523d4f8eada63dcc',''],['crypt_c','C · Under the World Tree\'s roots','/_blob/fdd5cfbc301b0306a0df31d37ffaa1b9','']];
  LAB_TABS.push({ id:'new145', name:'New paintings: fire, chase, crypt',
    blurb:'<b>The paintings that just came in.</b> Click any to see it full screen. ✓ what to build: the painted fire, how each boss flees (the hero then runs after it on their own, 2–3 s, while the next arena loads), and one look for the crypt room.',
    designs:[{id:'new145',name:'New paintings'}],
    render:function(){ var h=''; C.forEach(function(o){ if(o[0]==='h'){ h+='<div class="w4-c"><h3 style="opacity:.8">'+esc(o[1])+'</h3></div>'; return; } var k='new145-'+o[0]; h+='<div class="w4-c"><h3>'+esc(o[1])+'</h3>'+(o[3]?'<p class="w4-p">'+esc(o[3])+'</p>':'')+'<img class="i145-s" loading="lazy" src="'+o[2]+'" onclick="LBX.open(this.src,\''+esc(o[1]).replace(/'/g,'')+'\')"><div class="w4-a">'+tag(k)+note(k)+'</div></div>'; }); return h; } });
  if(typeof LTODO!=='undefined')LTODO.add({id:'new145',label:'🖼 New paintings: ✓ the fire, the boss chases, a crypt look',where:'New paintings tab',done:function(){ return !!P('new145-fire').verdict; },go:function(){ LTODO.goTo('new145',null,0); }});
})();
