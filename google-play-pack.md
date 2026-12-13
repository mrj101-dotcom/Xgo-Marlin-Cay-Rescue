# Marlin Cay Rescue — Google Play submission pack (v1.1.0, 14 Dec 2026)

**Status: NOT submitted to Google Play. No Google Play developer account
has been created. Nothing in this pack submits, uploads or publishes
anything — it is preparation only.**

## What the game is

- **Name:** Marlin Cay Rescue
- **App ID (Android):** `au.com.xgo.marlincayrescue`
- **Version:** 1.1.0 (versionCode 1) — first Android build
- **What it is:** An original 2D top-down island survival-rescue game.
  You are Tilly Banks, volunteer ranger of fictional Marlin Cay. Cyclone
  Brolga has cut the radio and stranded walkers across the island. Collect
  the supply crates, rescue every walker, and relight the lighthouse.
  6 levels, 3 lives, in-game shells/score are points only.
- **Controls:** Left thumbstick to move, FLARE button (or Space) to scare
  snakes and crabs away, P / pause button to pause, R to restart a level.
- **Features:** 6 levels with rising difficulty, storm gusts on Levels 5–6,
  first-aid / sun-hat / swift-boots power-ups, level select for unlocked
  levels, best score saved on the device only, mute, auto-pause when the
  app is hidden, screen-reader event log ("Rescued a walker — 2 of 3").
- **Honest labelling:** no real money, no store, no in-app purchases,
  no ads, no account, no online play, no leaderboards. All art is
  code-drawn, all characters/story/sounds are original.

## What is ready (v1.1.0)

- [x] Game polished and tested: **67/67 jsdom checks pass, 0 JS errors**
  (`node test.js`, run 6 times — deterministic seeded RNG), `node --check`
  on the extracted script passes. See `test.js`.
- [x] v1.1.0 polish: auto-pause when the tab/app is hidden, screen-reader
  event log (aria-live), particle cap for low-end phones, PWA manifest,
  theme colour, safe-area padding, 375 px phone-first layout, no overlap
  (thumbstick bottom-left, FLARE bottom-right), no horizontal scroll.
- [x] App icon 512×512 + 192×192 — original PIL-drawn lighthouse/island art
  (`android-wrapper/resources/icon-512.png`, `icon-192.png`).
- [x] Feature graphic 1024×500 (`android-wrapper/resources/feature-graphic-1024x500.png`).
- [x] Splash 1080×1920 (`android-wrapper/resources/splash-1080x1920.png`).
- [x] Privacy policy written (`PRIVACY.md`) — no data collected, scores
  on-device only, no ads, no tracking. **It still needs hosting at a real
  URL for the Play listing** (see "Still missing" below).
- [x] Short + full description drafts (below), category, content-rating
  guidance, data-safety answers (below).

## Android wrapper

- Capacitor 7 wrapper in `android-wrapper/` (see `android-wrapper/BUILD.md`).
- App ID `au.com.xgo.marlincayrescue`, versionCode 1, versionName 1.0.0
  (first Android build; game version is 1.1.0 — see BUILD.md note).
- `www/index.html` is a copy of the v1.1.0 `game.html` — verified identical
  by checksum in BUILD.md.
- Build results: see `android-wrapper/BUILD.md` for the real outcome on
  this machine (debug .apk / release .aab, or the exact blocker if the
  build could not run here).

## Listing text (drafts — check before submitting)

**Short description (80 characters max):**
"Rescue stranded walkers and relight the lighthouse on Marlin Cay."

**Full description:**
"Marlin Cay Rescue is an original 2D island rescue game. You are Tilly
Banks, volunteer ranger of Marlin Cay. After Cyclone Brolga cuts the
radio, walkers are stranded across the island and the supply crates are
scattered. Collect every crate, rescue every walker, and relight the
lighthouse on the summit.

Six levels take you from Beach Landing through Palm Grove, Rock Pools and
the Mangrove Maze to storm-blown Storm Ridge and the Lighthouse Summit.
Dodge scrub snakes and stone crabs, use your flare to scare them off,
grab first-aid, sun hats and swift boots, and brace for storm gusts on
the later levels. A gold arrow always points to your next objective, and
your best score is saved on your device.

No ads, no account, no in-app purchases — and the shells you collect are
in-game points only. Original art, story and sounds throughout."

**Category:** Games > Adventure (or Casual — pick one in Play Console;
Adventure fits the rescue/levels structure best).
**Price:** Free, no in-app purchases, no ads.
**Content rating (answer honestly in Play Console):** No violence against
people (creatures chase you; a flare scares them, nothing is killed),
no sexual content, no gambling (shells/score are points only, no real
money), no chat, no user-generated content. Expect "Everyone" / PEGI 3,
but complete the questionnaire in Play Console — do not copy this guess
into the listing.
**Target audience:** General audience. The game is not directed at
children under 13 as a primary audience.
**Data safety (declare in Play Console):** No data collected, no data
shared. No account, no ads, no analytics, no third-party SDKs. Best
score and unlocked levels are stored on the device only.

## Still missing before submission (Joel must do / decide)

1. **Google Play developer account** — Joel must create this himself
   (US$25 one-off, his Google account, ID + payment). Nobody else can
   do it for him. Do not share the password with anyone.
2. **Signing the release .aab** — the release bundle is unsigned (see
   BUILD.md). Google Play needs a signed upload: use Play App Signing
   in Play Console (recommended) — create an upload key, sign the .aab
   with it, then upload; Google re-signs with the app signing key. Do
   **not** lose the upload keystore.
3. **Privacy policy URL** — `PRIVACY.md` is written but must be hosted
   at a real public URL (e.g. on the Xgo site / GitHub Pages) and that
   URL entered in the Play listing.
4. **Screenshots** — at least 2 phone screenshots from a **real phone**
   showing real gameplay (menu, a level in progress, the lighthouse
   win screen). The feature graphic above is ready; screenshots are not
   yet taken. Do not use mock-ups.
5. **Real-device test** — install the debug .apk on a real phone (Galaxy
   A17 5G target) and play all 6 levels before submitting anything.
   Check thumbstick, FLARE, HUD, overlays, pause, mute and the win screen.
6. **Closed test** — upload to an internal/closed testing track first,
   test, then promote to production. Do not go straight to production.
7. **Listing, content rating, data safety** — complete in Play Console
   using the drafts above; answer the questionnaires honestly.

## Honest limits — do not claim otherwise in the listing

- Do not claim the game is already on Google Play, or that it has
  downloads, ratings or reviews — it has none.
- Do not claim online play, leaderboards, cloud saves or real-money
  features — it has none of those.
- Do not use any other studio's characters, logos or artwork in the
  icon, screenshots or description.
- The game works offline; the wrapped Android version's offline
  behaviour still needs a real-device test.
- The icon/feature graphic/splash are original PIL-drawn starter art in
  the game's own style. They are not screenshots — use real gameplay
  screenshots for the screenshot slots.
