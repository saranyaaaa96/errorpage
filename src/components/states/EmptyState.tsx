import { DatabaseIcon, InboxIcon } from "../ui/Icons";

interface EmptyStateProps {
  onLoadSampleData: () => void;
}

export function EmptyState({ onLoadSampleData }: EmptyStateProps) {
  return (
    <div className="state-card state-card--empty" role="status" aria-live="polite">
      <div className="state-card__icon state-card__icon--empty">
        <InboxIcon size={24} />
      </div>

      <div className="state-card__body">
        <h3 className="state-card__title">No content available</h3>
        <p className="state-card__description">
          There are no items to display in the selected dataset.
        </p>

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
