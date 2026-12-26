// ═══════════════════════════════════════════════════════════════════════
// ║ Deep play-test run 4 (Dec 25), redone on main because its patch never reached Kris's Downloads (doc 161).
// ║  R-231  A harbor whose castle isle is now a fjord read "Harbor → … (castle)" and "a castle isle: its skill".
// ║         Now: "Harbor → Mistfall Fjord" and "a fjord: its mine and its Bergmaster".
// ║  R-232  With Display → "Controls shown for" set by hand (Touch / Keyboard / Controller), the dialogue's
// ║         Next / Close hint follows it, even with no pad plugged in.
// ║  Switch: ?pt1225=0
// ═══════════════════════════════════════════════════════════════════════
var ZPT1225 = { on: !/[?&]pt1225=0/.test((typeof location !== 'undefined' && location.search) || ''),
  fjordOf: function (castle) { try { if (!castle || typeof ZMINE === 'undefined' || !ZMINE.R) return null; var L = ZMINE.LIVE || [];
      for (var q in ZMINE.R) { var r = ZMINE.R[q]; if (r && r.castle === castle && L.indexOf(+q) >= 0) return r.fjord; } } catch (e) {} return null; },
  key: function () { try { if (typeof ZIN !== 'undefined' && ZIN.on) { var m = ZIN.mode();
        if (m === 'touch') return 'Tap'; if (m === 'kb') return 'Space';
        if (m === 'pad') { var b = typeof ZPAD !== 'undefined' && ZPAD.padFor && ZPAD.KEYTXT ? ZPAD.padFor(ZPAD.KEYTXT.Space) : null; return b || 'A'; } } } catch (e) {} return null; } };
(function () { if (!ZPT1225.on) return;
  if (typeof _siteLabel === 'function') { var l0 = _siteLabel; _siteLabel = function (s) { if (s && s.type === 'harbor') { var f = ZPT1225.fjordOf(s.castle); if (f) return 'Harbor → ' + f; } return l0.apply(this, arguments); }; }
  if (typeof ZS147 !== 'undefined' && ZS147.WORD && ZS147.WORD.unique) { var u0 = ZS147.WORD.unique; ZS147.WORD.unique = function (s) { if (s && !s.mage && ZPT1225.fjordOf(s.castle)) return 'a fjord: its mine and its Bergmaster'; return u0.apply(this, arguments); }; }
  if (typeof ZDLG_KEY === 'function') { var k0 = ZDLG_KEY; ZDLG_KEY = function () { return ZPT1225.key() || k0(); }; }
})();
