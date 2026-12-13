# Marlin Cay Rescue — v1.1.0 (Google Play ready)

© 2026 Joel Garland / Xgo — All rights reserved. Do not copy, redistribute or use commercially without permission.

An original 2D island survival-rescue game in a single file. Open `game.html` in any modern browser — no install, no server, no account needed.

**You are Tilly Banks**, 26, volunteer ranger of Marlin Cay, a fictional island off the Queensland coast. Cyclone Brolga has cut the radio and stranded walkers across the island. Collect the supply crates, rescue every walker, and relight the lighthouse on the summit.

This is a completely separate game from Ned Kelly (outback shooter) and Coastal Legends (coastal-city crime game): top-down 2D, no guns, no cars, no crime — rescue, not combat. The only "weapon" is a flare that scares creatures away.

## How to play

1. Open `game.html` (double-click it, or serve the folder with any static server).
2. Tap **START GAME**.
3. Follow the gold arrow above Tilly — it points to the nearest crate or walker you still need.
4. Walk over **supply crates** to collect them and **walkers** to rescue them. Grab gold **shells** for points.
5. Finish a level by collecting every crate and rescuing every walker, then tap **NEXT LEVEL**.
6. Light the beacon on Level 6 to win.

## Controls

| Action | Touch | Keyboard |
|---|---|---|
| Move | Left thumbstick (push further = same speed, steer freely) | WASD / arrow keys |
| Flare (pushes snakes & crabs away, 2 s recharge) | FLARE button, bottom-right | Space |
| Pause / resume | II Pause button, top-left | P |
| Restart current level | — | R |
| Start from menu | — | Enter |
| Sound on/off | Sound button, top-right | — |

The thumbstick sits bottom-left and the FLARE button bottom-right, so they never overlap. The game is phone-first at 375 px, with a slim HUD, safe-area padding and no horizontal scroll.

## Levels (6, increasing difficulty)

| # | Level | Crates | Walkers | Enemies | New challenge |
|---|---|---|---|---|---|
| 1 | Beach Landing | 3 | 1 | 2 scrub snakes | Learn to move, collect, flare |
| 2 | Palm Grove | 4 | 1 | 3 snakes, 1 stone crab | First stone crab (slower, hits harder) |
| 3 | Rock Pools | 4 | 2 | 3 snakes, 2 crabs | Two walkers, more rocks to navigate |
| 4 | Mangrove Maze | 5 | 2 | 4 snakes, 2 crabs | Dense mangroves block paths |
| 5 | Storm Ridge | 5 | 2 | 5 snakes, 3 crabs | **Storm gusts** push you sideways |
| 6 | Lighthouse Summit | 6 | 3 | 6 snakes, 3 crabs | Fastest enemies, gusts, 3 walkers — light the beacon |

Enemy speed rises every level (0.55 → 1.05). Rocks, palms and mangroves also get denser as you go.

## HUD

- **Score** — shells +10, crates +50, rescues +150, level-complete health bonus (+health + 50)
- **Shells** — in-game points only
- **HP bar + number** — 100 max
- **Lives** — 3 per run; lose all health and you lose a life and restart at the beach end of the level
- **Level** — e.g. `3/6`
- **Objective line** — level name and what you still need to do
- **Progress strip** at the bottom of the play area — crates and walkers collected so far; a gust warning appears here on Levels 5–6

## Pickups & creatures

- **First-aid kit** (green cross) — heals +30 HP
- **Sun hat** (yellow hat) — shields you from damage for 6 seconds
- **Swift boots** (blue boot) — +60% move speed for 6 seconds
- **Scrub snake** (green) — fast chaser, 12 damage on touch
- **Stone crab** (orange) — slow chaser, 18 damage on touch
- **Storm gusts** (Levels 5–6) — a short wind that pushes Tilly sideways; a warning shows 1.5 seconds before each gust

A flare pushes every creature within range away from you. It has a 2-second recharge — the FLARE button greys out while it recharges.

## Extras

- **Level select** on the main menu: replay any level you have unlocked (finishing a level unlocks the next one).
- **Best score** saved on the device only (localStorage, guarded so a blocked store never crashes the game) and shown on the menu.
- **Pause** (P or the II button) with a resume/menu screen.
- **Sound**: original WebAudio bleeps only (pickup, rescue, hurt, flare, win/lose) — no music files, no copied audio. Mute any time.

## Honest limits

- **Demo / starter game, not a commercial release.** One hand-built HTML file; no save-to-cloud, no online play, no leaderboards.
- **In-game shells and score are points only.** There is no real money, no store, no in-app purchases and no gambling anywhere in the game.
- **All art is code-drawn shapes** (canvas rectangles, circles and paths). There are no photos, no downloaded sprites and no copied characters, music or code.
- **No real places, people or events.** Marlin Cay, Tilly Banks, Cyclone Brolga and every creature are invented. Any resemblance to a real island or person is coincidence.
- **Performance:** the game is a small 2D canvas game; it runs in any modern desktop or mobile browser. Very old browsers without canvas or WebAudio will show the page but may not play sound.
- **Accessibility:** keyboard play works throughout; touch play uses large buttons. There is no screen-reader narration of the canvas action and no colour-blind mode yet — those are listed as future work in `GAME-DESIGN.md`.

## Files

- `game.html` — the whole game (v1.1.0, ~31 KB)
- `README.md` — this file
- `GAME-DESIGN.md` — concept, story, levels, mechanics, art style and publishing notes

## Testing

- `node --check` on the extracted script: **pass**
- jsdom test suite (`test.js`, 67 checks covering start, movement, pickups, flare, damage/invulnerability/shield, pause/resume, auto-pause, level-complete, unlocks, gusts, game over, win, level select, HUD, mute, event log, and Play-readiness structure): **67 passed, 0 failed, 0 JS errors** — run 6 times with a deterministic seeded RNG. Run it with `node test.js` (needs jsdom).
- Note: jsdom has no layout engine, so the no-horizontal-scroll check there is structural (CSS `overflow-x: hidden`, `max-width: 430px`, fluid canvas). A real-phone viewport check is still recommended before any store listing — see `google-play-pack.md`.

## Google Play

See `google-play-pack.md` (listing text, category, content rating, data
safety) and `android-wrapper/BUILD.md` (Capacitor wrapper, .aab/.apk build
results). **Nothing has been submitted to Google Play and no developer
account has been created.** What Joel still needs to do himself: create
the developer account (US$25), sign the release .aab, host the privacy
policy at a real URL, take real-phone screenshots, and test the debug
.apk on a real phone first.

## Publishing guide (steps only — nothing submitted, no accounts created)

Short guide for **itch.io** and **Steam** if you decide to publish later. Do not start these steps until you are ready — nothing here has been submitted anywhere.

### itch.io (simplest first home for a single-file HTML game)

1. Create an itch.io account and a new project (kind: HTML).
2. Set the title to *Marlin Cay Rescue*, write the description from this README, and upload `game.html` (zip it first if itch.io asks for a file upload, with `game.html` at the zip root).
3. Set the viewport size to 430 × 640 or larger, enable "mobile friendly", and set the price (free or pay-what-you-want to start).
4. Play the uploaded build in itch.io's own preview on a phone and a desktop before pressing Publish.
5. Publish, then share the page link.

### Steam (bigger step, only if the game grows)

1. A single HTML file is not a Steam build on its own: first wrap `game.html` in a desktop shell (for example Electron or a similar HTML-to-desktop wrapper) and test the wrapped build on Windows.
2. Create a Steamworks partner account (there is a fee — check Steam's current fee before paying anything) and create the app.
3. Fill in the store page (capsule art, description, screenshots from real gameplay), upload the wrapped build, and set pricing.
4. Use Steam Playtest or a private beta to get feedback, fix issues, then set a release date and publish.

### Before either store

- Play every level on a real phone (375 px) and a desktop, checking the thumbstick, FLARE button, HUD and overlays.
- Decide the price (free is a fair start for a 6-level starter game) and write honest store copy from the "Honest limits" section above — no claims about online play, leaderboards or real-money features.
- Keep the game original: do not add any real brands, copied characters, music or art when preparing store assets.

## Contribute

Want to help add to this project? See [CONTRIBUTING.md](CONTRIBUTING.md). Contributions are welcome via pull request and are licensed to Joel Garland / Xgo — see CONTRIBUTING.md for details.
