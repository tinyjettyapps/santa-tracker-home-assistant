/* Port of santa-santa.js dirForHeading: 8 sprite directions, NaN faces the viewer. */
export type Direction = "n" | "ne" | "e" | "se" | "s" | "sw" | "w" | "nw";

const DIRS: Direction[] = ["n", "ne", "e", "se", "s", "sw", "w", "nw"];
const OFFSET = 360 / 16;

export function dirForHeading(heading: number): Direction {
  if (Number.isNaN(heading)) {
    return "s";
  }
  const normalized = (((heading + OFFSET) % 360) + 360) % 360;
  return DIRS[Math.floor((normalized / 360) * DIRS.length)];
}
