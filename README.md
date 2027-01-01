# Abhishek Kumar — Portfolio

A responsive, accessible, offline-capable **Progressive Web App (PWA)** built with **React 19**, **TypeScript 7**, and **Vite 8**.

> Full modular architecture documentation (overview, all 12 components, data schemas, hooks, theming, PWA/offline lifecycle, accessibility, and deployment) lives in [`documentation/`](./documentation/README.md).

## Highlights

- **Editorial Light & Dark Themes** — persisted in `localStorage` with zero-flash bootstrap and `prefers-color-scheme` support
- **Installable PWA with Offline Support** — web manifest, branded `AK.` PNG icons (`any` + `maskable`), auto-versioned Service Worker precaching, install button, offline indicator, and update-ready refresh toast
- **Active Navigation & Scroll Progress** — scroll-spy nav highlighting and subtle top reading progress bar
- **Balanced 3-Column Skills Matrix** — filterable across Frontend & Mobile, Backend & Architecture, and Tooling, Testing & Performance
- **Career Timeline with Domain Filters** — 2017–2026 progression across Enphase Energy, Tekion, LetsTransport, Alethea Communications, and Cognizant Technology Solutions with role count badges
- **Interactive Solargraf Workflow Explorer** — clickable 4-stage financing workflow (`1,000+` installers, `3M+` proposals) and accessible case-study detail modal
- **Print / Save PDF Ready** — clean `@media print` stylesheet triggered from the header **Save PDF** button

## Tech Stack

- **UI:** React (`^19.3.1`), React DOM (`^19.3.1`), Lucide React (`^1.97.0`)
- **Language & Build:** TypeScript (`^7.1.2`), Vite (`^8.4.6`), `@vitejs/plugin-react` (`^6.4.0`)
- **Lint & Format:** `oxlint` (`^1.100.0`), `oxfmt` (`^0.85.0`)
- **Styling:** Modular CSS custom properties (`src/index.css` + `src/App.css`)
- **PWA:** Web App Manifest + zero-dependency post-build generator (`scripts/generate-sw.mjs`)

## Getting Started

```bash
npm install
npm run dev
```

To test **PWA installation and offline mode** (Service Workers register in production builds only):

```bash
npm run build
npm run preview
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite dev server |
| `npm run typecheck` | Run TypeScript type checking (`tsc -b --noEmit`) |
| `npm run lint` | Run `oxlint` |
| `npm run lint:fix` | Auto-fix lint issues with `oxlint --fix` |
| `npm run format` | Format code with `oxfmt` |
| `npm run format:check` | Check formatting with `oxfmt --check` |
| `npm run build` | Typecheck, build into `dist/`, and generate `dist/sw.js` |
| `npm run preview` | Preview the production build (with PWA & offline caching) |

## Documentation

- [Documentation Index](./documentation/README.md)
- [01 · Overview](./documentation/01-OVERVIEW.md)
- [02 · Component Architecture](./documentation/02-COMPONENTS.md)
- [03 · Data Layer & Hooks](./documentation/03-DATA-AND-HOOKS.md)
- [04 · Styling & Theming](./documentation/04-STYLING-AND-THEMING.md)
- [05 · PWA & Offline](./documentation/05-PWA-AND-OFFLINE.md)
- [06 · Accessibility & Quality](./documentation/06-ACCESSIBILITY-AND-QUALITY.md)
- [07 · Build & Deployment](./documentation/07-BUILD-AND-DEPLOYMENT.md)
