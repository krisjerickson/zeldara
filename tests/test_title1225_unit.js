#!/usr/bin/env node
// Unit checks for src/js/27zzzzZZ-title1225.js: which rows of the title painting show at each screen shape (R-207). No browser needed.
const fs = require('fs'), vm = require('vm'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'js', '27zzzzZZ-title1225.js'), 'utf8');
let ok = 0, bad = 0; const check = (n, c, i) => { if (c) { ok++; console.log('  ✓ ' + n); } else { bad++; console.log('  ✗ ' + n + '  ' + (i || '')); } };
const ctx = { location: { search: '' }, window: {} }; vm.createContext(ctx); vm.runInContext(src + ';this.Z=ZT207', ctx); const Z = ctx.Z;
const rows = (W, H) => { const F = Z.frame(W, H), s = Math.max(W / 1536, H / 1024); if (W / H <= 1.5) return { F, a: 0, b: 1024 }; const shown = 1536 * H / W / F.ky; return { F, a: F.top, b: F.top + shown }; };
let r = rows(1920, 1080); check('16:9: the volcano (row 0) to below the fox (row 892) show', r.a <= 0.001 && r.b >= 899.9, JSON.stringify(r));
check('16:9: squeezed 4 % at most', r.F.ky >= 0.96 - 1e-9, r.F.ky);
r = rows(1280, 800); check('16:10 (Steam Deck): no squeeze, top kept, fox whole', r.F.ky === 1 && r.a === 0 && r.b >= 900, JSON.stringify(r));
r = rows(844, 390); check('a phone held sideways (2.16:1): the fox and hare whole (bottom at 900)', Math.abs(r.b - 900) < 0.01 && r.F.ky >= 0.96 - 1e-9, JSON.stringify(r));
r = rows(2560, 1080); check('21:9: bottom stays at 900, the cut moves to the top', Math.abs(r.b - 900) < 0.01 && r.a > 0, JSON.stringify(r));
r = rows(1024, 768); check('4:3: unchanged', r.F.ky === 1 && r.F.top === 0);
console.log(ok + ' passed, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
