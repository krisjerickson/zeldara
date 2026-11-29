// ═══════════════════════════════════════════════════════════════════════
// ║ 79n9-j-lab-crypt145.js — round 145d: THE CRYPT OF ECHOES AS A ROOM, the proposal (Kris, round 144: the crypt as a walk-in level with boss
// ║ selection; round 145: "i also still don't see the proposal for the crypt as a room"). Picks: crypt145-<n>. Its three room paintings are asked
// ║ for (r145_crypt) and appear here once painted.
// ═══════════════════════════════════════════════════════════════════════
(function(){ if(typeof LAB_TABS==='undefined')return;
  var esc=function(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'); }, P=function(k){ return LabApp.picks[k]||{}; };
  var tag=function(k){ var v=P(k).verdict; return '<span class="wl-seg" data-k="'+k+'">'+[['pick','✓'],['maybe','?'],['cut','✗']].map(function(b){ return '<button class="vbtn wl-sg'+(v===b[0]?' on '+b[0]:'')+'" data-v="'+b[0]+'">'+b[1]+'</button>'; }).join('')+'</span>'; };
  var note=function(k,ph){ return '<input class="tl-n wl-n" data-k="'+k+'" value="'+esc(P(k).notes||'')+'" placeholder="'+(ph||'Note…')+'">'; };
  var D=[['1','Walk in','Tab at the crypt door on the Green and you walk down the stairs into the crypt — a room you stand in, no menu.'],
    ['2','Every guardian you beat stands there','Each boss you have beaten stands as a stone effigy in its own alcove (painted from its own sprite, greyed to stone); alcoves of bosses you have not met stay dark and empty.'],
    ['3','Choose by walking up','Walk to an effigy and Tab: it glows, says one line of its old taunt, and you choose — fight its echo now, at your difficulty, in its own arena. That is the boss selection.'],
    ['4','Its echo, its arena','The echo fights as the boss did (all its phases and arenas, with the chase between them), a little stronger each time you beat it (Echo I, II, III).'],
    ['5','Rewards','First echo win: its trophy gets a silver frame on your hall wall; Echo III: gold. Some gold and XP, no story items.'],
    ['6','The rune well: the gauntlet','At the rune well in the middle, start a gauntlet: every echo you have woken, one after another, potions only from your pack, a best time kept.'],
    ['7','The room grows','Four wings (one per realm) light up as you clear realms; Muspelheim and Asgard open the deep end after the end.']];
  LAB_TABS.push({ id:'crypt145', name:'Crypt of echoes (room)',
    blurb:'<b>The crypt of echoes as a room you walk into, with boss selection.</b> ✓ each part you want; three looks for the room are being painted (r145_crypt) and will show here.',
    designs:[{id:'crypt145',name:'Crypt of echoes'}],
    render:function(){ var h=''; D.forEach(function(o){ var k='crypt145-'+o[0]; h+='<div class="w4-c"><h3>'+o[0]+' · '+esc(o[1])+'</h3><p class="w4-p">'+esc(o[2])+'</p><div class="w4-a">'+tag(k)+note(k)+'</div></div>'; }); return h; } });
  if(typeof LTODO!=='undefined')LTODO.add({id:'crypt145',label:'🗝 Crypt of echoes as a room: ✓ the parts',where:'Crypt of echoes (room) tab',done:function(){ return !!P('crypt145-1').verdict; },go:function(){ LTODO.goTo('crypt145',null,0); }});
})();
