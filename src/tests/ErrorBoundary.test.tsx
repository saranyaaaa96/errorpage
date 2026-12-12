import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ErrorBoundary } from "../components/error-boundary/ErrorBoundary";

function ArbitraryWidget({ shouldCrash }: { shouldCrash: boolean }) {
  if (shouldCrash) {
    throw new Error("Arbitrary widget render failure");
  }
  return <p>Widget operational</p>;
}

describe("ErrorBoundary", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders child content normally when no error is thrown", () => {
    render(
      <ErrorBoundary>
        <ArbitraryWidget shouldCrash={false} />
      </ErrorBoundary>
    );

    expect(screen.getByText("Widget operational")).toBeInTheDocument();
  });

  it("catches a child rendering error, invokes onError, and recovers on Try Again", async () => {
    const user = userEvent.setup();
    vi.spyOn(console, "error").mockImplementation(() => {});

    const onError = vi.fn();

    function TestHarness() {
      const [shouldCrash, setShouldCrash] = useState(true);
      return (
        <ErrorBoundary
          onError={onError}
          onReset={() => setShouldCrash(false)}
        >
          <ArbitraryWidget shouldCrash={shouldCrash} />
        </ErrorBoundary>
      );
    }

    render(<TestHarness />);

    expect(
      screen.getByRole("heading", { name: "Something went wrong" })
    ).toBeInTheDocument();
    expect(onError).toHaveBeenCalledTimes(1);
    expect(onError.mock.calls[0]?.[0]).toBeInstanceOf(Error);

    await user.click(screen.getByRole("button", { name: /Try Again/i }));
    expect(screen.getByText("Widget operational")).toBeInTheDocument();
  });

  it("supports custom render-function fallback and resetKey updates", async () => {
    const user = userEvent.setup();
    vi.spyOn(console, "error").mockImplementation(() => {});

    const { rerender } = render(
      <ErrorBoundary
        resetKey="v1"
        fallback={({ error, resetErrorBoundary }) => (
          <div>
            <p>Custom fallback: {error.message}</p>
            <button type="button" onClick={resetErrorBoundary}>
              Custom Retry
            </button>
          </div>
        )}
      >
        <ArbitraryWidget shouldCrash={true} />
      </ErrorBoundary>
    );

    expect(
      screen.getByText("Custom fallback: Arbitrary widget render failure")
    ).toBeInTheDocument();

    rerender(
      <ErrorBoundary
        resetKey="v2"
        fallback={({ error, resetErrorBoundary }) => (
          <div>
            <p>Custom fallback: {error.message}</p>
            <button type="button" onClick={resetErrorBoundary}>
              Custom Retry
            </button>
          </div>
        )}
      >
        <ArbitraryWidget shouldCrash={false} />
      </ErrorBoundary>
    );

    expect(screen.getByText("Widget operational")).toBeInTheDocument();
    expect(user).toBeDefined();
  });
});
