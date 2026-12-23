import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const sources = vi.hoisted(() => ({
  getFomcMeetings: vi.fn(),
  getFedTarget: vi.fn(),
  getCalendarFeed: vi.fn(),
  getCensusReleases: vi.fn(),
  getNationalElections: vi.fn(),
}));

vi.mock("./event-sources", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./event-sources")>()),
  ...sources,
}));

import { EVENT_SOURCE_TIMEOUT_MS, getMarketEvents } from "./market-events";

describe("getMarketEvents", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    for (const load of Object.values(sources)) load.mockImplementation(() => Promise.resolve(null));
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.clearAllMocks();
  });

  it("returns the timeline and reports a provider that never responds", async () => {
    sources.getFomcMeetings.mockImplementation(() => new Promise(() => {}));

    const pending = getMarketEvents(new Date("2026-12-01T12:00:00Z"));
    await vi.advanceTimersByTimeAsync(EVENT_SOURCE_TIMEOUT_MS);
    const result = await pending;

    expect(result.events.length).toBeGreaterThan(0);
    expect(result.missing).toContain("the Fed's meeting calendar");
  });
});
