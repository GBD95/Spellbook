# JavaScript Game Development — Study Plan

**Your profile:** comfortable with JavaScript · new to games · exploring a mix of genres · ~10 hrs/week
**Total length:** ~4 months (17 weeks), then ongoing
**Weekly rhythm:** ~6 hrs learning + building the week's concept · ~4 hrs on the running project

The plan is deliberately project-first. You already know the language, so the fastest way to learn games is to keep shipping tiny complete games and increasing their complexity. Every phase ends with something playable.

**Scope:** 2D only, via raw Canvas → Phaser → Pixi.js. No 3D / Three.js.

**Status legend:** ✅ done · 🟡 in progress / partial · ⬜ not started

---

## Where you actually are right now (audit of this folder)

| Thing you built | Where | Status |
|---|---|---|
| Canvas basics, drawing | `basics/canvas` | ✅ |
| Bouncing ball (velocity + wall bounce) | `basics/bounscing-ball` | ✅ |
| Paint brush (mouse input) | `basics/paintBrush` | ✅ |
| Particle systems (2 versions) | `basics/particleEffect`, `basics/particleEffectOptimized` | ✅ built, ❌ not actually optimized — see Phase 4 |
| Sprite-sheet animation | `javascriptGameDev/ShadowDog` | ✅ |
| 4 enemy movement patterns | `javascriptGameDev/Enemy1–4Movement` | ✅ |
| Parallax scrolling background | `javascriptGameDev/ParallaxBackground` | ✅ (bug: `gameFrame--` on an undeclared variable) |
| **Tetris** — grid logic, rotation, line clears, next-piece preview, score, game over, **delta time** | `javascriptGameDev/Tetris` | ✅ your strongest project |
| Pong | `javascriptGameDev/Pong` | 🟡 ball + wall bounce only. Missing: keyboard input, paddle movement, paddle↔ball collision, scoring, serve/reset |
| Space Invaders | `javascriptGameDev/spaceInvaders` | 🟡 empty canvas setup only (8 lines) |
| Samurai game | `javascriptGameDev/Samurai` | 🟡 assets downloaded (sprites + 4 music tracks), zero code |
| Phaser hello-world | `Phaser.js/PhaserBasics`, `template/phaserCdn` | 🟡 config + one text line |
| Phaser falling-objects tutorial | `Phaser.js/phaser-4-falling-objects...` | 🟡 preload + game scene, only draws a background |
| Generative art: fractals, particle gallery | `generativeart/` | ✅ |

**Honest read:** Phase 1 (raw Canvas) is ~80% done — Tetris alone proves the game-loop, state, input and grid-collision skills. Phase 2 (Phaser) has barely begun. Phases 3–5 untouched.

### Priority track — if a CV/interview is the near-term goal

Do these in this order, not the calendar order below:

1. **Finish Pong** (2–3 hrs). It is 60% written and it's embarrassing to leave a half-Pong in a portfolio folder.
2. **Phase 4 — Assets & Optimization** (jump ahead; this is what the company is asking about).
3. **Phase 2 — Phaser**, one finished small game.
4. **Deploy something** (Phase 6). A live link beats three local folders.

---

## Phase 0 — The Game Dev Mental Model (Week 1) — ✅ mostly done

Before any framework, internalize the loop that every game runs on. This is the single biggest conceptual jump from web dev to game dev.

**Concepts**
- ✅ The **game loop**: `update()` then `render()`, forever, via `requestAnimationFrame`.
- 🟡 **Delta time**: why you multiply movement by elapsed time so the game runs the same speed on every machine.
  → You did this in Tetris (`lastTime` / `dropCounter`), but **every other project moves by a fixed amount per frame** (`ball.x += ball.dx`, `this.x -= this.speed`, `gameFrame++`). On a 144 Hz monitor those all run 2.4× too fast. Make delta time the default, not the exception.
- ✅ **State vs. rendering**: the game is data; the screen is just a drawing of that data each frame.
- ✅ **Coordinate systems**: the canvas origin is top-left, y grows downward.

**Do this**
- ⬜ Take one existing project (Pong is ideal) and convert it from per-frame movement to per-second movement with delta time. Speeds become "pixels per second", and you multiply by `dt`. Then throttle your browser to 30 fps in DevTools and confirm the ball still crosses the screen in the same real time.

**Resources**
- MDN: "Anatomy of a video game" and the 2D breakout Canvas tutorial.
- Article: "Fix Your Timestep!" by Glenn Fiedler (read for the idea, don't over-engineer yet).

---

## Phase 1 — Raw Canvas 2D (Weeks 2–5) — 🟡 ~80%

Build a few complete games using nothing but the Canvas 2D API. This forces you to understand what frameworks do for you later.

**Concepts**
- ✅ Drawing: shapes, images, sprites, text; clearing and redrawing each frame.
- 🟡 **Input handling**: keyboard state, mouse position, handling held keys vs. single presses.
  → Tetris uses `keydown` (fine for discrete moves). You have **not** yet done the held-key pattern: a `keys` object set on `keydown` / cleared on `keyup`, read every frame. Pong needs exactly this.
- ✅ **Sprite animation**: cycling frames from a sprite sheet on a timer.
- 🟡 **Collision detection**: ✅ grid collision (Tetris `collides()`), ✅ wall bounce. ⬜ AABB rect-vs-rect, ⬜ circle-vs-rect (ball vs paddle), ⬜ circle-vs-circle.
- 🟡 Simple **vector math**: position and velocity yes; ⬜ acceleration, ⬜ rotation, ⬜ normalising a direction vector.

**Projects**
1. 🟡 **Pong** — finish it: held-key input, both paddles, circle-vs-rect collision, angle change based on where the ball hits the paddle, scoring, reset after a point, simple AI or WASD for player 2.
2. ⬜ **Breakout** — a grid of bricks, ball physics, win/lose states, levels. (You already have Tetris' 2D-array thinking — reuse it for the brick grid.)
3. ✅ **Snake or Asteroids — Tetris counts as the grid-logic option.** But ⬜ **still build Asteroids**: it's the only thing here that teaches rotation, screen wrapping and thrust vectors, and none of your projects cover those.
4. ⬜ **Space Invaders** — you started the folder; it's the natural home for arrays of enemies, bullet spawning, and later object pooling (Phase 4).

**Milestone:** you can take a game idea and structure it as state + update + render without a tutorial. *(Tetris says you're basically there.)*

---

## Phase 2 — A 2D Framework: Phaser (Weeks 6–10) — 🟡 just started

Now that you know the manual way, adopt a framework so you stop reinventing physics and asset loading.

**Concepts**
- 🟡 **Scenes** (menu, game, game-over) and scene transitions. → You have `preload-scene` + `game-scene` from the tutorial project; no menu, no transitions.
- ⬜ The **arcade physics** engine: velocity, gravity, colliders, overlaps.
- ⬜ **Sprites & animations** managed by the engine.
- ⬜ **Tilemaps** (build levels in the Tiled editor and load them).
- ⬜ **Audio**: sound effects and music, with proper loading. → You already have 4 music tracks sitting unused in `Samurai/`.
- ⬜ **Cameras**: following the player, scrolling worlds.

**Project**
- ⬜ One **complete small game** with a menu, multiple levels, sound, and a win/lose loop. **Use the Samurai assets you already downloaded** — you have IDLE / RUN / ATTACK / HURT sprite sheets and music, which is exactly a side-scrolling platformer or an arena brawler. Aim for "small but finished."

**Milestone:** a polished, finished 2D game you'd actually let a friend play.

---

## Phase 3 — Architecture & "Juice" (Weeks 11–13) — ⬜

The gap between a student project and a game that *feels good* is mostly architecture and feedback.

**Concepts**
- **State machines** for entities (idle / running / jumping / dead). → Your ShadowDog already switches animation by a `playerState` string chosen from a dropdown. A state machine is the same idea, but the *game* decides the state and states control which transitions are legal.
- The **entity-component** pattern — composition over deep inheritance.
- **Game juice**: screen shake, particles, easing/tweening, hit-pause, anticipation. Watch the talk "Juice it or lose it."
- Separating game logic from rendering so it's testable.

**Do this**
- Go back to your Phase 2 game and add juice: particles on impact, screen shake on hits, eased UI transitions, better sound. Notice how much better it feels with zero new mechanics.

**Milestone:** you can explain why a game feels responsive, and reproduce that feeling.

---

## Phase 4 — Assets & Optimization (Weeks 13–15) — ⬜ **interview-critical, do this early**

This is the phase the studio is asking about. Web games live or die on two numbers: **how long until it's playable** (assets) and **how many milliseconds per frame** (optimization). Everything below is a thing you can be asked in an interview.

### 4A — The asset pipeline

**Image formats**
- PNG — lossless, alpha, big. Default for pixel art and UI.
- JPG — no alpha, small. Photographic backgrounds only.
- WebP — ~30% smaller than PNG with alpha, universally supported now. Should be your default for web.
- AVIF — smaller still, slower to decode, spotty in older engines.
- **The trap:** file size ≠ memory. The GPU stores textures decompressed as RGBA. A 2048×2048 atlas costs **16 MB of VRAM** whether the PNG on disk is 200 KB or 4 MB. `width × height × 4 bytes` — memorise that formula, it's a classic interview question.
- **Compressed textures** (Basis Universal / KTX2 → ASTC, ETC2, DXT): stay compressed *on the GPU*, cutting VRAM 4–8×. This is what real mobile web games ship.

**Sprite sheets / texture atlases**
- Why: every separate image is a separate HTTP request *and* a separate GPU texture bind. Packing them into one atlas turns hundreds of draw calls into one batch.
- Tools: TexturePacker (paid, standard), Free Texture Packer, Leshy SpriteSheet Tool, `spritesmith`. Phaser and Pixi both load atlas JSON directly.
- Details that separate juniors from mediors: **padding/extrusion** between frames (otherwise neighbouring pixels bleed in when filtering/scaling), **trimming** transparent whitespace, **power-of-two** dimensions, keeping frames that appear together on the *same* atlas so a scene needs few texture binds.
- Your `Samurai/Sprites/` folder (4 separate PNGs) is the perfect exercise.

**Audio**
- Formats: MP3 (universal), OGG/WebM (better ratio, no Safari legacy issues today). Ship one, maybe two.
- **Audio sprites**: all short SFX concatenated into one file, played by offset — same reasoning as a texture atlas. Howler.js does this.
- Short SFX → decode fully into memory. Music → stream, don't decode a 4 MB track into RAM.
- **Autoplay policy**: browsers block audio until a user gesture. Every web game needs an "unlock on first click/tap" step. Very common interview question.
- Your 4 Samurai tracks are ~several MB each — that alone would blow a first-load budget. One track, streamed, loaded *after* the game is playable.

**Fonts**
- WOFF2 + `font-display: swap` for HTML UI.
- **Bitmap fonts** (BMFont, Phaser `BitmapText`) for in-game text: it's just an atlas, so text costs the same as a sprite and needs no layout.

**Loading strategy** — this is where you win the interview
- A **preload scene with a progress bar**: nothing is more obviously "I've shipped a web game" than this.
- **Critical path first**: load only what the first screen needs, then load level assets in the background or per level.
- Budget: aim for a **first playable under ~5 MB**, ideally under 2 MB. Measure it in the Network panel.
- CDN + long cache headers + **hashed filenames** (`sprite.a3f9c1.png`) so you can cache forever and still ship updates.
- Service worker for instant repeat visits.
- Build step: Vite, minification, tree shaking, Brotli/gzip, image compression in CI (`sharp`, `imagemin`), atlas generation as a build script — not by hand.

### 4B — Runtime optimization

**The frame budget**
- 60 fps = **16.6 ms per frame**. Your JS, physics, and rendering all fit in that, minus what the browser needs. 120 Hz devices give you 8.3 ms. Say this number out loud in an interview.

**Measure before you touch anything**
- Chrome DevTools → **Performance** panel: record 5 seconds, look at the flame chart, find the long tasks and the yellow (scripting) vs purple (rendering) split.
- **Memory** panel + heap snapshots: rising sawtooth = allocations per frame = GC pauses = stutter.
- **Spector.js**: inspect WebGL draw calls frame by frame.
- Phaser/Pixi built-in stats, or `stats.js` for an FPS meter.
- The correct interview answer to "how would you optimize this game?" is always **"first I'd profile it"** — never a list of tricks.

**Draw calls & batching (WebGL: Phaser, Pixi)**
- The GPU is fast; *talking to it* is slow. One draw call with 1000 sprites from one atlas ≫ 1000 draw calls.
- What **breaks** a batch: switching texture, switching blend mode, applying a filter/shader, a mask. Sorting sprites so same-texture sprites are drawn consecutively is a real optimization.
- Pixi's `ParticleContainer` exists exactly for "thousands of sprites, one texture, no fancy features".

**Canvas 2D specifics (your current projects)**
- State changes (`fillStyle`, `strokeStyle`, `beginPath`) cost real time — group draws by style instead of setting them per object.
- Draw at **integer coordinates** (`Math.round`) — subpixel positions force expensive anti-aliasing.
- **Pre-render static things once to an offscreen canvas**, then blit — never redraw a static background procedurally every frame.
- **Layer canvases**: background on one canvas that redraws rarely, actors on another that redraws every frame.
- Avoid `shadowBlur`, avoid scaling images every frame (pre-scale them once).
- `devicePixelRatio`: rendering at DPR 3 on a phone is **9× the pixels**. Cap it at 2 (or 1) for a performance win nobody sees.

**Memory & garbage collection**
- **Allocate nothing in the game loop.** No `new`, no `{}`, no `[]`, no closures, no string concatenation per frame. Every allocation feeds the GC, and a GC pause is a dropped frame.
- **Object pooling**: pre-create bullets/particles/enemies, reuse dead ones instead of `new` + `splice`. This is *the* canonical web-game optimization and the one interviewers name-check most.
- Reuse vector objects instead of returning new ones from math helpers.
- Remove event listeners and stop tickers when a scene ends — leaked listeners keep whole scenes alive.

**Algorithmic**
- **Spatial partitioning** (uniform grid or quadtree) so collision checks stop being O(n²): only compare objects in the same or adjacent cells.
  → Your `basics/particleEffectOptimized/index.js` is literally the textbook case: an inner loop over every other particle (O(n²) ≈ 45 000 distance checks per frame at 300 particles) **plus a `console.log` inside the loop** (300 logs/frame — DevTools alone will tank the frame rate). Fixing that file is a perfect portfolio story.
- **Broad phase → narrow phase**: cheap AABB test first, expensive precise test only for pairs that pass.
- **Culling**: don't update or draw what's off-screen.
- **LOD / throttling**: distant or numerous entities update every 2nd or 4th frame.

**Timing**
- Delta time (variable step) vs **fixed timestep with an accumulator** (deterministic physics, no tunnelling).
- **Clamp `dt`**: after an alt-tab, `dt` can be 5 seconds, and everything teleports through walls. Cap it (~100 ms) or you get the "spiral of death".
- Decouple physics rate from render rate; interpolate for smoothness.

**Mobile & real-world**
- Thermal throttling: a phone that renders 60 fps for 2 minutes drops to 40 when it heats up. Budget for the *sustained* frame rate.
- Render at a lower internal resolution and upscale — the cheapest big win on mobile.
- `requestAnimationFrame` pauses when backgrounded; handle `visibilitychange` so the game pauses instead of accumulating a huge `dt`.
- Move heavy non-rendering work (pathfinding, procedural generation, level loading) to a **Web Worker**, or WASM for real number crunching.
- Don't animate DOM UI over the canvas — layout/paint on the main thread steals your frame budget.

**Canvas 2D vs WebGL — when each wins**
- Canvas 2D: simple scenes, lots of vector drawing, fewer than a few hundred sprites, zero setup.
- WebGL (Pixi/Phaser): thousands of sprites, shaders/filters, particles, anything where fill rate matters.

### Do this (concrete, using files you already have)

1. ⬜ **Fix and measure `particleEffectOptimized`.** Record FPS at 300, 1000 and 3000 particles. Then (a) remove the in-loop `console.log`, (b) fix the inner loop's start index, (c) add a uniform spatial grid. Write the before/after numbers in a `README.md` in that folder. **This is your interview story with real numbers.**
2. ⬜ **Add object pooling** to Space Invaders (bullets) or a particle burst — measure heap allocation in the Memory panel before and after.
3. ⬜ **Pack the Samurai sprites into one atlas** with Free Texture Packer, load it in Phaser, and note how the request count and texture binds change.
4. ⬜ **Build a preload scene with a progress bar** in the Phaser project, and load the music *after* the game is interactive.
5. ⬜ **Profile one finished game** in the Performance panel and write 5 lines on where the frame time actually goes.
6. ⬜ **Set a budget** for your Phaser game: first-playable under 2 MB, 60 fps on a mid-range phone. Check both in DevTools (Network + CPU throttling 4×).

### Interview questions you should be able to answer cold

- What's your frame budget at 60 fps? Where does it go?
- How much VRAM does a 2048×2048 RGBA texture use, and why doesn't the PNG size matter?
- What is a draw call, and what breaks batching?
- Why a texture atlas? What are padding and trimming for?
- What is object pooling and what problem does it actually solve? (Answer: GC pauses, not CPU speed.)
- Your collision code is O(n²). How do you make it faster without changing the game?
- Delta time vs fixed timestep — when do you need which? What happens after an alt-tab?
- How would you get a 40 MB game down to a 3 MB first load?
- Why doesn't audio play until the user clicks?
- How do you find out *why* a game stutters? (Profile. Then answer.)
- What would you change to make a desktop web game run on a mid-range Android phone?
- WebP vs PNG vs compressed textures — which for what?

**Milestone:** you can take any of your games, profile it, name the bottleneck, fix it, and state the improvement in numbers.

---

## Phase 5 — Pixi.js: Rendering & Your Own Engine Layer (Weeks 16–18) — ⬜

Phaser hands you a whole engine. Pixi hands you only a very fast WebGL renderer and gets out of the way. This phase is about understanding the rendering layer underneath a framework, and about assembling your own game structure from parts.

**Concepts**
- **Stage & display list**: containers, sprite hierarchies, local vs. global transforms.
- **Why WebGL is fast**: the draw call, batching, texture atlases, and what actually kills performance. *(You'll already know this from Phase 4 — Pixi is where you see it directly.)*
- **Ticker** and how Pixi's loop compares to the one you hand-wrote in Phase 0.
- **Filters and shaders** — Pixi's real superpower, and the direct bridge to your generative art work in `generativeart/`.
- **Particle systems** for effects at scale — a direct upgrade path for your `basics/particleEffect*` work.
- Bolting on what Pixi omits: physics via **Matter.js** or **planck.js**, plus your own scene/state management from Phase 3.

**Project**
- A game or interactive piece where the *visuals* are the point — heavy particles, shader filters, thousands of sprites on screen. Reusing your fractal and particle work is a good move here.

**Milestone:** you understand what a framework does for you, and can choose Phaser vs. Pixi per project instead of by default.

---

## Phase 6 — Ship & Iterate (Week 19 onward) — ⬜

Knowledge sticks when you finish and release. This phase never really ends.

**Do this**
- **Deploy what you already have** — Tetris is portfolio-ready today. GitHub Pages takes 10 minutes. Do it before you build anything new.
- Build a **capstone** game in whichever stack clicked most — bigger than anything before, but still scoped tight.
- **Publish to itch.io** (the home of indie web games). Make it playable by a link.
- **Enter a game jam** — Ludum Dare, GMTK Jam, or any itch.io jam. A weekend jam teaches scoping and finishing better than months of tutorials.
- Get feedback, iterate, repeat.

---

## Core Resources (bookmark these)

- **MDN Web Docs** — authoritative Canvas and game tutorials.
- **Phaser docs + examples** (or Kaplay docs) — the example gallery is gold.
- **Pixi.js docs + examples gallery** — plus Matter.js docs for the physics you'll bolt on.
- **itch.io** — to publish and to study other web games.
- **Tiled** (level editor), **Aseprite** (pixel art), **TexturePacker / Free Texture Packer** (atlases), **Howler.js** (audio sprites).
- **web.dev** + Chrome DevTools docs — the performance material behind Phase 4.
- Talks worth watching: "Juice it or lose it," and Game Maker's Toolkit (YouTube) for design thinking.

## How to keep yourself honest

- **Finish before you start.** You have five folders with a canvas and no game in them. Each unfinished project is a small debt.
- **Ship every phase.** A finished tiny game beats an unfinished ambitious one, every time.
- **Scope down, then down again.** Beginners' #1 failure is too-big projects.
- **Write the numbers down.** Every optimization you do, record before/after. That's what you show an interviewer.
- **Read others' code** — most web games on itch.io let you view source.
- **Keep a devlog** — even a few lines per session compounds fast.

---

*Suggested pacing if you want it tighter or looser: at ~10 hrs/week this is ~4–5 months. Halve your hours and it doubles; the order stays the same. The phases matter more than the calendar — and if an interview is close, run the Priority track at the top instead.*
