# Project Architecture

## Overview

THE DIGITAL SOCIETY is a client-rendered React and TypeScript application built with Vite. Its current live study is the Majority Illusion; the experience combines bilingual editorial content, interactive network visualizations, and a synthetic-network research lab. Simulation and analysis run in the browser, with no application server or user-data collection required.

## Application flow

```text
src/main.tsx
  └─ App
      ├─ ErrorBoundary
      └─ PlatformProvider
          └─ PlatformShell
              ├─ GlobalHeader
              ├─ Route page
              │   └─ StudyShell (for Study 01 content pages)
              └─ GlobalFooter
```

`src/App.tsx` maps the current route to a page. Shared chrome and route/language state are composed once around that page. `StudyShell` supplies Study 01 section navigation and its reference link; lab pages render the shared `LabStageStepper` within their content.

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
| References | `view=references` |
| About, terms, privacy | matching `view` value |

`lang=ar` and `lang=en` select the interface language and update the document's `lang` and `dir` attributes. Arabic is RTL; English is LTR. Reference filters can be shared through `phenom` and `ref` parameters. Investigate state can be restored or shared through `net`, `assort`, `strat`, `p`, `seed`, and `xray`; `src/utils/investigateExport.ts` validates these values and also formats CSV exports.

## Experiment and content model

- `src/types/phenomenon.ts` defines the typed experiment, phenomenon, lab-stage, academic-reference, and applied-guide shapes.
- `src/data/experiments.ts` is the navigation-facing experiment registry. It currently registers only the live Majority Illusion study.
- `src/data/phenomena/majorityIllusion.ts` contains the study's bilingual theory and applied-guide content.
- `src/data/references.ts` contains the academic bibliography and phenomenon-to-reference lookups.
- `src/i18n/` holds bilingual interface copy for the shared shell and individual pages.

The upcoming Spiral of Silence is roadmap content only; it is not registered as an implemented experiment.

## Simulation and analysis

`src/data/exp01Network.ts` defines the deterministic Study 01 graph, seeded network generation, activation strategies, and degree-preserving rewiring. The discover and explore views reuse the study network for the local-to-global reveal, opinion strategies, and point-of-view inspection. The investigate view builds configurable synthetic networks and presents scientific diagnostics.

`src/utils/majorityIllusionMath.ts` contains the shared exposure and network metric calculations, including the strict local-majority test, summary metrics, distortion curves, and exposure histograms. Keep scientific calculations in these model/utility modules rather than duplicating them in page components.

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
