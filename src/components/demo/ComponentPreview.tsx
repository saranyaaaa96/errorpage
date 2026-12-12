import { useEffect, useRef } from "react";
import type {
  ActivityEntry,
  DatasetDefinition,
  DemoScenario,
  DemoStatus,
  InvalidSampleKey,
} from "../../types/project";
import { ErrorBoundary } from "../error-boundary/ErrorBoundary";
import { LoadingState } from "../states/LoadingState";
import { CircleCheckIcon, ShieldCheckIcon } from "../ui/Icons";
import { StatusIndicator } from "../ui/StatusIndicator";
import { ProtectedContent } from "./ProtectedContent";

interface ComponentPreviewProps {
  datasetMeta: DatasetDefinition;
  scenario: DemoScenario;
  status: DemoStatus;
  invalidSampleKey: InvalidSampleKey;
  rawData: unknown;
  shouldThrowError: boolean;
  boundaryResetKey: number;
  isRecovered: boolean;
  activityLog: ActivityEntry[];
  onSelectInvalidSample: (key: InvalidSampleKey) => void;
  onBoundaryError: (error: Error) => void;
  onRecover: () => void;
  onLoadSampleData: () => void;
}

const STATUS_EXPLANATION: Record<DemoStatus, string> = {
  operational:
    "Normal view: sample items are rendering safely inside the Error Boundary box. Try clicking Simulate Error on the left to test a crash.",
  loading:
    "Loading view: simulating an 850ms local fetch. Switching scenarios now safely cancels the timer so nothing overwrites your choice.",
  empty:
    "Empty data view: the dataset has 0 items, so a helpful empty message appears instead of a blank screen or crash.",
  invalid:
    "Validation check: bad data was caught before rendering. Switch examples below to see how different invalid inputs are handled.",
  error:
    "Crash caught! Only the protected box below failed—the menu, header, and Reset Demo button still work. Click Try Again to recover.",
  recovered:
    "Recovered cleanly: the error was cleared and your selected dataset is back without refreshing the page.",
};

export function ComponentPreview({
  datasetMeta,
  scenario,
  status,
  invalidSampleKey,
  rawData,
  shouldThrowError,
  boundaryResetKey,
  isRecovered,
  activityLog,
  onSelectInvalidSample,
  onBoundaryError,
  onRecover,
  onLoadSampleData,
}: ComponentPreviewProps) {
  const recoveryNoticeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isRecovered) {
      recoveryNoticeRef.current?.focus();
    }
  }, [isRecovered]);

  return (
    <section
      className="panel preview-panel"
      aria-labelledby="preview-heading"
    >
      <div className="panel__header preview-panel__header">
        <div className="panel__title-wrap">
          <ShieldCheckIcon size={18} />
          <h2 id="preview-heading" className="panel__title">
            Component Preview
          </h2>
        </div>

        <StatusIndicator status={status} />
      </div>

      <div className="panel__body preview-panel__body">
        <p className={`context-note context-note--${status}`}>
          {STATUS_EXPLANATION[status]}
        </p>

        {isRecovered ? (
          <div
            ref={recoveryNoticeRef}
            tabIndex={-1}
            className="recovery-banner"
            role="status"
            aria-live="polite"
          >
            <CircleCheckIcon size={17} />
            <span>Content restored successfully.</span>
          </div>
        ) : null}

        <div
          className={`boundary-frame ${
            status === "error" ? "boundary-frame--error" : ""
          }`}
        >
          <div className="boundary-frame__bar">
            <span className="boundary-frame__label">
              Protected Zone (<code>&lt;ErrorBoundary&gt;</code>)
            </span>
            <span className="boundary-frame__scope">
              Isolated from controls &amp; shell
            </span>
          </div>

          <div className="protected-region">
            <ErrorBoundary
              resetKey={boundaryResetKey}
              onReset={onRecover}
              onError={(error) => onBoundaryError(error)}
            >
              {scenario === "loading" ? (
                <LoadingState datasetLabel={datasetMeta.label} />
              ) : (
                <ProtectedContent
                  datasetLabel={datasetMeta.label}
                  datasetDescription={datasetMeta.description}
                  rawData={rawData}
                  shouldThrowError={shouldThrowError}
                  invalidSampleKey={invalidSampleKey}
                  onSelectInvalidSample={onSelectInvalidSample}
                  onLoadSampleData={onLoadSampleData}
                />
              )}
            </ErrorBoundary>
          </div>
        </div>

        <details className="activity-log">
          <summary className="activity-log__summary">
            Recent Boundary Activity ({activityLog.length})
          </summary>
          <ul className="activity-log__list">
            {activityLog.map((entry) => (
              <li
                key={entry.id}
                className={`activity-log__item activity-log__item--${entry.tone}`}
              >
                {entry.message}
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}
