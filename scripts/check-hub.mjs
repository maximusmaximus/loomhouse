// Hub checks: required files, specs.json valid, SPECS.md and README showcase in sync,
// listed repos exist (online), RULES.md matches the template, relative links, no Pages site,
// template self-test (a fresh scaffold passes its own checks), privacy scan.
// Use --offline to skip network checks.
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, readdirSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { ROOT, read, exists, walk, markdownFiles, stripFences, headingSlugs, join, dirname } from "./lib.mjs";
import { loadSpecs, validate, renderAll } from "./specs-lib.mjs";
import { PRIVACY_RULES } from "./privacy-rules.mjs";

const offline = process.argv.includes("--offline");
const errors = [];
const warnings = [];
const fail = (m) => errors.push(m);

// 1. Required files
for (const f of [
  "README.md", "RULES.md", "PROCESS.md", "SPECS.md", "AGENTS.md", "LICENSE", "specs.json", "package.json",
  "scripts/new-spec.mjs", "scripts/add-spec.mjs", "scripts/render.mjs", "scripts/sync-built.mjs",
  "pattern/README.md", "pattern/AGENTS.md", "pattern/BUILT.md", "pattern/package.json", "pattern/package-lock.json",
  "pattern/scripts/check-repo.mjs", "pattern/.github/workflows/ci.yml", ".github/workflows/ci.yml",
  ...["SPEC", "product", "ux", "data-and-sharing", "architecture", "privacy", "performance-telemetry",
    "logo-loading", "testing", "pages-view", "build-process", "references"].map((d) => "pattern/docs/" + d + ".md"),
]) if (!exists(f)) fail("Missing required file: " + f);

// 2. specs.json valid, and the generated files are up to date
const data = loadSpecs();
errors.push(...validate(data));
if (!errors.length) {
  for (const [f, expected] of Object.entries(renderAll(data)))
    if (read(f) !== expected) fail(f + " is out of date with specs.json. Run: npm run render");
}

// 3. Every listed repo exists, and is detectable as a spec repo
async function head(url) {
  const headers = { "user-agent": "loomhouse-check" };
  if (process.env.GITHUB_TOKEN && url.startsWith("https://api.github.com")) headers.authorization = "Bearer " + process.env.GITHUB_TOKEN;
  for (let i = 0; i < 3; i++) {
    try { return (await fetch(url, { headers })).status; } catch { await new Promise((r) => setTimeout(r, 1500)); }
  }
  return 0;
}
if (!offline) {
  const repos = new Set([data.hub.repo]);
  for (const s of data.specs) { repos.add(s.repo); s.inspiredBy.forEach((x) => repos.add(x.repo)); }
  for (const r of repos) {
    const st = await head("https://api.github.com/repos/" + r);
    if (st === 404) fail("Repo does not exist or is private: " + r);
    else if (st !== 200) warnings.push("Could not verify " + r + " (HTTP " + st + ")");
  }
  for (const s of data.specs) for (const f of ["AGENTS.md", "BUILT.md", "docs/SPEC.md", "README.md"]) {
    const st = await head("https://raw.githubusercontent.com/" + s.repo + "/main/" + f);
    if (st === 404) fail(s.repo + " is missing " + f + ", so agents cannot detect it as a spec repo");
    else if (st !== 200) warnings.push("Could not verify " + s.repo + "/" + f + " (HTTP " + st + ")");
  }
}

// 4. RULES.md and the template agree: every rule id is a row of the template's traceability table
{
  const rules = [...read("RULES.md").matchAll(/^\|\s*(R\d+)\s*\|/gm)].map((m) => m[1]);
  const spec = read("pattern/docs/SPEC.md");
  const rows = [...spec.matchAll(/^\|\s*(R\d+)\s*\|/gm)].map((m) => m[1]);
  if (rules.length < 21) fail("RULES.md: expected at least 21 rules, found " + rules.length);
  if (rules.join() !== rows.join()) fail("RULES.md rule ids (" + rules.join(" ") + ") differ from pattern/docs/SPEC.md rows (" + rows.join(" ") + ")");
}

// 5. Relative links and anchors in every markdown file (placeholders and URLs are skipped)
{
  const slugCache = new Map();
  const slugsFor = (p) => { if (!slugCache.has(p)) slugCache.set(p, headingSlugs(read(p))); return slugCache.get(p); };
  for (const file of markdownFiles()) {
    const text = stripFences(read(file)).replace(/\x60[^\x60\n]*\x60/g, "");
    for (const m of text.matchAll(/\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
      const href = m[1];
      if (/^(https?:|mailto:|\{\{)/.test(href)) continue;
      const [pathPart, anchor] = href.split("#");
      const target = pathPart === "" ? file : join(dirname(file), pathPart).replace(/\\/g, "/");
      if (!exists(target)) { fail(file + ": broken link " + href); continue; }
      if (anchor && target.endsWith(".md") && !slugsFor(target).has(anchor)) fail(file + ": missing anchor #" + anchor + " in " + target);
    }
  }
}

// 6. The hub itself has no GitHub Pages site
for (const f of ["index.html", "docs/index.html", "CNAME", "_config.yml"]) if (exists(f)) fail("The hub must not have a Pages site, remove: " + f);
for (const w of readdirSync(join(ROOT, ".github/workflows")))
  if (/(deploy-pages|upload-pages-artifact|configure-pages)/.test(read(".github/workflows/" + w))) fail(w + ": the hub must not deploy GitHub Pages");

// 7. Template self-test: scaffold a sample, it must pass its own checks, and must fail without the TODO bypass
{
  const tmp = mkdtempSync(join(tmpdir(), "loomhouse-"));
  const sh = (cmd, args, opts = {}) => spawnSync(cmd, args, { encoding: "utf8", ...opts });
  const s = sh("node", ["scripts/new-spec.mjs", "samplespec", "--out", tmp, "--date", "2026-01-01", "--tagline", "A sample."], { cwd: ROOT });
  const dir = join(tmp, "samplespec");
  if (s.status !== 0) fail("Scaffold failed: " + s.stderr);
  else {
    const leftover = walk_(dir).filter((p) => /\{\{[A-Z]+\}\}/.test(readFileSync(p, "utf8")));
    if (leftover.length) fail("Scaffold left placeholders in: " + leftover.join(", "));
    const ok = sh("node", ["scripts/check-repo.mjs"], { cwd: dir, env: { ...process.env, SPEC_ALLOW_TODO: "1" } });
    if (ok.status !== 0) fail("A fresh scaffold fails its own check:\n" + ok.stderr);
    const strict = sh("node", ["scripts/check-repo.mjs"], { cwd: dir });
    if (strict.status === 0) fail("A fresh scaffold must FAIL the strict check until every TODO(spec) is filled");
    const lint = sh("node", [join(ROOT, "node_modules/markdownlint-cli2/markdownlint-cli2-bin.mjs")], { cwd: dir });
    if (lint.status !== 0) fail("A fresh scaffold fails markdown lint:\n" + lint.stdout + lint.stderr);
  }
  rmSync(tmp, { recursive: true, force: true });
}
function walk_(d) {
  return readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk_(join(d, e.name)) : /\.(md|json|ya?ml|mjs|jsonc)$/.test(e.name) ? [join(d, e.name)] : []);
}

// 8. Privacy scan over every text file in the hub
for (const f of walk()) {
  if (!/\.(md|html|css|mjs|js|json|jsonc|ya?ml|svg|txt)$|LICENSE$/.test(f)) continue;
  if (f === "package-lock.json" || f === "pattern/package-lock.json") continue;
  if (f === "scripts/privacy-rules.mjs" || f === "pattern/scripts/check-repo.mjs") continue; // hold the patterns themselves
  const text = read(f);
  for (const [name, re] of PRIVACY_RULES) { const m = text.match(re); if (m) fail(f + ": possible " + name + ": " + m[0]); }
}

for (const w of warnings) console.warn("warning: " + w);
if (errors.length) { console.error("Hub checks failed:\n - " + errors.join("\n - ")); process.exit(1); }
console.log("Hub checks passed: " + data.specs.length + " spec(s), " + markdownFiles().length + " markdown files" + (offline ? " (offline)" : "") + ".");
