import { describe, expect, it } from "vitest";
import { STAGE, villageFit } from "../../src/core/village";

describe("villageFit", () => {
  it("fills a 16:9 card by height and centres the scene", () => {
    const fit = villageFit(800, 450);
    expect(fit.scale).toBeCloseTo(450 / STAGE.h);
    expect(fit.x).toBeCloseTo((800 - STAGE.w * fit.scale) / 2);
    expect(fit.y).toBe(0);
  });

  it("crops a portrait card around the square", () => {
    const fit = villageFit(182, 248);
    expect(fit.scale).toBeCloseTo(248 / STAGE.h);
    expect(fit.x).toBeCloseTo(91 - 1020 * fit.scale);
  });

  it("keeps the village, not the sky, in a wide short card", () => {
    const fit = villageFit(1000, 300);
    expect(fit.scale).toBeCloseTo(1000 / STAGE.w);
    expect(fit.y).toBeCloseTo(150 - 650 * fit.scale);
  });

  it("never exposes the stage edge", () => {
    const fit = villageFit(1000, 100);
    expect(fit.y).toBeGreaterThanOrEqual(100 - STAGE.h * fit.scale);
    expect(fit.y).toBeLessThanOrEqual(0);
  });
});
