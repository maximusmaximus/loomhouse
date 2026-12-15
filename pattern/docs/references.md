# References

Sources consulted while researching this spec. The standing sources below come from the {{HUB}} pattern; add the sources for this spec's own technology under new headings. Each is linked once and grouped by topic. Where a source is a blog or community post it is marked as such in the title or used only as supporting evidence next to an official document.

## Inspired-by projects

**TODO(spec):** one link per source repo, as named in the README.

- [owner/repo-one (repo)](https://github.com/OWNER/repo-one)
- [owner/repo-two (repo)](https://github.com/OWNER/repo-two)

## Responsive UI, accessibility and design tokens

- [WCAG 2.2, W3C Recommendation](https://www.w3.org/TR/WCAG22/)
- [C39: prefers-reduced-motion to prevent motion, W3C WAI](https://www.w3.org/WAI/WCAG22/Techniques/css/C39)
- [Design Tokens Community Group format](https://www.designtokens.org/)
- [Web permissions best practices, web.dev](https://web.dev/articles/permissions-best-practices)

## Sensors: orientation, camera, microphone

- [DeviceOrientationEvent.requestPermission(), MDN](https://developer.mozilla.org/en-US/docs/Web/API/DeviceOrientationEvent/requestPermission_static)
- [Detecting device orientation, MDN](https://developer.mozilla.org/en-US/docs/Web/API/Device_orientation_events/Detecting_device_orientation)
- [MediaDevices.getUserMedia(), MDN](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia)
- [MediaTrackConstraints.facingMode, MDN](https://developer.mozilla.org/en-US/docs/Web/API/MediaTrackConstraints/facingMode)

## Audio, canvas, WebGL and WebGPU (keep what this app uses)

- [Web Audio API best practices, MDN](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices)
- [Autoplay and the audio context, Tone.js wiki](https://github.com/Tonejs/Tone.js/wiki/Autoplay)
- [WebGPURenderer, Three.js docs (WebGL 2 fallback)](https://threejs.org/docs/pages/WebGPURenderer.html)
- [WebGPU browser support, November 2026](https://threejsresources.com/webgpu/browser-support)

## Device pairing

- [Weblink signaling Worker on Durable Objects with WebSocket hibernation](https://github.com/99percentpeople/weblink-ws-worker/blob/main/README.md)
- [Zero-install P2P transfer: WebRTC signalling on Durable Objects](https://pinnadash.com/blog/p2p-file-transfer-webrtc/)
- [QR login with Cloudflare Durable Objects, BoxHero engineering](https://www.boxhero.io/engineering/qr-login-cloudflare-durable-objects)
- [Cloudflare Realtime TURN](https://developers.cloudflare.com/realtime/turn/)

## Cloudflare platform

- [Choosing a data or storage product, Cloudflare Workers docs](https://developers.cloudflare.com/workers/platform/storage-options/)
- [Validate the Turnstile token, Cloudflare docs](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/)
- [Workers Analytics Engine, Cloudflare docs](https://developers.cloudflare.com/analytics/analytics-engine/)
- [Durable Objects WebSockets and hibernation, Cloudflare docs](https://developers.cloudflare.com/durable-objects/best-practices/websockets/)

## Dynamic OG images on Workers

- [How do you generate OG images on Cloudflare Workers? (static WASM imports for satori and resvg)](https://lablamb.com/blog/og-images-cloudflare-workers-wasm/)
- [workers-og](https://github.com/kvnang/workers-og)
- [cf-wasm, WebAssembly wrappers for Workers](https://github.com/fineshopdesign/cf-wasm)

## Google sign-in

- [Verify the Google ID token on your server side](https://developers.google.com/identity/gsi/web/guides/verify-google-id-token)
- [Best practices for implementing Sign in with Google](https://developers.google.com/identity/siwg/best-practices)
- [Integration considerations for Sign in with Google](https://developers.google.com/identity/gsi/web/guides/integrate)

## Performance and telemetry

- [How the Core Web Vitals thresholds were defined, web.dev](https://web.dev/articles/defining-core-web-vitals-thresholds)
- [Interaction to Next Paint, web.dev](https://web.dev/articles/inp)
- [Largest Contentful Paint, web.dev](https://web.dev/articles/lcp)
- [Cloudflare Web Analytics, data origin and collection](https://developers.cloudflare.com/web-analytics/data-metrics/data-origin-and-collection/)
- [Cloudflare's privacy-first Web Analytics, blog](https://blog.cloudflare.com/privacy-first-web-analytics/)
- [web-vitals library](https://github.com/GoogleChrome/web-vitals)

## Testing and CI

- [Playwright, continuous integration](https://playwright.dev/docs/ci)
- [Vitest browser mode](https://vitest.dev/guide/browser/)
- [Vitest 5 release notes (browser trace view)](https://main.vitest.dev/blog/vitest-5.html)
- [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci)
- [axe-core accessibility engine](https://github.com/dequelabs/axe-core)

## GitHub Pages

- [actions/deploy-pages](https://github.com/actions/deploy-pages)
- [actions/upload-pages-artifact](https://github.com/actions/upload-pages-artifact)
- [Using custom workflows with GitHub Pages, GitHub Docs](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

## Privacy, cookies and consent

- [ICO: storage and access technologies, what are the exceptions](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/what-are-the-exceptions)
- [Your Europe: how to use cookies on your website](https://europa.eu/youreurope/business/growing/digitalising/online-privacy/index_en.htm)
- [Global Privacy Control](https://globalprivacycontrol.org/)

## What the research changed in this spec

| Finding | Change |
| --- | --- |
| Satori and resvg need WebAssembly imported statically on Workers, and the layout engine also uses WebAssembly | OG pipeline specifies Workers-ready wrappers and a test that renders a PNG inside the Workers runtime |
| iOS requires a tap to grant motion permission | Sensor gate pattern: explain, ask on a tap, calibrate, fallback |
| Three.js WebGPURenderer falls back to WebGL 2 automatically | One scene, two backends, and a forced-fallback test |
| Durable Objects can hold hibernating WebSockets for signaling | Pairing room design that costs nothing when idle, with TURN and relay fallbacks |
| Analytics Engine bindings are write-only | Separate private reader for the dashboard |
| Cloudflare Web Analytics uses no client-side state for analytics | Telemetry is cookieless, so no consent is needed for it |
| Google says to verify ID tokens on the server | Worker verifies signature, audience, expiry and nonce |
| Vitest browser mode complements but does not replace end-to-end runners | Both layers are specified |
| Strictly necessary storage is exempt from consent in EU and UK guidance | Cookie table separates necessary items from asked-for preferences |

**TODO(spec):** add findings from this spec's own research as rows above, and say what each changed.
