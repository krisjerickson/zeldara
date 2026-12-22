// ── Round 178 · Sites lit by their own lights, not by you (Kris: "Adventure sites also need more indoor light sources, as you, being a light
//    source yourself, are often the primary source of light, and it looks weird walking around and the shadows reacting to you so much").
//    Three causes, three changes (Phaser 4 lighting, 27zzw-fx156 and 27zzy-light157):
//      · More fixed lights: a wall torch every 5 tiles of wall (was 8), up to 26 a floor (was 14); up to 9 wisps where a stretch of floor is far
//        from every light (was 5).
//      · Your own light is a lantern, not the room's sun: radius 260 (was 320), strength 0.7 (was 1.0).
//      · The room's brightness no longer follows you: the auto-exposure settles in the first few seconds on a floor, then holds (it re-read the
//        screen every 3 s, so walking into the dark made the whole room — and every shadow — shift with you).
//    Switch: ZLT178.on (?light178=0 for the old way).
var ZLT178 = { on: (function () { try { return !/[?&]light178=0/.test(location.search); } catch (e) { return true; } })(), SETTLE: 4 };
(function () { if (!ZLT178.on) return;
  if (typeof ZFX156 !== 'undefined') { ZFX156.SCONCE_EVERY = 5; ZFX156.SCONCE_MAX = 26; ZFX156.WISPS = 9; if (ZFX156.HERO) { ZFX156.HERO.r = 260; ZFX156.HERO.i = 0.7; } }
  if (typeof ZQF157 !== 'undefined' && ZQF157.EXPO && typeof DungeonScene !== 'undefined') {
    ZQF157.EXPO.ease = 2.5;
    var ex0 = ZQF157.expose; ZQF157.expose = function (sc) { var X = sc && sc._qfx; if (sc && sc.sys && sc.sys.settings.key === 'Dungeon' && X && X.n >= ZLT178.SETTLE) { X.next = Infinity; return; } return ex0.apply(this, arguments); };
  }
})();
