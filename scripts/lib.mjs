import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, dirname, resolve, relative } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
export const read = (p) => readFileSync(join(ROOT, p), "utf8");
export const exists = (p) => existsSync(join(ROOT, p));
export const readJson = (p) => JSON.parse(read(p));

const SKIP = new Set(["node_modules", ".git"]);

/** Every file under a directory (relative paths), skipping node_modules and .git. */
export function walk(dir = ".") {
  const out = [];
  for (const name of readdirSync(join(ROOT, dir)).sort()) {
    if (SKIP.has(name)) continue;
    const p = dir === "." ? name : join(dir, name).replace(/\\/g, "/");
    if (statSync(join(ROOT, p)).isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

export const markdownFiles = () => walk().filter((p) => p.endsWith(".md"));

/** GitHub-style heading slug. */
export function slug(text) {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s/g, "-");
}

/** Remove fenced code blocks so their contents are not parsed as prose. */
export function stripFences(md) {
  return md.replace(/^(\x60{3,}|~{3,})[^\n]*\n[\s\S]*?^\1[ \t]*$/gm, "");
}

export function headingSlugs(md) {
  const seen = new Map();
  const slugs = new Set();
  for (const m of stripFences(md).matchAll(/^#{1,6}\s+(.+?)\s*#*\s*$/gm)) {
    const base = slug(m[1].replace(/\x60/g, ""));
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    slugs.add(n === 0 ? base : base + "-" + n);
  }
  return slugs;
}

export { join, dirname, resolve, relative };
