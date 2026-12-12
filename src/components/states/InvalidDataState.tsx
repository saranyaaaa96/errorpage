import { INVALID_SAMPLE_OPTIONS } from "../../data/mockDatasets";
import type { InvalidSampleKey } from "../../types/project";
import { AlertTriangleIcon, DatabaseIcon } from "../ui/Icons";

interface InvalidDataStateProps {
  reason: string;
  details: string[];
  selectedSampleKey: InvalidSampleKey;
  onSelectSample: (key: InvalidSampleKey) => void;
  onLoadSampleData: () => void;
}

export function InvalidDataState({
  reason,
  details,
  selectedSampleKey,
  onSelectSample,
  onLoadSampleData,
}: InvalidDataStateProps) {
  return (
    <div
      className="state-card state-card--warning"
      role="alert"
      aria-live="polite"
    >
      <div className="state-card__icon state-card__icon--warning">
        <AlertTriangleIcon size={24} />
      </div>

      <div className="state-card__body">
        <h3 className="state-card__title">Unable to display content</h3>
        <p className="state-card__description">
          The supplied data is incomplete or invalid. Load valid sample data to
          continue.
        </p>

        <div className="invalid-presets" role="group" aria-label="Invalid input examples">
          <span className="invalid-presets__label">Try an invalid input example:</span>
          <div className="invalid-presets__buttons">
            {INVALID_SAMPLE_OPTIONS.map((option) => {
              const isSelected = selectedSampleKey === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  className={`preset-chip ${isSelected ? "is-active" : ""}`}
                  aria-pressed={isSelected}
                  onClick={() => onSelectSample(option.key)}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="validation-box">
          <p className="validation-box__reason">{reason}</p>
          {details.length > 0 ? (
            <ul className="validation-box__list">
              {details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="state-card__actions">
          <button
            type="button"
            className="btn btn--primary"
            onClick={onLoadSampleData}
          >
            <DatabaseIcon size={16} />
            <span>Load Sample Data</span>
          </button>
        </div>
      </div>
    </div>
  );
}
