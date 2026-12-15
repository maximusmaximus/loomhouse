# Standing rules

Every spec this hub makes must satisfy all of these. They are the first thing [PROCESS.md](PROCESS.md) tells a run to read, and they are pre-wired into the template's traceability table ([pattern/docs/SPEC.md](pattern/docs/SPEC.md#3-requirement-traceability)) with the same ids. `npm run check` fails if the two lists drift apart.

A spec may add rules of its own below R21. It may not drop or weaken any of these.

| Id | Rule | What the spec must show |
| --- | --- | --- |
| R1 | **Spec only.** A spec repo holds the specification for a coding agent (Google Antigravity or any other). No application code and **no GitHub Pages site in the spec repo.** | README, AGENTS.md, docs; `npm run check` fails on Pages files or a Pages deploy workflow |
| R2 | **Combine two or more** art, music or design projects from the day's top-repos list into one coherent experience. Ideas, not code | The "why these projects" section in product.md |
| R3 | **"Inspired by"** section in the README and product.md naming and linking every source repo, with one line on what was taken from each | README and product.md; `npm run check` needs at least two links |
| R4 | **One-word repo name**, letters only, no hyphens. The built app's repo is also one word | The name in the README title and package name |
| R5 | **Best-practice responsive UI and UX** on phone, tablet and desktop. WCAG 2.2 AA | ux.md viewports and design system |
| R6 | **The "i" rule.** Any item needing more than three words to describe its function gets an "i" button. Every module has an "i" in the **top-right** of its header | ux.md, plus the info registry and its lint test |
| R7 | **Creative, easy data storage and reuse**: local-first, export and import, named reuse features, cloud sync after sign-in | data-and-sharing.md |
| R8 | **Share links with an OG image** (1200 by 630) of the creation, on every view where something is created | data-and-sharing.md, per-module sharing table |
| R9 | **A GitHub Pages view for the BUILT app** (demo or landing page), never for the spec repo | pages-view.md |
| R10 | **Phone sensors as useful**: gyro, camera, mic and others, each with a fallback and asked only on a tap | ux.md sensors table |
| R11 | **Device pairing** where a desktop is the preferred device, so a phone can act as controller and sensor | ux.md pairing flow, architecture.md protocol |
| R12 | **Google login wherever users save data.** Local creation never needs it | architecture.md Google sign-in |
| R13 | **A simple animated logo** for loading screens with strong special effects, plus a reduced-motion version | logo-loading.md |
| R14 | **Optimise load time and telemetry**: budgets enforced in CI, cookieless aggregate telemetry | performance-telemetry.md |
| R15 | **Cloudflare** Workers and related services host the app, with an architecture diagram | architecture.md |
| R16 | **Clear terms** on what is used and what is collected | privacy.md table, matching what the app really does |
| R17 | **Cookies where they help the user** (stay signed in, remember preferences, pair a phone), each listed, none for ads or cross-site tracking | privacy.md cookie table, with a test that matches it |
| R18 | **Unit, e2e and smoke tests must always pass** in CI. Never skip, weaken or delete a test to get green | testing.md pipeline used from the first commit |
| R19 | **BUILT.md is kept updated** with a link to every tool built from the spec | BUILT.md, build-process.md |
| R20 | **No personal information** (names, emails, addresses, secrets, wallet addresses) **and no device names** in any file or commit | `npm run check` privacy scan, plus human review |
| R21 | **Researched and cited**: current best practice for the key technologies, with sources, and a note of what the research changed | references.md |

## Naming and wording

- Repo names are one lowercase word, letters only. Titles are the same word capitalised.
- Say "the built app" for what a coding agent creates and "the spec" for the repo it reads.
- Short sentences, plain words, tables over long prose.

## Changing these rules

Edit this file and `pattern/docs/SPEC.md` together, in one pull request, and keep the ids in step. Existing specs keep the rules they were generated with. Note a change in the commit message so later runs know what is new.
