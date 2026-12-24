// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZI-quests1223.js — Dec 23 (Kris: "I don't see an option for making current most of the quests. All quests that should be an option
// ║ should have the button for selecting as the current quest").
// ║ The journal (Map & Quests — the same panel Q opens on a computer and ☰ on a phone) gave "☆ Make current" only to the Saga's step in hand
// ║ and to the side quests that knew where they were. Now:
// ║  · every Saga step still ahead (not only the one in hand) that has a place gets it;
// ║  · the five "Ready in the village" rows get it — Elder Runa at the Runestone, the shop (then the armory once you hold the iron sword),
// ║    Pia, the library, and the guild — and the yellow arrow points there.
// ║  ?quests1223=0 turns it off.
// ═══════════════════════════════════════════════════════════════════════
var ZQ1223 = { on: !/[?&]quests1223=0/.test(location.search || ''),
  btn: function (id, tr) { var on = tr === id; return '<button class="zj-trk' + (on ? ' on' : '') + '" data-trk="' + id + '" title="' + (on ? 'Your current quest — click to let it go' : 'Make it your current quest — the yellow arrow points to it, and it is starred on the map') + '">' + (on ? '★ Current quest' : '☆ Make current') + '</button>'; },
  door: function (ws, type, label) { var b = (ws.buildings || []).find(function (b) { return b.type === type; }); if (!b) return null; return { x: b.worldX + b.w * TILE / 2, y: b.worldY + (b.h + 1) * TILE, t: label }; },
  /* where a village row points */
  village: function (ws, k) { var ps = ws.playerState;
    if (k === 'b:runa') { var R = typeof ZB175 !== 'undefined' && ZB175.runa ? ZB175.runa(ws) : null; return R ? { x: R.x, y: R.y, t: 'Elder Runa, by the Runestone' } : null; }
    if (k === 'b:sword') { var has = typeof ZF170 !== 'undefined' && (ZF170.st(ps).sw || ZF170.has(ps, 'iron_sword')); return has ? ZQ1223.door(ws, 'armory', 'Brask at the armory') : ZQ1223.door(ws, 'shop', 'The iron sword at the village shop'); }
    if (k === 'b:twin') return ZQ1223.door(ws, 'library', 'Your twin at the library');
    if (k === 'b:back') return ZQ1223.door(ws, 'guild', 'Master Oswin at his guild');
    return null; },
  runaDue: function (ps) { try { var S = ZF170.st(ps); return !!(S.b && S.runaDue); } catch (e) { return false; } },
  ROW: { b_runa: 'b:runa', b_sword: 'b:sword', b_twin: 'b:twin', b_back: 'b:back' }
};
(function () { if (!ZQ1223.on || typeof ZJOUR === 'undefined') return;
  /* the village rows: an id each */
  if (typeof ZB175 !== 'undefined' && ZB175.rows) { var r0 = ZB175.rows; ZB175.rows = function (ws) { var L = r0.apply(this, arguments); try { L.forEach(function (q) { if (!q.trk && ZQ1223.ROW[q.id]) q.trk = ZQ1223.ROW[q.id]; }); } catch (e) {} return L; }; }
  var st0 = ZJOUR.sideT; ZJOUR.sideT = function (ws) { ws = ws || ZJOUR.ws(); var ps = ws && ws.playerState, k = ps && ps.tracked;
    if (k && /^b:/.test(k)) { var done = false; try { var R = typeof ZB175 !== 'undefined' ? ZB175.ready(ps) : {}; done = { 'b:runa': R.runa, 'b:sword': R.arm, 'b:twin': R.twin }[k]; if (k === 'b:back' && typeof ZF170 !== 'undefined' && ZF170.st(ps).out) done = true; } catch (e) {}
      var T = done ? null : ZQ1223.village(ws, k); if (T) return T; ps.tracked = null; }
    /* the map list's own village rows (round 175g: "Ready in the village" = b_next, Elder Runa = b_runa) — they were not known here, so
       choosing one was undone at once and the star stayed on the old quest (Kris, Dec 23: "I chose a new quest, but the star didnt change") */
    if (k === 'b_next' && typeof ZB175 !== 'undefined') { var ok = false; try { ok = ZB175.isB(ps) && !ZF170.st(ps).out; } catch (e) {} var Tn = ok && ZB175.target ? ZB175.target(ws) : null; if (Tn) return Tn; ps.tracked = null; }
    else if (k === 'b_runa' && typeof ZB175 !== 'undefined') { var Rr = (ps.walk === 'runa' || ps.walk === 'stone' || ZQ1223.runaDue(ps)) ? ZB175.runa(ws) : null; if (Rr) return { x: Rr.x, y: Rr.y, t: 'Elder Runa, by the Runestone' }; ps.tracked = null; }
    return st0.apply(this, arguments); };
  /* a pick redraws the map's quest list at once */
  if (typeof ZCURQ !== 'undefined' && ZCURQ.set) { var cs0 = ZCURQ.set; ZCURQ.set = function (ws) { var r = cs0.apply(this, arguments); try { var side = document.getElementById('wmap-side'); if (side) side._qh = ''; if (typeof _wmRenderSide === 'function') _wmRenderSide(ws); } catch (e) {} return r; }; }
  /* the Saga: a button on every step still ahead that has a place */
  var h0 = ZJOUR.html; ZJOUR.html = function (ws) { var h = String(h0.apply(this, arguments)); try { var ps = ws.playerState, tr = ps.tracked, L = ZJOUR.steps(ws).filter(function (s) { return s.state !== 'later'; }), at = 0;
      L.forEach(function (s) { var i = h.indexOf('<div class="zj-s zj-', at); if (i < 0) return; var j = h.indexOf('</div>', i); if (j < 0) return; at = j;
        var row = h.slice(i, j), sid = s.S ? s.S.id : null; if (s.done || s.state === 'done' || !sid || /zj-trk/.test(row)) return;
        var b = ZQ1223.btn(sid, tr); h = h.slice(0, j) + b + h.slice(j); at = j + b.length; }); } catch (e) {} return h; };
})();
