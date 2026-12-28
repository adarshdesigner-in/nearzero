import { describe, expect, test } from "bun:test";
import {
  defaultStatusSlug,
  downtimeWords,
  lastCheckedText,
  stateText,
  statusUptimeText,
} from "../src/status-page-rules.ts";

describe("status page rules", () => {
  test("defaultStatusSlug normalizes names, pads short slugs, and trims trailing dashes", () => {
    expect(defaultStatusSlug("")).toBe("status");
    expect(defaultStatusSlug("ab")).toBe("ab-status");
    expect(defaultStatusSlug("Maya's  Shop!")).toBe("maya-s-shop");
    const longSlug = defaultStatusSlug(`${"a".repeat(39)}-extra-words`);
    expect(longSlug.length).toBeLessThanOrEqual(40);
    expect(longSlug.endsWith("-")).toBe(false);
  });

  test("downtimeWords formats seconds, minutes, and hours in plain English", () => {
    expect(downtimeWords(20_000)).toBe("less than a minute");
    expect(downtimeWords(60_000)).toBe("1 minute");
    expect(downtimeWords(3_600_000)).toBe("1 hour");
    expect(downtimeWords(2 * 3_600_000 + 5 * 60_000)).toBe("2 hours 5 minutes");
  });

  test("statusUptimeText handles missing data and formats percentages", () => {
    expect(statusUptimeText(null)).toBe("No data yet");
    expect(statusUptimeText(99.9)).toBe("99.90% up over the last 90 days");
  });

  test("stateText returns plain labels for each status state", () => {
    expect(stateText("up")).toBe("Up");
    expect(stateText("down")).toBe("Down");
    expect(stateText("nodata")).toBe("No data yet");
  });

  test("lastCheckedText covers unchecked, just now, seconds, minutes, and hours", () => {
    const now = 100_000_000;
    expect(lastCheckedText(null, now)).toBe("Checked every minute. Not checked yet.");
    expect(lastCheckedText(now - 2_000, now)).toContain("just now");
    expect(lastCheckedText(now - 25_000, now)).toContain("25 seconds ago");
    expect(lastCheckedText(now - 90_000, now)).toContain("1 minute ago");
    expect(lastCheckedText(now - 5 * 60_000, now)).toContain("5 minutes ago");
    expect(lastCheckedText(now - 60 * 60_000, now)).toContain("1 hour ago");
    expect(lastCheckedText(now - 2 * 60 * 60_000, now)).toContain("2 hours ago");
    // A server whose clock runs a little ahead.
    expect(lastCheckedText(now + 3_000, now)).toContain("just now");
  });
});
