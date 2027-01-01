# 07 · Build, Customization & Deployment

Operational guide for local development, npm scripts, safe content/UI customization, and static hosting configuration.

---

## 1. Development vs Production Modes

| Capability | `npm run dev` | `npm run build && npm run preview` |
| --- | --- | --- |
| Vite HMR | Enabled | Disabled (serves built `dist/`) |
| TypeScript checking | IDE only | Enforced via `tsc -b` |
| Service Worker (`/sw.js`) | **Disabled** (`import.meta.env.PROD === false`) | **Enabled** & auto-generated |
| Install prompt (`Install` button) | Not active | Active (when browser criteria met) |
| Offline mode | Not active | Full offline precache of 11 URLs |

---

## 2. NPM Scripts Reference (`package.json`)

| Script | Exact Command | Purpose |
| --- | --- | --- |
| `npm run dev` | `vite` | Start local dev server with HMR |
| `npm run typecheck` | `tsc -b --noEmit` | Strict typecheck across app & Vite config |
| `npm run lint` | `oxlint` | Lint TS, React, oxc & `jsx-a11y` rules |
| `npm run lint:fix` | `oxlint --fix` | Auto-fix lint issues |
| `npm run format` | `oxfmt` | Format all tracked code |
| `npm run format:check` | `oxfmt --check` | Verify formatting in CI |
| `npm run build` | `tsc -b && vite build && node scripts/generate-sw.mjs` | Full production pipeline |
| `npm run preview` | `vite preview` | Serve `dist/` locally to verify build & PWA |

### Recommended Pre-Deploy Check

```powershell
cd D:\my-portfolio
npm run lint
npm run format:check
npm run typecheck
npm run build
npm run preview
```

---

## 3. Customization Cookbook

| Goal | File(s) to Edit | Notes |
| --- | --- | --- |
| Update name, summary, email, phone, LinkedIn | `src/data/resume.ts` (`PROFILE`) | Updates Header, Hero, Contact, and Footer automatically; also update meta tags in `index.html` |
| Update hero KPI metrics | `src/data/resume.ts` (`METRICS`) | Keep concise values (`9+`, `3M+`, `1,000+`, `70K+`) for balanced 2×2 grid |
| Add/edit skills | `src/data/resume.ts` (`SKILL_GROUPS`) | If adding a new group `id`, also add its icon to `ICON_MAP` in `src/components/SkillsSection.tsx` |
| Add a new job role | `src/data/resume.ts` (`EXPERIENCES`) | Add `featured: true` to give the role the amber timeline dot; add a filter entry in `ExperienceSection.tsx` if introducing a new `domain` |
| Add a new case study | `src/data/resume.ts` (`CASE_STUDIES`) | Clicking the card automatically populates `SystemModal`; set `hasWorkflowDiagram: true` only where the Solargraf workflow applies |
| Edit Solargraf workflow steps | `src/components/ArchitectureDiagram.tsx` (`STAGES`) | Each step includes icon, number, title, short meta, detail text, and stack layer |
| Replace portrait photo | `src/assets/abhishek-photo.jpg` | Keep landscape or square framing; adjust `object-position` in `.hero-portrait` (`src/App.css`) |
| Change brand colors | `src/index.css` (`--accent`, `--warm`, `--bg`, etc.) | Update both `:root` and `:root[data-theme='dark']`, plus `theme-color` in `index.html` & `manifest.webmanifest` |
| Reorder page sections | `src/App.tsx` (`<main>`) | Keep `section-tinted` alternating and reorder `NAV_LINKS` in `src/data/resume.ts` to match |
| Change caching behavior | `scripts/generate-sw.mjs` | Cache hash updates automatically on every build when `dist/` assets change |

---

## 4. Deployment & HTTP Caching Headers

`dist/` is purely static and can be deployed to any **HTTPS** host (required for Service Workers and PWA installation):

- **Cloudflare Pages / Workers Static Assets**
- **Vercel** (`Build command: npm run build`, `Output directory: dist`)
- **Netlify** (`Build command: npm run build`, `Publish directory: dist`)
- **GitHub Pages** (configure `base` in `vite.config.ts` if deploying under a repo subpath)

### Recommended Response Headers

```text
# Ensure browsers always check for updated Service Workers promptly
/sw.js
  Cache-Control: no-cache

# Keep manifest & HTML fresh across deployments
/index.html
  Cache-Control: no-cache

/manifest.webmanifest
  Cache-Control: no-cache
  Content-Type: application/manifest+json

# Vite content-hashes everything in /assets/ — cache aggressively
/assets/*
  Cache-Control: public, max-age=31536000, immutable
```

> **Tip for subpath deploys (e.g. GitHub Pages `/repo-name/`):** If you deploy under a non-root path instead of a custom domain, update `base` in `vite.config.ts`, `start_url` / `scope` / icon paths in `public/manifest.webmanifest`, and the root path prefix in `scripts/generate-sw.mjs` and `usePWA.ts`.
