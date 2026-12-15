# {{NAME}}

> {{TAGLINE}}

**{{NAME}}** is a **specification-only** repository for a web application. There is no application code here. The spec is the product. Anything built from it is listed in [BUILT.md](BUILT.md).

[![CI](https://github.com/{{OWNER}}/{{SLUG}}/actions/workflows/ci.yml/badge.svg)](https://github.com/{{OWNER}}/{{SLUG}}/actions/workflows/ci.yml)

Generated with the [{{HUB}} pattern]({{HUBURL}}) on {{DATE}}. The standing rules every spec follows are in [RULES.md]({{HUBURL}}/blob/main/RULES.md).

**Intended builder:** [Google Antigravity](https://antigravity.google/), the agentic IDE. Point it at this repo. [AGENTS.md](AGENTS.md) tells a coding agent how to read the spec and what must pass before anything counts as done. This repo is read as Markdown and has no website of its own.

## The idea in one minute

**TODO(spec):** one table with a row per module: what the person does, which phone sensors it can use, and the best device.

| Module | What you do | Phone sensors it can use | Best device |
| --- | --- | --- | --- |
| **ModuleOne** | Describe it in one line | Camera, gyro, mic or none | Desktop, phone or any |
| **ModuleTwo** | Describe it in one line | Camera, gyro, mic or none | Desktop, phone or any |

## Inspired by

**TODO(spec):** name every source repo (two or more), link it, give it one word, and say what was taken from it. Ideas, not code.

| Repo | One word | What inspired us |
| --- | --- | --- |
| [owner/repo-one](https://github.com/OWNER/repo-one) | **One** | What idea was taken from it |
| [owner/repo-two](https://github.com/OWNER/repo-two) | **Two** | What idea was taken from it |

## Documentation

| Doc | What is inside |
| --- | --- |
| [AGENTS.md](AGENTS.md) | Instructions for a coding agent building from this spec |
| [docs/SPEC.md](docs/SPEC.md) | Start here: summary, requirement traceability, definition of done |
| [docs/product.md](docs/product.md) | Concept, modules, personas, inspired-by credits, choice rationale |
| [docs/ux.md](docs/ux.md) | Viewports, design tokens, components, the "i" info rule, sensors, pairing |
| [docs/data-and-sharing.md](docs/data-and-sharing.md) | Local-first storage, sync, export and import, share links, OG images |
| [docs/architecture.md](docs/architecture.md) | Cloudflare architecture, APIs, data model, security, Google sign-in |
| [docs/privacy.md](docs/privacy.md) | Terms and privacy: what is used and collected, every cookie |
| [docs/performance-telemetry.md](docs/performance-telemetry.md) | Load budgets and privacy-friendly telemetry |
| [docs/logo-loading.md](docs/logo-loading.md) | The animated loading logo and its effects |
| [docs/testing.md](docs/testing.md) | Unit, e2e and smoke tests, the CI pipeline, release gates |
| [docs/pages-view.md](docs/pages-view.md) | The GitHub Pages demo or landing page the built app must have |
| [docs/build-process.md](docs/build-process.md) | What to do each time something is built from this spec |
| [docs/references.md](docs/references.md) | Researched sources behind the choices |

## Built from this spec

Nothing has been built yet. See **[BUILT.md](BUILT.md)**. Every time anything is built from this spec, add it there in the same pull request. CI checks that the file is well-formed.

## Repo layout

```text
README.md            overview, inspired by, links
AGENTS.md            how a coding agent builds from this spec
BUILT.md             tools built from this spec (keep updated)
LICENSE              MIT
docs/                the specification, split by topic
scripts/             repo checks (the only code here)
.github/workflows/   ci.yml (markdown lint, links, BUILT.md check, privacy scan)
```

## Checks on this repo

```sh
npm ci
npm run check   # markdown lint, relative links, BUILT.md format, privacy scan
```

## License

[MIT](LICENSE). The specification may be reused freely. Credits to inspiring projects remain in place.
