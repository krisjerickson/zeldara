// ═══════════════════════════════════════════════════════════════════════
// ║ anim_run.mjs — round 175: SEND THE ANIMATION REQUESTS TO GEMINI (the requests: tools/anim/anim_plan.py → sprites/anim/requests/).
// ║ For each request folder with no clip yet: start.jpg + PROMPT.txt → Gemini Omni Flash (image to video, 4 s, 720p, 16:9, no sound) →
// ║ clip.mp4 in the same folder. Three at a time. Safe to stop and run again: a folder that has its clip.mp4 is skipped (rename it to ask
// ║ again). Every answer is written to sprites/anim/run.log.
// ║   node tools/anim/anim_run.mjs --wave H [--char hero_m] [--only melee_sword_f,idle_f] [--max 10] [--dry] [--par 3]
// ║ The key comes from GEMINI_API_KEY (tools/anim/anim_run.ps1 asks for it in the window); it is never written anywhere.
// ═══════════════════════════════════════════════════════════════════════
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const has = k => process.argv.includes('--' + k);
const PLAN = path.join(ROOT, 'sprites', 'anim', 'plan.json');
if (!fs.existsSync(PLAN)) { console.log('No sprites/anim/plan.json — run: python tools/anim/anim_plan.py'); process.exit(1); }
const P = JSON.parse(fs.readFileSync(PLAN, 'utf8')), WAVE = arg('wave'), CHAR = arg('char'), ONLY = arg('only') ? arg('only').split(',') : null;
const MAX = +arg('max', 0), PAR = +arg('par', 3), DRY = has('dry'), RES = arg('res', '720p');
const MODELS = arg('model', 'gemini-omni-1.2-flash,gemini-omni-1.1-flash').split(',');
const BASE = 'https://generativelanguage.googleapis.com/v1beta', KEY = process.env.GEMINI_API_KEY;
const LOG = path.join(ROOT, 'sprites', 'anim', 'run.log'), log = s => { try { fs.appendFileSync(LOG, new Date().toISOString() + ' ' + s + '\n'); } catch (e) {} };
const sleep = ms => new Promise(r => setTimeout(r, ms)), QUOTA = /quota|RESOURCE_EXHAUSTED|rate/i;
if (!WAVE && !CHAR && !ONLY) { console.log('Give --wave H (the heroes), G, M, C, I, F or E — see tools/anim/anim_plan.py'); process.exit(1); }
let todo = P.requests.filter(q => (!WAVE || q.wave === WAVE) && (!CHAR || q.char === CHAR) && (!ONLY || ONLY.includes(q.move + '_' + q.face)))
  .map(q => ({ ...q, dir: path.join(ROOT, 'sprites', 'anim', 'requests', q.wave, q.char, q.move + '_' + q.face) }))
  .filter(q => fs.existsSync(path.join(q.dir, 'start.jpg')) && !fs.existsSync(path.join(q.dir, 'clip.mp4')));
if (MAX) todo = todo.slice(0, MAX);
const secs = todo.length * (P.secs || 4);
console.log(todo.length + ' clip(s) to make, about ' + secs + ' s of video: roughly $' + (secs * 0.07).toFixed(2) + '–' + (secs * 0.1).toFixed(2) + ' at ' + RES + ' (an estimate — Google bills the real length; not financial advice).');
if (DRY) { todo.slice(0, 12).forEach(q => console.log('  ' + q.id + ' — ' + fs.readFileSync(path.join(q.dir, 'PROMPT.txt'), 'utf8').slice(0, 120).replace(/\s+/g, ' ') + '…')); process.exit(0); }
if (!KEY) { console.log('No GEMINI_API_KEY — run it through tools\\anim\\anim_run.ps1, which asks for the key.'); process.exit(1); }
/* round 176: find the video wherever the answer puts it — steps[].content[] (type "video", as the title and frames scripts read it), outputs[], output_video, or deeper */
function findVideo(o, d) { d = d || 0; if (!o || typeof o !== 'object' || d > 8) return null;
  if (!Array.isArray(o) && (o.data || o.uri) && (o.type === 'video' || /^video\//.test(o.mime_type || o.mimeType || ''))) return o;
  if (o.output_video) return o.output_video;
  for (const k of Object.keys(o)) { if (k === 'data') continue; const v = findVideo(o[k], d + 1); if (v) return v; } return null; }
/* what came back instead of a video, short, with any words the model wrote (base64 left out) */
function answerNote(it) { const words = []; (function w(o, d) { if (!o || typeof o !== 'object' || d > 8) return; if (typeof o.text === 'string') words.push(o.text); for (const k of Object.keys(o)) if (k !== 'data') w(o[k], d + 1); })(it, 0);
  return 'keys: ' + Object.keys(it || {}).join(',') + (words.length ? ' · said: ' + words.join(' ').replace(/\s+/g, ' ').slice(0, 240) : ''); }
async function call(url, opt) {
  const r = await fetch(url, { ...opt, headers: { 'x-goog-api-key': KEY, 'Content-Type': 'application/json', ...(opt && opt.headers) } });
  const t = await r.text(); let j = null; try { j = JSON.parse(t); } catch (e) {}
  if (!r.ok) { const e = new Error((j && j.error && j.error.message) || t.slice(0, 300)); e.status = r.status; throw e; } return j;
}
async function make(q) {
  const data = fs.readFileSync(path.join(q.dir, 'start.jpg')).toString('base64'), text = fs.readFileSync(path.join(q.dir, 'PROMPT.txt'), 'utf8').trim(), out = path.join(q.dir, 'clip.mp4');
  for (const model of MODELS) {
    const body = { model, background: true, input: [{ type: 'image', mime_type: 'image/jpeg', data }, { type: 'text', text }],
      generation_config: { video_config: { task: 'image_to_video' } }, response_format: { type: 'video', aspect_ratio: '16:9', duration: (P.secs || 4) + 's', resolution: RES, delivery: 'inline' } };
    let it;
    try { it = await call(BASE + '/interactions', { method: 'POST', body: JSON.stringify(body) }); }
    catch (e) { if ((e.status === 404 || e.status === 400) && /model/i.test(e.message)) continue; if (e.status === 429 || QUOTA.test(e.message)) { const x = new Error(e.message); x.quota = 1; throw x; } throw e; }
    const t0 = Date.now();
    while (!['completed', 'failed', 'cancelled', 'incomplete', 'budget_exceeded'].includes(it.status)) {
      if (Date.now() - t0 > 12 * 60e3) throw new Error('no video after 12 minutes (' + it.id + ')');
      await sleep(8000); it = await call(BASE + '/interactions/' + encodeURIComponent(it.id), { method: 'GET' });
    }
    const why = JSON.stringify(it.errors || it.error || '');
    if (it.status !== 'completed') { if (QUOTA.test(why)) { const x = new Error(why); x.quota = 1; throw x; } throw new Error(it.status + ' — ' + why.slice(0, 300)); }
    const v = findVideo(it);
    if (!v) { try { fs.writeFileSync(path.join(q.dir, 'answer.json'), JSON.stringify(it, (k, x) => k === 'data' && typeof x === 'string' && x.length > 200 ? '(' + x.length + ' chars)' : x, 1)); } catch (e) {} throw new Error('finished but no video in the answer — ' + answerNote(it) + ' (the whole answer: ' + path.relative(ROOT, path.join(q.dir, 'answer.json')) + ')'); }
    if (v.data) fs.writeFileSync(out, Buffer.from(v.data, 'base64'));
    else if (v.uri) { const r = await fetch(v.uri, { headers: { 'x-goog-api-key': KEY } }); if (!r.ok) throw new Error('download ' + r.status); fs.writeFileSync(out, Buffer.from(await r.arrayBuffer())); }
    return model;
  }
  throw new Error('none of the models took the request');
}
let i = 0, made = 0, failed = 0, stop = false;
async function worker() {
  while (!stop && i < todo.length) {
    const q = todo[i++];
    try { const m = await make(q); made++; console.log('  ✓ ' + q.id + ' (' + m + ')  [' + (made + failed) + '/' + todo.length + ']'); log('ok ' + q.id + ' ' + m); }
    catch (e) {
      if (e.quota) { console.log('  … no quota on ' + q.id + ' — waiting a minute'); log('quota ' + q.id); await sleep(65000);
        try { await make(q); made++; console.log('  ✓ ' + q.id); continue; } catch (e2) { stop = true; console.log('  ✗ ' + e2.message + '\n  Stopped: no video quota left on this key. Run the same command later — what is made is kept.'); log('stop ' + e2.message); return; } }
      failed++; console.log('  ✗ ' + q.id + ': ' + e.message); log('fail ' + q.id + ' ' + e.message);
    }
  }
}
await Promise.all(Array.from({ length: Math.max(1, PAR) }, worker));
console.log(made + ' made, ' + failed + ' failed. Next: python tools/anim/anim_cut.py' + (WAVE ? ' --wave ' + WAVE : '') + '   (or tell Claude they are in)');
