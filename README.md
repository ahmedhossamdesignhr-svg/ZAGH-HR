# ZAGH HR

An Egyptian HR / payroll / attendance management system (RTL Arabic UI), migrated
from a single 4,505-line `index.html` monolith into a modular Vite project —
and shipped three ways from the same source: **web (PWA), mobile (Android/iOS),
and desktop (Windows/Mac/Linux)**.

## Getting started (web)

```bash
npm install
npm run dev       # local dev server with hot reload
npm run build     # production build -> dist/
npm run preview   # serve the built dist/ locally
```

Netlify deploys automatically via `netlify.toml` (`npm run build`, publishes `dist/`).
It's also a fully installable PWA (see below) — "Add to Home Screen" on mobile,
or the install icon in the address bar on desktop Chrome/Edge.

## What changed from the original single-file app

The original `index.html` had its entire logic in one inline `<script>` block.
The web-app migration is a **structural refactor, not a rewrite** — the
business logic, UI templates and data model are unchanged line-for-line
(verified with a scope-analysis pass and a full production build with zero
errors). What changed:

- **Split into ~30 ES modules** under `src/`, grouped by feature (see below).
- **Tailwind moved off the CDN** (`cdn.tailwindcss.com`, which Tailwind's own
  docs say not to use in production) to a real PostCSS build (`tailwind.config.js`,
  `postcss.config.js`), scanning `src/**/*.js` since the UI is built from JS
  template strings rather than static HTML.
- **Chart.js and Lucide moved from CDN `<script>` tags to npm packages**
  (pinned to the same versions the CDN was serving: `chart.js@4.4.1`,
  `lucide@0.460.0`), imported where they're actually used instead of relying
  on global variables.
- **The embedded base64 logo** (which alone accounted for most of the original
  551 KB file) is now a real file at `src/assets/logo.jpg`, referenced normally
  and content-hashed by the Vite build.
- **One `state` reassignment pattern changed.** ES modules don't allow an
  importing file to reassign an imported `let` binding, so the two places that
  used to do `state = getDefaultState()` / `state = {...}` (restoring a backup,
  resetting demo data) now call `setState(...)`, exported from `core/state.js`.
  This is the only behavioral-pattern change in the web migration — everything
  else is a straight move of existing code into its matching file.
- **PWA handled by `vite-plugin-pwa`** instead of a hand-written `sw.js`: the
  service worker is now auto-generated at build time with a precache list of
  every hashed asset the build actually produces (JS, CSS, HTML, images), so
  the app genuinely works offline after first load. `manifest.json` is
  generated from `vite.config.js` too (same content as before, now in one
  place instead of a separate static file).

## Architecture

```
index.html              Slim HTML shell (markup only, no inline script/style)
src/
  main.js               Entry point: imports every feature module, wires up
                         DOM event listeners that used to sit at the bottom
                         of the original script (login, sidebar, logout, etc.)
  app.js                Render loop: renderApp() (tab switch), renderNav(),
                         updateAuthUI(), applyThemeAndLang()
  core/
    constants.js         Statutory constants, nav config, salary grades
    payrollEngine.js      Egyptian income tax + payroll/insurance calculations
    state.js               State object, persistence (localStorage), cloud sync push
    helpers.js               Formatting, RBAC checks, toast/modal, audit log
  views/                 One file per feature area (18 total): dashboard,
                         attendance, contracts, payroll, alerts, employees,
                         recruitment, leavesPerf, loansAssets, eosb, ess,
                         orgAnalytics, expensesRoster, enterpriseHub,
                         settingsMedical, auditTrail, permissions
  ui/                    Cross-cutting UI: command palette (Ctrl+K), PWA
                         install prompt, e-signature pad, icon refresh helper
  cloudSync/             Google Apps Script template + Supabase sync modal
                         (optional cloud-sync backend, generated/configured
                         from within Enterprise Hub)
  reports/               Statutory CSV exports (bank transfer, tax annual,
                         Form S2) and the Reports Center modal
  auth/                  Demo-login autofill
  styles/main.css         Tailwind directives + the original custom CSS
  assets/logo.jpg         Extracted brand logo
public/                 Static assets served as-is (icons, _redirects).
                        manifest.json and sw.js are generated at build time
                        by vite-plugin-pwa (see vite.config.js), not stored here.
electron/main.js        Desktop app entry point (see below)
android/, ios/          Native mobile projects (see below)
capacitor.config.ts     Capacitor config shared by both native projects
```

Within each view file, the render function and its interactive handlers
(the ones that used to be scattered under a later "GLOBAL INTERACTIVE
HANDLERS" section of the original script) are now co-located — e.g.
everything attendance-related, including the selfie check-in camera flow,
lives in `views/attendance.js`.

### Why some functions are still attached to `window`

Most interactive handlers (`window.openAddEmpModal = function() {...}`, etc.)
are left exactly as they were. They're referenced from `onclick="window.foo()"`
attributes inside generated HTML strings, which only works through the real
global object — so these intentionally stay as `window.X` assignments rather
than being converted to `export`ed functions. Only the ~55 values that other
*modules* reference directly (render functions, `state`, formatting/helper
functions, constants) were converted to proper `export`/`import`.

---

## Mobile app (Android / iOS) — via Capacitor

The native projects are already scaffolded and synced with the current web
build (`android/`, `ios/`, `capacitor.config.ts`). Capacitor wraps the exact
same `dist/` build in a native WebView shell — no separate mobile codebase to
maintain.

**What's already done:** project scaffolding, app ID (`com.zagh.hr`), app name,
icons wired to the native projects, and — importantly — the native permissions
the app actually needs, which are easy to forget and cause silent failures or
crashes if missing:
- **Android** (`android/app/src/main/AndroidManifest.xml`): `ACCESS_FINE_LOCATION`
  / `ACCESS_COARSE_LOCATION` (GPS attendance check-in) and `CAMERA` (selfie
  check-in).
- **iOS** (`ios/App/App/Info.plist`): `NSLocationWhenInUseUsageDescription` and
  `NSCameraUsageDescription` — iOS **crashes immediately** if these are missing
  and the app calls geolocation/camera APIs, so these aren't optional.

**What you still need to do, on your own machine** (this can't be done from
here — it needs the Android/iOS SDKs and build tooling, which aren't available
in this environment):

```bash
npm run cap:android   # npm run build + cap sync, then opens Android Studio
npm run cap:ios       # same, but opens Xcode (macOS only)
```

From there it's a normal Android Studio / Xcode project: run on a device or
emulator, or build a signed release APK/AAB (Android) or archive for the App
Store (iOS) the usual way. Whenever you change anything in `src/`, run
`npm run cap:sync` before reopening the native IDE so it picks up the new web
build.

## Desktop app (Windows / Mac / Linux) — via Electron

`electron/main.js` is the entire desktop-specific codebase: it opens the built
`dist/index.html` in a native window. Nothing in `src/` changes for this.

```bash
npm run dev                 # terminal 1: start the Vite dev server
npm run electron:dev         # terminal 2: open Electron pointed at it
```

```bash
npm run electron:build       # builds dist/, then packages the current OS's installer
```

This was actually built and run here to confirm it works, not just scaffolded:
`npm run electron:build` on Linux produced a real, launchable `.AppImage`
(~135 MB — not included in this delivery since it's a rebuildable binary, not
source). Packaging for Windows (`.exe`/NSIS) and macOS (`.dmg`) is configured
in `package.json`'s `build` key, but actually producing those installers
needs to run on (or be cross-compiled for) that target OS — macOS builds in
particular generally need to run on real macOS hardware for code signing.

## Known follow-ups (not done in this pass)

- **Code splitting**: the web bundle is one ~210 KB (gzipped) JS chunk. Since
  each view is already its own module, converting the `renderApp()` switch in
  `app.js` to `import()` per tab would let Vite split per-view chunks loaded
  on demand — worth doing if initial load time matters.
- **Mobile-native camera/GPS plugins**: the app currently relies on the
  WebView's own `getUserMedia`/`navigator.geolocation` (now permission-enabled,
  see above). For more reliable cross-device behavior you'd eventually want
  `@capacitor/camera` and `@capacitor/geolocation` instead of the raw web APIs,
  but that's a code change inside `views/attendance.js`, not just config.
- The app's data layer is still `localStorage` plus an optional
  Google Sheets/Apps Script or Supabase sync (see `cloudSync/`) — that backend
  model wasn't changed, only reorganized into its own module. All three app
  shells (web/mobile/desktop) share this same local-first data model.
