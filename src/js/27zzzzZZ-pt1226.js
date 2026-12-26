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
      var D = Object.keys(pages).map(function (p) { var im = ZScn.img && ZScn.img[p]; return im && im.decode ? im.decode().catch(function () {}) : null; }).filter(Boolean);
      var q = kinds.slice(), go = function () { if (!sc.sys || !sc.sys.isActive() || !q.length) { sc.events.off('update', go); return; } try { ZWE.critTex(sc, q.shift()); } catch (e) {} };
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
