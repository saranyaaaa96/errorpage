import { MOCK_DATASETS } from "../../data/mockDatasets";
import type { DatasetId } from "../../types/project";
import { DatabaseIcon } from "../ui/Icons";

interface DatasetSelectorProps {
  selectedDatasetId: DatasetId;
  onSelectDataset: (datasetId: DatasetId) => void;
}

const DATASET_ORDER: DatasetId[] = ["dataset-a", "dataset-b"];

export function DatasetSelector({
  selectedDatasetId,
  onSelectDataset,
}: DatasetSelectorProps) {
  return (
    <div className="control-group">
      <div className="control-group__header">
        <DatabaseIcon size={16} />
        <span id="dataset-selector-label" className="control-group__label">
          Mock Dataset
        </span>
      </div>

      <div
        className="dataset-list"
        role="group"
        aria-labelledby="dataset-selector-label"
      >
        {DATASET_ORDER.map((id) => {
          const dataset = MOCK_DATASETS[id];
          const isSelected = selectedDatasetId === id;

          return (
            <button
              key={id}
              type="button"
              className={`dataset-option ${isSelected ? "is-active" : ""}`}
              aria-pressed={isSelected}
              onClick={() => onSelectDataset(id)}
            >
              <span className="dataset-option__title">{dataset.label}</span>
              <span className="dataset-option__meta">
                {dataset.items.length} project items
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
