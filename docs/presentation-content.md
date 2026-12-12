# Presentation Content — Recovery UI (FE-064)

This document accompanies `Error_Boundary_Screen_FE064.pptx` and details the 8-slide structure and visual references.

---

## Slide 1 — Title
- **Title:** Error Boundary Screen
- **Subtitle:** Frontend Development — Assessment FE-064
- **Context:** Individual Internship Assignment | Recovery UI Prototype

## Slide 2 — Project Overview
- **Problem Statement:** Uncaught render-time errors in a single React component can crash the entire UI tree and leave users with a blank screen.
- **Objective:** Build a standalone, reusable Error Boundary Screen prototype demonstrating isolated error capture and reliable user recovery.
- **Simulated Environment:** Local mock datasets (`Dataset A` and `Dataset B`) with no backend or external integrations.
- **Why Recovery Matters:** Keeps the surrounding shell interactive and lets users restore valid content without refreshing the browser.

## Slide 3 — Technology Stack
- **UI Library:** React 18 (native class-based Error Boundary)
- **Language:** TypeScript 5.7 (`strict: true`)
- **Build Tool:** Vite 6
- **Styling:** Responsive CSS Grid & Flexbox (`global.css`)
- **Testing & Linting:** Vitest 3, React Testing Library, `jsdom`, ESLint 9

## Slide 4 — Component Architecture
- **Application Shell:** `Header`, `ScenarioControls`, `ComponentPreview`, `InfoSection`, `Footer`
- **Isolation Strategy:** `ScenarioControls` and `DatasetSelector` live outside `ErrorBoundary` so controls remain usable during failures.
- **Protected Subtree:** `ErrorBoundary` wraps `LoadingState` and `ProtectedContent`.
- **Recovery Loop:** `Simulate Error` -> `ProtectedContent` throws in render -> `ErrorBoundary` mounts `ErrorFallback` -> `Try Again` invokes `onReset` before clearing error state -> active dataset restores cleanly.

## Slide 5 — Normal State and Reusability
- **Screenshot 1:** `docs/screenshots/desktop-normal.png` (Dataset A — Product Development)
- **Screenshot 2:** `docs/screenshots/desktop-dataset-b.png` (Dataset B — Design Operations)
- **Highlights:** Single reusable `ProtectedContent` and `ErrorBoundary` render both datasets seamlessly using typed props and stable record IDs.

## Slide 6 — Simulated Failure and Recovery
- **Screenshot 1:** `docs/screenshots/desktop-error-fallback.png` (Error Fallback with `"Something went wrong"` and prominent `"Try Again"` button)
- **Screenshot 2:** `docs/screenshots/desktop-recovered.png` (`"Content restored successfully."` banner and `"Recovered"` status pill)
- **Highlights:** Failure clears upstream before boundary remounts; active dataset (A or B) is preserved across repeated error/recovery cycles.

## Slide 7 — Edge States and Responsiveness
- **Loading State:** `docs/screenshots/desktop-loading.png` (accessible skeleton + timer cancellation)
- **Empty State:** `docs/screenshots/desktop-empty.png` (`"No content available"` + `"Load Sample Data"`)
- **Invalid Input:** `docs/screenshots/desktop-invalid.png` (runtime validator diagnostics without crashing)
- **Mobile Views (`390x844`):** `docs/screenshots/mobile-normal.png` and `docs/screenshots/mobile-error-fallback.png` (zero horizontal overflow verified down to `320px`)

## Slide 8 — Testing and Completion
- **TypeScript (`npm run typecheck`):** Passed (0 errors)
- **ESLint (`npm run lint`):** Passed (0 errors, 0 warnings)
- **Vitest (`npm run test`):** 20 / 20 tests passed across 3 test files
- **Production Build (`npm run build`):** Passed (`dist/` generated cleanly)
- **Browser & Responsive QA:** Verified at `1440px`, `1024px`, `768px`, `390px`, `375px`, and `320px` with zero unexpected console errors
- **Limitations:** React error boundaries do not catch async callbacks or event-handler errors automatically; local mock data only.
