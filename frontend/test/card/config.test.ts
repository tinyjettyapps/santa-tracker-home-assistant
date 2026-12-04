import { describe, expect, it } from "vitest";
import { parseConfig } from "../../src/config";

describe("parseConfig", () => {
  it("defaults to the tracker", () => {
    expect(parseConfig({ type: "custom:santa-tracker-card" })).toEqual({ villageOnly: false });
  });

  it("reads village_only", () => {
    expect(parseConfig({ type: "custom:santa-tracker-card", village_only: true })).toEqual({ villageOnly: true });
  });

  it("ignores a non-boolean village_only", () => {
    expect(parseConfig({ village_only: "yes" })).toEqual({ villageOnly: false });
  });

  it("tolerates a missing config", () => {
    expect(parseConfig(undefined)).toEqual({ villageOnly: false });
  });
});
