import { describe, expect, it } from "vitest";
import { legState } from "../../src/core/leg";
import { ANADYR, PROVIDENIYA, TAKEOFF, TAKEOFF_STOP } from "../fixtures/stops";

describe("legState", () => {
  it("is pre_flight at the North Pole without a from stop", () => {
    const s = legState(null, TAKEOFF_STOP, TAKEOFF - 1000);
    expect(s.status).toBe("pre_flight");
    expect([s.lat, s.lng]).toEqual([84.6, 168]);
    expect(s.presents).toBe(0);
  });

  it("flies mid-leg with transit presents", () => {
    const t = PROVIDENIYA.departure + (ANADYR.arrival - PROVIDENIYA.departure) / 2;
    const s = legState(PROVIDENIYA, ANADYR, t);
    expect(s.status).toBe("flying");
    expect(s.presents).toBe(Math.round(40581 + (179911 - 40581) * 0.15));
    expect(Math.abs(s.heading + 90)).toBeLessThan(30);
  });

  it("is at_stop from arrival with ratio 0.3", () => {
    const s = legState(PROVIDENIYA, ANADYR, ANADYR.arrival);
    expect(s.status).toBe("at_stop");
    expect([s.lat, s.lng]).toEqual([ANADYR.lat, ANADYR.lng]);
    expect(s.presents).toBe(Math.round(40581 + (179911 - 40581) * 0.3));
  });

  it("clamps when the clock runs past departure before the next update", () => {
    const s = legState(PROVIDENIYA, ANADYR, ANADYR.departure + 5000);
    expect(s.status).toBe("at_stop");
    expect(s.presents).toBe(179911);
  });

  it("is landed without a to stop", () => {
    const s = legState(ANADYR, null, ANADYR.departure + 1);
    expect(s.status).toBe("landed");
    expect(s.presents).toBe(179911);
  });
});
