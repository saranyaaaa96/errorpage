import { ComponentPreview } from "./components/demo/ComponentPreview";
import { InfoSection } from "./components/demo/InfoSection";
import { ScenarioControls } from "./components/demo/ScenarioControls";
import { Footer } from "./components/layout/Footer";
import { Header } from "./components/layout/Header";
import { ArrowUpRightIcon } from "./components/ui/Icons";
import { useDemoState } from "./hooks/useDemoState";

export function App() {
  const {
    datasetId,
    datasetMeta,
    scenario,
    status,
    invalidSampleKey,
    rawData,
    shouldThrowError,
    boundaryResetKey,
    isRecovered,
    activityLog,
    selectDataset,
    selectScenario,
    selectInvalidSample,
    recordBoundaryError,
    recoverFromError,
    restoreSampleData,
    resetDemo,
  } = useDemoState();

  const currentStep =
    status === "error" ? 2 : status === "recovered" ? 3 : 1;

  return (
    <div className="app-shell">
      <Header />

      <main className="main-content">
        <div className="container">
          <section className="intro-section" aria-labelledby="intro-heading">
            <p className="intro-section__eyebrow">
              FRONTEND RELIABILITY · SARANYA&apos;S WORKSPACE
            </p>
            <h1 id="intro-heading" className="intro-section__title">
              Build resilience into every interaction.
            </h1>
            <p className="intro-section__description">
              Normally, a single broken widget can crash an entire webpage. This
              interactive workspace shows how a reusable{" "}
              <strong>Error Boundary</strong> isolates failures inside the
              preview card so navigation and controls stay usable, and restores
              content cleanly with <strong>Try Again</strong>.
            </p>

            <ol className="guide-steps" aria-label="Interactive walkthrough steps">
              <li>
                <button
                  type="button"
                  className={`guide-step ${currentStep === 1 ? "is-current" : ""}`}
                  onClick={() =>
                    selectDataset(
                      datasetId === "dataset-a" ? "dataset-b" : "dataset-a"
                    )
                  }
                >
                  <div className="guide-step__top">
                    <span className="guide-step__num">Step 1</span>
                    <span className="guide-step__arrow" aria-hidden="true">
                      <ArrowUpRightIcon size={14} />
                    </span>
                  </div>
                  <strong className="guide-step__title">
                    Switch Dataset ({datasetMeta.shortName})
                  </strong>
                  <span className="guide-step__desc">
                    Click to toggle Dataset A &amp; B or test edge states below.
                  </span>
                </button>
              </li>

              <li>
                <button
                  type="button"
                  className={`guide-step ${
                    currentStep === 2 ? "is-current guide-step--hero" : ""
                  }`}
                  onClick={() => selectScenario("error")}
                >
                  <div className="guide-step__top">
                    <span className="guide-step__num">Step 2</span>
                    <span className="guide-step__arrow" aria-hidden="true">
                      <ArrowUpRightIcon size={14} />
                    </span>
                  </div>
                  <strong className="guide-step__title">
                    Crash Protected Box
                  </strong>
                  <span className="guide-step__desc">
                    Trigger a real render error inside only the protected zone.
                  </span>
                </button>
              </li>

              <li>
                <button
                  type="button"
                  className={`guide-step ${
                    currentStep === 3
                      ? "is-current guide-step--success"
                      : status === "error"
                        ? "guide-step--hero"
                        : ""
                  }`}
                  onClick={() => {
                    if (status === "error") {
                      recoverFromError();
                    } else {
                      restoreSampleData();
                    }
                  }}
                >
                  <div className="guide-step__top">
                    <span className="guide-step__num">Step 3</span>
                    <span className="guide-step__arrow" aria-hidden="true">
                      <ArrowUpRightIcon size={14} />
                    </span>
                  </div>
                  <strong className="guide-step__title">
                    Restore Protected Box
                  </strong>
                  <span className="guide-step__desc">
                    {status === "error"
                      ? "Fault active — click here to restore your dataset now."
                      : "Recovers your selected dataset without a page refresh."}
                  </span>
                </button>
              </li>
            </ol>
          </section>

          <div className="workspace-grid">
            <ScenarioControls
              selectedDatasetId={datasetId}
              activeScenario={scenario}
              onSelectDataset={selectDataset}
              onSelectScenario={selectScenario}
              onResetDemo={resetDemo}
            />

            <ComponentPreview
              datasetMeta={datasetMeta}
              scenario={scenario}
              status={status}
              invalidSampleKey={invalidSampleKey}
              rawData={rawData}
              shouldThrowError={shouldThrowError}
              boundaryResetKey={boundaryResetKey}
              isRecovered={isRecovered}
              activityLog={activityLog}
              onSelectInvalidSample={selectInvalidSample}
              onBoundaryError={recordBoundaryError}
              onRecover={recoverFromError}
              onLoadSampleData={restoreSampleData}
            />
          </div>

          <InfoSection />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
