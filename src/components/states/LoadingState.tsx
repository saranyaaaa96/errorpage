import { LoaderCircleIcon } from "../ui/Icons";

interface LoadingStateProps {
  datasetLabel: string;
}

export function LoadingState({ datasetLabel }: LoadingStateProps) {
  return (
    <div
      className="loading-state"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="loading-state__header">
        <LoaderCircleIcon size={18} className="icon-spin" />
        <span>Loading content...</span>
        <span className="loading-state__meta">{datasetLabel}</span>
      </div>

      <div className="skeleton-list" aria-hidden="true">
        {[1, 2, 3].map((slot) => (
          <div key={slot} className="skeleton-card">
            <div className="skeleton-card__top">
              <span className="skeleton-bar skeleton-bar--id" />
              <span className="skeleton-bar skeleton-bar--badge" />
            </div>
            <span className="skeleton-bar skeleton-bar--title" />
            <span className="skeleton-bar skeleton-bar--desc" />
          </div>
        ))}
      </div>
    </div>
  );
}
