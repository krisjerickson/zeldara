#!/usr/bin/env python3
"""Round 159 — every adventure site's floors, from the game's own generator (Kris: "i also want to see the new layouts of all of the adventure
sites, with clarifications on all the different puzzle and engagement locations and other key features of each site, with some supporting
snapshots from the game"). Writes tests/out/sites159.json: per floor the walls and ground, the way in and the stairs, chests, secret doors,
the puzzle pieces, rooms, calm rooms, the boss arena, the lights and the labelled places; per site its puzzle record (what it asks of you).
    python3 tools/sites159/site_dump.py      (then tools/sites159/site_maps.py draws them)"""
import sys, os, json; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); sys.path.insert(0, os.path.join(R, 'tests'))
from harness import game
JS = r"""(()=>{ var out=[]; var px=function(F,p){ if(!p)return null; var x=p.x!==undefined?p.x:p[0], y=p.y!==undefined?p.y:p[1]; if(x>F.w+2)x=x/F.T, y=y/F.T; return [Math.round(x*10)/10,Math.round(y*10)/10]; };
  for(var sec=1;sec<=4;sec++){ _rosterSitesFor(sec).forEach(function(S){ var n=S.floors, fl=[];
    for(var f=0;f<n;f++){ try{ var F=_buildSiteFloor(_siteFloorSpec(S,f,n)), st=F.site||{}, W=F.w, H=F.h, sol='', base=[];
        for(var i=0;i<W*H;i++)sol+=F.solid[i]?'1':'0';
        if(F.base&&F.base.length===H)for(var y=0;y<H;y++)base.push(Array.prototype.slice.call(F.base[y])); else if(F.base&&F.base.length===W*H)base=Array.prototype.slice.call(F.base);
        fl.push({w:W,h:H,T:F.T,solid:sol,base:base,entry:px(F,st.entry||F.spawn),exit:px(F,st.exit),
          treasure:(function(t){ if(!t||!t.length)return []; if(typeof t[0]==='number')return [px(F,t)]; return t.map(function(p){ return px(F,p); }); })(st.treasure),secrets:(st.secrets||[]).map(function(s){ return {at:px(F,s),kind:s[2]||null}; }),
          pz:(st.pz&&st.pz.objs||[]).map(function(o){ var r={t:o.t,x:o.x,y:o.y}; ['i','key','main','right','cells','sub'].forEach(function(k){ if(o[k]!==undefined)r[k]=o[k]; }); return r; }),
          pzx:st.pz?Object.keys(st.pz).filter(function(k){ return k!=='objs'; }).reduce(function(a,k){ var v=st.pz[k]; a[k]=v; return a; },{}):null,
          rooms:st.rooms||[],calm:(st.calm||[]).map(function(p){ return px(F,p); }),arena:st.arena?JSON.stringify(st.arena).slice(0,300):null,
          lights:(F.lights||[]).map(function(L){ return [Math.round((L.x||0)/F.T*10)/10,Math.round((L.y||0)/F.T*10)/10,L.col||L.color||null,L.r||null,L.kind||L.t||null]; }),
          sprites:(F.sprites||[]).map(function(s){ return [s.zid||s.id||s.key||'',Math.round((s.x||0)/F.T*10)/10,Math.round((s.y||0)/F.T*10)/10]; }),
          labels:(F.labels||[]).map(function(l){ return [l.text||l.t||'',Math.round((l.x||0)/F.T*10)/10,Math.round((l.y||0)/F.T*10)/10]; }),
          stats:F.stats||null,zsp:F.zsp?Object.keys(F.zsp).slice(0,20):null,dark:F.dark||null,zvoid:F.zvoid?String(F.zvoid.kind||F.zvoid).slice(0,40):null}); }
      catch(e){ fl.push({err:String(e).slice(0,160)}); } }
    var D0=(typeof ZSP!=='undefined'&&ZSP.T&&ZSP.T[S.design])||null, D=D0?{n:D0.n,d:D0.d,liq:D0.liq,arena:D0.arena||null}:null, Rc=(typeof ZS147!=='undefined'&&ZS147.REC&&ZS147.REC[S.design])||null;
    out.push({id:S.id,name:S.name,sec:sec,type:S.type,design:S.design,boss:S.boss||null,floors:fl,design_info:D,rec:Rc?JSON.parse(JSON.stringify(Rc)):null}); }); }
  return out; })()"""
with game(painted=False, w=900, h=600) as g:
    g.wait(3000); out = g.js(JS)
os.makedirs(os.path.join(R, 'tests', 'out'), exist_ok=True)
json.dump(out, open(os.path.join(R, 'tests', 'out', 'sites159.json'), 'w'))
for s in out: print(s['id'].ljust(24), s['name'].ljust(24), len(s['floors']), 'floors', sum(len(f.get('pz', [])) for f in s['floors']), 'pieces', 'errs', sum(1 for f in s['floors'] if 'err' in f))
