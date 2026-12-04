import { describe, expect, it } from "vitest";
import { findSantaEntities } from "../../src/entities";
import { mockHass } from "../fixtures/hass";

describe("findSantaEntities", () => {
  it("maps translation keys to entity ids", () => {
    const ids = findSantaEntities(mockHass());
    expect(ids?.status).toBe("sensor.santa_status");
    expect(ids?.location).toBe("sensor.santa_location");
    expect(ids?.arrival_at_home).toBe("sensor.santa_arrival_at_home");
  });

  it("follows renamed entity ids", () => {
    const hass = mockHass();
    hass.entities["sensor.santa_status"] = {
      entity_id: "sensor.north_pole_status",
      platform: "santa_tracker",
      translation_key: "status",
    };
    expect(findSantaEntities(hass)?.status).toBe("sensor.north_pole_status");
  });

  it("ignores other platforms", () => {
    const hass = mockHass();
    for (const entry of Object.values(hass.entities)) {
      if (entry) {
        entry.platform = "other";
      }
    }
    expect(findSantaEntities(hass)).toBeNull();
  });

  it("returns null without the location sensor", () => {
    const hass = mockHass();
    delete hass.entities["sensor.santa_location"];
    expect(findSantaEntities(hass)).toBeNull();
  });
});
