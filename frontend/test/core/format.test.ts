import { describe, expect, it } from "vitest";
import { aboutHours, countdown, formatInt, formatKm } from "../../src/core/format";

const HOUR = 3_600_000;

describe("format", () => {
  it("describes durations in words", () => {
    expect(aboutHours(15.5 * HOUR)).toBe("about 15½ hours");
    expect(aboutHours(1 * HOUR)).toBe("about 1 hour");
    expect(aboutHours(45 * 60_000)).toBe("about 45 minutes");
    expect(aboutHours(61_000)).toBe("about 1 minute");
    expect(aboutHours(30_000)).toBe("less than a minute");
  });

  it("formats countdowns", () => {
    expect(countdown(355e3)).toBe("5:55");
    expect(countdown(HOUR + 5_000)).toBe("1:00:05");
    expect(countdown(2 * 24 * HOUR + 3 * HOUR + 4 * 60_000)).toBe("2d 3h 4m");
    expect(countdown(-5)).toBe("0:00");
  });

  it("formats numbers", () => {
    expect(formatInt(1234567, "en-US")).toBe("1,234,567");
    expect(formatKm(1234.4, "en-US")).toBe("1,234 km");
  });
});
