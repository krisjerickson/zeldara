// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZZk-outline1228.js — Dec 28, night (Kris: "the blue outline when you are behind things got removed!!! this needs to come back
// ║ in. look into why this was removed and bring it back").
// ║ Why it went: the morning's W4-R2 change cut the ring to what hides you by drawing the covering pictures into a render texture and
// ║ erasing the ring everywhere else. On Phaser 4 those pictures never landed in that texture (it stayed empty), so the cut erased the
// ║ whole ring — every time, everywhere. The tests did not see it: the GPU tour's "ring" check was changed in run 7 to treat "cut, and
// ║ nothing covered" as no ring at all, which is exactly what a vanished outline looks like (the lesson is in the Bible, W4-R3).
// ║ Now: the erase is off (ZD28.olCutOn = false), so the ring shows again; and the morning's real complaint — an outline "in the middle
// ║ of nowhere" — is met another way: a picture counts as covering you only where its own painted pixels (not its empty corners) lie over
// ║ your body, read once per picture from its source (12 points over your body). A tree's empty corner no longer rings you; its trunk does.
// ║ Switch: ?outline1228=0 (back to the morning's cut).
// ═══════════════════════════════════════════════════════════════════════
var ZOL28 = { on: !/[?&]outline1228=0/.test(location.search || ''), cache: {},
  /* the alpha of a picture's frame, read once into a small canvas (a quarter size) */
  alphaOf: function (o) { try { var f = o.frame, k = o.texture.key + '|' + f.name, A = ZOL28.cache[k]; if (A !== undefined) return A;
      var src = f.source && f.source.image; if (!src || !src.width || f.source.isRenderTexture) return (ZOL28.cache[k] = null);
      var w = Math.max(1, Math.round(f.cutWidth / 4)), h = Math.max(1, Math.round(f.cutHeight / 4)), c = document.createElement('canvas'); c.width = w; c.height = h;
      var g = c.getContext('2d'); g.drawImage(src, f.cutX, f.cutY, f.cutWidth, f.cutHeight, 0, 0, w, h); var d = g.getImageData(0, 0, w, h).data, a = new Uint8Array(w * h);
      for (var i = 0; i < a.length; i++) a[i] = d[i * 4 + 3]; return (ZOL28.cache[k] = { w: w, h: h, a: a }); } catch (e) { return (ZOL28.cache[e && o && o.texture ? o.texture.key : 'x'] = null); } },
  /* do the picture's own pixels lie over the hero's body? */
  covers: function (o, b) { var A = ZOL28.alphaOf(o); if (!A) return true;      /* cannot read it: count it, as before */
    var dw = o.displayWidth, dh = o.displayHeight, ox = o.x - o.originX * dw, oy = o.y - o.originY * dh, hit = 0;
    for (var iy = 0; iy < 4; iy++) for (var ix = 0; ix < 3; ix++) { var x = b.x + (b.r - b.x) * (ix + 0.5) / 3, y = b.y + (b.bt - b.y) * (0.12 + iy * 0.25);
      var u = (x - ox) / dw, v = (y - oy) / dh; if (o.flipX) u = 1 - u; if (u < 0 || u > 1 || v < 0 || v > 1) continue;
      var px = Math.min(A.w - 1, Math.floor(u * A.w)), py = Math.min(A.h - 1, Math.floor(v * A.h)); if (A.a[py * A.w + px] > 90) { hit++; if (hit >= 1) return true; } }
    return false; } };
(function () { if (!ZOL28.on) return; setTimeout(function () { if (typeof ZOL === 'undefined') return; if (typeof ZD28 !== 'undefined') ZD28.olCutOn = false;
  var f0 = ZOL._front; ZOL._front = function (scene, cont, b) { var L = f0.apply(this, arguments); try { return L.filter(function (o) { return o._zolPart || o.type !== 'Image' || ZOL28.covers(o, b); }); } catch (e) { return L; } };
}, 300); })();
