import { describe, expect, it } from "vitest";
import { ALL_FIELDS, visiblePanel, type PanelModel } from "../../src/panel-model";

const NONE = Object.fromEntries(Object.keys(ALL_FIELDS).map((k) => [k, false])) as typeof ALL_FIELDS;
const live: PanelModel = {
  kind: "live",
  atStop: false,
  arrival: "Santa will arrive in about 3 hours",
  gifts: "1,000",
  stop: "Anadyr, Russia",
  countdown: "2:05",
  location: "In flight",
  distance: "9,608 km",
};

describe("visiblePanel", () => {
  it("keeps every field by default", () => {
    expect(visiblePanel(live, ALL_FIELDS)).toEqual(live);
  });

  it("drops the takeoff countdown before flight", () => {
    const pre: PanelModel = { kind: "pre_flight", takeoffIn: "1:30", distance: "9,608 km" };
    expect(visiblePanel(pre, { ...ALL_FIELDS, takeoff: false })).toEqual({ ...pre, takeoffIn: null });
  });

  it("drops distance before and during flight", () => {
    const pre: PanelModel = { kind: "pre_flight", takeoffIn: "1:30", distance: "9,608 km" };
    const show = { ...ALL_FIELDS, distance: false };
    expect(visiblePanel(pre, show)).toEqual({ ...pre, distance: null });
    expect(visiblePanel(live, show)).toEqual({ ...live, distance: null });
  });

  it("drops the next stop with its countdown", () => {
    expect(visiblePanel(live, { ...ALL_FIELDS, next_stop: false })).toEqual({ ...live, stop: null, countdown: null });
  });

  it("drops arrival, gifts and location while live", () => {
    const show = { ...ALL_FIELDS, arrival: false, gifts: false, location: false };
    expect(visiblePanel(live, show)).toEqual({ ...live, arrival: null, gifts: null, location: null });
  });

  it("hides the panel when nothing is left", () => {
    expect(visiblePanel(live, NONE)).toBeNull();
    expect(visiblePanel({ kind: "pre_flight", takeoffIn: "1:30", distance: null }, { ...ALL_FIELDS, takeoff: false })).toBeNull();
    expect(visiblePanel({ kind: "landed", gifts: "1,000" }, { ...ALL_FIELDS, gifts: false })).toBeNull();
  });

  it("always reports a lost signal", () => {
    expect(visiblePanel({ kind: "unavailable" }, NONE)).toEqual({ kind: "unavailable" });
  });
});
