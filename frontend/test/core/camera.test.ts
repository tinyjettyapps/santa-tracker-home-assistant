import { describe, expect, it } from "vitest";
import { followCamera, followOffset, lerpCamera, project, toScreen } from "../../src/core/projection";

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

describe("follow focus", () => {
  const sleigh = { halfW: 40, halfH: 50 };

  it("keeps Santa centred when the panel sits below the sleigh", () => {
    expect(followOffset(1000, 562, { right: 244, top: 390 }, sleigh)).toEqual({ x: 0, y: 0 });
  });

  it("moves Santa into the free area right of an overlapping panel", () => {
    expect(followOffset(480, 270, { right: 244, top: 68 }, sleigh)).toEqual({ x: 122, y: 0 });
  });

  it("moves Santa above a panel too wide to clear sideways", () => {
    expect(followOffset(360, 202, { right: 348, top: 100 }, sleigh)).toEqual({ x: 0, y: -51 });
  });

  it("falls back to the sideways clamp when neither side has room", () => {
    expect(followOffset(360, 202, { right: 348, top: 60 }, sleigh)).toEqual({ x: 140, y: 0 });
  });

  it("is zero without a measured panel", () => {
    expect(followOffset(480, 270, undefined, sleigh)).toEqual({ x: 0, y: 0 });
  });

  it("places Santa at the offset screen point", () => {
    const cam = followCamera(480, 270, 61.2, -149.9, { x: 122, y: -40 });
    const p = toScreen(project(61.2, -149.9), cam, 480, 270);
    expect(p.x).toBeCloseTo(362);
    expect(p.y).toBeCloseTo(95);
  });
});
