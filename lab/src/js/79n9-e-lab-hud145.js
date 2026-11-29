// ═══════════════════════════════════════════════════════════════════════
// ║ 79n9-e-lab-hud145.js — round 145 (Kris: "put health and mana off on the left on the side, as well as making it more narrow and long. Then
// ║ the numbers should be at the top, with the health and mana level looking like a thermometer of sorts below it. Come up with 5 different
// ║ options … as images including the inventory"). Five looks, each captured from the game with the inventory open. Picks: hud145-<look>.
// ═══════════════════════════════════════════════════════════════════════
(function(){ if(typeof LAB_TABS==='undefined')return;
  var esc=function(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'); }, P=function(k){ return LabApp.picks[k]||{}; };
  var tag=function(k){ var v=P(k).verdict; return '<span class="wl-seg" data-k="'+k+'">'+[['pick','✓'],['maybe','?'],['cut','✗']].map(function(b){ return '<button class="vbtn wl-sg'+(v===b[0]?' on '+b[0]:'')+'" data-v="'+b[0]+'">'+b[1]+'</button>'; }).join('')+'</span>'; };
  var note=function(k,ph){ return '<input class="tl-n wl-n" data-k="'+k+'" value="'+esc(P(k).notes||'')+'" placeholder="'+(ph||'Note…')+'">'; };
  var L=[['glass','A · Glass thermometers','Two clear glass tubes in a dark wooden case, tick marks and a shine on the glass, the heart and the drop in glass bulbs.','/_blob/a62cf1fdd30c30e939991e24ca138b14'],
    ['rune','B · Runestone pillars','Two carved grey runestone pillars; the level glows in the cut channel; gold caps carry the numbers; the bulbs are rune diamonds.','/_blob/3878d78f1042e0950cf371f289a557b5'],
    ['roots','C · World Tree roots','Two bark-wrapped roots with the sap rising inside; mossy bulbs at the foot (the roots look of the old bars, stood upright).','/_blob/3f2312d7b48b62862f418bfa0891b825'],
    ['iron','D · Forged iron gauges','A dark iron plate with brass rivets; tick marks with a long one every quarter; square brass-framed bulbs.','/_blob/1cbbf0ede6ae72df04d8bb914ab7970c'],
    ['banner','E · Hanging banners','Two cloth banners on a gold rod with a swallowtail hem; the color fills up from the bottom.','/_blob/534b91e1a18e35f7e3b67d40755b8828']];
  LAB_TABS.push({ id:'hud145', name:'Health & mana: 5 looks',
    blurb:'<b>Health and mana now stand beside the inventory, on the left — narrow and tall, the numbers on top, the level rising like a thermometer.</b> Five looks, captured from the game (63 of 120 health, 35 of 50 mana). The game uses A until you pick. <b>Painted versions are on their way</b> (r145): your roots look stood upright in five sizes and styles, and five runic ones — they will appear here to compare once painted. These five drawn looks show the layout.',
    designs:[{id:'hud145',name:'Health & mana: 5 looks'}],
    render:function(){ var h=''; L.forEach(function(o){ var k='hud145-'+o[0]; h+='<div class="w4-c"><h3>'+esc(o[1])+'</h3><p class="w4-p">'+esc(o[2])+'</p><img class="i145-s" loading="lazy" src="'+o[3]+'" data-t="'+esc(o[1])+'"><div class="w4-a">'+tag(k)+note(k,'What would you change…')+'</div></div>'; }); return h; } });
  if(typeof LTODO!=='undefined')LTODO.add({id:'hud145',label:'❤️ Health & mana beside the inventory: ✓ one of the 5 looks',where:'Health & mana: 5 looks tab',done:function(){ return L.some(function(o){ return P('hud145-'+o[0]).verdict==='pick'; }); },go:function(){ LTODO.goTo('hud145',null,0); }});
})();
