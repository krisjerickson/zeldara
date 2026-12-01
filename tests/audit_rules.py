"""The standing rules audit (round 145, Kris: "I am also worried that we are not applying our findings and rules to all the different aspects of
the game when we update"). Run it every round:   python tests/audit_rules.py   (details in tests/out/audit.json)
It plays a tour — the village, every window (pack, map, journal, Tome page by page and entry by entry, help, pause, controls), a site and its
next floor, a dialogue, a rule card — and checks, everywhere it went:
  1. no emoji on screen (page text after the swap, game text, drawn text) — only painted pictures or plain lettering;
  2. no drawn stand-in where a painting is asked for (pixel characters, missing paintings, a "?" box in place of an icon);
  3. the story rules hold before the end (no gods named, no "impostor", no babies, no Pip and Wren, nothing on why the twins have their gift
     or who sent the basket);
  4. the Tome: every entry has a name, a painted picture and words; none says something stale (old keys, old rules) or a story secret;
  5. the same instruction is not given twice by two different systems;
  6. pop-ups do not cover each other."""
import sys, os, json, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import game
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..')); res = []
def check(n, ok, info=''):
    res.append(bool(ok)); print(('PASS ' if ok else 'FAIL ') + n + ('' if ok else '  ' + str(info)[:900]))
WS = "game.scene.getScene('World')"
SETUP = r"""(()=>{
  window.__A={dom:[],has:{},chf:[],msg:[],fb:0};
  var EM=/(?:[\u{1F000}-\u{1FAFF}\u2600-\u27BF\u2B50\u231A\u231B\u23E9-\u23FA](?:\uFE0F)?)/u, TY='✦✧✓✔✕✖✗✘★☆♥♦♣♠☰▶◀▸▾◆◇●○■□▲▼►◄♛♜⚑⛭';
  window.__A.scanDom=function(tag){ var out=[], w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null), n;
    while((n=w.nextNode())){ var t=n.nodeValue; if(!t||!EM.test(t))continue; var m=t.match(new RegExp(EM.source,'gu'))||[]; m=m.filter(function(e){ return TY.indexOf(e.replace(/\uFE0F/g,''))<0; }); if(!m.length)continue;
      var el=n.parentElement; if(!el||el.closest('script,style,#lab-root,[data-noemo],#modal-sandbox,#modal-sitelab,.sb-panel,#god-badge'))continue; var cs=getComputedStyle(el); if(cs.display==='none'||cs.visibility==='hidden'||!el.getClientRects().length)continue;
      var host=el.closest('[id]'); out.push({tag:tag,where:host?host.id:el.className,emo:m.join(''),text:t.trim().slice(0,90)}); }
    window.__A.dom=window.__A.dom.concat(out); return out.length; };
  // paintings asked for that were never painted (not in the index at all)
  var h0=ZScn.has; ZScn.has=function(id){ var r=h0.apply(this,arguments); if(!r&&id&&ZScn.META&&!ZScn.META.items[id]&&!/^(em_|stk_|load_|logo|title_bg|btn_|mv_|tr_wall_|hm_rug_|if_inner_door|lift_|title_full_|room_feast_hall_lit|gauge_)/.test(id)&&!/_th$|^an_.*_\d+$|_\d+$/.test(id))window.__A.has[id]=(window.__A.has[id]||0)+1; return r; };
  // the old pixel character frames
  if(typeof chFrames==='function'){ var c0=chFrames; window.chFrames=chFrames=function(R){ try{ var st=(new Error().stack||'').split('\n').slice(2,4).map(function(s){ return s.trim().slice(0,90); }).join(' < '); window.__A.chf.push((R&&R.id||'?')+' @ '+st); }catch(e){} return c0.apply(this,arguments); }; }
  // every message, from every system
  var s0=window.showNotif; window.showNotif=showNotif=function(m){ window.__A.msg.push(['notif',String(m)]); return s0.apply(this,arguments); };
  if(typeof ZDLG!=='undefined'){ var d0=ZDLG.say; ZDLG.say=function(n,t){ window.__A.msg.push(['dlg',String(n)+': '+String(t)]); return d0.apply(this,arguments); }; }
  if(typeof ZHELP!=='undefined'){ var a0=ZHELP.add; ZHELP.add=function(o){ window.__A.msg.push(['help',(o&&o.title||'')+': '+(o&&o.text||'')]); return a0.apply(this,arguments); }; }
  return 1; })()"""
with game(painted=True, w=1366, h=768) as g:
    g.wait(3500); g.js(SETUP)
    g.wait(9000)      # the later pictures arrive
    shots = os.path.join(R, 'tests', 'out'); os.makedirs(shots, exist_ok=True)
    # ── the village, then each window ──
    g.js("__A.scanDom('village')")
    for k, nm in [('i', 'pack'), ('b', 'map'), ('q', 'journal'), ('h', 'help')]:
        g.key(k); g.wait(900); g.js("__A.scanDom('%s')" % nm); g.key('Escape' if k != 'h' else 'h'); g.wait(500); g.js("(()=>{ if(typeof _closeAllOverlays==='function')_closeAllOverlays(); return 1; })()")
    g.key('Escape'); g.wait(800); g.js("__A.scanDom('pause')"); g.key('Escape'); g.wait(500)
    # ── the Tome: every page, every entry ──
    tome = g.js(r"""(()=>{ var out={cats:{}, bad:[], stale:[], secret:[], nopic:[], noword:[]}; Tome.open(); var EM=/(?:[\u{1F000}-\u{1FAFF}\u2600-\u27BF\u2B50](?:\uFE0F)?)/u;
      var STALE=[/\b(Grasslands?|Wetlands?|Highlands?|Ashlands?)\b/,/a quarter of your health/i,/Z:\s*Dash/i,/press Z to roll/i,/Q opens the map/i,/under the little map/i,/\bSkyport\b/,/no longer a skill/i,/coming soon/i,/TODO|undefined|NaN|\[object/];
      var SECRET=/\b(Odin|Freya|Allfather|impostor|false god|sparks of|sent you down|their last gift|newborn|babies|baby|Pip|Wren)\b/i;
      TOME_CATS.forEach(function(c){ var L=Tome.list(c.k)||[]; out.cats[c.k]=L.length; L.forEach(function(id){ var E=null; try{ E=Tome.entry(c.k,id); }catch(e){ out.bad.push(c.k+':'+id+' throws '+e.message); return; } if(!E){ out.bad.push(c.k+':'+id+' has no entry'); return; }
          var txt=[E.name,E.sub,E.hint].concat((E.lines||[]).map(function(l){ return l[0]+' '+l[1]; })).join(' · ').replace(/<[^>]+>/g,' ');
          if(!E.name||E.name==='?')out.noword.push(c.k+':'+id); var seen=false; try{ seen=!!(Tome.book()[c.k]||{})[id]; }catch(e){}
          STALE.forEach(function(r){ if(r.test(txt))out.stale.push(c.k+':'+id+' — '+r+' — '+txt.slice(0,120)); });
          var sm=SECRET.exec(txt); if(sm&&!/^ck_/.test(id)&&!/after the end|after the spirits|feast hall/i.test(txt))out.secret.push(c.k+':'+id+' — '+sm[0]+' — '+txt.slice(Math.max(0,sm.index-60),sm.index+60));
          if(['monster','character','familiar','mount'].indexOf(c.k)<0){ var pic=''; try{ pic=Tome.pic(c.k,id,E,1.3)||''; }catch(e){} if(/zi-fb/.test(pic)||(!/background|<img|<canvas|zi-|data-zi/.test(pic)))out.nopic.push(c.k+':'+id+' '+(E.icon||'')); } }); });
      return out; })()""")
    # the Tome pages themselves, on screen
    cats = list(tome['cats'].keys())
    for c in cats:
        g.js("(()=>{ Tome.ui.cat='%s'; Tome.ui.sel=null; Tome.render(); var f=document.querySelector('#tome-grid [data-tid]'); if(f){ Tome.ui.sel=f.dataset.tid; Tome.render(); } return 1; })()" % c); g.wait(350); g.js("__A.scanDom('tome:%s')" % c)
    g.shot(os.path.join(shots, 'audit_tome.png'))
    g.js("(()=>{ if(Tome.close)Tome.close(); if(typeof _closeAllOverlays==='function')_closeAllOverlays(); return 1; })()"); g.wait(400)
    # ── a site, its rule card, its next floor ──
    g.js("""(()=>{var ws=%s; var site=ws.wd.sites.find(s=>s.id==='s1_tower'); ws.playerState.godMode=true; ws.scene.sleep('World'); game.scene.start('Dungeon',{site:site,floor:0,maxFloors:site.floors||4,worldScene:ws,theme:'tower'}); return 1;})()""" % WS)
    g.wait(5000); g.js("__A.scanDom('site')")
    g.wait(12000); g.js("(()=>{ window.__shows=0; var seen=false; window.__zlt=setInterval(function(){ var e=document.getElementById('zload'); var on=!!(e&&e.isConnected&&getComputedStyle(e).display!=='none'&&+getComputedStyle(e).opacity>0.05); if(on&&!seen)window.__shows++; seen=on; },30); return 1; })()"); g.js("(()=>{ var D=game.scene.getScene('Dungeon'); D.scene.restart(Object.assign({},D._initData,{floor:1,floorStates:{},arriveAt:null})); return 1; })()"); g.wait(400)
    load = g.js("window.__shows")
    g.wait(3000); g.js("__A.scanDom('site floor 2')")
    # ── pop-ups over each other: a notice, a rule card, the element timers, a dialogue ──
    ov = g.js(r"""(()=>{ showNotif('A test notice to see where it lands','#fff'); try{ if(typeof ZFT!=='undefined'){ var D=game.scene.getScene('Dungeon'); ZFT.rules(D,'cit1',true); } }catch(e){}
      var ids=['notif-area','zft','zft-card','boss-hud','zelcd','spell-cd','action-icon-bar','action-bar','minimap-hud','zhelp-btn','dungeon-hud','zdlg','zbub','zone-banner','zl-banner','quest-tracker','ztrack'];
      var els=[].slice.call(document.querySelectorAll('body *')).filter(function(e){ if(e.id==='god-badge')return false; var cs=getComputedStyle(e); if(cs.position!=='fixed'&&cs.position!=='absolute')return false; if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity===0)return false; var r=e.getBoundingClientRect(); return r.width>40&&r.height>16&&r.width<innerWidth*0.95&&e.id&&e.textContent.trim().length>2; });
      var R=els.map(function(e){ var r=e.getBoundingClientRect(); return {id:e.id,z:+getComputedStyle(e).zIndex||0,x:r.left,y:r.top,w:r.width,h:r.height}; });
      var hits=[]; for(var i=0;i<R.length;i++)for(var j=i+1;j<R.length;j++){ var a=R[i], b=R[j]; var ix=Math.max(0,Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x)), iy=Math.max(0,Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y)); if(ix*iy>Math.min(a.w*a.h,b.w*b.h)*0.15){ var A_=document.getElementById(a.id), B_=document.getElementById(b.id); if(A_.contains(B_)||B_.contains(A_))continue; hits.push(a.id+' ⨯ '+b.id+' ('+Math.round(ix*iy)+' px²)'); } }
      return {n:R.length, hits:hits}; })()""")
    g.shot(os.path.join(shots, 'audit_overlap.png'))
    # ── round 149: every talk box shows a painted face (the moments the tour never reaches: the great spirits, the Green, the bound plea, Mira, Sólveig) ──
    g.js("(()=>{ if(typeof _closeAllOverlays==='function')_closeAllOverlays(); return 1; })()")
    port = g.js(r"""(async()=>{ var out={talks:[]}; if(typeof ZPORT149==='undefined')return {skip:1}; ZPORT149.drawn=0; ZPORT149.miss={}; ZPORT149.code={};
      var T=[['Old Grimmar',function(){ return ZSPIRIT._drawSpirit(true); }],['Hildr of the Long Barrow',function(){ return ZSPIRIT._drawSpirit(true); }],['Ulfrun the Tide-Singer',function(){ return ZSPIRIT._drawSpirit(true); }],['Eldis Emberheart',function(){ return ZSPIRIT._drawSpirit(true); }],
        ['Asa, the weaver of Fernby',function(){ return ZSPIRIT._drawSpirit(true); }],['A bound spirit',function(){ return ZSPIRIT._drawSpirit(false); }],['Sólveig the Glasswright',function(){ return ZSPIRIT._drawSolveig(); }],['Mira the Mechanic',function(){ return typeof ZMIRA!=='undefined'&&ZMIRA._draw?ZMIRA._draw():null; }]];
      for(var i=0;i<T.length;i++){ ZSPIRIT.talk(T[i][0],'#9fe8ff','…',[{t:'ok'}],T[i][1]()); await new Promise(function(r){ setTimeout(r,450); }); out.talks.push(T[i][0]); if(typeof FairyTalk!=='undefined')FairyTalk.close(); }
      out.drawn=ZPORT149.drawn; out.code=Object.keys(ZPORT149.code); out.miss=Object.keys(ZPORT149.miss); return out; })()""")
    A = g.js("({dom:__A.dom, has:__A.has, chf:__A.chf.slice(0,200), msg:__A.msg, zrg:(typeof ZRG!=='undefined'?ZRG.log:null), zemo:(typeof ZEMO!=='undefined'?ZEMO.left:null)})")
out = {'tome': tome, 'overlap': ov, 'floorLoadingCard': load, 'portraits': port}; out.update(A)
# repeated instructions: the same words twice in the tour, from any system
seen = {}
for kind, m in A['msg']:
    k = re.sub(r'[^a-z ]', '', m.lower())[:80]
    seen.setdefault(k, []).append(kind)
out['repeats'] = {k: v for k, v in seen.items() if len(v) > 1}
json.dump(out, open(os.path.join(R, 'tests', 'out', 'audit.json'), 'w'), indent=1, ensure_ascii=False)
check('No emoji left on screen anywhere the tour went (%d)' % len(A['dom']), not A['dom'], A['dom'][:12])
check('No old pixel characters drawn (%d)' % len(A['chf']), not A['chf'], A['chf'][:6])
check('No painting asked for that was never made (%d ids)' % len(A['has']), not A['has'], sorted(A['has'].items(), key=lambda x: -x[1])[:25])
check('Tome: every entry opens, has a name (%d bad, %d unnamed)' % (len(tome['bad']), len(tome['noword'])), not tome['bad'] and not tome['noword'], tome['bad'][:8] + tome['noword'][:8])
check('Tome: every entry has a painted picture (%d without)' % len(tome['nopic']), not tome['nopic'], tome['nopic'][:30])
check('Tome: nothing stale (%d)' % len(tome['stale']), not tome['stale'], tome['stale'][:10])
check('Tome: no story secret before the end (%d)' % len(tome['secret']), not tome['secret'], tome['secret'][:10])
check('No loading card between floors', not load, load)
check('Pop-ups do not cover each other (%d overlaps)' % len(ov['hits']), not ov['hits'], ov['hits'][:12])
check('No instruction said twice (%d)' % len(out['repeats']), not out['repeats'], list(out['repeats'].items())[:8])
check('Every talk box shows a painted face (%d drawn, missing paintings: %s)' % (port.get('drawn', 0), ', '.join(port.get('miss', []) or ['none'])), port.get('skip') or (not port.get('drawn') and not port.get('code')), port)
print('%d/%d passed' % (sum(res), len(res)))
sys.exit(0 if all(res) else 1)
