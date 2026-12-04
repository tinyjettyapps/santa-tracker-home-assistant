import { describe, expect, it } from "vitest";
import { cloudPoint, followCamera, nearestWrapX, project, worldCamera } from "../../src/core/projection";

describe("projection", () => {
  it("projects the equator and prime meridian to the centre", () => {
    const p = project(0, 0);
    expect(p.x).toBeCloseTo(512);
    expect(p.y).toBeCloseTo(512);
  });

  it("wraps across the antimeridian", () => {
    const east = project(0, 179).x;
    const west = project(0, -179).x;
    expect(Math.abs(nearestWrapX(east, west) - west)).toBeLessThan(10);
  });

  it("fits the world camera to the card width with 80N at the top", () => {
    const cam = worldCamera(480, 270, 103.85);
    expect(cam.scale).toBeCloseTo(480 / 1024);
    expect(cam.cx).toBeCloseTo(project(0, 103.85).x);
    expect((project(80, 0).y - cam.cy) * cam.scale + 135).toBeCloseTo(0);
  });

  it("centres the follow camera on Santa with 65 degrees across", () => {
    const cam = followCamera(480, 270, 64.4, -173.2);
    expect(cam.scale).toBeCloseTo(480 / ((65 / 360) * 1024));
    expect(cam.cx).toBeCloseTo(project(64.4, -173.2).x);
    expect(cam.cy).toBeCloseTo(project(64.4, -173.2).y);
  });
});

describe("cloudPoint", () => {
  it("clamps the pole cloud into the world view", () => {
    expect(cloudPoint(worldCamera(480, 270, 103.85), 480, 270, true).y).toBe(64);
  });

  it("leaves the pole at its true position in follow view", () => {
    expect(cloudPoint(followCamera(480, 270, 41, -153), 480, 270, false).y).toBeLessThan(0);
  });
});
