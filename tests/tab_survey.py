"""Round 146 — every place Tab does something in the world, and the pairs closer than 3 tiles (Kris: "Do a full analysis of any overlapping tab
interactions"). Writes tests/out/tab_survey.json.   python3 tests/tab_survey.py"""
import sys, os, json; sys.path.insert(0, os.path.dirname(__file__))
from harness import game
JS = r"""(()=>{ var ws=game.scene.getScene('World'), wd=ws.wd, T=TILE, P=[];
  var add=function(kind,name,x,y){ if(x==null||y==null||isNaN(x))return; P.push({k:kind,n:String(name||kind).slice(0,40),x:+x,y:+y}); };
  (wd.waystones||[]).forEach(function(w){ add('waystone',w.name||w.id,w.x,w.y); });
  (wd.buildings||[]).forEach(function(b){ add('door',b.type,(b.worldX!==undefined?b.worldX:b.dx)+(b.w||0)/2,(b.worldY!==undefined?b.worldY:b.dy)+(b.h||0)); });
  (ws.siteObjs||[]).forEach(function(o){ var s=o.site||o.data||o; add('site',s.id||s.name,(o.x!==undefined?o.x:s.x)/T,(o.y!==undefined?o.y:s.y)/T); });
  (wd.gates||[]).forEach(function(g){ add('gate',g.name||g.id,g.x,g.y); });
  (wd.caches||[]).forEach(function(c){ add('search',c.id,c.x,c.y); });
  (ws._camps||[]).forEach(function(c){ add('camp',c.id||c.kind||'camp',(c.x>2000?c.x/T:c.x),(c.y>2000?c.y/T:c.y)); });
  (ws._fairies||[]).forEach(function(f){ var o=f.spr||f.cont||f; add('fairy',f.id||f.name,(o.x||f.x)/T,(o.y||f.y)/T); });
  (ws._folk||[]).concat(ws._villageNPCs||[]).forEach(function(n){ var o=n.spr||n.cont||n.sprite||n; add('npc',n.name||n.n||n.id,(o.x||n.x)/T,(o.y||n.y)/T); });
  (wd._shrines||[]).forEach(function(s){ add('shrine',s.id,s.x/T,s.y/T); });
  (ws.villageNPCs||ws._vnpcs||[]).forEach(function(n){ var o=n.spr||n.cont||n; add('npc',n.name||n.n||n.id,(o.x||n.x)/T,(o.y||n.y)/T); });
  var pairs=[]; for(var i=0;i<P.length;i++)for(var j=i+1;j<P.length;j++){ var d=Math.hypot(P[i].x-P[j].x,P[i].y-P[j].y); if(d<3&&!(P[i].k==='door'&&P[j].k==='door'))pairs.push([P[i].k+':'+P[i].n,P[j].k+':'+P[j].n,+d.toFixed(2)]); }
  var c={}; P.forEach(function(p){ c[p.k]=(c[p.k]||0)+1; }); return {counts:c,pairs:pairs.sort(function(a,b){ return a[2]-b[2]; })}; })()"""
with game(painted=False, w=900, h=600) as g:
    g.wait(6000); out = g.js(JS)
json.dump(out, open(os.path.join(os.path.dirname(__file__), 'out', 'tab_survey.json'), 'w'), indent=1)
print(out['counts']); print(len(out['pairs']), 'pairs under 3 tiles'); [print(p) for p in out['pairs'][:30]]
