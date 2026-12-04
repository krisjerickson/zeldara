(function(){ if(typeof LAB_TABS==='undefined')return;
  var esc=function(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'); }, P=function(k){ return LabApp.picks[k]||{}; };
  var tag=function(k){ var v=P(k).verdict; return '<span class="wl-seg" data-k="'+k+'">'+[['pick','✓'],['maybe','?'],['cut','✗']].map(function(b){ return '<button class="vbtn wl-sg'+(v===b[0]?' on '+b[0]:'')+'" data-v="'+b[0]+'">'+b[1]+'</button>'; }).join('')+'</span>'; };
  var note=function(k,ph){ return '<input class="tl-n wl-n" data-k="'+k+'" value="'+esc(P(k).notes||'')+'" placeholder="'+(ph||'Note…')+'">'; };
  var pins=function(k){ var n=(P(k).regions||[]).length; return n?' <span style="color:#ff9a7a;font-size:12px">📍 '+n+' pin'+(n>1?'s':'')+'</span>':''; };
  var B=R156.B, p=function(t){ return '<p class="w4-p">'+t+'</p>'; }, box=function(inner,bc){ return '<div class="w4-c" style="border-color:'+(bc||'#c8b8ff')+'">'+inner+'</div>'; };
  var tbl=function(head,rows){ return '<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:12px;margin:6px 0"><tr style="color:#9aa0b4;text-align:left">'+head.map(function(h){ return '<th style="padding:3px 6px">'+h+'</th>'; }).join('')+'</tr>'+rows.map(function(r){ return '<tr style="border-top:1px solid #2a2f3a">'+r.map(function(c){ return '<td style="padding:3px 6px">'+c+'</td>'; }).join('')+'</tr>'; }).join('')+'</table></div>'; };
  var IN=R156.IN, zv=function(i){ return '<button class="vbtn" data-zv156="'+i+'" style="float:right">🔍 Zoom + comment</button>'; };
  var media=function(it,i){ return '<div data-zv156="'+i+'" style="cursor:zoom-in;clear:both">'+(it.kind==='video'?'<video src="/_blob/'+B[it.b]+'" autoplay loop muted playsinline style="width:100%;border-radius:8px;display:block"></video>':'<img loading="lazy" src="/_blob/'+B[it.b]+'" style="width:100%;border-radius:8px;border:1px solid #333;display:block">')+'</div>'; };
  var card=function(i,bc){ var it=IN[i]; return '<div class="w4-c" style="border-color:'+(bc||'#ffb070')+'"><h3>'+esc(it.t)+' '+zv(i)+'</h3>'+p(it.d)+media(it,i)+'<div class="w4-a">'+tag(it.k)+note(it.k)+pins(it.k)+'</div></div>'; };
  var row=function(r){ return '<div style="margin:8px 0;padding:8px 10px;border:1px solid '+(r[3]?'#9fe8a0':'#2a2f3a')+';border-radius:8px"><b>'+esc(r[1])+(r[3]?' <span style="color:#9fe8a0;font-weight:400">(recommended)</span>':'')+'</b><p class="w4-p" style="margin:4px 0;font-size:12px">'+r[2]+'</p><div class="w4-a">'+tag(r[0])+note(r[0])+'</div></div>'; };
  document.addEventListener('click',function(e){ var t=e.target.closest&&e.target.closest('[data-zv156]'); if(!t||typeof LABZV==='undefined')return; e.preventDefault(); LABZV.open(IN.map(function(it){ return {k:it.k,title:it.t,desc:it.d,src:'/_blob/'+B[it.b],kind:it.kind}; }),+t.getAttribute('data-zv156')); });
  var find=function(k){ for(var i=0;i<IN.length;i++)if(IN[i].k===k)return i; return -1; };
  LAB_TABS.push({ id:'r156', name:'Round 156: light sources, walls with height, little scenes',
    blurb:'<b>This round.</b> The light plan — braziers, runes, crystals, lava, candles, wisps; flames and glow that move; walls with a face that throw shadows; a light that follows you — built as a working prototype and shown in six little scenes (today on the left, the plan on the right). Then your round-155 notes: the feast hall lighter with the orbs a light, the village with far more lights, the title on a 60 s loop, the rig made smooth, Spine, and your Gemini frames.',
    designs:[{id:'r156',name:'Round 156'}],
    render:function(){ var h='';
      h+=box('<h3>⭐ The light plan — what every light source does</h3>'+p(R156.INTRO)+tbl(['','what it does','where'],R156.KIT.map(function(r){ return ['<b>'+esc(r[0])+'</b>',esc(r[1]),esc(r[2])]; })),'#ffb070');
      h+=box('<h3>⭐ Six little scenes (left: today · right: the plan)</h3>'+p('Each is the game recorded on Phaser 4 — the same walk, the same seconds — with the plan off and on.'),'#ffb070');
      IN.forEach(function(it,i){ if(/^r156-s_/.test(it.k))h+=card(i); });
      h+=box('<h3>Switch the light plan on?</h3>'+R156.FX_PICKS.map(row).join(''),'#9fe8a0');
      h+=card(find('r156-walls'),'#c8b8ff');
      h+=box('<h3>Walls — what next</h3>'+p(R156.WALLCOST)+R156.WALLNEXT.map(row).join(''),'#c8b8ff');
      ['r156-feast','r156-village','r156-title','r156-rig'].forEach(function(k){ h+=card(find(k),'#c8b8ff'); });
      h+=box('<h3>Spine — should you get it?</h3>'+p(R156.SPINE)+R156.SPINE_ROWS.map(row).join(''),'#c8b8ff');
      h+=card(find('r156-frames'),'#c8b8ff');
      h+=box('<h3>Normal maps — dropped</h3>'+p(R156.NORMALS),'#9aa0b4');
      h+=box('<h3>Paintings asked for — <code>.\\tools\\sprites\\paint.ps1 -List r156</code></h3>'+p(R156.PAINT),'#9aa0b4');
      return h; } });
})();
