import { describe, expect, it } from "vitest";
import { lerpCamera } from "../../src/core/projection";

describe("lerpCamera", () => {
  const a = { cx: 100, cy: 200, scale: 1 };
  const b = { cx: 300, cy: 400, scale: 4 };

  it("returns the endpoints", () => {
    expect(lerpCamera(a, b, 0)).toEqual(a);
    expect(lerpCamera(a, b, 1)).toEqual(b);
  });

  it("zooms geometrically", () => {
    expect(lerpCamera(a, b, 0.5).scale).toBeCloseTo(2);
  });

  it("pans the short way across the antimeridian", () => {
    const mid = lerpCamera({ cx: 1000, cy: 0, scale: 1 }, { cx: 20, cy: 0, scale: 1 }, 0.5);
    expect(mid.cx).toBeCloseTo(1022);
  });
});
