// ── Round 176c · PROPOSAL, shown in the Lab (Kris: "entire buildings likely need to have a yellow glow when they have a critical story element
//    needed, with a brief thematic notification when you hover on them, when you need to go there for the first time, or they have a key part of
//    the story that needs to progress through them … we can start this with the guild hall and owsin at the very beginning of the game").
//    OFF until Kris picks a look (Lab → Story glow). To see it: ?sglow=A|B|C (the guild, before Oswin's first words), or ?sglow=B&sgb=guild,library
//    to light other buildings for a recording.
//      A · the halo: a soft gold halo round the building's own outline, and a faint gold wash over it, breathing every 2.4 s;
//      B · A + gold motes rising off the roof and a small gold saga-mark (a diamond with a spark) bobbing over the ridge;
//      C · A + a soft pillar of light from the roof, seen from across the village.
//    The note: hover the building with the mouse (or come within 5 tiles on a phone) and a small parchment note fades in over it — the place's
//    name and one line in the story's voice, never an order ("Master Oswin waits within. Your first quest begins at his table.").
//    It goes out the moment the step is done (here: Oswin's first words, ps.oswin).
var ZSG = { on: false, look: 'B', GOLD: '#ffd25a', PULSE: 2.4, NEAR: 5, live: [], _forced: null,
  NOTES: { guild: ['The Adventurers\' Guild', 'Master Oswin waits within. Your first quest begins at his table.'],
    library: ['The Library', 'Your twin has found something in the old books.'], forge: ['The Blacksmith', 'Garrick has the iron hot. Something is ready for you.'],
    workshop: ['Mira\'s Workshop', 'Sparks at the window. Mira has a tray to show you.'], glimmerhall: ['The Glimmerhall', 'Sólveig is singing to the glass. She has asked for you.'],
    smelter: ['The Smeltery', 'The furnace is cold, and the ore is waiting.'], hall: ['The Hall of Deeds', 'A new relic case stands empty, waiting.'] },
  /* which building types glow now: the rule of the first moment (the guild until Oswin has spoken), or the ones named in the address */
  want: function (ps) { var F = ZSG._forced; if (F) return F; var L = []; if (ps && !ps.oswin) L.push('guild'); return L; },
  init: function () { var q = (typeof location !== 'undefined' && location.search) || '', m = q.match(/[?&]sglow=([ABC])/i); if (!m) return;
    ZSG.on = true; ZSG.look = m[1].toUpperCase(); var b = q.match(/[?&]sgb=([a-z_,]+)/i); if (b) ZSG._forced = b[1].split(','); },
  type: function (zid) { var VB = typeof VB_PAINTED !== 'undefined' ? VB_PAINTED : {}; for (var k in VB) if (VB[k] && zid.indexOf(VB[k]) === 0) return k; return null; },
  /* the glow pictures, made once per building from its own painting: the halo (its outline spread soft, gold) and the wash (its shape, gold) */
  make: function (scene, im, cv, res) { var P = Math.round(26 * res), W = cv.width, H = cv.height, G = ZSG.GOLD;
    var sil = document.createElement('canvas'); sil.width = W; sil.height = H; var s = sil.getContext('2d', { willReadFrequently: true }); s.drawImage(cv, 0, 0); s.globalCompositeOperation = 'source-in'; s.fillStyle = G; s.fillRect(0, 0, W, H);
    var halo = document.createElement('canvas'); halo.width = W + P * 2; halo.height = H + P * 2; var h = halo.getContext('2d', { willReadFrequently: true });
    for (var r = 3; r >= 1; r--) { h.globalAlpha = 0.07 + (3 - r) * 0.05; var rad = P * r / 3; for (var a = 0; a < 16; a++) { var an = a / 16 * Math.PI * 2; h.drawImage(sil, P + Math.cos(an) * rad, P + Math.sin(an) * rad); } }
    var k = 'sg_' + (ZSG._n = (ZSG._n || 0) + 1); scene.textures.addCanvas(k + 'h', halo); scene.textures.addCanvas(k + 'w', sil);
    return { halo: k + 'h', wash: k + 'w', P: P }; },
  dot: function (scene) { if (scene.textures.exists('sg_dot')) return 'sg_dot'; var c = document.createElement('canvas'); c.width = c.height = 16; var g = c.getContext('2d'), gr = g.createRadialGradient(8, 8, 0, 8, 8, 8); gr.addColorStop(0, 'rgba(255,240,180,1)'); gr.addColorStop(0.4, 'rgba(255,205,80,.8)'); gr.addColorStop(1, 'rgba(255,190,60,0)'); g.fillStyle = gr; g.fillRect(0, 0, 16, 16); scene.textures.addCanvas('sg_dot', c); return 'sg_dot'; },
  mark: function (scene) { if (scene.textures.exists('sg_mark')) return 'sg_mark'; var c = document.createElement('canvas'); c.width = 64; c.height = 80; var g = c.getContext('2d');
    var gr = g.createRadialGradient(32, 34, 2, 32, 34, 30); gr.addColorStop(0, 'rgba(255,230,140,.75)'); gr.addColorStop(1, 'rgba(255,200,80,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 70);
    g.beginPath(); g.moveTo(32, 12); g.lineTo(48, 34); g.lineTo(32, 56); g.lineTo(16, 34); g.closePath(); g.fillStyle = '#ffd25a'; g.fill(); g.lineWidth = 3; g.strokeStyle = '#5a3a10'; g.stroke();
    g.beginPath(); g.moveTo(32, 22); g.lineTo(40, 34); g.lineTo(32, 46); g.lineTo(24, 34); g.closePath(); g.fillStyle = '#fff4c8'; g.fill(); g.beginPath(); g.moveTo(32, 56); g.lineTo(32, 74); g.strokeStyle = 'rgba(255,215,110,.8)'; g.lineWidth = 2; g.stroke();
    scene.textures.addCanvas('sg_mark', c); return 'sg_mark'; },
  beam: function (scene) { if (scene.textures.exists('sg_beam')) return 'sg_beam'; var c = document.createElement('canvas'); c.width = 64; c.height = 256; var g = c.getContext('2d');
    for (var y = 0; y < 256; y++) { var a = Math.pow(y / 256, 1.6) * 0.55, gr = g.createLinearGradient(0, 0, 64, 0); gr.addColorStop(0, 'rgba(255,210,90,0)'); gr.addColorStop(0.5, 'rgba(255,225,130,' + a + ')'); gr.addColorStop(1, 'rgba(255,210,90,0)'); g.fillStyle = gr; g.fillRect(0, y, 64, 1); }
    scene.textures.addCanvas('sg_beam', c); return 'sg_beam'; },
  /* a building's picture has arrived in the world: remember it */
  /* which building a picture is: the building whose footprint its foot stands in (a building's picture can be any of several paintings) */
  at: function (scene, x, y) { var L = (scene.wd && scene.wd.buildings) || scene.buildings || []; for (var i = 0; i < L.length; i++) { var b = L[i], x0 = b.worldX - TILE, x1 = b.worldX + (b.w + 1) * TILE, y0 = b.worldY, y1 = b.worldY + (b.h + 2) * TILE; if (x >= x0 && x <= x1 && y >= y0 && y <= y1) return b.type; } return null; },
  seen: function (scene, im, sp) { var t = ZSG.at(scene, im.x, im.y) || ZSG.type(sp.zid || ''); if (!t) return; (scene._sg176 || (scene._sg176 = [])).push({ im: im, sp: sp, t: t, fx: null }); },
  /* the building's own picture as a canvas: from its sprite record, or cut from the chunk's atlas frame (worker-painted chunks) */
  pic: function (im, sp) { var c = sp && sp.canvas; if (c && c.getContext && c.width > 1) return c; var f = im.frame, src = f && f.source && f.source.image; if (!src) return null;
    var cv = document.createElement('canvas'); cv.width = f.cutWidth; cv.height = f.cutHeight; cv.getContext('2d', { willReadFrequently: true }).drawImage(src, f.cutX, f.cutY, f.cutWidth, f.cutHeight, 0, 0, f.cutWidth, f.cutHeight); return cv; },
  light: function (scene, B) { var im = B.im, sp = B.sp, res = sp.res || 1, pc = ZSG.pic(im, sp); if (!pc) return; B.cv = pc; var M = ZSG.make(scene, im, pc, res), d = im.depth, x = im.x, y = im.y, h = pc.height / res, X = {};
    X.halo = scene.add.image(x, y + M.P / res, M.halo).setOrigin(0.5, 1).setScale(1 / res).setDepth(d - 0.02).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0.8);
    X.wash = scene.add.image(x, y, M.wash).setOrigin(0.5, 1).setScale(1 / res).setDepth(d + 1e-7).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0.12);
    if (ZSG.look === 'B') { X.mark = scene.add.image(x, y - h - 18, ZSG.mark(scene)).setOrigin(0.5, 1).setScale(0.62).setDepth(d + 0.03); X.motes = [];
      for (var i = 0; i < 12; i++) X.motes.push({ im: scene.add.image(x, y, ZSG.dot(scene)).setDepth(d + 2e-7).setBlendMode(Phaser.BlendModes.ADD).setScale(0.5 + (i % 3) * 0.2), ph: i / 12, dx: ((i * 37) % 100) / 100 - 0.5 }); }
    if (ZSG.look === 'C') X.beam = scene.add.image(x, y - h * 0.62, ZSG.beam(scene)).setOrigin(0.5, 1).setDepth(d + 2e-7).setBlendMode(Phaser.BlendModes.ADD).setDisplaySize(Math.max(70, pc.width / res * 0.5), 420).setAlpha(0.6);
    B.fx = X; B.w = pc.width / res; B.h = h; },      /* round 178 (Kris: "still have times when you are turning different colors" — pale green-white at the potion tower): the wash and the motes sat 0.01 of depth in front of the building — 1000 px of the street — so a hero standing at its door was drawn under them; now they sit just on the building */
  dark: function (B) { var X = B.fx; if (!X) return; ['halo', 'wash', 'mark', 'beam'].forEach(function (k) { if (X[k]) X[k].destroy(); }); (X.motes || []).forEach(function (m) { m.im.destroy(); }); B.fx = null; if (B.note) { B.note.remove(); B.note = null; } },
  note: function (B) { if (B.note) return B.note; var host = document.getElementById('world-labels') || document.body, N = ZSG.NOTES[B.t] || [B.t, ''], el = document.createElement('div');
    el.className = 'zsg-note'; el.innerHTML = '<b>✦ ' + N[0] + '</b>' + (N[1] ? '<i>' + N[1] + '</i>' : ''); host.appendChild(el); B.note = el; return el; },
  css: function () { if (ZSG._css || typeof document === 'undefined') return; ZSG._css = 1; var s = document.createElement('style');
    s.textContent = '.zsg-note{position:absolute;transform:translate(-50%,-100%);max-width:250px;padding:6px 11px 7px;border-radius:7px;background:linear-gradient(180deg,rgba(52,36,14,.92),rgba(34,22,8,.92));border:1px solid rgba(255,210,90,.75);box-shadow:0 0 14px rgba(255,200,80,.35),0 2px 6px rgba(0,0,0,.6);color:#ffeab0;font-size:12.5px;line-height:1.3;text-align:center;pointer-events:none;opacity:0;transition:opacity .25s linear;white-space:normal}'
      + '.zsg-note b{display:block;color:#ffd25a;font-size:13px;letter-spacing:.03em;margin-bottom:2px}.zsg-note i{font-style:italic;color:#f4e2b8}.zsg-note.on{opacity:1}';
    document.head.appendChild(s); },
  /* NPCs with something that matters to say (Kris: "a light yellow halo around them, as well as the yellow question mark above"): a soft gold
     pool and rim round the figure, and a bobbing gold "?" over the head. In the prototype: Master Oswin until his first words. */
  npcs: function (scene) { var L = [], ps = scene.playerState; try { var O = typeof ZWALK !== 'undefined' && ZWALK._ow; if (O && O.ws === scene && O.im && O.im.active && (ZSG._forced || (ps && !ps.oswin))) L.push({ im: O.im, key: 'oswin' }); } catch (e) {}
    try { if (ZSG._forced && ZSG._forced.indexOf('npc') >= 0 && scene._folk && scene.player) { var best = null, bd = 1e9; scene._folk.forEach(function (f) { if (!f.im || !f.im.active) return; var d = Math.hypot(f.im.x - scene.player.x, f.im.y - scene.player.y); if (d < bd) { bd = d; best = f; } }); if (best && bd < TILE * 14) L.push({ im: best.im, key: 'folk' }); } } catch (e) {}      /* for the Lab's film: the villager nearest you */ return L; },
  npcTick: function (scene, t, br) { var L = ZSG.npcs(scene), S = scene._sgN || (scene._sgN = {}); Object.keys(S).forEach(function (k) { if (!L.some(function (n) { return n.key === k; })) { S[k].halo.destroy(); S[k].q.destroy(); delete S[k]; } });
    L.forEach(function (n) { var X = S[n.key], im = n.im, h = im.displayHeight || 48;
      if (!X) { X = S[n.key] = { halo: scene.add.image(im.x, im.y, ZSG.dot(scene)).setBlendMode(Phaser.BlendModes.ADD).setTint(0xffe08a), q: scene.add.text(im.x, im.y, '!', { fontFamily: 'Georgia,serif', fontSize: '30px', fontStyle: 'bold', color: '#ffd84a', stroke: '#3a2400', strokeThickness: 5 }).setOrigin(0.5, 1) }; }
      X.halo.setPosition(im.x, im.y - h * 0.45).setDisplaySize(h * 1.25, h * 1.5).setDepth(im.depth - 0.01).setAlpha(0.45 + 0.3 * br);
      X.q.setPosition(im.x, im.y - h * (im.originY || 1) - 6 - Math.sin(t * 2.4) * 4).setDepth(im.depth + 0.05).setScale(0.95 + 0.08 * br); }); },
  tick: function (scene) { if (!ZSG.on) return; try { ZSG.npcTick(scene, (scene.time && scene.time.now || 0) / 1000, 0.5 + 0.5 * Math.sin((scene.time && scene.time.now || 0) / 1000 * Math.PI * 2 / ZSG.PULSE)); } catch (e) {} if (!scene._sg176) return; ZSG.css(); var ps = scene.playerState, W = ZSG.want(ps), t = (scene.time && scene.time.now || 0) / 1000,
      cam = scene.cameras.main, vw = cam.worldView, pl = scene.player, ptr = scene.input && scene.input.activePointer, br = 0.5 + 0.5 * Math.sin(t * Math.PI * 2 / ZSG.PULSE);
    scene._sg176.forEach(function (B) { var on = W.indexOf(B.t) >= 0 && B.im && B.im.active; if (!on) { ZSG.dark(B); return; } if (!B.fx) ZSG.light(scene, B); var X = B.fx;
      X.halo.setAlpha(0.55 + 0.4 * br); X.wash.setAlpha(0.06 + 0.12 * br);
      if (X.mark) X.mark.y = B.im.y - B.h - 14 - Math.sin(t * 2.1) * 5;
      if (X.beam) X.beam.setAlpha(0.35 + 0.3 * br);
      (X.motes || []).forEach(function (m) { var u = (t / 3.2 + m.ph) % 1; m.im.x = B.im.x + m.dx * B.w * 0.7 + Math.sin(t * 1.3 + m.ph * 9) * 6; m.im.y = B.im.y - B.h * (0.55 + u * 0.75); m.im.setAlpha(Math.sin(u * Math.PI) * 0.9); });
      var hov = ptr && Math.abs(ptr.worldX - B.im.x) < B.w * 0.45 && ptr.worldY < B.im.y && ptr.worldY > B.im.y - B.h, near = pl && Math.hypot(pl.x - B.im.x, pl.y - B.im.y) < TILE * ZSG.NEAR,
        el = ZSG.note(B), px = (cam.x || 0) + (B.im.x - vw.x) / vw.width * cam.width, py = (cam.y || 0) + (B.im.y - B.h - (X.mark ? 52 : 14) - vw.y) / vw.height * cam.height;
      py = Math.max(py, (cam.y || 0) + 96); el.style.left = px + 'px'; el.style.top = py + 'px';      /* kept below the area's name banner */ el.classList.toggle('on', !!(hov || near || ZSG._always)); });
  }
};
ZSG.init();
(function () { if (typeof ZMOVE === 'undefined') return; var on0 = ZMOVE.on; ZMOVE.on = function (scene, im, sp) { var r = on0.apply(this, arguments);
  try { if (ZSG.on && scene && scene.sys && scene.sys.settings.key === 'World' && sp && sp.canvas && /^(vb_|vh_)/.test(sp.zid || '')) ZSG.seen(scene, im, sp); } catch (e) {} return r; }; })();
(function () { if (typeof WorldScene === 'undefined') return; var P = WorldScene.prototype, t0 = P._runicTick; if (!t0) return;
  P._runicTick = function (dt) { var r = t0.apply(this, arguments); try { ZSG.tick(this); } catch (e) { if (!ZSG._w) { ZSG._w = 1; console.warn('sglow', e); } } return r; }; })();
