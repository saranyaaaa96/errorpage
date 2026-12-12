# Implementation Notes — Recovery UI (Error Boundary Prototype)

## 1. Project Title and Assessment ID
- **Project Title:** Recovery UI — Error Boundary Screen
- **Assessment ID:** FE-064
- **Assessment Type:** Individual Frontend Development Assignment

## 2. Project Objective
Build a standalone, reusable frontend Error Boundary Screen prototype that demonstrates how a React + TypeScript application isolates a controlled component rendering failure, renders an accessible fallback UI, and recovers cleanly back to the active valid dataset without crashing the surrounding application shell.

## 3. Problem Statement
In component-based web applications, an unhandled runtime error thrown during rendering inside a single widget or panel can unmount the entire application tree, leaving users with a blank page and no clear way to recover. Frontend interfaces need an isolated error-capture boundary paired with runtime data validation so expected data issues and unexpected component crashes are both handled gracefully.

## 4. Assignment Requirements
- Demonstrate a genuine recovery action (`Try Again`) after a simulated rendering failure.
- Implement a standalone, reusable `ErrorBoundary` component with typed props.
- Use local mock data across at least two distinct datasets (`Dataset A` and `Dataset B`).
- Implement loading, empty, and invalid-input states alongside normal and error states.
- Ensure keyboard accessibility, responsive design across desktop/tablet/mobile, and clean verification with no unexpected console errors.

## 5. Technology Stack
- **Framework:** React 18 (`react`, `react-dom`)
- **Language:** TypeScript 5.7 (`strict: true`)
- **Build Tool:** Vite 6
- **Styling:** Custom responsive CSS (`src/styles/global.css`) using CSS custom properties, CSS Grid, and Flexbox
- **Testing:** Vitest 3, React Testing Library, `@testing-library/jest-dom`, `@testing-library/user-event`, `jsdom`
- **Linting:** ESLint 9 with `typescript-eslint`, `eslint-plugin-react-hooks`, and `eslint-plugin-react-refresh`

## 6. Implementation Approach
The prototype separates responsibilities across four layers:
1. **Reusable Error Boundary (`src/components/error-boundary/`):** Zero coupling to demo datasets or scenario controls; encapsulates `getDerivedStateFromError`, `componentDidCatch`, `resetKey`, and `onReset`.
2. **Runtime Validation (`src/utils/validateDataset.ts`):** Validates unknown runtime input before rendering list items, distinguishing valid empty arrays and invalid payloads from render crashes.
3. **Demo State Controller (`src/hooks/useDemoState.ts`):** Coordinates dataset selection, active scenario, timer cleanup for simulated loading, boundary reset keys, and recovery status.
4. **Presentation & Shell (`src/components/layout/`, `src/components/demo/`, `src/components/states/`):** Renders the header, test scenario controls, protected preview area, architecture summary cards, and footer.

## 7. Component Architecture
```text
App (Application Shell)
 ├── Header (Creare Mind CM Logo, Saranya badge, Demo Environment status)
 ├── Interactive 3-Step Walkthrough (Switch Dataset / Crash Protected Box / Restore)
 ├── ScenarioControls (outside ErrorBoundary)
 │    ├── DatasetSelector (Dataset A / Dataset B)
 │    ├── Scenario Buttons (Normal, Loading, Empty, Invalid, Simulate Error)
 │    └── Reset Demo Button
 ├── ComponentPreview
 │    ├── Context Note & StatusIndicator (Operational, Loading, Empty, Invalid Data, Error Detected, Recovered)
 │    ├── Recovery Banner ("Content restored successfully.")
 │    ├── Protected Zone (<ErrorBoundary>)
 │    │    ├── LoadingState (when scenario === "loading")
 │    │    └── ProtectedContent
 │    │         ├── InvalidDataState (runtime validation + interactive presets)
 │    │         ├── EmptyState (when validated array has 0 items)
 │    │         └── Project List Cards (Dataset A/B + ↗ detail inspection)
 │    │    └── ErrorFallback (rendered when ProtectedContent throws)
 │    └── Collapsible Recent Boundary Activity Log
 ├── InfoSection
 └── Footer
```

## 8. Reusable ErrorBoundary Component
Implemented as a native React class component in `src/components/error-boundary/ErrorBoundary.tsx`:
- `static getDerivedStateFromError(error)` transitions the boundary into `{ hasError: true, error }`.
- `componentDidCatch(error, errorInfo)` forwards captured diagnostics to an optional `onError` callback.
- `componentDidUpdate(prevProps)` clears error state automatically whenever `resetKey` changes while an error is active.
- `handleReset` invokes `onReset?.()` before clearing `hasError` so upstream failure flags are cleared prior to remounting children, preventing an infinite re-throw loop.

## 9. Component API and Typed Props
Defined in `src/components/error-boundary/ErrorBoundary.types.ts`:

```ts
export interface FallbackRenderProps {
  error: Error;
  resetErrorBoundary: () => void;
}

export type ErrorBoundaryFallback =
  | ReactNode
  | ((props: FallbackRenderProps) => ReactNode);

export interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ErrorBoundaryFallback;
  onReset?: () => void;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
  resetKey?: string | number;
  fallbackTitle?: string;
  fallbackDescription?: string;
  fallbackNotice?: string;
  showTechnicalDetails?: boolean;
}
```

## 10. Simulated Failure Mechanism
Clicking **Simulate Error** sets `scenario` to `"error"`, which passes `shouldThrowError={true}` to `ProtectedContent`. During its render pass, `ProtectedContent` executes:

```ts
if (shouldThrowError) {
  throw new Error(
    `Simulated rendering failure in ProtectedContent while displaying ${datasetLabel}.`
  );
}
```

Because `ProtectedContent` is a direct descendant of `ErrorBoundary`, React intercepts this render error and mounts `ErrorFallback` inside the preview panel while `Header`, `ScenarioControls`, and `Footer` remain fully interactive.

## 11. Error Fallback Interface
`ErrorFallback` (`src/components/error-boundary/ErrorFallback.tsx`) displays:
- Warning icon (`AlertTriangleIcon`, hidden from assistive tech with `aria-hidden="true"`).
- Heading: **"Something went wrong"** (receives programmatic focus via `tabIndex={-1}` on mount).
- Explanation: **"We encountered an unexpected issue while displaying this content. You can try again to restore the application."**
- Demo notice: **"This is a simulated error in a controlled demonstration environment."**
- Primary recovery button: **"Try Again"** (`RefreshCwIcon`).
- Optional collapsible `<details>` block labeled **"Simulated technical details (demo only)"** showing `error.name` and `error.message` without exposing internal stack traces or file paths.

## 12. Recovery and Reset Mechanism
When **Try Again** is clicked:
1. `ErrorBoundary.handleReset` calls `onReset()` (`recoverFromError` in `useDemoState`), setting `scenario` back to `"normal"` and `isRecovered` to `true` while preserving the currently selected `datasetId` (`dataset-a` or `dataset-b`).
2. `ErrorBoundary` resets `{ hasError: false, error: null }`.
3. `ProtectedContent` remounts with valid data, the `"Content restored successfully."` status banner appears and receives focus for screen reader and keyboard continuity, and the status indicator updates to **Recovered**.

Clicking **Reset Demo** cancels any pending loading timer, resets `datasetId` to `"dataset-a"`, resets `scenario` to `"normal"`, clears `isRecovered`, and increments `boundaryResetKey` so the boundary resets from any state.

## 13. Mock Datasets
Stored separately in `src/data/mockDatasets.ts`:
- **Dataset A — Product Development:** `A-001` (Interface Components — Completed), `A-002` (Responsive Layout — In Progress), `A-003` (Accessibility Review — Pending).
- **Dataset B — Design Operations:** `B-001` (Design Tokens — Completed), `B-002` (Component Library — In Progress), `B-003` (Prototype Review — Pending).
- **Empty Dataset:** `[]`.
- **Invalid Dataset Examples:** `null`, `{ invalid: true }`, and `[{ id: 123, title: null, status: "Unknown" }]`.

## 14. Loading, Empty, and Invalid-Input Handling
- **Loading State:** `useDemoState` uses a tracked `window.setTimeout` (`850ms`) with a monotonic token (`loadingTokenRef`) and unmount cleanup. Switching scenarios or datasets mid-load cancels the timer and invalidates the token so stale loads cannot overwrite user selections. `LoadingState` exposes `role="status"`, `aria-live="polite"`, and `aria-busy="true"`.
- **Empty State:** `validateDataset([])` succeeds with `items: []`, rendering `EmptyState` (**"No content available"**) with a **Load Sample Data** recovery button.
- **Invalid Input State:** `validateDataset` inspects the runtime shape, field types (`id`, `title`, `description`), and allowed `status` values (`"Completed" | "In Progress" | "Pending"`), rendering `InvalidDataState` (**"Unable to display content"**) with interactive preset chips (`Malformed Record`, `Null / Missing`, `Non-Array Object`), itemized validation feedback, and a **Load Sample Data** button—without triggering an uncaught crash.

## 15. Responsive Design Approach
- Mobile-first fluid layout with `clamp()` spacing and `min-width: 0` on grid/flex containers to prevent horizontal overflow.
- Single-column stacked layout below `900px` (covers `320px`, `375px`, `390px`, and `768px` tablet widths) and a two-column workspace (`minmax(280px, 340px) minmax(0, 1fr)`) at `900px+` (`1024px` and `1440px`).
- Full-width primary action buttons on narrow screens (`<= 420px`) and wrapping header badges/cards.

## 16. Accessibility Features
- Semantic landmarks (`<header>`, `<main>`, `<aside>`, `<section>`, `<footer>`) and logical heading hierarchy (`h1` -> `h2` -> `h3` -> `h4`).
- Native `<button type="button">` elements with `aria-pressed` states on dataset and scenario toggles.
- Live regions (`role="alert"`, `role="status"`, `aria-live`, `aria-busy`) for error, loading, empty, and recovery states.
- Programmatic focus management onto the fallback heading when an error occurs and onto the recovery confirmation banner after **Try Again**.
- `@media (prefers-reduced-motion: reduce)` disables spinner, shimmer, and fade animations.

## 17. Testing Approach and Actual Results
- **TypeScript Check (`npm run typecheck`):** Passed (`0` errors).
- **ESLint (`npm run lint`):** Passed (`0` errors, `0` warnings).
- **Automated Tests (`npm run test` — Vitest):** 3 test files, **21 passed / 21 total**:
  - `src/tests/validateDataset.test.ts`: 7 passed (valid A/B, empty array, `null`, `undefined`, non-array, missing fields, malformed types/status).
  - `src/tests/ErrorBoundary.test.tsx`: 3 passed (normal render, error capture + `onError` + `Try Again` recovery, custom render-function fallback + `resetKey`).
  - `src/tests/Demo.test.tsx`: 11 passed (Datasets A & B, loading resolution, empty & invalid recovery with interactive presets, isolated controls, repeated error recovery, Dataset B preservation on recovery, Reset Demo, mid-load scenario switch cancellation, mid-error dataset switch, keyboard activation & focus management, interactive walkthrough steps, card inspection, and Saranya branding).
- **Production Build (`npm run build`):** Passed (`tsc -b && vite build`, built `dist/` cleanly in 1.26s).
- **Browser & Responsive Verification (`http://127.0.0.1:4176/` via Headless Chrome):** Verified all scenarios, `0` console errors and `0` uncaught exceptions across normal/loading/empty/invalid/recovery flows (React logs the expected diagnostic only when **Simulate Error** intentionally throws inside `ProtectedContent`, with `0` uncaught page errors), and `0px` horizontal overflow (`scrollWidth <= innerWidth`) in both normal and error states across `1440px`, `1024px`, `768px`, `390px`, `375px`, and `320px` viewports.

## 18. Integration Example
Any developer can import `ErrorBoundary` independently of the demo data:

```tsx
import { useState } from "react";
import { ErrorBoundary } from "./components/error-boundary/ErrorBoundary";

export function ProfilePanelContainer() {
  const [hasFailure, setHasFailure] = useState(false);

  return (
    <ErrorBoundary
      resetKey={hasFailure ? "failed" : "healthy"}
      onReset={() => setHasFailure(false)}
      onError={(error) => {
        // Optional local diagnostic handler
        console.info("Captured panel error:", error.message);
      }}
      fallbackTitle="Unable to load profile panel"
      fallbackDescription="Please try again to reload this section."
    >
      <ProfilePanel shouldFail={hasFailure} />
    </ErrorBoundary>
  );
}
```

## 19. Assumptions and Limitations
- Uses local mock datasets (`Dataset A` and `Dataset B`) and a simulated `850ms` loading timer rather than a live backend or API.
- **React Error Boundary Scope:** React error boundaries capture errors thrown during descendant rendering, lifecycle methods, and constructors. They do not automatically catch errors thrown inside event handlers, asynchronous callbacks (`setTimeout`, Promises), server-side rendering, or errors thrown inside the `ErrorBoundary` component itself.
- **Console Output on Simulated Failure:** When **Simulate Error** intentionally throws a render-phase error, React logs the caught error to the browser console as part of its standard runtime behavior; no unexpected console errors occur in any state.

## 20. Conclusion
Recovery UI fulfills all functional, architectural, accessibility, responsive, testing, and documentation requirements for Assessment FE-064 using a clean, modular React + TypeScript architecture.
