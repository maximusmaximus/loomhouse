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

### Pickloom (2026-12-17)

> Weave a cloth one pick at a time from four rival rows offered by hands that learn your taste through a tiny loom model you train in your browser, stop and steer the shuttle by voice mid-run, check every cell for faults, and hear the cloth play as music before you share it or take its draft to a real loom.

Spec: [maximusmaximus/pickloom](https://github.com/maximusmaximus/pickloom) · version 0.1.0 · build status: Not built yet

| Module | What it does |
| --- | --- |
| **Warp** | Set shafts, threading, tie-up and colours; pull warp colours from yarn with the camera, on the device. |
| **Weave** | Pick each row from four rival hands by tap, key, voice or paired phone, or Run the shuttle and hold it by speaking. |
| **Teach** | Train a tiny loom model in the browser on your own cloths, with task letters for each hand and a bits-per-pick score. |
| **Proof** | Check every cell for long floats, loose threads and unweavable lifts, with one-tap fixes. |
| **Play** | Hear the cloth as music row by row, scrub with a paired phone, record a take. |
| **Vault** | Keep cloths, swatches, taste cards and loom models; WIF and .pick export and import; sync after Google sign-in. |

**Inspired by:** [xzx34/PaperDraw](https://github.com/xzx34/PaperDraw) (rivals: several makers draw the same thing independently and a person picks side by side, with reference figures as the standard, written preferences as guidance, remarks kept word for word and one proofreading pass after the pick); [kaicianflone/LoomNano](https://github.com/kaicianflone/LoomNano) (tiny: a model small enough to train from scratch at home and run offline in a browser, where one leading character switches the task, measured by known-answer tests and bits per character); [jd-opensource/AnyDive](https://github.com/jd-opensource/AnyDive) (interrupt: real-time voice control you can interrupt, correct or continue: hold input the moment speech is detected locally, track exactly what was done, answer a read-only question and resume, and preview before control).

### Phaseloom (2026-12-16)

> Draw lines that become looping voices, accept answering lines a companion sketches in your own hand, let the loops drift in and out of phase, and check every alignment for clashes before you perform and share the take.

Spec: [maximusmaximus/phaseloom](https://github.com/maximusmaximus/phaseloom) · version 0.1.0 · build status: Not built yet

| Module | What it does |
| --- | --- |
| **Sketch** | Draw threads; each stroke loops as a voice snapped to a scale, pressure as loudness (pen pressure and tilt, camera trace). |
| **Echo** | A companion proposes answering lines in your own hand as ghosts you accept, nudge or wave away (paired phone tap or flick). |
| **Drift** | Slide, Rotate or Free processes move the loops in and out of phase on the audio clock (gyro, clap tempo). |
| **Proof** | Checks every alignment for clashes, collisions, out-of-range notes and dead air, says if it was exhaustive or sampled, and suggests fixes. |
| **Stage** | Perform the drift with a paired phone, record a take and share a card with an OG image (gyro, haptics). |
| **Vault** | Keep threads, Hands, Pattern cards, proofs and takes, export .phase bundles, MIDI and SVG, and sync with Google sign-in. |

**Inspired by:** [TianyuCodings/NanoSkydive](https://github.com/TianyuCodings/NanoSkydive) (loop: one look, one short action from a closed grammar acted on at once, a point before acting, and a plan-first mode); [deonmenezes/hinge-skillAll](https://github.com/deonmenezes/hinge-skillAll) (hand: drafting in your own style from short local notes, with every draft reviewed by you and nothing automated); [builtin-pb/Lachesis](https://github.com/builtin-pb/Lachesis) (proof: checking every possible timing instead of a few, named failure classes, a stated error bound, and checking the model against real behaviour).

### Tressloom (2026-12-15)

> Grow thousands of glowing strands on any form and comb, cut and curl them by hand, by voice or with a paired phone; they move with real physics, sing like plucked strings, and become a shareable portrait or loop.

Spec: [maximusmaximus/tressloom](https://github.com/maximusmaximus/tressloom) · version 0.1.0 · build status: Not built yet

| Module | What it does |
| --- | --- |
| **Ground** | Pick or import a form and paint the zones where strands grow and how they flow (camera). |
| **Groom** | Grow strands and sculpt them with comb, cut, curl and puff brushes and live physics, best on desktop with a paired phone (gyro, touch, camera). |
| **Ask** | Say or type what to change; it shows the target first, then acts or asks (on-device speech). |
| **Strum** | Every strand is a plucked string: comb to play, breathe to blow wind, record a loop (mic, gyro). |
| **Portrait** | Light and frame the groom as a still or loop and share a card with an OG image (gyro). |
| **Vault** | Keep locks, styles and tunings, export .tress bundles and curves, and sync with Google sign-in. |

**Inspired by:** [vibegameengine/mesh-2-hair](https://github.com/vibegameengine/mesh-2-hair) (strands: strand curves grown from painted zones and root-flow markers, sculpt brushes and live inextensible strand physics on WebGPU); [EschatiaLabs/localdive](https://github.com/EschatiaLabs/localdive) (voice: talking to the screen with on-device speech, a show-me pointer before acting, and asking when confidence is low); [current/matter](https://github.com/current/matter) (remote: pairing a phone or browser with a link as a companion surface, and questions shown first as lettered answer cards).

And 1 more in [SPECS.md](SPECS.md).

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
