# 117 — The looks deep dive: making Zeldara more visually appealing (shading, light, motion, engines)

Kris (round 154): "what are ways we could make zeldara more visually appealing? i'm thinking all the way from adding in shading and more moving sprites all the way to rebuilding it off of the godot engine or things like that. deep deep dive analyses into all relevant options, and come up with proposals, recommendations, and paths for accomplishing, including things like installing game design platforms like godot".

The Lab's "Round 154" tab has the before/after pictures and a pick for each proposal.

**Numbers.**
- Measured: anything taken from the repo, the test runs or the prototypes in this round.
- Vendor: anything quoted from the engine and tool makers, as of December 3, 2026.
- *Estimate:* anything in italics.

---

## 1. Where the game's look stands today (measured)

| | |
|---|---|
| Code | 369 JS files, 47,517 lines, 8.65 MB of source |
| Engine | **Phaser 3.60** (released 2023) is the default. The build has had a Phaser 4 switch since round 18 (`node build.mjs --engine=4`, or `?engine=4` on any page), pinned at **4.2.1** |
| Assets | 776 MB in total |
| Painted scenery | 223 MB, 551 files |
| Character atlases | 127 MB, 93 pages |
| Audio | 322 MB |
| Story frames | 69 MB |
| Video | 26 MB |
| Characters | 542 painted characters, 8,289 frames, 4,266 animation clips |
| **Frames per clip** | **median 2, mean 1.94**. 1,546 clips are a single frame, 2,035 have two, 600 have four. Only 6 clips (the hero's walks) have six |

How the game draws today:
- Painted pictures, plus 109 additive "glow" images, 14 particle emitters, 338 tweens and 109 drawn-graphics layers.
- **No lights, no shaders, no post-effects, no normal maps.** Not one Light2D, preFX, postFX or shader anywhere in the code.

Each picture is painted well. The scene as a whole looks flat, for three reasons:

1. **No light.** A brazier, a lamp or the World Tree glows only as an additive smudge on top. Nothing around it is lit, and corners are never dark. The feast hall's seven fire takes were all fighting this: fire drawn *on* the painting rather than light coming *from* it.
2. **Little motion.** Most characters have 1–2 frames per action. Standing still, they are frozen.
3. **No colour grade or atmosphere.** Every realm shows its paintings at face value. The village green reads washed out and the dungeons evenly lit.

---

## 2. The options, from cheapest to biggest

### 2.1 Phaser 4 — what we already have, switched on (recommended foundation)

Phaser 4 launched in April 2026. 4.2.0 came out on June 19, 2026; we pin 4.2.1. It replaces 3.60's pipelines with a new renderer.

**What it gives us (vendor docs and the package's own skill files):**

- **Lighting on almost any object** with `setLighting(true)`.
  - `setSelfShadow(on, penumbra, flatThreshold)` makes **shadows from the painting's own light and dark detail**, so our painted art gets relief **without normal maps**.
  - Normal maps are supported as well, adjustable with the `NormalTools` filter.
  - Point lights with height (`light.z`). Cone lights since 4.2 (`addConeLight`).
- **Filters per object or per camera.** Every one below exists today; none needs custom shader code:
  - colour: ColorMatrix (contrast, saturation, warmth), GradientMap;
  - light: Bloom (`Actions.AddEffectBloom`), Glow, Shadow;
  - framing: Vignette, Tilt-shift, Bokeh;
  - motion: Displacement (water, heat shimmer), Barrel;
  - utility: Blur, Pixelate, Quantize, Wipe (transitions), Mask.
- **New objects:**
  - `Noise` (procedural fog, water and clouds; it can also output a normal map);
  - `Gradient`;
  - `SpriteGPULayer` (thousands of sprites in one draw call);
  - `TilemapGPULayer`.

**Port status, measured this round:**

| | |
|---|---|
| Direct calls that don't exist in v4 | **4**, routed through the existing `ZENG` shim (it works on both engines) |
| Real v4 bug, fixed (`07-site-art.js` `gpuTex`) | Phaser 4 uploads a texture the first time it is drawn. The game emptied each canvas the moment it was handed over, a round-44 memory saver. Under v4 that left **every building, tree, stone and ground piece of the world invisible**. The canvas is now emptied after two frames have drawn |
| Suites passing on v4 | 154 6/6, 153 9/9, 152 8/8, 151 9/9 (one timing flake), 150 14/14, 149 11/11, 147 98/98, 146 18/18 |
| What is still unchecked | A full visual sweep of every scene type on v4: each realm, every interior, every site kind, the islands, sky, volcano, boss arenas, cut-scenes, the title |

- Vendor estimate for the migration: "a few hours" for standard-API games.
- *Our estimate: 2–4 working sessions, because of the visual sweep, Safari checks and performance on your PC.*

**Prototypes built this round** (`src/js/27zzu-looks154.js`, all off until you pick):

| Look | What it does | Engine |
|---|---|---|
| **grade** (every outdoor camera) | Contrast +9 %, colour +12 %, 3 % warmer light, a soft vignette, bloom only on the brightest things (lava, crystals, the runestone). Threshold 0.9, so the painted grass does not glow | v4 |
| **hall** (the feast hall) | 17 lights: 14 braziers and 3 along the hearth, flickering with the flames. Ambient light at about a third. The painting's own relief self-shadowed. Grade plus a deeper vignette. The corners and ceiling fall into shadow, and pools of warm light sit round each brazier | v4 |
| **torch** (inside sites) | The room dim and blue-grey; you carry a warm light 260 px wide; walls and props self-shadow | v4 |
| **alive** (the life layer) | Characters breathe when standing (±2 % height), bob when walking, trees and grass lean in the wind | v3 **and** v4 |

**Performance.**
- A lit object can't batch with unlit ones. That is the vendor's note.
- The rule we'd follow: light the backgrounds, the characters and big props, and leave UI and small glows unlit.
- The headless test browser renders in software, so it can't measure your GPU.
- *Before switching any look on for good we need an FPS readout on your PC, aiming at 60 fps with headroom.*

### 2.2 Art-direction fixes (no engine work)

- **One light direction.** Ask every new painting for light from the upper left, as most already have. Re-paint the outliers.
- **Contact shadows** under every standing character and prop. Part of this exists already as the soft shadow under painted props.
- **A colour script per realm**, done as a grade per realm (the **grade** look, with one setting per realm):
  - Gildenmark warm gold;
  - Wetlands misty teal;
  - Highlands cool and crisp;
  - Cinderheim ember;
  - Asgard pale gold.

  Round 145's tints (`ZR145B.GRADE`) are the start of this; on v4 they become real colour grades.

### 2.3 Motion — the biggest visible gap

A median of 2 frames per clip is the single most visible difference from a polished 2D action game. Those use 6–12 frames for a walk and 4–8 for an idle. Five ways to close it, best value first:

1. **The life layer (procedural, both engines).**
   - Breathing, walking bob, squash on landing and stretch on a hit, a lean when turning, wind sway, cloth and hair flutter (two-part sprites).
   - No new paintings.
   - *Estimate: 1–2 sessions for every character and plant. It roughly halves the "frozen" feel.*
2. **In-between frames from what we have.**
   - Cross-fades between the 2 frames (the trick used for the fire and the title).
   - Or optical-flow in-betweens made offline (Python, OpenCV), giving 2→6 frames.
   - Fine for idles and breathing, mushy for big poses.
   - *Estimate: 1 session for the tool. Quality varies; to be tested on 10 characters first.*
3. **Video-to-frames from the painted sprite itself.**
   - Give an image-to-video model the character's own painted frame on a flat key colour, with "breathing idle" or "walk cycle, side view, locked camera".
   - Key out the background and sample 8–12 frames.
   - The art stays itself because the video starts from it.
   - We already run the Flow clip pipeline for cut-scenes.
   - *Estimate: a pilot on the hero and the twin in 1 session. Cost per clip depends on the video service.*
4. **AI sprite animators.** Ludo.ai's Sprite Generator, per the vendor:
   - 641 animation presets, 8 directions, up to 64 frames per sheet;
   - can start from our own art;
   - exports TexturePacker JSON for Phaser, and optional matching normal maps;
   - "free to start"; the price isn't shown.

   *Worth one trial on 3 monsters; the risk is style drift away from our painter.*
5. **Skeletal animation (Spine).**
   - Cut a painted character into parts (head, arms, cloak) and animate them with bones and meshes.
   - Smooth at any frame rate, with blending between actions.
   - Spine prices on the vendor page: Essential **$69** (list $99, no meshes); Professional **$379** (list $449, meshes and IK). Future updates are included.
   - Phaser 4 uses Esoteric's official Spine runtime; the bundled plugin is no longer updated.
   - Cutting parts is hand work. *Estimate: 2–4 hours per character.*
   - So: **only the hero, the twin, the companions and the bosses** (about 40).
   - Painting more frames with our current painter (`paint.ps1`) works too, but the title animals showed how hard frame-to-frame consistency is. *Painting 6 more frames for all 4,266 clips would be ~25,000 pictures.*

### 2.4 Normal maps (more light detail than self-shadow)

Self-shadowing on Phaser 4 gives most of the relief for free. Full normal maps add real-looking light direction and highlights:

| Tool | What it is |
|---|---|
| **Laigter** | Free and open source, and recommended by Godot's own docs. Makes normal, specular and occlusion maps from a sprite. It is an app, so a batch of 551 scenery pictures is slow by hand |
| **SpriteIlluminator 3.0** (CodeAndWeb) | AI normal-map generation plus brushes, with a live light preview. Windows, macOS and Linux; price not shown |
| **Our own Python pass** | A height guess from brightness, Sobel to a normal map, a little blur. Automatic for all 551 scenery pictures and 8,289 frames. *1 session; quality "good enough" for soft light, to be checked by eye* |

*Recommended:* self-shadow first. Normal maps only for the pieces players look at longest (the hero, the twin, the feast hall, the title), made with SpriteIlluminator or Laigter.

### 2.5 Rebuilding on Godot

**Facts:**
- **Latest stable: Godot 4.7.2**, August 18, 2026. 4.8 reached rc1 on November 27, 2026.
- Godot's 2D renderer has:
  - PointLight2D and DirectionalLight2D;
  - **LightOccluder2D**: real cast shadows from walls and props, with soft filters;
  - normal and specular maps through CanvasTexture, and CanvasModulate for ambient light;
  - GPU particles, a shader language, Skeleton2D and AnimationPlayer;
  - native desktop, mobile and console exports.

**The web limits that matter for us** (Godot's own export docs):
- Web exports use only the Compatibility renderer (WebGL 2). **No WebGPU.**
- **C# projects cannot export to the web.** It would have to be GDScript.
- Single-threaded export is the default since 4.3. Threaded export needs special server headers, or the game does not start.
- Web audio "Sample" mode has no AudioEffects, reverb or doppler.
- Safari "has several issues with WebGL 2.0"; Chromium or Firefox are recommended.

**What a rebuild means for Zeldara:**
- Rewrite all 47,517 lines from JS to GDScript.
- Rebuild every HTML overlay (dialogs, the Tome, shops, the site screen, the tapestry) as Godot Controls.
- Rebuild the build, the Lab hookups, the 9 test suites and the painted-asset intake.
- The paintings carry over unchanged.
- *Estimate, very rough: 6–12 months of rounds at our pace before it matches today's game, during which nothing new ships.*

**The visual gain over Phaser 4** is mainly occluder shadows (walls blocking light) and better tooling. Phaser 4 already gives lights, self-shadow, normal maps and filters in the browser.

**Verdict.** Not now. Reconsider if the goal becomes a Steam, console or native mobile release. Then Godot's exports, editor and tooling would earn the rewrite.

**A cheap way to find out:**
- A one-scene **Godot spike**: the feast hall with its painting, 17 lights, occluders and the drawn fire.
- Compared side by side with the Phaser 4 hall, and exported to the web to check size and Safari.
- *Estimate: 1–2 sessions.*

### 2.6 Other engines, briefly

| Engine | Verdict |
|---|---|
| PixiJS | A renderer, not a game engine: we'd rebuild scenes, input and tweens ourselves, with no visual gain over Phaser 4 |
| Defold | Lua; tiny web builds; a full rewrite |
| Unity 6 | C#; heavy web builds; a full rewrite |
| Construct, GameMaker | Editor-first; poor fit for a 47k-line code base |

None beats "Phaser 4 plus better art and motion" for a browser game we already have.

### 2.7 Using Godot or Blender as *tools*, not the engine

- Render 3D-modelled bosses or props to sprite frames with consistent light, from 8 directions, at any frame count.
- The look would differ from the painted art unless the models are painted to match.
- *Worth it only for a few huge bosses.*

---

## 3. Recommendation and path

1. **Phase 1 — Phaser 4 by default** (*2–4 sessions*).
   - Full v4 test pass and a screenshot sweep of every scene type, compared with v3 picture by picture.
   - Fix what differs.
   - An FPS readout (`?fps=1`) to check on your PC.
   - Then flip the default to 4, keeping `?engine=3` for a few rounds.
2. **Phase 2 — Light and atmosphere** (*3–5 sessions*), in your picked order:
   - the feast hall lit;
   - dungeon torchlight;
   - a grade per realm;
   - day and night with real lamp light (the village already lists its lamps);
   - water and heat shimmer with Displacement;
   - fog and mist with Noise;
   - weather.
3. **Phase 3 — Motion** (*ongoing*):
   - the life layer everywhere (*1–2 sessions*);
   - then the video-to-frames pilot on the hero and the twin, against Ludo on 3 monsters, and pick the winner;
   - Spine only for bosses and the cast, if you want them truly fluid.
4. **Phase 4 — Normal maps** where the camera lingers.
5. **Optional — the Godot spike**, only if a native release becomes a goal.

## 4. Installing and getting the tools

| Tool | How | Notes |
|---|---|---|
| Phaser 4 | Nothing to install. Build with `node build.mjs --engine=4`, or open any page with `?engine=4` | The tests run it with `ZELDARA_ENGINE=4` after `npm pack phaser@4.2.1` into `tests/.phaser4` (done in the cloud this round) |
| Godot 4.7.2 (Windows) | `winget install -e --id GodotEngine.GodotEngine`, or the zip from godotengine.org | The Godot editor is one program, no installer needed. Export templates come from the editor (*Editor → Manage Export Templates*). Use the standard, GDScript build (the .NET build can't export to the web) |
| Laigter | Free from the author's itch.io page (azagaya) | |
| SpriteIlluminator | From codeandweb.com | |
| Spine | esotericsoftware.com | Essential $69, Professional $379 |
| Ludo.ai | Web app | Free to start |

---

Not legal or financial advice: the prices above are as the vendors list them today, and they change.
