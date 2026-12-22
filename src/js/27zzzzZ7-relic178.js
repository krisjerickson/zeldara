// ── Round 178 · The Relic Hall, a building of its own beside your home (Kris: "i also do not see the relic hall. this should be a separate
//    building next to your home … this should be almost the same as the room that used to be attached to your home … but instead it
//    need to be a separate building next to your home. let's make this if we never did").
//    It had been planned (round 165: its lot kept free beside your house from the start) but only stood from the village's second stage,
//    and only as a picture — there was no door. Now:
//      · it stands from the first day (07l: stage 1), its painted front (vb_relic_hall) beside your house, its name over the door;
//      · [Tab] at its door goes in: the old second room of your home, as it was — your Alpha trophies on the back wall ([Tab] there to
//        choose which hang; the rest wait in the hall's chest), the three broad tables where you lay the relics you keep, the hearth —
//        and walking out at the bottom brings you back to its door in the village;
//      · your home stays one room (round 178's first fix); the trophies and relics you had already placed are where you left them
//        (ps.homeWall, ps.homeTables).
//    Switch: ZREL178.on.
var ZREL178 = { on: true,
  prop: function (wd) { return ((wd && wd.props) || []).find(function (p) { return p.o && p.o.lm === 'relic'; }); },
  /* the hall as a building the village knows: its door at the bottom middle of its lot */
  add: function (ws) { if (!ZREL178.on || !ws || !ws.wd || ws.wd.islKey) return; var B = ws.buildings || (ws.buildings = []); if (B.some(function (b) { return b._relic; })) return;
    var p = ZREL178.prop(ws.wd); if (!p) return;
    var b = { type: 'house_hall', _relic: true, name: 'Relic Hall', worldX: p.x * TILE, worldY: p.y * TILE, w: p.w, h: p.h, x: p.x, y: p.y };
    B.push(b); if (ws.wd.buildings && ws.wd.buildings !== B && ws.wd.buildings.indexOf(b) < 0) ws.wd.buildings.push(b); }
};
(function () {
  if (typeof INTERIOR_THEMES !== 'undefined' && INTERIOR_THEMES.house_hall) { INTERIOR_THEMES.house_hall.name = 'The Relic Hall'; INTERIOR_THEMES.house_hall.blurb = 'Zola and Zoldor\'s Relic Hall beside your home: your Alpha trophies on the wall, broad tables for the relics you keep.'; }
  if (typeof WorldScene !== 'undefined') { var W = WorldScene.prototype, u0 = W.update;
    W.update = function () { var r = u0.apply(this, arguments); try { if (ZREL178.on && !this._rel178 && this.wd && this.sys.settings.key === 'World') { this._rel178 = 1; ZREL178.add(this); } } catch (e) { console.warn('relic hall', e); } return r; }; }
  setTimeout(function () { if (typeof BuildingScene === 'undefined') return; var B = BuildingScene.prototype, ex = B._exitBuilding;
    /* out of the hall: back into the village at its door (not into your cottage, as the old second room did) */
    B._exitBuilding = function () { if (ZREL178.on && this.building && this.building._relic) { try { if (typeof ZHOME2 !== 'undefined') ZHOME2._twinUp = false; document.getElementById('hud').style.display = 'none'; } catch (e) {} this.scene.stop('Building'); this.scene.wake('World', { type: 'building' }); return; }
      return ex.apply(this, arguments); }; }, 0);
})();
