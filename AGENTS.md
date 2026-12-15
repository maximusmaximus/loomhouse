# AGENTS.md

This repository is a **hub**, not a spec and not an app. It holds the reusable pattern for art, music and design app specs, and an index of every spec made from it. It has no GitHub Pages site.

## If you were asked to build apps from specs

1. Read [specs.json](specs.json). Each entry is one spec repo with its name, repo, spec version, concept, sources and current builds.
2. For each spec you will build, open that repo and follow **its own AGENTS.md**. Do not build inside the spec repo or in this hub.
3. Pick what to build: skip a spec that already has a `Live` build for its current spec version. Resume one that is `Planned` or `Building`.
4. Build in a **new one-word repo**. Done means unit, e2e and smoke tests pass in CI, it is deployed on Cloudflare, its GitHub Pages view is live, and every traceability row is met.
5. Add a row to the spec's BUILT.md. The hub updates itself from it (`npm run sync`). You do not edit specs.json for a build.

The rules every spec follows are in [RULES.md](RULES.md).

## If you were asked to make a new spec (the daily run)

Follow [PROCESS.md](PROCESS.md) exactly. In short: pick two or more art, music or design repos from the day's list, scaffold with `node scripts/new-spec.mjs <name>`, fill every `TODO(spec)`, publish, then `node scripts/add-spec.mjs entry.json`.

## Working rules

- Edit [specs.json](specs.json), never SPECS.md or the README showcase by hand. Run `npm run render`.
- Keep the template in [pattern/](pattern) and [RULES.md](RULES.md) in step.
- Run `npm run check` before every push. It must pass.
- No personal information, device names, wallet addresses or secrets in any file or commit.
- Do not add a Pages site or application code to this repo.
