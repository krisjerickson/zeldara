"""Round 171b — every boss form's extra health bars (Ward / Guard / Plate) and which survive the boss plan's share at each difficulty. Writes tools/lab/r171b_bars.json."""
import sys, os, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','tests'))
from harness import game
with game(new=False, painted=False) as g:
    g.wait(6000)
    r = g.js(r"""(()=>{ var out=[]; Object.keys(BOSS_PHASES).forEach(function(k){ var B=BOSS_PHASES[k], M=MDEFS[k]; if(!M)return;
      B.phases.forEach(function(P,i){ var form=P?P.form:null, E=(typeof BP2D!=='undefined')&&(BP2D.slots[k]||(form&&BP2D.slots[form])||BP2D.slots[k+'_'+(i+1)]);
        var bars=(P&&P.bars)||[]; var kept=[0,1,2,3].map(function(L){ if(!E||!bars.length)return bars.map(function(b){return b.k;}).join('+'); var n=E.r.length, f=BP2D.f[L], keep=E.r.slice(0,Math.min(n,Math.max(BP2D.min||2,Math.ceil(n*f-1e-9)))); var kb=keep.filter(function(e){ return e[0]==='b'; }).map(function(e){ return e[1]; }); var hasB=E.r.some(function(e){ return e[0]==='b'; }); return bars.filter(function(b,j){ return !hasB||kb.indexOf(j)>=0; }).map(function(b){return b.k;}).join('+'); });
        out.push([k,M.name,B.q,i+1,bars.map(function(b){ return b.k+':'+b.f+'@'+b.at; }).join(' '),kept,E?E.r.map(function(e){ return e[0]+(e[0]==='n'?':'+e[1]:e[0]==='b'?e[1]:''); }).join(','):'(no plan)',form]); }); });
      return {rows:out, info:BOSS_BAR_INFO, f:BP2D.f}; })()""")
    json.dump(r, open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'r171b_bars.json'),'w'), indent=1)
    print('errs', g.errs[:2])
