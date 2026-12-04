import { describe, expect, it } from "vitest";
import { dirForHeading } from "../../src/core/direction";

describe("dirForHeading", () => {
  it("maps headings like the site", () => {
    expect(dirForHeading(0)).toBe("n");
    expect(dirForHeading(90)).toBe("e");
    expect(dirForHeading(-135)).toBe("sw");
    expect(dirForHeading(179)).toBe("s");
    expect(dirForHeading(NaN)).toBe("s");
  });
});
