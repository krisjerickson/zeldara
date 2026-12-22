// ── Round 178 · Your home is one room again (Kris: "the hall from your home still shows up, and then if you enter, you get stuck. Needs to be
//    fixed and the old hall from your home fully removed from the game and not showing up").
//    The second room (round 145's "Your Hall": trophy wall, artifact tables) was replaced by the Relic Hall in the village, but the doorway on
//    the cottage's right wall ("[Tab] Through to the hall") was still there, and the hall had no way out of its own.
//      · ZHOME2.NOHALL (27zg-home145): no doorway picture, no "[Tab] Through to the hall";
//      · nothing can send you into the old hall any more (ZHOME2.go), and a scene that still starts as the old hall (an older save, a test
//        hook) opens your cottage instead;
//      · your trophies and relics are untouched — they are shown in the Relic Hall (ps.trophies, ps.homeTables stay in the save).
var ZHOME178 = { on: true };
(function () {
  if (typeof ZHOME2 === 'undefined') return;
  var ob = ZHOME2.objects;
  ZHOME2.objects = function (sc) { var L = ob.apply(this, arguments); if (!ZHOME178.on || !ZHOME2.NOHALL) return L; return (L || []).filter(function (o) { return o.go !== 'hall'; }); };
  var g0 = ZHOME2.go;
  ZHOME2.go = function (sc, to) { if (ZHOME178.on && ZHOME2.NOHALL && to === 'house_hall') return; return g0.apply(this, arguments); };
  if (typeof BuildingScene === 'undefined') return;
  var B = BuildingScene.prototype, i0 = B.init;
  B.init = function (data) {
    try { if (ZHOME178.on && ZHOME2.NOHALL && data && data.building && data.building.type === 'house_hall' && !data.building._relic) { var home = data.building._home;
        data = Object.assign({}, data, { building: home ? Object.assign({}, home, { _arrive: null }) : Object.assign({}, data.building, { type: 'house', _home: null }) }); } } catch (e) {}
    return i0 ? i0.call(this, data) : undefined; };
})();
