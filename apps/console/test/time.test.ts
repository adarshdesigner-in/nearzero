import { describe, expect, test } from "bun:test";
import { clockTime, fullDate, hourIn, knownTimeZone } from "../src/lib/time.ts";

const MOMENT = new Date("2026-11-24T20:23:00Z");

describe("console time helpers", () => {
  test("fullDate formats a UTC timestamp with date, clock time, and zone", () => {
    expect(fullDate(MOMENT)).toBe("November 24, 2026 at 8:23 PM UTC");
  });

  test("clockTime formats a timestamp in the requested time zone", () => {
    expect(clockTime(MOMENT, "UTC")).toBe("8:23 PM");
    expect(clockTime(MOMENT, "Asia/Tokyo")).toBe("5:23 AM");
  });

  test("hourIn wraps midnight to 0 instead of 24", () => {
    expect(hourIn("Asia/Tokyo", new Date("2026-11-24T15:30:00Z"))).toBe(0);
  });

  test("hourIn falls back to the local hour when the zone name is unknown", () => {
    const sample = new Date("2026-11-24T15:30:00Z");
    expect(hourIn("Not/A_Real_Zone", sample)).toBe(sample.getHours());
  });

  test("knownTimeZone accepts valid zones and rejects empty or unknown values", () => {
    expect(knownTimeZone("UTC")).toBe("UTC");
    expect(knownTimeZone("Asia/Tokyo")).toBe("Asia/Tokyo");
    expect(knownTimeZone("Not/A_Real_Zone")).toBeUndefined();
    expect(knownTimeZone("")).toBeUndefined();
    expect(knownTimeZone(null)).toBeUndefined();
    expect(knownTimeZone(undefined)).toBeUndefined();
  });
});
