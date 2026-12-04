import type { ClockAttr } from "./types";

export function santaNow(c: ClockAttr, realMs: number): number {
  return Math.round(c.virtual_anchor_ms + (realMs + c.offset_ms - c.real_anchor_ms) * c.speed);
}
