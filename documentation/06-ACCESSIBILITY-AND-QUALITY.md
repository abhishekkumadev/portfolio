# 06 · Accessibility & Quality Tooling

Reference for accessibility (`a11y`) engineering, TypeScript strictness, `oxlint`, `oxfmt`, and production bundle hygiene.

---

## 1. Accessibility Implementation Checklist

| Area | Implementation | Location |
| --- | --- | --- |
| **Document structure** | Proper landmarks: `<header>`, `<nav>` (labeled Primary / Mobile / Footer), `<main id="main-content">`, `<section>`, `<aside>`, `<footer>` | `App.tsx`, `Header.tsx`, `Hero.tsx`, `Footer.tsx` |
| **Heading hierarchy** | Single `<h1>` (`Abhishek Kumar.`), sequential `<h2>` per section, `<h3>` for cards/modal titles | All sections & `SystemModal.tsx` |
| **Skip navigation** | `.skip-link` jumps straight to `#main-content`; positioned off-screen until focused (`top: 16px` on `:focus`) | `App.tsx`, `index.css` |
| **Focus visibility** | Global `:focus-visible` outline (`2px solid var(--accent); outline-offset: 3px`) | `index.css` |
| **Active nav state** | `aria-current="true"` on the active link (desktop & mobile) | `Header.tsx` |
| **Filter pills** | Grouped with `role="group"` + `aria-label`; each button exposes `aria-pressed` | `ExperienceSection.tsx`, `SkillsSection.tsx` |
| **Workflow explorer** | Full ARIA tab pattern: `role="tablist"`, `role="tab"`, `aria-selected`, `role="tabpanel"` | `ArchitectureDiagram.tsx` |
| **Mobile menu** | `aria-expanded`, `aria-controls="mobile-nav-drawer"`, `Escape` key closes drawer | `Header.tsx` |
| **Modal dialog** | `role="dialog"`, `aria-modal="true"`, `aria-labelledby="modal-study-title"`, scroll lock, `Escape` + backdrop close, initial close-button focus, focus restored to trigger on close | `SystemModal.tsx` |
| **Form validation** | Explicit `<label htmlFor>` associations, `noValidate` + custom error messaging with `role="alert"`, status confirmation with `role="status"` | `ContactSection.tsx` |
| **Live notifications** | `aria-live="polite"` container with `role="status"` toasts | `PWAStatusBanner.tsx` |
| **Decorative graphics** | All decorative icons, timeline rails, monogram marks, and arrow connectors carry `aria-hidden="true"` | All components |
| **Reduced motion** | `@media (prefers-reduced-motion: reduce)` + JS check inside `useInView` | `index.css`, `useInView.ts` |
| **Color contrast** | Curated light/dark palettes; adaptive `color-mix()` count badge backgrounds | `index.css`, `App.css` |

---

## 2. TypeScript Configuration

Uses solution-style project references in `tsconfig.json`:

- **`tsconfig.app.json`** — compiles `src/` (`target: ES2022`, `lib: ["ES2022", "DOM", "DOM.Iterable"]`, `jsx: react-jsx`)
- **`tsconfig.node.json`** — compiles `vite.config.ts` (`target: ES2023`, `lib: ["ES2023"]`)

Key strictness flags enabled in **both** configs:

| Flag | Effect |
| --- | --- |
| `strict: true` | Enables all strict type checks |
| `noUnusedLocals: true` | Fails build on unused variables |
| `noUnusedParameters: true` | Fails build on unused function parameters |
| `noFallthroughCasesInSwitch: true` | Prevents accidental switch fallthrough |
| `verbatimModuleSyntax: true` | Enforces explicit `import type` for type-only imports |
| `moduleResolution: "bundler"` | Matches Vite's ESM resolver |
| `allowImportingTsExtensions: true` | Permits explicit `.tsx`/`.ts` imports (e.g. `App.tsx` in `main.tsx`) |
| `noEmit: true` | Vite handles transpilation; `tsc -b` performs pure typechecking |

Ambient Vite types are enabled via `src/vite-env.d.ts`:

```ts
/// <reference types="vite/client" />
```

This types CSS side-effect imports (`import './App.css'`), image ES imports (`import portraitImg from '../assets/abhishek-photo.jpg'`), and `import.meta.env.PROD`.

---

## 3. Linting (`oxlint`)

Configured in `.oxlintrc.json`:

- **Enabled plugins:** `typescript`, `react`, `oxc`, `jsx-a11y`
- **Categories:** `correctness: "error"`, `suspicious: "warn"`
- **Environments:** `browser`, `es2022`, `node`
- **Rule overrides:**
  - `react/react-in-jsx-scope: "off"` (React 19 automatic JSX runtime)
  - `react/exhaustive-deps: "warn"`
  - `react/rules-of-hooks: "error"`
- **Ignored paths:** `dist`, `node_modules`

Commands:
```bash
npm run lint
npm run lint:fix
```

---

## 4. Formatting (`oxfmt`)

Configured in `.oxfmtrc.json`:

| Option | Value |
| --- | --- |
| `printWidth` | `100` |
| `tabWidth` | `2` |
| `useTabs` | `false` |
| `semi` | `true` |
| `singleQuote` | `true` |
| `trailingComma` | `"es5"` |
| `endOfLine` | `"lf"` |
| `ignorePatterns` | `["dist", "node_modules", "package-lock.json"]` |

Commands:
```bash
npm run format
npm run format:check
```

---

## 5. Production Bundle Profile

Typical output from `npm run build` (`vite v8.4.6`):

| Artifact | Size | Gzip | Notes |
| --- | --- | --- | --- |
| `dist/index.html` | `~2.73 kB` | `~1.16 kB` | Includes SEO, OG, PWA meta & inline FOUC guard |
| `dist/assets/index-*.css` | `~26.78 kB` | `~5.52 kB` | Complete design system, themes, layout & print CSS |
| `dist/assets/index-*.js` | `~269.28 kB` | `~82.69 kB` | React 19 + app components + Lucide tree-shaken icons |
| `dist/assets/abhishek-photo-*.jpg` | `~387.55 kB` | — | Portrait photo (content-hashed & precached) |
| `dist/sw.js` | Generated | — | Auto-versioned Service Worker with 11 precached URLs |
