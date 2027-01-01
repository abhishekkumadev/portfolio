# 05 · PWA & Offline Architecture

Complete guide to installability, app icons, Service Worker generation (`scripts/generate-sw.mjs`), runtime caching strategies, update lifecycle, and offline testing.

---

## 1. Web App Manifest (`public/manifest.webmanifest`)

| Field | Value | Purpose |
| --- | --- | --- |
| `name` | `"Abhishek Kumar — Staff Frontend Engineer"` | Full install dialog & OS app name |
| `short_name` | `"Abhishek"` | Home screen label |
| `start_url` / `scope` | `"/"` / `"/"` | Launches portfolio root as standalone app |
| `display` | `"standalone"` | Hides browser chrome when launched from home screen |
| `orientation` | `"any"` | Adapts across mobile portrait/landscape & desktop |
| `background_color` | `"#f6f4ef"` | Splash screen background matching light canvas |
| `theme_color` | `"#0f5257"` | App title bar & OS tint |
| `categories` | `["portfolio", "business", "productivity"]` | App store / browser categorization |
| `icons` | `192×192` (`any`), `512×512` (`any`), `512×512` (`maskable`) | Cross-platform desktop, Android & squircle masks |
| `shortcuts` | `Experience` (`/#experience`), `Contact` (`/#contact`) | Long-press / right-click quick actions |

### Branded App Icons (`public/`)

| File | Size | Style | Target |
| --- | --- | --- | --- |
| `favicon.svg` | Vector | Rounded `#0F5257` square + `AK` + `#E58A54` dot | Modern desktop browser tabs |
| `pwa-192x192.png` | `192×192` | Rounded `#0F5257` square | Android / Chrome install & shortcuts |
| `pwa-512x512.png` | `512×512` | Rounded `#0F5257` square | Splash screens & desktop app switcher |
| `pwa-maskable-512x512.png` | `512×512` | Full-bleed `#0F5257` with safe-zone padding | Android adaptive circular/squircle masks |
| `apple-touch-icon.png` | `180×180` | Full-bleed `#0F5257` (iOS applies corner mask) | iOS Safari "Add to Home Screen" |

### HTML Head Meta Tags (`index.html`)

- `<link rel="manifest" href="/manifest.webmanifest" />`
- `<link rel="icon" type="image/svg+xml" href="/favicon.svg" />` & PNG `192×192` fallback
- `<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />`
- Adaptive `<meta name="theme-color">` (`#0f5257` light / `#0d1113` dark)
- `mobile-web-app-capable`, `apple-mobile-web-app-capable`, `apple-mobile-web-app-status-bar-style`, `apple-mobile-web-app-title`

---

## 2. Build-Time Service Worker Generator (`scripts/generate-sw.mjs`)

Why a standalone Node ESM script instead of a third-party plugin?
- **Zero dependency bloat** and **100% compatibility with Vite 8**.
- Runs outside `vite.config.ts`, so `@types/node` is not required for `tsc -b`.
- Executed automatically as the final step of `npm run build`:

```text
tsc -b  ──►  vite build (dist/)  ──►  node scripts/generate-sw.mjs (dist/sw.js)
```

### How It Works

1. Recursively scans `dist/` via `walkFiles()`, skipping `sw.js` itself.
2. Normalizes Windows backslashes (`\`) to POSIX forward slashes (`/`) and prepends `'/'`.
3. Computes a deterministic 10-character SHA-256 digest over the sorted URL list → `const CACHE_NAME = 'ak-portfolio-<hash>'`.
4. Writes `dist/sw.js` containing the exact `PRECACHE_URLS` array (currently **11 URLs**, including the hashed portrait image, CSS, JS, manifest, favicon, and all 4 PNG icons).

---

## 3. Caching Strategies & Runtime Lifecycle

| Request Type | Strategy | Cache Bucket | Rationale |
| --- | --- | --- | --- |
| App shell (`PRECACHE_URLS`) | Atomic precache on `install` | `ak-portfolio-<hash>` | Instant offline availability after first visit |
| Same-origin navigation (`mode === 'navigate'`) | **Network-first**, cached `/index.html` fallback | `ak-portfolio-<hash>` | Fresh deployments appear immediately online; offline reload still serves app shell |
| Same-origin static assets (JS, CSS, JPG, PNG, SVG, manifest) | **Cache-first**, runtime populate on miss | `ak-portfolio-<hash>` | Instant load from local cache since Vite content-hashes filenames |
| Google Fonts (`fonts.googleapis.com`, `fonts.gstatic.com`) | **Stale-while-revalidate** | `ak-portfolio-fonts-v1` | Preserves typography offline after first load; silently updates in background |
| Non-GET or unrelated cross-origin requests | Bypassed (pass-through) | — | Avoids caching side effects or third-party opaque errors |

```mermaid
sequenceDiagram
    participant Browser
    participant App as App (usePWA.ts)
    participant SW as dist/sw.js
    participant Cache as Cache Storage
    participant Net as Origin / Fonts

    Note over Browser,SW: Production visit (window load)
    App->>SW: navigator.serviceWorker.register('/sw.js')
    SW->>Cache: install -> cache.addAll(PRECACHE_URLS)
    SW->>Cache: activate -> delete stale ak-portfolio-* caches
    SW-->>Browser: clients.claim()

    Note over Browser,Net: Navigation (reload / deep link)
    Browser->>SW: GET / (mode: navigate)
    SW->>Net: fetch(request)
    alt Online
        Net-->>SW: 200 index.html
        SW->>Cache: put('/index.html', clone)
        SW-->>Browser: fresh index.html
    else Offline
        Net--xSW: fetch failed
        SW->>Cache: match('/index.html') || match('/')
        Cache-->>Browser: cached app shell
    end

    Note over Browser,Net: Static asset (/assets/*)
    Browser->>SW: GET /assets/index-*.js
    SW->>Cache: match(request)
    Cache-->>Browser: instant cached asset

    Note over Browser,Net: Google Fonts
    Browser->>SW: GET fonts.googleapis.com / fonts.gstatic.com
    SW->>Cache: match in ak-portfolio-fonts-v1
    SW->>Net: background fetch & update cache
    SW-->>Browser: cached font or network response

    Note over Browser,App: New deploy detected
    SW-->>App: updatefound -> state 'installed' (waiting)
    App-->>Browser: Render PWAStatusBanner ("Refresh")
    Browser->>App: Click Refresh
    App->>SW: postMessage({ type: 'SKIP_WAITING' })
    SW-->>App: controllerchange
    App-->>Browser: window.location.reload() (once)
```

---

## 4. Client Integration (`usePWA.ts` + UI)

- **Development safety:** Service Worker registration is skipped when `import.meta.env.PROD` is `false`.
- **Install button:** `Header.tsx` shows **Install** (desktop) and **Install App** (mobile drawer) **only** when the browser fires `beforeinstallprompt`. Hidden immediately after `appinstalled`.
- **Status toast (`PWAStatusBanner.tsx`):** Appears in the bottom-right corner only when:
  - A newer SW version is waiting (`Refresh` triggers `SKIP_WAITING`, dismiss button hides until the next version arrives).
  - `navigator.onLine` becomes `false` (`Offline mode — viewing cached copy.`).

---

## 5. Testing & Caveats

### Local Verification Steps

```powershell
cd D:\my-portfolio
npm run build
npm run preview
```

1. Open the preview URL in Chrome or Edge while online.
2. Open **DevTools → Application → Manifest** (verify icons, `display: standalone`, zero errors) and **Service Workers** (verify `activated and is running`).
3. Click **Install** in the header (or the address-bar install icon).
4. Switch **DevTools → Network** to **Offline**, reload, and confirm the full portfolio, portrait photo, themes, filters, and case-study modal work seamlessly.

### Known Caveats

- The **very first visit** requires network access to download and install `/sw.js`.
- Google Fonts are cached after the first online load; if the first load fails offline before fonts download, the system fallback font stack renders cleanly.
- The **Compose Email** form delegates to `mailto:`, so sending/queuing while offline depends on the user's OS mail app.
