/* Web Mercator in the 1024-unit space of world.svg, plus the two card cameras. */
export const WORLD = 1024;
const MAX_LAT = 85;
const FOLLOW_SPAN_DEG = 65;
const WORLD_TOP_LAT = 80;

export type Point = { x: number; y: number };
export type Camera = { cx: number; cy: number; scale: number };

export function project(lat: number, lng: number): Point {
  const phi = (Math.max(-MAX_LAT, Math.min(MAX_LAT, lat)) * Math.PI) / 180;
  return {
    x: ((lng + 180) / 360) * WORLD,
    y: WORLD / 2 - (WORLD / (2 * Math.PI)) * Math.log(Math.tan(Math.PI / 4 + phi / 2)),
  };
}

export function worldCamera(w: number, h: number, homeLng: number): Camera {
  const scale = w / WORLD;
  return { cx: project(0, homeLng).x, cy: project(WORLD_TOP_LAT, 0).y + h / 2 / scale, scale };
}

export function followCamera(w: number, _h: number, lat: number, lng: number): Camera {
  const { x, y } = project(lat, lng);
  return { cx: x, cy: y, scale: w / ((FOLLOW_SPAN_DEG / 360) * WORLD) };
}

export function nearestWrapX(x: number, cx: number): number {
  return x + Math.round((cx - x) / WORLD) * WORLD;
}

export function toScreen(p: Point, cam: Camera, w: number, h: number): Point {
  return {
    x: (nearestWrapX(p.x, cam.cx) - cam.cx) * cam.scale + w / 2,
    y: (p.y - cam.cy) * cam.scale + h / 2,
  };
}

export function lerpCamera(a: Camera, b: Camera, t: number): Camera {
  return {
    cx: a.cx + (nearestWrapX(b.cx, a.cx) - a.cx) * t,
    cy: a.cy + (b.cy - a.cy) * t,
    scale: a.scale * (b.scale / a.scale) ** t,
  };
}
