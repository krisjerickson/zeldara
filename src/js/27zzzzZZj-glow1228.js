// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZZj-glow1228.js — Dec 28, night (Kris: "the runes at the center green still lose their light when you walk next to them. need
// ║ to fix this, and check for other places in the game where this might come up").
// ║ Cause: the rule that no light is drawn over the hero (B6-R) moved any glow whose box touched him to just under him. A rune stone's glow
// ║ box is wide, so standing beside the stone (not even in front of it) sank its light under the stone's own picture: the runes went dark.
// ║ Dec 28's patch only kept a small copy lit, and only where it did not touch him — still a dark stone up close.
// ║ Now a light that would touch the hero is set BETWEEN its own stone (or house, lamp, crystal) and the hero whenever the hero stands in
// ║ front of that stone: over the stone, so the runes stay fully lit, and under the hero, so he is never washed. Only when the hero is behind
// ║ the stone (it covers him) does the light keep its old way (under him, with the small core). The same guard runs for every additive
// ║ light in the world's sorted band — lamps, house windows, crystals, rune stones, the Green's tree, isles and fjords alike.
// ║ Also (Kris: "when walking close to a latern or building at night, you extinguish their light"): with the hero BEHIND a lamp or house, the
// ║ light is no longer sunk under its picture; it stays whole and lit, with a hero-sized hole where it lights only the lamp's own pixels.
// ║ ZGLOW28.dark(ws) lists lights now sunk under their own picture (tests/test_glow1228.py sweeps the Green). Switch: ?glow1228=0.
// ═══════════════════════════════════════════════════════════════════════
var ZGLOW28 = { on: !/[?&]glow1228=0/.test(location.search || ''),
  /* the picture a light belongs to: the highest standing picture under its centre that it is drawn over */
  owner: function (L, o, base) { var best = null; L.forEach(function (s) { if (s === o || !s.visible || s.type !== 'Image' || s.blendMode !== 0 || !s._zcv || s.depth >= base) return;
      if (Math.abs(s.x - o.x) > s.displayWidth * 0.55) return; if (o.y > s.y + 6 || o.y < s.y - s.displayHeight - 6) return; if (!best || s.depth > best.depth) best = s; }); return best; },
  N: 0, C: [],
  /* the light with a hole the size of the hero's box; in the hole it is kept only where its owner's own pixels are */
  cut: function (ws, o, s, B, base, lo) { try { var fr = o.frame, fw = fr.width, fh = fr.height, dw = o.displayWidth, dh = o.displayHeight, x0 = o.x - o.originX * dw, y0 = o.y - o.originY * dh;
      var hx0 = Math.max(0, Math.floor((B.x - x0) / dw * fw)), hy0 = Math.max(0, Math.floor((B.y - y0) / dh * fh)), hx1 = Math.min(fw, Math.ceil((B.r - x0) / dw * fw)), hy1 = Math.min(fh, Math.ceil((B.b - y0) / dh * fh)), hw = hx1 - hx0, hh = hy1 - hy0;
      if (hw <= 0 || hh <= 0 || fw > 1024 || fh > 1024 || !fr.source || !fr.source.image) return false;
      var C = o._zg28C; if (!C || !C.img.scene) { var key = 'zg28c_' + (ZGLOW28.N++); var tx = ws.textures.createCanvas(key, fw, fh); if (!tx) return false;
        C = o._zg28C = { key: key, tx: tx, img: ws.add.image(o.x, o.y, key).setBlendMode(o.blendMode), sig: '', T: document.createElement('canvas'), o: o }; C.img._zd28isCore = 1; ZGLOW28.C.push(C); }
      var sf = s.frame, sw = s.displayWidth, sh = s.displayHeight, sx0 = s.x - s.originX * sw, sy0 = s.y - s.originY * sh, sig = [hx0, hy0, hx1, hy1, s.texture.key, sf.name, Math.round(sx0), Math.round(sy0), Math.round(x0), Math.round(y0)].join();
      if (sig !== C.sig) { C.sig = sig; var g = C.tx.context; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, fw, fh); g.drawImage(fr.source.image, fr.cutX, fr.cutY, fr.cutWidth, fr.cutHeight, 0, 0, fw, fh); g.clearRect(hx0, hy0, hw, hh);
        var T = C.T; T.width = hw; T.height = hh; var t = T.getContext('2d'); t.clearRect(0, 0, hw, hh);
        var wx0 = x0 + hx0 / fw * dw, wy0 = y0 + hy0 / fh * dh, ww = hw / fw * dw, wh = hh / fh * dh, kx = sf.width / sw, ky = sf.height / sh;
        var ox = (wx0 - sx0) * kx, oy = (wy0 - sy0) * ky, ow = ww * kx, oh = wh * ky, sxs = sf.cutWidth / sf.width, sys = sf.cutHeight / sf.height;
        if (s.flipX) { ox = sf.width - ox - ow; t.save(); t.translate(hw, 0); t.scale(-1, 1); }
        t.drawImage(sf.source.image, sf.cutX + ox * sxs, sf.cutY + oy * sys, ow * sxs, oh * sys, 0, 0, hw, hh); if (s.flipX) t.restore();
        t.globalCompositeOperation = 'source-in'; t.drawImage(fr.source.image, fr.cutX + hx0 * fr.cutWidth / fw, fr.cutY + hy0 * fr.cutHeight / fh, hw * fr.cutWidth / fw, hh * fr.cutHeight / fh, 0, 0, hw, hh); t.globalCompositeOperation = 'source-over';
        g.drawImage(T, hx0, hy0); C.tx.refresh(); }
      C.img.setPosition(o.x, o.y).setOrigin(o.originX, o.originY).setScale(o.scaleX, o.scaleY).setRotation(o.rotation || 0).setAlpha(o.alpha).setDepth(base).setVisible(o.visible); if (o.tintTopLeft !== undefined && C.img.tintTopLeft !== o.tintTopLeft) C.img.setTint(o.tintTopLeft);
      o.setCrop(hx0 * fr.cutWidth / fw, hy0 * fr.cutHeight / fh, hw * fr.cutWidth / fw, hh * fr.cutHeight / fh); o.setDepth(lo); o._zg28cut = 1; return true; } catch (e) { if (!ZGLOW28._e) { ZGLOW28._e = 1; console.warn('glow1228 cut', e); } return false; } },
  uncut: function (o) { if (!o._zg28cut) return; o._zg28cut = 0; try { o.setCrop(); } catch (e) {} if (o._zg28C && o._zg28C.img.scene) o._zg28C.img.setVisible(false); },
  prune: function () { if (!ZGLOW28.C.length || (ZGLOW28._pf = (ZGLOW28._pf || 0) + 1) % 90) return; ZGLOW28.C = ZGLOW28.C.filter(function (C) { if (C.o.scene && C.img.scene) return true; try { C.img.destroy(); C.tx.destroy(); } catch (e) {} return false; }); },
  dark: function (ws) { var out = [], L = ws.children.list; (typeof ZPT1227 !== 'undefined' ? ZPT1227.adds(ws) : []).forEach(function (o) { if (!o.visible || o._zd28isCore || o._zg28cut) return; var base = o._pt1227d !== undefined ? o._pt1227d : o.depth, s = ZGLOW28.owner(L, o, base);
      if (s && o.depth < s.depth) out.push([o.texture && o.texture.key, s.texture && s.texture.key, +o.depth.toFixed(4), +s.depth.toFixed(4)]); }); return out; } };
(function () { if (!ZGLOW28.on || typeof ZPT1227 === 'undefined') return; setTimeout(function () {
  ZPT1227.glowGuard = function (ws) { try { if (!ws.player || !ws.player.cont) return; var c = ws.player.cont, hd = c.depth, B = ZPT1227.heroBox(ws), P = ws.player, L = ws.children.list;
    ZPT1227.adds(ws).forEach(function (o) { if (!o.scene || !o.visible || o._zd28isCore) return; var K = o._zd28core, coreOff = function () { if (K && K.visible) K.setVisible(false); };
      var far = Math.abs(o.x - P.x) > 400 || Math.abs(o.y - P.y) > 400, dw = o.displayWidth, dh = o.displayHeight, x0 = o.x - o.originX * dw, y0 = o.y - o.originY * dh;
      var over = !far && !(x0 + dw < B.x || x0 > B.r || y0 + dh < B.y || y0 > B.b), base = o._pt1227d !== undefined ? o._pt1227d : o.depth;
      if (!over || base < hd - 0.0004) { ZGLOW28.uncut(o); if (o._pt1227d !== undefined) { o.setDepth(o._pt1227d); o._pt1227d = undefined; } coreOff(); return; }
      if (o._pt1227d === undefined) o._pt1227d = o.depth;
      var s = ZGLOW28.owner(L, o, base);
      if (!s || s.depth < hd - 0.0002) { ZGLOW28.uncut(o); o.setDepth(s ? (s.depth + hd) / 2 : hd - 0.0005); coreOff(); return; }      /* the hero in front of its stone (or no stone): over the stone, under him */
      /* the hero behind its stone (Kris, Dec 28 night: "when walking close to a latern or building at night, you extinguish their light …
         make sure, though, that this doesn't cause other hero miscoloration issues"): the light stays whole and lit over its lamp or house,
         except inside the hero's own box, where it lights only the lamp's or house's own pixels (which hide him there) and, under him,
         the ground. So the lamp never goes dark and no light is ever added over a pixel of the hero. */
      var lo = hd - 0.0005; coreOff(); if (!ZGLOW28.cut(ws, o, s, B, base, lo)) { o.setDepth(lo); } }); ZGLOW28.prune(); } catch (e) {} };
}, 260); })();

// the light with a hero-sized hole (ZGLOW28.cut) lights none of his pixels: the B6-R sweep (ZPT1227.glowOver) does not count it
(function () { setTimeout(function () { if (typeof ZPT1227 === 'undefined' || !ZPT1227.glowOver) return; var g0 = ZPT1227.glowOver; ZPT1227.glowOver = function () { return (g0.apply(this, arguments) || []).filter(function (r) { return !/^zg28c_/.test(String(r[0] || '')); }); }; }, 270); })();
