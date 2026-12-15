// Shared by render, add-spec, new-spec, sync-built and check-hub.
// specs.json is the single source of truth. SPECS.md and the README showcase are generated from it.
import { read, exists, ROOT, join } from "./lib.mjs";
import { writeFileSync } from "node:fs";

export const SPECS_FILE = "specs.json";
export const STATUSES = ["Planned", "Building", "Live", "Retired"];
export const SHOWCASE_COUNT = 3;

export const loadSpecs = () => JSON.parse(read(SPECS_FILE));
export const saveSpecs = (data) =>
  writeFileSync(join(ROOT, SPECS_FILE), JSON.stringify(data, null, 2) + "\n");

export const ghUrl = (repo) => "https://github.com/" + repo;
const esc = (s) => String(s).replace(/\|/g, "\\|").replace(/\n/g, " ");
const link = (text, url) => "[" + text + "](" + url + ")";
const repoLink = (repo) => link(repo, ghUrl(repo));

/** Validate the whole file. Returns a list of error strings. */
export function validate(data) {
  const errs = [];
  const err = (m) => errs.push("specs.json: " + m);
  if (data.schema !== 1) err("schema must be 1");
  if (!data.hub?.name || !/^[\w.-]+\/[\w.-]+$/.test(data.hub?.repo ?? "")) err("hub needs a name and an owner/repo");
  if (!Array.isArray(data.specs)) { err("specs must be an array"); return errs; }
  const seen = new Set();
  let prev = "9999-99-99";
  data.specs.forEach((s, i) => {
    const w = "specs[" + i + "] (" + (s.name ?? "?") + "): ";
    for (const k of ["date", "name", "repo", "specVersion", "concept", "source"])
      if (typeof s[k] !== "string" || !s[k].trim()) err(w + "missing " + k);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s.date ?? "")) err(w + "date must be YYYY-MM-DD");
    else { if (s.date > prev) err(w + "specs must be newest first"); prev = s.date; }
    if (!/^[\w.-]+\/[a-z]+$/.test(s.repo ?? "")) err(w + "repo must be owner/one-lowercase-word");
    else {
      if (seen.has(s.repo.toLowerCase())) err(w + "duplicate repo " + s.repo);
      seen.add(s.repo.toLowerCase());
      if (s.name && s.name.toLowerCase() !== s.repo.split("/")[1]) err(w + "name must match the repo name");
    }
    if (!Array.isArray(s.inspiredBy) || s.inspiredBy.length < 2) err(w + "inspiredBy needs at least two repos");
    for (const x of s.inspiredBy ?? []) {
      if (!/^[\w.-]+\/[\w.-]+$/.test(x.repo ?? "")) err(w + "bad inspiredBy repo " + x.repo);
      if (!x.word || !x.took) err(w + "inspiredBy " + x.repo + " needs word and took");
    }
    for (const x of s.alsoReviewed ?? []) if (!x.name || !x.why) err(w + "alsoReviewed items need name and why");
    if (!Array.isArray(s.modules) || s.modules.length < 1) err(w + "modules needs at least one entry");
    for (const m of s.modules ?? []) if (!m.name || !m.summary) err(w + "module needs name and summary");
    if (!Array.isArray(s.builds)) err(w + "builds must be an array");
    for (const b of s.builds ?? []) {
      for (const k of ["name", "specVersion", "repo", "liveUrl", "status", "date", "ci"])
        if (!b[k]) err(w + "build missing " + k);
      if (b.status && !STATUSES.includes(b.status)) err(w + "bad build status " + b.status);
    }
  });
  return errs;
}

export const buildSummary = (s) => {
  if (!s.builds.length) return "Not built yet";
  return s.builds.map((b) => b.status).join(", ");
};

function buildsTable(s) {
  if (!s.builds.length)
    return "Not built yet. When a coding agent builds this spec, it adds a row to the spec's [BUILT.md](" +
      ghUrl(s.repo) + "/blob/main/BUILT.md) and this index picks it up.\n";
  const rows = s.builds.map((b) =>
    "| " + [esc(b.name), esc(b.specVersion), link(b.repo.replace("https://github.com/", ""), b.repo),
      b.liveUrl.startsWith("http") ? link("live", b.liveUrl) : esc(b.liveUrl), esc(b.status), esc(b.date),
      b.ci.startsWith("http") ? link("CI run", b.ci) : esc(b.ci)].join(" | ") + " |");
  return ["| Built tool | Spec version | Repo | Live | Status | Date | CI |", "| --- | --- | --- | --- | --- | --- | --- |", ...rows].join("\n") + "\n";
}

const inspiredTable = (s) =>
  ["| Repo | One word | What we took from it |", "| --- | --- | --- |",
    ...s.inspiredBy.map((x) => "| " + [repoLink(x.repo), "**" + esc(x.word) + "**", esc(x.took)].join(" | ") + " |")].join("\n") + "\n";

const modulesTable = (s) =>
  ["| Module | What it does |", "| --- | --- |",
    ...s.modules.map((m) => "| **" + esc(m.name) + "** | " + esc(m.summary) + " |")].join("\n") + "\n";

const reviewedList = (s) =>
  (s.alsoReviewed ?? []).map((x) => "- " + (x.repo ? repoLink(x.repo) : x.name) + ": " + x.why).join("\n");

export function renderSpecsMd(data) {
  const out = [];
  out.push("# Specs index", "",
    "Every spec this hub has generated, newest first. One entry per spec, with the day it was made, what inspired it and what has been built from it.", "",
    "> Generated from [specs.json](specs.json) by `npm run render`. Do not edit by hand. To add an entry follow [PROCESS.md](PROCESS.md).", "");
  out.push("| Date | Spec | Concept | Inspired by | Build status |", "| --- | --- | --- | --- | --- |");
  for (const s of data.specs)
    out.push("| " + [s.date, link(s.name, ghUrl(s.repo)), esc(s.concept), s.inspiredBy.map((x) => repoLink(x.repo)).join("<br>"), buildSummary(s)].join(" | ") + " |");
  out.push("");
  for (const s of data.specs) {
    out.push("---", "", "## " + s.date + ": " + s.name, "",
      "> " + s.concept, "",
      "| | |", "| --- | --- |",
      "| Spec repo | " + repoLink(s.repo) + " |",
      "| Spec version | " + esc(s.specVersion) + " |",
      "| Source of the day | " + esc(s.source) + " |",
      "| Build status | " + buildSummary(s) + " |", "",
      "### Inspired by", "", inspiredTable(s));
    if ((s.alsoReviewed ?? []).length) out.push("Also reviewed that day and not used:", "", reviewedList(s), "");
    out.push("### Modules", "", modulesTable(s), "### Builds", "", buildsTable(s));
  }
  return out.join("\n").replace(/\n{3,}/g, "\n\n").trimEnd().replaceAll("`", "\x60") + "\n";
}

export function renderShowcaseMd(data) {
  const out = [];
  const top = data.specs.slice(0, SHOWCASE_COUNT);
  for (const s of top) {
    out.push("### " + s.name + " (" + s.date + ")", "", "> " + s.concept, "",
      "Spec: " + repoLink(s.repo) + " · version " + esc(s.specVersion) + " · build status: " + buildSummary(s), "",
      modulesTable(s), "**Inspired by:** " +
      s.inspiredBy.map((x) => repoLink(x.repo) + " (" + x.word.toLowerCase() + ": " + x.took.charAt(0).toLowerCase() + x.took.slice(1).replace(/\.$/, "") + ")").join("; ") + ".", "");
  }
  const rest = data.specs.length - top.length;
  out.push(rest > 0
    ? "And " + rest + " more in [SPECS.md](SPECS.md)."
    : "Every spec, with its inspiration and build status, is in [SPECS.md](SPECS.md) and [specs.json](specs.json).");
  return out.join("\n").replace(/\n{3,}/g, "\n\n") + "\n";
}

const MARK = (n) => ["<!-- " + n + "-START -->", "<!-- " + n + "-END -->"];
export function injectBlock(text, name, body) {
  const [a, b] = MARK(name);
  const i = text.indexOf(a), j = text.indexOf(b);
  if (i < 0 || j < i) throw new Error("README.md is missing the " + name + " markers");
  return text.slice(0, i + a.length) + "\n\n" + body.trimEnd() + "\n\n" + text.slice(j);
}

export function renderAll(data) {
  return {
    "SPECS.md": renderSpecsMd(data),
    "README.md": injectBlock(read("README.md"), "SHOWCASE", renderShowcaseMd(data)),
  };
}
export const writeRendered = (data) => {
  for (const [f, c] of Object.entries(renderAll(data))) writeFileSync(join(ROOT, f), c);
};
