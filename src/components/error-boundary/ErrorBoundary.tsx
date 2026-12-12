import { Component, type ErrorInfo, type ReactNode } from "react";
import type {
  ErrorBoundaryProps,
  ErrorBoundaryState,
} from "./ErrorBoundary.types";
import { ErrorFallback } from "./ErrorFallback";

/**
 * Reusable React error boundary that isolates descendant rendering failures
 * and provides a controlled recovery reset mechanism.
 */
export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  public state: ErrorBoundaryState = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      error,
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    this.props.onError?.(error, errorInfo);
  }

  public componentDidUpdate(prevProps: ErrorBoundaryProps): void {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({
        hasError: false,
        error: null,
      });
    }
  }

  private handleReset = (): void => {
    // Clear upstream failure state before remounting children to avoid reset loops.
    this.props.onReset?.();
    this.setState({
      hasError: false,
      error: null,
    });
  };

  public render(): ReactNode {
    const { hasError, error } = this.state;
    const {
      children,
      fallback,
      fallbackTitle,
      fallbackDescription,
      fallbackNotice,
      showTechnicalDetails,
    } = this.props;

    if (hasError && error) {
      if (typeof fallback === "function") {
        return fallback({
          error,
          resetErrorBoundary: this.handleReset,
        });
      }

      if (fallback !== undefined) {
        return fallback;
      }

      return (
        <ErrorFallback
          error={error}
          onReset={this.handleReset}
          title={fallbackTitle}
          description={fallbackDescription}
          notice={fallbackNotice}
          showTechnicalDetails={showTechnicalDetails}
        />
      );
    }

    return children;
  }
}
