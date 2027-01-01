# 03 · Data Layer & Custom Hooks

Reference for the single typed content module (`src/data/resume.ts`) and all **4 custom hooks** inside `src/hooks/`.

---

## 1. Data Architecture (`src/data/resume.ts`)

All visible portfolio copy, metrics, career records, case studies, skills, navigation links, and education live in **`src/data/resume.ts`**. Components import typed constants directly — zero prop drilling, zero runtime fetching, zero JSON parsing overhead.

```mermaid
flowchart LR
    data["src/data/resume.ts"] --> header["Header.tsx (NAV_LINKS, PROFILE)"]
    data --> hero["Hero.tsx (PROFILE, METRICS)"]
    data --> skills["SkillsSection.tsx (SKILL_GROUPS)"]
    data --> exp["ExperienceSection.tsx (EXPERIENCES)"]
    data --> impact["ImpactSection.tsx (CASE_STUDIES)"]
    data --> edu["EducationSection.tsx (ENGINEERING_PRINCIPLES, EDUCATION)"]
    data --> contact["ContactSection.tsx (PROFILE)"]
    data --> footer["Footer.tsx (NAV_LINKS, PROFILE)"]
```

### Exported TypeScript Interfaces & Unions

```ts
export interface Profile {
  name: string;
  initials: string;
  currentRole: string;
  currentCompany: string;
  location: string;
  phone: string;
  email: string;
  linkedinUrl: string;
  linkedinLabel: string;
  githubUrl: string;
  githubLabel: string;
  summary: string;
}

export interface Metric {
  value: string;
  label: string;
  detail: string;
}

export interface SkillGroup {
  id: 'frontend-mobile' | 'backend-arch' | 'tooling-testing';
  category: string;
  description: string;
  items: string[];
}

export type ExperienceDomain =
  | 'all'
  | 'solar'
  | 'automotive'
  | 'logistics'
  | 'trading'
  | 'enterprise';

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  domain: Exclude<ExperienceDomain, 'all'>;
  domainLabel: string;
  summary: string;
  highlights: string[];
  stack: string[];
  featured?: boolean;
}

export interface SystemCaseStudy {
  id: string;
  company: string;
  period: string;
  title: string;
  subtitle: string;
  domain: string;
  scaleMetric: string;
  scaleLabel: string;
  overview: string;
  problem: string;
  deliverables: string[];
  stack: string[];
  hasWorkflowDiagram?: boolean;
}

export interface EngineeringPrinciple {
  title: string;
  description: string;
  evidence: string;
}

export interface EducationItem {
  institution: string;
  shortName: string;
  degree: string;
  period: string;
  location: string;
}
```

### Exported Constants Summary

| Constant | Records | Consumers | Notes |
| --- | --- | --- | --- |
| `PROFILE` | 1 object | `Header`, `Hero`, `ContactSection`, `Footer` | Master contact/identity record |
| `METRICS` | 4 cards | `Hero` | `9+` IT yrs, `3M+` proposals, `1,000+` installers, `70K+` truckers |
| `SKILL_GROUPS` | 3 groups | `SkillsSection` | Union `id` enforces exhaustive `ICON_MAP` in `SkillsSection` |
| `EXPERIENCES` | 5 roles | `ExperienceSection` | `enphase` sets `featured: true` (amber dot); `cognizant` uses `stack: []` |
| `CASE_STUDIES` | 4 studies | `ImpactSection`, `SystemModal` | `solargraf-financing` sets `hasWorkflowDiagram: true` |
| `ENGINEERING_PRINCIPLES` | 4 items | `EducationSection` | Numbered `01`–`04` automatically by array index |
| `EDUCATION` | 1 object | `EducationSection` | VIT Vellore B.Tech ECE (`2013 – 2017`) |
| `NAV_LINKS` | 4 links | `Header`, `Footer` | Ordered to match `<main>` scroll order (`#skills`, `#experience`, `#work`, `#contact`) |

---

## 2. Custom Hooks (`src/hooks/`)

### `useTheme.ts`

Manages light/dark theme switching with zero flash and persistent storage.

- **Signature:** `useTheme() => { theme: 'light' | 'dark', toggleTheme: () => void }`
- **Storage key:** `'ak-theme'` in `localStorage`
- **Initial resolution order (`getInitialTheme()`):**
  1. SSR guard (`typeof window === 'undefined'` → `'light'`)
  2. Existing `document.documentElement.getAttribute('data-theme')` (set synchronously by `index.html`)
  3. Saved `localStorage.getItem('ak-theme')` if `'light'` or `'dark'`
  4. OS preference `window.matchMedia('(prefers-color-scheme: dark)').matches`
- **Side effect:** Updates `data-theme` attribute on `<html>` and persists to `localStorage` on every change.
- **Safety:** `localStorage` reads/writes wrapped in `try/catch` for restricted/private browsing modes.

---

### `useInView.ts`

Triggers a one-shot entrance reveal when a section scrolls into view.

- **Signature:** `useInView<T extends HTMLElement>(threshold = 0.12) => { ref: RefObject<T | null>, isVisible: boolean }`
- **Behavior:**
  - Respects `(prefers-reduced-motion: reduce)` and missing `IntersectionObserver` support by immediately calling `setIsVisible(true)`.
  - Observes `ref.current` with `{ threshold, rootMargin: '0px 0px -36px 0px' }`.
  - Sets `isVisible = true` on first intersection and immediately calls `observer.disconnect()` (zero ongoing scroll overhead after reveal!).
  - Returns cleanup disconnecting the observer on unmount.

---

### `useActiveSection.ts` (exports `useScrollSpy`)

Tracks both the currently active page section (for header nav highlighting) and overall document scroll progress (`0` to `1`) for the header reading bar.

- **Signature:** `useScrollSpy(sectionIds: string[]) => { activeId: string, progress: number }`
- **Algorithm:**
  - Normalized progress: `Math.min(1, Math.max(0, scrollY / (scrollHeight - innerHeight)))`, guarded against `docHeight <= 0`.
  - Active section marker: `scrollY + innerHeight * 0.32` (upper third of viewport feels natural when scrolling).
  - Iterates `sectionIds` in order and picks the last section whose `offsetTop <= marker`.
  - **Bottom-of-page override:** If scrolled within `40px` of document bottom, forces the last section (`contact`) active so short final sections still highlight cleanly.
- **Listeners:** Passive `scroll` and `resize` listeners, cleaned up on unmount.
- **Important note:** Consumers should pass a **module-level constant** array (`SECTION_IDS` in `Header.tsx`) so the `useEffect` dependency doesn't re-subscribe on every render.

---

### `usePWA.ts`

Encapsulates Service Worker registration, installability prompting, update notifications, and online/offline connectivity tracking.

- **Signature:**
  ```ts
  usePWA() => {
    canInstall: boolean;
    installApp: () => Promise<void>;
    updateReady: boolean;
    applyUpdate: () => void;
    dismissUpdate: () => void;
    isOffline: boolean;
  }
  ```
- **Lifecycle breakdown:**
  1. **Install prompt capture:** Listens for `beforeinstallprompt`, calls `event.preventDefault()`, stores the deferred event in state (`canInstall = true`). Clears it on `appinstalled` or after user accepts.
  2. **Connectivity tracking:** Initializes `isOffline` from `!navigator.onLine` and subscribes to `online` / `offline` events.
  3. **Service Worker registration:** Guarded by `import.meta.env.PROD && 'serviceWorker' in navigator`. Defers registration until `window.load` (or runs immediately if `document.readyState === 'complete'`).
  4. **Update detection:** Checks both `registration.waiting` (pre-existing waiting SW) and `registration.addEventListener('updatefound', ...)` → waits until `installing.state === 'installed' && navigator.serviceWorker.controller`. Resets `updateDismissed = false` so new updates re-notify cleanly.
  5. **Activation (`applyUpdate()`):** Sends `{ type: 'SKIP_WAITING' }` to the waiting worker. A `controllerchange` listener (guarded with a `refreshing` boolean to prevent double reloads) reloads the page once.
- **Error handling:** Registration failures are silently caught so unsupported browsers/contexts never throw unhandled promise rejections.
