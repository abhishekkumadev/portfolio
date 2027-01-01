# Application Architecture

The architecture documentation has been split into modular, detailed files inside this folder.

Start with the [Documentation Index](./README.md), or jump directly to any section:

1. [01 · Architecture Overview](./01-OVERVIEW.md) — principles, tech stack, repository map, boot sequence & page flow
2. [02 · Component Architecture](./02-COMPONENTS.md) — full dependency graph & deep dive into all 12 components
3. [03 · Data Layer & Custom Hooks](./03-DATA-AND-HOOKS.md) — TypeScript schemas (`src/data/resume.ts`) & all 4 hooks
4. [04 · Styling & Theming](./04-STYLING-AND-THEMING.md) — light/dark tokens, zero-FOUC bootstrap, breakpoints, motion & print CSS
5. [05 · PWA & Offline Architecture](./05-PWA-AND-OFFLINE.md) — manifest, icons, `scripts/generate-sw.mjs`, caching strategies & lifecycle diagram
6. [06 · Accessibility & Quality Tooling](./06-ACCESSIBILITY-AND-QUALITY.md) — `a11y` checklist, TS strictness, `oxlint`, `oxfmt` & bundle profile
7. [07 · Build, Customization & Deployment](./07-BUILD-AND-DEPLOYMENT.md) — scripts, customization cookbook & hosting headers
