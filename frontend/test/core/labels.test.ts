import { describe, expect, it } from "vitest";
import { worldCamera, followCamera } from "../../src/core/projection";
import { visibleLabels, zoomLevel, type Label } from "../../src/core/labels";

const label = (name: string, lat: number, lng: number, min: number): Label => ({
  name,
  lat,
  lng,
  min,
  kind: "country",
});

describe("zoomLevel", () => {
  it("is 2 for a 1024px world", () => {
    expect(zoomLevel(worldCamera(1024, 576, 0))).toBeCloseTo(2);
  });
});

describe("visibleLabels", () => {
  it("drops labels above the zoom level", () => {
    const cam = worldCamera(1024, 576, 0);
    const names = visibleLabels([label("Big", 0, 0, 1.7), label("Small", 10, 40, 6)], cam, 1024, 576);
    expect(names.map((l) => l.name)).toEqual(["Big"]);
  });

  it("drops later labels that overlap earlier ones", () => {
    const cam = followCamera(800, 450, 0, 0);
    const names = visibleLabels([label("First", 0, 0, 1), label("Second", 0.2, 0.2, 1)], cam, 800, 450);
    expect(names.map((l) => l.name)).toEqual(["First"]);
  });

  it("drops labels off screen", () => {
    const cam = followCamera(800, 450, 0, 0);
    expect(visibleLabels([label("Far", 0, 90, 1)], cam, 800, 450)).toEqual([]);
  });
});
