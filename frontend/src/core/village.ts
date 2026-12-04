/* The village is drawn on a fixed 2040x1050 stage (the site's desktop layout) and cover-scaled into the card. */
export const STAGE = { w: 2040, h: 1050 };
const FOCUS = { x: 1020, y: 650 };

export type StageFit = { scale: number; x: number; y: number };

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

export function villageFit(w: number, h: number): StageFit {
  const scale = Math.max(w / STAGE.w, h / STAGE.h);
  return {
    scale,
    x: clamp(w / 2 - FOCUS.x * scale, w - STAGE.w * scale, 0),
    y: clamp(h / 2 - FOCUS.y * scale, h - STAGE.h * scale, 0),
  };
}
