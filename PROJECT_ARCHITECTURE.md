# Project Architecture

## Overview

THE DIGITAL SOCIETY is a client-rendered React and TypeScript application built with Vite. It has four live studies (Majority Illusion, Spiral of Silence, Illusory Truth Effect, Algorithmic Curation); the experience combines bilingual editorial content, interactive network visualizations, and a synthetic-network research lab. Simulation and analysis run in the browser, with no application server or user-data collection required.

## Application flow

```text
src/main.tsx
  └─ App
      ├─ ErrorBoundary
      └─ PlatformProvider
          └─ PlatformShell
              ├─ GlobalHeader
              ├─ Route page
              │   └─ StudyShell (for every study page)
              └─ GlobalFooter
```

`src/App.tsx` maps the current route to a page. Shared chrome and route/language state are composed once around that page. `StudyShell` supplies each study's navigation and reference link. Theory, applied, reference and Study 02–04 lab pages are lazy-loaded. Study 01 lab pages render the shared `LabStageStepper` within their content.

## Routes and state

`src/context/PlatformContext.tsx` owns the current route, language, study interactions, and navigation state. It synchronizes history with the browser URL and handles back/forward navigation; the application does not use a routing library.

| Page | URL parameter |
| --- | --- |
| Home | no `view` |
| Theory | `view=theory` |
| Discover | `view=discover` |
| Explore | `view=explore` |
| Investigate | `view=investigate` |
| Applied guide | `view=applied` |
| Study 02 | `view=spiral-theory`, `spiral-lab`, `spiral-applied` |
| Study 03 | `view=truth-theory`, `truth-lab`, `truth-applied` |
| Study 04 | `view=curation-theory`, `curation-lab`, `curation-applied` |
| References | `view=references` |
| About, terms, privacy | matching `view` value |

`lang=ar` and `lang=en` select the interface language and update the document's `lang` and `dir` attributes. Arabic is RTL; English is LTR. Reference filters can be shared through `phenom` and `ref` parameters. Investigate state can be restored or shared through `net`, `assort`, `strat`, `p`, `seed`, and `xray`; `src/utils/investigateExport.ts` validates these values and also formats CSV exports. The Study 02–04 labs share their settings through one compact `sim` parameter (`src/engine/simState.ts`).

`src/context/NotebookContext.tsx` keeps lab predictions and worksheet drafts in `localStorage` under `tds_notebook`, along with which in-chapter figures were tried and the last chapter opened.

`src/context/PreferencesContext.tsx` keeps the reader's look (theme, typeface, reading size, motion, avatar) under `tds_prefs` and applies it as `data-*` attributes on `<html>`. A small inline script in `index.html` applies the same values before first paint.

## Reading layer

- `src/styles/themes.css` defines the six themes. Components must use tokens (`var(--color-…)`), never literal colours; `src/styles/__tests__/themes.test.ts` checks WCAG AA contrast in every theme. The four study hues keep their meaning across themes.
- `src/components/phenomenon/figures/` holds the interactive figures inside theory chapters. `CHAPTER_FIGURES` in its `index.ts` places each one by section id, or `section/index` for a subsection. Figures that show model output call the lab engines, so chapter and lab never disagree.
- `src/data/glossary.ts` is keyed by the exact bold text in a chapter; a test fails if a key stops matching.

## Experiment and content model

- `src/types/phenomenon.ts` defines the typed experiment, phenomenon, lab-stage, academic-reference, and applied-guide shapes.
- `src/data/experiments.ts` is the navigation-facing experiment registry. Navigation, titles, the home page and the reference filters all derive from it.
- `src/data/phenomena/` holds each study's bilingual theory and applied guide; `index.ts` maps them by study id. Chapters 02–04 are written in a compact markup (`**strong**`, `{{Latin term}}`, `[[reference-id]]`) parsed by `src/utils/richText.ts`.
- `src/data/references.ts` and `referencesExtended.ts` contain the bibliography. An optional `verify` note marks a detail to confirm before citing.
- `src/i18n/` holds bilingual interface copy for the shared shell and individual pages.

## Simulation and analysis

`src/data/exp01Network.ts` defines the deterministic Study 01 graph, seeded network generation, activation strategies, and degree-preserving rewiring. The discover and explore views reuse the study network for the local-to-global reveal, opinion strategies, and point-of-view inspection. The investigate view builds configurable synthetic networks and presents scientific diagnostics.

`src/utils/majorityIllusionMath.ts` contains the shared exposure and network metric calculations, including the strict local-majority test, summary metrics, distortion curves, and exposure histograms. Keep scientific calculations in these model/utility modules rather than duplicating them in page components.

`src/engine/` holds the seeded, framework-free models for Studies 02–04 (`spiral/`, `truth/`, `feed/`) and the force layout, which runs in a Web Worker. Their coefficients are illustrative.

## UI and styling

- `src/components/common/` contains reusable presentation and interaction primitives such as bidi-safe text, citation copying, editorial headings, and compact metric strips.
- `src/components/layout/` contains the global header and footer.
- `src/components/phenomenon/` contains study-level navigation shared by experiment pages.
- `src/components/discover/`, `explore/`, `investigate/`, and `home/` contain feature-specific views.
- `src/styles/tokens.css` defines design tokens and shared layout styles. `src/index.css` loads Tailwind CSS and those tokens.

Use the shared `BidiText` component for mixed Arabic/English terms or citations so embedded Latin text does not inherit the surrounding RTL direction.

## Build, tests, and deployment

- `npm run dev` starts the Vite development server on port 3000.
- `npm run lint` runs the TypeScript no-emit check.
- `npm test` runs the Vitest suite.
- `npm run build` emits the static production app to `dist/`.

`vercel.json` rewrites application paths to `index.html` so the query-driven client shell can load from the hosting platform.
