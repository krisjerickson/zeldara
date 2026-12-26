#!/usr/bin/env node
// Unit checks for the Dec 24 play-test fixes (deep play-test run 3): the dialogue hint, the boss bar's kind tag, the drill card. No browser needed.
const fs = require('fs'), vm = require('vm'), path = require('path'), J = (f) => fs.readFileSync(path.join(__dirname, '..', 'src', 'js', f), 'utf8');
let ok = 0, bad = 0; const check = (n, c, i) => { if (c) { ok++; console.log('  ✓ ' + n); } else { bad++; console.log('  ✗ ' + n + '  ' + (i || '')); } };
// the dialogue hint
const dk = /function ZDLG_KEY\(\)\{[\s\S]*?return 'Space'; \}/.exec(J('07zdlg-dialogue.js'))[0];
const run = (g) => { const c = Object.assign({ document: { body: { classList: { contains: () => false } } } }, g); vm.createContext(c); vm.runInContext(dk + ';r=ZDLG_KEY()', c); return c.r; };
check('keyboard: Space', run({}) === 'Space');
check('phone: Tap', run({ ZTOUCH: { want: () => true } }) === 'Tap');
check('controller: the pad\'s button', run({ ZPAD: { active: () => true, words: () => 'Ⓐ' }, ZTOUCH: { want: () => true } }) === 'Ⓐ');
check('no "Space" left hard-coded in the hint', !/<span>Space<\/span>/.test(J('07zdlg-dialogue.js')));
// the boss bar's kind tag
const kt = /kindTag:function\(scene,key\)\{[\s\S]*?return 'Guardian'; \}/.exec(J('09b-boss-phases.js'))[0];
const c2 = {}; vm.createContext(c2); vm.runInContext('var B={' + kt + '}', c2);
const T = (s, k) => vm.runInContext('B.kindTag(' + JSON.stringify(s) + ',' + JSON.stringify(k) + ')', c2);
check('a castle warden is "Castle warden"', T({}, 'cw_thornwood') === 'Castle warden');
check('a side tower\'s guardian is "Side guardian"', T({ _site: { boss: false } }, 'quillmoth') === 'Side guardian');
check('an island\'s guardian is "Island guardian"', T({ _isIsland: true, _site: {} }, 'x') === 'Island guardian');
check('a realm boss site keeps "Guardian"', T({ _site: { boss: true } }, 'x') === 'Guardian');
// the shop row and the drill card
check('the Empty Cup row says No gold when you cannot pay', /can \? 'Buy' : 'No gold'/.test(J('27zzzzZL-shops1223.js')));
check('the drill card closes when you leave the armory', /once\('shutdown', ZARM\.uncard\)/.test(J('27zzzzZN-armory1223.js')) && /else ZARM\.uncard\(\)/.test(J('27zzzzZN-armory1223.js')));
console.log(ok + ' passed, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
