// ═══════════════════════════════════════════════════════════════════════
// ║ The Lab tab "Music still to make" (round 145c). Four lists, each saying who does what:
// ║  1 · speed changes you picked (92 % / 85 %) — Claude applies them, nothing for you to do;
// ║  2 · remakes you picked — make in Suno with the prompt shown (copy button), drop in audio/incoming with the same name;
// ║  3 · songs already made but not in the game — Claude brings them in;
// ║  4 · new boss music — a theme per realm and a last-phase version of each, the forge-masters, Grimnir, the Alphas, the castle lords.
// ║ Picks: mu145-<id> (✓ make it / ✗ not needed; notes).
// ═══════════════════════════════════════════════════════════════════════
(function(){ if(typeof LAB_TABS==='undefined'||typeof MU145==='undefined')return;
  var esc=function(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'); }, P=function(k){ return LabApp.picks[k]||{}; };
  var tag=function(k,a,b){ var v=P(k).verdict; return '<span class="wl-seg" data-k="'+k+'">'+[['pick',a||'✓'],['cut',b||'✗']].map(function(o){ return '<button class="vbtn wl-sg'+(v===o[0]?' on '+o[0]:'')+'" data-v="'+o[0]+'">'+o[1]+'</button>'; }).join('')+'</span>'; };
  var note=function(k,ph){ return '<input class="tl-n wl-n" data-k="'+k+'" value="'+esc(P(k).notes||'')+'" placeholder="'+(ph||'Note…')+'">'; };
  var pr=function(t){ return '<div class="m145-p">'+esc(t)+'</div><button class="m145-cp">Copy the prompt</button>'; };
  if(!window.__m145){ window.__m145=1; var st=document.createElement('style'); st.textContent='.m145-p{white-space:pre-wrap;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:8px;padding:8px 10px;font:12px/1.5 Segoe UI;margin:6px 0;max-height:140px;overflow:auto}.m145-cp{padding:3px 12px;cursor:pointer}.m145-r{padding:8px 0;border-top:1px solid rgba(255,255,255,.08)}.m145-r code{font-size:12px}.m145-who{display:inline-block;padding:1px 8px;border-radius:10px;font:600 11px Segoe UI;margin-left:6px}.m145-me{background:#1f4a6a;color:#cfe8ff}.m145-you{background:#6a4a14;color:#ffe2a8}';
    document.head.appendChild(st); document.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('.m145-cp'); if(!b)return; var t=b.previousElementSibling.textContent; try{ navigator.clipboard.writeText(t); b.textContent='Copied ✓'; }catch(x){} setTimeout(function(){ b.textContent='Copy the prompt'; },1500); }); }
  LAB_TABS.push({ id:'music145', name:'Music still to make',
    blurb:'<b>Every piece of music still open, in one place, and who does it.</b> <span class="m145-who m145-you">you</span> = make it in Suno with the prompt shown and drop it in <code>audio/incoming</code> under the same name; <span class="m145-who m145-me">me</span> = nothing for you to do. Everything is at most 125 BPM, medieval midcore.',
    designs:[{id:'music145',name:'Music still to make'}],
    render:function(){ var h='';
      h+='<div class="w4-c"><h3>1 · Slower, as you picked <span class="m145-who m145-me">me</span></h3><p class="w4-p">From “The music\'s pace” (round 138). I slow these down (the pitch kept) and put them in — nothing for you to make.</p>';
      MU145.speed.forEach(function(o){ h+='<div class="m145-r"><b>'+esc(o.name)+'</b> <code>'+o.id+'</code> — to '+o.pct+' % speed</div>'; }); h+='</div>';
      h+='<div class="w4-c"><h3>2 · Remakes you asked for <span class="m145-who m145-you">you</span></h3><p class="w4-p">You picked “remake” for these six. Same song, calmer: the prompt below is the original with a slower tempo and a half-time feel.</p>';
      MU145.remake.forEach(function(o){ var k='mu145-'+o.id; h+='<div class="m145-r"><b>'+esc(o.name)+'</b> <code>'+o.id+'</code> — '+esc(o.where)+' · '+o.bpm[0]+' → '+o.bpm[1]+' BPM'+pr(o.prompt)+'<div class="w4-a">'+tag(k,'✓ made','✗ keep the old')+note(k)+'</div></div>'; }); h+='</div>';
      h+='<div class="w4-c"><h3>3 · Made already, not in the game yet <span class="m145-who m145-me">me</span></h3><p class="w4-p">These are in <code>audio/incoming</code> but never reached the game — two of them (the citadel and the golden mask) are even called for by the game and play nothing today. I bring them all in next.</p>';
      MU145.bring.forEach(function(o){ var k='mu145-'+o.id.replace(/[^a-z0-9_]/g,'_'); h+='<div class="m145-r"><b>'+esc(o.name)+'</b> <code>'+esc(o.id)+'</code> — '+esc(o.why)+'<div class="w4-a">'+tag(k,'✓ bring it in','✗ leave it out')+note(k)+'</div></div>'; }); h+='</div>';
      h+='<div class="w4-c"><h3>4 · New boss music <span class="m145-who m145-you">you</span></h3><p class="w4-p">Today every realm boss shares one theme. This gives each realm its own boss theme and a last-phase version that takes over in the boss\'s new arena (the chase you asked for), plus the forge-masters, Grimnir, the Alphas and the castle lords — 12 songs. ✓ the ones to make.</p>';
      MU145.new.forEach(function(o){ var k='mu145-'+o.id; h+='<div class="m145-r"><b>'+esc(o.name)+'</b> <code>'+o.id+'</code> — '+esc(o.where)+' · about '+o.bpm+' BPM'+pr(o.prompt)+'<div class="w4-a">'+tag(k,'✓ make it','✗ not needed')+note(k)+'</div></div>'; }); h+='</div>';
      return h; } });
  if(typeof LTODO!=='undefined')LTODO.add({id:'music145',label:'🎵 Music still to make: the 6 remakes and ✓ the new boss music',where:'Music still to make tab',done:function(){ return MU145.new.some(function(o){ return !!P('mu145-'+o.id).verdict; }); },go:function(){ LTODO.goTo('music145',null,0); }});
})();
