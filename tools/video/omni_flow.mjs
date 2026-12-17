// ═══════════════════════════════════════════════════════════════════════
// ║ omni_flow.mjs — round 174: A FLOW CUT-SCENE MADE AGAIN WITH THE GEMINI API, shot for shot, to compare (Kris: "i also want to compare the
// ║ gemini api video to the flow version, so complete the api version so we can compare").
// ║ Every Flow cut-scene already has its shots laid out (tools/video/flow.py): video_requests/flow/<scene>/<KK>/start.jpg (the first frame)
// ║ and PROMPT.txt (what happens, the camera, the length). This sends each shot, with the SAME picture and the SAME words, to Gemini Omni
// ║ Flash (the request omni.mjs uses), and keeps the clip beside the Flow one as <KK>/api.mp4. When every shot is in, each is cut to its
// ║ planned length and they are joined with hard cuts into video_requests/flow/<scene>/<scene>_api.mp4 (no sound: the game plays the music).
// ║ If every shot also has its Flow clip, the Flow version is joined the same way into <scene>_flow.mp4, so the two play side by side.
// ║ The words add one guard to each shot (round 173): it stays a hand-painted cartoon, nobody new appears, no children but the twins.
// ║
// ║   node tools/video/omni_flow.mjs --scene 01_opening_both [--shots 1,2] [--res 720p] [--model gemini-omni-1.2-flash] [--dry]
// ║ A shot already made is kept; run again to make only what is missing (rename <KK>/api.mp4 to make one again).
// ║ The key comes from GEMINI_API_KEY (tools/video/omni_flow.ps1 asks for it in the window) and is never written anywhere.
// ═══════════════════════════════════════════════════════════════════════
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const has = k => process.argv.includes('--' + k);
const SCENE = arg('scene'); if (!SCENE) { console.log('Give --scene <folder in video_requests\\flow>, e.g. --scene 01_opening_both'); process.exit(1); }
const DIR = path.join(ROOT, 'video_requests', 'flow', SCENE); if (!fs.existsSync(DIR)) { console.log('No folder ' + DIR + ' (run python tools/video/flow.py first)'); process.exit(1); }
const MODELS = (arg('model', 'gemini-omni-1.2-flash,gemini-omni-1.1-flash')).split(',');
const RES = arg('res', '720p'), DRY = has('dry'), JOIN_ONLY = has('join');
const ONLY = arg('shots') ? arg('shots').split(',').map(Number) : null;
const KEY = process.env.GEMINI_API_KEY;
const BASE = process.env.OMNI_BASE || 'https://generativelanguage.googleapis.com/v1beta';
if (!KEY && !DRY && !JOIN_ONLY) { console.log('No GEMINI_API_KEY — run tools\\video\\omni_flow.ps1, which asks for it.'); process.exit(1); }
const GUARD = ' It stays a hand-painted storybook cartoon from the first frame to the last — the same bold outlines, painted colours and faces as the picture: never photographic, never live action, no real-looking people, no 3D render. Nobody appears who is not in the picture, and there are no children except the two twins.';

// the shots: every numbered folder with a start.jpg and a PROMPT.txt
const SHOTS = fs.readdirSync(DIR).filter(d => /^\d+$/.test(d) && fs.existsSync(path.join(DIR, d, 'start.jpg')) && fs.existsSync(path.join(DIR, d, 'PROMPT.txt'))).sort((a, b) => +a - +b)
  .map(d => { const P = fs.readFileSync(path.join(DIR, d, 'PROMPT.txt'), 'utf8').trim(); const L = +((P.match(/Length:\s*([\d.]+)\s*seconds/i) || [])[1] || 6);
    const flow = fs.readdirSync(path.join(DIR, d)).find(f => /\.mp4$/i.test(f) && !/^api/i.test(f) && !/^_/.test(f));
    return { n: +d, dir: path.join(DIR, d), prompt: P + GUARD, secs: L, flow: flow ? path.join(DIR, d, flow) : null }; });
if (!SHOTS.length) { console.log('No shots in ' + DIR); process.exit(1); }

const sleep = ms => new Promise(r => setTimeout(r, ms));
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
  if (!r.ok) { const e = new Error('HTTP ' + r.status + ': ' + (j && j.error && j.error.message || t.slice(0, 300))); e.status = r.status; throw e; }
  return j;
}
function picture(s) {      // a 1280×720 JPEG of the start frame
  const jpg = path.join(s.dir, '_api_in.jpg');
  try { execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', path.join(s.dir, 'start.jpg'), '-vf', 'scale=1280:720:force_original_aspect_ratio=decrease', '-q:v', '3', jpg], { stdio: 'ignore' });
    return fs.readFileSync(jpg).toString('base64'); } catch (e) { return fs.readFileSync(path.join(s.dir, 'start.jpg')).toString('base64'); }
}
const QUOTA = /RESOURCE_EXHAUSTED|quota|rate limit|429/i;
// a clip is asked for at least as long as the Flow plan (whole seconds; 4, 6 and 8 are the lengths the model surely takes), then cut to the plan
const durs = secs => { const c = Math.ceil(secs); return [...new Set([c, ...[4, 6, 8].filter(x => x >= c), 8])]; };

async function makeShot(s, out) {
  const data = DRY ? '' : picture(s); let lastQuota = null;
  for (const model of MODELS) {
    for (const d of durs(s.secs)) for (const dur of [d + 's', String(d)]) {
      const body = { model, background: true, input: [{ type: 'image', mime_type: 'image/jpeg', data }, { type: 'text', text: s.prompt }],
        generation_config: { video_config: { task: 'image_to_video' } },
        response_format: { type: 'video', aspect_ratio: '16:9', duration: dur, resolution: RES, delivery: 'inline' } };
      if (DRY) { console.log('  shot ' + s.n + ': ' + model + ', ' + dur + ', ' + RES + ' — ' + s.prompt.slice(0, 160).replace(/\s+/g, ' ') + '…'); return; }
      let it;
      try { it = await call(BASE + '/interactions', { method: 'POST', body: JSON.stringify(body) }); }
      catch (e) {
        if (e.status === 400 && /duration/i.test(e.message)) continue;      // that length (or its spelling) is not taken: the next one
        if ((e.status === 404 || e.status === 400) && /model/i.test(e.message)) { console.log('  ' + model + ': ' + e.message + ' — trying the next model'); break; }
        if (e.status === 429 || QUOTA.test(e.message)) { lastQuota = model + ': ' + e.message; console.log('  ' + lastQuota); break; }
        throw e;
      }
      const t0 = Date.now();
      while (!['completed', 'failed', 'cancelled', 'incomplete', 'budget_exceeded'].includes(it.status)) {
        if (Date.now() - t0 > 12 * 60e3) throw new Error('shot ' + s.n + ': no video after 12 minutes (interaction ' + it.id + ')');
        await sleep(8000); process.stdout.write('.');
        it = await call(BASE + '/interactions/' + encodeURIComponent(it.id), { method: 'GET' });
      }
      process.stdout.write('\n');
      const why = JSON.stringify(it.errors || it.error || '');
      if (it.status !== 'completed' && QUOTA.test(why)) { lastQuota = model + ': ' + it.status; console.log('  ' + lastQuota); break; }
      if (it.status !== 'completed') throw new Error('shot ' + s.n + ': ' + it.status + ' — ' + why.slice(0, 300));
      const v = findVideo(it);
      if (!v) throw new Error('shot ' + s.n + ': finished but no video in the answer — ' + answerNote(it));
      if (v.data) fs.writeFileSync(out, Buffer.from(v.data, 'base64'));
      else if (v.uri) { const r = await fetch(v.uri, { headers: { 'x-goog-api-key': KEY } }); if (!r.ok) throw new Error('download ' + r.status); fs.writeFileSync(out, Buffer.from(await r.arrayBuffer())); }
      console.log('  ✓ shot ' + s.n + ' (' + model + ', ' + dur + ') → ' + path.relative(ROOT, out));
      return;
    }
  }
  const e = new Error('shot ' + s.n + ': ' + (lastQuota ? 'no quota (' + lastQuota + ')' : 'none of the models took the request')); e.quota = !!lastQuota; throw e;
}

// each clip cut to its planned length, the same size and speed, hard cuts, no sound
function join(files, secs, out) {
  const tmp = files.map((f, i) => { const t = path.join(DIR, '_cut' + String(i + 1).padStart(2, '0') + path.basename(out, '.mp4').slice(-4) + '.mp4');
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', f, '-t', String(secs[i]), '-vf', 'scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,fps=24', '-an', '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', t]); return t; });
  const list = path.join(DIR, '_list.txt'); fs.writeFileSync(list, tmp.map(c => "file '" + c.replace(/\\/g, '/').replace(/'/g, "'\\''") + "'").join('\n'));
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', '-movflags', '+faststart', out]);
  tmp.concat([list]).forEach(f => { try { fs.unlinkSync(f); } catch (e) {} });
}

const want = SHOTS.filter(s => !ONLY || ONLY.includes(s.n)), total = SHOTS.reduce((a, s) => a + s.secs, 0);
console.log(SCENE + ': ' + SHOTS.length + ' shots, ' + total.toFixed(1) + ' s planned. Flow clips in: ' + SHOTS.filter(s => s.flow).length + ' of ' + SHOTS.length + '.');
if (!JOIN_ONLY) {
  const todo = want.filter(s => !fs.existsSync(path.join(s.dir, 'api.mp4')));
  const asked = todo.reduce((a, s) => a + Math.max(4, Math.ceil(s.secs)), 0);
  console.log(todo.length + ' to make with the Gemini API, about ' + asked + ' s of video: roughly $' + (asked * 0.07).toFixed(2) + '–' + (asked * 0.1).toFixed(2) + ' at ' + RES + ' (an estimate — Google bills the real length; check its pricing page).');
  let made = 0, failed = 0;
  for (const s of todo) {
    console.log('Shot ' + s.n + ' (' + s.secs + ' s planned)');
    try { await makeShot(s, path.join(s.dir, 'api.mp4')); if (!DRY) made++; }
    catch (e) {
      if (e.quota) { console.log('  … no quota — waiting a minute and trying shot ' + s.n + ' once more'); await sleep(65000);
        try { await makeShot(s, path.join(s.dir, 'api.mp4')); made++; continue; } catch (e2) { console.log('  ✗ ' + e2.message + '\n  Stopped: the key has no video quota left (see tools\\video\\omni.ps1 -Test).'); process.exit(1); } }
      failed++; console.log('  ✗ ' + e.message);
    }
  }
  if (DRY) process.exit(0);
  console.log(made + ' made now, ' + failed + ' failed.');
}
const secs = SHOTS.map(s => s.secs);
if (SHOTS.every(s => fs.existsSync(path.join(s.dir, 'api.mp4')))) { join(SHOTS.map(s => path.join(s.dir, 'api.mp4')), secs, path.join(DIR, SCENE + '_api.mp4')); console.log('✓ The Gemini API version: video_requests\\flow\\' + SCENE + '\\' + SCENE + '_api.mp4'); }
else console.log(SHOTS.filter(s => !fs.existsSync(path.join(s.dir, 'api.mp4'))).length + ' shot(s) still to make — run the same command again.');
if (SHOTS.every(s => s.flow)) { join(SHOTS.map(s => s.flow), secs, path.join(DIR, SCENE + '_flow.mp4')); console.log('✓ The Flow version, joined the same way: video_requests\\flow\\' + SCENE + '\\' + SCENE + '_flow.mp4'); }
else console.log('The Flow version is not joined: ' + SHOTS.filter(s => !s.flow).map(s => s.n).join(', ') + ' have no Flow clip in their folder yet.');
console.log('Tell Claude — the two go side by side in the Lab.');
