#!/usr/bin/env python3
"""Round 167 — the Lab tab "Round 167": the painted docks (the village pier laid with its pieces, the harbour sites' long docks), the guardians
in the crypt's windows, the Yule Tree at the top of the rune, the six load proposals done, your round-166 notes, this round's proposals (the
road pieces, the town at size B with funding), the paint list. Reads tools/lab/r167_blobs.json. Writes lab/src/js/79n9-zj-lab-r167.js."""
import json, os
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(os.path.join(H, '..', '..'))
B = json.load(open(os.path.join(H, 'r167_blobs.json')))
FIX = [['"you saw my note on the painted image for the dock as well? let\'s make sure to do that as well"', 'The village pier is now laid with its painted pieces: stone steps at the shore, two-board lengths along the whole pier, a jetty on each finger, and the end platform with the notch once the notch is shown. The boards painted into the ground under it are gone (the water shows), so only the painted pier is seen; you still walk on it as before.'],
       ['hsite ?: "nope, still need a longer dock and the boat right next to the dock"', 'Every harbour site has the long painted dock with the World-Tree longboat moored beside it: from the harbour house out over its boards and beyond, 6.5 tiles at first, 8 once the realm\'s isle is won, 9.5 once its tower and dungeon fall (it stops short if land is in the way). The old short dock and its separate boat are hidden. Docks facing north, east or west are the south-facing painting turned for now; the same dock painted facing those ways is on the paint list so nothing stands on its head.'],
       ['crypt ?: "it should be the boss, not the site that shows in each window"', 'Each window holds the guardian itself, greyed to stone. The windows were measured on each of the five chamber paintings (they differ by stage), so every figure stands on its own window\'s sill; Tab on the floor in front of one wakes it.'],
       ['relic ?: "let\'s have the jule tree at 12 o-clock at the top of the world tree rune at the city center"', 'The Yule Tree stands at 12 o\'clock on the World-Tree rune (shot). The Maypole keeps the south lawn.'],
       ['All six load proposals ✓', 'Done, each below.'],
       ['v_b ✓ (the town a quarter wider)', 'Planned with the funding (they share the quarters\' squares): round 168. It re-lays every quarter, so it gets a round of its own.']]
LOADS = [['l_area', 'Pictures by place', 'The rooms\' pictures (every interior, the trophies, the Hall\'s altar and cups, the sigil stones, the road trial: 22 MB) now come in the background after the world opens. The hero portrait\'s page still comes at boot (the profile picker shows it). A room waits for its own pictures if you walk in during the first seconds ("The door opens…"), and they jump the queue.'],
         ['l_boss', 'Boss figures when needed', 'A boss farther than 4,000 px is only hidden, not fetched; its figure loads as you come near.'],
         ['l_logo', 'The logo candidates out', 'Only the eight logos with a job load (was 20).'],
         ['l_site', 'A site waits for its own', 'A site\'s loading screen waits only for the background pictures sites use, moved to the front of the queue as you step in; the rooms\', the feast\'s and the end\'s pictures no longer hold it up.'],
         ['l_cache', 'Kept on the device', 'The hosted game keeps its pictures between visits (a service worker, /play/sw.js, made by the build). Its cache is named for the assets\' version, so a new build\'s pictures are fetched fresh. Nothing changes for local play.'],
         ['l_small', 'Smaller pages', 'New pages are saved at quality 84 (was 88), about 10 % smaller. Measured on the existing pages: re-saving them at 80 would save 16 % (about 24 MB), but each painting would be compressed a second time, and git history would grow by about 125 MB. Those were not re-saved. ✓ "resave" below if you want it anyway.']]
PROPS = [['resave', 'Re-save the existing pages', 'All 234 pages at quality 80: 24 MB less to download, a slight second-generation softening, about 125 MB more in git history.', 'My advice: not worth it'],
         ['roads', 'Painted roads: the six pieces (shot)', 'Laid along the village streets into the ground painting (no cost per frame). The straight piece is narrow next to the junctions; a wider straight would be asked if you want them.', ''],
         ['town', 'Round 168: the town at size B, with Hallvard, the Planning Board and the Town Ledger', 'The quarters re-laid with the rings at 19 and 32 tiles; each season\'s slate of projects on the board in the Great Hall, funded with Hallvard; the Ledger in the Tome. Their paintings are on this round\'s list.', '']]
PAINT = [['sc_dk167_docks', 'The long dock facing north and facing sideways (no turning)'], ['sc_fd167_fund', 'Hallvard the Town Planner, the Planning Board (and finished), the Town Ledger, a project seal']]
KEPT = [['The town at size B; Hallvard, the board, the Ledger', 'r168'], ['The crypt\'s gauntlet at the rune well', 'r168'], ['Every adventure site to its layout at +50 %, Gildenmark first', 'r168'], ['The Relic Hall\'s room', 'r168'],
        ['The geese and cranes on the title', 'when their clips are in'], ['The remaining sequence puzzles; the end', 'r168–r169']]
CMD = [['Push round 167', '<code>cd C:\\Claude\\games\\Zeldara-v4</code> then <code>git push origin main</code>'], ['The paintings', '<code>.\\tools\\sprites\\paint.ps1 -List r167</code> (2 sheets, 7 pictures)'],
       ['The benchmark (still owed)', 'Ctrl+F5, then <code>?bench=1</code>, keeping the tab in front'], ['The title clips (12)', '<code>.\\tools\\title\\title_gemini.ps1</code>']]
D = dict(B=B, FIX=FIX, LOADS=LOADS, PROPS=PROPS, PAINT=PAINT, KEPT=KEPT, CMD=CMD)
js = r"""(function(){ if(typeof LAB_TABS==='undefined'||typeof R167==='undefined')return;
  var esc=function(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'); }, P=function(k){ return LabApp.picks[k]||{}; };
  var tag=function(k){ var v=P(k).verdict; return '<span class="wl-seg" data-k="'+k+'">'+[['pick','✓'],['maybe','?'],['cut','✗']].map(function(b){ return '<button class="vbtn wl-sg'+(v===b[0]?' on '+b[0]:'')+'" data-v="'+b[0]+'">'+b[1]+'</button>'; }).join('')+'</span>'; };
  var note=function(k,ph){ return '<input class="tl-n wl-n" data-k="'+k+'" value="'+esc(P(k).notes||'')+'" placeholder="'+(ph||'Note…')+'">'; };
  var B=R167.B, p=function(t){ return '<p class="w4-p">'+t+'</p>'; }, box=function(inner,bc){ return '<div class="w4-c" style="border-color:'+(bc||'#c8b8ff')+'">'+inner+'</div>'; };
  var tbl=function(head,rows){ return '<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:12px;margin:6px 0">'+(head?'<tr style="color:#9aa0b4;text-align:left">'+head.map(function(h){ return '<th style="padding:3px 6px">'+h+'</th>'; }).join('')+'</tr>':'')+rows.map(function(r){ return '<tr style="border-top:1px solid #2a2f3a">'+r.map(function(c){ return '<td style="padding:4px 6px;vertical-align:top">'+c+'</td>'; }).join('')+'</tr>'; }).join('')+'</table></div>'; };
  var img=function(b,alt){ return b?'<img loading="lazy" src="/_blob/'+b+'" alt="'+esc(alt||'')+'" style="width:100%;border-radius:8px;border:1px solid #333;display:block;margin:6px 0">':''; };
  var vid=function(b){ return b?'<video src="/_blob/'+b+'" controls loop muted playsinline style="width:100%;border-radius:8px;border:1px solid #333;display:block;margin:6px 0"></video>':''; };
  var row=function(k,t,d,s){ return '<div style="margin:8px 0;padding:8px 10px;border:1px solid '+(/recommended/.test(t)?'#9fe8a0':'#2a2f3a')+';border-radius:8px"><b>'+esc(t)+'</b><p class="w4-p" style="margin:4px 0;font-size:12px">'+esc(d)+'</p>'+(s?'<p class="w4-p" style="margin:2px 0;font-size:12px;color:#9fe8a0">'+esc(s)+'</p>':'')+'<div class="w4-a">'+tag('r167-'+k)+note('r167-'+k)+'</div></div>'; };
  var r167=function(){ var h='';
    h+=box('<h3>⭐ Your notes this round, done</h3>'+tbl(['You said','Done'],R167.FIX.map(function(r){ return ['<b>'+esc(r[0])+'</b>',esc(r[1])]; }))+'<div class="w4-a">'+tag('r167-fixes')+note('r167-fixes')+'</div>','#9fe8a0');
    [['pier','The village pier, laid with its painted pieces (stage 4)'],['docks','Four harbour sites: the long dock with its longboat beside it'],['crypt1','The crypt at stage 1: each guardian in its window'],['crypt3','The crypt at stage 3'],['yule','Winter: the Yule Tree at 12 o\'clock on the rune'],['help','The ? rune-stone, painted']].forEach(function(s){ if(B[s[0]])h+=box('<h3>'+esc(s[1])+'</h3>'+img(B[s[0]],s[1])+'<div class="w4-a">'+tag('r167-'+s[0])+note('r167-'+s[0])+'</div>','#c8b8ff'); });
    h+=box('<h3>The six load proposals, done</h3>'+tbl(['','What changed'],R167.LOADS.map(function(r){ return ['<b>'+esc(r[1])+'</b>',esc(r[2])]; }))+'<div class="w4-a">'+tag('r167-loads')+note('r167-loads')+'</div>','#9fe8a0');
    h+=box('<h3>⭐ This round\'s proposals (✓ the ones you want)</h3>'+R167.PROPS.map(function(r){ return row(r[0],r[1],r[2],r[3])+(r[0]==='roads'&&B.roads?img(B.roads,'The six road pieces'):''); }).join(''),'#ffb070');
    h+=box('<h3>Paintings asked (paint list r167)</h3>'+tbl(['Sheet','What'],R167.PAINT.map(function(r){ return ['<code>'+esc(r[0])+'</code>',esc(r[1])]; })),'#9aa0b4');
    h+=box('<h3>Kept for the next rounds — nothing dropped</h3>'+tbl(['What','When'],R167.KEPT.map(function(r){ return ['<b>'+esc(r[0])+'</b>',esc(r[1])]; })),'#9aa0b4');
    h+=box('<h3>⭐ For you to run</h3>'+tbl(['','how'],R167.CMD.map(function(r){ return ['<b>'+esc(r[0])+'</b>',r[1]]; })),'#ffb070');
    return h; };
  LAB_TABS.push({ id:'r167', name:'Round 167: the painted docks, the guardians in the crypt, the Yule Tree, faster loads',
    blurb:'<b>This round.</b> The village pier and the harbour sites\' docks painted, each guardian in its own crypt window, the Yule Tree at the top of the rune, and the six load proposals you ✓\'d. ⭐ boxes want your ✓.',
    designs:[{id:'r167',name:'Round 167'}], render:function(){ return r167(); } });
})();
"""
out = '// 79n9-zj-lab-r167.js — round 167 (made by tools/lab/r167_lab.py — edit there). Picks: r167-<id>.\nvar R167=' + json.dumps(D, ensure_ascii=False, separators=(',', ':')) + ';\n' + js
open(os.path.join(R, 'lab', 'src', 'js', '79n9-zj-lab-r167.js'), 'w', encoding='utf-8').write(out); print('ok', len(out) // 1024, 'KB')
