# 02 · Component Architecture

Complete reference for the root `App` shell and all **12 components** inside `src/components/`, including props, local state, hooks, data dependencies, interactions, and accessibility behavior.

---

## 1. Component Dependency Graph

```mermaid
flowchart TD
    main["main.tsx"] --> app["App.tsx"]

    subgraph Hooks_Root["Root Hooks"]
        ut["useTheme"]
        up["usePWA"]
    end

    app --> ut
    app --> up

    app --> skip["Skip Link (.skip-link)"]
    app --> header["Header.tsx"]
    header --> uss["useScrollSpy"]

    app --> main_el["main#main-content"]
    main_el --> hero["Hero.tsx"]
    main_el --> skills["SkillsSection.tsx"]
    main_el --> exp["ExperienceSection.tsx"]
    main_el --> impact["ImpactSection.tsx"]
    main_el --> edu["EducationSection.tsx"]
    main_el --> contact["ContactSection.tsx"]

    skills --> uiv1["useInView"]
    exp --> uiv2["useInView"]
    impact --> uiv3["useInView"]
    edu --> uiv4["useInView"]
    contact --> uiv5["useInView"]

    impact --> arch1["ArchitectureDiagram.tsx"]
    impact --> modal["SystemModal.tsx"]
    modal --> arch2["ArchitectureDiagram.tsx"]

    hero --> li1["LinkedInIcon.tsx"]
    hero --> gh1["GitHubIcon.tsx"]
    contact --> li2["LinkedInIcon.tsx"]
    contact --> gh2["GitHubIcon.tsx"]

    app --> footer["Footer.tsx"]
    footer --> li3["LinkedInIcon.tsx"]
    footer --> gh3["GitHubIcon.tsx"]

    app --> toast["PWAStatusBanner.tsx"]
```

---

## 2. Root Shell (`src/main.tsx` & `src/App.tsx`)

### `src/main.tsx`
- Imports `StrictMode` and `createRoot` from React 19.
- Imports `./index.css` first so base tokens and reset load before component rules in `App.css`.
- Mounts `<App />` into `#root` using non-null assertion `document.getElementById('root')!`.

### `src/App.tsx`
- **Role:** Thin composition root — owns no UI markup of its own beyond the semantic `<main id="main-content">` landmark and `.skip-link`.
- **Hooks called:**
  - `useTheme()` → passes `{ theme, toggleTheme }` to `<Header />`.
  - `usePWA()` → passes `{ canInstall, installApp }` to `<Header />` and `{ updateReady, isOffline, applyUpdate, dismissUpdate }` to `<PWAStatusBanner />`.
- **Why state stays lifted here:** Theme and PWA status cross multiple sibling trees (`Header` + `PWAStatusBanner`), while every section's own filter/form/modal state stays co-located inside that section to avoid unnecessary root re-renders.

---

## 3. Navigation & Chrome Components

### `Header.tsx`
Sticky top navigation bar with live scroll progress indicator, active section highlighting, PDF print trigger, theme toggle, conditional PWA install button, and responsive mobile drawer.

| Aspect | Details |
| --- | --- |
| **Props** | `theme: Theme`, `onToggleTheme: () => void`, `canInstall: boolean`, `onInstall: () => void` |
| **Local state** | `scrolled: boolean` (adds bottom hairline after `24px` scroll), `menuOpen: boolean` (mobile drawer) |
| **Hooks** | `useScrollSpy(SECTION_IDS)` → `{ activeId, progress }` |
| **Data** | `NAV_LINKS`, `PROFILE` (`name`, `initials`) |
| **Derived** | `SECTION_IDS = NAV_LINKS.map((link) => link.href.slice(1))` (module constant — stable reference!) |
| **Events** | Passive `scroll` listener for `is-scrolled`; `keydown` (`Escape`) closes mobile drawer; `window.print()` for Save PDF |
| **Responsive** | Desktop (`>760px`): inline nav links + Install + Save PDF + Theme. Mobile (`≤760px`): hides desktop nav, Install, and Save PDF buttons; reveals hamburger button opening `#mobile-nav-drawer` with Install App and Print / Save PDF actions |
| **Accessibility** | `aria-label` on logo, nav, theme button, and menu toggle; `aria-expanded` & `aria-controls="mobile-nav-drawer"`; `aria-current="true"` on the active nav link |
| **Print** | Entire `.site-header` is hidden under `@media print` |

---

### `Footer.tsx`
Minimal closing footer with brand mark, section links, contact icon buttons, copyright year, and back-to-top link.

| Aspect | Details |
| --- | --- |
| **Props** | None |
| **Local state** | None |
| **Data** | `NAV_LINKS`, `PROFILE` (`initials`, `name`, `location`, `email`, `linkedinUrl`) |
| **Computed** | `const year = new Date().getFullYear()` |
| **Sub-components** | `LinkedInIcon` (`size={15}`) |
| **Layout** | Top row: brand lockup (left), quick nav links (center), email/LinkedIn/Top buttons (right). Bottom row: `© {year} Abhishek Kumar` (left) and clickable `mailto:` email link (right). Stacks cleanly below `720px`. |
| **Print** | `.footer-actions` (`.no-print`) and `.footer-top-btn` hidden when printing |

---

### `PWAStatusBanner.tsx`
Floating bottom-right notification stack rendered **only** when an update is waiting or the user is offline.

| Aspect | Details |
| --- | --- |
| **Props** | `updateReady: boolean`, `isOffline: boolean`, `onApplyUpdate: () => void`, `onDismissUpdate: () => void` |
| **Render guard** | Returns `null` when `!updateReady && !isOffline` — zero DOM overhead during normal browsing |
| **Accessibility** | Outer container has `aria-live="polite"`; each toast uses `role="status"`; dismiss button has `aria-label="Dismiss update notification"` |
| **Print** | Marked `.no-print` |

---

## 4. Hero & Identity Components

### `Hero.tsx`
Asymmetric two-column introduction pairing Abhishek's headline, summary, and CTAs with a right-hand snapshot card containing his portrait photo, 4 KPI metrics, and core stack strip.

| Aspect | Details |
| --- | --- |
| **Props** | None |
| **Local state** | `copied: boolean` (email copy confirmation, auto-resets after `2000ms`) |
| **Data** | `METRICS`, `PROFILE` |
| **Assets** | `import portraitImg from '../assets/abhishek-photo.jpg'` (Vite hashes & bundles; precached by SW) |
| **Sub-components** | `LinkedInIcon` (`size={15}`) |
| **Actions** | Primary CTA → `#work`; Secondary CTA → `#contact`; Ghost button copies `PROFILE.email` via `navigator.clipboard.writeText()` (gracefully falls back to `mailto:` if clipboard API throws) |
| **Grid Alignment** | `.hero-grid` uses `grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.92fr)` with **`align-items: start`** so the left kicker aligns flush with the top border of `.hero-panel`. |
| **Image Framing** | `.hero-portrait-wrap` (`aspect-ratio: 4 / 3`, `max-height: 310px`) + `object-fit: cover; object-position: 50% 18%` to preserve head/face framing across viewports; `loading="eager" decoding="async"` for fast LCP. |

---

## 5. Content Section Components

### `SkillsSection.tsx`
Balanced 3-column skills matrix with interactive category filtering.

| Aspect | Details |
| --- | --- |
| **Props** | None |
| **Local state** | `selectedId: string` (`'all'` or a `SkillGroup['id']`) |
| **Hooks** | `useInView<HTMLElement>()` |
| **Data** | `SKILL_GROUPS` (`frontend-mobile`, `backend-arch`, `tooling-testing`) |
| **Icon mapping** | `ICON_MAP: Record<SkillGroup['id'], typeof Code2>` — compile-time exhaustiveness guarantee |
| **Grid behavior** | All categories: 3 columns desktop (`>980px`), 2 columns tablet (`761–980px`), 1 column mobile (`≤760px`). Single category selected: adds `.is-single` (`max-width: 680px`, 1 column). |
| **Accessibility** | Filter container uses `role="group"` + `aria-label`; each pill exposes `aria-pressed` |

---

### `ExperienceSection.tsx`
Vertical career timeline (2017–2026) with domain filter pills showing live role counts.

| Aspect | Details |
| --- | --- |
| **Props** | None |
| **Local state** | `domain: ExperienceDomain` (`'all' \| 'solar' \| 'automotive' \| 'logistics' \| 'trading' \| 'enterprise'`) |
| **Hooks** | `useInView<HTMLElement>()` |
| **Data** | `EXPERIENCES` (5 chronological roles) |
| **Helpers** | `getCount(id)` computes matching role count rendered inside `.filter-count` pill badges |
| **Timeline visuals** | Semantic `<ol className="timeline">`; each item has a left rail dot (`.is-featured` highlights Enphase Energy in warm amber) and vertical line hidden on the last item (`:last-child .timeline-line`). Rail collapses automatically below `680px`. |
| **Empty stack guard** | `.exp-stack` only renders when `exp.stack.length > 0` (prevents empty border divider on Cognizant); `.exp-list:last-child` zeros bottom margin |

---

### `ImpactSection.tsx`
Deep-dive production platforms showcase featuring the interactive Solargraf workflow explorer above a 2×2 grid of clickable case-study cards.

| Aspect | Details |
| --- | --- |
| **Props** | None |
| **Local state** | `activeStudy: SystemCaseStudy \| null` (controls `SystemModal` open/close) |
| **Hooks** | `useInView<HTMLElement>()` |
| **Data** | `CASE_STUDIES` (4 production platforms) |
| **Children** | `ArchitectureDiagram` (inline featured showcase), `SystemModal` (rendered conditionally by `study !== null`) |
| **Card pattern** | Each card is a native `<button type="button">` for built-in keyboard Enter/Space activation and focus styling |

---

### `EducationSection.tsx`
4-card engineering principles strip followed by the VIT Vellore education card.

| Aspect | Details |
| --- | --- |
| **Props** | None |
| **Local state** | None |
| **Hooks** | `useInView<HTMLElement>()` |
| **Data** | `ENGINEERING_PRINCIPLES` (numbered `01`–`04`), `EDUCATION` |
| **Responsive** | `.principles-grid`: 4 columns desktop → 2 columns (`≤980px`) → 1 column (`≤640px`). `.edu-card`: horizontal row → stacked column (`≤640px`). |

---

### `ContactSection.tsx`
Direct contact info cards with one-click clipboard copy paired with a validated compose-email form.

| Aspect | Details |
| --- | --- |
| **Props** | None |
| **Local state** | `copiedField: 'email' \| 'phone' \| null`, `name`, `email`, `message`, `error`, `sent` |
| **Hooks** | `useInView<HTMLElement>()` |
| **Data** | `PROFILE` (`email`, `phone`, `linkedinUrl`, `linkedinLabel`, `location`) |
| **Sub-components** | `LinkedInIcon` (`size={18}`) |
| **Validation** | `noValidate` on `<form>` so custom accessible validation runs: non-empty check + regex email check `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`. Displays `role="alert"` error or `role="status"` success feedback. |
| **Submission** | URL-encodes subject (`Portfolio Inquiry from {name}`) & body and triggers `window.location.href = mailto:...` — works offline via queued native mail apps |
| **Print** | Copy icon buttons and `.contact-form-card` are hidden via `.no-print`; email, phone, LinkedIn, and location remain printable |

---

## 6. Interactive & Utility Components

### `ArchitectureDiagram.tsx`
Interactive 4-stage workflow explorer for the **Enphase Energy · Solargraf** solar financing platform.

| Aspect | Details |
| --- | --- |
| **Props** | None (reused both inline in `ImpactSection` and inside `SystemModal` when `study.hasWorkflowDiagram` is `true`) |
| **Local state** | `activeId: string` (default: `'configure'`) |
| **Internal data** | `STAGES` array (`01 Lender Configuration`, `02 Multi-Step Application`, `03 Status Tracking`, `04 Contract Management`) |
| **Accessibility** | Tabbed interface pattern using `role="tablist"`, `role="tab"`, `aria-selected`, and `role="tabpanel"` |
| **Responsive** | 4 horizontal steps with arrow connectors desktop → 2×2 grid without arrows (`≤980px`) → 1 column (`≤560px`) |

---

### `SystemModal.tsx`
Accessible detail dialog displaying context, engineering challenge, optional Solargraf workflow diagram, key deliverables, and technology tags for any selected case study.

| Aspect | Details |
| --- | --- |
| **Props** | `study: SystemCaseStudy \| null`, `onClose: () => void` |
| **Refs** | `closeBtnRef` (initial focus target), `previousFocusRef` (element to restore focus to on close) |
| **Lifecycle (`useEffect`)** | When `study` opens: saves `document.activeElement`, locks `document.body.style.overflow = 'hidden'`, moves focus to close button, attaches `Escape` key listener. Cleanup restores scroll, removes listener, and returns focus to the triggering card. |
| **Dismissal** | Close button, `Escape` key, or backdrop click (`e.target === e.currentTarget`) |
| **Accessibility** | `role="dialog"`, `aria-modal="true"`, `aria-labelledby="modal-study-title"` |

---

### `LinkedInIcon.tsx` & `GitHubIcon.tsx`
Tiny zero-dependency inline SVG icon components replacing removed brand icons in `lucide-react` v1.97.

| Aspect | Details |
| --- | --- |
| **Props** | `size?: number` (defaults to `16`) |
| **Accessibility** | `aria-hidden="true"` (always paired with visible label or button `aria-label`) |
| **Styling** | Uses `stroke="currentColor"` so icons automatically adapt to light/dark themes and hover states |
