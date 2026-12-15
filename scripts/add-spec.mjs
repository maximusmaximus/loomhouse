// Add one spec entry to specs.json (newest first) and re-render.
// Usage: node scripts/add-spec.mjs entry.json
// The entry file holds one object with the fields documented in PROCESS.md (builds may be []).
import { readFileSync } from "node:fs";
import { loadSpecs, saveSpecs, validate, writeRendered } from "./specs-lib.mjs";

const file = process.argv[2];
if (!file) { console.error("Usage: node scripts/add-spec.mjs entry.json"); process.exit(2); }
const entry = JSON.parse(readFileSync(file, "utf8"));
entry.builds ??= [];
entry.alsoReviewed ??= [];

const data = loadSpecs();
if (data.specs.some((s) => s.repo.toLowerCase() === String(entry.repo).toLowerCase())) {
  console.error("Already listed: " + entry.repo + ". Edit specs.json instead."); process.exit(1);
}
// Newest first: insert before the first entry that is the same day or older.
const at = data.specs.findIndex((s) => s.date <= entry.date);
data.specs.splice(at < 0 ? data.specs.length : at, 0, entry);

const errs = validate(data);
if (errs.length) { console.error(errs.join("\n")); process.exit(1); }
saveSpecs(data);
writeRendered(data);
console.log("Added " + entry.name + " (" + entry.date + "). Now run: npm run check");
