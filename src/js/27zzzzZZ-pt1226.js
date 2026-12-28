// Deep play-test run 5 (Dec 26). ?pt1226=0 switches all of it off.
//   R-208 / green1225 (Kris, Lab, Dec 25: "The Green at night: a deeper veil (0.34 × night)?" → yes): the night veil's floor is 0.34 × night
//   on and round the Green (full within 9 tiles of its center, easing back to the village's 0.28 by 14 tiles), so the Green at full night
//   sits at the guild's level (run 4: 94.6–98.6 → about 88–91). The lamps' pools and the tree's own glow still cut through it.
//   Cost: one distance a frame at night (budget is already called once a frame), no new drawing.
var ZPT1226 = { on: !(typeof location !== 'undefined' && /[?&]pt1226=0/.test(location.search)), GREEN_FLOOR: 0.34, R_FULL: 9, R_ZERO: 14,
  floorAt: function (ws) { var base = 0.28; try { var wd = ws.wd, p = ws.player; if (!wd || !p || wd.spawnX === undefined || (wd.islKey)) return base;
      var d = Math.hypot(p.x - wd.spawnX, p.y - wd.spawnY) / (typeof TILE !== 'undefined' ? TILE : 32), w = d <= ZPT1226.R_FULL ? 1 : d >= ZPT1226.R_ZERO ? 0 : (ZPT1226.R_ZERO - d) / (ZPT1226.R_ZERO - ZPT1226.R_FULL);
      return base + (ZPT1226.GREEN_FLOOR - base) * w; } catch (e) { return base; } } };
setTimeout(function () { if (!ZPT1226.on || typeof ZPK1223 === 'undefined' || !ZPK1223.budget || ZPK1223.budget._pt1226) return;
  var b0 = ZPK1223.budget; ZPK1223.budget = function (ws) { ZPK1223.FLOOR = ZPT1226.floorAt(ws); return b0.apply(this, arguments); }; ZPK1223.budget._pt1226 = 1; }, 0);
//   L-P3 (first half; L-v15, L-v17): the critters' textures are made before they are first seen. On the World's start the scenery pages
//   that hold them are decoded off the main thread (img.decode), then one critter kind is cut a frame. Run 4 and run 5's walking probes
//   met `ZWE.critTex` at 304–339 ms the first time a butterfly or fish came on screen. ?pt1226=0 for the old way.
setTimeout(function () { if (!ZPT1226.on || typeof WorldScene === 'undefined' || typeof ZWE === 'undefined' || !ZWE.CRIT) return;
  var P = WorldScene.prototype, c0 = P.create;
  P.create = function () { var r = c0.apply(this, arguments), sc = this;
    try { if (typeof ZScn === 'undefined' || !ZScn.META || (sc.wd && sc.wd.islKey)) return r;
      var I = ZScn.META.items || {}, kinds = Object.keys(ZWE.CRIT), pages = {};
      kinds.forEach(function (f) { ZWE.CRIT[f].forEach(function (id) { var e = I[id]; if (e && e[0] !== undefined) pages[e[0]] = 1; }); });
      var D = Object.keys(pages).map(function (p) { var im = ZScn.img && ZScn.img[p]; return im && typeof ZDEC !== 'undefined' ? ZDEC.page(p) : im && im.decode ? im.decode().catch(function () {}) : null; }).filter(Boolean);
      var q = kinds.slice(), go = function () { if (!sc.sys || !sc.sys.isActive() || !q.length) { sc.events.off('update', go); return; } var k = q.shift(), f = function () { ZWE.critTex(sc, k); }; try { if (typeof ZDEC !== 'undefined') ZDEC.cut(f); else f(); } catch (e) {} };
      ZPT1226.critQ = q; Promise.all(D).then(function () { if (sc.sys) sc.events.on('update', go); });
    } catch (e) {} return r; }; }, 0);
//   L-v21 / L-R18 (graphics memory, L-B5): every lit site floor made two canvases with fresh keys — the wall faces (the whole floor: W×H
//   tiles × 32 px, 5–12 MB) and the light map — and never let them go: the floor's images were destroyed when you took the stairs or left,
//   but their textures stayed in the texture manager. Run 5's playthrough measured texture memory 437 MB after the village's rooms,
//   666 MB after the first dungeon and 810 MB on the first tower's top floor; the cloud browser was killed for memory in the second realm.
//   Now each floor's two textures are removed when the floor shuts down (stairs, exit, flee, death) or the lighting is switched off.
setTimeout(function () { if (!ZPT1226.on || typeof ZFX156 === 'undefined') return;
  ZPT1226.keysOf = function (S) { var k = []; try { if (S && S.facesIm && S.facesIm.texture && /^fx156_faces_/.test(S.facesIm.texture.key)) k.push(S.facesIm.texture.key); if (S && S.mapTex && /^fx156_map_/.test(S.mapTex.key)) k.push(S.mapTex.key); } catch (e) {} return k; };
  ZPT1226.drop = function (ks) { setTimeout(function () { ks.forEach(function (k) { try { if (k && game.textures.exists(k)) game.textures.remove(k); } catch (e) {} }); ZPT1226.freed = (ZPT1226.freed || 0) + ks.length; }, 0); };
  var c0 = ZFX156.clear; ZFX156.clear = function (sc) { var ks = ZPT1226.keysOf(sc && sc._fx156); var r = c0.apply(this, arguments); ZPT1226.drop(ks); return r; };
  if (typeof DungeonScene !== 'undefined') { var cr = DungeonScene.prototype.create;
    DungeonScene.prototype.create = function () { var sc = this; try { sc.events.once('shutdown', function () { ZPT1226.drop(ZPT1226.keysOf(sc._fx156)); }); } catch (e) {} return cr.apply(this, arguments); }; } }, 0);
//   R-264 (Kris, Lab d1223_lamps, Dec 25: "we thinned out the wrong ones … more tall street lanterns, and not the lanterns sitting on the ground …
//   the default should be tall street lanterns (the metal one and the wooden one on the left image)"; Dec 26: ground lanterns about 1 in 5):
//   a tall street lantern (lt7_lamps_1 the iron post, lt7_lamps_2 the wooden post) by every building and round the Green, the separate door
//   lanterns gone (each building's painting gets its own lantern later, R-265), and a stone ground lantern at about one spot in five. The
//   spacing rules stay (posts at least 5 tiles apart; nothing within 3 tiles of another light: R-144). ?lamps1226=0 for the Dec 23 thinning.
var ZLAMP1226 = { on: ZPT1226.on && !(typeof location !== 'undefined' && /[?&]lamps1226=0/.test(location.search)), TALL: ['lt7_lamps_1', 'lt7_lamps_2'], GROUND: ['lt7_lanterns_5', 'lt7_lamps_4'], EVERY: 5 };
setTimeout(function () { if (!ZLAMP1226.on || typeof ZLAMP1223 === 'undefined') return;
  /* the districts' posts (27zzze ZD162): the iron post in the market streets, the wooden post round the old heart, both among the homes, a post by every building (the spacing thins them) */
  if (typeof ZD162 !== 'undefined' && ZD162.D) { var D = ZD162.D; D.market.posts = ['lt7_lamps_1']; D.civic.posts = ['lt7_lamps_2']; D.homes.posts = ['lt7_lamps_2', 'lt7_lamps_1']; ['market', 'civic', 'homes', 'harbour'].forEach(function (k) { if (D[k]) D[k].every = 1; }); }
  var isGround = function (im) { var k = (im.texture && im.texture.key) || ''; return im._v160 === 'door' || /lanterns_5|lamps_4|lamps_5|vl9_lamp_4/.test(k); };
  ZLAMP1223.thin = function (ws) { var Q = ws._v160; if (!Q || !Q.lamps || Q.thin1223) return; Q.thin1223 = 1; var TL = TILE, keep = [], drop = [], n = 0, g = 0;
    var far = function (im, d) { return keep.every(function (k) { return Math.hypot(k.x - im.x, k.y - im.y) >= TL * d; }); };
    Q.lamps.filter(function (im) { return im._d162 === 'gate'; }).forEach(function (im) { keep.push(im); });      /* the great stone lamps out at the gates stay */
    Q.lamps.filter(function (im) { return im._d162 !== 'gate' && !isGround(im); }).forEach(function (im) { if (far(im, ZLAMP1223.POST)) { keep.push(im); n++; } else drop.push(im); });      /* the tall street lanterns first, 5 tiles apart */
    Q.lamps.filter(function (im) { return im._d162 !== 'gate' && isGround(im); }).forEach(function (im) { if (g < Math.floor((n + g + 1) / ZLAMP1226.EVERY) && far(im, ZLAMP1223.NEAR_DOOR)) { keep.push(im); g++; } else drop.push(im); });      /* then a ground lantern at about one light in five, never within 3 tiles of another */
    drop.forEach(function (im) { [im._v160g, im._v161p, im].forEach(function (o) { try { if (o) o.destroy(); } catch (e) {} }); });
    Q.lamps = Q.lamps.filter(function (im) { return drop.indexOf(im) < 0; }); ZLAMP1223.last = ZLAMP1226.last = { tall: n, ground: g, dropped: drop.length }; }; }, 0);
