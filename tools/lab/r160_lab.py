#!/usr/bin/env python3
"""Round 160 — the Lab: round 160 at the top of the lighting tab (renamed "Rounds 157–160"), updated in place. Reads tools/lab/r160_blobs.json.
Writes lab/src/js/79n9-zc-lab-r160.js.      python3 tools/lab/r160_lab.py"""
import json, os, subprocess, sys
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(os.path.join(H, '..', '..'))
B = json.load(open(os.path.join(H, 'r160_blobs.json')))
SZ = json.loads(subprocess.run([sys.executable, os.path.join(R, 'tools', 'size', 'size_budget.py'), '--json'], capture_output=True, text=True).stdout)
FIX = [['village ?: "pulsing is still too much"', 'The lights barely breathe now: 5 % (was 14 %, and 50 % before round 159), each on its own slow rhythm, and on the game\'s clock (they had been counting frames).'],
       ['village ?: "video also seems to be sped up, make sure it\'s game speed, and zoom of a typical game"', 'The recordings now run at exactly game speed (two 1/60 s game steps for every 1/30 s frame of video) and at the game\'s own zoom (1.4), the camera following you.'],
       ['village ?: "the entire tree should also glow, as well as the runes around the edge of the tree"', 'At night the Runestone Green\'s world-tree, its roots and the ring of runes glow with their own teal, breathing once every 7 s, shining through the dark (you and the villagers walk over it, not under the glow).'],
       ['village ?: "we also need more street lanterns"', 'From your picks (lamp posts 1–7; lanterns 2–7 — no paper lantern; the moth-winged fairy lantern kept for fairy places): a lantern by every door, a lamp post at every fourth house, eight posts round the Green. Each throws a warm pool through the dark.'],
       ['vl_moon ✗: "always have moonlight at a good balanced amount"', 'Kept as it is: the moonlight is the same every night (the moon-phase idea is dropped).'],
       ['size ?: "budget can be up to 2.5 GB" / 720p AV1 ✓', 'The budget is 2.5 GB (the ledger checks it every round); the cut-scenes will be 720p AV1/VP9. Today\'s estimate stays ~1.06 GB.'],
       ['title ?: "the birds go too fast across the screen, and don\'t flap their wings enough"', 'The new single bird (round 159\'s paint) with its full down-stroke, copied into a flock of five, each out of step; they cross in 19–26 s (was 9–13).'],
       ['title ?: "the animals need to have an in-between pose … make that the default"', 'Asked (paint list r160): each animal\'s in-between resting pose and a tiny idle. The game already rests on it as soon as it is in.'],
       ['title ?: "fog is still not moving"', 'New fog: two layers of soft cloud scrolling left at their own speeds (11 and 6.5 px a second), held to the lower right.'],
       ['title ?: "see if we can add some leaves falling from the tree of life"', '16 small glowing leaves drifting down from the canopy, swaying, fading as they fall.'],
       ['title ?: "in the top right, there is a hill that looks like it has a moving aurora effect"', 'The moving sky had been bending the mountains under it. The mountains and hilltops of the top right are now held still (cut from the painting itself); only the sky moves.'],
       ['Your benchmark', 'Its wording is round 157\'s report, so it came from an older copy of the game (round 158 changed the report and the fixes it measures). Please reload with Ctrl+F5 and run <code>?bench=1</code> again: the new report starts with "Build: round 160+" and gives half-frame, 99 % and hitch counts.']]
PICK = [('sc_vl159_lamps', 'Village lanterns (round 159)', 'r160-vl159_lamps'), ('sc_vl159_torches', 'Torches and fires', 'r160-vl159_torches'),
        ('sc_lh159_lighthouse', 'The lighthouse (1–3) and river posts (4–8)', 'r160-lh159'), ('sc_sh159_shades', 'The shades', 'r160-sh159')]
KEPT = [['The brazier slits, the Lampwight, the night watchman', 'paintings asked this round (r160); built in r161 when they are in'],
        ['The shades in the shade-trap sites', 'r161 (their frames are in)'], ['The frames batch (heroes 128 clips, ~$36)', 'r161'], ['Fairy familiars give light; sun- and moon-position shadows', 'r161'],
        ['Picked puzzles, trials, drama; the layer decisions; interiors and the Hall of Deeds lighting', 'r161–r163'], ['Phaser 4 follow-ups (outline ring, ?engine=3, sweep, test_round151)', 'r161']]
CMD = [['Push round 160', '<code>cd C:\\Claude\\games\\Zeldara-v4</code> then <code>git push origin main</code>'],
       ['Paint round 160 (6 sheets, 56 pictures)', '<code>.\\tools\\sprites\\paint.ps1 -List r160</code> — the title animals\' in-between pose (3), the brazier slits, the Lampwight, the night watchman'],
       ['The benchmark again', 'Ctrl+F5 on the game, then <code>?bench=1</code>; paste the result (it starts "Build: round 160+")']]
D = dict(B=B, FIX=FIX, PICK=PICK, KEPT=KEPT, CMD=CMD, TOTAL=round(SZ['total_mb']), BUDGET=SZ['budget_mb'])
js = r"""(function(){ if(typeof LAB_TABS==='undefined'||typeof R160==='undefined')return;
  var esc=function(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'); }, P=function(k){ return LabApp.picks[k]||{}; };
  var tag=function(k){ var v=P(k).verdict; return '<span class="wl-seg" data-k="'+k+'">'+[['pick','✓'],['maybe','?'],['cut','✗']].map(function(b){ return '<button class="vbtn wl-sg'+(v===b[0]?' on '+b[0]:'')+'" data-v="'+b[0]+'">'+b[1]+'</button>'; }).join('')+'</span>'; };
  var note=function(k,ph){ return '<input class="tl-n wl-n" data-k="'+k+'" value="'+esc(P(k).notes||'')+'" placeholder="'+(ph||'Note…')+'">'; };
  var B=R160.B, p=function(t){ return '<p class="w4-p">'+t+'</p>'; }, box=function(inner,bc){ return '<div class="w4-c" style="border-color:'+(bc||'#c8b8ff')+'">'+inner+'</div>'; };
  var tbl=function(head,rows){ return '<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:12px;margin:6px 0">'+(head?'<tr style="color:#9aa0b4;text-align:left">'+head.map(function(h){ return '<th style="padding:3px 6px">'+h+'</th>'; }).join('')+'</tr>':'')+rows.map(function(r){ return '<tr style="border-top:1px solid #2a2f3a">'+r.map(function(c){ return '<td style="padding:4px 6px;vertical-align:top">'+c+'</td>'; }).join('')+'</tr>'; }).join('')+'</table></div>'; };
  var img=function(b,alt){ return b?'<img loading="lazy" src="/_blob/'+b+'" alt="'+esc(alt||'')+'" style="width:100%;border-radius:8px;border:1px solid #333;display:block;margin:6px 0">':''; };
  var vid=function(b){ return b?'<video src="/_blob/'+b+'" autoplay loop muted playsinline style="width:100%;border-radius:8px;display:block;margin:6px 0"></video>':''; };
  var r160=function(){ var h='';
    h+=box('<h3>⭐ Round 160 — your notes on round 159, done</h3>'+tbl(['Your note','Done'],R160.FIX.map(function(r){ return ['<b>'+esc(r[0])+'</b>',r[1]]; }))+'<div class="w4-a">'+tag('r160-fixes')+note('r160-fixes','Better? Paste the new benchmark here too')+'</div>','#9fe8a0');
    [['green160','The Runestone Green at night: the tree and its runes glowing, the new lanterns (game speed, game zoom)','r160-green'],['village160','Walking through the village at night: a lantern by every door, a post at every fourth house (game speed, game zoom)','r160-village'],['title160','The title, take 7: the new birds, the fog drifting, leaves from the Tree of Life, the top-right mountains still (60 s)','r160-title']].forEach(function(v){
      if(B[v[0]])h+=box('<h3>'+esc(v[1])+'</h3>'+vid(B[v[0]])+'<div class="w4-a">'+tag(v[2])+note(v[2])+'</div>','#9fe8a0'); });
    h+=box('<h3>⭐ Pick from the new paintings (round 159)</h3>'+p('Numbered; write the numbers you want in each note, ✓ for all, ✗ for none. The lighthouse (take A) and the river posts are already placed by the shore and the river near the village, so you can see them at night; the rest go in when picked.')
      +R160.PICK.map(function(L){ return '<div style="margin:10px 0"><b>'+esc(L[1])+'</b>'+img(B[L[0]],L[1])+'<div class="w4-a">'+tag(L[2])+note(L[2],'Which numbers?')+'</div></div>'; }).join(''),'#ffb070');
    h+=box('<h3>The download size</h3>'+p('Budget now <b>'+(R160.BUDGET/1000).toFixed(1)+' GB</b> (your note). The whole finished game is estimated at <b>~'+(R160.TOTAL/1000).toFixed(2)+' GB</b>, with the cut-scenes at 720p AV1/VP9 (your ✓). The ledger runs every round.'),'#9fe8a0');
    h+=box('<h3>Kept for the next rounds — nothing dropped</h3>'+tbl(['What','When'],R160.KEPT.map(function(r){ return ['<b>'+esc(r[0])+'</b>',esc(r[1])]; })),'#9aa0b4');
    h+=box('<h3>⭐ For you to run</h3>'+tbl(['','how'],R160.CMD.map(function(r){ return ['<b>'+esc(r[0])+'</b>',r[1]]; })),'#ffb070');
    return h; };
  var T=LAB_TABS.filter(function(t){ return t.id==='r157'; })[0];
  if(T){ var r0=T.render; T.name='Rounds 157–160: the lighting plan, the village at night, the title'; T.designs=(T.designs||[]).concat([{id:'r160',name:'Round 160'}]);
    T.blurb='<b>This round (160):</b> your round-159 notes — the village lights barely breathing, the Green\'s tree and runes glowing, lanterns by every door and posts along the ways, the lighthouse and river lights, the title\'s birds, fog, falling leaves and still mountains; the new paintings to pick; the 2.5 GB budget. Below: rounds 157–159.';
    T.render=function(){ return r160()+r0.apply(this,arguments); }; }
})();
"""
out = '// 79n9-zc-lab-r160.js — round 160 (made by tools/lab/r160_lab.py — edit there). Picks: r160-<id>.\nvar R160=' + json.dumps(D, ensure_ascii=False, separators=(',', ':')) + ';\n' + js
open(os.path.join(R, 'lab', 'src', 'js', '79n9-zc-lab-r160.js'), 'w', encoding='utf-8').write(out); print('ok', len(out) // 1024, 'KB')
