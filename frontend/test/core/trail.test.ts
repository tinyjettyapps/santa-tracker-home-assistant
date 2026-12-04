import { describe, expect, it } from "vitest";
import { followCamera } from "../../src/core/projection";
import { trailSegments } from "../../src/core/trail";

const W = 800;
const H = 450;

describe("trailSegments", () => {
  it("fades each older segment by 1/20", () => {
    const cam = followCamera(W, H, 10, 10);
    const segs = trailSegments([[10, 10], [12, 12], [14, 14]], cam, W, H);
    expect(segs.map((s) => s.opacity)).toEqual([1, 0.95]);
  });

  it("stays continuous across the antimeridian", () => {
    const cam = followCamera(W, H, 64.6, -178);
    const [seg] = trailSegments([[64.4, -173.2], [64.7, 177.5]], cam, W, H);
    const xs = seg.d.match(/-?[\d.]+(?=,)/g)!.map(Number);
    const jumps = xs.slice(1).map((x, i) => Math.abs(x - xs[i]));
    expect(Math.max(...jumps)).toBeLessThan(W / 4);
  });

  it("limits the trail to 20 segments", () => {
    const cam = followCamera(W, H, 0, 0);
    const chain = Array.from({ length: 30 }, (_, i): [number, number] => [0, i]);
    expect(trailSegments(chain, cam, W, H)).toHaveLength(20);
  });
});
