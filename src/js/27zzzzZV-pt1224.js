// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZV-pt1224.js — fixes from the Dec 24 deep play-test (the fresh-eyes visual pass), on the branch playtest/2026-12-24.
// ║ F21: the mount and familiar panel at the top right sat under the "?" help button (every mounted shot read "H…" for "Horse"):
// ║      on desktop it now starts below the button. (On touch screens the button sits at the top center, so nothing moves there.)
// ═══════════════════════════════════════════════════════════════════════
(function () { try { var st = document.createElement('style'); st.id = 'zpt1224';
  st.textContent = 'body:not(.ztouch-on) #comp-panel{top:56px}';
  (document.head || document.documentElement).appendChild(st); } catch (e) {} })();
