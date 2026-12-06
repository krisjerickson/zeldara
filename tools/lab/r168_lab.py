#!/usr/bin/env python3
"""Round 168 — the Lab tab "Round 168: the whole game mapped". Two master maps, each as it is today and as proposed: every adventure site
and the whole road to the end (Asgard, Odin and Freya, the ending, after the end), and the first ten minutes with every mechanic and
place and how you come to it. Data in tools/lab/r168_data.py; diagrams (mermaid → PNG) in tools/lab/r168_*.mmd. Writes lab/src/js/79n9-zk-lab-r168.js."""
import json, os, sys
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(os.path.join(H, '..', '..')); sys.path.insert(0, H)
import r168_data as X
B = json.load(open(os.path.join(H, 'r168_blobs.json')))
D = dict(B=B, SN=X.SITES_NOW, SR=X.SITE_RECS, EN=X.END_ROWS, FN=X.FIRST_NOW, MC=X.MECH, FO=X.FIRST_OPT, FR=X.FIRST_RECS, DOCK=getattr(X, 'DOCK', None))
js = r"""(function(){ if(typeof LAB_TABS==='undefined'||typeof R168==='undefined')return;
  var esc=function(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'); }, P=function(k){ return LabApp.picks[k]||{}; };
  var tag=function(k){ var v=P(k).verdict; return '<span class="wl-seg" data-k="'+k+'">'+[['pick','✓'],['maybe','?'],['cut','✗']].map(function(b){ return '<button class="vbtn wl-sg'+(v===b[0]?' on '+b[0]:'')+'" data-v="'+b[0]+'">'+b[1]+'</button>'; }).join('')+'</span>'; };
  var note=function(k,ph){ return '<input class="tl-n wl-n" data-k="'+k+'" value="'+esc(P(k).notes||'')+'" placeholder="'+(ph||'Note…')+'">'; };
  var B=R168.B, p=function(t){ return '<p class="w4-p">'+t+'</p>'; }, box=function(inner,bc){ return '<div class="w4-c" style="border-color:'+(bc||'#c8b8ff')+'">'+inner+'</div>'; };
  var tbl=function(head,rows){ return '<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:12px;margin:6px 0">'+(head?'<tr style="color:#9aa0b4;text-align:left">'+head.map(function(h){ return '<th style="padding:3px 6px">'+h+'</th>'; }).join('')+'</tr>':'')+rows.map(function(r){ return '<tr style="border-top:1px solid #2a2f3a">'+r.map(function(c){ return '<td style="padding:4px 6px;vertical-align:top">'+c+'</td>'; }).join('')+'</tr>'; }).join('')+'</table></div>'; };
  var img=function(b,alt){ return b?'<img loading="lazy" src="/_blob/'+b+'" alt="'+esc(alt||'')+'" style="width:100%;border-radius:8px;border:1px solid #333;display:block;margin:6px 0">':''; };
  var vid=function(b){ return b?'<video src="/_blob/'+b+'" controls loop muted playsinline style="width:100%;border-radius:8px;border:1px solid #333;display:block;margin:6px 0"></video>':''; };
  var row=function(k,t,d,s){ return '<div style="margin:8px 0;padding:8px 10px;border:1px solid '+(/recommended/.test(t)?'#9fe8a0':'#2a2f3a')+';border-radius:8px"><b>'+esc(t)+'</b><p class="w4-p" style="margin:4px 0;font-size:12px">'+esc(d)+'</p>'+(s?'<p class="w4-p" style="margin:2px 0;font-size:12px;color:#9fe8a0">'+esc(s)+'</p>':'')+'<div class="w4-a">'+tag('r168-'+k)+note('r168-'+k)+'</div></div>'; };
  var hl=function(c){ return /NOT BUILT/.test(c)?'<b style="color:#e8808a">'+esc(c)+'</b>':esc(c); };
  var r168=function(){ var h='', S=R168;
    h+=box('<h3>⭐ The mount: only the boss dungeon (done)</h3>'+p('It was already the dungeon\'s own prize in the code: open from the start, no other gate, the mount given the moment its guardian falls. Two places said otherwise or nothing, and both are fixed: the first-site lesson (it still taught the old "sealed until three treasure sites" rule) and the Saga\'s quarter-1 step, which now names the mount and the ground it crosses.')+'<div class="w4-a">'+tag('r168-mount')+note('r168-mount')+'</div>','#9fe8a0');
    h+=box('<h3>⭐ Map 1 — every adventure site and the whole road to the end, today</h3>'+img(B.sites_now,'Today')+tbl(['Kind','How many','Opens','To enter','The reward needs','Rewards','What they do for you','Leads to'],S.SN.map(function(r){ return ['<b>'+esc(r[0])+'</b>',esc(r[1]),esc(r[2]),esc(r[3]),esc(r[4]),esc(r[5]),hl(r[6]),esc(r[7])]; }))+'<div class="w4-a">'+tag('r168-sites_now')+note('r168-sites_now')+'</div>','#c8b8ff');
    h+=box('<h3>The end, step by step — and what is built</h3>'+tbl(['Step','Needs','Gives','Built?'],S.EN.map(function(r){ return ['<b>'+esc(r[0])+'</b>',esc(r[1]),esc(r[2]),hl(r[3])]; })),'#c8b8ff');
    h+=box('<h3>⭐ Map 1 — recommendations (✓ the ones you want)</h3>'+S.SR.map(function(r){ return row(r[0],r[1],r[2],r[3]); }).join(''),'#ffb070');
    h+=box('<h3>⭐ Map 1 — remade with the recommendations</h3>'+img(B.sites_opt,'Proposed')+'<div class="w4-a">'+tag('r168-sites_opt')+note('r168-sites_opt')+'</div>','#ffb070');
    h+=box('<h3>⭐ Map 2 — the first ten minutes, today</h3>'+img(B.first_now,'Today')+tbl(['When','Beat','Trigger','Who','Taught','Gold','Place found'],S.FN.map(function(r){ return ['<code>'+esc(r[0])+'</code>','<b>'+esc(r[1])+'</b>',esc(r[2]),esc(r[3]),esc(r[4]),esc(r[5]),esc(r[6])]; }))+'<div class="w4-a">'+tag('r168-first_now')+note('r168-first_now')+'</div>','#c8b8ff');
    h+=box('<h3>⭐ Every mechanic and place: how you come to it</h3>'+tbl(['Mechanic or place','Found today by','When (estimate)','Who shows it','The gap','Proposal'],S.MC.map(function(r){ return ['<b>'+esc(r[0])+'</b>',esc(r[1]),esc(r[2]),esc(r[3]),esc(r[4]),esc(r[5])]; }))+'<div class="w4-a">'+tag('r168-mech')+note('r168-mech')+'</div>','#c8b8ff');
    h+=box('<h3>⭐ Map 2 — recommendations (✓ the ones you want)</h3>'+S.FR.map(function(r){ return row(r[0],r[1],r[2],r[3]); }).join(''),'#ffb070');
    h+=box('<h3>⭐ Map 2 — remade with the recommendations</h3>'+img(B.first_opt,'Proposed')+tbl(['When','Beat','Trigger','Who','Taught','Gold','Place found'],S.FO.map(function(r){ return ['<code>'+esc(r[0])+'</code>','<b>'+esc(r[1])+'</b>',esc(r[2]),esc(r[3]),esc(r[4]),esc(r[5]),esc(r[6])]; }))+'<div class="w4-a">'+tag('r168-first_opt')+note('r168-first_opt')+'</div>','#ffb070');
    if(B.docks)h+=box('<h3>The harbour docks, painted facing each way</h3>'+img(B.docks,'Docks')+'<div class="w4-a">'+tag('r168-docks')+note('r168-docks')+'</div>','#c8b8ff');
    return h; };
  LAB_TABS.push({ id:'r168', name:'Round 168: the whole game mapped — sites, the end, the first ten minutes',
    blurb:'<b>This round.</b> Two master maps, each as it is today and remade with my recommendations: every adventure site and the whole road through Asgard to after the end, and the first ten minutes with every mechanic and place and how you come to it. ⭐ boxes want your ✓.',
    designs:[{id:'r168',name:'Round 168'}], render:function(){ return r168(); } });
})();
"""
out = '// 79n9-zk-lab-r168.js — round 168 (made by tools/lab/r168_lab.py — edit there). Picks: r168-<id>.\nvar R168=' + json.dumps(D, ensure_ascii=False, separators=(',', ':')) + ';\n' + js
open(os.path.join(R, 'lab', 'src', 'js', '79n9-zk-lab-r168.js'), 'w', encoding='utf-8').write(out); print('ok', len(out) // 1024, 'KB')
