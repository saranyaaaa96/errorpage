# Creare Mind · Recovery UI — Error Boundary Screen Prototype

**Assessment ID:** FE-064 (Frontend Development Individual Assignment)  
**Author:** Saranya (Frontend Development Intern)  
**Repository:** https://github.com/saranyaaaa96/errorpage

Recovery UI is a standalone, responsive React + TypeScript prototype demonstrating how a reusable **Error Boundary** isolates unexpected component rendering failures, keeps surrounding navigation and controls usable, validates runtime data safely, and restores content through a reliable recovery action without refreshing the browser.

---

## Visual Overview

| Desktop Normal State (`1440×900`) | Desktop Error Fallback (`1440×900`) |
| :---: | :---: |
| ![Desktop Normal State](docs/screenshots/desktop-normal.png) | ![Desktop Error Fallback](docs/screenshots/desktop-error-fallback.png) |

| Desktop Recovered State (`1440×900`) | Mobile Responsive View (`390×844`) |
| :---: | :---: |
| ![Desktop Recovered State](docs/screenshots/desktop-recovered.png) | ![Mobile Normal State](docs/screenshots/mobile-normal.png) |

---

## Key Features

- **Reusable `ErrorBoundary` Component:** Standalone class-based React error boundary (`getDerivedStateFromError`, `componentDidCatch`, `onReset`, `resetKey`, and custom `fallback` node or render-function support) completely decoupled from mock datasets.
- **Genuine Render-Phase Failure Simulation:** Clicking **Simulate Error** (or **Step 2: Crash Protected Box**) throws an actual JavaScript `Error` inside `ProtectedContent` during rendering and captures it inside the protected zone while keeping **Test Scenarios**, **Reset Demo**, and header/footer controls operational.
- **Reliable Recovery Action:** Clicking **Try Again** invokes `onReset` to clear the upstream failure state *before* resetting the boundary, preserving the currently selected dataset (`Dataset A` or `Dataset B`) and announcing `"Content restored successfully."`.
- **Runtime Data Validation:** Validates incoming mock payloads at runtime (`src/utils/validateDataset.ts`), distinguishing expected **Empty** (`[]`) and **Invalid Input** states (with interactive presets for malformed records, `null`, and non-array objects) from unexpected component crashes.
- **Interactive Workspace Experience:** Includes a 3-step interactive walkthrough, expandable project card inspection (`↗`), a visual `Protected Zone (<ErrorBoundary>)` boundary frame, plain-English state guidance, and a collapsible **Recent Boundary Activity** log.
- **Controlled Loading State:** Simulates an 850ms local loading transition with skeleton cards, `aria-busy="true"`, and token-guarded timer cleanup if the user switches scenarios mid-load or unmounts.
- **Accessibility & Responsive Design:** Semantic landmarks, native `<button>` controls with `aria-pressed`/`aria-expanded`, live regions (`role="alert"`, `role="status"`), programmatic focus management on error and recovery, `prefers-reduced-motion` support, and verified zero-overflow layouts across `320px`, `375px`, `390px`, `768px`, `1024px`, and `1440px`.

---

## Technology Stack

- **Framework:** React 18 (`react`, `react-dom`)
- **Language:** TypeScript 5.7 (`strict: true`)
- **Build Tool:** Vite 6
- **Styling:** Custom responsive CSS ([src/styles/global.css](src/styles/global.css)) using CSS custom properties, CSS Grid, Flexbox, and `clamp()`
- **Testing:** Vitest 3, React Testing Library, `@testing-library/jest-dom`, `@testing-library/user-event`, `jsdom`
- **Linting:** ESLint 9 with `typescript-eslint`, `eslint-plugin-react-hooks`, and `eslint-plugin-react-refresh`

---

## Getting Started

### Prerequisites

- Node.js `v18+` (verified on Node `v26.15.0` and npm `11.21.3`)

### Installation

```bash
npm install
```

### Local Development

```bash
npm run dev
```

### Verification & Build Commands

```bash
npm run typecheck   # TypeScript strict check (tsc --noEmit)
npm run lint        # ESLint across all workspace files
npm run test        # Run Vitest unit & component tests (21 tests across 3 files)
npm run build       # Type-check and build production bundle to dist/
npm run preview     # Serve the production build locally
```

---

## Project Structure

```text
src/
  components/
    error-boundary/
      ErrorBoundary.tsx        # Reusable native React class ErrorBoundary
      ErrorBoundary.types.ts   # Typed props, state, and fallback interfaces
      ErrorFallback.tsx        # Accessible fallback UI with Try Again action
    demo/
      ComponentPreview.tsx     # Preview panel, Protected Zone frame, and activity log
      DatasetSelector.tsx      # Dataset A / Dataset B selector
      InfoSection.tsx          # Plain-language prototype overview cards
      ProtectedContent.tsx     # Protected child with render-error simulation & card inspect
      ScenarioControls.tsx     # Interactive scenario & Reset Demo controls
    layout/
      Header.tsx               # Creare Mind CM logo, Saranya badge, and demo status
      Footer.tsx
    states/
      EmptyState.tsx           # Empty dataset UI with Load Sample Data recovery
      InvalidDataState.tsx     # Validation failure UI with interactive invalid presets
      LoadingState.tsx         # Accessible skeleton loading state
    ui/
      Icons.tsx                # Creare Mind CM logo and accessible inline SVG icons
      StatusIndicator.tsx      # Live status pill (Operational, Loading, Empty, etc.)
  data/
    mockDatasets.ts            # Local mock datasets (Dataset A, B, empty, invalid presets)
  hooks/
    useDemoState.ts            # Scenario state controller, activity log, & timer cleanup
  styles/
    global.css                 # Creare Mind design tokens and responsive layout
  tests/
    Demo.test.tsx              # End-to-end UI scenario, keyboard, & branding tests
    ErrorBoundary.test.tsx     # Reusable ErrorBoundary unit tests
    validateDataset.test.ts    # Runtime validator unit tests
    setup.ts
  types/
    project.ts
  utils/
    validateDataset.ts         # Runtime input schema validation
  App.tsx
  main.tsx
docs/
  implementation-notes.md      # Detailed engineering notes (FE-064)
  presentation-content.md      # Slide-by-slide presentation reference
  screenshots/                 # Real desktop & mobile screenshots from production build
Error_Boundary_Screen_FE064.pptx
```

---

## Error Boundary Architecture

```text
App (Application Shell — stays intact during failures)
 ├── Header (CM Logo · Saranya · Demo Environment)
 ├── Interactive 3-Step Walkthrough
 ├── ScenarioControls (Dataset Selector, Scenario Buttons, Reset Demo)
 └── ComponentPreview
      ├── Context Note & StatusIndicator
      ├── Recovery Banner ("Content restored successfully.")
      └── Protected Zone (<ErrorBoundary>)
           ├── LoadingState (simulated 850ms load with timer cancellation)
           ├── ProtectedContent
           │    ├── InvalidDataState (runtime schema validation + presets)
           │    ├── EmptyState (0 records + Load Sample Data)
           │    └── Project Cards (Dataset A or Dataset B + ↗ inspect)
           └── ErrorFallback ("Something went wrong" + Try Again)
```

---

## Reusable `ErrorBoundary` API & Integration Example

### Typed Props (`src/components/error-boundary/ErrorBoundary.types.ts`)

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Protected child subtree wrapped by the boundary. |
| `fallback` | `ReactNode \| ((props: FallbackRenderProps) => ReactNode)` | Optional custom fallback element or render function receiving `{ error, resetErrorBoundary }`. |
| `onReset` | `() => void` | Invoked before clearing error state so upstream failure flags reset first. |
| `onError` | `(error: Error, errorInfo: ErrorInfo) => void` | Optional callback invoked when a descendant render error is captured. |
| `resetKey` | `string \| number` | Changing this key while in an error state resets the boundary automatically. |
| `fallbackTitle` | `string` | Optional custom heading for the default fallback UI. |
| `fallbackDescription` | `string` | Optional custom explanation for the default fallback UI. |
| `fallbackNotice` | `string` | Optional supporting notice text for the default fallback UI. |
| `showTechnicalDetails` | `boolean` | Controls the collapsible simulated error details section (default: `true`). |

### Integration Example

```tsx
import { useState } from "react";
import { ErrorBoundary } from "./components/error-boundary/ErrorBoundary";

export function ExampleContainer() {
  const [shouldFail, setShouldFail] = useState(false);

  return (
    <ErrorBoundary
      resetKey={shouldFail ? "error" : "ok"}
      onReset={() => setShouldFail(false)}
      onError={(error, info) => {
        console.info("Caught error:", error.message, info.componentStack);
      }}
    >
      <YourProtectedComponent shouldFail={shouldFail} />
    </ErrorBoundary>
  );
}
```

---

## Evaluator Walkthrough

1. Open the application (`npm run dev` or `npm run preview`).
2. Observe **Dataset A — Product Development** rendered in the **Operational** state. Click any card's **`↗`** button to inspect its runtime-validated details.
3. Click **Dataset B — Design Operations** (or **Step 1**) to verify the same reusable component and boundary render a second dataset.
4. Click **Loading State** to view the accessible skeleton loader and its automatic resolution back to normal content.
5. Click **Empty State** to see `"No content available"` and click **Load Sample Data** to restore items.
6. Click **Invalid Input** to see `"Unable to display content"`, switch between the `Malformed Record`, `Null / Missing`, and `Non-Array Object` presets, and click **Load Sample Data** to restore items.
7. Click **Simulate Error** (or **Step 2**) to throw a real render error inside `ProtectedContent`. Observe `"Something went wrong"` inside the **Protected Zone** while **Test Scenarios** remain interactive.
8. Click **Try Again** (or **Step 3**) to clear the error condition, reset the boundary, and restore the active dataset with `"Content restored successfully."`.
9. Click **Reset Demo** at any time to return to **Dataset A** and the initial **Normal State**.

---

## Additional Screenshots

| Dataset B (`1440×900`) | Loading State (`1440×900`) |
| :---: | :---: |
| ![Desktop Dataset B](docs/screenshots/desktop-dataset-b.png) | ![Desktop Loading State](docs/screenshots/desktop-loading.png) |

| Empty State (`1440×900`) | Invalid Input State (`1440×900`) |
| :---: | :---: |
| ![Desktop Empty State](docs/screenshots/desktop-empty.png) | ![Desktop Invalid Input](docs/screenshots/desktop-invalid.png) |

| Mobile Error Fallback (`390×844`) |
| :---: |
| ![Mobile Error Fallback](docs/screenshots/mobile-error-fallback.png) |

---

## Known Limitations

- **React Error Boundary Scope:** React error boundaries catch errors thrown during descendant rendering, constructors, and lifecycle methods; they do not automatically catch errors inside event handlers, asynchronous callbacks (`setTimeout`, Promises), server-side rendering, or the boundary's own render method.
- **Simulated Environment Only:** All datasets, invalid presets, and loading transitions run locally in memory with no backend or external error-tracking integration.
- **Console Diagnostic on Intentional Failure:** Clicking **Simulate Error** intentionally throws a render-phase `Error`, so React logs that caught error to the browser console while the boundary isolates it (zero console errors occur in normal, loading, empty, invalid, and recovered states).

---

## Documentation & Static Deployment (Vercel)

- **Implementation Notes:** [docs/implementation-notes.md](docs/implementation-notes.md)
- **Presentation Reference:** [docs/presentation-content.md](docs/presentation-content.md) and [Error_Boundary_Screen_FE064.pptx](Error_Boundary_Screen_FE064.pptx)
- **Vercel Deployment Settings:**
  - **Framework Preset:** `Vite`
  - **Build Command:** `npm run build`
  - **Output Directory:** `dist`
