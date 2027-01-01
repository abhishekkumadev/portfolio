# Portfolio Documentation Index

Modular technical documentation for **Abhishek Kumar's Portfolio** (`React 19 · TypeScript 7 · Vite 8 · PWA`).

---

## Documents

| # | Document | What It Covers |
| --- | --- | --- |
| 01 | [Overview](./01-OVERVIEW.md) | Engineering principles, tech stack, repository map, runtime boot sequence, section order & background rhythm |
| 02 | [Component Architecture](./02-COMPONENTS.md) | Full Mermaid dependency graph plus detailed breakdown of `main.tsx`, `App.tsx`, and all **12 components** (props, state, hooks, events, responsive & a11y behavior) |
| 03 | [Data Layer & Hooks](./03-DATA-AND-HOOKS.md) | Every TypeScript interface & constant in `src/data/resume.ts` plus internals of `useTheme`, `useInView`, `useScrollSpy`, and `usePWA` |
| 04 | [Styling & Theming](./04-STYLING-AND-THEMING.md) | Light/dark CSS custom property tables, zero-FOUC bootstrap script, typography, all responsive breakpoints, motion, and `@media print` export |
| 05 | [PWA & Offline Architecture](./05-PWA-AND-OFFLINE.md) | Web App Manifest, branded `AK.` icons, `scripts/generate-sw.mjs`, caching strategies, Mermaid sequence diagram, update flow, testing & caveats |
| 06 | [Accessibility & Quality](./06-ACCESSIBILITY-AND-QUALITY.md) | Complete `a11y` checklist, TypeScript strictness (`tsconfig.*.json`), `oxlint` (`jsx-a11y`), `oxfmt`, and production bundle profile |
| 07 | [Build & Deployment](./07-BUILD-AND-DEPLOYMENT.md) | Dev vs prod differences, npm scripts, step-by-step customization cookbook, static hosting & HTTP `Cache-Control` headers |

---

## Quick Reading Paths

- **New to the codebase:** Start with [01 · Overview](./01-OVERVIEW.md) → [02 · Components](./02-COMPONENTS.md) → [03 · Data & Hooks](./03-DATA-AND-HOOKS.md).
- **Updating resume content or layout:** [03 · Data & Hooks](./03-DATA-AND-HOOKS.md) & [07 · Build & Deployment](./07-BUILD-AND-DEPLOYMENT.md).
- **Tuning colors, fonts, or mobile grids:** [04 · Styling & Theming](./04-STYLING-AND-THEMING.md).
- **Debugging offline caching or installability:** [05 · PWA & Offline](./05-PWA-AND-OFFLINE.md).
- **Running lint/format/a11y checks before shipping:** [06 · Accessibility & Quality](./06-ACCESSIBILITY-AND-QUALITY.md).
