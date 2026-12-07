#!/usr/bin/env python3
"""Round 168 — the Lab tab "Round 168: the whole game mapped". Two master maps, each as it is today and as proposed: every adventure site
and the whole road to the end (Asgard, Odin and Freya, the ending, after the end), and the first ten minutes with every mechanic and
place and how you come to it. Data in tools/lab/r168_data.py; diagrams (mermaid → PNG) in tools/lab/r168_*.mmd. Writes lab/src/js/79n9-zk-lab-r168.js."""
import json, os, sys
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(os.path.join(H, '..', '..')); sys.path.insert(0, H)
import r168_data as X
B = json.load(open(os.path.join(H, 'r168_blobs.json')))
D = dict(B=B, SN=X.SITES_NOW, SO=X.SITES_OPT, ENT=X.ENTRY, SIMP=X.SIMP, SIDE=X.SIDE, EN=X.END_ROWS, FN=X.FIRST_NOW, MC=X.MECH, FO=X.FIRST_OPT, FR=X.FIRST_RECS, DOCK=getattr(X, 'DOCK', None))
js = r"""(function(){ if(typeof LAB_TABS==='undefined'||typeof R168==='undefined')return;
  var esc=function(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'); }, P=function(k){ return LabApp.picks[k]||{}; };
  var tag=function(k){ var v=P(k).verdict; return '<span class="wl-seg" data-k="'+k+'">'+[['pick','✓'],['maybe','?'],['cut','✗']].map(function(b){ return '<button class="vbtn wl-sg'+(v===b[0]?' on '+b[0]:'')+'" data-v="'+b[0]+'">'+b[1]+'</button>'; }).join('')+'</span>'; };
  var note=function(k,ph){ return '<input class="tl-n wl-n" data-k="'+k+'" value="'+esc(P(k).notes||'')+'" placeholder="'+(ph||'Note…')+'">'; };
  var B=R168.B, p=function(t){ return '<p class="w4-p">'+t+'</p>'; }, box=function(inner,bc){ return '<div class="w4-c" style="border-color:'+(bc||'#c8b8ff')+'">'+inner+'</div>'; };
  var tbl=function(head,rows){ return '<div class="z168-t"><button class="z168-btn" type="button" data-z168="t">🔍 Zoom this table</button><div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:12px;margin:6px 0">'+(head?'<tr style="color:#9aa0b4;text-align:left">'+head.map(function(h){ return '<th style="padding:3px 6px">'+h+'</th>'; }).join('')+'</tr>':'')+rows.map(function(r){ return '<tr style="border-top:1px solid #2a2f3a">'+r.map(function(c){ return '<td style="padding:4px 6px;vertical-align:top">'+c+'</td>'; }).join('')+'</tr>'; }).join('')+'</table></div></div>'; };
  var img=function(b,alt){ return b?'<div class="z168-i"><img class="z168-zoom" data-z168="i" loading="lazy" src="/_blob/'+b+'" alt="'+esc(alt||'')+'" title="Click to zoom" style="width:100%;border-radius:8px;border:1px solid #333;display:block;margin:6px 0;cursor:zoom-in"><button class="z168-btn" type="button" data-z168="i">🔍 Zoom</button></div>':''; };
  var vid=function(b){ return b?'<video src="/_blob/'+b+'" controls loop muted playsinline style="width:100%;border-radius:8px;border:1px solid #333;display:block;margin:6px 0"></video>':''; };
  var row=function(k,t,d,s){ return '<div style="margin:8px 0;padding:8px 10px;border:1px solid '+(/recommended/.test(t)?'#9fe8a0':'#2a2f3a')+';border-radius:8px"><b>'+esc(t)+'</b><p class="w4-p" style="margin:4px 0;font-size:12px">'+esc(d)+'</p>'+(s?'<p class="w4-p" style="margin:2px 0;font-size:12px;color:#9fe8a0">'+esc(s)+'</p>':'')+'<div class="w4-a">'+tag('r168-'+k)+note('r168-'+k)+'</div></div>'; };
  var hl=function(c){ return /NOT BUILT/.test(c)?'<b style="color:#e8808a">'+esc(c)+'</b>':esc(c); };

  /* round 168 (Kris: "i need the lab to let me zoom in to the different maps and tables"): click a map, or "Zoom" on a map or a table —
     a full-screen viewer: + / − / Fit / 100 %, Ctrl or ⌘ + wheel or a pinch to zoom, drag to pan, Esc to close */
  if(!window._z168){ window._z168=1;
    var st=document.createElement('style'); st.textContent='.z168-i,.z168-t{position:relative}.z168-btn{background:#1a2240;border:1px solid #6fe3f5;color:#dffaff;border-radius:7px;padding:3px 10px;font-size:12px;cursor:pointer;margin:4px 0}.z168-i .z168-btn{position:absolute;top:12px;right:8px;opacity:.9}'+
      '#z168v{position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483000;background:#05080e;display:flex;flex-direction:column}#z168v .bar{display:flex;gap:8px;align-items:center;padding:8px 12px;border-bottom:1px solid #2a3458;color:#cfd6ea;font:13px system-ui,sans-serif;flex-wrap:wrap}#z168v .bar button{background:#1a2240;border:1px solid #6fe3f5;color:#dffaff;border-radius:7px;padding:4px 12px;font-size:14px;cursor:pointer;min-width:40px}#z168v .bar .pc{min-width:52px;text-align:center}#z168v .vp{flex:1;overflow:auto;cursor:grab;touch-action:none}#z168v .vp.drag{cursor:grabbing}#z168v .cv{transform-origin:0 0;display:inline-block;padding:16px}#z168v table{border-collapse:collapse;font-size:13px;color:#ebe6d6;background:#0b0e1a}#z168v td,#z168v th{padding:5px 8px;border-top:1px solid #2a3458;vertical-align:top;text-align:left}';
    document.head.appendChild(st);
    var open=function(node,isImg){ var v=document.createElement('div'); v.id='z168v';
      v.innerHTML='<div class="bar"><button data-a="out" title="Zoom out">−</button><span class="pc">100%</span><button data-a="in" title="Zoom in">+</button><button data-a="fit">Fit</button><button data-a="one">100%</button><span style="opacity:.7">Ctrl/⌘ + wheel or pinch to zoom · drag to pan · Esc to close</span><button data-a="x" style="margin-left:auto">✕ Close</button></div><div class="vp"><div class="cv"></div></div>';
      document.body.appendChild(v); var vp=v.querySelector('.vp'), cv=v.querySelector('.cv'), pc=v.querySelector('.pc'), k=1, W0=0, H0=0;
      var el; if(isImg){ el=document.createElement('img'); el.src=node.src; el.style.display='block'; el.style.maxWidth='none'; } else { el=node.cloneNode(true); el.querySelectorAll('.w4-a,.z168-btn').forEach(function(x){ x.remove(); }); el.querySelectorAll('[style*="overflow-x"]').forEach(function(x){ x.style.overflow='visible'; }); var t=el.querySelector('table'); if(t)t.style.width='auto'; t&&(t.style.minWidth='1400px'); }
      cv.appendChild(el);
      var apply=function(){ cv.style.transform='scale('+k+')'; cv.style.width=(W0)+'px'; cv.style.height=(H0)+'px'; cv.style.marginRight=(W0*(k-1))+'px'; cv.style.marginBottom=(H0*(k-1))+'px'; pc.textContent=Math.round(k*100)+'%'; };
      var measure=function(){ cv.style.transform='none'; cv.style.width=''; cv.style.height=''; cv.style.margin='0'; W0=cv.scrollWidth; H0=cv.scrollHeight; };
      var fit=function(){ measure(); k=Math.min(1.5,Math.max(0.1,Math.min((vp.clientWidth-8)/W0,(vp.clientHeight-8)/H0))); if(!isImg)k=Math.min(1,Math.max(k,(vp.clientWidth-8)/W0)); apply(); };
      var zoomAt=function(f,cx,cy){ var r=vp.getBoundingClientRect(), ox=(cx===undefined?r.width/2:cx-r.left), oy=(cy===undefined?r.height/2:cy-r.top), x=(vp.scrollLeft+ox)/k, y=(vp.scrollTop+oy)/k; k=Math.min(6,Math.max(0.1,k*f)); apply(); vp.scrollLeft=x*k-ox; vp.scrollTop=y*k-oy; };
      if(isImg&&!el.complete)el.onload=fit; else setTimeout(fit,0);
      var close=function(){ v.remove(); document.removeEventListener('keydown',kd,true); };
      var kd=function(e){ if(e.key==='Escape'){ e.stopPropagation(); close(); } else if(e.key==='+'||e.key==='='){ zoomAt(1.25); } else if(e.key==='-'){ zoomAt(0.8); } };
      document.addEventListener('keydown',kd,true);
      v.querySelector('.bar').addEventListener('click',function(e){ var a=e.target.getAttribute&&e.target.getAttribute('data-a'); if(a==='in')zoomAt(1.25); else if(a==='out')zoomAt(0.8); else if(a==='fit')fit(); else if(a==='one'){ measure(); k=1; apply(); } else if(a==='x')close(); });
      vp.addEventListener('wheel',function(e){ if(e.ctrlKey||e.metaKey){ e.preventDefault(); zoomAt(e.deltaY<0?1.12:0.89,e.clientX,e.clientY); } },{passive:false});
      var drag=null, pts={}, pinch=null;
      vp.addEventListener('pointerdown',function(e){ pts[e.pointerId]={x:e.clientX,y:e.clientY}; var ids=Object.keys(pts); if(ids.length===2){ var a=pts[ids[0]], b=pts[ids[1]]; pinch={d:Math.hypot(a.x-b.x,a.y-b.y),k:k}; drag=null; } else { drag={x:e.clientX,y:e.clientY,sl:vp.scrollLeft,st:vp.scrollTop}; vp.classList.add('drag'); } try{ vp.setPointerCapture(e.pointerId); }catch(_){} });
      vp.addEventListener('pointermove',function(e){ if(pts[e.pointerId])pts[e.pointerId]={x:e.clientX,y:e.clientY}; var ids=Object.keys(pts);
        if(pinch&&ids.length===2){ var a=pts[ids[0]], b=pts[ids[1]], d=Math.hypot(a.x-b.x,a.y-b.y), f=(pinch.k*d/pinch.d)/k; zoomAt(f,(a.x+b.x)/2,(a.y+b.y)/2); return; }
        if(drag){ vp.scrollLeft=drag.sl-(e.clientX-drag.x); vp.scrollTop=drag.st-(e.clientY-drag.y); } });
      var up=function(e){ delete pts[e.pointerId]; if(Object.keys(pts).length<2)pinch=null; if(!Object.keys(pts).length){ drag=null; vp.classList.remove('drag'); } };
      vp.addEventListener('pointerup',up); vp.addEventListener('pointercancel',up); };
    document.addEventListener('click',function(e){ var t=e.target; if(!t||!t.getAttribute)return; var z=t.getAttribute('data-z168'); if(!z)return; e.preventDefault();
      if(z==='i'){ var im=t.tagName==='IMG'?t:(t.parentNode&&t.parentNode.querySelector('img')); if(im)open(im,true); } else { var w=t.closest('.z168-t'); if(w)open(w,false); } });
  }
  var r168=function(){ var h='', S=R168;
    h+=box('<h3>⭐ The mount: only the boss dungeon (done)</h3>'+p('It was already the dungeon\'s own prize in the code: open from the start, no other gate, the mount given the moment its guardian falls. Two places said otherwise or nothing, and both are fixed: the first-site lesson (it still taught the old "sealed until three treasure sites" rule) and the Saga\'s quarter-1 step, which now names the mount and the ground it crosses.')+'<div class="w4-a">'+tag('r168-mount')+note('r168-mount')+'</div>','#9fe8a0');
    h+=box('<h3>⭐ What it takes to go in — checked in the game</h3>'+p('You thought the boss dungeon needs other sites done first. It did, until round 147; it does not today. What was checked:')+tbl(['Check','Result'],S.ENT.map(function(r){ return ['<b>'+esc(r[0])+'</b>',esc(r[1])]; }))+'<div class="w4-a">'+tag('r168-entry')+note('r168-entry','Should the dungeon need something first? Note it here…')+'</div>','#9fe8a0');
    h+=box('<h3>⭐ Map 1 — the main saga today: IN, OUT and GETS at every step</h3>'+img(B.m_now,'The main saga today'),'#c8b8ff');
    h+=box('<h3>⭐ Map 1 — everything off the main saga, and how it connects</h3>'+p('Red dashed: rewards that are gold only or nothing more.')+img(B.sd_now,'Side content today'),'#c8b8ff');
    h+=box('<h3>⭐ Map 1 — the master table today (✓ / note on any row)</h3>'+tbl(['Kind','Saga?','How many','Opens','IN (to enter)','OUT (inside → exit)','GETS','What they do for you','Feeds into','Your input'],S.SN.map(function(r,i){ return ['<b>'+esc(r[0])+'</b>',r[1]==='main'?'<b style="color:#9fe8a0">main</b>':'side',esc(r[2]),esc(r[3]),esc(r[4]),esc(r[5]),esc(r[6]),hl(r[7]),hl(r[8]),'<div class="w4-a" style="min-width:150px">'+tag('r168-sn'+i)+note('r168-sn'+i)+'</div>']; })),'#c8b8ff');
    h+=box('<h3>The end, step by step — and what is built</h3>'+tbl(['Step','Needs','Gives','Built?'],S.EN.map(function(r){ return ['<b>'+esc(r[0])+'</b>',esc(r[1]),esc(r[2]),hl(r[3])]; })),'#c8b8ff');
    h+=box('<h3>⭐ Recommendations — simpler (✓ and a note on each)</h3>'+S.SIMP.map(function(r){ return row(r[0],r[1],r[2],r[3]); }).join(''),'#ffb070');
    h+=box('<h3>⭐ Recommendations — better rewards off the main saga (✓ and a note on each)</h3>'+S.SIDE.map(function(r){ return row(r[0],r[1],r[2],r[3]); }).join(''),'#ffb070');
    h+=box('<h3>⭐ Map 1 remade — the main saga with every recommendation</h3>'+img(B.m_opt,'The main saga, proposed')+img(B.sd_opt,'Side content, proposed')+tbl(['Kind','IN','OUT','GETS (proposed)','Feeds into','What changed','Your input'],S.SO.map(function(r,i){ return ['<b>'+esc(r[0])+'</b>',esc(r[1]),esc(r[2]),esc(r[3]),esc(r[4]),'<span style="color:#6fe3f5">'+esc(r[5])+'</span>','<div class="w4-a" style="min-width:150px">'+tag('r168-so'+i)+note('r168-so'+i)+'</div>']; })),'#ffb070');
    h+=box('<h3>⭐ Map 2 — the first ten minutes, today</h3>'+img(B.first_now,'Today')+tbl(['When','Beat','Trigger','Who','Taught','Gold','Place found','Your input'],S.FN.map(function(r,i){ return ['<code>'+esc(r[0])+'</code>','<b>'+esc(r[1])+'</b>',esc(r[2]),esc(r[3]),esc(r[4]),esc(r[5]),esc(r[6]),'<div class="w4-a" style="min-width:150px">'+tag('r168-fn'+i)+note('r168-fn'+i)+'</div>']; }))+'<div class="w4-a">'+tag('r168-first_now')+note('r168-first_now')+'</div>','#c8b8ff');
    h+=box('<h3>⭐ Every mechanic and place: how you come to it</h3>'+tbl(['Mechanic or place','Found today by','When (estimate)','Who shows it','The gap','Proposal','Your input'],S.MC.map(function(r,i){ return ['<b>'+esc(r[0])+'</b>',esc(r[1]),esc(r[2]),esc(r[3]),esc(r[4]),esc(r[5]),'<div class="w4-a" style="min-width:150px">'+tag('r168-mc'+i)+note('r168-mc'+i)+'</div>']; }))+'<div class="w4-a">'+tag('r168-mech')+note('r168-mech')+'</div>','#c8b8ff');
    h+=box('<h3>⭐ Map 2 — recommendations (✓ the ones you want)</h3>'+S.FR.map(function(r){ return row(r[0],r[1],r[2],r[3]); }).join(''),'#ffb070');
    h+=box('<h3>⭐ Map 2 — remade with the recommendations</h3>'+img(B.first_opt,'Proposed')+tbl(['When','Beat','Trigger','Who','Taught','Gold','Place found','Your input'],S.FO.map(function(r,i){ return ['<code>'+esc(r[0])+'</code>','<b>'+esc(r[1])+'</b>',esc(r[2]),esc(r[3]),esc(r[4]),esc(r[5]),esc(r[6]),'<div class="w4-a" style="min-width:150px">'+tag('r168-fo'+i)+note('r168-fo'+i)+'</div>']; }))+'<div class="w4-a">'+tag('r168-first_opt')+note('r168-first_opt')+'</div>','#ffb070');
    if(B.docks)h+=box('<h3>The harbour docks, painted facing each way</h3>'+img(B.docks,'Docks')+'<div class="w4-a">'+tag('r168-docks')+note('r168-docks')+'</div>','#c8b8ff');
    return h; };
  LAB_TABS.push({ id:'r168', name:'Round 168: the whole game mapped — sites, the end, the first ten minutes',
    blurb:'<b>This round.</b> Two master maps, each as it is today and remade with my recommendations: every adventure site and the whole road through Asgard to after the end, and the first ten minutes with every mechanic and place and how you come to it. ⭐ boxes want your ✓.',
    designs:[{id:'r168',name:'Round 168'}], render:function(){ return r168(); } });
})();
"""
out = '// 79n9-zk-lab-r168.js — round 168 (made by tools/lab/r168_lab.py — edit there). Picks: r168-<id>.\nvar R168=' + json.dumps(D, ensure_ascii=False, separators=(',', ':')) + ';\n' + js
open(os.path.join(R, 'lab', 'src', 'js', '79n9-zk-lab-r168.js'), 'w', encoding='utf-8').write(out); print('ok', len(out) // 1024, 'KB')
