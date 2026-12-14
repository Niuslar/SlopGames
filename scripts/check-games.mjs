// Checks that games.js and the games/ folder follow the SlopGames format.
// Run locally with: node scripts/check-games.mjs
import fs from "node:fs";
import vm from "node:vm";
import { execFileSync } from "node:child_process";

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const REQUIRED = ["slug", "title", "description", "model", "tags", "controls", "added"];
const OPTIONAL_TEXT = ["effort", "tool", "thumbnail"];
const errors = [];
const fail = (file, msg) => errors.push({ file, msg });

// 1. games.js runs and sets window.SLOP_GAMES to a list
let games = [];
try {
  const sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync("games.js", "utf8"), sandbox, { timeout: 1000 });
  if (Array.isArray(sandbox.window.SLOP_GAMES)) games = sandbox.window.SLOP_GAMES;
  else fail("games.js", "games.js must set window.SLOP_GAMES to a list");
} catch (e) {
  fail("games.js", `games.js has a syntax error: ${e.message}`);
}

// 2. Every entry is complete and points at real files
const slugs = new Set();
games.forEach((g, i) => {
  const at = `entry ${i + 1} (${g?.slug || "no slug"})`;
  if (!g || typeof g !== "object") return fail("games.js", `${at}: is not an object`);
  for (const k of REQUIRED) if (g[k] === undefined || g[k] === "") fail("games.js", `${at}: missing "${k}"`);
  for (const k of OPTIONAL_TEXT) if (g[k] !== undefined && typeof g[k] !== "string") fail("games.js", `${at}: "${k}" must be text`);
  if (g.madeWith !== undefined) fail("games.js", `${at}: "madeWith" was replaced by "model" (and optional "effort" and "tool")`);
  if (!SLUG.test(g.slug ?? "")) fail("games.js", `${at}: slug must be lowercase letters, numbers and dashes`);
  if (slugs.has(g.slug)) fail("games.js", `${at}: slug is used twice`);
  slugs.add(g.slug);
  if (g.added && (!/^\d{4}-\d{2}-\d{2}$/.test(g.added) || isNaN(Date.parse(g.added))))
    fail("games.js", `${at}: "added" must be a date like 2026-11-14`);
  if (!Array.isArray(g.tags) || g.tags.some(t => !/^[a-z0-9-]+$/.test(t)))
    fail("games.js", `${at}: tags must be a list of short lowercase words`);
  if (SLUG.test(g.slug ?? "") && !fs.existsSync(`games/${g.slug}/index.html`))
    fail("games.js", `${at}: games/${g.slug}/index.html doesn't exist (names are case-sensitive)`);
  if (g.thumbnail) {
    if (!String(g.thumbnail).startsWith(`games/${g.slug}/`)) fail("games.js", `${at}: thumbnail must be inside games/${g.slug}/`);
    else if (!fs.existsSync(g.thumbnail)) fail("games.js", `${at}: thumbnail ${g.thumbnail} doesn't exist (names are case-sensitive)`);
  }
});

// 3. Every folder in games/ is listed in games.js (folders git ignores aren't part of the site)
const folders = fs.readdirSync("games", { withFileTypes: true }).filter(d => d.isDirectory()).map(d => `games/${d.name}`);
const ignored = ignoredByGit(folders);
for (const f of folders)
  if (!ignored.has(f) && !slugs.has(f.slice("games/".length))) fail(f, "this game folder isn't listed in games.js");

function ignoredByGit(paths) {
  if (!paths.length) return new Set();
  try {
    return new Set(execFileSync("git", ["check-ignore", ...paths], { encoding: "utf8" }).split("\n").filter(Boolean));
  } catch (e) {
    // exit status 1: none of them is ignored. Any other failure (no git): treat nothing as ignored.
    return new Set((e.status === 1 && e.stdout ? e.stdout : "").split("\n").filter(Boolean));
  }
}

// Print as GitHub annotations, so they show up on the PR
for (const e of errors) console.log(`::error file=${e.file}::${e.msg}`);
console.log(errors.length ? `\n${errors.length} problem(s) found` : "All games look good ✓");
process.exit(errors.length ? 1 : 0);
