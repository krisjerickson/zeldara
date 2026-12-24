// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZG-phone1223.js — Dec 23: Kris's phone notes.
// ║  · "On the mobile version I still get the old loading screen": the first load's screen (27zzzi ZR166.one) still said "A new saga ·
// ║    Runeheim" over the round-144 lake painting (Runeheim stays the land's name; the screen simply became the title's own). A phone fetches its pictures as it needs them, so it
// ║    sits on that screen for many seconds (a computer is through it in a moment). Now it is the title's own look: the title painting,
// ║    the Zola and Zoldor logo, "A new saga" / "Your saga", the bar and a tip.
// ║  · "Some pixel art not being updated to painted images on mobile … fix the board … and look for other places": a phone (lean
// ║    pictures, round 176) loads a picture only the first time something asks for it, so anything drawn once at the start — Runa's board,
// ║    the camps, the site doors on the map, the set-pieces, the landmarks, the Smeltery, the docks — kept its drawn stand-in when its
// ║    page came a moment too late. Measured as an iPhone (every picture asked for and not there in the first minute in the village):
// ║    207 pictures on 34 pages. Those pages now come with the start (the loading screen waits for them, up to 12 s as before), and
// ║    whatever still arrives late is put right when it lands: the board is drawn again, and the map chunks in view are painted again.
// ║  · The ground on a phone: uploaded at half size (round 72) and drawn with no smoothing, so it was blocky up close; now smoothed.
// ║  · "The glowing halo is too pixelated": the halo round someone with something to say was a 16-pixel dot stretched to the figure's
// ║    size; now a soft 128-pixel glow, smoothed.
// ║  · "Weird coloration issues for the hero" (beside the Adventurers' Guild while it glows): the building's gold halo is added light that
// ║    reaches past the building's edge, and a hero standing behind the building's front line was drawn under it — pale and washed out.
// ║    The same for the lamps' and crystals' glows (one layer at depth 10.9, above everything in the street — behind the General Shop's
// ║    post the hero stood under its crystal's glow). Where added light overlaps the hero it now sits just under him.
// ║  ?phone1223=0 turns all of this off.
// ═══════════════════════════════════════════════════════════════════════
var ZPH1223 = { on: !/[?&]phone1223=0/.test(location.search || ''),
  /* the pages a phone used in its first minute in the village, measured Dec 23 (title and season pages left out: they come anyway) */
  BOOT: ['air-0', 'camp-0', 'eco-0', 'engage-0', 'entrance-0', 'forest-0', 'fund167-0', 'fx176-0', 'harbour166-0', 'harbour167-0', 'icons-3', 'icons-4', 'icons-5',
         'landmarks-0', 'landmarks-2', 'landmarks-3', 'pia175-0', 'r102-0', 'r110-0', 'roads-0', 'setpieces-0', 'setpieces-1', 'signs175-0', 'smelt177-0', 'smelt178-0',
         'soullines-0', 'ui166-0', 'ui176-0', 'vignettes-0', 'water-0'],
  css: function () { if (ZPH1223._css || typeof document === 'undefined') return; ZPH1223._css = 1; var s = document.createElement('style');
    s.textContent = '#zload .zl-logo{display:block;margin:2px auto 0;width:min(62vw,420px);max-height:30vh;object-fit:contain;filter:drop-shadow(0 0 14px rgba(111,227,255,.45)) drop-shadow(0 4px 10px rgba(0,0,0,.7))}';
    document.head.appendChild(s); }
};
if (ZPH1223.on && typeof ZScn !== 'undefined' && ZScn.LEANKEEP) ZPH1223.BOOT.forEach(function (p) { if (ZScn.LEANKEEP.indexOf(p) < 0) ZScn.LEANKEEP.push(p); });      /* before ZScn.load() runs (the title) */
(function () { if (!ZPH1223.on) return;
  /* the first load's screen in the title's look */
  if (typeof ZR166 !== 'undefined' && ZR166.one) { var sh0 = ZR166.one.show;
    ZR166.one.pic = function () { var P = typeof ZLOADS !== 'undefined' ? ZLOADS.pic : null; if (!P) return ''; var bg = (typeof ZT144 !== 'undefined' && ZT144.BG) || 'title2_c'; return P(bg) || P('title2_c') || P('title_bg_1') || ''; };
    ZR166.one.show = function (isNew) { var r = sh0.apply(this, arguments); try { ZPH1223.css(); var el = document.getElementById('zload'), nm = el && el.querySelector('.zl-name'), lg = typeof ZLOADS !== 'undefined' && ZLOADS.pic ? ZLOADS.pic((typeof ZT144 !== 'undefined' && ZT144.LOGO) || 'logoz_01') : null;
        if (nm) { if (lg) { var im = document.createElement('img'); im.className = 'zl-logo'; im.alt = 'The Quests of Zola and Zoldor'; im.src = lg; nm.replaceWith(im); } else nm.textContent = 'Zola and Zoldor'; } } catch (e) {} return r; }; }
  /* the ground on a phone: smoothed */
  if (typeof ZQUAL !== 'undefined' && ZQUAL.small) { var sm0 = ZQUAL.small; ZQUAL.small = function (cv) { var r = sm0.apply(this, arguments); if (r && r.cv) r.cv._zlin = 1; return r; }; }
  if (typeof gpuTex === 'function') { var gt0 = gpuTex; gpuTex = function (scene, key, cv) { var r = gt0.apply(this, arguments); try { if (cv && cv._zlin && scene.textures.exists(key)) scene.textures.get(key).setFilter(Phaser.Textures.FilterMode.LINEAR); } catch (e) {} return r; }; }
  /* pictures that land late on a phone: the board drawn again, the chunks in view painted again (at most every 1.5 s) */
  if (typeof ZScn !== 'undefined' && ZScn.need) { var nd0 = ZScn.need;
    ZScn.need = function (p) { var was = !!(ZScn._req && ZScn._req[p]); var r = nd0.apply(this, arguments); if (!was && ZScn._req && ZScn._req[p]) { var t = setInterval(function () { if (!ZScn.img[p] && !(ZScn._lgot && ZScn._lgot[p])) return; clearInterval(t); ZPH1223.late(p); }, 250); setTimeout(function () { clearInterval(t); }, 30000); } return r; }; }
  ZPH1223.late = function (p) { ZPH1223._lp = (ZPH1223._lp || []).concat([p]); if (ZPH1223._lt) return; var wait = Math.max(500, 1500 - (Date.now() - (ZPH1223._last || 0)));
    ZPH1223._lt = setTimeout(function () { ZPH1223._lt = null; ZPH1223._last = Date.now(); ZPH1223._lp = []; var ws = null; try { ws = game.scene.getScene('World'); } catch (e) {} if (!ws || !ws.sys || !ws._wr) return;
      try { if (ws._zBoard && ws._zBoard.texture && ws._zBoard.texture.key === 'zeco_board' && ZScn.has('ec_board')) { ws._zBoard.destroy(); ws._zBoard = null; if (typeof ZECO !== 'undefined' && ZECO.boardShow) ZECO.boardShow(ws); } } catch (e) {}
      try { ZScn._lateV = (ZScn._lateV || 0) + 1; ZScn._sc = {}; ZScn._pat = {}; if (typeof _WPC !== 'undefined') _WPC = {}; if (typeof ZWP !== 'undefined' && ZWP.sendImgs) ZWP.sendImgs();
        var cam = ws.cameras.main.worldView, cs = WCH * TILE; ws._wr.chunks.forEach(function (c, k) { var q = k.split('_'), x = +q[0] * cs, y = +q[1] * cs; if (x > cam.right + cs || x + cs < cam.x - cs || y > cam.bottom + cs || y + cs < cam.y - cs) return; ws._refreshChunkAt(+q[0] * WCH, +q[1] * WCH); }); } catch (e) { console.warn('late pictures', e); } }, wait); };
  /* the soft halo round someone with something to say */
  if (typeof ZSG !== 'undefined') {
    ZPH1223.halo = function (scene) { if (scene.textures.exists('sg_halo2')) return 'sg_halo2'; var c = document.createElement('canvas'); c.width = c.height = 128; var g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
      gr.addColorStop(0, 'rgba(255,240,180,0.95)'); gr.addColorStop(0.35, 'rgba(255,226,140,0.55)'); gr.addColorStop(0.7, 'rgba(255,210,110,0.18)'); gr.addColorStop(1, 'rgba(255,200,90,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
      var t = scene.textures.addCanvas('sg_halo2', c); try { t.setFilter(Phaser.Textures.FilterMode.LINEAR); } catch (e) {} return 'sg_halo2'; };
    if (ZSG.npcTick) { var nt0 = ZSG.npcTick; ZSG.npcTick = function (scene) { var r = nt0.apply(this, arguments); try { var S = scene._sgN || {}; Object.keys(S).forEach(function (k) { var h = S[k].halo; if (h && h.texture && h.texture.key === 'sg_dot') { var w = h.displayWidth, hh = h.displayHeight; h.setTexture(ZPH1223.halo(scene)); h.setDisplaySize(w, hh); } }); } catch (e) {} return r; }; }
  }
  /* added light never over the hero: a building's gold halo, and the lamps' and crystals' glows (one layer at depth 10.9, round 45) — where one
     overlaps the hero it sits just under him, so he keeps his colours (Kris: "weird coloration issues for the hero in certain places" — beside the
     glowing guild, behind the General Shop's post); the light still falls on the ground and the walls round him */
  if (typeof WorldScene !== 'undefined') { var up0 = WorldScene.prototype.update;
    ZPH1223.lights = function (sc) { var now = Date.now(); if (sc._zphL && now - sc._zphLt < 1000) return sc._zphL; sc._zphLt = now; var L = [], ADD = Phaser.BlendModes.ADD;
      (sc._sg176 || []).forEach(function (B) { if (B.fx && B.fx.halo) L.push(B.fx.halo); });
      var ch = sc.children && sc.children.list; if (ch) for (var i = 0; i < ch.length; i++) { var o = ch[i]; if (o && o.type === 'Image' && o.blendMode === ADD && (o._d0 !== undefined ? o._d0 : o.depth) >= 10.5 && (o._d0 !== undefined ? o._d0 : o.depth) < 11.5) L.push(o); }
      return (sc._zphL = L); };
    WorldScene.prototype.update = function () { var r = up0.apply(this, arguments);
      try { var P = this.player; if (!P || (this._zphF = (this._zphF || 0) + 1) % 2) return r; var pc = P.cont || P, hd = pc.depth, hx = P.x, hy = P.y, L = ZPH1223.lights(this);
        for (var i = 0; i < L.length; i++) { var h = L[i]; if (!h || !h.active) continue; if (h._d0 === undefined) h._d0 = h.depth;
          var b = h.getBounds(), over = hx > b.x - 18 && hx < b.right + 18 && hy > b.y && hy - 56 < b.bottom;
          var want = over && hd <= h._d0 ? Math.min(h._d0, hd - 0.001) : h._d0; if (h.depth !== want) h.setDepth(want); } } catch (e) {}
      return r; }; }
})();

/* the rooms on a phone (Kris: "Mobile version doesn't have painted interiors for the buildings"): a room is built the moment you walk in, and
   on a phone its furniture pages (interior-*, 1–1.6 MB each) were not in yet, so the drawn stand-ins showed for good. Now the pictures the
   room asked for and did not have are fetched behind a short curtain ("Opening the door…", at most 6 s) and the room is built again,
   painted. A room you have been in before opens at once (its pages stay). */
(function () { if (!ZPH1223.on || typeof BuildingScene === 'undefined' || typeof ZScn === 'undefined') return; var P = BuildingScene.prototype, cr0 = P.create;
  ZPH1223.cover = function (on) { var el = document.getElementById('zph-cover'); if (on) { if (!el) { el = document.createElement('div'); el.id = 'zph-cover';
        el.style.cssText = 'position:fixed;inset:0;z-index:9980;background:#05080c;display:flex;align-items:center;justify-content:center;color:#9fe8ff;font:600 17px Cinzel,Georgia,serif;letter-spacing:.08em;transition:opacity .25s';
        el.textContent = 'Opening the door…'; document.body.appendChild(el); } el.style.opacity = '1'; el.style.display = 'flex'; } else if (el) { el.style.opacity = '0'; setTimeout(function () { el.style.display = 'none'; }, 260); } };
  P.create = function () { var retry = this._zphNext; this._zphNext = 0; if (!ZScn.LEAN || retry) { var r1 = cr0.apply(this, arguments); if (retry) ZPH1223.cover(false); return r1; }
    var miss = {}, h0 = ZScn.has; ZScn.has = function (id) { var ok = h0.apply(this, arguments); if (!ok) { var it = ZScn.META.items[id]; if (it && !ZScn.img[it[0]] && !ZScn.SKIP[id]) miss[it[0]] = 1; } return ok; };
    var r; try { r = cr0.apply(this, arguments); } finally { ZScn.has = h0; }
    var L = Object.keys(miss); if (!L.length) return r; var self = this, t0 = Date.now(); ZPH1223.cover(true); L.forEach(function (p) { ZScn.need(p); });
    var iv = setInterval(function () { var left = L.filter(function (p) { return !ZScn.img[p] && !(ZScn._lgot && ZScn._lgot[p]); }); if (left.length && Date.now() - t0 < 6000) return; clearInterval(iv);
      try { if (!self.sys || !(self.sys.isActive() || self.sys.isPaused())) { ZPH1223.cover(false); return; }      /* a talk box pauses the room: build it again all the same */ self._zphNext = 1; self.scene.restart(self.sys.settings.data); } catch (e) { ZPH1223.cover(false); } }, 120);
    return r; };
})();
