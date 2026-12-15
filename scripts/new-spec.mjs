// Scaffold a new spec repository from pattern/.
// Usage: node scripts/new-spec.mjs <name> [--tagline "text"] [--out <dir>] [--owner <github user>] [--date YYYY-MM-DD] [--git]
// <name> must be one word (letters only). The repo is created in <out>/<name> (default: next to this hub).
import { cpSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { ROOT, join, resolve } from "./lib.mjs";
import { loadSpecs } from "./specs-lib.mjs";

const args = process.argv.slice(2);
const VALUE_OPTS = new Set(["tagline", "out", "owner", "date"]);
const positional = [];
for (let i = 0; i < args.length; i++) {
  if (args[i].startsWith("--")) { if (VALUE_OPTS.has(args[i].slice(2))) i++; }
  else positional.push(args[i]);
}
const name = positional[0];
const opt = (k, d) => { const i = args.indexOf("--" + k); return i >= 0 ? args[i + 1] : d; };

const hub = loadSpecs().hub;
const [hubOwner] = hub.repo.split("/");
const slug = String(name ?? "").toLowerCase();
const fail = (m) => { console.error("new-spec: " + m); process.exit(1); };

if (!/^[a-z]{3,24}$/.test(slug)) fail("the name must be one word of letters only (3 to 24), got " + JSON.stringify(name));
const owner = opt("owner", hubOwner);
const date = opt("date", new Date().toISOString().slice(0, 10));
const out = resolve(opt("out", join(ROOT, "..")), slug);
if (existsSync(out)) fail(out + " already exists");
if (loadSpecs().specs.some((s) => s.repo.split("/")[1] === slug)) fail(slug + " is already listed in specs.json");

const Name = slug[0].toUpperCase() + slug.slice(1);
const vars = {
  NAME: Name, SLUG: slug, OWNER: owner, DATE: date, YEAR: date.slice(0, 4),
  TAGLINE: opt("tagline", "TODO(spec): one sentence promise."),
  HUB: hub.name, HUBURL: "https://github.com/" + hub.repo,
};

mkdirSync(out, { recursive: true });
cpSync(join(ROOT, "pattern"), out, { recursive: true, filter: (s) => !/node_modules/.test(s) });

const TEXT = /\.(md|json|ya?ml|mjs|jsonc|html|txt)$|LICENSE$|\.gitignore$|\.gitattributes$/;
(function fill(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) { fill(p); continue; }
    if (!TEXT.test(f)) continue;
    let text = readFileSync(p, "utf8");
    text = text.replace(/\{\{([A-Z]+)\}\}/g, (m, k) => (k in vars ? vars[k] : m));
    writeFileSync(p, text);
  }
})(out);

// The package name carries the repo name; the lock file must agree.
for (const f of ["package.json", "package-lock.json"]) {
  const p = join(out, f);
  const j = JSON.parse(readFileSync(p, "utf8"));
  j.name = slug + "-spec";
  if (j.packages?.[""]) j.packages[""].name = slug + "-spec";
  if (f === "package.json") j.description = "Specification-only repository for " + Name + ", an art, music and design web experience.";
  writeFileSync(p, JSON.stringify(j, null, 2) + "\n");
}

if (args.includes("--git")) {
  const git = (...a) => spawnSync("git", a, { cwd: out, stdio: "inherit" });
  git("init", "-q", "-b", "main");
}
console.log("Created " + out + "\n\nNext: fill every TODO(spec) (grep -rn 'TODO(spec)' .), then npm ci && npm run check.\nFull steps: PROCESS.md in the hub.");
