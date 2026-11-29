"""Round 145g — the adventure-site survey (Kris: "they are still too sparse in terms of areas you can move around in … do playability analyses …
shortest path … longest path … averages in between"). Builds every floor of every site from the game's own generator and measures it:
size, open (walkable) share, the shortest walk from the way in to the stairs, the walk to sweep the whole floor and open every chest/secret.
Writes tests/out/site_survey.json.   python3 tests/site_survey.py"""
import sys, os, json; sys.path.insert(0, os.path.dirname(__file__))
from harness import game
JS = r"""(()=>{ var out=[]; var SPD=180;
  var bfs=function(F,sx,sy){ var W=F.w,H=F.h,S=F.solid,D=new Int32Array(W*H).fill(-1),q=[sx+sy*W]; if(S[q[0]])return D; D[q[0]]=0; for(var h=0;h<q.length;h++){ var i=q[h],x=i%W,y=(i/W)|0; [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){ var nx=x+d[0],ny=y+d[1]; if(nx<0||ny<0||nx>=W||ny>=H)return; var j=nx+ny*W; if(S[j]||D[j]>=0)return; D[j]=D[i]+1; q.push(j); }); } return D; };
  var tp=function(F,p){ if(!p)return null; var x=p.x!==undefined?p.x:p[0], y=p.y!==undefined?p.y:p[1]; if(x>F.w+2)x=Math.floor(x/F.T), y=Math.floor(y/F.T); return [Math.max(0,Math.min(F.w-1,x|0)),Math.max(0,Math.min(F.h-1,y|0))]; };
  for(var sec=1;sec<=4;sec++){ _rosterSitesFor(sec).forEach(function(S){ var n=S.floors, fl=[];
    for(var f=0;f<n;f++){ try{ var F=_buildSiteFloor(_siteFloorSpec(S,f,n)), W=F.w,H=F.h, open=0; for(var i=0;i<W*H;i++)if(!F.solid[i])open++;
        var st=F.site||{}, a=tp(F,st.entry||F.spawn), b=tp(F,st.exit), D=a?bfs(F,a[0],a[1]):null, reach=0; if(D)for(var k=0;k<W*H;k++)if(D[k]>=0)reach++;
        var short=b&&D?D[b[0]+b[1]*W]:-1, T=[].concat(st.treasure||[],st.secrets||[]).map(function(p){ return tp(F,p); }).filter(Boolean);
        // the long walk: greedy tour of every chest and secret, then the stairs; plus sweeping the open floor (seeing 5 tiles to each side)
        var tour=0, cur=a, left=T.slice(); while(cur&&left.length){ var Dc=bfs(F,cur[0],cur[1]), bi=-1, bd=1e9; left.forEach(function(p,i){ var d=Dc[p[0]+p[1]*W]; if(d>=0&&d<bd){ bd=d; bi=i; } }); if(bi<0)break; tour+=bd; cur=left.splice(bi,1)[0]; }
        if(cur&&b){ var De=bfs(F,cur[0],cur[1]); tour+=Math.max(0,De[b[0]+b[1]*W]); }
        var sweep=reach/10;
        fl.push({w:W,h:H,open:+(open/(W*H)).toFixed(3),reach:reach,short:short,tour:tour,sweep:Math.round(sweep),chests:(st.treasure||[]).length,secrets:(st.secrets||[]).length,rooms:F.stats&&F.stats.rooms||null,arena:!!st.arena}); }
      catch(e){ fl.push({err:String(e).slice(0,80)}); } }
    out.push({id:S.id,name:S.name,sec:sec,type:S.type,design:S.design,boss:S.boss,floors:fl}); }); }
  return out; })()"""
with game(painted=False, w=900, h=600) as g:
    g.wait(3000); out = g.js(JS)
os.makedirs(os.path.join(os.path.dirname(__file__), 'out'), exist_ok=True)
json.dump(out, open(os.path.join(os.path.dirname(__file__), 'out', 'site_survey.json'), 'w'), indent=1)
for s in out:
    F = [f for f in s['floors'] if 'err' not in f]
    print(s['id'][:26].ljust(26), len(s['floors']), 'open %.0f%%' % (100 * sum(f['open'] for f in F) / max(1, len(F))), 'short', sum(max(0, f['short']) for f in F), 'tour', sum(f['tour'] for f in F), 'errs', len(s['floors']) - len(F))
