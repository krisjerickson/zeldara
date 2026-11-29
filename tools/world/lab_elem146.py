#!/usr/bin/env python3
"""Round 146: the Lab's "Site elements" tab (elem146) from doc 107 and the measured shares (tests/out/elem146.json, made by tests/test_round146.py).
Writes lab/src/js/79n9-o-lab-elem146.js."""
import re, json, os
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
t = open(os.path.join(R, 'docs', '107-site-and-camp-elements.md'), encoding='utf-8').read()
D = ['silverwood', 'sunken_courtyard', 'elven_library', 'hyrule_keep', 'mushroom_forest', 'frost_cathedral', 'lake_ring', 'moonglass', 'crystal_grotto', 'root_hollow',
     'observatory', 'bone_pit', 'sky_cloister', 'rivendell', 'pillared_hall', 'dawn_sanctum', 'lava_archipelago', 'reflecting_hall', 'boulder_field', 'spiral_chasm']
sec = t.split('## The twenty sites')[1].split('## The sixty camps')[0]
S = []; realm = None
for line in sec.split('\n'):
    m = re.match(r'### (\w+)', line)
    if m: realm = m.group(1); continue
    m = re.match(r'\*\*(.+?)\*\* \((.+?)\) — \*\*(\w+)\*\*, then (\w+)\.', line)
    if m: S.append({'realm': realm, 'name': m.group(1), 'kind': m.group(2), 'main': m.group(3), 'second': m.group(4)}); continue
    m = re.match(r'- \*\*(Saga|Look):\*\* (.+)', line)
    if m and S: S[-1][m.group(1).lower()] = m.group(2)
assert len(S) == 20
sh = {}
try: sh = json.load(open(os.path.join(R, 'tests', 'out', 'elem146.json')))
except Exception: pass
for i, s in enumerate(S): s['id'] = D[i]; s['share'] = (sh.get('sites') or {}).get(D[i])
camps = sh.get('camps') or {}
js = r"""// 79n9-o-lab-elem146.js — round 146 (made by tools/world/lab_elem146.py from doc 107): every site and camp leans to an element; the sagas and
// looks of the remakes written to them. Picks: elem146-<site id>, elem146-all.
(function(){ if(typeof LAB_TABS==='undefined')return; var S=__S__, C=__C__;
  var esc=function(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'); }, P=function(k){ return LabApp.picks[k]||{}; };
  var tag=function(k){ var v=P(k).verdict; return '<span class="wl-seg" data-k="'+k+'">'+[['pick','✓'],['maybe','?'],['cut','✗']].map(function(b){ return '<button class="vbtn wl-sg'+(v===b[0]?' on '+b[0]:'')+'" data-v="'+b[0]+'">'+b[1]+'</button>'; }).join('')+'</span>'; };
  var note=function(k){ return '<input class="tl-n wl-n" data-k="'+k+'" value="'+esc(P(k).notes||'')+'" placeholder="Note…">'; };
  var COL={fire:'#ff7a3a',water:'#5ab8ff',grass:'#7ad85a',earth:'#d8a060',storm:'#ffe060',shadow:'#b088ff'};
  var chip=function(e,big){ return '<span style="display:inline-block;padding:1px 8px;border-radius:9px;margin-right:4px;font-size:'+(big?12:11)+'px;background:'+COL[e]+'22;border:1px solid '+COL[e]+';color:'+COL[e]+'">'+e+'</span>'; };
  var bar=function(s){ if(!s)return ''; return '<span style="display:inline-flex;width:160px;height:8px;border-radius:4px;overflow:hidden;background:#2a3040;vertical-align:middle;margin-left:6px" title="'+s[0]+'% main, '+(s[1]-s[0])+'% second, '+(100-s[1])+'% other"><i style="width:'+s[0]+'%;background:#e8c060"></i><i style="width:'+(s[1]-s[0])+'%;background:#a08840"></i></span> <small style="color:#9aa0b4">'+s[0]+'% · '+(s[1]-s[0])+'% · '+(100-s[1])+'% other</small>'; };
  LAB_TABS.push({ id:'elem146', name:'Site elements & sagas',
    blurb:'<b>Every camp and adventure site leans to an element</b> — its boss\'s (or guardian\'s) as the main one, a second from its saga. About 40 % of a place\'s foes are of its main element and 18 % of its second; the rest are anything (bars: measured from 3,000 foes each). The sagas and the looks of the remakes are written to these elements. Built in the game now; ✓ or say what to change per site.',
    designs:[{id:'elem146',name:'Site elements'}],
    render:function(){ var h='<div class="w4-c"><h3>All of it, as a whole</h3><p class="w4-p">The bias, the shares and the idea of sagas tied to elements.</p><div class="w4-a">'+tag('elem146-all')+note('elem146-all')+'</div></div>', last='';
      S.forEach(function(s){ if(s.realm!==last){ last=s.realm; h+='<h2 style="margin:18px 0 6px;font-size:18px">'+esc(s.realm)+'</h2>'; } var k='elem146-'+s.id;
        h+='<div class="w4-c"><h3>'+esc(s.name)+' <small style="color:#9aa0b4;font-weight:400">'+esc(s.kind)+'</small></h3><div style="margin:4px 0 8px">'+chip(s.main,1)+chip(s.second)+bar(s.share)+'</div><p class="w4-p"><b>Saga.</b> '+esc(s.saga)+'</p><p class="w4-p"><b>Look of the remake.</b> '+esc(s.look)+'</p><div class="w4-a">'+tag(k)+note(k)+'</div></div>'; });
      h+='<div class="w4-c"><h3>The sixty camps</h3><p class="w4-p">Each camp\'s two elements come from what it is. Bars as above.</p><div style="columns:2;font-size:12px">'+Object.keys(C).map(function(id){ var c=C[id]; return '<div style="break-inside:avoid;margin:2px 0">'+esc(id.replace(/_/g,' '))+' '+chip(c.th[0])+chip(c.th[1])+bar(c.s)+'</div>'; }).join('')+'</div><div class="w4-a">'+tag('elem146-camps')+note('elem146-camps')+'</div></div>';
      return h; } });
})();
"""
src = open(os.path.join(R, 'src', 'js', '27zz-elem146.js'), encoding='utf-8').read()
cm = re.search(r"CAMPS:\{(.*?)\},\n", src, re.S).group(1)
CT = {k: [a, b] for k, a, b in re.findall(r"(\w+):\['(\w+)','(\w+)'\]", cm)}
C = {k: {'th': CT[k], 's': camps.get(k)} for k in CT}
js = js.replace('__S__', json.dumps(S, ensure_ascii=False)).replace('__C__', json.dumps(C))
open(os.path.join(R, 'lab', 'src', 'js', '79n9-o-lab-elem146.js'), 'w', encoding='utf-8').write(js)
print('ok', len(S), len(C))
