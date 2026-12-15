# Loomhouse

> A pattern that turns each day's top new GitHub repos into a spec for a new art, music and design app, plus an index of everything it has made.

[![CI](https://github.com/maximusmaximus/loomhouse/actions/workflows/ci.yml/badge.svg)](https://github.com/maximusmaximus/loomhouse/actions/workflows/ci.yml)

**Loomhouse** is a hub. Each run weaves two or more inspiring repos into one **spec repo**: a plain, tested Markdown specification that a coding agent such as [Google Antigravity](https://antigravity.google/) can build into a real app. The hub keeps the reusable pattern and a record of every day's project, what inspired it and what has been built from it.

There is no app code and no website here.

## How the pattern works

| Step | What happens | Where |
| --- | --- | --- |
| 1. Pick | Take the day's top new repos, choose two or more that are art, music or design | [PROCESS.md](PROCESS.md) |
| 2. Scaffold | Copy the template into a new one-word repo: `node scripts/new-spec.mjs <name>` | [pattern/](pattern) |
| 3. Specify | Fill the docs: product, UX, data and sharing, architecture, privacy, performance, logo, testing | [pattern/docs/](pattern/docs) |
| 4. Gate | The spec's CI checks docs, links, rules, privacy and that no Pages site exists | [pattern/scripts/](pattern/scripts) |
| 5. Index | Add the spec to the hub with its inspiration and links | [specs.json](specs.json), [SPECS.md](SPECS.md) |
| 6. Build | A coding agent builds it in a new repo and records it in the spec's BUILT.md | each spec's AGENTS.md |

Every spec carries the same [standing rules](RULES.md): a one-word name, an "Inspired by" section, responsive UI, the "i" info button, easy data storage with Google sign-in, share links with OG images, phone sensors and pairing, an animated loader, Cloudflare hosting, clear terms and cookies, and tests that always pass.

## What it has made

<!-- SHOWCASE-START -->

### Duskloom (2026-12-14)

> Draw, upload or snap a character and it becomes a pixel sprite, a puppet that follows your face and tilt, a soundtrack grown from its colours and your voice, and a dusk city you swing through with a paired phone.

Spec: [maximusmaximus/duskloom](https://github.com/maximusmaximus/duskloom) · version 0.1.1 · build status: Not built yet

| Module | What it does |
| --- | --- |
| **Atelier** | Draw, upload or snap a character and get a clean pixel sprite sheet (camera). |
| **Puppet** | Rig the character so it blinks, turns its head and follows you (camera, gyro). |
| **Score** | Grow a generative soundtrack from the character's colours and your voice (mic, motion). |
| **Skyline** | Swing the character through a painted city at sunset, best on desktop with a paired phone (gyro, touch). |
| **Postcard** | Freeze a moment into a shareable card, still or loop, with an OG image. |
| **Vault** | Keep, reuse, export and sync everything, with Google sign-in for the cloud. |

**Inspired by:** [cayden970207/nb3-pixel-character-craft](https://github.com/cayden970207/nb3-pixel-character-craft) (sprites: pose-driven pixel characters, grid extraction and auto-mirrored sprite sheets); [shino369/live2d-from-image](https://github.com/shino369/live2d-from-image) (puppets: turning one illustration into a rigged, expressive avatar with motion checks); [earthtojake/swingverse](https://github.com/earthtojake/swingverse) (swinging: a painted, shader-lit city at sunset that you move through with momentum).

Every spec, with its inspiration and build status, is in [SPECS.md](SPECS.md) and [specs.json](specs.json).

<!-- SHOWCASE-END -->

## How Antigravity uses it

- **Detect:** read [specs.json](specs.json). It lists every spec repo, its version and its builds, in a form a program can read.
- **Build:** open a listed spec repo and follow its `AGENTS.md`. The spec says what to build and what must pass.
- **Report:** add a row to that spec's `BUILT.md`. This hub picks it up on its next sync, so the showcase above shows the live tool.

Agent instructions for this hub are in [AGENTS.md](AGENTS.md).

## Layout

```text
README.md      this page, with the showcase
RULES.md       the standing rules every spec must meet
PROCESS.md     the daily run, step by step
SPECS.md       index of every spec, newest first (generated)
specs.json     the same data for programs (source of truth)
AGENTS.md      instructions for coding agents
pattern/       the copyable spec-repo template
scripts/       scaffold, add, render, sync and check scripts
```

## Use it

```sh
npm ci
node scripts/new-spec.mjs <name> --tagline "One sentence."   # scaffold a spec next to this hub
node scripts/add-spec.mjs entry.json                          # add it to the index
npm run check                                                 # lint, specs.json, links, template self-test, privacy scan
```

## License

[MIT](LICENSE). Credits to the projects each spec is inspired by stay in place.
