# UI and UX

## 1. Goals

- One calm, fast interface that feels native on a phone, a tablet and a desktop.
- A first creation within a minute, with no account.
- Plain words. Anything that needs more than three words to explain is explained behind an "i".

## 2. Viewports and layout

Design mobile first, then enhance. Use container queries for components and media queries only for page layout.

| Class | Width | Layout |
| --- | --- | --- |
| Phone | 320 to 599 px | One column, bottom navigation inside the thumb zone, sheets instead of side panels |
| Tablet | 600 to 1023 px | Two panes (canvas and tools), navigation rail, both orientations supported |
| Desktop | 1024 to 1439 px | Three regions (navigation, canvas, inspector), keyboard shortcuts, hover states |
| Large | 1440 px and up | Same as desktop with a maximum content width; extra space goes to the canvas |

Rules for every viewport:

- Use dynamic viewport units (`dvh`), safe-area insets and no fixed pixel heights for full-screen views.
- Touch targets are at least 44 by 44 CSS pixels. WCAG 2.2 requires 24 minimum.
- Nothing important is reachable only by hover, drag or a long press. Offer a button or keyboard path.
- Support portrait and landscape, light and dark, high contrast and forced colours.
- Never trap scroll. One scroll region per view.

## 3. Design system

### Tokens

Define colour, type scale, spacing, radius, elevation, motion and z-index as CSS custom properties from one token file (Design Tokens format). Components read tokens only, never raw values.

**TODO(spec):** the palette and typography for this app (name the ramp, the display and body fonts, and the accent colour for each module).

### Components

Build on accessible headless primitives: button, dialog, popover, tabs, menu, tooltip, toast, slider, switch. Add the app's own: `InfoButton`, `ModuleHeader`, `ShareSheet`, `Loader`, `PairingPanel`, `Vault tray`.

### Accessibility

- WCAG 2.2 AA. Visible focus, logical order, labels for every control, text contrast at least 4.5 to 1.
- Respect `prefers-reduced-motion`, `prefers-contrast` and `prefers-color-scheme`.
- Every canvas has a text alternative and keyboard controls for its main actions.
- axe checks run in CI on every main view.

## 4. The "i" info rule

Two parts, both mandatory.

1. **Any item that needs more than three words to describe its function** gets an "i" button next to it, instead of a long label. The label stays at three words or fewer. Examples: a toggle, a menu item, a slider.
2. **Every module has an "i" in the top-right corner of its header.** It opens a short panel: what this module does, how to use it, which sensors it uses and why, what it saves, and what its Share button shares.

Behaviour:

- The "i" is a real button with an accessible name ("About" plus the item), at least 44 px, in the same place in every module.
- It opens a popover on desktop and a bottom sheet on phones. Escape closes it and returns focus to the button. Tapping outside closes it.
- Content is two to four short lines, with an optional "Learn more" link. No jargon.
- Content lives in one **info registry** (a typed file keyed by id) so it can be linted, translated and tested.

### Registry shape

```ts
type InfoEntry = {
  id: string;          // "module.one" or "control.mirror-pose"
  title: string;       // three words or fewer
  body: string;        // two to four short lines
  learnMoreHref?: string;
};
```

### Starter set of "i" entries

**TODO(spec):** list the first entries: one per module (`module.<name>`) plus each control whose label would need more than three words.

| Id | Title | Body (draft) |
| --- | --- | --- |
| `module.one` | About ModuleOne | What it does, how to use it, what it saves and shares |

## 5. Navigation and structure

- One top-level navigation listing the modules, a persistent Vault entry and Settings.
- Each module header: back or menu on the left, title, Share, then the "i" in the top-right corner.
- Deep links for every module and every shared creation. The browser back button always works.
- First run: a single, skippable welcome that shows the loading logo's final frame and one sentence.

**TODO(spec):** the module list and the order in navigation.

## 6. Sensors and fallbacks

Sensors are a bonus. Ask only when the person starts a feature that needs one, explain why in one line, and keep working if they say no.

| Sensor | Web API | Use it for | Rules | Fallback |
| --- | --- | --- | --- | --- |
| Gyro and tilt | `DeviceOrientationEvent` and `DeviceMotionEvent` | Steering, parallax, tilt-to-look | HTTPS only. iOS needs `requestPermission()` from a tap. Smooth with a low-pass filter and a dead zone, calibrate to the current pose | Touch drag, on-screen joystick, arrow keys |
| Camera | `getUserMedia` video, `facingMode` | Capture, face follow, scan | From a tap. Process on the device. Stop tracks when the view closes. Show a clear "camera on" indicator | File upload, drawing, sample images |
| Microphone | `getUserMedia` audio, Web Audio | Voice as input, level meters | From a tap. Analyse live, never record unless the person presses record | Sliders, keyboard, sample loops |
| Touch and pointer | Pointer Events | Drawing, gestures | Pressure and tilt if present | Mouse and keyboard |
| Haptics | `navigator.vibrate` (where supported) | Light feedback | Optional, off in reduced-motion mode | Visual feedback |

**TODO(spec):** which sensors each module uses, and the exact fallback for each.

Sensor gate pattern: explain, ask on a tap, calibrate, then fall back gracefully. Telemetry records only whether permission was granted, never sensor values.

## 7. Device pairing

Where a larger screen is the better place to make or view something, the phone can **pair** and act as controller and sensor.

### Flow

1. On the desktop, the person presses "Pair a phone". A short code and a QR code appear, valid for a few minutes.
2. On the phone, they scan the QR or type the code. The phone shows what it will share (for example tilt and touch) and asks to start the sensors.
3. The two connect, peer-to-peer where possible and through a relay where not. A status chip shows "Connected" on both.
4. The phone's sensors drive the desktop view. Either side can end the pairing at any time.

### Rules

- Pairing is optional and only offered in modules where desktop is preferred.
- One desktop and one phone per room. A third device is rejected.
- Codes expire, work once and are rate limited.
- Only derived numbers go to the paired device, for example angles, never raw camera or audio.
- The protocol is in [architecture.md](architecture.md#6-pairing-protocol).

**TODO(spec):** which modules offer pairing and what the phone controls in each.

## 8. Motion and effects

Use motion to explain, not decorate. Animate only `transform` and `opacity` where possible. Every effect has a reduced-motion version. Provide a quality setting (Low, Balanced, High) that is chosen from device capability and measured frame time.

## 9. Internationalisation

Externalise every string, including the info registry. Use `Intl` for numbers and dates. Support right-to-left layout with logical CSS properties. Start with English and keep the string files ready for more.
