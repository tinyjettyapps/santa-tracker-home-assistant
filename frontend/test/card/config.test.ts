import { describe, expect, it } from "vitest";
import { CONFIG_FORM, parseConfig } from "../../src/config";
import { ALL_FIELDS } from "../../src/panel-model";

describe("parseConfig", () => {
  it("defaults to the tracker with every panel field", () => {
    expect(parseConfig({ type: "custom:santa-tracker-card" })).toEqual({ villageOnly: false, show: ALL_FIELDS });
  });

  it("reads village_only", () => {
    expect(parseConfig({ type: "custom:santa-tracker-card", village_only: true }).villageOnly).toBe(true);
  });

  it("ignores a non-boolean village_only", () => {
    expect(parseConfig({ village_only: "yes" }).villageOnly).toBe(false);
  });

  it("tolerates a missing config", () => {
    expect(parseConfig(undefined)).toEqual({ villageOnly: false, show: ALL_FIELDS });
  });

  it("hides only the fields set to false", () => {
    expect(parseConfig({ show_takeoff: false, show_next_stop: false, show_gifts: "no" }).show).toEqual({
      ...ALL_FIELDS,
      takeoff: false,
      next_stop: false,
    });
  });
});

describe("CONFIG_FORM", () => {
  it("shows unset panel toggles as on", () => {
    const toggles = CONFIG_FORM.schema.filter((s) => s.name.startsWith("show_"));
    expect(toggles.map((s) => s.name)).toEqual(Object.keys(ALL_FIELDS).map((f) => `show_${f}`));
    expect(toggles.every((s) => s.default === true)).toBe(true);
  });

  it("labels every option", () => {
    const labels = CONFIG_FORM.schema.map((s) => CONFIG_FORM.computeLabel(s));
    expect(new Set(labels).size).toBe(CONFIG_FORM.schema.length);
  });
});
