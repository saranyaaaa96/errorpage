import type { DatasetId, DemoScenario } from "../../types/project";
import {
  AlertTriangleIcon,
  CircleCheckIcon,
  CircleXIcon,
  InboxIcon,
  LayersIcon,
  LoaderCircleIcon,
  RotateCcwIcon,
} from "../ui/Icons";
import { DatasetSelector } from "./DatasetSelector";

interface ScenarioControlsProps {
  selectedDatasetId: DatasetId;
  activeScenario: DemoScenario;
  onSelectDataset: (datasetId: DatasetId) => void;
  onSelectScenario: (scenario: DemoScenario) => void;
  onResetDemo: () => void;
}

interface ScenarioOption {
  id: DemoScenario;
  label: string;
  hint: string;
  tone: "default" | "danger";
  icon: JSX.Element;
}

const SCENARIO_OPTIONS: ScenarioOption[] = [
  {
    id: "normal",
    label: "Normal State",
    hint: "Render validated mock dataset",
    tone: "default",
    icon: <CircleCheckIcon size={16} />,
  },
  {
    id: "loading",
    label: "Loading State",
    hint: "Simulated local loading transition",
    tone: "default",
    icon: <LoaderCircleIcon size={16} />,
  },
  {
    id: "empty",
    label: "Empty State",
    hint: "Valid dataset with zero records",
    tone: "default",
    icon: <InboxIcon size={16} />,
  },
  {
    id: "invalid",
    label: "Invalid Input",
    hint: "Malformed runtime data check",
    tone: "default",
    icon: <AlertTriangleIcon size={16} />,
  },
  {
    id: "error",
    label: "Simulate Error",
    hint: "Throw render error inside boundary",
    tone: "danger",
    icon: <CircleXIcon size={16} />,
  },
];

export function ScenarioControls({
  selectedDatasetId,
  activeScenario,
  onSelectDataset,
  onSelectScenario,
  onResetDemo,
}: ScenarioControlsProps) {
  return (
    <aside className="panel controls-panel" aria-labelledby="controls-heading">
      <div className="panel__header">
        <div className="panel__title-wrap">
          <LayersIcon size={18} />
          <h2 id="controls-heading" className="panel__title">
            Test Scenarios
          </h2>
        </div>
      </div>

      <div className="panel__body controls-panel__body">
        <DatasetSelector
          selectedDatasetId={selectedDatasetId}
          onSelectDataset={onSelectDataset}
        />

        <div className="control-group">
          <span id="scenario-list-label" className="control-group__label">
            UI &amp; Failure States
          </span>

          <div
            className="scenario-list"
            role="group"
            aria-labelledby="scenario-list-label"
          >
            {SCENARIO_OPTIONS.map((option) => {
              const isActive = activeScenario === option.id;
              const isDanger = option.tone === "danger";

              return (
                <button
                  key={option.id}
                  type="button"
                  className={[
                    "scenario-btn",
                    isDanger ? "scenario-btn--danger" : "",
                    isActive ? "is-active" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  aria-pressed={isActive}
                  onClick={() => onSelectScenario(option.id)}
                >
                  <span className="scenario-btn__icon">{option.icon}</span>
                  <span className="scenario-btn__text">
                    <span className="scenario-btn__label">{option.label}</span>
                    <span className="scenario-btn__hint">{option.hint}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="controls-panel__footer">
          <button
            type="button"
            className="btn btn--secondary btn--full"
            onClick={onResetDemo}
          >
            <RotateCcwIcon size={16} />
            <span>Reset Demo</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
