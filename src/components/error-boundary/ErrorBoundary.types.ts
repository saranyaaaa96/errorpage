import type { ErrorInfo, ReactNode } from "react";

export interface FallbackRenderProps {
  error: Error;
  resetErrorBoundary: () => void;
}

export type ErrorBoundaryFallback =
  | ReactNode
  | ((props: FallbackRenderProps) => ReactNode);

export interface ErrorBoundaryProps {
  /** Child subtree protected by the error boundary. */
  children: ReactNode;
  /** Optional custom fallback element or render function with error and reset callback. */
  fallback?: ErrorBoundaryFallback;
  /** Called before clearing the boundary error state so parent state can recover safely. */
  onReset?: () => void;
  /** Called when an unexpected descendant rendering error is captured. */
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
  /** Changing this key while in an error state resets the error boundary automatically. */
  resetKey?: string | number;
  /** Optional heading text for the default fallback screen. */
  fallbackTitle?: string;
  /** Optional explanation text for the default fallback screen. */
  fallbackDescription?: string;
  /** Optional supporting notice text for the default fallback screen. */
  fallbackNotice?: string;
  /** Whether to offer collapsible simulated technical details (default: true). */
  showTechnicalDetails?: boolean;
}

export interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}
