import { describe, expect, it } from "vitest";
import { findSantaEntities } from "../../src/entities";
import { frameView, readSnapshot } from "../../src/view-model";
import { mockHass, HOME_ARRIVAL } from "../fixtures/hass";
import { ANADYR, PROVIDENIYA, TAKEOFF, TAKEOFF_STOP } from "../fixtures/stops";

const snap = (opts: Parameters<typeof mockHass>[0] = {}) => {
  const hass = mockHass(opts);
  return readSnapshot(hass, findSantaEntities(hass));
};

describe("readSnapshot", () => {
  it("is unavailable without entities", () => {
    expect(readSnapshot(mockHass(), null).status).toBe("unavailable");
  });

  it("is unavailable when the status sensor is unavailable", () => {
    expect(snap({ status: "unavailable" }).status).toBe("unavailable");
  });

  it("reads home from zone.home", () => {
    expect(snap().home).toEqual([1.29, 103.85]);
  });
});

describe("frameView", () => {
  const midLeg = (PROVIDENIYA.departure + ANADYR.arrival) / 2;

  it("uses follow camera while flying", () => {
    expect(frameView(snap(), midLeg).camera).toBe("follow");
  });

  it("uses world camera before takeoff", () => {
    const view = frameView(snap({ status: "pre_flight", from: null, to: TAKEOFF_STOP }), TAKEOFF - 60_000);
    expect(view.camera).toBe("world");
  });

  it("shows the village before takeoff", () => {
    const view = frameView(snap({ status: "pre_flight", from: null, to: TAKEOFF_STOP }), TAKEOFF - 60_000);
    expect(view.scene).toBe("village");
  });

  it("shows the map while flying", () => {
    expect(frameView(snap(), midLeg).scene).toBe("map");
  });

  it("keeps the village while flying when the card is village only", () => {
    expect(frameView(snap(), midLeg, { villageOnly: true }).scene).toBe("village");
  });

  it("drops the panel when the card hides every field", () => {
    const show = { takeoff: false, distance: false, arrival: false, gifts: false, location: false, next_stop: false };
    expect(frameView(snap(), midLeg, { show }).panel).toBeNull();
  });

  it("interpolates presents between stops", () => {
    const view = frameView(snap(), midLeg);
    expect(view.leg.presents).toBeGreaterThan(PROVIDENIYA.presents_delivered);
    expect(view.leg.presents).toBeLessThan(ANADYR.presents_delivered);
  });

  it("fills the live panel while flying", () => {
    const panel = frameView(snap(), ANADYR.arrival - 125_000).panel;
    expect(panel).toMatchObject({
      kind: "live",
      atStop: false,
      stop: "Anadyr, Russia",
      countdown: "2:05",
      location: "In flight",
    });
  });

  it("counts down to departure at a stop", () => {
    const panel = frameView(snap({ status: "at_stop" }), ANADYR.departure - 30_000).panel;
    expect(panel).toMatchObject({ kind: "live", atStop: true, countdown: "0:30", location: "Anadyr, Russia" });
  });

  it("shows arrival in about hours", () => {
    const panel = frameView(snap(), HOME_ARRIVAL - 15.5 * 3_600_000).panel;
    expect(panel?.kind === "live" && panel.arrival).toBe("Santa will arrive in about 15½ hours");
  });

  it("drops arrival in the last ten minutes", () => {
    const panel = frameView(snap(), HOME_ARRIVAL - 5 * 60_000).panel;
    expect(panel?.kind === "live" && panel.arrival).toBeNull();
  });

  it("reports live distance from home", () => {
    const panel = frameView(snap(), midLeg).panel;
    expect(panel?.kind === "live" && panel.distance).toMatch(/^[\d,]+ km$/);
  });

  it("converts countdowns to real time in preview", () => {
    const real = TAKEOFF + (ANADYR.arrival - 120_000 - TAKEOFF) / 60;
    const panel = frameView(snap({ speed: 60, anchor: TAKEOFF }), real).panel;
    expect(panel?.kind === "live" && panel.countdown).toBe("0:02");
  });

  it("counts down to takeoff before flight", () => {
    const view = frameView(snap({ status: "pre_flight", from: null, to: TAKEOFF_STOP }), TAKEOFF - 90_000);
    expect(view.panel).toMatchObject({ kind: "pre_flight", takeoffIn: "1:30" });
  });

  it("reports total gifts after landing", () => {
    const view = frameView(snap({ status: "landed", from: ANADYR, to: null }), ANADYR.arrival + 1);
    expect(view.panel).toEqual({ kind: "landed", gifts: "179,911" });
    expect(view.camera).toBe("world");
  });

  it("loses the signal when unavailable", () => {
    const view = frameView(snap({ status: "unavailable" }), midLeg);
    expect(view.panel).toEqual({ kind: "unavailable" });
    expect(view.camera).toBe("world");
  });

  it("chains the trail from santa through recent stops", () => {
    const view = frameView(snap(), midLeg);
    expect(view.trail[0]).toEqual([view.leg.lat, view.leg.lng]);
    expect(view.trail[1]).toEqual([PROVIDENIYA.lat, PROVIDENIYA.lng]);
  });

  it("has no trail at the north pole", () => {
    const view = frameView(snap({ status: "pre_flight", from: null, to: TAKEOFF_STOP }), TAKEOFF - 1);
    expect(view.trail).toEqual([]);
  });
});
