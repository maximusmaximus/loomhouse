// Refresh each spec's builds in specs.json from the BUILT.md table in that spec's repo, then re-render.
// Usage: node scripts/sync-built.mjs   (set GITHUB_TOKEN to avoid rate limits)
import { loadSpecs, saveSpecs, validate, writeRendered } from "./specs-lib.mjs";

const link = (c) => c.match(/\]\((https?:\/\/[^)\s]+)\)/)?.[1] ?? c;
const data = loadSpecs();
let changed = false;

for (const s of data.specs) {
  const res = await fetch("https://raw.githubusercontent.com/" + s.repo + "/main/BUILT.md");
  if (!res.ok) { console.warn("skip " + s.repo + ": BUILT.md returned " + res.status); continue; }
  const text = await res.text();
  const a = text.indexOf("<!-- BUILT-TABLE-START -->"), b = text.indexOf("<!-- BUILT-TABLE-END -->");
  if (a < 0 || b < a) { console.warn("skip " + s.repo + ": no table markers"); continue; }
  const rows = text.slice(a, b).split("\n").filter((l) => l.startsWith("|")).slice(2);
  const builds = rows
    .map((r) => r.split("|").slice(1, -1).map((c) => c.trim()))
    .filter((c) => c.length === 7 && !/^_None yet_$/.test(c[0]))
    .map((c) => ({ name: c[0], specVersion: c[1], repo: link(c[2]), liveUrl: link(c[3]), status: c[4], date: c[5], ci: link(c[6]) }));
  if (JSON.stringify(builds) !== JSON.stringify(s.builds)) { s.builds = builds; changed = true; console.log("updated builds for " + s.name); }
}

const errs = validate(data);
if (errs.length) { console.error(errs.join("\n")); process.exit(1); }
if (changed) { saveSpecs(data); writeRendered(data); }
console.log(changed ? "specs.json and the rendered files were updated." : "No build changes.");
