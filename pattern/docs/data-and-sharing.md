# Data, storage and sharing

## 1. Promise

Making something never needs an account. Everything is saved on the device first. Signing in with Google adds sync and share links. A person can always export everything and delete everything.

## 2. Local-first storage

| Store | Holds | Why |
| --- | --- | --- |
| IndexedDB | Records: creations, settings, history, tags | Structured, offline, fast queries |
| Origin Private File System | Large assets: images, audio, models, exports | Private, quick file access in workers |
| Cache Storage and service worker | The app shell and the last-used module | Offline start and fast repeat loads |
| Cookies | Only those listed in [privacy.md](privacy.md#2-cookies-and-similar-storage) | Sign-in and preferences |

Rules: versioned schemas with tested migrations, a storage quota meter in the Vault, a request for persistent storage after the first save, and no data lost on upgrade.

### Creative ways to keep and reuse

Make saving feel like part of making. Adopt these and add one or two that fit this app.

| Feature | What it does |
| --- | --- |
| **Pocket** | A one-tap "keep this" that drops the current element into a tray that follows the person across modules |
| **Stamp** | Save a palette, pose, recipe or preset as a reusable stamp, then apply it to anything |
| **Remix** | Open any creation, including a shared one, as a copy with its recipe intact and credit to the original |
| **Time scrub** | Scrub back through the history strip of a creation, and fork from any point |
| **Collections** | Group creations into shelves with a cover image |
| **Bundle** | A single file for a creation or a whole vault, with a hash, for export and import |
| **Drag, drop, paste** | Import by dropping a bundle or an image, or pasting from the clipboard |
| **Scan to receive** | Hand a creation to another device with a QR code, using the pairing channel, with no account |
| **Install anywhere** | The PWA is installable and opens offline with the last vault |
| **Quiet backup nudge** | After three creations, a gentle suggestion to sign in or export. Never a wall |

**TODO(spec):** the names and behaviour of this app's own keep-and-reuse features, and the bundle file extension.

## 3. Cloud sync after Google sign-in

- Sync is opt-in. Sign in with Google (see [architecture.md](architecture.md#5-google-sign-in)), then choose what to sync.
- Records go to D1 and large assets to R2, addressed by content hash so duplicates are stored once.
- Conflicts: last writer wins per field, and a conflicting edit makes a "conflict copy" instead of overwriting.
- Delete means delete: removing a creation or the account purges D1 rows, R2 objects and cached images.
- A signed-out person who tries to save to the cloud is offered sign-in, plus the no-account options: download and export.

### Bundle format

**TODO(spec):** describe the bundle: a zip with a manifest (schema version, id, created, hash list), the records as JSON and the assets. Importing validates the manifest and hashes and never runs code from a bundle.

## 4. Share links and OG images

Every view where something is made has a **Share** button in the module header. It shares a card of the creation.

### What happens on Share

1. The app renders the card locally (a still, plus an optional short loop).
2. If the person is signed in, the card is uploaded and gets a short public id. If not, the app offers **Sign in with Google to get a link**, or **Download the card** and **Copy the bundle** as no-account options.
3. The person picks visibility: **Unlisted link** (default) or **Private**.
4. The share sheet shows the link, a QR code, the system share dialog, a copy button and an "Unshare" button.

### Share page

`/s/{id}` is a fast, server-rendered page with the card, title, a playable preview when relevant, a "Remix" button and a link home. It sets full Open Graph and Twitter Card tags:

```html
<meta property="og:title" content="Title of the creation">
<meta property="og:description" content="Made with the app">
<meta property="og:type" content="website">
<meta property="og:url" content="https://example.invalid/s/abc123">
<meta property="og:image" content="https://example.invalid/og/abc123.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Short description of the creation">
<meta name="twitter:card" content="summary_large_image">
```

The host in the example is a placeholder and will be the deployed domain.

### OG image pipeline

- An edge Worker renders `/og/{id}.png` at **1200 by 630**, with the creation's own art, a palette strip, the title, a module badge and the wordmark.
- Layout is written as markup and styles, converted to SVG with satori, then to PNG with resvg. Both ship WebAssembly, which the Workers runtime only accepts when imported statically at build time. Use Workers-ready wrappers and test that a PNG renders inside the Workers runtime.
- Fonts are subset and bundled, never fetched at request time.
- Art comes from R2 by content hash. Output is cached at the edge and in R2 keyed by `content hash + template version`.
- Keep the PNG under 300 KB. Provide a plain fallback image when rendering fails. Pre-render on first share so crawlers never wait on a cold render.
- Alt text is generated from the title and module.

### Controls and safety

- Share ids are random and unguessable (at least 64 bits) and not sequential.
- **Unshare** deletes the share row and purges cached images and pages.
- Turnstile protects share creation. Rate limits apply per account and per network.
- User text in OG images is escaped and length-limited. The renderer fetches no remote images.
- Each share page has a "Report" link that creates a moderation record.

## 5. Per-module sharing table

**TODO(spec):** one row per module that creates something.

| View | What is shared | OG image shows |
| --- | --- | --- |
| ModuleOne | The creation card | The creation, title, module badge and wordmark |

## 6. Privacy of saved data

Saved data is the person's. It is not used to train models, sold or shown to others unless they share it. Details and retention are in [privacy.md](privacy.md).
