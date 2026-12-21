// ── Round 176c · Every drifting piece painted, kind by kind (Kris, after the falling leaves: "let's plan to do this for other features like
//    this. i believe we have embers in ashlands and others for other areas. let's plan to update all similar art").
//    The audit (Lab → Fixes → "Every drifting thing"): 9 kinds in the realms (WPART: embers, ash, snow, motes, petals, mist, wind, dust,
//    fireflies) over 40+ zones and 17 isles, ~75 more in the sites, castles, boss arenas, mage towers and trials, the edge effects of the
//    world (spray at falls, glitter on crystal and ice, fog, steam from vents, embers off lava), the fires' sparks, the chimneys' smoke —
//    nearly all drawn as an 8 px soft dot or a 128 px glow, tinted. Each emitter keeps ONE texture, so a painted piece costs the same (no new
//    draw calls, the same number of pieces alive, a few KB each).
//    How: every emitter asks ZPZ.tex for its kind. Once the kind's painting is in (sheet sc_fx176_kinds, paint list r176c — plus the first
//    sheet's flake and petal), a small smoothed texture 'pz_<kind>' is made from it once and used; until then (and with ?pz=0) the old one.
//    The pieces are painted pale, so every place's own tint still colours them. Fireflies stay a glow (a light, not a picture).
//    A spec with no kind (the sites' own) is sorted by its colour and drift: warm and rising fast → ember; grey falling → ash; white falling →
//    snow; green or violet rising → spore; tan drifting → dust; otherwise a mote (a sparkle).
var ZPZ = { on: true,
  /* kind → [painted piece, texture w, h] (a little larger than the dot it replaces, smoothed, so the painted shape reads) */
  K: { ember: ['pz_ember', 12, 12], ash: ['pz_ash', 12, 12], snow: ['px_flake', 12, 12], mote: ['pz_sparkle', 12, 12], sparkle: ['pz_sparkle', 12, 12], spore: ['pz_spore', 12, 12],
    dust: ['pz_dust', 10, 10], wind: ['pz_wind', 26, 9], mist: ['pz_mist', 10, 10], fog: ['pz_mist', 128, 128], steam: ['pz_steam', 128, 128], smoke: ['pz_steam', 128, 128],
    bubble: ['pz_bubble', 12, 12], droplet: ['pz_droplet', 10, 12], petal: ['px_petal', 10, 8], leaf: ['px_leaf', 10, 6] },
  made: {}, miss: {},
  off: function () { try { return !ZPZ.on || /[?&]pz=0/.test(location.search || ''); } catch (e) { return !ZPZ.on; } },
  rgb: function (h) { h = String(h || '#ffffff').replace('#', ''); if (h.length === 3) h = h.replace(/(.)/g, '$1$1'); var n = parseInt(h.slice(0, 6), 16); return isNaN(n) ? [255, 255, 255] : [n >> 16 & 255, n >> 8 & 255, n & 255]; },
  /* a spec with no kind: by its colour and how it drifts */
  kindOf: function (p) { if (!p) return null; if (p.kind) return p.kind; if (p.tex === 'leaf') return 'leaf'; var c = ZPZ.rgb(p.col || (p.tints && p.tints[0])), r = c[0], g = c[1], b = c[2], vy = p.vy ? (p.vy.min + p.vy.max) / 2 : -6, N = p.blend === false;
    if (r > 220 && g < 215 && b < 150 && vy < -10) return 'ember';
    if (vy > 3 && Math.abs(r - g) < 20 && Math.abs(g - b) < 24 && r < 215) return 'ash';
    if (vy > 3 && r > 215 && g > 215 && b > 215) return 'snow';
    if ((g > r + 20 && g > 180 && b < 200 && r < 215) || (r > 140 && b > 200 && g < 150)) return 'spore';
    if (N && r > 190 && g > 160 && b < 190 && Math.abs(vy) < 5) return 'dust';
    return 'mote'; },
  /* the texture for an emitter: its kind's painted piece if in, else what it used before */
  tex: function (scene, p) { var fb = (p && p.tex) || 'dot'; try { if (ZPZ.off() || !scene || !scene.textures) return fb; var k = ZPZ.kindOf(p), M = k && ZPZ.K[k]; if (!M) return fb;
      var key = 'pz_' + k + '_' + M[1]; if (scene.textures.exists(key)) return key; if (ZPZ.miss[k] && Date.now() - ZPZ.miss[k] < 4000) return fb;
      if (typeof ZScn === 'undefined' || !ZScn.has || !ZScn.has(M[0])) { ZPZ.miss[k] = Date.now(); return fb; }
      var it = ZScn.META.items[M[0]], im = ZScn.img[it[0]]; if (!im) return fb;
      var R = M[1] >= 64 ? 1 : 2, c = document.createElement('canvas'); c.width = M[1] * R; c.height = M[2] * R; var x = c.getContext('2d'); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high';
      var s = Math.min(c.width / it[3], c.height / it[4]), w = it[3] * s, h = it[4] * s; x.drawImage(im, it[1], it[2], it[3], it[4], (c.width - w) / 2, (c.height - h) / 2, w, h);
      var c2 = c; if (R > 1) { c2 = document.createElement('canvas'); c2.width = M[1]; c2.height = M[2]; var y = c2.getContext('2d'); y.imageSmoothingEnabled = true; y.imageSmoothingQuality = 'high'; y.drawImage(c, 0, 0, M[1], M[2]); }
      var t = scene.textures.addCanvas(key, c2); try { t.setFilter(Phaser.Textures.FilterMode.LINEAR); } catch (e) {} ZPZ.made[k] = 1; return key; } catch (e) { return fb; } }
};
// the two sheets of drifting pieces come with the start (their family's name matches the "load later" list), so the first emitters get them
if (typeof ZScn !== 'undefined' && ZScn.KEEP && ZScn.KEEP.push) ['pz_ember', 'px_leaf'].forEach(function (id) { if (ZScn.KEEP.indexOf(id) < 0) ZScn.KEEP.push(id); });
