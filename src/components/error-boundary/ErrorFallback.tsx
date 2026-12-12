import { useEffect, useRef } from "react";
import { AlertTriangleIcon, RefreshCwIcon } from "../ui/Icons";

export interface ErrorFallbackProps {
  error: Error;
  onReset: () => void;
  title?: string;
  description?: string;
  notice?: string;
  showTechnicalDetails?: boolean;
}

export function ErrorFallback({
  error,
  onReset,
  title = "Something went wrong",
  description = "We encountered an unexpected issue while displaying this content. You can try again to restore the application.",
  notice = "This is a simulated error in a controlled demonstration environment.",
  showTechnicalDetails = true,
}: ErrorFallbackProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div className="state-card state-card--error" role="alert" aria-live="assertive">
      <div className="state-card__icon state-card__icon--error">
        <AlertTriangleIcon size={24} />
      </div>

      <div className="state-card__body">
        <h3 ref={headingRef} tabIndex={-1} className="state-card__title">
          {title}
        </h3>
        <p className="state-card__description">{description}</p>
        {notice ? <p className="state-card__notice">{notice}</p> : null}

        <div className="state-card__actions">
          <button
            type="button"
            className="btn btn--primary"
            onClick={onReset}
          >
            <RefreshCwIcon size={16} />
            <span>Try Again</span>
          </button>
        </div>

        {showTechnicalDetails ? (
          <details className="tech-details">
            <summary className="tech-details__summary">
              Simulated technical details (demo only)
            </summary>
            <div className="tech-details__content">
              <p className="tech-details__line">
                <strong>Error Type:</strong> {error.name || "Error"}
              </p>
              <p className="tech-details__line">
                <strong>Message:</strong> {error.message || "Unexpected rendering failure."}
              </p>
            </div>
          </details>
        ) : null}
      </div>
    </div>
  );
}
