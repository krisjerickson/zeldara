"""The playthrough robot (Dec 27, run 6): plays the whole game through its own keys, one path (order, hero, lane, difficulty…) at a time.
    python3 tests/play/robot.py P1            (the paths are in PATHS below; writes tests/play/out/<path>/log.jsonl, shots, result.json)
How it plays: it walks (a route over the ground the hero can stand on, then the arrow keys), Tabs, answers every box with Space / Enter / Esc as a
player would, fights with the path's weapon, spells and skills, plays the mini-games by reading what a player sees. Sandbox jumps (teleports,
levels, gold, a boss brought down to 4 % after a real fight, the saga's states) only skip grinding, and each is counted under "jumps".
The drawing is switched off between pictures (the cloud browser draws in software, 3 frames a second): the game itself then runs at ~50 steps a
second, so walking and fighting are at the game's real speed. If the browser dies, the last save code is imported into a new one and it goes on."""
import sys, os, json, time, traceback, re, random
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..'))
import harness

PATHS = {
 'P1': dict(hero='f', realms=[4, 1, 3, 2], fjords=[3, 1, 4, 2], lane='bow', diff=1, spells='one element', fam=0, half=0, start='title', order='towers last', night=False, season=None),
 'P2': dict(hero='m', realms=[2, 4, 1, 3], fjords=[2, 4, 3, 1], lane='axe', diff=0, spells='mixed', fam=4, half=1, start='boot', order='towers last', night=True, season='au'),
 'P3': dict(hero='f', realms=[1, 3, 2, 4], fjords=[4, 2, 1, 3], lane='staff', diff=2, spells='only spells', fam=1, half=0, start='boot', order='fjords first', night=False, season='bl', phone=True),
 'P4': dict(hero='m', realms=[3, 2, 4, 1], fjords=[1, 3, 2, 4], lane='crossbow', diff=3, spells='none', fam=2, half=1, start='boot', order='fjords first', night=True, season='wi'),
 'P5': dict(hero='m', realms=[2, 1, 4, 3], fjords=[2, 1, 3, 4], lane='bow', diff=0, spells='one element', fam=3, half=0, start='title', order='towers first', night=False, season='su'),      # run 8 (Dec 29): towers first, the bow, Hearthside, summer, from the title
 'P6': dict(hero='f', realms=[4, 2, 3, 1], fjords=[3, 4, 1, 2], lane='sword', diff=1, spells='mixed', fam=0, half=1, start='boot', order='towers first', night=True, season='th'),      # run 8: towers first, the sword, Wayfarer, the thaw, Zola
 'P7': dict(hero='f', realms=[3, 4, 1, 2], fjords=[1, 4, 2, 3], lane='axe', diff=2, spells='one element', fam=1, half=0, start='title', order='towers last', night=False, season='wi'),      # run 9 (Dec 30): Zola, the axe, Shieldbearer, winter, from the title
 'P8': dict(hero='m', realms=[1, 4, 2, 3], fjords=[4, 3, 2, 1], lane='staff', diff=3, spells='only spells', fam=4, half=1, start='boot', order='fjords first', night=True, season='bl', phone=True),      # run 9: Zoldor, staff and spells only, Ragnarok, four familiars, bloom night, touch
 'P9': dict(hero='f', realms=[2, 3, 4, 1], fjords=[4, 1, 3, 2], lane='crossbow', diff=0, spells='all', fam=2, half=0, start='title', order='towers last', night=False, season='th'),      # run 10 (Dec 31): Zola, crossbow, Hearthside, all spells, two familiars, the thaw, fjords last
 'P10': dict(hero='m', realms=[3, 1, 2, 4], fjords=[2, 3, 4, 1], lane='sword', diff=1, spells='none', fam=0, half=1, start='boot', order='towers first', night=True, season='au'),      # run 10: Zoldor, sword, Wayfarer, no spells, no familiar, autumn night, towers first
 'P11': dict(hero='f', realms=[4, 3, 2, 1], fjords=[2, 4, 1, 3], lane='crossbow', diff=2, spells='mixed', fam=3, half=0, start='boot', order='fjords first', night=False, season='su'),      # run 11 (Jan 1): Zola, crossbow, Shieldbearer, fjords first, three familiars, summer
 'P12': dict(hero='m', realms=[1, 2, 3, 4], fjords=[3, 2, 1, 4], lane='axe', diff=0, spells='one element', fam=1, half=1, start='title', order='towers last', night=True, season='wi', phone=True),      # run 11: Zoldor, the axe, Hearthside, winter night, on a phone, realms in order
}
GEAR = {'bow': ['longbow', 'arrow_fire', 'arrow_normal'], 'crossbow': ['heavy_crossbow', 'dart_fire', 'dart_normal'], 'axe': ['great_axe'], 'staff': ['arcane_staff'], 'sword': ['great_sword']}
SCN = "(()=>{ for(const k of ['FeastHall','GloryRoom','CryptRoom','Dungeon','Building','Island','World']){ if(game.scene.isActive(k))return k; } for(const k of ['VolcanoMaze','VolcanoEscape','Dungeon','Building','Island','World']){ if(game.scene.isPaused(k))return k+'*'; } return game.scene.getScenes(true).map(s=>s.sys.settings.key).join('+')||'none'; })()"
JSLIB = r"""(()=>{ if(window.RB)return 1; var RB=window.RB={};
 RB.sc=function(){ for(const k of ['FeastHall','GloryRoom','CryptRoom','Dungeon','Building','Island','World']){ if(game.scene.isActive(k)||game.scene.isPaused(k))return game.scene.getScene(k); } return null; };
 RB.rm={Building:1,FeastHall:1,GloryRoom:1,CryptRoom:1};
 RB.key=function(s){ return s&&s.sys.settings.key; };
 RB.pos=function(s){ s=s||RB.sc(); var k=RB.key(s); return k==='Dungeon'?[s.px,s.py]:RB.rm[k]?[s.bx,s.by]:s&&s.player?[s.player.x,s.player.y]:null; };
 RB.can=function(s,x,y){ var k=RB.key(s); try{ return k==='Dungeon'?(s._heroGoD?s._heroGoD(x,y):s._canGoD(x,y)):k==='Building'?s._canGoB(x,y):k==='FeastHall'?s._can(x,y):RB.rm[k]?!s._solid(x,y):s._sail?s._canGoBox(x,y,null,0):s._canGo(x,y,s.playerState&&s.playerState.mount||null); }catch(e){ return false; } };
 RB.set=function(x,y){ var s=RB.sc(), k=RB.key(s); if(k==='Dungeon'){ s.px=x; s.py=y; } else if(RB.rm[k]){ s.bx=x; s.by=y; } else { s.player.x=x; s.player.y=y; if(s.player.cont)s.player.cont.setPosition(x,y); if(s.cameras)s.cameras.main.centerOn(x,y); } return RB.pos(s); };
 /* the nearest spot the hero can stand on, round (x,y) */
 RB.free=function(x,y,r0,r1){ var s=RB.sc(); for(var r=r0||0;r<=(r1||6);r++)for(var a=0;a<(r?16:1);a++){ var an=a/16*Math.PI*2+Math.PI/2, xx=x+Math.cos(an)*r*TILE*0.6, yy=y+Math.sin(an)*r*TILE*0.6; if(RB.can(s,xx,yy)&&RB.can(s,xx+3,yy)&&RB.can(s,xx-3,yy))return [xx,yy]; } return null; };
 /* a route over half-tile steps; [] when there is none */
 RB.route=function(x,y,near){ var s=RB.sc(), P=RB.pos(s); if(!P)return []; var st=RB.rm[RB.key(s)]||(RB.key(s)==='Dungeon'&&Math.hypot(x-P[0],y-P[1])<700)?8:16, R=RB.key(s)==='Dungeon'?400:260, ox=P[0], oy=P[1], gx=Math.round((x-ox)/st), gy=Math.round((y-oy)/st), seen=new Map(), q=[[0,0,-1]], best=0, bd=1e9; seen.set('0,0',1); near=(near||st)/st;
   for(var i=0;i<q.length&&i<60000;i++){ var c=q[i], d=Math.hypot(c[0]-gx,c[1]-gy); if(d<bd){ bd=d; best=i; if(d<=near)break; }
     for(var dd of [[1,0],[-1,0],[0,1],[0,-1]]){ var nx=c[0]+dd[0], ny=c[1]+dd[1], k=nx+','+ny; if(Math.abs(nx)>R||Math.abs(ny)>R||seen.has(k))continue; seen.set(k,1); if(!RB.can(s,ox+nx*st,oy+ny*st))continue; q.push([nx,ny,i]); } }
   var out=[], j=best; while(j>0){ out.push([ox+q[j][0]*st,oy+q[j][1]*st]); j=q[j][2]; } out.reverse(); var z=[]; for(i=0;i<out.length;i++){ var a=out[i-1], b=out[i], e=out[i+1]; if(a&&e&&((a[0]===b[0]&&b[0]===e[0])||(a[1]===b[1]&&b[1]===e[1])))continue; z.push(b); } return {p:z,left:bd*st}; };
 RB.hero=function(){ var s=RB.sc(), k=RB.key(s); if(!s)return null; var c=k==='Dungeon'?(s.pCont||s.player&&s.player.cont):RB.rm[k]?s.bCont:s.player&&s.player.cont; if(!c||!c.list)return null; var im=c.list.filter(o=>o.type==='Image'||o.type==='Sprite').filter(o=>o.visible&&o.texture&&/^za_|^zride|hero|ride/.test(o.texture.key)).sort((a,b)=>b.displayHeight-a.displayHeight)[0]; if(!im)return null; var gk=/^zgem_(hero_[fm])_(.+)$/.exec(im.texture.key), gm=gk&&typeof ZGEM!=='undefined'&&ZGEM.idx&&ZGEM.idx[gk[1]]&&ZGEM.idx[gk[1]][gk[2]], bodyK=gm&&gm.body&&gm.h?gm.body/gm.h:1;      /* run 7: a Gemini strip's frame holds empty room above the figure (idle_b 188 px for a 160 px body) — the hero's size is his body's */ return {scene:k,h:Math.round(im.displayHeight*bodyK*c.scaleY*10)/10,frameH:Math.round(im.displayHeight*c.scaleY*10)/10,foot:Math.round((im.y+(1-im.originY)*im.displayHeight)*c.scaleY*10)/10,tex:im.texture.key,zoom:Math.round(s.cameras.main.zoom*100)/100,mount:(s.playerState||s.worldScene&&s.worldScene.playerState||{}).mount||null,tint:im.tintTopLeft}; };
 RB.ui=function(){ var vis=function(e){ return e&&e.isConnected&&e.offsetParent!==null&&getComputedStyle(e).visibility!=='hidden'; }, r=[];
   if(document.getElementById('zcut'))r.push('zcut'); if(document.getElementById('zcine-panel'))r.push('zcine-panel'); if(document.getElementById('zmine'))r.push('zmine'); if(document.getElementById('zss152'))r.push('zss152'); if(document.getElementById('zd177'))r.push('zd177'); if(document.getElementById('zsig166'))r.push('zsig166'); if(document.getElementById('zls-credits'))r.push('credits');
   if(ZDLG.open)r.push('zdlg'); (_openOverlays()||[]).forEach(function(o){ if(r.indexOf(o)<0)r.push(o); }); document.querySelectorAll('.zfest-ui,.zecho-ui,.zshelf,.zloom,.zrecap,.zhearth,.zletters,.zdeeds').forEach(function(e){ if(vis(e))r.push('.'+e.className.split(' ')[0]); }); try{ if(ZDeath.busy)r.push('death'); }catch(e){} return r; };
 RB.mem=function(){ var m=0,n=0; Object.values(game.textures.list).forEach(T=>(T.source||[]).forEach(s=>{ m+=(s.width||0)*(s.height||0)*4; n++; })); return [Math.round(m/1048576),n]; };
 RB.ps=function(){ return game.scene.getScene('World').playerState; };
 RB.prompt=function(){ var s=RB.sc(), o=s&&(s.interactPrompt||s._interactPrompt||s.prompt); return o&&o.visible!==false&&o.text||''; };
 return 1; })()"""

class Dead(Exception): pass

class Bot:
    def __init__(self, name, cfg, out):
        self.name, self.cfg, self.out = name, cfg, out; os.makedirs(out + '/shots', exist_ok=True)
        self.log = open(out + '/log.jsonl', 'a'); self.t0 = time.time(); self.jumps = {}; self.done = {}; self.find = []; self.restarts = 0; self.code = None; self.nshot = 0; self.touched = set(); self.sizes = {}; self.stuck = []; self.errs = []; self.hitch = []; self.drawing = True; self.rng = random.Random(sum(map(ord, name)))
    # ── small tools ──
    def say(self, kind, **k):
        k.update(t=round(time.time() - self.t0, 1), kind=kind); self.log.write(json.dumps(k) + '\n'); self.log.flush(); print(self.name, json.dumps(k)[:260], flush=True)
    def js(self, e, a=None):
        try: return self.g.js(e, a)
        except Exception as x:
            if re.search(r'closed|crash|Target|disconnected', str(x)): raise Dead(str(x)[:120])
            raise
    def wait(self, ms): self.g.wait(ms)
    def key(self, k, hold=70): self.g.key(k, hold)
    def jump(self, what): self.jumps[what] = self.jumps.get(what, 0) + 1
    def draw(self, on):
        if on == self.drawing: return
        self.js("(on=>{ if(!window.__R){ window.__R=game.renderer.render; } window.__Ron=on; if(!window.__Rw){ window.__Rw=1; game.renderer.render=function(){ if(window.__Ron||game.loop.frame%75===0)return window.__R.apply(this,arguments); }; } })", on); self.drawing = on
    def shot(self, name, settle=True):
        self.draw(True); self.js("(()=>{ var s=RB.sc(), c=s&&s.cameras&&s.cameras.main; if(c&&c._follow){ window.__lz=[c.lerp.x,c.lerp.y]; c.lerp.set(1,1); } document.querySelectorAll('#god-badge').forEach(e=>e.style.display='none'); })()"); self.wait(700); self.js("(()=>{ var s=RB.sc(), c=s&&s.cameras&&s.cameras.main; if(c&&window.__lz)c.lerp.set(window.__lz[0],window.__lz[1]); })()"); self.wait(300); self.nshot += 1; p = '%s/shots/%03d_%s.png' % (self.out, self.nshot, re.sub(r'\W+', '_', name)[:60])
        try: self.g.shot(p)
        finally: self.draw(False)
        self.say('shot', name=name, file=os.path.basename(p), scene=self.scene()); return p
    def scene(self): return self.js(SCN)
    def el(self, *ids): self.touched.update(ids)
    def size(self, state):
        h = self.js("RB.hero()")
        if h: self.sizes[state] = h
        return h
    def finding(self, sev, el, what, shot=None): self.find.append(dict(sev=sev, el=el, what=what, shot=shot)); self.say('FINDING', sev=sev, el=el, what=what)
    def adopt(self, g):
        self.g = g; self.drawing = True; self.js(JSLIB)
        if self.cfg.get('phone'): self.js("(()=>{ try{ ZIN.setPref('touch'); }catch(e){} })()")      # run 7: the robot presses keys, which turned a phone's words to the keyboard's — a phone path keeps the touch words, as a player's would
    # ── boxes: answered as a player does; anything a key cannot close is a finding ──
    def settle(self, sec=25, leave=(), quiet=700):
        t = time.time(); last = None; same = 0; calm = 0; seen = []
        while time.time() - t < sec:
            ui = [u for u in self.js("RB.ui()") if u not in leave]
            if not ui:
                calm += 1
                if calm * 250 >= quiet: return seen
                self.wait(250); continue
            calm = 0; u = ui[0]
            if u not in seen: seen.append(u)
            sig = u + str(self.js("(ZDLG.open&&document.querySelector('.zd-text')||{}).textContent||''"))[:60]; same = same + 1 if sig == last else 0; last = sig
            if u == 'zmine': self.minigame(); continue
            if u == 'zd177': self.key('ArrowDown'); self.wait(100); self.key('ArrowUp'); self.wait(100); self.key('Enter'); self.wait(700); self.el('G2'); continue
            if u in ('zcut', 'credits', 'zcine-panel'): self.key('Space' if same < 6 else 'Escape'); self.wait(420); continue
            if u == 'zdlg' or u == 'fairy-talk' or u == 'zsig166': self.key('Space' if same < 14 else 'Escape'); self.wait(260); 
            elif u == 'death': self.key('Space'); self.wait(500)
            else: self.key('Escape' if same % 3 != 2 else 'Enter'); self.wait(350)
            if same > 22:
                btn = self.js("(()=>{ var b=[...document.querySelectorAll('button')].filter(b=>b.offsetParent&&/close|onward|continue|leave|not now|ok|got it|skip|✕/i.test(b.textContent)&&!b.closest('#hud,.action-bar')); if(b[0]){ b[0].click(); return b[0].textContent; } return null; })()")
                self.stuck.append([u, btn, self.scene()]); self.say('box-held', ui=ui, clicked=btn); same = 0
                if not btn: self.js("(()=>{ (_openOverlays()||[]).forEach(id=>{ var e=document.getElementById(id); if(e)e.style.display='none'; }); _pauseSync(); })()")
        return seen
    # ── walking ──
    def walk(self, x, y, sec=25, near=22, why=''):
        t = time.time(); held = set(); lastp = None; still = 0
        r = self.js("([x,y,n])=>RB.route(x,y,n)", [x, y, near]); path = r.get('p', []) if isinstance(r, dict) else []
        path = path + ([[x, y]] if isinstance(r, dict) and r.get('left', 999) <= near + 16 else [])
        def rel():
            for k in list(held): self.g.page.keyboard.up(k); held.discard(k)
        i = 0
        try:
            while time.time() - t < sec and i < len(path):
                p = self.js("RB.pos()")
                if not p: break
                if self.js("RB.ui().length") : rel(); self.settle(12); continue
                while i < len(path) and abs(path[i][0] - p[0]) < 7 and abs(path[i][1] - p[1]) < 7: i += 1
                if ((x - p[0]) ** 2 + (y - p[1]) ** 2) ** .5 <= near: break
                if i >= len(path): break
                dx, dy = path[i][0] - p[0], path[i][1] - p[1]; want = set()
                if abs(dx) >= 5: want.add('ArrowRight' if dx > 0 else 'ArrowLeft')
                if abs(dy) >= 5: want.add('ArrowDown' if dy > 0 else 'ArrowUp')
                for k in held - want: self.g.page.keyboard.up(k)
                for k in want - held: self.g.page.keyboard.down(k)
                held.clear(); held.update(want); self.wait(35)
                if lastp and abs(lastp[0] - p[0]) + abs(lastp[1] - p[1]) < 0.5: still += 1
                else: still = 0
                lastp = p
                if still > 40: rel(); return dict(ok=False, stuck=[round(v) for v in p], to=[round(x), round(y)], left=round(((x - p[0]) ** 2 + (y - p[1]) ** 2) ** .5))
        finally: rel()
        p = self.js("RB.pos()") or [0, 0]; d = ((x - p[0]) ** 2 + (y - p[1]) ** 2) ** .5
        return dict(ok=d <= near + 14, left=round(d), route=len(path))
    def go(self, x, y, why='', r=5, tail=True):
        """a sandbox jump to a few tiles from a place, then the last steps on foot"""
        self.jump('teleport'); f = self.js("([x,y,r])=>{ RB.set(x,y); var f=RB.free(x,y,r,r+8)||RB.free(x,y,0,10); if(f)RB.set(f[0],f[1]); return f; }", [x, y, r]); self.wait(350); self.settle(20)
        return self.walk(x, y, 14, 18, why) if tail else dict(ok=bool(f))
    def tab(self, wait=600): self.key('Tab', 90); self.wait(wait)
    def until(self, cond, sec=20):
        t = time.time()
        while time.time() - t < sec:
            if self.js(cond): return True
            self.wait(200)
        return False
    # ── the mini-games, by what a player sees ──
    def minigame(self):
        t = time.time(); title = self.js("(document.querySelector('#zmine .zm-t')||{}).textContent"); n = 0
        if not title: return
        GAME = r"""(()=>{ var o=document.getElementById('zmine'); if(!o)return null; var ti=o.querySelector('.zm-t').textContent, x=(o.querySelector('.zm-x')||{}).textContent||'', st=(o.querySelector('.zm-st')||{}).textContent||'', P=function(e,p){ return e?parseFloat(e.style[p])||0:0; };
          var band=o.querySelector('.zm-bar b,.zm-heat b'), mark=o.querySelector('.zm-bar i'), heat=o.querySelector('.zm-heat i');
          return {ti:ti,x:x,st:st,b:[P(band,'left'),P(band,'width')],m:P(mark,'left'),h:P(heat,'width'),hv:!!(o.querySelector('.zm-heat')&&o.querySelector('.zm-heat').offsetParent),
            crk:[...o.querySelectorAll('.zf-b')].map((b,i)=>b.classList.contains('crk')?i+1:0).filter(Boolean),
            ore:(function(){ var im=o.querySelector('.zf-stone img'), b=o.querySelector('.zf-stone b'); return im?im.src===ZFJ.pic('mn_vein_bronze'):b?/streaked/.test(b.textContent):null; })(),
            cart:(o.querySelector('.zf-cart')||{classList:{contains:function(){ return null; }}}).classList.contains('ore'), sw:(o.querySelector('.zf-fork')||{}).textContent, name:(o.querySelector('.zf-name')||{}).textContent,
            k:[...o.querySelectorAll('.zf-k')].map(b=>b.classList.contains('vein')?'V':(b.dataset.d||'')[0]||'')}; })()"""
        shot = False
        while time.time() - t < 150:
            s = self.js(GAME)
            if not s: break
            ti = s['ti']; n += 1
            if not shot: self.shot('game_' + ti); shot = True; continue
            K = lambda k: (self.g.page.keyboard.press(k))
            if 'pump' in ti.lower(): K('ArrowLeft'); self.wait(45); K('ArrowRight'); self.wait(45)
            elif 'Knock' in ti:
                C = 6; k = s['k']; cand = [i for i in range(24) if not k[i]]
                def d(a, b): return abs(a % C - b % C) + abs(a // C - b // C)
                ok = [i for i in cand if all((d(i, j) > 1 if k[j] == 'h' else d(i, j) > 2 if k[j] == 'd' else True) for j in range(24) if k[j] in ('h', 'd'))] or cand
                near = [i for i in ok if any(k[j] == 'r' and d(i, j) <= 1 for j in range(24))] or [i for i in ok if any(k[j] == 'h' and d(i, j) == 2 for j in range(24))] or ok
                if near: self.js("i=>{ var b=document.querySelectorAll('#zmine .zf-k')[i]; if(b)b.click(); }", self.rng.choice(near))
                self.wait(140)
            elif 'Prop' in ti:
                for c in s['crk']: K(str(c))
                self.wait(60)
            elif 'waste' in ti: K('ArrowRight' if s['ore'] else 'ArrowLeft'); self.wait(120)
            elif 'Ember Rails' in ti: K('ArrowRight' if s['cart'] else 'ArrowLeft'); self.wait(120)
            elif 'Pour' in ti:
                if s['name'] == 'straw-gold': K('Space'); self.wait(500)
                self.wait(25)
            elif 'strike' in ti.lower():
                if s['b'][0] + 2 < s['m'] < s['b'][0] + s['b'][1] - 2: K('Space'); self.wait(90)
                self.wait(12)
            elif 'Smeltery' in ti:
                if not s['hv']: K('Space'); self.wait(110)
                elif s['h'] < s['b'][0] + s['b'][1] * 0.45: K('Space'); self.wait(40)
                else: self.wait(25)
            elif 'lift' in ti.lower(): self.js("document.querySelector('#zmine [data-a=\"+\"]').click()"); K('Enter'); self.wait(120)
            else: K('Space'); self.wait(200)
        left = self.js("!!document.getElementById('zmine')"); self.el('F6', 'F7'); self.say('minigame', game=title, sec=round(time.time() - t, 1), finished=not left, inputs=n)
        self.done.setdefault('games', {})[title] = not left
        if left: self.finding('S2', 'F6', 'mini-game "%s" not finished in 150 s' % title); self.shot('game_stuck_' + title); self.js("ZMINE.close()")
    # ── fights ──
    def fight(self, sec=12, boss=False, moves=True):
        """toward the nearest foe, with the path's weapon, spell and skill; returns what is left"""
        F = r"""(b=>{ var s=RB.sc(), P=RB.pos(s), L=(RB.key(s)==='Dungeon'?s.monsters:s.worldMonsters||[]).filter(m=>m&&!m.dead&&(!b||m.isBoss)), g=b?L.filter(m=>m.isBoss):L, best=null, bd=1e9; g.forEach(function(m){ var x=m.x!==undefined?m.x:m.cont&&m.cont.x, y=m.y!==undefined?m.y:m.cont&&m.cont.y, d=Math.hypot(x-P[0],y-P[1]); if(d<bd){ bd=d; best=[x,y,m.hp,m.maxHp]; } }); return best?{x:best[0],y:best[1],hp:best[2],max:best[3],d:bd,p:P,n:g.length}:null; })"""
        t = time.time(); held = None; first = None; last = None; lane = self.cfg['lane']; rng = lane in ('bow', 'crossbow', 'staff')
        def up():
            nonlocal held
            if held: self.g.page.keyboard.up(held); held = None
        try:
            while time.time() - t < sec:
                m = self.js(F, boss)
                if not m or m['d'] > 900: break
                if first is None: first = m
                last = m; ui = self.js("RB.ui()")
                if ui: up(); self.settle(15); continue
                dx, dy = m['x'] - m['p'][0], m['y'] - m['p'][1]; d = m['d']; k = ('ArrowRight' if dx > 0 else 'ArrowLeft') if abs(dx) > abs(dy) else ('ArrowDown' if dy > 0 else 'ArrowUp')
                if d > (150 if rng else 52):
                    if held != k: up(); self.g.page.keyboard.down(k); held = k
                    self.wait(110)
                else:
                    if held: up()
                    self.g.page.keyboard.press(k)
                if lane in ('bow', 'crossbow'): self.g.page.keyboard.down('Control'); self.wait(260); self.g.page.keyboard.up('Control')
                elif lane == 'staff' or (self.cfg['spells'] != 'none' and self.rng.random() < .25): self.g.page.keyboard.press('x'); self.wait(80); self.g.page.keyboard.press('x'); self.wait(120)
                if not (lane == 'staff'): self.g.page.keyboard.press('Space')
                if self.rng.random() < .08: self.g.page.keyboard.press('z')
                if self.rng.random() < .06: self.g.page.keyboard.press('Alt')
                self.wait(90)
        finally: up()
        return dict(first=first, last=last)
    def boss(self, cap=20, name=''):
        """a real fight in each phase, then the phase brought to 4 % (logged) and finished by the player's own blows"""
        B = "(()=>{ var d=game.scene.getScene('Dungeon'); if(!d||!d.monsters)return null; var b=d.monsters.filter(m=>m.isBoss&&!m.dead); return {n:b.length,over:!!d._bossDefeated,hp:b[0]?b[0].hp:0,max:b[0]?b[0].maxHp:0,name:b[0]?(b[0].def||{}).name:null,x:b[0]?b[0].x:0,y:b[0]?b[0].y:0,ph:b[0]?(b[0].phase||b[0]._phase||0):0}; })()"
        b = self.js(B)
        if not b: return None
        nm = b['name']; r = dict(boss=nm, phases=0, dealt=0, own=0, forced=0); self.js("(()=>{ window.__fr=[]; var l=performance.now(); window.__frOn=1; (function f(){ var n=performance.now(); window.__fr.push(n-l); l=n; if(window.__frOn)requestAnimationFrame(f); })(); })()"); t0 = time.time(); shot = False; guard = 0
        f = self.js("([x,y])=>{ var f=RB.free(x,y+110,0,6); if(f)RB.set(f[0],f[1]); return f; }", [b['x'], b['y']]); self.jump('teleport to the boss')
        G = "(()=>{ var d=game.scene.getScene('Dungeon'); if(!d||!d.monsters)return null; var L=(d._bossGroup&&d._bossGroup.length?d._bossGroup:d.monsters.filter(m=>m.isBoss)).filter(m=>m&&!m.dead); return {over:!!d._bossDefeated,ph:d._bossPhase||1,ready:!!d._ready&&!d._phaseLock,n:L.length,L:L.map(m=>[(m.def||{}).name,Math.round(m.hp),m.maxHp])}; })()"
        SET = "(()=>{ var d=game.scene.getScene('Dungeon'), L=(d._bossGroup&&d._bossGroup.length?d._bossGroup:d.monsters.filter(m=>m.isBoss)).filter(m=>m&&!m.dead); L.forEach(m=>{ m.hp=Math.max(1,Math.min(m.hp,Math.ceil(m.maxHp*0.04))); if(m._bp){ m._bp._p2hp=m.hp; m._bp.lastHp=m.hp; } (m.bars||[]).forEach(b=>{ b.hp=0; }); }); return L.length; })()"
        seen = set()
        while time.time() - t0 < 300 and guard < 40:
            guard += 1; self.settle(12, quiet=250); b = self.js(G)
            if not b or b['over']: break
            if not b['n'] or not b['ready']: self.wait(900); continue
            k = b['ph']; key = (k, tuple(sorted(x[0] for x in b['L'])))
            if k not in seen:
                seen.add(k); r['phases'] += 1; self.wait(1900 if k == 1 else 900)
                if k > 1: self.near_boss()
                hp0 = sum(x[1] for x in b['L']); self.fight(cap, True)
                if len(seen) == 1: self.shot('boss_' + (name or nm or '')); self.size('boss floor ' + (name or ''))
                elif len(seen) == 2: self.shot('boss_%s_ph2' % (name or nm))
                b2 = self.js(G)
                if not b2 or b2['over'] or b2['ph'] != k or not b2['n']: r['own'] += 1; continue
                r['dealt'] += max(0, round(hp0 - sum(x[1] for x in b2['L'])))
            self.js(SET); self.jump('boss to 4 %'); t1 = time.time()
            while time.time() - t1 < 14:
                self.near_boss(); self.fight(4, True); b3 = self.js(G)
                if not b3 or b3['over'] or b3['ph'] != k or not b3['n']: break
            b3 = self.js(G)
            if b3 and not b3['over'] and b3['ph'] == k and b3['n']:
                r['forced'] += 1; r.setdefault('unfinished', []).append(b3['L'][:3]); self.jump('phase finished by script')
                self.js("(()=>{ var d=game.scene.getScene('Dungeon'), L=(d._bossGroup&&d._bossGroup.length?d._bossGroup:d.monsters.filter(m=>m.isBoss)).filter(m=>m&&!m.dead); L.forEach(m=>{ m.hp=0; try{ if(!m.dead)d._monsterDied(m); }catch(e){} }); })()")
            else: r['own'] += 1
            self.wait(900)
        fr = self.js("(()=>{ window.__frOn=0; var a=window.__fr.slice(5).sort((x,y)=>x-y); return [Math.round(a[Math.floor(a.length/2)]),Math.round(a[Math.floor(a.length*.95)]),Math.round(a[a.length-1]||0)]; })()")
        r.update(frames=fr, sec=round(time.time() - t0), over=bool(self.js("!!(game.scene.getScene('Dungeon')||{})._bossDefeated"))); self.say('boss', site=name, **r); self.done.setdefault('bosses', []).append(dict(site=name, **r)); self.el('E8', 'G4'); return r
    def near_boss(self):
        """the robot walks straight at a foe; over lava and gaps it is set down on ground beside the boss instead (a jump, counted)"""
        r = self.js("(()=>{ var d=game.scene.getScene('Dungeon'), m=(d._bossGroup||[]).find(m=>!m.dead)||d.monsters.find(m=>m.isBoss&&!m.dead); if(!m||Math.hypot(m.x-d.px,m.y-d.py)<130)return 0; for(var r=60;r<=150;r+=15)for(var a=0;a<16;a++){ var x=m.x+Math.cos(a/16*6.283+1.57)*r, y=m.y+Math.sin(a/16*6.283+1.57)*r; if(RB.can(d,x,y)){ d.px=x; d.py=y; return 1; } } return 0; })()")
        if r: self.jump('set down beside the boss')
    # ── a site, door to door ──
    def enter_site(self, sid, tab=True):
        s = self.js("(id=>{ var ws=game.scene.getScene('World'), s=ws.wd.sites.find(x=>x.id===id); return s?{x:(s.tx+1.5)*TILE,y:(s.ty+(s.type==='harbor'?3:3.4))*TILE,sec:s.section,floors:s.floors,name:s.name}:null; })", sid)
        if not s: return False
        r = self.go(s['x'], s['y'], sid); self.js("(q=>{ var ps=RB.ps(); if(ps.unlockedSections.indexOf(q)<0)ps.unlockedSections.push(q); })", s['sec']); self.wait(300); self.settle(15)
        for i in range(3):
            pr = self.js("RB.prompt()"); self.tab(700)
            if self.js("!!document.getElementById('zss152')") or self.js("game.scene.isActive('Dungeon')||game.scene.isActive('Island')"): break
            ui = self.settle(12)
            f = self.js("([x,y,i])=>{ var f=RB.free(x+(i?20:-20),y-20+i*14,0,3); if(f)RB.set(f[0],f[1]); return f; }", [s['x'], s['y'], i]); self.wait(400)
        if self.js("!!document.getElementById('zss152')"):
            if sid not in self.done.setdefault('screens', []): self.done['screens'].append(sid)
            if len(self.done['screens']) % 6 == 1: self.shot('screen_' + sid)
            return 'screen'
        return self.js("game.scene.isActive('Dungeon')||game.scene.isActive('Island')") and 'in' or False
    def pick_diff(self):
        want = self.cfg['diff']
        for _ in range(5):
            if self.js("typeof ZSS152!=='undefined'?ZSS152.pick:0") == want: break
            self.key('ArrowDown'); self.wait(120)
        self.key('Enter')
    def floor_ready(self, sec=40): return self.until("(()=>{ var d=game.scene.getScene('Dungeon'); return !!(d&&d._ready&&game.scene.isActive('Dungeon')&&!d._pzGo); })()", sec)
    def site(self, sid, quick=False, name=None, inside=False):
        """in by the door, every floor (a walk, a fight, the chests), the boss, the reward, out"""
        t = time.time(); name = name or sid; rec = dict(site=sid, floors=[])
        if not inside:
            e = self.enter_site(sid)
            if e == 'screen': self.pick_diff()
            elif not e: self.finding('S3', 'E1', 'robot: Tab at %s did not open its screen (prompt "%s")' % (sid, self.js("RB.prompt()"))); self.shot('noenter_' + sid); return None
        if not self.floor_ready(): 
            ui = self.settle(15); 
            if not self.floor_ready(20): self.finding('S1', 'E2', '%s: floor 1 not ready 60 s after Enter (scene %s, ui %s)' % (sid, self.scene(), ui)); self.shot('notready_' + sid); return None
        self.js("(()=>{ RB.ps().godMode=true; })()"); last = -1; n = 0
        while n < 7:
            n += 1; tf = time.time()
            I = self.js("(()=>{ var d=game.scene.getScene('Dungeon'); return {f:d.floor,max:d.maxFloors,last:!!d.isLastFloor,mons:d.monsters.filter(m=>!m.dead).length,px:d.px,py:d.py,it:d.interactables.map(i=>({t:i.type,x:i.x,y:i.y,o:!!i.opened})),mem:RB.mem()[0]}; })()")
            if I['f'] == last: rec['repeat'] = True; break
            last = I['f']; fl = dict(f=I['f'] + 1, of=I['max'], mons=I['mons'], mem=I['mem']); self.settle(10); self.size('site floor'); self.el('E2', 'E3', 'E6', 'E7')
            if n == 1 or (not quick and n == 2): self.shot('%s_f%d' % (sid, I['f'] + 1))
            # a walk of the floor on foot, and a fight
            tgt = [i for i in I['it'] if i['t'] == ('stairs_down' if not I['last'] else 'boss_chest')]
            if tgt and not quick: fl['walk'] = self.walk(tgt[0]['x'], tgt[0]['y'], 12, 40)
            fr = self.fight(5 if quick else 9); fl['fight'] = [fr['first'] and round(fr['first']['hp']), fr['last'] and round(fr['last']['hp'])]
            ch = [i for i in I['it'] if i['t'] == 'chest' and not i['o']][:1 if quick else 2]
            for c in ch:
                self.jump('teleport in a site'); self.js("([x,y])=>{ var f=RB.free(x,y+34,0,5); if(f)RB.set(f[0],f[1]); }", [c['x'], c['y']]); self.wait(250); pr = self.js("RB.prompt()"); self.tab(400); self.settle(6)
                fl.setdefault('chests', []).append(bool(self.js("([x,y])=>{ var i=game.scene.getScene('Dungeon').interactables.find(i=>i.type==='chest'&&i.x===x&&i.y===y); return !i||!!i.opened; }", [c['x'], c['y']])))
            if I['last']:
                fl['sec'] = round(time.time() - tf); rec['floors'].append(fl); rec['boss'] = self.boss(10 if quick else 18, sid); break
            if not tgt: self.finding('S1', 'E3', '%s floor %d has no stairs down' % (sid, I['f'] + 1)); break
            self.jump('teleport in a site'); self.js("([x,y])=>{ var f=RB.free(x,y+20,0,6); if(f)RB.set(f[0],f[1]); }", [tgt[0]['x'], tgt[0]['y']]); self.wait(350); self.settle(6); pr = self.js("RB.prompt()"); self.tab(700); self.settle(6)
            moved = self.until("(f=>{ var d=game.scene.getScene('Dungeon'); return !!(d&&d._ready&&d.floor!==f&&!d._pzGo); })(%d)" % I['f'], 3)
            if not moved:      # a sealed stair: its puzzle is skipped (logged)
                fl['sealed'] = pr; self.jump('sealed stair passed'); self.js("(()=>{ var d=game.scene.getScene('Dungeon'), fs=d._initData.floorStates||{}; d.scene.restart(Object.assign({},d._initData,{floor:d.floor+1,floorStates:fs,arriveAt:null})); })()"); moved = self.until("(f=>{ var d=game.scene.getScene('Dungeon'); return !!(d&&d._ready&&d.floor!==f); })(%d)" % I['f'], 40)
            else: self.el('E4')
            fl['sec'] = round(time.time() - tf); rec['floors'].append(fl)
            if not moved: self.finding('S1', 'E2', '%s: floor %d never came' % (sid, I['f'] + 2)); break
        # the reward and the way out
        self.settle(15); out = self.leave(sid); rec.update(out=out, sec=round(time.time() - t), ui=self.js("RB.ui()")); self.say('site', **rec); self.done.setdefault('sites', []).append(sid); self.el('E9', 'E10', 'E1'); return rec
    def leave(self, sid=''):
        for i in range(3):
            if not self.js("game.scene.isActive('Dungeon')||game.scene.isPaused('Dungeon')"): break
            c = self.js("(()=>{ var d=game.scene.getScene('Dungeon'), c=d&&d.interactables&&d.interactables.find(i=>i.type==='boss_chest'); return c?[c.x,c.y,!!c.locked]:null; })()")
            if not c: break
            f = self.js("([x,y])=>{ for(var r=30;r<=54;r+=8)for(var a=0;a<24;a++){ var X=x+Math.cos(a/24*6.283+1.57)*r, Y=y+Math.sin(a/24*6.283+1.57)*r; if(RB.can(RB.sc(),X,Y))return [X,Y]; } return null; }", c[:2])
            if f:
                w = self.walk(f[0], f[1], 14, 12) if i == 0 else None
                if not (w and w['ok']): self.js("([x,y])=>RB.set(x,y)", f); self.jump('teleport in a site')
            self.wait(400); pr = self.js("RB.prompt()"); self.tab(800); self.settle(25); self.wait(1800); self.settle(25)
            if i == 2 and self.js("game.scene.isActive('Dungeon')"): self.say('leave-held', site=sid, prompt=pr, locked=c[2]); self.shot('leave_' + sid)
        ok = self.until("!game.scene.isActive('Dungeon')&&(game.scene.isActive('World')||game.scene.isActive('Island'))", 12)
        if not ok:
            self.jump('left a site by script'); self.js("(()=>{ try{ var d=game.scene.getScene('Dungeon'); if(d&&game.scene.isActive('Dungeon'))d._exitToWorld(null); }catch(e){} })()"); self.wait(1500); self.settle(20)
        self.settle(20); return ok
    def home_world(self):
        """back to the open world whatever is up"""
        self.settle(15)
        for k in ('FeastHall', 'GloryRoom', 'CryptRoom', 'Dungeon', 'Building', 'Island'):
            if self.js("k=>game.scene.isActive(k)||game.scene.isPaused(k)", k):
                self.jump('scene left by script'); self.js("k=>{ var s=game.scene.getScene(k); try{ if(s._exitToWorld)s._exitToWorld(null); else if(s._exitBuilding)s._exitBuilding(); else if(s._exit)s._exit(); else game.scene.stop(k); }catch(e){ game.scene.stop(k); } }", k); self.wait(900)
        self.js("(()=>{ if(game.scene.isSleeping('World')&&!game.scene.isActive('Dungeon')&&!game.scene.isActive('Island')&&!game.scene.isActive('Building')&&!game.scene.isActive('CryptRoom')&&!game.scene.isActive('GloryRoom'))game.scene.wake('World'); })()"); self.wait(400); self.settle(12)
        return self.scene()
    def save(self):
        try:
            if self.scene().startswith('none'): return False
            c = self.js("(()=>{ var ws=game.scene.getScene('World'); try{ if(ws&&ws._save)ws._save(); }catch(e){} var C=ZSave.current; return C?ZSave.exportCode(C.pid,C.slot):null; })()")
            if c:
                self.code = c
                open(self.out + '/save.txt', 'w').write(c)
            return bool(c)
        except Dead: raise
        except Exception as e: self.say('save-failed', e=str(e)[:200]); return False
