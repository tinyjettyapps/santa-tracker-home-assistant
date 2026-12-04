import { describe, expect, it } from "vitest";
import { santaNow } from "../../src/core/clock";

describe("santaNow", () => {
  it("applies the offset in real mode", () => {
    const c = { offset_ms: 1500, real_anchor_ms: 0, virtual_anchor_ms: 0, speed: 1 };
    expect(santaNow(c, 1_000_000)).toBe(1_001_500);
  });

  it("runs preview at speed", () => {
    const start = 1_798_000_000_000;
    const c = { offset_ms: 0, real_anchor_ms: start, virtual_anchor_ms: start, speed: 60 };
    expect(santaNow(c, start + 60_000)).toBe(start + 3_600_000);
  });
});
