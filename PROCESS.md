# The daily run

How a run turns one day's list of top new GitHub repos into a new spec repo, and adds it to this hub. The steps are the same every time. An agent can follow them without asking anything.

A run produces: **one new public spec repo** (one-word name), **one new entry in [specs.json](specs.json)** (which regenerates [SPECS.md](SPECS.md) and the README showcase), and a green CI run in both repos.

## Before you start

- `gh` is signed in to the GitHub account that owns the hub. Node 20 or newer.
- This hub is cloned and `npm ci` has run.
- Read [RULES.md](RULES.md). Open [SPECS.md](SPECS.md) to see what has already been made, so today's spec is different.

## Steps

1. **Get the day's list.** Take that day's top new GitHub repos from the Top Product Research bot. Note the date (YYYY-MM-DD) and keep the whole list.
2. **Pick two or more** repos that are art, music or design relevant and combine into one experience. Prefer three. Skip anything that is not creative work. For each pick, write one line on **what idea is taken from it** (ideas, not code) and check its licence. Write down every repo you looked at and did not use, with a reason: these become `alsoReviewed`.
3. **Research** the best current practice for the key technologies the experience needs (sensors, audio, graphics, pairing, OG images, Cloudflare). Keep the source links for references.md.
4. **Choose the name.** One lowercase word, letters only, not already a repo on the account and not in [specs.json](specs.json). Check with `gh repo view <owner>/<name>` (it must fail).
5. **Scaffold** from the template:

   ```sh
   node scripts/new-spec.mjs <name> --tagline "One sentence promise." --git
   ```

   This creates <name>/ next to the hub with every placeholder replaced and a "Generated with the Loomhouse pattern" line in its README.
6. **Fill in the spec.** In the new repo run `grep -rn "TODO(spec)" .` and replace every marker: modules, personas, "Inspired by", palette, info registry, sensors and fallbacks, data model, routes, cookies, budgets, logo concept, tests, references. Keep all 21 rows of the traceability table and add spec-specific rows below them. The strict check fails until none are left.
7. **Verify.** In the new repo: `npm ci && npm run check`. It must pass.
8. **Publish.**

   ```sh
   gh repo create <owner>/<name> --public --source . --push --description "<tagline>"
   ```

   Wait for CI to pass. Confirm there is no Pages site: `gh api repos/<owner>/<name>/pages` must return 404.
9. **Add the hub entry.** Write `entry.json` (see the shape below), then in this hub:

   ```sh
   node scripts/add-spec.mjs entry.json   # inserts newest first, regenerates SPECS.md and the README showcase
   npm run check                          # lint, specs.json, repos exist, links, template self-test, privacy scan
   ```

10. **Commit and push the hub.** Message: `Add <Name> spec (<date>)`. Wait for the hub's CI to pass.
11. **Report** the spec repo link, the hub entry and both CI results.

## Entry shape

```json
{
  "date": "YYYY-MM-DD",
  "name": "Name",
  "repo": "owner/name",
  "specVersion": "0.1.0",
  "concept": "One sentence: what a person makes and what happens to it.",
  "source": "Top Product Research daily list, YYYY-MM-DD",
  "inspiredBy": [
    { "repo": "owner/source-repo", "word": "Word", "took": "One line on the idea taken." },
    { "repo": "owner/other-repo", "word": "Word", "took": "One line on the idea taken." }
  ],
  "alsoReviewed": [{ "name": "What it was", "repo": "owner/repo", "why": "Why it was skipped." }],
  "modules": [{ "name": "Module", "summary": "What it does in one line." }],
  "builds": []
}
```

Rules for the entry: the name matches the repo name; at least two `inspiredBy` repos; at least one module; newest first (the script handles order); `repo` in `alsoReviewed` is optional. `npm run check` validates all of it.

## After a build

A coding agent that builds a spec adds a row to that spec's BUILT.md. The hub refreshes build status from there:

```sh
npm run sync     # reads BUILT.md from every spec repo, updates specs.json, re-renders
npm run check
```

The `sync-built` workflow does this every day and by hand, and commits the result.

## Checks and gates

| Where | Command | What it checks |
| --- | --- | --- |
| Spec repo | `npm run check` | Markdown lint, no TODO markers, Inspired by section, one-word name, no Pages site, traceability rows, links, BUILT.md format, privacy scan |
| Hub | `npm run check` | Lint, specs.json schema, SPECS.md and README in step with it, every listed repo exists and is detectable, RULES.md matches the template, links, template self-test, no Pages site, privacy scan |

Never publish a spec or hub change with a failing check, and never edit a check to get past it.
