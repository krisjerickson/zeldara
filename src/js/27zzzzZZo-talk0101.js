// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZZo-talk0101.js — Jan 1 (Kris: "NPCs when talking to you in the dialogue box should now have their animations, instead of the
// ║ individual sprite images. make sure to update this everywhere and show the fix in the lab").
// ║ Every dialogue portrait, whoever made it (ZDLG.portraitFor, the name lookup of 27zi-r145c, the hamlets, the last saga, the teachers …),
// ║ draws its speaker through ZAtlas.drawTo while the box redraws it (ZDLG._inPt). There, a speaker who has Gemini strips (assets/anim,
// ║ ZGEM.idx) plays his TALKING clip (talk_f; his standing clip idle_f if he has no talking one) at its own pace, feet on the box's floor, at
// ║ the same height in every frame (the strip's body height, not the frame's). Everyone else keeps the painted frames. The box redraws 24
// ║ times a second (07zdlg-dialogue.js). Off: ?talk0101=0.
// ═══════════════════════════════════════════════════════════════════════
var ZTALK01 = { on: typeof location === 'undefined' || !/[?&]talk0101=0/.test(location.search), im: {}, CYC: 4.0, n: 0,
  pick: function (ch, anims) { var I = typeof ZGEM !== 'undefined' && ZGEM.on !== false && ZGEM.idx && ZGEM.idx[ch]; if (!I) return null;
    if (/^hero_/.test(ch)) return null;      /* the heroes speak with their painted portraits */
    var L = anims || []; if (L.indexOf('talk') >= 0 || L.indexOf('idle') >= 0 || L.indexOf('still') >= 0) return I.talk_f ? 'talk_f' : (I.idle_f ? 'idle_f' : null); return null; },
  img: function (ch, mv) { var k = ch + '/' + mv, im = ZTALK01.im[k]; if (im) return im.complete && im.naturalWidth ? im : null;
    var g = typeof ZGEM !== 'undefined' && ZGEM.img && ZGEM.img[ZGEM.key(ch, mv)]; if (g && g.complete && g.naturalWidth) { ZTALK01.im[k] = g; return g; }
    im = ZTALK01.im[k] = new Image(); im.src = (ZGEM.B || 'assets/anim/') + ch + '/' + mv + '.webp'; return null; },
  draw: function (ctx, ch, mv, bx, by, bw, bh) { var E = ZGEM.idx[ch][mv], im = ZTALK01.img(ch, mv); if (!im || !E) return false;
    var N = E.n || 1, cols = E.cols || N, fi = Math.floor(Date.now() / 1000 / ZTALK01.CYC * N) % N, sx = (fi % cols) * E.w, sy = Math.floor(fi / cols) * E.h;
    var k = Math.min(bh * 0.97 / (E.body || E.h), bw * 1.25 / E.w), fx = bx + bw / 2, fy = by + bh, ax = E.ax === undefined ? 0.5 : E.ax, ay = E.ay === undefined ? 1 : E.ay;
    ctx.save(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(im, sx, sy, E.w, E.h, fx - ax * E.w * k, fy - ay * E.h * k, E.w * k, E.h * k); ctx.restore();
    ZTALK01.n++; return true; } };
(function () { if (!ZTALK01.on || typeof ZAtlas === 'undefined' || !ZAtlas.drawTo) return; var d0 = ZAtlas.drawTo;
  ZAtlas.drawTo = function (ctx, ch, anims, face, i, bx, by, bw, bh) {
    if (typeof ZDLG !== 'undefined' && ZDLG._inPt) { try { var mv = ZTALK01.pick(ch, anims); if (mv && ZTALK01.draw(ctx, ch, mv, bx, by, bw, bh)) return true; } catch (e) {} }
    return d0.apply(this, arguments); }; })();
