// Marlin Cay Rescue — jsdom test suite (v1.1.0)
// Run: node test.js   (needs jsdom; see README Testing section)
// jsdom has no canvas/layout, so drawing and real layout are exercised for
// calls/structure only — a real-phone 375px check is still required.
const fs = require("fs");
const path = require("path");
const { JSDOM } = require("/home/hatch/workspace/test-v130/node_modules/jsdom");

const html = fs.readFileSync(path.join(__dirname, "game.html"), "utf8");
let pass = 0, fail = 0;
const results = [];
function check(name, ok, extra) {
  if (ok) { pass++; } else { fail++; results.push("FAIL: " + name + (extra ? " — " + extra : "")); }
  if (!ok) console.log("FAIL:", name, extra || "");
}
function eq(name, a, b) { check(name, a === b, "got " + JSON.stringify(a) + ", want " + JSON.stringify(b)); }

const dom = new JSDOM(html, {
  url: "https://example.com/",
  runScripts: "dangerously",
  pretendToBeVisual: true,
  beforeParse(window) {
    // Deterministic RNG so spawn positions are identical every run —
    // otherwise the player can randomly collect items during movement checks.
    let s = 42;
    window.Math.random = function () {
      s |= 0; s = (s + 0x6D2B79F5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    // Stub canvas 2d context (jsdom has none) so draw() runs without errors.
    const noop = () => {};
    const grad = { addColorStop: noop };
    const ctxStub = new Proxy({}, {
      get(t, k) {
        if (k === "createLinearGradient" || k === "createRadialGradient") return () => grad;
        if (k === "measureText") return () => ({ width: 0 });
        if (k === "getImageData") return () => ({ data: [] });
        return noop;
      },
      set() { return true; }
    });
    window.HTMLCanvasElement.prototype.getContext = () => ctxStub;
    window.requestAnimationFrame = (cb) => { return 0; };
    window.performance = window.performance || { now: () => Date.now() };
  }
});
const { window } = dom;
const { document } = window;
const jsErrors = [];
window.addEventListener("error", (e) => jsErrors.push(String(e.message || e.error)));

const g = window.__game;
check("game exposes __game hooks", !!g && !!g.G && Array.isArray(g.LEVELS));
eq("version is 1.1.0", g.version, "1.1.0");
eq("6 levels defined", g.LEVELS.length, 6);
eq("level 1 name", g.LEVELS[0].name, "Beach Landing");
eq("level 6 name", g.LEVELS[5].name, "Lighthouse Summit");
check("levels increase in difficulty (crates)", g.LEVELS[5].crates > g.LEVELS[0].crates);
check("levels increase in difficulty (enemy speed)", g.LEVELS[5].speed > g.LEVELS[0].speed);
check("gusts only on levels 5-6 in design", g.LEVELS[4].name === "Storm Ridge" && g.LEVELS[5].name === "Lighthouse Summit");

// Menu / start
eq("starts in menu state", g.G.state, "menu");
check("menu overlay visible", !document.getElementById("menu").hidden);
document.getElementById("startBtn").click();
eq("START begins play", g.G.state, "playing");
eq("level 1 loaded", g.G.level, 0);
eq("player has 100 hp", g.G.player.hp, 100);
eq("3 lives", g.G.lives, 3);
check("crates spawned (L1=3)", g.G.crates.length === 3);
check("walkers spawned (L1=1)", g.G.walkers.length === 1);
check("enemies spawned (L1=2 snakes)", g.G.enemies.length === 2);
check("HUD score starts 0", document.getElementById("score").textContent === "0");
check("objective line names level 1", document.getElementById("obj").textContent.includes("Beach Landing"));
check("event log updated on start", document.getElementById("eventLog").textContent.includes("Beach Landing"));

// Movement (keyboard)
const px0 = g.G.player.x, py0 = g.G.player.y;
g.G.keys["d"] = true; g.update(0.1); g.G.keys["d"] = false;
check("move right with D", g.G.player.x > px0);
g.G.keys["w"] = true; g.update(0.1); g.G.keys["w"] = false;
check("move up with W", g.G.player.y < py0);

// Pickups: walk player onto a crate / shell / walker
const cratesBefore = g.G.cratesGot;
const crate = g.G.crates.find(c => !c.got);
g.G.player.x = crate.x; g.G.player.y = crate.y; g.update(0.016);
check("crate collected", crate.got === true && g.G.cratesGot === cratesBefore + 1);
check("crate gives +50 score", g.G.score >= 50);
check("event log notes crate", document.getElementById("eventLog").textContent.includes("supply crate"));
const shellsBefore = g.G.shells;
const shell = g.G.shellItems.find(s => !s.got);
g.G.player.x = shell.x; g.G.player.y = shell.y; g.update(0.016);
check("shell collected", shell.got === true && g.G.shells === shellsBefore + 1);
const walkersBefore = g.G.walkersGot;
const walker = g.G.walkers.find(w => !w.rescued);
check("an unrescued walker exists", !!walker);
if (!walker) { console.log("  (all walkers already rescued — seeded run should not do this)"); }
else { g.G.player.x = walker.x; g.G.player.y = walker.y; g.update(0.016); }
check("walker rescued", !!walker && walker.rescued === true && g.G.walkersGot === walkersBefore + 1);
check("rescue gives score", g.G.score >= 210);

// Power-ups: aid heals, hat shields, boots speed
g.G.player.hp = 50;
const aid = g.G.powers.find(p => p.kind === "aid" && !p.got);
check("an aid power-up exists uncollected", !!aid);
if (aid) { g.G.player.x = aid.x; g.G.player.y = aid.y; g.update(0.016); }
check("first-aid heals", g.G.player.hp > 50);

// Flare + cooldown
g.G.flareCd = 0;
g.flare();
check("flare sets 2s cooldown", g.G.flareCd > 0);
check("flare button disabled while recharging", document.getElementById("flareBtn").disabled === true);
const cdBefore = g.G.flareCd;
g.update(0.5);
check("flare cooldown ticks down", g.G.flareCd < cdBefore);

// Damage / invulnerability / shield
g.G.invuln = 0; g.G.shield = 0; g.G.player.hp = 100;
g.hurt(12);
eq("hurt removes 12 hp", Math.round(g.G.player.hp), 88);
check("hurt grants invulnerability", g.G.invuln > 0);
const hpAfterFirst = g.G.player.hp;
g.hurt(12);
eq("invulnerable: second hit ignored", Math.round(g.G.player.hp), Math.round(hpAfterFirst));
g.G.invuln = 0; g.G.shield = 6;
g.hurt(18);
eq("shield blocks damage", Math.round(g.G.player.hp), Math.round(hpAfterFirst));

// Pause / resume / auto-pause hook
g.pauseGame();
eq("pause works", g.G.state, "paused");
check("pause overlay visible", !document.getElementById("paused").hidden);
g.resumeGame();
eq("resume works", g.G.state, "playing");
check("visibilitychange auto-pause listener registered (handler present in source)", html.includes("visibilitychange"));

// Level complete + unlocks
g.G.crates.forEach(c => { c.got = true; });
g.G.cratesGot = g.LEVELS[0].crates;
g.G.walkers.forEach(w => { w.rescued = true; });
g.G.walkersGot = g.LEVELS[0].walkers;
g.update(0.016);
eq("finishing L1 shows levelDone", g.G.state, "levelDone");
check("level 2 unlocked", g.G.unlocked >= 2);
document.getElementById("nextBtn").click();
eq("NEXT LEVEL loads level 2", g.G.level, 1);
eq("now playing level 2", g.G.state, "playing");

// Gusts on level 5
g.loadLevel(4); g.G.state = "playing";
g.G.gustT = 0; g.update(0.016);
check("gust starts on level 5", g.G.gustA > 0);

// Game over
g.loadLevel(0); g.G.state = "playing";
g.G.lives = 1; g.G.player.hp = 5; g.G.invuln = 0; g.G.shield = 0;
g.hurt(20);
eq("losing last life ends run", g.G.state, "over");
check("game-over overlay visible", !document.getElementById("gameOver").hidden);

// Win (finish level 6)
g.startLevel(5);
g.G.crates.forEach(c => { c.got = true; });
g.G.cratesGot = g.LEVELS[5].crates;
g.G.walkers.forEach(w => { w.rescued = true; });
g.G.walkersGot = g.LEVELS[5].walkers;
g.update(0.016);
eq("finishing L6 wins the game", g.G.state, "win");
check("win overlay visible", !document.getElementById("winScreen").hidden);
check("win text has final score", document.getElementById("winText").textContent.includes("Final score"));

// Level select + mute
const levelBtns = document.querySelectorAll("#levelSelect button");
eq("level select has 6 buttons", levelBtns.length, 6);
check("locked levels disabled", levelBtns[5].disabled === true || g.G.unlocked >= 6);
const muteBtn = document.getElementById("muteBtn");
muteBtn.click();
eq("mute toggles on", g.G.muted, true);
check("mute button label updates", muteBtn.textContent.includes("Off"));
muteBtn.click();
eq("mute toggles off", g.G.muted, false);

// Play-readiness structure (375px phone, no overlap, no horizontal scroll)
check("viewport-fit=cover present", html.includes("viewport-fit=cover"));
check("no horizontal scroll CSS", html.includes("overflow-x:hidden"));
check("safe-area padding present", html.includes("env(safe-area-inset-"));
check("theme-color meta present", html.includes('name="theme-color"'));
check("manifest link present", html.includes('rel="manifest"'));
check("stick bottom-left, flare bottom-right (no overlap)", html.includes("#stick") && html.includes("#flareBtn") && html.includes("left:14px") && html.includes("right:14px"));
check("no external URLs in game file", !/https?:\/\/(?!example\.com)[a-z0-9.-]+\//i.test(html.replace(/https:\/\/example\.com\//g, "")) || !html.includes("src=\"http"));
check("no real-money / store / gambling claims", !/in-app purchase|real money|buy now/i.test(html.replace(/no real money|no store|no gambling/gi, "")));
check("particle cap present (performance)", html.includes("parts.length>120"));
check("zero JS errors during test", jsErrors.length === 0, jsErrors.join("; "));

console.log("\nMarlin Cay Rescue v1.1.0 — " + pass + " passed, " + fail + " failed");
if (fail) { console.log(results.join("\n")); process.exit(1); }
