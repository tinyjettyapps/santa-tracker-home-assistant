import { describe, expect, it } from "vitest";
import { computeHeading, distanceKm, interpolate } from "../../src/core/geo";

describe("geo", () => {
  it("computes heading east and west", () => {
    expect(computeHeading([0, 0], [0, 10])).toBeCloseTo(90);
    expect(computeHeading([0, 10], [0, 0])).toBeCloseTo(-90);
  });

  it("interpolates endpoints", () => {
    const a: [number, number] = [10, 20];
    const b: [number, number] = [30, 40];
    expect(interpolate(a, b, 0)[0]).toBeCloseTo(10);
    expect(interpolate(a, b, 1)[1]).toBeCloseTo(40);
  });

  it("interpolates across the antimeridian", () => {
    const [lat, lng] = interpolate([-18.1, 178.4], [-13.8, -171.8], 0.5);
    expect(Math.abs(lng)).toBeGreaterThan(170);
    expect(lng).toBeGreaterThanOrEqual(-180);
    expect(lng).toBeLessThanOrEqual(180);
    expect(lat).toBeGreaterThan(-18.1);
    expect(lat).toBeLessThan(-13.8);
  });

  it("returns the start for identical points", () => {
    expect(interpolate([10, 10], [10, 10], 0.5)).toEqual([10, 10]);
  });

  it("measures Singapore to London", () => {
    expect(distanceKm([1.29, 103.85], [51.5, -0.12])).toBeGreaterThan(10870 * 0.99);
    expect(distanceKm([1.29, 103.85], [51.5, -0.12])).toBeLessThan(10870 * 1.01);
  });
});
