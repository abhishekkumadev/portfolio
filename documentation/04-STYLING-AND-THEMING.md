# 04 · Styling & Theming

Architecture of the CSS design system spanning `src/index.css` (global tokens, themes, reset, print) and `src/App.css` (layout, components, responsive breakpoints, animations).

---

## 1. Design Token Architecture (`src/index.css`)

All visual properties are defined via CSS custom properties under `:root` (default **Editorial Parchment & Deep Spruce** light theme) and overridden under `:root[data-theme='dark']` (**Obsidian Slate & Luminous Teal** dark theme).

### Color Palette Tokens

| Token | Light Mode | Dark Mode | Usage |
| --- | --- | --- | --- |
| `--bg` | `#f6f4ef` | `#0d1113` | Primary page canvas & plain sections |
| `--bg-elevated` | `#fbfaf7` | `#12171a` | Tinted alternating sections, cards-in-cards, footer |
| `--surface` | `#ffffff` | `#151c20` | Primary cards, header mobile drawer, modal, toasts |
| `--surface-subtle` | `#ece8df` | `#1c2429` | Neutral chips, hover pills, count badge bases |
| `--surface-hover` | `#f2efe8` | `#1d262c` | Hover surfaces on secondary/icon buttons |
| `--ink` | `#121619` | `#eff2f3` | Display headings & high-emphasis text |
| `--ink-secondary` | `#2e363c` | `#cdd5d9` | Lead text, labels, card summaries |
| `--ink-muted` | `#525b63` | `#98a3ab` | Body copy, bullets, nav links |
| `--ink-faint` | `#6f7880` | `#78848d` | Mono labels, copyright, dates |
| `--border` | `#ddd7cb` | `#242e35` | Subtle hairline borders & section dividers |
| `--border-strong` | `#c5bdb0` | `#34414b` | Secondary buttons & elevated toast borders |
| `--accent` | `#0f5257` | `#52c1c7` | Primary spruce/teal brand accent, active pills, metrics |
| `--accent-hover` | `#0a3c40` | `#72d2d7` | Primary button hover state |
| `--accent-soft` | `#e2efef` | `#132c2f` | Icon boxes, active nav pill, hero radial glow |
| `--accent-ink` | `#ffffff` | `#0a1416` | High-contrast text on `--accent` backgrounds |
| `--warm` | `#c2592a` | `#e68c57` | Secondary solar-amber highlight, kicker dot, featured timeline dot |
| `--warm-soft` | `#f8ebe4` | `#2e1f17` | Soft amber glow & `3M+ Proposals` scale badge |
| `--header-bg` | `rgba(246, 244, 239, 0.86)` | `rgba(13, 17, 19, 0.84)` | Translucent sticky header backdrop |

> **Adaptive pill count contrast:** Active filter count badges use `color-mix(in srgb, var(--accent-ink) 16%, transparent)` so contrast stays sharp against both deep spruce (light mode) and bright teal (dark mode).

### Typography, Radius & Elevation Tokens

| Token | Value | Purpose |
| --- | --- | --- |
| `--font-display` | `'Bricolage Grotesque', system-ui, ...` | Headings, hero title, KPI numerals, card titles |
| `--font-body` | `'Inter', system-ui, ...` | Paragraphs, bullets, buttons, form controls |
| `--font-mono` | `'JetBrains Mono', ui-monospace, ...` | Dates, eyebrows, section tags, tech chips |
| `--radius-sm` | `8px` | Inputs, chips, mobile nav items |
| `--radius-md` | `14px` | Metric cards, workflow nodes, contact items, toasts |
| `--radius-lg` | `20px` | Hero panel, system cards, experience cards, modal |
| `--max-width` | `1120px` | Centered `.container` max width |
| `--shadow-sm` / `md` / `lg` | Light soft shadows / Dark deeper shadows | Visual depth hierarchy |

---

## 2. Zero-FOUC Theme Bootstrap (`index.html`)

An inline script executes synchronously in `<head>` before any CSS renders React:

```js
(function () {
  try {
    var saved = localStorage.getItem('ak-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = saved === 'dark' || saved === 'light' ? saved : prefersDark ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {}
})();
```

This guarantees the first paint always matches the user's saved or OS preference with zero white/dark flash.

---

## 3. Responsive Breakpoint Strategy (`src/App.css`)

Fluid sizing uses `clamp()` for hero display (`clamp(2.65rem, 5.2vw, 4.1rem)`), hero subtitle (`clamp(1.12rem, 1.65vw, 1.32rem)`), and section titles (`clamp(1.75rem, 3vw, 2.4rem)`).

| Breakpoint | Component / Grid Change |
| --- | --- |
| `≤ 980px` | `.arch-workflow`: 4 cols → 2×2 (arrows hidden); `.skills-grid-3`: 3 cols → 2 cols; `.principles-grid`: 4 cols → 2 cols |
| `≤ 960px` | `.hero-grid`: 2 cols → 1 col stack; `.hero-section` padding tightened |
| `≤ 860px` | `.contact-grid`: 2 cols → 1 col stack |
| `≤ 820px` | `.section` vertical padding reduced (`80px` → `58px`); `.section-head` stacks left-aligned |
| `≤ 780px` | `.systems-grid`: 2 cols → 1 col |
| `≤ 760px` | Desktop nav, Save PDF & Install header buttons hidden → hamburger mobile drawer shown; `.skills-grid` & `.skills-grid-3` → 1 col |
| `≤ 720px` | `.footer-inner` and `.footer-bottom` stack left-aligned |
| `≤ 680px` | Timeline rail hidden (`.timeline-item` → 1 col); `.modal-summary-grid` → 1 col; modal padding reduced |
| `≤ 640px` | `.container` horizontal padding `24px` → `18px`; `.principles-grid` → 1 col; `.edu-card` stacks vertically |
| `≤ 560px` | `.arch-workflow`: 2×2 → 1 col |
| `≤ 480px` | `.metrics-grid`: 2×2 → 1 col; `.pwa-toast-stack` spans full width with `16px` margin |

---

## 4. Motion & Transitions

- **Scroll reveal (`.reveal` / `.reveal.is-visible`):** `opacity: 0 → 1` and `translateY(18px) → 0` over `0.6s cubic-bezier(0.22, 1, 0.36, 1)`.
- **Scroll progress bar (`.scroll-progress`):** GPU-composited `transform: scaleX(...)` with `transform-origin: 0 50%` and gradient `linear-gradient(90deg, var(--accent), var(--warm))`.
- **Modal entrance:** Backdrop `fadeIn` (`0.18s`), dialog `slideUp` (`0.2s cubic-bezier(0.22, 1, 0.36, 1)`).
- **Card hover lifts:** Subtle `translateY(-2px / -3px)` with accent border transition.
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` disables smooth scrolling, reveals elements immediately (`opacity: 1; transform: none`), and clamps all CSS transition/animation durations to `0.01ms`.

---

## 5. Print & PDF Export Styles (`@media print`)

Designed for the header **Save PDF** button (`window.print()`):

- Forces pure white `#ffffff` background, `#111111` ink, `10.5pt` base font size.
- Hides `.no-print`, `.site-header`, `.hero-actions`, `.contact-form-card`, `.filter-bar`, `.modal-backdrop`, and `.footer-top-btn`.
- Removes card drop shadows, adds crisp `#d0d0d0` borders, applies `break-inside: avoid` on `.card`, `.exp-card`, `.skill-card`, and `.edu-card`.
- Forces `.reveal` sections visible so un-scrolled sections still print cleanly.
