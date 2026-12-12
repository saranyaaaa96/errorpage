import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import App from "../App";

describe("Recovery UI — Error Boundary Prototype", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("TEST 01 & 02: renders Dataset A initially and switches cleanly to Dataset B", async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByText("Operational")).toBeInTheDocument();
    expect(screen.getByText("Interface Components")).toBeInTheDocument();
    expect(screen.getByText("A-001")).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /Dataset B — Design Operations/i })
    );

    expect(screen.getByText("Design Tokens")).toBeInTheDocument();
    expect(screen.getByText("B-001")).toBeInTheDocument();
    expect(screen.queryByText("Interface Components")).not.toBeInTheDocument();
  });

  it("TEST 03: shows Loading State and resolves back to normal content", () => {
    vi.useFakeTimers();
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: /Loading State/i }));

    expect(screen.getByText("Loading content...")).toBeInTheDocument();
    expect(screen.getByText("Loading")).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(screen.queryByText("Loading content...")).not.toBeInTheDocument();
    expect(screen.getByText("Operational")).toBeInTheDocument();
    expect(screen.getByText("Interface Components")).toBeInTheDocument();
  });

  it("TEST 04 & 05: handles Empty State gracefully and recovers via Load Sample Data", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /Empty State/i }));

    expect(
      screen.getByRole("heading", { name: "No content available" })
    ).toBeInTheDocument();
    expect(screen.getByText("Empty")).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /Load Sample Data/i })
    );

    expect(screen.getByText("Operational")).toBeInTheDocument();
    expect(screen.getByText("Interface Components")).toBeInTheDocument();
  });

  it("TEST 06 & 07: handles Invalid Input safely and restores valid content", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /Invalid Input/i }));

    expect(
      screen.getByRole("heading", { name: "Unable to display content" })
    ).toBeInTheDocument();
    expect(screen.getByText("Invalid Data")).toBeInTheDocument();

    // Switch interactively across invalid input examples
    await user.click(screen.getByRole("button", { name: /Null \/ Missing/i }));
    expect(
      screen.getByText("Dataset input is missing (null or undefined).")
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Non-Array Object/i }));
    expect(
      screen.getByText("Dataset input must be an array of records.")
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /Load Sample Data/i })
    );

    expect(screen.getByText("Operational")).toBeInTheDocument();
    expect(screen.getByText("Interface Components")).toBeInTheDocument();
  });

  it("TEST 08, 09, 10 & 11: captures simulated failure, isolates controls, and recovers repeatedly", async () => {
    const user = userEvent.setup();
    vi.spyOn(console, "error").mockImplementation(() => {});

    render(<App />);

    for (let attempt = 0; attempt < 2; attempt += 1) {
      await user.click(
        screen.getByRole("button", { name: /Simulate Error/i })
      );

      expect(
        screen.getByRole("heading", { name: "Something went wrong" })
      ).toBeInTheDocument();
      expect(screen.getByText("Error Detected")).toBeInTheDocument();
      // Surrounding controls remain mounted and usable
      expect(
        screen.getByRole("button", { name: /Reset Demo/i })
      ).toBeEnabled();

      await user.click(screen.getByRole("button", { name: /Try Again/i }));

      expect(
        screen.getByText("Content restored successfully.")
      ).toBeInTheDocument();
      expect(screen.getByText("Recovered")).toBeInTheDocument();
      expect(screen.getByText("Interface Components")).toBeInTheDocument();
    }
  });

  it("TEST 12: restores Dataset B rather than reverting to Dataset A after recovery", async () => {
    const user = userEvent.setup();
    vi.spyOn(console, "error").mockImplementation(() => {});

    render(<App />);

    await user.click(
      screen.getByRole("button", { name: /Dataset B — Design Operations/i })
    );
    await user.click(screen.getByRole("button", { name: /Simulate Error/i }));

    expect(
      screen.getByRole("heading", { name: "Something went wrong" })
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Try Again/i }));

    expect(screen.getByText("Design Tokens")).toBeInTheDocument();
    expect(screen.queryByText("Interface Components")).not.toBeInTheDocument();
  });

  it("TEST 13: Reset Demo restores Dataset A and normal state from any scenario", async () => {
    const user = userEvent.setup();
    vi.spyOn(console, "error").mockImplementation(() => {});

    render(<App />);

    await user.click(
      screen.getByRole("button", { name: /Dataset B — Design Operations/i })
    );
    await user.click(screen.getByRole("button", { name: /Simulate Error/i }));
    await user.click(screen.getByRole("button", { name: /Reset Demo/i }));

    expect(screen.getByText("Operational")).toBeInTheDocument();
    expect(screen.getByText("Interface Components")).toBeInTheDocument();
  });

  it("TEST 14: switching scenarios during loading cancels the pending mock load", () => {
    vi.useFakeTimers();
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: /Loading State/i }));
    expect(screen.getByText("Loading content...")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Empty State/i }));
    expect(
      screen.getByRole("heading", { name: "No content available" })
    ).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    // Pending timer must not overwrite Empty State
    expect(
      screen.getByRole("heading", { name: "No content available" })
    ).toBeInTheDocument();
  });

  it("TEST 15: switching datasets during failure resets the boundary and renders the selected dataset", async () => {
    const user = userEvent.setup();
    vi.spyOn(console, "error").mockImplementation(() => {});

    render(<App />);

    await user.click(screen.getByRole("button", { name: /Simulate Error/i }));
    expect(
      screen.getByRole("heading", { name: "Something went wrong" })
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /Dataset B — Design Operations/i })
    );

    expect(screen.getByText("Operational")).toBeInTheDocument();
    expect(screen.getByText("Design Tokens")).toBeInTheDocument();
  });

  it("TEST 16 & Accessibility: supports keyboard activation and manages focus on failure and recovery", async () => {
    const user = userEvent.setup();
    vi.spyOn(console, "error").mockImplementation(() => {});

    render(<App />);

    const simulateBtn = screen.getByRole("button", { name: /Simulate Error/i });
    simulateBtn.focus();
    expect(simulateBtn).toHaveFocus();

    await user.keyboard("{Enter}");

    const errorHeading = screen.getByRole("heading", {
      name: "Something went wrong",
    });
    expect(errorHeading).toBeInTheDocument();
    expect(errorHeading).toHaveFocus();

    const tryAgainBtn = screen.getByRole("button", { name: /Try Again/i });
    tryAgainBtn.focus();
    await user.keyboard(" ");

    const recoveryBanner = screen.getByText("Content restored successfully.");
    expect(recoveryBanner).toBeInTheDocument();
    expect(recoveryBanner.closest('[role="status"]')).toHaveFocus();
  });

  it("supports interactive walkthrough step actions, card inspection, and Saranya branding", async () => {
    const user = userEvent.setup();
    vi.spyOn(console, "error").mockImplementation(() => {});

    render(<App />);

    expect(screen.getByText(/Saranya · Intern/i)).toBeInTheDocument();

    // Expand a project card detail via its inspect toggle
    const inspectBtn = screen.getByRole("button", {
      name: /Inspect Interface Components details/i,
    });
    await user.click(inspectBtn);
    expect(
      screen.getByText(/Runtime validated record · Source: Dataset A/i)
    ).toBeInTheDocument();

    // Trigger crash via Step 2 interactive card and recover via Step 3 card
    await user.click(
      screen.getByRole("button", { name: /Crash Protected Box/i })
    );
    expect(
      screen.getByRole("heading", { name: "Something went wrong" })
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /Restore Protected Box/i })
    );
    expect(
      screen.getByText("Content restored successfully.")
    ).toBeInTheDocument();
  });
});
