#!/usr/bin/env node
// Unit checks for src/js/27zzzzZF-pt1223.js (the site-door black screen and the Green's big rune light), with stubs — no browser needed.
const fs = require('fs'), vm = require('vm'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'js', '27zzzzZF-pt1223.js'), 'utf8');
let ok = 0, bad = 0; const check = (n, c, i) => { if (c) { ok++; console.log('  ✓ ' + n); } else { bad++; console.log('  ✗ ' + n + '  ' + (i || '')); } };
function Systems(st) { this.settings = { status: st, active: st === 5, visible: st !== 7 }; }
Systems.prototype.resume = function () { if (!this.settings.active) { this.settings.status = 5; this.settings.active = true; } return this; };      // Phaser 4.2.1's own
const ctx = { location: { search: '' }, setInterval: () => 0, console };
ctx.window = ctx; ctx.Phaser = { Scenes: { Systems, RUNNING: 5, SLEEPING: 7 } };
ctx.game = { scene: { _queue: [], getScene: () => null, isActive: () => false } };
ctx._PAUSE = { active: true, scenes: ['World', 'Dungeon'] }; let resumed = null;
vm.createContext(ctx);
vm.runInContext('function _resumeAll(){ resumedList(_PAUSE.scenes.slice()); }', ctx); ctx.resumedList = (l) => { resumed = l; };
const mounted = { react: [] }, L1 = { react: true, rune: true, r: 245, a: 0.35 }, L2 = { react: true, rune: true, r: 56, a: 0.35 };
const mk = (L) => ({ _base: L, a: null, s: null, setAlpha(v) { this.a = v; return this; }, setScale(v) { this.s = v; return this; } });
const big = mk(L1), small = mk(L2); mounted.react.push(big, small);
ctx.WorldScene = function () {}; ctx.WorldScene.prototype = { _wrMount() { return mounted; }, _updateChunks() { big.setAlpha(1).setScale(5); small.setAlpha(0.9).setScale(1.2); } };
vm.runInContext(src, ctx);
// 1. a resume never wakes a sleeping scene; a paused one still resumes
const sl = new Systems(7); sl.resume(); check('a sleeping scene stays asleep on resume()', sl.settings.status === 7 && sl.settings.visible === false);
const pa = new Systems(6); pa.settings.active = false; pa.resume(); check('a paused scene still resumes', pa.settings.status === 5);
// 2. _resumeAll leaves out a scene with a sleep waiting in the queue
ctx.game.scene._queue = [{ op: 'sleep', keyA: 'World' }, { op: 'resume', keyA: 'Dungeon' }];
vm.runInContext('_resumeAll()', ctx); check('_resumeAll skips the World when its sleep is queued', JSON.stringify(resumed) === '["Dungeon"]', JSON.stringify(resumed));
// 3. big rune lights: steady and not cut out of the night; small ones unchanged
const ws = new ctx.WorldScene(); ws._wr = { chunks: new Map([['0_0', mounted]]) }; ws._wrMount({});
check('a big rune light no longer cuts the night', L1.noCut === true && !L2.noCut);
ws._updateChunks(); check('a big rune light keeps its own strength', Math.abs(big.a - 0.35 * 0.8) < 1e-9 && Math.abs(big.s - 245 / 64) < 1e-9, big.a + ' ' + big.s);
check('small rune lights still brighten near the hero', small.a === 0.9 && small.s === 1.2);
console.log(ok + ' passed, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
