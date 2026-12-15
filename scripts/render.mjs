// Regenerate SPECS.md and the README showcase from specs.json.
import { loadSpecs, validate, writeRendered } from "./specs-lib.mjs";

const data = loadSpecs();
const errs = validate(data);
if (errs.length) { console.error(errs.join("\n")); process.exit(1); }
writeRendered(data);
console.log("Rendered SPECS.md and the README showcase for " + data.specs.length + " spec(s).");
