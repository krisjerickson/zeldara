#!/usr/bin/env node
// Zola build: src/ + assets/ -> index.html (one self-contained file, opens from file://).
//
//   node build.mjs            build index.html (JS minified with esbuild if it is installed:
//                             npm install — see package.json; otherwise unminified + a warning)
//   node build.mjs --dev      build unminified (readable JS in index.html / the Lab)
//   node build.mjs --check    build and verify every inline script parses
//
// Source layout
//   src/index.template.html   page shell with {{CSS}} {{BODY}} {{JS}} {{BODY_END}}
//   src/styles.css            all CSS
//   src/body.html, body-end.html   DOM (HUD, modals, panels)
//   src/js/NN-*.js            classic (non-module) scripts, concatenated in filename order.
//                             They share one global scope exactly as the old single file did.
//   assets/manifest.json      hero sprite arrays -> generated as src/js/01-sprite-data.js
import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const r = p => fs.readFileSync(path.join(ROOT, p), 'utf8');

// Minify (perf round): whitespace + syntax only, in SCRIPT mode — no identifier renaming at all, so
// top-level names, function/class names, stack traces and Function#toString (05c builds its worker
// from vnoise/_wpField source) are untouched. Full identifier renaming saves only ~2% more gzip.
const DEV = process.argv.includes('--dev');
let esbuild = null;
if (!DEV) {
  try { esbuild = await import('esbuild'); }
  catch (e) { console.warn('! esbuild not installed (npm install) — building unminified'); }
}
const minify = (code, label) => {
  if (!esbuild) return code;
  const t = Date.now();
  let out;
  try { out = esbuild.transformSync(code, { minifyWhitespace: true, minifySyntax: true, target: 'esnext', charset: 'utf8', legalComments: 'none' }).code; }
  catch (e) { console.warn('! esbuild failed (' + String(e.message).split('\n')[0] + ') — building unminified'); esbuild = null; return code; }
  console.log(`  minified ${label}: ${(code.length / 1024).toFixed(0)} KB → ${(out.length / 1024).toFixed(0)} KB (${Date.now() - t} ms)`);
  return out;
};

// 1. Generate sprite data from assets (base64-inlined so file:// keeps working)
const manifest = JSON.parse(r('assets/manifest.json'));
let sprite = '';
for (const b of manifest.blocks) {
  if (b.type === 'raw') { sprite += b.text + '\n'; continue; }
  sprite += `const ${b.name}=[\n`;
  for (const f of b.files) {
    const data = fs.readFileSync(path.join(ROOT, 'assets', f.file)).toString('base64');
    sprite += `  "data:${f.mime};base64,${data}",\n`;
  }
  sprite += '];\n';
}
fs.writeFileSync(path.join(ROOT, 'src/js/01-sprite-data.js'),
  sprite);

// 2. Concatenate JS in filename order
const jsDir = path.join(ROOT, 'src/js');
const jsFiles = fs.readdirSync(jsDir).filter(f => f.endsWith('.js')).sort();
// painted-sprite atlases (assets/atlas/, made by tools/sprites/intake.py --atlas): the index goes into the page, the pages are files beside it
let atlasMeta = '{"pages":{},"chars":{},"frames":{}}'; try { atlasMeta = fs.readFileSync(path.join(ROOT, 'assets/atlas/index.json'), 'utf8').trim(); JSON.parse(atlasMeta); } catch (e) { atlasMeta = '{"pages":{},"chars":{},"frames":{}}'; }
let scnMeta = '{"pages":[],"items":{},"tex":{}}'; try { scnMeta = fs.readFileSync(path.join(ROOT, 'assets/scenery/index.json'), 'utf8'); } catch (e) {}   // painted scenery (round 30)
// round 72 (P2): a hash of everything that shapes the world — the game's code and the painted-art indexes, line endings evened out — so a
// baked world (assets/world/world.bin.gz, tests/bake_world.py) is only used by the build it was made for (05e-world-prebuilt.js)
const worldHash = (await import('node:crypto')).createHash('md5').update(jsFiles.map(f => fs.readFileSync(path.join(jsDir, f), 'utf8')).join('\n').replace(/\r\n/g, '\n') + atlasMeta.replace(/\r\n/g, '\n') + scnMeta.replace(/\r\n/g, '\n')).digest('hex').slice(0, 16);
// round 90b: say so loudly when the baked world no longer matches (new code or a repacked scenery index without `python3 tests/bake_world.py`) —
// the game then builds the world itself on every New Game (≈ 3.5 s; ≈ 12 s on a phone), and in Nov 2026 a stale file left the ground unpainted.
try { const wb = (await import('node:zlib')).gunzipSync(fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'assets/world/world.bin.gz'))); const hl = wb.readUInt32LE(0), fh = JSON.parse(wb.subarray(4, 4 + hl).toString('utf8')).hash;
  if (fh !== worldHash) console.log('!! assets/world/world.bin.gz is STALE (baked ' + fh + ', this build ' + worldHash + ') — run: python3 tests/bake_world.py'); else console.log('✓ baked world matches this build (' + worldHash + ')'); } catch (e) { console.log('! could not check the baked world: ' + e.message); }
let videoIdx = 'null'; try { const vd = path.join(ROOT, 'assets/video'), V = {}; for (const f of fs.readdirSync(vd)) { const m = /^(.+)\.(mp4|webm)$/.exec(f); if (m) V[m[1]] = f; } if (Object.keys(V).length) videoIdx = JSON.stringify(V); } catch (e) {}   // round 73: the cut-scene clips (tools/video, 07zvc)
let audioIdx = 'null'; try { audioIdx = JSON.stringify(JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/audio/index.json'), 'utf8'))); } catch (e) {}   // round 72: the made sound files (tools/audio/intake_audio.py) — in the page, so no request is made when there are none
let storyIdx = 'null'; try { const SI = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/story/index.json'), 'utf8')); for (const k of Object.keys(SI)) delete SI[k].src; storyIdx = JSON.stringify(SI); } catch (e) {}   // round 82: the story frames' sheets (tools/video/story_atlas.py)
const js = 'var ZATLAS_META=' + atlasMeta + ';\nvar ZSTORY_INDEX=' + storyIdx + ';\nvar ZAUDIO_INDEX=' + audioIdx + ';\nvar ZVIDEO_INDEX=' + videoIdx + ';\nvar ZSCN_META=' + scnMeta + ';\nvar ZWORLD_HASH=' + JSON.stringify(worldHash) + ';\n' + minify(jsFiles.map(f => fs.readFileSync(path.join(jsDir, f), 'utf8')).join(''), 'game JS');

// Engine switch (round 18): Phaser 3.60 is the default. `node build.mjs --engine=4` (or QOZ_ENGINE=4)
// makes Phaser 4 the default; any built page also accepts ?engine=3 or ?engine=4 in its address.
const ENGINES = { '3': 'https://cdnjs.cloudflare.com/ajax/libs/phaser/3.60.0/phaser.min.js', '4': 'https://cdn.jsdelivr.net/npm/phaser@4.2.1/dist/phaser.min.js' };
const ENGINE_ARG = (process.argv.find(a => a.startsWith('--engine=')) || '').split('=')[1] || process.env.QOZ_ENGINE || '4';      // round 155 (Kris ✓ the move): Phaser 4 is the default; ?engine=3 (or --engine=3) still gives Phaser 3.60 for a while
if (!ENGINES[ENGINE_ARG]) throw new Error('Unknown engine "' + ENGINE_ARG + '" (use 3 or 4)');
const engineLoader = def => `<script>(function(){var m=/[?&]engine=([34])(?![0-9])/.exec(location.search),v=m?m[1]:(window.QOZ_ENGINE||'${def}');window.QOZ_ENGINE=v;document.write('<script src="'+(v==='4'?'${ENGINES['4']}':'${ENGINES['3']}')+'"><\\/script>');})();</script>`;
const engineStatic = def => `<script src="${ENGINES[def]}"></script>`;   // artifact pages: no document.write
const withEngine = (html, def, fixed) => html.replace('{{ENGINE}}', () => fixed ? engineStatic(def) : engineLoader(def));   // html still holds the {{ENGINE}} marker

// 3. Fill the template (function replacers so `$` in code is never special)
const outRaw = r('src/index.template.html')
  .replace('{{CSS}}', () => r('src/styles.css'))
  .replace('{{BODY}}', () => r('src/body.html'))
  .replace('{{JS}}', () => js)
  .replace('{{BODY_END}}', () => r('src/body-end.html'));
const out = withEngine(outRaw, ENGINE_ARG, false);

if (/<\/script>/i.test(js)) {
  // A literal </script> inside JS would end the inline block early.
  const bad = js.split('\n').findIndex(l => /<\/script>/i.test(l));
  throw new Error('Literal </script> in JS at combined line ' + (bad + 1) + ' — escape it as <\\/script>');
}

if (process.argv.includes('--check')) {
  const re = /<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/g;
  let m, n = 0;
  while ((m = re.exec(out))) { new Function(m[1]); n++; }
  console.log(`✓ ${n} inline script(s) parse`);
}

fs.writeFileSync(path.join(ROOT, 'index.html'), out);
// Artifact variant of the game (published to claude.ai): head without <meta>, body, fixed engine tag
{ const oa = withEngine(outRaw, ENGINE_ARG, true), t = oa.match(/<title>[\s\S]*?<\/title>/)[0];
  fs.writeFileSync(path.join(ROOT, 'zola.artifact.html'), (t + oa.slice(oa.indexOf('</title>') + 8, oa.indexOf('</head>')).replace(/<meta[^>]*>\s*/g, '') + oa.slice(oa.indexOf('<body>') + 6, oa.lastIndexOf('</body>'))).replace('var ZAUDIO_INDEX=', 'var ZAUDIO_EXT="mp3";var ZAUDIO_INDEX=')); }   // round 73: the claude.ai copy has the .mp3 takes only (its file limit)
console.log(`✓ index.html  ${(out.length / 1024).toFixed(0)} KB  from ${jsFiles.length} JS files`);

// ── Design Lab (Phase 2): lab/src → lab/index.html (+ lab/lab.artifact.html for publishing)
// Reuses the game's hero sprites + hero API so the lab walks with the real hero.
if (fs.existsSync(path.join(ROOT, 'lab/src/lab.template.html'))) {
  // 03-data (items, monsters, spells) + 09b (boss phases) feed the Bosses / Mage Towers tabs;
  // the Lab has no monster engine, so 09b gets a stub MX to hang its helpers on.
  const sharedFiles = ['00-header.js', '00a-engine.js', '01-sprite-data.js', '02-hero-api.js', '03-data.js', '03b-elements.js']
    .concat(jsFiles.filter(f => /^07/.test(f))).concat(['21w-voices.js', '21x-npc-quests.js', '21x2-npc-quest-list.js']);      // round 113b: the villagers' voices and requests, for the Lab's preview
  const shared = sharedFiles.map(f => fs.readFileSync(path.join(jsDir, f), 'utf8')).join('')
    + '\nif(typeof MX==="undefined"){ var MX={KITS:(typeof MON_KIT_SRC!=="undefined"?MON_KIT_SRC:{})}; }'
    + '\nif(typeof MON_BY_ID==="undefined"){ var MON_BY_ID={}; (typeof MON_ROSTER!=="undefined"?MON_ROSTER:[]).forEach(function(R){ MON_BY_ID[R.id]=R; }); }\n'
    + fs.readFileSync(path.join(jsDir, '09b-boss-phases.js'), 'utf8');
  const labDir = path.join(ROOT, 'lab/src/js');
  const labFiles = fs.readdirSync(labDir).filter(f => f.endsWith('.js')).sort();
  // which sprite sheets have arrived (sprites/incoming/<request id>.png) — shown as "received" in the Sprite Library tab
  let incoming = []; try { incoming = fs.readdirSync(path.join(ROOT, 'sprites/incoming')).filter(f => /\.png$/i.test(f)).map(f => f.replace(/\.png$/i, '')); } catch (e) {}
  // previews made by tools/sprites/intake.py: frame strips packed into pages per wave (sprites/preview/w*.webp + index.json).
  // The index goes into the Lab's code; the pages are copied next to the Lab (lab/preview/) and loaded from there.
  let previews = {}; try { previews = JSON.parse(r('sprites/preview/index.json')); for (const id of Object.keys(previews)) if (!incoming.includes(id)) incoming.push(id);
    fs.mkdirSync(path.join(ROOT, 'lab/preview'), { recursive: true }); for (const f of fs.readdirSync(path.join(ROOT, 'sprites/preview')).filter(f => /\.webp$/.test(f))) fs.copyFileSync(path.join(ROOT, 'sprites/preview', f), path.join(ROOT, 'lab/preview', f)); } catch (e) {}
  let ssCuts = '{}'; try { const vd = path.join(ROOT, 'assets/video'), C = {}; for (const f of fs.readdirSync(vd)) if (/^sb_.+_m\.json$/.test(f)) { const e = JSON.parse(fs.readFileSync(path.join(vd, f), 'utf8')); C[e.scene] = e; } ssCuts = JSON.stringify(C); } catch (e) {}   // round 118: the final cuts (tools/video/series_cut.py)
  let seasPrev = '{}'; try { seasPrev = JSON.stringify(JSON.parse(fs.readFileSync(path.join(ROOT, 'lab/preview/seasart/index.json'), 'utf8'))); } catch (e) {}   // round 116: the seasonal paintings as they come in (tools/sprites/season_preview.py)
  let ssSheets = '{}'; try { ssSheets = JSON.stringify(JSON.parse(fs.readFileSync(path.join(ROOT, 'lab/preview/series/index.json'), 'utf8'))); } catch (e) {}   // round 112: the shot series' strips (tools/video/series_preview.py)
  let sbSheets = '{}'; try { sbSheets = JSON.stringify(JSON.parse(fs.readFileSync(path.join(ROOT, 'lab/preview/storyboards/index.json'), 'utf8'))); } catch (e) {}   // round 79b: the story frames' sheets (tools/video/storyboards.py)
  let sfxPick = '{}'; try { sfxPick = JSON.stringify(JSON.parse(fs.readFileSync(path.join(ROOT, 'lab/preview/audio/eth.json'), 'utf8'))); } catch (e) {}   // round 81: the gentle sounds to pick from (tools/audio/eth_preview.py)
  let sfx84 = '{}'; try { sfx84 = JSON.stringify(JSON.parse(fs.readFileSync(path.join(ROOT, 'lab/preview/audio/s84.json'), 'utf8'))); } catch (e) {}   // round 84: every take side by side (tools/audio/sfx_preview.py)
  const labJs = minify(shared + 'var LAB_BUILT=' + JSON.stringify(new Date().toLocaleString('en-US', { timeZone: 'America/Los_Angeles', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })) + ';\n' + 'var ZSCN_META=' + scnMeta + ';\n' + 'var ZSB_SHEETS=' + sbSheets + ';\n' + 'var ZSS_SHEETS=' + ssSheets + ';\n' + 'var ZSEAS_PREV=' + seasPrev + ';\n' + 'var ZSS_CUTS=' + ssCuts + ';\n' + 'var ZSFX_PICK=' + sfxPick + ';\n' + 'var ZSFX84=' + sfx84 + ';\n' + 'var ZSPR_INCOMING=' + JSON.stringify(incoming) + ', ZSPR_PREVIEW=' + JSON.stringify(previews) + ';\n' + labFiles.map(f => fs.readFileSync(path.join(labDir, f), 'utf8')).join(''), 'lab JS');
  if (/<\/script>/i.test(labJs)) throw new Error('Literal </script> in lab JS');
  const labRaw = r('lab/src/lab.template.html').replace('{{JS}}', () => labJs), lab = withEngine(labRaw, ENGINE_ARG, false);
  if (process.argv.includes('--check')) {
    const re = /<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/g; let m;
    while ((m = re.exec(lab))) new Function(m[1]);
  }
  fs.writeFileSync(path.join(ROOT, 'lab/index.html'), lab);
  // Artifact variant: no doctype/html/head/body wrappers (the host adds them)
  const title = labRaw.match(/<title>[\s\S]*?<\/title>/)[0];
  const head = labRaw.slice(labRaw.indexOf('</title>') + 8, labRaw.indexOf('</head>'));
  const body = labRaw.slice(labRaw.indexOf('<body>') + 6, labRaw.lastIndexOf('</body>'));
  // round 116: two Labs (one artifact holds at most 256 MB) — the new half (the main Lab, with Kris's picks) and the earlier rounds (lab/src/js/99-lab-sets.js)
  const setTag = set => '<script>var LAB_SET=' + JSON.stringify(set) + ';</script>';
  fs.writeFileSync(path.join(ROOT, 'lab/lab.artifact.html'), withEngine(title + head.replace(/<meta[^>]*>\s*/g, '') + setTag('new') + body, ENGINE_ARG, true));
  fs.writeFileSync(path.join(ROOT, 'lab/lab-old.artifact.html'), withEngine(title.replace(/<title>([\s\S]*?)<\/title>/, '<title>$1 — earlier rounds</title>') + head.replace(/<meta[^>]*>\s*/g, '') + setTag('old') + body, ENGINE_ARG, true));
  console.log(`✓ lab/index.html  ${(lab.length / 1024).toFixed(0)} KB  from ${labFiles.length} lab files`);
}

// ── Sprite library (round 18): run the manifest (src/js/07zs-sprites.js) without a browser and write every
// ChatGPT request to sprites/requests/ — requests.json for the feeding script, one .md per wave to read or paste, survey.md.
try {
  const vm = await import('node:vm');
  const files = ['00-header.js', '03-data.js'].concat(jsFiles.filter(f => /^07/.test(f)), ['09b-boss-phases.js']);
  const parts = files.map(f => fs.readFileSync(path.join(jsDir, f), 'utf8'));
  const pre = parts.slice(0, -1).join('\n') + '\nvar MX={KITS:(typeof MON_KIT_SRC!=="undefined"?MON_KIT_SRC:{})}; var MON_BY_ID={}; MON_ROSTER.forEach(function(R){ MON_BY_ID[R.id]=R; });\n' + parts[parts.length - 1];
  const stub = new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => '' : stub), apply: () => stub, construct: () => stub });
  const ctx = { console, document: stub, navigator: { userAgent: '' }, localStorage: { getItem() { return null; }, setItem() {} }, Phaser: stub, performance: { now: () => 0 }, Image: stub, requestAnimationFrame() {}, setTimeout, clearTimeout, setInterval() {}, clearInterval() {}, addEventListener() {}, removeEventListener() {}, location: { search: '', href: '' } };      // round 88: 07zdlg listens on window at load (it broke this export from round 84c)
  ctx.window = ctx; ctx.globalThis = ctx;
  vm.runInNewContext(pre + '\n;globalThis.__spr=JSON.stringify({stats:ZSPR.stats(),req:ZSPR.requests(),waves:ZSPR.WAVES,pilot:ZSPR.PILOT,style:ZSPR.STYLE,rules:ZSPR.RULES,bgAlpha:ZSPR.BG_ALPHA,bgKey:ZSPR.bgKey("{KEY}"),chars:ZSPR.all().map(function(e){ return {id:e.id,group:e.group,sub:e.sub,name:e.name,q:e.q,facings:e.facings,scale:e.scale,kit:e.kit||"",anims:e.anims.map(function(a){ return a.label+" ×"+a.n+(a.why?" ("+a.why+")":""); }),sheets:e.sheets.map(function(s){ return s.id; })}; })});', ctx, { timeout: 120000 });
  const S = JSON.parse(ctx.__spr), out = path.join(ROOT, 'sprites', 'requests');
  fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, 'requests.json'), JSON.stringify({ made: 'build.mjs from src/js/07zs-sprites.js — do not edit by hand', how: 'full request text = body + style + rules + (bgAlpha for the API, or bgKey with {KEY} = the request key colour when pasting by hand)', stats: S.stats, pilot: S.pilot, waves: S.waves, style: S.style, rules: S.rules, bgAlpha: S.bgAlpha, bgKey: S.bgKey, requests: S.req }, null, 0));
  const byWave = {}; S.req.forEach(q => (byWave[q.wave] = byWave[q.wave] || []).push(q));
  for (const w of Object.keys(byWave)) {
    const name = 'wave-' + String(w).replace('.', '_') + '-' + String(S.waves[w] || 'other').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.md';
    fs.writeFileSync(path.join(out, name), '# ' + (S.waves[w] || 'Wave ' + w) + ' — ' + byWave[w].length + ' requests\n\nSave each result as `sprites/incoming/<request id>.png`.\n\n' +
      byWave[w].map(q => '## ' + q.id + '\n\n' + q.name + ' · ' + q.title + ' · ' + q.poses.length + ' poses, ' + q.cols + ' × ' + q.rows + ' · ' + q.size + ' · ' + q.tier + '\n\nAttach: ' + q.refs.join(', ') + '\n\n```\n' + q.body + '\n' + S.style + '\n' + S.rules + '\n' + S.bgKey.replace('{KEY}', q.key) + '\n```\n').join('\n'));
  }
  fs.writeFileSync(path.join(out, 'survey.md'), '# Character survey — ' + S.stats.chars + ' characters, ' + S.stats.sheets + ' sheets (' + S.stats.core + ' core), ' + S.stats.poses + ' poses\n\nMade by build.mjs from the game data. Kit modules with no animation mapping: ' + (S.stats.unknown.length ? S.stats.unknown.join('; ') : 'none') + '.\n\n| Group | Characters | Sheets | Core sheets | Poses |\n|---|---|---|---|---|\n' +
    Object.keys(S.stats.byGroup).map(g => '| ' + g + ' | ' + S.stats.byGroup[g].chars + ' | ' + S.stats.byGroup[g].sheets + ' | ' + S.stats.byGroup[g].core + ' | ' + S.stats.byGroup[g].poses + ' |').join('\n') +
    '\n\n| Id | Name | Group | Facings | Moves it must show | Sheets |\n|---|---|---|---|---|---|\n' + S.chars.map(c => '| ' + c.id + ' | ' + c.name.replace(/\|/g, '/') + ' | ' + c.sub + ' | ' + c.facings.join(' ') + ' | ' + c.anims.join('; ').replace(/\|/g, '/') + ' | ' + c.sheets.length + ' |').join('\n') + '\n');
  if (S.stats.unknown.length) console.warn('! sprite manifest: kit modules without an animation: ' + S.stats.unknown.join('; '));
  console.log(`✓ sprites/requests/  ${S.stats.chars} characters, ${S.stats.sheets} sheets (${S.stats.core} core)`);
} catch (e) { console.warn('! sprite requests not exported: ' + e.message); }

// Scenery requests (round 28): src/js/07zt-scenery.js → sprites/requests/scenery.json + scenery.md (the list to read).
try {
  const vm = await import('node:vm'); const ctx = {}; ctx.globalThis = ctx;
  vm.runInNewContext(fs.readFileSync(path.join(jsDir, '07zh-hamlet-folk.js'), 'utf8') + '\n;' + fs.readFileSync(path.join(jsDir, '07zt-scenery.js'), 'utf8') + '\n;' + fs.readFileSync(path.join(jsDir, '07zv-icons.js'), 'utf8') + '\n;' + fs.readFileSync(path.join(jsDir, '07zt2-saga-art.js'), 'utf8') + '\n;' + fs.readFileSync(path.join(jsDir, '07zt3-art-r64d.js'), 'utf8') + '\n;' + fs.readFileSync(path.join(jsDir, '07zt4-art-r71.js'), 'utf8') + '\n;' + fs.readFileSync(path.join(jsDir, '07zt5-art-r73.js'), 'utf8') + '\n;' + fs.readFileSync(path.join(jsDir, '07zt6-storyboards.js'), 'utf8') + '\n;' + fs.readFileSync(path.join(jsDir, '07zt7-art-r80.js'), 'utf8') + '\n;' + jsFiles.filter(f => /^07zt([89]|\d\d)[a-z]?-/.test(f)).map(f => fs.readFileSync(path.join(jsDir, f), 'utf8')).join('\n;') + '\n;globalThis.__scn=JSON.stringify({stats:ZSCN.stats(),req:ZSCN.requests(),waves:ZSCN.WAVES,style:ZSCN.STYLE,rules:ZSCN.RULES,rulesTex:ZSCN.RULES_TEX,bgAlpha:ZSCN.BG_ALPHA,bgTex:ZSCN.BG_TEX});', ctx, { timeout: 20000 });
  const S = JSON.parse(ctx.__scn), out = path.join(ROOT, 'sprites', 'requests'); fs.mkdirSync(out, { recursive: true });
  const ids = {}; S.req.forEach(q => q.items.forEach(it => { if (ids[it.id]) throw new Error('scenery id used twice: ' + it.id); ids[it.id] = 1; }));
  S.req.forEach(q => { if (q.items.length > q.cols * q.rows) throw new Error(q.id + ': ' + q.items.length + ' items do not fit ' + q.cols + '×' + q.rows); });
  fs.writeFileSync(path.join(out, 'scenery.json'), JSON.stringify({ made: 'build.mjs from src/js/07zt-scenery.js — do not edit by hand', how: 'full request text = body + style + (rules + bgAlpha for objects, rulesTex + bgTex for ground textures)', stats: S.stats, waves: S.waves, style: S.style, rules: S.rules, rulesTex: S.rulesTex, bgAlpha: S.bgAlpha, bgTex: S.bgTex, requests: S.req }, null, 0));
  const full = q => q.body + '\n' + S.style + '\n' + (q.tail === 'tex' ? S.rulesTex + '\n' + S.bgTex : S.rules + '\n' + S.bgAlpha);
  fs.writeFileSync(path.join(out, 'scenery.md'), '# Scenery — ' + S.stats.sheets + ' sheets, ' + S.stats.items + ' objects and textures (' + S.stats.pilot + ' sheets in the pilot)\n\nMade by build.mjs from `src/js/07zt-scenery.js`. Send with `tools\\sprites\\scenery.ps1`; results go to `sprites/incoming/<sheet id>.png`.\n\n| Wave | What | Sheets | Items |\n|---|---|---|---|\n' +
    Object.keys(S.stats.byWave).map(w => '| ' + w + ' | ' + S.stats.byWave[w].name + ' | ' + S.stats.byWave[w].sheets + ' | ' + S.stats.byWave[w].items + ' |').join('\n') + '\n\n' +
    S.req.map(q => '## ' + q.id + (q.pilot ? ' (pilot)' : '') + '\n\n' + q.title + ' · wave ' + q.wave + ' · ' + q.items.length + ' items, ' + q.cols + ' × ' + q.rows + ' · ' + q.size + '\n\n' + q.items.map(it => '- `' + it.id + '` ' + it.name + ' — ' + it.w + ' × ' + it.h + ' px').join('\n') + '\n\nAttach: ' + q.refs.join(', ') + '\n\n```\n' + full(q) + '\n```\n').join('\n'));
  console.log(`✓ sprites/requests/scenery.json  ${S.stats.sheets} scenery sheets, ${S.stats.items} items (${S.stats.pilot} pilot sheets)`);
} catch (e) { console.warn('! scenery requests not exported: ' + e.message); }
// ── Round 118: the shot series' plan (07zt9b ZSS) → sprites/requests/series_plan.json, for tools/video/series_cut.py (the final cut of a cut-scene)
try {
  const vm = await import('node:vm'); const ctx = {}; ctx.globalThis = ctx;
  vm.runInNewContext(fs.readFileSync(path.join(jsDir, '07zt-scenery.js'), 'utf8') + '\n;' + fs.readFileSync(path.join(jsDir, '07zt6-storyboards.js'), 'utf8') + '\n;' + fs.readFileSync(path.join(jsDir, '07zt9b-shot-series.js'), 'utf8') +
    '\n;globalThis.__ssp=JSON.stringify({scenes:ZSB.SCENES.map(function(sc){ return {id:sc.id,name:sc.name,whos:ZSB.whos(sc),beats:sc.beats.map(function(b){ var A=(ZSS.AUTO||[]).find(function(r){ return r.scene===sc.id&&r.n===b.n; }), T=ZSS.TOP.find(function(S){ return S.scene===sc.id&&S.n===b.n; });' +
    ' return {n:b.n,title:b.title,cap:b.cap,ids:b.ids,shots:A?A.shots.map(function(x,j){ return {k:j+1,lens:x.lens,who:x.who,id:x.id}; }):T?T.shots.map(function(x,j){ return {k:x.k||j+1,lens:x[1],who:x[0],id:ZSS.id(sc.id,b.n,x.k||j+1,x[0]),cut:x[3],move:x[4],top:true}; }):[]}; })}; })});', ctx);
  fs.writeFileSync(path.join(ROOT, 'sprites', 'requests', 'series_plan.json'), JSON.stringify(Object.assign({ made: 'build.mjs from src/js/07zt9b-shot-series.js — do not edit by hand' }, JSON.parse(ctx.__ssp)), null, 1));
  console.log('✓ sprites/requests/series_plan.json  the shot series, frame by frame');
} catch (e) { console.warn('! series plan not exported: ' + e.message); }
// ── Round 72: the music and sound list (src/js/07zau-audio-cues.js, doc 32) → sprites/requests/audio.json, for tools/audio (the effects script)
try {
  const vm = await import('node:vm'); const ctx = {}; ctx.globalThis = ctx;
  vm.runInNewContext(fs.readFileSync(path.join(jsDir, '07zau-audio-cues.js'), 'utf8') + '\n;' + fs.readFileSync(path.join(jsDir, '07zau2-ethereal.js'), 'utf8') + '\n;' + fs.readFileSync(path.join(jsDir, '07zau3-sfx84.js'), 'utf8') + '\n;' + jsFiles.filter(f => /^07zau[4-9]/.test(f)).map(f => fs.readFileSync(path.join(jsDir, f), 'utf8')).join('\n;') + '\n;globalThis.__aud=JSON.stringify({stats:ZAUD.stats(),style:ZAUD.STYLE,sfxStyle:ZAUD.SFXSTYLE,ambStyle:ZAUD.AMBSTYLE,ethStyle:ZAUD.ETHSTYLE,cues:ZAUD.all().map(function(c){ return Object.assign({request:ZAUD.request(c)},c.kind==="sfx"?{eth:ZAUD.eth(c),v84:ZAUD.v84(c),v89:(ZAUD.v89&&ZAUD.v89(c))||null,kept89:(ZAUD.KEPT89&&ZAUD.KEPT89[c.id])||null,v93:(ZAUD.v93&&ZAUD.v93(c))||null,kept93:(ZAUD.KEPT93&&ZAUD.KEPT93[c.id])||null}:{},c); })});', ctx);
  const S = JSON.parse(ctx.__aud), ids = {}; S.cues.forEach(c => { if (ids[c.id]) throw new Error('audio id used twice: ' + c.id); ids[c.id] = 1; });
  fs.mkdirSync(path.join(ROOT, 'sprites', 'requests'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'sprites', 'requests', 'audio.json'), JSON.stringify({ made: 'build.mjs from src/js/07zau-audio-cues.js — do not edit by hand', how: 'music: paste request into Suno (Instrumental on); amb and sfx: sent by tools/audio (doc 32 §3.2)', stats: S.stats, cues: S.cues }, null, 0));
  console.log(`✓ sprites/requests/audio.json  ${S.cues.length} sounds (${S.stats.music} music, ${S.stats.sting} stingers, ${S.stats.amb} ambience, ${S.stats.sfx} effects)`);
} catch (e) { console.warn('! audio requests not exported: ' + e.message); }
// ── Round 73: the cut-scene clips (src/js/07zvc-video-clips.js, docs/34) → sprites/requests/video.json, for tools/video/clips.py
try {
  const vm = await import('node:vm'); const ctx = {}; ctx.globalThis = ctx;
  vm.runInNewContext(fs.readFileSync(path.join(jsDir, '07zvc-video-clips.js'), 'utf8') + '\n;globalThis.__vid=JSON.stringify(ZVCLIP.all());', ctx);
  const C = JSON.parse(ctx.__vid);
  fs.writeFileSync(path.join(ROOT, 'sprites', 'requests', 'video.json'), JSON.stringify({ made: 'build.mjs from src/js/07zvc-video-clips.js — do not edit by hand', how: 'tools/video/clips.py: the first frame is the painted panel, the request says how it moves', clips: C }, null, 1));
  console.log(`✓ sprites/requests/video.json  ${C.length} clips in ${new Set(C.map(c => c.wave)).size} waves`);
} catch (e) { console.warn('! video requests not exported: ' + e.message); }
// ── Round 79: the story cut-scenes (src/js/07zt6-storyboards.js, doc 35) → sprites/requests/storyboards.json, for tools/video/storyboards.py
try {
  const vm = await import('node:vm'); const ctx = {}; ctx.globalThis = ctx;
  vm.runInNewContext(fs.readFileSync(path.join(jsDir, '07zt6-storyboards.js'), 'utf8') + '\n;globalThis.__sb=JSON.stringify(ZSB.export());', ctx);
  const SB = JSON.parse(ctx.__sb);
  fs.writeFileSync(path.join(ROOT, 'sprites', 'requests', 'storyboards.json'), JSON.stringify(Object.assign({ made: 'build.mjs from src/js/07zt6-storyboards.js — do not edit by hand' }, SB), null, 1));
  console.log(`✓ sprites/requests/storyboards.json  ${SB.scenes.length} story cut-scenes`);
} catch (e) { console.warn('! storyboards not exported: ' + e.message); }

// ── Hosting: dist/ = what gets deployed — the home page at /, the game at /play, the Design Lab at /lab
// (vercel.json: buildCommand "npm run build", outputDirectory "dist")
{
  const { spawnSync } = await import('node:child_process');
  const D = (...a) => path.join(ROOT, ...a);
  const copyDir = (from, to) => { fs.mkdirSync(to, { recursive: true }); for (const e of fs.readdirSync(from, { withFileTypes: true })) { const a = path.join(from, e.name), b = path.join(to, e.name); if (e.isDirectory()) copyDir(a, b); else fs.copyFileSync(a, b); } };
  try { fs.rmSync(D('dist'), { recursive: true, force: true }); } catch (e) { /* folder where deleting is not allowed: the files below are overwritten in place */ }
  fs.mkdirSync(D('dist', 'lab'), { recursive: true }); fs.mkdirSync(D('dist', 'play'), { recursive: true });
  // round 94 (Kris: Vercel asked for an upgrade): ONE copy of the game's files. Hobby keeps up to ~6 deployments inside 10 GB of
  // Deployment Storage, and dist/ was ~1.5 GB because /play, /play3 and /play4 each carried every asset (and music as mp3 + ogg).
  //  · the hosted game plays the .mp3 takes only (every browser plays mp3) — the .ogg twins stay in assets/ for local play
  //  · /play3 and /play4 are tiny pages that forward to /play?engine=3 / ?engine=4 (the page already reads ?engine=)
  //  · mu_home take 1 is not shipped (round 92: the game plays take 2 only)
  // Dec 27 (Kris ✓ the pixel-art retirement): the play build carries no pixel hero or horse frames — the data in 01-sprite-data.js becomes
  // empty names (src/js/27zzzzZZd-pixel1227.js makes empty stand-ins) and ZPIX_RETIRED is set; index.html (the tests, the Lab) keeps them
  const playHtml = (h0) => { const a = h0.indexOf('HERO_WALK_FRAMES_FRONT=['), b0 = a < 0 ? -1 : h0.indexOf('HERO_HORSE_BACK=[', a), b = b0 < 0 ? -1 : h0.indexOf(']', b0);
    if (b < 0) { console.log('! pixel retirement: sprite data not found — the play build keeps it'); return h0; }
    const seg = h0.slice(a, b).replace(/"data:image\/[a-z]+;base64,[A-Za-z0-9+/=]+"/g, '""'); const h1 = h0.slice(0, a) + seg + h0.slice(b);
    console.log('  play build: pixel frames out (' + ((h0.length - h1.length) / 1024).toFixed(0) + ' KB less)'); return h1.replace('var ZATLAS_META=', 'var ZPIX_RETIRED=true;var ZATLAS_META='); };
  fs.writeFileSync(D('dist', 'play', 'index.html'), playHtml(fs.readFileSync(D('index.html'), 'utf8')).replace('var ZAUDIO_INDEX=', 'var ZAUDIO_EXT="mp3";var ZAUDIO_INDEX='));
  for (const v of ['3', '4']) { fs.mkdirSync(D('dist', 'play' + v), { recursive: true }); fs.writeFileSync(D('dist', 'play' + v, 'index.html'), `<!doctype html><meta charset="utf-8"><title>The Quests of Zola and Zoldor</title><script>(function(){var q=location.search.replace(/^\\?/,'').split('&').filter(function(p){return p&&!/^engine=/.test(p);});q.unshift('engine=${v}');location.replace('/play/?'+q.join('&')+location.hash);})();</script><meta http-equiv="refresh" content="0;url=/play/?engine=${v}"><body style="background:#000;color:#63f2dc;font-family:sans-serif"><p style="padding:2em"><a style="color:#63f2dc" href="/play/?engine=${v}">Zola (Phaser ${v})</a></p>`); }
  const SKIP = { audio: f => /\.ogg$/i.test(f) || /^mu_home\.(mp3|ogg)$/.test(f) };
  const copyAsset = k => { const from = D('assets', k); if (!fs.existsSync(from)) return; const to = D('dist', 'play', 'assets', k); fs.mkdirSync(to, { recursive: true });
    for (const e of fs.readdirSync(from, { withFileTypes: true })) { if (SKIP[k] && SKIP[k](e.name)) continue; if (e.isDirectory()) copyDir(path.join(from, e.name), path.join(to, e.name)); else fs.copyFileSync(path.join(from, e.name), path.join(to, e.name)); } };
  ['atlas', 'scenery', 'audio', 'video', 'story', 'world', 'ui', 'title', 'critters', 'anim'].forEach(copyAsset);      /* Dec 27: assets/hero/bed is NOT copied: those clips are the canopy-bed ones Kris cut (Lab bed1227); the hosted game keeps the plain sleep until the new bed clips are made */   /* sprites (r30 scenery), music and sounds (r73), cut-scene clips, story frames (r82), the baked world (r72) */
  // round 167 (l_cache ✓): the hosted game keeps its pictures between visits — a service worker answers /play/assets/ from the browser's
  // cache first. Its cache is named for the assets' version (every file's name, size and first and last 64 KB), so a new build's files
  // are fetched fresh and the old cache is dropped. Sounds and clips (fetched in ranges) are left to the browser.
  { const h = crypto.createHash('sha1'), walk = d => { for (const e of fs.readdirSync(d, { withFileTypes: true }).sort((a, b) => a.name < b.name ? -1 : 1)) { const f = path.join(d, e.name); if (e.isDirectory()) { walk(f); continue; }
        const st = fs.statSync(f), fd = fs.openSync(f, 'r'), n = Math.min(65536, st.size), b = Buffer.alloc(n); fs.readSync(fd, b, 0, n, 0); h.update(e.name + ':' + st.size); h.update(b); if (st.size > n) { fs.readSync(fd, b, 0, n, st.size - n); h.update(b); } fs.closeSync(fd); } };
    walk(D('dist', 'play', 'assets')); const V = 'qoz-' + h.digest('hex').slice(0, 12);
    fs.writeFileSync(D('dist', 'play', 'sw.js'), `const V=${JSON.stringify(V)};
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>(k.startsWith('qoz-')||k.startsWith('zeldara-'))&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{ const r=e.request, u=new URL(r.url); if(r.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith('/play/assets/')||r.headers.has('range')||!/\.(webp|png|jpg|jpeg|json)$/i.test(u.pathname))return;
  e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(n=>{ if(n.status===200)c.put(r,n.clone()).catch(()=>{}); return n; }))).catch(()=>fetch(r))); });
`);
    console.log('✓ dist/play/sw.js — assets version ' + V);
    /* Dec 31 (Kris: fixes "not getting closed" — a tab left open keeps the old game): the build's version for the game to compare (play1228 item 64) */
    { let c = (process.env.VERCEL_GIT_COMMIT_SHA || '').slice(0, 7); if (!c) { try { c = (await import('node:child_process')).execSync('git rev-parse --short=7 HEAD', { cwd: D('.') }).toString().trim(); } catch (e) { c = ''; } }
      fs.writeFileSync(D('dist', 'play', 'version.json'), JSON.stringify({ v: V + ':' + crypto.createHash('sha1').update(fs.readFileSync(D('dist', 'play', 'index.html'))).digest('hex').slice(0, 12), c: c, at: new Date().toISOString() })); console.log('✓ dist/play/version.json — build ' + (c || '?')); } }
  // round 176c (Kris: "mobile version also lost its full-screen button … i can't go to full-screen mode"): an iPhone's browser cannot make a
  // page full screen; added to the Home Screen the game opens full screen (this manifest, and the apple-mobile-web-app tags in the page)
  fs.writeFileSync(D('dist', 'play', 'manifest.webmanifest'), JSON.stringify({ name: 'The Quests of Zola and Zoldor', short_name: 'Zola & Zoldor', start_url: '/play/', scope: '/play/', display: 'fullscreen', orientation: 'landscape', background_color: '#05080c', theme_color: '#05080c',
    icons: [{ src: 'assets/ui/app_icon_192.png', sizes: '192x192', type: 'image/png' }, { src: 'assets/ui/app_icon_512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }] }));
  if (fs.existsSync(D('lab/index.html'))) fs.copyFileSync(D('lab/index.html'), D('dist', 'lab', 'index.html'));
  if (fs.existsSync(D('lab/preview'))) copyDir(D('lab/preview'), D('dist', 'lab', 'preview'));
  // the home page (Next.js, site/): it paints the brand with the game's own brand code
  let home = false;
  if (fs.existsSync(D('site', 'app'))) {
    const brand = jsFiles.filter(f => /^07z[yz]-brand/.test(f)).map(f => fs.readFileSync(path.join(jsDir, f), 'utf8')).join('\n');
    fs.mkdirSync(D('site', 'public'), { recursive: true });
    fs.writeFileSync(D('site', 'public', 'brand.js'), minify(brand, 'brand JS (home page)'));
    const nextBin = D('node_modules', 'next', 'dist', 'bin', 'next');
    if (fs.existsSync(nextBin)) {
      const r = spawnSync(process.execPath, [nextBin, 'build', 'site'], { cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1' } });
      if (r.status === 0 && fs.existsSync(D('site', 'out', 'index.html'))) { copyDir(D('site', 'out'), D('dist')); home = true; }
      else console.log('! home page build failed — using the plain fallback page\n' + String(r.stderr || '').split('\n').slice(-12).join('\n'));
    } else console.log('! next not installed (npm install) — using the plain fallback page for /');
  }
  if (!home) fs.writeFileSync(D('dist', 'index.html'), '<!doctype html><meta charset="utf-8"><title>The Quests of Zola and Zoldor</title><meta http-equiv="refresh" content="0;url=/play"><body style="background:#000;color:#63f2dc;font-family:sans-serif"><p style="padding:2em">Zola — <a style="color:#63f2dc" href="/play">play</a></p>');
  { let n = 0, big = 0; const walk = d => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) walk(f); else { const z = fs.statSync(f).size; n += z; if (/[\\/]lab[\\/]preview[\\/]/.test(f)) big += z; } } }; walk(D('dist'));
    console.log(`✓ dist/ is ${(n / 1e6).toFixed(0)} MB` + (big ? ` (${(big / 1e6).toFixed(0)} MB of it is lab/preview, which is not in git, so Vercel never gets it)` : '')); }
  console.log('✓ dist/ ready for hosting: ' + (home ? 'home page (Next.js) at /' : 'fallback page at /') + ', game at /play, Lab at /lab');
}
