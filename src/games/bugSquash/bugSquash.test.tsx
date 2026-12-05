import React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, beforeEach, afterEach, it, expect, vi } from "vitest";
import BugSquash from "./bugSquash";

describe("BugSquash", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(Math, "random").mockReturnValue(0);
  });

  afterEach(() => {
    vi.clearAllTimers();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("counts a hit when the player starts pressing before the bug disappears", () => {
    render(<BugSquash />);

    act(() => {
      fireEvent.click(screen.getByRole("button", { name: /initialize/i }));
    });

    const buttons = screen.getAllByRole("button");
    const firstHoleButton = buttons[1];

    fireEvent.pointerDown(firstHoleButton);

    act(() => {
      vi.advanceTimersByTime(701);
    });

    fireEvent.click(firstHoleButton);

    expect(screen.getByTestId("score-value").textContent).toBe("1");
  });
});
