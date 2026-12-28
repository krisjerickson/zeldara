// ╔═══════════════════════════════════════════════════════════════════════════════════════════════════════╗
// ║ 27zzzzZZ-title1225.js — the title painting framed so the hare and the fox show whole (R-194, R-207).     ║
// ║ Kris (Dec 24, Lab): "rebalance this, with all of the fox and rabbit visible, but it can be just to the   ║
// ║ bottom of the fox. if we need to stretch the image by up to 4% to fit more in, that is also OK".         ║
// ║ Since Dec 23 the painting (1536 × 1024) keeps its top (the volcano's mouth), and on a screen wider than   ║
// ║ 3 : 2 everything that does not fit was cut from the bottom — at 16 : 9 the hare (to y 885) and the fox    ║
// ║ (to y 892) showed only their heads. Now the title keeps rows 0 to 900 of the painting (the top through    ║
// ║ just below the fox): where that is more than the screen holds, the painting is squeezed up to 4 % in     ║
// ║ height (16 : 9 needs exactly 4 %); on a screen wider still (21 : 9), the bottom stays at 900 and the cut  ║
// ║ moves to the top. 3 : 2 and taller screens are unchanged. ?t207=0 turns it off; ?tdy= still wins.        ║
// ╚═══════════════════════════════════════════════════════════════════════════════════════════════════════╝
var ZT207 = { on: !/[?&]t207=0\b/.test((typeof location !== 'undefined' && location.search) || ''), IW: 1536, IH: 1024, KEEP: 975, MAXSQ: 0.11,      /* Dec 28 (Kris: "i still don't see the owl, fox, and hare … stretching the canvas a bit"): rows 0–975 kept (the animals whole, the volcano's mouth too), squeezed up to 11 % */
  // the frame for a W × H screen: ky (the height squeeze, 1 = none) and top (the first painting row shown)
  frame: function (W, H) { var IW = ZT207.IW, rows = IW * H / W; if (!(W > 0 && H > 0) || W / H <= IW / ZT207.IH || rows >= ZT207.KEEP) return { ky: 1, top: 0 };
    var ky = Math.max(1 - ZT207.MAXSQ, rows / ZT207.KEEP), shown = rows / ky; return { ky: ky, top: Math.max(0, ZT207.KEEP - shown) }; } };
(function () {
  if (typeof ZT146 === 'undefined' || !ZT207.on) return;
  try { if (/[?&]tdy=/.test(location.search || '')) return; } catch (e) {}
  var d0 = ZT146.draw;
  ZT146.draw = function (c, W, H) { var F = ZT207.frame(W, H); if (F.ky === 1 && F.top === 0) return d0.apply(this, arguments);
    var H2 = H / F.ky, s = W / ZT207.IW, over = ZT207.IH * s - H2, keep = window.ZTDY;
    window.ZTDY = over > 0 ? F.top * s / over : 0;
    c.save(); c.scale(1, F.ky);
    try { return d0.call(this, c, W, H2); } finally { c.restore(); window.ZTDY = keep; } };
})();
