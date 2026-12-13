#!/usr/bin/env python3
"""Round 175 — THE LAB BY THEME (Kris: "remake a new version of the lab with separate thematic tabs (with short titles so we can tile in more
tabs) for all of the items we are still working on, with updates to these tabs when we progress, instead of the round-based updates";
"have little yellow circles with a number on it for how many things need my input and once in the tab, be able to click "next" to get to
each of these for quicker navigation").

The content lives in tools/lab/themes_data.py (THEMES, edited every round: a section is updated in place, its `since` moved on when it needs
Kris again); the pictures' blob ids in tools/lab/themes_blobs.json. This writes lab/src/js/79t0-lab-themes.js:
  · one tab per theme (short name), in THEME order, before every other tab; the round tabs go to the archive drop-down (99-lab-sets.js);
  · a yellow circle on a tab = how many of its asks wait for you (an ask is answered once you mark it ✓ ? ✗ or write a note after its `since`);
  · "Next ▸" (bottom right) jumps to the next ask in the tab still waiting; the "All" tab lists every open item of every theme with Go →.
Picks are stored as <theme id>-<section k> (e.g. tTown-cmp_s3), like every Lab pick."""
import json, os, sys
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(os.path.join(H, '..', '..'))
sys.path.insert(0, H)
import themes_data as TD
B = json.load(open(os.path.join(H, 'themes_blobs.json'))) if os.path.isfile(os.path.join(H, 'themes_blobs.json')) else {}
T = TD.THEMES
miss = set()
for th in T:
    for s in th['sec']:
        for k in ('imgs', 'vids'):
            for it in s.get(k, []):
                if it[0] not in B: miss.add(it[0])
if miss: print('no blob yet for:', ', '.join(sorted(miss)))
D = {'T': T, 'B': B, 'UP': TD.UPDATED}
src = open(os.path.join(H, 'r168_lab.py'), encoding='utf-8').read()
i = src.index('(function(){ if(typeof LAB_TABS'); j = src.index('  var r168=function')
helpers = src[i:j].replace("typeof R168==='undefined'", "typeof TH175==='undefined'").replace('var B=R168.B', 'var B=TH175.B')
js = helpers + r"""
  var ST={you:['Your input','#ffd23f','#2a2208'],run:['Waiting on your run','#7ec8ff','#0c1a2a'],doing:['In progress (me)','#c8a8ff','#1c1430'],built:['Built','#8fe8a0','#0e2216'],later:['Later','#9aa0b4','#1a1d26']};
  var key=function(th,s){ return th.id+'-'+s.k; };
  var answered=function(th,s){ var p=LabApp.picks[key(th,s)]; if(!p)return false; if(!(p.verdict||p.notes))return false; return !s.since||!p.updatedAt||p.updatedAt>=s.since; };
  var waiting=function(th){ return th.sec.filter(function(s){ return s.ask&&!answered(th,s); }); };
  var md=function(t){ return esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/`(.+?)`/g,'<code>$1</code>').replace(/\n/g,'<br>'); };
  var vid2=function(b){ return b?'<video src="/_blob/'+b+'" controls loop muted playsinline preload="metadata" style="width:100%;border-radius:8px;border:1px solid #333;display:block;margin:6px 0"></video>':''; };
  var sec=function(th,s){ var st=ST[s.st]||ST.later, w=s.ask&&!answered(th,s), h='';
    h+='<div class="th-s'+(w?' th-w':'')+'" data-sec="'+s.k+'" data-ask="'+(s.ask?1:0)+'"><div class="th-h"><span class="th-st" style="color:'+st[1]+';border-color:'+st[1]+';background:'+st[2]+'">'+st[0]+'</span><b>'+md(s.h)+'</b>'+(s.up?'<span class="th-up">updated '+esc(s.up)+'</span>':'')+'</div>';
    if(s.p)h+='<p class="w4-p">'+md(s.p)+'</p>';
    if(s.rows)h+=tbl(s.head||null,s.rows.map(function(r){ return r.map(function(c,i){ return i===0&&!s.head?'<b>'+md(c)+'</b>':md(c); }); }));
    if(s.code)h+='<pre class="th-code">'+esc(s.code)+'</pre>';
    var nm=(s.imgs||[]).length+(s.vids||[]).length, pn=function(i){ return nm>1?'<input class="tl-n wl-n th-pn" data-k="'+key(th,s)+'_p'+i+'" value="'+esc((LabApp.picks[key(th,s)+'_p'+i]||{}).notes||'')+'" placeholder="💬 Note on this picture…">':''; };      /* round 175b (Kris: "make sure every input has a place for feedback"): a note under every picture */
    var media=(s.imgs||[]).map(function(m,i){ return '<div><b class="th-cap">'+md(m[1]||'')+'</b>'+img(B[m[0]],m[1])+pn(i)+'</div>'; }).concat((s.vids||[]).map(function(m,i){ return '<div><b class="th-cap">'+md(m[1]||'')+'</b>'+vid2(B[m[0]])+pn((s.imgs||[]).length+i)+'</div>'; }));
    if(media.length)h+='<div class="th-g" style="grid-template-columns:repeat(auto-fit,minmax('+(s.min||(media.length>1?300:480))+'px,1fr))">'+media.join('')+'</div>';
    if(s.p2)h+='<p class="w4-p">'+md(s.p2)+'</p>';
    if(s.ask)h+='<div class="th-ask"><span class="th-q">'+(w?'● ':'✓ ')+md(s.ask)+'</span><div class="w4-a">'+tag(key(th,s))+note(key(th,s),s.ph||'Your note…')+'</div></div>';
    else h+='<div class="th-ask th-fb"><span class="th-q th-fq">💬 Your feedback on this — anything wrong, or anything you like</span><div class="w4-a">'+tag(key(th,s))+note(key(th,s),'Your feedback…')+'</div></div>';      /* round 175b: a place for feedback on every section, not only the asks */
    return h+'</div>'; };
  var page=function(th){ var W=waiting(th), h='<div class="th-top"><b>'+esc(th.t)+'</b><span>Updated '+esc(th.up||TH175.UP)+' · '+(W.length?'<b style="color:#ffd23f">'+W.length+' waiting for you</b>':'nothing waiting for you')+'</span></div>';
    var gen=sec(th,{k:'general',h:'Anything else for this tab',st:'later'});      /* round 175b: a general box on every tab */
    if(th.id==='tAll')return h+all()+gen;
    return h+th.sec.map(function(s){ return sec(th,s); }).join('')+gen; };
  var all=function(){ var rows=[], byst={you:[],run:[],doing:[],later:[],built:[]};
    TH175.T.forEach(function(th){ if(th.id==='tAll')return; th.sec.forEach(function(s){ var w=s.ask&&!answered(th,s), g=w?'you':(s.st==='you'?'doing':s.st); (byst[g]||byst.later).push([th,s,w]); }); });
    var lab={you:'● Waiting for your input',run:'Waiting on a run of yours (the ▶ Run tab has the commands)',doing:'In progress (me), or answered and being built',later:'Later',built:'Built — to look at'};
    return Object.keys(lab).map(function(g){ var L=byst[g]; if(!L.length)return ''; return '<div class="th-s"><div class="th-h"><b>'+lab[g]+' ('+L.length+')</b></div>'+tbl(['Tab','Item',''],L.map(function(e){ return ['<b>'+esc(e[0].s)+'</b>',md(e[1].h)+(e[1].ask&&e[2]?'<br><span style="color:#ffd23f">'+md(e[1].ask)+'</span>':''),'<button class="th-go" data-th="'+e[0].id+'" data-k="'+e[1].k+'">Go →</button>']; }))+'</div>'; }).join(''); };
  var go=function(tid,k){ LabApp.tab=tid; LabApp.idx=0; LabApp.renderGrid(); setTimeout(function(){ var e=document.querySelector('.th-s[data-sec="'+k+'"]'); if(e){ e.scrollIntoView({behavior:'smooth',block:'start'}); e.classList.add('th-flash'); setTimeout(function(){ e.classList.remove('th-flash'); },1600); } },60); };
  var next=function(){ var th=TH175.T.find(function(t){ return t.id===LabApp.tab; }); if(!th)return; var L=[].slice.call(document.querySelectorAll('.th-s.th-w')); if(!L.length){ nb(); return; }
    var y=window.scrollY||0, sc=document.scrollingElement||document.documentElement, cur=null;
    var hd=document.querySelector('header.top'), hb=hd?hd.getBoundingClientRect().bottom:0; for(var i=0;i<L.length;i++){ var r=L[i].getBoundingClientRect(); if(r.top>hb+30){ cur=L[i]; break; } } if(!cur)cur=L[0];
    cur.scrollIntoView({behavior:'smooth',block:'start'}); cur.classList.add('th-flash'); setTimeout(function(){ cur.classList.remove('th-flash'); },1600); };
  var nb=function(){ var b=document.getElementById('th-next'), th=TH175.T.find(function(t){ return t.id===LabApp.tab; });
    if(!th){ if(b)b.style.display='none'; return; } if(!b){ b=document.createElement('button'); b.id='th-next'; b.onclick=next; document.body.appendChild(b); }
    var n=th.id==='tAll'?TH175.T.reduce(function(a,t){ return a+(t.id==='tAll'?0:waiting(t).length); },0):waiting(th).length; b.style.display='block'; b.innerHTML=n?'Next ▸ <span>'+n+'</span>':'✓ all answered here'; b.disabled=!n||th.id==='tAll'; };
  var badges=function(){ TH175.T.forEach(function(th){ var b=document.querySelector('#lab-tabs .lab-tab[data-tab="'+th.id+'"]'); if(!b)return; var n=th.id==='tAll'?TH175.T.reduce(function(a,t){ return a+(t.id==='tAll'?0:waiting(t).length); },0):waiting(th).length;
      var o=b.querySelector('.th-badge'); if(o)o.remove(); if(n)b.insertAdjacentHTML('beforeend','<span class="th-badge" title="'+n+' waiting for your input">'+n+'</span>'); b.classList.add('th-tab'); }); nb(); };
  if(!window._th175){ window._th175=1;
    var stl=document.createElement('style'); stl.textContent='.lab-tab.th-tab{padding:5px 10px;min-width:0;position:relative}.lab-tab.th-tab .n{display:none}'+
      '.th-badge{display:inline-flex;align-items:center;justify-content:center;min-width:18px;height:18px;padding:0 5px;margin-left:6px;border-radius:9px;background:#ffd23f;color:#1a1400;font:700 11px system-ui,sans-serif;box-shadow:0 0 0 2px rgba(0,0,0,.35)}'+
      '.th-top{display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap;margin:4px 0 10px;font:14px system-ui,sans-serif;color:#dfe6f2}.th-top span{color:#9aa0b4;font-size:12.5px}'+
      '.th-s{margin:10px 0 16px;padding:10px 12px;border:1px solid #2a3142;border-radius:10px;background:#0c111b;scroll-margin-top:calc(var(--lab-top-h, 220px) + 14px);transition:box-shadow .3s}.th-s.th-w{border-color:#ffd23f}.th-s.th-flash{box-shadow:0 0 0 3px #ffd23f}'+
      '.th-h{display:flex;gap:8px;align-items:center;flex-wrap:wrap;font:14px system-ui,sans-serif;color:#ebe6d6;margin-bottom:4px}.th-st{font:600 11px system-ui,sans-serif;border:1px solid;border-radius:10px;padding:1px 8px}.th-up{color:#7f8aa3;font-size:11.5px}'+
      '.th-ask{margin-top:8px;padding:8px;border-top:1px dashed #3a4256}.th-q{display:block;color:#ffe08a;font:13px system-ui,sans-serif;margin-bottom:4px}.th-w .th-q{color:#ffd23f;font-weight:600}'+
      '.th-g{display:grid;gap:10px;margin:6px 0}.th-cap{font:12px system-ui,sans-serif;color:#c8d4e4}.th-code{white-space:pre-wrap;background:#05080e;border:1px solid #2a3458;border-radius:8px;padding:8px 10px;color:#bfe8ff;font:12.5px Consolas,monospace;margin:6px 0}'+
      '.th-fq{color:#b8c4d8!important;font-weight:400!important}.th-pn{width:100%;box-sizing:border-box;margin:2px 0 8px;font-size:12px}.th-go{background:#1a2240;border:1px solid #6fe3f5;color:#dffaff;border-radius:7px;padding:2px 10px;cursor:pointer}'+
      '#lab-todo-btn{display:none!important}#th-next{position:fixed;right:18px;bottom:18px;z-index:9000;background:#ffd23f;color:#1a1400;border:0;border-radius:22px;padding:10px 18px;font:700 14px system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.5);display:none}#th-next span{background:#1a1400;color:#ffd23f;border-radius:9px;padding:0 6px;margin-left:4px}#th-next:disabled{opacity:.75;cursor:default}';
    document.head.appendChild(stl);
    var rt=LabApp.renderTabs; LabApp.renderTabs=function(){ var r=rt.apply(this,arguments); try{ badges(); }catch(e){} return r; };
    var touch=function(k){ var tid=k.split('-')[0]; if(!TH175.T.some(function(t){ return t.id===tid; }))return; var p=LabApp.picks[k]=LabApp.picks[k]||{}; p.updatedAt=new Date().toISOString();
      setTimeout(function(){ badges(); var th=TH175.T.find(function(t){ return t.id===tid; }), s=th&&th.sec.find(function(x){ return key(th,x)===k; }), e=s&&document.querySelector('.th-s[data-sec="'+s.k+'"]');
        if(e){ var w=s.ask&&!answered(th,s); e.classList.toggle('th-w',w); var q=e.querySelector('.th-q'); if(q)q.innerHTML=(w?'● ':'✓ ')+md(s.ask); } },30); };
    document.addEventListener('click',function(e){ var g=e.target.closest&&e.target.closest('.th-go'); if(g){ go(g.dataset.th,g.dataset.k); return; } var b=e.target.closest&&e.target.closest('.wl-sg'); if(b&&b.parentNode&&b.parentNode.dataset.k)touch(b.parentNode.dataset.k); },true);
    document.addEventListener('change',function(e){ var t=e.target.closest&&e.target.closest('.wl-n'); if(t&&t.dataset.k)touch(t.dataset.k); },true); }
  TH175.T.slice().reverse().forEach(function(th){ LAB_TABS.unshift({ id:th.id, name:th.s, blurb:'<b>'+esc(th.t)+'.</b> '+md(th.b||''),
    designs:th.sec.filter(function(s){ return s.ask; }).map(function(s){ return {id:s.k,name:s.h}; }), render:function(){ setTimeout(nb,0); return page(th); } }); });
})();
"""
out = '// 79t0-lab-themes.js — round 175: the Lab by theme (made by tools/lab/themes.py from themes_data.py — edit there). Picks: <theme>-<k>.\nvar TH175=' + json.dumps(D, ensure_ascii=False, separators=(',', ':')) + ';\n' + js
open(os.path.join(R, 'lab', 'src', 'js', '79t0-lab-themes.js'), 'w', encoding='utf-8').write(out)
print('ok', len(out) // 1024, 'KB,', len(T), 'tabs,', sum(1 for th in T for s in th['sec'] if s.get('ask')), 'asks')
