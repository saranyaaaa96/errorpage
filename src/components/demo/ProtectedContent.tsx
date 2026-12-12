import { useState } from "react";
import type { InvalidSampleKey, ProjectStatus } from "../../types/project";
import { validateDataset } from "../../utils/validateDataset";
import { EmptyState } from "../states/EmptyState";
import { InvalidDataState } from "../states/InvalidDataState";
import { ArrowUpRightIcon } from "../ui/Icons";

interface ProtectedContentProps {
  datasetLabel: string;
  datasetDescription: string;
  rawData: unknown;
  shouldThrowError: boolean;
  invalidSampleKey: InvalidSampleKey;
  onSelectInvalidSample: (key: InvalidSampleKey) => void;
  onLoadSampleData: () => void;
}

const STATUS_BADGE_CLASS: Record<ProjectStatus, string> = {
  Completed: "item-badge--completed",
  "In Progress": "item-badge--progress",
  Pending: "item-badge--pending",
};

/**
 * Protected child component rendered inside the reusable ErrorBoundary.
 * Intentionally throws during render when `shouldThrowError` is true so
 * genuine React error boundary capture and recovery can be demonstrated.
 */
export function ProtectedContent({
  datasetLabel,
  datasetDescription,
  rawData,
  shouldThrowError,
  invalidSampleKey,
  onSelectInvalidSample,
  onLoadSampleData,
}: ProtectedContentProps) {
  const [expandedItemId, setExpandedItemId] = useState<string | null>(null);

  if (shouldThrowError) {
    throw new Error(
      `Simulated rendering failure in ProtectedContent while displaying ${datasetLabel}.`
    );
  }

  const validation = validateDataset(rawData);

  if (!validation.valid) {
    return (
      <InvalidDataState
        reason={validation.reason}
        details={validation.details}
        selectedSampleKey={invalidSampleKey}
        onSelectSample={onSelectInvalidSample}
        onLoadSampleData={onLoadSampleData}
      />
    );
  }

  if (validation.items.length === 0) {
    return <EmptyState onLoadSampleData={onLoadSampleData} />;
  }

  return (
    <div className="dataset-view">
      <div className="dataset-view__header">
        <div>
          <h3 className="dataset-view__title">{datasetLabel}</h3>
          <p className="dataset-view__description">{datasetDescription}</p>
        </div>
        <span className="dataset-view__count">
          {validation.items.length}{" "}
          {validation.items.length === 1 ? "item" : "items"}
        </span>
      </div>

      <ul className="project-list">
        {validation.items.map((item, index) => {
          const isExpanded = expandedItemId === item.id;
          const isFeatured = index === 0;

          return (
            <li
              key={item.id}
              className={`project-card ${
                isFeatured ? "project-card--featured" : ""
              }`}
            >
              <div className="project-card__top">
                <div className="project-card__meta">
                  <span className="project-card__id">{item.id}</span>
                  <span
                    className={`item-badge ${STATUS_BADGE_CLASS[item.status]}`}
                  >
                    {item.status}
                  </span>
                </div>

                <button
                  type="button"
                  className={`project-card__inspect ${
                    isExpanded ? "is-expanded" : ""
                  }`}
                  aria-expanded={isExpanded}
                  aria-label={`Inspect ${item.title} details`}
                  onClick={() =>
                    setExpandedItemId(isExpanded ? null : item.id)
                  }
                >
                  <ArrowUpRightIcon size={14} />
                </button>
              </div>

              <h4 className="project-card__title">{item.title}</h4>
              <p className="project-card__description">{item.description}</p>

              {isExpanded ? (
                <p className="project-card__detail">
                  Runtime validated record · Source: {datasetLabel} · Status:{" "}
                  {item.status}
                </p>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
