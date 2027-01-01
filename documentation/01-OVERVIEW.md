# 01 · Architecture Overview

High-level technical overview of **Abhishek Kumar's Portfolio** — a static-first, accessible, offline-capable Progressive Web App (PWA) built with **React 19**, **TypeScript 7**, and **Vite 8**.

---

## 1. Design & Engineering Principles

| Principle | How It Is Implemented |
| --- | --- |
| **Static-first, zero backend** | All resume content is compiled from one typed module (`src/data/resume.ts`). Contact composition opens the user's mail client (`mailto:`) with validation — no fake backend endpoint or server dependency. |
| **Zero runtime CSS overhead** | Pure modular CSS (`src/index.css` + `src/App.css`) driven by CSS custom properties. No CSS-in-JS runtime, no utility-class compiler needed. |
| **Strict TypeScript everywhere** | Both `src/` (`tsconfig.app.json`) and `vite.config.ts` (`tsconfig.node.json`) run with `strict: true`, `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`, and `verbatimModuleSyntax`. |
| **Native Vite 8 PWA** | Zero third-party Service Worker plugin dependencies — `scripts/generate-sw.mjs` emits a content-hashed `dist/sw.js` after every production build. |
| **Accessibility & performance first** | Semantic HTML5 landmarks, skip link, ARIA state bindings, focus restoration, `prefers-reduced-motion`, `oxlint` `jsx-a11y` checks, and `@media print` export styling. |

---

## 2. Technology Stack

| Layer | Package / Tool | Version | Responsibility |
| --- | --- | --- | --- |
| UI Runtime | `react`, `react-dom` | `^19.3.1` | Component tree, hooks, StrictMode |
| Language | `typescript` | `^7.1.2` | Compile-time type safety via project references |
| Bundler & Dev Server | `vite`, `@vitejs/plugin-react` | `^8.4.6`, `^6.4.0` | HMR dev server, Rollup/Rolldown production build, asset hashing |
| Iconography | `lucide-react` | `^1.97.0` | UI icons (paired with inline `LinkedInIcon.tsx` since v1.97 removed brand icons) |
| Linter | `oxlint` | `^1.100.0` | Static checks (`typescript`, `react`, `oxc`, `jsx-a11y` plugins) |
| Formatter | `oxfmt` | `^0.85.0` | Consistent code formatting |
| Styling | CSS Custom Properties | Native | Editorial light/dark themes, responsive grids, animations, print CSS |
| PWA & Offline | Web Manifest + `scripts/generate-sw.mjs` | Native | Installability, precaching, runtime font caching, update toast |

---

## 3. Repository Map

```text
my-portfolio/
├── documentation/
│   ├── README.md                    # Documentation index & reading order
│   ├── ARCHITECTURE.md              # Hub pointing to modular docs (01–07)
│   ├── 01-OVERVIEW.md               # Architecture overview (this file)
│   ├── 02-COMPONENTS.md             # Full breakdown of all 12 React components
│   ├── 03-DATA-AND-HOOKS.md         # TypeScript data schemas & 4 custom hooks
│   ├── 04-STYLING-AND-THEMING.md    # Tokens, palettes, breakpoints, animations & print
│   ├── 05-PWA-AND-OFFLINE.md        # Manifest, icons, SW generator & caching lifecycle
│   ├── 06-ACCESSIBILITY-AND-QUALITY.md # a11y patterns, oxlint/oxfmt & TS strictness
│   └── 07-BUILD-AND-DEPLOYMENT.md   # Build pipeline, scripts, customization & hosting
├── public/
│   ├── apple-touch-icon.png         # 180×180 iOS home screen icon
│   ├── favicon.svg                  # Scalable AK. favicon
│   ├── manifest.webmanifest         # PWA manifest (icons, colors, shortcuts)
│   ├── pwa-192x192.png              # 192×192 standard app icon
│   ├── pwa-512x512.png              # 512×512 standard app icon
│   └── pwa-maskable-512x512.png     # 512×512 maskable icon with safe-zone padding
├── scripts/
│   └── generate-sw.mjs              # Post-build Service Worker generator
├── src/
│   ├── assets/
│   │   └── abhishek-photo.jpg       # Portrait imported via ES module (hashed by Vite)
│   ├── components/                  # 12 focused React components (see 02-COMPONENTS.md)
│   ├── data/
│   │   └── resume.ts                # Single source of truth for all content
│   ├── hooks/                       # 4 custom hooks (see 03-DATA-AND-HOOKS.md)
│   ├── App.css                      # Component & layout styles
│   ├── App.tsx                      # Root page composition
│   ├── index.css                    # Design tokens, light/dark themes, reset & print CSS
│   ├── main.tsx                     # React StrictMode mount entry
│   └── vite-env.d.ts                # `/// <reference types="vite/client" />`
├── .gitignore
├── .oxfmtrc.json                    # oxfmt configuration
├── .oxlintrc.json                   # oxlint configuration
├── index.html                       # Document shell, SEO, PWA meta & FOUC guard
├── package.json
├── package-lock.json
├── README.md                        # Quick-start project README
├── tsconfig.json                    # Solution-style TS project references
├── tsconfig.app.json                # Compiler options for src/
├── tsconfig.node.json               # Compiler options for vite.config.ts
└── vite.config.ts                   # Vite + @vitejs/plugin-react
```

---

## 4. Runtime Boot Sequence

From initial HTTP response to interactive, offline-capable app:

```mermaid
flowchart LR
    html["1. index.html received"] --> fouc["2. Inline theme script sets data-theme"]
    fouc --> css["3. index.css + App.css applied (zero flash)"]
    css --> mount["4. main.tsx mounts App in StrictMode"]
    mount --> hooks["5. useTheme + usePWA initialize"]
    hooks --> render["6. All 6 sections + Header + Footer render"]
    render --> obs["7. useInView + useScrollSpy bind observers"]
    obs --> sw["8. In PROD: window load registers /sw.js"]
```

### Why this sequence matters

1. **Zero theme flash (FOUC):** The inline script in `index.html` runs synchronously *before* `<script type="module" src="/src/main.tsx">`, so the very first browser paint matches the saved or OS theme.
2. **Non-blocking Service Worker:** `/sw.js` registers on `window.load` and only when `import.meta.env.PROD` is `true`, keeping first paint fast and `npm run dev` completely cache-free.
3. **Graceful asset bundling:** `src/assets/abhishek-photo.jpg` is ES-imported inside `Hero.tsx`, so Vite rewrites it to a content-hashed path (`dist/assets/abhishek-photo-*.jpg`) that `generate-sw.mjs` automatically precaches.

---

## 5. Page Section Flow & Background Rhythm

Vertical order follows the recommended recruiter scanning path: **Hook → Stack → Career Progression → Deep-Dive Platforms → Principles & Education → Contact**.

| # | Section | DOM ID | Component | Surface | In Nav? |
| --- | --- | --- | --- | --- | --- |
| 1 | Hero | `#top` | `Hero.tsx` | Plain (`--bg`) | Brand link |
| 2 | Skills & Engineering Stack | `#skills` | `SkillsSection.tsx` | Tinted (`--bg-elevated`) | Yes (`Skills`) |
| 3 | Professional Experience | `#experience` | `ExperienceSection.tsx` | Plain (`--bg`) | Yes (`Experience`) |
| 4 | Selected Production Platforms | `#work` | `ImpactSection.tsx` | Tinted (`--bg-elevated`) | Yes (`Platforms`) |
| 5 | Engineering Principles & Education | — | `EducationSection.tsx` | Plain (`--bg`) | No |
| 6 | Contact | `#contact` | `ContactSection.tsx` | Tinted (`--bg-elevated`) | Yes (`Contact`) |
| — | Footer | — | `Footer.tsx` | Tinted (`--bg-elevated`) | Quick links |

Every adjacent section cleanly alternates between `--bg` and `--bg-elevated`, and `NAV_LINKS` matches the scroll order strictly left-to-right.
