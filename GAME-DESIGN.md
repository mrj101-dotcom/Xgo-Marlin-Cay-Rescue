# Marlin Cay Rescue — Game Design Document

**Version:** 1.1.0 — single-file HTML5 game (`game.html`, ~31 KB) — Google Play ready (see `google-play-pack.md` and `android-wrapper/BUILD.md`)
**Genre:** 2D top-down island survival-rescue
**Platform:** any modern browser, phone-first (375 px)

## 1. Concept

A 2D island survival / rescue game — deliberately different from the studio's other two games. Ned Kelly is a third-person outback shooter; Coastal Legends is a coastal-city crime game with cars, wanted stars and heists. *Marlin Cay Rescue* has no guns, no cars, no crime and no shooting: the player is a ranger, the goal is to help people, and the only defensive tool is a flare that scares creatures away.

The core loop is short and readable on a phone: **move → collect supplies → rescue walkers → survive creatures → reach the lighthouse.** One level takes roughly 1–3 minutes. Six levels make a complete run of about 10–15 minutes.

**Design pillars**

1. **Help, don't harm.** Points come from rescuing people and collecting supplies, never from defeating enemies.
2. **Readable at a glance.** A slim HUD, one objective line, and a gold arrow pointing at the nearest unfinished objective — no map to study mid-run.
3. **Phone-first.** Thumbstick + one big action button, no overlap, no horizontal scroll, safe-area padding.
4. **Honest and original.** Code-drawn art, original characters and story, in-game points only — no real money, no store, no gambling.

## 2. Protagonist

**Tilly Banks, 26 — volunteer island ranger of Marlin Cay.**

- Look (fixed across all levels, code-drawn): navy ranger shirt, dark hair under a yellow ranger hat band, tan skin, "TILLY" name tag. She is always drawn top-down as a small round figure — head, shoulders, hat band — so she reads clearly at phone size.
- Character: calm, practical, kind. She knows the island's tracks, tides and weather, and she does not panic when the radio dies — she walks the island instead.
- She carries a rescue pack (supplies), a flare, and a hand-drawn island map. No weapons.

## 3. Story

Marlin Cay is a fictional island off the Queensland coast — palm groves, rock pools, mangroves, a ridge, and a lighthouse on the summit. The island is invented; it is not a real place and the story is not based on a real event.

**Opening:** Cyclone Brolga (an invented storm) crosses the island overnight. It knocks out the radio mast, scatters the supply crates Tilly had cached along the tracks, and strands a handful of bushwalkers in different parts of the island. The ferry cannot cross until the weather clears.

**The run:** Tilly walks the island from the beach landing to the lighthouse summit, level by level, collecting the scattered crates and bringing each stranded walker back to safety (in gameplay: reach the walker). As she climbs, the weather worsens — storm gusts arrive on the ridge and the summit.

**Ending:** On Level 6 Tilly reaches the lighthouse, relights the beacon with the last of the supplies, and the light calls the mainland for help. Every walker is safe. Final screen: "The lighthouse shines!"

**Tone:** warm, lightly tense, never grim. Walkers wave and say thank you with a "!" — there is no injury detail and no failure scene beyond "out of lives — try again".

## 4. Setting — Marlin Cay (fictional)

| Area | Levels | Look (code-drawn) |
|---|---|---|
| Beach Landing | 1 | Pale sand, turquoise water strip at the top, scattered shells |
| Palm Grove | 2 | Green grass, palm trees (trunk + fronds) |
| Rock Pools | 3 | Sandy ground, darker water, grey rocks |
| Mangrove Maze | 4 | Darker green, dense mangrove roots and trunks |
| Storm Ridge | 5 | Dry ridge ground, rocks, gust warnings |
| Lighthouse Summit | 6 | Sandy summit, the lighthouse drawn top-right, beacon to light |

Each level re-tints the same top-down island layout (ground colour, water colour, obstacle density) so levels feel distinct without new assets.

## 5. Levels (6, increasing difficulty)

| # | Name | Crates | Walkers | Snakes | Crabs | Enemy speed | Rocks | New challenge |
|---|---|---|---|---|---|---|---|---|
| 1 | Beach Landing | 3 | 1 | 2 | 0 | 0.55 | 7 | Tutorial pace |
| 2 | Palm Grove | 4 | 1 | 3 | 1 | 0.65 | 9 | First stone crab |
| 3 | Rock Pools | 4 | 2 | 3 | 2 | 0.75 | 11 | Two walkers |
| 4 | Mangrove Maze | 5 | 2 | 4 | 2 | 0.85 | 13 | Dense obstacles |
| 5 | Storm Ridge | 5 | 2 | 5 | 3 | 0.95 | 15 | **Storm gusts** |
| 6 | Lighthouse Summit | 6 | 3 | 6 | 3 | 1.05 | 17 | Fastest, gusts, 3 walkers |

- **Win a level:** collect every crate **and** rescue every walker. A health bonus (+remaining HP + 50) is added to the score.
- **Lose a life:** HP reaches 0. You respawn at the beach end of the same level with full HP. Lose all 3 lives and the run ends (game-over screen, retry from Level 1).
- **Win the game:** finish Level 6. The beacon lights and the win screen shows final score, shells and lives left.
- **Unlocks:** finishing a level unlocks the next one in the main-menu level select, saved on the device.

## 6. Mechanics

- **Movement:** top-down, free 8-direction movement. Base speed 135 px/s; swift boots raise it 60% for 6 s. Player and enemies collide with rocks/palms/mangroves (circle push-out); the play area is clamped to the canvas.
- **Collecting:** walking over a crate (+50), shell (+10) or walker (+150) collects/rescues it automatically — no extra button, so touch play stays one-thumb + one button.
- **Enemies:** scrub snakes (fast chaser, 12 damage) and stone crabs (slow chaser, 18 damage) steer toward Tilly and damage on touch. Touch grants 1 s of invulnerability (with a blink) so one touch cannot drain all HP at once.
- **Flare:** Space or the FLARE button pushes every creature within ~95 px away. 2-second recharge; the button greys out while recharging. Flares do not damage creatures — they only create space.
- **Power-ups** (2 per level, random spots): first-aid (+30 HP), sun hat (damage shield, 6 s), swift boots (speed, 6 s).
- **Storm gusts** (Levels 5–6): every ~6 s a 2-second gust pushes Tilly sideways in a random direction. A warning shows 1.5 s before each gust so the player can brace (move against it or step away from creatures).
- **Objective arrow:** a gold arrow above Tilly always points at the nearest uncollected crate or unrescued walker, so the player is never lost.
- **Score:** shells +10, crates +50, rescues +150, level-complete bonus (HP + 50). Best score is saved on the device only.
- **Particles & feedback:** small sparkle bursts on pickup/rescue/hurt/flare, a level-intro banner (name + objective, ~2 s), and a flare shockwave ring.

## 7. Controls

| Action | Touch | Keyboard |
|---|---|---|
| Move | Left thumbstick | WASD / arrow keys |
| Flare | FLARE button (bottom-right) | Space |
| Pause / resume | II Pause button (top-left) | P |
| Restart level | — | R |
| Start from menu | — | Enter |
| Sound on/off | Sound button (top-right) | — |

Layout rules followed: joystick bottom-left, FLARE bottom-right (no overlap), HUD is one slim row at the top, overlays (menu / how-to / pause / level-complete / game-over / win) are centred cards over the play area, `viewport-fit=cover` with safe-area padding, `overflow-x: hidden`, canvas fluid at `width: 100%` up to 430 px.

## 8. Art style

- **All art is code-drawn on canvas** — no photos, no downloaded sprites, no copied assets. Sand, water, palms, rocks, crates, shells, walkers, snakes, crabs and the lighthouse are rectangles, circles, ellipses, arcs and paths.
- **Palette:** warm sand (#e8d28a), turquoise water (#3fa7c4 → #25607e as the storm builds), navy ranger shirt (#2e86ab), yellow accents (#ffb703 / #ffe9a8), orange danger (#ff6b35).
- **Characters:** simple top-down figures with a coloured body circle, head circle and one identifying mark (Tilly's yellow hat band, the walker's pink shirt and "!", the snake's green S-curve, the crab's orange body and legs).
- **No text in the art itself** except the small "TILLY" name tag, the "!" over walkers and the "BEACON" label — all drawn by code, all English.

## 9. Sound

Original WebAudio bleeps only — no music files, no copied audio. Short oscillator tones for pickup (660 Hz), shell (880 Hz), rescue (two-note rise), hurt (low sawtooth), flare (square blip), power-up, win (three-note rise) and lose. A mute toggle sits top-right; sound starts only after a user gesture (browser autoplay rules), and all sound calls are wrapped so a missing AudioContext never crashes the game.

## 10. Technical notes

- **Single file:** `game.html` v1.0.0, ~30 KB — HTML + CSS + JS, zero dependencies, zero network requests.
- **Canvas:** internal 360 × 460, scaled by CSS. `requestAnimationFrame` loop; `update(dt)` is clamped (dt ≤ 0.05) so tab-switching cannot teleport the player.
- **State machine:** `menu → playing → paused / levelDone / over / win`. Exposed for testing as `window.__game` (`G`, `LEVELS`, `loadLevel`, `startGame`, `startLevel`, `nextLevel`, `update`, `flare`, `hurt`, `pauseGame`, `resumeGame`).
- **Storage:** best score and unlocked levels in `localStorage`, both reads/writes guarded with try/catch so blocked storage never breaks play.
- **v1.1.0 polish (Google Play):** auto-pause when the tab/app is hidden (`visibilitychange`), a screen-reader event log (`#eventLog`, `aria-live="polite"`) narrating crates/rescues/hurt/level results, a particle cap (120) for low-end phones, PWA `manifest.json`, `theme-color` meta, and a 67-check test suite in `test.js`.
- **Testing:** `node --check` on the extracted script passes; a 67-check jsdom suite (`test.js`) passes with 0 JS errors, run 6 times with a deterministic seeded RNG (movement, pickups, flare, damage/invulnerability/shield, pause/resume, auto-pause, level-complete, unlocks, gusts, game over, win, level select, HUD, mute, event log, Play-readiness structure). jsdom has no layout engine, so the no-horizontal-scroll result there is structural (CSS rules) — verify on a real phone before any store listing.

## 11. Honest limits

- Starter/demo game: 6 short levels, one island, two creature types, no online play, no leaderboards, no cloud saves.
- In-game shells/score are points only — no real money, no store, no purchases, no gambling.
- No screen-reader narration of canvas action and no colour-blind mode yet.
- Difficulty is tuned for casual play; there is no difficulty setting yet.

## 12. Future work (not promised, in priority order)

1. Real-phone viewport check at 375 px (thumbstick, FLARE, HUD, overlays) before any store listing.
2. Colour-blind-friendly creature markers (shape as well as colour). The screen-reader text log of events ("Rescued a walker — 2 of 3") is **done in v1.1.0**.
3. A difficulty setting (Calm / Breezy / Cyclone) that scales enemy speed and count.
4. One more creature (e.g. a rock-pool jellyfish that drifts rather than chases) and one more power-up (a compass that briefly highlights all objectives).
5. A seventh "Night Rescue" level reusing the lighthouse beam as a moving light.
6. Store capsule art and screenshots drawn from real gameplay (no mock-ups) if publishing on itch.io or Steam.

## 13. Publishing notes

- **Google Play:** v1.1.0 is Play-ready in preparation (see `google-play-pack.md` and `android-wrapper/BUILD.md`). Nothing has been submitted to Google Play and no developer account has been created.
- **Do not publish yet.** Nothing in this folder has been submitted to GitHub, Gumroad, itch.io or Steam, and no accounts were created for it.
- **itch.io** is the simplest first home: upload `game.html` as an HTML project, set a phone-friendly viewport, play the hosted build on a phone before publishing. Free or pay-what-you-want is a fair start.
- **Steam** needs a desktop wrapper first (e.g. Electron) — a bare HTML file is not a Steam build — plus a Steamworks account, store art and a beta pass. Only attempt this if the game grows beyond the current 6 levels.
- Before either store: finish the real-phone check, decide the price, and write store copy from the honest-limits section above. Keep everything original — no real brands, copied characters, music or art in the game or its store assets.
